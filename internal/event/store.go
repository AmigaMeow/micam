package event

// 事件存储与移动侦测。
//
// ===== 为什么需要 =====
//
// 小米 API **不提供事件流**（已验证：摄像头的 MIoT 属性读写不支持）。
// 所以「有动静」「有人经过」这类信息必须自己产生。
//
// ===== 实现方式 =====
//
// 复用已有的缩略图缓存：每台在线摄像头每 N 秒本来就有一张 640px 的图，
// 拿相邻两张做灰度帧差，超过阈值就是「移动」。
//
// 成本：几乎为零（图已经在内存里，只多一次缩放 + 逐像素比较）。
//
// ===== 局限 =====
//
// 只能判「有没有变化」，不能判「是不是人」。
// 人形/车辆/包裹需要图像模型（未来接入）。
// 夜间红外切换、树影、雨雪会产生误报，靠灵敏度和静默期抑制。

import (
	"bytes"
	"encoding/json"
	"fmt"
	"image"
	"image/jpeg"
	"log"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"sync"
	"time"
)

// Event 一条事件。
type Event struct {
	ID       string  `json:"id"`
	Time     string  `json:"time"` // 2006-01-02 15:04:05
	Did      string  `json:"did"`
	Device   string  `json:"device"` // 设备名（快照，避免改名后历史错乱）
	Type     string  `json:"type"`   // motion / offline / online
	Desc     string  `json:"desc"`
	Thumb    string  `json:"thumb,omitempty"`    // 缩略图文件名
	Duration int     `json:"duration,omitempty"` // 持续秒数
	Score    float64 `json:"score,omitempty"`    // 变化强度
	Conf     float64 `json:"conf,omitempty"`     // 置信度
	AICls    string  `json:"aiCls,omitempty"`    // AI 识别的具体类名（person/car/...）
	AIBox    []int   `json:"aiBox,omitempty"`    // AI 检测框 [x1,y1,x2,y2]

	// ---- 外部视觉大模型补充的字段（第二阶段）----
	AISummary   string   `json:"aiSummary,omitempty"`   // 一句话描述（「快递员送达包裹后离开」）
	AITitle     string   `json:"aiTitle,omitempty"`     // 短标题（「包裹送达」）
	AITags      []string `json:"aiTags,omitempty"`      // 标签
	AIEntities  []string `json:"aiEntities,omitempty"`  // 实体（person/box/car）
	AIActions   []string `json:"aiActions,omitempty"`   // 动作序列
	KeyMoments  []string `json:"keyMoments,omitempty"`  // 关键时刻（带时间）
	Importance  float64  `json:"importance,omitempty"`  // 重要度 0~1
	AIProvider  string   `json:"aiProvider,omitempty"`  // 哪个 Provider 分析的
	AIModel     string   `json:"aiModel,omitempty"`     // 哪个模型
	AIPromptVer string   `json:"aiPromptVer,omitempty"` // Prompt 版本（便于将来重跑）

	// ---- 车牌（本地 LPR + 多帧投票）----
	AIPlate     string   `json:"aiPlate,omitempty"`
	AIPlateConf float64  `json:"aiPlateConf,omitempty"`
	AIPlateSrc  string   `json:"aiPlateSrc,omitempty"`
	AIPlateAlt  []string `json:"aiPlateAlt,omitempty"`
	// 便于「点事件跳回放」
	RecFile string  `json:"recFile,omitempty"`
	RecOff  float64 `json:"recOff,omitempty"`
	Zone    string  `json:"zone,omitempty"` // 电子围栏区域(车位/门口等)
}

// 事件类型
const (
	TypeMotion  = "motion"
	TypeOffline = "offline"
	TypeOnline  = "online"
)

// Store 事件库（按天分文件，追加写）。
type Store struct {
	mu       sync.Mutex
	dir      string
	thumbDir string
	keepDays int
}

// NewStore 创建事件库。
func NewStore(dir string, keepDays int) *Store {
	if keepDays <= 0 {
		keepDays = 90
	}
	s := &Store{
		dir:      dir,
		thumbDir: filepath.Join(dir, "thumbs"),
		keepDays: keepDays,
	}
	if err := os.MkdirAll(s.thumbDir, 0o755); err != nil {
		log.Printf("[event] 创建缩略图目录 %s 失败: %v", s.thumbDir, err)
	}
	return s
}

// Add 追加一条事件（带录像分片与时间去重，防重复插入）。
func (s *Store) Add(ev Event) {
	if ev.ID == "" {
		ev.ID = fmt.Sprintf("%d", time.Now().UnixNano())
	}
	if ev.Time == "" {
		ev.Time = time.Now().Format("2006-01-02 15:04:05")
	}
	s.mu.Lock()
	defer s.mu.Unlock()

	// 录像分片与事件去重：相同设备、相同录像文件及偏移的事件严禁重复插入
	if len(ev.Time) >= 10 {
		day := ev.Time[:10]
		existing := s.readDayLocked(day)
		for _, ex := range existing {
			if ex.Did == ev.Did {
				if ev.ID != "" && ex.ID == ev.ID {
					return
				}
				if ev.RecFile != "" && ex.RecFile == ev.RecFile && ex.RecOff == ev.RecOff {
					return
				}
				if ev.RecFile == "" && ex.Time == ev.Time && ex.Type == ev.Type {
					return
				}
			}
		}
	}

	if err := s.appendLocked(ev); err != nil {
		log.Printf("[event] 写入事件失败 id=%s: %v", ev.ID, err)
	}
}

// HasRecFile 检查指定设备在某天是否已经索引过某录像分片
func (s *Store) HasRecFile(did, file, day string) bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	existing := s.readDayLocked(day)
	for _, ex := range existing {
		if (ex.Did == did || ex.Device == did) && ex.RecFile == file {
			return true
		}
	}
	return false
}

// HasEventID 检查指定事件在某天是否已记录
func (s *Store) HasEventID(id, day string) bool {
	if id == "" || day == "" {
		return false
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	existing := s.readDayLocked(day)
	for _, ex := range existing {
		if ex.ID == id {
			return true
		}
	}
	return false
}

func (s *Store) appendLocked(ev Event) error {
	day := ev.Time[:10]
	p := filepath.Join(s.dir, day+".jsonl")
	f, err := os.OpenFile(p, os.O_CREATE|os.O_WRONLY|os.O_APPEND, 0o644)
	if err != nil {
		return err
	}
	defer f.Close()
	raw, _ := json.Marshal(ev)
	_, err = f.Write(append(raw, '\n'))
	return err
}

// Query 查询事件（时间倒序）。
type Query struct {
	Date  time.Time // When set, read this single recording day.
	Days  int       // 最近几天（0 = 今天）
	Did   string    // 设备过滤
	Type  string    // 类型过滤
	Limit int
}

func (s *Store) Query(q Query) []Event {
	s.mu.Lock()
	defer s.mu.Unlock()

	noLimit := q.Limit < 0
	if q.Limit == 0 {
		q.Limit = 100
	}
	days := q.Days
	if days <= 0 {
		days = 1
	}

	var out []Event
	now := time.Now()
	if !q.Date.IsZero() {
		now = q.Date
		days = 1
	}
	for i := 0; i < days && (noLimit || len(out) < q.Limit); i++ {
		day := now.AddDate(0, 0, -i).Format("2006-01-02")
		evs := s.readDayLocked(day)
		for j := len(evs) - 1; j >= 0; j-- {
			e := evs[j]
			if q.Did != "" && e.Did != q.Did {
				continue
			}
			if q.Type != "" && e.Type != q.Type {
				continue
			}
			out = append(out, e)
		}
	}
	sort.Slice(out, func(i, j int) bool {
		return out[i].Time > out[j].Time
	})
	if !noLimit && len(out) > q.Limit {
		out = out[:q.Limit]
	}
	return out
}

// CountToday 今日事件数。
func (s *Store) CountToday() int {
	return len(s.Query(Query{Days: 1, Limit: 100000}))
}

func (s *Store) readDayLocked(day string) []Event {
	raw, err := os.ReadFile(filepath.Join(s.dir, day+".jsonl"))
	if err != nil {
		return nil
	}
	var out []Event
	for _, line := range strings.Split(string(raw), "\n") {
		line = strings.TrimSpace(line)
		if line == "" {
			continue
		}
		var e Event
		if json.Unmarshal([]byte(line), &e) == nil {
			out = append(out, e)
		}
	}
	return out
}

// compactThumbJPEG 对体积过大的事件抓拍图进行等比缩放与轻量 JPEG 压缩，控制事件缩略图体积。
func compactThumbJPEG(data []byte, maxWidth int) []byte {
	if len(data) <= 40*1024 || maxWidth <= 0 {
		return data
	}
	src, _, err := image.Decode(bytes.NewReader(data))
	if err != nil {
		return data
	}
	b := src.Bounds()
	srcW, srcH := b.Dx(), b.Dy()
	if srcW <= 0 || srcH <= 0 {
		return data
	}
	dstImg := src
	if srcW > maxWidth {
		dstW := maxWidth
		dstH := srcH * maxWidth / srcW
		if dstH < 1 {
			dstH = 1
		}
		dst := image.NewRGBA(image.Rect(0, 0, dstW, dstH))
		for y := 0; y < dstH; y++ {
			sy := b.Min.Y + y*srcH/dstH
			for x := 0; x < dstW; x++ {
				sx := b.Min.X + x*srcW/dstW
				dst.Set(x, y, src.At(sx, sy))
			}
		}
		dstImg = dst
	}
	var buf bytes.Buffer
	if err := jpeg.Encode(&buf, dstImg, &jpeg.Options{Quality: 75}); err != nil {
		return data
	}
	if buf.Len() > 0 && buf.Len() < len(data) {
		return buf.Bytes()
	}
	return data
}

// SaveThumb 保存事件缩略图，返回文件名。
func (s *Store) SaveThumb(data []byte) string {
	if len(data) == 0 {
		return ""
	}
	data = compactThumbJPEG(data, 480)
	name := fmt.Sprintf("%d.jpg", time.Now().UnixNano())
	if err := os.WriteFile(filepath.Join(s.thumbDir, name), data, 0o644); err != nil {
		log.Printf("[event] 写入缩略图 %s 失败: %v", name, err)
	}
	return name
}

// ThumbPath 返回缩略图路径。
func (s *Store) ThumbPath(name string) string {
	return filepath.Join(s.thumbDir, filepath.Base(name))
}

// Cleanup 清理过期事件文件与孤儿缩略图。
func (s *Store) Cleanup() (int, error) {
	n, _, _, err := s.CleanupWithRetention(s.keepDays, nil)
	return n, err
}

// CleanupWithRetention 按指定保留天数清理过期事件日志、旧备份与无主事件缩略图。
func (s *Store) CleanupWithRetention(keepDays int, protectedIDs map[string]bool) (int, int, int64, error) {
	s.mu.Lock()
	defer s.mu.Unlock()

	ents, err := os.ReadDir(s.dir)
	if err != nil {
		return 0, 0, 0, err
	}

	now := time.Now()
	var logsRemoved, thumbsRemoved int
	var freedBytes int64
	var logDeadline time.Time
	if keepDays > 0 {
		logDeadline = now.AddDate(0, 0, -keepDays)
	}
	bakDeadline := now.AddDate(0, 0, -7)

	referencedThumbs := make(map[string]bool)
	for _, ent := range ents {
		if ent.IsDir() {
			continue
		}
		name := ent.Name()
		pth := filepath.Join(s.dir, name)
		if strings.Contains(name, ".jsonl.bak") {
			if info, e := ent.Info(); e == nil && info.ModTime().Before(bakDeadline) {
				if os.Remove(pth) == nil {
					logsRemoved++
					freedBytes += info.Size()
				}
			}
			continue
		}
		if !strings.HasSuffix(name, ".jsonl") {
			continue
		}
		day := strings.TrimSuffix(name, ".jsonl")
		dayTime, parseErr := time.Parse("2006-01-02", day)
		shouldExpire := keepDays > 0 && parseErr == nil && dayTime.Before(logDeadline)
		evs := s.readDayLocked(day)
		hasProtected := false
		if shouldExpire && len(protectedIDs) > 0 {
			for _, ev := range evs {
				if protectedIDs[ev.ID] {
					hasProtected = true
					break
				}
			}
		}
		if shouldExpire && !hasProtected {
			var sz int64
			if info, e := ent.Info(); e == nil {
				sz = info.Size()
			}
			if os.Remove(pth) == nil {
				logsRemoved++
				freedBytes += sz
			}
			continue
		}
		for _, ev := range evs {
			if ev.Thumb != "" {
				referencedThumbs[filepath.Base(ev.Thumb)] = true
			}
		}
	}

	// 清理无主缩略图（避开最近 10 分钟刚写入、可能尚未落盘 jsonl 的新缩略图）
	if thumbEnts, err := os.ReadDir(s.thumbDir); err == nil {
		graceDeadline := now.Add(-10 * time.Minute)
		for _, te := range thumbEnts {
			if te.IsDir() {
				continue
			}
			base := te.Name()
			idNoExt := strings.TrimSuffix(base, filepath.Ext(base))
			if referencedThumbs[base] || protectedIDs[idNoExt] {
				continue
			}
			info, e := te.Info()
			if e != nil || info.ModTime().After(graceDeadline) {
				continue
			}
			if os.Remove(filepath.Join(s.thumbDir, base)) == nil {
				thumbsRemoved++
				freedBytes += info.Size()
			}
		}
	}

	return logsRemoved, thumbsRemoved, freedBytes, nil
}

// Days 返回有事件的日期（倒序）。
func (s *Store) Days(limit int) []string {
	s.mu.Lock()
	defer s.mu.Unlock()
	ents, err := os.ReadDir(s.dir)
	if err != nil {
		return nil
	}
	var out []string
	for _, ent := range ents {
		if ent.IsDir() || !strings.HasSuffix(ent.Name(), ".jsonl") {
			continue
		}
		out = append(out, strings.TrimSuffix(ent.Name(), ".jsonl"))
	}
	sort.Sort(sort.Reverse(sort.StringSlice(out)))
	if limit > 0 && len(out) > limit {
		out = out[:limit]
	}
	return out
}

// DeleteEvents 从事件库里删除若干事件（按 id）。
//
// 实现：读当天文件 -> 过滤 -> 原子重写。
// 事件文件本来就不大（一天几百条），整体重写没问题。
func (s *Store) DeleteEvents(ids []string) (int, error) {
	want := map[string]bool{}
	for _, id := range ids {
		want[id] = true
	}

	s.mu.Lock()
	defer s.mu.Unlock()

	ents, err := os.ReadDir(s.dir)
	if err != nil {
		return 0, err
	}

	total := 0
	for _, ent := range ents {
		if ent.IsDir() || !strings.HasSuffix(ent.Name(), ".jsonl") {
			continue
		}
		p := filepath.Join(s.dir, ent.Name())
		raw, err := os.ReadFile(p)
		if err != nil {
			continue
		}

		var kept []string
		changed := false
		for _, line := range strings.Split(string(raw), "\n") {
			line = strings.TrimSpace(line)
			if line == "" {
				continue
			}
			var ev Event
			if json.Unmarshal([]byte(line), &ev) == nil && want[ev.ID] {
				changed = true
				total++
				// 顺便删缩略图
				if ev.Thumb != "" {
					_ = os.Remove(s.ThumbPath(ev.Thumb))
				}
				continue
			}
			kept = append(kept, line)
		}

		if changed {
			tmp := p + ".tmp"
			content := ""
			if len(kept) > 0 {
				content = strings.Join(kept, "\n") + "\n"
			}
			if err := os.WriteFile(tmp, []byte(content), 0o644); err != nil {
				continue
			}
			if err := os.Rename(tmp, p); err != nil {
				log.Printf("[event] 重命名 %s -> %s 失败: %v", tmp, p, err)
			}
		}
	}
	return total, nil
}

// Enrichment 云端分析结果（写回事件用）
type Enrichment struct {
	AISummary   string
	AITitle     string
	AITags      []string
	AIEntities  []string
	AIActions   []string
	KeyMoments  []string
	Importance  float64
	AIProvider  string
	AIModel     string
	AIPromptVer string

	// 车牌
	AIPlate     string
	AIPlateConf float64
	AIPlateSrc  string
	AIPlateAlt  []string
}

// Enrich 把云端分析结果合并进已有事件。
//
// 实现：找到事件所在的那一天，重写该文件（一天几百条，整体重写没问题）。
func (s *Store) Enrich(id string, en Enrichment) error {
	s.mu.Lock()
	defer s.mu.Unlock()

	ents, err := os.ReadDir(s.dir)
	if err != nil {
		return err
	}
	for _, ent := range ents {
		if ent.IsDir() || !strings.HasSuffix(ent.Name(), ".jsonl") {
			continue
		}
		p := filepath.Join(s.dir, ent.Name())
		raw, err := os.ReadFile(p)
		if err != nil {
			continue
		}
		lines := strings.Split(string(raw), "\n")
		changed := false
		for i, line := range lines {
			t := strings.TrimSpace(line)
			if t == "" {
				continue
			}
			var ev Event
			if json.Unmarshal([]byte(t), &ev) != nil || ev.ID != id {
				continue
			}
			ev.AISummary = en.AISummary
			ev.AITitle = en.AITitle
			ev.AITags = en.AITags
			ev.AIEntities = en.AIEntities
			ev.AIActions = en.AIActions
			ev.KeyMoments = en.KeyMoments
			ev.Importance = en.Importance
			ev.AIProvider = en.AIProvider
			ev.AIModel = en.AIModel
			ev.AIPromptVer = en.AIPromptVer
			ev.AIPlate = en.AIPlate
			ev.AIPlateConf = en.AIPlateConf
			ev.AIPlateSrc = en.AIPlateSrc
			ev.AIPlateAlt = en.AIPlateAlt
			nb, err := json.Marshal(ev)
			if err != nil {
				continue
			}
			lines[i] = string(nb)
			changed = true
		}
		if !changed {
			continue
		}
		tmp := p + ".tmp"
		if err := os.WriteFile(tmp, []byte(strings.Join(lines, "\n")), 0o644); err != nil {
			return err
		}
		if err := os.Rename(tmp, p); err != nil {
			return err
		}
		return nil
	}
	return fmt.Errorf("未找到事件 %s", id)
}
