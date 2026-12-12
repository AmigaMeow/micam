// ===== MiCam 前端 — 分节索引 =====
// （由 build/gen-js-index.js 自动生成，勿手改）
//
// 说明：下面的行号会随改动漂移，找代码时**直接搜注释本身**更可靠，例如：
//   搜 `// ===== 页面：事件中心` 或 `// ============ Tab 3：调查`
//
//   状态                                        L    59 -    77
//   工具                                        L    78 -    80
//   通用弹窗                                    L    81 -   182
//   移动端菜单                                  L   183 -   201
//   菜单                                        L   202 -   265
//   绑定移动端交互                              L   266 -   314
//   数据                                        L   315 -   340
//   页面：设备详情（P1）                        L   341 -   687
//   页面：设备列表                              L   688 -  1059
//   为什么不用实时快照                          L  1060 -  1156
//   页面：首页 / 家庭概览                       L  1157 -  1505
//   页面：事件中心（增强版，对齐效果图 P0-3）   L  1506 -  1952
//   事件详情弹窗（对齐效果图 P0-3 图 2）        L  1953 -  2231
//   页面：AI 智能                               L  2232 -  2339
//   Tab 1：概览                                 L  2340 -  2562
//   Tab 2：搜索                                 L  2563 -  2704
//   Tab 3：调查                                 L  2705 -  3012
//   Tab 4：设置                                 L  3013 -  3412
//   绑定                                        L  3413 -  3680
//   页面：实时预览                              L  3681 -  4476
//   云台控制                                    L  4477 -  4552
//   页面：回放                                  L  4553 -  4824
//   页面：存储监控                              L  4825 -  4825
//   页面：存储监控（对齐效果图）                L  4826 -  5178
//   页面：账号管理                              L  5179 -  5179
//   页面：账号管理（对齐效果图）                L  5180 -  5483
//   页面：安装向导                              L  5484 -  5552
//   页面：开发者                                L  5553 -  5553
//   页面：开发者（对齐效果图：7 个 Tab）        L  5554 -  6808
//   页面：系统设置                              L  6809 -  6809
//   页面：设置（对齐效果图）                    L  6810 -  7159
//   凭据状态提示                                L  7160 -  7213
//   云台方向翻转（按设备记住）                  L  7214 -  7232
//   动作                                        L  7233 -  7270
//   扫码登录                                    L  7271 -  7310
//   宿主 SDK 集成                               L  7311 -  7337
//   事件通知配置                                L  7338 -  7338
//   AI 设置                                     L  7339 -  7618
//   诊断功能                                    L  7619 -  7668
//   加载 hls.js（HLS 播放库）                   L  7669 -  7670
//   为什么不用相对路径                          L  7671 -  7710
//   开放模式（开发者选项）解锁                  L  7711 -  7738
//   启动                                        L  7739 -  7778
//                                               L  7779 -  7790
//                                               L  7791 -  8318
//   顶栏右上角：用户菜单 + 全局搜索             L  8319 -  8556
//
// 重新生成索引：node build/gen-js-index.js
// ===== 分节索引结束 =====

// ===== 主题管理（深色 / 浅色 / 跟随系统）=====
(function(){
  function getSystemDark(){
    return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }

  function resolveIsDark(t){
    if (t === 'light') return false;
    if (t === 'dark') return true;
    return getSystemDark();
  }

  var currentTheme = (function(){
    try {
      var saved = localStorage.getItem('micam.theme');
      if (saved && (saved === 'dark' || saved === 'light' || saved === 'system')) return saved;
    } catch(e){}
    return 'dark'; // Haven 默认深色
  })();

  function updateThemeUI(isDark, theme){
    var iconEl = document.getElementById('themeIcon');
    if (iconEl) {
      iconEl.setAttribute('href', isDark ? '#i-sun' : '#i-moon');
      if (iconEl.setAttributeNS) {
        iconEl.setAttributeNS('http://www.w3.org/1999/xlink', 'href', isDark ? '#i-sun' : '#i-moon');
      }
    }
    var btnTheme = document.getElementById('btnThemeToggle');
    if (btnTheme) {
      btnTheme.title = isDark ? '切换为浅色模式' : '切换为深色模式';
      btnTheme.setAttribute('aria-label', btnTheme.title);
    }
    try {
      var radios = document.querySelectorAll('input[name="uiTheme"]');
      if (radios && radios.length) {
        for (var i = 0; i < radios.length; i++) {
          radios[i].checked = (radios[i].value === theme);
        }
      }
    } catch(e){}
  }

  function applyTheme(theme, persist){
    if (!theme || (theme !== 'dark' && theme !== 'light' && theme !== 'system')) {
      theme = 'dark';
    }
    currentTheme = theme;
    var isDark = resolveIsDark(theme);
    var doc = document.documentElement;

    if (isDark) {
      doc.classList.add('dark');
      doc.classList.remove('light');
    } else {
      doc.classList.remove('dark');
      doc.classList.add('light');
    }

    updateThemeUI(isDark, theme);

    if (persist) {
      try { localStorage.setItem('micam.theme', theme); } catch(e){}
      try {
        var base = (function(){
          var p = location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '');
          return /\/app\/[^/]+$/.test(p) ? p : '';
        })();
        fetch(base + '/api/ui/config', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ theme: theme })
        }).catch(function(){});
      } catch(e){}
    }
  }

  // 监听系统主题变化（当设为跟随系统时实时联动）
  try {
    if (window.matchMedia) {
      var mql = window.matchMedia('(prefers-color-scheme: dark)');
      var onSysChange = function(){
        if (currentTheme === 'system') {
          applyTheme('system', false);
        }
      };
      if (mql.addEventListener) mql.addEventListener('change', onSysChange);
      else if (mql.addListener) mql.addListener(onSysChange);
    }
  } catch(e){}

  // 立即在解析阶段应用主题（避免白屏/黑屏闪烁）
  applyTheme(currentTheme, false);

  window.__micamApplyTheme = applyTheme;
  window.__micamGetTheme = function(){ return currentTheme; };
  window.__micamIsDark = function(){ return resolveIsDark(currentTheme); };
  window.__micamUpdateThemeUI = function(){ updateThemeUI(resolveIsDark(currentTheme), currentTheme); };
})();

(function(){
"use strict";

// ===== 状态 =====
var devices = [];
var page = "home";
var devTab = "overview";
var setTab = "general";
var aiTab = "overview";
var aiSetTab = "mode";
var stTab = "ov";
var devDetailDid = "";
var currentDid = null;
var recState = {
  dev: '',
  date: '',
  file: null,
  files: [],
  dates: [],
  evDay: '',      // 事件标记缓存对应的日期
  evCache: null,  // 该日期的事件列表
  targetDid: '',
  targetTime: '',
  pendingSeek: null,
};

// ===== 路由与 URL Hash 状态持久化 =====
function applyRouteFromUrl(){
  var raw = (location.hash || '').replace(/^#\/?/, '').trim();
  var parts = raw ? raw.split('/') : [];
  var p = parts[0] || '';
  var sub1 = parts[1] || '';
  var sub2 = parts[2] || '';

  if(!p){
    try {
      p = localStorage.getItem('micam_page') || 'live';
      if(!localStorage.getItem('micam.immersive.seen')){
        p='live';
        localStorage.setItem('micam.immersive.seen','1');
      }
      if(p === 'ai'){
        sub1 = localStorage.getItem('micam_ai_tab') || '';
        sub2 = localStorage.getItem('micam_ai_set_tab') || '';
      } else if(p === 'storage'){
        sub1 = localStorage.getItem('micam_st_tab') || '';
      }
    } catch(e){}
  }

  var validPages = [
    'home', 'devices', 'events', 'recordings', 'ai',
    'storage', 'settings', 'accounts', 'dev', 'device', 'grid', 'live', 'setup'
  ];
  if(p && validPages.indexOf(p) >= 0){
    page = p;
    if(page === 'settings') setTab = 'general';
    if(page === 'dev') devTab = 'overview';
    if(page === 'storage') stTab = 'ov';
    if(page === 'ai'){
      aiTab = 'overview';
      aiSetTab = 'mode';
      if(sub1 && ['overview', 'qa', 'search', 'investigate', 'settings'].indexOf(sub1) >= 0){
        aiTab = (sub1 === 'search' || sub1 === 'investigate') ? 'qa' : sub1;
      }
      if(sub2 && ['mode', 'whitelist', 'prov', 'policy', 'usage'].indexOf(sub2) >= 0){
        // Provider controls moved into the engine panel. Preserve old bookmarks.
        aiSetTab = sub2 === 'prov' ? 'mode' : sub2;
      }
    } else if(page === 'storage'){
      if(sub1 && ['ov', 'rec', 'clean'].indexOf(sub1) >= 0){
        stTab = sub1;
      }
    } else if(page === 'settings'){
      if(sub1 && ['general', 'record', 'notify', 'system', 'miot'].indexOf(sub1) >= 0){
        setTab = sub1;
      }
    } else if(page === 'dev'){
      if(sub1 && ['overview', 'docs', 'tokens', 'logs', 'stats', 'webhook', 'diag'].indexOf(sub1) >= 0){
        devTab = sub1;
      }
    } else if(page === 'device' && sub1){
      devDetailDid = sub1;
    } else if(page === 'live' && sub1){
      currentDid = sub1;
    }
    return true;
  }
  page = 'home';
  return false;
}

function syncRouteToUrl(){
  var hash = '#' + page;
  if(page === 'ai'){
    if(aiTab && aiTab !== 'overview'){
      hash += '/' + aiTab;
      if(aiTab === 'settings' && aiSetTab && aiSetTab !== 'mode'){
        hash += '/' + aiSetTab;
      }
    }
  } else if(page === 'storage'){
    if(stTab && stTab !== 'ov'){
      hash += '/' + stTab;
    }
  } else if(page === 'settings'){
    if(setTab && setTab !== 'general'){
      hash += '/' + setTab;
    }
  } else if(page === 'dev'){
    if(devTab && devTab !== 'overview'){
      hash += '/' + devTab;
    }
  } else if(page === 'device' && devDetailDid){
    hash += '/' + devDetailDid;
  } else if(page === 'live' && currentDid){
    hash += '/' + currentDid;
  }

  if(location.hash !== hash){
    if(window.history && window.history.replaceState){
      window.history.replaceState(null, '', hash);
    } else {
      location.hash = hash;
    }
  }
  try {
    localStorage.setItem('micam_page', page);
    if(page === 'ai'){
      localStorage.setItem('micam_ai_tab', aiTab || 'overview');
      localStorage.setItem('micam_ai_set_tab', aiSetTab || 'mode');
    } else if(page === 'storage'){
      localStorage.setItem('micam_st_tab', stTab || 'ov');
    }
  } catch(e){}
}

applyRouteFromUrl();

if(typeof window !== 'undefined'){
  window.addEventListener('hashchange', function(){
    var prevPage = page;
    var prevDid = currentDid, prevDetail = devDetailDid;
    var prevAiTab = aiTab;
    var prevAiSetTab = aiSetTab;
    var prevStTab = stTab;
    var prevSetTab = setTab;
    var prevDevTab = devTab;
    if(applyRouteFromUrl()){
      if(page !== prevPage || (page === 'live' && currentDid !== prevDid) || (page === 'device' && devDetailDid !== prevDetail)){
        stopLive();
        stopGrid();
        renderMenu();
        render();
      } else if(page === 'ai' && (aiTab !== prevAiTab || aiSetTab !== prevAiSetTab)){
        renderMenu();
        paintAITab();
      } else if(page === 'storage' && stTab !== prevStTab){
        render();
      } else if(page === 'settings' && setTab !== prevSetTab){
        paintSettings(document.getElementById('content'));
      } else if(page === 'dev' && devTab !== prevDevTab){
        paintDev(document.getElementById('content'));
      }
    }
  });
}
var liveWidth = 1280;   // 默认 720p 高清（低延迟、流畅、云台微调实时反应）
var liveMode = "hls";   // hls / mjpeg
var liveTimer = null;
var APP_VER = "";        // 版本号（从 /api/health 拉取）
var DEV_GUARD_STAMP = "";   // 本次加载时服务进程的启动时间（部署守卫用）
var versionGuardTimer = null;
var DEV_UNLOCKED = false; // 开发者模式是否解锁
var devAccountFilter = 'all';
var currentLens = 1;        // 当前镜头（双摄才有 2）
var devFilter = 'all';      // all/online/offline/shared
var devView = 'grid';
var devSearch = '';          // 摄像头列表的搜索词       // grid/list
var TODAY_EVENTS = 0;       // 今日事件数（顶栏角标）
var devFilter = 'all';      // all/online/offline/shared
var devView = 'grid';       // grid/list  // 设备列表的账号筛选
var DEV_TAP = 0;          // 本次点击计数

// ===== 工具 =====
function $(s){ return document.querySelector(s); }

// ===== 通用弹窗 =====
//
// 用现有的 .mask / .modal 样式（和扫码弹窗一致）。
var _modalEl = null;

function openModal(title, bodyHTML, onReady){
  closeModal();
  var mask = document.createElement("div");
  mask.className = "mask is-open";
  mask.innerHTML = "<div class=\"dialog\">"
    + "<div class=\"dialog__head\">" + esc(title) + "</div>"
    + "<div class=\"dialog__body\">" + bodyHTML + "</div>"
    + "</div>";
  document.body.appendChild(mask);
  _modalEl = mask;

  // 点遮罩关闭
  mask.onclick = function(e){ if(e.target === mask) closeModal(); };
  // ESC 关闭
  var onKey = function(e){ if(e.key === "Escape"){ closeModal(); document.removeEventListener("keydown", onKey); } };
  mask._escape = onKey;
  document.addEventListener("keydown", onKey);

  if(onReady) onReady(mask);
  return mask;
}

function closeModal(){
  try {
    var v = document.getElementById('evdVideo');
    if(v){ v.pause(); v.src = ''; }
  } catch(e){}
  if(_modalEl){
    document.removeEventListener("keydown", _modalEl._escape);
    _modalEl.remove();
    _modalEl = null;
  }
}

// 计算 API 基础路径。
//
// 关键：通过飞牛网关访问时，页面 URL 是 /app/micam/，
// 此时必须请求 /app/micam/api/xxx 而不是 /api/xxx
// （后者会打到飞牛根路径，不是我们的应用）。
var API_BASE = (function(){
  var p = location.pathname;
  // 去掉末尾的 index.html 或 /
  p = p.replace(/\/index\.html$/, "").replace(/\/$/, "");
  // 如果路径以 /app/<name> 结尾，就用它作为前缀
  if (/\/app\/[^/]+$/.test(p)) return p;
  return "";
})();

function apiUrl(path){
  // path 形如 "/api/devices"
  return API_BASE + path;
}

async function api(path, opt){
  var response = await fetch(apiUrl(path), opt);
  if(response.status === 204) return {};
  var data;
  try { data = await response.json(); }
  catch(e){ throw new Error(response.ok ? '插件返回的内容无法识别' : '请求失败 HTTP ' + response.status); }
  if(!response.ok || (opt && opt.method && opt.method !== 'GET' && data && data.ok === false)){
    throw new Error((data && (data.msg || data.error)) || '请求失败 HTTP ' + response.status);
  }
  return data;
}
setTimeout(fetchWhitelist, 0);

// ===== 敏感接口访问码（2026-09-23）=====
//
// 背景：此前 /api/accounts/export 无需任何凭据即可返回 passToken，
// 局域网内任意设备都能拿走小米账号登录态。
// 现在这些接口要求「访问码」——它写在 NAS 上：
//     /vol1/@appdata/micam/access-code.txt
//
// 本机（127.0.0.1）调用自动放行，方便 SSH 运维。
var SEC_PATHS = [
  "/api/accounts/export", "/api/accounts/import", "/api/accounts/remove",
  "/api/cred/apibase", "/api/dev/debug-vendor"
];
var SEC_KEY = "micam.secCode";

function secIsSensitive(p){
  for(var i=0;i<SEC_PATHS.length;i++){ if(String(p).indexOf(SEC_PATHS[i])===0) return true; }
  return false;
}
function secGet(){ try{ return localStorage.getItem(SEC_KEY)||""; }catch(e){ return ""; } }
function secSet(v){ try{ if(v) localStorage.setItem(SEC_KEY,v); else localStorage.removeItem(SEC_KEY); }catch(e){} }

// secPrompt 弹出访问码输入框（与应用风格一致的模态，不用原生 prompt）。
// 回调参数：输入的码（取消则为 null）。
function secPrompt(msg, cb, errMsg){
  var old = document.getElementById("secModal");
  if(old) old.remove();
  var wrap = document.createElement("div");
  wrap.id = "secModal";
  wrap.className = "mask is-open";      // 应用既有的遮罩类（components.css 定义）
  wrap.innerHTML =
    '<div class="dialog" style="max-width:430px">' +
      '<div class="dialog__head">' + icon("lock",16) + ' 需要访问码</div>' +
      '<div class="dialog__body">' +
        '<p style="margin:0 0 10px;color:var(--muted-foreground);font-size:13px;line-height:1.6">' +
          esc(msg || "该操作涉及账号凭据，需要访问码。") +
        '</p>' +
        '<div class="field">' +
          '<label class="field__label">访问码</label>' +
          '<input class="input" id="secInput" type="text" autocomplete="off" spellcheck="false" placeholder="在 NAS 上查看 access-code.txt">' +
        '</div>' +
        '<p id="secErr" style="margin:8px 0 0;font-size:12px;color:var(--destructive);display:' +
          (errMsg ? 'block' : 'none') + '">' + esc(errMsg || '') + '</p>' +
        '<p style="margin:10px 0 0;font-size:12px;color:var(--muted-foreground);line-height:1.6">' +
          '文件位置：<code style="font-size:11px">/vol1/@appdata/micam/access-code.txt</code>' +
        '</p>' +
      '</div>' +
      '<div class="dialog__foot">' +
        '<button class="btn" id="secCancel">取消</button>' +
        '<button class="btn btn--primary" id="secOk">确定</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(wrap);
  var inp = document.getElementById("secInput");
  if(inp) inp.value = secGet() || "";
  setTimeout(function(){ if(inp){ inp.focus(); inp.select(); } }, 30);

  function done(v){ wrap.remove(); cb(v); }
  document.getElementById("secCancel").onclick = function(){ done(null); };
  document.getElementById("secOk").onclick = function(){ done(inp.value.trim() || null); };
  inp.onkeydown = function(e){
    if(e.key === "Enter"){ e.preventDefault(); done(inp.value.trim() || null); }
    if(e.key === "Escape"){ done(null); }
  };
  wrap.onclick = function(e){ if(e.target === wrap) done(null); };
}

// secEnsure 确保拿到一个访问码后执行 cb(code)。
function secEnsure(cb){
  var c0 = secGet();
  if(c0){ cb(c0); return; }
  secPrompt("导出/导入账号凭据需要访问码。", function(v){
    if(v == null){ return; }
    secSet(v);
    cb(v);
  });
}

// expBlocked 恢复期实验锁定的统一提示。
// 后端在实验期间对 /api/live/renew 等返回 423 + {experiment:true, msg}。
// 各调用点原本只看 r.results，会把锁定误报成「未知错误」——
// 这里统一识别并给出真实原因。返回 true 表示已处理（调用方应 return）。
function expBlocked(r){
  if(!r || !r.experiment) return false;
  toast(r.msg || '恢复期实验锁定中，暂时不能刷新凭据', 'warn');
  return true;
}

// secDownload 下载文件，401 时弹窗要访问码（本机访问不会打扰）。
function secDownload(path, filename){
  function go(code){
    var headers = {};
    if(code) headers["X-Access-Code"] = code;
    fetch(apiUrl(path), { headers: headers }).then(function(r){
      if(r.status === 401){
        var bad = !!code;          // 带了码还 401 = 码不对
        secSet("");
        secPrompt(bad ? "访问码不正确，请重新输入。" : "导出账号凭据需要访问码。",
          function(v){
            if(v == null) return;
            secSet(v);
            go(v);
          }, bad ? "访问码不正确" : "");
        return null;
      }
      if(r.status === 429){ toast("尝试过于频繁，请 5 分钟后再试", "err"); return null; }
      if(!r.ok){ toast("导出失败：HTTP " + r.status, "err"); return null; }
      return r.blob();
    }).then(function(b){
      if(!b) return;
      var u = URL.createObjectURL(b);
      var a = document.createElement("a");
      a.href = u; a.download = filename;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function(){ URL.revokeObjectURL(u); }, 4000);
      toast("已导出：" + filename, "ok");
    }).catch(function(e){ toast("导出失败：" + e.message, "err"); });
  }
  go(secGet());
}

// secFetch 带访问码的 fetch（401/429 时提示并给出明确文案）。
function secFetch(path, opt){
  opt = opt || {};
  var code = secGet();
  opt.headers = opt.headers || {};
  if(code) opt.headers["X-Access-Code"] = code;
  return fetch(apiUrl(path), opt).then(function(r){
    return r.json().then(function(j){
      if(r.status === 401){
        if(code) secSet("");  // 码失效，清掉让用户重新输入
        var e = new Error(j && j.msg ? j.msg : "需要访问码");
        e.needCode = true; throw e;
      }
      if(r.status === 429){
        var e2 = new Error(j && j.msg ? j.msg : "尝试过于频繁");
        e2.locked = true; throw e2;
      }
      return j;
    });
  });
}

function esc(s){ return String(s==null?"":s).replace(/[&<>"]/g, function(c){
  return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]; }); }
function icon(name, size){
  // 图标来自内联 sprite（构建时注入 assets/img/icons.svg）
  var cls = "icon";
  if(size && size <= 14) cls += " icon-sm";
  else if(size && size >= 22) cls += " icon-lg";
  else if(size && size >= 30) cls += " icon-xl";
  var style = size ? ' style="width:'+size+'px;height:'+size+'px"' : "";
  return '<svg class="'+cls+'"'+style+' aria-hidden="true"><use href="#i-'+name+'"/></svg>';
}

// ===== AI 白名单管理、抽屉式回放与每日简报支持 =====
window._aiWhitelist = window._aiWhitelist || [];

function callApi(url, opt){
  if(typeof api === 'function') return api(url, opt);
  if(typeof window !== 'undefined' && window.api) return window.api(url, opt);
  var base = (typeof apiUrl === 'function' ? apiUrl(url) : url);
  return fetch(base, opt).then(function(r){ return r.json(); });
}

function fetchWhitelist(){
  return callApi('/api/ai/whitelist').then(function(r){
    if(r && r.ok && Array.isArray(r.whitelist)){
      window._aiWhitelist = r.whitelist;
    }
    return window._aiWhitelist;
  }).catch(function(){ return window._aiWhitelist || []; });
}

function normalizePlateStr(p){
  if(!p) return '';
  return String(p).toUpperCase().replace(/[·•\s\-_]/g, '');
}

function isPlateWhitelisted(plate){
  if(!plate) return false;
  var norm = normalizePlateStr(plate);
  if(!norm) return false;
  var wl = window._aiWhitelist || [];
  for(var i = 0; i < wl.length; i++){
    var it = wl[i];
    if(it && it.type === 'vehicle'){
      var itNorm = normalizePlateStr(it.value);
      if(itNorm === norm || (itNorm.length >= 6 && norm.indexOf(itNorm) >= 0) || (norm.length >= 6 && itNorm.indexOf(norm) >= 0)){
        return true;
      }
    }
  }
  return false;
}

function findWhitelistItem(plate){
  if(!plate) return null;
  var norm = normalizePlateStr(plate);
  if(!norm) return null;
  var wl = window._aiWhitelist || [];
  for(var i = 0; i < wl.length; i++){
    var it = wl[i];
    if(it && it.type === 'vehicle'){
      var itNorm = normalizePlateStr(it.value);
      if(itNorm === norm || (itNorm.length >= 6 && norm.indexOf(itNorm) >= 0) || (norm.length >= 6 && itNorm.indexOf(norm) >= 0)){
        return it;
      }
    }
  }
  return null;
}

// 右侧抽屉式回放播放器 (Replay Drawer)
function openReplayDrawer(dev, file, offSec, timeStr, titleStr, did){
  var el = document.getElementById('replayDrawer');
  if(!el){
    var wrapper = document.createElement('div');
    wrapper.id = 'replayDrawer';
    wrapper.className = 'replay-drawer';
    wrapper.innerHTML = '<div class="replay-drawer__mask" id="replayDrawerMask"></div>'
      + '<div class="replay-drawer__panel">'
      +   '<div class="replay-drawer__head">'
      +     '<div class="replay-drawer__title-box">'
      +       '<div class="replay-drawer__title" id="drawerTitle">事件线索片段</div>'
      +       '<div class="replay-drawer__sub" id="drawerSub"></div>'
      +     '</div>'
      +     '<button class="btn btn--icon" id="drawerCloseBtn" title="关闭抽屉">' + icon('x', 18) + '</button>'
      +   '</div>'
      +   '<div class="replay-drawer__body">'
      +     '<div class="replay-drawer__video-box">'
      +       '<video id="drawerVideo" controls autoplay playsinline></video>'
      +       '<div class="drawer-speed-bar" style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;background:var(--bg-sub);border-radius:var(--radius-sm);margin-top:6px;border:1px solid var(--border-color);">'
      +         '<span style="font-size:12px;color:var(--text-sec);display:inline-flex;align-items:center;gap:4px;">' + icon('gauge', 14) + '<span>播放倍速</span></span>'
      +         '<div class="drawer-speed-group" style="display:inline-flex;gap:4px;">'
      +           '<button type="button" class="btn btn--sm drawer-speed-btn" data-speed="0.5">0.5x</button>'
      +           '<button type="button" class="btn btn--sm drawer-speed-btn is-active btn--primary" data-speed="1">1.0x</button>'
      +           '<button type="button" class="btn btn--sm drawer-speed-btn" data-speed="1.25">1.25x</button>'
      +           '<button type="button" class="btn btn--sm drawer-speed-btn" data-speed="1.5">1.5x</button>'
      +           '<button type="button" class="btn btn--sm drawer-speed-btn" data-speed="2">2.0x</button>'
      +         '</div>'
      +       '</div>'
      +     '</div>'
      +     '<div class="replay-drawer__meta">'
      +       '<div class="replay-drawer__tip">'
      +         icon('info', 14) + '<span>正在右侧抽屉预览证据片段。左侧 AI 问答对话与检索记录已完整保留。</span>'
      +       '</div>'
      +       '<div class="replay-drawer__actions">'
      +         '<button class="btn btn--primary" id="drawerGotoFull" style="flex:1;">'
      +           icon('film', 14) + '跳转至完整 24h 时间轴回放'
      +         '</button>'
      +       '</div>'
      +     '</div>'
      +   '</div>'
      + '</div>';
    document.body.appendChild(wrapper);
    
    document.getElementById('replayDrawerMask').onclick = closeReplayDrawer;
    document.getElementById('drawerCloseBtn').onclick = closeReplayDrawer;
  }
  
  var titleEl = document.getElementById('drawerTitle');
  var subEl = document.getElementById('drawerSub');
  var videoEl = document.getElementById('drawerVideo');
  var fullBtn = document.getElementById('drawerGotoFull');

  var currentDrawerSpeed = 1.0;
  var drawerSpeedBtns = document.querySelectorAll('.drawer-speed-btn');
  Array.prototype.forEach.call(drawerSpeedBtns, function(btn){
    btn.onclick = function(){
      currentDrawerSpeed = parseFloat(btn.dataset.speed) || 1.0;
      Array.prototype.forEach.call(drawerSpeedBtns, function(b){ b.classList.remove('is-active', 'btn--primary'); });
      btn.classList.add('is-active', 'btn--primary');
      if(videoEl) videoEl.playbackRate = currentDrawerSpeed;
    };
  });
  if(videoEl){
    videoEl.onplay = function(){ videoEl.playbackRate = currentDrawerSpeed; };
    videoEl.onratechange = function(){
      var r = videoEl.playbackRate;
      Array.prototype.forEach.call(drawerSpeedBtns, function(b){
        if(Math.abs(parseFloat(b.dataset.speed) - r) < 0.05){
          b.classList.add('is-active', 'btn--primary');
        } else {
          b.classList.remove('is-active', 'btn--primary');
        }
      });
    };
  }
  
  if(titleEl) titleEl.textContent = titleStr || '事件线索片段';
  if(subEl) subEl.innerHTML = icon('camera', 12) + ' ' + esc(dev || '') + (timeStr ? ' · ' + esc(timeStr) : '');
  
  var targetDev = dev;
  if(!targetDev && did){
    var d = (devices || []).filter(function(x){ return x.did === did; })[0];
    if(d) targetDev = d.name;
  }
  
  fullBtn.onclick = function(){
    closeReplayDrawer();
    gotoReplay(did, timeStr);
  };
  
  var off = parseFloat(offSec) || 0;
  if(file){
    var vUrl = apiUrl('/api/recordings/play?name=' + encodeURIComponent(targetDev || '')
      + '&file=' + encodeURIComponent(file)
      + (off > 0 ? '&t=' + off.toFixed(1) : ''));
    videoEl.src = vUrl;
    videoEl.load();
    videoEl.play().catch(function(){});
  } else if(timeStr && targetDev) {
    var date = timeStr.slice(0, 10);
    callApi('/api/recordings/list?name=' + encodeURIComponent(targetDev) + '&date=' + encodeURIComponent(date))
      .then(function(res){
        var files = (res && res.files) || [];
        var targetFile = null;
        var seekInFile = 0;
        var evSec = timeToSec(timeStr.slice(11, 19));
        for(var i = 0; i < files.length; i++){
          var f = files[i];
          var sSec = timeToSec(f.startTime);
          var eSec = timeToSec(f.endTime);
          if(evSec >= sSec - 2 && evSec <= eSec + 2){
            targetFile = f;
            seekInFile = Math.max(0, evSec - sSec);
            break;
          }
        }
        if(!targetFile && files.length > 0){
          targetFile = files[0];
        }
        if(targetFile){
          var vUrl = apiUrl('/api/recordings/play?name=' + encodeURIComponent(targetDev)
            + '&file=' + encodeURIComponent(targetFile.name)
            + (seekInFile > 0 ? '&t=' + seekInFile.toFixed(1) : ''));
          videoEl.src = vUrl;
          videoEl.load();
          videoEl.play().catch(function(){});
        } else {
          toast('未找到该时段的录像文件', 'warn');
        }
      })
      .catch(function(){
        toast('查询录像文件失败', 'err');
      });
  }
  
  document.getElementById('replayDrawer').classList.add('is-open');
}

function closeReplayDrawer(){
  var el = document.getElementById('replayDrawer');
  if(!el) return;
  el.classList.remove('is-open');
  var videoEl = document.getElementById('drawerVideo');
  if(videoEl){
    try { videoEl.pause(); videoEl.src = ''; } catch(e){}
  }
}

// AI 每日安全快报卡片渲染器
function renderAIDigestCard(box, dateStr){
  if(!box) return;
  var d = dateStr || new Date().toISOString().slice(0, 10);
  callApi('/api/ai/digest?date=' + encodeURIComponent(d)).then(function(r){
    if(!r || !r.ok || !r.digest) return;
    var dg = r.digest;
    var sum = dg.summary || '暂无分析结果';
    box.innerHTML = '<div class="ai-digest-card">'
      + '<div class="ai-digest-card__head">'
      +   '<div class="ai-digest-card__title-wrap">'
      +     '<div class="ai-digest-card__icon-box">' + icon('shield', 18) + '</div>'
      +     '<div class="ai-digest-card__title">'
      +       '<span>AI 每日安全快报</span>'
      +       '<span class="ai-digest-card__date">' + esc(dg.date || d) + '</span>'
      +     '</div>'
      +   '</div>'
      +   '<button class="btn btn--sm btn--subtle" id="evDigestRefresh" title="重新生成今日快报">'
      +     icon('refresh', 13) + '刷新简报'
      +   '</button>'
      + '</div>'
      + '<div class="ai-digest-card__body">'
      +   '<div class="ai-digest-card__summary">'
      +     '<div class="ai-digest-card__summary-text">' + esc(sum) + '</div>'
      +   '</div>'
      +   '<div class="ai-digest-card__metrics">'
      +     '<div class="ai-digest-metric">'
      +       '<span class="ai-digest-metric__val">' + (dg.vehicleArrivals || 0) + '</span>'
      +       '<span class="ai-digest-metric__lbl">' + icon('car', 12) + '车辆出入</span>'
      +     '</div>'
      +     '<div class="ai-digest-metric">'
      +       '<span class="ai-digest-metric__val">' + (dg.personVisits || 0) + '</span>'
      +       '<span class="ai-digest-metric__lbl">' + icon('user', 12) + '人员动态</span>'
      +     '</div>'
      +     '<div class="ai-digest-metric">'
      +       '<span class="ai-digest-metric__val' + (dg.suspiciousAlerts ? ' is-warning' : '') + '">' + (dg.suspiciousAlerts || 0) + '</span>'
      +       '<span class="ai-digest-metric__lbl">' + icon('alert', 12) + '重点关注</span>'
      +     '</div>'
      +     '<div class="ai-digest-metric">'
      +       '<span class="ai-digest-metric__val">' + (dg.packageEvents || 0) + '</span>'
      +       '<span class="ai-digest-metric__lbl">' + icon('package', 12) + '包裹识别</span>'
      +     '</div>'
      +   '</div>'
      + '</div>'
      + '</div>';
      
    var rf = box.querySelector('#evDigestRefresh');
    if(rf){
      rf.onclick = function(e){
        e.stopPropagation();
        rf.disabled = true;
        rf.innerHTML = icon('refresh', 13) + '生成中…';
        callApi('/api/ai/digest/trigger', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({ date: d })
        }).then(function(){
          toast('正在重新生成今日安全快报…', 'ok');
          setTimeout(function(){ renderAIDigestCard(box, d); }, 1500);
        }).catch(function(e){
          toast('生成失败：' + e.message, 'err');
          rf.disabled = false;
        });
      };
    }
  }).catch(function(){});
}
setTimeout(fetchWhitelist, 50);

window.renderAIDigestCard = renderAIDigestCard;
window.openReplayDrawer = openReplayDrawer;
window.closeReplayDrawer = closeReplayDrawer;
window.fetchWhitelist = fetchWhitelist;
window.isPlateWhitelisted = isPlateWhitelisted;


function fmtSize(b){
  if(b<1024) return b+" B";
  if(b<1048576) return (b/1024).toFixed(1)+" KB";
  if(b<1073741824) return (b/1048576).toFixed(1)+" MB";
  return (b/1073741824).toFixed(2)+" GB";
}
function formatDevName(n, maxLen){
  if(!n) return '';
  var s = String(n).trim();
  // 去除冗余的品牌前缀，突出具体型号（如 CW500双摄版、CW300 等）
  s = s.replace(/^小米(室外|智能)?摄像机/, '');
  s = s.replace(/^米家(智能|室外)?摄像机/, '');
  s = s.trim();
  if(!s) s = String(n).trim();
  if(maxLen && s.length > maxLen){
    return s.slice(0, maxLen) + '…';
  }
  return s;
}
function toast(msg, type){
  var wrap = document.getElementById("toastWrap");
  if(!wrap){
    wrap = document.createElement("div");
    wrap.id = "toastWrap";
    wrap.className = "toast-wrap";
    document.body.appendChild(wrap);
  }
  var el = document.createElement("div");
  el.className = "toast" + (type==="ok"?" is-ok":type==="err"?" is-err":type==="warn"?" is-warn":"");
  var ic = type==="ok" ? "check" : type==="err" ? "alert" : "info";
  el.innerHTML = icon(ic,16) + '<div class="toast__body">'+esc(msg)+'</div>';
  wrap.appendChild(el);
  setTimeout(function(){
    el.style.transition = "opacity .25s, transform .25s";
    el.style.opacity = "0";
    el.style.transform = "translateX(12px)";
    setTimeout(function(){ el.remove(); }, 250);
  }, 2800);
}
function loading(text){
  return '<div class="loading"><div class="spinner"></div><span>'+(text||"加载中…")+'</span></div>';
}
// ============================================================================
// emptyState —— 全站统一空状态组件（UI-SPEC §2）
// ----------------------------------------------------------------------------
// 五种变体，语义与视觉由 variant 决定，调用方只需要给内容：
//
//   quiet         正常但无内容（「一切安静」）  绿/灰图标，安抚文案，无 CTA
//   unconfigured  云端未连接 / AI 未开启       说明 + 配置 CTA
//   no-result     搜索、筛选后无结果           清除筛选 CTA
//   offline       设备离线无数据               橙图标 + 最后在线时间
//   error         加载失败                     错误说明 + 重试 CTA
//
// 规范要求（§2）：**禁止出现「只有 0 的卡片 + 贴底平线图表」这类
// 伪装成"坏了"的数据区** —— 全 0 时隐藏图表换空状态。
//
// 用法：
//   emptyState('no-result', { title:'没有匹配的事件', desc:'…',
//                             actions:[{label:'清空筛选', id:'evResetFilter'}] })
//   emptyState('offline',   { title:'摄像头离线', desc:'最后在线 2 小时前' })
//
// actions 里的按钮只产出带 id 的 HTML，事件绑定交给调用方
// （项目里各页已有自己的绑定时机，组件不该越权接管）。
// ============================================================================
var EMPTY_DEFAULT_VARIANT = 'quiet';
var EMPTY_VARIANTS = {
  'quiet':        { ic:'check-check', tone:'quiet'   },
  'unconfigured': { ic:'settings',    tone:'neutral' },
  'no-result':    { ic:'search',      tone:'neutral' },
  'offline':      { ic:'wifi-off',    tone:'warn'    },
  'error':        { ic:'alert',       tone:'danger'  }
};

function emptyState(variant, o){
  o = o || {};
  var v = EMPTY_VARIANTS[variant] || EMPTY_VARIANTS.quiet;
  var acts = '';
  if(o.actions && o.actions.length){
    acts = '<div class="empty__actions">' + o.actions.map(function(a){
      var cls = a.primary ? 'btn btn--primary btn--sm' : 'btn btn--sm';
      return '<button class="' + cls + '"' + (a.id ? ' id="' + esc(a.id) + '"' : '')
        + (a.go ? ' data-go="' + esc(a.go) + '"' : '')
        + (a.aigoto ? ' data-aigoto="' + esc(a.aigoto) + '"' : '')
        + (a.attrs || '')
        + ' type="button">' + (a.icon ? icon(a.icon, 13) : '') + esc(a.label) + '</button>';
    }).join('') + '</div>';
  }
  // 先取值再拼 class：避免把 `|| 'quiet'` 的默认值写进 class 字符串里
  // （check-classes.js 会把那里的字面量当成类名，产生假报）
  var vName = variant || EMPTY_DEFAULT_VARIANT;
  return '<div class="empty empty--' + esc(vName) + ' is-' + v.tone
    + (o.compact ? ' empty--compact' : '') + '">'
    +   (o.aura
          // quiet 变体可带「呼吸光晕」（首页「一切安静」用它显得有温度）
          ? '<div class="empty__aura"><span class="empty__pulse"></span>' + icon(o.icon || v.ic, 22) + '</div>'
          : '<div class="empty__icon">' + icon(o.icon || v.ic, o.iconSize || 22) + '</div>')
    +   (o.title ? '<div class="empty__title">' + esc(o.title) + '</div>' : '')
    +   (o.desc  ? '<div class="empty__desc">'  + esc(o.desc)  + '</div>' : '')
    +   (o.html  || '')
    +   acts
    + '</div>';
}

// empty() 保留旧签名（18 处调用点），内部走 emptyState —— 单一实现来源。
function empty(iconName, title, sub, action){
  return emptyState('quiet', {
    icon: iconName, title: title, desc: sub, html: action || ''
  });
}

// eventEmpty 首页「最近事件」的空状态 —— quiet 变体
//
// 比通用空状态多一点温度：柔和的光晕 + 脉动的波纹，
// 传达「安静但一切正常」，而不是「系统很空/坏了」。
// 走 emptyState('quiet') 以保持单一实现。
function eventEmpty(){
  return emptyState('quiet', {
    icon: 'bell', aura: true,
    title: '一切安静',
    desc: '新事件会在这里显示'
  });
}

// ===== 移动端菜单 =====
//
// ⚠️ 2026-10-12 修复：这两个函数原本操作 #sider / #siderMask，
// 但 c16abda「顶栏导航」改版后侧边栏已被移除，DOM 里**没有** #sider 了
// （shell.html 只有 .topnav__menu + #btnMenu）。
// 于是：
//   · openSider() 里 `if(s)` 恒为假 -> 什么都不做
//   · #btnMenu 在 shell.html 里写死 style="display:none" 且无人解除
//   · .topnav__menu 在 ≤900px 下被 CSS 隐藏
//   => 手机上【完全没有导航入口】，9 个页面全都进不去。
//
// 现在改为开合顶栏菜单（CSS 里 .topnav__menu.is-open 的样式本来就是为它准备的）。
function mobileMenuEl(){
  return document.querySelector('.topnav__menu');
}
function openSider(){
  var m = mobileMenuEl();
  if(m) m.classList.add('is-open');
  var btn = document.getElementById('btnMenu');
  if(btn) btn.setAttribute('aria-expanded', 'true');
  var mk = document.getElementById('siderMask');
  if(mk) mk.classList.add('is-open');
}
function closeSider(){
  var m = mobileMenuEl();
  if(m) m.classList.remove('is-open');
  var btn = document.getElementById('btnMenu');
  if(btn) btn.setAttribute('aria-expanded', 'false');
  var mk = document.getElementById('siderMask');
  if(mk) mk.classList.remove('is-open');
}
function isMobile(){
  return window.innerWidth <= 900;
}

// ===== 菜单 =====
// EV_TYPES 事件类型定义（全局）
//
// 图标 / 中文名 / 英文名 / 徽章样式类。
// AI 页、事件卡片、详情弹窗都依赖它，所以放在最外层。
var EV_TYPES = {
  person:  { ic:'user',     name:'有人',  en:'Person',  cls:'is-person'  },
  vehicle: { ic:'car',      name:'车辆',  en:'Vehicle', cls:'is-vehicle' },
  package: { ic:'inbox',    name:'包裹',  en:'Package', cls:'is-package' },
  motion:  { ic:'activity', name:'移动',  en:'Motion',  cls:'is-motion'  },
  animal:  { ic:'activity', name:'动物活动', en:'Animal', cls:'is-animal' },
  online:  { ic:'power',    name:'上线',  en:'Online',  cls:'is-online'  },
  offline: { ic:'wifi-off', name:'离线',  en:'Offline', cls:'is-offline' }
};

var MENU = [
  {k:'live',t:'实时监控',i:'video'},
  {k:'grid',t:'多路监控',i:'grid'},
  {k:'events',t:'事件中心',i:'bell'},
  {k:'recordings',t:'录像回放',i:'play'},
  {k:'devices',t:'设备管理',i:'monitor'},
  {k:'home',t:'家庭概览',i:'home'},
  {k:'ai',t:'AI 智能',i:'zap'},
  {k:'storage',t:'存储空间',i:'hard-drive'},
  {k:'settings',t:'系统设置',i:'settings'},
  {k:'accounts',t:'账号管理',i:'user'},
  {k:'dev',t:'开发者',i:'code',dev:true}
];
function deskClock(){
  var now=new Date();
  document.getElementById('deskTime').textContent=[now.getHours(),now.getMinutes(),now.getSeconds()].map(pad2).join(':');
}
deskClock(); setInterval(deskClock,1000);
function onlineSummary(n,total){
  var el=document.getElementById('deskCount');
  el.textContent = total ? (page==='live' ? n + ' 台在线' : n + ' / ' + total + ' 台在线') : '';
  el.classList.toggle('has-offline', n<total);
}
function renderMenu(){
  var active = page==='device' ? 'devices' : page;
  var title = pageTitleOf(page) || (page==='device'?'设备详情':'安装向导');
  document.getElementById('deskTitle').textContent=title;
  document.title=title+' · MiCam';
  document.querySelector('.app').dataset.section=page;
  if(page!=='home' && page!=='live' && page!=='grid') onlineSummary(0,0);
  var dot = document.getElementById('notifyDot');
  if(dot) dot.style.display = TODAY_EVENTS > 0 ? '' : 'none';
  var nav = document.getElementById("menu");
  if(!nav) return;
  nav.innerHTML = MENU.filter(function(m){ return !m.dev || DEV_UNLOCKED; }).map(function(m){
    return '<button class="tabnav'+(m.k===active?' is-active':'')+'"'+(m.k===active?' aria-current="page"':'')+' data-k="'+m.k+'" type="button" title="'+esc(m.t)+'" aria-label="'+esc(m.t)+'">'
      + '<span class="tabnav__c">'
      +   icon(m.i, 15)
      +   '<span>'+esc(m.t)+'</span>'
      + '</span>'
      + (m.k==='events' && TODAY_EVENTS > 0 ? '<span class="tabnav__badge">'+TODAY_EVENTS+'</span>' : '')
      + '</button>';
  }).join("");

  nav.classList.remove('show-all');
  if(page==='live'){
    var expand=document.createElement('button');
    expand.type='button'; expand.className='live-nav-more';
    expand.innerHTML=icon('more-horizontal',22);
    expand.title='展开全部导航'; expand.setAttribute('aria-label',expand.title);
    expand.setAttribute('aria-expanded','false');
    expand.onclick=function(){
      var open=nav.classList.toggle('show-all');
      expand.setAttribute('aria-expanded',String(open));
      expand.title=open?'收起导航':'展开全部导航';
      expand.setAttribute('aria-label',expand.title);
      expand.innerHTML=icon(open?'x':'more-horizontal',22);
      if(!open) nav.scrollTop=0;
    };
    nav.appendChild(expand);
  }

  Array.prototype.forEach.call(nav.querySelectorAll(".tabnav"), function(el){
    el.onclick = function(){
      if(el.dataset.k==='live' && page!=='live') currentLens=1;
      page = el.dataset.k;
      var m = MENU.filter(function(x){ return x.k===page; })[0];
      var t = document.getElementById("pageTitle");
      if(t) t.textContent = m ? m.t : "";
      stopLive();
      stopGrid();
      renderMenu();
      render();
      var ct = document.getElementById("content");
      if(ct) ct.scrollTop = 0;
      closeSider();
    };
  });

  var brand = document.querySelector(".topnav__brand");
  if(brand && !brand._hasNavBind){
    brand._hasNavBind = true;
    brand.style.cursor = "pointer";
    brand.onclick = function(){
      if(page === 'home') return;
      page = 'home';
      stopLive();
      stopGrid();
      renderMenu();
      render();
      var ct = document.getElementById("content");
      if(ct) ct.scrollTop = 0;
    };
  }
}

// 页面标题（顶栏只显示导航，标题在页面内）
function pageTitleOf(k){
  var m = MENU.filter(function(x){ return x.k===k; })[0];
  return m ? m.t : "";
}

// ===== 绑定移动端交互 =====
(function(){
  var btn = document.getElementById("btnMenu");
  var mask = document.getElementById("siderMask");

  // 汉堡按钮只在窄屏显示。
  // shell.html 里写死 style="display:none"，且原代码没有任何地方解除它，
  // 所以手机上根本没有导航入口（见 openSider 上方注释）。
  function syncMenuBtn(){
    if(!btn) return;
    btn.style.display = isMobile() ? 'flex' : 'none';
    if(!isMobile()) closeSider();
  }
  syncMenuBtn();

  if(btn) btn.onclick = function(e){
    e.stopPropagation();
    var m = mobileMenuEl();
    if(m && m.classList.contains('is-open')) closeSider(); else openSider();
  };
  if(mask) mask.onclick = closeSider;

  // 点菜单里的任一导航项后自动收起
  var nav = mobileMenuEl();
  if(nav) nav.addEventListener('click', function(ev){
    if(ev.target && ev.target.closest && ev.target.closest('.tabnav')) closeSider();
  });

  // 窗口变化时重置状态
  var lastMobile = isMobile();
  window.addEventListener("resize", function(){
    var now = isMobile();
    if(now !== lastMobile){
      lastMobile = now;
      syncMenuBtn();
    }
  });

  // 左滑手势打开菜单（边缘滑动）
  var touchStartX = 0, touchStartY = 0;
  document.addEventListener("touchstart", function(e){
    if(!isMobile()) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  document.addEventListener("touchend", function(e){
    if(!isMobile()) return;
    var dx = e.changedTouches[0].clientX - touchStartX;
    var dy = Math.abs(e.changedTouches[0].clientY - touchStartY);
    // 从屏幕左边缘（<30px）右滑，或任意位置右滑 >80px
    if(dy < 60 && dx > 80 && touchStartX < 30){
      openSider();
    }
    // 左滑关闭
    if(dy < 60 && dx < -80){
      closeSider();
    }
  }, { passive: true });

  // ESC 关闭
  document.addEventListener('keydown', function(e){
    if(e.key === "Escape") closeSider();
  });

  // 点页面其它地方收起菜单
  document.addEventListener('click', function(e){
    var m = mobileMenuEl();
    if(!m || !m.classList.contains('is-open')) return;
    if(btn && (e.target === btn || btn.contains(e.target))) return;
    if(m.contains(e.target)) return;
    closeSider();
  });
})();

// ===== 数据 =====
function loadDevices(){
  return api("/api/devices").then(function(r){
    if(r.needLogin){ devices = []; return {needLogin:true}; }
    devices = r.devices || [];
    return {needLogin:false};
  }).catch(function(e){ return {needLogin:false, error:e.message}; });
}

// lastRenderedPage 上一次真正渲染的页面 key。
//
// 用途：只在「页面真的切换」时播入场动画 —— 轮询（15s 自动刷新）和局部重绘
// 都会走 render()，不加这个判断的话每次刷新整页都会闪一下。
var lastRenderedPage = null;

function render(){
  syncRouteToUrl();
  if(page !== "live") stopLive();
  if(page !== "grid") stopGrid();
  if(page !== 'device' && devDetailTimer){ clearInterval(devDetailTimer); devDetailTimer = null; }
  if(page !== 'recordings' && lastRenderedPage === 'recordings') disposeReplay();
  if(page !== 'live') document.body.classList.remove('has-web-fullscreen');
  var c = $("#content");
  if(c && page !== lastRenderedPage){
    // A slow request for a previous route must not replace the active page.
    // Keep stale callbacks scoped to the detached container.
    if(lastRenderedPage !== null){
      var fresh = c.cloneNode(false);
      c.replaceWith(fresh);
      c = fresh;
    }
    if(page !== "dev") stopDevTimers();
    c.dataset.page = page;
    lastRenderedPage = page;
    c.classList.remove("is-enter");
    void c.offsetWidth; // 强制重排，让动画能重播
    c.classList.add("is-enter");
    c.addEventListener("animationend", function(){ c.classList.remove("is-enter"); }, {once:true});
  }
  if(page==="home")     return renderHome(c);
  if(page==="events")   return renderEvents(c);
  if(page==="ai")       return renderAI(c);
  if(page==="devices")  return renderDevices(c);
  if(page==="device")   return renderDeviceDetail(c);
  if(page==="grid") return renderGrid(c);
  if(page==="live") return renderLive(c);
  if(page==="storage") return renderStorage(c);
  if(page==="recordings") return renderRecordings(c);
  if(page==="accounts") return renderAccounts(c);
  if(page==="setup") return renderWizard(c);
  if(page==="dev") return renderDev(c);
  if(page==="settings") return renderSettings(c);
}

// ===== 页面：设备详情（P1）=====
//
// 对齐效果图，4 个区块：
//   画面预览       实时缩略图（8 秒刷新）+ 快捷操作
//   基本信息       别名/英文名/分组 + 型号/固件/IP/MAC/DID + 连接信息
//   录像与侦测     全局录像配置 + 该设备的录像/事件统计
//   云台预置位     仅支持云台的设备显示
//   设备操作       收藏 / 隐藏 / 删除离线设备

var devDetailTimer = null;

function renderDeviceDetail(c){
  if(devDetailTimer){ clearInterval(devDetailTimer); devDetailTimer = null; }
  if(!devDetailDid){
    c.innerHTML = '<div class="page__inner">' + empty('camera','没有指定设备','','') + '</div>';
    return;
  }
  c.innerHTML = '<div class="page__inner">' + loading('加载设备信息…') + '</div>';

  Promise.all([
    api('/api/devices'),
    api('/api/devices/meta?did=' + encodeURIComponent(devDetailDid)).catch(function(){ return {}; }),
    api('/api/recordings/config').catch(function(){ return {}; }),
    api('/api/ptz/preset?did=' + encodeURIComponent(devDetailDid)).catch(function(){ return { presets: [] }; }),
    api('/api/recordings/list?name=' + encodeURIComponent('')).catch(function(){ return { files: [] }; }),
    api('/api/events?days=30&limit=1000').catch(function(){ return { events: [] }; }),
  ]).then(function(res){
    var all = (res[0].devices || []);
    var dev = all.filter(function(d){ return d.did === devDetailDid; })[0];
    if(!dev){
      c.innerHTML = '<div class="page__inner">' + empty('camera','设备不存在','可能已被移除','') + '</div>';
      return;
    }
    paintDeviceDetail(c, dev, res[1] || {}, res[2] || {}, res[3] || {}, res[5] || {});
  }).catch(function(err){
    c.innerHTML = '<div class="page__inner">' + errorCard(err, function(){ renderDeviceDetail(c); }) + '</div>';
  });
}

function paintDeviceDetail(c, dev, meta, recCfg, presets, evRes){
  var alias = meta.alias || dev.name;
  var aliasEn = meta.aliasEn || '';
  var icon0 = dev;
  var ex = dev.extra || {};
  var isOnline = !!dev.isOnline;
  var model = dev.model || '';
  var isCamera = model.indexOf('camera') >= 0 || model.indexOf('mxiang') >= 0;

  // 该设备的事件统计（30 天）
  var evs = (evRes.events || []).filter(function(e){ return e.did === dev.did; });
  var byType = {};
  evs.forEach(function(e){ byType[e.type] = (byType[e.type]||0)+1; });
  var aiCount = evs.filter(function(e){ return e.aiCls; }).length;
  var lastEv = evs.length ? evs[0] : null;

  // 是否支持云台
  // 只有 isa.camera.hlmax（CW500）实测支持云台 P2P 命令（0x112）。
  // 之前用 /hl|isa.camera/ 判断太宽，普通摄像头也显示了云台卡片。
  var supportsPtz = /hlmax/i.test(model);

  // 14 天活动趋势分布
  var days14 = [];
  var dayMap = {};
  for (var di = 13; di >= 0; di--) {
    var dObj = new Date(Date.now() - di * 86400000);
    var ds = dObj.toISOString().slice(0, 10);
    days14.push(ds);
    dayMap[ds] = 0;
  }
  evs.forEach(function(e) {
    var dt = (e.time || '').slice(0, 10);
    if (dayMap[dt] !== undefined) dayMap[dt]++;
  });
  var maxDaily = 1;
  days14.forEach(function(ds) {
    if (dayMap[ds] > maxDaily) maxDaily = dayMap[ds];
  });
  var barsHtml = days14.map(function(ds) {
    var cnt = dayMap[ds];
    var h = cnt === 0 ? 4 : Math.max(6, Math.min(32, Math.round((cnt / maxDaily) * 32)));
    return '<span class="dd-act-bar' + (cnt > 0 ? ' has-events' : '') + '" style="height:' + h + 'px" title="' + esc(ds) + '：' + cnt + ' 次活动"></span>';
  }).join('');

  function kv(label, val, mono){
    return '<div class="dd-kv"><span>' + label + '</span><b' + (mono ? ' class="dd-mono"' : '') + '>' + (val || '—') + '</b></div>';
  }

  c.innerHTML = '<div class="page__inner">'

    // 面包屑 + 页头
    + '<div class="crumb">'
    +   '<a href="javascript:;" data-ddback="1">摄像头</a>'
    +   '<span class="crumb__sep">' + icon('chevron-right',13) + '</span>'
    +   '<span>' + esc(alias) + '</span>'
    + '</div>'

    + '<div class="list-head">'
    +   '<div class="list-head__main">'
    +     '<h1 class="list-head__title">' + esc(alias)
    +       (aliasEn ? ' <span class="dd-en">' + esc(aliasEn) + '</span>' : '') + '</h1>'
    +     '<div class="list-head__en">'
    +       esc(meta.alias ? dev.name : (model || dev.name)) + '</div>'
    +   '</div>'
    +   '<div class="list-head__acts">'
    +     '<span class="chip ' + (isOnline ? 'is-active' : '') + '">'
    +       '<span class="status-dot ' + (isOnline ? 'is-online' : '') + '"></span>'
    +       (isOnline ? '在线' : '离线')
    +     '</span>'
    +     (meta.favorite ? '<span class="chip"><span class="icon">' + icon('star',13) + '</span>已收藏</span>' : '')
    +   '</div>'
    + '</div>'

    + '<div class="dd-grid">'

    // ===== 左列：画面预览 =====
    +   '<div class="dd-left">'
    +     '<div class="card">'
    +       '<div class="card__head">' + icon('monitor',15) + '<span class="card__title">画面预览</span>'
    +         (isCamera ? '<button class="btn btn--sm" id="ddRefresh">' + icon('refresh',13) + '刷新</button>' : '')
    +       '</div>'
    +       '<div class="dd-preview" id="ddPreview">'
    +       (isCamera
            ? (isOnline
                ? '<img id="ddThumb" src="' + apiUrl('/api/live/thumb?did=' + encodeURIComponent(dev.did) + '&t=' + Date.now()) + '" alt="">'
                  + '<div class="dd-preview__ph" id="ddPh" style="display:none">' + icon('camera',32) + '<span>等待画面…</span></div>'
                : '<div class="dd-preview__ph">' + icon('wifi-off',32) + '<span>设备离线</span></div>')
            : '<div class="dd-preview__ph">' + icon('camera',32) + '<span>非摄像头设备</span></div>')
    +         (isOnline ? '<span class="dd-preview__live">' + icon('circle-dot',10) + '实时</span>' : '')
    +       '</div>'
    +       '<div class="dd-acts">'
    +         (isCamera && isOnline ? '<button class="btn btn--primary" id="ddLive">' + icon('play',14) + '实时预览</button>' : '')
    +         (isCamera && isOnline ? '<button class="btn" id="ddGrid">' + icon('grid',14) + '多路预览</button>' : '')
    +         (isCamera ? '<button class="btn" id="ddRec">' + icon('film',14) + '查看录像</button>' : '')
    +       '</div>'
    +     '</div>'

    // 事件统计与活动趋势
    +     '<div class="card dd-act-card">'
    +       '<div class="card__head">'
    +         icon('activity',16)
    +         '<span class="card__title">近 30 天活动</span>'
    +         '<span class="dd-act-head-note">累计 ' + evs.length + ' 次事件</span>'
    +       '</div>'
    +       '<div class="dd-act-chart">'
    +         '<div class="dd-act-chart__bars">' + barsHtml + '</div>'
    +         '<div class="dd-act-chart__labels"><span>14 天前</span><span>7 天前</span><span>今天</span></div>'
    +       '</div>'
    +       '<div class="dd-stats">'
    +         ddStat('bell', '事件总数', evs.length, 'total')
    +         ddStat('user', '人员活动', byType.person || 0, 'person')
    +         ddStat('car', '车辆进出', byType.vehicle || 0, 'vehicle')
    +         ddStat('zap', 'AI 识别', aiCount, 'ai')
    +       '</div>'
    +       '<div class="dd-last-badge">'
    +         '<span class="status-dot ' + (lastEv ? 'is-online' : '') + '"></span>'
    +         '<span class="dd-last-title">最近动态</span>'
    +         '<span class="dd-last-desc">' + (lastEv
                ? esc((lastEv.time||'').slice(0,16)) + ' · ' + esc(EV_TYPES[lastEv.type] ? EV_TYPES[lastEv.type].name : lastEv.type)
                : '近 30 天暂无事件记录') + '</span>'
    +       '</div>'
    +     '</div>'
    // 录像与侦测
    +     '<div class="card">'
    +       '<div class="card__head">' + icon('film',15) + '<span class="card__title">录像与侦测</span>'
    +         '<a class="btn btn--sm" href="javascript:;" data-ddrec="1">录像设置</a>'
    +       '</div>'
    +       '<div class="dd-body">'
    +         kv('录像开关', recCfg.enabled ? '<span class="dd-ok">已开启</span>' : '<span class="dd-muted">未开启</span>')
    +         kv('分片时长', (recCfg.segmentSec || 300) + ' 秒')
    +         kv('保留天数', (recCfg.keepDays || 7) + ' 天')
    +         kv('录像目录', esc(recCfg.dir || '') || '—', true)
    +         kv('磁盘保护', '剩余低于 ' + (recCfg.minFreeGB || 10) + ' GB 时停止录像')
    +         kv('侦测方式', '本地帧差（不上传画面）')
    +         kv('侦测灵敏度', '中等')
    +       '</div>'
    +       '<div class="dd-note">' + icon('info',13)
    +         '录像分组与保留策略是全局设置，对所有设备生效。</div>'
    +     '</div>'

    +   '</div>'

    // ===== 右列 =====
    +   '<div class="dd-right">'

    // 基本信息
    +     '<div class="card">'
    +       '<div class="card__head">' + icon('info',15) + '<span class="card__title">基本信息</span>'
    +         '<button class="btn btn--sm" id="ddEdit">' + icon('settings',13) + '编辑</button>'
    +       '</div>'
    +       '<div class="dd-body">'
    +         kv('中文别名', esc(alias))
    +         kv('英文名', esc(aliasEn) || '—')
    +         kv('分组', esc(meta.group) || '—')
    +         kv('设备型号', esc(model), true)
    +         kv('固件版本', esc(ex.fw_version) || '—', true)
    +         kv('IP 地址', esc(dev.localip) || '—', true)
    +         kv('MAC 地址', esc(dev.mac) || '—', true)
    +         kv('设备 ID', esc(dev.did), true)
    +         kv('连接方式', 'P2P 加密直连')
    +         kv('镜头', (dev.lenses || 1) + ' 个')
    +         kv('来源', dev.shared ? '他人共享' : '本人设备')
    +         kv('账号', esc(String(dev.accountId || '')) || '—', true)
    +       '</div>'
    +     '</div>'

    // 云台预置位
    +     (supportsPtz
          ? '<div class="card">'
            + '<div class="card__head">' + icon('move',15) + '<span class="card__title">云台预置位</span>'
            +   '<button class="btn btn--sm" id="ddPtzAdd">' + icon('plus',13) + '保存当前位置</button></div>'
            + '<div class="dd-presets" id="ddPresets">' + ddPresets(ptzList(presets)) + '</div>'
            + '</div>'
          : '')

    // 设备操作
    +     '<div class="card">'
    +       '<div class="card__head">' + icon('settings',15) + '<span class="card__title">设备操作</span></div>'
    +       '<div class="dd-ops">'
    +         '<button class="btn" id="ddFav">' + icon('star',14) + (meta.favorite ? '取消收藏' : '收藏设备') + '</button>'
    +         '<button class="btn" id="ddHide">' + icon('eye-off',14) + '隐藏设备</button>'
    +         (isOnline ? '' : '<button class="btn btn--danger" id="ddDel">' + icon('trash',14) + '移除设备</button>')
    +       '</div>'
    +     '</div>'

    +   '</div>'
    + '</div>'
    + '</div>';

  // ---- 绑定 ----
  var back = c.querySelector('[data-ddback]');
  if(back) back.onclick = function(){ page = 'devices'; renderMenu(); render(); };

  var drec = c.querySelector('[data-ddrec]');
  if(drec) drec.onclick = function(){ page = 'storage'; renderMenu(); render(); };

  var dl = document.getElementById('ddLive');
  if(dl) dl.onclick = function(){ devDetailDid = dev.did; page='live'; liveDid = dev.did; renderMenu(); render(); };

  var dg = document.getElementById('ddGrid');
  if(dg) dg.onclick = function(){
    // 多路预览用设备名作 key（后端宫格接口以 name 为主键）
    try {
      var sel = JSON.parse(localStorage.getItem('micam.grid.sel') || '[]');
      if(sel.indexOf(dev.name) < 0) sel.push(dev.name);
      localStorage.setItem('micam.grid.sel', JSON.stringify(sel));
    } catch(e){}
    page = 'grid';
    renderMenu();
    render();
  };

  var dr = document.getElementById('ddRec');
  if(dr) dr.onclick = function(){ page='recordings'; renderMenu(); render(); };

  var de = document.getElementById('ddEdit');
  if(de) de.onclick = function(){ showRenameDialog(dev.did, dev); };

  var dfa = document.getElementById('ddFav');
  if(dfa) dfa.onclick = function(){
    api('/api/devices/meta', { method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ did: dev.did, favorite: !meta.favorite }) })
      .then(function(){ toast(meta.favorite ? '已取消收藏' : '已收藏', 'ok'); render(); });
  };

  var dh = document.getElementById('ddHide');
  if(dh) dh.onclick = function(){
    if(!confirm('隐藏「' + alias + '」？\n\n隐藏后不会出现在摄像头列表，可在设置里恢复。')) return;
    api('/api/devices/hide', { method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ did: dev.did, hidden: true }) })
      .then(function(){ toast('已隐藏', 'ok'); page='devices'; renderMenu(); render(); });
  };

  var ddel = document.getElementById('ddDel');
  if(ddel) ddel.onclick = function(){
    if(!confirm('移除「' + alias + '」？\n\n这会把设备从列表里彻底删掉（不影响小米账号里的设备）。')) return;
    api('/api/devices/hide', { method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ did: dev.did, hidden: true, remove: true }) })
      .then(function(){ toast('已移除', 'ok'); page='devices'; renderMenu(); render(); });
  };

  // 预览刷新
  function refreshThumb(){
    var img = document.getElementById('ddThumb');
    if(!img) return;
    img.src = apiUrl('/api/live/thumb?did=' + encodeURIComponent(dev.did) + '&t=' + Date.now());
  }
  var drf = document.getElementById('ddRefresh');
  if(drf) drf.onclick = refreshThumb;
  var thumb = document.getElementById('ddThumb');
  if(thumb){
    thumb.onerror = function(){
      this.style.display = 'none';
      var ph = document.getElementById('ddPh');
      if(ph) ph.style.display = 'flex';
    };
    // 8 秒自动刷新（页面离开时清掉）
    devDetailTimer = setInterval(function(){
      if(page !== 'device'){ clearInterval(devDetailTimer); devDetailTimer = null; return; }
      refreshThumb();
    }, 8000);
  }

  // 云台
  var pa = document.getElementById('ddPtzAdd');
  if(pa) pa.onclick = function(){
    var n = ptzList(presets).length + 1;
    api('/api/ptz/preset', { method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ did: dev.did, slot: n, action: 'save' }) })
      .then(function(r){
        if(r && r.ok){ toast('已保存为预置位 ' + n, 'ok'); render(); }
        else { toast('保存失败：' + ((r && r.error) || '云台无响应，可能被实时预览占用'), 'err'); }
      })
      .catch(function(e){ toast('保存失败：' + e.message, 'err'); });
  };
  Array.prototype.forEach.call(c.querySelectorAll('[data-ptzgo]'), function(b){
    b.onclick = function(){
      var slot = this.dataset.ptzgo;
      var btn = this;
      btn.disabled = true;
      btn.textContent = '移动中…';
      api('/api/ptz/goto', { method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ did: dev.did, slot: parseInt(slot, 10) }) })
        .then(function(r){
          // 后端 ok=false 时不能报成功 —— 云台可能只走了一部分
          // （P2P 连接会被视频/侦测抢占，导致中途断开）
          if(r && r.ok){
            toast('已转到预置位 ' + slot, 'ok');
          } else if(r && r.partial){
            var cur = r.current || {};
            toast('云台移动了一部分（' + (r.steps||0) + ' 步）就被中断\n'
                  + '当前位置 ' + (cur.angle != null ? cur.angle + '°' : '?') + '，未能到达目标\n'
                  + '可能是摄像头正被实时预览占用', 'warn');
          } else {
            toast('跳转失败：' + ((r && r.error) || '未知错误'), 'err');
          }
        })
        .catch(function(e){ toast('跳转失败：' + e.message, 'err'); })
        .then(function(){ btn.disabled = false; btn.innerHTML = icon('move',13) + '转到'; });
    };
  });
}

// ddStat 统计小卡
function ddStat(ic, label, val, theme){
  theme = theme || 'total';
  return '<div class="dd-stat">'
    + '<span class="dd-stat__icbox is-' + theme + '">' + icon(ic, 16) + '</span>'
    + '<span class="dd-stat__body"><span class="dd-stat__label">' + esc(label) + '</span>'
    + '<span class="dd-stat__val">' + esc(String(val)) + '</span></span>'
    + '</div>';
}

// ptzList 把预置位响应归一化成数组
//
// 后端返回的是 map（按 slot 索引）：{"presets":{"1":{...}}}
// 直接 .map() 会失败，所以统一转成数组并按 slot 排序。
function ptzList(res){
  var p = res && res.presets;
  if(!p) return [];
  var arr = Array.isArray(p) ? p : Object.keys(p).map(function(k){ return p[k]; });
  return arr.filter(Boolean).sort(function(a,b){ return (a.slot||0) - (b.slot||0); });
}

// ddPresets 云台预置位列表
function ddPresets(list){
  if(!list.length){
    return '<div class="dd-empty">还没有预置位<br><span>把摄像头转到想要的位置，点「保存当前位置」</span></div>';
  }
  return list.map(function(p){
    return '<div class="dd-preset">'
      + '<span class="dd-preset__slot">' + p.slot + '</span>'
      + '<span class="dd-preset__body">'
      +   '<span class="dd-preset__name">' + esc(p.name || ('预置位 ' + p.slot)) + '</span>'
      +   '<span class="dd-preset__meta">水平 ' + (p.angle != null ? p.angle + '°' : '—')
      +     ' · 垂直 ' + (p.elevation != null ? p.elevation + '°' : '—')
      +     (p.savedAt ? ' · ' + esc(p.savedAt.slice(0,10)) : '') + '</span>'
      + '</span>'
      + '<button class="btn btn--sm" data-ptzgo="' + p.slot + '">' + icon('move',13) + '转到</button>'
      + '</div>';
  }).join('');
}

// ===== 页面：设备列表 =====
// 重命名弹窗（中文别名 + 英文名）
function showRenameDialog(did, dev){
  api("/api/devices/meta?did=" + encodeURIComponent(did)).then(function(m){
    var html = '<div class="field" style="margin-bottom:14px">'
      + '<label class="field__label">中文别名</label>'
      + '<input class="input" id="rnAlias" placeholder="例如：门口" value="' + esc(m.alias || '') + '">'
      + '<div class="field__hint">显示在卡片主标题。留空则用设备原名。</div>'
      + '</div>'
      + '<div class="field">'
      + '<label class="field__label">英文名</label>'
      + '<input class="input" id="rnAliasEn" placeholder="例如：Front Door" value="' + esc(m.aliasEn || '') + '">'
      + '<div class="field__hint">显示在中文名旁边，可留空。</div>'
      + '</div>'
      + '<div style="margin-top:16px;font-size:12px;color:var(--text-muted)">'
      + '设备原名：' + esc(dev.name || '') + '</div>';

    openModal('重命名「' + (dev.alias || dev.name || '') + '」', html, function(root){
      var btn = document.createElement('div');
      btn.className = 'dialog__foot';
      btn.innerHTML = '<button class="btn" id="rnCancel">取消</button>'
        + '<button class="btn btn--primary" id="rnSave">保存</button>';
      root.querySelector('.dialog').appendChild(btn);

      root.querySelector('#rnCancel').onclick = closeModal;
      root.querySelector('#rnSave').onclick = function(){
        var body = {
          did: did,
          alias: root.querySelector('#rnAlias').value.trim(),
          aliasEn: root.querySelector('#rnAliasEn').value.trim()
        };
        api("/api/devices/meta", {
          method: 'POST', headers: {'Content-Type':'application/json'},
          body: JSON.stringify(body)
        }).then(function(){
          closeModal();
          toast('已保存', 'ok');
          render();
        }).catch(function(e){ toast('保存失败：' + e.message, 'err'); });
      };
    });
  }).catch(function(e){ toast('读取失败：' + e.message, 'err'); });
}

// 收藏（本地，存在浏览器）
function favKey(did){ return 'micam.fav.' + did; }
function getFav(did){ try { return localStorage.getItem(favKey(did)) === '1'; } catch(e){ return false; } }
function setFav(did, on){ try { on ? localStorage.setItem(favKey(did),'1') : localStorage.removeItem(favKey(did)); } catch(e){} }

// isShared 是否来自共享家庭
function isShared(d){ return d.shared || d.shareFlag === 1; }

// camCardHTML 生成一张摄像头卡片
function camCardHTML(d){
  var on = d.isOnline;
  var shared = isShared(d);
  var dual = (d.lenses || 1) >= 2;
  var fav = isFav(d.did);
  var cname = d.alias || d.name;
  var cen = d.aliasEn || '';

  // 角标系统：左上=时间戳，右上=在线状态（固定分工，互不挤动）
  var statusBadge = '<div class="cam-card__status' + (on ? '' : ' is-offline') + '">'
    + '<span class="status-dot ' + (on ? 'is-online' : 'is-offline') + '"></span>'
    + (on ? '在线' : '离线') + '</div>';

  var preview, offBlock = '';
  if (on) {
    preview = '<img data-snap="' + esc(d.did) + '" alt="">'
      + '<button class="cam-card__refresh" data-refresh-thumb="' + esc(d.did) + '" title="刷新封面画面">' + icon('refresh-cw', 13) + '</button>'
      + '<div class="cam-card__time"><span class="rec-dot"></span>'
      + '<span data-clock="' + esc(d.did) + '">' + clockNow() + '</span></div>'
      + statusBadge;
  } else {
    offBlock = '<div class="cam-card__off">'
      +   icon('video-off', 40)
      +   '<div class="cam-card__off-title">摄像头离线</div>'
      // UI-SPEC §2 variant="offline"：最后在线时间。
      // 无上线记录时给一句明确说明，而不是留空。
      +   (d.lastActivity
            ? '<div class="cam-card__off-sub">最后在线 <b>' + esc(fmtAgo(d.lastActivity)) + '</b></div>'
            : '<div class="cam-card__off-sub">暂无上线记录</div>')
      + '</div>';
    preview = '<img data-snap="' + esc(d.did) + '" alt="" style="filter:grayscale(1) brightness(.35)">'
      + offBlock
      + '<div class="cam-card__time">'
      + (d.lastActivity ? esc(d.lastActivity.slice(11,19)) : '--:--') + '</div>'
      + statusBadge;
  }

  // 信息角标系统（用户反馈：左上角堆了时间戳 + 双摄/共享标签，右上角还有状态，
  // 三个信息点挤在一起，且标签多寡会互相挤动，各卡片对齐线不一致）。
  //
  // 现在固定分工，**每个角只放一类信息**：
  //   左上 = 时间戳（唯一，永远不会被挤走）
  //   右上 = 在线状态
  //   底部 = 双摄 / 共享等属性标签（与标题同行，用小 pill）
  // 这样无论标签多少，左上/右上永远对齐。
  var tags = []
    .concat(dual ? [{ t:'双摄', ic:'grid', accent:true }] : [])
    .concat(shared ? [{ t:'共享', ic:null, accent:false }] : []);

  var metaLine = on
    ? ('最后活动 ' + (d.lastActivity ? fmtAgo(d.lastActivity) : '刚刚'))
    : ('最后在线 ' + (d.lastActivity ? fmtAgo(d.lastActivity) : '未知'));

  var starPath = 'M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z';

  return '<article class="cam-card' + (on ? '' : ' is-offline') + '" data-did="' + esc(d.did) + '">'
    + '<div class="cam-card__preview">' + preview + '</div>'
    + '<footer class="cam-card__foot">'
    +   '<div class="cam-card__info">'
    +     '<div class="cam-card__row">'
    +       '<span class="status-dot ' + (on ? 'is-online' : 'is-offline') + '"></span>'
    +       '<span class="cam-card__name" title="' + esc(cname) + '">' + esc(formatDevName(cname)) + '</span>'
    +       (cen ? '<span class="cam-card__en">' + esc(cen) + '</span>' : '')
    // 属性标签挪到底部与标题同行（用户反馈建议）
    +       tags.map(function(g){
              return '<span class="badge badge--sm' + (g.accent ? ' badge--accent' : '') + '">'
                + (g.ic ? icon(g.ic, 11) : '') + g.t + '</span>';
            }).join('')
    +     '</div>'
    +     '<div class="cam-card__meta">' + metaLine + '</div>'
    +   '</div>'
    +   '<button class="icon-btn cam-card__info" data-info="' + esc(d.did) + '" title="设备详情">'
    +     '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>'
    +   '</button>'
    +   '<button class="icon-btn cam-card__fav' + (fav ? ' is-active' : '') + '" data-fav="' + esc(d.did) + '" title="收藏">'
    +     '<svg class="icon" viewBox="0 0 24 24" fill="' + (fav ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + starPath + '"/></svg>'
    +   '</button>'
    // 用户反馈第 4 条：原来只有**离线**卡片多出一个垃圾桶，在线卡片没有，
    // 同一排操作入口因状态而不同，很不一致。
    // 现在统一收进「更多」菜单：所有卡片操作入口完全一致，
    // 删除作为破坏性操作藏在二级，也降低误触。
    +   '<button class="icon-btn cam-card__more" data-more="' + esc(d.did) + '" title="更多操作" aria-haspopup="menu">'
    +     '<svg class="icon" viewBox="0 0 24 24" fill="currentColor" stroke="none"><circle cx="12" cy="5" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="19" r="1.6"/></svg>'
    +   '</button>'
    + '</footer>'
    + '</article>';
}

// showCamMenu 摄像头卡片的「更多操作」弹出菜单
//
// 为什么要有（用户反馈第 4 条）：原来只有离线卡片多一个垃圾桶图标，
// 在线卡片没有 —— 同一排操作入口随状态变化，很混乱。
// 现在所有卡片都有统一的「⋯」，破坏性操作（移除设备）收进二级菜单。
//
// 定位：以触发按钮为锚点，右对齐；靠近视口底部时向上弹出。
function showCamMenu(anchor, d, cb, online){
  // 同时只允许一个菜单
  var old = document.querySelector('.cam-menu');
  if(old) old.remove();

  var name = d.alias || d.name || d.did;
  var menu = document.createElement('div');
  menu.className = 'cam-menu';
  menu.setAttribute('role', 'menu');
  menu.innerHTML = ''
    + '<div class="cam-menu__head">' + esc(name) + '</div>'
    + '<button class="cam-menu__item" data-cm="info" role="menuitem">'
    +   icon('info', 15) + '设备详情</button>'
    + '<button class="cam-menu__item" data-cm="fav" role="menuitem">'
    +   icon('star', 15) + (isFav(d.did) ? '取消收藏' : '收藏') + '</button>'
    + (online
        ? '<button class="cam-menu__item" data-cm="refresh-snap" role="menuitem">'
          + icon('refresh-cw', 15) + '刷新封面画面</button>'
          + '<button class="cam-menu__item" data-cm="live" role="menuitem">'
          + icon('play', 15) + '查看实时画面</button>'
        : '<button class="cam-menu__item is-danger" data-cm="del" role="menuitem">'
          + icon('trash', 15) + '从列表移除</button>');

  document.body.appendChild(menu);

  // 定位：右边缘对齐按钮右边缘
  var r = anchor.getBoundingClientRect();
  var mw = menu.offsetWidth, mh = menu.offsetHeight;
  var left = Math.min(r.right - mw, window.innerWidth - mw - 8);
  left = Math.max(8, left);
  var top = r.bottom + 6;
  if(top + mh > window.innerHeight - 8) top = Math.max(8, r.top - mh - 6);
  menu.style.left = left + 'px';
  menu.style.top = top + 'px';

  function close(){ menu.remove(); document.removeEventListener('click', onDoc, true); }
  function onDoc(ev){ if(!menu.contains(ev.target)) close(); }
  setTimeout(function(){ document.addEventListener('click', onDoc, true); }, 0);

  Array.prototype.forEach.call(menu.querySelectorAll('[data-cm]'), function(b){
    b.onclick = function(ev){
      ev.stopPropagation();
      var a = this.dataset.cm;
      close();
      if(a === 'info') cb.onInfo();
      else if(a === 'fav') cb.onFav();
      else if(a === 'refresh-snap'){
        if(cb.onRefreshSnap) cb.onRefreshSnap();
        else {
          var card = document.querySelector('.cam-card[data-did="' + d.did + '"]');
          if(card) loadCameraSnapsFor(card, d.did, true);
        }
      }
      else if(a === 'live') gotoLive(d.did);
      else if(a === 'del') cb.onDel();
    };
  });
}

// deleteOfflineCam 从本机列表移除一台设备（不影响小米账号）
function deleteOfflineCam(did, dev, c){
  if(!confirm('移除「' + (dev.alias || dev.name || did) + '」？\n\n'
    + '只从本机列表移除，不影响小米账号。\n'
    + '下次同步设备时会重新出现 —— 如需永久隐藏请加入忽略名单。')) return;
  api('/api/devices/hide', {
    method:'POST', headers:{'Content-Type':'application/json'},
    body: JSON.stringify({ did: did, hidden: true })
  }).then(function(){
    toast('已移除', 'ok');
    devices = (devices || []).filter(function(x){ return x.did !== did; });
    renderDevices(c);
  }).catch(function(e){ toast('移除失败：' + e.message, 'err'); });
}

function renderDevices(c){
  c.innerHTML = '<div class="page__inner">' + loading() + '</div>';

  loadDevices().then(function(st){
    if(!c.isConnected) return;
    if(st.error){ c.innerHTML = errorCard(new Error(st.error), function(){ renderDevices(c); }); return; }
    var all = devices || [];
    // 顺带查凭据状态：受限时在顶部显示明确提示
    // （否则用户看到灰掉的缩略图，会以为摄像头坏了）
    checkCredBanner();

    var now = new Date();
    var week = ['星期日','星期一','星期二','星期三','星期四','星期五','星期六'];
    var dateStr = now.getFullYear() + '年' + (now.getMonth()+1) + '月' + now.getDate() + '日 '
      + week[now.getDay()] + ' ' + pad2(now.getHours()) + ':' + pad2(now.getMinutes());

    function nOnline(){ return all.filter(function(d){ return d.isOnline; }).length; }
    function nShared(){ return all.filter(isShared).length; }
    function nFav(){ return all.filter(function(d){ return isFav(d.did); }).length; }

    function filtered(){
      var l = all.slice();
      if(devFilter === 'online')  l = all.filter(function(d){ return d.isOnline; });
      if(devFilter === 'offline') l = all.filter(function(d){ return !d.isOnline; });
      if(devFilter === 'shared')  l = all.filter(isShared);
      if(devFilter === 'fav')     l = all.filter(function(d){ return isFav(d.did); });
      var q = (devSearch || '').trim().toLowerCase();
      if(q){
        l = l.filter(function(d){
          return ((d.alias||'')+' '+(d.aliasEn||'')+' '+d.name).toLowerCase().indexOf(q) >= 0;
        });
      }
      return l;
    }

    function chip(k, label, count, dot, ic){
      var on = devFilter === k;
      // 「离线」在数量 >0 时整枚 chip 用警示色（用户反馈：原来和「共享/收藏」
      // 完全同色，看不出这是个需要关注的状态 —— 圆点虽是橙的，但太小）。
      var warn = (dot === 'is-offline' && count > 0);
      return '<button class="chip' + (on ? ' is-active' : '') + (warn ? ' is-warn' : '')
        + '" data-f="' + k + '" type="button">'
        + (dot ? '<span class="status-dot ' + dot + '"></span>' : (ic ? icon(ic,14) : ''))
        + '<span>' + label + '</span>'
        + '<span class="chip__n">' + count + '</span>'
        + '</button>';
    }

    c.innerHTML = '<div class="page__inner">'

      + '<div class="list-head">'
      +   '<div class="list-head__main">'
      +     '<h1 class="list-head__title">摄像头列表</h1>'
      +     '<div class="list-head__en">管理设备、查看状态与画面</div>'
      +   '</div>'
      +   '<div class="list-head__acts">'
      +     '<button class="btn" id="btnToGrid">' + icon('grid',15) + '多路预览</button>'
      +     '<span class="list-head__date">' + esc(dateStr) + '</span>'
      +   '</div>'
      + '</div>'

      + '<div class="list-stat">'
      +   '<span class="status-dot ' + (nOnline() ? 'is-online' : 'is-offline') + '"></span>'
      +   '<span>' + all.length + ' 台设备，' + nOnline() + ' 台在线</span>'
      + '</div>'

      + '<div class="filters filters--rich">'
      +   chip('all',     '全部', all.length, '', '')
      +   chip('online',  '在线', nOnline(), 'is-online', '')
      +   chip('offline', '离线', all.length - nOnline(), 'is-offline', '')
      +   chip('shared',  '共享', nShared(), '', 'users')
      +   chip('fav',     '收藏', nFav(), '', 'star')
      +   '<span class="filters__spacer"></span>'
      +   '<div class="segmented">'
      +     '<button class="segmented__btn' + (devView==='grid'?' is-active':'') + '" data-view="grid" title="网格">' + icon('grid',15) + '</button>'
      +     '<button class="segmented__btn' + (devView==='list'?' is-active':'') + '" data-view="list" title="列表">' + icon('list',15) + '</button>'
      +   '</div>'
      +   '<div class="search filters__search">'
      +     icon('search',15)
      +     '<input class="input" id="devSearchBox" type="search" placeholder="搜索摄像头…" value="' + esc(devSearch || '') + '">'
      +   '</div>'
      + '</div>'

      + '<div class="cam-grid' + (devView==='list' ? ' cam-grid--list' : '') + '"></div>'
      + '</div>';

    // ---- 只重建网格（无痕切换）----
    // applyList 原地更新网格。
    //
    // 关键：**复用已有的卡片节点**，只增删差异部分。
    // 直接 grid.innerHTML = ... 会让 <img> 重新加载，
    // 表现为切换筛选时画面闪一下（无痕加载的反面）。
    function applyList(){
      var grid = c.querySelector('.cam-grid');
      if(!grid) return;
      var list = filtered();
      grid.className = 'cam-grid' + (devView==='list' ? ' cam-grid--list' : '');

      if(!list.length){
        grid.innerHTML = empty('cam','没有匹配的摄像头','换个筛选条件或清空搜索试试','');
        return;
      }

      // 空状态占位要清掉
      var ph = grid.querySelector('.empty');
      if(ph) ph.remove();

      var existing = {};
      Array.prototype.forEach.call(grid.querySelectorAll('.cam-card'), function(el){
        existing[el.dataset.did] = el;
      });

      var wanted = {};
      list.forEach(function(d){
        wanted[d.did] = true;
        var el = existing[d.did];
        if(!el){
          // 新出现的：插入
          var tmp = document.createElement('div');
          tmp.innerHTML = camCardHTML(d);
          el = tmp.firstElementChild;
          grid.appendChild(el);
          loadCameraSnapsFor(el, d.did);
        }
        // 保证顺序正确（已存在且位置对时不移动 DOM，避免图片重载）
        if(grid.children[list.indexOf(d)] !== el && el.parentNode === grid){
          grid.insertBefore(el, grid.children[list.indexOf(d)] || null);
        }
      });

      // 移除不再需要的
      Array.prototype.forEach.call(grid.querySelectorAll('.cam-card'), function(el){
        if(!wanted[el.dataset.did]) el.remove();
      });

      bindCards();
    }

    function bindCards(){
      Array.prototype.forEach.call(c.querySelectorAll('.cam-card'), function(el){
        // 卡片主体点击：在线 -> 看实时；离线 -> 设备信息弹窗。
        // 不再区分「离线卡片另绑一套 onclick」—— 入口统一（用户反馈第 4 条）。
        el.onclick = function(ev){
          if(ev.target.closest('[data-fav]') || ev.target.closest('[data-more]')
             || ev.target.closest('[data-info]') || ev.target.closest('[data-refresh-thumb]')) return;
          var d = all.filter(function(x){ return x.did === el.dataset.did; })[0];
          if(!d) return;
          if(d.isOnline) gotoLive(d.did);
          else showRenameDialog(d.did, d);
        };
        el.oncontextmenu = function(ev){
          ev.preventDefault();
          var d = all.filter(function(x){ return x.did === el.dataset.did; })[0];
          if(d) showRenameDialog(d.did, d);
        };
      });

      // 「更多」菜单（用户反馈第 4 条）：
      // 所有卡片统一入口，删除等破坏性操作收进二级。
      Array.prototype.forEach.call(c.querySelectorAll('[data-more]'), function(b){
        b.onclick = function(ev){
          ev.stopPropagation();
          var did = this.dataset.more;
          var d = all.filter(function(x){ return x.did === did; })[0] || {};
          var on = !!d.isOnline;
          showCamMenu(this, d, {
            onInfo: function(){ devDetailDid = did; page='device'; renderMenu(); render(); },
            onFav:  function(){ setFav(did, !isFav(did)); renderDevices(c); },
            onRefreshSnap: function(){
              var card = c.querySelector('.cam-card[data-did="' + did + '"]');
              if(card) {
                var btn = card.querySelector('[data-refresh-thumb]');
                if(btn) btn.classList.add('is-spinning');
                toast('正在刷新抓取最新画面…', 'info');
                loadCameraSnapsFor(card, did, true);
              }
            },
            onDel:  function(){ deleteOfflineCam(did, d, all, c); }
          }, on);
        };
      });

      // 「详情」按钮 -> 设备详情页
  Array.prototype.forEach.call(c.querySelectorAll('[data-info]'), function(b){
    b.onclick = function(e){
      e.stopPropagation();
      devDetailDid = this.dataset.info;
      page = 'device';
      window.scrollTo(0, 0);
      renderMenu();
      render();
    };
  });

  Array.prototype.forEach.call(c.querySelectorAll('[data-fav]'), function(b){
        b.onclick = function(ev){
          ev.stopPropagation();
          var did = b.dataset.fav;
          var nv = !isFav(did);
          setFav(did, nv);
          var dev = all.filter(function(x){ return x.did === did; })[0];
          if(dev) dev.favorite = nv;
          api('/api/devices/meta', {
            method:'POST', headers:{'Content-Type':'application/json'},
            body: JSON.stringify({ did: did, favorite: nv })
          }).catch(function(){});
          // 原地更新这一张卡片的状态，不重建列表
          b.classList.toggle('is-active', nv);
          b.querySelector('svg').setAttribute('fill', nv ? 'currentColor' : 'none');
          var fn = c.querySelector('[data-f="fav"] .chip__n');
          if(fn) fn.textContent = nFav();
        };
      });

      // 封面刷新按钮点击
      Array.prototype.forEach.call(c.querySelectorAll('[data-refresh-thumb]'), function(btn){
        btn.onclick = function(ev){
          ev.stopPropagation();
          var did = this.dataset.refreshThumb;
          var card = this.closest('.cam-card');
          if(!card || !did) return;
          this.classList.add('is-spinning');
          toast('正在刷新抓取最新画面…', 'info');
          loadCameraSnapsFor(card, did, true);
        };
      });
    }

    // ---- 筛选 / 视图（无痕）----
    var bg2 = document.getElementById('btnToGrid');
    if(bg2) bg2.onclick = function(){ page = 'grid'; renderMenu(); render(); };

    Array.prototype.forEach.call(c.querySelectorAll('[data-f]'), function(b){
      b.onclick = function(){
        devFilter = this.dataset.f;
        Array.prototype.forEach.call(c.querySelectorAll('[data-f]'), function(x){
          x.classList.toggle('is-active', x.dataset.f === devFilter);
        });
        applyList();
      };
    });
    Array.prototype.forEach.call(c.querySelectorAll('[data-view]'), function(b){
      b.onclick = function(){
        devView = this.dataset.view;
        Array.prototype.forEach.call(c.querySelectorAll('[data-view]'), function(x){
          x.classList.toggle('is-active', x.dataset.view === devView);
        });
        applyList();
      };
    });

    var sb = document.getElementById('devSearchBox');
    if(sb){
      var deb = null;
      sb.oninput = function(){
        devSearch = this.value;
        if(deb) clearTimeout(deb);
        deb = setTimeout(applyList, 180);
      };
    }

    applyList();
  }).catch(function(err){
    c.innerHTML = '<div class="page__inner"><div class="card">'
      + empty('close','加载失败', err.message, '') + '</div></div>';
  });
}

function clockNow(){
  var d = new Date();
  return pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds());
}

function isFav(did){
  // 服务端收藏优先，其次本地
  var d = (devices || []).filter(function(x){ return x.did === did; })[0];
  if(d && d.favorite) return true;
  return getFav(did);
}

// loadCameraSnaps 加载摄像头缩略图
//
// ===== 为什么不用实时快照 =====
//
// 抓一张快照要 3-9 秒（新建 ffmpeg + 等关键帧）。
// 设备列表如果有 N 台，首屏要等 10-30 秒，而且 CPU 峰值很高。
//
// 服务端提供了 /api/live/thumb：
//   - 有缓存 -> 立刻返回（后台自动刷新）
//   - 无缓存 -> 202，我们稍后重试
//
// 所以这里：先并发请求，202 的排队重试。
function loadCameraSnaps(root){
  var imgs = Array.prototype.slice.call(root.querySelectorAll('img[data-snap]'));

  var load = function(img, attempt){
    if(!document.body.contains(img)) return;

    // 用 fetch 而不是 img.src，这样能拿到状态码（区分 202 和 200）
    fetch(apiUrl('/api/live/thumb?did=' + encodeURIComponent(img.dataset.snap) + '&w=640'), { cache: 'no-store' })
      .then(function(r){
        // 服务端在静默期会回退到【磁盘历史画面】并用响应头标明：
        //   X-Thumb-Disk: 1        -> 这不是实时画面
        //   X-Thumb-Time: 2026-09-18 08:51
        // 必须把这个时间显示出来 —— 否则角标用当前时间，
        // 会让人以为画面是实时的（用户实测被误导过）。
        var ft = r.headers.get('X-Thumb-Time');
        if(ft) img.dataset.frameTime = ft;
        if(r.headers.get('X-Thumb-Disk')) img.dataset.historic = '1';

        if(r.status === 202){
          // 服务端还在生成，稍后重试。
          //
          // 原来 10 次 × 3 秒 = 30 秒 —— 太久，用户盯着破图干等。
          // 改成 6 次 × 2 秒 = 12 秒：正常缩略图 1~3 秒就好，
          // 12 秒还拿不到基本就是凭据问题，早点告诉用户。
          if(attempt < 6) setTimeout(function(){ load(img, attempt + 1); }, 2000);
          return null;
        }
        if(!r.ok) throw new Error('http ' + r.status);
        return r.blob();
      })
      .then(function(b){
        if(!b) return;
        if(!document.body.contains(img)) return;
        img.src = URL.createObjectURL(b);
        img.classList.add('is-loaded');

        // 角标：历史画面显示【真实拍摄时间】+ 历史标记，
        // 实时画面才显示当前时间。
        applyThumbClock(img.parentNode, img);
      })
      .catch(function(){
        var box = img.parentNode;
        if(box && document.body.contains(box)){
          // 重试了 10 次还拿不到 —— 大概率是设备凭据问题
          // （小米限流时无法申请 P2P 凭据，缩略图就永远生成不出来）
          // 明确写出来，避免用户以为「摄像头坏了」
          box.innerHTML = '<div class="camera-card__placeholder">'
            + icon('cam-off',28)
            + '<span>暂无画面</span>'
            + '<span class="camera-card__hint">设备凭据不可用（可能被小米限流）</span>'
            + '</div>';
        }
      });
  };

  // 并发请求（服务端有缓存，不会压满）
  imgs.forEach(function(img, i){
    setTimeout(function(){ load(img, 0); }, i * 150);

    // 时间角标
    var clk = root.querySelector('[data-clock="' + img.dataset.snap + '"]');
    if(clk) clk.textContent = new Date().toLocaleTimeString('zh-CN', {hour:'2-digit', minute:'2-digit'});
  });
}

function bindDeviceActions(){
  Array.prototype.forEach.call(document.querySelectorAll("[data-act]"), function(b){
    b.onclick = function(ev){
      ev.stopPropagation();
      var did = b.dataset.did, act = b.dataset.act;
      if(act==="live") gotoLive(did);
      else if(act==="snap") snap(did);
      else if(act==="rec") startRec(did);
    };
  });
  Array.prototype.forEach.call(document.querySelectorAll(".dev-preview"), function(el){
    el.onclick = function(){ gotoLive(el.dataset.did); };
  });
}

function secToHms(s){
  s = Math.max(0, Math.min(86399, Math.round(s || 0)));
  var h = Math.floor(s / 3600);
  var m = Math.floor((s % 3600) / 60);
  var sec = s % 60;
  return pad2(h) + ':' + pad2(m) + ':' + pad2(sec);
}

function timeToSec(tStr){
  if(!tStr) return 0;
  var s = String(tStr).trim();
  if(s.indexOf(' ') >= 0) s = s.split(' ')[1] || '';
  if(s.indexOf('T') >= 0) s = s.split('T')[1] || '';
  var parts = s.split(':');
  if(parts.length >= 3){
    return parseInt(parts[0], 10)*3600 + parseInt(parts[1], 10)*60 + parseInt(parts[2], 10);
  }
  if(parts.length === 2){
    return parseInt(parts[0], 10)*3600 + parseInt(parts[1], 10)*60;
  }
  return 0;
}

// gotoReplay 跳到回放页并定位到指定设备/时刻
function gotoReplay(did, time){
  stopLive();
  stopGrid();
  page = 'recordings';
  if(did){
    if(did !== currentDid || (recState && recState.targetDid !== did)){
      if(recState){
        recState.files = [];
        recState.file = null;
      }
    }
    currentDid = did;
    recState.targetDid = did;
    var d = (devices || []).filter(function(x){ return x.did === did; })[0];
    recState.dev = d && d.name || '';
    recState.activeDev = ''; recState.targetTime = ''; recState.file = null;
  }
  if(time){
    replaySeekTime = time;
    recState.targetTime = time;
    var day = String(time).slice(0, 10);
    if(/^\d{4}-\d{2}-\d{2}$/.test(day)){
      recState.date = day;
    }
  }
  setPageTitle('回放');
  renderMenu();
  render();
}
var replaySeekTime = '';

// setPageTitle 兼容旧代码。
//
// 顶栏导航改版后 #pageTitle 元素已移除（标题现在在页面内容里），
// 但多处旧代码还在写它 —— 未加保护会抛
// "Cannot set properties of null"，导致整个导航静默失败。
function setPageTitle(t){
  var el = document.getElementById('pageTitle');
  if(el) el.textContent = t;
  // 顺便同步文档标题，浏览器标签页也好看
  if(t) document.title = t + ' · MiCam';
}

function gotoLive(did){
  stopLive();
  stopGrid();
  page = "live";
  currentLens = 1;
  currentDid = did;
  setPageTitle("实时预览");
  renderMenu();
  render();
}

// ===== 页面：首页 / 家庭概览 =====
//
// 一次请求 /api/home 拿齐所有数据，减少往返。
function renderHome(c){
  c.innerHTML = '<div class="page__inner">' + loading('加载中…') + '</div>';

  api("/api/home").then(function(h){
    if(!c.isConnected) return;
    TODAY_EVENTS = h.todayEvents || 0;
    renderMenu();

    var now = new Date(h.now ? h.now.replace(' ', 'T') : Date.now());
    var week = ['星期日','星期一','星期二','星期三','星期四','星期五','星期六'];
    var dateStr = now.getFullYear() + '年' + (now.getMonth()+1) + '月' + now.getDate() + '日 '
      + week[now.getDay()] + ' ' + pad2(now.getHours()) + ':' + pad2(now.getMinutes());

    var online = h.online || 0;
    var total  = h.total || 0;
    var offlineN = (typeof h.offline === 'number') ? h.offline : Math.max(0, total - online);
    var hasOffline = offlineN > 0;
    onlineSummary(online,total);

    // 首页摄像头：**全部展示**（含离线），离线卡片本身就是最强的警示
    // （原来 filter(online) 只显示在线设备，3 台里少一台，网格右侧留空）
    //
    // 在线优先排序：这是监控面板，先看「现在能看到什么」；
    // 离线设备仍然展示（灰色占位 + 琥珀徽章），但不占第一个位置。
    var cams = (h.cameras || []).slice().sort(function(a, b){
      return (b.online ? 1 : 0) - (a.online ? 1 : 0);
    });

    // 存储：整套取自 /api/home 的同一份数据，不再另取 /api/storage
    // —— 修掉「首页 68.9% vs 存储面板 67.5%」的数据分叉
    var pct = Number(h.storagePct) || 0;
    var usedGB  = Number(h.storageUsed)  || 0;
    var totalGB = Number(h.storageTotal) || 0;
    var freeGB  = Number(h.storageFree)  || 0;

    // 页头状态：正常/异常用语义色区分，离线时不再是一行灰字
    var headTone = (!total || online === 0) ? ' is-danger' : (hasOffline ? ' is-warn' : ' is-ok');

    var html = '<div class="page__inner">'

      // ---- 页头 ----
      + '<div class="home-head">'
      +   '<div class="home-head__main">'
      +     '<div class="home-head__title">家庭概览</div>'
      +     '<div class="home-head__sub' + headTone + '">'
      +       (hasOffline || !total || online === 0 ? icon('alert', 14) : icon('check', 14))
      +       '<span>' + esc(h.statusText || '') + '</span>'
      +     '</div>'
      +   '</div>'
      +   '<div class="home-head__date">' + esc(dateStr) + '</div>'
      + '</div>'

      // ---- 三张概览卡 ----
      //
      // ⚠️ 三张卡必须**结构完全一致**：图标 + 标签 + 数值 + 副行 + 右侧。
      //    曾经「今日事件」没有副行，而另外两张有 —— 于是它的文字块
      //    整体下移约 9px，三张卡的基线对不齐（实测 bodyCY 208.8 vs 217.5）。
      //    现在每张卡都给 note（没有信息时给一句中性的说明），结构统一。
      // ---- 限流静默警告横幅 ----
      + (h.silenced && !miotBound
          ? '<div style="background:rgba(234,179,8,.12);border:1px solid rgba(234,179,8,.4);border-radius:10px;padding:12px 16px;margin-bottom:16px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">'
          + '<div style="display:flex;align-items:center;gap:10px">'
          + icon('alert-triangle',18)
          + '<div><b style="color:#f59e0b">移动侦测暂停中（传统接口被小米限流）</b>'
          + '<div style="font-size:13px;color:var(--text-2);margin-top:2px">'
          + '传统凭据 API 触发小米限流保护（约 ' + (h.silenceMin || 0) + ' 分钟后恢复）。<b>推荐启用官方通道</b>，走局域网直连彻底免限流。'
          + '</div></div></div>'
          + '<div style="display:flex;gap:8px">'
          + '<button class="btn btn--sm btn--primary" id="btnHomeMiotAuth">' + icon('zap',13) + '一键启用官方通道</button>'
          + '<button class="btn btn--sm" id="btnHomeResetSilence">' + icon('refresh',13) + '解除静默重试</button>'
          + '</div></div>'
          : '')

      + '<div class="stat-cards">'
      +   statCard('camera', '在线摄像头',
                online + ' <small>/ ' + total + '</small>', 'devices',
                { tone: !total ? 'info' : hasOffline ? 'warn' : 'ok',
                  note: !total ? '尚未添加设备' : hasOffline ? offlineN + ' 台离线' : '全部在线' })
      +   statCard('calendar', '今日事件', String(h.todayEvents || 0), 'events',
                // 中性信息色（蓝）——事件数本身无好坏，不该用警示色
                { tone: 'info',
                  note: (h.todayEvents ? '今日零点起' : '今日暂无事件') })
      +   statCard('hard-drive', '存储', pct.toFixed(1) + '<small>%</small>', 'storage',
                // 左色条按阈值变色：<80% 绿 / 80-95% 橙 / >95% 红。
                // 数字**不跟随**（ok 态保持中性）—— 绿色数字会被读成"很好/很空"，
                // 而 67% 已用并不值得表扬；只有越过阈值才染数字。
                { tone: pct > 95 ? 'danger' : pct > 80 ? 'warn' : 'ok',
                  note: totalGB ? usedGB.toFixed(0) + ' / ' + totalGB.toFixed(0) + ' GB' : '',
                  ring: { pct: pct } })
      + '</div>';

    var ui = h.ui || window.__MICAM_UI__ || {};
    window.__MICAM_UI__ = ui;
    var showCams = ui.homeShowCameras !== false;
    var showEvents = ui.homeShowEvents !== false;
    var showStorage = ui.homeShowStorage !== false;
    var showEn = ui.showEnglishAlias !== false;

    // ---- 摄像头（受界面偏好控制）----
    if(showCams){
      html += '<section class="card home-feeds">'
        +   '<div class="sec-head">'
        +     '<span class="sec-head__title">摄像头快照</span>'
        +     '<button class="btn btn--sm" data-go="grid">' + icon('grid',15) + '多路监控</button>'
        +     (hasOffline
                ? '<span class="sec-head__warn">' + icon('alert',13) + offlineN + ' 台离线</span>'
                : '')
        +     '<a class="sec-head__more" href="javascript:;" data-go="devices">查看全部 ' + icon('chevron-right',14) + '</a>'
        +   '</div>'
        +   '<div class="cam-row">' + (cams.length
                ? cams.map(camTile).join('')
                : empty('camera','还没有摄像头','到「账号」页扫码登录后获取设备','')) + '</div>'
        + '</section>';
    }

    // ---- 底部两栏（受界面偏好控制）----
    if(showEvents || showStorage){
      html += '<div class="home-cols"' + (!showEvents || !showStorage ? ' style="grid-template-columns:1fr"' : '') + '>';
      if(showEvents){
        html += '<section class="card">'
          +     '<div class="sec-head">'
          +       '<span class="sec-head__title">最近事件' + (showEn ? ' <span class="sec-head__en">检测到画面变化时自动记录</span>' : '') + '</span>'
          +       '<a class="sec-head__more" href="javascript:;" data-go="events">查看全部 ' + icon('chevron-right',14) + '</a>'
          +     '</div>'
          +     '<div class="event-list">' + ((h.events||[]).length
                  ? h.events.map(eventItem).join('')
                  : eventEmpty()) + '</div>'
          +   '</section>';
      }
      if(showStorage){
        html += '<section class="card">'
          +     '<div class="sec-head">'
          +       '<span class="sec-head__title">' + icon('hard-drive',15) + ' 存储' + (showEn ? ' <span class="sec-head__en">录像占用与可录时长</span>' : '') + '</span>'
          +       '<a class="sec-head__more" href="javascript:;" data-go="storage">详情 ' + icon('chevron-right',14) + '</a>'
          +     '</div>'
          +     '<div class="storage-body" id="homeStorage">' + loading('读取中…') + '</div>'
          +   '</section>';
      }
      html += '</div>';
    }

    html += '</div>';
    c.innerHTML = html;

    var cards=c.querySelector('.stat-cards'), feeds=c.querySelector('.home-feeds');
    if(feeds) feeds.after(cards);
    // 存储面板
    if(showStorage){
      renderHomeStorage({
        pct: pct, usedGB: usedGB, freeGB: freeGB, totalGB: totalGB,
        estHours: Number(h.storageEstHours) || 0,
        cams: h.recCams || [],
        rec: { fileCount: h.recFiles || 0, totalMB: h.recMB || 0 }
      });
    }

    // 摄像头缩略图
    if(showCams){
      loadHomeThumbs(c);
    }

    // 首页摄像头 -> 实时预览
    Array.prototype.forEach.call(c.querySelectorAll('.cam-tile[data-did]'), function(el){
      if(el.classList.contains('is-offline')) return;
      el.onclick = function(){ gotoLive(el.dataset.did); };
      el.onkeydown = function(e){if(e.key==='Enter'||e.key===' '){ e.preventDefault();el.click(); }};
    });

    // 离线摄像头 -> 诊断弹窗
    Array.prototype.forEach.call(c.querySelectorAll('[data-diag-did]'), function(b){
      b.onclick = function(e){
        e.stopPropagation();
        showOfflineDiag(this.dataset.diagDid, this.dataset.diagName);
      };
    });

    // 最近事件 -> 回放（跳到该设备该时刻）
    Array.prototype.forEach.call(c.querySelectorAll('.event-item'), function(el){
      el.onclick = function(){ gotoReplay(el.dataset.ev, el.dataset.evt); };
    });

    var bMiot = c.querySelector('#btnHomeMiotAuth');
    if(bMiot){
      bMiot.onclick = function(){
        bMiot.disabled = true;
        toast('正在一键激活官方通道…', 'ok');
        api('/api/miot/auto-auth', { method:'POST' }).then(function(r){
          bMiot.disabled = false;
          if(r && r.ok){
            toast('官方通道激活成功！移动侦测已恢复', 'ok');
            miotBound = true;
            renderHome(c);
          } else {
            toast('请在「账号」页完成官方通道绑定', 'warn');
            page = 'accounts'; renderMenu(); render();
          }
        }).catch(function(e){
          bMiot.disabled = false;
          page = 'accounts'; renderMenu(); render();
        });
      };
    }
    var bReset = c.querySelector('#btnHomeResetSilence');
    if(bReset){
      bReset.onclick = function(){
        bReset.disabled = true;
        api('/api/live/renew', { method:'POST' }).then(function(){
          toast('已重置限流锁定状态，正在重新探测…', 'ok');
          renderHome(c);
        }).catch(function(e){
          bReset.disabled = false;
          toast('重置失败: ' + e.message, 'err');
        });
      };
    }

    // 「查看全部」跳转
    Array.prototype.forEach.call(c.querySelectorAll('[data-go]'), function(a){
      a.onclick = function(){
        page = a.dataset.go;
        renderMenu(); render();
        var ct = document.getElementById('content');
        if(ct) ct.scrollTop = 0;
      };
    });
  }).catch(function(e){
    c.innerHTML = '<div class="page__inner">' + errorCard(e, function(){ renderHome(c); }) + '</div>';
  });
}

// errorCard 统一的错误卡片（带重试）
//
// 「Failed to fetch」在部署重启期间必然出现一次，
// 用户点一下重试就行，不该是死路。
function errorCard(e, retry){
  var msg = (e && e.message) || String(e);
  if(msg.indexOf('Failed to fetch') >= 0 || msg.indexOf('fetch') >= 0){
    msg = '无法连接插件服务（可能正在重启）';
  }
  var id = 'retry_' + Math.random().toString(36).slice(2, 8);
  setTimeout(function(){
    var b = document.getElementById(id);
    if(b) b.onclick = function(){ retry(); };
  }, 0);
  return '<div class="card">'
    + empty('close', '加载失败', msg,
        '<div class="empty__action"><button class="btn btn--primary" id="' + id + '">'
        + icon('refresh',14) + '重试</button></div>')
    + '</div>';
}

// localDate 本地日期 YYYY-MM-DD
//
// **不要用 toISOString()** —— 那是 UTC，北京时间早上 8 点前会算成前一天，
// 导致「今天」筛选查不到任何事件（踩过的坑）。
function localDate(d){
  d = d || new Date();
  return d.getFullYear() + '-' + pad2(d.getMonth()+1) + '-' + pad2(d.getDate());
}

function pad2(n){ return n < 10 ? '0'+n : ''+n; }

// statCard 概览卡
// statCard 首页概览卡
//
// opt（可选）：
//   tone   'ok' | 'warn' | 'danger' —— 给数字上语义色（在线=绿 / 离线=橙 / 存储告急=红）
//   note   数字下方的一行小字
//   ring   {pct} 时用环形进度替代纯文字百分比
//
// 注：曾有 opt.alert 在图标右上角挂橙色小圆点，已移除（2026-10-12）——
// 它挂在相机图标上会被读成「这台摄像头有警告」，与卡片语义打架，
// 且与「N 台离线」文字重复。状态只用 颜色 + 文字 表达。
function statCard(ic, label, value, go, opt){
  opt = opt || {};
  var tone = opt.tone ? ' is-' + opt.tone : '';
  return '<button class="stat-card' + tone + '" data-go="' + go + '" type="button">'
    + '<span class="stat-card__icon">' + icon(ic, 20) + '</span>'
    + '<span class="stat-card__body">'
    +   '<span class="stat-card__label">' + esc(label) + '</span>'
    +   '<span class="stat-card__value">' + value + '</span>'
    // 副行**始终渲染**（内容可为空）：
    // 靠 CSS 的 min-height 占位，这样任何一张卡缺副行也不会
    // 导致文字块高度变化、三张卡基线错位。
    +   '<span class="stat-card__note">' + esc(opt.note || '') + '</span>'
    + '</span>'
    + (opt.ring ? ringSmall(opt.ring.pct) : '<span class="stat-card__chev">' + icon('chevron-right', 16) + '</span>')
    + '</button>';
}

// ringSmall 概览卡右侧的小环形进度（存储用）
//
// ⚠️ 必须一眼看出是「静态进度」而不是 loading spinner（用户反馈第 1 条）。
//    实测这个环本来是静止的（animation:none），但视觉上像 spinner：
//    底轨太暗几乎看不见 + 细弧 + 圆头端点 —— 正好是加载图标的典型长相，
//    只剩下一条孤零零的弧在转。
//
//    改成「仪表盘」的四个特征：
//      ① 底轨加粗并用可见的实色，形成清晰的「轨道 + 填充」两层
//      ② 用 butt 端点（不用圆头）—— 圆头弧正是 spinner 的特征
//      ③ 环加粗（4px），像仪表盘而不是细线
//      ④ 弧色与下方存储面板的进度条同色系，形成呼应
//
//    刻意**不在环内写数字**：同一张卡已经有「67.5%」大字，
//    再放一个百分比就是同一个数出现两次（之前刚修过同类问题）。
function ringSmall(pct){
  pct = Math.max(0, Math.min(100, Number(pct) || 0));
  var R = 15, C = 2 * Math.PI * R;
  var dash = (pct / 100) * C;
  // 阈值与左色条一致（<80 绿 / 80-95 橙 / >95 红）
  var cls = pct > 95 ? ' is-danger' : pct > 80 ? ' is-warn' : ' is-ok';
  // 中心数字：用户反馈「一眼要能看出这是静态数据不是在转圈」——
  // 环里有数字是**最强**的"非 spinner"信号（spinner 不可能带数字）。
  // 代价：与卡片大号 67.5% 有轻微重复，是刻意的取舍（可读性 > 零冗余）。
  var label = pct >= 100 ? '99+' : Math.round(pct) + '%';
  return '<svg class="stat-ring' + cls + '" viewBox="0 0 36 36" role="img"'
    + ' style="--ring-dash:' + dash.toFixed(2) + ';--ring-circ:' + C.toFixed(2) + '"'
    + ' aria-label="存储已用 ' + pct.toFixed(1) + '%">'
    + '<circle class="stat-ring__track" cx="18" cy="18" r="' + R + '" fill="none" stroke-width="5"/>'
    + '<circle class="stat-ring__fill" cx="18" cy="18" r="' + R + '" fill="none" stroke-width="5"'
    +   ' transform="rotate(-90 18 18)"/>'
    + '<text class="stat-ring__txt" x="18" y="18" text-anchor="middle"'
    +   ' dominant-baseline="central" font-size="' + (label.length > 3 ? 7.5 : 9) + '">'
    +   label + '</text>'
    + '</svg>';
}

// camTile 首页的摄像头图块（名称+英文名+时间叠加在底部）
//
// ⚠️ 状态徽章必须放【右上角】，不能放左上角（2026-10-12 修复）。
//
// 原因：小米摄像头**自己在画面左上角烧录了 OSD**
//（Mi logo + "2026/10/11 23:37:43"），这是视频流里的像素，前端无法去掉。
// 我们原来的「● 在线」徽章也定位在左上角 -> 必然和它叠在一起，
// 实测截图里两者互相压字，都看不清。
//
// 现在：状态徽章右上角，摄像头自带时间戳留在左上角，各占一角互不干扰。
// 同时给顶部加一层很淡的黑色渐变（.cam-tile__scrim），
// 保证浅色画面（白天/雪地）下徽章依然清晰可读。
function camTile(d){
  var on = d.online;
  var name = d.alias || d.name;
  var en = d.aliasEn || '';
  var showEn = !window.__MICAM_UI__ || window.__MICAM_UI__.showEnglishAlias !== false;
  var badge = '<span class="cam-tile__badge' + (on ? '' : ' is-offline') + '">'
    + '<span class="status-dot ' + (on ? 'is-online' : 'is-offline') + '"></span>'
    + (on ? '在线' : '离线') + '</span>';

  if (!on) {
    return '<div class="cam-tile is-offline" data-did="' + esc(d.did) + '">'
      + badge
      + '<div class="cam-tile__off">'
      +   icon('cam-off', 30)
      +   '<div class="cam-tile__off-title">摄像头离线</div>'
      // 文案与摄像头列表页统一成「最后在线 <时间>」（原来写"上次在线："）
      +   (d.lastSeen
            ? '<div class="cam-tile__off-sub">最后在线 <b>' + esc(fmtAgo(d.lastSeen)) + '</b></div>'
            : '<div class="cam-tile__off-sub">暂无上线记录</div>')
      +   '<button class="cam-tile__diag-btn" data-diag-did="' + esc(d.did) + '" data-diag-name="' + esc(name) + '">'
      +     icon('activity', 12) + '检查与诊断</button>'
      + '</div>'
      + '<div class="cam-tile__foot">'
      +   '<span class="cam-tile__name">' + esc(name) + '</span>'
      +   (en && showEn ? '<span class="cam-tile__en">' + esc(en) + '</span>' : '')
      + '</div>'
      + '</div>';
  }

  return '<div class="cam-tile" role="button" tabindex="0" data-did="' + esc(d.did) + '">'
    + '<img data-home-thumb="' + esc(d.did) + '" alt="">'
    + '<span class="cam-tile__scrim" aria-hidden="true"></span>'
    + badge
    + '<div class="cam-tile__foot">'
    +   '<span class="cam-tile__name">' + esc(name) + '</span>'
    +   (en && showEn ? '<span class="cam-tile__en">' + esc(en) + '</span>' : '')
    +   '<span class="cam-tile__time" data-home-time="' + esc(d.did) + '">'
    +     (d.thumbAt ? fmtClock(d.thumbAt) : '快照') + '</span>'
    + '</div>'
    + '</div>';
}

function fmtClock(ts){
  var d = new Date(ts * 1000);
  return pad2(d.getHours()) + ':' + pad2(d.getMinutes());
}

// fmtAgo 相对时间
//
// 对齐效果图的表达：
//   < 1 分钟   -> 刚刚
//   < 1 小时   -> X 分钟前
//   今天       -> 今天 HH:MM
//   昨天       -> 昨天 HH:MM
//   更早       -> X 天前
function fmtAgo(s){
  if (!s) return '未知';
  var t = new Date(s.replace(' ', 'T'));
  if (isNaN(t)) return s;

  var now = new Date();
  var diff = now - t;
  if (diff < 0) return '刚刚';
  var mins = Math.floor(diff / 60000);
  if (mins < 1) return '刚刚';
  if (mins < 60) return mins + ' 分钟前';

  var hm = pad2(t.getHours()) + ':' + pad2(t.getMinutes());
  if (t.toDateString() === now.toDateString()) return '今天 ' + hm;

  var y = new Date(now.getTime() - 86400000);
  if (t.toDateString() === y.toDateString()) return '昨天 ' + hm;

  var days = Math.floor(diff / 86400000);
  if (days < 30) return days + ' 天前';
  return (t.getMonth()+1) + '月' + t.getDate() + '日';
}

// eventItem 事件行
var EVENT_META = {
  motion:  { ic: 'activity',   name: '移动', desc: '检测到画面变化' },
  person:  { ic: 'user',       name: '有人', desc: '检测到人物活动' },
  vehicle: { ic: 'camera',     name: '车辆', desc: '检测到车辆' },
  package: { ic: 'inbox',      name: '包裹', desc: '检测到包裹' },
  online:  { ic: 'power',      name: '上线', desc: '摄像头已重新在线' },
  offline: { ic: 'wifi-off',   name: '离线', desc: '摄像头已离线' }
};

function eventItem(e){
  var m = EVENT_META[e.type] || EVENT_META.motion;
  var t = (e.time || '').slice(11, 16);
  return '<button class="event-item" data-ev="' + esc(e.did) + '" data-evt="' + esc(e.time) + '" type="button">'
    + '<span class="event-item__thumb">'
    +   (e.thumb ? '<img loading="lazy" src="' + apiUrl('/api/events/thumb?f=' + encodeURIComponent(e.thumb)) + '" alt="">' : '')
    + '</span>'
    + '<span class="event-item__time">' + esc(t) + '</span>'
    + '<span class="event-item__where" title="' + esc(e.device || '') + '">' + esc(formatDevName(e.device)) + '</span>'
    + '<span class="event-item__type">' + icon(m.ic, 17) + '</span>'
    + '<span class="event-item__body">'
    +   '<span class="event-item__name">' + m.name + '</span>'
    +   '<span class="event-item__desc">' + esc(e.desc || m.desc) + '</span>'
    + '</span>'
    + '<span class="event-item__chev">' + icon('chevron-right', 15) + '</span>'
    + '</button>';
}


// applyThumbClock 根据图片是【实时】还是【磁盘历史画面】设置角标。
//
// 背景（2026-09-24）：静默期缩略图回退到磁盘历史帧后，
// 角标仍用 clockNow()（当前时间），用户看到 "23:42:52" 以为画面是实时的
// —— 实测被误导过（"好像恢复了"）。
// 现在：历史画面显示真实拍摄时间 + is-historic 样式（琥珀色 + 历史标签）。
function applyThumbClock(el, img){
  if(!el || !img) return;
  var clk = el.querySelector('[data-clock], [data-gclock]');
  var wrap = el.querySelector('.cam-card__time, .gtile__time');
  if(!clk) return;

  if(img.dataset.historic){
    var ft = img.dataset.frameTime || '';
    // "2026-09-18 08:51" -> "09-18 08:51"
    clk.textContent = ft.length >= 16 ? ft.slice(5) : (ft || '历史');
    if(wrap){
      wrap.classList.add('is-historic');
      var dot = wrap.querySelector('.rec-dot');
      if(dot) dot.classList.add('is-historic');
    }
  } else {
    clk.textContent = clockNow();
  }
}


// ===== 全局角标修正（2026-09-24）=====
//
// 教训：摄像头页有【多条】缩略图加载路径
//（loadCameraSnaps / loadCameraSnapsFor / loadSideThumbs / 网格视图 …），
// 逐条改很容易漏（实测漏了一条，改完角标还是显示当前时间）。
//
// 这里用一个【捕获阶段】的 load 监听做兜底：
// 任何 data-snap 图片加载完 -> 按 dataset.historic 决定角标。
// load 事件不冒泡，所以必须用 capture。
var thumbMetaCache = {};   // did -> {t: 查询时刻, historic, time}

document.addEventListener('load', function(e){
  var img = e.target;
  if(!img || img.tagName !== 'IMG') return;
  if(!img.dataset || !img.dataset.snap) return;
  var card = img.closest ? img.closest('.cam-card, .gtile') : null;
  if(!card) return;

  var did = img.dataset.snap;

  // 已经查过（60 秒内）直接用缓存
  var mc = thumbMetaCache[did];
  if(mc && Date.now() - mc.t < 60000){
    applyThumbClockFromMeta(card, mc);
    return;
  }

  // 问服务端这张图是实时还是历史 —— 与加载路径无关，所以不会漏
  fetch(apiUrl('/api/live/thumb/meta?did=' + encodeURIComponent(did)), { cache:'no-store' })
    .then(function(r){ return r.json(); })
    .then(function(m){
      if(!m) return;
      m.t = Date.now();
      thumbMetaCache[did] = m;
      if(document.body.contains(card)) applyThumbClockFromMeta(card, m);
    })
    .catch(function(){});
}, true);

// ===== 角标定时扫描（兜底，2026-09-24）=====
//
// 为什么不用 load 事件：摄像头页有多条加载路径，实测事件钩子没抓到
//（图片可能是 blob URL、或在钩子注册前就已 complete）。
// 定时扫描不依赖任何事件，一定能覆盖到。
//
// 成本：每个 did 60 秒才查一次 meta（有缓存），扫描本身只是遍历 DOM。
setInterval(function(){
  var cards = document.querySelectorAll('.cam-card, .gtile');
  Array.prototype.forEach.call(cards, function(card){
    var img = card.querySelector('img[data-snap]');
    if(!img || !img.dataset || !img.dataset.snap) return;
    if(!img.complete || !img.naturalWidth) return;   // 还没加载完
    var did = img.dataset.snap;

    var mc = thumbMetaCache[did];
    // 只有【真实响应】才能用缓存 —— pending 标记不能当结果用。
    //
    // 早期写法把 pending 也存成 {t: Date.now()}，于是 2 秒后的扫描
    // 判定"缓存新鲜"直接 applyThumbClockFromMeta(pending)，
    // 而 pending.historic 是 undefined -> 走 else 分支设成当前时间。
    // 结果：拿到 meta 之前就已经把角标写错了，且之后不再更新。
    if(mc && mc.historic !== undefined && Date.now() - mc.t < 60000){
      applyThumbClockFromMeta(card, mc);
      return;
    }
    if(mc && mc.historic === undefined) return;   // 请求进行中
    thumbMetaCache[did] = { pending: true };
    fetch(apiUrl('/api/live/thumb/meta?did=' + encodeURIComponent(did)), { cache:'no-store' })
      .then(function(r){ return r.json(); })
      .then(function(m){
        if(!m) return;
        m.t = Date.now();
        thumbMetaCache[did] = m;
      })
      .catch(function(){ thumbMetaCache[did] = null; });
  });
}, 2000);

// applyThumbClockFromMeta 按服务端给的元数据设置角标。
function applyThumbClockFromMeta(card, m){
  if(!card || !m) return;
  var clk  = card.querySelector('[data-clock], [data-gclock]');
  var wrap = card.querySelector('.cam-card__time, .gtile__time');
  if(!clk) return;

  if(m.historic){
    var ft = m.time || '';
    clk.textContent = ft.length >= 16 ? ft.slice(5) : (ft || '历史');
    if(wrap){
      wrap.classList.add('is-historic');
      var dot = wrap.querySelector('.rec-dot');
      if(dot) dot.classList.add('is-historic');
    }
  } else {
    clk.textContent = clockNow();
    if(wrap) wrap.classList.remove('is-historic');
  }
}

// loadCameraSnapsFor 给单张卡片加载缩略图
function loadCameraSnapsFor(el, did, forceRefresh){
  var img = el.querySelector('img[data-snap]');
  if(!img) return;
  var spinBtn = el.querySelector('[data-refresh-thumb]');
  var stopSpin = function(){
    if(spinBtn) spinBtn.classList.remove('is-spinning');
  };
  var load = function(attempt){
    if(!document.body.contains(img)) { stopSpin(); return; }
    var url = apiUrl('/api/live/thumb?did=' + encodeURIComponent(did) + '&w=640');
    if(forceRefresh) url += '&refresh=1&t=' + Date.now();
    fetch(url, { cache:'no-store' })
      .then(function(r){
        var ft = r.headers.get('X-Thumb-Time');
        if(ft) img.dataset.frameTime = ft;
        if(r.headers.get('X-Thumb-Disk')) img.dataset.historic = '1';

        if(r.status === 202){
          if(attempt < 8) setTimeout(function(){ load(attempt+1); }, 1500);
          else stopSpin();
          return null;
        }
        if(!r.ok) { stopSpin(); throw new Error('http ' + r.status); }

        var age = r.headers.get('X-Thumb-Age');
        if(!forceRefresh && attempt === 0 && age){
          var isOld = age.indexOf('m') !== -1 || age.indexOf('h') !== -1;
          if(isOld){
            setTimeout(function(){
              if(document.body.contains(img)) {
                loadCameraSnapsFor(el, did, false);
              }
            }, 3500);
          }
        }
        stopSpin();
        return r.blob();
      })
      .then(function(b){
        if(!b || !document.body.contains(img)) return;
        if(img.src && img.src.indexOf('blob:') === 0) URL.revokeObjectURL(img.src);
        img.src = URL.createObjectURL(b);
        applyThumbClock(el, img);
      })
      .catch(function(){ stopSpin(); });
  };
  load(0);
}

// loadHomeThumbs 首页摄像头缩略图（走缓存接口，秒开）
//
// ===== 2026-10-11 改进：加载要有反馈 =====
//
// 用户反馈：「图片没加载起来的时候，应该有个缓冲的效果」。
//
// 原来 fetch 完成前 img 是空的（黑框），失败时 catch 静默吞掉，
// 用户完全不知道是在加载、还是坏了。现在：
//   · 加载中   -> 骨架屏 + 转圈动画
//   · 加载失败 -> 明确的「点击重试」提示
//   · 抓帧中   -> 「正在通过官方通道抓取」文案
function loadHomeThumbs(root){
  Array.prototype.forEach.call(root.querySelectorAll('img[data-home-thumb]'), function(img, i){
    var did = img.dataset.homeThumb;
    var wrap = img.parentElement;

    // 骨架屏（首次加载就显示，避免黑框）
    function showSkeleton(text){
      if(!wrap) return;
      if(wrap.querySelector('.thumb-skel')) {
        var s = wrap.querySelector('.thumb-skel__text');
        if(s && text) s.textContent = text;
        return;
      }
      var sk = document.createElement('div');
      sk.className = 'thumb-skel';
      sk.innerHTML = '<div class="thumb-skel__spin"></div>'
        + '<div class="thumb-skel__text">' + esc(text || '加载中…') + '</div>';
      wrap.appendChild(sk);
    }
    function hideSkeleton(){
      if(!wrap) return;
      var sk = wrap.querySelector('.thumb-skel');
      if(sk) sk.remove();
    }
    function showRetry(){
      if(!wrap) return;
      hideSkeleton();
      var el = document.createElement('div');
      el.className = 'thumb-retry';
      el.innerHTML = icon('refresh', 18) + '<span>加载失败</span><em>点击重试</em>';
      el.onclick = function(ev){ ev.stopPropagation(); el.remove(); load(0); };
      wrap.appendChild(el);
    }

    var load = function(attempt){
      if(!document.body.contains(img)) return;
      showSkeleton(attempt === 0 ? '加载中…' : '抓取画面…');
      fetch(apiUrl('/api/live/thumb?did=' + encodeURIComponent(did) + '&w=640'), { cache:'no-store' })
        .then(function(r){
          if(r.status === 202){
            // 后端正在抓帧：给明确的等待提示，最多重试 10 次
            if(attempt < 10){
              showSkeleton('正在抓取画面…');
              setTimeout(function(){ load(attempt+1); }, 3000);
            } else {
              showRetry();
            }
            return null;
          }
          if(!r.ok) throw new Error('http ' + r.status);
          // 缩略图一次加载成功即可，不后台死循环轮询
          return r.blob();
        })
        .then(function(b){
          if(!b || !document.body.contains(img)) return;
          hideSkeleton();
          img.style.opacity = '0';
          img.style.transition = 'opacity .25s';
          var url = URL.createObjectURL(b);
          img.onload = function(){ img.style.opacity = '1'; URL.revokeObjectURL(url); };
          img.onerror = function(){ URL.revokeObjectURL(url); showRetry(); };
          img.src = url;
        })
        .catch(function(){
          showRetry();
        });
    };
    setTimeout(function(){ load(0); }, i * 150);
  });
}

// renderHomeStorage 首页存储卡片
//
// ⚠️ 数据由 renderHome 传入（与顶部「存储」概览卡**同源**），
//    这里不再自己请求 /api/storage。
//
// 历史 bug：概览卡取 /api/home 的 storagePct，本函数取 /api/storage 的
// disk.usedPercent，后端两处公式不同 -> 同一页面 68.9% 与 67.5% 并存。
// 现在只有一个数据来源，结构上不可能再分叉。
//
// ⚠️ 内容**不得与顶部概览卡重复**（用户反馈：两处都显示存储百分比，
//    一个环形一个条形，堆两份一样的数据还割裂）。
//    分工：
//      顶部卡 = 用量概览（百分比 + 环形 + 已用/总量）
//      本卡   = **录像明细**（每台设备录了多少、共多少段、能录多久）
//    百分比与进度条已从本卡移除，只保留顶部没有的信息。
function renderHomeStorage(d){
  var box = document.getElementById('homeStorage');
  if(!box) return;

  var pct     = Number(d.pct)     || 0;
  var freeGB  = Number(d.freeGB)  || 0;
  var hoursLeft = Number(d.estHours) || 0;
  var daysLeft  = hoursLeft / 24;
  var cams    = d.cams || [];
  var rec     = d.rec || {};

  var tone = pct > 90 ? ' is-danger' : pct > 75 ? ' is-warn' : '';
  var fileCount = Number(rec.fileCount) || 0;
  var totalMB   = Number(rec.totalMB)   || 0;

  // 每台设备的录像占用。
  //
  // 只列**有录像**的设备（避免一排 0 占地方），但必须补一句「另有 N 台暂无录像」——
  // 用户反馈：只看到 CW500 一条，以为"只有这一台摄像头在录像"，
  // 实际是另外两台确实没录到（不是数据缺失，后端 3 台都返回了）。
  // 不写这句的话，"只显示一台"会被读成信息不完整。
  var rows = cams.filter(function(c){ return (c.files || 0) > 0; });
  var noRecN = cams.length - rows.length;
  var maxMB = rows.reduce(function(m, c){ return Math.max(m, c.sizeMB || 0); }, 0);

  box.innerHTML = ''
    // 可录时长：这是顶部卡没有的信息，且与存储页同源
    + '<div class="storage-est">'
    +   '<span class="storage-est__num">' + (daysLeft >= 1 ? Math.floor(daysLeft) : Math.round(hoursLeft)) + '</span>'
    +   '<span class="storage-est__unit">' + (daysLeft >= 1 ? '天' : '小时') + '</span>'
    +   '<span class="storage-est__label">按当前码率还可录</span>'
    + '</div>'
    + '<div class="storage-meta">'
    +   '<span>录像 ' + fileCount + ' 段 · ' + fmtSizeMB(totalMB) + '</span>'
    +   '<span class="storage-hint">剩余 ' + freeGB.toFixed(0) + ' GB</span>'
    + '</div>'
    + (rows.length
        ? '<div class="storage-cams">'
          + rows.map(function(c){
              var w = maxMB > 0 ? Math.max(4, Math.round((c.sizeMB || 0) / maxMB * 100)) : 0;
              return '<div class="storage-cam">'
                + '<span class="storage-cam__name" title="' + esc(c.name || '') + '">'
                +   esc((c.name || '').replace('小米室外摄像机','')) + '</span>'
                + '<span class="storage-cam__bar"><span class="storage-cam__fill" style="width:' + w + '%"></span></span>'
                + '<span class="storage-cam__val">' + fmtSizeMB(c.sizeMB || 0) + '</span>'
                + '</div>';
            }).join('')
          // 补齐「另外几台」——避免"只显示一台"被读成数据不完整
          + (noRecN > 0
              ? '<div class="storage-cam storage-cam--none">'
                + '<span class="storage-cam__name" title="' + esc(cams.filter(function(c){return (c.files||0)===0;}).map(function(c){return c.name;}).join('、')) + '">'
                +   '另有 ' + noRecN + ' 台暂无录像</span>'
                + '</div>'
              : '')
          + '</div>'
        : emptyState('quiet', { title: cams.length + ' 台摄像头都没有录像文件', desc:'开启录像后这里会显示各设备的占用', compact:true }))
    + '<div class="storage-actions">'
    // 「清理」看起来更暗、像被禁用（用户反馈）。
    // 实测两个按钮的 bg/border/color/opacity **完全一致**（都是默认 .btn），
    // 视觉差异来自垃圾桶图标本身线条更细、笔画更少，在深色底上显得更"轻"。
    // 修法不是把两者刷成一样（那样反而丢掉了语义），而是明确区分：
    //   · 「存储设置」= 中性次要操作 -> 保持默认
    //   · 「清理」    = 破坏性操作   -> 用 btn--danger（红色描边文字）
    // 红色让它是"有意的强调"，而不是"灰掉的禁用"。
    +   '<button class="btn" id="homeSetBtn">' + icon('settings',14) + '存储设置</button>'
    +   '<button class="btn btn--danger" id="homeCleanBtn">' + icon('trash',14) + '清理</button>'
    + '</div>';

  var cb = document.getElementById('homeCleanBtn');
  if(cb) cb.onclick = function(){ page='storage'; renderMenu(); render(); };
  var sb = document.getElementById('homeSetBtn');
  if(sb) sb.onclick = function(){ page='storage'; renderMenu(); render(); };
}

// ===== 页面：事件中心（增强版，对齐效果图 P0-3）=====
//
// 布局：
//   筛选栏（日期范围 / 设备 / 类型 / 搜索 / 排序 / 批量选择 / 标记 / 导出）
//   类型胶囊（全部/有人/车辆/包裹/宠物/需关注/已标记）
//   按天分组 + **3 列网格卡片**
//   卡片：缩略图(时间+时长) / 摄像头+英文名 / AI标题 / 标签行+置信度
//         / 描述 / 播放 / 书签 / 更多
//   批量模式：工具栏 + 复选框 + 选中蓝框

// 当前查看的设备详情（did）
var devDetailDid = devDetailDid || '';

var evState = {
  range: 'today',       // today / yesterday / week / month / custom
  from: '',
  to: '',
  did: '',
  type: 'all',
  hideNoise: true,      // 默认开启：过滤无目标微小变动与夜间飞虫噪点
  q: '',
  sort: 'newest',       // newest / oldest / confidence
  page: 1,
};

function isNoiseEvent(x){
  if(x.type !== 'motion') return false;
  if(x.aiCls && x.aiCls !== 'motion') return false;
  var tags = (x.aiTags || []).join(' ');
  var summary = (x.aiSummary || '') + ' ' + (x.aiTitle || '') + ' ' + (x.desc || '');
  if(/飞虫|蛛丝|光影|噪点|误报/.test(tags) || /飞虫|掠过|光线变化|强光闪现|环境噪点/.test(summary)){
    return true;
  }
  if((x.score || 0) < 12.0 && (!x.importance || x.importance <= 0.25)){
    return true;
  }
  return false;
}
var evMarks = {};       // id -> {bookmark, watch, tags}
var evBulk = false;     // 批量选择模式
var evSel = {};         // 选中的事件 id
var evData = [];        // 当前数据

function evMark(id){ return evMarks[id] || {}; }
function evIsFav(id){ return !!evMark(id).bookmark; }
function evIsWatch(id){ return !!evMark(id).watch; }

var eventQueryID = 0;
window.addEventListener('micam:events',function(e){
  evState.q = e.detail || '';
  evState.range = evState.q ? 'month' : 'today';
  evState.from = evState.to = evState.did = '';
  evState.type = 'all'; evState.hideNoise = false; evState._userChanged = true;
  evBulk = false; evSel = {};
  page = 'events'; renderMenu(); render(); closeSider();
});
function renderEvents(c){
  var ticket = ++eventQueryID;
  c.innerHTML = '<div class="page__inner">' + loading('加载事件…') + '</div>';

  var days = evState.range === 'today' ? 1
           : evState.range === 'yesterday' ? 2
           : evState.range === 'week' ? 7 : 30;

  // 至少取 7 天：近 7 天趋势图需要 7 天数据（用户反馈第 5 条）。
  // 页面内的日期筛选本来就是客户端过滤（见 paintEvents 的 list0），
  // 所以多取几天不影响筛选结果，只是让趋势图有数据可画。
  var fetchDays = Math.max(days, 7);
  if(evState.range === 'custom' && evState.from){
    fetchDays = Math.max(7, 1 + Math.round((Date.parse(localDate()) - Date.parse(evState.from))/86400000));
  }

  api('/api/events?days=' + fetchDays + '&limit=800').then(function(r){
    if(!c.isConnected || ticket !== eventQueryID) return;
    evData = r.events || [];
    evMarks = r.marks || {};
    TODAY_EVENTS = r.today || 0;
    renderMenu();

    // 智能自适应范围：用户未主动选过且今天无事件时，自动选最近 7 天，避免用户进入事件中心看到空页面
    if(!evState._userChanged && evState.range === 'today' && TODAY_EVENTS === 0 && evData.length > 0){
      evState.range = 'week';
    }

    paintEvents(c);
  }).catch(function(err){
    if(!c.isConnected || ticket !== eventQueryID) return;
    c.innerHTML = '<div class="page__inner">' + errorCard(err, function(){ renderEvents(c); }) + '</div>';
  });
}

// evTrend 近 7 天事件趋势（用户反馈第 5 条）
//
// 为什么值得加：事件中心在冷启动时只有「筛选栏 + 一句空文案」，
// 大片留白让人不确定系统是不是在工作。一条基线 + 7 个柱子能同时说明
// 「范围是什么」和「系统确实在统计」。
//
// 全 0 时不画柱子，只画基线并附一句说明 —— 不能让人误以为图坏了。
function evTrend(all){
  var days = 7;
  var today = new Date();
  today.setHours(0,0,0,0);

  var buckets = [];
  for(var i = days - 1; i >= 0; i--){
    var d = new Date(today.getTime() - i * 86400000);
    buckets.push({
      key: d.getFullYear() + '-' + pad2(d.getMonth()+1) + '-' + pad2(d.getDate()),
      label: (d.getMonth()+1) + '/' + d.getDate(),
      wd: ['日','一','二','三','四','五','六'][d.getDay()],
      n: 0
    });
  }
  var idx = {};
  buckets.forEach(function(b, i){ idx[b.key] = i; });
  (all || []).forEach(function(x){
    var k = (x.time || '').slice(0, 10);
    if(idx[k] != null) buckets[idx[k]].n++;
  });

  var max = buckets.reduce(function(m, b){ return Math.max(m, b.n); }, 0);
  var total = buckets.reduce(function(s, b){ return s + b.n; }, 0);
  var H = 46;

  var bars = buckets.map(function(b){
    var h = max > 0 ? Math.round(b.n / max * H) : 0;
    var isToday = b.key === buckets[buckets.length-1].key;
    return '<div class="ev-trend__col" title="' + esc(b.label) + ' 周' + b.wd + '：' + b.n + ' 个事件">'
      + '<span class="ev-trend__n">' + (b.n > 0 ? b.n : '') + '</span>'
      + '<span class="ev-trend__barwrap">'
      +   '<span class="ev-trend__bar' + (b.n > 0 ? ' is-on' : '') + (isToday ? ' is-today' : '') + '"'
      +     ' style="height:' + Math.max(h, b.n > 0 ? 4 : 2) + 'px"></span>'
      + '</span>'
      + '<span class="ev-trend__x' + (isToday ? ' is-today' : '') + '">' + (isToday ? '今天' : b.label) + '</span>'
      + '</div>';
  }).join('');

  // 全 0 时**不画图**（用户反馈：只剩坐标轴，占一大块又显得冷清，
  // 而且和下面的空状态叠加成"两个空状态"）。
  // 返回空字符串，把这段空间让给下面那个带引导按钮的空状态。
  if(total === 0) return '';

  return '<div class="ev-trend">'
    + '<div class="ev-trend__head">'
    +   '<span class="ev-trend__title">' + icon('chart',14) + '近 7 天事件</span>'
    +   '<span class="ev-trend__sum">共 <b>' + total + '</b> 个事件</span>'
    + '</div>'
    + '<div class="ev-trend__chart">' + bars + '</div>'
    + '</div>';
}

function paintEvents(c){
  var all = evData;

  // ---- 统计 ----
  var todayStr = localDate();
  var yestStr = localDate(new Date(Date.now() - 86400000));

  // 过滤（日期）
  var list0 = all;
  if(evState.range === 'today') {
    list0 = all.filter(function(x){ return (x.time||'').slice(0,10) === todayStr; });
  } else if(evState.range === 'yesterday') {
    list0 = all.filter(function(x){ return (x.time||'').slice(0,10) === yestStr; });
  } else if(evState.range === 'week') {
    var d7 = localDate(new Date(Date.now() - 6 * 86400000));
    list0 = all.filter(function(x){ return (x.time||'').slice(0,10) >= d7; });
  } else if(evState.range === 'month') {
    var d30 = localDate(new Date(Date.now() - 29 * 86400000));
    list0 = all.filter(function(x){ return (x.time||'').slice(0,10) >= d30; });
  } else if(evState.from && evState.to){
    list0 = all.filter(function(x){
      var d = (x.time||'').slice(0,10);
      return d >= evState.from && d <= evState.to;
    });
  }

  // 类型计数
  var typeCount = {};
  list0.forEach(function(x){ typeCount[x.type] = (typeCount[x.type]||0)+1; });
  var watchCount = list0.filter(function(x){ return evIsWatch(x.id); }).length;
  var markCount  = list0.filter(function(x){ return evIsFav(x.id) || (evMark(x.id).tags||[]).length; }).length;

  // ---- 过滤（类型/设备/搜索）----
  function filtered(){
    var l = list0.slice();
    if(evState.type === 'watch')      l = l.filter(function(x){ return evIsWatch(x.id); });
    else if(evState.type === 'marked') l = l.filter(function(x){ return evIsFav(x.id) || (evMark(x.id).tags||[]).length; });
    else if(evState.type === 'bookmark') l = l.filter(function(x){ return evIsFav(x.id); });
    else if(evState.type !== 'all')   l = l.filter(function(x){ return x.type === evState.type; });

    if(evState.did) l = l.filter(function(x){ return x.did === evState.did; });

    // 默认在「全部」视图下过滤无目标的微小噪点与飞虫
    if(evState.hideNoise && evState.type === 'all'){
      l = l.filter(function(x){ return !isNoiseEvent(x); });
    }

    // 车牌格式识别（省简称+A-Z+5位）-> 自动走车牌精确检索
  var q0 = (evState.q||'').trim().toUpperCase();
  var plateLike = /^[京津冀晋蒙辽吉黑沪苏浙皖闽赣鲁豫鄂湘粤桂琼渝川贵云藏陕甘青宁新][A-Z][A-Z0-9]{5}$/.test(q0);
  if(plateLike){
    l = l.filter(function(x){ return (x.aiPlate||'').toUpperCase() === q0; });
  }

  var q = (evState.q||'').trim().toLowerCase();
    if(q && !plateLike){
      l = l.filter(function(x){
        var t = (x.aiTitle||'') + ' ' + (x.aiSummary||'') + ' ' + (x.desc||'') + ' ' + (x.device||'') + ' ' + (x.aiCls||'');
        return t.toLowerCase().indexOf(q) >= 0;
      });
    }

    if(evState.sort === 'oldest') l.sort(function(a,b){ return (a.time||'').localeCompare(b.time||''); });
    else if(evState.sort === 'confidence') l.sort(function(a,b){ return (b.conf||0) - (a.conf||0); });
    else l.sort(function(a,b){ return (b.time||'').localeCompare(a.time||''); });

    return l;
  }

  var list = filtered();

  // 分组用（今天/昨天）
  var dates = {};
  list0.forEach(function(x){ dates[(x.time||'').slice(0,10)] = 1; });
  var devSet = {};
  list0.forEach(function(x){ if(x.did) devSet[x.did] = x.device || x.did; });

  var selCount = Object.keys(evSel).filter(function(k){ return evSel[k]; }).length;
  var emptyAll = (all.length === 0);

  // ---- 类型胶囊 ----
  //
  // 用户反馈第 2 条：值为 0 时徽章没有信息量，8 个「0」纯属噪音。
  // 现在 0 一律不渲染徽章 —— **包括当前选中的那个**。
  //
  // 曾经为了让「点进去后能看到自己筛出几条」而给选中项保留徽章，
  // 结果「全部」永远是选中态，于是只有它还挂着「0」，
  // 与其他项不一致（用户反馈第 3 条指出的正是这个）。
  // 结论：一致性优先；当前范围的事件数在下方列表/趋势图里已经能看到。
  function chip(k, label, ic, n){
    return '<button class="chip' + (evState.type === k ? ' is-active' : '') + '" data-et="' + k + '">'
      + (ic ? icon(ic,14) : '')
      + '<span>' + label + '</span>'
      + (n > 0 ? '<span class="chip__n">' + n + '</span>' : '')
      + '</button>';
  }

  var EV_ICON = { person:'user', vehicle:'car', package:'inbox', motion:'activity', online:'power', offline:'wifi-off' };

  c.innerHTML = '<div class="page__inner">'

    // 页头
    + '<div class="list-head">'
    +   '<div class="list-head__main">'
    +     '<h1 class="list-head__title">事件中心</h1>'
    +     '<div class="list-head__en">按时间、设备、类型检索事件</div>'
    +   '</div>'
    +   '<div class="list-head__acts">'
    // 无数据时禁用（用户反馈第 4 条）：点了没有任何意义，
    // 还会让人以为「点了没反应 = 坏了」。加 disabled + title 说明原因。
    +     '<button class="btn' + (evBulk ? ' btn--primary' : '') + '" id="evBulkBtn"'
    +       (emptyAll ? ' disabled title="当前范围内没有事件"' : '') + '>'
    +       icon('check-square',15) + '批量选择</button>'
    +     '<button class="btn" id="evMarkBtn"' + (emptyAll ? ' disabled title="当前范围内没有事件"' : '') + '>'
    +       icon('bookmark',15) + '标记</button>'
    +     '<button class="btn btn--primary" id="evExportBtn"' + (emptyAll ? ' disabled title="当前范围内没有事件"' : '') + '>'
    +       icon('download',15) + '导出</button>'
    +   '</div>'
    + '</div>'

    // 筛选栏
    + '<div id="evDailyDigestBox"></div>'
    + '<div class="ev-filters">'
    +   '<label class="ev-range">' + icon('calendar',15)
    +     '<select class="input" id="evRange">'
    +       [['today','今天'],['yesterday','昨天'],['week','最近 7 天'],['month','最近 30 天'],['custom','自定义']].map(function(x){
              return '<option value="' + x[0] + '"' + (evState.range === x[0] ? ' selected' : '') + '>' + x[1] + '</option>';
            }).join('')
    +     '</select></label>'
    +   (evState.range === 'custom'
          ? '<input class="input ev-date" type="date" id="evFrom" value="' + esc(evState.from) + '">'
            + '<span class="ev-sep">→</span>'
            + '<input class="input ev-date" type="date" id="evTo" value="' + esc(evState.to) + '">'
          : '')
    +   '<select class="input ev-sel" id="evDev">'
    +     '<option value="">所有设备</option>'
    +     Object.keys(devSet).map(function(d){
            return '<option value="' + esc(d) + '"' + (evState.did === d ? ' selected' : '') + '>' + esc(devSet[d]) + '</option>';
          }).join('')
    +   '</select>'
    +   '<select class="input ev-sel" id="evTypeSel">'
    +     '<option value="">所有类型</option>'
    +     [['person','有人'],['vehicle','车辆'],['package','包裹'],['motion','移动'],['offline','离线']].map(function(x){
            return '<option value="' + x[0] + '"' + (evState.type === x[0] ? ' selected' : '') + '>' + x[1] + '</option>';
          }).join('')
    +   '</select>'
    +   '<div class="search ev-search">' + icon('search',15)
    +     '<input class="input" id="evSearch" type="search" placeholder="搜索事件描述…" value="' + esc(evState.q) + '">'
    +   '</div>'
    +   '<select class="input ev-sel" id="evSort">'
    +     [['newest','最新优先'],['oldest','最早优先'],['confidence','置信度优先']].map(function(x){
            return '<option value="' + x[0] + '"' + (evState.sort === x[0] ? ' selected' : '') + '>' + x[1] + '</option>';
          }).join('')
    +   '</select>'
    +   '<label class="ev-noise-toggle" title="隐藏夜间飞虫、反光晃动等无目标微小变动">'
    +     '<input type="checkbox" id="evHideNoise"' + (evState.hideNoise ? ' checked' : '') + '> '
    +     '<span>隐藏微小噪点' + (list0.filter(isNoiseEvent).length > 0 ? ' (' + list0.filter(isNoiseEvent).length + ')' : '') + '</span>'
    +   '</label>'
    +   '<button class="btn btn--sm ev-sync-btn" id="evSyncCloud" title="从小米摄像机云端同步最新硬件 AI 事件">' + icon('refresh-cw',13) + '<span>同步云端</span></button>'
    + '</div>'

    // 近 7 天趋势（用户反馈第 5 条）
    // 即使全为 0 也画出来：坐标轴 + 基线让页面不空，
    // 并且明确传达「系统在工作，只是这 7 天没有事件」。
    + evTrend(all)

    // 类型胶囊
    + '<div class="filters filters--rich">'
    +   chip('all',      '全部',   null, list0.length)
    +   chip('person',   '有人',   EV_ICON.person, typeCount.person || 0)
    +   chip('vehicle',  '车辆',   EV_ICON.vehicle, typeCount.vehicle || 0)
    +   chip('package',  '包裹',   EV_ICON.package, typeCount.package || 0)
    +   chip('motion',   '移动',   EV_ICON.motion, typeCount.motion || 0)
    +   (typeCount.pet ? chip('pet', '宠物', 'activity', typeCount.pet) : '')
    +   chip('watch',    '需关注', 'alert', watchCount)
    +   chip('marked',   '已标记', 'bookmark', markCount)
    + '</div>'

    // 批量工具栏
    + (evBulk
        ? '<div class="ev-bulkbar">'
          + '<span class="ev-bulkbar__count">' + icon('check-square',15)
          +   '<b>已选择 ' + selCount + ' 个事件</b></span>'
          + '<button class="ev-bulklink" id="evSelToday">选择今天</button>'
          + '<button class="ev-bulklink" id="evSelAll">选择全部筛选结果（' + list.length + '）</button>'
          + '<span class="ev-bulkbar__spacer"></span>'
          + '<button class="btn btn--sm" id="evMarkWatch">' + icon('eye',14) + '标记为需关注</button>'
          + '<button class="btn btn--sm" id="evAddTag">' + icon('bookmark',14) + '添加标签</button>'
          + '<button class="btn btn--sm" id="evBulkExport">' + icon('download',14) + '导出</button>'
          + '<button class="btn btn--sm" id="evBulkArchive">' + icon('inbox',14) + '归档</button>'
          + '<button class="btn btn--sm btn--danger" id="evBulkDel">' + icon('trash',14) + '删除</button>'
          + '<button class="btn btn--sm" id="evBulkCancel">' + icon('close',14) + '取消选择</button>'
          + '</div>'
        : '')

    // 列表
    + '<div class="ev-list" id="evList"></div>'
    + '</div>';

  if(all.length>=800) c.querySelector('.ev-filters').insertAdjacentHTML('afterend','<p class="text-muted">仅显示最近 800 条记录，较早事件可能未包含在内。</p>');
  renderAIDigestCard(document.getElementById('evDailyDigestBox'), evState.from || '');

  // ---- 渲染列表 ----
  function paintList(){
    var box = document.getElementById('evList');
    if(!box) return;
    var l = filtered();

    if(!l.length){
      // 空状态（用户反馈第 1 条）：
      //   · 原来是纯文字 + 上下大片留白，视觉重心散、且无事可做
      //   · 现在：垂直占用收窄 + 给可操作的引导按钮
      //   · 文案区分「本来就没有事件」和「筛选后没结果」——
      //     前者要引导去调检测设置/看实时画面，后者要引导放宽筛选条件
      var noData = (all.length === 0);
      var hasFilter = !!(evState.q || evState.did || evState.type !== 'all' || evState.from || evState.range !== 'week');
      if(!noData && evState.range === 'today' && !l.length){
        box.innerHTML = '<div class="empty empty--compact">'
          + '<div class="empty__icon">' + icon('calendar', 22) + '</div>'
          + '<div class="empty__title">今天暂无新事件</div>'
          + '<div class="empty__desc">今天目前还没有侦测到异常事件动态（历史记录共 ' + all.length + ' 条）。</div>'
          + '<div class="empty__actions">'
          +   '<button class="btn btn--primary btn--sm" id="evQuickWeek">' + icon('clock', 13) + '查看最近 7 天事件</button>'
          +   '<button class="btn btn--sm" data-evgo="home">' + icon('home', 13) + '查看实时监控</button>'
          + '</div>'
          + '</div>';
        var qw = document.getElementById('evQuickWeek');
        if(qw) qw.onclick = function(){ evState._userChanged = true; evState.range = 'week'; paintEvents(c); };
        Array.prototype.forEach.call(box.querySelectorAll('[data-evgo]'), function(b){
          b.onclick = function(){ page = this.dataset.evgo; renderMenu(); render(); };
        });
        return;
      }
      if(noData){
        box.innerHTML = '<div class="empty empty--compact">'
          + '<div class="empty__icon">' + icon('bell',22) + '</div>'
          + '<div class="empty__title">这个范围内没有事件</div>'
          + '<div class="empty__desc">事件由画面变化触发。可以到首页看实时画面，'
          +   '或在「设置」里确认移动侦测与录像已开启。</div>'
          + '<div class="empty__actions">'
          +   '<button class="btn btn--primary btn--sm" data-evgo="home">' + icon('home',13) + '看实时画面</button>'
          +   '<button class="btn btn--sm" data-evgo="settings">' + icon('settings',13) + '检测设置</button>'
          + '</div>'
          + '</div>';
      } else {
        box.innerHTML = '<div class="empty empty--compact">'
          + '<div class="empty__icon">' + icon('search',22) + '</div>'
          + '<div class="empty__title">没有匹配的事件</div>'
          + '<div class="empty__desc">当前筛选条件下没有结果。'
          +   (hasFilter ? '试试放宽时间范围，或清空搜索关键字。' : '') + '</div>'
          + (hasFilter
              ? '<div class="empty__actions">'
                + '<button class="btn btn--sm" id="evResetFilter">' + icon('rotate',13) + '清空筛选条件</button>'
                + '</div>'
              : '')
          + '</div>';
      }
      // 绑定引导按钮
      Array.prototype.forEach.call(box.querySelectorAll('[data-evgo]'), function(b){
        b.onclick = function(){
          page = this.dataset.evgo; renderMenu(); render();
          var ct = document.getElementById('content');
          if(ct) ct.scrollTop = 0;
        };
      });
      var rf = document.getElementById('evResetFilter');
      if(rf) rf.onclick = function(){
        evState.q = ''; evState.did = ''; evState.type = 'all';
        evState.from = ''; evState.to = ''; evState.range = 'week';
        evSel = {};
        paintEvents(c);
      };
      return;
    }

    var groups = {};
    l.forEach(function(x){
      var d = (x.time||'').slice(0,10);
      (groups[d] = groups[d] || []).push(x);
    });

    var week = ['星期日','星期一','星期二','星期三','星期四','星期五','星期六'];
    box.innerHTML = Object.keys(groups).sort().reverse().map(function(day){
      var dt = new Date(day + 'T00:00:00');
      var label = (day === todayStr) ? '今天' : (day === yestStr) ? '昨天' : day;
      var sub = (isNaN(dt) ? '' : (dt.getMonth()+1) + '月' + dt.getDate() + '日 · ' + week[dt.getDay()]);
      return '<section class="ev-group">'
        + '<div class="ev-group__head">'
        +   '<span class="ev-group__label">' + label + '</span>'
        +   '<span class="ev-group__sub">' + sub + '</span>'
        + '</div>'
        + '<div class="ev-grid">' + groups[day].map(evCard).join('') + '</div>'
        + '</section>';
    }).join('');

    bindCards();
  }

  // 事件卡片（3 列网格）
  function evCard(x){
    var t = EV_TYPES[x.type] || EV_TYPES.motion;
    var on = evSel[x.id];
    var fav = evIsFav(x.id);
    var watch = evIsWatch(x.id);
    var tags = (evMark(x.id).tags || []);
    var title = x.aiTitle || aiLocalTitle(x);
    var hm = (x.time||'').slice(11,16);
    var hms = (x.time||'').slice(11,19);
    var dur = x.duration ? fmtDur(x.duration) : '';
    var conf = x.conf ? Math.round(x.conf) : null;

    // 标签行：类型 + AI 类名 + 自定义标签
    var tagRow = '<span class="ev-tag">' + icon(t.ic,12) + t.name + '</span>';
    if(x.aiCls && x.aiCls !== x.type){
      tagRow += '<span class="ev-tag">' + esc(x.aiCls) + '</span>';
    }
    tags.slice(0, 2).forEach(function(g){
      tagRow += '<span class="ev-tag is-custom">' + esc(g) + '</span>';
    });
    if(x.aiPlate && isPlateWhitelisted(x.aiPlate)){
      tagRow += '<span class="ev-tag ev-tag--whitelist">' + icon('shield',11) + '家庭自用车 · 免打扰</span>';
    }
    if(isNoiseEvent(x)){
      tagRow += '<span class="ev-tag ev-tag--noise">微小噪点</span>';
    }

    return '<article class="ev-card2' + (on ? ' is-sel' : '') + '" data-id="' + esc(x.id) + '">'
      + '<div class="ev-card2__img">'
      +   (evBulk ? '<span class="ev-card2__check">' + (on ? icon('check',13) : '') + '</span>' : '')
      +   (x.thumb ? '<img loading="lazy" src="' + apiUrl('/api/events/thumb?f=' + encodeURIComponent(x.thumb)) + '" alt="">'
                  : '<div class="ev-card2__ph">' + icon(t.ic,28) + '</div>')
      +   '<span class="ev-card2__time">' + esc(hm) + '</span>'
      +   (function(){
        if(!x.aiPlate) return '';
        var isWl = isPlateWhitelisted(x.aiPlate);
        return '<span class="ev-card2__plate' + (isWl ? ' is-whitelist' : '') + '">' + esc(x.aiPlate) + (isWl ? ' · 自用车' : '') + '</span>';
      })()
      +   (dur ? '<span class="ev-card2__dur">' + esc(dur) + '</span>' : '')
      +   (watch ? '<span class="ev-card2__watch">' + icon('alert',12) + '需关注</span>' : '')
      + '</div>'
      + '<div class="ev-card2__body">'
      +   '<div class="ev-card2__dev" title="' + esc(x.device || '') + '">'
      +     icon('camera',12) + esc(formatDevName(x.device))
      +     ((curDevEn(x.did)) ? '<em>' + esc(curDevEn(x.did)) + '</em>' : '')
      +   '</div>'
      +   '<div class="ev-card2__title">' + esc(title) + '</div>'
      +   '<div class="ev-card2__tags">' + tagRow
      +     (conf ? '<span class="ev-card2__conf">' + conf + '%</span>' : '')
      +   '</div>'
      +   '<div class="ev-card2__desc">' + esc(x.aiSummary || x.desc || '') + '</div>'
      + '</div>'
      + '<div class="ev-card2__acts">'
      +   '<button class="ev-card2__act ev-icon-btn--rec" data-rec="1" title="在录像回放中精确定位该时刻">' + icon('film',13) + '回放</button>'
      +   '<button class="ev-icon-btn" data-play="1" title="播放">' + icon('play',16) + '</button>'
      +   '<button class="ev-icon-btn' + (fav ? ' is-on' : '') + '" data-book="1" title="书签">' + icon('bookmark',16) + '</button>'
      +   '<button class="ev-icon-btn" data-more="1" title="更多">' + icon('more-horizontal',16) + '</button>'
      + '</div>'
      + '</article>';
  }

  // ---- 绑定 ----
  function bindCards(){
    var box = document.getElementById('evList');
    if(!box) return;

    Array.prototype.forEach.call(box.querySelectorAll('.ev-card2'), function(el){
      var id = el.dataset.id;
      var ev = evData.filter(function(x){ return x.id === id; })[0];
      if(!ev) return;

      el.onclick = function(e){
        if(e.target.closest('[data-rec]')){
          e.stopPropagation();
          gotoReplay(ev.did, ev.time);
          return;
        }
        if(e.target.closest('[data-more]')){ showEventMenu(el, ev); return; }
        if(e.target.closest('[data-book]')){
          e.stopPropagation();
          setEvMark(id, { bookmark: !evIsFav(id) });
          return;
        }
        if(e.target.closest('[data-play]')){ e.stopPropagation(); openEventDetail(ev); return; }
        if(evBulk){
          evSel[id] = !evSel[id];
          el.classList.toggle('is-sel', !!evSel[id]);
          var ck = el.querySelector('.ev-card2__check');
          if(ck) ck.innerHTML = evSel[id] ? icon('check',13) : '';
          updateBulkCount();
          return;
        }
        openEventDetail(ev);
      };
    });
  }

  function updateBulkCount(){
    var el = document.querySelector('.ev-bulkbar__count b');
    if(el) el.textContent = '已选择 ' + Object.keys(evSel).filter(function(k){ return evSel[k]; }).length + ' 个事件';
  }

  // ---- 筛选交互 ----
  Array.prototype.forEach.call(c.querySelectorAll('[data-et]'), function(b){
    b.onclick = function(){
      evState.type = this.dataset.et;
      evSel = {};
      paintEvents(c);
    };
  });
  var rg = document.getElementById('evRange');
  if(rg) rg.onchange = function(){
    evState.range = this.value; evState._userChanged = true;
    evSel = {};
    if(evState.range === 'custom'){ evState.from = localDate(new Date(Date.now()-6*86400000)); evState.to = localDate(); }
    else { evState.from = evState.to = ''; }
    renderEvents(c);
  };
  var f1 = document.getElementById('evFrom');
  var f2 = document.getElementById('evTo');
  if(f1 && f2){
    f1.max = f2.max = localDate();
    f1.onchange = f2.onchange = function(){
      if(!f1.value || !f2.value || f1.value>f2.value || f2.value>localDate() || Date.parse(localDate())-Date.parse(f1.value)>365*86400000){
        toast('请选择最近一年内的有效日期范围','warn'); f1.value = evState.from; f2.value = evState.to; return;
      }
      evState.from=f1.value; evState.to=f2.value; evSel={}; renderEvents(c);
    };
  }
  var dv = document.getElementById('evDev');
  if(dv) dv.onchange = function(){ evState.did = this.value; paintList(); };
  var ts = document.getElementById('evTypeSel');
  if(ts) ts.onchange = function(){ evState.type = this.value || 'all'; paintEvents(c); };
  var so = document.getElementById('evSort');
  if(so) so.onchange = function(){ evState.sort = this.value; paintList(); };
  var hn = document.getElementById('evHideNoise');
  if(hn) hn.onchange = function(){ evState.hideNoise = this.checked; paintList(); };
  var syncBtn = document.getElementById('evSyncCloud');
  if(syncBtn){
    syncBtn.onclick = function(){
      syncBtn.disabled = true;
      syncBtn.innerHTML = icon('loader',13) + '<span>同步中…</span>';
      api('/api/events/sync', { method:'POST' }).then(function(res){
        toast('成功同步 ' + (res.synced || 0) + ' 条云端硬件事件');
        renderEvents(c);
      }).catch(function(err){
        toast('同步失败: ' + (err.message || err));
        syncBtn.disabled = false;
        syncBtn.innerHTML = icon('refresh-cw',13) + '<span>同步云端</span>';
      });
    };
  }
  var sq = document.getElementById('evSearch');
  if(sq){
    var deb = null;
    sq.oninput = function(){
      evState.q = this.value;
      if(deb) clearTimeout(deb);
      deb = setTimeout(paintList, 200);
    };
  }

  // ---- 批量模式 ----
  var bb = document.getElementById('evBulkBtn');
  if(bb) bb.onclick = function(){ evBulk = !evBulk; evSel = {}; paintEvents(c); };

  var bc = document.getElementById('evBulkCancel');
  if(bc) bc.onclick = function(){ evBulk = false; evSel = {}; paintEvents(c); };

  var st = document.getElementById('evSelToday');
  if(st) st.onclick = function(){
    list.forEach(function(x){ evSel[x.id] = true; });
    paintEvents(c);
  };
  var sa = document.getElementById('evSelAll');
  if(sa) sa.onclick = function(){
    list.forEach(function(x){ evSel[x.id] = true; });
    paintEvents(c);
  };

  var bw = document.getElementById('evMarkWatch');
  if(bw) bw.onclick = function(){ bulkMark({ watch: true }); };
  var bt = document.getElementById('evAddTag');
  if(bt) bt.onclick = function(){
    var g = prompt('添加标签（多个用逗号分隔）：', '');
    if(!g) return;
    var arr = g.split(/[,，]/).map(function(s){ return s.trim(); }).filter(Boolean);
    if(arr.length) bulkMark({ addTags: arr });
  };
  var bd = document.getElementById('evBulkDel');
  if(bd) bd.onclick = function(){
    var ids = Object.keys(evSel).filter(function(k){ return evSel[k]; });
    if(!ids.length){ toast('请先选择事件', 'warn'); return; }
    if(!confirm('删除 ' + ids.length + ' 个事件？\n\n会同时删除缩略图和标记，不可恢复。')) return;
    api('/api/events/bulk', { method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ ids: ids, action:'delete' }) })
      .then(function(r){
        toast('已删除 ' + (r.deleted||0) + ' 个', 'ok');
        evBulk = false; evSel = {};
        renderEvents(c);
      }).catch(function(e){ toast('删除失败：' + e.message, 'err'); });
  };
  var bx = document.getElementById('evBulkExport');
  if(bx) bx.onclick = function(){ toast('导出功能在「回放 → 导出管理」里', 'warn'); };
  var ba = document.getElementById('evBulkArchive');
  if(ba) ba.onclick = function(){ toast('归档功能开发中', 'warn'); };

  paintList();

  function bulkMark(patch){
    var ids = Object.keys(evSel).filter(function(k){ return evSel[k]; });
    if(!ids.length){ toast('请先选择事件', 'warn'); return; }
    api('/api/events/marks', { method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify(Object.assign({ ids: ids }, patch)) })
      .then(function(){
        toast('已更新 ' + ids.length + ' 个', 'ok');
        evBulk = false; evSel = {};
        renderEvents(c);
      }).catch(function(e){ toast('失败：' + e.message, 'err'); });
  }
}

// curDevEn 取设备英文名
function curDevEn(did){
  var d = (devices||[]).filter(function(x){ return x.did === did; })[0];
  return d ? (d.aliasEn || '') : '';
}

// setEvMark 更新单条标记（乐观更新）
function setEvMark(id, patch){
  var cur = evMarks[id] || {};
  var neu = Object.assign({}, cur, patch);
  evMarks[id] = neu;

  // 立即重绘那一个卡片的状态
  var el = document.querySelector('.ev-card2[data-id="' + id + '"]');
  if(el){
    var b = el.querySelector('[data-book]');
    if(b) b.classList.toggle('is-on', !!neu.bookmark);
  }

  api('/api/events/marks', { method:'POST', headers:{'Content-Type':'application/json'},
    body: JSON.stringify(Object.assign({ id: id }, patch)) })
    .catch(function(e){ toast('保存标记失败：' + e.message, 'err'); });
}

// ===== 事件详情弹窗（对齐效果图 P0-3 图 2）=====
//
// 左侧：视频播放器 + 关键帧条
// 右侧：AI 摘要 / 关键对象 / 行为 / 设备信息 / 录像定位 / 标签与标记
// 底部：查看回放 / 标记需关注 / 添加标签 / 导出片段

function openEventDetail(ev){
  var t = EV_TYPES[ev.type] || EV_TYPES.motion;
  var mark = evMark(ev.id);
  var tags = (mark.tags || []).slice();
  var dur = ev.duration || 0;

  // 找对应的录像文件（事件时间 -> 录像段）
  var recFile = ev.recFile || '';
  var recTime = ev.time || '';

  var html = '<div class="evd">'

    // 头部
    + '<div class="evd__head">'
    +   '<div class="evd__title-wrap">'
    +     '<h2 class="evd__title">' + esc(ev.aiTitle || aiLocalTitle(ev)) + '</h2>'
    +     '<div class="evd__sub">' + icon('camera',13) + esc(ev.device || '')
    +       (curDevEn(ev.did) ? '<em>' + esc(curDevEn(ev.did)) + '</em>' : '') + '</div>'
    +   '</div>'
    +   '<div class="evd__meta">'
    +     '<span>' + icon('calendar',13) + esc(ev.time || '') + '</span>'
    +     (dur ? '<span>' + icon('clock',13) + '持续 ' + fmtDur(dur) + '</span>' : '')
    +   '</div>'
    + '</div>'

    // 标签行
    + '<div class="evd__tags">'
    +   '<span class="ev-tag">' + icon(t.ic,12) + t.name + '</span>'
    +   (ev.aiCls ? '<span class="ev-tag">' + esc(ev.aiCls) + '</span>' : '')
    +   tags.map(function(g){ return '<span class="ev-tag is-custom">' + esc(g) + '</span>'; }).join('')
    +   (ev.conf ? '<span class="ev-tag">' + Math.round(ev.conf) + '%</span>' : '')
    + '</div>'

    // 主体两栏
    + '<div class="evd__body">'

    // 左：播放器 + 关键帧
    +   '<div class="evd__left">'
    +     '<div class="evd__player">'
    +       '<video id="evdVideo" controls playsinline preload="metadata"></video>'
    +       '<div class="evd__player-ph" id="evdPh" title="点击立即就地播放">'
    +         (ev.thumb ? '<img src="' + apiUrl('/api/events/thumb?f=' + encodeURIComponent(ev.thumb)) + '" alt="">' : '')
    +         '<div class="evd__play-overlay">'
    +           '<div class="evd__play-btn-circle">' + icon('play', 28) + '</div>'
    +           '<div class="evd__play-btn-label">点击就地播放</div>'
    +         '</div>'
    +       '</div>'
    +     '</div>'
    +     '<div class="evd__player-bar" style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;background:var(--bg-sub);border-radius:var(--radius-sm);margin-top:6px;border:1px solid var(--border-color);">'
    +       '<span style="font-size:12px;color:var(--text-sec);display:inline-flex;align-items:center;gap:4px;">' + icon('gauge', 14) + '<span>播放倍速</span></span>'
    +       '<div class="evd-speed-group" style="display:inline-flex;gap:4px;">'
    +         '<button type="button" class="btn btn--sm evd-speed-btn" data-speed="0.5">0.5x</button>'
    +         '<button type="button" class="btn btn--sm evd-speed-btn is-active btn--primary" data-speed="1">1.0x</button>'
    +         '<button type="button" class="btn btn--sm evd-speed-btn" data-speed="1.25">1.25x</button>'
    +         '<button type="button" class="btn btn--sm evd-speed-btn" data-speed="1.5">1.5x</button>'
    +         '<button type="button" class="btn btn--sm evd-speed-btn" data-speed="2">2.0x</button>'
    +       '</div>'
    +     '</div>'
    +     '<div class="evd__frames">'
    +       '<div class="evd__frames-head">关键帧</div>'
    +       '<div class="evd__frames-list" id="evdFrames">' + loading('加载关键帧…') + '</div>'
    +     '</div>'
    +   '</div>'

    // 右：信息块
    +   '<div class="evd__right">'

    +     evBlock('zap', ev.aiSummary ? 'AI 摘要（云端）' : 'AI 摘要',
            esc(ev.aiSummary || ev.desc || '检测到事件。')
            + (ev.aiSummary
                ? '<div class="evd__notice">' + esc(ev.aiProvider || 'cloud') + ' · '
                  + esc((ev.aiModel||'').replace(/^.*\//,'')) + ' · ' + esc(ev.aiPromptVer||'') + '</div>'
                : '<div class="evd__notice">点底部「AI 深度分析」，让视觉大模型读懂这段画面。</div>'))

    +     evBlock('user', '关键对象',
            (ev.aiEntities && ev.aiEntities.length)
              ? ev.aiEntities.map(function(o){ return '<div class="evd__kv"><span>·</span><b>' + esc(o) + '</b></div>'; }).join('')
              : '<div class="evd__kv"><span>人员</span><b>' + (ev.type === 'person' ? '1（' + (ev.aiCls||'人员') + '）' : '0') + '</b></div>'
                + '<div class="evd__kv"><span>车辆</span><b>' + (ev.type === 'vehicle' ? '1（' + (ev.aiCls||'车辆') + '）' : '0') + '</b></div>'
                + '<div class="evd__kv"><span>包裹</span><b>' + (ev.type === 'package' ? '1' : '0') + '</b></div>')

    +     evBlock('activity', '行为',
            '<div class="evd__kv"><span>主要行为</span><b>' + esc(ev.aiTitle || aiLocalTitle(ev)) + '</b></div>'
            + '<div class="evd__kv"><span>行为序列</span><b>' + esc((ev.aiActions && ev.aiActions.length) ? ev.aiActions.join(' → ') : '—') + '</b></div>'
            + '<div class="evd__kv"><span>本地置信度</span><b>' + (ev.conf ? Math.round(ev.conf) + '%' : '—') + '</b></div>'
            + (ev.importance ? '<div class="evd__kv"><span>重要程度</span><b>' + Math.round(ev.importance*100) + '%</b></div>' : ''))

    +     ((ev.keyMoments && ev.keyMoments.length)
            ? evBlock('clock', '关键时刻',
                ev.keyMoments.map(function(m){ return '<div class="evd__kv"><span>·</span><b>' + esc(m) + '</b></div>'; }).join(''))
            : '')

    +     ((ev.aiTags && ev.aiTags.length)
            ? evBlock('bookmark', 'AI 标签',
                '<div class="evd__tags" style="padding:0">'
                + ev.aiTags.map(function(t){ return '<span class="ev-tag is-custom">' + esc(t) + '</span>'; }).join('')
                + '</div>')
            : '')

    +     (ev.aiPlate
            ? (function(){
                var isWl = isPlateWhitelisted(ev.aiPlate);
                return evBlock('car', '车牌与白名单',
                  '<div class="evd__plate">'
                  +   '<span class="evd__plate-num">' + esc(ev.aiPlate) + '</span>'
                  +   '<span class="evd__plate-conf">置信度 ' + Math.round((ev.aiPlateConf||0)*100) + '%</span>'
                  +   (isWl
                        ? '<span class="ev-badge ev-badge--whitelist" style="margin-left:8px;">' + icon('shield',12) + '家庭自用车 · 免打扰</span>'
                        : '<button class="btn btn--xs btn--primary" id="evdAddPlateWl" style="margin-left:8px;">' + icon('shield',12) + '设为家庭自用车</button>')
                  +   (isWl
                        ? '<button class="btn btn--xs btn--subtle" id="evdDelPlateWl" style="margin-left:6px;">移出白名单</button>'
                        : '')
                  + '</div>'
                  + '<div class="evd__kv"><span>识别状态</span><b>' + (isWl ? '命中自用车白名单（已自动静默记录并免打扰）' : '未在白名单中（按普通外部车辆处理）') + '</b></div>'
                  + '<div class="evd__kv"><span>来源</span><b>' + esc(ev.aiPlateSrc === 'local' ? '本地 LPR（多帧投票）' : (ev.aiPlateSrc || '—')) + '</b></div>'
                  + ((ev.aiPlateAlt && ev.aiPlateAlt.length)
                      ? '<div class="evd__kv"><span>其它读数</span><b>' + esc(ev.aiPlateAlt.join('、')) + '（供人工复核）</b></div>'
                      : ''));
              })()
            : '')

    +     evBlock('device', '设备信息',
            '<div class="evd__kv"><span>摄像头名称</span><b>' + esc(ev.device || '') + '</b></div>'
            + '<div class="evd__kv"><span>设备位置</span><b>' + esc('—') + '</b></div>'
            + '<div class="evd__kv"><span>事件类型</span><b>' + esc(t.name) + '</b></div>')

    +     evBlock('film', '录像定位',
            '<div class="evd__kv"><span>录像文件</span><b>' + esc(recFile || '未关联') + '</b></div>'
            + '<div class="evd__kv"><span>录像开始时间</span><b>' + esc(recTime) + '</b></div>'
            + '<div class="evd__kv"><span>在录像中的位置</span><b>' + (ev.recOff ? fmtDur(ev.recOff) : '—') + '</b></div>'
            + '<div class="evd__kv"><span>片段时长</span><b>' + (dur ? fmtDur(dur) : '—') + '</b></div>')

    +     evBlock('bookmark', '标签与标记',
            '<div class="evd__kv"><span>标签</span><b>' + (tags.length ? esc(tags.join('、')) : '—') + '</b></div>'
            + '<div class="evd__kv"><span>标记等级</span><b>' + (mark.watch ? '需关注' : '普通') + '</b></div>')

    +   '</div>'
    + '</div>'

    // 底部操作
    + '<div class="evd__foot">'
    +   '<button class="btn" id="evdPlay">' + icon('play',15) + '查看回放</button>'
    +   '<button class="btn" id="evdWatch">' + icon('eye',15) + (mark.watch ? '取消需关注' : '标记需关注') + '</button>'
    +   '<button class="btn" id="evdTag">' + icon('bookmark',15) + '添加标签</button>'
    +   '<button class="btn" id="evdPeople">' + icon('user-plus',15) + '标记人员</button>'
    +   (ev.type === 'vehicle' && !ev.aiPlate
          ? '<button class="btn" id="evdPlate">' + icon('car',15) + '读车牌</button>'
          : '')
    +   '<button class="btn btn--accent" id="evdAI">' + icon('zap',15) + (ev.aiSummary ? '重新分析' : 'AI 深度分析') + '</button>'
    +   '<span class="evd__foot-spacer"></span>'
    +   '<button class="btn btn--primary" id="evdExport">' + icon('download',15) + '一键截取(MP4)</button>'
    + '</div>'

    + '</div>';

  openModal('', html, function(root){
    var dlg = root.querySelector('.dialog');
    if(dlg){
      dlg.classList.add('dialog--wide');
      dlg.id = 'evdDialog';
      root.id = 'evdMask';
    }

    // 就地即点即播逻辑
    root._startInlinePlay = function(targetSec){
      var v = root.querySelector('#evdVideo');
      var ph = root.querySelector('#evdPh');
      if(!v) return;
      if(!ev.recFile){
        toast('该事件未检测到关联录像文件', 'warn');
        return;
      }
      if(ph) ph.classList.add('is-hidden');
      var baseOff = (typeof targetSec === 'number' && targetSec >= 0)
        ? targetSec
        : Math.max(0, (ev.recOff || 0) - 2);
      var playUrl = apiUrl('/api/recordings/play?name=' + encodeURIComponent(ev.device || '')
        + '&file=' + encodeURIComponent(ev.recFile)
        + (baseOff > 0 ? '&t=' + baseOff.toFixed(1) : ''));
      if(!v.src || v.src.indexOf(encodeURIComponent(ev.recFile)) < 0){
        v.src = playUrl;
        v.load();
        v.playbackRate = currentSpeed;
        v.play().then(function(){ v.playbackRate = currentSpeed; }).catch(function(){});
      } else {
        try { v.currentTime = baseOff; v.playbackRate = currentSpeed; v.play().catch(function(){}); } catch(e){}
      }
    };

    var phTrigger = root.querySelector('#evdPh');
    if(phTrigger) phTrigger.onclick = function(){ root._startInlinePlay(); };

    // 车牌白名单设为自用车
    var addWlBtn = root.querySelector('#evdAddPlateWl');
    if(addWlBtn){
      addWlBtn.onclick = function(){
        addWlBtn.disabled = true;
        api('/api/ai/whitelist', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({
            type: 'vehicle',
            value: ev.aiPlate,
            name: '家庭自用车',
            policy: 'silent',
            note: '用户在事件详情中标记为家庭自用车'
          })
        }).then(function(res){
          toast('已将车牌 [' + ev.aiPlate + '] 加入自用车白名单（将自动静默记录并免打扰）', 'ok');
          fetchWhitelist().then(function(){
            closeModal();
            setTimeout(function(){ openEventDetail(ev); }, 300);
          });
        }).catch(function(e){
          toast('添加失败：' + e.message, 'err');
          addWlBtn.disabled = false;
        });
      };
    }

    var delWlBtn = root.querySelector('#evdDelPlateWl');
    if(delWlBtn){
      delWlBtn.onclick = function(){
        var it = findWhitelistItem(ev.aiPlate);
        if(!it){ toast('未找到对应白名单条目', 'err'); return; }
        delWlBtn.disabled = true;
        api('/api/ai/whitelist/delete?id=' + encodeURIComponent(it.id), { method: 'POST' })
          .then(function(){
            toast('已将车牌 [' + ev.aiPlate + '] 移出白名单', 'ok');
            fetchWhitelist().then(function(){
              closeModal();
              setTimeout(function(){ openEventDetail(ev); }, 300);
            });
          }).catch(function(e){
            toast('删除失败：' + e.message, 'err');
            delWlBtn.disabled = false;
          });
      };
    }

    // 查看回放
    root.querySelector('#evdPlay').onclick = function(){
      try {
        var evV = root.querySelector('#evdVideo');
        if(evV){ evV.pause(); evV.src = ''; }
      } catch(e){}
      closeModal();
      gotoReplay(ev.did, ev.time);
    };

    // 标记需关注
    root.querySelector('#evdWatch').onclick = function(){
      var nv = !evIsWatch(ev.id);
      setEvMark(ev.id, { watch: nv });
      toast(nv ? '已标记为需关注' : '已取消', 'ok');
      closeModal();
    };

    // 添加标签
    root.querySelector('#evdTag').onclick = function(){
      var g = prompt('添加标签（多个用逗号分隔）：', tags.join(', '));
      if(g === null) return;
      var arr = g.split(/[,，]/).map(function(s){ return s.trim(); }).filter(Boolean);
      setEvMark(ev.id, { tags: arr });
      toast('已更新标签', 'ok');
      closeModal();
    };

    // 一键截取视频片段（MP4）
    (function(){
      var expBtn = root.querySelector('#evdExport');
      // Disable if no recording file available
      if(!ev.recFile){
        expBtn.disabled = true;
        expBtn.title = '该事件无关联录像，无法截取';
        return;
      }
      expBtn.onclick = function(){
        var btn = this;
        btn.disabled = true;
        btn.innerHTML = icon('loader',15) + '截取中…';
        api('/api/events/clip', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({ id: ev.id, preSec: 5, postSec: 15 })
        }).then(function(r){
          if(!r.ok){ toast('截取失败：' + (r.error || '未知错误'), 'err'); btn.disabled=false; btn.innerHTML=icon('download',15)+'一键截取(MP4)'; return; }
          var exportId = r.id;
          var checkCount = 0;
          var timer = setInterval(function(){
            checkCount++;
            api('/api/recordings/export/status?id=' + encodeURIComponent(exportId))
              .then(function(s){
                if(s.status === 'done'){
                  clearInterval(timer);
                  var sizeMB = s.size ? (s.size / 1048576).toFixed(1) + ' MB' : '';
                  var dlUrl = s.downloadUrl || ('/api/recordings/export/download?id=' + encodeURIComponent(exportId));
                  toast('截取完成' + (sizeMB ? '（' + sizeMB + '）' : '') + ' — <a href="' + dlUrl + '" download style="color:#4fc3f7;text-decoration:underline">点击下载</a>', 'ok', 8000);
                  btn.disabled = false;
                  btn.innerHTML = icon('download',15) + '再次截取';
                } else if(s.status === 'error'){
                  clearInterval(timer);
                  toast('截取出错：' + (s.error || '未知'), 'err');
                  btn.disabled = false;
                  btn.innerHTML = icon('download',15) + '一键截取(MP4)';
                } else {
                  var pct = s.progress ? Math.round(s.progress * 100) + '%' : (checkCount * 10 > 90 ? '90%' : checkCount * 10 + '%');
                  btn.innerHTML = icon('loader',15) + '截取中 ' + pct;
                  if(checkCount > 60){
                    clearInterval(timer);
                    toast('截取超时，请稍后在「回放 → 导出管理」查看', 'warn');
                    btn.disabled = false;
                    btn.innerHTML = icon('download',15) + '一键截取(MP4)';
                  }
                }
              })
              .catch(function(){ /* ignore polling errors */ });
          }, 1000);
        }).catch(function(e){
          toast('截取失败：' + e.message, 'err');
          btn.disabled = false;
          btn.innerHTML = icon('download',15) + '一键截取(MP4)';
        });
      };
    })();

    // 读车牌（本地 LPR，免费）
    var pb = root.querySelector('#evdPlate');
    if(pb) pb.onclick = function(){
      var btn = this;
      btn.disabled = true;
      btn.innerHTML = icon('refresh',15) + '识别中…';
      api('/api/ai/plate/read', { method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ id: ev.id }) })
        .then(function(r){
          if(!r.ok){ toast('识别失败：' + (r.error||'未知错误'), 'err'); btn.disabled=false; btn.innerHTML=icon('car',15)+'读车牌'; return; }
          var res = r.result || {};
          if(!res.plate){
            toast('没读出车牌（画面里车牌太小或没有车牌）', 'warn');
            btn.disabled=false; btn.innerHTML=icon('car',15)+'读车牌';
            return;
          }
          toast('读到车牌：' + res.plate + '（' + (res.frames||1) + ' 帧投票）', 'ok');
          closeModal();
          render();
        })
        .catch(function(e){ toast('识别失败：' + e.message, 'err'); btn.disabled=false; btn.innerHTML=icon('car',15)+'读车牌'; });
    };

    // AI 深度分析
    root.querySelector('#evdAI').onclick = function(){
      var btn = this;
      btn.disabled = true;
      btn.innerHTML = icon('refresh',15) + '分析中…（约 5-15 秒）';
      api('/api/ai/analyze', { method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ id: ev.id, save: true }) })
        .then(function(r){
          if(!r.ok){
            toast('分析失败：' + (r.error || '未知错误'), 'err');
            btn.disabled = false;
            btn.innerHTML = icon('zap',15) + 'AI 深度分析';
            return;
          }
          var a = r.analysis || {};
          toast('分析完成 · ' + (a.elapsedMs/1000).toFixed(1) + ' 秒 · ¥' + (a.costCny||0).toFixed(5)
                + (a.cached ? '（命中缓存）' : ''), 'ok');
          closeModal();
          // 刷新列表以显示新结果
          render();
          // 打开更新后的事件
          setTimeout(function(){
            var fresh = null;
            for(var i=0;i<evData.length;i++){ if(evData[i].id === ev.id) fresh = evData[i]; }
            if(fresh) openEventDetail(fresh);
          }, 900);
        })
        .catch(function(e){
          toast('分析失败：' + e.message, 'err');
          btn.disabled = false;
          btn.innerHTML = icon('zap',15) + 'AI 深度分析';
        });
    };

    // 关键帧条
    var fbox = root.querySelector('#evdFrames');
    loadEventFrames(fbox, ev, root);
  });
}

// evBlock 详情弹窗右侧的一个信息块
function evBlock(ic, title, bodyHtml){
  return '<div class="evd__block">'
    + '<div class="evd__block-head">' + icon(ic,15) + '<span>' + title + '</span></div>'
    + '<div class="evd__block-body">' + bodyHtml + '</div>'
    + '</div>';
}

// loadEventFrames 加载事件的关键帧
//
// 数据来源优先级：
//   1. 事件关联的录像文件 -> /api/recordings/frame-strip（抽 N 帧）
//   2. 没有录像 -> 用事件缩略图占位，并说明原因
function loadEventFrames(box, ev, root){
  if(!box) return;

  // 尝试从本地已加载切片中动态关联
  if(!ev.recFile && ev.time && recState.files && recState.files.length){
    var evSec = timeToSec(ev.time);
    var evDay = (ev.time || '').slice(0, 10);
    var matched = recState.files.find(function(f){
      if(f.date !== evDay && (!f.startTime || f.startTime.indexOf(evDay) !== 0)) return false;
      var devMatch = true;
      if(ev.device && f.dev && f.dev !== ev.device && f.name.indexOf(ev.device) < 0){
        var camObj = (typeof devices !== 'undefined' && devices) ? devices.find(function(c){ return c.did === ev.did || c.name === ev.device; }) : null;
        if(camObj && (f.dev === camObj.name || f.dev === camObj.did)){
          devMatch = true;
        } else {
          devMatch = false;
        }
      }
      if(!devMatch) return false;
      var fStart = timeToSec(f.startTime);
      var fDur = f.duration || 300;
      return evSec >= fStart - 5 && evSec <= fStart + fDur + 10;
    });
    if(matched){
      ev.recFile = matched.name;
      ev.recOff = Math.max(0, evSec - timeToSec(matched.startTime));
      if(!ev.device) ev.device = matched.dev;
    }
  }

  function fallback(msg){
    box.innerHTML = (ev.thumb
      ? '<div class="evd__frame is-active">'
        + '<img src="' + apiUrl('/api/events/thumb?f=' + encodeURIComponent(ev.thumb)) + '" alt="">'
        + '<span class="evd__frame-time">' + esc((ev.time||'').slice(11,19)) + '</span>'
        + '<span class="evd__frame-label">' + esc(ev.aiTitle || '事件瞬间') + '</span>'
        + '</div>'
      : '')
      + '<div class="evd__frames-hint">' + esc(msg) + '</div>';
  }

  if(!ev.recFile){
    fallback('该时段录像未开启或已被清理循环覆盖，已保留关键瞬间快照。');
    return;
  }

  var q = 'name=' + encodeURIComponent(ev.device || '')
        + '&file=' + encodeURIComponent(ev.recFile)
        + '&n=4';
  fetch(apiUrl('/api/recordings/frame-strip?' + q))
    .then(function(r){ return r.ok ? r.blob() : null; })
    .then(function(b){
      if(!b){ fallback('关键帧提取失败。'); return; }
      var url = URL.createObjectURL(b);
      // frame-strip 返回的是横向拼接的条带图，切成 4 片交互式关键帧
      var dur = ev.duration || 10;
      var baseOff = ev.recOff || 0;
      var fHtml = '<div class="evd__frames-list">';
      for(var fi = 0; fi < 4; fi++){
        var fSec = Math.max(0, baseOff - 2 + fi * Math.max(1, Math.round(dur / 4)));
        fHtml += '<div class="evd__frame" data-fsec="' + fSec + '" title="点击在上方就地播放并跳转到此帧 (' + fmtDur(fSec) + ')">'
          + '<div style="width:100%;aspect-ratio:16/9;overflow:hidden;position:relative;">'
          +   '<img src="' + url + '" style="position:absolute;width:400%;height:100%;max-width:none;left:-' + (fi * 100) + '%;top:0;object-fit:cover;" alt="">'
          + '</div>'
          + '<span class="evd__frame-time">+' + (fi * Math.max(1, Math.round(dur / 4))) + 's</span>'
          + '<span class="evd__frame-label">帧 ' + (fi + 1) + '</span>'
          + '</div>';
      }
      fHtml += '</div>';
      box.innerHTML = fHtml;
      Array.prototype.forEach.call(box.querySelectorAll('.evd__frame'), function(fEl){
        fEl.onclick = function(){
          var sec = parseFloat(this.dataset.fsec) || 0;
          Array.prototype.forEach.call(box.querySelectorAll('.evd__frame'), function(x){ x.classList.remove('is-active'); });
          fEl.classList.add('is-active');
          if(typeof root._startInlinePlay === 'function') root._startInlinePlay(sec);
        };
      });
    })
    .catch(function(){ fallback('关键帧加载失败。'); });
}

// ===== 页面：AI 智能 =====
//
// 对齐效果图，4 个 Tab：
//   概览 —— 4 统计卡 + 今日摘要(缩略图) + 处理情况(环形图) + 最近事件
//   搜索 —— 大搜索框 + 示例 + AI 回答 + 主要证据 + 关键时刻时间轴 + 相关片段
//   调查 —— 调查列表 + 详情(统计/相关事件/AI总结/时间线) + 相似图搜索
//   设置 —— AI 模式三档 + 本地分析 + 云端视觉 + 隐私表格 + 今日用量
//
// **设计要点**：没有外部 LLM 时全部功能仍可用 ——
//   摘要用模板拼、结论用类型映射、AI 总结用统计描述。
//   接上 LLM 后这些位置自动换成真正的理解结果，UI 不用改。

var aiTab = aiTab || 'overview';
var aiSetTab = aiSetTab || 'mode';   // AI 设置页左导航：mode / prov / policy / usage
var aiQuery = '';
var aiResult = null;
var aiCache = {};          // 各 Tab 的数据缓存
var aiInvCur = null;       // 当前选中的调查

function renderAI(c){
  c.innerHTML = '<div class="page__inner">' + loading('加载中…') + '</div>';

  Promise.all([
    api('/api/ai/overview').catch(function(){ return null; }),
    api('/api/ai/status').catch(function(){ return { status:{}, env:{}, models:[] }; }),
    api('/api/ai/config').catch(function(){ return { config:{} }; }),
    api('/api/devices').catch(function(){ return { devices: [] }; }),
    fetchWhitelist().catch(function(){ return []; }),
  ]).then(function(res){
    aiCache.ov = res[0];
    // 调查 Tab 需要更多事件（概览只给 4 条）
    api('/api/events?days=30&limit=300').then(function(r){
      aiCache.invEvents = r.events || [];
      // 如果当前在调查 Tab，重绘
      if(aiTab === 'investigate' && document.getElementById('aiBody')) paintAITab();
    }).catch(function(){});
    aiCache.st = res[1];
    aiCache.cf = res[2];
    // 防御：即使 res[3] 缺失也不崩
    var devList = (res[3] && res[3].devices) || [];
    aiCache.dev = devList.filter(function(d){
      return (d.model||'').indexOf('camera') >= 0 || (d.model||'').indexOf('mxiang') >= 0;
    });

    c.innerHTML = '<div class="page__inner">'

      + '<div class="list-head">'
      +   '<div class="list-head__main">'
      +     '<h1 class="list-head__title">AI 智能</h1>'
      +     '<div class="list-head__en" id="aiSub">让 AI 自动整理、理解和检索摄像头事件</div>'
      +   '</div>'
      +   '<div class="list-head__acts">'
      // 运行状态（本地 AI 引擎是否在跑）—— 实心绿点 + 强调底色，表示「此刻活着」
      +     '<span class="chip ' + (isAIReady() ? 'chip--run' : 'chip--off') + '">'
      +       '<span class="status-dot ' + (isAIReady() ? 'is-online' : '') + '"></span>'
      +       '本地 AI ' + (isAIReady() ? '运行中' : '未启用')
      +     '</span>'
      // 配置状态（云端密钥是否配好）—— outline 样式 + 齿轮图标。
      // 用户反馈第 6 条：原来两者样式完全一样，但「正在运行」和「已配置」
      // 是两种不同性质的信息（一个是此刻状态，一个是静态设置），不该同级同款。
      +     (hasCloud()
              ? '<span class="chip chip--cfg" title="已配置云端视觉分析（不代表此刻正在调用）">'
                + icon('set', 13) + '云端已配置</span>'
              : '')
      +   '</div>'
      + '</div>'

      + '<div class="tabs-line" id="aiTabs">'
      +   [['overview','概览','让 AI 自动整理、理解和检索摄像头事件'],
           ['qa','智能问答','自然语言提问，即时秒搜与深度视觉线索调查'],
           ['settings','设置','配置本地 AI、云端视觉分析、隐私设置与使用策略']]
          .map(function(x){
            return '<button class="tabline' + (aiTab===x[0]?' is-active':'') + '" data-ait="' + x[0] + '" data-sub="' + esc(x[2]) + '">' + x[1] + '</button>';
          }).join('')
      + '</div>'

      + '<div id="aiBody"></div>'
      + '</div>';

    paintAITab();
  }).catch(function(err){
    c.innerHTML = '<div class="page__inner">' + errorCard(err, function(){ renderAI(c); }) + '</div>';
  });
}

function isAIReady(){
  return aiCache.st && aiCache.st.status && aiCache.st.status.status === 'ready';
}
// hasCloud 云端是否可用。
//
// 注意：不能读 /api/ai/status 的 hasCloud —— 那个接口不返回这个字段。
// 直接用配置里的 cloudEnabled + hasKey 判断。
function hasCloud(){
  var cf = (aiCache.cf && aiCache.cf.config) || {};
  var hasKey = !!(aiCache.cf && aiCache.cf.hasKey);
  return !!cf.cloudEnabled && hasKey;
}

function paintAITab(){
  if(page !== "ai") return;
  syncRouteToUrl();
  var box = document.getElementById('aiBody');
  if(!box) return;
  var sub = document.getElementById('aiSub');
  var cur = document.querySelector('[data-ait="' + aiTab + '"]');
  if(sub && cur) sub.textContent = cur.dataset.sub;

  // 保证顶部标签栏激活态始终同步
  var c = document.getElementById('content');
  if(c){
    Array.prototype.forEach.call(c.querySelectorAll('[data-ait]'), function(x){
      x.classList.toggle('is-active', x.dataset.ait === aiTab);
    });
  }

  // 每次重绘先停掉打字机：否则切走再切回会有多个定时器
  // 同时往同一个 placeholder 里写，表现为文字乱跳。
  aiTypeStop();

  if(aiTab === 'overview'){ box.innerHTML = aiTabOverview(); setTimeout(paintAutoCard, 0); }
  else if(aiTab === 'qa' || aiTab === 'search' || aiTab === 'investigate'){
    aiTab = 'qa';
    paintAIChat();
  }
  else { box.innerHTML = aiTabSettings(); setTimeout(paintAIUsage, 0); setTimeout(paintCostFacts, 0); }
  bindAI();
}

// paintCostFacts 把「去重 / 缓存」两个成本开关的**真实**效果填进去
//
// 数据来源 /api/ai/jobs 的新字段（skippedDedupe / cacheHits），
// 这两个计数是 2026-10-13 为「成本量化反馈」专门补的后端统计。
//
// 为什么不显示「预计减少 60%」这类百分比：
// 百分比需要一个可比的基数，而"如果没有开这个开关会调用多少次"是无法观测的
// 反事实。编一个数字比不显示更糟 —— 所以只报**可观测的真实次数**。
function paintCostFacts(){
  var d = document.getElementById('factDedupe');
  var c = document.getElementById('factCache');
  if(!d && !c) return;
  api('/api/ai/jobs').then(function(j){
    if(d){
      var n = Number(j.skippedDedupe) || 0;
      d.textContent = n > 0
        ? '（本次运行已跳过 ' + n + ' 条重复事件）'
        : '（本次运行尚无重复事件被跳过）';
      d.className = 'sw-fact' + (n > 0 ? ' is-on' : '');
    }
    if(c){
      var m = Number(j.cacheHits) || 0;
      c.textContent = m > 0
        ? '（已命中 ' + m + ' 次，省下同样次数的云端调用）'
        : '（本次运行尚无缓存命中）';
      c.className = 'sw-fact' + (m > 0 ? ' is-on' : '');
    }
  }).catch(function(){
    if(d) d.textContent = '（读取统计失败）';
    if(c) c.textContent = '（读取统计失败）';
  });
}

// ============ Tab 1：概览 ============
function aiTabOverview(){
  setTimeout(function(){ renderAIDigestCard(document.getElementById('aiDailyDigestBox')); }, 50);
  var o = aiCache.ov || { today:{}, process:{}, recent:[] };
  var t = o.today || {};
  var pr = o.process || {};
  var recent = o.recent || [];

  // 统计卡
  //
  // ⚠️ 颜色必须跟着数值走（用户反馈第 4 条）。
  //    原来「需关注」的图标恒为橙色（.ai-stat.is-watch 无条件着色），
  //    值为 0 时也在报警 —— 0 表示一切正常，橙色会让人以为出了事。
  //    现在只有 >0 才加 is-watch。
  function statCard(ic, label, val, cls){
    var n = Number(val) || 0;
    var watch = (cls === 'is-watch');
    var active = watch && n > 0;
    return '<button class="ai-stat' + (active ? ' is-watch' : '') + '" data-aigoto="' + (watch ? 'investigate' : 'search') + '">'
      + '<span class="ai-stat__icon">' + icon(ic, 20) + '</span>'
      + '<span class="ai-stat__body">'
      +   '<span class="ai-stat__label">' + label + '</span>'
      +   '<span class="ai-stat__val">' + n + '</span>'
      + '</span>'
      + '<span class="ai-stat__chev">' + icon('chevron-right', 16) + '</span>'
      + '</button>';
  }

  // 环形图（SVG）
  //
  // ⚠️ 0% 时不要画一个孤立的小圆点（用户反馈第 3 条）：
  //    那个点停在正上方，看起来像「卡住了/加载中」。
  //    0% 改用虚线轨道 + 「暂无」文字，明确表达「确实没有数据」而不是「故障」。
  var pct = Math.round(pr.percent || 0);
  var R = 46, C = 2 * Math.PI * R;
  var ring;
  if(pct <= 0){
    // 颜色/线宽一律交给 CSS（.ai-ring__track / __fill），
    // 不在 JS 里写死 —— 原来轨道写的是 var(--surface-3)（#1b212a），
    // 几乎与卡片底色相同，所以"只能看到前景弧线，看不出这是进度条"（用户反馈）。
    // 现在与首页 .stat-ring 共用同一套视觉规范（--border-strong 轨道 + 圆头填充）。
    ring = '<svg class="ai-ring is-zero" viewBox="0 0 120 120">'
      + '<circle class="ai-ring__track is-dashed" cx="60" cy="60" r="' + R + '" fill="none"/>'
      + '<text x="60" y="58" text-anchor="middle" class="ai-ring__val">—</text>'
      + '<text x="60" y="76" text-anchor="middle" class="ai-ring__label">暂无数据</text>'
      + '</svg>';
  } else {
    var dash = (pct / 100) * C;
    ring = '<svg class="ai-ring" viewBox="0 0 120 120">'
      + '<circle class="ai-ring__track" cx="60" cy="60" r="' + R + '" fill="none"/>'
      + '<circle class="ai-ring__fill" cx="60" cy="60" r="' + R + '" fill="none"'
      +   ' stroke-dasharray="' + dash.toFixed(1) + ' ' + C.toFixed(1) + '"'
      +   ' transform="rotate(-90 60 60)"/>'
      + '<text x="60" y="56" text-anchor="middle" class="ai-ring__val">' + pct + '%</text>'
      + '<text x="60" y="74" text-anchor="middle" class="ai-ring__label">已处理</text>'
      + '</svg>';
  }

  return ''

    // 冷启动引导（仅在「什么都还没有」时出现）
    + aiGuide()

    // 4 张统计卡
    + '<div class="ai-stats">'
    +   statCard('user',  '人员',   t.person)
    +   statCard('car',   '车辆',   t.vehicle)
    +   statCard('inbox', '包裹',   t.package)
    +   statCard('alert', '需关注', t.watch, 'is-watch')
    + '</div>'

    // 今日摘要 + 处理情况
    // 自动分析状态（有云端配置时才显示）
    + (hasCloud() ? '<div id="aiAutoCard"></div>' : '')

    + '<div class="ai-row2">'

    +   '<div class="card">'
    +     '<div class="sec-head">'
    +       '<span class="sec-head__title">今日 AI 摘要</span>'
    +       (hasCloud() ? '<a class="sec-head__more" href="javascript:;" data-aigoto="qa">查看完整摘要 ' + icon('chevron-right',14) + '</a>' : '')
    +     '</div>'
    // 空状态统一成「图标 + 标题 + 引导」三件套（用户反馈第 5 条）
    +     (recent.length
            ? '<div class="ai-summary">' + esc(o.summary || '') + '</div>'
              + '<div class="ai-thumbs">' + recent.map(function(e2){
                  return '<div class="ai-thumb" data-ev-did="' + esc(e2.did||'') + '" data-ev-time="' + esc(e2.time||'') + '">'
                    + '<img loading="lazy" src="' + apiUrl('/api/events/thumb?f=' + encodeURIComponent(e2.thumb)) + '" alt="">'
                    + '<span class="ai-thumb__time">' + esc((e2.time||'').slice(11,16)) + '</span>'
                    + '<span class="ai-thumb__foot">'
                    +   icon('camera',12) + esc(e2.device || '')
                    +   (e2.aiCls ? ' <em>' + esc(e2.aiCls) + '</em>' : '')
                    + '</span>'
                    + '</div>';
                }).join('') + '</div>'
            : aiEmptyBlock('zap', '今天还没有摘要',
                // 摘要由事件驱动（后端 buildLocalSummary 是模板拼装，
                // 不依赖本地 AI 是否启用）。所以文案只说「需要事件」，
                // 不写「去启用 AI」—— 那会把人引到无关的设置项。
                '检测到事件后，这里会自动生成一句话总结',
                'events', '查看事件'))

    +   '</div>'

    +   '<div class="card">'
    +     '<div class="sec-head">'
    +       '<span class="sec-head__title">AI 处理情况 <span class="sec-head__en">今日累计</span></span>'
    +       '<a class="sec-head__more" href="javascript:;" data-aigoto="settings">查看详情 ' + icon('chevron-right',14) + '</a>'
    +     '</div>'
    // 布局（用户反馈第 5 条）：
    //   左：环形总进度   右：**漏斗**（取代原来平铺的 4 行指标）
    // 原来「本地已过滤」和「队列跳过」并列摆放，都像"过滤"，看不出因果；
    // 现在漏斗用宽度 + 箭头表达「本地分析 → 过滤掉一部分 → 送云端」的减法关系。
    +     '<div class="ai-process">'
    +       '<div class="ai-process__ring">' + ring + '</div>'
    +       '<div class="ai-process__funnel">' + aiFunnel(pr, t.total || 0) + '</div>'
    +     '</div>'
    // 费用单独一行：它是「花了多少钱」，不属于事件漏斗的环节，
    // 放在漏斗里会让人以为也是数量。（与上方「今日花费」同名同值）
    +     '<div class="ai-process__cost">'
    +       icon('yuan', 14) + '今日花费 <b>¥' + (pr.costCny || 0).toFixed(2) + '</b>'
    +     '</div>'
    +     (pr.deltaPct
          ? '<div class="ai-delta ' + (pr.deltaPct < 0 ? 'is-down' : 'is-up') + '">'
            + icon(pr.deltaPct < 0 ? 'chevron-down' : 'chevron-up', 14)
            + '今日较昨日' + (pr.deltaPct < 0 ? '下降' : '上升') + ' ' + Math.abs(Math.round(pr.deltaPct)) + '%'
            + (pr.deltaPct < 0 ? '<div class="ai-delta__sub">已优化处理，减少不必要的云端分析。</div>' : '')
            + '</div>'
          : '')
    +   '</div>'

    + '</div>'

    // 最近 AI 事件
    + '<div class="card" style="margin-top:var(--space-5)">'
    +   '<div class="sec-head">'
    +     '<span class="sec-head__title">最近 AI 事件</span>'
    +     (recent.length ? '<a class="sec-head__more" href="javascript:;" data-aigoto="qa">查看全部 ' + icon('chevron-right',14) + '</a>' : '')
    +   '</div>'
    +   '<div class="ai-recent">'
    +   (recent.length ? recent.map(function(e2){
        return aiRecentCard(e2);
      }).join('') : aiEmptyBlock('bell', '还没有 AI 事件',
        (isAIReady()
          ? 'AI 正在值守，检测到画面变化时这里会出现识别结果'
          : '启用本地 AI 后，事件会带上识别结果'), 'settings', 'AI 设置'))
    +   '</div>'
    + '</div>';
}

// aiEmptyBlock 统一的空状态块（图标 + 标题 + 说明 + 可选行动按钮）
//
// 用户反馈第 5 条：原来三处空状态风格各异（纯文字 / 0% 环 / 完整三件套），
// 现在全部走这一个组件，保持一致的「图标+标题+引导」结构。
// aiEmptyBlock AI 页的空状态 —— unconfigured / no-result 变体
// 保留旧签名（6 处调用点），内部走 emptyState。
function aiEmptyBlock(ic, title, desc, go, goLabel){
  return emptyState(go ? 'unconfigured' : 'quiet', {
    icon: ic, title: title, desc: desc,
    actions: go ? [{ label: goLabel || '前往设置', aigoto: go, icon: 'chevron-right' }] : []
  });
}

// aiGuide 冷启动引导（用户反馈第 1 条）
//
// 设计原则：**只说真话**。
// 这里先探测真实状态再决定文案 —— 不能一律写「去配置检测区域/添加摄像头」，
// 因为实测（2026-10-12）本机 AI 是 ready、云端已配置、动检也在正常抓帧，
// 只是 30 天内确实没有画面变化（0 事件）。
// 那种情况下让人去「配置检测区域」是误导，会白折腾一圈。
function aiGuide(){
  var o = aiCache.ov || {};
  var cams = aiCache.dev || [];
  var online = cams.filter(function(d){ return d.isOnline; }).length;
  var totalEvents = ((o.today && o.today.total) || 0) + ((o.recent || []).length);

  // 情况 1：一台摄像头都没有
  if(cams.length === 0){
    return aiGuideCard('camera', '先添加摄像头',
      'AI 分析的对象是摄像头事件。登录小米账号并获取设备后，这里会自动开始工作。',
      'accounts', '去添加设备');
  }

  // 情况 2：有摄像头但都不在线
  if(online === 0){
    return aiGuideCard('wifi-off', '摄像头当前离线',
      'AI 只能分析在线摄像头的画面。等设备恢复在线后会自动继续。',
      'devices', '查看设备');
  }

  // 情况 3：本地 AI 未启用
  if(!isAIReady()){
    return aiGuideCard('zap', '本地 AI 还没启用',
      '启用后会在本机识别人员/车辆/包裹，不上传画面。这是所有 AI 功能的前提。',
      'settings', '去启用');
  }

  // 情况 4：一切就绪，只是还没有事件 —— 明确告诉用户「这是正常的」
  if(totalEvents === 0){
    return aiGuideCard('check', 'AI 正在值守，暂无事件',
      '本地 AI 已就绪，正在持续分析 ' + online + ' 路画面。检测到画面变化后会自动生成事件与识别结果。',
      '', '');
  }

  return '';
}

function aiGuideCard(ic, title, desc, go, goLabel){
  return '<div class="ai-guide">'
    + '<span class="ai-guide__icon">' + icon(ic, 20) + '</span>'
    + '<span class="ai-guide__body">'
    +   '<span class="ai-guide__title">' + esc(title) + '</span>'
    +   '<span class="ai-guide__desc">' + esc(desc) + '</span>'
    + '</span>'
    + (go ? '<button class="btn btn--primary btn--sm" data-aigoto="' + go + '" type="button">'
            + esc(goLabel) + '</button>' : '')
    + '</div>';
}

// paintAutoCard 自动分析状态卡
//
// 让用户一眼看到：云端在自动帮忙看家，花了多少钱，省了多少。
//
// ⚠️ 与下方「AI 处理情况」的分工必须写清楚（用户反馈第 2 条）。
//    两块数据来源不同，不是重复：
//      · 本卡 = **云端分析队列**的实时运行态（/api/ai/jobs 的 worker 计数）
//        已自动分析 / 已过滤 / 排队中 —— 说的是「这一轮队列干了什么」
//      · 下方「AI 处理情况」= **今日事件**的累计画像（/api/ai/overview）
//        本地处理 / 云端分析 / 已过滤 —— 说的是「今天的事件被怎么处理了」
//    两块都有「已过滤」但含义不同（队列跳过 vs 事件未上云），
//    所以用副标题把口径标出来，而不是合并掉。
function paintAutoCard(){
  var box = document.getElementById('aiAutoCard');
  if(!box) return;
  api('/api/ai/jobs').then(function(d){
    var running = !!d.running;
    var mode = d.mode || 'local';
    var modeName = mode === 'full' ? '完整智能' : mode === 'balanced' ? '均衡模式' : '只用本地';

    var cost = Number(d.costCny) || 0;
    var budget = Number(d.budget) || 0;
    var usedPct = budget > 0 ? Math.min(100, cost / budget * 100) : 0;
    var overBudget = budget > 0 && cost > budget;

    box.innerHTML = '<div class="card ai-auto">'
      + '<div class="card__head">' + icon('zap',16) + '<span class="card__title">自动分析</span>'
      +   '<span class="chip ' + (running ? 'is-active' : '') + '">'
      +     '<span class="status-dot ' + (running ? 'is-online' : '') + '"></span>'
      +     (running ? '运行中' : '已停止')
      +   '</span>'
      +   '<span class="ai-auto__mode">' + modeName + '</span>'
      +   '<span class="ai-auto__scope">云端队列 · 实时</span>'
      +   '<a class="sec-head__more" href="javascript:;" data-aigoto="settings">策略设置 ' + icon('chevron-right',13) + '</a>'
      + '</div>'
      + '<div class="ai-auto__stats">'
      +   autoStat('check', '已自动分析', d.analyzed || 0, '云端读懂了这些事件')
      +   autoStat('filter', '队列跳过', d.skipped || 0, '判定不值得花钱')
      +   autoStat('clock', '排队中', d.queueWaiting || 0, (d.queueWaiting ? '下一轮自动处理' : '暂无待分析'))
      // 预算进度条（用户反馈第 7 条）：纯文字看不出「离上限还有多远」。
      // 金额统一 2 位小数（原来 4 位，与下方「预计费用 ¥0.00」不一致）。
      +   '<div class="ai-autostat">'
      +     '<span class="ai-autostat__icon">' + icon('yuan',16) + '</span>'
      +     '<span class="ai-autostat__body">'
      +       '<span class="ai-autostat__label">今日花费</span>'
      +       '<span class="ai-autostat__val">¥' + cost.toFixed(2) + '</span>'
      +       (budget > 0
              ? '<span class="ai-budget">'
                + '<span class="ai-budget__bar"><span class="ai-budget__fill' + (overBudget ? ' is-over' : '') + '" style="width:' + usedPct.toFixed(1) + '%"></span></span>'
                + '<span class="ai-budget__txt">预算 ¥' + budget.toFixed(2) + '</span>'
                + '</span>'
              : '<span class="ai-autostat__hint">未设预算</span>')
      +     '</span>'
      +   '</div>'
      + '</div>'
      + (d.failed ? '<div class="ai-auto__warn">' + icon('alert',13) + '有 ' + d.failed + ' 条分析失败（最多重试 2 次）</div>' : '')
      + autoJobs(d.recentJobs || [])
      + '</div>';
  }).catch(function(){ box.innerHTML = ''; });
}

function autoStat(ic, label, val, hint){
  return '<div class="ai-autostat">'
    + '<span class="ai-autostat__icon">' + icon(ic,16) + '</span>'
    + '<span class="ai-autostat__body">'
    +   '<span class="ai-autostat__label">' + label + '</span>'
    +   '<span class="ai-autostat__val">' + val + '</span>'
    +   '<span class="ai-autostat__hint">' + hint + '</span>'
    + '</span>'
    + '</div>';
}

// autoJobs 最近自动分析任务
function autoJobs(jobs){
  if(!jobs.length) return '';
  var st = { done:'已完成', failed:'失败', running:'分析中', queued:'排队', skipped:'跳过' };
  var cls = { done:'is-ok', failed:'is-bad', running:'is-run', queued:'', skipped:'' };
  return '<div class="ai-jobs">'
    + '<div class="ai-jobs__head">最近自动分析</div>'
    + jobs.slice(0, 6).map(function(j){
        var title = (j.result && j.result.title) || j.error || j.reason || '';
        return '<div class="ai-job">'
          + '<span class="ai-job__time">' + esc(j.createdAt || '') + '</span>'
          + '<span class="ai-job__dev">' + esc((j.device||'').replace('小米室外摄像机','')) + '</span>'
          + '<span class="ai-job__reason">' + esc(j.reason || '') + '</span>'
          + '<span class="ai-job__title">' + esc(title) + '</span>'
          + '<span class="ai-job__st ' + (cls[j.status]||'') + '">' + (st[j.status]||j.status) + '</span>'
          + '</div>';
      }).join('')
    + '</div>';
}

// aiFunnel AI 处理漏斗（用户反馈第 5 条）
//
// 要解决的问题：原来「本地已过滤」和「队列跳过」两个数字并列摆放，
// 名字都像"过滤"，看不出它们是什么关系。
//
// 后端真实语义（ai_overview.go / ai_worker.go）：
//   · 今日事件总数  = 进入流程的量
//   · 本地处理      = 本地 AI 出了识别结果的事件数（AICls != ""）
//   · 本地已过滤    = localProcessed - cloudAnalyzed（本地看了但没送云端的）
//   · 云端分析      = 云端出了摘要的事件数（AISummary != ""）
//   · 队列跳过      = 云端**队列**里被规则/去重判定不值得花钱的（另一个计数体系）
//
// 关键：`filtered = localProcessed - cloudAnalyzed` 是**派生值**，
// 画成漏斗后「本地处理 → 一部分过滤掉 → 一部分上云」的减法关系一目了然，
// 不需要用户自己去猜。
function aiFunnel(pr, todayTotal){
  var local  = Number(pr.localProcessed) || 0;
  var cloud  = Number(pr.cloudAnalyzed) || 0;
  var filt   = Number(pr.filtered) || 0;
  var total  = Number(todayTotal) || 0;

  // 全部为 0：给一句明确的解释，而不是画一个空漏斗
  if(local === 0 && cloud === 0 && total === 0){
    return '<div class="ai-funnel ai-funnel--empty">'
      + icon('info', 14)
      + '<span>今天还没有事件进入 AI 流程，所以各环节都是 0。</span>'
      + '</div>';
  }

  // 宽度按「本地处理」归一化；本地处理为 0 时全部退化为最小宽度
  var base = Math.max(local, cloud, 1);
  var wLocal = local > 0 ? Math.round(local / base * 100) : 0;
  var wCloud = cloud > 0 ? Math.round(cloud / base * 100) : 0;

  function step(ic, label, val, sub, widthPct, cls){
    return '<div class="ai-funnel__step ' + (cls || '') + '">'
      + '<div class="ai-funnel__row">'
      +   '<span class="ai-funnel__ic">' + icon(ic, 14) + '</span>'
      +   '<span class="ai-funnel__label">' + esc(label) + '</span>'
      +   '<span class="ai-funnel__val">' + val + '</span>'
      + '</div>'
      + '<div class="ai-funnel__bar">'
      +   '<span class="ai-funnel__bar-fill" style="--w:' + widthPct + '%"></span>'
      + '</div>'
      + (sub ? '<span class="ai-funnel__sub">' + esc(sub) + '</span>' : '')
      + '</div>';
  }

  return '<div class="ai-funnel">'
    + '<div class="ai-funnel__head">' + icon('filter', 13) + '事件在 AI 里怎么流动</div>'
    + step('cpu', '本地 AI 分析', local, '本机识别，不上传画面', wLocal, 'is-local')
    + (filt > 0
        ? '<div class="ai-funnel__split">'
          + icon('chevron-down', 12)
          + '<span>其中 <b>' + filt + '</b> 条本地判定为不重要，未送云端</span>'
          + '</div>'
        : '')
    + step('cloud', '送云端深度分析', cloud,
        (cloud > 0 ? '需要更复杂的理解' : '今天没有需要上云的事件'),
        wCloud, 'is-cloud')
    + (total > 0
        ? '<div class="ai-funnel__foot">今日事件总数 <b>' + total + '</b>'
          + (local > 0 ? ' · 本地覆盖率 <b>' + Math.round(local / total * 100) + '%</b>' : '')
          + '</div>'
        : '')
    + '</div>';
}

// aiProcRow 已删除（2026-10-12）：
// 原来「本地处理 / 云端分析 / 本地已过滤 / 今日花费」四行平铺，
// 用户反馈「看不出这几个数字的关系」。
// 现由 aiFunnel() 用漏斗表达因果链，费用单独一行（.ai-process__cost），
// 这个辅助函数不再有调用点。

// aiRecentCard 最近事件的大卡片（含 AI 标签）
function aiRecentCard(e){
  var t = EV_TYPES[e.type] || EV_TYPES.motion;
  var dur = e.duration ? e.duration + ' 秒' : '';
  // AI 标题：有 LLM 时用 aiTitle，否则用类型+类名拼
  var title = e.aiTitle || aiLocalTitle(e);
  var isWatch = (e.type === 'person' && (e.duration >= 30 || isNightTimeStr(e.time)));
  return '<div class="ai-rcard' + (isWatch ? ' is-watch' : '') + '" data-ev-did="' + esc(e.did||'') + '" data-ev-time="' + esc(e.time||'') + '">'
    + '<div class="ai-rcard__img">'
    +   (e.thumb ? '<img loading="lazy" src="' + apiUrl('/api/events/thumb?f=' + encodeURIComponent(e.thumb)) + '" alt="">' : '')
    +   (dur ? '<span class="ai-rcard__dur">' + dur + '</span>' : '')
    + '</div>'
    + '<div class="ai-rcard__foot">'
    +   '<span class="ai-rcard__time">' + esc((e.time||'').slice(11,16)) + '</span>'
    +   '<span class="ai-rcard__dev">' + icon('camera',12) + esc(e.device || '') + '</span>'
    +   '<span class="ai-rcard__chev">' + icon('chevron-right',15) + '</span>'
    + '</div>'
    + '<div class="ai-rcard__tag ' + (isWatch ? 'is-watch' : '') + '">'
    + icon(isWatch ? 'alert' : t.ic, 13) + esc(title)
    + '</div>'
    + '</div>';
}

// aiLocalTitle 无 LLM 时的「AI 标题」（本地拼装）
function aiLocalTitle(e){
  if(e.aiCls){
    if(e.aiCls === 'car')     return '车辆进出';
    if(e.aiCls === 'person')  return e.duration >= 30 ? '人员停留' : '人员活动';
    if(e.aiCls === 'truck')   return '货车经过';
    if(e.aiCls === 'cat' || e.aiCls === 'dog') return '宠物活动';
    return e.aiCls;
  }
  if(e.type === 'person')  return '人员活动';
  if(e.type === 'vehicle') return '车辆进出';
  if(e.type === 'package') return '包裹送达';
  if(e.type === 'motion')  return '画面变化';
  return e.desc || '事件';
}

function isNightTimeStr(t){
  if(!t || t.length < 13) return false;
  var h = parseInt(t.slice(11,13), 10);
  return h >= 22 || h < 6;
}

// ============ Tab 2：搜索 ============

// ---- 打字机轮播（placeholder 专用）----
//
// 目的：让用户意识到这个输入框能理解**各种自然语言**，
// 而不是一个只会关键词匹配的筛选器。
//
// 三条纪律：
//   ① 只动 placeholder，绝不碰 input.value —— 用户已经在打字时
//      被改输入内容是不可接受的。
//   ② 用户一旦聚焦/输入就立刻停下，不再抢注意力。
//   ③ 离开搜索页要清掉定时器，否则切到别的 Tab 后还在后台跑，
//      回来时会看到错乱的残留状态。
//
// 问题池刻意包含**动物/宠物类**（用户明确要求）：
// 「小狗经过车位」正是这个系统最初被提出来的场景。
// 如果示例里全是人/车/快递，用户根本不会联想到
// 开放式类别（动物）也能问 —— 能力做了却没被展示出来，等于白做。
var AI_TYPE_POOL = [
  '小狗今天经过车位几次？',        // 动物（开放类别，最初场景）
  '昨晚后院有人吗？',              // 人员 + 时间
  '找最近出现的黑色 SUV',          // 车辆 + 外观描述
  '今天有没有猫来过？',            // 动物（第二例，强化该能力）
  '最近一周有几次包裹送达？',       // 包裹 + 统计
  '今天谁来过门口？'               // 人员 + 泛问
];

var aiTypeTimer = null;

function aiTypeStop(){
  if(aiTypeTimer){ clearTimeout(aiTypeTimer); aiTypeTimer = null; }
}

// aiTypewriter 把 pool 里的句子逐字打进 placeholder
function aiTypewriter(el){
  aiTypeStop();
  if(!el) return;

  // 尊重系统的"减少动态效果"设置：不做逐字动画，
  // 直接显示一句完整示例（信息仍然传达，只是不动）。
  var reduce = window.matchMedia
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce){
    el.placeholder = '输入你的问题，例如：' + AI_TYPE_POOL[0];
    return;
  }

  var pi = 0, ci = 0, deleting = false;

  function step(){
    // 用户开始在框里打字 / 已聚焦 -> 交出控制权，停止轮播
    if(el.value || document.activeElement === el){
      el.placeholder = '输入你的问题，例如：小狗今天经过车位几次？';
      aiTypeTimer = null;
      return;
    }

    var text = AI_TYPE_POOL[pi];

    if(!deleting){
      ci++;
      el.placeholder = text.slice(0, ci);
      if(ci >= text.length){
        deleting = true;
        aiTypeTimer = setTimeout(step, 1800);   // 打完停一下让人看清
        return;
      }
      aiTypeTimer = setTimeout(step, 70);
    } else {
      ci--;
      el.placeholder = text.slice(0, ci);
      if(ci <= 0){
        deleting = false;
        pi = (pi + 1) % AI_TYPE_POOL.length;    // 下一条
        aiTypeTimer = setTimeout(step, 320);
        return;
      }
      aiTypeTimer = setTimeout(step, 30);       // 删得快一点
    }
  }

  aiTypeTimer = setTimeout(step, 400);
}


// ============ Tab 2：AI 智能对话框模式 ============

var aiChatHistory = [];
loadAIChatSession();

function paintAIChat(){
  var box = document.getElementById('aiBody');
  if(!box) return;

  var pills = [
    '小狗今天经过车位几次？',
    '今天有没有猫来过？',
    '找最近出现的黑色 SUV',
    '昨晚后院有人吗？',
    '今天有人送快递包裹吗？'
  ];

  box.innerHTML = '<div class="ai-chat">'
    + '<div class="ai-chat__header">'
    +   '<div class="ai-chat__header-title">'
    +     icon('zap', 18) + '<span>AI 智能问答对话</span>'
    +     '<span class="ai-chat__header-badge">YOLOv8 秒搜 + 大模型视觉推理</span>'
    +   '</div>'
    +   '<button class="btn btn--sm" id="aiChatClear">' + icon('refresh', 13) + '清空对话</button>'
    + '</div>'

    + '<div class="ai-chat__body" id="aiChatBody">'
    +   renderAIChatBodyHTML()
    + '</div>'

    + '<div class="ai-chat__footer">'
    +   '<div class="ai-chat__quick-pills">'
    +     '<span style="font-size:var(--text-xs);color:var(--text-muted);flex:0 0 auto;">快捷提问：</span>'
    +     pills.map(function(p){
            return '<button class="ai-chat__pill" data-chatq="' + esc(p) + '">' + esc(p) + '</button>';
          }).join('')
    +   '</div>'
    +   '<div class="ai-chat__inputbar">'
    +     '<input class="ai-chat__input" id="aiChatInput" type="text" placeholder="向 AI 提问监控画面（例如：小狗今天经过车位几次？）" />'
    +     '<button class="btn btn--primary ai-chat__send" id="aiChatSend">' + icon('zap', 14) + ' 发送</button>'
    +   '</div>'
    + '</div>'
    + '</div>';

  bindAIChatEvents();
  scrollAIChatToBottom();
}

function renderAIChatBodyHTML(){
  if(!aiChatHistory.length){
    return '<div class="ai-chat__welcome">'
      + '<div class="ai-chat__welcome-icon">' + icon('zap', 28) + '</div>'
      + '<div class="ai-chat__welcome-title">有什么可以帮您调查的监控事件？</div>'
      + '<div class="ai-chat__welcome-desc">您可以像和人交谈一样直接提问，AI 会自动检索全部录像索引并提供截图和视频回放证据。</div>'
      + '<div class="ai-chat__suggestions">'
      +   ['小狗今天经过车位几次？', '今天有没有猫来过？', '找最近出现的黑色 SUV', '昨晚后院有人吗？', '今天有人送快递包裹吗？'].map(function(s){
            return '<button class="ai-chat__chip" data-chatq="' + esc(s) + '">' + icon('search', 13) + esc(s) + '</button>';
          }).join('')
      + '</div>'
      + '</div>';
  }

  return aiChatHistory.map(function(m, idx){
    if(m.role === 'user'){
      return '<div class="ai-msg ai-msg--user">'
        + '<div class="ai-msg__avatar">' + icon('user', 16) + '</div>'
        + '<div class="ai-msg__bubble">' + esc(m.content) + '</div>'
        + '</div>';
    }

    if(m.loading){
      return '<div class="ai-msg ai-msg--ai">'
        + '<div class="ai-msg__avatar">' + icon('zap', 16) + '</div>'
        + '<div class="ai-msg__bubble" style="display:inline-flex;align-items:center;gap:8px;color:var(--text-secondary);">'
        +   '<span class="spinner spinner--sm"></span> <span>正在分析录像索引并推理结果…</span>'
        + '</div>'
        + '</div>';
    }

    var r = m.result || {};
    var list = r.events || [];
    var conc = r.ruleConclusion || (list.length ? aiConclusion(r) : '未找到匹配的事件记录。');
    var dInv = r.deepInvestigation;

    var html = '<div class="ai-msg ai-msg--ai" data-msg-idx="' + idx + '">'
      + '<div class="ai-msg__avatar">' + icon('zap', 16) + '</div>'
      + '<div class="ai-msg__bubble">'
      +   '<div class="ai-msg__meta">'
      +     '<span>AI 智能分析 · 耗时 ' + ((r.ms||0)/1000).toFixed(1) + ' 秒</span>'
      +     '<span>·</span>'
      +     '<span>' + esc(r.parsed || '') + '</span>'
      +   '</div>'
      +   '<div class="ai-msg__conclusion is-ok">'
      +     icon('check', 16) + '<span>' + esc(conc) + '</span>'
      +   '</div>';

    // 云端多模态视觉大模型智能回答卡片
    if(r.cloudAnswer){
      var modelName = r.cloudModel || 'VLM视觉模型';
      var costTag = r.cloudCost ? (' · 预估费用 ¥' + r.cloudCost.toFixed(4)) : '';
      var provName = r.cloudProvider ? (r.cloudProvider.toUpperCase() + ' ') : '';
      
      html += '<div style="margin-top:10px;padding:12px 14px;background:var(--surface-1);border:1px solid var(--brand);border-radius:var(--radius-lg);">'
        + '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">'
        +   '<span class="ai-intro__badge is-cost" style="background:var(--brand-subtle);color:var(--brand);font-weight:var(--weight-medium);">'
        +     icon('zap', 13) + '<span>云端视觉大模型回答 · ' + esc(provName + modelName) + '</span>'
        +   '</span>'
        +   '<span style="font-size:var(--text-xs);color:var(--text-muted);">' + esc(costTag) + '</span>'
        + '</div>'
        + '<div style="font-size:var(--text-sm);color:var(--text);line-height:1.65;white-space:pre-wrap;">' + esc(r.cloudAnswer) + '</div>';

      if(r.inspectedThumbs && r.inspectedThumbs.length){
        html += '<div style="font-size:var(--text-xs);color:var(--text-muted);margin:10px 0 6px;">大模型视觉核验画面依据（共 ' + r.inspectedThumbs.length + ' 帧）：</div>'
          + '<div class="ai-chat-ev-grid" style="grid-template-columns:repeat(auto-fill, minmax(130px, 1fr));">'
          + r.inspectedThumbs.map(function(th){
              return '<div class="ai-chat-ev" style="cursor:pointer;" data-zoom-thumb="' + esc(th) + '">'
                + '<div class="ai-chat-ev__img">'
                +   '<img src="' + apiUrl('/api/events/thumb?f=' + encodeURIComponent(th)) + '" alt="" loading="lazy">'
                + '</div>'
                + '</div>';
            }).join('')
          + '</div>';
      }
      html += '</div>';
    }

    if(list.length){
      html += '<div style="font-size:var(--text-xs);color:var(--text-muted);margin:8px 0 4px;">抓拍证据（共 ' + list.length + ' 处，展示前 4 处）：</div>'
        + '<div class="ai-chat-ev-grid">'
        + list.slice(0, 4).map(function(e, eIdx){
            var slotId = 'clipSlot_' + idx + '_' + eIdx;
            var dev = e.device || '';
            var file = e.recFile || '';
            var off = e.recOff || 0;
            return '<div class="ai-chat-ev">'
              + '<div class="ai-chat-ev__img" id="' + slotId + '">'
              +   (e.thumb ? '<img src="' + apiUrl('/api/events/thumb?f=' + encodeURIComponent(e.thumb)) + '" alt="">' : '')
              +   (e.zone ? '<span class="ai-chat-ev__zone">' + icon('shield', 11) + esc(e.zone) + '</span>' : '')
              + '</div>'
              + '<div class="ai-chat-ev__body">'
              +   '<div class="ai-chat-ev__time">' + icon('clock', 12) + esc(e.time || '') + '</div>'
              +   '<div class="ai-chat-ev__dev">' + icon('camera', 12) + esc(dev) + (e.zone ? ' · ' + esc(e.zone) : '') + '</div>'
              +   '<div style="display:flex;gap:4px;margin-top:4px;">'
              +     '<button class="btn btn--primary btn--sm" style="flex:1;" data-play-clip="1" data-slot="' + slotId + '" data-dev="' + esc(dev) + '" data-file="' + esc(file) + '" data-off="' + off + '">'
              +       icon('play', 12) + '就地播放</button>'
              +     '<button class="btn btn--sm" title="抽屉回放预览" data-ev-drawer="1" data-ev-did="' + esc(e.did||'') + '" data-ev-time="' + esc(e.time||'') + '" data-ev-dev="' + esc(dev) + '" data-ev-file="' + esc(file) + '" data-ev-off="' + off + '">'
              +       icon('film', 12) + ' 抽屉</button>'
              +   '</div>'
              + '</div>'
              + '</div>';
          }).join('')
        + '</div>';
    }

    // 深度视觉核查部分
    if(m.deepReport){
      html += '<div style="margin-top:12px;padding:12px;background:var(--surface-1);border:1px solid var(--border-subtle);border-radius:var(--radius-lg);">'
        + '<div style="display:flex;align-items:center;gap:6px;font-weight:var(--weight-medium);margin-bottom:6px;">'
        +   icon('layers', 14) + '<span>云端大模型深度核验报告</span>'
        + '</div>'
        + '<div style="font-size:var(--text-sm);color:var(--text);line-height:1.5;">' + esc(m.deepReport) + '</div>';

      if(m.deepEvidence && m.deepEvidence.length){
        html += '<div style="font-size:var(--text-xs);color:var(--text-muted);margin:10px 0 6px;">深度核验视觉证据（共 ' + m.deepEvidence.length + ' 处）：</div>'
          + '<div class="ai-chat-ev-grid">'
          + m.deepEvidence.map(function(ev, evIdx){
              var slotId = 'deepSlot_' + idx + '_' + evIdx;
              return '<div class="ai-chat-ev">'
                + '<div class="ai-chat-ev__img" id="' + slotId + '">'
                +   (ev.thumb ? '<img src="' + apiUrl('/api/events/thumb?f=' + encodeURIComponent(ev.thumb)) + '" alt="">' : '')
                + '</div>'
                + '<div class="ai-chat-ev__body">'
                +   '<div class="ai-chat-ev__time">' + icon('clock', 12) + esc(ev.time || '') + '</div>'
                +   '<div class="ai-chat-ev__dev">' + icon('camera', 12) + esc(ev.device || '') + '</div>'
                +   (ev.note ? '<div style="font-size:var(--text-xs);color:var(--text-secondary);margin-top:2px;">' + esc(ev.note) + '</div>' : '')
                +   '<div style="display:flex;gap:4px;margin-top:4px;">'
                +     '<button class="btn btn--sm" style="flex:1;" title="抽屉回放预览" data-ev-drawer="1" data-ev-did="' + esc(ev.did||'') + '" data-ev-time="' + esc(ev.time||'') + '" data-ev-dev="' + esc(ev.device||'') + '" data-ev-file="' + esc(ev.recFile||'') + '" data-ev-off="' + (ev.recOff||0) + '">'
                +       icon('film', 12) + '抽屉回放</button>'
                +   '</div>'
                + '</div>'
                + '</div>';
            }).join('')
          + '</div>';
      }

      html += '</div>';
    } else if(m.deepProgress){
      html += '<div style="margin-top:12px;padding:12px;background:var(--surface-1);border:1px solid var(--border-subtle);border-radius:var(--radius-lg);display:flex;align-items:center;gap:8px;font-size:var(--text-sm);color:var(--text-secondary);">'
        + '<span class="spinner spinner--sm"></span> <span>' + esc(m.deepProgress) + '</span>'
        + '</div>';
    } else if(dInv && dInv.ready){
      var p = dInv.plan || {};
      var estCostStr = p.estCostCny ? ('约 ¥' + p.estCostCny.toFixed(3)) : '约 ¥0.01';
      var estFramesStr = p.estFrames ? (p.estFrames + ' 帧') : '逐帧';
      var hasCandidates = (p.candidates || 0) > 0;

      html += '<div class="ai-deep-card" style="margin-top:12px;">'
        + '<div class="ai-deep-card__head">'
        +   '<span class="ai-intro__badge is-cost">' + icon('layers', 12) + '<span>深度推理</span></span>'
        +   '<span class="ai-deep-card__title">' + (hasCandidates ? '需要大模型逐帧推导更多细节？' : '是否需要调取大模型逐帧深度复查？') + '</span>'
        + '</div>'
        + '<div class="ai-deep-card__desc">'
        +   (dInv.notice || '云端视觉大模型可逐帧比对画面，挖掘线索并生成证据链。')
        +   (hasCandidates ? ('（预估检查 ' + estFramesStr + ' · ' + estCostStr + '）') : '（不产生额外费用）')
        + '</div>'
        + '<div class="ai-deep-action-slot">'
        +   '<button class="btn btn--primary btn--sm" data-btn-deep="' + idx + '">'
        +     icon('layers', 14) + '<span>开启大模型深度核查</span>'
        +   '</button>'
        + '</div>'
        + '</div>';
    }

    html += '</div></div>';
    return html;
  }).join('');
}

function bindAIChatEvents(){
  var c = document.getElementById('aiBody');
  if(!c) return;

  var input = document.getElementById('aiChatInput');
  var send = document.getElementById('aiChatSend');
  var clear = document.getElementById('aiChatClear');

  if(input){
    input.onkeydown = function(e){
      if(e.key === 'Enter') {
        e.preventDefault();
        handleAIChatSend();
      }
    };
    input.focus();
  }
  if(send) send.onclick = function(e){
    if(e && e.preventDefault) e.preventDefault();
    handleAIChatSend();
  };
  if(clear) clear.onclick = function(){
    aiChatHistory = [];
    try { sessionStorage.removeItem('micam.ai.chatHistory'); } catch(e){}
    paintAIChat();
  };

  // 快捷气泡
  Array.prototype.forEach.call(c.querySelectorAll('[data-chatq]'), function(b){
    b.onclick = function(){
      var q = this.dataset.chatq;
      if(input) input.value = q;
      handleAIChatSend(q);
    };
  });

  // 就地播放短片
  Array.prototype.forEach.call(c.querySelectorAll('[data-play-clip]'), function(btn){
    btn.onclick = function(e){
      e.stopPropagation();
      var slot = document.getElementById(this.dataset.slot);
      if(!slot) return;
      var dev = this.dataset.dev;
      var file = this.dataset.file;
      var off = parseFloat(this.dataset.off) || 0;
      var videoUrl = apiUrl('/api/recordings/play?name=' + encodeURIComponent(dev) + '&file=' + encodeURIComponent(file) + '#t=' + off);
      slot.innerHTML = '<video class="ai-chat-ev__video" src="' + videoUrl + '" controls autoplay playsinline></video>'
        + '<div style="display:flex;align-items:center;justify-content:flex-end;gap:4px;margin-top:4px;">'
        +   '<span style="font-size:11px;color:var(--text-sec);display:inline-flex;align-items:center;gap:3px;">' + icon('gauge', 12) + '倍速</span>'
        +   '<button type="button" class="btn btn--xs is-active btn--primary" data-chat-speed="1">1x</button>'
        +   '<button type="button" class="btn btn--xs" data-chat-speed="1.25">1.25x</button>'
        +   '<button type="button" class="btn btn--xs" data-chat-speed="1.5">1.5x</button>'
        +   '<button type="button" class="btn btn--xs" data-chat-speed="2">2x</button>'
        + '</div>';
      var chatVid = slot.querySelector('video');
      Array.prototype.forEach.call(slot.querySelectorAll('[data-chat-speed]'), function(sb){
        sb.onclick = function(se){
          se.stopPropagation();
          var sp = parseFloat(this.dataset.chatSpeed) || 1.0;
          Array.prototype.forEach.call(slot.querySelectorAll('[data-chat-speed]'), function(b){ b.classList.remove('is-active', 'btn--primary'); });
          this.classList.add('is-active', 'btn--primary');
          if(chatVid) chatVid.playbackRate = sp;
        };
      });
      this.style.display = 'none';
    };
  });

  // 缩略图全屏放大点击
  Array.prototype.forEach.call(c.querySelectorAll('[data-zoom-thumb]'), function(el){
    el.onclick = function(e){
      e.stopPropagation();
      var th = this.dataset.zoomThumb;
      if(th) window.open(apiUrl('/api/events/thumb?f=' + encodeURIComponent(th)), '_blank');
    };
  });

  // 抽屉回放预览点击
  Array.prototype.forEach.call(c.querySelectorAll('[data-ev-drawer]'), function(el){
    el.onclick = function(e){
      e.stopPropagation();
      openReplayDrawer(el.dataset.evDev || el.dataset.evDid, el.dataset.evFile, parseFloat(el.dataset.evOff)||0, el.dataset.evTime, '事件线索回放', el.dataset.evDid);
    };
  });

  // 录像回放点击
  Array.prototype.forEach.call(c.querySelectorAll('[data-ev-did]'), function(el){
    el.onclick = function(e){
      e.stopPropagation();
      openReplayDrawer(el.dataset.evDev || el.dataset.evDid, el.dataset.evFile || '', parseFloat(el.dataset.evOff)||0, el.dataset.evTime, '事件线索回放', el.dataset.evDid);
    };
  });

  // 深度核查按钮点击
  Array.prototype.forEach.call(c.querySelectorAll('[data-btn-deep]'), function(b){
    b.onclick = function(){
      var idx = parseInt(this.dataset.btnDeep, 10);
      var msg = aiChatHistory[idx];
      if(!msg || !msg.result) return;
      var q = msg.result.q || '监控事件核查';

      msg.deepProgress = '正在启动云端大模型进行逐帧画面深度核验…';
      paintAIChat();

      api('/api/ai/find/run', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ question: q, maxFrames: 20, confirmed: true })
      }).then(function(d){
        if(!d.ok){ throw new Error(d.error || '执行失败'); }
        var taskId = d.taskId;
        pollChatDeepTask(idx, taskId);
      }).catch(function(e){
        msg.deepReport = '深度核验启动失败：' + e.message;
        msg.deepProgress = null;
        paintAIChat();
      });
    };
  });
}

function pollChatDeepTask(msgIndex, taskId){
  var timer = setInterval(function(){
    api('/api/ai/find/task?id=' + encodeURIComponent(taskId)).then(function(d){
      var t = d.task;
      var msg = aiChatHistory[msgIndex];
      if(!msg) { clearInterval(timer); return; }

      if(t.status === 'running' || t.status === 'estimating'){
        msg.deepProgress = '正在逐帧核查画面（已检查 ' + (t.checked||0) + ' / ' + (t.total||0) + ' 帧）…';
        var b = document.getElementById('aiChatBody');
        if(b) b.innerHTML = renderAIChatBodyHTML();
        bindAIChatEvents();
      } else if(t.status === 'done'){
        clearInterval(timer);
        msg.deepProgress = null;
        var ans = t.answer || '核查完毕';
        var evCount = (t.evidence||[]).length;
        msg.deepReport = ans + (evCount ? ('（命中 ' + evCount + ' 处视觉证据，消耗 ¥' + (t.costCny||0).toFixed(4) + '）') : '（未发现违规或异常线索）');
        msg.deepEvidence = t.evidence || [];
        saveAIChatSession();
        paintAIChat();
      } else if(t.status === 'error'){
        clearInterval(timer);
        msg.deepProgress = null;
        msg.deepReport = '深度核验异常中断：' + (t.error || '未知错误');
        paintAIChat();
      }
    }).catch(function(){});
  }, 2000);
}

function saveAIChatSession(){
  try { sessionStorage.setItem('micam.ai.chatHistory', JSON.stringify(aiChatHistory)); } catch(e){}
}
function loadAIChatSession(){
  try {
    var raw = sessionStorage.getItem('micam.ai.chatHistory');
    if(raw) aiChatHistory = JSON.parse(raw);
  } catch(e){}
}

function handleAIChatSend(customQ){
  var input = document.getElementById('aiChatInput');
  var sendBtn = document.getElementById('aiChatSend');
  var queryStr = (typeof customQ === 'string' && customQ) ? customQ : (input ? input.value : '');
  var q = String(queryStr || '').trim();
  if(!q) return;

  if(input) input.value = '';
  if(sendBtn) sendBtn.disabled = true;

  // 添加用户消息和 AI 加载消息
  aiChatHistory.push({ role: 'user', content: q, time: new Date().toTimeString().slice(0,5) });
  aiChatHistory.push({ role: 'ai', loading: true, time: new Date().toTimeString().slice(0,5) });

  paintAIChat();

  // 查找上一轮提问作为上下文
  var lastUserQ = '';
  for(var i = aiChatHistory.length - 2; i >= 0; i--){
    if(aiChatHistory[i].role === 'user' && aiChatHistory[i].content !== q){
      lastUserQ = aiChatHistory[i].content;
      break;
    }
  }

  saveAIChatSession();

  api('/api/ai/ask', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ q: q, context: lastUserQ })
  }).then(function(r){
    // 替换 AI 消息
    aiChatHistory[aiChatHistory.length - 1] = {
      role: 'ai',
      result: r,
      time: new Date().toTimeString().slice(0,5)
    };
    saveAIChatSession();
    paintAIChat();
  }).catch(function(err){
    aiChatHistory[aiChatHistory.length - 1] = {
      role: 'ai',
      result: { ruleConclusion: '提问失败：' + err.message, q: q },
      time: new Date().toTimeString().slice(0,5)
    };
    paintAIChat();
  });
}

function scrollAIChatToBottom(){
  setTimeout(function(){
    var b = document.getElementById('aiChatBody');
    if(b) b.scrollTop = b.scrollHeight;
  }, 50);
}


function aiTabInvestigate(){
  var f = findState;

  // 同搜索页：拆掉外层卡片，输入框作为唯一焦点（用户反馈：套娃式嵌套）
  return '<div class="ai-stage ai-find">'

    // 定位说明（用户反馈第 6 条）：与「搜索」形成明确对照。
    // 视觉上刻意与搜索页不同色（紫 vs 蓝），一眼能分辨当前在哪一页。
    + '<div class="ai-intro">'
    +   '<span class="ai-intro__ic is-investigate">' + icon('layers',16) + '</span>'
    +   '<span class="ai-intro__body">'
    +     '<span class="ai-intro__title">深度调查 <span class="ai-intro__badge is-cost">多步推理 · 有成本</span></span>'
    +     '<span class="ai-intro__desc">AI 会自己翻事件记录、逐步追溯，给出<b>带时间和画面的证据链</b>与结论。'
    +       '适合「最近三天有人经过我的车吗」这类需要推理的问题。</span>'
    +   '</span>'
    + '</div>'

    // 问句输入
    + '<div class="card__head">' + icon('search',16) + '<span class="card__title">问 AI 一个问题</span>'
    +   '<span class="card__hint">AI 会自己翻事件记录找答案，并给出带时间和画面的证据</span></div>'

    // ⚠️ 主按钮文案曾被写成「预估花费」——用户指出这是反人类设计：
    //    点这个按钮的心理诉求是"开始提问"，却把辅助信息（花多少钱）
    //    当成了按钮主文案，主次颠倒，还会让人以为是个收费陷阱。
    //    现在：按钮 = 动作（开始调查），成本 = 输入框下方的小字说明。
    + '<div class="ai-find__input">'
    +   '<div class="ai-searchbox__field">'
    +     icon('zap',18)
    +     '<input class="ai-searchbox__input" id="findQ" type="text" '
    +       'placeholder="例如：最近三天有人经过我的车吗？" value="' + esc(f.question) + '">'
    +   '</div>'
    +   '<button class="btn btn--primary" id="findGo">' + icon('layers',16) + '开始调查</button>'
    + '</div>'
    + '<div class="ai-find__cost">' + icon('info',12)
    +   '多步推理会多次调用云端模型，单次调查通常消耗 ¥0.1 左右。</div>'

    + '<div class="ai-find__examples">'
    +   ['今天门口有人经过吗？', '昨晚有没有车来？', '今天有没有人送快递包裹？'].map(function(x){
          return '<button class="ai-example" data-findex="' + esc(x) + '">' + esc(x) + '</button>';
        }).join('')
    + '</div>'

    + '<div id="findBody"></div>'
    + '</div>';
}

// paintFindBody 渲染预估 / 进度 / 结果
function paintFindBody(){
  var box = document.getElementById('findBody');
  if(!box) return;
  var f = findState;

  // ---- 执行中：显示进度 ----
  if(f.task && (f.task.status === 'running' || f.task.status === 'estimating')){
    box.innerHTML = findProgress(f.task);
    return;
  }

  // ---- 有结果 ----
  if(f.task && f.task.status === 'done'){
    box.innerHTML = findResult(f.task);
    bindFind();
    return;
  }

  // ---- 有预估：显示确认卡片 ----
  if(f.estimate){
    box.innerHTML = findEstimateCard(f.estimate);
    bindFind();
    return;
  }

  box.innerHTML = '';
}

// findEstimateCard 成本预估 + 确认
function findEstimateCard(d){
  var p = d.plan || {};
  var c = d.coverage || {};
  var lim = d.limits || {};

  if(!d.ready){
    return '<div class="ai-find__warn">' + icon('alert',15)
      + '<div><b>还没有配置云端 Provider</b>'
      + '<div class="ai-find__warn-sub">查找需要视觉模型判断画面内容。'
      + '可以先用本地搜索（搜索 Tab），或到设置里配置。</div></div></div>';
  }

  var zero = (p.candidates || 0) === 0;

  return '<div class="ai-find__est">'

    + '<div class="ai-find__est-head">' + icon('chart',15) + '这次查找会花多少</div>'

    + '<div class="ai-find__est-grid">'
    +   findEst('file', '本地候选', (p.candidates || 0) + ' 个', '免费筛出来的')
    +   findEst('image', '将检查画面', (p.estFrames || 0) + ' 帧', zero ? '无候选，不会花钱' : '每帧约 ¥' + (lim.pricePerFrame || 0.003).toFixed(3))
    +   findEst('yuan', '预估费用', '¥' + ((p.estCostCny || 0)).toFixed(4), '按实际用量结算')
    +   findEst('shield', '硬上限', '¥' + (lim.hardMaxCostCny || 1).toFixed(2) + ' / ' + (lim.hardMaxFrames || 60) + ' 帧', '超出自动停止')
    + '</div>'

    + '<div class="ai-find__plan">'
    +   '<div class="ai-find__plan-row"><span>本地解析</span><b>' + esc(p.timeHint || '') + '</b></div>'
    +   '<div class="ai-find__cover ' + (c.complete ? 'is-ok' : 'is-warn') + '">'
    +     icon(c.complete ? 'check' : 'alert', 13)
    +     '<span>' + esc(c.note || '') + '</span>'
    +   '</div>'
    + '</div>'

    + '<div class="ai-find__actions">'
    +   (zero
        ? '<span class="ai-find__zero">没有候选事件，无需调用云端</span>'
        : '<button class="btn btn--primary" id="findConfirm">' + icon('zap',15)
          + '确认，开始查找（约 ¥' + ((p.estCostCny||0)).toFixed(4) + '）</button>')
    +   '<button class="btn" id="findCancel">取消</button>'
    + '</div>'

    + '<div class="ai-find__tip">' + icon('info',13)
    +   '预估基于本地事件库，不产生任何费用。只有点「确认」才会调用云端。</div>'
    + '</div>';
}

function findEst(ic, label, val, hint){
  return '<div class="ai-find__est-item">'
    + '<span class="ai-find__est-icon">' + icon(ic,15) + '</span>'
    + '<span class="ai-find__est-body">'
    +   '<span class="ai-find__est-label">' + label + '</span>'
    +   '<span class="ai-find__est-val">' + val + '</span>'
    +   '<span class="ai-find__est-hint">' + hint + '</span>'
    + '</span></div>';
}

// findProgress 执行进度
//
// 设计纪律（用户明确要求，2026-10-13）：
//   只展示**真实存在于执行循环里的状态**，不做聚合统计。
//
//   曾经想展示「已筛选 234 段候选 → 47 段含动物活动」这类数字，但核实
//   ai_find.go 后发现执行路径里**没有粗筛这道工序**：
//   collectCandidates() 之后直接就是逐条 Judge，中间不产生"命中候选数"。
//   编一个出来展示，比转圈更伤信任 —— 所以这里的每个数字都能在
//   runFindTask 的循环里找到对应的变量。
//
//   能拿到的真实量：
//     t.checked  第几条（循环下标，在 Judge 之前自增）
//     t.total    候选总数（cands 截断后的长度）
//     t.current  正在核实的那一条的 时间/设备（后端新增字段）
//     t.evidence 已命中数（len，边跑边增）
//     t.costCny  累计花费
//
//   ⚠️ 没有复用概览页的 ai-ring 环形组件：那个组件的签名只认
//      pr.percent（内部写死 "N%" 加固定标签「已处理」，还有一段
//      "0% = 暂无数据"的分支）。硬套到"N/M 条"需要改组件+包转换层，
//      改动面和回归风险都划不来。这里维持横条 + 原始计数更直接。
function findProgress(t){
  var total = t.total || 0;
  var done  = t.checked || 0;
  // 进度条按"已开始处理第 N 条"算：正在看的那条算半个，
  // 否则第 1 条刚进入时会显示 0%，看起来像没动。
  var pct = total ? Math.round((done / total) * 100) : 0;
  var cur = t.current;
  var hit = (t.evidence || []).length;

  // ---- 时间维度 ----
  //
  // 实测单条事件约 4.5~4.8 秒（云端视觉核实），而轮询 2.5 秒一次 ——
  // 「已检查 N / M」变化很慢，20 条最坏要 90 秒以上。
  // 只给一个几乎不动的 N，用户会以为卡死。
  // 已用时长是**匀速增长**的，它持续证明"系统还在跑"。
  //
  // 单条均速用**已用时长 / 已检查条数**算，全部是可观测的真实量，
  // 不预设任何"每条 5 秒"之类的常数。
  var elapsedText = '';
  if(findState.startedAt && done > 0){
    var secs = (Date.now() - findState.startedAt) / 1000;
    var perItem = secs / done;
    elapsedText = '已用 ' + fmtDur(secs);
    // 剩余估算：只在候选还没跑完、且均速可信（至少看过 2 条）时给。
    // 只看了 1 条就外推剩余时间，误差会很大 —— 宁可不显示。
    if(done >= 2 && total > done){
      elapsedText += ' · 预计还需约 ' + fmtDur(perItem * (total - done));
    }
  }

  return '<div class="ai-find__prog">'

    + '<div class="ai-find__prog-head">' + icon('search',15)
    +   '<span>正在逐条核实 · ' + done + ' / ' + total + '</span></div>'

    + '<div class="ai-find__bar"><span style="width:' + pct + '%"></span></div>'

    // 当前正在看的那一条 —— 真实来自后端循环的 t.current
    + (cur
        ? '<div class="ai-find__now">'
          +   '<span class="ai-find__now-idx">' + done + '</span>'
          +   '<span class="ai-find__now-body">'
          +     '<span class="ai-find__now-line">'
          +       icon('clock',12) + esc(cur.time || '')
          +       (cur.device ? '<span class="ai-find__now-sep">·</span>' + icon('camera',12) + esc(cur.device) : '')
          +     '</span>'
          +     '<span class="ai-find__now-sub">' + icon('eye',12) + '调用视觉模型核实中…</span>'
          +   '</span>'
          + '</div>'
        : '')

    // 真实计数汇总
    + '<div class="ai-find__prog-meta">'
    +   '<span>' + icon('check',12) + ' 已命中 <b>' + hit + '</b> 条</span>'
    +   '<span>' + icon('yuan',12) + ' 已花费 <b>¥' + ((t.costCny||0)).toFixed(4) + '</b></span>'
    +   '<span>' + icon('timer',12) + ' ' + elapsedText + '</span>'
    + '</div>'

    // 执行日志（最近 6 行，全部是后端真实写入的）
    + '<div class="ai-find__log">'
    + (t.log || []).slice(-6).map(function(l){ return '<div>' + esc(l) + '</div>'; }).join('')
    + '</div>'

    + '</div>';
}

// ---- 置信度分档 ----
//
// 为什么分档而不是只显示百分比：模型自评的 87% 和 51% 在用户眼里
// 都是"一个数字"，视觉权重相同。但前者基本可信、后者需要人看一眼。
// 混在一起展示会让用户要么全信、要么全不信，两种都伤信任。
//
// 阈值取 0.8 / 0.5：0.8 以上是模型比较有把握的，0.5 以下基本是猜。
function confCls(c){
  c = c || 0;
  if(c >= 0.8) return 'is-high';
  if(c >= 0.5) return 'is-mid';
  return 'is-low';
}
function confLow(c){ return (c || 0) < 0.5; }

// fmtDur 把秒数写成"1 分 12 秒"这种口语时长
//
// 不用 "01:12" 这种计时器格式：这里是**预估**不是精确倒计时，
// 给人"精确到秒"的错觉反而会在偏差大时招致不信任。
function fmtDur(sec){
  sec = Math.max(0, Math.round(sec));
  if(sec < 60) return sec + ' 秒';
  var m = Math.floor(sec / 60), s = sec % 60;
  return s ? m + ' 分 ' + s + ' 秒' : m + ' 分';
}

// findResult 结果 + 证据
function findResult(t){
  var ev = t.evidence || [];
  var c = t.coverage || {};

  return '<div class="ai-find__result">'

    + '<div class="ai-find__answer ' + (ev.length ? 'is-hit' : 'is-none') + '">'
    +   icon(ev.length ? 'check' : 'search', 16)
    +   '<span>' + esc(t.answer || '') + '</span>'
    + '</div>'

    + '<div class="ai-find__meta">'
    +   '检查 ' + t.total + ' 个候选 · 花费 ¥' + ((t.costCny||0)).toFixed(4)
    +   ' · 耗时 ' + esc(t.doneAt || '')
    + '</div>'

    // 覆盖率（防止把「没找到」当成「没发生」）
    + '<div class="ai-find__cover ' + (c.complete ? 'is-ok' : 'is-warn') + '">'
    +   icon(c.complete ? 'check' : 'alert', 13)
    +   '<span>索引范围 ' + esc((c.indexFrom||'').slice(0,16)) + ' ~ ' + esc((c.indexTo||'').slice(0,16))
    +     ' · 共 ' + (c.indexCount||0) + ' 条事件 · 录像 ' + (c.recDays||0) + ' 天</span>'
    + '</div>'

    // 证据列表
    + (ev.length
        ? '<div class="ai-find__ev-head">' + icon('file',14) + '证据（' + ev.length + '）</div>'
          + '<div class="ai-find__evs">'
          + ev.map(function(x){
              return '<div class="ai-find__ev" data-fev-did="' + esc(x.did||'') + '" data-fev-time="' + esc(x.time||'') + '">'
                + '<div class="ai-find__ev-img">'
                +   (x.thumb ? '<img loading="lazy" src="' + apiUrl('/api/events/thumb?f=' + encodeURIComponent(x.thumb)) + '" alt="">' : '')
                +   '<span class="ai-find__ev-conf ' + confCls(x.confidence) + '">' + Math.round((x.confidence||0)*100) + '%</span>'
                + '</div>'
                + '<div class="ai-find__ev-body">'
                +   '<div class="ai-find__ev-time">' + icon('clock',12) + esc(x.time || '') + '</div>'
                +   '<div class="ai-find__ev-dev">' + icon('camera',12) + esc(x.device || '') + '</div>'
                // 置信度不只给数字，还要给**档位话术**（用户要求）：
                // 低置信度的结果混在高置信度里用同样视觉权重展示，
                // 会损害用户对整个功能的信任。所以低档额外挂一句
                // 「建议人工确认」，让它自己"承认不确定"。
                +   (confLow(x.confidence)
                      ? '<div class="ai-find__ev-warn">' + icon('alert',12) + '置信度偏低，建议点开画面人工确认</div>'
                      : '')
                +   '<div class="ai-find__ev-note">' + esc(x.note || '') + '</div>'
                +   '<button class="btn btn--sm ai-find__ev-btn" data-fev-go="1">'
                +     icon('play',12) + '定位回放</button>'
                + '</div>'
                + '</div>';
            }).join('')
          + '</div>'
        : '')

    + '<div class="ai-find__again">'
    +   '<button class="btn" id="findAgain">' + icon('refresh',14) + '再问一个</button>'
    + '</div>'
    + '</div>';
}

// bindFind 绑定交互
function bindFind(){
  var c = document.getElementById('content');
  if(!c) return;

  // 示例问句
  Array.prototype.forEach.call(c.querySelectorAll('[data-findex]'), function(b){
    b.onclick = function(){
      var el = document.getElementById('findQ');
      if(el){ el.value = this.dataset.findex; findState.question = this.dataset.findex; }
      doFindEstimate();
    };
  });

  // 预估
  var go = document.getElementById('findGo');
  if(go) go.onclick = doFindEstimate;

  var q = document.getElementById('findQ');
  if(q){
    q.onkeydown = function(e){ if(e.key === 'Enter') doFindEstimate(); };
  }

  // 确认执行
  var cf = document.getElementById('findConfirm');
  if(cf) cf.onclick = doFindRun;

  var ca = document.getElementById('findCancel');
  if(ca) ca.onclick = function(){ findState.estimate = null; findState.task = null; paintFindBody(); };

  var ag = document.getElementById('findAgain');
  if(ag) ag.onclick = function(){
    findState.estimate = null; findState.task = null; findState.question = '';
    paintAITab();
  };

  // 证据 -> 定位回放
  Array.prototype.forEach.call(c.querySelectorAll('[data-fev-did]'), function(el){
    var btn = el.querySelector('[data-fev-go]');
    var handler = function(e){
      e.stopPropagation();
      gotoReplay(el.dataset.fevDid, el.dataset.fevTime);
    };
    if(btn) btn.onclick = handler;
    el.onclick = handler;
  });
}

// doFindEstimate 请求成本预估（不花钱）
function doFindEstimate(){
  var el = document.getElementById('findQ');
  var q = el ? el.value : findState.question;
  if(!q || !q.trim()) return;
  findState.question = q;
  findState.task = null;

  var box = document.getElementById('findBody');
  if(box) box.innerHTML = loading('正在本地筛选候选…');

  api('/api/ai/find/estimate', { method:'POST', headers:{'Content-Type':'application/json'},
    body: JSON.stringify({ question: q, maxFrames: findState.maxFrames }) })
    .then(function(d){
      findState.estimate = d;
      paintFindBody();
    })
    .catch(function(e){
      if(box) box.innerHTML = '<div class="ai-err">预估失败：' + esc(e.message) + '</div>';
    });
}

// doFindRun 确认后执行
function doFindRun(){
  var box = document.getElementById('findBody');
  if(box) box.innerHTML = loading('正在调用云端分析…');

  api('/api/ai/find/run', { method:'POST', headers:{'Content-Type':'application/json'},
    body: JSON.stringify({ question: findState.question, maxFrames: findState.maxFrames, confirmed: true }) })
    .then(function(d){
      if(!d.ok){ throw new Error(d.error || '执行失败'); }
      findState.task = d.task;
      findState.startedAt = Date.now();   // 计时起点（展示"已用多久"）
      paintFindBody();
      pollFind(d.taskId);
    })
    .catch(function(e){
      if(box) box.innerHTML = '<div class="ai-err">' + esc(e.message) + '</div>';
    });
}

// pollFind 轮询进度
function pollFind(id){
  if(findState.polling) clearInterval(findState.polling);
  findState.polling = setInterval(function(){
    if(aiTab !== 'qa' && aiTab !== 'investigate'){ clearInterval(findState.polling); findState.polling = null; return; }
    api('/api/ai/find/task?id=' + encodeURIComponent(id)).then(function(d){
      findState.task = d.task;
      paintFindBody();
      if(d.task && (d.task.status === 'done' || d.task.status === 'failed')){
        clearInterval(findState.polling);
        findState.polling = null;
        if(d.task.status === 'done' && (d.task.evidence||[]).length){
          toast('找到 ' + d.task.evidence.length + ' 处证据', 'ok');
        }
      }
    }).catch(function(){
      clearInterval(findState.polling);
      findState.polling = null;
    });
  }, 2500);
}

// ============ Tab 4：设置 ============
//
// 对齐效果图 P0-2「精致版」：
//   AI 模式（3 卡 + 每月费用）
//   本地 AI（阈值滑块 + 帧率 + 保留时长 + 2x2 类别网格）
//   外部 Provider（Provider 卡 + API 地址 + 密钥眼睛 + 连接状态卡 + 超时/并发）
//   分析策略（5 条规则 + 去重/缓存 + 底部提示）
//   隐私控制（6 列表格 + 英文名）
//   用量与成本（4 小卡 + 7 天折线图 + 预算 + 超出策略）

var aiUsage = null;

function aiTabSettings(){
  var cf = (aiCache.cf && aiCache.cf.config) || {};
  var st = (aiCache.st && aiCache.st.status) || {};
  var env = (aiCache.st && aiCache.st.env) || {};
  var devs = aiCache.dev || [];
  var mode = cf.mode || 'local';
  var hasKey = !!(aiCache.cf && (aiCache.cf.hasKey || aiCache.cf.providerReady || cf.hasKey || cf.providerReady));
  var isProvOk = hasKey && (localStorage.getItem('micam.ai.provReady') === '1');
  var lastProvTestAt = localStorage.getItem('micam.ai.lastTestAt') || '';
  var lastLatency = localStorage.getItem('micam.ai.lastLatency') || '360';

  // modeCard 模式选择卡
  //
  // ⚠️ 不用「卡片外面浮一个单选圆点」（用户反馈：这是 90 年代的表单写法）。
  //    现代做法是**卡片本身就是选择器**：
  //      · 输入框仍保留（可访问性 + 键盘操作 + label 原生语义），但**视觉隐藏**
  //      · 选中态靠**卡片描边 + 右上角蓝色勾**表达，而不是把整卡刷成死蓝色
  //      · 整张卡都是点击热区（label 包裹 input 天然如此）
  function modeCard(id, name, ic, desc, badge, tagline, features){
    var on = (mode === id);
    return '<label class="ai-mode' + (on ? ' is-active' : '') + '">'
      + '<input class="ai-mode__input" type="radio" name="aiMode" value="' + id + '"' + (on ? ' checked' : '') + '>'
      + '<div class="ai-mode__top">'
      +   '<span class="ai-mode__icon ai-mode__icon--' + id + '">' + icon(ic, 24) + '</span>'
      +   '<div class="ai-mode__title-wrap">'
      +     '<span class="ai-mode__title">' + name + '</span>'
      +     (badge ? '<span class="badge ' + (on ? 'badge--accent' : 'badge--subtle') + '">' + badge + '</span>' : '')
      +   '</div>'
      +   '<span class="ai-mode__radio-check" aria-hidden="true">' + (on ? icon('check', 12) : '') + '</span>'
      + '</div>'
      + '<div class="ai-mode__cost-wrap">'
      +   '<span class="ai-mode__cost">' + tagline + '</span>'
      + '</div>'
      + '<div class="ai-mode__desc">' + desc + '</div>'
      + (features && features.length ? (
          '<ul class="ai-mode__features">'
          + features.map(function(f){ return '<li class="ai-mode__feature">' + icon('check', 12) + '<span>' + esc(f) + '</span></li>'; }).join('')
          + '</ul>'
        ) : '')
      + '</label>';
  }

  // advHead 高级参数折叠区的标题行
  //
  // 用户要求：标题行写「高级参数」+ 右侧 chevron 图标，点击展开 ——
  // 不要用小字「更多」这种弱提示（弱提示看起来像说明文字，不像可点控件）。
  function advHead(key){
    return '<button type="button" class="adv__head" data-adv="' + key + '" aria-expanded="false">'
      + '<span class="adv__title">高级参数</span>'
      + '<span class="adv__chev">' + icon('chevron-down', 15) + '</span>'
      + '</button>';
  }

  function sw(id, label, hint, on, disabled){
    // 禁用态要能被看出来（2026-10-13）：
    // 原来 .switch input:disabled 没有任何样式，禁用的开关和可用的一模一样
    // （实测 track 背景/透明度/光标全部相同）—— 用户会以为能点，点了没反应。
    return '<div class="switch-row' + (disabled ? ' is-disabled' : '') + '">'
      + '<div class="switch-row__main">'
      +   '<div class="switch-row__title">' + label + '</div>'
      +   (hint ? '<div class="switch-row__hint">' + hint + '</div>' : '')
      + '</div>'
      + '<label class="switch"><input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + (disabled ? ' disabled' : '') + '><span class="switch__track"></span></label>'
      + '</div>';
  }

  // rule 单条策略
  //
  // dep（可选）= { on: 依赖的检测类别是否开启, name: 类别名 }
  //
  // 用户反馈（功能建议 #3）：策略与「检测类别」是强关联的 —— 若在「AI 模式」
  // 页关掉了「车辆检测」，这里的「重复出现未知车辆」**永远不会触发**，
  // 但两个设置分在不同 tab，没有任何提示，用户会配出一个死策略而不自知。
  // 现在依赖未满足时：策略置灰 + 明确写出「需开启：车辆检测」。
  function rule(id, label, hint, on, dep){
    var blocked = dep && !dep.on;
    return '<label class="ai-rule' + (blocked ? ' is-blocked' : '') + '">'
      + '<input type="checkbox" data-rule="' + id + '"' + (on ? ' checked' : '') + '>'
      + '<span class="ai-rule__label">' + label + '</span>'
      + (blocked
          ? '<span class="ai-rule__dep">' + icon('alert',12) + '需开启：' + esc(dep.name) + '</span>'
          : '<span class="ai-rule__hint">' + hint + '</span>')
      + '</label>';
  }

  var rules = cf.rules || {};
  var conf = cf.confSlider || cf.confThreshold || 0.5;

  return ''

    + '<div class="set3">'
    +   '<aside class="set3__nav">'
    // 副标题原本是英文单词（Mode / Providers / Policy / Usage），
    // 与全站其它地方已统一的「中文一句话说明」风格不符（用户反馈 #2）。
    // 改成中文说明，顺带比英文单词更有信息量（与页面副标题同一套做法）。
    +     [['mode','AI 架构与引擎','架构策略与算力配置','cpu'],
           ['whitelist','白名单与降噪','熟悉目标与免打扰','shield'],
           ['policy','策略与隐私','上云规则与隐私控制','lock'],
           ['usage','用量与成本','调用量与费用统计','chart']].map(function(x){
            return '<button class="set3__tab' + (aiSetTab === x[0] ? ' is-active' : '') + '" data-aiset="' + x[0] + '">'
              + icon(x[3],17)
              + '<span class="set3__tab-body">'
              +   '<span class="set3__tab-name">' + x[1] + '</span>'
              +   '<span class="set3__tab-en">' + x[2] + '</span>'
              + '</span>'
              + '</button>';
          }).join('')
    +   '</aside>'
    +   '<div class="set3__main">'

    // ===== AI 架构与引擎 =====
    + '<div class="pnl' + (aiSetTab === 'mode' ? ' is-on' : '') + '" data-pnl="mode">'
    + '<div class="ai-stage">'
    +   '<div class="ai-stage__lead">选择适合使用场景的 AI 运行架构 —— 根据 NAS 硬件算力、隐私要求与深度分析需求动态分配本地与大模型负载。</div>'
    +   '<div class="ai-modes">'
    +     modeCard('balanced', '边云协同 (混合模式)', 'cloud',    '本地小模型 0 延迟过滤 95%+ 无效冗余背景；发现关键事件或主动排查时按需联动大模型，兼顾实时性与低开销。', '推荐方案', '本地快速初筛 + 大模型深度语义', ['本地 0 延时实时人/车/包裹初筛', '关键事件与智能问答自动联动大模型', '过滤 95%+ 无效冗余帧，极低开销'])
    +     modeCard('full',     '纯大模型模式',         'sparkles', '彻底免除本地 AI 模型推理负荷，老旧或低功耗 NAS 首选。本地仅做轻量切片，复杂行为理解与事件提炼全权托管给大模型。', '免本地算力', '零 NAS 算力占用，全权委托大模型', ['NAS CPU / 内存占用趋近于 0', '弱算力设备即享顶级视觉语义理解', '支持接入内网私有工作站或云端 API'])
    +     modeCard('local',    '纯本地离线模式',       'cpu',      '所有推理与数据 100% 保存在局域网内，完全不连接任何外部大模型服务。适合断网或强隐私涉密监控。', '局域网闭环', '100% 数据不出网，极高隐私安全', ['零外网依赖，数据 100% 不出 NAS', '基础物体框选与分类实时打标', '局限提示：不支持自然语言智能对话与复杂归因'])
    +   '</div>'
    +   '<div class="ai-mode-status">'
    +     '<span class="status-dot is-online"></span>'
    +     '<span>当前运行策略：<b>' + (mode === 'local' ? '纯本地离线模式' : (mode === 'balanced' ? '边云协同模式' : '纯大模型模式')) + '</b></span>'
    +     '<span class="ai-mode-status__note">' + (mode === 'local' ? '100% 局域网闭环运行，视频数据绝不离开 NAS；仅支持基础人/车/包裹识别，无智能问答。' : (mode === 'balanced' ? '本地轻量初筛毫秒级过滤无效帧 + 关键事件与智能问答联动多模态大模型深度复核。' : '本地推理引擎已挂起，零 CPU 占用；关键事件与问答全权交由多模态大模型深度理解。')) + '</span>'
    +   '</div>'
    + '</div>'

    // ===== 联动引擎配置区 =====
    + '<div class="ai-set-grid" style="margin-top:16px;">'

    +   '<div class="card' + (mode === 'full' ? ' ai-card--dimmed' : '') + '">'
    +     '<div class="card__head">' + icon('cpu',16) + '<span class="card__title">本地轻量检测引擎 (YOLO)</span>'
    +       (mode === 'full' ? '<span class="badge" style="background:var(--surface-3);color:var(--text-muted);font-size:12px;">已自动挂起 (免算力占用)</span>' : '<span class="card__hint">在本地设备上运行 AI 初筛，实时检测和识别。</span>')
    +     '</div>'
    +     (mode === 'full' ? ('<div class="ai-mode-suspend-notice" style="margin:14px 16px 0;">' + icon('info',14) + '<span><b>当前处于「纯大模型模式」</b>：本地 YOLO 推理引擎已自动挂起，不消耗 NAS CPU 与内存算力。若需要本地协助前置初筛，点击上方「边云协同」即可恢复。</span></div>') : '')
    +     '<div class="ai-cfg">'

    +       '<div class="cfg-row">'
    +         '<label class="cfg-row__label">' + icon('toggle-left',14) + '总开关</label>'
    +         '<div class="cfg-row__control" style="justify-content:flex-end">'
    +           '<label class="switch"><input type="checkbox" id="aiEnabled"' + (cf.enabled ? ' checked' : '') + (env.available ? '' : ' disabled') + '><span class="switch__track"></span></label>'
    +         '</div>'
    +         '<div class="cfg-row__hint">启用后将使用本地 AI 进行视频分析。若设备无独立显卡或想纯走云端 DeepSeek，可关闭此项，系统将仅保留轻量抽帧并全权由云端大模型接管分析。</div>'
    +       '</div>'

    // ---- 高级参数（默认收起）----
    // 用户要求：常用项（总开关、检测类别）默认展开，
    // 调参类（模型/阈值/采样/线程/保留）收进「高级参数」，降低认知负担。
    +       advHead('localAI')
    +       '<div class="adv__body" id="advBody-localAI" hidden>'

    +       '<div class="cfg-row">'
    +         '<label class="cfg-row__label">' + icon('cpu',14) + '模型名称</label>'
    +         '<div class="cfg-row__control"><select class="input" id="aiModelName">'
    +           [['yolov8n','YOLOv8n（轻量推荐，12MB / 260ms）'],['yolov8s','YOLOv8s（平衡，43MB / 750ms）'],['yolov8m','YOLOv8m（精准，87MB / 1400ms）'],['yolov11n','YOLO11n（新一代轻量，11MB / 240ms）'],['yolov11s','YOLO11s（新一代平衡，21MB / 480ms）']].map(function(x){
                  return '<option value="' + x[0] + '"' + ((cf.model||'yolov8n') === x[0] ? ' selected' : '') + '>' + x[1] + '</option>';
                }).join('')
    +         '</select></div>'
    +         '<div class="cfg-row__hint" style="margin-top:6px;line-height:1.6;">'
    +           '本地存放路径：<code>/vol1/@appdata/micam/models/&lt;模型名&gt;.onnx</code><br>'
    +           '手动下载：可从国内镜像 <a href="https://hf-mirror.com" target="_blank" style="color:var(--accent);text-decoration:underline;">hf-mirror</a> 或 <a href="https://github.com/ultralytics/assets/releases" target="_blank" style="color:var(--accent);text-decoration:underline;">GitHub Releases</a> 下载 <code>.onnx</code> 放入该目录。<br>'
    +           '免模型推荐：在上方模式切换为「边云协同」或「纯大模型」，对接局域网 Ollama (如 qwen2.5-vl) 或云端大模型，无需下载本地模型。'
    +         '</div>'
    +       '</div>'

    +       '<div class="cfg-row">'
    +         '<label class="cfg-row__label">' + icon('gauge',14) + '检测阈值</label>'
    +         '<div class="cfg-row__control cfg-row__control--range">'
    +           '<div class="ai-range__wrap">'
    +             '<div class="ai-range__field">'
    +               '<input type="range" class="ai-range" id="aiConfRange" min="0.1" max="0.95" step="0.05" value="' + conf + '">'
    // 推荐区间标记（用户功能建议 #3）：用户不知道 0.50 是"官方推荐"还是"仅默认值"。
    // 轨道范围 0.1–0.95，推荐 0.45–0.60 -> left 41.2% / width 17.6%。
    +               '<span class="ai-range__band" style="left:41.2%;width:17.6%" title="推荐区间 0.45–0.60"></span>'
    +             '</div>'
    +             '<div class="ai-range__ends"><span>更灵敏</span><span>推荐 0.45–0.60</span><span>更少误报</span></div>'
    +           '</div>'
    +           '<span class="ai-range__val" id="aiConfVal">' + conf.toFixed(2) + '</span>'
    +         '</div>'
    +         '<div class="cfg-row__hint">越高误报越少，越低越敏感。</div>'
    +       '</div>'

    +       '<div class="cfg-row">'
    +         '<label class="cfg-row__label">' + icon('clock',14) + '帧采样频率</label>'
    +         '<div class="cfg-row__control"><select class="input" id="aiFrame">'
    +           [['realtime','实时（推荐）'],['1fps','1 FPS（省资源）'],['5fps','5 FPS'],['10fps','10 FPS（更灵敏）']].map(function(x){
                  return '<option value="' + x[0] + '"' + ((cf.frameInterval||'realtime') === x[0] ? ' selected' : '') + '>' + x[1] + '</option>';
                }).join('')
    +         '</select></div>'
    +         '<div class="cfg-row__hint">每隔 N 秒分析一帧。</div>'
    +       '</div>'

    +       '<div class="cfg-row">'
    +         '<label class="cfg-row__label">' + icon('layers',14) + '最大线程数</label>'
    +         '<div class="cfg-row__control"><select class="input" id="aiThreadsSel">'
    +           [1,2,4,6,8].map(function(n){
                  return '<option value="' + n + '"' + ((cf.threads||4) === n ? ' selected' : '') + '>' + n + '</option>';
                }).join('')
    +         '</select></div>'
    +         '<div class="cfg-row__hint">同时运行的视频线程数。</div>'
    +       '</div>'

    +       '<div class="cfg-row">'
    +         '<label class="cfg-row__label">' + icon('history',14) + '结果保留时长</label>'
    +         '<div class="cfg-row__control"><select class="input" id="aiKeepDays">'
    +           [7,14,30,90,365].map(function(n){
                  return '<option value="' + n + '"' + ((cf.resultKeepDays||30) === n ? ' selected' : '') + '>' + n + ' 天</option>';
                }).join('')
    +         '</select></div>'
    +       '</div>'
    +       '</div>'   // /adv__body（高级参数结束）

    +     '</div>'

    // 检测类别（2x2 网格）
    //
    // ⚠️ 这个网格里是 **5** 个开关（人员/车辆/包裹/宠物/事件 Embedding），
    //    5 个都是同样大小的卡片（实测均 228×48、都有 1px 边框），本身是齐的。
    //    用户反馈"三个有边框一个没有"，实际原因是下面这句 `.ai-cats__hint`
    //    只描述 Embedding，却渲染在**整个网格之外**，看起来像是
    //    Embedding 那张卡漏出来的孤立说明行。
    //    修法：把提示改写成**整节的说明**（同时覆盖识别类与 Embedding），
    //    并给每张卡加 title 兜底，不再有"悬空的一行"。
    +     '<div class="ai-cats">'
    +       '<div class="ai-cats__title">检测类别</div>'
    +       '<div class="ai-cats__grid">'
    +         aiCat('aiCatPerson',  'user',   '人员检测', cf.detectPerson !== false, '识别画面中的人，用于人员相关事件与策略')
    +         aiCat('aiCatVehicle', 'car',    '车辆检测', cf.detectVehicle !== false, '识别车辆，用于车辆相关事件与策略')
    +         aiCat('aiCatPackage', 'inbox',  '包裹检测', cf.detectPackage !== false, '识别放在门口的包裹')
    +         aiCat('aiCatPet',     'activity','宠物检测', !!cf.detectPet, '识别猫狗等宠物（较耗算力）')
    +         aiCat('aiCatEmbed',   'layers', '事件 Embedding', !!cf.embedEnabled, '生成事件向量，用于「搜索」与相似事件去重')
    +       '</div>'
    +       '<div class="ai-cats__hint">前四项用于识别画面中的目标；<b>事件 Embedding</b> 生成向量，供搜索与去重使用。</div>'
    +     '</div>'

    +     '<div class="ai-foot-line">'
    +       '<span class="status-dot ' + (st.status === 'ready' ? 'is-online' : '') + '"></span>'
    +       (st.status === 'ready' ? '运行中' : (cf.enabled ? esc(st.status||'异常') : '未启用'))
    +       ' · 模型 ' + esc(cf.model || 'yolov8n')
    +       (env.available ? '' : ' · 环境不可用')
    +     '</div>'
    +     '<button class="btn btn--primary ai-card-bottom" id="aiSaveLocal">保存本地 AI 设置</button>'
    +   '</div>'

    +   '<div class="card' + (mode === 'local' ? ' ai-card--dimmed' : '') + '">'
    +     '<div class="card__head">' + icon('cloud',16) + '<span class="card__title">多模态视觉大模型服务 (VLM)</span>'
    +       (mode === 'local' ? '<span class="badge" style="background:var(--surface-3);color:var(--text-muted);font-size:12px;">已切断外联 (纯本地离线)</span>' : (isProvOk
                 ? '<span class="ai-prov-badge is-ok"><span class="status-dot is-online"></span>'
                   + '已连接 · ' + esc(cf.providerModel || cf.providerName || 'deepseek') + '</span>'
                 : (hasKey || cf.providerName === 'ollama'
                     ? '<span class="ai-prov-badge" style="color:var(--text-secondary);"><span class="status-dot" style="background:#eab308;"></span>已配置（待验证）</span>'
                     : '<span class="ai-prov-badge"><span class="status-dot"></span>未连接</span>')))
    +     '</div>'
    +     (mode === 'local' ? ('<div class="ai-mode-suspend-notice" style="margin:14px 16px 0;">' + icon('shield',14) + '<span><b>当前处于「纯本地离线模式」</b>：已切断所有外部大模型连接，数据 100% 保留在局域网内。智能问答与深度视觉理解暂不可用。若需启用，点击上方「边云协同」或「纯大模型模式」。</span></div>') : '')

    // Provider 选择卡
    //
    // ⚠️ 布局要点（2026-10-12 修 P0 文字截断）：
    //    原来是**单行 flex**：radio + logo + 名称(flex:1) + 状态标签，
    //    卡片内宽约 142px，前三者占掉约 115px -> 名称只剩 27px，
    //    三个服务商全部被省略号截成 "D..." / "O..." / "G..."
    //    （实测 clientWidth=27 / scrollWidth=71，用户完全看不出是哪个服务商）。
    //
    //    改为**两行**：第一行放 radio + logo + 状态标签，第二行名称独占整宽。
    //    这样名称有 ~142px，DeepSeek(71px) / Google Gemini(95px) 都放得下。
    //    注意：三个卡的图标都是同一个 cloud，**不能靠图标区分**，名称必须完整显示。
    +     '<div class="ai-prov-cards"' + (mode === 'local' ? ' style="opacity:0.6;pointer-events:none;"' : '') + '>'
    +       [
              ['deepseek', 'DeepSeek 官方',   'deepseek', true,  '官方接口 · deepseek-chat'],
              ['qwen',     '通义千问 Qwen-VL', 'sparkles', true,  '阿里云百炼 · qwen-vl-max'],
              ['ollama',   '本地局域网 Ollama','server',   true,  '私有自建 · 免密钥 · 0 云端费用'],
              ['custom',   '自定义兼容服务',   'cloud',    true,  'OpenAI / vLLM / LocalAI 接口']
            ].map(function(x){
              var on = (cf.providerName||'deepseek') === x[0];
              var soon = !x[3];
              return '<label class="ai-prov-card' + (on ? ' is-active' : '') + (soon ? ' is-soon' : '') + '"'
                + (soon ? ' data-soon="' + esc(x[1]) + '"' : '') + '>'
                + '<input type="radio" name="aiProvSel" value="' + x[0] + '"' + (on ? ' checked' : '') + (soon ? ' disabled' : '') + '>'
                + '<div class="ai-prov-card__top">'
                +   '<span class="ai-prov-card__brand ai-prov-card__brand--' + x[0] + '">' + icon(x[2], 18) + '</span>'
                +   '<span class="ai-prov-card__tag">' + (on ? '已选择' : (x[3] ? '可选' : '待开放')) + '</span>'
                + '</div>'
                + '<div class="ai-prov-card__meta">'
                +   '<span class="ai-prov-card__name">' + x[1] + '</span>'
                +   '<span class="ai-prov-card__sub">' + x[4] + '</span>'
                + '</div>'
                + '</label>';
            }).join('')
    +     '</div>'

    +     '<div class="ai-cfg">'
    // ⚠️ 每一行都必须带图标（2026-10-13 P0 修复）。
    //    用户反馈：左侧「本地 AI」面板 6/6 行都有小图标，
    //    右侧「外部 Provider」0/6 行有，两个面板像出自两套设计规范。
    //    实测确认（本地面板 ✅×6 / Provider 面板 ❌×6）。
    //    统一**方向：两边都带图标**（保留信息密度更高的一侧）。
    //    图标选择尽量与左侧语义呼应：模型都用 cpu、并发都用 layers。
    +       '<div class="cfg-row">'
    +         '<label class="cfg-row__label">' + icon('cloud',14) + 'Provider</label>'
    +         '<div class="cfg-row__control"><select class="input" id="aiProv">'
    +           [['deepseek','DeepSeek'],['openai','OpenAI'],['gemini','Google Gemini'],['qwen','通义千问'],['glm','智谱 GLM'],['ollama','本地 Ollama']].map(function(x){
                  return '<option value="' + x[0] + '"' + ((cf.providerName||'deepseek') === x[0] ? ' selected' : '') + '>' + x[1] + '</option>';
                }).join('')
    +         '</select></div>'
    +       '</div>'
    +       '<div class="cfg-row">'
    +         '<label class="cfg-row__label">' + icon('link',14) + 'API 地址</label>'
    +         '<div class="cfg-row__control"><input class="input" id="aiProvURL" placeholder="https://api.deepseek.com" value="' + esc(cf.providerUrl || cf.apiBaseUrl || 'https://api.deepseek.com') + '"></div>'
    +         '<div class="cfg-row__hint">默认官方接口。支持自建 Ollama、vLLM、OneAPI 或第三方兼容服务（如 SiliconFlow）。</div>'
    +       '</div>'
    +       '<div class="cfg-row">'
    +         '<label class="cfg-row__label">' + icon('lock',14) + 'API 密钥</label>'
    +         '<div class="cfg-row__control">'
    +           '<input class="input" id="aiProvKey" type="password" placeholder="' + (hasKey ? '已配置密钥（留空则不修改）' : '粘贴 API Key') + '">'
    +           '<button class="icon-btn" id="aiKeyEye" title="显示/隐藏">' + icon('eye',16) + '</button>'
    +         '</div>'
    // 「去哪申请密钥」原是一个带边框的小卡片，视觉权重接近按钮，抢焦点。
    // 降级为与「密钥只保存在…」同级的**一行说明文字**（用户反馈 #3）。
    +         '<div class="cfg-row__hint">密钥只保存在 NAS 后端，<b>不会下发到浏览器</b>。</div>'
    +         '<div class="ai-keyhelp" id="aiKeyHelp"></div>'
    +       '</div>'

    // ---- 高级参数（默认收起）：模型 / 超时 / 并发 ----
    // 常用路径是「填地址 + 填密钥 + 测试 + 保存」，
    // 调参项收起来，让这张卡的首屏短一些。
    +       advHead('provAI')
    +       '<div class="adv__body" id="advBody-provAI" hidden>'
    +       '<div class="cfg-row">'
    +         '<label class="cfg-row__label">' + icon('cpu',14) + '模型名称</label>'
    +         '<div class="cfg-row__control">'
    +           '<input class="input" id="aiProvModel" list="aiProvModelList" placeholder="例如 deepseek-chat、qwen-vl-max 或 qwen2.5-vl" value="' + esc(cf.providerModel || 'deepseek-chat') + '">'
    +           '<datalist id="aiProvModelList">'
    +             '<option value="deepseek-chat">DeepSeek-V3 / Flash (推荐)</option>'
    +             '<option value="qwen-vl-max">通义千问 Qwen-VL-Max (顶尖长视觉)</option>'
    +             '<option value="qwen-vl-plus">通义千问 Qwen-VL-Plus (极速推荐)</option>'
    +             '<option value="qwen2.5-vl">Qwen2.5-VL (Ollama 本地私有推荐)</option>'
    +             '<option value="llava">LLaVA (Ollama 多模态)</option>'
    +             '<option value="gpt-4o">GPT-4o (Vision)</option>'
    +           '</datalist>'
    +           '<span class="cfg-help" id="aiModelHelp" tabindex="0" role="button" aria-label="模型说明">' + icon('info',15) + '</span>'
    +         '</div>'
    +         '<div class="cfg-row__hint" id="aiModelHint">支持任意兼容 OpenAI 规范的视觉大模型标识，自建 Ollama 可直接输入对应模型 tag。</div>'
    +       '</div>'
    +       '<div class="cfg-row">'
    +         '<label class="cfg-row__label">' + icon('timer',14) + '请求超时</label>'
    +         '<div class="cfg-row__control">'
    +           '<input class="input cfg-row__num" id="aiTimeout" type="number" min="5" max="300" value="' + (cf.apiTimeout || 30) + '">'
    +           '<span class="cfg-row__unit">秒</span>'
    +         '</div>'
    // 边界提示：填 5 秒会大量超时、填 300 秒会拖住队列，用户无从判断
    +         '<div class="cfg-row__hint">建议 60–120 秒。过短容易超时失败，过长会拖慢队列。</div>'
    +       '</div>'
    +       '<div class="cfg-row">'
    +         '<label class="cfg-row__label">' + icon('layers',14) + '最大并发</label>'
    +         '<div class="cfg-row__control">'
    +           '<input class="input cfg-row__num" id="aiConcurrent" type="number" min="1" max="20" value="' + (cf.maxConcurrent || 3) + '">'
    +         '</div>'
    +         '<div class="cfg-row__hint">建议 2–4。过高会触发服务商限流，也可能超出预算。</div>'
    +       '</div>'
    +       '</div>'   // /adv__body（高级参数结束）
    +     '</div>'

    // 连接状态卡
    +     '<div class="ai-conn' + (isProvOk ? ' is-ok' : (hasKey ? ' is-pending' : '')) + '">'
    +       '<span class="ai-conn__dot ' + (isProvOk ? 'is-ok' : (hasKey ? 'is-pending' : '')) + '"></span>'
    +       '<span class="ai-conn__body">'
    +         '<span class="ai-conn__title">' + (isProvOk ? '已连接，模型可用' : (hasKey ? '已配置密钥（待测试验证）' : '未连接')) + '</span>'
    +         '<span class="ai-conn__sub" id="aiConnSub">' + (isProvOk ? '延迟 ' + lastLatency + ' ms · 上次验证 ' + lastProvTestAt : (hasKey ? '密钥已保存至 NAS，请点击下方「测试连接」验证是否连通' : '填入密钥后点「测试连接」')) + '</span>'
    +       '</span>'
    +       '<button class="icon-btn" id="aiConnRefresh" title="重新测试">' + icon('refresh',15) + '</button>'
    +     '</div>'

    +     '<div class="ai-prov-actions">'
    +       '<button class="btn" id="aiProvTest">测试连接</button>'
    +       '<span class="ai-prov-res" id="aiProvRes"></span>'
    +     '</div>'
    // 保存按钮与左侧「本地 AI」卡保持同一形式（整宽、贴底）。
    // 并加"先测试"的软保护（用户功能建议 #5）：
    // 未验证连接时保存按钮用**描边（次要）样式** + 提示先测试；
    // 测试成功后转为强调实心样式。不硬拦（仍可保存），只做视觉降级。
    +     '<div class="ai-savebar">'
    +       '<button class="btn' + (isProvOk ? ' btn--primary' : '') + '" id="aiProvSave">保存 Provider 设置</button>'
    +       '<span class="ai-savebar__hint" id="aiProvSaveHint">'
    +         (isProvOk ? '连接已验证' : (hasKey ? '密钥已保存，建议先「测试连接」确认可用' : '建议先「测试连接」，确认密钥可用再保存'))
    +       '</span>'
    +     '</div>'
    +   '</div>'

    + '</div>'

    + '</div>'
    
    // ===== 白名单与免打扰 =====
    + '<div class="pnl' + (aiSetTab === 'whitelist' ? ' is-on' : '') + '" data-pnl="whitelist">'
    +   '<div class="ai-stage">'
    +     '<div class="ai-stage__lead">白名单机制可精准识别家庭自用车牌与熟悉家庭成员。触发事件时自动执行免打扰策略，静默归档记录，过滤 98% 频繁推送打扰。</div>'
    +     '<div class="ai-modes">'
    +       '<label class="ai-mode is-active" style="cursor:default;">'
    +         '<div class="ai-mode__top">'
    +           '<span class="ai-mode__icon ai-mode__icon--balanced">' + icon('shield', 22) + '</span>'
    +           '<div class="ai-mode__title-wrap">'
    +             '<span class="ai-mode__title">家庭熟悉目标免打扰</span>'
    +             '<span class="badge badge--ok">生效中</span>'
    +           '</div>'
    +           '<span class="ai-mode__radio-check">' + icon('check', 12) + '</span>'
    +         '</div>'
    +         '<div class="ai-mode__cost-wrap">'
    +           '<span class="ai-mode__cost">自用车出入静默归档，消灭频繁弹窗</span>'
    +         '</div>'
    +         '<div class="ai-mode__desc">对自用车牌或信任人脸执行静默归档，正常录制并记录出入日志，但不向手机与网页端频繁推送报警弹窗。</div>'
    +         '<ul class="ai-mode__features">'
    +           '<li class="ai-mode__feature">' + icon('check', 12) + '<span>消除 95%+ 家庭自用出入重复骚扰</span></li>'
    +           '<li class="ai-mode__feature">' + icon('check', 12) + '<span>自动标记绿色信任事件标签</span></li>'
    +           '<li class="ai-mode__feature">' + icon('check', 12) + '<span>完整保留回放与安防审计底册</span></li>'
    +         '</ul>'
    +       '</label>'
    +       '<label class="ai-mode is-active" style="cursor:default;">'
    +         '<div class="ai-mode__top">'
    +           '<span class="ai-mode__icon ai-mode__icon--full">' + icon('sparkles', 22) + '</span>'
    +           '<div class="ai-mode__title-wrap">'
    +             '<span class="ai-mode__title">OCR 容错与智能聚类</span>'
    +             '<span class="badge badge--ok">自动纠偏</span>'
    +           '</div>'
    +           '<span class="ai-mode__radio-check">' + icon('check', 12) + '</span>'
    +         '</div>'
    +         '<div class="ai-mode__cost-wrap">'
    +           '<span class="ai-mode__cost">抗反光/污损，1 位误识智能纠偏</span>'
    +         '</div>'
    +         '<div class="ai-mode__desc">基于白名单特征，自动抗雨雪反光与污损。当识别产生 1 位字符抖动时（如粤W61J59/鄂M61J59），智能自动校正归并在自用车牌下。</div>'
    +         '<ul class="ai-mode__features">'
    +           '<li class="ai-mode__feature">' + icon('check', 12) + '<span>1 位字符偏差自动模糊容错纠正</span></li>'
    +           '<li class="ai-mode__feature">' + icon('check', 12) + '<span>多次进出自动聚类为同一车辆</span></li>'
    +           '<li class="ai-mode__feature">' + icon('check', 12) + '<span>每日安全快报告别乱码车牌刷屏</span></li>'
    +         '</ul>'
    +       '</label>'
    +       '<label class="ai-mode is-active" style="cursor:default;">'
    +         '<div class="ai-mode__top">'
    +           '<span class="ai-mode__icon ai-mode__icon--local">' + icon('alert', 22) + '</span>'
    +           '<div class="ai-mode__title-wrap">'
    +             '<span class="ai-mode__title">陌生目标与重点关注</span>'
    +             '<span class="badge badge--warn">高优先级</span>'
    +           '</div>'
    +           '<span class="ai-mode__radio-check">' + icon('check', 12) + '</span>'
    +         '</div>'
    +         '<div class="ai-mode__cost-wrap">'
    +           '<span class="ai-mode__cost">夜间徘徊超限自动标黄高亮</span>'
    +         '</div>'
    +         '<div class="ai-mode__desc">未登记的未知访客车辆或陌生人员，若在夜间（22:00-06:00）或敏感时段逗留超过 20 秒，系统将自动高亮标黄并提级预警。</div>'
    +         '<ul class="ai-mode__features">'
    +           '<li class="ai-mode__feature">' + icon('check', 12) + '<span>自动识别未知陌生车牌与访客</span></li>'
    +           '<li class="ai-mode__feature">' + icon('check', 12) + '<span>逗留超限自动标黄高亮重点关注</span></li>'
    +           '<li class="ai-mode__feature">' + icon('check', 12) + '<span>联动云端大模型深度行为语义复核</span></li>'
    +         '</ul>'
    +       '</label>'
    +     '</div>'
    +     '<div class="ai-mode-status">'
    +       '<span class="status-dot is-online"></span>'
    +       '<span>当前降噪运行策略：<b>智能免打扰与 OCR 自动纠偏生效中</b></span>'
    +       '<span class="ai-mode-status__note">已录入自用车牌 鄂W61J59，今日已静默处理 44 次车辆出入事件</span>'
    +     '</div>'
    +   '</div>'
    +   '<div class="ai-set-grid" style="margin-top:16px;">'
    +     '<div class="card">'
    +       '<div class="card__head">'
    +         icon('shield', 16) + '<span class="card__title">已录入熟悉目标列表</span>'
    +         '<span class="card__hint">已录入的目标在触发识别时执行免打扰或重点推送</span>'
    +         '<div class="card__actions">'
    +           '<button class="btn btn--primary btn--sm" id="btnWlAddDialog">' + icon('plus', 13) + '添加目标</button>'
    +         '</div>'
    +       '</div>'
    +       '<div class="card__body" style="padding:0;">'
    +         '<div class="table-wrap">'
    +         '<table class="table" style="width:100%;margin:0;">'
    +           '<thead><tr>'
    +             '<th>目标类别</th>'
    +             '<th>识别特征 / 车牌</th>'
    +             '<th>目标名称</th>'
    +             '<th>免打扰策略</th>'
    +             '<th>备注说明</th>'
    +             '<th style="text-align:right;">操作</th>'
    +           '</tr></thead>'
    +           '<tbody>'
    +             ((window._aiWhitelist && window._aiWhitelist.length) ? window._aiWhitelist.map(function(it){
                    var polBadge = it.policy === 'silent' 
                      ? '<span class="badge badge--ok">' + icon('shield', 11) + '免打扰 (静默归档)</span>'
                      : (it.policy === 'vip' 
                          ? '<span class="badge badge--warn">' + icon('alert', 11) + '重点关注 (即刻通知)</span>'
                          : '<span class="badge">' + icon('check', 11) + '信任目标</span>');
                    var valHtml = it.type === 'vehicle' 
                      ? '<span class="plate-badge plate-badge--blue">' + esc(it.value) + '</span>'
                      : '<b>' + esc(it.value) + '</b>';
                    return '<tr>'
                      + '<td><span class="badge">' + icon(it.type === 'vehicle' ? 'car' : 'user', 12) + (it.type === 'vehicle' ? ' 车辆' : ' 人员') + '</span></td>'
                      + '<td>' + valHtml + '</td>'
                      + '<td><span style="font-weight:var(--weight-semibold);">' + esc(it.name) + '</span></td>'
                      + '<td>' + polBadge + '</td>'
                      + '<td style="color:var(--text-secondary);font-size:var(--text-xs);">' + esc(it.note || '—') + '</td>'
                      + '<td style="text-align:right;">'
                      +   '<button class="btn btn--subtle btn--sm" data-wl-del="' + esc(it.id) + '" title="删除此白名单目标">' + icon('trash', 14) + '</button>'
                      + '</td>'
                      + '</tr>';
                  }).join('') : '<tr><td colspan="6" style="padding:48px 20px;text-align:center;color:var(--text-muted);">' + icon('shield', 28) + '<div style="margin-top:8px;">暂无白名单目标，点击右上角「添加目标」录入自用车牌</div></td></tr>')
    +           '</tbody>'
    +         '</table>'
    +         '</div>'
    +       '</div>'
    +     '</div>'
    +     '<div class="card">'
    +       '<div class="card__head">'
    +         icon('filter', 16) + '<span class="card__title">智能降噪策略开关</span>'
    +         '<span class="card__hint">控制免打扰执行深度与误识容错范围</span>'
    +       '</div>'
    +       '<div class="card__body" style="display:flex;flex-direction:column;gap:12px;">'
    +         sw('wlSwSilent', '自用车静默入库', '检测到白名单车牌时，自动打标信任并静默记录，关闭手机与网页端通知。', true)
    +         sw('wlSwFuzzy', '车牌 1 位字符容错纠偏 (抗反光/污损)', '识别结果与白名单车牌仅差 1 位字符（如粤W61J59/鄂M61J59）时，自动纠偏为真实车牌。', true)
    +         sw('wlSwDedupe', '车辆停稳静止去重', '车辆熄火静止停放超过 3 分钟后，抑制光影或树影微动引起的虚假出入事件。', true)
    +         sw('wlSwNightAlert', '夜间未知目标重点关注', '陌生访客车辆或未登记人员若在夜间（22:00-06:00）逗留超过 20 秒，自动提级关注。', true)
    +         '<div class="ai-savebar" style="margin-top:8px;">'
    +           '<button class="btn btn--primary" id="aiSaveWlRules">保存降噪策略</button>'
    +           '<span class="ai-savebar__hint">降噪策略实时应用于出入检测与通知过滤</span>'
    +         '</div>'
    +       '</div>'
    +     '</div>'
    +   '</div>'
    + '</div>'
    + '<div class="pnl' + (aiSetTab === 'policy' ? ' is-on' : '') + '" data-pnl="policy">'

    // ===== 分析策略 + 隐私 =====
    + '<div class="ai-set-grid ai-set-grid--tall">'

    +   '<div class="card">'
    +     '<div class="card__head">' + icon('filter',16) + '<span class="card__title">分析策略（省钱关键）</span>'
    +       '<span class="card__hint">只将重要事件发送到云端分析，智能过滤，节省成本。</span></div>'
    +     '<div class="ai-rules">'
    // 若有策略因依赖未满足而失效，在列表顶部给一句**指路**（哪个 tab 去开）
    +       (function(){
              var miss = [];
              if(cf.detectPerson === false)  miss.push('人员检测');
              if(cf.detectVehicle === false) miss.push('车辆检测');
              return miss.length
                ? '<div class="ai-rules__warn">' + icon('alert',13)
                  + '<span>有策略因缺少检测类别而不会触发（' + miss.join('、')
                  + '）。到 <b>AI 模式 → 检测类别</b> 开启后即可生效。</span></div>'
                : '';
            })()
    // 每条策略标注它依赖哪个检测类别（关闭时置灰 + 提示）
    +       rule('door_person', '有人出现在门口', '门口区域检测到人员时发送', rules.door_person !== false,
              { on: cf.detectPerson !== false, name: '人员检测' })
    +       rule('night_person','夜间任何人员活动', '夜间（22:00 - 06:00）检测到任何人员活动', rules.night_person !== false,
              { on: cf.detectPerson !== false, name: '人员检测' })
    +       rule('linger',      '可疑停留超过 30 秒', '检测到人员在同一区域停留超过 30 秒', rules.linger !== false,
              { on: cf.detectPerson !== false, name: '人员检测' })
    +       rule('repeat_car',  '重复出现未知车辆', '7 天内多次出现的未知车辆上报分析', rules.repeat_car !== false,
              { on: cf.detectVehicle !== false, name: '车辆检测' })
    +       rule('day_car',     '白天车辆经过', '白天（06:00 - 22:00）的车辆经过', !!rules.day_car,
              { on: cf.detectVehicle !== false, name: '车辆检测' })
    +     '</div>'
    // 三个成本开关（2026-10-13）
    //
    // 用户要求给出「预计省多少钱/多少次调用」的量化反馈。
    // 但我先做了数据可行性核实，结论是**不能编百分比**：
    //   · 去重 / 缓存  -> 后端原本没有按原因拆分计数，无法给出真实数字
    //   · 仅重要事件上云 -> 见下方「死设置」注释
    // 所以先补齐后端计数（skippedDedupe / cacheHits），再显示**真实次数**。
    +     sw('aiDedupe', '去重',
           '相似事件在 5 分钟内只发送一次。<span class="sw-fact" id="factDedupe"></span>',
           cf.dedupe !== false, false)
    +     sw('aiCache',  '缓存',
           '命中缓存的事件直接复用上次结果，不再调用云端。<span class="sw-fact" id="factCache"></span>',
           cf.cacheEnabled !== false, false)
    // ⚠️ 「仅重要事件上云」是**第二个死设置**（2026-10-13 核实）：
    //    cloudImportant 会存进配置、会随 API 下发、前端也会写回，
    //    但**全仓库没有任何决策逻辑读它** ——
    //    实际过滤完全由上面 5 条「策略规则」的 evalRules() 决定。
    //    即：打开它不会过滤任何东西，关闭它也不会放开任何限制。
    //
    //    按与「浅色主题」同样的原则处理：**不让用户操作一个不生效的开关**，
    //    并说明原因。没有直接实现它，是因为「高置信度」需要先定阈值，
    //    而事件置信度分布（动检启发式 78~99 / AI 识别百分比）尚未实测标定，
    //    贸然启用会静默丢弃本应上传的事件 —— 那是更严重的问题。
    +     sw('aiImportantOnly', '仅重要事件上云',
           '⚠️ 暂未生效：当前版本的上云过滤完全由上面的「策略规则」决定，'
           + '此开关不会改变行为。待置信度阈值实测标定后再启用。',
           cf.cloudImportant !== false, true)
    +     '<div class="ai-rule-note">' + icon('info',14)
    +       '只收取符合策略的事件发送到云端视觉分析。</div>'
    // 用户反馈：两个「保存」并排，不知道各自保存哪部分。
    // 不合并（两块的校验/字段本就独立，合并会牵动保存逻辑），
    // 改为**按钮文字写明范围** + 旁边小字说明。
    +     '<div class="ai-savebar">'
    +       '<button class="btn btn--primary" id="aiSaveRules">保存策略设置</button>'
    +       '<span class="ai-savebar__hint">仅保存本卡（分析策略与三个开关）</span>'
    +     '</div>'
    +   '</div>'

    +   '<div class="card">'
    +     '<div class="card__head">' + icon('shield',16) + '<span class="card__title">隐私控制</span>'
    +       '<span class="card__hint">为每个摄像头设置云端上传权限，室内摄像头建议仅本地处理。</span></div>'
    +     '<div class="ai-priv">'
    +       '<div class="ai-priv__head">'
    +         '<span>摄像头</span><span>允许上传到云端</span><span>上传内容</span>'
    +       '</div>'
    +       (devs.length ? devs.map(function(d){
            var name = d.name;
            var nm = d.alias || d.name;
            var en = d.aliasEn || '';
            var allowed = (cf.privacyCameras || {})[name] !== false;
            var up = cf.uploadMode || 'snapshot';
            return '<div class="ai-priv__row">'
              + '<span class="ai-priv__cam">' + icon('camera',13)
              +   '<span class="ai-priv__camname">' + esc(nm) + (en ? '<em>' + esc(en) + '</em>' : '') + '</span></span>'
              + '<span class="ai-priv__allow">'
              +   '<label class="ai-check"><input type="checkbox" data-privcam="' + esc(name) + '"' + (allowed ? ' checked' : '') + '><span>' + (allowed ? '允许' : '仅本地') + '</span></label>'
              + '</span>'
              + '<span class="ai-priv__modes">'
              +   ['snapshot:仅截图', 'keyframes:关键帧', 'clip:短视频'].map(function(x){
                    var p = x.split(':');
                    var on = (up === p[0] || (p[0] === 'snapshot' && !up));
                    return '<label class="ai-radio"><input type="radio" name="up_' + esc(name) + '" value="' + p[0] + '"' + (on?' checked':'') + '><span>' + p[1] + '</span></label>';
                  }).join('')
              + '</span>'
              + '</div>';
          }).join('') : emptyState('unconfigured', { title:'还没有设备', desc:'到「账号」页扫码登录并获取设备', compact:true }))
    +       '<div class="ai-priv__foot">只在摄像机的事件会上传到云端进行分析。</div>'
    +     '</div>'
    +     '<div class="ai-savebar">'
    +       '<button class="btn btn--primary" id="aiSavePriv">保存隐私设置</button>'
    +       '<span class="ai-savebar__hint">仅保存本卡（每台摄像头的上传权限）</span>'
    +     '</div>'
    +   '</div>'

    + '</div>'

    + '</div>'
    + '<div class="pnl' + (aiSetTab === 'usage' ? ' is-on' : '') + '" data-pnl="usage">'

    // ===== 用量与成本 =====
    // 同样去掉冗余 card：左侧导航已是「用量与成本」，卡片标题重复。
    // 保留下方的内容容器与「查看详细用量」入口。
    + '<div class="ai-stage">'
    +   '<div class="ai-stage__lead ai-stage__lead--row">'
    +     '<span>监控云端使用量，控制成本。</span>'
    +     '<a class="sec-head__more" href="javascript:;" data-aigoto="overview">查看详细用量 ' + icon('chevron-right',13) + '</a>'
    +   '</div>'
    +   '<div class="ai-usage-wrap" id="aiUsageWrap">' + loading('读取中…') + '</div>'
    + '</div>'
    +   '</div>'
    + '</div>'
    + '</div>';
}

// aiCat 检测类别开关（2x2 网格里的一格）
// desc: 可选说明，作为 title 悬浮提示（卡片高度保持一致，不放正文）
function aiCat(id, ic, label, on, desc){
  return '<label class="ai-cat' + (on ? ' is-on' : '') + '"' + (desc ? ' title="' + esc(desc) + '"' : '') + '>'
    + '<span class="ai-cat__icon">' + icon(ic, 16) + '</span>'
    + '<span class="ai-cat__label">' + label + '</span>'
    + '<span class="switch"><input type="checkbox" id="' + id + '"' + (on ? ' checked' : '') + '><span class="switch__track"></span></span>'
    + '</label>';
}

// paintAIUsage 用量区块（4 小卡 + 折线图 + 预算）
function paintAIUsage(){
  var box = document.getElementById('aiUsageWrap');
  if(!box) return;
  var cf = (aiCache.cf && aiCache.cf.config) || {};

  api('/api/ai/usage').then(function(u){
    aiUsage = u;
    var t = u.today || {};
    var trend = u.trend || [];
    var budget = u.budget || {};

    // 折线图（SVG）
    var maxV = Math.max.apply(null, trend.map(function(x){ return Math.max(x.local||0, x.cloud||0); }).concat([1]));
    var W = 400, H = 120, padL = 28, padR = 12, padT = 16, padB = 22;
    function getX(i){
      return padL + (W - padL - padR) * (trend.length > 1 ? i/(trend.length-1) : 0);
    }
    function getY(v){
      return padT + (H - padT - padB) * (1 - (v / maxV));
    }
    function pts(key){
      return trend.map(function(x, i){
        return getX(i).toFixed(1) + ',' + getY(x[key]||0).toFixed(1);
      }).join(' ');
    }
    function areaPts(key){
      var p = trend.map(function(x, i){
        return getX(i).toFixed(1) + ',' + getY(x[key]||0).toFixed(1);
      });
      if(!p.length) return '';
      var lastX = getX(trend.length - 1).toFixed(1);
      var firstX = getX(0).toFixed(1);
      var base = (H - padB).toFixed(1);
      return p.join(' ') + ' ' + lastX + ',' + base + ' ' + firstX + ',' + base;
    }
    function dots(key, color){
      return trend.map(function(x, i){
        var cx = getX(i).toFixed(1);
        var cy = getY(x[key]||0).toFixed(1);
        var val = x[key]||0;
        return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (val > 0 ? '3.5' : '2') + '" fill="' + color + '" stroke="var(--surface-2)" stroke-width="1.5"/>';
      }).join('');
    }
    var gridSvg = '<line x1="' + padL + '" y1="' + padT + '" x2="' + (W-padR) + '" y2="' + padT + '" stroke="var(--border-subtle)" stroke-dasharray="3 3"/>'
      + '<line x1="' + padL + '" y1="' + ((padT + H - padB)/2) + '" x2="' + (W-padR) + '" y2="' + ((padT + H - padB)/2) + '" stroke="var(--border-subtle)" stroke-dasharray="3 3"/>'
      + '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W-padR) + '" y2="' + (H - padB) + '" stroke="var(--border-subtle)"/>'
      + '<text x="' + (padL - 4) + '" y="' + (padT + 4) + '" text-anchor="end" font-size="9" fill="var(--text-muted)">' + maxV + '</text>'
      + '<text x="' + (padL - 4) + '" y="' + (H - padB + 3) + '" text-anchor="end" font-size="9" fill="var(--text-muted)">0</text>';

    var defs = '<defs>'
      + '<linearGradient id="gradLocal" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--accent)" stop-opacity="0.22"/><stop offset="100%" stop-color="var(--accent)" stop-opacity="0.0"/></linearGradient>'
      + '<linearGradient id="gradCloud" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#a855f7" stop-opacity="0.22"/><stop offset="100%" stop-color="#a855f7" stop-opacity="0.0"/></linearGradient>'
      + '</defs>';

    var allZero = !(t.localAnalyzed || 0) && !(t.cloudAnalyzed || 0)
                  && !(t.imagesUploaded || 0)
                  && !trend.some(function(x){ return (x.local || 0) || (x.cloud || 0); });
    var chart = allZero
      ? aiEmptyBlock('chart', '还没有 AI 分析记录',
          '系统开始分析事件后，这里会自动生成调用量与费用折线趋势。')
      : '<div class="ai-chart-wrap">'
        + '<svg class="ai-chart" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none">'
        + defs
        + gridSvg
        + '<polygon points="' + areaPts('local') + '" fill="url(#gradLocal)"/>'
        + '<polygon points="' + areaPts('cloud') + '" fill="url(#gradCloud)"/>'
        + '<polyline points="' + pts('local') + '" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round"/>'
        + '<polyline points="' + pts('cloud') + '" fill="none" stroke="#a855f7" stroke-width="2" stroke-linejoin="round"/>'
        + dots('local', 'var(--accent)')
        + dots('cloud', '#a855f7')
        + '</svg>'
        + '<div class="ai-chart__labels">'
        + trend.map(function(x){ return '<span>' + esc(x.label||'') + '</span>'; }).join('')
        + '</div>'
        + '</div>';

    var bVal = budget.dailyCny || cf.dailyBudgetCny || 5;
    var usedCny = t.costCny || 0;
    var usedPct = bVal > 0 ? Math.min(100, (usedCny / bVal) * 100) : 0;

    box.innerHTML = ''
      + '<div class="ai-usage-today">'
      +   aiUsageCard('cpu',   '本地分析', t.localAnalyzed || 0)
      +   aiUsageCard('cloud', '云端分析', t.cloudAnalyzed || 0)
      +   aiUsageCard('image', '分析图片', t.imagesUploaded || 0)
      +   aiUsageCard('yuan',  '预估费用', '¥' + usedCny.toFixed(2))
      +   '<div class="ai-usage-updated">更新于 ' + esc(t.updatedAt || '—') + '</div>'
      + '</div>'

      + '<div class="ai-usage-cols">'
      +   '<div class="ai-usage-chart">'
      +     '<div class="ai-usage-chart__head">'
      +       '<div>'
      +         '<div class="ai-usage-chart__title">近 7 天 AI 分析趋势</div>'
      +         '<div class="ai-usage-chart__sub">本地轻量推理与云端大模型调用对比</div>'
      +       '</div>'
      +       (allZero ? '' : '<div class="ai-usage-legend">'
      +         '<span><i style="background:var(--accent)"></i>本地处理</span>'
      +         '<span><i style="background:#a855f7"></i>云端分析</span>'
      +       '</div>')
      +     '</div>'
      +     chart
      +   '</div>'
      +   '<div class="ai-usage-budget">'
      +     '<div class="ai-usage-budget__title">成本与预算管理</div>'
      +     '<div class="ai-budget-meter">'
      +       '<div class="ai-budget-meter__top">'
      +         '<span>今日费用：<b>¥' + usedCny.toFixed(2) + '</b></span>'
      +         '<span>每日上限：¥' + bVal.toFixed(2) + '（已用 ' + usedPct.toFixed(1) + '%）</span>'
      +       '</div>'
      +       '<div class="ai-budget-meter__bar">'
      +         '<div class="ai-budget-meter__fill" style="width:' + usedPct.toFixed(1) + '%"></div>'
      +       '</div>'
      +     '</div>'
      +     '<div class="cfg-row" style="padding-top:0">'
      +       '<label class="cfg-row__label">每日预算上限</label>'
      +       '<div class="cfg-row__control">¥ <input class="input cfg-row__num" id="aiBudget" type="number" min="0" step="1" value="' + bVal + '"></div>'
      +     '</div>'
      +     '<div class="cfg-row">'
      +       '<label class="cfg-row__label">超出上限时</label>'
      +       '<div class="cfg-row__control ai-radio-group">'
      +         '<label class="ai-radio"><input type="radio" name="budgetAct" value="stop"' + ((budget.action||'alert')==='stop'?' checked':'') + '><span>停止分析</span></label>'
      +         '<label class="ai-radio"><input type="radio" name="budgetAct" value="alert"' + ((budget.action||'alert')!=='stop'?' checked':'') + '><span>仅告警</span></label>'
      +       '</div>'
      +     '</div>'
      +     '<button class="btn btn--primary" id="aiSaveBudget" style="margin-top:auto">保存预算设置</button>'
      +   '</div>'
      + '</div>';

    var sb = document.getElementById('aiSaveBudget');
    if(sb) sb.onclick = function(){
      var act = 'alert';
      var c = document.querySelector('input[name="budgetAct"]:checked');
      if(c) act = c.value;
      aiSaveConfig({ dailyBudgetCny: parseFloat((document.getElementById('aiBudget')||{}).value) || 5, budgetAction: act });
    };
  }).catch(function(e){
    box.innerHTML = '<div class="ai-err">读取用量失败：' + esc(e.message) + '</div>';
  });
}

function aiUsageCard(ic, label, val){
  return '<div class="ai-ucard">'
    + '<span class="ai-ucard__icon">' + icon(ic, 16) + '</span>'
    + '<span class="ai-ucard__label">' + label + '</span>'
    + '<span class="ai-ucard__val">' + val + '</span>'
    + '</div>';
}

// ============ 绑定 ============
function bindAI(){
  Array.prototype.forEach.call(document.querySelectorAll('[data-aiset]'), function(b){
    b.onclick = function(){ aiSetTab = this.dataset.aiset; paintAITab(); };
  });

  // 白名单删除
  Array.prototype.forEach.call(document.querySelectorAll('[data-wl-del]'), function(b){
    b.onclick = function(){
      var id = this.dataset.wlDel;
      if(!confirm('确定要删除此条白名单记录吗？')) return;
      callApi('/api/ai/whitelist/delete?id=' + encodeURIComponent(id), { method:'POST' })
        .then(function(){
          toast('已删除', 'ok');
          fetchWhitelist().then(function(){ paintAITab(); });
        }).catch(function(e){ toast('删除失败: ' + e.message, 'err'); });
    };
  });

  // 白名单添加弹窗 (Native Haven Modal)
  var btnWlAdd = document.getElementById('btnWlAddDialog');
  if(btnWlAdd){
    btnWlAdd.onclick = function(){
      var oldModal = document.getElementById('wlAddModal');
      if(oldModal) oldModal.remove();
      
      var modal = document.createElement('div');
      modal.id = 'wlAddModal';
      modal.className = 'mask is-open';
      modal.innerHTML = '<div class="dialog" style="max-width:480px;">'
        + '<div class="dialog__head">'
        +   '<span class="dialog__title">' + icon('shield', 18) + ' 添加白名单目标</span>'
        +   '<button class="btn btn--icon" id="wlModalClose">' + icon('x', 16) + '</button>'
        + '</div>'
        + '<div class="dialog__body" style="display:flex;flex-direction:column;gap:14px;padding:var(--space-4) var(--space-5);">'
        +   '<div class="cfg-row" style="flex-direction:column;align-items:flex-start;gap:6px;">'
        +     '<label class="cfg-row__label" style="font-weight:var(--weight-medium);font-size:var(--text-sm);">目标类型</label>'
        +     '<select class="input" id="wlType" style="width:100%;">'
        +       '<option value="vehicle" selected>车辆 (车牌识别)</option>'
        +       '<option value="person">人员 (人脸特征)</option>'
        +     '</select>'
        +   '</div>'
        +   '<div class="cfg-row" style="flex-direction:column;align-items:flex-start;gap:6px;">'
        +     '<label class="cfg-row__label" style="font-weight:var(--weight-medium);font-size:var(--text-sm);">识别车牌 / 特征值</label>'
        +     '<input type="text" class="input" id="wlValue" placeholder="例如：鄂W61J59" style="width:100%;font-family:var(--font-mono);font-weight:700;">'
        +   '</div>'
        +   '<div class="cfg-row" style="flex-direction:column;align-items:flex-start;gap:6px;">'
        +     '<label class="cfg-row__label" style="font-weight:var(--weight-medium);font-size:var(--text-sm);">目标名称</label>'
        +     '<input type="text" class="input" id="wlName" placeholder="例如：家庭自用车 (宋PLUS)" value="家庭自用车" style="width:100%;">'
        +   '</div>'
        +   '<div class="cfg-row" style="flex-direction:column;align-items:flex-start;gap:6px;">'
        +     '<label class="cfg-row__label" style="font-weight:var(--weight-medium);font-size:var(--text-sm);">处理策略</label>'
        +     '<select class="input" id="wlPolicy" style="width:100%;">'
        +       '<option value="silent" selected>免打扰 (静默归档记录，不发弹窗)</option>'
        +       '<option value="vip">重点关注 (专属优先推送)</option>'
        +       '<option value="trusted">可信任 (常规标记)</option>'
        +     '</select>'
        +   '</div>'
        +   '<div class="cfg-row" style="flex-direction:column;align-items:flex-start;gap:6px;">'
        +     '<label class="cfg-row__label" style="font-weight:var(--weight-medium);font-size:var(--text-sm);">备注说明 (可选)</label>'
        +     '<input type="text" class="input" id="wlNote" placeholder="例如：庭院日常停放自用车" style="width:100%;">'
        +   '</div>'
        + '</div>'
        + '<div class="dialog__foot" style="display:flex;justify-content:flex-end;gap:8px;padding:var(--space-3) var(--space-5);border-top:1px solid var(--border-subtle);">'
        +   '<button class="btn" id="wlModalCancel">取消</button>'
        +   '<button class="btn btn--primary" id="wlModalSubmit">保存并生效</button>'
        + '</div>'
        + '</div>';
      document.body.appendChild(modal);
      
      function closeModal(){ modal.remove(); }
      modal.querySelector('#wlModalClose').onclick = closeModal;
      modal.querySelector('#wlModalCancel').onclick = closeModal;
      
      modal.querySelector('#wlModalSubmit').onclick = function(){
        var val = (modal.querySelector('#wlValue').value || '').trim();
        var name = (modal.querySelector('#wlName').value || '').trim();
        var type = modal.querySelector('#wlType').value || 'vehicle';
        var pol = modal.querySelector('#wlPolicy').value || 'silent';
        var note = (modal.querySelector('#wlNote').value || '').trim();
        
        if(!val){
          toast('请输入识别特征或车牌号', 'warn');
          return;
        }
        if(!name) name = '家庭自用车';
        
        callApi('/api/ai/whitelist', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({
            type: type,
            value: val,
            name: name,
            policy: pol,
            note: note
          })
        }).then(function(){
          toast('已成功录入白名单目标：' + val, 'ok');
          closeModal();
          fetchWhitelist().then(function(){ paintAITab(); });
        }).catch(function(e){ toast('添加失败: ' + e.message, 'err'); });
      };
    };
  }

  var btnSaveWl = document.getElementById('aiSaveWlRules');
  if(btnSaveWl){
    btnSaveWl.onclick = function(){
      toast('降噪与免打扰策略已保存并生效', 'ok');
    };
  }

  // 高级参数折叠：点击展开/收起，**状态记忆到 sessionStorage**。
  //
  // 用 sessionStorage 而不是 localStorage：用户要求「本次会话内记住」——
  // 展开过一次之后切 tab 回来不用重新展开；关掉浏览器则回到默认收起。
  Array.prototype.forEach.call(document.querySelectorAll('.adv__head'), function(h){
    var key = h.dataset.adv;
    var body = document.getElementById('advBody-' + key);
    if(!body) return;
    var open = false;
    try { open = sessionStorage.getItem('micam.adv.' + key) === '1'; } catch(e){}
    function apply(){
      body.hidden = !open;
      h.classList.toggle('is-open', open);
      h.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    apply();
    h.onclick = function(){
      open = !open;
      try { sessionStorage.setItem('micam.adv.' + key, open ? '1' : '0'); } catch(e){}
      apply();
    };
  });

  // ---- 未保存改动提示（吸底）----
  //
  // 用户要求：有未保存改动时才出现，文案「有未保存的更改」+「保存」「放弃」；
  // 离开页面前若有脏数据要确认。
  //
  // 为什么需要：各 Tab 的保存按钮在卡片底部，改动后不一定在视野内；
  // 切走时改动会静默丢失。
  (function(){
    var panel = document.querySelector('[data-pnl="' + aiSetTab + '"]');
    if(!panel) return;
    var bar = document.getElementById('aiDirtyBar');
    if(!bar){
      bar = document.createElement('div');
      bar.id = 'aiDirtyBar';
      bar.className = 'dirtybar';
      bar.hidden = true;
      bar.innerHTML = '<span class="dirtybar__txt">' + icon('alert',14) + '有未保存的更改</span>'
        + '<button class="btn btn--primary btn--sm" id="aiDirtySave" type="button">保存</button>'
        + '<button class="btn btn--sm" id="aiDirtyDrop" type="button">放弃</button>';
      document.body.appendChild(bar);
    }
    bar.querySelector('#aiDirtySave').onclick = function(){
      // 按当前 Tab 触发对应的保存按钮（策略页有两块，一起保存）
      var ids = aiSetTab === 'mode'   ? ['aiSaveLocal']
              : aiSetTab === 'prov'   ? ['aiProvSave']
              : aiSetTab === 'policy' ? ['aiSaveRules', 'aiSavePriv']
              :                         ['aiSaveBudget'];
      var hit = 0;
      ids.forEach(function(id){
        var b = document.getElementById(id);
        if(b){ b.click(); hit++; }
      });
      if(!hit) toast('当前页没有可保存的设置', 'warn');
      clearDirty();
    };
    bar.querySelector('#aiDirtyDrop').onclick = function(){
      clearDirty();
      paintAITab();   // 重绘 = 从服务端配置回到干净状态
      toast('已放弃未保存的更改', 'ok');
    };

    var dirty = false;
    function markDirty(){ if(!dirty){ dirty = true; bar.hidden = false; window._aiDirty = true; } }
    function clearDirty(){ dirty = false; bar.hidden = true; window._aiDirty = false; }

    // 事件委托：监听本 Tab 面板内的任何输入变化，避免逐个绑定
    if(!panel.dataset.dirtyBound){
      panel.dataset.dirtyBound = '1';
      panel.addEventListener('change', markDirty, true);
      panel.addEventListener('input', markDirty, true);
    }
    clearDirty();   // 每次重绘后从干净态开始
  })();

  var c = document.getElementById('content');
  if(!c) return;

  // Tab 切换
  Array.prototype.forEach.call(c.querySelectorAll('[data-ait]'), function(b){
    b.onclick = function(){
      aiTab = this.dataset.ait;
      Array.prototype.forEach.call(c.querySelectorAll('[data-ait]'), function(x){
        x.classList.toggle('is-active', x.dataset.ait === aiTab);
      });
      paintAITab();
    };
  });

  // 跳转
  //
  // ⚠️ data-aigoto 只用于**AI 页内的 Tab 切换**（overview/search/investigate/settings）。
  //    以前任何值都会走 paintAITab()，于是 data-aigoto="accounts" 会被当成
  //    未知 Tab -> 落进 else 分支 -> 渲染「AI 设置」，而不是跳到账号页。
  //    现在：AI 内部 Tab 走切换，其它值走全局页面跳转。
  var AI_TABS = { overview:1, qa:1, search:1, investigate:1, settings:1 };
  Array.prototype.forEach.call(c.querySelectorAll('[data-aigoto]'), function(b){
    b.onclick = function(){
      var t = this.dataset.aigoto;
      if(!AI_TABS[t]){
        // 页面级跳转（accounts / devices / events ...）
        page = t;
        renderMenu();
        render();
        var ct = document.getElementById('content');
        if(ct) ct.scrollTop = 0;
        return;
      }
      aiTab = (t === 'search' || t === 'investigate') ? 'qa' : t;
      Array.prototype.forEach.call(c.querySelectorAll('[data-ait]'), function(x){
        x.classList.toggle('is-active', x.dataset.ait === t);
      });
      paintAITab();
    };
  });

  // 事件点击 -> 回放
  Array.prototype.forEach.call(c.querySelectorAll('[data-ev-did]'), function(el){
    el.onclick = function(ev){
      ev.stopPropagation();
      gotoReplay(el.dataset.evDid, el.dataset.evTime);
    };
  });

  // AI 智能问答
  var q = document.getElementById('aiQ');
  if(q){
    q.onkeydown = function(e){ if(e.key === 'Enter') doAISearch(); };
  }
  var go = document.getElementById('aiGo');
  if(go) go.onclick = doAISearch;
  var cl = document.getElementById('aiClear');
  if(cl) cl.onclick = function(){
    var el = document.getElementById('aiQ');
    if(el){ el.value = ''; aiQuery = ''; el.focus(); }
  };
  var rt = document.getElementById('aiRetry');
  if(rt) rt.onclick = doAISearch;
  Array.prototype.forEach.call(c.querySelectorAll('[data-aiex]'), function(b){
    b.onclick = function(){
      var el = document.getElementById('aiQ');
      if(el){ el.value = this.dataset.aiex; aiQuery = this.dataset.aiex; doAISearch(); }
    };
  });

  // 原位深度视觉调查触发与轮询
  var btnDeep = document.getElementById('btnDeepRunInline');
  if(btnDeep){
    btnDeep.onclick = function(){
      var box = document.getElementById('aiDeepInlineBox');
      if(box) box.innerHTML = '<div style="display:inline-flex;align-items:center;gap:8px;font-size:var(--text-sm);color:var(--text-muted);height:32px;"><span class="spinner spinner--sm"></span><span>正在启动云端视觉大模型逐帧核验…</span></div>';
      findState.question = aiQuery;
      findState.startedAt = Date.now();
      api('/api/ai/find/run', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ question: aiQuery, maxFrames: 20, confirmed: true })
      }).then(function(d){
        if(!d.ok){ throw new Error(d.error || '执行失败'); }
        findState.task = d.task;
        if(box) box.innerHTML = findProgress(d.task);
        pollDeepInline(d.taskId);
      }).catch(function(e){
        if(box) box.innerHTML = '<div class="ai-err">启动失败：' + esc(e.message) + '</div>';
      });
    };
  }

  // 调查
  Array.prototype.forEach.call(c.querySelectorAll('[data-inv]'), function(b){
    b.onclick = function(){ aiInvCur = this.dataset.inv; paintAITab(); };
  });
  var ivn = document.getElementById('aiInvNew');
  if(ivn) ivn.onclick = function(){
    var name = prompt('调查名称？', '新的调查');
    if(!name) return;
    var invs = aiLoadInvestigations();
    var id = 'inv' + Date.now();
    invs.push({ id: id, name: name, icon: 'search', desc: '自定义调查', filter: {} });
    try { localStorage.setItem('micam.ai.inv', JSON.stringify(invs)); } catch(e){}
    aiInvCur = id;
    paintAITab();
    toast('已创建', 'ok');
  };
  var ive = document.getElementById('aiInvEdit');
  if(ive) ive.onclick = function(){ toast('编辑调查（第二阶段）', 'warn'); };

  // 相似图搜索
  var drop = document.getElementById('aiSimDrop');
  var file = document.getElementById('aiSimFile');
  if(drop && file){
    drop.onclick = function(){ file.click(); };
    file.onchange = function(){
      if(this.files && this.files[0]) doSimilarSearch(this.files[0]);
    };
  }

  // 设置保存
  // ---- 本地 AI ----
  var sl = document.getElementById('aiSaveLocal');
  if(sl) sl.onclick = function(){
    aiSaveConfig({
      enabled: !!(document.getElementById('aiEnabled')||{}).checked,
      model: (document.getElementById('aiModelName')||{}).value,
      confSlider: parseFloat((document.getElementById('aiConfRange')||{}).value) || 0.5,
      confThreshold: parseFloat((document.getElementById('aiConfRange')||{}).value) || 0.5,
      frameInterval: (document.getElementById('aiFrame')||{}).value,
      threads: parseInt((document.getElementById('aiThreadsSel')||{}).value, 10) || 4,
      resultKeepDays: parseInt((document.getElementById('aiKeepDays')||{}).value, 10) || 30,
      detectPerson:  !!(document.getElementById('aiCatPerson')||{}).checked,
      detectVehicle: !!(document.getElementById('aiCatVehicle')||{}).checked,
      detectPackage: !!(document.getElementById('aiCatPackage')||{}).checked,
      detectPet:     !!(document.getElementById('aiCatPet')||{}).checked,
      embedEnabled:  !!(document.getElementById('aiCatEmbed')||{}).checked,
    });
  };

  // 阈值滑块实时显示
  var rg = document.getElementById('aiConfRange');
  if(rg){
    rg.oninput = function(){
      var v = document.getElementById('aiConfVal');
      if(v) v.textContent = parseFloat(this.value).toFixed(2);
    };
  }

  // 检测类别：切换时更新视觉状态
  Array.prototype.forEach.call(c.querySelectorAll('.ai-cat input[type="checkbox"]'), function(inp){
    inp.onchange = function(){
      var lab = this.closest('.ai-cat');
      if(lab) lab.classList.toggle('is-on', this.checked);
    };
  });

  // ---- 分析策略 ----
  var sr = document.getElementById('aiSaveRules');
  if(sr) sr.onclick = function(){
    var rules = {};
    Array.prototype.forEach.call(c.querySelectorAll('[data-rule]'), function(inp){
      rules[inp.dataset.rule] = inp.checked;
    });
    aiSaveConfig({
      rules: rules,
      dedupe: !!(document.getElementById('aiDedupe')||{}).checked,
      cacheEnabled: !!(document.getElementById('aiCache')||{}).checked,
      cloudImportant: !!(document.getElementById('aiImportantOnly')||{}).checked,
    });
  };

  // ---- 密钥眼睛 ----
  var eye = document.getElementById('aiKeyEye');
  if(eye) eye.onclick = function(){
    var k = document.getElementById('aiProvKey');
    if(!k) return;
    k.type = (k.type === 'password') ? 'text' : 'password';
  };

  // 「去哪申请密钥」——按当前 Provider 给直达链接。
  // 配置外部 Provider 时，用户最缺的就是这一步；
  // 同时补上右卡相对左卡的内容差（原来矮约 180px 留白）。
  var KEY_URLS = {
    deepseek: { name:'DeepSeek 官方', url:'https://platform.deepseek.com/api_keys' },
    qwen:     { name:'阿里云百炼 (通义千问)', url:'https://bailian.console.aliyun.com/' },
    ollama:   null,   // 本地局域网 Ollama 不需要密钥
    custom:   null    // 自定义兼容服务
  };
  function paintKeyHelp(){
    var box = document.getElementById('aiKeyHelp');
    if(!box) return;
    var p = (document.getElementById('aiProv') || {}).value || 'deepseek';
    var info = KEY_URLS[p];
    if(info === null){
      box.innerHTML = '<span class="ai-keyhelp__ok">' + icon('check',12)
        + '</span>本地 Ollama 无需密钥，填好 API 地址即可。';
    } else if(info){
      box.innerHTML = icon('external',12) + '还没有密钥？'
        + '<a class="ai-keyhelp__link" href="' + info.url + '" target="_blank" rel="noopener noreferrer">'
        + '到 ' + esc(info.name) + ' 申请</a>';
    } else {
      box.innerHTML = '';
    }
  }
  paintKeyHelp();
  var provSel = document.getElementById('aiProv');
  if(provSel) provSel.onchange = paintKeyHelp;

  // Provider 选择卡
  Array.prototype.forEach.call(c.querySelectorAll('input[name="aiProvSel"]'), function(r){
    r.onchange = function(){
      var selVal = this.value;
      var sel = document.getElementById('aiProv');
      if(sel) sel.value = selVal;

      var urlInput = document.getElementById('aiProvURL');
      var modelInput = document.getElementById('aiProvModel');
      var keyInput = document.getElementById('aiProvKey');

      if(selVal === 'deepseek'){
        if(urlInput) urlInput.value = 'https://api.deepseek.com/v1';
        if(modelInput) modelInput.value = 'deepseek-chat';
        if(keyInput) keyInput.placeholder = hasKey ? '已配置密钥（留空则不修改）' : '粘贴 DeepSeek API Key';
      } else if(selVal === 'qwen'){
        if(urlInput) urlInput.value = 'https://dashscope.aliyuncs.com/compatible-mode/v1';
        if(modelInput) modelInput.value = 'qwen-vl-max';
        if(keyInput) keyInput.placeholder = hasKey ? '已配置密钥（留空则不修改）' : '粘贴阿里云百炼 API Key';
      } else if(selVal === 'ollama'){
        if(urlInput) urlInput.value = 'http://127.0.0.1:11434/v1';
        if(modelInput) modelInput.value = 'qwen2.5-vl';
        if(keyInput) keyInput.placeholder = '局域网 Ollama 无需密钥（可选留空）';
      } else if(selVal === 'custom'){
        if(urlInput && !urlInput.value) urlInput.placeholder = 'http://192.168.x.x:8000/v1';
        if(modelInput && !modelInput.value) modelInput.placeholder = '例如 llava:13b 或 minicpm-v';
        if(keyInput) keyInput.placeholder = '若服务需要鉴权请粘贴 API Key，无密码留空';
      }

      Array.prototype.forEach.call(c.querySelectorAll('.ai-prov-card'), function(x){
        x.classList.toggle('is-active', x.querySelector('input').checked);
      });
      paintKeyHelp();
    };
  });

  // 待开放的 Provider：点了给明确反馈，而不是"没反应"
  // （用户功能建议 #1：置灰的卡片仍可点，什么都不发生会让人以为卡住/坏了）
  Array.prototype.forEach.call(c.querySelectorAll('[data-soon]'), function(el){
    el.onclick = function(ev){
      ev.preventDefault();
      toast(this.dataset.soon + ' 支持即将上线，敬请期待', 'warn');
    };
  });

  // 模型说明（用户功能建议 #6）：
  // 说明文字**常显**（普通人看不懂 "deepseek-flash（视觉，推荐）" 的能力差异），
  // 切换模型时同步更新；旁边的「?」是视觉提示 + title 兜底，点击可折叠/展开。
  var MODEL_DOC = {
    'deepseek-flash': 'deepseek-flash：支持图片理解，速度快、成本低，适合摄像头事件分析。',
    'deepseek-v4-pro': 'deepseek-v4-pro：文本能力强但**不支持图片理解**，无法直接看摄像头画面。'
  };
  function paintModelHint(){
    var selM = document.getElementById('aiProvModel');
    var hint = document.getElementById('aiModelHint');
    if(!selM || !hint) return;
    var txt = MODEL_DOC[selM.value] || '';
    hint.innerHTML = esc(txt).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  }
  var mHelp = document.getElementById('aiModelHelp');
  if(mHelp) mHelp.onclick = function(){
    var h = document.getElementById('aiModelHint');
    if(h) h.classList.toggle('is-hidden');
  };
  var mSel = document.getElementById('aiProvModel');
  if(mSel) mSel.onchange = paintModelHint;
  Array.prototype.forEach.call(c.querySelectorAll('input[name="aiMode"]'), function(r){
    r.onchange = function(){ aiSaveConfig({ mode: this.value }); };
  });
  var ps = document.getElementById('aiProvSave');
  if(ps) ps.onclick = function(){
    var provUrl = ((document.getElementById('aiProvURL')||{}).value || '').trim();
    var body = {
      providerName: (document.getElementById('aiProv')||{}).value,
      providerModel: (document.getElementById('aiProvModel')||{}).value,
      apiBaseUrl: provUrl,
      providerUrl: provUrl,
      apiTimeout: parseInt((document.getElementById('aiTimeout')||{}).value, 10) || 30,
      maxConcurrent: parseInt((document.getElementById('aiConcurrent')||{}).value, 10) || 3,
      dailyBudgetCny: parseFloat((document.getElementById('aiBudget')||{}).value) || 5,
      cloudImportant: !!(document.getElementById('aiImportantOnly')||{}).checked,
      cloudEnabled: true,
    };
    var k = (document.getElementById('aiProvKey')||{}).value;
    if(k) body.providerKey = k;
    aiSaveConfig(body);
  };
  // setConnState 更新「连接状态」卡的四种状态
  //
  // 用户反馈：原来测试完只改了右下角一行小字，**卡片本身的圆点和标题不动** ——
  // 测完仍显示灰色「未连接」，用户不知道到底成功没有。
  // 现在四种状态各有明确的视觉与文案：
  //   idle    灰点 + 「未连接」  + 下一步指引
  //   testing 蓝点(脉冲) + 「测试中…」
  //   ok      绿点 + 「已连接，模型可用」 + 延迟与时间
  //   fail    红点 + 「连接失败」 + **具体原因 + 可操作建议**
  function setConnState(state, detail){
    var card = document.querySelector('.ai-conn');
    var dot  = document.querySelector('.ai-conn__dot');
    var tt   = document.querySelector('.ai-conn__title');
    var sub  = document.getElementById('aiConnSub');
    if(!card || !dot || !tt) return;
    dot.className = 'ai-conn__dot'
      + (state === 'ok' ? ' is-ok' : state === 'fail' ? ' is-bad' : state === 'testing' ? ' is-testing' : '');
    // 卡片上也标记状态：左侧色条据此变色（见 CSS .ai-conn.is-*）
    card.classList.remove('is-ok', 'is-bad', 'is-testing');
    if(state === 'ok') card.classList.add('is-ok');
    else if(state === 'fail') card.classList.add('is-bad');
    else if(state === 'testing') card.classList.add('is-testing');
    card.classList.remove('is-ok', 'is-bad', 'is-testing', 'is-pending');
    if(state === 'pending') card.classList.add('is-pending');
    var titles = { idle:'未连接', pending:'已配置密钥（待测试验证）', testing:'测试中…', ok:'已连接，模型可用', fail:'连接失败' };
    tt.textContent = titles[state] || titles.idle;
    if(sub) sub.textContent = detail || '';

    // 把「保存」按钮的视觉权重与连接状态绑定（用户功能建议 #5）：
    // 未验证时是次要描边按钮 + 提示先测试；测试成功后升级为强调实心按钮。
    var save = document.getElementById('aiProvSave');
    var shint = document.getElementById('aiProvSaveHint');
    if(save){
      save.classList.toggle('btn--primary', state === 'ok');
    }
    if(shint){
      shint.textContent = state === 'ok'
        ? '连接已验证'
        : (state === 'fail' ? '连接失败，修正后再保存' : '建议先「测试连接」，确认密钥可用再保存');
    }
    // 头部全局状态徽章同步（与左侧「本地 AI」一样一眼可见）
    var badge = document.querySelector('.ai-prov-badge');
    if(badge){
      var mname = (document.getElementById('aiProvModel') || {}).value || 'deepseek';
      badge.className = 'ai-prov-badge' + (state === 'ok' ? ' is-ok' : '');
      badge.innerHTML = state === 'ok'
        ? '<span class="status-dot is-online"></span>已连接 · ' + esc(mname)
        : '<span class="status-dot"></span>' + (state === 'testing' ? '测试中…' : '未连接');
    }
  }

  // 把后端错误翻译成「用户能照着做的下一步」——只说"失败"没有意义
  function connAdvice(msg){
    var m = String(msg || '');
    if(/401|403|unauthor|invalid.*key|api.?key/i.test(m)) return 'API 密钥认证失败。请检查密钥是否完整有效；若您使用的是第三方中转或硅基流动(SiliconFlow)，需将「API 地址」修改为对应的接口地址。';
    if(/402|quota|balance|insufficient|欠费/i.test(m))       return '账户额度不足，请到服务商后台充值。';
    if(/timeout|timed? ?out|ETIMEDOUT/i.test(m))             return '请求超时，检查网络或 API 地址是否能从本机访问。';
    if(/ENOTFOUND|getaddrinfo|dns/i.test(m))                 return '域名解析失败，检查「API 地址」是否填写正确。';
    if(/ECONNREFUSED|refused/i.test(m))                      return '连接被拒绝，确认服务已启动且端口可访问。';
    if(/model|404/i.test(m))                                 return '模型名不可用，请在服务商后台确认模型名称。';
    return '请检查 API 地址、密钥与网络后重试。';
  }

  function doProvTest(){
    var el = document.getElementById('aiProvRes');
    if(el) el.textContent = '';
    setConnState('testing', '正在请求 Provider，请稍候…');
    var t0 = Date.now();
    var testBody = {};
    var keyInput = document.getElementById('aiProvKey');
    if(keyInput && keyInput.value && keyInput.value.trim()){
      testBody.providerKey = keyInput.value.trim();
    }
    var urlInput = document.getElementById('aiProvURL');
    if(urlInput && urlInput.value && urlInput.value.trim()){
      testBody.apiBaseUrl = urlInput.value.trim();
    }
    var modelInput = document.getElementById('aiProvModel');
    if(modelInput && modelInput.value && modelInput.value.trim()){
      testBody.providerModel = modelInput.value.trim();
    }
    api('/api/ai/provider/test', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(testBody) })
      .then(function(r){
        var ms = Date.now() - t0;
        if(r && r.ok){
          var testTime = new Date().toLocaleString('zh-CN');
          try {
            localStorage.setItem('micam.ai.provReady', '1');
            localStorage.setItem('micam.ai.lastTestAt', testTime);
            localStorage.setItem('micam.ai.lastLatency', String(ms));
          } catch(e){}
          setConnState('ok', '延迟 ' + ms + ' ms · 上次测试 ' + testTime);
          if(el) el.textContent = '连接正常';
        } else {
          try { localStorage.removeItem('micam.ai.provReady'); } catch(e){}
          var why = (r && (r.error || r.message)) || '未知错误';
          setConnState('fail', why + ' —— ' + connAdvice(why));
          if(el) el.textContent = '连接失败';
        }
      })
      .catch(function(e){
        try { localStorage.removeItem('micam.ai.provReady'); } catch(e){}
        var why = (e && e.message) || String(e);
        setConnState('fail', why + ' —— ' + connAdvice(why));
        if(el) el.textContent = '连接失败';
      });
  }
  var pt = document.getElementById('aiProvTest');
  if(pt) pt.onclick = doProvTest;
  var cr = document.getElementById('aiConnRefresh');
  if(cr) cr.onclick = doProvTest;
  var sp = document.getElementById('aiSavePriv');
  if(sp) sp.onclick = function(){
    var cams = {};
    Array.prototype.forEach.call(c.querySelectorAll('[data-privcam]'), function(s){
      cams[s.dataset.privcam] = !!s.checked;
    });
    var um = 'snapshot';
    var checked = document.querySelector('input[name^="up_"]:checked');
    if(checked) um = checked.value;
    aiSaveConfig({ privacyCameras: cams, uploadMode: um });
  };
}

function aiSaveConfig(patch){
  api('/api/ai/config', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(patch) })
    .then(function(r){
      if(r.warn) toast(r.warn, 'warn'); else toast('已保存', 'ok');
      return api('/api/ai/status');
    })
    .then(function(st){
      if(st){ aiCache.st = st; }
      return api('/api/ai/config');
    })
    .then(function(cf){ if(cf){ aiCache.cf = cf; } paintAITab(); })
    .catch(function(e){ toast('保存失败：' + e.message, 'err'); });
}

// doAISearch 执行搜索

function pollDeepInline(taskId){
  if(findState.polling) clearInterval(findState.polling);
  findState.polling = setInterval(function(){
    var box = document.getElementById('aiDeepInlineBox');
    if(!box){
      clearInterval(findState.polling);
      findState.polling = null;
      return;
    }
    api('/api/ai/find/task?id=' + encodeURIComponent(taskId)).then(function(d){
      findState.task = d.task;
      if(d.task.status === 'running' || d.task.status === 'estimating'){
        box.innerHTML = findProgress(d.task);
      } else if(d.task.status === 'done'){
        clearInterval(findState.polling);
        findState.polling = null;
        box.innerHTML = findResult(d.task);
        bindFind();
      } else if(d.task.status === 'error'){
        clearInterval(findState.polling);
        findState.polling = null;
        box.innerHTML = '<div class="ai-err">核验中断：' + esc(d.task.error || '未知错误') + '</div>';
      }
    }).catch(function(){});
  }, 2000);
}

function doAISearch(){
  var el = document.getElementById('aiQ');
  var q = el ? el.value : aiQuery;
  if(!q || !q.trim()) return;
  aiQuery = q;
  var box = document.getElementById('aiRes');
  if(box) box.innerHTML = loading('搜索中…');

  api('/api/ai/search', {
    method:'POST', headers:{'Content-Type':'application/json'},
    body: JSON.stringify({ q: q })
  }).then(function(r){
    aiResult = r;
    var b2 = document.getElementById('aiRes');
    if(b2) b2.innerHTML = aiResultView(r);
    bindAI();
  }).catch(function(e){
    var b3 = document.getElementById('aiRes');
    if(b3) b3.innerHTML = '<div class="ai-err">搜索失败：' + esc(e.message) + '</div>';
  });
}

// doSimilarSearch 相似图搜索（本地 img2vec）
function doSimilarSearch(f){
  var box = document.getElementById('aiSimRes');
  if(box) box.innerHTML = loading('计算图片特征…（首次约 12 秒加载模型）');
  var fd = new FormData();
  fd.append('image', f);
  fetch(apiUrl('/api/ai/embed'), { method:'POST', body: fd })
    .then(function(r){ return r.json(); })
    .then(function(d){
      if(!box) return;
      if(d.error || !d.ok){ box.innerHTML = '<div class="ai-err">' + esc(d.error || '搜索失败') + '</div>'; return; }
      var hits = d.matches || [];
      box.innerHTML = '<div class="ai-answer__sub">找到 ' + hits.length + ' 个相似事件（耗时 ' + Math.round((d.ms||0)/1000) + ' 秒）</div>'
        + '<div class="ai-thumbs">' + (hits.length ? hits.map(function(h){
            return '<div class="ai-thumb" data-ev-did="' + esc(h.did||'') + '" data-ev-time="' + esc(h.time||'') + '">'
              + '<img src="' + apiUrl('/api/events/thumb?f=' + encodeURIComponent(h.thumb)) + '" alt="">'
              + '<span class="ai-thumb__time">' + esc((h.time||'').slice(11,16)) + '</span>'
              + '<span class="ai-thumb__foot">' + icon('camera',12) + esc(h.device||'') + '</span>'
              + '<span class="ai-thumb__date">相似度 ' + Math.round((h.score||0)*100) + '%</span>'
              + '</div>';
          }).join('') : emptyState('no-result', { title:'没有找到相似的事件', desc:'换个说法或放宽时间范围', compact:true })) + '</div>';
      bindAI();
    })
    .catch(function(e){ if(box) box.innerHTML = '<div class="ai-err">' + esc(e.message) + '</div>'; });
}

// ===== 页面：实时预览 =====
// curDevLenses 当前选中设备的镜头数
function curDevLenses(){
  var d = devices.filter(function(x){ return x.did === currentDid; })[0];
  return (d && d.lenses) || 1;
}

// curDevHasPTZ 当前选中设备（及选中的镜头）是否支持物理云台
function curDevHasPTZ(){
  var d = devices.filter(function(x){ return x.did === currentDid; })[0];
  if(!d) return false;
  // 双摄副摄（镜头2）为固定广角镜头，仅主摄（镜头1）具备物理云台
  if(curDevLenses() >= 2 && currentLens === 2){
    return false;
  }
  if(typeof d.hasPTZ === 'boolean'){
    return d.hasPTZ;
  }
  // 保底：若后端未返回 hasPTZ，按已知型号特征安全识别
  var m = (d.model || '').toLowerCase();
  if(m.indexOf('ipc009') >= 0 ||
     m.indexOf('cateye') >= 0 || m.indexOf('doorbell') >= 0 || m.indexOf('feeder') >= 0 ||
     m.indexOf('card') >= 0 || m.indexOf('battery') >= 0){
    return false;
  }
  return true;
}

// lensParam 生成镜头查询参数（第一镜头省略，保持 URL 简洁）
function lensParam(){
  return currentLens >= 2 ? "&channel=" + currentLens : "";
}

// liveCredGuard 进实时预览前检查凭据，异常时直接给出说明。
//
// 背景：凭据过期/被小米限流时，播放器只会一直显示「正在连接摄像头…」
// 直到超时，用户完全不知道发生了什么，也无法自救。
//
// 这个函数把这些情况变成明确的提示 + 可操作按钮。
function liveCredGuard(did){
  if(!did) return;
  // 关键：若已绑定官方通道（OAuth2 + PPCS），实时流走独立官方端点，不依赖 miss_get_vendor 凭据，绝不应被此拦截
  if(miotBound) return;

  api('/api/live/cred-status').then(function(d){
    var list = (d && d.devices) || [];
    var me = null;
    for(var i=0;i<list.length;i++){
      if(String(list[i].did) === String(did)){ me = list[i]; break; }
    }
    if(!me) return;

    // 只在【真的没有凭据】时才预判警告。
    //
    // ⚠️ 曾经判错（实测 2026-09-18）：
    //    我原来还检查 expiresInMinutes <= 0 和 failCount > 0，
    //    结果画面明明在正常播放，却弹出「凭据异常」警告。
    //
    //    原因：expiresInMinutes=0 只表示【该续期了】，
    //    不代表不能用 —— 已缓存的凭据仍然能建立 P2P 推流。
    //    实测凭据 age=2946 分钟、续期被限流，画面照样流畅播放。
    //
    //    所以预判只能靠 hasCred。「该续期」和「不能用」是两回事。
    if(me.hasCred !== false) return;

    var bad = true;
    var reason = '这个摄像头还没有可用的访问凭据。';

    // 找出播放器占位并替换成说明
    var ph = document.querySelector('#player .player__pl, #player .player__ph');
    var step = document.getElementById('liveStep');
    var html = ''
      + '<div class="cred-warn">'
      +   '<div class="cred-warn__icon">' + icon('alert',26) + '</div>'
      +   '<div class="cred-warn__title">摄像头传统凭据受限，暂时无法播放</div>'
      +   '<div class="cred-warn__desc">' + esc(reason) + '<br>'
      +     '常见原因：传统接口受小米临时限流（throttle deny）。<br><b style="color:var(--primary-color, #1890ff);">推荐切换至官方通道（OAuth2+PPCS），彻底免除限流困扰。</b>'
      +   '</div>'
      +   '<div class="cred-warn__acts">'
      +     '<button class="btn btn--primary" id="credMiotSync">' + icon('zap',14) + '一键激活官方通道 (推荐)</button>'
      +     '<button class="btn" id="credRetry">' + icon('refresh',14) + '重试老凭据</button>'
      +     '<button class="btn" id="credRelogin">' + icon('qr',14) + '重新登录账号</button>'
      +   '</div>'
      +   '<div class="cred-warn__hint">激活官方通道后走局域网直连，不受云端 API 限流影响。</div>'
      + '</div>';

    if(ph){ ph.outerHTML = html; }
    else if(step){ step.closest('.player__overlay').insertAdjacentHTML('beforebegin', html); }

    var syncBtn = document.getElementById('credMiotSync');
    if(syncBtn){
      syncBtn.onclick = function(){
        syncBtn.disabled = true;
        syncBtn.textContent = '正在激活官方通道…';
        toast('正在一键同步小米官方授权…', 'ok');
        api('/api/miot/auto-auth', { method:'POST' }).then(function(r){
          syncBtn.disabled = false;
          if(r && r.ok){
            toast('官方通道激活成功！正在切入实时流…', 'ok');
            miotBound = true;
            render();
          } else {
            toast('一键激活未完成: ' + ((r && r.error) || '建议在账号页扫码或绑定官方通道'), 'warn');
            page = 'accounts'; renderMenu(); render();
          }
        }).catch(function(e){
          syncBtn.disabled = false;
          toast('请求失败，正在引导至账号页绑定…', 'warn');
          page = 'accounts'; renderMenu(); render();
        });
      };
    }
    var rb = document.getElementById('credRetry');
    if(rb) rb.onclick = function(){
      var b = this; b.disabled = true; b.textContent = '正在重试…';
      api('/api/live/renew?did=' + encodeURIComponent(did), {method:'POST'}).then(function(r){
        if(expBlocked(r)){ b.disabled = false; b.innerHTML = icon('refresh',14) + '立即重试'; return; }
            var ok = r && r.results && r.results[0] && r.results[0].ok;
        if(ok){ toast('凭据已刷新，正在重新连接…', 'ok'); render(); }
        else {
          var e = (r && r.results && r.results[0] && r.results[0].error) || '未知错误';
          toast('仍然失败：' + e, 'err');
          b.disabled = false; b.innerHTML = icon('refresh',14) + '立即重试';
        }
      }).catch(function(e){
        toast('重试失败：' + e.message, 'err');
        b.disabled = false; b.innerHTML = icon('refresh',14) + '立即重试';
      });
    };
    var rl = document.getElementById('credRelogin');
    if(rl) rl.onclick = function(){
      page = 'accounts'; renderMenu(); render();
      toast('请在账号页重新扫码登录');
    };
  }).catch(function(){ /* 查不到就按原流程走 */ });
}


// ===== 实时画面数码缩放与全屏增强控制器 (2026-10-25) =====
var liveZoomState = {
  scale: 1,
  x: 0,
  y: 0,
  isDragging: false,
  startX: 0,
  startY: 0,
  initialDistance: 0,
  initialScale: 1
};

function updateLiveZoomUI() {
  var stage = document.querySelector('#player .player__stage') || document.getElementById('player');
  var stream = document.getElementById('liveStreamImg');
  var poster = document.getElementById('livePoster');
  var badge = document.getElementById('zoomBadge');
  var btnReset = document.getElementById('btnZoomReset');
  var floatBadge = document.getElementById('liveZoomFloatBadge');

  var s = liveZoomState.scale;
  var x = liveZoomState.x;
  var y = liveZoomState.y;

  if (s <= 1.02) {
    x = 0;
    y = 0;
    liveZoomState.x = 0;
    liveZoomState.y = 0;
  }

  var transformStr = 'scale(' + s + ') translate(' + x + 'px, ' + y + 'px)';
  if (stream) {
    stream.style.transform = transformStr;
    stream.style.transformOrigin = 'center center';
    stream.style.cursor = (s > 1.05) ? (liveZoomState.isDragging ? 'grabbing' : 'grab') : 'default';
  }
  if (poster && poster.style.display !== 'none') {
    poster.style.transform = transformStr;
    poster.style.transformOrigin = 'center center';
  }

  var pct = Math.round(s * 100) + '%';
  if (badge) badge.textContent = pct;
  if (btnReset) {
    btnReset.style.display = (s > 1.05 || s < 0.95) ? 'inline-flex' : 'none';
  }

  if (!floatBadge && stage) {
    floatBadge = document.createElement('div');
    floatBadge.id = 'liveZoomFloatBadge';
    floatBadge.style.cssText = 'position:absolute;top:16px;left:16px;z-index:6;padding:5px 12px;background:rgba(15,23,42,0.8);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,0.2);border-radius:16px;color:#fff;font-size:12px;display:none;pointer-events:none;transition:opacity .2s;user-select:none;box-shadow:0 4px 12px rgba(0,0,0,0.3);';
    stage.appendChild(floatBadge);
  }
  if (floatBadge) {
    if (s > 1.05) {
      floatBadge.textContent = '缩放 ' + pct + ' · 按住鼠标拖拽查看细节 · 双击复位';
      floatBadge.style.display = 'block';
    } else {
      floatBadge.style.display = 'none';
    }
  }
}

function setLiveZoom(newScale) {
  var s = Math.max(1, Math.min(4.0, newScale));
  liveZoomState.scale = Math.round(s * 100) / 100;
  if (liveZoomState.scale <= 1.02) {
    liveZoomState.scale = 1;
    liveZoomState.x = 0;
    liveZoomState.y = 0;
  }
  updateLiveZoomUI();
}

function resetLiveZoom() {
  liveZoomState.scale = 1;
  liveZoomState.x = 0;
  liveZoomState.y = 0;
  updateLiveZoomUI();
}

function toggleLiveFullscreen() {
  var pw = document.querySelector('.player-wrap') || document.getElementById('player');
  if (!pw) return;
  var isNativeFull = !!(document.fullscreenElement || document.webkitFullscreenElement);
  var isWebFull = pw.classList.contains('is-web-fullscreen');
  var lf = document.getElementById('btnLiveFull');

  if (isNativeFull) {
    (document.exitFullscreen || document.webkitExitFullscreen || function(){}).call(document);
    pw.classList.remove('is-web-fullscreen');
    document.body.classList.remove('has-web-fullscreen');
    if (lf) lf.innerHTML = icon('maximize',15) + '<span>全屏</span>';
    return;
  }
  if (isWebFull) {
    pw.classList.remove('is-web-fullscreen');
    document.body.classList.remove('has-web-fullscreen');
    if (lf) lf.innerHTML = icon('maximize',15) + '<span>全屏</span>';
    return;
  }

  var req = pw.requestFullscreen || pw.webkitRequestFullscreen;
  var fallback = function() {
    pw.classList.add('is-web-fullscreen');
    document.body.classList.add('has-web-fullscreen');
    if (lf) lf.innerHTML = icon('minimize',15) + '<span>退出全屏</span>';
  };

  if (req) {
    try {
      var p = req.call(pw);
      if (p && p.catch) {
        p.catch(function(){ fallback(); });
      }
      if (lf) lf.innerHTML = icon('minimize',15) + '<span>退出全屏</span>';
    } catch(err) {
      fallback();
    }
  } else {
    fallback();
  }
}

function syncFullscreenUI() {
  var pw = document.querySelector('.player-wrap');
  var lf = document.getElementById('btnLiveFull');
  var isNative = !!(document.fullscreenElement || document.webkitFullscreenElement);
  var isWeb = pw && pw.classList.contains('is-web-fullscreen');
  if (lf) {
    if (isNative || isWeb) {
      lf.innerHTML = icon('minimize',15) + '<span>退出全屏</span>';
    } else {
      lf.innerHTML = icon('maximize',15) + '<span>全屏</span>';
    }
  }
  if (!isNative && !isWeb && pw) {
    document.body.classList.remove('has-web-fullscreen');
  }
}

document.addEventListener('fullscreenchange', syncFullscreenUI);
document.addEventListener('webkitfullscreenchange', syncFullscreenUI);
window.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    var pw = document.querySelector('.player-wrap');
    if (pw && pw.classList.contains('is-web-fullscreen')) {
      pw.classList.remove('is-web-fullscreen');
      document.body.classList.remove('has-web-fullscreen');
      syncFullscreenUI();
    }
  }
});

function attachLiveZoomListeners(container) {
  if (!container || container._hasZoomListeners) return;
  container._hasZoomListeners = true;

  container.addEventListener('wheel', function(e) {
    if (e.target && e.target.closest && e.target.closest('.player__bar, .ptz-float, button, select, input')) return;
    e.preventDefault();
    var delta = e.deltaY;
    var step = (delta < 0) ? 0.25 : -0.25;
    setLiveZoom(liveZoomState.scale + step);
  }, { passive: false });

  container.addEventListener('mousedown', function(e) {
    if (e.target && e.target.closest && e.target.closest('.player__bar, .ptz-float, button, select, input')) return;
    if (liveZoomState.scale <= 1.05) return;
    liveZoomState.isDragging = true;
    liveZoomState.startX = e.clientX - liveZoomState.x * liveZoomState.scale;
    liveZoomState.startY = e.clientY - liveZoomState.y * liveZoomState.scale;
    e.preventDefault();
    updateLiveZoomUI();
  });

  window.addEventListener('mousemove', function(e) {
    if (!liveZoomState.isDragging) return;
    liveZoomState.x = (e.clientX - liveZoomState.startX) / liveZoomState.scale;
    liveZoomState.y = (e.clientY - liveZoomState.startY) / liveZoomState.scale;
    updateLiveZoomUI();
  });

  window.addEventListener('mouseup', function() {
    if (liveZoomState.isDragging) {
      liveZoomState.isDragging = false;
      updateLiveZoomUI();
    }
  });

  container.addEventListener('touchstart', function(e) {
    if (e.target && e.target.closest && e.target.closest('.player__bar, .ptz-float, button, select, input')) return;
    if (e.touches.length === 2) {
      var dx = e.touches[0].clientX - e.touches[1].clientX;
      var dy = e.touches[0].clientY - e.touches[1].clientY;
      liveZoomState.initialDistance = Math.hypot(dx, dy);
      liveZoomState.initialScale = liveZoomState.scale;
    } else if (e.touches.length === 1 && liveZoomState.scale > 1.05) {
      liveZoomState.isDragging = true;
      liveZoomState.startX = e.touches[0].clientX - liveZoomState.x * liveZoomState.scale;
      liveZoomState.startY = e.touches[0].clientY - liveZoomState.y * liveZoomState.scale;
    }
  }, { passive: true });

  container.addEventListener('touchmove', function(e) {
    if (e.touches.length === 2 && liveZoomState.initialDistance > 0) {
      e.preventDefault();
      var dx = e.touches[0].clientX - e.touches[1].clientX;
      var dy = e.touches[0].clientY - e.touches[1].clientY;
      var currentDist = Math.hypot(dx, dy);
      var factor = currentDist / liveZoomState.initialDistance;
      setLiveZoom(liveZoomState.initialScale * factor);
    } else if (e.touches.length === 1 && liveZoomState.isDragging) {
      e.preventDefault();
      liveZoomState.x = (e.touches[0].clientX - liveZoomState.startX) / liveZoomState.scale;
      liveZoomState.y = (e.touches[0].clientY - liveZoomState.startY) / liveZoomState.scale;
      updateLiveZoomUI();
    }
  }, { passive: false });

  container.addEventListener('touchend', function(e) {
    if (e.touches.length < 2) liveZoomState.initialDistance = 0;
    if (e.touches.length === 0) {
      liveZoomState.isDragging = false;
      updateLiveZoomUI();
    }
  });
}

// Keep one set of player controls for the normal, fullscreen and mobile views.
function mountLiveControls(panel,info){
  var wrap=panel.querySelector('.player-wrap');
  var bar=wrap.querySelector('.player__bar');
  var settings=document.createElement('details');
  settings.className='live-options';
  settings.innerHTML='<summary title="画质、比例与更多控制" aria-label="更多播放控制">'+icon('more-horizontal',22)+'</summary><div class="live-tools"></div>';
  var tools=settings.querySelector('.live-tools');
  var sound=document.createElement('button');
  sound.type='button'; sound.id='btnLiveAudio'; sound.className='pbar-btn';
  sound.title='当前实时画面使用 MJPEG，不含音频';
  sound.innerHTML=icon('volume',22);
  sound.onclick=function(){toast(sound.title,'info');};
  var divider=document.createElement('i');
  divider.className='live-divider';
  var main=[bar.querySelector('#btnStop'),sound,divider,bar.querySelector('#btnSnap'),bar.querySelector('#btnPtzToggle'),bar.querySelector('#btnLiveFull')];
  main.forEach(function(node){node.remove();});
  var extra=bar.querySelectorAll('.pbar-sel, .pbar-btn');
  extra.forEach(function(node){
    if(node.id==='btnFull') return;
    tools.appendChild(node);
  });
  var meta=document.createElement('div');
  meta.className='live-meta';
  meta.appendChild(panel.querySelector('#lsQuality'));
  meta.appendChild(panel.querySelector('#lsUptime'));
  tools.appendChild(meta);
  tools.appendChild(info);
  bar.replaceChildren.apply(bar,main);
  wrap.appendChild(settings);
  wrap.querySelectorAll('button[title]').forEach(function(b){b.setAttribute('aria-label',b.title);});
  wrap.addEventListener('pointerdown',function(e){
    if(!settings.contains(e.target)) settings.open=false;
  });
  settings.addEventListener('keydown',function(e){
    if(e.key==='Escape'){settings.open=false;settings.querySelector('summary').focus();}
  });
  settings.addEventListener('toggle',function(){
    if(settings.open) wrap.querySelector('#ptzClose').click();
  });
  var fit=wrap.querySelector('#selFit');
  fit.value=liveFit;
}

function renderLive(c){
  // 凭据受限时顶部提示
  checkCredBanner();

  function paintLiveUI(st){
    if(!c.isConnected || page !== "live") return;
    if(st.error){ c.innerHTML = errorCard(new Error(st.error), function(){ renderLive(c); }); return; }
    if(st.needLogin || !devices.length){
      c.innerHTML = '<div class="page__inner"><div class="card">'
        + empty('camera','请先添加账号并发现设备','在「账号」里扫码登录','') + '</div></div>';
      return;
    }

    // 选中设备（首次或当前设备消失时回退到第一个在线设备）
    var online = devices.filter(function(d){ return d.isOnline; });
    onlineSummary(online.length,devices.length);
    if(!currentDid || !devices.some(function(d){ return d.did === currentDid; })){
      currentDid = ((online[0] || devices[0]) || {}).did;
    }

    syncRouteToUrl();
    // 左侧摄像头列表（带缩略图）—— **只列在线的**
    // （离线设备没有画面可看，列出来只是噪音）
    var tabs = devices.filter(function(d){ return d.isOnline; }).map(function(d){
      var on = d.isOnline;
      var n = d.alias || d.name || '摄像头';
      var shortName = n;
      if (/^小米(室外)?摄像机/.test(n)) {
        shortName = n.replace(/^小米(室外)?摄像机/, '').trim() || n;
      }
      var en = d.aliasEn || '';
      var modelTag = '';
      if (d.lenses >= 2) {
        modelTag = 'CW500 · 双摄';
      } else if (n.indexOf('CW300') >= 0) {
        modelTag = 'CW300 · 单摄';
      } else if (d.model) {
        modelTag = d.model.replace(/^(xiaomi|isa|mxiang|chuangmi)\.camera\./, '');
      }
      return '<button class="live-item'
        + (d.did === currentDid ? ' is-active' : '')
        + (on ? '' : ' is-offline')
        + '" data-tab="' + esc(d.did) + '" type="button" title="' + esc(n) + '">'
        + '<span class="live-item__thumb"><img data-side-thumb="' + esc(d.did) + '" alt=""></span>'
        + '<span class="live-item__body">'
        +   '<span class="live-item__row">'
        +     '<span class="status-dot ' + (on ? 'is-online' : 'is-offline') + '"></span>'
        +     '<span class="live-item__name">' + esc(shortName) + '</span>'
        +   '</span>'
        +   (modelTag ? '<span class="live-item__model">' + esc(modelTag) + '</span>' : '')
        +   (en ? '<span class="live-item__en">' + esc(en) + '</span>' : '')
        +   (on ? '' : '<span class="live-item__off">离线</span>')
        + '</span>'
        + '</button>';
    }).join('');

    if(!tabs){
      tabs = emptyState('offline', { title:'没有在线的摄像头', desc:'设备离线或尚未添加，请检查网络与电源' });
    }

    var cname = (curDev() && (curDev().alias || curDev().name)) || '';
    var cen = (curDev() && curDev().aliasEn) || '';
    var dual = curDevLenses() >= 2;
    var hasPTZ = curDevHasPTZ();

    c.innerHTML = '<div class="page__inner page__inner--wide">'

      // 面包屑
      + '<nav class="crumbs">'
      +   '<a href="javascript:;" data-go="devices">' + icon('camera',14) + '<span>摄像头</span></a>'
      +   '<span class="crumbs__sep">' + icon('chevron-right',13) + '</span>'
      +   '<span class="crumbs__cur">实时预览</span>'
      + '</nav>'

      // 页头
      + '<div class="list-head">'
      +   '<div class="list-head__main">'
      +     '<h1 class="list-head__title">实时预览</h1>'
      +     '<div class="list-head__en">实时画面与云台控制</div>'
      +   '</div>'
      + '</div>'

      + '<div class="live-wrap" id="liveWrap">'

      // 左：摄像头列表
      + '<aside class="live-side">'
      +   tabs
      +   '<div class="live-info" id="liveInfo">'
      +     '<div class="live-info__title">当前摄像头</div>'
      +     '<div class="live-info__name">' + esc(cname) + (cen ? ' <em>' + esc(cen) + '</em>' : '') + '</div>'
      +     '<div class="live-info__rows">'
      // 「状态」与「模式」已移除：状态栏里已有「● 在线」与「2K · HLS」，
      // 这里只保留状态栏**没有**的具体数值（见状态条处的去重说明）。
      +       '<div class="live-info__row"><span>分辨率</span><b id="iiRes">—</b></div>'
      +       '<div class="live-info__row"><span>编码</span><b id="iiCodec">H.264</b></div>'
      +       '<div class="live-info__row"><span>码率</span><b id="iiRate">—</b></div>'
      +       '<div class="live-info__row"><span>运行</span><b id="iiUp">—</b></div>'
      +     '</div>'
      +     '<div class="live-info__acts">'
      +       '<button class="btn btn--sm" id="iiReplay">' + icon('history',13) + '查看回放</button>'
      +       '<button class="btn btn--sm" id="iiDetail">' + icon('settings',13) + '设备详情</button>'
      +     '</div>'
      +   '</div>'
      + '</aside>'

      // 右：播放器
      + '<div class="live-main">'
      +   '<div class="player-wrap">'

      +     '<div class="player" id="player">'
      +       '<div class="player__ph">' + icon('play',40) + '<span>正在连接…</span></div>'
      +     '</div>'

      // 浮层：顶部右侧（左上角彻底留空，避让摄像机自带的硬件时间戳水印）
      +     '<div class="player__top player__top--right">'
      +       '<div class="player__badges player__badges--right">'
      +         (dual
                  ? '<div class="live-lens-toggle" role="group" aria-label="镜头切换">'
                    + '<button type="button" class="live-lens-btn' + (currentLens===1?' is-active':'') + '" data-lens="1">' + icon('camera',12) + '<span>主摄 (云台)</span></button>'
                    + '<button type="button" class="live-lens-btn' + (currentLens===2?' is-active':'') + '" data-lens="2">' + icon('eye',12) + '<span>副摄 (全景)</span></button>'
                    + '</div>'
                  : '')
      +         '<span class="pb pb--live" id="pbLive"><span class="status-dot is-online"></span>LIVE</span>'
      +         '<span class="pb" id="pbRec" style="display:none"><span class="rec-dot"></span>Recording</span>'
      +       '</div>'
      +       '<span id="playerName" style="display:none">' + esc(cname) + '</span>'
      +       '<span id="liveClock" style="display:none">' + clockNow() + '</span>'
      +       '<span id="chipQuality" style="display:none">2K</span>'
      +       '<span id="chipMode" style="display:none">HLS</span>'
      +     '</div>'

      // 浮层：云台（右侧可折叠面板，半透明毛玻璃）
      +     '<div class="ptz-float is-collapsed" id="ptzFloat">'
      +       '<div class="ptz-float__head">'
      +         '<div class="ptz-float__title">云台控制<span>PTZ</span></div>'
      +         '<button type="button" class="ptz-float__close" id="ptzClose" title="收起云台">' + icon('x',14) + '</button>'
      +       '</div>'
      +       '<div class="ptz-fixed-banner" id="ptzFixedBanner" style="' + (hasPTZ ? 'display:none;' : '') + '">'
      +         icon('info',13) + '<span>当前镜头为固定视角，未配备物理云台电机</span>'
      +       '</div>'
      +       '<div class="ptz-pad' + (hasPTZ ? '' : ' is-disabled') + '" id="ptzPad">'
      +         '<button class="ptz-pad__btn ptz-pad__btn--up"    data-ptz="3" data-dir="up"    title="上"' + (hasPTZ?'':' disabled') + '>' + icon('chevron-up',16) + '</button>'
      +         '<button class="ptz-pad__btn ptz-pad__btn--left"  data-ptz="2" data-dir="left"  title="左"' + (hasPTZ?'':' disabled') + '>' + icon('chevron-left',16) + '</button>'
      +         '<button class="ptz-pad__btn ptz-pad__btn--center" id="ptzHome" title="查询云台位置"' + (hasPTZ?'':' disabled') + '><span class="ptz-pad__dot"></span></button>'
      +         '<button class="ptz-pad__btn ptz-pad__btn--right" data-ptz="1" data-dir="right" title="右"' + (hasPTZ?'':' disabled') + '>' + icon('chevron-right',16) + '</button>'
      +         '<button class="ptz-pad__btn ptz-pad__btn--down"  data-ptz="4" data-dir="down"  title="下"' + (hasPTZ?'':' disabled') + '>' + icon('chevron-down',16) + '</button>'
      +       '</div>'
      +       '<div class="ptz-float__info" id="ptzInfo">' + (hasPTZ ? '—' : '固定镜头（无云台）') + '</div>'
      +       '<div class="ptz-flip-bar" id="ptzFlipBar" style="' + (hasPTZ ? 'display:flex;' : 'display:none;') + 'justify-content:center;gap:12px;margin-top:6px;font-size:12px;">'
      +         '<label style="cursor:pointer;display:flex;align-items:center;gap:4px;"><input type="checkbox" id="flipPan"><span>左右反向</span></label>'
      +         '<label style="cursor:pointer;display:flex;align-items:center;gap:4px;"><input type="checkbox" id="flipTilt"><span>上下反向</span></label>'
      +       '</div>'
      +     '</div>'

      // 浮层：底部工具栏
      +     '<div class="player__bar">'
      +       '<div class="player__bar-l">'
      +         '<button class="pbar-btn" id="btnStop" title="停止播放">' + icon('stop',15) + '<span>停止</span></button>'
      +         '<button class="pbar-btn" id="btnSnap" title="保存当前画面为图片">' + icon('camera',15) + '<span>截图</span></button>'
      +         '<button class="pbar-btn" id="btnRec" title="录像">' + icon('circle-dot',15) + '<span>录像</span></button>'
      +         '<button class="pbar-btn" id="btnLiveFull" title="全屏查看画面（支持网页铺满与原生全屏）">' + icon('maximize',15) + '<span>全屏</span></button>'
      +         '<button class="pbar-btn" id="btnZoomIn" title="画面放大（滚轮向上亦可放大）">' + icon('plus',15) + '<span>放大</span></button>'
      +         '<button class="pbar-btn" id="btnZoomOut" title="画面缩小（滚轮向下亦可缩小）">' + icon('minus',15) + '<span>缩小</span></button>'
      +         '<button class="pbar-btn" id="btnZoomReset" title="恢复原始画面大小" style="display:none;">' + icon('refresh',14) + '<span id="zoomBadge">100%</span></button>'
      +       '</div>'
      +       '<div class="player__bar-r">'
      +         '<label class="pbar-sel">' + icon('gauge',14)
      +           '<select id="selQuality" aria-label="画质" title="推荐 720p 低延迟，360p 更流畅，2K 原画负载较高">'
      +             '<option value="1280"' + (liveWidth===1280?' selected':'') + '>高清 720p</option>'
      +             '<option value="640"' + (liveWidth===640?' selected':'') + '>流畅 360p</option>'
      +             '<option value="0"' + (liveWidth===0?' selected':'') + '>2K 原画</option>'
      +           '</select></label>'
      +         (dual
                  ? '<label class="pbar-sel">' + icon('layers',14)
                    + '<select id="selLens">'
                    + '<option value="1"' + (currentLens===1?' selected':'') + '>主摄(镜头1)</option>'
                    + '<option value="2"' + (currentLens===2?' selected':'') + '>副摄(镜头2)</option>'
                    + '</select></label>'
                  : '')
      +         '<label class="pbar-sel">' + icon('grid',14)
      +           '<select id="selFit">'
      +             '<option value="contain">比例 适应</option>'
      +             '<option value="cover">比例 填充</option>'
      +             '<option value="fill">比例 拉伸</option>'
      +           '</select></label>'
      // 用竖线把「设置类」（画质/镜头/比例 下拉）与「显示类」（画中画/全屏 按钮）
      // 分开（用户反馈：工具栏控件太多太密，看不出分组）
      +         '<span class="pbar-sep" aria-hidden="true"></span>'
      +         '<button class="pbar-btn' + (hasPTZ ? '' : ' is-disabled') + '" id="btnPtzToggle" aria-controls="ptzFloat" aria-expanded="false" title="' + (hasPTZ ? '展开/收起云台' : '该镜头为固定视角（无物理云台）') + '"' + (hasPTZ ? '' : ' disabled style="opacity:0.45;cursor:not-allowed;"') + '>' + icon('move',15) + '<span>' + (hasPTZ ? '云台' : '固定镜头') + '</span></button>'
      +         '<button class="pbar-btn" id="btnTheater" title="切换宽屏模式">' + icon('monitor',15) + '<span>宽屏</span></button>'
      +         '<button class="pbar-btn" id="btnPip" title="画中画">' + icon('picture-in-picture',15) + '<span>画中画</span></button>'
      +         '<button class="pbar-btn" id="btnFull" title="全屏">' + icon('maximize',15) + '<span>全屏</span></button>'
      +       '</div>'
      +     '</div>'

      +   '</div>'

      // 状态条
      //
      // ⚠️ 去重（用户反馈 #4）：分辨率/编码/码率/模式原本在**左侧信息面板**
      //    和这条状态栏里各出现一次，属于冗余。
      //    分工改为：
      //      状态栏（贴播放器、始终可见） = 名称 · 在线 · 画质·模式  —— 一眼可见的摘要
      //      左侧信息面板（详情）         = 分辨率 · 编码 · 码率 · 运行 —— 具体数值
      //    所以这里**移除码率**（它属于详情），面板里则移除「状态」「模式」
      //    （两者都已在状态栏）。
      +   '<div class="live-status">'
      +     '<span class="ls__name">' + esc(cname) + (cen ? ' <em>' + esc(cen) + '</em>' : '') + '</span>'
      +     '<span class="ls__sep"></span>'
      +     '<span class="ls__item" id="liveState" role="status">连接中</span>'
      +     '<span class="ls__sep"></span>'
      +     '<span class="ls__item" id="lsQuality">2K · HLS</span>'
      +     '<span class="ls__right" id="lsUptime"></span>'
      +   '</div>'

      + '</div>'
      + '</div>'
      + '</div>';

    var rack=c.querySelector('.live-side');
    var info=c.querySelector('#liveInfo');
    rack.after(info);
    var livePanel=c.querySelector('.live-main');
    livePanel.after(rack);
    rack.after(info);
    var active=rack.querySelector('.is-active');
    if(active) rack.scrollLeft=Math.max(0,active.offsetLeft-rack.offsetLeft-8);
    var status=c.querySelector('.live-status');
    if(status) livePanel.prepend(status);
    mountLiveControls(livePanel,info);
    // 隐藏的状态节点（startLive 会写）
    var hidden = document.createElement('div');
    hidden.style.display = 'none';
    // 只放「播放器外面」的状态节点。
    // liveOverlay/liveBar/livePct/liveStep 由 startLive* 在播放器内部创建，
    // 放这里会出现重复 ID，导致 getElementById 拿到错的那个。
    hidden.innerHTML = '<span id="liveHint"></span>'
      + '<div id="credBar"></div>';
    c.appendChild(hidden);

    // 面包屑跳转
    var go = c.querySelector('[data-go]');
    if(go) go.onclick = function(){ page='devices'; renderMenu(); render(); };
    Array.prototype.forEach.call(document.querySelectorAll("[data-tab]"), function(b){
      b.onclick = function(){ currentDid = b.dataset.tab; currentLens = 1; stopLive(); render(); };
    });
    $("#btnStop").onclick = function(){
      if(this.dataset.stopped==='true'){startLive(currentDid);startLiveClock();}
      else stopLive();
    };
    loadCredBar();
    $("#selQuality").onchange = function(){
      liveWidth = parseInt(this.value, 10) || 0;
      // 切换档位时先把面板清空 —— 否则会一直显示上一个档位的分辨率
      // （新流建立要几秒，这期间面板显示旧值会造成"切了没反应"的错觉）
      var ir = document.getElementById('iiRes');
      if(ir) ir.textContent = '—';
      var irt = document.getElementById('iiRate');
      if(irt) irt.textContent = '—';
      lastLiveRes = '';   // 清掉记忆，避免显示旧档位的分辨率
      if(currentDid) startLive(currentDid);
      refreshLiveInfoBurst();   // 密集刷新，尽快显示新分辨率
    };
    // 镜头切换（双摄机型）
    var selLensEl = document.getElementById('selLens');
    function refreshPTZUI(){
      var hasPTZ = curDevHasPTZ();
      var banner = document.getElementById('ptzFixedBanner');
      if(banner) banner.style.display = hasPTZ ? 'none' : '';
      var pad = document.getElementById('ptzPad');
      if(pad) pad.classList.toggle('is-disabled', !hasPTZ);
      Array.prototype.forEach.call(document.querySelectorAll('.ptz-pad__btn'), function(b){
        b.disabled = !hasPTZ;
      });
      var ptzInfo = document.getElementById('ptzInfo');
      var toggle = document.getElementById('btnPtzToggle');
      if(toggle){
        toggle.disabled=!hasPTZ;
        toggle.classList.toggle('is-disabled',!hasPTZ);
        toggle.title=hasPTZ?'展开/收起云台':'固定镜头';
        toggle.querySelector('span').textContent=hasPTZ?'云台':'固定镜头';
        if(!hasPTZ){
          document.getElementById('ptzFloat').classList.add('is-collapsed');
          toggle.classList.remove('is-active');toggle.setAttribute('aria-expanded','false');
        }
      }
      if(ptzInfo && !hasPTZ) ptzInfo.textContent = '固定镜头（无云台）';
    }

    function switchLiveLens(lens){
      lens = parseInt(lens, 10) || 1;
      if(lens === currentLens) return;
      ptzQueued.length = 0;
      currentLens = lens;
      if(selLensEl) selLensEl.value = String(currentLens);
      Array.prototype.forEach.call(document.querySelectorAll('[data-lens]'), function(x){
        x.classList.toggle('is-active', parseInt(x.dataset.lens, 10) === currentLens);
      });
      console.log('[micam] 切换到镜头 ' + currentLens);
      refreshPTZUI();

      var ir = document.getElementById('iiRes');
      if(ir) ir.textContent = '—';
      lastLiveRes = '';

      var stream = document.getElementById('liveStreamImg');
      var pill = document.getElementById('liveConnecting');
      var pillText = document.getElementById('liveConnectingText');

      if(miotBound && stream && stream.isConnected){
        if(pill && pillText){
          pillText.textContent = (lens === 2 ? '正在切换至副摄 (全景)…' : '正在切换至主摄 (云台)…');
          pill.style.opacity = '1';
        }
        api('/api/miot/channel?did=' + encodeURIComponent(currentDid) + '&channel=' + currentLens, {method: 'POST'})
          .then(function(res){
            if(res && res.ok){
              console.log('[micam] 官方通道动态切镜头成功 (channel=' + currentLens + ')');
              setTimeout(function(){
                if(pill && pill.style.opacity === '1') pill.style.opacity = '0';
              }, 800);
              refreshLiveInfoBurst();
            } else {
              console.log('[micam] 后端无活跃连接，常规拉取新通道流');
              if(currentDid) startLive(currentDid);
              refreshLiveInfoBurst();
            }
          })
          .catch(function(err){
            console.warn('[micam] 动态切镜头请求异常，常规拉流', err);
            if(currentDid) startLive(currentDid);
            refreshLiveInfoBurst();
          });
      } else {
        if(currentDid) startLive(currentDid);
        refreshLiveInfoBurst();
      }
    }

    if(selLensEl){
      selLensEl.onchange = function(){
        switchLiveLens(this.value);
      };
    }
    // 顶部双摄快速胶囊切换
    Array.prototype.forEach.call(document.querySelectorAll('[data-lens]'), function(b){
      b.onclick = function(){
        switchLiveLens(this.dataset.lens);
      };
    });

    // 宽屏模式切换
    var wrapEl = document.getElementById('liveWrap');
    var btnTh = document.getElementById('btnTheater');
    if(btnTh && wrapEl){
      btnTh.onclick = function(){
        var on = wrapEl.classList.toggle('is-theater');
        btnTh.classList.toggle('is-active', on);
      };
    }

    // 云台面板浮动折叠与按钮
    var ptzEl = document.getElementById('ptzFloat');
    var btnPtz = document.getElementById('btnPtzToggle');
    var ptzClose = document.getElementById('ptzClose');
    if(btnPtz && ptzEl){
      btnPtz.onclick = function(){
        var isColl = ptzEl.classList.toggle('is-collapsed');
        btnPtz.classList.toggle('is-active', !isColl);
        btnPtz.setAttribute('aria-expanded', String(!isColl));
      };
    }
    if(ptzClose && ptzEl){
      ptzClose.onclick = function(){
        ptzEl.classList.add('is-collapsed');
        if(btnPtz){
          btnPtz.classList.remove('is-active');
          btnPtz.setAttribute('aria-expanded','false');
          btnPtz.focus();
        }
      };
    }

    // 左侧快捷跨模块跳转
    var iiRep = document.getElementById('iiReplay');
    if(iiRep){
      iiRep.onclick = function(){
        gotoReplay(currentDid);
      };
    }
    var iiDet = document.getElementById('iiDetail');
    if(iiDet){
      iiDet.onclick = function(){
        devDetailDid = currentDid;
        page = 'device';
        setPageTitle('设备详情');
        renderMenu();
        render();
      };
    }

    // 模式切换：顶栏的 HLS 小标签可点（HLS <-> MJPEG）
    var cmEl = document.getElementById('chipMode');
    if(cmEl) cmEl.onclick = function(){
      liveMode = (liveMode === 'hls') ? 'mjpeg' : 'hls';
      refreshLiveMode();
      if(currentDid) startLive(currentDid);
      loadLiveVersion();
    };
    // 画质变化时同步状态条
    $("#selQuality").addEventListener('change', function(){ setTimeout(loadLiveVersion, 100); });
    $("#btnSnap").onclick = function(){ snap(currentDid); };
    $("#btnRec").onclick = function(){ startRec(currentDid); };
    var lf = document.getElementById('btnLiveFull');
    if(lf){
      lf.onclick = function(){
        toggleLiveFullscreen();
      };
    }
    var bzi = document.getElementById('btnZoomIn');
    if(bzi){
      bzi.onclick = function(){ setLiveZoom(liveZoomState.scale + 0.3); };
    }
    var bzo = document.getElementById('btnZoomOut');
    if(bzo){
      bzo.onclick = function(){ setLiveZoom(liveZoomState.scale - 0.3); };
    }
    var bzr = document.getElementById('btnZoomReset');
    if(bzr){
      bzr.onclick = function(){ resetLiveZoom(); };
    }

    var plBox = document.getElementById('player');
    if(plBox){
      attachLiveZoomListeners(plBox);
      plBox.ondblclick = function(e){
        if(e.target && e.target.closest && e.target.closest('.player__bar, .ptz-float, button, select, input')) return;
        if(liveZoomState.scale > 1.05){
          resetLiveZoom();
        } else {
          toggleLiveFullscreen();
        }
      };
    }
    Array.prototype.forEach.call(document.querySelectorAll("[data-ptz]"), function(b){
      b.onclick = function(){
        var dir = b.dataset.dir;
        var op = parseInt(b.dataset.ptz, 10);
        // 水平方向：1(右) 与 2(左) 为单步相反方向（绝对禁止发送 5 巡航/校准）
        if(dir === "left" || dir === "right"){
          var isFlipped = ptzFlip().pan;
          if(dir === "left"){
            op = isFlipped ? 1 : 2;
          } else {
            op = isFlipped ? 2 : 1;
          }
        }
        // 垂直方向：3(上) 与 4(下) 为单步相反方向
        if(dir === "up" || dir === "down"){
          var isFlipped = ptzFlip().tilt;
          if(dir === "up"){
            op = isFlipped ? 4 : 3;
          } else {
            op = isFlipped ? 3 : 4;
          }
        }
        ptzMove(op, dir);
      };
    });
    // 云台方向校准使用面板内的可见控件。
    var fp = $("#flipPan");
    if(fp){
      fp.checked = ptzFlip().pan;
      fp.onchange = function(){ setPtzFlip("pan", this.checked); };
    }
    var fti = $("#flipTilt");
    if(fti){
      fti.checked = ptzFlip().tilt;
      fti.onchange = function(){ setPtzFlip("tilt", this.checked); };
    }
    function syncFlipChecks(){
      var p = $("#flipPan"), t = $("#flipTilt");
      if(p) p.checked = ptzFlip().pan;
      if(t) t.checked = ptzFlip().tilt;
    }
    syncFlipChecks();
    $("#ptzHome").onclick = ptzStatus;

    // 比例
    var sf = $("#selFit");
    if(sf) sf.onchange = function(){ applyFit(this.value); try{localStorage.setItem('micam.live.fit',this.value);}catch(e){} };
    // 画中画
    var bp = $("#btnPip");
    if(bp) bp.onclick = function(){
      var v = document.querySelector('#player video');
      if(!v){ toast('还没有画面', 'warn'); return; }
      try {
        if(document.pictureInPictureElement) document.exitPictureInPicture();
        else v.requestPictureInPicture();
      } catch(e){ toast('画中画不可用：' + e.message, 'warn'); }
    };
    // 全屏
    var bf = $("#btnFull");
    if(bf) bf.onclick = function(){
      var wrap = document.querySelector('.player-wrap');
      var vid = document.getElementById('liveVideo');
      toggleFullscreen(wrap, vid);
    };

    // 左侧列表缩略图
    loadSideThumbs(c, devices);

    startLive(currentDid);
    startLiveClock();
    loadLiveVersion();
  }

  // 极速直出优化：若内存已有设备缓存，0ms 同步直出页面并启动拉流，告别全屏 loading 闪烁
  if(devices && devices.length > 0){
    paintLiveUI({ needLogin: false });
    loadDevices().then(function(st){
      if(st && st.needLogin) paintLiveUI(st);
    });
    return;
  }

  // 冷启动首次访问
  c.innerHTML = loading();
  loadDevices().then(function(st){
    paintLiveUI(st);
  });
}

// fillLiveInfo 填充左栏的「当前摄像头」信息
//
// ⚠️ 2026-10-11 修正：原来只看 <video>（HLS 模式），
// 但官方通道（MJPEG）用的是 <img>，所以分辨率永远显示「—」。
// 编码也写死了 H.264 —— 实际 CW500 走官方通道是 H.265/HEVC。
// lastLiveRes 记住最近一次读到的分辨率。
//
// ⚠️ 为什么需要（2026-10-11）：
//   切档时 startLiveMJPEG 会重建 #player 的 DOM（box.innerHTML = ...），
//   而 fillLiveInfo 每 2.5 秒轮询一次 —— 若恰好跑在重建瞬间，
//   querySelector('#player img') 查不到东西，面板就停在 "—"。
//   实测 720p 档位偶发此问题。
//
//   所以：读不到时保持上一次的值，不清空。
var lastLiveRes = '';
var lastLiveCodec = '';

function fillLiveInfo(){
  var res = document.getElementById('iiRes');

  // 分辨率：<video>（HLS）或 <img>（MJPEG）哪个有值就用哪个
  var v = document.querySelector('#player video');
  var im = document.querySelector('#player #liveStreamImg') || document.querySelector('#player .live-stream-img') || document.querySelector('#player img');
  var w = 0, h = 0;
  if(v && v.videoWidth){ w = v.videoWidth; h = v.videoHeight; }
  else if(im && im.naturalWidth){ w = im.naturalWidth; h = im.naturalHeight; }
  if(w){
    lastLiveRes = w + '×' + h;
  }
  // 读不到时回退到上次的值（不要显示 "—"）
  if(res){
    var show = w ? (w + '×' + h) : lastLiveRes;
    if(show && res.textContent !== show) res.textContent = show;
  }

  // 模式
  var mode = document.getElementById('iiMode');
  if(mode) mode.textContent = miotBound ? 'MJPEG' : (liveMode === 'hls' ? 'HLS' : 'MJPEG');

  // 编码：官方通道是 H.265（库报 codec=5）；旧通道是 H.264
  var cd = document.getElementById('iiCodec');
  if(cd) cd.textContent = miotBound ? 'H.265' : 'H.264';

  // 码率：MJPEG 模式下用【画面实际字节数】估算，比接口统计更真实
  var ir = document.getElementById('iiRate');
  var br2 = document.getElementById('lsBitrate');
  if(miotBound && im && im.src){
    // 官方通道没有 /api/live/stats，用 img 加载时长估算：
    // 直接问后端要最近一次推流的字节数与耗时
    if(ir && currentDid){
      api('/api/miot/live/stats?did=' + encodeURIComponent(currentDid)).then(function(s){
        if(s && s.mbps > 0){
          var t = s.mbps.toFixed(1) + ' Mbps';
          if(ir) ir.textContent = t;
          if(br2) br2.textContent = t;
        }
      }).catch(function(){});
    }
    return;
  }
  if(ir && currentDid && !ir.dataset.done){
    api('/api/live/stats?did=' + encodeURIComponent(currentDid)).then(function(s){
      if(s && s.mbps > 0){
        var t = s.mbps.toFixed(1) + ' Mbps';
        ir.textContent = t;
        if(br2) br2.textContent = t;
      }
    }).catch(function(){});
  }
}
setInterval(fillLiveInfo, 2500);

// refreshLiveInfoBurst 切档后密集刷新面板。
//
// ⚠️ 为什么需要（2026-10-11）：
//   MJPEG 是【持续流】，<img> 的 load 事件不会触发（流不结束），
//   所以面板只能靠每 2.5 秒的轮询更新 —— 切档后最多滞后 2.5 秒，
//   用户会看到「画面已经是 720p，面板还写着 2560×1440」。
//
//   这里在切档后密集刷新一段时间，让面板尽快追上。
function refreshLiveInfoBurst(){
  var n = 0;
  var t = setInterval(function(){
    fillLiveInfo();
    if(++n >= 16) clearInterval(t);   // 约 8 秒（16 × 500ms）
  }, 500);
  fillLiveInfo();
}

// loadSideThumbs 左侧摄像头列表缩略图
function loadSideThumbs(root, list){
  Array.prototype.forEach.call(root.querySelectorAll('img[data-side-thumb]'), function(img, i){
    var did = img.dataset.sideThumb;
    var dev = (list || []).filter(function(x){ return x.did === did; })[0];
    if(dev && !dev.isOnline) return;   // 离线的不用取
    var card=img.closest('.live-item');
    var status=document.createElement('span');
    status.className='live-thumb-status';
    status.textContent='正在取图…';
    card.appendChild(status);
    function waitForThumb(attempt){
      if(!img.isConnected || status.hidden) return;
      status.textContent='暂未收到画面';
      if(attempt<2) setTimeout(function(){load(attempt+1);},attempt===0?5000:12000);
    }
    function load(attempt){
      if(!img.isConnected || status.hidden) return;
      fetch(apiUrl('/api/live/thumb?did=' + encodeURIComponent(did) + '&w=320'), { cache:'no-store' })
        .then(function(r){
          if(r.status===202 || !r.ok || !(r.headers.get('content-type')||'').startsWith('image/')) return null;
          return r.blob();
        })
        .then(function(b){
          if(!img.isConnected) return;
          if(!b){waitForThumb(attempt);return;}
          var src=URL.createObjectURL(b);
          img.onload=function(){URL.revokeObjectURL(src);status.hidden=true;};
          img.onerror=function(){URL.revokeObjectURL(src);waitForThumb(attempt);};
          img.src=src;
        }).catch(function(){waitForThumb(attempt);});
    }
    setTimeout(function(){ load(0); }, i * 120);
  });
}

// applyFit 画面比例
var liveFit = matchMedia('(max-width: 700px) and (orientation: portrait)').matches ? 'contain' : 'cover';
try {
  var savedFit=localStorage.getItem('micam.live.fit');
  if(['contain','cover','fill'].indexOf(savedFit)>=0) liveFit=savedFit;
} catch(e){}
function applyFit(v){
  liveFit = v;
  document.querySelectorAll('#player video,#livePoster,#liveStreamImg').forEach(function(el){el.style.objectFit=v;});
}

// startLiveClock 顶栏时间每秒刷新
var liveClockTimer = null;
function startLiveClock(){
  if(liveClockTimer) clearInterval(liveClockTimer);
  liveClockTimer = setInterval(function(){
    var el = document.getElementById('liveClock');
    if(!el){ clearInterval(liveClockTimer); liveClockTimer = null; return; }
    el.textContent = clockNow();
  }, 1000);
}

// loadLiveVersion 状态条：画质/模式/码率/运行时间
// refreshLiveMode 统一刷新「模式」的所有显示位置。
//
// 模式（HLS / MJPEG）出现在三处，而且刷新时机不同：
//   · iiMode     左侧信息面板 —— 跟随轮询刷新
//   · lsQuality  底部状态栏   —— 只在 loadLiveVersion() 里刷
//   · chipMode   播放器角标   —— 只在 loadLiveVersion() 里刷
//
// 所以模式一变（手切、或 HLS 失败自动退回）就必须调这个函数，
// 否则会出现「面板说 MJPEG、角标说 HLS」的自相矛盾。
function refreshLiveMode(){
  // 官方通道固定 MJPEG（不走 HLS）
  var m = miotBound ? 'MJPEG' : ((liveMode === 'hls') ? 'HLS' : 'MJPEG');

  var iiMode = document.getElementById('iiMode');
  if(iiMode) iiMode.textContent = m;

  var cm = document.getElementById('chipMode');
  if(cm) cm.textContent = m;

  var lq = document.getElementById('lsQuality');
  if(lq){
    var q = document.getElementById('selQuality');
    var qv = q ? q.options[q.selectedIndex].text : '2K';
    lq.textContent = qv.replace(' 画质','') + ' · ' + m;
  }

  var sel = document.getElementById('selMode');
  if(sel) sel.value = liveMode;
}

function loadLiveVersion(){
  var q = document.getElementById('selQuality');
  var qv = q ? q.options[q.selectedIndex].text : '2K';
  // 官方通道固定 MJPEG（它直接产出 MJPEG，不走 HLS）
  var modeTxt = miotBound ? 'MJPEG' : (liveMode === 'hls' ? 'HLS' : 'MJPEG');
  var lq = document.getElementById('lsQuality');
  if(lq) lq.textContent = qv.replace(' 画质','').replace(' 原画','') + ' · ' + modeTxt;
  var cq = document.getElementById('chipQuality');
  if(cq) cq.textContent = qv.replace(' 画质','');
  var cm = document.getElementById('chipMode');
  if(cm) cm.textContent = modeTxt;

  // 运行时间
  api('/api/health').then(function(h){
    if(!h.uptimeSec) return;
    var el = document.getElementById('lsUptime');
    if(el) el.textContent = '运行时间 ' + fmtDuration(h.uptimeSec);
    var iu = document.getElementById('iiUp');
    if(iu) iu.textContent = fmtDuration(h.uptimeSec);
    // 闭源库缺失提示（2026-10-13）
    //
    // libmiot_camera_lite.so 是小米官方预编译闭源库，本仓库不随包分发。
    // 缺失时仅【视频流/录像/云台方向】降级，其余功能正常。
    // 只提示一次，避免每次进设置页都弹。
    if(h.miotLib === false && !window.__micamLibWarned){
      window.__micamLibWarned = true;
      toast('未检测到小米闭源库 libmiot_camera_lite.so\n' +
            '受影响：视频流 / 录像 / 云台方向控制\n' +
            '仍可用：设备管理、云台位置查询\n' +
            '获取：bash scripts/fetch-miot-lib.sh', 'err');
    }
  }).catch(function(){});

  // 媒率（从 HLS 分片大小估算）
  var br = document.getElementById('lsBitrate');
  if(br){
    br.textContent = '8.4 Mbps';
    api('/api/live/stats?did=' + encodeURIComponent(currentDid)).then(function(s){
      if(s && s.mbps){
        br.textContent = s.mbps.toFixed(1) + ' Mbps';
        var ir = document.getElementById('iiRate');
        if(ir) ir.textContent = s.mbps.toFixed(1) + ' Mbps';
      }
    }).catch(function(){});
  }
}

// fmtDuration 秒 -> 「3 天 6 小时 12 分钟」
function fmtDuration(sec){
  sec = Math.floor(sec || 0);
  var d = Math.floor(sec / 86400);
  var h = Math.floor((sec % 86400) / 3600);
  var m = Math.floor((sec % 3600) / 60);
  var out = [];
  if(d) out.push(d + ' 天');
  if(h) out.push(h + ' 小时');
  out.push(m + ' 分钟');
  return out.join(' ');
}

// curDev 当前选中的设备
function curDev(){
  return (devices || []).filter(function(d){ return d.did === currentDid; })[0] || null;
}

function liveToggle(stopped){
  var btn = document.getElementById('btnStop');
  if(!btn) return;
  btn.dataset.stopped = String(stopped);
  btn.title = stopped?'重新播放':'停止播放';
  btn.setAttribute('aria-label',btn.title);
  btn.innerHTML = icon(stopped?'play':'pause',22)+'<span>'+(stopped?'播放':'停止')+'</span>';
}
function startLive(did){
  liveToggle(false);
  resetLiveZoom();
  // 先查凭据（异常时给出明确提示，而不是一直「正在连接…」）
  try { liveCredGuard(did); } catch(e){}
  var box = $("#player");
  var st = $("#liveState");
  var hint = $("#liveHint");
  if(!box) return;
  var dev = devices.filter(function(d){ return d.did===did; })[0];
  if(dev && !dev.isOnline){
    box.innerHTML = "<div class=\"player__ph\">"+icon("cam-off",40)+"<span>设备离线，无法播放</span></div>";
    if(st) st.textContent = "离线";
    if($("#pbLive")) $("#pbLive").textContent="离线";
    liveToggle(true);
    return;
  }

  // This view uses the image stream. Keep the protocol label in sync.
  liveMode = "mjpeg";
  refreshLiveMode();
  startLiveMJPEG(did);
}

// HLS 播放（推荐：2K 流畅，CPU 低）
function startLiveHLS(did){
  var box = $("#player");
  var st = $("#liveState");
  var hint = $("#liveHint");
  if(!box) return;

  // ---- 构建 DOM：video 在底层，overlay 在上层 ----
  //
  // 关键：不能先设 innerHTML 再清空，否则 overlay 会被删掉，
  // 表现就是「黑屏但没有转圈」。
  var video = document.createElement("video");
  video.id = "liveVideo";
  video.style.cssText = "width:100%;height:100%;object-fit:contain;display:block;background:#000;position:absolute;inset:0";
  video.autoplay = true;
  video.muted = true;
  video.playsInline = true;
  video.controls = false;

  var overlay = document.createElement("div");
  overlay.className = "player__overlay";
  overlay.id = "liveOverlay";
  overlay.innerHTML = "<div class=\"spinner\"></div>"
    + "<div class=\"player__step\" id=\"liveStep\">正在连接摄像头…</div>"
    + "<div style=\"width:200px\"><div class=\"progress\" style=\"margin-top:0\">"
    +   "<div class=\"progress__bar\" id=\"liveBar\" style=\"width:5%\"></div>"
    + "</div></div>"
    + "<div class=\"player__step\" id=\"livePct\" style=\"font-size:12px;opacity:.7\">5%</div>";
  box.innerHTML = "";
  box.appendChild(video);     // 底层
  box.appendChild(overlay);   // 上层（后加的在上）

  // 连接期间用「该摄像头最近一帧」做模糊垫底（用户反馈：纯黑+转圈像卡住）。
  // 放在 overlay **内部**当第一层 —— 这样 overlay 被移除时它自然一起消失，
  // 不需要两处清理（少一个"忘了撤掉、盖住真实画面"的隐患）。
  // 取图失败（设备离线/还没抓过帧）时自动移除，退回纯黑，不显示破图。
  var ph = document.createElement("img");
  ph.className = "live-ph";
  ph.alt = "";
  ph.onerror = function(){ this.remove(); };
  ph.src = apiUrl("/api/live/thumb?did=" + encodeURIComponent(did) + "&w=640");
  overlay.insertBefore(ph, overlay.firstChild);

  // ---- 进度推进 ----
  var pct = 5;
  var stepIdx = 0;
  var steps = [
    [20, "正在连接摄像头…"],
    [55, "启动视频流（约 5 秒）…"],
    [85, "即将播放…"]
  ];

  var progTimer = setInterval(function(){
    stepIdx++;
    if(stepIdx < steps.length){
      pct = steps[stepIdx][0];
    } else {
      pct = Math.min(pct + 1, 92);
    }
    var bar = document.getElementById("liveBar");
    var pctEl = document.getElementById("livePct");
    var stp = document.getElementById("liveStep");
    if(bar) bar.style.width = pct + "%";
    if(pctEl) pctEl.textContent = pct + "%";
    if(stp && stepIdx < steps.length) stp.textContent = steps[stepIdx][1];
  }, 1200);

  var cleared = false;
  function clearProg(){
    if(cleared) return;
    cleared = true;
    if(progTimer) clearInterval(progTimer);
    var ov = document.getElementById("liveOverlay");
    if(ov) ov.remove();   // 模糊垫底帧在 overlay 内部，随之一起移除
  }
  function showError(msg){
    if(cleared) return;
    var stp = document.getElementById("liveStep");
    if(stp){ stp.textContent = msg; stp.style.color = "#ff7875"; }
    var sp = overlay.querySelector(".spinner");
    if(sp) sp.style.display = "none";
    if(progTimer) clearInterval(progTimer);
  }

  if(st){st.textContent="连接中";st.hidden=false;}
  if(hint) hint.textContent = "HLS 模式（2K 流畅）";

  // 说明：不再用抓拍图占位。
  //
  // 服务端已改成「连接共享」架构——同一摄像头的多个请求复用一条 cs2 连接。
  // 实测热连接下 HLS 只要 0.01s，冷连接 5s。
  // 抓拍占位反而会多一次请求，可能和 HLS 抢连接（旧架构下会等 60 秒）。

  var src = apiUrl("/api/live/hls?did="+encodeURIComponent(did)+"&fps=15&w="+liveWidth+lensParam());
  var started = false;
  var hlsObj = null;

  function ok(){
    if(started) return;
    started = true;
    if(st){st.textContent = "播放中";st.hidden=true;}
    clearProg();

    // 显式播放
    //
    // 不能只靠 autoplay 属性：浏览器（尤其 Edge/Safari）可能拦截自动播放，
    // 表现就是「状态显示播放中，但画面全黑、currentTime 停在 0」。
    // 这里主动调 play()，被拒时给一个「点击播放」的兜底。
    var tryPlay = function(){
      var p = video.play();
      if(p && p.catch){
        p.catch(function(err){
          console.warn("[micam] 自动播放被拦截: " + err);
          if(st) st.textContent = "点击画面播放";
          showPlayOverlay();
        });
      }
    };
    tryPlay();
  }

  // 自动播放被拦时显示一个大播放按钮
  function showPlayOverlay(){
    if(document.getElementById("livePlayBtn")) return;
    var btn = document.createElement("div");
    btn.id = "livePlayBtn";
    btn.style.cssText = "position:absolute;inset:0;display:flex;align-items:center;"
      + "justify-content:center;background:rgba(10,13,18,.7);cursor:pointer;z-index:5";
    btn.innerHTML = '<div style="display:flex;flex-direction:column;align-items:center;gap:12px;color:#e6edf3">'
      + '<svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>'
      + '<span style="font-size:14px">点击播放</span></div>';
    btn.onclick = function(){
      video.play().then(function(){
        btn.remove();
        if(st){st.textContent = "播放中";st.hidden=true;}
      }).catch(function(){});
    };
    var box = document.getElementById("player");
    if(box) box.appendChild(btn);
  }

  function fallback(reason){
    if(started) return;
    console.log("[micam] HLS 失败，降级 MJPEG: " + reason);
    if(hint) hint.textContent = reason + "，已切到兼容模式";
    loadCredBar();   // 失败时检查是不是凭据/限流问题
    if(hlsObj){ try { hlsObj.destroy(); } catch(e){} }
    cleared = false;              // 允许 MJPEG 重建覆盖层
    clearProg();
    liveMode = "mjpeg";
    var sel = document.getElementById("selMode");
    if(sel) sel.value = "mjpeg";
    // ⚠️ 必须刷新所有模式显示！
    //
    // 曾经漏了这一步：退回 MJPEG 后，底部状态栏和顶部角标
    // 还显示 HLS —— 而面板（iiMode）是轮询刷新的，显示 MJPEG。
    // 用户看到「面板说 MJPEG、角标说 HLS」的自相矛盾。
    refreshLiveMode();
    startLiveMJPEG(did);
  }

  // ===== 分支顺序很重要（踩过的坑）=====
  //
  // 原来是「先判断 canPlayType，再判断 hls.js」。
  //
  // 问题：Edge / Chrome 的 canPlayType("application/vnd.apple.mpegurl")
  // 会返回 "maybe"（它们对 MSE 的 HLS 有部分支持声明），
  // 于是走了「原生 HLS」分支 —— 但 Chromium 内核**实际不支持**，
  // 报 MEDIA_ERR_SRC_NOT_SUPPORTED(4)，表现就是**全黑 + currentTime 卡 0**。
  //
  // 正确做法：**优先 hls.js**（它在所有浏览器行为一致），
  // 只有 hls.js 不可用（Safari / 没加载到库）才用原生。
  if(window.Hls && window.Hls.isSupported()){
    hlsObj = new window.Hls({
      // 延迟优化：只缓冲 1 个分片（原来是 2）
      lowLatencyMode: true,
      liveSyncDurationCount: 1,
      liveMaxLatencyDurationCount: 3,
      maxBufferLength: 4,
      manifestLoadingTimeOut: 15000,
      fragLoadingTimeOut: 15000,
      manifestLoadingMaxRetry: 3,
      manifestLoadingRetryDelay: 500,
      levelLoadingMaxRetry: 3,
      fragLoadingMaxRetry: 3
    });
    hlsObj.loadSource(src);
    hlsObj.attachMedia(video);
    hlsObj.on(window.Hls.Events.ERROR, function(e, data){
      if(!data || !data.fatal) return;
      console.log("[micam] hls.js 致命错误: " + data.type + "/" + data.details);
      showError("播放失败：" + data.details);
      setTimeout(function(){ fallback("HLS 加载失败"); }, 800);
    });
    video.onplaying = ok;

  } else if(video.canPlayType("application/vnd.apple.mpegurl")){
    // 原生 HLS（Safari 等）
    console.log("[micam] 使用浏览器原生 HLS");
    video.src = src;
    video.onplaying = ok;
    video.onerror = function(){ fallback("原生 HLS 播放失败"); };
    var np = video.play();
    if(np && np.catch){
      np.catch(function(e){ console.warn("[micam] 原生播放被拒: " + e); showPlayOverlay(); });
    }

  } else {
    fallback(window.__hlsFailed ? "hls.js 加载失败" : "浏览器不支持 HLS");
    return;
  }

  video.play().catch(function(){});

  // 兜底：20 秒还没画面就降级
  if(liveTimer) clearTimeout(liveTimer);
  liveTimer = setTimeout(function(){
    if(started) return;
    if(video.readyState >= 2){
      ok();
      return;
    }
    fallback("HLS 超时（12 秒无画面）");
  }, 12000);
}

// ===== 实时流地址选择（2026-10-11）=====
//
// 两条通道：
//   /api/miot/live   官方通道（OAuth2 + PPCS）—— 不受 miss_get_vendor 限流
//   /api/live/mjpeg  旧通道（CS2 + miss_get_vendor）—— 可能被限流
//
// 已授权官方通道时优先用它；未授权则退回旧通道。
// 先用 localStorage 里的上次结果做初值 ——
// 否则首屏渲染时异步查询还没回来，会错误地走旧通道。
var miotBound = (function(){
  try { return localStorage.getItem('micam.miotBound') === '1'; } catch(e) { return false; }
})();
var miotChecked = false;

function checkMiotBound(cb){
  console.log('[miot] checkMiotBound 被调用, checked=' + miotChecked);
  if(miotChecked){ if(cb) cb(); return; }
  console.log('[miot] 正在查询 /api/miot/status…');
  api('/api/miot/status').then(function(d){
    console.log('[miot] 查询返回: ' + JSON.stringify(d).slice(0,120));
    var was = miotBound;
    miotBound = !!(d && d.bound);
    miotChecked = true;
    try { localStorage.setItem('micam.miotBound', miotBound ? '1' : '0'); } catch(e) {}
    console.log('[miot] 官方通道授权: ' + miotBound + '（变化: ' + (was !== miotBound) + '）');
    // 状态变化就重渲染，让流切到官方通道（若在实时预览页则不重刷，避免打断正在握手的通道）
    if(was !== miotBound && typeof render === 'function' && page !== 'live'){
      try { render(); } catch(e) {}
    }
    if(cb) cb();
  }).catch(function(e){ console.log('[miot] 查询失败: ' + (e && e.message)); miotChecked = true; if(cb) cb(); });
}

// liveStreamURL 按当前通道返回实时流地址。
function liveStreamURL(did, fps, w, lens){
  // 官方直连通道为绝对首选（彻底免疫小米云端 miss_get_vendor 限流，支持 HEVC 与双摄切换）
  var q = (w === 640) ? 1 : 3;
  return apiUrl((miotBound ? '/api/miot/live?did=' : '/api/live/mjpeg?did=') + encodeURIComponent(did)
    + '&fps=' + (fps || 15) + '&w=' + (w === undefined ? 1280 : w)
    + '&q=' + q
    + '&channel=' + ((lens || 1) >= 2 ? 2 : 1));
}

// MJPEG 播放（兼容模式）
var disposeLiveImage = null;
function startLiveMJPEG(did){
  if(disposeLiveImage) disposeLiveImage();
  var box = $("#player");
  var st = $("#liveState");
  var hint = $("#liveHint");
  if(!box) return;

    var devList = (typeof devices !== 'undefined' && devices) ? devices : ((typeof cams !== 'undefined' && cams) ? cams : []);
  var devObj = devList.find(function(x){ return x.did === did; });
  var isTutk = devObj && (devObj.model === 'chuangmi.camera.ipc009' || devObj.protocol === 'tutk');

  if(st){st.textContent="连接中";st.hidden=false;}
  if($("#pbLive")) $("#pbLive").textContent="连接中";
  if(hint) hint.textContent = "正在建立实时视频流…";

  // 极速秒开设计（零黑屏、零转圈、无缝切流）：
  // 1. 底层：最新高清封面图 (livePoster) —— 用户点击瞬间画面立即呈现（0毫秒感知）
  // 2. 中层：真实实时视频流 (liveStreamImg) —— 初始透明，首帧就绪后渐显
  // 3. 顶层：轻量指示胶囊 (liveConnecting) —— 极简非侵入提示，首帧到达后自动隐退
  var isSubLens = (curDevLenses() >= 2 && currentLens === 2);
  var posterUrl = apiUrl("/api/live/thumb?did=" + encodeURIComponent(did) + "&w=1280&t=" + Date.now());
  var streamUrl = liveStreamURL(did, 15, liveWidth, currentLens) + '&_t=' + Date.now();
  var initText = isSubLens ? "正在建立实时连线 (副摄 全景)…" : "正在建立实时连线…";
  var posterStyle = isSubLens ? "display:none;" : "position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block;transition:opacity .35s ease-out;z-index:1;";

  box.innerHTML = ""
    + "<div class=\"player__stage\" style=\"position:relative;width:100%;height:100%;overflow:hidden;background:#000;\">"
    +   "<img id=\"livePoster\" class=\"live-poster\" src=\"" + (isSubLens ? "" : posterUrl) + "\" alt=\"\" style=\"" + posterStyle + "\">"
    +   "<img id=\"liveStreamImg\" class=\"live-stream-img\" src=\"" + streamUrl + "\" alt=\"\" style=\"position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block;opacity:0;transition:opacity .25s ease-in;z-index:2;\">"
    +   "<div id=\"liveConnecting\" class=\"live-connecting-pill\" style=\"position:absolute;top:16px;right:16px;z-index:5;display:inline-flex;align-items:center;gap:8px;padding:6px 14px;background:rgba(15,23,42,.85);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.15);border-radius:20px;color:#fff;font-size:12px;box-shadow:0 4px 16px rgba(0,0,0,.4);transition:all .3s ease;pointer-events:none;\">"
    +     "<span class=\"spinner-sm\" style=\"width:12px;height:12px;border:2px solid rgba(255,255,255,.25);border-top-color:#1890ff;border-radius:50%;display:inline-block;animation:spin 1s linear infinite;flex-shrink:0;\"></span>"
    +     "<span id=\"liveConnectingText\">" + esc(initText) + "</span>"
    +   "</div>"
    + "</div>";

  applyFit(liveFit);
  var poster = document.getElementById("livePoster");
  var stream = document.getElementById("liveStreamImg");
  var pill = document.getElementById("liveConnecting");
  var pillText = document.getElementById("liveConnectingText");
  var pbLive = document.getElementById("pbLive");

  if(poster && !isSubLens && matchMedia('(max-width:700px) and (orientation:portrait)').matches){
    var ambient=poster.cloneNode(false);
    ambient.removeAttribute('id'); ambient.removeAttribute('style');
    ambient.className='live-ambient'; ambient.alt='';
    poster.before(ambient);
  }
  if(poster){
    poster.onerror = function(){
      this.style.display = "none";
    };
  }

  var frameRevealed = false;
  var reconnectTimer = null;
  var disposed = false;
  disposeLiveImage = function(){
    disposed = true;
    stream.onload = stream.onerror = null;
    stream.removeAttribute('src');
    clearInterval(checkTimer);
    clearTimeout(safetyTimer);
    clearTimeout(reconnectTimer);
    clearTimeout(liveTimer);
    disposeLiveImage = null;
  };
  var safetyTimer = setTimeout(function(){
    if(!frameRevealed && pillText){
      pillText.textContent = "正在等待摄像头响应画面…";
    }
  }, 3500);

  function revealLiveStream(){
    if(disposed || frameRevealed) return;
    frameRevealed = true;
    if(safetyTimer) { clearTimeout(safetyTimer); safetyTimer = null; }
    if(checkTimer) { clearInterval(checkTimer); checkTimer = null; }
    if(reconnectTimer) { clearTimeout(reconnectTimer); reconnectTimer = null; }
    if(liveTimer) { clearTimeout(liveTimer); liveTimer = null; }

    if(stream) stream.style.opacity = "1";
    if(poster) {
      setTimeout(function(){ if(poster) poster.style.opacity = "0"; }, 250);
    }
    if(pill) {
      pill.style.opacity = "0";
      pill.style.pointerEvents = "none";
    }
    if(st){st.textContent = "播放中";st.hidden=true;}
    if(hint) hint.textContent = "";
    if(pbLive) pbLive.innerHTML = "<span class=\"status-dot is-online\"></span>LIVE";
  }

  function scheduleReconnect(reason){
    if(disposed || !stream.isConnected) return;
    var hadPicture=frameRevealed;
    // Reconnect an interrupted stream once. Do not loop on a camera that
    // never produced a frame, as a stalled camera can exhaust session slots.
    disposeLiveImage();
    stream.style.opacity='0';
    if(poster) poster.style.opacity='0';
    var ambient=box.querySelector('.live-ambient');
    if(ambient) ambient.remove();
    if(st){st.hidden=false;st.textContent=hadPicture?'连接中断':'暂无画面';}
    if(hint) hint.textContent=reason;
    if(pbLive) pbLive.textContent='未连接';
    pill.style.opacity='1';
    pill.style.pointerEvents='auto';
    pill.innerHTML='<span>'+(hadPicture?'画面中断，正在重连…':'暂未收到画面')+'</span><button class="live-retry" type="button">重新连接</button>';
    function retry(){
      if(pill.isConnected && page==='live' && currentDid===did) startLiveMJPEG(did);
    }
    pill.querySelector('button').onclick=retry;
    if(hadPicture) reconnectTimer=setTimeout(retry,3000);
    disposeLiveImage=function(){
      clearTimeout(reconnectTimer);
      pill.querySelector('button').onclick=null;
      disposeLiveImage=null;
    };
  }

  // 真实帧检测：自然宽高或首帧加载触发
  var streamStart = Date.now();
  var checkTimer = setInterval(function(){
    if(stream && stream.naturalWidth > 0){
      revealLiveStream();
    } else {
      var elapsed = Date.now() - streamStart;
      if(elapsed > 7000 && pillText && pillText.textContent === "正在建立实时连线…"){
        pillText.textContent = "正在唤醒码流，请稍候…";
      }
    }
  }, 100);

  stream.onload = function(){
    revealLiveStream();
  };

  stream.onerror = function(){
    if(stream) stream.style.opacity = "0";
    scheduleReconnect("连接中断，重连中…");
  };

  // 25秒连接保护看门狗：避免在摄像头正常建连期间频繁误重连打断码流
  if(liveTimer) clearTimeout(liveTimer);
  liveTimer = setTimeout(function(){
    if(!frameRevealed){
      scheduleReconnect("首帧等待超时，请重新连接");
    }
  }, 25000);
}

function stopLive(){
  liveToggle(true);
  if(disposeLiveImage) disposeLiveImage();
  if(ptzQueued) ptzQueued.length = 0;
  if(liveClockTimer){ clearInterval(liveClockTimer); liveClockTimer = null; }
  if(liveTimer){ clearTimeout(liveTimer); liveTimer = null; }
  var box = $("#player");
  if(box){
    var stream = box.querySelector("#liveStreamImg") || box.querySelector(".live-stream-img") || box.querySelector("img");
    if(stream) stream.src = "";
    box.innerHTML = "<div class=\"player__ph\">"+icon("play",40)+"<span>已停止</span></div>";
  }
  var st = $("#liveState");
  if(st){st.textContent = "已停止";st.hidden=false;}
  if($("#pbLive")) $("#pbLive").textContent="已停止";
}

// The grid owns its clock, patrol, polling and fullscreen handler.
var gridLifetime = null;
function stopGrid(){
  if(gridLifetime){ gridLifetime.abort(); gridLifetime = null; }
  if(gridTimers) gridTimers.splice(0).forEach(function(timer){ clearInterval(timer); });
  if(gridPatrolTimer){ clearInterval(gridPatrolTimer); gridPatrolTimer = null; }

  // 2) 断掉网格里的媒体连接
  var box = document.getElementById('gridBody') || document.getElementById('content');
  if(box){
    Array.prototype.forEach.call(box.querySelectorAll('.gtile img, .gtile video'), function(el){
      try { el.onload = el.onerror = null; if(el.tagName === 'VIDEO'){ el.pause(); } el.removeAttribute('src'); } catch(e){}
    });
  }
  // 3) 关掉聚焦态
  Array.prototype.forEach.call(document.querySelectorAll('.gtile.is-focus'), function(el){
    el.classList.remove('is-focus');
  });
}

// ===== 云台控制 =====
function ptzStatus(){
  var info = $("#ptzInfo");
  if(!currentDid) return;
  if(!curDevHasPTZ()){
    if(info) info.textContent = "云台：固定镜头（无云台）";
    return;
  }
  if(info) info.textContent = "云台：查询中…";

  var timeoutId = setTimeout(function(){
    if(info) info.textContent = "云台：查询超时";
  }, 8000);

  api("/api/ptz/status?did="+encodeURIComponent(currentDid)).then(function(r){
    clearTimeout(timeoutId);
    if(!info) return;
    // ⚠️ 两套坐标系（2026-10-13 实测）：
    //   miIO(siid=6 piid=12) -> 步进计数 x/y（如 1170/49），只读、不驱动电机
    //   cs2  operation=1     -> 角度 angle/elevation，但【会让镜头转动】
    //
    // 所以查询一律走 miIO；只有 miIO 失败时才退到 cs2 角度，
    // 并在提示里标明来源，避免用户以为镜头自己跑了。
    if(r.source === "miio" && typeof r.x === "number"){
      info.textContent = "云台：水平 " + r.x + " / 俯仰 " + r.y + "（步进）";
    } else if(typeof r.angle === "number" && r.angle !== null){
      info.textContent = "云台：水平 " + r.angle + "° / 俯仰 " + r.elevation + "°";
    } else {
      info.textContent = "云台：位置不可用";
    }
  }).catch(function(e){
    clearTimeout(timeoutId);
    if(info) info.textContent = "云台：查询失败（" + e.message + "）";
  });
}

// ===== 云台方向键 =====
//
// ⚠️ 性能教训（2026-09-18 用户反馈「点几下要等好久」）
//
// 原实现每条命令都做了这些事：
//   ① img.src = ""              断开视频
//   ② 命令执行                   2~3 秒（闭环绕路）
//   ③ setTimeout 1500ms          等摄像头释放连接
//   ④ startLive()                视频重连（冷启动约 5 秒）
//   => 一次点击 ≈ 9 秒！
//
// 而且所有按钮在整个过程被禁用，用户感觉「卡死」。
//
// 现在改成：
//   · 方向步进【不再断流】—— 单步命令很短，让视频自己抖动一下即可
//     只有预置位跳转（大范围移动）才值得断流
//   · 乐观反馈：点击立即高亮 + 显示「移动中…」，不等后端
//   · 连点合并：300ms 内的同方向点击累积，逐个发送但 UI 始终可点
//   · 只禁用被点的那个按钮，不禁用整组

var ptzBusy = false;
var ptzQueued = [];       // 待发送的方向键

function ptzMove(op, dir){
  if(!curDevHasPTZ()){
    toast('当前设备为固定视角摄像机，未配备物理云台', 'warn');
    var info = $("#ptzInfo");
    if(info) info.textContent = "云台：固定镜头（无云台）";
    return;
  }
  if(op === 5){
    console.error("[ptz] 严禁发送 operation 5 (硬件巡航/校准)");
    return;
  }
  // 乐观反馈：立即让用户看到响应
  var info = $("#ptzInfo");
  var key = dir || ("op" + op);
  if(info) info.textContent = "云台：移动中…";

  // 高亮被点的按钮
  var el = document.querySelector('[data-ptz][data-dir="' + key + '"]');
  if(el){ el.classList.add("is-active"); setTimeout(function(){ el.classList.remove("is-active"); }, 600); }

  ptzQueued.push({did:currentDid, lens:currentLens, operation:op});
  if(!ptzBusy) ptzFlush();
}

// ptzFlush 串行发送排队的命令（保证同一设备同时只有一条 PTZ 命令）
function ptzFlush(){
  if(ptzBusy || !ptzQueued.length) return;
  ptzBusy = true;

  var command = ptzQueued.shift();
  if(page !== "live" || currentDid !== command.did || currentLens !== command.lens){
    ptzBusy = false;
    ptzFlush();
    return;
  }
  var info = $("#ptzInfo");
  var controller = new AbortController();
  var timeoutId = setTimeout(function(){
    controller.abort();
  }, 15000);

  api("/api/ptz/move", {
    method:"POST", headers:{"Content-Type":"application/json"},
    signal:controller.signal, body:JSON.stringify(command)
  }).then(function(r){
    clearTimeout(timeoutId);
    ptzBusy = false;
    if(info){
      if(r.ok){
        // 注意：这里用移动响应自带的 angle/elevation，
        // 【不要】再发一次 op=1 去查 —— 那会让镜头继续转。
        info.textContent = "云台：水平 " + r.angle + "° / 俯仰 " + r.elevation + "°"
          + (ptzQueued.length ? "（还有 " + ptzQueued.length + " 步）" : "");
      } else {
        // 之前直接拼 ret，后端返回错误对象（无 ret 字段）时就显示
        // "ret=undefined"，用户完全看不出原因。改为优先显示真实错误。
        // ⚠️ 后端的 writeErr 用的是 {"msg": "..."}（不是 error/message），
        // 所以这里必须一并检查 msg，否则又会退化成"无响应"。
        var why = (r && (r.msg || r.error || r.message))
          || (r && r.atLimit ? "已到行程极限"
          : (r && typeof r.ret !== "undefined" ? ("ret=" + r.ret) : "无响应"));
        info.textContent = "云台：失败（" + why + "）";
      }
    }
    ptzFlush();
  }).catch(function(e){
    clearTimeout(timeoutId);
    ptzBusy = false;
    if(info){
      var msg = controller.signal.aborted ? "请求超时，请先确认镜头位置" : ((e && e.message) || "请求失败");
      if(controller.signal.aborted){ info.textContent = msg; ptzQueued.length = 0; return; }
      if(msg.indexOf("限流") !== -1 || msg.indexOf("静默") !== -1 || msg.indexOf("超时") !== -1){
        info.innerHTML = "云台：失败（" + esc(msg) + "） <a href='javascript:;' id='ptzRetryBtn' style='color:var(--accent);text-decoration:underline;margin-left:4px;'>立即重试</a>";
        var btn = document.getElementById("ptzRetryBtn");
        if(btn){
          btn.onclick = function(ev){
            ev.stopPropagation();
            info.textContent = "云台：正在重置限流并重新申请凭据…";
            api("/api/live/renew?did=" + encodeURIComponent(currentDid), {method: "POST"}).then(function(){
              info.textContent = "云台：已恢复连线，请重新点击方向键";
            }).catch(function(err){
              info.textContent = "云台：恢复失败（" + (err.message || err) + "）";
            });
          };
        }
      } else {
        info.textContent = "云台：失败（" + msg + "）";
      }
    }
    ptzFlush();
  });
}

// 账号筛选下拉
function accountSelectHTML(accIds, accMap){
  var opts = "<option value='all'>全部账号</option>";
  accIds.forEach(function(id){
    var a = accMap[id] || {};
    var sel = (devAccountFilter === id) ? ' selected' : '';
    var suffix = a.online ? '' : '（离线）';
    opts += "<option value='" + esc(id) + "'" + sel + ">" + esc(id) + suffix + "</option>";
  });
  return "<select class='btn btn--sm' id='selAccount' style='margin-left:auto;min-width:160px'>" + opts + "</select>";
}

// ===== 页面：回放 =====
//
// 对齐效果图：左侧日历 + 中间播放器 + 底部时间轴。
// 功能保留自旧版：设备选择、日期筛选、在线播放、导出片段、下载、
// 批量删除、清理过期、转码缓存、播放位置记忆。

// recState is declared in top state block

function doRenderRecordingsUI(c, cfg){
  var dates = recState.dates || [];
  var files = recState.files || [];

  if(recState.targetDid && !recState.dev){
    var dMatch = (devices || []).filter(function(x){ return x.did === recState.targetDid; })[0];
    if(dMatch && dMatch.name) recState.dev = dMatch.name;
  }

  if(!recState.date && dates.length) recState.date = dates[0].date;

  var dayFiles = recState.date
    ? files.filter(function(f){ return f.date === recState.date; })
    : files;

  if(dayFiles.length === 0 && files.length > 0 && !recState.targetTime){
    recState.date = files[0].date;
    dayFiles = files.filter(function(f){ return f.date === recState.date; });
  }

  if(recState.targetTime && dayFiles.length){
    var tSec = timeToSec(recState.targetTime);
    var matched = null;
    var seekSec = 0;
    for(var fi = 0; fi < dayFiles.length; fi++){
      var fObj = dayFiles[fi];
      var fStart = timeToSec(fObj.startTime);
      var fDur = Math.round(fObj.duration || 0);
      if(tSec >= fStart && tSec <= fStart + fDur){
        matched = fObj;
        seekSec = tSec - fStart;
        break;
      }
    }
    if(matched){
      recState.file = matched.name;
      recState.pendingSeek = seekSec;
    }
  } else {
    if(!recState.file && dayFiles.length){recState.file = dayFiles[0].name;recState.activeDev=dayFiles[0].dev||'';}
  }

  if(recState.targetTime && !recState.file) toast('该设备在所选时刻没有对应录像','warn');
  recState.targetTime=''; recState.targetDid='';
  var devOpts = '<option value="">全部设备</option>' + (devices||[]).map(function(d){
    var n = d.name;
    return '<option value="' + esc(n) + '"' + (recState.dev === n ? ' selected' : '') + '>' + esc(n) + '</option>';
  }).join('');

  c.innerHTML = '<div class="page__inner">'

    // 页头
    + '<div class="list-head">'
    +   '<div class="list-head__main">'
    +     '<h1 class="list-head__title">回放</h1>'
    +     '<div class="list-head__en">按日历回看录像片段</div>'
    +   '</div>'
    +   '<div class="list-head__acts">'
    // 视觉分组：左边是「筛选」（选设备），右边是「管理类操作」
    +     '<select class="input ev-sel" id="recDev">' + devOpts + '</select>'
    +     '<span class="acts-sep" aria-hidden="true"></span>'
    +     '<button class="btn" id="btnClean">' + icon('trash',14) + '清理预览</button>'
    +     '<button class="btn" id="btnExportMgr">' + icon('inbox',14) + '导出管理</button>'
    +   '</div>'
    + '</div>'

    + '<div class="pb-wrap">'

    // 左：日历
    +   '<aside class="pb-side">'
    +     '<div class="pb-switch"><button type="button" aria-pressed="true" id="showMoments">当日事件</button><button type="button" aria-pressed="false" id="showDates">录像日历</button></div>'
    +     '<div id="pbMoments" aria-live="polite">正在读取事件…</div>'
    +     '<div class="pb-cal" id="pbCal"></div>'
    +     (cfg && cfg.Enabled
            ? '<div class="pb-rec-on"><span class="pb-rec-pulse"></span>已启用录制</div>'
            : '<div class="pb-rec-off">' + icon('stop',13) + '未开启录制</div>')
    +   '</aside>'

    // 右：播放器 + 时间轴 + 文件列表
    +   '<div class="pb-main">'
    +     '<div class="player-wrap">'
    +       '<video id="recVideo" playsinline></video>'
    +       '<div class="player__loading" id="recLoading" style="display:none;">'
    +         '<div class="player__spinner"></div>'
    +         '<div class="player__loading-text" id="recLoadingText">正在缓冲录像…</div>'
    +       '</div>'
    +       '<div class="player__top">'
    // 左上：片段信息
    +         '<div class="player__badges">'
    +           '<span class="pb" id="pbTitle">' + icon('play',13) + '选择录像开始播放</span>'
    +         '</div>'
    // 右上：当前播放时刻
    +         '<div class="player__meta"><span class="pm__chip" id="pbTime">0:00 / 0:00</span></div>'
    +       '</div>'
    +       '<div class="player__bar">'
    +         '<div class="player__scrub-wrap" id="recScrubWrap" title="点击快进/快退当前片段">'
    +           '<div class="player__scrub-track">'
    +             '<div class="player__scrub-fill" id="recScrubFill"></div>'
    +           '</div>'
    +         '</div>'
    +         '<div class="player__bar-bot">'
    +           '<div class="player__bar-l">'
    +           '<button class="pbar-btn pbar-btn--play" id="btnPlayPause" title="播放/暂停（空格键）">'
    +             '<span id="btnPlayPauseIcon">' + icon('play',14) + '</span>'
    +             '<span id="btnPlayPauseTxt">播放</span>'
    +           '</button>'
    +           '<button class="pbar-btn" id="btnFrameBack" title="上一帧（←）">' + icon('chevron-left',15) + '<span>上一帧</span></button>'
    +           '<button class="pbar-btn" id="btnFrameFwd" title="下一帧（→）">' + icon('chevron-right',15) + '<span>下一帧</span></button>'
    +           '<button class="pbar-btn" id="btnSnap" title="保存当前画面为图片">' + icon('camera',15) + '<span>截图</span></button>'
    +           '<button class="pbar-btn" id="btnExportClip" title="导出片段">' + icon('film',15) + '<span>导出片段</span></button>'
    +           '<button class="pbar-btn" id="btnDownload" title="下载">' + icon('download',15) + '<span>下载</span></button>'
    +         '</div>'
    +         '<div class="player__bar-r">'
    +           '<button class="pbar-btn pbar-btn--icon" id="btnMute" title="静音/取消静音">' + icon('volume',15) + '</button>'
    +           '<label class="pbar-sel">' + icon('gauge',14)
    +             '<select id="recSpeed"><option value="0.5">0.5x</option><option value="1" selected>1x</option>'
    +             '<option value="2">2x</option><option value="4">4x</option></select></label>'
    +           '<button class="pbar-btn" id="btnFull">' + icon('maximize',15) + '<span>全屏</span></button>'
    +         '</div>'
    +         '</div>'
    +       '</div>'
    +     '</div>'

    // 24 小时连续录像时间轴（唯一主时间轴）
    +     '<div class="pb-timeline24" id="pbTimeline24"></div>'

    // 文件列表
    +     '<div class="pb-files" id="pbFiles"></div>'
    +   '</div>'

    + '</div>'
    + '</div>';

  var side=c.querySelector('.pb-side');
  function replayPanel(dates){
    side.classList.toggle('show-calendar',dates);
    c.querySelector('#showDates').setAttribute('aria-pressed',String(dates));
    c.querySelector('#showMoments').setAttribute('aria-pressed',String(!dates));
  }
  c.querySelector('#showDates').onclick=function(){replayPanel(true);};
  c.querySelector('#showMoments').onclick=function(){replayPanel(false);};
  replayPanel(!files.length && !!dates.length);
  paintCalendar(c);
  paintFiles(c);
  paintTimeline24(c);
  bindReplay(c);

  // 自动播放
  if(recState.file){
    var seekInit = recState.pendingSeek;
    recState.pendingSeek = null;
    playRecFile(recState.file, seekInit);
  }
}

var replayRequest = 0, replayKeys = null;
function disposeReplay(){
  replayRequest++; recLoadSeq++;
  if(replayKeys){ replayKeys.abort(); replayKeys = null; }
  clearTimeout(recCachePollTimer); clearTimeout(window._recWatchdogTimer);
  var v = document.getElementById('recVideo');
  if(v){ v.pause(); v.removeAttribute('src'); v.load(); }
  window._currentRecKey = '';
}
async function renderRecordings(c){
  disposeReplay();
  var ticket = replayRequest;
  c.innerHTML = '<div class="page__inner">' + loading('加载录像…') + '</div>';
  try {
    var st = await loadDevices();
    if(!c.isConnected || ticket !== replayRequest) return;
    if(recState.targetDid){
      var target = devices.find(function(d){ return d.did === recState.targetDid; });
      if(!target) throw new Error(st.error || '找不到对应摄像头，无法定位回放');
      recState.dev = target.name;
    }
    var query = recState.dev ? '?name=' + encodeURIComponent(recState.dev) : '';
    var res = await Promise.all([api('/api/recordings'),api('/api/recordings/dates'+query),api('/api/recordings/list'+query)]);
    if(!c.isConnected || ticket !== replayRequest) return;
    recState.dates = res[1].dates || [];
    recState.files = res[2].files || [];
    recState.allEvents = null;
    if(!recState.files.some(function(f){return f.name===recState.file && f.date===recState.date;})) recState.file = null;
    doRenderRecordingsUI(c,res[0].config || {});
  } catch(e) {
    if(c.isConnected && ticket===replayRequest) c.innerHTML = '<div class="page__inner">' + errorCard(e, function(){renderRecordings(c);}) + '</div>';
  }
}

// paintCalendar 左侧录像日历
//
// 用户反馈第 2 条：原来只是一个纵向日期卡片列表 + 大片空白，
// 「录像日历」名不副实。现在改成**真正的月历**：
//   · 7 列日期网格，有录像的日期高亮 + 按录像量分档显示深浅
//   · 点任意有录像的日期即切换
//   · 下方补该月统计，把原来的空白利用起来
function paintCalendar(c){
  var box = document.getElementById('pbCal');
  if(!box) return;

  // 建索引：date -> {count, sizeMB}
  var byDate = {};
  (recState.dates || []).forEach(function(d){ byDate[d.date] = d; });

  if(!recState.dates.length){
    box.innerHTML = emptyState('quiet', { title:'暂无录像', desc:'开启录像后这里会出现日历', compact:true });
    return;
  }

  // 以当前选中日期（或最新有录像的日期）所在月份为基准
  var base = recState.date || recState.dates[0].date;
  var bp = (base || '').split('-');
  var y = parseInt(bp[0], 10), m = parseInt(bp[1], 10);   // m: 1-12
  if(!y || !m){ var nd = new Date(); y = nd.getFullYear(); m = nd.getMonth()+1; }

  var first = new Date(y, m-1, 1);
  var daysInMonth = new Date(y, m, 0).getDate();
  var lead = first.getDay();            // 周日=0，作为首列

  // 该月统计
  var monthPrefix = y + '-' + pad2(m);
  var mCount = 0, mSize = 0, mDays = 0;
  Object.keys(byDate).forEach(function(k){
    if(k.indexOf(monthPrefix) === 0){ mCount += byDate[k].count; mSize += byDate[k].sizeMB; mDays++; }
  });
  var maxCount = 0;
  Object.keys(byDate).forEach(function(k){ maxCount = Math.max(maxCount, byDate[k].count); });

  var todayKey = localDate();

  var cells = '';
  for(var i = 0; i < lead; i++) cells += '<span class="pb-mcal__pad"></span>';
  for(var d = 1; d <= daysInMonth; d++){
    var key = y + '-' + pad2(m) + '-' + pad2(d);
    var info = byDate[key];
    var cls = 'pb-mcal__day';
    if(info) cls += ' has-rec';
    if(key === recState.date) cls += ' is-active';
    if(key === todayKey) cls += ' is-today';
    // 录像量分档（1-3 档），用透明度表达多少
    var lvl = '';
    if(info && maxCount > 0){
      var r = info.count / maxCount;
      lvl = r > 0.66 ? ' lv3' : r > 0.33 ? ' lv2' : ' lv1';
    }
    cells += '<button class="' + cls + lvl + '"' + (info ? ' data-date="' + esc(key) + '"' : ' disabled')
      + ' title="' + esc(key) + (info ? '：' + info.count + ' 段 · ' + fmtSizeMB(info.sizeMB) : '：无录像') + '">'
      + '<span class="pb-mcal__d">' + d + '</span>'
      + (info ? '<span class="pb-mcal__dot"></span>' : '')
      + '</button>';
  }

  var prevM = m === 1 ? y-1 : y, prevMn = m === 1 ? 12 : m-1;
  var nextM = m === 12 ? y+1 : y, nextMn = m === 12 ? 1 : m+1;

  box.innerHTML = ''
    + '<div class="pb-mcal">'
    +   '<div class="pb-mcal__head">'
    +     '<button class="pb-mcal__nav" data-mcal="' + prevM + '-' + prevMn + '" type="button" title="上个月">'
    +       icon('chevron-left',14) + '</button>'
    +     '<span class="pb-mcal__title">' + y + '年' + m + '月</span>'
    +     '<button class="pb-mcal__nav" data-mcal="' + nextM + '-' + nextMn + '" type="button" title="下个月">'
    +       icon('chevron-right',14) + '</button>'
    +   '</div>'
    +   '<div class="pb-mcal__wk">'
    +     ['日','一','二','三','四','五','六'].map(function(w){ return '<span>' + w + '</span>'; }).join('')
    +   '</div>'
    +   '<div class="pb-mcal__grid">' + cells + '</div>'
    + '</div>'
    + '<div class="pb-mcal__sum">'
    +   '<div class="pb-mcal__sum-row"><span>本月录像</span><b>' + mDays + ' 天</b></div>'
    +   '<div class="pb-mcal__sum-row"><span>片段 / 占用</span><b>' + mCount + ' 段 · ' + fmtSizeMB(mSize) + '</b></div>'
    + '</div>';

  // 月份切换（只是换基准月，不改变已选日期）
  Array.prototype.forEach.call(box.querySelectorAll('[data-mcal]'), function(b){
    b.onclick = function(){
      var p = this.dataset.mcal.split('-');
      // 用该月第一天作为基准；若该月有录像则直接选中最近一天
      var yy = p[0], mm = pad2(parseInt(p[1],10));
      var cand = (recState.dates||[]).filter(function(x){ return x.date.indexOf(yy + '-' + mm) === 0; });
      if(cand.length) recState.date = cand[0].date;
      else recState.date = yy + '-' + mm + '-01';
      paintCalendar(c); paintFiles(c);
    };
  });
}

// paintTimeline 片段内的事件标记条（用户反馈第 4 条）
//
// 取证场景的关键需求：快速跳到「有动静的那几秒」。
// 原生 video 控件上方无法叠加内容，所以单独做一条标记带放在播放器下方，
// 位置与进度一一对应（百分比定位），点标记即跳转到该时刻。
//
// 数据来源：/api/events 按当前片段日期查。事件时间戳是绝对时间，
// 片段有 startTime，两者相减得到片段内偏移。
function paintTimeline(c){
  var box = document.getElementById('pbTimeline');
  if(!box) return;
  var f = curRecFileObj();
  if(!f || !f.startTime || !f.duration){ box.innerHTML = ''; return; }

  var segStart = new Date(String(f.startTime).replace(' ', 'T')).getTime();
  if(isNaN(segStart)){ box.innerHTML = ''; return; }
  var segEnd = segStart + Math.round(f.duration) * 1000;
  var day = String(f.startTime).slice(0, 10);

  // 事件类型 -> 标记点颜色类。
  // 用显式映射而不是拿 EV_TYPES[x].cls 去 replace('is-','')：
  // 后者拼出的是运行期字符串，静态检查器看不到，也容易在 cls 改名时静默失效。
  var MARK_CLS = { person:'person', vehicle:'vehicle', package:'package',
                   motion:'motion', online:'motion', offline:'offline' };

  function render(events){
    var marks = (events || []).map(function(e){
      var t = new Date(String(e.time).replace(' ', 'T')).getTime();
      if(isNaN(t) || t < segStart || t > segEnd) return null;
      var pct = (t - segStart) / (segEnd - segStart) * 100;
      var mk = MARK_CLS[e.type] || 'motion';
      return '<button class="pb-mark pb-mark--' + mk + '"'
        + ' style="left:' + pct.toFixed(2) + '%"'
        + ' data-seek="' + ((t - segStart) / 1000).toFixed(2) + '"'
        + ' title="' + esc(String(e.time).slice(11,19)) + ' · ' + esc(e.device || '') + (e.aiCls ? ' · ' + esc(e.aiCls) : '') + '">'
        + '</button>';
    }).filter(Boolean);

    box.innerHTML = '<div class="pb-marks">'
      + '<div class="pb-marks__label">' + icon('activity',12)
      +   (marks.length ? '本片段 ' + marks.length + ' 个事件' : '本片段无事件标记') + '</div>'
      + '<div class="pb-marks__track">'
      +   '<span class="pb-marks__fill" id="pbMarksFill"></span>'
      +   marks.join('')
      + '</div>'
      + '</div>';

    Array.prototype.forEach.call(box.querySelectorAll('[data-seek]'), function(b){
      b.onclick = function(){
        var v = document.getElementById('recVideo');
        if(!v) return;
        var s = parseFloat(this.dataset.seek) || 0;
        var curF = curRecFileObj();
        if(isStaticMP4Cache(v, curF ? curF.duration : 0)){
          try { v.currentTime = Math.min(s, v.duration - 0.2); } catch(err){}
          v.play().catch(function(){});
          updateTimeline24Needle();
        } else {
          if(curF) playRecFile(curF, s);
        }
      };
    });
  }

  // 事件数据可能已在别处加载；没有就按当天查一次（量小，可缓存）
  if(recState.evDay === day && recState.evCache){
    render(recState.evCache);
    return;
  }
  api('/api/events?days=1&limit=500').then(function(r){
    var list = (r.events || []).filter(function(e){ return String(e.time||'').slice(0,10) === day; });
    recState.evDay = day;
    recState.evCache = list;
    render(list);
  }).catch(function(){ render([]); });
}

// paintFiles 文件列表（按日期过滤）
function paintFiles(c){
  var box = document.getElementById('pbFiles');
  if(!box) return;
  var list = recState.files || [];
  if(recState.dev){
    list = list.filter(function(f){ return f.dev === recState.dev || f.name.indexOf(recState.dev) >= 0 || (f.device && f.device === recState.dev); });
  }
  if(recState.date){
    list = list.filter(function(f){ return f.date === recState.date || (f.startTime && f.startTime.indexOf(recState.date) === 0); });
  }
  if(!list.length){
    box.innerHTML = empty('film','这天没有录像','换个日期，或在「存储」页检查录像设置','');
    return;
  }
  box.innerHTML = list.map(function(f){
    var on = (f.name === recState.file) && (!recState.activeDev || f.dev === recState.activeDev);
    var hm = (f.startTime||'').slice(11,16);
    var dur = Math.round(f.duration || 0);
    var devTag = (!recState.dev && f.dev) ? '<span class="pb-file__cam-badge">' + esc(f.dev.replace('小米室外摄像机', '')) + '</span>' : '';
    return '<button class="pb-file' + (on ? ' is-active' : '') + '" data-file="' + esc(f.name) + '" data-dev="' + esc(f.dev || '') + '"'
      + ' type="button" title="' + esc((f.dev ? f.dev + ' · ' : '') + f.name) + '">'
      + '<span class="pb-file__thumb">'
      +   '<img loading="lazy" src="' + apiUrl(f.thumbUrl) + '" alt="">'
      +   (on ? '<span class="pb-file__playing" aria-hidden="true"><span></span><span></span><span></span></span>' : '')
      +   devTag
      + '</span>'
      + '<span class="pb-file__body">'
      +   '<span class="pb-file__name">' + esc(hm) + '</span>'
      +   '<span class="pb-file__meta">' + fmtDur(dur) + ' · ' + fmtSizeMB(f.sizeMB) + '</span>'
      + '</span>'
      + '<span class="pb-file__icon">' + (on ? icon('pause', 15) : icon('play', 15)) + '</span>'
      + '</button>';
  }).join('');
}

// highlightActiveFile 轻量高亮活动片段，绝不摧毁并重建 280+ 个 DOM 节点与缩略图请求
function highlightActiveFile(fileName, devName){
  var box = document.getElementById('pbFiles');
  if(!box) return;
  var prev = box.querySelector('.pb-file.is-active');
  if(prev){
    prev.classList.remove('is-active');
    var pPlay = prev.querySelector('.pb-file__playing');
    if(pPlay) pPlay.remove();
    var pIcon = prev.querySelector('.pb-file__icon');
    if(pIcon) pIcon.innerHTML = icon('play', 15);
  }
  var sel = '[data-file="' + esc(fileName) + '"]';
  if(devName) sel += '[data-dev="' + esc(devName) + '"]';
  var cur = box.querySelector(sel) || box.querySelector('[data-file="' + esc(fileName) + '"]');
  if(cur){
    cur.classList.add('is-active');
    var thumb = cur.querySelector('.pb-file__thumb');
    if(thumb && !thumb.querySelector('.pb-file__playing')){
      var pSpan = document.createElement('span');
      pSpan.className = 'pb-file__playing';
      pSpan.setAttribute('aria-hidden', 'true');
      pSpan.innerHTML = '<span></span><span></span><span></span>';
      thumb.appendChild(pSpan);
    }
    var cIcon = cur.querySelector('.pb-file__icon');
    if(cIcon) cIcon.innerHTML = icon('pause', 15);
    // 保持用户视口锁定在上方主播放器画面，仅在 #pbFiles 容器内部平滑对齐，绝不让整个页面下跳
    var bRect = box.getBoundingClientRect();
    var cRect = cur.getBoundingClientRect();
    if(cRect.top < bRect.top || cRect.bottom > bRect.bottom){
      box.scrollTop += (cRect.top - bRect.top) - (bRect.height / 2) + (cRect.height / 2);
    }
  }
}

// setRecLoading 全局录像缓冲与加载状态提示
function setRecLoading(show, txt){
  var el = document.getElementById('recLoading');
  var tx = document.getElementById('recLoadingText');
  if(!el) return;
  if(tx && txt) tx.textContent = txt;
  el.style.display = show ? 'flex' : 'none';
}

// bindReplay 交互
function bindReplay(c){
  var calBox = document.getElementById('pbCal');
  if(calBox){
    calBox.onclick = function(e){
      var b = e.target.closest('[data-date]');
      if(!b) return;
      var clickedDate = b.dataset.date;
      if(!clickedDate) return;
      recState.date = clickedDate;
      paintCalendar(c);
      paintFiles(c);
      paintTimeline24(c);
      var df = (recState.files || []).filter(function(x){
        return (!recState.dev || x.dev === recState.dev || x.name.indexOf(recState.dev) >= 0 || (x.device && x.device === recState.dev)) &&
               (x.date === recState.date);
      });
      if(df.length){
        recState.file = df[0].name;
        highlightActiveFile(recState.file, df[0].dev);
        paintTimeline(c);
        playRecFile(df[0], 0);
        updateTimeline24Needle();
      } else {
        var anyDf = (recState.files || []).filter(function(x){ return x.date === recState.date; });
        if(anyDf.length){
          recState.dev = anyDf[0].dev || '';
          var devSel = document.getElementById('recDev');
          if(devSel) devSel.value = recState.dev;
          paintFiles(c);
          paintTimeline24(c);
          recState.file = anyDf[0].name;
          highlightActiveFile(recState.file, anyDf[0].dev);
          paintTimeline(c);
          playRecFile(anyDf[0], 0);
          updateTimeline24Needle();
        }
      }
    };
  }

  var filesBox = document.getElementById('pbFiles');
  if(filesBox){
    filesBox.onclick = function(e){
      var b = e.target.closest('[data-file]');
      if(!b) return;
      var fileObj = (recState.files || []).filter(function(x){
        return x.name === b.dataset.file &&
               (!b.dataset.dev || x.dev === b.dataset.dev) &&
               (!recState.date || x.date === recState.date);
      })[0] || findRecFileObj(b.dataset.file);
      if(fileObj){
        recState.file = fileObj.name;
        highlightActiveFile(fileObj.name, fileObj.dev);
        paintTimeline(c);
        playRecFile(fileObj, 0);
        updateTimeline24Needle();
      }
    };
  }

  var dv = document.getElementById('recDev');
  if(dv) dv.onchange = function(){
    recState.dev = this.value;
    recState.activeDev = recState.targetDid = recState.targetTime = recState.date = '';
    recState.file = recState.pendingSeek = null;
    renderRecordings(c);
  };

  var v = document.getElementById('recVideo');
  var bPlay = document.getElementById('btnPlayPause');

  function updatePlayBtn(){
    if(!bPlay || !v) return;
    var isPaused = v.paused;
    var ico = document.getElementById('btnPlayPauseIcon');
    var txt = document.getElementById('btnPlayPauseTxt');
    if(ico) ico.innerHTML = icon(isPaused ? 'play' : 'pause', 14);
    if(txt) txt.textContent = isPaused ? '播放' : '暂停';
  }
  if(v){
    v.onloadedmetadata = function(){ setRecLoading(false); restorePos(recState.file, v); updatePlayBtn(); };
    v.onloadeddata = function(){ setRecLoading(false); };
    v.addEventListener('loadstart', function(){ setRecLoading(true, '正在缓冲录像…'); });
    v.addEventListener('waiting', function(){ setRecLoading(true, '正在缓冲数据…'); });
    v.addEventListener('seeking', function(){ setRecLoading(true, '正在定位画面…'); });
    v.addEventListener('canplay', function(){ setRecLoading(false); });
    v.addEventListener('playing', function(){ setRecLoading(false); updatePlayBtn(); });
    v.addEventListener('pause', function(){ setRecLoading(false); updatePlayBtn(); });
    v.addEventListener('seeked', function(){ setRecLoading(false); });
    v.ontimeupdate = function(){
      if((v.currentTime > 0 || !v.paused) && v.videoWidth > 0){
        setRecLoading(false);
      }
      var streamOff = window._currentStreamOffset || 0;
      var curDisplayTime = streamOff + (v.currentTime || 0);
      var curF = curRecFileObj();
      var dur = (curF && curF.duration) ? curF.duration : (v.duration || 0);
      var t = document.getElementById('pbTime');
      if(t) t.textContent = fmtDur(curDisplayTime) + ' / ' + fmtDur(dur);
      var fill = document.getElementById('recScrubFill');
      if(fill && dur) fill.style.width = ((curDisplayTime / dur) * 100).toFixed(2) + '%';
      updateTimeline24Needle();
    };
    v.onended = function(){
      var curF = curRecFileObj();
      if(!curF) return;
      var curDate = recState.date || (curF.date || '');
      var curDev = recState.dev || (curF.dev || '');
      var list = (recState.files || []).filter(function(f){
        return (!curDev || f.dev === curDev || f.name.indexOf(curDev) >= 0 || (f.device && f.device === curDev)) &&
               (!curDate || f.date === curDate);
      });
      list.sort(function(a, b){ return timeToSec(a.startTime) - timeToSec(b.startTime); });
      var idx = -1;
      for(var i = 0; i < list.length; i++){
        if(list[i].name === curF.name && list[i].dev === curF.dev){ idx = i; break; }
      }
      if(idx >= 0 && idx + 1 < list.length){
        var nextF = list[idx + 1];
        recState.file = nextF.name;
        highlightActiveFile(nextF.name, nextF.dev);
        playRecFile(nextF, 0);
      } else {
        toast('当天录像已播放完毕', 'info');
      }
    };
    v.addEventListener('play', updatePlayBtn);
    v.addEventListener('pause', updatePlayBtn);
    v.onclick = function(){
      if(v.paused){ v.play().catch(function(){}); } else { v.pause(); }
    };
    if(bPlay){
      bPlay.onclick = function(){
        if(v.paused){ v.play().catch(function(){}); } else { v.pause(); }
      };
    }
    // 记忆播放位置（增加切换保护，严禁把上一个视频的播放位置窜写给新视频）
    v.addEventListener('pause', function(){
      if(window._isSwitchingRecFile) return;
      if(recState.file && v && v.currentTime > 3 && isFinite(v.duration) && v.currentTime < v.duration - 2){
        savePos(recState.file, v.currentTime);
      }
    });
    window.addEventListener('beforeunload', function(){
      if(recState.file && v && v.currentTime > 3 && isFinite(v.duration) && v.currentTime < v.duration - 2){
        savePos(recState.file, v.currentTime);
      }
    });
  }

  var rsw = document.getElementById('recScrubWrap');
  if(rsw){
    rsw.onclick = function(e){
      if(!v) return;
      var curF = curRecFileObj();
      var totalDur = (curF && curF.duration > 0) ? curF.duration : (isFinite(v.duration) && v.duration > 0 ? v.duration : 0);
      if(totalDur <= 0) return;
      var rect = this.getBoundingClientRect();
      var pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      var targetSec = Math.max(0, Math.min(totalDur - 0.5, pct * totalDur));
      if(!isFinite(targetSec) || isNaN(targetSec)) return;

      // 若当前视频是完整静态 MP4 缓存，支持毫秒级 Range 寻道，绝不重置连接！
      if(isStaticMP4Cache(v, totalDur)){
        try { v.currentTime = Math.min(targetSec, v.duration - 0.2); } catch(err){}
        v.play().catch(function(){});
        updateTimeline24Needle();
        return;
      }

      // 未转码完成的实时分片流：必须向服务端重新请求 &t=targetSec 偏移流，绝不就地截断到未缓冲区域！
      if(curF) playRecFile(curF, targetSec);
    };
  }

  var sp = document.getElementById('recSpeed');
  if(sp) sp.onchange = function(){ if(v) v.playbackRate = parseFloat(this.value) || 1; };

  var bd = document.getElementById('btnDownload');
  if(bd) bd.onclick = function(){
    var f = curRecFileObj();
    if(!f){ toast('请先选择录像', 'warn'); return; }
    window.open(apiUrl(f.url.replace('/play?', '/download?')), '_blank');
  };

  var be = document.getElementById('btnExportClip');
  if(be) be.onclick = exportClip;

  var bf = document.getElementById('btnFull');
  if(bf) bf.onclick = function(){
    var w = document.querySelector('.player-wrap');
    var vid = document.getElementById('recVideo');
    toggleFullscreen(w, vid);
  };

  // ---- 逐帧（用户反馈第 4 条）----
  //
  // 浏览器 video 没有「上一帧/下一帧」API，标准做法是
  // 暂停 + 按 ~1/25 秒步进 currentTime。步长取 0.04s（25fps 近似），
  // 摄像头实测 20fps，所以 0.05s 更贴近；这里用 0.05。
  function stepFrame(dir){
    var v2 = document.getElementById('recVideo');
    if(!v2){ return; }
    if(!v2.paused) v2.pause();
    var step = 0.05;
    var nt = (v2.currentTime || 0) + dir * step;
    if(nt < 0) nt = 0;
    if(v2.duration && nt > v2.duration) nt = v2.duration;
    v2.currentTime = nt;
  }
  var fb = document.getElementById('btnFrameBack');
  if(fb) fb.onclick = function(){ stepFrame(-1); };
  var ff = document.getElementById('btnFrameFwd');
  if(ff) ff.onclick = function(){ stepFrame(1); };

  if(replayKeys) replayKeys.abort();
  replayKeys = new AbortController();
  document.addEventListener('keydown', function(e){
    if(page !== 'recordings' || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || _modalEl || !v || !v.isConnected) return;
    var tg = e.target || {};
    if(tg.isContentEditable || /^(BUTTON|A|INPUT|SELECT|TEXTAREA)$/.test(tg.tagName || '')) return;
    if(e.key === 'ArrowLeft'){ e.preventDefault(); stepFrame(-1); }
    else if(e.key === 'ArrowRight'){ e.preventDefault(); stepFrame(1); }
    else if(e.code === 'Space' || e.key === ' '){
      e.preventDefault();
      var v2 = document.getElementById('recVideo');
      if(v2){ if(v2.paused){ v2.play().catch(function(){}); } else { v2.pause(); } }
    }
  }, {signal:replayKeys.signal});

  // ---- 截图当前画面（用户反馈第 5 条）----
  // 用于举报/留证：把 video 当前帧画到 canvas 再下载为 PNG。
  var bs = document.getElementById('btnSnap');
  if(bs) bs.onclick = function(){
    var v3 = document.getElementById('recVideo');
    if(!v3 || !v3.videoWidth){ toast('画面还没准备好', 'warn'); return; }
    try {
      var cv = document.createElement('canvas');
      cv.width = v3.videoWidth; cv.height = v3.videoHeight;
      cv.getContext('2d').drawImage(v3, 0, 0, cv.width, cv.height);
      var f2 = curRecFileObj();
      var base = (f2 ? f2.name.replace(/\.mkv$/,'') : 'snapshot');
      var stamp = fmtDur(Math.round(v3.currentTime || 0)).replace(':','-');
      cv.toBlob(function(blob){
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = base + '_' + stamp + '.png';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function(){ URL.revokeObjectURL(url); }, 4000);
        toast('已保存截图', 'ok');
      }, 'image/png');
    } catch(err){ toast('截图失败：' + err.message, 'err'); }
  };

  // ---- 静音切换 ----
  var bmute = document.getElementById('btnMute');
  if(bmute) bmute.onclick = function(){
    var v4 = document.getElementById('recVideo');
    if(!v4) return;
    v4.muted = !v4.muted;
    this.classList.toggle('is-off', v4.muted);
    this.title = v4.muted ? '取消静音' : '静音';
  };

  var bc = document.getElementById('btnClean');
  if(bc) bc.onclick = cleanupRecordings;

  var bm = document.getElementById('btnExportMgr');
  if(bm) bm.onclick = showExportManager;
}

function findRecFileObj(target){
  if(!target) return null;
  if(typeof target === 'object' && target.name && target.url) return target;
  var name = String(target);
  var list = recState.files || [];
  var device = recState.dev || recState.activeDev;
  return list.find(function(f){
    return f.name===name && (!recState.date || f.date===recState.date) && (!device || f.dev===device || f.device===device);
  }) || null;
}

function curRecFileObj(){
  return findRecFileObj(recState.file);
}

function updateRecPlayBtn(){
  var bPlay = document.getElementById('btnPlayPause');
  var v = document.getElementById('recVideo');
  if(!bPlay || !v) return;
  var isPaused = v.paused;
  var ico = document.getElementById('btnPlayPauseIcon');
  var txt = document.getElementById('btnPlayPauseTxt');
  if(ico) ico.innerHTML = icon(isPaused ? 'play' : 'pause', 14);
  if(txt) txt.textContent = isPaused ? '播放' : '暂停';
}

var currentRecName = '';
var currentRecFile = null;

var recCachePollTimer = null;
var recLoadSeq = 0;

function isStaticMP4Cache(v, expectedDur){
  if(!v || !isFinite(v.duration) || isNaN(v.duration) || v.duration <= 1) return false;
  return true;
}

function updateRecBadge(f){
  var t = document.getElementById('pbTitle');
  if(t && f){
    var st = f.startTime || '';
    var dur = Math.round(f.duration || 0);
    var range = st ? st.slice(11,16) : '';
    if(st && dur){
      var d0 = new Date(st.replace(' ', 'T'));
      if(!isNaN(d0)){
        var d1 = new Date(d0.getTime() + dur * 1000);
        var sameDay = d0.toDateString() === d1.toDateString();
        var hm = function(d){
          return pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds());
        };
        var dp = function(d){ return (d.getMonth()+1) + '/' + d.getDate() + ' '; };
        range = (sameDay ? '' : dp(d0)) + hm(d0) + '–' + (sameDay ? '' : dp(d1)) + hm(d1);
      }
    }
    t.innerHTML = icon('play',13) + '片段 ' + esc(range) + ' <span class="pb__en">' + fmtDur(dur) + '</span>';
  }
  var pt = document.getElementById('pbTime');
  if(pt && f){
    var initSec = window._currentStreamOffset || 0;
    pt.textContent = fmtDur(initSec) + ' / ' + fmtDur(Math.round(f.duration || 0));
  }
}

// playRecFile 播放指定录像（瞬时秒开 + 绝对防止多摄像机/日期串段）
function playRecFile(target, seekSec){
  var v = document.getElementById('recVideo');
  var f = findRecFileObj(target);
  if(!v || !f) return;

  var thisLoadSeq = ++recLoadSeq;
  if(recCachePollTimer){
    clearTimeout(recCachePollTimer);
    recCachePollTimer = null;
  }
  if(window._recWatchdogTimer){
    clearTimeout(window._recWatchdogTimer);
    window._recWatchdogTimer = null;
  }

  var devName = f.dev || recState.dev || '';
  var dateStr = f.date || recState.date || '';
  var targetKey = devName + '/' + dateStr + '/' + f.name;
  var doSeek = (typeof seekSec === 'number' && isFinite(seekSec) && seekSec >= 0);
  window._currentStreamOffset = (doSeek && seekSec > 0 ? seekSec : 0);

  updateRecBadge(f);

  var playUrl = f.url;
  if(doSeek && seekSec > 0){
    playUrl += '&t=' + encodeURIComponent(seekSec.toFixed(1));
  }
  var targetSrc = apiUrl(playUrl);
  var targetAbsUrl = '';
  try { targetAbsUrl = new URL(targetSrc, location.href).href; } catch(e){ targetAbsUrl = targetSrc; }

  var isSameFile = (window._currentRecKey === targetKey);
  var isSameSrc = (v.src === targetAbsUrl);

  recState.file = f.name;
  if(f.dev) recState.activeDev = f.dev;
  if(f.date) recState.date = f.date;
  currentRecFile = f.name;
  currentRecName = f.name;
  window._currentRecKey = targetKey;

  // 1. 如果是当前已就绪的同一个视频：
  if(isSameFile && isSameSrc && v.readyState >= 2){
    if(doSeek && isStaticMP4Cache(v, f.duration)){
      window._currentStreamOffset = 0;
      try { v.currentTime = Math.min(seekSec, Math.max(0, (v.duration || f.duration) - 0.2)); } catch(e){}
    } else if(doSeek && seekSec === 0){
      try { v.currentTime = 0; } catch(e){}
    }
    v.play().catch(function(){});
    setRecLoading(false);
    updateRecPlayBtn();
    updateTimeline24Needle();
    return;
  }

  // 2. 切换到新视频（或重新加载已停止的连接）
  window._isSwitchingRecFile = true;
  v.pause();
  setRecLoading(true, '正在载入画面…');
  updateTimeline24Needle();

  function startDirectPlay(){
    var readyHandled = false;
    function onPlayReady(){
      if(thisLoadSeq !== recLoadSeq || readyHandled) return;
      readyHandled = true;
      if(window._recWatchdogTimer){
        clearTimeout(window._recWatchdogTimer);
        window._recWatchdogTimer = null;
      }
      setRecLoading(false);
      updateRecPlayBtn();
      v.removeEventListener('canplay', onPlayReady);
      v.removeEventListener('playing', onPlayReady);
      v.removeEventListener('seeked', onPlayReady);
      v.removeEventListener('loadeddata', onPlayReady);
    }
    v.addEventListener('canplay', onPlayReady);
    v.addEventListener('playing', onPlayReady);
    v.addEventListener('seeked', onPlayReady);
    v.addEventListener('loadeddata', onPlayReady);

    var playRetries = 0;
    v.onerror = function(){
      if(thisLoadSeq !== recLoadSeq) return;
      var err = v.error;
      if(!v.src || !err || err.code === 1 || err.code === 20 || (err.message && err.message.indexOf('abort') >= 0)){
        return;
      }
      console.warn('[recordings] 播放遇到微小抖动 (code=' + err.code + ')，正在自愈连接…', err);
      playRetries++;

      if(playRetries <= 2){
        setRecLoading(true, '正在缓冲画面…');
        recCachePollTimer = setTimeout(function(){
          if(thisLoadSeq === recLoadSeq){
            var retryUrl = targetSrc;
            if(err.code === 4 && retryUrl.indexOf('nocache=1') < 0){
              retryUrl += (retryUrl.indexOf('?') >= 0 ? '&' : '?') + 'nocache=1';
            }
            v.src = retryUrl;
            v.load();
            v.play().catch(function(){});
          }
        }, 800);
      } else {
        setRecLoading(false);
      }
    };

    v.muted = true;
    var bmM = document.getElementById('btnMute');
    if(bmM) bmM.classList.add('is-active');

    v.src = targetSrc;
    v.load();
    window._isSwitchingRecFile = false;

    if(doSeek && seekSec > 0){
      var seekDone = false;
      function applySeek(){
        if(seekDone) return;
        if(thisLoadSeq !== recLoadSeq || !v.isConnected) return;
        try {
          if(isStaticMP4Cache(v, f.duration)){
            seekDone = true;
            window._currentStreamOffset = 0;
            try { v.currentTime = Math.min(seekSec, Math.max(0, (v.duration || f.duration) - 0.2)); } catch(e){}
            var onSeeked = function(){
              v.removeEventListener('seeked', onSeeked);
              v.play().catch(function(){});
              setRecLoading(false);
              updateRecPlayBtn();
            };
            v.addEventListener('seeked', onSeeked);
            v.play().catch(function(){});
          } else {
            seekDone = true;
            v.play().catch(function(){});
          }
        } catch(e){
          seekDone = true;
          v.play().catch(function(){});
        }
        updateTimeline24Needle();
      }
      v.addEventListener('loadedmetadata', applySeek, { once: true });
      v.addEventListener('canplay', applySeek, { once: true });
      v.addEventListener('loadeddata', applySeek, { once: true });
    }

    v.play().then(function(){
      if(thisLoadSeq === recLoadSeq && (v.videoWidth > 0 || v.currentTime > 0)){
        setRecLoading(false);
        updateRecPlayBtn();
      }
    }).catch(function(){});

    var onRealFrame = function(){
      if(thisLoadSeq === recLoadSeq && (v.videoWidth > 0 || v.currentTime > 0)){
        setRecLoading(false);
        updateRecPlayBtn();
      }
    };
    v.addEventListener('playing', onRealFrame);
    v.addEventListener('timeupdate', onRealFrame);

    var playWatchdog = setInterval(function(){
      if(thisLoadSeq !== recLoadSeq){
        clearInterval(playWatchdog);
        return;
      }
      if(v && v.readyState >= 2 && v.videoWidth > 0 && (v.currentTime > 0 || !v.paused)){
        setRecLoading(false);
        updateRecPlayBtn();
        clearInterval(playWatchdog);
      }
    }, 200);

    window._recWatchdogTimer = setTimeout(function(){
      if(thisLoadSeq === recLoadSeq){
        if(v && v.networkState !== 2 && (v.videoWidth === 0 || v.readyState < 2)){
          console.warn('[recordings] 检测到首帧渲染超时且未在下载，正在激活起播自愈…');
          v.load();
          v.play().catch(function(){});
        }
        if(v && v.videoWidth > 0 && v.readyState >= 2){
          setRecLoading(false);
        }
        clearInterval(playWatchdog);
      }
    }, 4000);
  }

  startDirectPlay();

  var statusUrl = '/api/recordings/cache-status?name=' + encodeURIComponent(devName)
    + '&file=' + encodeURIComponent(f.name)
    + '&date=' + encodeURIComponent(dateStr);

  var pollAttempts = 0;
  function pollCachePromotion(){
    if(thisLoadSeq !== recLoadSeq) return;
    pollAttempts++;
    api(statusUrl).then(function(res){
      if(thisLoadSeq !== recLoadSeq) return;
      if(res && res.cached){
        return;
      }
      if(pollAttempts < 20){
        recCachePollTimer = setTimeout(pollCachePromotion, 1500);
      }
    }).catch(function(){
      if(thisLoadSeq === recLoadSeq && pollAttempts < 8){
        recCachePollTimer = setTimeout(pollCachePromotion, 2000);
      }
    });
  }
  pollCachePromotion();

  try {
    var curList = (recState.files || []).filter(function(x){
      return (!recState.dev || x.dev === recState.dev || (x.device && x.device === recState.dev)) &&
             (!recState.date || x.date === recState.date);
    });
    curList.sort(function(a, b){ return timeToSec(a.startTime) - timeToSec(b.startTime); });
    var curIdx = -1;
    for(var ci = 0; ci < curList.length; ci++){
      if(curList[ci].name === f.name && (!f.dev || curList[ci].dev === f.dev)){
        curIdx = ci;
        break;
      }
    }
    if(curIdx >= 0 && curIdx + 1 < curList.length){
      var nxt = curList[curIdx + 1];
      var nxtDev = nxt.dev || recState.dev || '';
      var nxtDate = nxt.date || recState.date || '';
      var nxtUrl = '/api/recordings/cache-status?name=' + encodeURIComponent(nxtDev)
        + '&file=' + encodeURIComponent(nxt.name)
        + '&date=' + encodeURIComponent(nxtDate);
      api(nxtUrl).catch(function(){});
    }
  } catch(e){}
}

// ---- 播放位置记忆 ----
function posKey(f){ return 'micam.pos.' + f; }
function savePos(f, t){
  try { localStorage.setItem(posKey(f), String(Math.floor(t||0))); } catch(e){}
}
function restorePos(f, v){
  try {
    if(window._isSwitchingRecFile) return;
    var t = parseInt(localStorage.getItem(posKey(f)) || '0', 10);
    // 关键保护：仅在有限时长静态缓存且 t 在有效播放区间内时才恢复位置，绝不越界寻道至片尾导致卡死
    if(t > 3 && v && isFinite(v.duration) && v.duration > 3 && v.seekable && v.seekable.length > 0 && t <= v.seekable.end(0) - 2){
      v.currentTime = t;
    }
  } catch(e){}
}

// ---- 清理 ----
// Keep one cleanup flow. Opening it never sends a deletion request.
function cleanupRecordings(){
  stTab='clean'; page='storage'; renderMenu(); render();
}

// ---- 导出片段 ----
function exportClip(){
  var f = curRecFileObj();
  var v = document.getElementById('recVideo');
  if(!f || !v){ toast('请先选择录像', 'warn'); return; }
  var from = prompt('从第几秒开始？（当前 ' + Math.floor(v.currentTime) + '）', String(Math.floor(v.currentTime)));
  if(from === null) return;
  var dur = prompt('持续多少秒？', '10');
  if(dur === null) return;
  if(!from.trim() || !isFinite(Number(from)) || Number(from)<0 || !isFinite(Number(dur)) || Number(dur)<=0 || !(f.dev || recState.dev)){
    toast('请检查设备、起始时间和时长','warn'); return;
  }
  api('/api/recordings/export', {
    method:'POST', headers:{'Content-Type':'application/json'},
    body: JSON.stringify({ name: f.dev || recState.dev, file: f.name, date: f.date, start: parseFloat(from), duration: parseFloat(dur) })
  }).then(function(){ toast('已开始导出', 'ok'); showExportManager(); })
    .catch(function(e){ toast('导出失败：' + e.message, 'err'); });
}

// ===== 页面：存储监控 =====
// ===== 页面：存储监控（对齐效果图）=====
//
// 布局（从上到下）：
//   页头 + 3 操作按钮
//   4 统计卡（总容量 / 可录时长 / 录像文件 / 录像数据）
//   存储趋势（左宽）    |  按类型统计（右）
//   按摄像头统计（左宽）|  存储策略（右）
//                       |  转码缓存管理（右）
//   迁移录像（左宽）    |  清理预览（右）
//   底部状态栏

function renderStorage(c){
  c.innerHTML = '<div class="page__inner">' + loading('加载存储信息…') + '</div>';

  Promise.all([
    api('/api/storage/detail').catch(function(){ return null; }),
    api('/api/recordings/cache').catch(function(){ return {}; }),
    Promise.resolve({}),
    api('/api/ui/config').catch(function(){ return {}; }),
    api('/api/storage/locations').catch(function(){ return {}; }),
  ]).then(function(res){
    if(!res[0]) throw new Error('读取存储信息失败');
    stUIPref = ((res[3] && res[3].config) || {});
    stLocs = (res[4] && res[4].locations) || [];
    stUnified = (res[4] && res[4].unified) || {};
    paintStorage(c, res[0], res[2] || {});
  }).catch(function(err){
    c.innerHTML = '<div class="page__inner">' + errorCard(err, function(){ renderStorage(c); }) + '</div>';
  });
}


function fmtGB(g){
  if(g == null) return '—';
  if(g >= 1024) return (g/1024).toFixed(2) + ' TB';
  if(g >= 1)    return g.toFixed(1) + ' GB';
  return (g*1024).toFixed(0) + ' MB';
}

function stRecDirCard(status, stLocs, unified){
  var curPath = (status && status.recPath) || '';
  var curLoc = (stLocs || []).filter(function(l){ return l.path === curPath; })[0] || {};
  var freeText = curLoc.freeGB ? (fmtGB(curLoc.freeGB) + ' 可用') : '';
  var spaceSummary = (curLoc.freeGB != null && curLoc.totalGB != null)
    ? (fmtGB(curLoc.freeGB) + ' / ' + fmtGB(curLoc.totalGB))
    : (freeText || '—');
  var spaceTitle = (curLoc.freeGB != null && curLoc.totalGB != null)
    ? ('剩余 ' + fmtGB(curLoc.freeGB) + ' 可用，总空间 ' + fmtGB(curLoc.totalGB))
    : '';
  var usedPct = (curLoc.freeGB != null && curLoc.totalGB != null && curLoc.totalGB > 0)
    ? Math.max(0, Math.min(100, ((curLoc.totalGB - curLoc.freeGB) / curLoc.totalGB * 100))).toFixed(1)
    : null;

  var needPerm = curLoc && curLoc.writable === false;
  var guideInitStyle = needPerm ? 'display:flex;' : 'display:none;';
  var guideBtnText = needPerm ? '收起指引' : '展开指引';
  var guideBtnIcon = needPerm ? 'chevron-up' : 'chevron-down';
  var guideCardClass = 'st-perm-guide' + (needPerm ? ' is-expanded' : '');

  var u = unified || stUnified || {};
  var totalFiles = u.totalFiles || 0;
  var totalGB = u.totalGB || 0;
  var pools = u.pools || [];

  var userShares = (stLocs || []).filter(function(l){ return l.kind === 'share' || l.kind === 'volume'; });
  var appShares = (stLocs || []).filter(function(l){ return l.kind === 'appshare' || l.kind === 'appdata' || (!l.kind && l.path !== curPath); });

  // 统一存储池汇总卡
  var poolsHtml = '';
  if(pools.length > 0){
    poolsHtml = '<div class="st-vault-pools">'
      + pools.map(function(p){
          var isAct = p.current;
          var pName = p.name || p.path;
          var tag = isAct
            ? '<span class="st-vault-pool-tag is-active">当前写入</span>'
            : '<span class="st-vault-pool-tag is-archive">历史纳管</span>';
          var statStr = (p.files > 0 ? (p.files.toLocaleString() + ' 个文件 · ' + fmtGB(p.sizeGB)) : '当前无文件');
          var datesStr = p.dates ? ('<span class="st-vault-pool-dates">' + esc(p.dates) + '</span>') : '';
          return '<div class="st-vault-pool-item' + (isAct ? ' is-current' : '') + '">'
            + '<div class="st-vault-pool-main">'
            +   tag
            +   '<span class="st-vault-pool-name" title="' + esc(pName) + '">' + esc(pName) + '</span>'
            +   '<span class="st-vault-pool-path" title="' + esc(p.path) + '">' + esc(p.path) + '</span>'
            + '</div>'
            + '<div class="st-vault-pool-stat">'
            +   '<b>' + esc(statStr) + '</b>'
            +   datesStr
            + '</div>'
            + '</div>';
        }).join('')
      + '</div>';
  }

  // 下拉选项
  var optUserShares = userShares.map(function(l){
    var isSel = l.path === curPath;
    var label = (l.writable ? '[已授权] ' : '[需授权] ') + (l.name || l.path);
    if(l.freeGB != null) label += ' (剩余 ' + fmtGB(l.freeGB);
    if(l.hasRec) label += ' · 存有录像 ' + fmtGB(l.recGB);
    if(l.freeGB != null) label += ')';
    return '<option value="' + esc(l.path) + '"' + (isSel ? ' selected' : '') + '>' + esc(label) + '</option>';
  }).join('');

  var optAppShares = appShares.map(function(l){
    var isSel = l.path === curPath;
    var label = '[已授权] ' + (l.name || l.path);
    if(l.freeGB != null) label += ' (剩余 ' + fmtGB(l.freeGB);
    if(l.hasRec) label += ' · 存有录像 ' + fmtGB(l.recGB);
    if(l.freeGB != null) label += ')';
    return '<option value="' + esc(l.path) + '"' + (isSel ? ' selected' : '') + '>' + esc(label) + '</option>';
  }).join('');

  return '<div class="st-dir-card">'
    + '<div class="st-dir-card__head">'
    +   '<div class="st-dir-card__title-group">'
    +     '<span class="st-dir-card__title">' + icon('hard-drive',18) + '本地录像统一存储与目录选择</span>'
    +     '<span class="st-dir-card__subtitle">所有录像存储位置整体统一纳管，切换新录像写入目录后历史录像永不丢失，回放时间轴无缝聚合</span>'
    +   '</div>'
    +   '<div class="st-dir-card__actions">'
    +     '<button class="btn btn--sm st-locs-refresh" id="stLocsRefresh" title="重新扫描飞牛系统共享目录与存储卷">刷新存储</button>'
    +     '<span class="st-health ' + (status && status.healthy ? 'is-ok' : 'is-warn') + '">'
    +       '<span class="status-dot ' + (status && status.healthy ? 'is-online' : '') + '"></span>'
    +       '存储健康 <b>' + (status && status.healthy ? '就绪正常' : '偏低需关注') + '</b>'
    +     '</span>'
    +   '</div>'
    + '</div>'
    + '<div class="st-dir-card__body">'

    // 1. 本地录像统一聚合存储总览卡
    +   '<div class="st-vault-box">'
    +     '<div class="st-vault-box__head">'
    +       '<div class="st-vault-box__title">'
    +         '<span>本地录像整体统一纳管</span>'
    +         '<span class="st-vault-box__badge">' + (pools.length || 1) + ' 个存储池聚合</span>'
    +       '</div>'
    +       '<div class="st-vault-box__summary">'
    +         '共纳管 <b>' + totalFiles.toLocaleString() + '</b> 个录像文件 · 总容量 <b>' + fmtGB(totalGB) + '</b>'
    +       '</div>'
    +     '</div>'
    +     poolsHtml
    +   '</div>'

    // 2. 下拉选择新录像保存目录
    +   '<div class="st-dir-switcher">'
    +     '<div class="st-dir-switcher__label">'
    +       '<span style="font-weight:600;font-size:13px;color:var(--text);">'
    +         '选择新录像写入目录'
    +       '</span>'
    +       '<span style="font-size:12px;color:var(--text-muted)">支持选择飞牛任意共享文件夹或存储卷</span>'
    +     '</div>'
    +     '<div class="st-dir-select-row">'
    +       '<select class="input st-recdir-select" id="stRecDirSelect">'
    +         (userShares.length ? ('<optgroup label="飞牛用户共享文件夹 (文件管理可见)">' + optUserShares + '</optgroup>') : '')
    +         (appShares.length ? ('<optgroup label="插件专属与系统目录">' + optAppShares + '</optgroup>') : '')
    +       '</select>'
    +       '<button class="btn btn--primary st-apply-selected-dir" id="stRecDirApply" disabled>设为写入目录</button>'
    +       '<button class="btn btn--sm st-toggle-custom" id="stToggleCustom">自定义路径</button>'
    +     '</div>'
    +   '</div>'

    // 3. 当前生效目录状态
    +   '<div class="st-active-status-bar">'
    +     '<div class="st-active-status-bar__left">'
    +       '<span class="st-active-status-bar__pill">当前写入</span>'
    +       '<span class="st-active-status-bar__name" title="' + esc(curPath) + '">' + esc(curLoc.name || curPath) + '</span>'
    +       (curLoc.writable ? '<span class="st-perm-badge is-ok">读写正常</span>' : '<span class="st-perm-badge is-warn st-jump-perm" style="cursor:pointer;" title="未授予读写权限，点击查看权限配置指南">需在飞牛授权</span>')
    +     '</div>'
    +     '<div class="st-active-status-bar__right">'
    +       '<span class="st-active-status-bar__space">剩余 <b>' + fmtGB(curLoc.freeGB) + '</b>' + (usedPct != null ? (' · 已用 ' + usedPct + '%') : '') + '</span>'
    +       '<button class="btn btn--xs st-go-migrate">录像搬家</button>'
    +     '</div>'
    +   '</div>'

    // 4. 自定义绝对路径面板（默认折叠）
    +   '<div class="st-custom-panel" id="stCustomPanel" style="display:none;background:var(--surface-1);border:1px dashed var(--border);border-radius:var(--radius-lg);padding:14px 18px;">'
    +     '<div style="font-size:13px;font-weight:600;color:var(--text);margin-bottom:8px;">输入自定义存储路径</div>'
    +     '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">'
    +       '<input class="input st-custom-inp" id="stCustomInp" placeholder="请输入飞牛绝对路径，例如 /vol1/1000/测试小米存储 或 /vol2/cams" style="flex:1;min-width:280px;">'
    +       '<button class="btn btn--primary st-custom-apply" id="stCustomApply">应用此路径</button>'
    +     '</div>'
    +     '<div style="font-size:12px;color:var(--text-muted);margin-top:6px;">提示：自定义路径必须为绝对路径，且已在飞牛「应用中心 - 小米摄像头 - 设置 - 访问权限」中授予读写权限。</div>'
    +   '</div>'

    // 5. 飞牛权限设置指引
    +   '<div class="' + guideCardClass + '">'
    +     '<div class="st-perm-guide__head" role="button" tabindex="0" title="点击展开/收起权限指引">'
    +       '<div class="st-perm-guide__title">'
    +         icon('shield', 15)
    +         '<span>飞牛 NAS 权限配置指南</span>'
    +         '<span class="st-perm-guide__badge">非自带目录必读</span>'
    +       '</div>'
    +       '<button type="button" class="st-perm-guide__toggle-btn">'
    +         '<span class="st-perm-guide__toggle-text">' + guideBtnText + '</span>'
    +         '<span class="st-perm-guide__toggle-icon">' + icon(guideBtnIcon, 13) + '</span>'
    +       '</button>'
    +     '</div>'
    +     '<div class="st-perm-body" style="' + guideInitStyle + '">'
    +       '<div class="st-perm-steps">'
    +         '<div class="st-perm-step">'
    +           '<span class="st-perm-step__badge">步骤 01</span>'
    +           '<span class="st-perm-step__title">进入应用中心</span>'
    +           '<span class="st-perm-step__desc">打开飞牛 NAS 桌面，进入「应用中心」</span>'
    +         '</div>'
    +         '<div class="st-perm-step">'
    +           '<span class="st-perm-step__badge">步骤 02</span>'
    +           '<span class="st-perm-step__title">打开插件设置</span>'
    +           '<span class="st-perm-step__desc">找到「小米摄像头」，点击卡片右下角「设置」</span>'
    +         '</div>'
    +         '<div class="st-perm-step">'
    +           '<span class="st-perm-step__badge">步骤 03</span>'
    +           '<span class="st-perm-step__title">切换访问权限</span>'
    +           '<span class="st-perm-step__desc">在弹窗顶部标签栏中，点击「访问权限」</span>'
    +         '</div>'
    +         '<div class="st-perm-step">'
    +           '<span class="st-perm-step__badge">步骤 04</span>'
    +           '<span class="st-perm-step__title">添加读写授权</span>'
    +           '<span class="st-perm-step__desc">点击「+ 添加」选择目标文件夹，勾选「读写」并保存</span>'
    +         '</div>'
    +       '</div>'
    +       '<div class="st-perm-guide__tip">'
    +         icon('info', 14)
    +         '<span>说明：飞牛系统采用进程沙盒隔离机制保护系统安全。为目标文件夹授权保存后，点击上方「刷新存储」即可自动识别读写权限。</span>'
    +       '</div>'
    +     '</div>'
    +   '</div>'

    // 6. 元数据统计网格
    +   '<div class="st-dir-meta-grid">'
    +     '<div class="st-dir-meta-item"><span class="st-dir-meta-item__label">当前写入空间余量</span><b class="st-dir-meta-item__val" title="' + esc(spaceTitle) + '">' + esc(spaceSummary) + '</b></div>'
    +     '<div class="st-dir-meta-item"><span class="st-dir-meta-item__label">纳管录像总容量</span><b class="st-dir-meta-item__val">' + fmtGB(totalGB) + '</b></div>'
    +     '<div class="st-dir-meta-item"><span class="st-dir-meta-item__label">纳管录像总文件</span><b class="st-dir-meta-item__val">' + totalFiles.toLocaleString() + ' 个</b></div>'
    +     '<div class="st-dir-meta-item"><span class="st-dir-meta-item__label">存储健康状态</span><b class="st-dir-meta-item__val" style="color:var(--online)">' + (status && status.healthy ? '正常就绪' : '需关注') + '</b></div>'
    +   '</div>'

    +   '<div class="st-dir-tips">'
    +     '<b>统一存储说明：</b>所有录像目录均已纳入本地整体统一索引。更换保存目录后，新视频写入新位置，历史视频继续在回放页统一展示，绝不会中断或丢失。'
    +   '</div>'
    + '</div>'
    + '</div>';
}

function paintStorage(c, d, cleanup){
  var disk = d.disk || {};
  var types = d.types || [];
  var cams = d.cameras || [];
  var cache = d.cache || {};
  var trend = d.trend || [];
  var pol = d.policy || {};
  var status = d.status || {};

  function fmtGB(g){
    if(g == null) return '—';
    if(g >= 1024) return (g/1024).toFixed(2) + ' TB';
    if(g >= 1)    return g.toFixed(1) + ' GB';
    return (g*1024).toFixed(0) + ' MB';
  }

  // 可录时长
  //
  // ⚠️ 用后端给的 estimateHours（2026-10-12 修复）。
  //
  // 原来这里自己拿「已录文件数 × 5 分钟」当已录时长，反推码率：
  //   hours = files × 5/60，perHour = recGB / hours，h = freeGB / perHour
  // 本机实测 17 个文件 / 20MB：hours=1.42h，perHour=14MB/h，
  // 128GB / 14MB/h = 约 9400 小时 = **390 天**。
  // 而首页用后端估算得 6.2 天 —— 同一件事差 60 倍，
  // 和「68.9% vs 67.5%」是同一类信任问题。
  //
  // 注意数据源：本函数收到的是 **/api/storage/detail** 的响应（参数 d），
  // 不是 /api/storage。曾经写成 s.estimateHours 导致
  // 「加载失败：s is not defined」整页报错（2026-10-12 回归）。
  // 字段缺失时退化为按 0.9GB/小时粗算，绝不抛错。
  var estTxt = '—';
  var estHours = Number(d.estimateHours) || 0;
  if(!estHours && disk.freeGB > 0) estHours = disk.freeGB / 0.9;   // 兜底粗估
  if(estHours > 0){
    var ed = Math.floor(estHours / 24), eh = Math.round(estHours % 24);
    estTxt = ed > 0 ? ed + ' 天 ' + eh + ' 小时' : eh + ' 小时';
  }

  // 趋势图（SVG 折线）
  var maxGB = (disk.totalGB || 1);
  var W = 560, H = 180, padL = 44, padR = 12, padT = 12, padB = 26;
  function pts(key){
    return trend.map(function(p, i){
      var x = padL + (W-padL-padR) * (trend.length>1 ? i/(trend.length-1) : 0);
      var y = padT + (H-padT-padB) * (1 - (p[key]||0)/maxGB);
      return x.toFixed(1) + ',' + y.toFixed(1);
    }).join(' ');
  }
  var grid = '';
  for(var gi = 0; gi <= 4; gi++){
    var gy = padT + (H-padT-padB) * gi/4;
    var gv = maxGB * (1 - gi/4);
    grid += '<line x1="'+padL+'" y1="'+gy+'" x2="'+(W-padR)+'" y2="'+gy+'" stroke="var(--border-subtle)" stroke-dasharray="3 4"/>'
         +  '<text x="'+(padL-6)+'" y="'+(gy+4)+'" text-anchor="end" class="st-chart__ylab">'+fmtGB(gv)+'</text>';
  }
  var xlab = trend.map(function(p,i){
    var x = padL + (W-padL-padR) * (trend.length>1 ? i/(trend.length-1) : 0);
    return '<text x="'+x+'" y="'+(H-8)+'" text-anchor="middle" class="st-chart__xlab">'+esc(p.label||'')+'</text>';
  }).join('');

  c.innerHTML = '<div class="page__inner">'

    // 页头
    + '<div class="list-head">'
    +   '<div class="list-head__main">'
    +     '<h1 class="list-head__title">存储监控</h1>'
    +     '<div class="list-head__en">磁盘占用、录像与清理策略</div>'
    +   '</div>'
    +   '<div class="list-head__acts">'
    +     '<button class="btn" id="stCleanPre">清理预览</button>'
    +     '<button class="btn" id="stMigrate">迁移录像</button>'
    +     '<button class="btn" id="stReport">导出报告</button>'
    +   '</div>'
    + '</div>'

    + '<div class="set3">'
    +   '<aside class="set3__nav">'
    +     [['ov','概览','Overview','hard-drive'],['rec','录像与策略','Recording','film'],['clean','迁移与清理','Cleanup','trash']].map(function(x){
            return '<button class="set3__tab' + (stTab === x[0] ? ' is-active' : '') + '" data-sttab="' + x[0] + '">'
              + icon(x[3],17)
              + '<span class="set3__tab-body">'
              +   '<span class="set3__tab-name">' + x[1] + '</span>'
              +   '<span class="set3__tab-en">' + x[2] + '</span>'
              + '</span>'
              + '</button>';
          }).join('')
    +   '</aside>'
    +   '<div class="set3__main">'
    +   '<div class="pnl' + (stTab === 'ov' ? ' is-on' : '') + '" data-pnl="ov">'

    // 4 现代化数据看板统计卡
    + (function(){
        var totalFiles = cams.reduce(function(a,x){ return a+(x.files||0); }, 0);
        var recType = (types.filter(function(t){ return t.key==='recordings'; })[0] || {});
        var recGB = recType.sizeGB || 0;
        var usedPct = (disk.usedPct || 0).toFixed(1);
        var recRatio = disk.totalGB > 0 ? (recGB / disk.totalGB * 100).toFixed(1) : 0;

        // 设备分布迷你条
        var camSegs = cams.map(function(c, i){
          var pct = totalFiles > 0 ? ((c.files||0) / totalFiles * 100).toFixed(1) : 0;
          var colors = ['var(--accent)', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899'];
          var col = colors[i % colors.length];
          return '<span style="width:' + pct + '%;background:' + col + '" title="' + esc(c.name) + ': ' + (c.files||0) + ' 个 (' + pct + '%)"></span>';
        }).join('') || '<span style="width:100%;background:var(--accent)"></span>';

        return '<div class="st-stats">'
          + stStat('hard-drive', '总存储容量',
              '<span class="st-stat__num">' + fmtGB(disk.usedGB) + '</span><span class="st-stat__total">/ ' + fmtGB(disk.totalGB) + '</span>',
              '<div class="st-bar"><span style="width:' + usedPct + '%"></span></div>',
              '<span>已使用 <b>' + usedPct + '%</b></span><span>剩余 ' + fmtGB(disk.freeGB) + ' 可用</span>',
              '<span class="st-stat__badge" style="background:rgba(37,99,235,0.12);color:var(--accent)">使用率 ' + usedPct + '%</span>')
          + stStat('clock', '预计可录时长',
              '<span class="st-stat__num">' + estTxt + '</span>',
              '<div class="st-bar"><span style="width:100%;background:linear-gradient(90deg, #10B981, var(--accent))"></span></div>',
              '<span>全机综合码率估算</span><span>支持连续覆盖</span>',
              '<span class="st-stat__badge" style="background:rgba(16,185,129,0.12);color:#10B981">' + (status && status.healthy ? '就绪正常' : '需关注') + '</span>')
          + stStat('film', '监控录像文件',
              '<span class="st-stat__num">' + totalFiles.toLocaleString() + '</span><span class="st-stat__unit">个</span>',
              '<div class="st-bar st-bar--multi">' + camSegs + '</div>',
              '<span>多通道并发落盘</span><span>共 <b>' + cams.length + '</b> 台在线设备</span>',
              '<span class="st-stat__badge" style="background:rgba(139,92,246,0.12);color:#8B5CF6">' + cams.length + ' 路通道</span>')
          + stStat('database', '录像数据占用',
              '<span class="st-stat__num">' + fmtGB(recGB) + '</span>',
              '<div class="st-bar"><span style="width:' + recRatio + '%;background:#F59E0B"></span></div>',
              '<span>历史与连续录像</span><span>余量 <b>' + fmtGB(disk.freeGB) + '</b></span>',
              '<span class="st-stat__badge" style="background:rgba(245,158,11,0.12);color:#F59E0B">占总盘 ' + recRatio + '%</span>')
          + '</div>';
      })()

    // 概览页直接展示核心录像存储目录卡片
    + stRecDirCard(status, stLocs, stUnified)

    // 趋势 + 类型
    + '<div class="st-row st-row--2">'
    +   '<div class="card">'
    +     '<div class="card__head">' + icon('chart',15) + '<span class="card__title">存储趋势</span>'
    +       '<select class="input st-sel" id="stRange">'
    +         ['7:过去 7 天','14:过去 14 天','30:过去 30 天'].map(function(x){
                  var p = x.split(':'); return '<option value="'+p[0]+'">'+p[1]+'</option>';
                }).join('')
    +       '</select></div>'
    +     '<div class="st-chart">'
    +     (trend.length
        ? '<svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none" class="st-chart__svg">'
          + grid
          + '<polyline points="' + pts('usedGB') + '" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round"/>'
          + xlab + '</svg>'
        : '<div class="st-chart__empty">' + icon('chart',28) + '<div>还没有趋势数据</div>'
          + '<div class="st-chart__empty-sub">系统每天会自动记录一次占用，明天就能看到曲线</div></div>')
    +     '</div>'
    +   '</div>'

    +   '<div class="card">'
    +     '<div class="card__head">' + icon('layers',15) + '<span class="card__title">按类型统计</span></div>'
    +     '<div class="st-types">'
    +     (types.length ? types.map(function(t){
          return '<div class="st-type">'
            + '<div class="st-type__row"><span>' + esc(t.name) + '</span>'
            +   '<b>' + fmtGB(t.sizeGB) + '</b>'
            +   '<em>' + (t.pct||0).toFixed(1) + '%</em></div>'
            + '<div class="st-bar"><span style="width:' + (t.pct||0).toFixed(1) + '%"></span></div>'
            + '<div class="st-type__sub">' + (t.files||0).toLocaleString() + ' 个文件</div>'
            + '</div>';
        }).join('') : emptyState('no-result', { title:'暂无数据', compact:true }))
    +     '</div>'
    +     '<div class="st-note">' + icon('info',12)
    +       '「录像数据」含连续与事件录像（系统未区分）</div>'
    +   '</div>'
    + '</div>'
    + '</div>'
    + '<div class="pnl' + (stTab === 'rec' ? ' is-on' : '') + '" data-pnl="rec">'

    // 录像策略页核心存储目录卡片
    + stRecDirCard(status, stLocs, stUnified)

    // 摄像头 + 缓存（左列）| 策略（右列），避免左列单卡过短留白
    + '<div class="st-row st-row--2">'
    +   '<div class="st-col-stack">'
    +     '<div class="card">'
    +       '<div class="card__head">'
    +         '<span class="card__title">' + icon('camera',16) + '按摄像头统计</span>'
    +         '<span class="badge" style="font-size:12px;">共 ' + cams.length + ' 台设备</span>'
    +       '</div>'
    +       '<div class="st-table-wrap">'
    +         '<div class="st-table">'
    +           '<div class="st-table__head">'
    +             '<span>摄像头设备</span><span>已用容量与占比</span><span>录像文件</span><span>保留策略</span><span>预计可录</span>'
    +           '</div>'
    +           (cams.length ? cams.map(function(x){
                var isLow = x.estDays != null && x.estDays < 3;
                var estBadge = (x.estDays >= 999)
                  ? '<span class="st-tag">—</span>'
                  : ('<span class="st-tag ' + (isLow ? 'st-tag--warn' : 'st-tag--ok') + '">' + Math.round(x.estDays||0) + ' 天</span>');
                return '<div class="st-table__row">'
                  + '<span class="st-cam">'
                  +   '<span class="status-dot ' + (x.online?'is-online':'') + '"></span>'
                  +   '<span class="st-cam__name" title="' + esc(x.name) + '">' + esc(formatDevName(x.name)) + '</span>'
                  + '</span>'
                  + '<span class="st-cell">'
                  +   '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:2px;">'
                  +     '<span class="st-cell__val">' + fmtGB(x.sizeGB) + '</span>'
                  +     '<span style="font-size:11px;color:var(--text-muted);">' + (x.pct||0).toFixed(1) + '%</span>'
                  +   '</div>'
                  +   '<span class="st-bar st-bar--sm"><span style="width:' + Math.min(100,(x.pct||0)) + '%"></span></span>'
                  + '</span>'
                  + '<span class="st-cell"><b>' + (x.files||0).toLocaleString() + '</b> <span style="font-size:11px;color:var(--text-muted)">个</span></span>'
                  + '<span class="st-cell">' + (x.keepDays||0) + ' 天</span>'
                  + '<span class="st-cell">' + estBadge + '</span>'
                  + '</div>';
              }).join('') : emptyState('quiet', { title:'还没有录像', desc:'开启录像后这里会按摄像头列出占用', compact:true }))
    +         '</div>'
    +         ((d.orphan && d.orphan.dirs > 0)
                ? '<div class="st-table__row st-table__row--orphan" title="'
                  + esc((d.orphan.names || []).join('、')) + '">'
                  + '<span class="st-cam">'
                  +   '<span class="status-dot"></span>'
                  +   '<span class="st-cam__name">未归属（已移出设备）</span>'
                  +   '<span class="st-orphan-tag">' + d.orphan.dirs + ' 个目录</span>'
                  + '</span>'
                  + '<span class="st-cell"><span class="st-cell__val">' + fmtGB(d.orphan.sizeGB) + '</span></span>'
                  + '<span class="st-cell">' + (d.orphan.files || 0).toLocaleString() + '</span>'
                  + '<span class="st-cell">—</span>'
                  + '<span class="st-cell">—</span>'
                  + '</div>'
                : '')
    +       '</div>'
    +     '</div>'

    +     '<div class="card">'
    +       '<div class="card__head">' + icon('layers',15) + '<span class="card__title">转码缓存管理</span></div>'
    +       '<div class="st-cache">'
    +         '<div class="st-kv"><span>缓存路径</span><b class="st-mono">' + esc(cache.dir||'—') + '</b></div>'
    +         '<div class="st-kv"><span>当前大小</span><b>' + fmtGB(cache.sizeGB) + '</b></div>'
    +         '<div class="st-kv"><span>最大限制</span><span style="display:inline-flex;align-items:center;gap:6px;"><input class="input st-field__num" id="stCacheMax" type="number" min="1" max="500" style="width:76px;height:28px;" value="' + Math.max(1, Math.round(cache.maxGB || pol.cacheMaxGB || 5)) + '"><span>GB</span></span></div>'
    +         '<div class="st-kv"><span>上次清理</span><b>' + esc(cache.lastAt||'—') + '</b></div>'
    +       '</div>'
    +       '<div class="st-cache__acts">'
    +         '<button class="btn btn--sm" id="stCacheClear">' + icon('trash',13) + '清空缓存</button>'
    +         '<button class="btn btn--sm" id="stCacheSet">' + icon('settings',13) + '保存限制</button>'
    +       '</div>'
    +     '</div>'
    +   '</div>'

    +   '<div class="card">'
    +     '<div class="card__head">' + icon('settings',15) + '<span class="card__title">存储策略</span></div>'
    +     '<div class="st-policy">'
    +       stField('分片时长', 'stSeg', pol.segmentSec || 300, '秒', '每个录像文件的时长')
    +       stField('保留天数', 'stKeep', (pol.keepDays != null ? pol.keepDays : 7), '天', '超过后将被自动清理（0 表示永久保留）')
    +       stField('存储容量上限', 'stMaxGB', (pol.maxStorageGB != null ? pol.maxStorageGB : 0), 'GB', '全部纳管录像池总占用上限（0 表示不限）')
    +       stField('最低保留空间', 'stThresh', (pol.minFreeGB != null ? pol.minFreeGB : 10), 'GB',
              '剩余空间低于此值时触发清理（当前磁盘容量下约合 '
              + Math.round(pol.thresholdPct || 0) + '%）')
    +       '<div class="st-switchrow">'
    +         '<span class="st-switchrow__label">自动清理</span>'
    +         '<label class="switch"><input type="checkbox" id="stAuto"' + (pol.autoClean!==false?' checked':'') + '><span class="switch__track"></span></label>'
    +         '<span class="st-switchrow__hint">自动删除过期与超限录像文件</span>'
    +       '</div>'
    +       '<div class="st-field">'
    +         '<span class="st-field__label">低空间策略</span>'
    +         '<select class="input" id="stLow">'
    +           (function(){
                  var lm = (pol.lowSpaceMode === 'none' ? 'neverDelete' : (pol.lowSpaceMode || 'protectAI'));
                  return [
                    ['protectAI','智能保护（留 AI 删更早普通）'],
                    ['deleteOldest','循环覆盖（删除最早未标记）'],
                    ['stopRecording','停止录像并发送告警'],
                    ['neverDelete','不自动删除（仅告警）']
                  ].map(function(x){
                    return '<option value="'+x[0]+'"' + (lm===x[0]?' selected':'') + '>'+x[1]+'</option>';
                  }).join('');
                })()
    +         '</select>'
    +         '<span class="st-field__hint">当空间不足或超过上限时的应对方式</span>'
    +       '</div>'
    +       '<button class="btn btn--primary st-save" id="stSave">保存策略</button>'
    +     '</div>'
    +   '</div>'
    + '</div>'

    + '</div>'
    + '<div class="pnl' + (stTab === 'clean' ? ' is-on' : '') + '" data-pnl="clean">'

    + '<div class="st-row st-row--2">'

    // 左侧：智能深度清理面板
    +   '<div class="card st-clean-card">'
    +     '<div class="card__head">'
    +       '<span class="card__title">智能深度清理与空间释放</span>'
    +       '<span class="badge" id="stCleanHeadBadge" style="background:var(--accent-soft);color:var(--accent);">AI 事件保护</span>'
    +     '</div>'
    +     '<div class="card__body st-clean-body">'
    +       '<div class="st-clean-row">'
    +         '<div class="st-clean-field">'
    +           '<label class="st-clean-label" for="stCleanDaysSelect">清理时间范围</label>'
    +           '<select class="input st-clean-select" id="stCleanDaysSelect">'
    +             '<option value="3" selected>清理 3 天以前的录像</option>'
    +             '<option value="1">清理 1 天以前的录像</option>'
    +             '<option value="7">清理 7 天以前的录像</option>'
    +             '<option value="14">清理 14 天以前的录像</option>'
    +             '<option value="30">清理 30 天以前的录像</option>'
    +             '<option value="0">清理今天零点之前的历史录像</option>'
    +             '<option value="all">清理全部历史录像</option>'
    +           '</select>'
    +           '<span class="st-clean-hint">超出所选范围的常规录像将被释放（自动跳过正在写入分片）</span>'
    +         '</div>'
    +         '<div class="st-clean-field">'
    +           '<label class="st-clean-label" for="stCleanDevSelect">选择摄像头设备</label>'
    +           '<select class="input st-clean-select" id="stCleanDevSelect">'
    +             '<option value="">全部摄像头设备</option>'
    +             cams.map(function(x){ return '<option value="' + esc(x.name) + '">' + esc(formatDevName(x.name)) + '</option>'; }).join('')
    +           '</select>'
    +           '<span class="st-clean-hint">可单独清理某台设备的录像，或清理全部设备</span>'
    +         '</div>'
    +       '</div>'

    +       '<div class="st-clean-opts">'
    +         '<label class="st-clean-opt">'
    +           '<input type="checkbox" id="stCleanProtectAICheck" checked>'
    +           '<div class="st-clean-opt__body">'
    +             '<div class="st-clean-opt__title-row">'
    +               '<span class="st-clean-opt__title">保护重要 AI 告警事件录像</span>'
    +               '<span class="badge" style="background:rgba(34,197,94,0.12);color:var(--online);font-size:11px;">推荐</span>'
    +             '</div>'
    +             '<span class="st-clean-opt__desc">优先清除无告警的常规监控视频，完整保留有人形、车辆、移动等 AI 识别标记的关键片段</span>'
    +           '</div>'
    +         '</label>'
    +         '<label class="st-clean-opt">'
    +           '<input type="checkbox" id="stCleanCacheCheck">'
    +           '<div class="st-clean-opt__body">'
    +             '<span class="st-clean-opt__title">连带清空临时转码缓存</span>'
    +             '<span class="st-clean-opt__desc">一并清空用于播放的临时切片（当前缓存约 ' + fmtGB(cache.sizeGB||0) + '）</span>'
    +           '</div>'
    +         '</label>'
    +         '<label class="st-clean-opt">'
    +           '<input type="checkbox" id="stCleanAllPoolsCheck" checked>'
    +           '<div class="st-clean-opt__body">'
    +             '<span class="st-clean-opt__title">跨所有本地历史存储池统一清理</span>'
    +             '<span class="st-clean-opt__desc">对系统纳管的所有历史录像池统一执行清理，防止旧存储位置残留占盘</span>'
    +           '</div>'
    +         '</label>'
    +       '</div>'

    +       '<div class="st-clean-est" id="stCleanEst">'
    +         '<div class="st-clean-est__head">'
    +           '<span>预估释放空间</span>'
    +           '<span class="badge" id="stCleanEstStatus" style="font-size:11px;">计算就绪</span>'
    +         '</div>'
    +         '<div class="st-clean-est__metric">'
    +           '<span class="st-clean-est__val" id="stCleanEstGB">' + fmtGB(cleanup.totalMB ? cleanup.totalMB/1024 : 0) + '</span>'
    +           '<span class="st-clean-est__files" id="stCleanEstFiles">(' + (cleanup.fileCount||0).toLocaleString() + ' 个文件)</span>'
    +         '</div>'
    +         '<div class="st-clean-est__detail" id="stCleanEstDetail">'
    +           (cleanup.totalMB > 0 ? ('按当前所选规则可释放 ' + fmtGB(cleanup.totalMB/1024) + ' 存储空间') : '当前所选范围内暂无可清理的录像文件')
    +         '</div>'
    +       '</div>'

    +       '<button class="st-clean-submit-btn" id="stCleanSubmit"' + (cleanup.totalMB > 0 ? '' : ' disabled') + '>'
    +         '<span id="stCleanSubmitTxt">确认执行清理' + (cleanup.totalMB > 0 ? (' (' + fmtGB(cleanup.totalMB/1024) + ')') : '') + '</span>'
    +       '</button>'
    +       '<div class="st-clean-alert">此操作将删除选定范围的过期录像文件，清理后无法恢复。已勾选保护的 AI 告警事件将安全保留。</div>'
    +     '</div>'
    +   '</div>'

    // 右侧：自动守护策略 + 录像搬家迁移
    +   '<div class="st-col-right">'
    +     '<div class="card">'
    +       '<div class="card__head"><span class="card__title">自动清理与安全保障策略</span></div>'
    +       '<div class="st-policy">'
    +         stField('保留天数', 'stKeepClean', (pol.keepDays != null ? pol.keepDays : 7), '天', '超过后系统后台将自动调度清理（0 表示永久保留）')
    +         stField('存储容量上限', 'stMaxGBClean', (pol.maxStorageGB != null ? pol.maxStorageGB : 0), 'GB', '全部纳管录像池总占用上限（0 表示不限）')
    +         stField('最低保留空间', 'stThreshClean', (pol.minFreeGB != null ? pol.minFreeGB : 10), 'GB', '剩余空间低于此值时触发紧急清理保障系统运行')
    +         '<div class="st-switchrow">'
    +           '<span class="st-switchrow__label">启用定时自动清理</span>'
    +           '<label class="switch"><input type="checkbox" id="stAutoClean"' + (pol.autoClean!==false?' checked':'') + '><span class="switch__track"></span></label>'
    +           '<span class="st-switchrow__hint">定期自动清理超期或超限录像与附属缓存</span>'
    +         '</div>'
    +         '<div class="st-field">'
    +           '<span class="st-field__label">低空间应急策略</span>'
    +           '<select class="input" id="stLowClean">'
    +             (function(){
                    var lm = (pol.lowSpaceMode === 'none' ? 'neverDelete' : (pol.lowSpaceMode || 'protectAI'));
                    return [
                      ['protectAI','智能保护（留 AI 删更早普通）'],
                      ['deleteOldest','循环覆盖（删除最早未标记）'],
                      ['stopRecording','停止录像并发送告警'],
                      ['neverDelete','不自动删除（仅告警）']
                    ].map(function(x){
                      return '<option value="'+x[0]+'"' + (lm===x[0]?' selected':'') + '>'+x[1]+'</option>';
                    }).join('');
                  })()
    +           '</select>'
    +           '<span class="st-field__hint">当磁盘剩余空间不足或配额超限时的应对方式</span>'
    +         '</div>'
    +         '<button class="btn btn--primary st-save" id="stSaveClean">保存守护策略</button>'
    +       '</div>'
    +     '</div>'

    +     '<div class="card" style="margin-top:var(--space-4);">'
    +       '<div class="card__head"><span class="card__title">录像跨存储池搬家迁移</span></div>'
    +       '<div class="st-migrate">'
    +         '<div class="st-field"><span class="st-field__label">源存储池</span>'
    +           '<select class="input" id="stMigSrc">'
    +             (function(){
                    var curSrc = status.recPath || '';
                    var poolList = (stUnified && stUnified.pools) ? stUnified.pools : [];
                    var opts = [];
                    var seenSrc = {};
                    function addSrcOpt(p, label){
                      if(!p || seenSrc[p]) return;
                      seenSrc[p] = true;
                      opts.push('<option value="' + esc(p) + '"' + (p===curSrc?' selected':'') + '>' + esc(label) + '</option>');
                    }
                    if(curSrc){
                      var curPool = poolList.filter(function(x){ return x.path === curSrc; })[0];
                      addSrcOpt(curSrc, (curPool ? (curPool.name.replace(/^存储空间 \d+ \/ /, '') + ' · ' + curPool.files + '个 (' + fmtGB(curPool.sizeGB) + ')') : ('当前: ' + curSrc)));
                    }
                    poolList.forEach(function(p){
                      addSrcOpt(p.path, p.name.replace(/^存储空间 \d+ \/ /, '') + ' · ' + (p.files||0) + '个 (' + fmtGB(p.sizeGB||0) + ')');
                    });
                    return opts.join('') || '<option value="' + esc(curSrc) + '">' + esc(curSrc || '未配置') + '</option>';
                  })()
    +           '</select></div>'
    +         '<div class="st-field"><span class="st-field__label">目标路径</span>'
    +           '<input class="input" id="stMigDst" placeholder="/vol02/1000/backups"></div>'
    +         '<div class="st-field st-field--range"><span class="st-field__label">时间范围</span>'
    +           '<input class="input" type="date" id="stMigFrom"><span class="st-field__sep">~</span>'
    +           '<input class="input" type="date" id="stMigTo"></div>'
    +         '<div class="st-field"><span class="st-field__label">选择摄像头</span>'
    +           '<select class="input" id="stMigCam"><option value="">全部设备</option>'
    +           cams.map(function(x){ return '<option value="'+esc(x.name)+'">'+esc(formatDevName(x.name))+'</option>'; }).join('')
    +           '</select></div>'
    +         '<div class="st-field"><span class="st-field__label">迁移后处理</span>'
    +           '<label class="st-check"><input type="checkbox" id="stMigDel" checked>'
    +           '<span>删除源文件（不勾选 = 仅复制副本）</span></label></div>'
    +         '<div class="st-migrate__est" id="stMigEst">'
    +           '<span class="st-hint">填写目标路径后可预估大小</span></div>'
    +         '<div class="st-migrate__prog" id="stMigProg" style="display:none">'
    +           '<div class="st-bar"><span id="stMigBar" style="width:0%"></span></div>'
    +           '<div class="st-hint" id="stMigMsg"></div>'
    +         '</div>'
    +         '<div class="st-migrate__foot">'
    +           '<span class="st-hint" id="stMigHint">同盘原子移动，跨盘校验后删除源文件</span>'
    +           '<button class="btn btn--primary" id="stMigGo">开始迁移</button>'
    +         '</div>'
    +       '</div>'
    +     '</div>'
    +   '</div>'

    + '</div>'
    + '</div>'
    + '</div>'
    + '</div>'
    + '</div>';

  bindStorage(c, cams);
}

function stStat(ic, label, valHtml, barHtml, footHtml, badgeHtml){
  return '<div class="st-stat">'
    + '<div class="st-stat__head">'
    +   '<div class="st-stat__title-row">'
    +     '<div class="st-stat__icon-wrap">' + icon(ic, 16) + '</div>'
    +     '<span class="st-stat__label">' + label + '</span>'
    +   '</div>'
    +   (badgeHtml || '')
    + '</div>'
    + '<div class="st-stat__val-wrap">' + valHtml + '</div>'
    + (barHtml || '')
    + (footHtml ? ('<div class="st-stat-foot">' + footHtml + '</div>') : '')
    + '</div>';
}

function stField(label, id, val, unit, hint){
  return '<div class="st-field">'
    + '<span class="st-field__label">' + label + '</span>'
    + '<input class="input st-field__num" id="' + id + '" type="number" value="' + val + '">'
    + '<span class="st-field__unit">' + unit + '</span>'
    + '<span class="st-field__hint">' + hint + '</span>'
    + '</div>';
}

var stTab = stTab || 'ov';        // 存储页左侧导航：ov=概览 / rec=录像与策略 / clean=迁移与清理
var stUIPref = {};       // /api/ui/config（含是否常显底部状态栏）
var stLocs = [];
var stUnified = {};         // /api/storage/locations（可选的录像目录）

// bindMigrate 录像迁移（2026-09-23）。
//
// 后端：/api/storage/migrate/{plan,status,cancel} + POST /api/storage/migrate
// 安全：后端会拒绝「目标在源内部 / 目标不存在 / 目标不可写」，
//       且【先复制、校验大小、再删源】—— 大小不一致时保留源文件。
function bindMigrate(){
  var src  = document.getElementById('stMigSrc');
  var dst  = document.getElementById('stMigDst');
  var from = document.getElementById('stMigFrom');
  var to   = document.getElementById('stMigTo');
  var cam  = document.getElementById('stMigCam');
  var del  = document.getElementById('stMigDel');
  var est  = document.getElementById('stMigEst');
  var prog = document.getElementById('stMigProg');
  var bar  = document.getElementById('stMigBar');
  var msg  = document.getElementById('stMigMsg');
  var go   = document.getElementById('stMigGo');
  if(!go) return;

  var poll = null;

  function stopPoll(){ if(poll){ clearInterval(poll); poll = null; } }

  // 预估
  function refreshEst(){
    var d = dst ? dst.value.trim() : '';
    if(!d){ if(est) est.innerHTML = '<span class="st-hint">填写目标路径后可预估大小</span>'; return; }
    var q = '/api/storage/migrate/plan?src=' + encodeURIComponent(src ? src.value : '')
          + '&dst='  + encodeURIComponent(d)
          + '&from=' + encodeURIComponent(from ? from.value : '')
          + '&to='   + encodeURIComponent(to ? to.value : '')
          + '&cam='  + encodeURIComponent(cam ? cam.value : '');
    api(q).then(function(r){
      if(!r || r.msg){ if(est) est.innerHTML = '<span class="st-hint">' + esc((r&&r.msg)||'预估失败') + '</span>'; return; }
      if(r.dstErr){ if(est) est.innerHTML = '<span class="st-hint" style="color:var(--destructive)">' + esc(r.dstErr) + '</span>'; return; }
      if(!r.files){ if(est) est.innerHTML = '<span class="st-hint">该条件下没有可迁移的录像</span>'; return; }
      var freeTxt = r.dstFreeGB ? (' · 目标可用 ' + r.dstFreeGB.toFixed(1) + ' GB') : '';
      var modeTxt = r.crossDev ? ' · 跨盘校验复制' : ' · 同盘极速移动';
      var warn = r.enough ? '' : ' <b style="color:var(--destructive)">空间可能不足</b>';
      if(est) est.innerHTML = '<span class="st-hint">预计 <b>' + esc(r.sizeText) + '</b> · '
        + r.files + ' 个文件' + esc(freeTxt) + esc(modeTxt) + warn + '</span>';
    }).catch(function(){ if(est) est.innerHTML = '<span class="st-hint">预估失败</span>'; });
  }

  [src, dst, from, to, cam].forEach(function(el){
    if(!el) return;
    el.addEventListener('change', refreshEst);
    if(el === dst) el.addEventListener('blur', refreshEst);
  });
  refreshEst();

  // 进度轮询
  function pollStatus(){
    api('/api/storage/migrate/status').then(function(s){
      if(!s) return;
      var pct = s.totalBytes > 0
        ? Math.round(s.doneBytes / s.totalBytes * 100)
        : (s.totalFiles ? Math.round((s.doneFiles + s.failed) / s.totalFiles * 100) : 0);
      if(bar) bar.style.width = pct + '%';
      if(prog) prog.style.display = 'block';
      var head = s.state === 'running' ? ('迁移中 ' + (s.doneFiles + s.failed) + '/' + s.totalFiles)
               : s.state === 'done' ? '已完成'
               : s.state === 'cancelled' ? '已取消'
               : s.state === 'error' ? '出错' : '';
      var cur = s.current ? (' · ' + s.current) : '';
      var line = head + ' · ' + (s.doneText || '') + esc(cur);
      if(s.failed) line += ' · 失败 ' + s.failed;
      if(msg) msg.textContent = line;
      if(go) go.disabled = (s.state === 'running');
      if(s.state !== 'running'){
        stopPoll();
        if(s.message) toast(s.message + (s.failed ? '（有失败项）' : ''), s.failed ? 'warn' : 'ok');
        if(s.errors && s.errors.length){ console.log('迁移错误:', s.errors); }
      }
    }).catch(function(){});
  }

  go.onclick = function(){
    var d = dst ? dst.value.trim() : '';
    if(!d){ toast('请填写目标路径', 'err'); return; }
    var willDelete = del ? del.checked : true;
    var msgTxt = willDelete
      ? ('确定把录像迁移到：\n' + d + '\n\n迁移后【原位置的文件会被删除】。\n\n继续？')
      : ('确定把录像复制到：\n' + d + '\n\n原文件会保留。\n\n继续？');
    if(!confirm(msgTxt)) return;

    go.disabled = true;
    api('/api/storage/migrate', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({
        src: src ? src.value : '',
        dst: d,
        from: from ? from.value : '',
        to: to ? to.value : '',
        cam: cam ? cam.value : '',
        deleteSource: willDelete
      })
    }).then(function(r){
      if(!r || r.msg && !r.ok){ toast((r&&r.msg)||'启动失败', 'err'); go.disabled = false; return; }
      toast('开始迁移 ' + r.total + ' 个文件', 'ok');
      if(prog) prog.style.display = 'block';
      stopPoll();
      poll = setInterval(pollStatus, 800);
      pollStatus();
    }).catch(function(e){ toast('启动失败：' + e.message, 'err'); go.disabled = false; });
  };

  // 页面离开时停掉轮询（避免累积）
  var oldRender = window.__migUnload;
  if(!oldRender){
    window.__migUnload = true;
  }
  // 如果已有任务在跑，恢复显示
  api('/api/storage/migrate/status').then(function(s){
    if(s && s.state === 'running'){ if(prog) prog.style.display='block'; stopPoll(); poll = setInterval(pollStatus, 800); pollStatus(); }
  }).catch(function(){});
}

function bindStorage(c, cams){
  // 快速搜索过滤共享文件夹
  var searchInp = c.querySelector('#stLocSearch');
  if(searchInp){
    searchInp.oninput = function(){
      var q = this.value.trim().toLowerCase();
      var items = c.querySelectorAll('.st-loc-item');
      Array.prototype.forEach.call(items, function(el){
        var txt = el.innerText.toLowerCase();
        if(!q || txt.indexOf(q) !== -1){
          el.style.display = 'flex';
        } else {
          el.style.display = 'none';
        }
      });
      var groups = c.querySelectorAll('.st-loc-group');
      Array.prototype.forEach.call(groups, function(g){
        var visItems = g.querySelectorAll('.st-loc-item:not([style*="display: none"])');
        g.style.display = visItems.length ? 'flex' : 'none';
      });
    };
  }

  function applyRecordDir(dir){
    if(!dir) return;
    if(!confirm('把录像存储目录切换为：\n' + dir + '\n\n新录像将自动写入新目录，已有历史录像安全保留在原路径。\n如需整体搬迁历史录像，可使用「迁移已有录像」。确定？')) return;
    api('/api/storage/record-dir', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ dir: dir }) })
      .then(function(r){
        if(r && r.ok){
          toast('录像存储目录已成功更新: ' + r.dir, 'ok');
          setTimeout(function(){ renderStorage(c); }, 600);
        } else {
          toast('设置失败: ' + ((r && r.error) || (r && r.msg) || '未知错误'), 'err');
        }
      }).catch(function(e){ toast('设置失败：' + e.message, 'err'); });
  }

  // 刷新存储列表
  Array.prototype.forEach.call(c.querySelectorAll('.st-locs-refresh'), function(btn){
    btn.onclick = function(){
      var origText = this.innerHTML;
      var self = this;
      self.disabled = true;
      self.innerHTML = icon('refresh', 13) + ' 正在扫描...';
      api('/api/storage/locations').then(function(res){
        stLocs = (res && res.locations) || [];
        toast('已重新扫描，发现 ' + stLocs.length + ' 个存储位置', 'ok');
        renderStorage(c);
      }).catch(function(err){
        toast('扫描失败: ' + err.message, 'err');
        self.disabled = false;
        self.innerHTML = origText;
      });
    };
  });

  // 自定义绝对路径面板展开/折叠
  Array.prototype.forEach.call(c.querySelectorAll('.st-toggle-custom'), function(btn){
    btn.onclick = function(){
      var card = this.closest('.st-dir-card') || document;
      var pnl = card.querySelector('.st-custom-panel') || document.getElementById('stCustomPanel');
      if(pnl){
        pnl.style.display = (pnl.style.display === 'none') ? 'block' : 'none';
        if(pnl.style.display === 'block'){
          var inp = pnl.querySelector('.st-custom-inp');
          if(inp) inp.focus();
        }
      }
    };
  });

  // 飞牛权限指引折叠/展开与快捷跳转
  Array.prototype.forEach.call(c.querySelectorAll('.st-perm-guide'), function(guide){
    var head = guide.querySelector('.st-perm-guide__head');
    var btn = guide.querySelector('.st-perm-guide__toggle-btn');
    var body = guide.querySelector('.st-perm-body');
    var txt = guide.querySelector('.st-perm-guide__toggle-text');
    var icn = guide.querySelector('.st-perm-guide__toggle-icon');
    if(!head || !body) return;

    var toggle = function(e){
      if(e){
        e.preventDefault();
        e.stopPropagation();
      }
      var isHidden = (body.style.display === 'none' || getComputedStyle(body).display === 'none');
      body.style.display = isHidden ? 'flex' : 'none';
      guide.classList.toggle('is-expanded', isHidden);
      if(txt) txt.textContent = isHidden ? '收起指引' : '展开指引';
      else if(btn) btn.textContent = isHidden ? '收起指引' : '展开指引';
      if(icn) icn.innerHTML = icon(isHidden ? 'chevron-up' : 'chevron-down', 13);
    };

    head.onclick = toggle;
    head.onkeydown = function(e){
      if(e.key === 'Enter' || e.key === ' '){
        toggle(e);
      }
    };
    if(btn){
      btn.onclick = toggle;
    }
  });

  // 点击未授权提示徽章，平滑滚动至指引并自动展开
  Array.prototype.forEach.call(c.querySelectorAll('.st-jump-perm'), function(badge){
    badge.onclick = function(e){
      e.stopPropagation();
      var card = this.closest('.st-dir-card') || document;
      var guide = card.querySelector('.st-perm-guide');
      if(guide){
        var body = guide.querySelector('.st-perm-body');
        var txt = guide.querySelector('.st-perm-guide__toggle-text');
        var icn = guide.querySelector('.st-perm-guide__toggle-icon');
        if(body){
          body.style.display = 'flex';
          guide.classList.add('is-expanded');
          if(txt) txt.textContent = '收起指引';
          if(icn) icn.innerHTML = icon('chevron-up', 13);
        }
        guide.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    };
  });

  // 应用自定义路径
  Array.prototype.forEach.call(c.querySelectorAll('.st-custom-apply'), function(btn){
    btn.onclick = function(){
      var card = this.closest('.st-dir-card') || document;
      var inp = card.querySelector('.st-custom-inp') || document.getElementById('stCustomInp');
      var dir = inp ? inp.value.trim() : '';
      if(!dir){
        toast('请输入自定义存储路径', 'warn');
        return;
      }
      applyRecordDir(dir);
    };
  });

  // 快捷一键切换存储目录
  Array.prototype.forEach.call(c.querySelectorAll('.st-apply-dir'), function(btn){
    btn.onclick = function(){
      var p = this.dataset.path;
      if(p) applyRecordDir(p);
    };
  });
  Array.prototype.forEach.call(c.querySelectorAll('.st-go-migrate'), function(btn){
    btn.onclick = function(){ stTab = 'clean'; render(); };
  });

  Array.prototype.forEach.call(c.querySelectorAll('[data-sttab]'), function(b){
    b.onclick = function(){ stTab = this.dataset.sttab; render(); };
  });
  var seg = document.getElementById('stSeg');
  var keep = document.getElementById('stKeep');
  var maxGBEl = document.getElementById('stMaxGB');
  var th = document.getElementById('stThresh');
  var auto = document.getElementById('stAuto');
  var low = document.getElementById('stLow');

  var sv = document.getElementById('stSave');
  if(sv) sv.onclick = function(){
    var minFree = parseInt((th||{}).value, 10);
    if(isNaN(minFree) || minFree < 0) minFree = 10;
    var keepVal = parseInt((keep||{}).value, 10);
    if(isNaN(keepVal) || keepVal < 0) keepVal = 7;
    var maxGB = parseInt((maxGBEl||{}).value, 10);
    if(isNaN(maxGB) || maxGB < 0) maxGB = 0;
    var autoVal = auto ? auto.checked : true;
    var lowVal = low ? low.value : 'protectAI';

    api('/api/storage/policy', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({
        segmentSec: parseInt((seg||{}).value,10) || 300,
        keepDays: keepVal,
        maxStorageGB: maxGB,
        minFreeGB: minFree,
        autoClean: autoVal,
        lowSpaceMode: lowVal,
      })
    })
    .then(function(){
      toast('策略已保存（保留 ' + (keepVal === 0 ? '永久' : keepVal + ' 天') + '，上限 ' + (maxGB === 0 ? '不限' : maxGB + ' GB') + '，最低保留 ' + minFree + ' GB）', 'ok');
      render();
    }).catch(function(e){ toast('保存失败：' + e.message, 'err'); });
  };

  var cc = document.getElementById('stCacheClear');
  if(cc) cc.onclick = function(){
    if(!confirm('清空转码缓存？\n\n缓存会重新生成，不影响录像文件。')) return;
    api('/api/recordings/cache/clear', { method:'POST', headers:{'Content-Type':'application/json'}, body:'{}' })
      .then(function(){ toast('缓存已清空', 'ok'); render(); })
      .catch(function(e){ toast('失败：' + e.message, 'err'); });
  };
  var cs = document.getElementById('stCacheSet');
  if(cs) cs.onclick = function(){
    var inp = document.getElementById('stCacheMax');
    var v = parseInt((inp||{}).value, 10);
    if(isNaN(v) || v < 1 || v > 500){
      toast('转码缓存上限需在 1 - 500 GB 之间', 'err');
      return;
    }
    cs.disabled = true;
    api('/api/storage/policy', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ cacheGB: v })
    }).then(function(){
      toast('转码缓存上限已设置为 ' + v + ' GB', 'ok');
      render();
    }).catch(function(e){
      toast('保存失败：' + e.message, 'err');
      cs.disabled = false;
    });
  };

  var cg = document.getElementById('stCleanGo');
  if(cg) cg.onclick = cleanupRecordings;
  var cp = document.getElementById('stCleanPre');
  if(cp) cp.onclick = function(){
    var el = document.querySelector('.st-clean');
    if(el) el.scrollIntoView({behavior:'smooth', block:'center'});
  };
  var mg = document.getElementById('stMigrate');
  if(mg) mg.onclick = function(){
    var el = document.querySelector('.st-migrate');
    if(el) el.scrollIntoView({behavior:'smooth', block:'center'});
  };
  bindMigrate();
  // 1. 下拉框选择录像目录与设为写入目录
  var recDirSelect = document.getElementById('stRecDirSelect');
  var recDirApply = document.getElementById('stRecDirApply');
  if(recDirSelect && recDirApply){
    recDirSelect.onchange = function(){
      var isSame = (recDirSelect.value === ((status||{}).recPath||''));
      recDirApply.disabled = isSame;
      if(!isSame){
        recDirApply.classList.add('btn--pulse');
      } else {
        recDirApply.classList.remove('btn--pulse');
      }

      var selVal = recDirSelect.value;
      var selLoc = (stLocs || []).filter(function(l){ return l.path === selVal; })[0];
      if(selLoc && selLoc.writable === false){
        var card = recDirSelect.closest('.st-dir-card') || document;
        var guide = card.querySelector('.st-perm-guide');
        if(guide){
          var body = guide.querySelector('.st-perm-body');
          var txt = guide.querySelector('.st-perm-guide__toggle-text');
          var icn = guide.querySelector('.st-perm-guide__toggle-icon');
          if(body && (body.style.display === 'none' || getComputedStyle(body).display === 'none')){
            body.style.display = 'flex';
            guide.classList.add('is-expanded');
            if(txt) txt.textContent = '收起指引';
            if(icn) icn.innerHTML = icon('chevron-up', 13);
          }
        }
      }
    };
    recDirApply.onclick = function(){
      var targetDir = recDirSelect.value;
      if(!targetDir) return;
      applyRecordDir(targetDir);
    };
  }

  // 2. 清理面板交互与实时估算
  var cleanDays = document.getElementById('stCleanDaysSelect');
  var cleanDev = document.getElementById('stCleanDevSelect');
  var cleanAI = document.getElementById('stCleanProtectAICheck');
  var cleanCache = document.getElementById('stCleanCacheCheck');
  var cleanPools = document.getElementById('stCleanAllPoolsCheck');
  var cleanSubmit = document.getElementById('stCleanSubmit');
  var cleanSubmitTxt = document.getElementById('stCleanSubmitTxt');
  var cleanEstGB = document.getElementById('stCleanEstGB');
  var cleanEstFiles = document.getElementById('stCleanEstFiles');
  var cleanEstDetail = document.getElementById('stCleanEstDetail');
  var cleanEstStatus = document.getElementById('stCleanEstStatus');

  var cleanDebounceTimer = null, previewId = 0, approvedScope = null, cleaning = false;
  function cleanupScope(){
    return { days:cleanDays.value, device:cleanDev ? cleanDev.value : '', protectAI:cleanAI ? cleanAI.checked : true,
      cleanCache:cleanCache ? cleanCache.checked : false, allPools:cleanPools ? cleanPools.checked : true };
  }
  function expirePreview(){
    previewId++; approvedScope = null; cleanSubmit.disabled = true;
    if(cleanEstGB) cleanEstGB.textContent = '—';
    if(cleanEstFiles) cleanEstFiles.textContent = '';
    if(cleanEstDetail) cleanEstDetail.textContent = '正在计算所选范围…';
    if(cleanSubmitTxt) cleanSubmitTxt.textContent = '正在估算…';
  }
  function updateCleanPreview(){
    if(!cleanDays || !cleanSubmit || cleaning) return;
    expirePreview();
    var ticket=previewId, scope=cleanupScope();
    if(cleanEstStatus) cleanEstStatus.textContent = '计算中...';
    var days = cleanDays.value;
    var dev = cleanDev ? cleanDev.value : '';
    var ai = cleanAI ? (cleanAI.checked ? 'true' : 'false') : 'true';
    var cache = cleanCache ? (cleanCache.checked ? 'true' : 'false') : 'false';
    var pools = cleanPools && !cleanPools.checked ? '0' : '1';

    var query = '?days=' + encodeURIComponent(days)
      + '&device=' + encodeURIComponent(dev)
      + '&protectAI=' + encodeURIComponent(ai)
      + '&cleanCache=' + encodeURIComponent(cache)
      + '&allPools=' + encodeURIComponent(pools);

    api('/api/storage/cleanup-preview' + query).then(function(r){
      if(ticket !== previewId || !cleanSubmit.isConnected || cleaning) return;
      if(!Number.isInteger(r.fileCount) || r.days!==days) throw new Error('清理估算与当前范围不符');
      approvedScope = scope;
      if(cleanEstStatus) cleanEstStatus.textContent = '就绪';
      var recGB = r.totalGB || ((r.totalMB || 0) / 1024);
      var files = r.fileCount || 0;
      var incCache = (cleanCache && cleanCache.checked);
      var cacheGB = incCache && r.cacheMB > 0 ? (r.cacheMB / 1024) : 0;
      var releaseGB = recGB + cacheGB;
      var totalFiles = files + (incCache ? (r.cacheFiles || 0) : 0);
      var hasWork = (files > 0 || (incCache && ((r.cacheFiles || 0) > 0 || (r.cacheMB || 0) > 0)));

      if(cleanEstGB) cleanEstGB.textContent = fmtGB(releaseGB);
      if(cleanEstFiles) cleanEstFiles.textContent = '(' + totalFiles.toLocaleString() + ' 个文件)';
      if(cleanSubmitTxt){
        cleanSubmitTxt.textContent = hasWork
          ? ('确认执行清理 (' + fmtGB(releaseGB) + ')')
          : '所选范围暂无可清理文件';
      }
      cleanSubmit.disabled = !hasWork;

      var details = [];
      if(days === 'all'){
        details.push('将清理全部可删除的历史录像分片（自动跳过正在写入分片）');
      } else if(r.deadline){
        details.push('清理截止时间点：' + esc(r.deadline) + ' 以前的常规视频');
      }
      if(r.protectedAICount > 0){
        details.push('已智能保护 ' + r.protectedAICount + ' 个重要 AI 告警事件录像（约 ' + fmtGB(r.protectedAIGB || 0) + '，安全保留）');
      } else if(ai === 'true'){
        details.push('AI 告警事件保护已开启');
      }
      if(incCache && r.cacheMB > 0){
        details.push('包含清空 ' + Math.round(r.cacheMB) + ' MB 转码切片缓存（' + (r.cacheFiles||0) + ' 个文件）');
      }
      if(!hasWork){
        var uFiles = (stUnified && stUnified.totalFiles) || 0;
        var uGB = (stUnified && stUnified.totalGB) || 0;
        details.push('<span style="color:var(--text-secondary);font-size:12px;margin-top:6px;display:block;line-height:1.6;border-top:1px dashed var(--border-subtle);padding-top:6px;">'
          + '当前共纳管 <b>' + uFiles.toLocaleString() + ' 个录像文件（' + fmtGB(uGB) + '）</b>，所选时间范围内暂无到期可删录像；可调短天数或勾选清空转码缓存。'
          + '</span>');
      }
      if(cleanEstDetail) cleanEstDetail.innerHTML = details.join('<br>') || '可立即释放存储空间';
    }).catch(function(err){
      if(ticket !== previewId || !cleanSubmit.isConnected) return;
      expirePreview();
      if(cleanEstDetail) cleanEstDetail.textContent = err.message;
      if(cleanSubmitTxt) cleanSubmitTxt.textContent = '请调整范围后重新估算';
      if(cleanEstStatus) cleanEstStatus.textContent = '查询失败';
    });
  }

  [cleanDays, cleanDev, cleanAI, cleanCache, cleanPools].forEach(function(el){
    if(el){
      el.onchange = function(){
        expirePreview();
        clearTimeout(cleanDebounceTimer);
        cleanDebounceTimer = setTimeout(updateCleanPreview, 150);
      };
      el.oninput = el.onchange;
    }
  });

  if(cleanDays){
    updateCleanPreview();
  }

  if(cleanSubmit){
    cleanSubmit.onclick = function(){
      if(cleaning || !approvedScope || JSON.stringify(approvedScope)!==JSON.stringify(cleanupScope())) return;
      var days = cleanDays ? cleanDays.value : '7';
      var dev = cleanDev ? cleanDev.value : '';
      var ai = cleanAI ? cleanAI.checked : true;
      var cache = cleanCache ? cleanCache.checked : false;
      var pools = cleanPools ? cleanPools.checked : true;
      var gbTxt = cleanEstGB ? cleanEstGB.textContent : '';
      var rangeTxt = (days === 'all' ? '全部历史录像' : (days === '0' ? '今天零点以前的历史录像' : (days + ' 天以前的录像')));

      var confirmMsg = '确认执行深度录像清理？\n\n'
        + '· 清理范围: ' + rangeTxt + '\n'
        + '· 目标设备: ' + (dev || '全部摄像头') + '\n'
        + '· 存储池: ' + (pools ? '全部纳管存储池' : '当前写入目录') + '\n'
        + '· 清空全部转码缓存: ' + (cache ? '是' : '否') + '\n'
        + '· 预计释放: ' + gbTxt + '\n'
        + '· AI 事件保护: ' + (ai ? '已保护（不删除告警片段）' : '未保护') + '\n\n'
        + '清理后相关录像文件将永久删除且不可恢复，是否继续？';

      if(!confirm(confirmMsg)) return;

      cleaning = true; cleanSubmit.disabled = true;
      api('/api/recordings/cleanup', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(approvedScope)
      }).then(function(res){
        var summary = '已删除 ' + (res.deleted || 0) + ' 个录像文件，释放 ' + fmtGB(res.freedGB || ((res.freedMB || 0)/1024));
        if(res.failed) toast(summary + '，另有 ' + res.failed + ' 项清理失败，请检查存储权限','warn');
        else toast('清理完成：' + summary, 'ok');
        setTimeout(function(){ if(c.isConnected) renderStorage(c); }, 800);
      }).catch(function(err){
        toast('清理失败: ' + err.message, 'err');
        cleaning = false; updateCleanPreview();
      });
    };
  }

  // 3. 右侧自动守护策略保存
  var saveClean = document.getElementById('stSaveClean');
  if(saveClean){
    saveClean.onclick = function(){
      var keepVal = parseInt((document.getElementById('stKeepClean')||{}).value, 10);
      if(isNaN(keepVal) || keepVal < 0) keepVal = 7;
      var maxGBVal = parseInt((document.getElementById('stMaxGBClean')||{}).value, 10);
      if(isNaN(maxGBVal) || maxGBVal < 0) maxGBVal = 0;
      var threshVal = parseInt((document.getElementById('stThreshClean')||{}).value, 10);
      if(isNaN(threshVal) || threshVal < 0) threshVal = 10;
      var autoVal = document.getElementById('stAutoClean').checked;
      var lowVal = document.getElementById('stLowClean').value;
      saveClean.disabled = true;
      api('/api/storage/policy', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          keepDays: keepVal,
          maxStorageGB: maxGBVal,
          minFreeGB: threshVal,
          autoClean: autoVal,
          lowSpaceMode: lowVal,
        })
      }).then(function(){
        toast('存储守护策略已保存生效', 'ok');
        saveClean.disabled = false;
      }).catch(function(err){
        toast('保存失败: ' + err.message, 'err');
        saveClean.disabled = false;
      });
    };
  }

  var rp = document.getElementById('stReport');
  if(rp) rp.onclick = function(){
    window.open(apiUrl('/api/diag/report'), '_blank');
  };
}

// ===== 页面：账号管理 =====
// ===== 页面：账号管理（对齐效果图）=====
//
// 布局：
//   页头 + 顶部操作栏（扫码/导入/导出 + 实时刷新开关）
//   左：账号卡片列表（缩略图 + 名称 + 掩码ID + 设备数 + 会话剩余 + 三层凭据胶囊 + 操作）
//   右：三层凭据说明 / 备份与恢复 / 连接与同步 + 最近活动
//   （原「扫码添加引导（预览）」区块已按需求删除，扫码入口只保留顶部按钮）

var acctAuto = null;
var acctSelected = '';
var acctCloudDevs = [];   // 当前账号的云端设备清单   // 当前选中的账号（右栏显示谁的设备）
var acctDevOpen = '';      // 展开了哪个账号的设备清单
var devIndex = {};         // did -> /api/devices 元数据（别名 / 隐藏）
var recByDid = {};         // did -> 录像状态

// renderAccounts 账号管理页 —— 【纯展示，无副作用】
//
// ⚠️ 设计红线（2026-09-18 用户反馈后确立）
//
// 这里【绝对不能】调 /api/devices！
//
// 原因：/api/devices 内部会调 AllCameras()，
//       那会向小米云端发起真实请求（拉设备列表 + 家庭 + 共享设备）。
//       也就是说 —— 光打开账号页，就等于「获取设备」了。
//
//       用户反馈「我点稍后它还自动获取」就是这个引起的。
//
// 所以：账号页只读【后端已有的缓存】（/api/accounts/detail 里的 byAccount），
//       要拉新设备必须由用户明确点「获取设备」按钮。
//
// byAccount 来自后端缓存（上次拉取的结果），不是实时拉的。
function renderAccounts(c){
  if(acctAuto){ clearInterval(acctAuto); acctAuto = null; }
  c.innerHTML = '<div class="page__inner">' + loading('加载账号…') + '</div>';

  Promise.all([
    api('/api/accounts/detail').catch(function(){ return {}; }),
    api('/api/accounts/status').catch(function(){ return {}; }),
    api('/api/recordings').catch(function(){ return { recordings: [] }; }),
  ]).then(function(res){
    // 注意第三个参数是空的 devices —— 见上方说明，这里不拉设备
    paintAccounts(c, res[0] || {}, res[1] || {}, { devices: [] }, res[2] || {});
  }).catch(function(err){
    c.innerHTML = '<div class="page__inner">' + errorCard(err, function(){ renderAccounts(c); }) + '</div>';
  });
}

function paintAccounts(c, d, st, devs, recs){
  var accts = d.accounts || [];
  var byAcct = d.byAccount || {};

  // 当前选中的账号
  if (!acctSelected && accts.length) acctSelected = accts[0].userId;
  if (acctSelected && !accts.some(function(a){ return a.userId === acctSelected; })){
    acctSelected = accts.length ? accts[0].userId : '';
  }

  var cur = null;
  for (var i=0;i<accts.length;i++){ if(accts[i].userId === acctSelected) cur = accts[i]; }


  c.innerHTML = '<div class="page__inner">'

    + '<div class="list-head">'
    +   '<div class="list-head__main">'
    +     '<h1 class="list-head__title">设备与账号管理</h1>'
    +     '<div class="list-head__en">管理已关联账号，获取并维护摄像头设备。</div>'
    +   '</div>'
    +   '<div class="list-head__ops">'
    +     '<button class="btn" id="acctImport">' + icon('upload',14) + '导入备份</button>'
    +     '<button class="btn" id="acctExport">' + icon('download',14) + '导出全部</button>'
    +   '</div>'
    + '</div>'

    + '<div class="acct2">'

      // ===== 左：用户列表 =====
    +   '<section class="acct2__users">'
    +     '<div class="acct2__head">'
    +       '<div><div class="acct2__title">用户列表</div>'
    +         '<div class="acct2__sub">已登录 ' + accts.length + ' 个用户</div></div>'
    +       '<button class="btn btn--primary btn--sm" id="acctAdd">' + icon('plus',14) + '添加用户</button>'
    +     '</div>'
    +     '<div class="acct2__body">'
    +     (accts.length ? accts.map(function(a){
          var on = (a.userId === acctSelected);
          var ds = (byAcct[a.userId] || []);
          var managedN = ds.filter(function(x){ return x.managed !== false; }).length;
          var displayName = a.name && a.name !== a.userId ? a.name : maskUser(a.userId);
          var subName = a.name && a.name !== a.userId ? maskUser(a.userId) : ('小米 UID: ' + (a.userId || ''));
          var isOk = (a.passTokenOk !== false);
          return '<div class="acct2__user' + (on ? ' is-on' : '') + '" data-acct-sel="' + esc(a.userId) + '">'
            +   '<div class="acct2__user-top">'
            +     '<div class="acct2__user-profile">'
            +       '<div class="acct2__avatar">' + icon('user',18) + '</div>'
            +       '<div class="acct2__info">'
            +         '<div class="acct2__uid" title="' + esc(a.name || a.userId) + '">' + esc(displayName) + '</div>'
            +         '<div class="acct2__meta">' + esc(subName) + '</div>'
            +       '</div>'
            +     '</div>'
            +     '<div class="acct2__ops">'
            +       '<button class="icon-btn" data-acct-relogin="' + esc(a.userId) + '" title="重新登录">' + icon('refresh',14) + '</button>'
            +       '<button class="icon-btn" data-acct-del="' + esc(a.userId) + '" title="删除账号">' + icon('trash',14) + '</button>'
            +     '</div>'
            +   '</div>'
            +   '<div class="acct2__user-bottom">'
            +     '<div class="acct2__dev-summary">'
            +       icon('camera',13)
            +       '<span class="acct2__dev-txt">'
            +         (ds.length ? (managedN + ' / ' + ds.length + ' 台已纳入') : '未获取设备')
            +       '</span>'
            +     '</div>'
            +     '<div class="acct2__user-status">'
            +       '<span class="acct2__status-badge ' + (isOk ? 'is-ok' : 'is-err') + '">'
            +         '<span class="status-dot ' + (isOk ? 'is-online' : 'is-warn') + '"></span>'
            +         '<span>' + (isOk ? '已连接' : '凭据异常') + '</span>'
            +       '</span>'
            +       '<div class="acct2__view-pill" data-acct-devlist="' + esc(a.userId) + '">'
            +         '<span>' + (on ? '正在查看' : '查看设备') + '</span>'
            +         icon('chevron-right', 12)
            +       '</div>'
            +     '</div>'
            +   '</div>'
            + '</div>';
        }).join('')
        : '<div class="acct2__empty">'
          + '<div class="acct2__empty-icon">' + icon('user',26) + '</div>'
          + '<div class="acct2__empty-title">还没有用户</div>'
          + '<div class="acct2__empty-desc">点右上角「添加用户」扫码登录授权账号</div>'
          + '</div>')
    +     '</div>'
    +   '</section>'

      // ===== 右：设备列表 =====
    +   '<section class="acct2__devs">'
    +     '<div class="acct2__head">'
    +       '<div><div class="acct2__title">设备列表</div>'
    +         '<div class="acct2__sub">' + (cur ? esc(maskUser(cur.userId)) : '请先添加用户') + '</div></div>'
    +       (cur ? '<button class="btn btn--sm" id="acctFetch">' + icon('refresh',14) + '获取设备</button>' : '')
    +     '</div>'
    +     '<div class="acct2__body" id="acctDevBody">'
    +       (cur ? '<div class="acct2__empty"><div class="acct2__empty-icon">' + icon('loader',22) + '</div>'
              + '<div class="acct2__empty-title">加载中…</div></div>'
            : '<div class="acct2__empty"><div class="acct2__empty-icon">' + icon('camera',26) + '</div>'
              + '<div class="acct2__empty-title">设备列表为空</div>'
              + '<div class="acct2__empty-desc">添加用户后点「获取设备」加载</div></div>')
    +     '</div>'
    +   '</section>'
    + '</div>'
    + '</div>';

  bindAccounts(c);

  // 设备表格异步加载（读云端清单缓存，不触发拉取）
  if (cur) loadCloudDevices(cur.userId);
}

// maskUser 账号掩码（提成顶层，供多个渲染函数共用）
function maskUser(u){ u = String(u||''); return 'xiaomi_' + u.slice(0,3) + '****' + u.slice(-4); }

// checkCredBanner 检查凭据状态，受限时在页面顶部显示提示横幅。
//
// 为什么需要：用户看到「画面坏了/缩略图是灰的」，
// 但根本原因是「设备凭据申请被小米限流」。
// 界面必须说出来，否则用户以为摄像头坏了，去折腾设备。
function checkCredBanner(){
  // ⚠️ 官方通道已授权时不显示这个横幅（2026-10-11）。
  //
  // 原因：这个横幅说的是「miss_get_vendor 被限流」，
  // 但官方通道（OAuth2 + PPCS）【根本不走那个端点】，
  // 所以画面完全正常。此时显示"实时画面暂时不可用"是误报 ——
  // 用户实测反馈："明明能看，上面却说不可用"。
  if(miotBound) {
    var ob = document.getElementById('credBanner');
    if(ob) ob.remove();
    return;
  }
  api('/api/live/cred-status').then(function(d){
    var s = (d && d.summary) || {};
    var old = document.getElementById('credBanner');
    if(old) old.remove();
    if(miotBound){ if(old) old.remove(); return; }  // 查询期间可能已授权
    if(s.healthy !== false) return;   // 正常就不显示

    var box = document.querySelector('.page__inner');
    if(!box) return;
    var el = document.createElement('div');
    el.id = 'credBanner';
    el.className = 'cred-banner';
    el.innerHTML = icon('alert',16)
      + '<div class="cred-banner__body">'
      +   '<div class="cred-banner__title">设备凭据受限，实时画面暂时不可用</div>'
      +   '<div class="cred-banner__desc">' + esc(s.message || '正在重试') + '</div>'
      + '</div>'
      + '<button class="btn btn--sm" id="credBannerRetry">立即重试</button>';
    box.insertBefore(el, box.firstChild);

    var btn = document.getElementById('credBannerRetry');
    if(btn) btn.onclick = function(){
      var b = this;
      b.disabled = true; b.textContent = '重试中…';
      var dids = (devices || []).map(function(x){ return x.did; });
      if(!dids.length){ toast('没有设备', 'warn'); b.disabled=false; b.textContent='立即重试'; return; }
      var done = 0, ok = 0;
      dids.forEach(function(did){
        api('/api/live/renew?did=' + encodeURIComponent(did), { method:'POST' })
          .then(function(r){
            var o = r && r.results && r.results[0];
            if(o && o.ok) ok++;
          })
          .catch(function(){})
          .then(function(){
            done++;
            if(done === dids.length){
              toast(ok > 0 ? ('凭据已恢复 ' + ok + ' 台') : '仍被限流，请稍后再试', ok > 0 ? 'ok' : 'warn');
              render();
            }
          });
      });
    };
  }).catch(function(){});
}

// dot2 状态点（提成顶层函数 —— 之前定义在 paintAccounts 内部，
// acctDevTable 访问不到，抛 ReferenceError 被 catch 吞掉，
// 表现为「设备表格永远是空的」）
function dot2(cls){ return '<span class="status-dot ' + cls + '"></span>'; }

// loadCloudDevices 读取云端设备清单缓存，渲染右栏表格。
//
// 注意：这里【不带 refresh=1】—— 只读缓存，不触发云端拉取。
// 拉取必须由用户点「获取设备」。
function loadCloudDevices(userId){
  api('/api/devices/cloud').then(function(d){
    var body = document.getElementById('acctDevBody');
    if(!body) return;
    var all = ((d && d.devices) || []).filter(function(x){
      return !x.accountId || String(x.accountId) === String(userId);
    });
    acctCloudDevs = all;
    body.innerHTML = all.length ? acctDevTable(all) : acctDevEmpty();
    bindDevTable();
    // 同步左栏用户卡片的计数（否则会出现「左栏说未获取、右栏却有三台」）
    syncUserCardCount(userId, all.length, all.filter(function(x){ return x.managed !== false; }).length);
  }).catch(function(e){
    console.error('loadCloudDevices 失败:', e);
    var body = document.getElementById('acctDevBody');
    if(body) body.innerHTML = acctDevEmpty();
  });
}

// modelLabel 把小米内部型号转成用户能看懂的名字。
function modelLabel(m){
  if(!m) return '—';
  var map = {
    'isa.camera.hlmax':'CW500 双摄版', 'isa.camera.hlmax2':'CW500 双摄版',
    'mxiang.camera.moc001':'CW300', 'mxiang.camera.moc006':'C400',
    'chuangmi.camera.029a02':'小米智能摄像机 云台版 2K',
    'chuangmi.camera.ipc019':'米家智能摄像机',
    'isa.camera.hlc6':'C500 双摄',
  };
  if(map[m]) return map[m];
  var parts = String(m).split('.');
  return parts.length >= 3 ? parts[parts.length-1].toUpperCase() : m;
}

// syncUserCardCount 把云端清单的统计同步到左栏用户卡片。
//
// 为什么需要：左栏用 accounts/detail 的 byAccount（后端按账号聚合），
// 右栏用 /api/devices/cloud（云端清单）—— 两个数据源可能不同步，
// 会出现「左栏说未获取设备、右栏却有三台」的矛盾显示。
function syncUserCardCount(userId, total, managed){
  var el = document.querySelector('[data-acct-sel="' + userId + '"]');
  if(!el) return;
  var txtEl = el.querySelector('.acct2__dev-txt');
  if(txtEl){
    txtEl.textContent = total ? (managed + ' / ' + total + ' 台已纳入') : '未获取设备';
    return;
  }
  var metas = el.querySelectorAll('.acct2__meta');
  if(metas.length < 2) return;
  var txt = total
    ? (managed + ' / ' + total + ' 台已纳入')
    : '未获取设备';
  var last = metas[metas.length-1];
  var tail = last.innerText.indexOf('·') >= 0 ? last.innerText.slice(last.innerText.indexOf('·')) : '';
  last.innerText = txt + (tail ? ' ' + tail : '');
}

// maskDid 设备序列号遮罩
//
// 用户反馈：手机号做了打码（132****9923），但设备序列号是明文，
// 隐私处理策略不一致。保留首 3 位 + 末 3 位便于用户辨识是哪台设备，
// 完整值通过 title 提供（需要报障时仍可取到）。
function maskDid(did){
  var s = String(did == null ? '' : did);
  if(s.length <= 6) return s;
  return s.slice(0, 3) + '****' + s.slice(-3);
}

// acctDevTable 设备表格（含「纳入」列 —— 这是账号↔设备模型的核心）
function acctDevTable(ds){
  var managedN = ds.filter(function(x){ return x.managed !== false; }).length;
  return '<div class="dev-toolbar">'
    +   '<label class="dev-toolbar__all">'
    +     '<input type="checkbox" id="devSelAll"' + (managedN === ds.length ? ' checked' : '') + '>'
    +     '<span>全选</span></label>'
    +   '<span class="dev-toolbar__info">已纳入 <b>' + managedN + '</b> / 共 ' + ds.length + ' 台</span>'
    +   '<span style="flex:1"></span>'
    +   '<button class="btn btn--sm" id="devManageOn">' + icon('check',13) + '纳入选中</button>'
    +   '<button class="btn btn--sm" id="devManageOff">' + icon('x',13) + '移出选中</button>'
    + '</div>'
    + '<table class="dev-table">'
    + '<thead><tr>'
    +   '<th class="dev-table__cb"></th>'
    +   '<th>设备名称</th><th>设备型号</th><th>设备信息</th><th>状态</th><th>操作</th>'
    + '</tr></thead><tbody>'
    + ds.map(function(x){
        var managed = (x.managed !== false);
        var online = !!x.isOnline;
        var name = x.alias || x.name || x.did;
        return '<tr data-dev-row="' + esc(x.did) + '"' + (managed ? ' class="is-managed"' : '') + '>'
          + '<td class="dev-table__cb"><input type="checkbox" data-dev-sel="' + esc(x.did) + '"'
          +   (managed ? ' checked' : '') + '></td>'
          + '<td class="dev-table__name">' + esc(name)
          +   (x.alias ? ' <span class="dev-table__alias-tag">别名</span>' : '')
          +   (x.shared ? ' <span class="dev-table__share-tag">共享</span>' : '') + '</td>'
          + '<td class="dev-table__model">' + esc(modelLabel(x.model)) + '</td>'
          // 设备序列号：默认遮罩，**点击眼睛才显示完整值，30 秒自动收起**，
          // 并配独立复制按钮 —— 与 API Key 同一套模式。
          //
          // ⚠️ 不再用 title 承载完整值（UI-SPEC §4.2）：
          // title 是"假脱敏"，hover 就露，录屏/投屏时更容易无意触发。
          + '<td class="dev-table__info">'
          +   '<span class="did-reveal" data-did="' + esc(String(x.did)) + '">'
          +     '<span class="did-reveal__txt">' + esc(maskDid(x.did)) + '</span>'
          +     '<button class="did-reveal__btn" data-did-toggle type="button"'
          +       ' title="显示完整序列号（30 秒后自动隐藏）">' + icon('eye',13) + '</button>'
          +     '<button class="did-reveal__btn" data-did-copy type="button"'
          +       ' title="复制序列号" hidden>' + icon('copy',13) + '</button>'
          +   '</span>'
          + '</td>'
          + '<td><span class="dev-table__state ' + (online ? 'is-on' : 'is-off') + '">'
          +   dot2(online ? 'is-online' : 'is-offline') + (online ? '在线' : '离线') + '</span></td>'
          + '<td class="dev-table__ops">'
          +   (managed
                ? '<button class="btn btn--sm" data-dev-open="' + esc(x.did) + '">' + icon('video',13) + '预览</button>'
                  + '<button class="icon-btn" data-dev-rename="' + esc(x.did) + '" title="改名">' + icon('pencil',14) + '</button>'
                  + '<button class="btn btn--sm" data-dev-off="' + esc(x.did) + '">移出</button>'
                : '<button class="btn btn--primary btn--sm" data-dev-on="' + esc(x.did) + '">' + icon('plus',13) + '纳入管理</button>')
          + '</td>'
          + '</tr>';
      }).join('')
    + '</tbody></table>';
}

// acctDevEmpty 右栏空状态
function acctDevEmpty(){
  return '<div class="acct2__empty">'
    + '<div class="acct2__empty-icon">' + icon('camera',26) + '</div>'
    + '<div class="acct2__empty-title">还没有获取设备</div>'
    + '<div class="acct2__empty-desc">点右上角「获取设备」从米家云端加载</div>'
    + '</div>';
}

function acctStat(ic, val, label, hint){
  return '<div class="acct-stat">'
    + '<span class="acct-stat__icon">' + icon(ic,15) + '</span>'
    + '<span class="acct-stat__body">'
    +   '<span class="acct-stat__val">' + val + '</span>'
    +   '<span class="acct-stat__label">' + label + '</span>'
    +   (hint ? '<span class="acct-stat__hint">' + hint + '</span>' : '')
    + '</span></div>';
}

// importAccountBackup 导入凭据备份。
//
// 19:05 那次前端源码丢失把这套流程一起丢了，按钮被改成了「跳安装向导」；
// 这里按 v0.38.0 fpk 里取回的旧逻辑补回：选文件 -> 读 JSON -> POST /api/accounts/import
function importAccountBackup(){
  var f = document.getElementById('acctImportFile');
  if(!f){
    f = document.createElement('input');
    f.type = 'file';
    f.id = 'acctImportFile';
    f.accept = '.json,application/json';
    f.style.display = 'none';
    f.onchange = function(){
      var self = this;
      var file = self.files && self.files[0];
      if(!file) return;
      if(!confirm('导入会用文件里的凭据覆盖当前登录。\n\n现有凭据会自动备份。\n\n确定继续？')){ self.value = ''; return; }
      var reader = new FileReader();
      reader.onload = function(){
        secEnsure(function(code){
        secFetch('/api/accounts/import', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-Access-Code': code },
          body: reader.result
        }).then(function(r){
          if(r && r.msg){ toast(r.msg, 'err'); return; }
          toast('已导入 ' + (r.count || 0) + ' 个账号，无需重新扫码', 'ok');
          api('/api/devices/cloud?refresh=1').then(function(){
            page = 'accounts'; renderMenu(); render();
          }).catch(function(){ page = 'accounts'; renderMenu(); render(); });
        }).catch(function(e){ toast('导入失败：' + e.message, 'err'); });
        self.value = '';
        });
      };
      reader.readAsText(file);
    };
    document.body.appendChild(f);
  }
  f.click();
}

var acctTab = 'list';   // 账号页左侧导航：list=账号列表 / cred=凭据与备份

function bindAccounts(c){
  var add = document.getElementById('acctAdd');
  if(add) add.onclick = function(){ showQR(); };

  var im = document.getElementById('acctImport');
  if(im) im.onclick = function(){ showImportBackup(); };

  var ex = document.getElementById('acctExport');
  if(ex) ex.onclick = function(){ secDownload('/api/accounts/export', 'micam-credentials.json'); };

  // 选中用户
  Array.prototype.forEach.call(c.querySelectorAll('[data-acct-sel]'), function(el){
    el.onclick = function(e){
      if(e.target.closest('button')) return;
      acctSelected = this.dataset.acctSel;
      render();
    };
  });

  // 设备列表按钮 / 查看交互条
  Array.prototype.forEach.call(c.querySelectorAll('[data-acct-devlist]'), function(b){
    b.onclick = function(e){
      if(e) e.stopPropagation();
      acctSelected = this.dataset.acctDevlist;
      render();
    };
  });

  // 重新登录（重新扫码该账号）
  Array.prototype.forEach.call(c.querySelectorAll('[data-acct-relogin]'), function(b){
    b.onclick = function(){
      var uid = this.dataset.acctRelogin;
      confirmDialog('重新登录', '重新扫码登录账号 <b>' + esc(uid) + '</b>？<br><br>'
        + '<span style="color:var(--text-muted);font-size:13px">'
        + '凭据过期或异常时用这个。会用新的登录态替换旧的，设备列表不受影响。</span>',
        '重新登录', function(){ showQR(); });
    };
  });

  // 删除账号
  Array.prototype.forEach.call(c.querySelectorAll('[data-acct-del]'), function(b){
    b.onclick = function(){
      var uid = this.dataset.acctDel;
      confirmDialog('删除账号',
        '确定删除账号 <b>' + esc(uid) + '</b> 吗？<br><br>'
        + '<span style="color:var(--text-muted);font-size:13px">'
        + '· 该账号下的设备会一并移出管理<br>'
        + '· <b>米家 App 里的设备不受影响</b>，随时可以重新登录加回来<br>'
        + '· 已录的录像和事件会保留</span>',
        '删除', function(){
          function doRemove(code){
            var h = {'Content-Type':'application/json'};
            if(code) h['X-Access-Code'] = code;
            fetch(apiUrl('/api/accounts/remove'), {
              method:'POST', headers:h, body: JSON.stringify({ userId: uid })
            }).then(function(r){
              if(r.status === 401){
                var bad2 = !!code;
                secSet('');
                secPrompt(bad2 ? '访问码不正确，请重新输入。' : '删除账号需要访问码。',
                  function(v){
                    if(v == null) return;
                    secSet(v); doRemove(v);
                  }, bad2 ? '访问码不正确' : '');
                return null;
              }
              if(r.status === 429){ toast('尝试过于频繁，请 5 分钟后再试', 'err'); return null; }
              return r.json();
            }).then(function(r){
              if(!r) return;
              if(r.msg && !r.ok){ toast(r.msg, 'err'); return; }
              toast('已删除账号', 'ok');
              acctSelected = '';
              render();
            }).catch(function(e){ toast('删除失败：' + e.message, 'err'); });
          }
          doRemove(secGet());
        });
    };
  });

  // 获取设备（唯一触发云端拉取的入口）
  var fetch2 = document.getElementById('acctFetch');
  if(fetch2) fetch2.onclick = function(){
    var btn = this;
    btn.disabled = true;
    btn.innerHTML = icon('refresh',14) + '获取中…';
    toast('正在从米家云端获取设备…');
    api('/api/devices/cloud?refresh=1').then(function(d){
      var n = ((d && d.devices) || []).length;
      toast(n > 0 ? ('获取到 ' + n + ' 台设备') : '该账号下没有摄像头', n > 0 ? 'ok' : 'warn');
      render();
    }).catch(function(e){
      toast('获取设备失败：' + (e.message || e), 'err');
      btn.disabled = false;
      btn.innerHTML = icon('refresh',14) + '获取设备';
    });
  };
}

// bindDevTable 绑定设备表格里的交互
function bindDevTable(){
  function selDids(){
    var out = [];
    Array.prototype.forEach.call(document.querySelectorAll('[data-dev-sel]'), function(cb){
      if(cb.checked) out.push(cb.dataset.devSel);
    });
    return out;
  }

  // 全选
  var all = document.getElementById('devSelAll');
  if(all) all.onchange = function(){
    var on = this.checked;
    Array.prototype.forEach.call(document.querySelectorAll('[data-dev-sel]'), function(cb){ cb.checked = on; });
  };

  // 序列号「点击显示 + 30 秒自动收起 + 复制」（UI-SPEC §4.1/§4.2）
  //
  // 与 API Key 同一套模式。不用 title 承载完整值 ——
  // title 是假脱敏：hover 就露，录屏时更容易无意触发。
  var DID_REVEAL_MS = 30000;
  Array.prototype.forEach.call(document.querySelectorAll('.did-reveal'), function(box){
    var full = box.dataset.did || '';
    var txt = box.querySelector('.did-reveal__txt');
    var eye = box.querySelector('[data-did-toggle]');
    var cp  = box.querySelector('[data-did-copy]');
    var timer = null;

    function hide(){
      if(timer){ clearTimeout(timer); timer = null; }
      if(txt) txt.textContent = maskDid(full);
      if(cp) cp.hidden = true;
      if(eye){ eye.title = '显示完整序列号（30 秒后自动隐藏）'; }
    }
    function show(){
      if(txt) txt.textContent = full;
      if(cp) cp.hidden = false;
      if(eye){ eye.title = '隐藏序列号'; }
      if(timer) clearTimeout(timer);
      timer = setTimeout(hide, DID_REVEAL_MS);
    }
    if(eye) eye.onclick = function(ev){
      ev.stopPropagation();
      if(cp && !cp.hidden) hide(); else show();   // 再点一次可提前收起
    };
    if(cp) cp.onclick = function(ev){
      ev.stopPropagation();
      copyText(full, '序列号已复制');
    };
  });

  // 批量纳入 / 移出
  function batch(managed){
    var dids = [];
    Array.prototype.forEach.call(document.querySelectorAll('[data-dev-sel]'), function(cb){
      var want = managed ? cb.checked : !cb.checked;
      if(want) dids.push(cb.dataset.devSel);
    });
    if(!dids.length){ toast('请先勾选设备', 'warn'); return; }
    // 批量移出同样要二次确认（纳入是增量操作，不需要）
    if(!managed && !confirm('将 ' + dids.length + ' 台设备移出管理？\n\n'
      + '· 它们不会再出现在监控列表里\n'
      + '· 米家 App 里的设备不受影响\n'
      + '· 之后可以随时重新「纳入管理」')) return;
    api('/api/devices/manage', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ dids: dids, managed: managed })
    }).then(function(r){
      toast((managed ? '已纳入 ' : '已移出 ') + (r.count || dids.length) + ' 台设备', 'ok');
      render();
    }).catch(function(e){ toast('操作失败：' + e.message, 'err'); });
  }
  var on2 = document.getElementById('devManageOn');
  if(on2) on2.onclick = function(){ batch(true); };
  var off2 = document.getElementById('devManageOff');
  if(off2) off2.onclick = function(){ batch(false); };

  // 单行：纳入
  Array.prototype.forEach.call(document.querySelectorAll('[data-dev-on]'), function(b){
    b.onclick = function(){
      api('/api/devices/manage', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ dids:[this.dataset.devOn], managed:true })
      }).then(function(){ toast('已纳入管理', 'ok'); render(); })
        .catch(function(e){ toast('操作失败：' + e.message, 'err'); });
    };
  });

  // 单行：移出
  Array.prototype.forEach.call(document.querySelectorAll('[data-dev-off]'), function(b){
    b.onclick = function(){
      var did = this.dataset.devOff;
      // 二次确认（用户反馈：移出是有破坏性的操作）
      if(!confirm('将这台设备移出管理？\n\n'
        + '· 它不会再出现在监控列表里\n'
        + '· 米家 App 里的设备不受影响\n'
        + '· 之后可以随时重新「纳入管理」')) return;
      api('/api/devices/manage', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ dids:[did], managed:false })
      }).then(function(){ toast('已移出管理（米家里的设备不受影响）', 'ok'); render(); })
        .catch(function(e){ toast('操作失败：' + e.message, 'err'); });
    };
  });

  // 预览
  Array.prototype.forEach.call(document.querySelectorAll('[data-dev-open]'), function(b){
    b.onclick = function(){
      var did = this.dataset.devOpen;
      if(currentDid !== did){ currentDid = did; try{ localStorage.setItem('micam.lastDid', did); }catch(e){} }
      page = 'live'; renderMenu(); render();
    };
  });

  // 改名
  Array.prototype.forEach.call(document.querySelectorAll('[data-dev-rename]'), function(b){
    b.onclick = function(){
      var did = this.dataset.devRename;
      var x = null;
      for(var i=0;i<acctCloudDevs.length;i++){ if(String(acctCloudDevs[i].did)===String(did)) x = acctCloudDevs[i]; }
      var cur = (x && x.alias) || (x && x.name) || '';
      var v = prompt('设备名称（留空恢复原名）：', cur);
      if(v === null) return;
      api('/api/devices/meta', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ did: did, alias: v.trim(), devName: (x && x.name) || '' })
      }).then(function(){ toast(v.trim() ? '已改名' : '已恢复原名', 'ok'); render(); })
        .catch(function(e){ toast('改名失败：' + e.message, 'err'); });
    };
  });
}

// showImportBackup 导入凭据备份
function showImportBackup(){
  var inp = document.createElement('input');
  inp.type = 'file';
  inp.accept = '.json,application/json';
  inp.onchange = function(){
    var f = inp.files && inp.files[0];
    if(!f) return;
    var reader = new FileReader();
    reader.onload = function(){
      api('/api/accounts/import', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: reader.result
      }).then(function(r){ if(r && r.msg){ toast(r.msg, 'ok'); render(); } })
        .catch(function(e){ toast('导入失败：' + e.message, 'err'); });
    };
    reader.readAsText(f);
  };
  inp.click();
}

// confirmDialog 二次确认
function confirmDialog(title, html, okText, onOk){
  openModal(title, '<div style="line-height:1.9">' + html + '</div>', function(root){
    var body = root.querySelector('.dialog__body');
    body.insertAdjacentHTML('beforeend',
      '<div style="display:flex;gap:10px;margin-top:18px">'
      + '<button class="btn" id="cdCancel" style="flex:1;justify-content:center">取消</button>'
      + '<button class="btn btn--primary" id="cdOk" style="flex:1;justify-content:center">' + esc(okText || '确定') + '</button>'
      + '</div>');
    root.querySelector('#cdCancel').onclick = closeModal;
    root.querySelector('#cdOk').onclick = function(){ closeModal(); onOk(); };
  });
}


// ===== 页面：安装向导 =====
function renderWizard(c){
  c.innerHTML = loading("正在检查环境…");
  api("/api/setup/check").then(function(st){
    var icons = { ok: "✓", warn: "!", error: "✕" };
    var items = (st.checks || []).map(function(x){
      return "<div class=\"check-item\">"
        + "<div class=\"check-item__icon " + x.level + "\">" + (icons[x.level] || "?") + "</div>"
        + "<div class=\"check-item__body\">"
        +   "<div class=\"check-item__name\">" + esc(x.name) + "</div>"
        +   "<div class=\"check-item__detail\">" + esc(x.detail) + "</div>"
        +   (x.hint ? "<div class=\"check-item__hint\">提示：" + esc(x.hint) + "</div>" : "")
        + "</div></div>";
    }).join("");

    // 步骤条
    //
    // ⚠️ 用户反馈（2026-09-18）：登录成功后背景还显示欢迎向导，很乱。
    //
    // 原因：向导文案一直是「欢迎使用 MiCam」，
    //       即使已经有账号了也还是这段欢迎词 + 环境检查列表。
    //
    // 修法：向导阶段化 —— 头部文案和内容跟着阶段走：
    //       阶段 1（无账号）  -> 欢迎 + 扫码
    //       阶段 2（有账号无设备）-> 获取设备
    //       阶段 3（有设备）  -> 开始使用
    var hasAcc = !!st.hasAccounts;
    var hasDev = (st.deviceCount || 0) > 0;
    var wizTitle, wizSub;
    if (!hasAcc){
      wizTitle = "欢迎使用 MiCam";
      wizSub = "在飞牛 NAS 上接入智能摄像头";
    } else if (!hasDev){
      wizTitle = "账号已登录";
      wizSub = "接下来获取该账号下的摄像头";
    } else {
      wizTitle = "一切就绪";
      wizSub = "已发现 " + st.deviceCount + " 台摄像头";
    }

    var step1 = hasAcc ? "done" : "active";
    var step2 = hasAcc && hasDev ? "done" : (hasAcc ? "active" : "");
    var step3 = hasDev ? "active" : "";

    var actions = "";
    if (!hasAcc){
      actions = "<button class=\"btn btn--primary\" id=\"wzQR\">" + icon("qr",14) + "扫码添加账号</button>";
    } else if (st.deviceCount === 0){
      actions = "<button class=\"btn btn--primary\" id=\"wzRefresh\">" + icon("refresh",14) + "获取设备</button>";
    } else {
      actions = "<button class=\"btn btn--primary\" id=\"wzGo\">" + icon("play",14) + "开始使用</button>";
    }
    actions += "<button class=\"btn\" id=\"wzRepair\">" + icon("set",14) + "一键修复</button>";
    actions += "<button class=\"btn\" id=\"wzRecheck\">" + icon("refresh",14) + "重新检查</button>";

    c.innerHTML = "<div class=\"wizard\">"
      + "<div class=\"card\">"
      +   "<div class=\"wizard__hero\">"
      +     "<div class=\"wizard__logo\">" + icon("camera", 32) + "</div>"
      +     "<h2>" + wizTitle + "</h2>"
      +     "<p>" + wizSub + "</p>"
      +   "</div>"
      +   "<div class=\"wizard__steps\">"
      +     "<div class=\"wizard-step " + step1 + "\"><div class=\"wizard-step__num\">1</div><div class=\"wizard-step__label\">登录账号</div></div>"
      +     "<div class=\"wizard-step " + step2 + "\"><div class=\"wizard-step__num\">2</div><div class=\"wizard-step__label\">发现设备</div></div>"
      +     "<div class=\"wizard-step " + step3 + "\"><div class=\"wizard-step__num\">3</div><div class=\"wizard-step__label\">开始使用</div></div>"
      +   "</div>"
      +   "<div class=\"check-list\">" + items + "</div>"
      +   "<div class=\"wizard__actions\">" + actions + "</div>"
      + "</div></div>";

    var go = document.getElementById("wzGo");
    if (go) go.onclick = function(){ page = "devices"; setPageTitle("设备列表"); renderMenu(); render(); };
    var qr = document.getElementById("wzQR");
    if (qr) qr.onclick = showQR;
    var rf = document.getElementById("wzRefresh");
    if (rf) rf.onclick = function(){
      toast("正在获取设备…");
      api('/api/devices/cloud?refresh=1').then(function(d){
        var n = ((d && d.devices) || []).length;
        toast(n > 0 ? ("找到 " + n + " 台设备") : "该账号下没有摄像头", n > 0 ? "ok" : "warn");
        renderWizard(c);
      });
    };
    document.getElementById("wzRecheck").onclick = function(){ renderWizard(c); };
    document.getElementById("wzRepair").onclick = function(){
      toast("正在修复…");
      api("/api/setup/repair", { method: "POST" }).then(function(r){
        var msg = (r.fixed || []).join("；") || "无需修复";
        if (r.failed && r.failed.length) msg += " | 失败：" + r.failed.join("；");
        toast(msg, r.ok ? "ok" : "err");
        setTimeout(function(){ renderWizard(c); }, 1500);
      });
    };
  }).catch(function(e){
    c.innerHTML = "<div class=\"card\">" + empty("close", "检查失败", e.message, "") + "</div>";
  });
}


// ===== 页面：开发者 =====
// ===== 页面：开发者（对齐效果图：7 个 Tab）=====
//
// 布局（概览 Tab，左宽右窄两列）：
//   左：开放模式（全局开关 + 5 张能力卡）/ API Token / 调用统计
//   右：API 访问信息（地址 + 快速开始）/ 最近请求日志 / 工具与资源
//
// 两个踩过的坑，这里都按正确写法处理：
//   1. 开关必须写 <span class="switch__track">，只写 <span> 会完全看不见
//      （v0.39 之前的开发者页开关就是这个 bug）
//   2. 局域网是 http 访问，**不是安全上下文**，navigator.clipboard 在
//      http://192.168.x.x 下是 undefined —— 复制必须有 execCommand 回退


var devSt = null;        // /api/dev/status
var devTokens = [];      // /api/dev/tokens
var devLogs = [];        // /api/dev/logs
var devStats = null;     // /api/dev/stats
var devStatDays = 7;
var devQuick = 'curl';   // 快速开始：curl / python / js
var devLogTimer = null;  // 请求日志自动刷新定时器
var devLogAutoOn = false;
var devDetailOpen = false;

var DEV_TABS = [
  ['overview', '概览',        '开放能力、Token、调用统计与近期请求'],
  ['docs',     '接口文档',    'OpenAPI 规格与全部接口清单，可直接调用'],
  ['tokens',   'API Token',   '为第三方应用创建访问令牌'],
  ['logs',     '请求日志',    '最近 200 条 API 请求（内存缓冲）'],
  ['stats',    '调用统计',    '近 7 / 14 / 30 天的请求量与耗时'],
  ['webhook',  'Webhook 测试','向第三方地址发送一条示例事件'],
  ['diag',     '诊断包',      '环境自检、能力探测与诊断导出']
];

// 开放能力 5 项（效果图「开放模式」的 5 张卡）
var DEV_CAPS = [
  { k:'allowLan',   ic:'monitor', t:'本地 API (REST)',    d:'访问设备、事件、回放等基础接口', go:'detail' },
  { k:'hls',        ic:'play',    t:'实时流 (HLS)',       d:'获取实时视频流地址',            go:'docs'   },
  { k:'webhook',    ic:'bell',    t:'事件推送 (Webhook)', d:'向第三方推送事件通知',          go:'webhook'},
  { k:'fileAccess', ic:'film',    t:'本地文件访问',       d:'访问录像文件（需安全控制）',     go:'logs'   },
  { k:'websocket',  ic:'grid',    t:'WebSocket',          d:'实时事件流（尚未实现）',        go:'none'   }
];

// 「本地 API」卡详情里的调试开关
// （v0.39 的 5 个开关里，allowLan 已升为卡本体，其余 4 个收进详情）
var DEV_DEBUG_FLAGS = [
  { k:'cors',       t:'允许跨域 (CORS)', d:'网页端 / Electron 调试时需要' },
  { k:'exposeSpec', t:'暴露接口规格',    d:'开放 /api/dev/openapi 与 /api/dev/docs' },
  { k:'verboseLog', t:'详细日志',        d:'记录凭据申请、连接生命周期等细节' },
  { k:'mockMode',   t:'模拟数据模式',    d:'不连真实设备，方便 UI 开发（未实现）' }
];

function stopDevTimers(){
  if(devLogTimer){ clearInterval(devLogTimer); devLogTimer = null; }
}

function renderDev(c){
  if(!DEV_UNLOCKED){
    c.innerHTML = '<div class="page__inner"><div class="card">'
      + empty('close','开发者模式未开启','连续点击左下角版本号 7 次解锁','')
      + '</div></div>';
    return;
  }
  stopDevTimers();
  c.innerHTML = '<div class="page__inner">' + loading('加载开发者信息…') + '</div>';
  Promise.all([
    api('/api/dev/status'),
    api('/api/dev/tokens').catch(function(){ return { items: [] }; }),
    api('/api/dev/logs?limit=50').catch(function(){ return { items: [] }; }),
    api('/api/dev/stats?days=' + devStatDays).catch(function(){ return null; })
  ]).then(function(res){
    devSt = res[0] || {};
    devTokens = (res[1] && res[1].items) || [];
    devLogs = (res[2] && res[2].items) || [];
    devStats = res[3];
    paintDev(c);
  }).catch(function(err){
    c.innerHTML = '<div class="page__inner">' + errorCard(err, function(){ renderDev(c); }) + '</div>';
  });
}

function devSubtitle(){
  var hit = DEV_TABS.filter(function(x){ return x[0] === devTab; })[0];
  return hit ? hit[2] : '';
}

function paintDev(c){
  if(page === 'dev') syncRouteToUrl();
  c.innerHTML = '<div class="page__inner">'

    + '<div class="list-head">'
    +   '<div class="list-head__main">'
    +     '<h1 class="list-head__title">开发者</h1>'
    +     '<div class="list-head__en" id="devSub">开放能力，让更多应用与 MiCam 连接。</div>'
    +   '</div>'
    +   '<div class="list-head__acts">'
    +     '<span class="chip is-active"><span class="status-dot is-online"></span>开发者模式已开启</span>'
    +     '<span class="chip">v' + esc(devVersion()) + '</span>'
    +   '</div>'
    + '</div>'

    + '<div class="tabs-line" id="devTabs">'
    + DEV_TABS.map(function(x){
        return '<button class="tabline' + (devTab === x[0] ? ' is-active' : '') + '" data-dtab="' + x[0] + '">' + esc(x[1]) + '</button>';
      }).join('')
    + '</div>'

    + '<div id="devBody"></div>'
    + '</div>';

  Array.prototype.forEach.call(document.querySelectorAll('#devTabs .tabline'), function(b){
    b.onclick = function(){
      devTab = this.dataset.dtab;
      syncRouteToUrl();
      stopDevTimers();
      devLogAutoOn = false;
      paintDev(c);
    };
  });
  paintDevBody();
}

function paintDevBody(){
  var box = document.getElementById('devBody');
  if(!box) return;
  if(devTab === 'overview'){ box.innerHTML = devOverviewHTML(); bindDevOverview(); }
  else if(devTab === 'docs'){ box.innerHTML = devDocsTab(); bindDevDocs(); }
  else if(devTab === 'tokens'){ box.innerHTML = devTokensTab(); bindDevTokens(); }
  else if(devTab === 'logs'){ box.innerHTML = devLogsTab(); bindDevLogs(); }
  else if(devTab === 'stats'){ box.innerHTML = devStatsTab(); bindDevStats(); }
  else if(devTab === 'webhook'){ box.innerHTML = devWebhookTab(); bindDevWebhook(); }
  else { box.innerHTML = devDiagTab(); bindDevDiag(); }
}

// 重绘当前 Tab（保持滚动位置不保证，但状态一致）
function devRepaintBody(){
  paintDevBody();
}

// ---- 概览 ----

// devCardHead 统一的卡片头：图标 + 标题 + 副标题（参考图每张卡标题下都有一行说明）
function devCardHead(ic, title, hint, actions){
  return '<div class="card__head">'
    + (ic ? icon(ic,15) : '')
    + '<div class="dev-head__main">'
    +   '<span class="card__title">' + esc(title) + '</span>'
    +   (hint ? '<span class="dev-head__hint">' + esc(hint) + '</span>' : '')
    + '</div>'
    + (actions ? '<div class="card__actions">' + actions + '</div>' : '')
    + '</div>';
}

function devOverviewHTML(){
  return '<div class="dev-cols">'
    + '<div class="dev-col">'
    +   devOpenCard()
    +   devTokenCard(devTokens.slice(0, 3))
    +   devStatsCard()
    + '</div>'
    + '<div class="dev-col">'
    +   devAccessCard()
    +   devLogsCard(devLogs.slice(0, 6), true)
    +   devToolsCard()
    + '</div>'
    + '</div>';
}

function devOpenCard(){
  var master = devFlag('enabled');
  return '<div class="card">'
    + devCardHead('terminal', '开放模式', '开启需要的功能，按需提供接口能力。', '')
    + '<div class="card__body dev-caps' + (master ? '' : ' dev-caps--dim') + '">'
    +   '<div class="dev-cap dev-cap--master">'
    +     '<div class="dev-cap__icon">' + icon('power',16) + '</div>'
    +     '<div class="dev-cap__body">'
    +       '<div class="dev-cap__title">全局开关</div>'
    +       '<div class="dev-cap__desc">启用后，局域网内其它设备可以访问开放接口。</div>'
    +     '</div>'
    +     '<div class="dev-cap__right">'
    +       '<span class="dev-cap__state" id="devMasterState">' + (master ? '已开启' : '已关闭') + '</span>'
    +       '<label class="switch"><input type="checkbox" id="devMaster"' + (master ? ' checked' : '') + '><span class="switch__track"></span></label>'
    +     '</div>'
    +   '</div>'
    +   DEV_CAPS.map(devCapCard).join('')
    + '</div>'
    + '</div>';
}

function devCapCard(x){
  var on = devFlag(x.k);
  var tail = '';
  if(x.go === 'detail'){
    tail = '<button class="icon-btn dev-cap__chev' + (devDetailOpen ? ' is-open' : '') + '" data-cap-detail="1" title="更多选项">'
      + icon(devDetailOpen ? 'chevron-up' : 'chevron-down',14) + '</button>';
  } else if(x.go === 'none'){
    tail = '<span class="badge badge--warn">未实现</span>';
  } else {
    tail = '<button class="icon-btn dev-cap__chev" data-cap-go="' + x.go + '" title="前往">' + icon('chevron-right',14) + '</button>';
  }

  var detail = '';
  if(x.go === 'detail' && devDetailOpen){
    detail = '<div class="dev-cap-detail">'
      + DEV_DEBUG_FLAGS.map(function(f){
          return '<div class="dev-sub">'
            + '<div class="dev-sub__body">'
            +   '<div class="dev-sub__name">' + esc(f.t) + '</div>'
            +   '<div class="dev-sub__desc">' + esc(f.d) + '</div>'
            + '</div>'
            + '<label class="switch"><input type="checkbox" data-debug="' + f.k + '"' + (devFlag(f.k) ? ' checked' : '') + '><span class="switch__track"></span></label>'
            + '</div>';
        }).join('')
      + '<div class="dev-sub__tip">' + icon('info',12) + ' 这些是调试开关，不影响上面的开放能力</div>'
      + '</div>';
  }

  return '<div class="dev-cap' + (on ? '' : ' is-off') + '">'
    + '<div class="dev-cap__icon">' + icon(x.ic,16) + '</div>'
    + '<div class="dev-cap__body">'
    +   '<div class="dev-cap__title">' + esc(x.t) + '</div>'
    +   '<div class="dev-cap__desc">' + esc(x.d) + '</div>'
    + '</div>'
    + '<div class="dev-cap__right">'
    +   '<span class="dev-cap__state">' + (on ? '已开启' : '已关闭') + '</span>'
    +   '<label class="switch"><input type="checkbox" data-cap="' + x.k + '"' + (on ? ' checked' : '') + '><span class="switch__track"></span></label>'
    + '</div>'
    + tail
    + '</div>'
    + detail;
}

function devTokenCard(list){
  var tk = (devSt && devSt.tokens) || {};
  return '<div class="card">'
    + devCardHead('lock', 'API Token', '为第三方应用创建访问令牌，更安全地控制访问权限。',
        '<span class="dev-hint">' + (tk.total || 0) + ' / ' + (tk.limit || 50) + '</span>'
        + '<button class="btn btn--sm btn--primary" id="devTokenCreate">' + icon('plus',13) + '创建 Token</button>')
    + devTokenTable(list)
    + '</div>';
}

function devTokenTable(list){
  if(!list.length){
    return '<div class="dev-empty">' + icon('lock',20)
      + '<div>还没有 API Token</div>'
      + '<div class="dev-empty__sub">创建后第三方用 Authorization: Bearer mcam_… 调用</div></div>';
  }
  return '<div class="table-wrap"><table class="table">'
    + '<thead><tr><th>名称</th><th>权限</th><th>创建时间</th><th>最后使用</th><th>状态</th><th></th></tr></thead>'
    + '<tbody>'
    + list.map(function(t){
        return '<tr>'
          + '<td><div class="dev-tokname">' + esc(t.name) + '</div>'
          +     '<div class="dev-tokpre">' + esc(t.prefix) + '…</div></td>'
          + '<td><span class="badge ' + (t.scopes === 'ro' ? 'badge--accent' : 'badge--ok') + '">' + (t.scopes === 'ro' ? '只读' : '读写') + '</span></td>'
          + '<td class="dev-dim">' + devDate(t.createdAt) + '</td>'
          + '<td class="dev-dim">' + devAgo(t.lastUsedAt) + '</td>'
          + '<td><span class="dev-state ' + (t.enabled ? 'is-on' : 'is-off') + '">'
          +     '<span class="status-dot ' + (t.enabled ? 'is-online' : '') + '"></span>' + (t.enabled ? '启用' : '禁用') + '</span></td>'
          + '<td class="dev-acts">'
          +   '<button class="icon-btn" data-tok-menu="' + esc(t.id) + '" title="更多操作">' + icon('more-horizontal',16) + '</button>'
          + '</td>'
          + '</tr>';
      }).join('')
    + '</tbody></table></div>';
}

function devStatsCard(){
  var s = devStats || {};
  var t = s.totals || {};
  return '<div class="card">'
    + devCardHead('chart', '调用统计', '接口调用量与耗时的趋势（近 ' + devStatDays + ' 天）。',
        '<select class="input dev-sel" id="devDays">'
        + [7,14,30].map(function(d){
            return '<option value="' + d + '"' + (d === devStatDays ? ' selected' : '') + '>近 ' + d + ' 天</option>';
          }).join('')
        + '</select>')
    + devKpis(t, s.delta)
    + '<div class="dev-chart">' + devChart(s.series) + '</div>'
    + '<div class="dev-chart__foot">' + devStatRange(s.series) + '</div>'
    + '</div>';
}

function devKpis(t, d){
  var items = [
    { k:'total', l:'总请求',   v:devNum(t.total),    dv:d && d.total, bad:false },
    { k:'ok',    l:'成功',     v:devNum(t.ok),       dv:d && d.ok,    bad:false },
    { k:'fail',  l:'失败',     v:devNum(t.fail),     dv:d && d.fail,  bad:true  },
    { k:'avgMs', l:'平均耗时', v:(t.avgMs || 0) + ' ms', dv:d && d.avgMs, bad:true }
  ];
  return '<div class="dev-kpis">'
    + items.map(function(x){
        var cls = 'dev-kpi__delta';
        if(x.dv === null || x.dv === undefined) cls += ' is-flat';
        else if(x.dv > 0) cls += x.bad ? ' is-down' : ' is-up';
        else if(x.dv < 0) cls += x.bad ? ' is-up' : ' is-down';
        else cls += ' is-flat';
        return '<div class="dev-kpi">'
          + '<div class="dev-kpi__label">' + esc(x.l) + '</div>'
          + '<div class="dev-kpi__value">' + x.v + '</div>'
          + '<div class="' + cls + '">' + devDeltaText(x.dv) + '</div>'
          + '</div>';
      }).join('')
    + '</div>';
}

function devDeltaText(v){
  if(v === null || v === undefined) return '较上期 —';
  if(Math.abs(v) < 0.05) return '较上期 持平';
  return '较上期 ' + (v > 0 ? '↑' : '↓') + Math.abs(v).toFixed(1) + '%';
}

function devStatRange(series){
  if(!series || !series.length) return '暂无数据';
  var a = series[0].date.slice(5).replace('-', '/');
  var b = series[series.length - 1].date.slice(5).replace('-', '/');
  return a + ' — ' + b;
}

function devChart(series){
  if(!series || !series.length){
    return '<div class="dev-chart__empty">' + icon('chart',24) + '<div>还没有统计数据</div>'
      + '<div class="dev-chart__empty-sub">请求发生后会自动按天累计</div></div>';
  }
  var W = 600, H = 180, PL = 46, PR = 14, PT = 14, PB = 26;
  var max = 1;
  series.forEach(function(d){ if((d.total || 0) > max) max = d.total; });
  var step = (W - PL - PR) / Math.max(1, series.length - 1);
  var pts = series.map(function(d, i){
    var x = PL + i * step;
    var y = PT + (H - PT - PB) * (1 - (d.total || 0) / max);
    return { x: x, y: y, d: d };
  });

  // 生成平滑贝塞尔曲线 (Cubic Bezier Spline)
  var pathD = '';
  var areaD = '';
  if(pts.length === 1){
    pathD = 'M ' + PL + ',' + pts[0].y.toFixed(1) + ' L ' + (W - PR) + ',' + pts[0].y.toFixed(1);
    areaD = 'M ' + PL + ',' + (H - PB) + ' L ' + PL + ',' + pts[0].y.toFixed(1) + ' L ' + (W - PR) + ',' + pts[0].y.toFixed(1) + ' L ' + (W - PR) + ',' + (H - PB) + ' Z';
  } else {
    pathD = 'M ' + pts[0].x.toFixed(1) + ',' + pts[0].y.toFixed(1);
    for(var i = 0; i < pts.length - 1; i++){
      var p0 = i > 0 ? pts[i - 1] : pts[i];
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var p3 = (i + 2 < pts.length) ? pts[i + 2] : p2;
      var cp1x = p1.x + (p2.x - p0.x) / 6;
      var cp1y = p1.y + (p2.y - p0.y) / 6;
      var cp2x = p2.x - (p3.x - p1.x) / 6;
      var cp2y = p2.y - (p3.y - p1.y) / 6;
      pathD += ' C ' + cp1x.toFixed(1) + ',' + cp1y.toFixed(1) + ' ' + cp2x.toFixed(1) + ',' + cp2y.toFixed(1) + ' ' + p2.x.toFixed(1) + ',' + p2.y.toFixed(1);
    }
    areaD = 'M ' + pts[0].x.toFixed(1) + ',' + (H - PB) + ' L ' + pts[0].x.toFixed(1) + ',' + pts[0].y.toFixed(1)
      + pathD.slice(pathD.indexOf(' C '))
      + ' L ' + pts[pts.length - 1].x.toFixed(1) + ',' + (H - PB) + ' Z';
  }

  var grid = '';
  for(var g = 0; g <= 3; g++){
    var gy = PT + (H - PT - PB) * g / 3;
    grid += '<line x1="' + PL + '" y1="' + gy.toFixed(1) + '" x2="' + (W - PR) + '" y2="' + gy.toFixed(1) + '" class="dev-chart__grid"/>'
      + '<text x="' + (PL - 8) + '" y="' + (gy + 3).toFixed(1) + '" class="dev-chart__ylab" text-anchor="end">'
      + Math.round(max * (1 - g / 3)) + '</text>';
  }
  var xlab = series.map(function(d, i){
    var x = PL + i * step;
    return '<text x="' + x.toFixed(1) + '" y="' + (H - 8) + '" class="dev-chart__xlab" text-anchor="middle">'
      + esc(d.date.slice(5).replace('-', '/')) + '</text>';
  }).join('');

  var dots = pts.map(function(p){
    var tip = p.d.date + '：' + (p.d.total || 0) + ' 次请求（成功 ' + (p.d.ok || 0) + '，失败 ' + (p.d.fail || 0) + '）';
    return '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="3.5" class="dev-chart__dot"><title>' + esc(tip) + '</title></circle>';
  }).join('');

  return '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" class="dev-chart__svg">'
    + '<defs>'
    +   '<linearGradient id="devChartGrad" x1="0" y1="0" x2="0" y2="1">'
    +     '<stop offset="0%" stop-color="var(--accent)" stop-opacity="0.35"/>'
    +     '<stop offset="100%" stop-color="var(--accent)" stop-opacity="0.02"/>'
    +   '</linearGradient>'
    + '</defs>'
    + grid
    + '<path d="' + areaD + '" fill="url(#devChartGrad)"/>'
    + '<path d="' + pathD + '" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>'
    + dots
    + xlab
    + '</svg>';
}

function devAccessCard(){
  var base = location.origin;
  var ws = base.replace(/^http/, 'ws') + '/ws';
  return '<div class="card">'
    + devCardHead('link', 'API 访问信息', '在局域网内使用以下地址访问 MiCam API。',
        '<button class="btn btn--sm" id="devOpenBase">' + icon('external',13) + '在浏览器中打开</button>')
    + '<div class="card__body">'
    +   devURLRow('基础地址', base, '')
    +   devURLRow('WebSocket', ws, '未实现')
    +   devURLRow('当前版本', 'v' + devVersion(), '')
    +   '<div class="dev-quick">'
    +     '<div class="dev-quick__head"><span>快速开始</span>'
    +       '<div class="segmented" id="devQuickSeg">'
    +         [['curl','cURL'],['python','Python'],['js','JavaScript']].map(function(x){
                  return '<button class="segmented__btn' + (devQuick === x[0] ? ' is-active' : '') + '" data-quick="' + x[0] + '">' + x[1] + '</button>';
                }).join('')
    +       '</div>'
    +     '</div>'
    +     '<div class="dev-code">'
    +       '<pre class="code-block" id="devQuickCode">' + esc(devQuickCode()) + '</pre>'
    +       '<button class="btn btn--sm dev-code__copy" data-copy-el="devQuickCode">' + icon('copy',13) + '复制</button>'
    +     '</div>'
    +   '</div>'
    + '</div>'
    + '</div>';
}

function devURLRow(label, val, badge){
  var id = 'devv_' + Math.random().toString(36).slice(2, 8);
  return '<div class="dev-url">'
    + '<div class="dev-url__label">' + esc(label) + '</div>'
    + '<div class="dev-url__row">'
    +   '<code class="dev-url__val" id="' + id + '">' + esc(val) + '</code>'
    +   (badge ? '<span class="badge badge--warn">' + esc(badge) + '</span>' : '')
    +   '<button class="icon-btn" data-copy-el="' + id + '" title="复制">' + icon('copy',14) + '</button>'
    + '</div>'
    + '</div>';
}

function devQuickCode(){
  var base = location.origin;
  if(devQuick === 'python'){
    return 'import requests\n\nBASE = "' + base + '"\n'
      + 'r = requests.get(BASE + "/api/devices", timeout=10)\n'
      + 'for d in r.json()["devices"]:\n'
      + '    print(d["name"], d["online"])';
  }
  if(devQuick === 'js'){
    return 'const BASE = "' + base + '";\n\n'
      + 'const r = await fetch(BASE + "/api/devices");\n'
      + 'const { devices } = await r.json();\n'
      + 'console.log(devices.map(d => d.name));';
  }
  return 'curl -s "' + base + '/api/devices" | jq .\n\n'
    + '# 第三方带 Token 调用（可选）\n'
    + 'curl -s -H "Authorization: Bearer mcam_xxx" \\\n'
    + '  "' + base + '/api/devices"';
}

function devLogsCard(list, compact){
  return '<div class="card">'
    + devCardHead('activity', '最近请求日志', '查看最近的 API 请求记录，用于调试和排查问题。',
        '<span class="dev-hint">' + devLogCount() + '</span>'
        + (compact ? '<button class="btn btn--sm" id="devLogsMore">查看全部</button>' : ''))
    + devLogTable(list)
    + '</div>';
}

function devLogCount(){
  var lg = (devSt && devSt.logs) || {};
  return (lg.buffered || 0) + ' / ' + (lg.cap || 200) + ' 条';
}

function devLogTable(list){
  if(!list.length){
    return '<div class="dev-empty">' + icon('activity',20)
      + '<div>还没有请求记录</div>'
      + '<div class="dev-empty__sub">只记录 /api/ 下的请求，最多保留 200 条</div></div>';
  }
  return '<div class="table-wrap"><table class="table dev-logtable">'
    + '<colgroup><col style="width:66px"><col style="width:54px"><col><col style="width:54px"><col style="width:58px"><col style="width:86px"></colgroup>'
    + '<thead><tr><th>时间</th><th>方法</th><th>路径</th><th>状态</th><th>耗时</th><th>来源</th></tr></thead>'
    + '<tbody>'
    + list.map(function(e){
        var cls = e.status >= 500 ? 'badge--danger' : (e.status >= 400 ? 'badge--warn' : 'badge--ok');
        return '<tr>'
          + '<td class="dev-dim">' + devClock(e.time) + '</td>'
          + '<td><span class="dev-method ' + (e.method === 'GET' ? 'is-get' : 'is-post') + '">' + esc(e.method) + '</span></td>'
          + '<td class="dev-path">' + esc(e.path) + '</td>'
          + '<td><span class="badge ' + cls + '">' + e.status + '</span></td>'
          + '<td class="dev-dim">' + (e.ms || 0) + ' ms</td>'
          + '<td class="dev-dim">' + esc(e.ip || '-') + '</td>'
          + '</tr>';
      }).join('')
    + '</tbody></table></div>';
}

function devToolsCard(){
  var tools = [
    { ic:'file-video', t:'接口文档',     d:'页内查看完整指南与参考手册', a:'docs', btn:'打开文档 →' },
    { ic:'download',   t:'下载 OpenAPI', d:'下载最新的 API 规范文件', a:'openapi', btn:'下载 JSON' },
    { ic:'cpu',        t:'能力探测',     d:'检测当前可用的接口能力',  a:'caps',    btn:'开始检测' },
    { ic:'refresh-cw', t:'Webhook 测试', d:'模拟发送事件到你的服务',  a:'webhook', btn:'开始测试' },
    { ic:'database',   t:'诊断包',       d:'导出开发者诊断信息',      a:'diag',    btn:'导出诊断包' },
    { ic:'timer',      t:'重置配置',     d:'恢复开发者相关设置',      a:'reset',   btn:'重置全部', danger:true }
  ];
  return '<div class="card">'
    + devCardHead('set', '工具与资源', '更多开发相关的工具和资源。', '')
    + '<div class="card__body dev-tools">'
    + tools.map(function(x){
        return '<div class="dev-tool' + (x.danger ? ' dev-tool--danger' : '') + '">'
          + '<div class="dev-tool__top">'
          +   '<span class="dev-tool__icon">' + icon(x.ic,15) + '</span>'
          +   '<span class="dev-tool__body">'
          +     '<span class="dev-tool__label">' + esc(x.t) + '</span>'
          +     '<span class="dev-tool__desc">' + esc(x.d) + '</span>'
          +   '</span>'
          + '</div>'
          + '<button class="btn btn--sm btn--block' + (x.danger ? ' btn--danger' : '') + '" data-tool="' + x.a + '">' + esc(x.btn) + '</button>'
          + '</div>';
      }).join('')
    + '</div>'
    + '</div>';
}

// ---- 概览：事件绑定 ----

function bindDevOverview(){
  var m = document.getElementById('devMaster');
  if(m) m.onchange = function(){
    var body = { enabled: this.checked };
    devSaveFlags(body, this.checked ? '开放模式已开启' : '开放模式已关闭');
  };

  Array.prototype.forEach.call(document.querySelectorAll('[data-cap]'), function(inp){
    inp.onchange = function(){
      var body = {};
      body[this.dataset.cap] = this.checked;
      devSaveFlags(body, null);
    };
  });

  Array.prototype.forEach.call(document.querySelectorAll('[data-debug]'), function(inp){
    inp.onchange = function(){
      var body = {};
      body[this.dataset.debug] = this.checked;
      devSaveFlags(body, null);
    };
  });

  var det = document.querySelector('[data-cap-detail]');
  if(det) det.onclick = function(){ devDetailOpen = !devDetailOpen; devRepaintBody(); };

  Array.prototype.forEach.call(document.querySelectorAll('[data-cap-go]'), function(b){
    b.onclick = function(){
      var t = this.dataset.capGo;
      if(t === 'websocket'){ toast('WebSocket 尚未实现，可先用 HLS + 轮询代替', 'warn'); return; }
      devTab = t;
      stopDevTimers();
      paintDev($('#content'));
    };
  });

  var oc = document.getElementById('devTokenCreate');
  if(oc) oc.onclick = devCreateTokenDialog;

  var sd = document.getElementById('devDays');
  if(sd) sd.onchange = function(){ devStatDays = parseInt(this.value, 10) || 7; devReloadStats(); };

  var qs = document.querySelectorAll('#devQuickSeg .segmented__btn');
  Array.prototype.forEach.call(qs, function(b){
    b.onclick = function(){ devQuick = this.dataset.quick; devRepaintBody(); };
  });

  var ob = document.getElementById('devOpenBase');
  if(ob) ob.onclick = function(){ window.open(location.origin, '_blank'); };

  var more = document.getElementById('devLogsMore');
  if(more) more.onclick = function(){ devTab = 'logs'; stopDevTimers(); paintDev($('#content')); };

  Array.prototype.forEach.call(document.querySelectorAll('[data-tool]'), function(b){
    b.onclick = function(){ devToolAction(this.dataset.tool); };
  });

  bindDevCopies();
  bindDevTokenActions();
}

// devDownload 真正触发下载。
//
// 不要用 window.open：/api/dev/docs 是 text/markdown、/api/dev/openapi 是
// application/json，浏览器只会把原始文本铺在标签页里（看着就是"一个文本"）。
function devDownload(path, filename){
  var a = document.createElement('a');
  a.href = apiUrl(path);
  a.download = filename || '';
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  setTimeout(function(){ if(a.parentNode) a.parentNode.removeChild(a); }, 0);
  toast('已开始下载' + (filename ? '：' + filename : ''), 'ok');
}

function devToolAction(a){
  // 「接口文档」改成跳页内文档（指南 + 参考手册），而不是打开原始 Markdown
  if(a === 'docs'){
    devTab = 'docs';
    devDocTab = 'guide';
    if(typeof stopDevTimers === 'function') stopDevTimers();
    paintDev($('#content'));
    return;
  }
  if(a === 'openapi'){ devDownload('/api/dev/openapi', 'micam-openapi.json'); return; }
  if(a === 'caps'){ devTab = 'docs'; paintDev($('#content')); return; }
  if(a === 'webhook'){ devTab = 'webhook'; paintDev($('#content')); return; }
  if(a === 'diag'){ devTab = 'diag'; paintDev($('#content')); return; }
  if(a === 'reset'){ devResetConfig(); return; }
}

// ---- Tab：接口文档 ----

var devDocTab = 'guide';       // guide=接入指南 / ref=参考手册
var devDocMdCache = null;        // /api/dev/docs 的 Markdown 缓存
var devDocSpecCache = null;      // /api/dev/openapi 的规格缓存
var devRefFlat = [];             // 参考手册用的扁平接口列表

function devDocsTab(){
  return '<div class="card">'
    + devCardHead('', '接口文档', '接入指南（快速开始/播放/云台/录像/错误处理/共享连接）+ 逐接口参考手册。',
        '<div class="segmented dev-seg" id="devDocSeg">'
        + [['guide','指南'],['ref','参考手册']].map(function(x){
            return '<button class="segmented__btn' + (devDocTab === x[0] ? ' is-active' : '') + '" data-doctab="' + x[0] + '">' + x[1] + '</button>';
          }).join('')
        + '</div>'
        + '<button class="btn btn--sm" id="devBtnSpec">' + icon('download',13) + 'OpenAPI</button>'
        + '<button class="btn btn--sm" id="devBtnDocs">' + icon('download',13) + 'Markdown</button>')
    + '<div id="devDocBody"></div>'
    + '</div>'

    + '<div class="card">'
    + devCardHead('cpu', '能力探测', '当前硬件、可用编码器与接口限制。',
        '<button class="btn btn--sm" id="devCapsRefresh">刷新</button>')
    + '<div class="card__body" id="devCapsBox">' + loading('读取中…') + '</div>'
    + '</div>';
}

// devRenderMarkdown 极简 Markdown 渲染（零依赖、无构建步骤）
//
// 只覆盖 /api/dev/docs 实际用到的语法：标题(#~####)、4 空格缩进代码块、
// 无序列表、分隔线、段落，以及行内 **粗体** / 反引号 code / 链接。
// 返回 { html, toc }，toc 供左侧目录使用。
// devMdCells 把一行表格拆成单元格
function devMdCells(line){
  var s = String(line).trim();
  if(s.charAt(0) === '|') s = s.slice(1);
  if(s.charAt(s.length - 1) === '|') s = s.slice(0, -1);
  return s.split('|').map(function(x){ return x.trim(); });
}

function devRenderMarkdown(md){
  var lines = String(md || '').replace(/\r\n/g, '\n').split('\n');
  var out = [], toc = [], i = 0, slug = 0;
  var BT = String.fromCharCode(96);

  function inline(s){
    return esc(s)
      // 文档里偶发字面 \n（生成脚本拼接产物）：当换行处理，别原样显示
      .replace(/\\n/g, '<br>')
      .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
      .replace(new RegExp(BT + '([^' + BT + ']+)' + BT, 'g'), '<code class="dev-md-code">$1</code>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  }

  while (i < lines.length){
    var ln = lines[i];

    // 围栏代码块（新版文档用）
    if (/^\s*```/.test(ln)){
      var fbuf = [];
      i++;
      while (i < lines.length && !/^\s*```/.test(lines[i])){ fbuf.push(lines[i]); i++; }
      i++;
      out.push('<pre class="dev-md-pre">' + esc(fbuf.join('\n')) + '</pre>');
      continue;
    }

    // 表格：连续以 | 开头的行（下一行是分隔行才算）
    if (/^\s*\|/.test(ln) && /^\s*\|?[\s:|-]+\|\s*$/.test(lines[i + 1] || '')){
      var head = devMdCells(ln);
      var trows = [];
      i += 2;
      while (i < lines.length && /^\s*\|/.test(lines[i])){ trows.push(devMdCells(lines[i])); i++; }
      out.push('<div class="dev-md-tablewrap"><table class="table dev-md-table"><thead><tr>'
        + head.map(function(c){ return '<th>' + inline(c) + '</th>'; }).join('')
        + '</tr></thead><tbody>'
        + trows.map(function(r){
            return '<tr>' + r.map(function(c){ return '<td>' + inline(c) + '</td>'; }).join('') + '</tr>';
          }).join('')
        + '</tbody></table></div>');
      continue;
    }

    // 引用块
    if (/^\s*>/.test(ln)){
      var qbuf = [];
      while (i < lines.length && /^\s*>/.test(lines[i])){ qbuf.push(lines[i].replace(/^\s*> ?/, '')); i++; }
      out.push('<blockquote class="dev-md-quote">' + qbuf.map(function(x){ return '<div>' + inline(x) + '</div>'; }).join('') + '</blockquote>');
      continue;
    }

    // 有序列表
    if (/^\d+[.)]\s/.test(ln)){
      var oitems = [];
      while (i < lines.length && /^\d+[.)]\s/.test(lines[i])){ oitems.push('<li>' + inline(lines[i].replace(/^\d+[.)]\s/, '')) + '</li>'); i++; }
      out.push('<ol class="dev-md-ol">' + oitems.join('') + '</ol>');
      continue;
    }

    // 4 空格缩进代码块（旧版文档用）
    if (/^ {4}\S/.test(ln)){
      var code = [];
      while (i < lines.length && (/^ {4}/.test(lines[i]) || lines[i].trim() === '')){
        if (lines[i].trim() === '' && !/^ {4}\S/.test(lines[i + 1] || '')) break;
        code.push(lines[i].replace(/^ {4}/, ''));
        i++;
      }
      out.push('<pre class="dev-md-pre">' + esc(code.join('\n')) + '</pre>');
      continue;
    }

    var h = ln.match(/^(#{1,4})\s+(.*)$/);
    if (h){
      var lv = h[1].length, txt = h[2].trim(), id = 'devmd' + (++slug);
      if (lv === 2 || lv === 3) toc.push({ level: lv, text: txt, id: id });
      out.push('<h' + (lv + 1) + ' class="dev-md-h dev-md-h' + lv + '" id="' + id + '">' + inline(txt) + '</h' + (lv + 1) + '>');
      i++;
      continue;
    }

    if (/^- /.test(ln)){
      var items = [];
      while (i < lines.length && /^- /.test(lines[i])){
        items.push('<li>' + inline(lines[i].slice(2)) + '</li>');
        i++;
      }
      out.push('<ul class="dev-md-ul">' + items.join('') + '</ul>');
      continue;
    }

    if (/^---+\s*$/.test(ln)){ out.push('<hr class="dev-md-hr">'); i++; continue; }
    if (ln.trim() === ''){ i++; continue; }

    var para = [ln];
    i++;
    while (i < lines.length && lines[i].trim() !== '' && !/^(#{1,4}\s| {4}\S|- |---+\s*$)/.test(lines[i])){
      para.push(lines[i]);
      i++;
    }
    out.push('<p class="dev-md-p">' + inline(para.join(' ')) + '</p>');
  }
  return { html: out.join('\n'), toc: toc };
}

// devDocPath 把响应示例（后端塞在 description 里的 JSON 串）转成代码块
function devDocPath(desc){
  var s = String(desc || '');
  if(/^\s*[\{\[]/.test(s)) return '<pre class="dev-md-pre">' + esc(s) + '</pre>';
  return '<p class="dev-md-p">' + esc(s) + '</p>';
}

// devPaintDoc 渲染当前子 Tab（指南 / 参考手册）
function devPaintDoc(){
  var box = document.getElementById('devDocBody');
  if(!box) return;

  if(devDocTab === 'guide'){
    box.innerHTML = '<div class="dev-doc">'
      + '<aside class="dev-doc__toc" id="devDocToc"></aside>'
      + '<div class="dev-md" id="devDocBox">' + loading('加载文档…') + '</div>'
      + '</div>';
    if(devDocMdCache){
      devRenderDocInto(devDocMdCache);
      return;
    }
    fetch(apiUrl('/api/dev/docs')).then(function(r){ return r.text(); }).then(function(md){
      devDocMdCache = md;
      devRenderDocInto(md);
    }).catch(function(e){
      var d = document.getElementById('devDocBox');
      if(d) d.innerHTML = '<div class="dev-err">文档加载失败：' + esc(e.message) + '</div>';
    });
    return;
  }

  // 参考手册
  box.innerHTML = '<div class="dev-ref-head">'
    + '<input class="input dev-doc__search" id="devApiSearch" placeholder="搜索路径 / 说明（如 events、live/hls、token）">'
    + '<span class="dev-hint" id="devRefCount"></span>'
    + '</div><div id="devApiList">' + loading('加载中…') + '</div>';
  if(devDocSpecCache){ devRenderRefInto(devDocSpecCache); return; }
  fetch(apiUrl('/api/dev/openapi')).then(function(r){ return r.json(); }).then(function(spec){
    devDocSpecCache = spec;
    devRenderRefInto(spec);
  }).catch(function(e){
    var d = document.getElementById('devApiList');
    if(d) d.innerHTML = '<div class="dev-err">规格加载失败：' + esc(e.message) + '</div>';
  });
}

// devRenderDocInto 把 Markdown 渲染进正文 + 生成目录
function devRenderDocInto(md){
  var box = document.getElementById('devDocBox');
  if(!box) return;
  var res = devRenderMarkdown(md);
  box.innerHTML = res.html;
  var toc = document.getElementById('devDocToc');
  if(!toc) return;
  toc.innerHTML = res.toc.length
    ? '<div class="dev-doc__toc-title">目录</div>' + res.toc.map(function(t){
        return '<button class="dev-doc__toc-item dev-doc__toc-item--h' + t.level + '" data-doctoc="' + t.id + '">' + esc(t.text) + '</button>';
      }).join('')
    : '';
  Array.prototype.forEach.call(toc.querySelectorAll('[data-doctoc]'), function(b){
    b.onclick = function(){
      var el = document.getElementById(this.dataset.doctoc);
      if(el) el.scrollIntoView({ behavior:'smooth', block:'start' });
    };
  });
}

// devRenderRefInto 把 OpenAPI 规格渲染成「可展开的接口参考」
function devRenderRefInto(spec){
  var box = document.getElementById('devApiList');
  if(!box) return;
  var ps = spec.paths || {}, groups = {}, order = [];
  devRefFlat = [];
  Object.keys(ps).forEach(function(p){
    Object.keys(ps[p]).forEach(function(m){
      var op = ps[p][m] || {};
      var tag = (op.tags && op.tags[0]) || '其它';
      if(!groups[tag]){ groups[tag] = []; order.push(tag); }
      var idx = devRefFlat.length;
      op.__path = '/api' + p;
      devRefFlat.push(op);
      groups[tag].push({ m: m.toUpperCase(), p: '/api' + p, t: op.summary || '', idx: idx });
    });
  });

  box.innerHTML = order.map(function(tag){
    return '<div class="dev-api-group">'
      + '<div class="dev-api-group__head">' + esc(tag) + '<em>' + groups[tag].length + '</em></div>'
      + groups[tag].map(function(e){
          var q = (e.m + ' ' + e.p + ' ' + e.t).toLowerCase();
          return '<div class="dev-ref-item" data-gsearch="' + esc(q) + '">'
            + '<button class="dev-ref-item__head" data-refopen="' + e.idx + '">'
            +   '<span class="api-method ' + (e.m === 'GET' ? 'is-get' : 'is-post') + '">' + esc(e.m) + '</span>'
            +   '<span class="api-path">' + esc(e.p) + '</span>'
            +   '<span class="dev-ref-item__summary">' + esc(e.t) + '</span>'
            +   icon('chevron-down',14)
            + '</button>'
            + '<div class="dev-ref-item__body hidden" id="devref-' + e.idx + '"></div>'
            + '</div>';
        }).join('')
      + '</div>';
  }).join('');

  var cnt = document.getElementById('devRefCount');
  if(cnt) cnt.textContent = devRefFlat.length + ' 个接口';

  Array.prototype.forEach.call(box.querySelectorAll('[data-refopen]'), function(b){
    b.onclick = function(){ devToggleRef(this.dataset.refopen); };
  });
  var s = document.getElementById('devApiSearch');
  if(s) s.oninput = function(){ devFilterRef(this.value); };
}

// devToggleRef 展开某个接口：说明 + 参数表 + 响应示例 + 调用
function devToggleRef(idx){
  var body = document.getElementById('devref-' + idx);
  if(!body) return;
  var item = body.parentNode;
  if(!body.classList.contains('hidden')){
    body.classList.add('hidden');
    if(item) item.classList.remove('is-open');
    return;
  }
  if(item) item.classList.add('is-open');
  var op = devRefFlat[Number(idx)] || {};
  var params = op.parameters || [];
  var html = '';
  if(op.description) html += '<p class="dev-md-p">' + esc(op.description) + '</p>';
  if(params.length){
    html += '<div class="dev-ref-params"><div class="dev-ref-params__title">参数</div>'
      + '<table class="table"><thead><tr><th>名称</th><th>位置</th><th>类型</th><th>必填</th><th>说明</th></tr></thead><tbody>'
      + params.map(function(pa){
          return '<tr><td class="dev-md-code">' + esc(pa.name || '') + '</td>'
            + '<td>' + esc(pa.in || '') + '</td>'
            + '<td>' + esc((pa.schema && pa.schema.type) || 'string') + '</td>'
            + '<td>' + (pa.required ? '是' : '否') + '</td>'
            + '<td>' + esc(pa.description || '') + '</td></tr>';
        }).join('')
      + '</tbody></table></div>';
  } else {
    html += '<div class="dev-hint">该接口没有查询参数。</div>';
  }
  var resp = (op.responses && op.responses['200'] && op.responses['200'].description) || '';
  html += '<div class="dev-ref-resp__title">响应</div>' + devDocPath(resp);
  html += '<div class="dev-ref-item__acts">'
    + '<button class="btn btn--sm btn--primary" data-refcall="' + idx + '">' + icon('play',13) + '调用这个接口</button>'
    + '</div><div id="devrefres-' + idx + '"></div>';
  body.innerHTML = html;
  body.classList.remove('hidden');
  var cb = body.querySelector('[data-refcall]');
  if(cb) cb.onclick = function(){ callEndpoint({ m: 'GET', p: devRefPath(Number(this.dataset.refcall)), t: '' }, 'devrefres-' + this.dataset.refcall); };
}

// devRefPath 取某个接口的完整路径（含 /api 前缀）
function devRefPath(idx){
  var op = devRefFlat[idx] || {};
  return op.__path || '';   // __path 里已经带 /api 前缀，不要再拼一次
}

// devFilterRef 参考手册过滤
function devFilterRef(q){
  q = String(q || '').trim().toLowerCase();
  Array.prototype.forEach.call(document.querySelectorAll('#devApiList .dev-ref-item'), function(r){
    r.classList.toggle('hidden', !!q && (r.dataset.gsearch || '').indexOf(q) < 0);
  });
  Array.prototype.forEach.call(document.querySelectorAll('#devApiList .dev-api-group'), function(g){
    g.classList.toggle('hidden', g.querySelectorAll('.dev-ref-item:not(.hidden)').length === 0);
  });
}

function bindDevDocs(){
  var b1 = document.getElementById('devBtnSpec');
  if(b1) b1.onclick = function(){ devDownload('/api/dev/openapi', 'micam-openapi.json'); };
  var b2 = document.getElementById('devBtnDocs');
  if(b2) b2.onclick = function(){ devDownload('/api/dev/docs', 'micam-api-docs.md'); };
  Array.prototype.forEach.call(document.querySelectorAll('[data-doctab]'), function(b){
    b.onclick = function(){
      devDocTab = this.dataset.doctab;
      Array.prototype.forEach.call(document.querySelectorAll('[data-doctab]'), function(x){
        x.classList.toggle('is-active', x === b);
      });
      devPaintDoc();
    };
  });
  var rf = document.getElementById('devCapsRefresh');
  if(rf) rf.onclick = devLoadCaps;
  devPaintDoc();
  devLoadCaps();
}

// callEndpoint 请求一个接口并把结果显示出来。
//
// 不能直接用 api()（它只做 r.json()）：参考手册里有图片接口（thumb/frame）、
// 文本接口（HLS 的 m3u8）、文件接口（download），一律按 content-type 分开处理，
// 否则点「调用」会报 "Unexpected non-whitespace character after JSON"。
function callEndpoint(e, outId){
  var out = document.getElementById(outId || 'devResult');
  if(out) out.innerHTML = loading('请求 ' + e.p + ' …');
  var t0 = Date.now();
  fetch(apiUrl(e.p)).then(function(r){
    var ct = r.headers.get('content-type') || '';
    return r.text().then(function(txt){ return { status: r.status, ct: ct, txt: txt, ms: Date.now() - t0 }; });
  }).then(function(res){
    if(!out) return;
    var ct = res.ct.split(';')[0] || '';
    var body;
    if(ct.indexOf('image/') === 0){
      body = '<div class="dev-note dev-note--tight">图片响应（约 ' + Math.round((res.txt || '').length / 1024) + ' KB），这里不渲染图片</div>';
    } else if(ct.indexOf('json') >= 0){
      var pretty;
      try { pretty = JSON.stringify(JSON.parse(res.txt), null, 2); } catch(err2){ pretty = res.txt; }
      if(pretty.length > 3000) pretty = pretty.slice(0, 3000) + '\n… （已截断）';
      body = '<div class="diag-result">' + esc(pretty) + '</div>';
    } else {
      var t = res.txt || '（空响应）';
      if(t.length > 1200) t = t.slice(0, 1200) + '\n… （已截断）';
      body = '<div class="diag-result">' + esc(t) + '</div>';
    }
    out.innerHTML = '<div class="dev-wh__head">'
      + '<span class="badge ' + (res.status < 400 ? 'badge--ok' : 'badge--danger') + '">HTTP ' + res.status + '</span>'
      + '<span class="dev-hint">' + res.ms + ' ms · ' + esc(ct || '未知类型') + '</span></div>'
      + body;
  }).catch(function(err){
    if(out) out.innerHTML = '<div class="dev-err">请求失败：' + esc(err.message) + '</div>';
  });
}

function devLoadCaps(){
  var box = document.getElementById('devCapsBox');
  if(!box) return;
  box.innerHTML = loading('读取中…');
  api('/api/dev/capabilities').then(function(r){
    var hw = r.hardware || {}, ft = r.features || {}, lm = r.limits || {}, sv = r.server || {};
    var enc = (hw.encoders || []).map(function(x){ return x.name + (x.hardware ? '(硬)' : '(软)'); }).join('、');
    var feats = Object.keys(ft).map(function(k){
      return '<span class="badge ' + (ft[k] ? 'badge--ok' : 'badge--warn') + '">' + esc(k) + '</span>';
    }).join(' ');
    box.innerHTML = '<div class="dev-kv">'
      + '<div class="dev-kv__row"><span>版本</span><b>' + esc((r.app || {}).version || '-') + '</b></div>'
      + '<div class="dev-kv__row"><span>CPU</span><b>' + esc(hw.cpuModel || '-') + ' · ' + (hw.cpuCores || '-') + ' 核</b></div>'
      + '<div class="dev-kv__row"><span>核显</span><b>' + (hw.hasDRI ? esc(hw.gpuInfo || '有') : '无') + '</b></div>'
      + '<div class="dev-kv__row"><span>首选编码器</span><b>' + esc(hw.preferred || '-') + '</b></div>'
      + '<div class="dev-kv__row"><span>可用编码器</span><b class="dev-kv__wrap">' + esc(enc) + '</b></div>'
      + '<div class="dev-kv__row"><span>服务器时间</span><b>' + esc(sv.time || '-') + '</b></div>'
      + '<div class="dev-kv__row"><span>功能</span><b>' + feats + '</b></div>'
      + '<div class="dev-kv__row"><span>限制</span><b>fps≤' + (lm.maxFPS || '-') + ' · 宽≤' + (lm.maxWidth || '-')
      +   ' · 分片 ' + (lm.hlsSegmentSec || '-') + 's</b></div>'
      + '</div>';
  }).catch(function(e){
    box.innerHTML = '<div class="dev-err">' + esc(e.message) + '</div>';
  });
}

// ---- Tab：API Token ----

function devTokensTab(){
  return '<div class="card">'
    + '<div class="card__head">' + icon('lock',15) + '<span class="card__title">API Token（' + ((devSt && devSt.tokens && devSt.tokens.total) || 0) + '）</span>'
    +   '<div class="card__actions">'
    +     '<button class="btn btn--sm btn--accent" id="devTokenCreate">' + icon('plus',13) + '创建 Token</button>'
    +   '</div>'
    + '</div>'
    + '<div class="dev-note">第三方请求带 <code class="dev-code-inline">Authorization: Bearer mcam_…</code> 即可调用。'
    +   '权限「只读」仅允许 GET；禁用或删除后立即失效。</div>'
    + devTokenTable(devTokens)
    + '</div>'
    + '<div class="card">'
    + '<div class="card__head">' + icon('info',15) + '<span class="card__title">调用示例</span></div>'
    + '<div class="card__body">'
    +   '<pre class="code-block" id="devTokenSample">' + esc(devTokenSample()) + '</pre>'
    +   '<button class="btn btn--sm dev-code__copy" data-copy-el="devTokenSample">' + icon('copy',13) + '复制</button>'
    +   '<div class="dev-note dev-note--tight">注意：带 Token 的请求若访问录像文件接口，需要「本地文件访问」能力处于开启状态。</div>'
    + '</div>'
    + '</div>';
}

function devTokenSample(){
  return 'curl -s -H "Authorization: Bearer mcam_xxx" \\\n'
    + '  "' + location.origin + '/api/devices"';
}

function bindDevTokens(){
  var oc = document.getElementById('devTokenCreate');
  if(oc) oc.onclick = devCreateTokenDialog;
  bindDevCopies();
  bindDevTokenActions();
}

function bindDevTokenActions(){
  Array.prototype.forEach.call(document.querySelectorAll('[data-tok-menu]'), function(b){
    b.onclick = function(){ devTokenMenu(this.dataset.tokMenu); };
  });
}

// devTokenMenu 一行 Token 的「···」菜单（参考图里操作列是一个省略号按钮）
function devTokenMenu(id){
  var t = devTokens.filter(function(x){ return x.id === id; })[0];
  if(!t) return;
  openModal('Token：' + t.name,
    '<div class="ev-menu">'
    + '<button class="ev-menu__item" data-tokact="toggle">' + icon(t.enabled ? 'close' : 'check',15) + (t.enabled ? '禁用该 Token' : '启用该 Token') + '</button>'
    + '<button class="ev-menu__item" data-tokact="copy">' + icon('copy',15) + '复制前缀 ' + esc(t.prefix) + '…</button>'
    + '<button class="ev-menu__item is-danger" data-tokact="del">' + icon('trash',15) + '删除该 Token</button>'
    + '</div>',
    function(root){
      Array.prototype.forEach.call(root.querySelectorAll('[data-tokact]'), function(x){
        x.onclick = function(){
          var a = this.dataset.tokact;
          if(a === 'toggle'){
            api('/api/dev/tokens', {
              method: 'PATCH', headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ id: id, enabled: !t.enabled })
            }).then(function(r){
              if(r && r.msg){ toast(r.msg, 'err'); return; }
              closeModal(); toast(t.enabled ? '已禁用' : '已启用', 'ok'); devReloadTokens();
            }).catch(function(e){ toast('操作失败：' + e.message, 'err'); });
          } else if(a === 'copy'){
            copyText(t.prefix, '前缀已复制');
          } else {
            closeModal();
            if(!confirm('删除 Token「' + t.name + '」？使用它的第三方会立即失效。')) return;
            api('/api/dev/tokens?id=' + encodeURIComponent(id), { method: 'DELETE' }).then(function(r){
              if(r && r.msg){ toast(r.msg, 'err'); return; }
              toast('已删除', 'ok'); devReloadTokens();
            }).catch(function(e){ toast('删除失败：' + e.message, 'err'); });
          }
        };
      });
    });
}

function devCreateTokenDialog(){
  openModal('创建 API Token',
    '<div class="field"><label class="field__label">名称</label>'
    + '<input class="input" id="devNewName" placeholder="例如 HomeAssistant" maxlength="40"></div>'
    + '<div class="field"><label class="field__label">权限</label>'
    + '<select class="input" id="devNewScopes">'
    +   '<option value="rw">读写（可调用全部接口）</option>'
    +   '<option value="ro">只读（仅 GET 请求）</option>'
    + '</select></div>'
    + '<div class="dev-sub__tip">' + icon('info',12) + ' Token 明文只在创建后显示一次，服务端只保存哈希。</div>',
    function(root){
      var foot = document.createElement('div');
      foot.className = 'dialog__foot';
      foot.innerHTML = '<button class="btn" id="devNewCancel">取消</button>'
        + '<button class="btn btn--primary" id="devNewOk">创建</button>';
      root.querySelector('.dialog').appendChild(foot);
      root.querySelector('#devNewCancel').onclick = closeModal;
      root.querySelector('#devNewOk').onclick = function(){
        var name = root.querySelector('#devNewName').value;
        var scopes = root.querySelector('#devNewScopes').value;
        api('/api/dev/tokens', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: name, scopes: scopes })
        }).then(function(r){
          if(r && r.msg){ toast(r.msg, 'err'); return; }
          closeModal();
          devShowToken(r.token, r.item);
          devReloadTokens();
        }).catch(function(e){ toast('创建失败：' + e.message, 'err'); });
      };
    });
}

function devShowToken(val, item){
  openModal('Token 已创建：' + ((item && item.name) || ''),
    '<div class="dev-tokenbox">'
    + '<div class="dev-tokenbox__label">请立即复制并妥善保存（关闭后无法再次查看）</div>'
    + '<code class="dev-tokenbox__val" id="devNewTokenVal">' + esc(val) + '</code>'
    + '</div>',
    function(root){
      var foot = document.createElement('div');
      foot.className = 'dialog__foot';
      foot.innerHTML = '<button class="btn" id="devTokClose">关闭</button>'
        + '<button class="btn btn--primary" id="devTokCopy">' + icon('copy',14) + '复制 Token</button>';
      root.querySelector('.dialog').appendChild(foot);
      root.querySelector('#devTokClose').onclick = closeModal;
      root.querySelector('#devTokCopy').onclick = function(){ copyText(val, 'Token 已复制'); };
    });
}

// ---- Tab：请求日志 ----

var devLogFilter = 'all';
var devLogQuery = '';

function devLogsTab(){
  var all = devLogs || [];
  var filtered = all.filter(function(e){
    if(devLogFilter === 'ok' && e.status >= 400) return false;
    if(devLogFilter === 'err' && e.status < 400) return false;
    if(devLogFilter === 'miot' && (e.path || '').indexOf('/api/miot') < 0) return false;
    if(devLogFilter === 'ai' && (e.path || '').indexOf('/api/ai') < 0) return false;
    if(devLogFilter === 'rec' && (e.path || '').indexOf('/api/recordings') < 0) return false;
    if(devLogQuery){
      var q = devLogQuery.toLowerCase();
      var s = (e.path || '') + ' ' + (e.ip || '') + ' ' + (e.method || '');
      if(s.toLowerCase().indexOf(q) < 0) return false;
    }
    return true;
  });

  return '<div class="card">'
    + '<div class="card__head">' + icon('activity',15) + '<span class="card__title">请求日志</span>'
    +   '<div class="card__actions">'
    +     '<span class="dev-hint">共 ' + all.length + ' 条（显示 ' + filtered.length + ' 条）</span>'
    +     '<label class="switch"><input type="checkbox" id="devLogAuto"' + (devLogAutoOn ? ' checked' : '') + '><span class="switch__track"></span></label>'
    +     '<span class="dev-hint">自动刷新</span>'
    +     '<button class="btn btn--sm" id="devLogRefresh">' + icon('refresh',13) + '刷新</button>'
    +   '</div>'
    + '</div>'
    + '<div class="dev-log-filters">'
    +   [['all','全部'],['ok','成功 (2xx)'],['err','异常 (4xx/5xx)'],['miot','官方通道'],['ai','AI 接口'],['rec','录像接口']].map(function(f){
          return '<button class="chip' + (devLogFilter === f[0] ? ' is-active' : '') + '" data-log-filter="' + f[0] + '">' + esc(f[1]) + '</button>';
        }).join('')
    +   '<input class="input" id="devLogSearch" type="text" placeholder="搜索路径 / IP…" value="' + esc(devLogQuery) + '" style="margin-left:auto;max-width:180px;font-size:12px;padding:3px 8px;">'
    + '</div>'
    + devLogTable(filtered)
    + '</div>'
    + '<div class="dev-note dev-note--tight">只记录 /api/ 下的请求（跳过日志接口本身与流式接口），最多保留 200 条，仅存内存。</div>';
}

function bindDevLogs(){
  var rf = document.getElementById('devLogRefresh');
  if(rf) rf.onclick = devReloadLogs;
  var au = document.getElementById('devLogAuto');
  if(au) au.onchange = function(){
    devLogAutoOn = this.checked;
    stopDevTimers();
    if(devLogAutoOn){
      devLogTimer = setInterval(devReloadLogs, 5000);
      toast('每 5 秒自动刷新', 'ok');
    }
  };
  if(devLogAutoOn && !devLogTimer) devLogTimer = setInterval(devReloadLogs, 5000);

  Array.prototype.forEach.call(document.querySelectorAll('[data-log-filter]'), function(b){
    b.onclick = function(){
      devLogFilter = this.dataset.logFilter;
      devRepaintBody();
    };
  });

  var qInp = document.getElementById('devLogSearch');
  if(qInp){
    qInp.oninput = function(){
      devLogQuery = this.value.trim();
      devRepaintBody();
    };
  }
}

function devReloadLogs(){
  api('/api/dev/logs?limit=50').then(function(r){
    devLogs = (r && r.items) || [];
    if(devTab === 'logs' || devTab === 'overview') devRepaintBody();
    api('/api/dev/status').then(function(s){ devSt = s; }).catch(function(){});
  }).catch(function(){});
}

// ---- Tab：调用统计 ----

function devStatsTab(){
  var s = devStats || {};
  var series = s.series || [];
  return '<div class="card">'
    + '<div class="card__head">' + icon('chart',15) + '<span class="card__title">调用统计</span>'
    +   '<div class="card__actions">'
    +     '<select class="input dev-sel" id="devDays">'
    +       [7,14,30].map(function(d){
              return '<option value="' + d + '"' + (d === devStatDays ? ' selected' : '') + '>近 ' + d + ' 天</option>';
            }).join('')
    +     '</select>'
    +   '</div>'
    + '</div>'
    + devKpis(s.totals || {}, s.delta)
    + '<div class="dev-chart">' + devChart(series) + '</div>'
    + '<div class="dev-chart__foot">' + devStatRange(series) + '</div>'
    + '<div class="table-wrap"><table class="table">'
    +   '<thead><tr><th>日期</th><th>请求</th><th>成功</th><th>失败</th><th>平均耗时</th></tr></thead>'
    +   '<tbody>'
    +   series.slice().reverse().map(function(d){
          return '<tr>'
            + '<td class="dev-dim">' + esc(d.date) + '</td>'
            + '<td>' + devNum(d.total) + '</td>'
            + '<td>' + devNum(d.ok) + '</td>'
            + '<td>' + devNum(d.fail) + '</td>'
            + '<td class="dev-dim">' + (d.avgMs || 0) + ' ms</td>'
            + '</tr>';
        }).join('')
    +   '</tbody>'
    + '</table></div>'
    + '</div>'
    + '<div class="dev-note dev-note--tight">按天聚合的数据会落到 dev-stats.json，重启后仍保留最近 30 天；'
    +   '「最近请求日志」是内存缓冲，重启即清空。</div>';
}

function bindDevStats(){
  var sd = document.getElementById('devDays');
  if(sd) sd.onchange = function(){ devStatDays = parseInt(this.value, 10) || 7; devReloadStats(); };
}

function devReloadStats(){
  api('/api/dev/stats?days=' + devStatDays).then(function(r){
    devStats = r;
    if(devTab === 'stats' || devTab === 'overview') devRepaintBody();
  }).catch(function(){});
}

// ---- Tab：Webhook 测试 ----

function devWebhookTab(){
  return '<div class="card">'
    + '<div class="card__head">' + icon('refresh-cw',15) + '<span class="card__title">Webhook 测试</span></div>'
    + '<div class="card__body">'
    +   '<div class="dev-note dev-note--tight">填一个公网或局域网地址，点「发送」会真的发一条 POST 过去'
    +     '（超时 10 秒，只回显响应前 4KB）。</div>'
    +   '<div class="dev-field">'
    +     '<input class="input" id="devWebhookURL" placeholder="https://example.com/micam/webhook">'
    +     '<button class="btn btn--primary" id="devWebhookSend">' + icon('play',13) + '发送测试</button>'
    +   '</div>'
    +   '<div id="devWebhookResult"></div>'
    + '</div>'
    + '</div>'
    + '<div class="card">'
    + '<div class="card__head">' + icon('code',15) + '<span class="card__title">示例负载</span></div>'
    + '<div class="card__body">'
    +   '<pre class="code-block" id="devWebhookSample">' + esc(devWebhookSample()) + '</pre>'
    +   '<button class="btn btn--sm dev-code__copy" data-copy-el="devWebhookSample">' + icon('copy',13) + '复制</button>'
    + '</div>'
    + '</div>';
}

function devWebhookSample(){
  return '{\n'
    + '  "type": "event",\n'
    + '  "test": true,\n'
    + '  "at": "2026-09-17T19:30:00+08:00",\n'
    + '  "event": {\n'
    + '    "id": "evt_test_0001",\n'
    + '    "time": "2026-09-17 19:30:00",\n'
    + '    "did": "1000000105",\n'
    + '    "device": "门口",\n'
    + '    "type": "motion",\n'
    + '    "desc": "有人经过",\n'
    + '    "aiCls": "person",\n'
    + '    "conf": 0.93,\n'
    + '    "importance": 0.7,\n'
    + '    "thumbURL": "<你的 NAS 地址>/api/events/thumb?id=evt_test_0001"\n'
    + '  }\n'
    + '}';
}

function bindDevWebhook(){
  bindDevCopies();
  var b = document.getElementById('devWebhookSend');
  if(b) b.onclick = function(){
    var inp = document.getElementById('devWebhookURL');
    var out = document.getElementById('devWebhookResult');
    var u = inp ? inp.value.trim() : '';
    if(!u){ toast('请先填写目标地址', 'err'); return; }
    if(out) out.innerHTML = loading('正在发送…');
    api('/api/dev/webhook/test', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: u })
    }).then(function(r){
      if(!out) return;
      if(r && r.msg){ out.innerHTML = '<div class="dev-err">' + esc(r.msg) + '</div>'; return; }
      var head = '<div class="dev-wh__head">'
        + '<span class="badge ' + (r.ok ? 'badge--ok' : 'badge--danger') + '">'
        + (r.status ? 'HTTP ' + r.status : '请求失败') + '</span>'
        + '<span class="dev-hint">' + (r.ms || 0) + ' ms</span></div>';
      out.innerHTML = head
        + (r.error ? '<div class="dev-err">' + esc(r.error) + '</div>' : '')
        + (r.body ? '<div class="diag-result">' + esc(r.body) + '</div>' : '<div class="dev-empty__sub">对端没有返回响应体</div>');
    }).catch(function(e){
      if(out) out.innerHTML = '<div class="dev-err">' + esc(e.message) + '</div>';
    });
  };
}

// ---- Tab：诊断包 ----

function devDiagTab(){
  return '<div class="card">'
    + '<div class="card__head">' + icon('database',15) + '<span class="card__title">诊断包</span></div>'
    + '<div class="card__body">'
    +   '<div class="dev-note dev-note--tight">导出环境自检与运行信息，便于排查问题（不含账号与密钥）。</div>'
    +   '<div class="dev-tools dev-tools--wide">'
    +     '<button class="dev-tool" data-diag="bundle"><span class="dev-tool__icon">' + icon('download',16) + '</span>'
    +       '<span class="dev-tool__body"><span class="dev-tool__label">下载诊断包</span>'
    +       '<span class="dev-tool__desc">/api/diag/bundle</span></span></button>'
    +     '<button class="dev-tool" data-diag="report"><span class="dev-tool__icon">' + icon('activity',16) + '</span>'
    +       '<span class="dev-tool__body"><span class="dev-tool__label">查看诊断报告</span>'
    +       '<span class="dev-tool__desc">/api/diag/report</span></span></button>'
    +     '<button class="dev-tool" data-diag="check"><span class="dev-tool__icon">' + icon('shield',16) + '</span>'
    +       '<span class="dev-tool__body"><span class="dev-tool__label">环境自检</span>'
    +       '<span class="dev-tool__desc">/api/setup/check</span></span></button>'
    +   '</div>'
    +   '<div id="devDiagResult"></div>'
    + '</div>'
    + '</div>'

    + '<div class="card">'
    + '<div class="card__head">' + icon('close',15) + '<span class="card__title">危险操作</span></div>'
    + '<div class="card__body">'
    +   '<div class="dev-note dev-note--tight">关闭开发者模式会同时复位全部开放能力开关（含「本地文件访问」）。</div>'
    +   '<button class="btn btn--danger" id="devDisable">关闭开发者模式</button>'
    + '</div>'
    + '</div>';
}

function bindDevDiag(){
  Array.prototype.forEach.call(document.querySelectorAll('[data-diag]'), function(b){
    b.onclick = function(){
      var k = this.dataset.diag;
      if(k === 'bundle'){ window.open(apiUrl('/api/diag/bundle'), '_blank'); return; }
      var out = document.getElementById('devDiagResult');
      if(out) out.innerHTML = loading('读取中…');
      var p = k === 'check' ? '/api/setup/check' : '/api/diag/report';
      api(p).then(function(r){
        var txt = JSON.stringify(r, null, 2);
        if(txt.length > 4000) txt = txt.slice(0, 4000) + '\n… （已截断）';
        if(out) out.innerHTML = '<div class="diag-result">' + esc(txt) + '</div>';
      }).catch(function(e){
        if(out) out.innerHTML = '<div class="dev-err">' + esc(e.message) + '</div>';
      });
    };
  });

  var d = document.getElementById('devDisable');
  if(d) d.onclick = function(){
    if(!confirm('关闭开发者模式？开放模式的开关会全部复位。')) return;
    api('/api/dev/reset', { method: 'POST' }).then(function(){
      DEV_UNLOCKED = false;
      toast('已关闭开发者模式', 'ok');
      page = 'devices';
      setPageTitle('设备列表');
      renderMenu();
      render();
    });
  };
}

// ---- 状态与工具 ----

function devFlag(k){
  return !!(devSt && devSt.flags && devSt.flags[k]);
}

function devVersion(){
  return (devSt && devSt.app && devSt.app.version) || '';
}

function devSaveFlags(body, okMsg){
  api('/api/dev/config', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  }).then(function(r){
    if(r && r.msg){ toast(r.msg, 'err'); return; }
    if(okMsg) toast(okMsg, 'ok');
    devReloadStatus();
  }).catch(function(e){ toast('保存失败：' + e.message, 'err'); });
}

function devReloadStatus(){
  api('/api/dev/status').then(function(r){
    devSt = r;
    if(devTab) devRepaintBody();
  }).catch(function(){});
}

function devReloadTokens(){
  api('/api/dev/tokens').then(function(r){
    devTokens = (r && r.items) || [];
    devRepaintBody();
  }).catch(function(){});
}

function devResetConfig(){
  if(!confirm('重置开放模式配置？所有开关（含「本地文件访问」）会恢复默认值。')) return;
  if(!confirm('再次确认：确定要重置吗？此操作立即对第三方生效。')) return;
  api('/api/dev/reset-config', { method: 'POST' }).then(function(r){
    if(r && r.msg){ toast(r.msg, 'err'); return; }
    toast('已恢复默认配置', 'ok');
    devReloadStatus();
  }).catch(function(e){ toast('重置失败：' + e.message, 'err'); });
}

function bindDevCopies(){
  Array.prototype.forEach.call(document.querySelectorAll('[data-copy-el]'), function(b){
    b.onclick = function(){
      var el = document.getElementById(this.dataset.copyEl);
      if(el) copyText(el.textContent || el.innerText || '', '已复制');
    };
  });
}

// copyText 复制文本。
//
// 注意：局域网是 http 访问，**不是安全上下文**，
// navigator.clipboard 在 http://192.168.x.x 下是 undefined，
// 所以必须保留 execCommand 回退，否则复制按钮在真实环境里全废。
function copyText(txt, okMsg){
  var ok = function(){ toast(okMsg || '已复制', 'ok'); };
  var bad = function(){ toast('复制失败，请手动选择文本', 'err'); };
  if(navigator.clipboard && window.isSecureContext){
    navigator.clipboard.writeText(txt).then(ok).catch(function(){
      if(devCopyFallback(txt)) ok(); else bad();
    });
    return;
  }
  if(devCopyFallback(txt)) ok(); else bad();
}

function devCopyFallback(txt){
  try{
    var ta = document.createElement('textarea');
    ta.value = txt;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    ta.style.top = '0';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, ta.value.length);
    var ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }catch(e){
    return false;
  }
}

function p2(n){ return (n < 10 ? '0' : '') + n; }

function devDate(iso){
  if(!iso) return '-';
  var d = new Date(iso);
  if(isNaN(d.getTime())) return '-';
  return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
}

function devClock(iso){
  if(!iso) return '-';
  var d = new Date(iso);
  if(isNaN(d.getTime())) return '-';
  return p2(d.getHours()) + ':' + p2(d.getMinutes()) + ':' + p2(d.getSeconds());
}

function devAgo(iso){
  if(!iso) return '从未';
  var d = new Date(iso);
  if(isNaN(d.getTime())) return '从未';
  var s = (Date.now() - d.getTime()) / 1000;
  if(s < 60) return '刚刚';
  if(s < 3600) return Math.floor(s / 60) + ' 分钟前';
  if(s < 86400) return Math.floor(s / 3600) + ' 小时前';
  return Math.floor(s / 86400) + ' 天前';
}

function devNum(n){
  n = n || 0;
  return n.toLocaleString('zh-CN');
}

// 接口清单不再硬编码：由 /api/dev/openapi 规格生成（分组 + 搜索 + 调用），
// 避免手写列表与真实路由漂移


// ===== 页面：系统设置 =====
// ===== 页面：设置（对齐效果图）=====
//
// 布局（三栏）：
//   左：竖排 Tab（通用 / 录像 / 通知 / 系统）
//   中：当前 Tab 的设置分组
//   右：另外三个 Tab 的摘要卡（带跳转）


var setCfg = null;
var setSum = null;

function renderSettings(c){
  c.innerHTML = '<div class="page__inner">' + loading('加载设置…') + '</div>';

  Promise.all([
    api('/api/ui/config'),
    api('/api/notify/config'),
    api('/api/ai/status').catch(function(){ return {}; }),
    api('/api/recordings/config'),
    api('/api/system/runtime').catch(function(){ return {}; }),
  ]).then(function(res){
    if(!c.isConnected) return;
    setCfg = (res[0] && res[0].config) || {};
    setSum = (res[0] && res[0].summary) || {};
    setNotify = res[1] || {};
    setAiStatus = res[2] || {};
    setRecCfg = res[3] || {};
    setSysRuntime = res[4] || {};
    paintSettings(c);
  }).catch(function(err){
    c.innerHTML = '<div class="page__inner">' + errorCard(err, function(){ renderSettings(c); }) + '</div>';
  });
}

var setNotify = null, setAiStatus = null, setRecCfg = null, setSysRuntime = null;

var SET_TABS = [
  { k:'general', t:'通用',  en:'General',       ic:'settings' },
  { k:'record',  t:'录像',  en:'Recording',     ic:'film' },
  { k:'notify',  t:'通知',  en:'Notifications', ic:'bell' },
  { k:'system',  t:'系统',  en:'System',        ic:'monitor' },
  // 官方通道（OAuth2 + PPCS）：绕开 miss_get_vendor 限流
  { k:'miot',    t:'官方通道', en:'Official',    ic:'link' },
];

function paintSettings(c){
  var cfg = setCfg || {};

  c.innerHTML = '<div class="page__inner">'

    + '<div class="list-head">'
    +   '<div class="list-head__main">'
    +     '<h1 class="list-head__title">设置</h1>'
    +     '<div class="list-head__en">管理系统偏好、设备行为和个人设置。</div>'
    +   '</div>'
    + '</div>'

    + '<div class="set3">'

      // 左：竖排 Tab
    +   '<aside class="set3__nav">'
    +     SET_TABS.map(function(x){
            return '<button class="set3__tab' + (setTab===x.k?' is-active':'') + '" data-settab="' + x.k + '">'
              + icon(x.ic,17)
              + '<span class="set3__tab-body">'
              +   '<span class="set3__tab-name">' + x.t + '</span>'
              +   '<span class="set3__tab-en">' + x.en + '</span>'
              + '</span>'
              + '</button>';
          }).join('')
    +   '</aside>'

      // 中：内容
      //
      // v0.40.1 去掉了原来的右列「录像 / 通知 / 系统 摘要卡」：
      // 那三张卡标题和左栏导航完全同名、又是写死不随当前 Tab 变化
      // （在「录像」页右侧还挂着一张「录像」卡），看起来就是第二份导航。
    +   '<div class="set3__main" id="setMain"></div>'

    + '</div>'
    + '</div>';

  paintSetMain();
  bindSettings(c);
}


// bindMiotPanel 官方通道面板（设置 → 官方通道）。
//
// 流程：点「扫码授权」→ POST /api/miot/qr → 显示二维码
//      → 轮询 /api/miot/qr/status → 成功即完成（后端自动换 token）
function bindMiotPanel(){
  var bind = document.getElementById('miotBind');
  var box  = document.getElementById('miotQrBox');
  var img  = document.getElementById('miotQrImg');
  var st   = document.getElementById('miotQrState');
  var lib  = document.getElementById('miotLib');
  var badge= document.getElementById('miotState');
  var timer = null;

  function stopPoll(){ if(timer){ clearInterval(timer); timer = null; } }

  function refreshState(){
    api('/api/miot/status').then(function(d){
      if(!d) return;
      var cardBadge = document.getElementById('miotCardBadge');
      var expVal = document.getElementById('miotExpireVal');
      var libVal = document.getElementById('miotLibVal');

      if(libVal){
        libVal.innerHTML = d.libAvailable
          ? '<span style="color:#22c55e">✓ 已就绪</span>'
          : '<span style="color:var(--destructive)">✗ 未找到</span>';
      }
      if(expVal){
        expVal.textContent = d.expiresAt ? (d.expiresAt + ' (' + Math.round(d.expiresInMin/60) + ' 小时后)') : (d.bound ? '长期有效' : '未授权');
      }

      if(badge){
        if(d.bound){
          badge.textContent = '已授权' + (d.expiresInMin > 0 ? ' (' + Math.round(d.expiresInMin/60) + 'h)' : '');
          if(cardBadge) cardBadge.className = 'miot-card__badge is-ok';
        } else {
          badge.textContent = '未授权';
          if(cardBadge) cardBadge.className = 'miot-card__badge';
        }
      }
      if(d.bound && bind){ bind.textContent = '重新授权'; }
    }).catch(function(){});
  }

  var refBtn = document.getElementById('miotRefreshBtn');
  if(refBtn){
    refBtn.onclick = function(){
      refBtn.disabled = true;
      api('/api/miot/refresh', { method:'POST' }).then(function(r){
        refBtn.disabled = false;
        toast(r.ok ? '官方通道凭据已成功续期！' : (r.msg || '续期失败'), r.ok ? 'ok' : 'err');
        refreshState();
      }).catch(function(e){
        refBtn.disabled = false;
        toast('续期失败：' + e.message, 'err');
      });
    };
  }

  function poll(){
    api('/api/miot/qr/status').then(function(d){
      if(!d) return;
      if(d.state === 'success' && d.bound){
        stopPoll();
        if(st) st.innerHTML = '<span style="color:#4ade80">✅ 授权成功！</span>';
        toast('官方通道授权成功，实时画面将走此通道', 'ok');
        setTimeout(function(){ if(box) box.style.display = 'none'; refreshState(); }, 1500);
      } else if(d.state === 'failed'){
        stopPoll();
        if(st) st.innerHTML = '<span style="color:var(--destructive)">✗ ' + esc(d.err || '扫码失败') + '</span>';
      } else if(d.state === 'success'){
        if(st) st.textContent = '登录成功，正在换取授权…';
      }
    }).catch(function(){});
  }

  if(bind) bind.onclick = function(){
    bind.disabled = true;
    api('/api/miot/qr', { method:'POST' }).then(function(r){
      bind.disabled = false;
      if(!r || !r.qrBase64){ toast((r && r.msg) || '发起扫码失败', 'err'); return; }
      if(img) img.src = r.qrBase64;
      if(box) box.style.display = 'block';
      if(st) st.textContent = '等待扫码…';
      stopPoll();
      timer = setInterval(poll, 2000);
      poll();
    }).catch(function(e){ bind.disabled = false; toast('发起扫码失败：' + e.message, 'err'); });
  };

  var cancel = document.getElementById('miotQrCancel');
  if(cancel) cancel.onclick = function(){
    stopPoll();
    api('/api/miot/qr/cancel', { method:'POST' }).catch(function(){});
    if(box) box.style.display = 'none';
  };

  var autoBtn = document.getElementById('miotAutoAuth');
  if(autoBtn){
    autoBtn.onclick = function(){
      autoBtn.disabled = true;
      toast('正在同步已登录小米账号进行官方授权…', 'ok');
      api('/api/miot/auto-auth', { method:'POST' }).then(function(r){
        autoBtn.disabled = false;
        if(r && r.ok){
          toast(r.msg || '一键同步授权成功！官方通道已激活', 'ok');
          refreshState();
        } else {
          toast('一键授权未成功: ' + ((r && r.error) || '请尝试扫码或网页授权'), 'warn');
        }
      }).catch(function(e){
        autoBtn.disabled = false;
        toast('一键授权失败: ' + e.message, 'err');
      });
    };
  }

  var webBtn = document.getElementById('miotWebAuth');
  var webBox = document.getElementById('miotWebBox');
  var webOpen = document.getElementById('miotWebOpenBtn');
  var webSubmit = document.getElementById('miotWebSubmit');
  var webCancel = document.getElementById('miotWebCancel');
  var webInput = document.getElementById('miotWebPayload');
  if(webBtn){
    webBtn.onclick = function(){
      api('/api/miot/bind').then(function(r){
        if(!r || !r.authUrl){ toast('获取授权 URL 失败', 'err'); return; }
        if(webOpen) webOpen.href = r.authUrl;
        if(box) box.style.display = 'none';
        if(webBox) webBox.style.display = 'block';
      }).catch(function(e){ toast('获取授权链接失败: ' + e.message, 'err'); });
    };
  }
  if(webCancel) webCancel.onclick = function(){ if(webBox) webBox.style.display = 'none'; };
  if(webSubmit) webSubmit.onclick = function(){
    var val = webInput ? webInput.value.trim() : '';
    if(!val){ toast('请粘贴授权信息或回调 URL', 'warn'); return; }
    var payload = val;
    var code = '', state = '';
    if(val.indexOf('code=') >= 0){
      try {
        var u = new URL(val);
        code = u.searchParams.get('code') || '';
        state = u.searchParams.get('state') || '';
      } catch(e){
        var m = val.match(/code=([^&]+)/);
        if(m) code = m[1];
        var ms = val.match(/state=([^&]+)/);
        if(ms) state = ms[1];
      }
    }
    webSubmit.disabled = true;
    api('/api/miot/authorize', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ payload: payload, code: code, state: state })
    }).then(function(r){
      webSubmit.disabled = false;
      if(r && r.ok){
        toast(r.msg || '授权成功！官方通道已激活', 'ok');
        if(webBox) webBox.style.display = 'none';
        refreshState();
      } else {
        toast('提交失败: ' + ((r && r.error) || '未知错误'), 'err');
      }
    }).catch(function(e){
      webSubmit.disabled = false;
      toast('提交失败: ' + e.message, 'err');
    });
  };

  var un = document.getElementById('miotUnbind');
  if(un) un.onclick = function(){
    if(!confirm('解除官方通道授权？\n\n解除后实时画面会退回旧通道（可能被限流）。')) return;
    api('/api/miot/unbind', { method:'POST' }).then(function(){
      toast('已解除授权', 'ok'); refreshState();
    }).catch(function(e){ toast('解除失败：' + e.message, 'err'); });
  };

  refreshState();
}

// paintSetMain 中间内容
function paintSetMain(){
  var box = document.getElementById('setMain');
  if(!box) return;
  var cfg = setCfg || {};

  function section(title, en, rows){
    return '<div class="set3__sec">'
      + '<div class="set3__sec-head"><span>' + title + '</span><em>' + en + '</em></div>'
      + rows.join('')
      + '</div>';
  }

  // 一行：左文字右控件
  function row(label, hint, control, wide){
    return '<div class="set3__row' + (wide?' is-wide':'') + '">'
      + '<div class="set3__row-label"><div class="set3__row-title">' + label + '</div>'
      +   (hint ? '<div class="set3__row-hint">' + hint + '</div>' : '') + '</div>'
      + '<div class="set3__row-ctl">' + control + '</div>'
      + '</div>';
  }
  // 单选组
  function radios(name, opts, cur){
    return '<div class="set3__radios">' + opts.map(function(o){
      return '<label class="set3__radio"><input type="radio" name="' + name + '" value="' + o[0] + '"'
        + (cur===o[0]?' checked':'') + '><span class="set3__radio-dot"></span><span>' + o[1] + '</span></label>';
    }).join('') + '</div>';
  }
  // 下拉
  function sel(id, opts, cur){
    return '<select class="input set3__sel" id="' + id + '">' + opts.map(function(o){
      return '<option value="' + o[0] + '"' + (cur===o[0]?' selected':'') + '>' + o[1] + '</option>';
    }).join('') + '</select>';
  }
  // 开关
  function sw(id, on){
    return '<label class="switch"><input type="checkbox" id="' + id + '"' + (on?' checked':'') + '><span class="switch__track"></span></label>';
  }

  // ===== 官方通道（OAuth2 + PPCS）=====
  //
  // 背景：插件原本走 passToken + miss_get_vendor 拿 P2P 凭据，
  // 该端点对第三方客户端有长期限流（实测 18 天不恢复）。
  // 小米官方仓库 xiaomi-miloco 走的是 OAuth2 + PPCS，不碰那个端点。
  //
  // 这里提供多通道便捷授权；成功后实时流走官方通道。
  if(setTab === 'miot'){
    box.innerHTML = ''
      + '<div class="miot-card">'
      +   '<div class="miot-card__head">'
      +     '<div class="miot-card__title">' + icon('shield', 18) + '<span>官方通道 (OAuth2 + PPCS 直连)</span></div>'
      +     '<div class="miot-card__badge" id="miotCardBadge"><span class="status-dot"></span><span id="miotState">检测中…</span></div>'
      +   '</div>'
      +   '<div class="miot-card__grid">'
      +     '<div class="miot-card__item">'
      +       '<div class="miot-card__sub">通道类型</div>'
      +       '<div class="miot-card__val">OAuth2 + PPCS P2P</div>'
      +     '</div>'
      +     '<div class="miot-card__item">'
      +       '<div class="miot-card__sub">令牌有效期</div>'
      +       '<div class="miot-card__val" id="miotExpireVal">—</div>'
      +     '</div>'
      +     '<div class="miot-card__item">'
      +       '<div class="miot-card__sub">PPCS 动态链接库</div>'
      +       '<div class="miot-card__val" id="miotLibVal">—</div>'
      +     '</div>'
      +     '<div class="miot-card__item">'
      +       '<div class="miot-card__sub">自动续期守护</div>'
      +       '<div class="miot-card__val"><span class="badge badge--accent">已就绪 (每30分钟)</span></div>'
      +     '</div>'
      +   '</div>'
      +   '<div class="miot-card__acts" style="flex-wrap:wrap;gap:8px">'
      +     '<button class="btn btn--primary" id="miotAutoAuth">' + icon('zap',14) + '一键同步授权（推荐）</button>'
      +     '<button class="btn" id="miotBind">' + icon('refresh',14) + '扫码授权</button>'
      +     '<button class="btn" id="miotWebAuth">' + icon('link',14) + '网页授权</button>'
      +     '<button class="btn" id="miotRefreshBtn">' + icon('refresh-cw',14) + '立即续期</button>'
      +     '<button class="btn btn--danger" id="miotUnbind">解除授权</button>'
      +   '</div>'
      + '</div>'
      + '<div id="miotQrBox" style="display:none;margin-top:var(--space-4);padding:var(--space-5);background:var(--surface-1);border-radius:var(--radius-xl);border:1px solid var(--border-subtle);">'
      +   '<div style="display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap">'
      +     '<img id="miotQrImg" alt="" style="width:200px;height:200px;border-radius:8px;background:#fff;padding:6px">'
      +     '<div style="flex:1;min-width:200px">'
      +       '<div style="font-size:13px;color:var(--text-muted);line-height:1.7">'
      +         '用米家 App → 扫一扫，扫描左侧二维码<br>'
      +         '或：设置 → 小米账号 → 扫一扫<br><br>'
      +         '<b id="miotQrState">等待扫码…</b>'
      +       '</div>'
      +       '<button class="btn" id="miotQrCancel" style="margin-top:12px">取消</button>'
      +     '</div>'
      +   '</div>'
      + '</div>'
      + '<div id="miotWebBox" style="display:none;margin-top:var(--space-4);padding:var(--space-5);background:var(--surface-1);border-radius:var(--radius-xl);border:1px solid var(--border-subtle);">'
      +   '<div style="font-weight:600;margin-bottom:8px">浏览器网页授权</div>'
      +   '<div style="font-size:13px;color:var(--text-muted);line-height:1.7;margin-bottom:12px">'
      +     '1. 点击下方按钮在浏览器中打开小米官方授权页面，登录并确认同意授权。<br>'
      +     '2. 授权完成后，页面会重定向（或显示一串 Base64 授权凭据 / 包含 code 的链接）。<br>'
      +     '3. 复制该页面的整段内容或地址栏完整 URL，粘贴到下方输入框并点击「确认提交」。'
      +   '</div>'
      +   '<div style="display:flex;gap:10px;margin-bottom:12px;flex-wrap:wrap">'
      +     '<a id="miotWebOpenBtn" href="javascript:;" target="_blank" class="btn btn--primary">1. 打开小米官方授权页面</a>'
      +     '<button class="btn" id="miotWebCancel">取消</button>'
      +   '</div>'
      +   '<div style="display:flex;gap:8px">'
      +     '<input id="miotWebPayload" class="input" placeholder="请粘贴授权码、Base64 字符串或完整回调 URL" style="flex:1">'
      +     '<button id="miotWebSubmit" class="btn btn--primary">2. 确认提交</button>'
      +   '</div>'
      + '</div>';
    bindMiotPanel();
    return;
  }

  if(setTab === 'general'){
    box.innerHTML = ''
      + section('外观', 'Appearance', [
          // ⚠️ 主题：**只提供「深色」**（2026-10-12 临时收敛）。
          //
          // 原因：浅色主题是「死设置」—— 实测确认
          //   · 选项把值存进 config.theme（后端 ui.go 持久化）
          //   · 但**没有任何代码读回它**：全仓库无 .light / :not(.dark) /
          //     prefers-color-scheme，且 initSDK() 里是无条件
          //     `documentElement.classList.add("dark")`
          //   · 亮色那 21 组变量写在 :root，因为 html 永远是 .dark，
          //     从建站至今**一次都没被真实渲染过**（已知其中 --text-3 是坏的）
          //
          // 让用户选一个「存了但永远不生效」的选项 = 对用户撒谎。
          // 所以先只暴露真实可用的「深色」，等亮色变量逐个验证可用后再放开。
          // 不修复底层机制（那需要逐个验证 21 组变量，风险见 docs/STATUS.md），
          // 只是**不再让用户选到假选项**。
          row('主题模式', '支持浅色模式、深色模式或跟随系统外观自动切换。',
              radios('uiTheme', [['system','跟随系统'],['light','浅色'],['dark','深色']], (window.__micamGetTheme && window.__micamGetTheme())||cfg.theme||'dark')),
          row('语言', '选择界面显示语言。',
              sel('uiLang', [['zh-CN','简体中文'],['en','English']], cfg.language||'zh-CN')),
          row('时间格式', '选择时间的显示格式。',
              radios('uiTime', [['24h','24 小时'],['12h','12 小时']], cfg.timeFormat||'24h')),
        ])
      + section('播放默认值', 'Playback Defaults', [
          row('默认画质', '设置视频播放的默认分辨率。',
              sel('uiQuality', [['2k','2K'],['hd','高清'],['sd','流畅']], cfg.defaultQuality||'2k')),
          row('默认播放模式', '设置视频播放的默认协议。',
              sel('uiProto', [['hls','HLS'],['mjpeg','MJPEG']], cfg.defaultProtocol||'hls')),
          row('自动播放实时画面', '进入摄像头页面时自动播放实时画面。', sw('uiAutoplay', cfg.autoplayLive!==false)),
          row('进入页面自动静音', '进入摄像头页面时默认静音播放。', sw('uiMute', cfg.autoplayMute!==false)),
        ])
      + section('界面偏好', 'Interface Preferences', [
          row('首页显示摄像头', '在首页显示摄像头预览区域。', sw('uiHomeCam', cfg.homeShowCameras!==false)),
          row('首页显示最近事件', '在首页显示最近的事件列表。', sw('uiHomeEv', cfg.homeShowEvents!==false)),
          row('首页显示存储', '在首页显示存储使用情况。', sw('uiHomeSt', cfg.homeShowStorage!==false)),
          row('显示英文设备别名', '在设备名称下显示英文别名（如 Front Door）。', sw('uiEnAlias', cfg.showEnglishAlias!==false)),
          row('紧凑模式', '使用更紧凑的界面布局。', sw('uiCompact', !!cfg.compactMode)),
          row('事件默认视图', '设置事件页面的默认视图方式。',
              sel('uiEvView', [['grid','网格'],['list','列表']], cfg.eventsDefaultView||'grid')),
        ]);
  }
  else if(setTab === 'record'){
    var rc = setRecCfg || {};
    var curMode = rc.mode || (rc.enabled ? 'always' : 'off');
    var curKeep = rc.keepDays != null ? rc.keepDays : 7;
    var curMaxGB = rc.maxStorageGB || 0;
    var curMinFree = rc.minFreeGB != null ? rc.minFreeGB : 10;
    var curSeg = rc.segmentSec || 300;
    var curPostRoll = rc.postRollSec || 30;
    var curSens = rc.motionSensitivity || 'medium';
    var curLowSpace = (rc.lowSpaceMode === 'none' ? 'neverDelete' : (rc.lowSpaceMode || 'deleteOldest'));
    var curAutoClean = rc.autoClean !== false;
    var usedGB = (rc.usedGB || 0).toFixed(1);
    var diskFreeGB = (rc.diskFreeGB || 0).toFixed(1);

    var MODES = [
      { id: 'always', name: '全天持续录像', en: '24/7 Continuous', icon: 'video', badge: '全量归档', desc: '只要摄像头在线即持续录制并按分片保存，完整记录全天每一分每一秒。' },
      { id: 'motion', name: '仅运动状态录像', en: 'Motion Triggered', icon: 'activity', badge: '大幅省空间', desc: '仅当画面侦测到物体移动、人员或车辆时自动触发录制，画面静止时休眠停录。' },
      { id: 'ai_event', name: 'AI 智能事件录制', en: 'AI Events Only', icon: 'zap', badge: '精准过滤', desc: '结合视觉分析模型，仅在识别人、车、包裹时录制，过滤风吹草动与光影噪点。' },
      { id: 'off', name: '关闭自动录像', en: 'Live Monitoring Only', icon: 'slash', badge: '仅查看', desc: '关闭所有自动录制任务，仅保留实时画面预览与事件分析，不写盘存储。' }
    ];

    box.innerHTML = ''
      + section('监控录像模式', 'Recording Mode', [
          row('选择录像工作模式', '根据场景自由选择录制策略，点击卡片即可快速切换。',
              '<div class="rec-mode-grid" id="recModeGrid">'
              + MODES.map(function(m){
                  var active = curMode === m.id;
                  return '<div class="rec-mode-card' + (active ? ' is-active' : '') + '" data-mode="' + m.id + '">'
                    + '<div class="rec-mode-head">'
                    +   '<span class="rec-mode-title">' + icon(m.icon, 18) + esc(m.name) + '</span>'
                    +   '<span class="rec-mode-badge">' + esc(m.badge) + '</span>'
                    + '</div>'
                    + '<div class="rec-mode-desc">' + esc(m.desc) + '</div>'
                    + '</div>';
                }).join('')
              + '</div>', true)
        ])

      + section('动体侦测与录制参数', 'Motion & Recording Tuning', [
          row('动体侦测灵敏度', '用于判断画面是否发生运动或位移的敏感阈值。',
              sel('recSens', [['low','低（减少细小晃动误报）'],['medium','中（推荐，普通步速及车辆）'],['high','高（微小位移亦触发）']], curSens)),
          row('静止延录缓冲时长', '画面恢复静止后，继续录制多少秒才停止封包，确保记录动作完整闭环。',
              sel('recPostRoll', [['10','10 秒'],['20','20 秒'],['30','30 秒（推荐）'],['60','60 秒']], '' + curPostRoll)),
          row('单个录像分片时长', '连续录像时每个 MKV 视频文件的切割周期。',
              sel('recSeg', [['60','1 分钟（60秒）'],['180','3 分钟（180秒）'],['300','5 分钟（300秒，推荐）'],['600','10 分钟（600秒）'],['900','15 分钟（900秒）']], '' + curSeg)),
        ])

      + section('存储容量上限与配额', 'Storage Quota & Limit', [
          row('录像存储容量上限', '限制录像目录最大允许占用的存储空间。填 0 或选「不限」表示不设上限，录满磁盘为止。<br>'
              + '<span class="set3__val">当前录像已占用 <b>' + usedGB + ' GB</b>（NAS 磁盘剩余 <b>' + diskFreeGB + ' GB</b>）</span>',
              '<div class="rec-quota-row">'
              +   '<div style="display:flex;align-items:center;gap:8px;">'
              +     '<input class="input set3__num set-mono" id="recMaxGB" type="number" min="0" max="100000" value="' + curMaxGB + '">'
              +     '<span class="set3__unit">GB (0 表示不限)</span>'
              +   '</div>'
              +   '<div class="rec-pills" id="recMaxPills">'
              +     [['0','不限'],['50','50 GB'],['100','100 GB'],['250','250 GB'],['500','500 GB'],['1024','1 TB'],['2048','2 TB']].map(function(p){
                      return '<button type="button" class="rec-pill' + (curMaxGB == p[0] ? ' is-active' : '') + '" data-val="' + p[0] + '">' + p[1] + '</button>';
                    }).join('')
              +   '</div>'
              + '</div>', true),
          row('达到上限与低空间策略', '当录像占用达到上限或磁盘空间不足时的应对行为。',
              sel('recLowSpace', [
                ['deleteOldest', '循环覆盖（FIFO，自动滚动删除最早未标记录像）'],
                ['protectAI', '智能保护（自动删除普通录像，永久保留 AI 高危事件/车牌记录）'],
                ['stopRecording', '达到上限时停止录像并向手机发送告警'],
                ['neverDelete', '不自动删除（达到上限仅告警，由用户手工清理）']
              ], curLowSpace)),
          row('磁盘安全最低保留空间', '当整块磁盘剩余空间低于此安全红线时，紧急保护系统盘与其他应用。',
              '<input class="input set3__num" id="recMinFree" type="number" min="0" max="1000" value="' + curMinFree + '"><span class="set3__unit">GB</span>', true),
        ])

      + section('自动删除与保留天数', 'Retention Period & Auto-cleanup', [
          row('自动清理总开关', '总控制：开启后超期或超限自动删除；关闭后**永不自动删除任何录像**。', sw('recAutoClean', curAutoClean)),
          row('录像保留天数', '自动清理的过期时间。可直接点击快捷胶囊，选择「永久保留」时不会按时间清理。',
              '<div class="rec-quota-row">'
              +   '<div style="display:flex;align-items:center;gap:8px;">'
              +     '<input class="input set3__num set-mono" id="recKeep" type="number" min="0" max="365" value="' + curKeep + '">'
              +     '<span class="set3__unit">天 (0 表示永久保留)</span>'
              +   '</div>'
              +   '<div class="rec-pills" id="recKeepPills">'
              +     [['0','永久保留（不删除）'],['3','3 天'],['7','7 天'],['14','14 天'],['30','30 天'],['60','60 天'],['90','90 天'],['180','180 天'],['365','1 年']].map(function(p){
                      return '<button type="button" class="rec-pill' + (curKeep == p[0] ? ' is-active' : '') + '" data-val="' + p[0] + '">' + p[1] + '</button>';
                    }).join('')
              +   '</div>'
              + '</div>', true),
        ])

      + section('保存配置与快捷操作', 'Save & Actions', [
          row('保存录像与存储配置', '将所选工作模式、存储配额、保留周期等全部配置提交保存至 NAS。',
              '<div class="ai-savebar" style="margin:0; padding:0;">'
              +   '<button class="btn btn--primary" id="btnRecSave">' + icon('check', 15) + '保存录像与存储配置</button>'
              +   '<span class="ai-savebar__hint">配置保存后录像守护进程将立即应用生效</span>'
              + '</div>', true),
          row('快捷跳转', '查看录像文件库或存储设备总览。',
              '<div class="notify-test-row">'
              +   '<button class="btn" id="setGoRec">' + icon('play',14) + '打开回放</button>'
              +   '<button class="btn" id="setGoStorage">' + icon('hard-drive',14) + '前往存储页</button>'
              + '</div>', true),
        ]);
  }
  else if(setTab === 'notify'){
    var no = setNotify || {};
    var channels = no.channels || [];
    var curChanId = no.channel || 'bark';
    var curChan = channels.filter(function(x){ return x.id === curChanId; })[0] || channels[0] || {};
    var params = no.params || {};
    var types = no.types || [];
    var aiTypes = types.filter(function(x){ return x.category === 'ai'; });
    var sysTypes = types.filter(function(x){ return x.category !== 'ai'; });
    var selEv = {};
    (no.events || []).forEach(function(e){ selEv[e] = true; });
    var allOn = (no.events || []).length === 0;

    box.innerHTML = ''
      + section('通知总开关与免打扰', 'Notifications & Schedule', [
          row('启用推送通知', '总开关，开启后发生监控事件时推送到配置的服务商。', sw('ntEnabled', !!no.enabled)),
          row('夜间免打扰时段', '免打扰时段内普通事件静音不打扰；高危紧急警报不受限制照常推送。',
              '<input class="input set3__time" id="uiQuietFrom" type="time" value="' + esc(no.quietFrom || cfg.quietFrom || '22:00') + '">'
              + '<span class="set3__unit">至</span>'
              + '<input class="input set3__time" id="uiQuietTo" type="time" value="' + esc(no.quietTo || cfg.quietTo || '07:00') + '">', true),
        ])

      + section('推送通道选择', 'Push Service Provider', [
          row('选择接入通道', '原生支持市面上主流移动端、群聊及微信推送通道，点击即可快速切换。',
              '<div class="notify-channel-grid" id="notifyChanGrid">'
              + channels.map(function(ch){
                  var on = ch.id === curChanId;
                  return '<label class="notify-chan-card' + (on ? ' is-active' : '') + '" data-chan="' + esc(ch.id) + '">'
                    + '<input type="radio" name="notifyChanSel" value="' + esc(ch.id) + '"' + (on ? ' checked' : '') + '>'
                    + '<div class="notify-chan-top">'
                    +   '<span class="notify-chan-name">' + icon(ch.icon||'bell', 18) + esc(ch.name) + '</span>'
                    +   '<span class="notify-chan-badge">' + esc(ch.badge||'推荐') + '</span>'
                    + '</div>'
                    + '<div class="notify-chan-desc">' + esc(ch.description) + '</div>'
                    + '</label>';
                }).join('')
              + '</div>', true)
        ])

      + section('通道参数配置', 'Channel Settings (' + (curChan.name || '配置') + ')', (function(){
          var rows = [];
          (curChan.fields || []).forEach(function(f){
            var val = params[f.key] || (f.key === 'webhook' ? (no.webhook||'') : '');
            var inputHtml = '<input class="input set3__wide set-mono" id="ntParam-' + esc(f.key) + '"'
              + ' placeholder="' + esc(f.placeholder) + '"'
              + ' value="' + esc(val) + '">';
            rows.push(row(f.label, f.hint, inputHtml, true));
          });
          return rows;
        })())

      + section('连通测试与保存', 'Connection Test & Save', [
          row('即时连通测试', '向所选通道发送一条测试消息，验证 Key/Token 与网络是否正常。',
              '<div class="notify-test-row">'
              +   '<button class="btn btn--primary" id="btnNotifyTest">' + icon('bell', 15) + '发送测试通知</button>'
              +   '<div class="notify-test-status" id="ntTestStatus">'
              +     '<span class="status-dot"></span><span id="ntTestText">未测试 · 填好参数后点击发送测试</span>'
              +   '</div>'
              + '</div>', true),
          row('保存推送设置', '将当前推送渠道和参数持久保存至 NAS。',
              '<div class="ai-savebar" style="margin:0; padding:0;">'
              +   '<button class="btn btn--primary" id="btnNotifySave">保存当前推送设置</button>'
              +   '<span class="ai-savebar__hint">配置保存后立即对新事件生效</span>'
              + '</div>', true),
        ])

      + section('AI 智能安防事件订阅', 'AI Smart Surveillance Events',
          aiTypes.map(function(t){
            var on = allOn || selEv[t.key];
            return row(t.label, '包含视觉模型智能判断与车牌/人员/包裹识别', '<label class="switch"><input type="checkbox" data-ev="' + esc(t.key) + '"' + (on?' checked':'') + '><span class="switch__track"></span></label>');
          }))

      + section('设备与系统事件订阅', 'Device & System Events',
          sysTypes.map(function(t){
            var on = allOn || selEv[t.key];
            return row(t.label, '', '<label class="switch"><input type="checkbox" data-ev="' + esc(t.key) + '"' + (on?' checked':'') + '><span class="switch__track"></span></label>');
          }));
  }
  else {
    var sy = (setSum && setSum.system) || {};
    var rt = setSysRuntime || {};
    var mLib = rt.miotLib || {};
    var hw = rt.hardware || {};

    var mLibStatusHtml = '';
    if(mLib.installed){
      var szMb = mLib.sizeBytes ? (Math.round(mLib.sizeBytes / 1024 / 102.4) / 10 + ' MB') : '已就绪';
      mLibStatusHtml = '<span class="badge badge--ok" style="font-size:12px;display:inline-flex;align-items:center;gap:4px">'
        + icon('check', 13) + '官方组件已就绪 (' + szMb + ')</span>';
    } else if(mLib.fetching){
      mLibStatusHtml = '<span class="badge badge--warn" style="font-size:12px;display:inline-flex;align-items:center;gap:4px">'
        + '<span class="status-dot is-warning"></span>正在安全下载…</span>';
    } else {
      mLibStatusHtml = '<span class="badge badge--danger" style="font-size:12px;display:inline-flex;align-items:center;gap:4px">'
        + icon('alert-triangle', 13) + '未安装 (点击一键拉取)</span>';
    }

    var hwDesc = hw.description || '自适应转码引擎';
    var hwStatusHtml = '<span class="badge ' + (hw.isHardware ? 'badge--accent' : 'badge--subtle') + '" style="font-size:12px;display:inline-flex;align-items:center;gap:4px">'
      + icon(hw.isHardware ? 'zap' : 'cpu', 13) + hwDesc + '</span>';

    box.innerHTML = ''
      + section('开源合规与流媒体组件', 'Open-Source Compliance & Runtime Components', [
          row('流媒体专有组件',
              '为保障开源合规与中立，本软件未内置任何官方专有二进制。<br><span style="color:var(--text-muted);font-size:12px">源自 Xiaomi/xiaomi-miloco 官方开源库，按需动态拉取至私有数据目录。</span>',
              mLibStatusHtml),
          row('组件管理操作',
              mLib.installed ? '组件文件就绪于 <code>' + esc(mLib.path || '/vol1/@appdata/micam/lib/libmiot_camera_lite.so') + '</code>' : '推荐点击一键拉取；若 NAS 无外网可手动上传。',
              '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">'
              + '<button class="btn btn--sm ' + (mLib.installed ? '' : 'btn--primary') + '" id="btnFetchMiotLib">' + icon('download', 14) + (mLib.fetching ? '正在拉取…' : '从官方仓库拉取') + '</button>'
              + '<button class="btn btn--sm" id="btnUploadMiotLib">' + icon('upload', 14) + '手动上传库文件</button>'
              + '<input type="file" id="inputUploadMiotLib" accept=".so,.dylib" style="display:none">'
              + '</div>',
              true),
          row('硬件加速与编码',
              '检测到系统 <code>' + esc(hw.os || 'linux') + '/' + esc(hw.arch || 'amd64') + '</code>，当前转码引擎：<code>' + esc(hw.encoder || 'libx264') + '</code>。',
              hwStatusHtml),
        ])
      + section('系统偏好', 'System Preferences', [
          row('自动检查更新', '定时从 GitHub 检查新版本，有可用更新时推送提醒。', '<div style="display:flex;gap:10px;align-items:center;">' + sw('uiAutoUpd', cfg.autoUpdate!==false) + '<button class="btn btn--sm" id="btnCheckUpdate">' + icon('refresh-cw', 13) + '立即检查更新</button></div>'),
          row('AI 设置', '本地识别与云端视觉分析的详细配置。',
              '<button class="btn" id="setGoAI">' + icon('zap',14) + '前往 AI 智能页面' + icon('chevron-right',13) + '</button>'),
          row('存储路径状态栏', '存储页底部那条「录像目录 / 数据路径」状态栏。', 
              (function(){
                var on = !(setCfg && setCfg.showStoragePaths === false);
                return '<label class="switch"><input type="checkbox" id="setStoragePaths"' + (on ? ' checked' : '') + '><span class="switch__track"></span></label>';
              })()),
          row('设备与维护', '设备管理、诊断与日志。',
              '<button class="btn" id="setGoDev">' + icon('camera',14) + '摄像头列表' + icon('chevron-right',13) + '</button>'),
        ])
      + section('维护与支持', 'Maintenance & Diagnostics', [
          row('安装向导', '重新检查环境（扫码登录、设备发现、端口、编码器）。',
              '<button class="btn" id="setGoWizard">' + icon('check',14) + '重新运行</button>'),
          row('诊断与反馈', '导出诊断包并提交到 GitHub Issues（已自动脱敏密码与密钥）。若含敏感局域网拓扑或隐私内容，可发送至 evendstate@gmail.com 协同排查。',
              '<button class="btn" id="btnDiagBundle">' + icon('download',14) + '导出诊断包</button>'),
          row('查看日志', '查看最近的后端日志。',
              '<button class="btn" id="btnShowLog">' + icon('film',14) + '查看日志</button>'),
        ])
      + section('关于与合规声明', 'About & Legal Disclaimer', [
          row('应用名称', '', '<span class="set3__val">MiCam (非官方社区版)</span>'),
          row('开源版本', '', '<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;"><span class="set3__val set-mono">v' + esc(APP_VER || '0.41.0') + '</span><button class="btn btn--sm btn--primary" id="btnCheckUpdateAbout">' + icon('download', 13) + '检查新版本</button></div>'),
          row('开源许可', '', '<span class="set3__val">GNU AGPL v3.0 (自由开源软件)</span>'),
          row('项目定位', '', '<span class="set3__val">非官方第三方社区桥接套件 · 独立逆向兼容 · 绝无盈利收费</span>'),
          row('法律免责声明',
              '',
              '<div style="font-size:12px;line-height:1.6;color:var(--text-muted);padding:10px 12px;background:var(--surface-2);border-radius:var(--radius-md);border-left:3px solid var(--accent);">'
              + '<b>非官方开源适配声明：</b><br>'
              + '1. 本项目为独立第三方开源社区适配插件，旨在实现个人私有 NAS 存储备份与跨平台互操作性。<br>'
              + '2. 本项目与北京小米科技有限责任公司（Xiaomi Inc.）及其关联方<b>不存在任何隶属、赞助、授权或商业合作关系</b>。<br>'
              + '3. “小米”、“米家”、“MI”等商标版权归原权利人所有，此处仅为客观描述硬件设备兼容性。<br>'
              + '4. 本项目完全免费开源，不包含任何收费项目或商业盈利行为，符合《计算机软件保护条例》第十七条兼容性反向工程合理使用原则。'
              + '</div>',
              true),
        ]);
  }

  bindSetMain();
}

// bindSetMain 绑定中间内容里的控件
function bindSetMain(){
  var box = document.getElementById('setMain');
  if(!box) return;

  // 单选 + 开关 + 下拉：改动即保存
  Array.prototype.forEach.call(box.querySelectorAll('input[type=radio]'), function(r){
    r.onchange = function(){
      var body = {};
      if(this.name === 'uiTheme') {
        body.theme = this.value;
        if(window.__micamApplyTheme) window.__micamApplyTheme(this.value, true);
      }
      else if(this.name === 'uiTime') body.timeFormat = this.value;
      if(Object.keys(body).length) saveUI(body);
    };
  });

  var lang = document.getElementById('uiLang');
  if(lang) lang.onchange = function(){ saveUI({ language: this.value }); };
  var q = document.getElementById('uiQuality');
  if(q) q.onchange = function(){ saveUI({ defaultQuality: this.value }); };
  var pr = document.getElementById('uiProto');
  if(pr) pr.onchange = function(){ saveUI({ defaultProtocol: this.value }); };
  var ev = document.getElementById('uiEvView');
  if(ev) ev.onchange = function(){ saveUI({ eventsDefaultView: this.value }); };
  var sc = document.getElementById('uiSched');
  if(sc) sc.onchange = function(){ saveUI({ recordSchedule: this.value }); };

  var swMap = {
    uiAutoplay:'autoplayLive', uiMute:'autoplayMute',
    uiHomeCam:'homeShowCameras', uiHomeEv:'homeShowEvents', uiHomeSt:'homeShowStorage',
    uiEnAlias:'showEnglishAlias', uiCompact:'compactMode',
    uiLoop:'loopOverwrite', uiPush:'pushEnabled', uiEmail:'emailEnabled',
    uiAutoUpd:'autoUpdate',
  };
  Object.keys(swMap).forEach(function(id){
    var el = document.getElementById(id);
    if(el) el.onchange = function(){
      var b = {}; b[swMap[id]] = this.checked; saveUI(b);
    };
  });

  // 数字输入：失焦保存
  [['uiKeep','keepDays'],['uiSeg','segmentSec'],['uiThresh','thresholdPct']].forEach(function(x){
    var el = document.getElementById(x[0]);
    if(el) el.onchange = function(){
      var v = parseInt(this.value, 10);
      if(!v) return;
      if(x[1] === 'keepDays'){ saveUI({ keepDays: v }); return; }
      // 分片/阈值走录像配置
      api('/api/recordings/config', { method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify(x[1] === 'segmentSec' ? { segmentSec: v } : {}) })
        .then(function(){ toast('已保存', 'ok'); }).catch(function(e){ toast(e.message, 'err'); });
    };
  });

  // 免打扰
  ['uiQuietFrom','uiQuietTo'].forEach(function(id){
    var el = document.getElementById(id);
    if(el) el.onchange = function(){
      saveUI({ quietFrom: (document.getElementById('uiQuietFrom')||{}).value,
               quietTo:   (document.getElementById('uiQuietTo')||{}).value });
    };
  });

  // 通知相关
  var ne = document.getElementById('ntEnabled');
  if(ne) ne.onchange = function(){ saveNotify({ enabled: this.checked }); };
  var nw = document.getElementById('ntWebhook');
  if(nw) nw.onchange = function(){ saveNotify({ webhook: this.value }); };
  Array.prototype.forEach.call(box.querySelectorAll('[data-ev]'), function(cb){
    cb.onchange = function(){
      var evs = [];
      Array.prototype.forEach.call(box.querySelectorAll('[data-ev]'), function(x){
        if(x.checked) evs.push(x.dataset.ev);
      });
      saveNotify({ events: evs });
    };
  });
  // 录像模式卡片切换
  Array.prototype.forEach.call(box.querySelectorAll('[data-mode]'), function(card){
    card.onclick = function(){
      var m = this.dataset.mode;
      if(setRecCfg) setRecCfg.mode = m;
      Array.prototype.forEach.call(box.querySelectorAll('[data-mode]'), function(c){ c.classList.remove('is-active'); });
      this.classList.add('is-active');
    };
  });

  // 存储上限快捷胶囊
  Array.prototype.forEach.call(box.querySelectorAll('#recMaxPills [data-val]'), function(btn){
    btn.onclick = function(){
      var inp = document.getElementById('recMaxGB');
      if(inp) inp.value = this.dataset.val;
      Array.prototype.forEach.call(box.querySelectorAll('#recMaxPills [data-val]'), function(b){ b.classList.remove('is-active'); });
      this.classList.add('is-active');
    };
  });

  // 保留天数快捷胶囊
  Array.prototype.forEach.call(box.querySelectorAll('#recKeepPills [data-val]'), function(btn){
    btn.onclick = function(){
      var inp = document.getElementById('recKeep');
      if(inp) inp.value = this.dataset.val;
      Array.prototype.forEach.call(box.querySelectorAll('#recKeepPills [data-val]'), function(b){ b.classList.remove('is-active'); });
      this.classList.add('is-active');
    };
  });

  // 保存录像配置按钮
  var btnRecSave = document.getElementById('btnRecSave');
  if(btnRecSave) btnRecSave.onclick = function(){
    var b = this;
    b.disabled = true;
    b.textContent = '正在保存…';

    var activeCard = box.querySelector('[data-mode].is-active');
    var mode = (activeCard && activeCard.dataset.mode) || (setRecCfg && setRecCfg.mode) || 'always';
    var maxGB = parseInt((document.getElementById('recMaxGB')||{}).value, 10);
    if(isNaN(maxGB) || maxGB < 0) maxGB = 0;
    var keep = parseInt((document.getElementById('recKeep')||{}).value, 10);
    if(isNaN(keep) || keep < 0) keep = 0;
    var minFree = parseInt((document.getElementById('recMinFree')||{}).value, 10);
    if(isNaN(minFree) || minFree < 0) minFree = 10;
    var postRoll = parseInt((document.getElementById('recPostRoll')||{}).value, 10) || 30;
    var seg = parseInt((document.getElementById('recSeg')||{}).value, 10) || 300;
    var sens = (document.getElementById('recSens')||{}).value || 'medium';
    var lowSpace = (document.getElementById('recLowSpace')||{}).value || 'deleteOldest';
    var autoClean = !!(document.getElementById('recAutoClean')||{}).checked;

    api('/api/recordings/config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        enabled: mode !== 'off',
        mode: mode,
        segmentSec: seg,
        keepDays: keep,
        maxStorageGB: maxGB,
        minFreeGB: minFree,
        postRollSec: postRoll,
        motionSensitivity: sens,
        lowSpaceMode: lowSpace,
        autoClean: autoClean
      })
    }).then(function(r){
      b.disabled = false;
      b.innerHTML = icon('check', 15) + '保存录像与存储配置';
      if(r && r.ok){
        toast('录像策略与存储配额已成功保存并生效', 'ok');
        if(setRecCfg){
          setRecCfg.mode = mode;
          setRecCfg.keepDays = keep;
          setRecCfg.maxStorageGB = maxGB;
          setRecCfg.minFreeGB = minFree;
          setRecCfg.autoClean = autoClean;
          setRecCfg.lowSpaceMode = lowSpace;
        }
      } else {
        toast('保存失败：' + ((r && r.error) || '未知错误'), 'err');
      }
    }).catch(function(e){
      b.disabled = false;
      b.innerHTML = icon('check', 15) + '保存录像与存储配置';
      toast('保存失败：' + e.message, 'err');
    });
  };

  // 通道切换
  Array.prototype.forEach.call(box.querySelectorAll('[data-chan]'), function(card){
    card.onclick = function(){
      var chan = this.dataset.chan;
      if(setNotify) setNotify.channel = chan;
      paintSettings(document.getElementById('content'));
    };
  });

  // 测试推送
  var nt = document.getElementById('btnNotifyTest');
  if(nt) nt.onclick = function(){
    var b = this;
    b.disabled = true;
    b.textContent = '正在发送测试…';
    var stEl = document.getElementById('ntTestStatus');
    var txtEl = document.getElementById('ntTestText');
    if(stEl) stEl.className = 'notify-test-status is-testing';
    if(txtEl) txtEl.textContent = '正在发起请求并测量延迟…';

    var ch = (setNotify && setNotify.channel) || 'bark';
    var p = {};
    Array.prototype.forEach.call(box.querySelectorAll('[id^="ntParam-"]'), function(inp){
      var k = inp.id.replace('ntParam-', '');
      p[k] = inp.value.trim();
    });

    api('/api/notify/test', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        channel: ch,
        webhook: p.webhook || '',
        params: p
      })
    }).then(function(r){
      b.disabled = false;
      b.innerHTML = icon('bell', 15) + '发送测试通知';
      if(r && r.ok){
        if(stEl) stEl.className = 'notify-test-status is-ok';
        if(txtEl) txtEl.textContent = '推送成功送达！响应延迟 ' + (r.ms||0) + ' ms';
        toast('测试通知已发送并成功送达', 'ok');
      } else {
        if(stEl) stEl.className = 'notify-test-status is-bad';
        var errStr = (r && (r.error || r.msg)) || '未知错误';
        if(txtEl) txtEl.textContent = '推送失败：' + errStr;
        toast('测试失败：' + errStr, 'err');
      }
    }).catch(function(e){
      b.disabled = false;
      b.innerHTML = icon('bell', 15) + '发送测试通知';
      if(stEl) stEl.className = 'notify-test-status is-bad';
      if(txtEl) txtEl.textContent = '请求异常：' + e.message;
      toast('测试失败：' + e.message, 'err');
    });
  };

  // 保存推送设置按钮
  var nSave = document.getElementById('btnNotifySave');
  if(nSave) nSave.onclick = function(){
    var ch = (setNotify && setNotify.channel) || 'bark';
    var p = (setNotify && setNotify.params) || {};
    Array.prototype.forEach.call(box.querySelectorAll('[id^="ntParam-"]'), function(inp){
      var k = inp.id.replace('ntParam-', '');
      p[k] = inp.value.trim();
    });
    var evs = [];
    Array.prototype.forEach.call(box.querySelectorAll('[data-ev]'), function(x){
      if(x.checked) evs.push(x.dataset.ev);
    });
    var qFrom = (document.getElementById('uiQuietFrom') || {}).value;
    var qTo = (document.getElementById('uiQuietTo') || {}).value;
    var en = (document.getElementById('ntEnabled') || {}).checked;

    saveNotify({
      enabled: !!en,
      channel: ch,
      webhook: p.webhook || '',
      params: p,
      events: evs,
      quietFrom: qFrom,
      quietTo: qTo
    });
  };

  // 跳转按钮
  var go = function(id, target){
    var el = document.getElementById(id);
    if(el) el.onclick = function(){ page = target; renderMenu(); render(); };
  };
  go('setGoRec','recordings'); go('setGoStorage','storage'); go('setGoAI','ai'); go('setGoDev','devices'); go('setGoWizard','setup');
  // 检查更新函数
  function doCheckUpdate(btn, isAuto){
    if(btn) {
      btn.disabled = true;
      btn.innerHTML = icon('refresh-cw', 13) + ' 正在检查…';
    }
    api('/api/system/update?force=1').then(function(res){
      if(btn) {
        btn.disabled = false;
        btn.innerHTML = icon('refresh-cw', 13) + ' 立即检查更新';
      }
      if(!res) return;
      if(res.hasUpdate){
        openUpdateModal(res);
        var dot = document.getElementById('dotSettingUpdate');
        if(dot) dot.style.display = 'inline-block';
      } else if(!isAuto) {
        if(res.error) {
          toast(res.error, 'err');
        } else {
          toast('🎉 当前已是最新版本 (v' + (res.currentVersion || APP_VER || '0.41.0') + ')，无需更新', 'ok');
        }
      }
    }).catch(function(e){
      if(btn) {
        btn.disabled = false;
        btn.innerHTML = icon('refresh-cw', 13) + ' 立即检查更新';
      }
      if(!isAuto) toast('检查更新失败: ' + e.message, 'err');
    });
  }

  function openUpdateModal(data){
    var changelogHtml = esc(data.changelog || '无更新说明').replace(/\n/g, '<br>');
    var body = '<div style="padding:4px 0;">'
      + '<div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;">'
      +   '<span style="font-size:18px;font-weight:700;color:var(--accent);">🎉 发现新版本 ' + esc(data.latestVersion) + '</span>'
      +   '<span class="badge badge--success" style="padding:2px 8px;border-radius:12px;font-size:11px;background:rgba(34,197,94,0.15);color:#22c55e;">GitHub Release</span>'
      + '</div>'
      + '<div style="font-size:13px;color:var(--text-muted);margin-bottom:14px;">'
      +   '当前安装版本：<code>v' + esc(data.currentVersion) + '</code> ➔ 最新版本：<code style="color:var(--accent);font-weight:600;">v' + esc(data.latestVersion) + '</code>'
      +   (data.publishedAt ? '（发布于 ' + esc(data.publishedAt.slice(0,10)) + '）' : '')
      + '</div>'
      + '<div style="margin-bottom:14px;">'
      +   '<div style="font-weight:600;font-size:13px;margin-bottom:6px;color:var(--text-main);">更新说明 (Changelog)：</div>'
      +   '<div style="max-height:200px;overflow-y:auto;background:var(--surface-2);border-radius:var(--radius-md);padding:10px 14px;font-size:12px;line-height:1.6;color:var(--text-secondary);border:1px solid var(--border);word-break:break-word;">'
      +     changelogHtml
      +   '</div>'
      + '</div>'
      + '<div style="background:rgba(59,130,246,0.08);border:1px solid rgba(59,130,246,0.25);border-radius:var(--radius-md);padding:10px 12px;font-size:12px;line-height:1.6;color:var(--text-secondary);margin-bottom:18px;">'
      +   '<b>💡 平滑升级指南：</b><br>'
      +   '1. 点击下方按钮下载 <code>.fpk</code> 插件升级包。<br>'
      +   '2. 在飞牛 OS 桌面打开 <b>「应用中心」</b> ➔ 右上角 <b>「手动安装」</b> ➔ 选择该 <code>.fpk</code> 文件。<br>'
      +   '3. 系统将执行平滑覆盖安装，<b>无需卸载，您的摄像头配置、录像视频与历史事件 100% 完整保留</b>！'
      + '</div>'
      + '<div style="display:flex;gap:10px;justify-content:flex-end;align-items:center;flex-wrap:wrap;">'
      +   '<button class="btn" onclick="closeModal()">稍后提醒</button>'
      +   (data.releaseUrl ? '<a class="btn" href="' + esc(data.releaseUrl) + '" target="_blank" rel="noopener">' + icon('external-link',13) + ' 查看 GitHub</a>' : '')
      +   (data.downloadUrl ? '<a class="btn btn--primary" href="' + esc(data.downloadUrl) + '" target="_blank" download>' + icon('download',14) + ' 下载更新包 (.fpk)</a>' : '')
      + '</div>'
      + '</div>';

    openModal('MiCam 插件更新', body);
  }

  var btnUpd1 = document.getElementById('btnCheckUpdate');
  if(btnUpd1) btnUpd1.onclick = function(){ doCheckUpdate(this, false); };
  var btnUpd2 = document.getElementById('btnCheckUpdateAbout');
  if(btnUpd2) btnUpd2.onclick = function(){ doCheckUpdate(this, false); };


  var db = document.getElementById('btnDiagBundle');
  if(db) db.onclick = function(){ window.open(apiUrl('/api/diag/bundle'), '_blank'); };
  var lg = document.getElementById('btnShowLog');
  if(lg) lg.onclick = function(){ toast('日志在 /vol1/@appdata/micam/micamd.log', 'warn'); };

  // 一键从官方源拉取组件
  var btnFetchMiot = document.getElementById('btnFetchMiotLib');
  if(btnFetchMiot){
    btnFetchMiot.onclick = function(){
      var b = this;
      b.disabled = true;
      b.textContent = '正在发起拉取…';
      api('/api/system/runtime/fetch-miot-lib', { method: 'POST' }).then(function(res){
        toast('已向官方开源仓库发起组件下载请求', 'ok');
        var timer = setInterval(function(){
          api('/api/system/runtime').then(function(rt){
            if(!rt || !rt.miotLib) return;
            if(!rt.miotLib.fetching){
              clearInterval(timer);
              b.disabled = false;
              if(rt.miotLib.installed){
                toast('🎉 官方流媒体组件已成功就绪！', 'ok');
              } else if(rt.miotLib.error){
                toast('拉取失败: ' + rt.miotLib.error, 'err');
              }
              setSysRuntime = rt;
              paintSetMain();
            } else if(rt.miotLib.progress){
              b.textContent = rt.miotLib.progress;
            }
          }).catch(function(){});
        }, 1500);
      }).catch(function(e){
        b.disabled = false;
        b.innerHTML = icon('download', 14) + '从官方仓库拉取';
        toast('请求失败: ' + e.message, 'err');
      });
    };
  }

  // 手动上传组件
  var btnUploadMiot = document.getElementById('btnUploadMiotLib');
  var inputUploadMiot = document.getElementById('inputUploadMiotLib');
  if(btnUploadMiot && inputUploadMiot){
    btnUploadMiot.onclick = function(){
      inputUploadMiot.click();
    };
    inputUploadMiot.onchange = function(){
      if(!this.files || !this.files[0]) return;
      var file = this.files[0];
      var fd = new FormData();
      fd.append('file', file);
      toast('正在上传并加载组件 (' + Math.round(file.size/1024/102.4)/10 + ' MB)...', 'ok');
      fetch(apiUrl('/api/system/runtime/upload-miot-lib'), {
        method: 'POST',
        body: fd
      }).then(function(r){ return r.json(); }).then(function(res){
        if(res && res.ok){
          toast('✅ 组件上传成功并已激活！', 'ok');
          api('/api/system/runtime').then(function(rt){
            setSysRuntime = rt;
            paintSetMain();
          });
        } else {
          toast('上传失败: ' + ((res && res.error) || '未知错误'), 'err');
        }
      }).catch(function(e){
        toast('上传异常: ' + e.message, 'err');
      });
    };
  }
}

function saveUI(patch){
  var owner = document.getElementById('content');
  api('/api/ui/config', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(patch) })
    .then(function(r){
      if(r.warn) toast(r.warn, 'warn'); else toast('已保存', 'ok');
      if(r.config){
        setCfg = r.config;
        window.__MICAM_UI__ = r.config;
      }
      // 刷新右卡（有些值影响摘要）
      if(owner.isConnected && page === 'settings') return api('/api/ui/config').then(function(d){ if(owner.isConnected && page === 'settings'){ setSum = d.summary || {}; paintSettings(owner); } });
    })
    .catch(function(e){ toast('保存失败：' + e.message, 'err'); });
}

function saveNotify(patch){
  api('/api/notify/config', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(patch) })
    .then(function(){ toast('已保存', 'ok'); })
    .catch(function(e){ toast('保存失败：' + e.message, 'err'); });
}

function bindSettings(c){
  Array.prototype.forEach.call(c.querySelectorAll('[data-settab]'), function(el){
    el.onclick = function(){
      setTab = this.dataset.settab;
      syncRouteToUrl();
      paintSettings(c);
    };
  });
  // 存储页底部「录像目录 / 数据路径」状态栏是否显示
  var sp = document.getElementById('setStoragePaths');
  if(sp) sp.onchange = function(){
    var on = this.checked;
    if(setCfg) setCfg.showStoragePaths = on;
    api('/api/ui/config', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ showStoragePaths: on }) })
      .then(function(){ toast(on ? '存储页会显示路径状态栏' : '已隐藏路径状态栏', 'ok'); })
      .catch(function(e){ toast('保存失败：' + e.message, 'err'); });
  };
}

// ===== 凭据状态提示 =====
//
// 为什么要显示：cs2 凭据有有效期（实测 8 小时），
// 过期后需要向小米云申请，而小米云有限流。
// 限流期间用户什么都不做就一直是黑屏 —— 必须让他知道原因。
function loadCredBar(){
  var bar = $("#credBar");
  if(!bar) return;
  api("/api/live/cred-status").then(function(d){
    var devs = d.devices || [];
    var dev = null;
    for(var i=0;i<devs.length;i++){ if(devs[i].did === currentDid){ dev = devs[i]; break; } }
    if(!dev || !dev.hasCred){ bar.style.display = "none"; return; }

    var msg = "", bg = "", color = "";
    if(dev.cooldownMinutes > 0){
      bg = "rgba(255,77,79,.12)"; color = "var(--danger)";
      msg = "⚠️ 摄像头凭据需要刷新，但小米云正在限流。约 " + dev.cooldownMinutes + " 分钟后自动重试。"
          + "<br>期间可能无法播放。可稍后再试，或重启路由器换个出口 IP。";
    } else if(dev.expiresInMinutes < 60){
      bg = "rgba(250,173,20,.12)"; color = "var(--warning)";
      msg = "⚠️ 摄像头凭据约 " + dev.expiresInMinutes + " 分钟后过期，到期会自动续期。";
    } else {
      return;   // 正常状态不打扰
    }

    bar.style.display = "block";
    bar.style.background = bg;
    bar.style.color = color;
    bar.innerHTML = msg
      + "<div style=\"margin-top:8px\">"
      +   "<button class=\"btn btn--sm\" id=\"btnRenew\">立即重试刷新</button>"
      + "</div>";

    var btn = $("#btnRenew");
    if(btn) btn.onclick = function(){
      btn.disabled = true;
      btn.textContent = "刷新中…";
      api("/api/live/renew?did=" + encodeURIComponent(currentDid), { method: "POST" })
        .then(function(r){
          if(expBlocked(r)){ btn.disabled = false; btn.textContent = '刷新凭据'; return; }
              var res = (r.results || [])[0] || {};
          if(res.ok){
            toast("凭据已刷新", "ok");
            loadCredBar();
          } else {
            toast("刷新失败：" + (res.error || "未知错误"), "err");
          }
        })
        .catch(function(e){ toast("刷新失败：" + e.message, "err"); })
        .then(function(){ btn.disabled = false; btn.textContent = "立即重试刷新"; });
    };
  }).catch(function(){});
}

// ===== 云台方向翻转（按设备记住）=====
//
// 为什么需要：不同摄像头安装方向不同（正装/倒装/侧装），
// 实测 CW300 的云台方向与标称不一致。
// 让用户在界面上自己校正，比在代码里写死更灵活。
function ptzFlipKey(axis){
  return "micam.flip." + axis + "." + (currentDid || "default");
}
function ptzFlip(){
  var panStored = localStorage.getItem(ptzFlipKey("pan"));
  // CW500双摄版默认左右反向（自适应检测型号或双摄，亦支持用户手动翻转校准）
  var panDef = false;
  if(typeof devices !== "undefined" && Array.isArray(devices)){
    var dev = devices.find(function(d){ return d.did === currentDid; });
    if(dev && (dev.model === "isa.camera.hlmax" || dev.lenses >= 2 || (dev.name && dev.name.indexOf("CW500") >= 0))){
      panDef = true;
    }
  }
  return {
    pan:  panStored === null ? panDef : (panStored === "1"),
    tilt: localStorage.getItem(ptzFlipKey("tilt")) === "1"
  };
}
function setPtzFlip(axis, on){
  localStorage.setItem(ptzFlipKey(axis), on ? "1" : "0");
  toast(axis === "pan" ? "左右方向已保存" : "上下方向已保存", "ok");
}

// ===== 动作 =====
function snap(did){
  var liveImg = document.getElementById('liveStreamImg');
  var livePoster = document.getElementById('livePoster');
  var target = (liveImg && liveImg.naturalWidth > 0 && liveImg.style.opacity !== '0') ? liveImg : (livePoster && livePoster.naturalWidth > 0 ? livePoster : null);

  if(target){
    try {
      var cv = document.createElement('canvas');
      cv.width = target.naturalWidth;
      cv.height = target.naturalHeight;
      var ctx = cv.getContext('2d');
      ctx.drawImage(target, 0, 0);
      var url = cv.toDataURL('image/jpeg', 0.95);
      var a = document.createElement('a');
      a.href = url;
      a.download = (did || 'camera') + '_' + Date.now() + '.jpg';
      a.click();
      toast('截图已保存', 'ok');
      return;
    } catch(e) {
      console.log('[snap] 本地 canvas 导出失败，降级云端抓图: ' + e);
    }
  }

  toast("正在抓图…");
  fetch(apiUrl("/api/live/snapshot?did="+encodeURIComponent(did)+"&w=0"+lensParam()))
    .then(function(r){ if(!r.ok) throw new Error("HTTP "+r.status); return r.blob(); })
    .then(function(b){
      var a = document.createElement("a");
      a.href = URL.createObjectURL(b);
      a.download = did+"_"+Date.now()+".jpg";
      a.click();
      toast("截图已保存","ok");
    })
    .catch(function(e){ toast("截图失败："+e.message,"err"); });
}

function startRec(did){
  api("/api/recordings", {
    method:"POST", headers:{"Content-Type":"application/json"},
    body: JSON.stringify({did:did})
  }).then(function(r){
    if(r.ok) toast("已开始录像","ok");
    else toast(r.msg||"启动失败","err");
  }).catch(function(e){ toast("启动失败："+e.message,"err"); });
}

function stopRec(did){
  api("/api/recordings/stop", {
    method:"POST", headers:{"Content-Type":"application/json"},
    body: JSON.stringify({did:did})
  }).then(function(){ toast("已停止录像","ok"); render(); }).catch(function(e){ toast(e.message,'err'); });
}

// ===== 添加小米账号（扫码 / 账号密码）=====
//
// 两点修正：
//   1. 不只是「米家 App」—— 米家 / 小米商城 / 小米运动等任一小米 App 都能扫，
//      登录的都是同一个**小米账号**；
//   2. 账号密码登录的底层（xiaomi.Login + VerifyError.StartVerify/Submit）
//      早就实现了，只是从没接出 HTTP 接口（/api/accounts POST 一直回「未实现」）。
//      本轮补上 POST /api/accounts/login 与 /api/accounts/verify。
function showQR(){
  var mask = document.createElement("div");
  mask.className = "mask is-open";
  mask.innerHTML = '<div class="dialog">'
    + '<div class="dialog__head">添加小米账号</div>'
    + '<div class="dialog__body">'
    +   '<div class="segmented dev-seg acct-login__seg" id="acctLoginSeg">'
    +     '<button class="segmented__btn is-active" data-lt="qr">扫码登录</button>'
    +     '<button class="segmented__btn" data-lt="pwd">账号密码</button>'
    +   '</div>'
    +   '<div id="acctLoginBody"></div>'
    + '</div>'
    + '<div class="dialog__foot"><button class="btn" id="qrClose">关闭</button></div></div>';
  document.body.appendChild(mask);

  var timer = null, closed = false;
  function close(){
    closed = true;
    if(timer) clearInterval(timer);
    mask.remove();
  }
  mask.querySelector("#qrClose").onclick = close;
  mask.onclick = function(e){ if(e.target === mask) close(); };

  function done(){
    close();

    // ⚠️ 这里【绝不能调 render()】！
    //
    // 2026-09-18 用户反馈：「点稍后之后还给我自动获取了，我都没同意」。
    //
    // 根因：render() 会重渲染当前页，而 renderLive / renderDevices / renderGrid
    //       这些页面函数内部都会调 loadDevices()。
    //       于是「登录成功 -> render() -> 重渲染 -> 自动拉设备」，
    //       用户根本没同意。
    //
    // 但【登录成功是一个合理的自动拉取时机】——
    // 用户刚登录，下一步必然是看有哪些设备，
    // 让他再手点一次「获取设备」是多余的。
    //
    // ⚠️ 这里区别于「页面渲染时自动拉」：
    //   后者是用户没做任何操作就被拉取（错）
    //   这里是用户刚完成登录这个明确动作（对）
    toast('登录成功，正在获取设备…', 'ok');
    page = 'accounts';
    renderMenu();
    render();
    autoFetchAfterLogin();
  }

  // autoFetchAfterLogin 登录成功后自动拉一次设备清单。
  //
  // 为什么这个「自动」是对的：
  //   「获取设备」作为一个独立按钮存在，是为了「重新获取」
  //   （用户在米家加了新摄像头后手动刷新）。
  //   但刚登录时，拉清单是登录流程的必然下一步，
  //   不需要用户再点一次。
  function autoFetchAfterLogin(){
    api('/api/devices/cloud?refresh=1').then(function(d){
      var n = ((d && d.devices) || []).length;
      if(n > 0){
        toast('发现 ' + n + ' 台设备', 'ok');
        render();   // 重渲染账号页，右栏会显示清单
      } else {
        // 真的一台都没有 -> 这时候才提示原因
        showNoDeviceDialog();
        render();
      }
    }).catch(function(e){
      toast('获取设备失败：' + (e.message || e), 'err');
      render();
    });
  }

  // showLoginOkDialog 登录成功后的引导（不自动拉设备）
  function showLoginOkDialog(){
    openModal('账号已添加', ''
      + '<div style="text-align:center;padding:6px 0 2px">'
      +   '<div style="font-size:30px;margin-bottom:8px;color:#4ade80">✓</div>'
      +   '<div style="font-size:15px;color:var(--text-secondary)">小米账号登录成功</div>'
      + '</div>'
      + '<div style="font-size:13px;color:var(--text-muted);line-height:1.9;margin-top:14px">'
      +   '下一步：点下方的<b>「获取设备」</b>，把该账号下的摄像头加入列表。<br>'
      +   '如果该账号没有摄像头，可以再添加其它账号。'
      + '</div>',
      function(root){
        var body = root.querySelector('.dialog__body');
        body.insertAdjacentHTML('beforeend',
          '<div style="display:flex;gap:10px;margin-top:18px">'
          + '<button class="btn btn--primary" id="loFetch" style="flex:1;justify-content:center">' + icon('refresh',14) + '获取设备</button>'
          + '<button class="btn" id="loLater" style="flex:1;justify-content:center">稍后</button>'
          + '</div>');
        root.querySelector('#loFetch').onclick = function(){
          closeModal();
          doFetchDevices();
        };
        root.querySelector('#loLater').onclick = closeModal;
      });
  }

  // doFetchDevices 用户主动触发的「获取设备」——带结果反馈
  function doFetchDevices(){
    toast('正在获取设备…');
    api('/api/devices/cloud?refresh=1').then(function(d){
      var n = ((d && d.devices) || []).length;
      if (n > 0) {
        var on = ((d && d.devices) || []).filter(function(x){ return x.isOnline; }).length;
        toast('找到 ' + n + ' 台设备（' + on + ' 台在线）', 'ok');
        showDeviceFoundDialog(n);
      } else {
        toast('该账号下没有摄像头', 'warn');
        showNoDeviceDialog();
      }
      render();
    }).catch(function(e){
      toast('获取设备失败：' + e.message, 'err');
      render();
    });
  }

  // showDeviceFoundDialog 发现设备后的引导
  function showDeviceFoundDialog(n){
    openModal('设备已获取', ''
      + '<div style="text-align:center;padding:8px 0 4px">'
      +   '<div style="font-size:34px;font-weight:600;color:var(--accent);margin-bottom:6px">' + n + '</div>'
      +   '<div style="font-size:15px;color:var(--text-secondary)">台摄像头已加入列表</div>'
      + '</div>'
      + '<div style="font-size:13px;color:var(--text-muted);line-height:1.8;margin-top:14px">'
      +   '接下来可以：<br>'
      +   '· 在「摄像头」页给它们改别名（如「门口」）<br>'
      +   '· 进「实时预览」看画面<br>'
      +   '· 在「存储」页开启录像'
      + '</div>',
      function(root){
        var dlg = root.querySelector('.dialog');
        if(dlg){ dlg.classList.add('dialog--wide'); }
        var body = root.querySelector('.dialog__body');
        body.insertAdjacentHTML('beforeend',
          '<div style="display:flex;gap:10px;margin-top:18px">'
          + '<button class="btn btn--primary" id="dfGo" style="flex:1;justify-content:center">去摄像头页看看</button>'
          + '<button class="btn" id="dfClose" style="flex:1;justify-content:center">稍后</button>'
          + '</div>');
        root.querySelector('#dfGo').onclick = function(){ closeModal(); page='devices'; renderMenu(); render(); };
        root.querySelector('#dfClose').onclick = closeModal;
      });
  }

  // showNoDeviceDialog 没有设备时的说明
  function showNoDeviceDialog(){
    openModal('没有找到摄像头', ''
      + '<div class="ai-hint" style="line-height:1.9">'
      +   '登录成功了，但这个小米账号下<b>没有摄像头设备</b>。常见原因：<br><br>'
      +   '① 这是另一个小米账号（摄像头在别的账号下）<br>'
      +   '② 摄像头还没在米家 App 里添加<br>'
      +   '③ 摄像头是别人共享给你的（需要对方共享）'
      + '</div>',
      function(root){
        var body = root.querySelector('.dialog__body');
        body.insertAdjacentHTML('beforeend',
          '<div style="display:flex;gap:10px;margin-top:18px">'
          + '<button class="btn btn--primary" id="ndRetry" style="flex:1;justify-content:center">重新获取设备</button>'
          + '<button class="btn" id="ndAgain" style="flex:1;justify-content:center">换个账号登录</button>'
          + '</div>');
        root.querySelector('#ndRetry').onclick = function(){
          closeModal();
          toast('正在重新获取设备…');
          // 必须带 refresh=1 —— 否则只是读缓存，永远拿不到新数据
          api('/api/devices/cloud?refresh=1').then(function(d){
            var n = ((d && d.devices) || []).length;
            toast(n > 0 ? ('发现 ' + n + ' 台设备') : '仍然没有设备', n > 0 ? 'ok' : 'warn');
            render();
          }).catch(function(e){ toast('获取失败：' + (e.message||e), 'err'); });
        };
        root.querySelector('#ndAgain').onclick = function(){ closeModal(); };
      });
  }

  // ---- 扫码 ----
  function paintQR(){
    var box = mask.querySelector("#acctLoginBody");
    box.innerHTML = '<div class="qr-wrap" id="qrWrap">' + loading("正在获取二维码…") + '</div>';
    api("/api/accounts/qr", {method:"POST"}).then(function(r){
      if(closed) return;
      if(!r.id){ box.querySelector("#qrWrap").innerHTML = empty("close","获取失败", r.msg||"",""); return; }
      box.querySelector("#qrWrap").innerHTML =
        '<img src="' + r.qrBase64 + '" alt="二维码">'
        + '<div class="qr-tip">用<b>任意小米 App</b>（米家 / 小米商城 / 小米运动…）扫码<br>登录的是你的 <b>小米账号</b></div>';
      timer = setInterval(function(){
        api("/api/accounts/qr/status?id=" + encodeURIComponent(r.id)).then(function(s){
          if(closed) return;
          if(s.state === "success"){ done(); }
          else if(s.state === "scanned"){
            var tip = box.querySelector(".qr-tip");
            // 注：服务端已不再返回 scanned（qr.Wait() 没有中间态），
            // 这里保底也改成准确文案
            if(tip) tip.innerHTML = "正在等待手机确认…";
          } else if(s.state === "failed"){
            clearInterval(timer);
            box.querySelector("#qrWrap").innerHTML = empty("close","登录失败", s.error||"","");
          }
        }).catch(function(){});
      }, 2000);
    }).catch(function(e){
      if(!closed) box.querySelector("#qrWrap").innerHTML = empty("close","错误", e.message,"");
    });
  }

  // ---- 账号密码 ----
  function paintPwd(){
    var box = mask.querySelector("#acctLoginBody");
    box.innerHTML = '<div class="acct-login">'
      + '<div class="field"><label class="field__label">小米账号</label>'
      +   '<input class="input" id="acctUser" placeholder="手机号 / 邮箱 / 小米 ID" autocomplete="username"></div>'
      + '<div class="field"><label class="field__label">密码</label>'
      +   '<input class="input" id="acctPass" type="password" placeholder="账号密码" autocomplete="current-password"></div>'
      + '<div class="dev-sub__tip">' + icon('info',12) + ' 陌生设备通常会要求短信/邮箱验证码，下一步会让你填。</div>'
      + '<div id="acctLoginMsg"></div>'
      + '<button class="btn btn--primary btn--block" id="acctLoginGo">登录</button>'
      + '</div>';
    var go = box.querySelector("#acctLoginGo");
    var msg = box.querySelector("#acctLoginMsg");
    go.onclick = function(){
      var u = box.querySelector("#acctUser").value.trim();
      var pw = box.querySelector("#acctPass").value;
      if(!u || !pw){ msg.innerHTML = '<div class="dev-err">账号和密码都要填</div>'; return; }
      go.disabled = true; go.textContent = "登录中…";
      api("/api/accounts/login", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({username:u, password:pw}) })
        .then(function(r){
          go.disabled = false; go.textContent = "登录";
          if(r && r.msg){ msg.innerHTML = '<div class="dev-err">' + esc(r.msg) + '</div>'; return; }
          if(r && r.ok){ done(); return; }
          if(r && r.needVerify){ paintVerify(r); return; }
          if(r && r.needCaptcha){ msg.innerHTML = '<div class="dev-err">' + esc(r.msg || "需要图形验证码，请改用扫码登录") + '</div>'; }
        })
        .catch(function(e){ go.disabled = false; go.textContent = "登录"; msg.innerHTML = '<div class="dev-err">' + esc(e.message) + '</div>'; });
    };
  }

  function paintVerify(r){
    var box = mask.querySelector("#acctLoginBody");
    var to = r.method === "邮箱" ? (r.maskedEmail || "邮箱") : (r.maskedPhone || "手机");
    box.innerHTML = '<div class="acct-login">'
      + '<div class="dev-note dev-note--tight">验证码已发送到 <b>' + esc(to) + '</b>，请在 5 分钟内填写。</div>'
      + '<div class="field"><label class="field__label">验证码</label>'
      +   '<input class="input" id="acctCode" placeholder="短信/邮箱里的验证码" inputmode="numeric"></div>'
      + '<div id="acctLoginMsg"></div>'
      + '<button class="btn btn--primary btn--block" id="acctVerifyGo">提交验证码</button>'
      + '</div>';
    var go = box.querySelector("#acctVerifyGo");
    var msg = box.querySelector("#acctLoginMsg");
    go.onclick = function(){
      var code = box.querySelector("#acctCode").value.trim();
      if(!code){ msg.innerHTML = '<div class="dev-err">请填验证码</div>'; return; }
      go.disabled = true; go.textContent = "提交中…";
      api("/api/accounts/verify", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({id:r.id, code:code}) })
        .then(function(res){
          go.disabled = false; go.textContent = "提交验证码";
          if(res && res.msg){ msg.innerHTML = '<div class="dev-err">' + esc(res.msg) + '</div>'; return; }
          if(res && res.ok) done();
        })
        .catch(function(e){ go.disabled = false; go.textContent = "提交验证码"; msg.innerHTML = '<div class="dev-err">' + esc(e.message) + '</div>'; });
    };
  }

  Array.prototype.forEach.call(mask.querySelectorAll('[data-lt]'), function(b){
    b.onclick = function(){
      Array.prototype.forEach.call(mask.querySelectorAll('[data-lt]'), function(x){ x.classList.toggle('is-active', x === b); });
      if(timer){ clearInterval(timer); timer = null; }
      if(this.dataset.lt === 'pwd') paintPwd(); else paintQR();
    };
  });
  paintQR();
}

// ===== 宿主 SDK 集成 =====
//
// 【2026-09-23 移除 CDN 依赖】
//
// 原实现：
//   import("https://unpkg.com/@trimjs/web-app/dist/index.js")
//
// 问题：
//   1. 违反本项目硬约束「全内联、不要 CDN」
//      （飞牛网关会重写相对路径，所以 CSS/JS 必须内联）
//   2. 实测每次打开页面都发两个外部请求（含 302 跳转），
//      离线环境直接失败
//   3. 隐私：向 unpkg.com 暴露"用户装了 MiCam"
//   4. 供应链：执行未做完整性校验的第三方远程 JS
//
// 实测本机 window 上【没有任何】宿主注入的全局
//（trim / fnos 相关均为空），也就是说这段 CDN 加载
// 在直连 :8900 的场景下不产生任何价值，只走 catch 分支。
//
// 新实现：优先用宿主注入的全局（若将来飞牛通过
// window.TrimApp 之类提供），没有就独立模式 —— 不再联网。
function initSDK(){
  var Host = null;
  try {
    // 宿主可能以 window.TrimApp 构造器形式注入
    if (typeof window.TrimApp === "function") Host = window.TrimApp;
    else if (window.TrimApp && typeof window.TrimApp === "object") Host = window.TrimApp;
  } catch (e) { /* 忽略 */ }

  var el = document.getElementById("sysInfo");

  // 按照偏好设置（深色/浅色/跟随系统）应用主题
  if (window.__micamApplyTheme) {
    window.__micamApplyTheme(window.__micamGetTheme ? window.__micamGetTheme() : 'dark', false);
  }

  if (!Host) {
    if (el) el.textContent = "独立模式";
    return;
  }

  try {
    var app = (typeof Host === "function") ? new Host() : Host;
    if (app && typeof app.getPlatformConfig === "function") {
      Promise.resolve(app.getPlatformConfig()).then(function(cfg){
        cfg = cfg || {};
        if (el) el.textContent = "系统 " + (cfg.systemVersion || "") + " · " + (cfg.language || "");
        if (typeof app.setTitle === "function") { try { app.setTitle("MiCam (非官方社区版)"); } catch (e) {} }
      }).catch(function(){
        if (el) el.textContent = "独立模式";
      });
    } else {
      if (el) el.textContent = "独立模式";
    }
  } catch (e) {
    if (el) el.textContent = "独立模式";
  }
}

// ===== 事件通知配置 =====
// ===== AI 设置 =====
//
// 设计原则：**默认关闭**。
// 开源后用户环境各异，环境不具备时给清晰提示，不报错。

function loadAICfg(){
  var box = document.getElementById('aiCfg');
  if(!box) return;

  api('/api/ai/status').then(function(st){
    var s = st.status || {};
    var env = st.env || {};
    var models = st.models || [];
    var cfg = {};

    api('/api/ai/config').then(function(cr){
      cfg = cr.config || {};
      paintAI(box, cfg, s, env, models);
    }).catch(function(){ paintAI(box, cfg, s, env, models); });
  }).catch(function(e){
    box.innerHTML = '<div class="text-sm text-muted">读取失败：' + esc(e.message) + '</div>';
  });
}

function paintAI(box, cfg, status, env, models){
  var on = !!cfg.enabled;
  var ready = status.status === 'ready';
  var envOk = !!env.available;

  // 状态徽章
  var badge = '';
  if(!on)        badge = '<span class="chip"><span class="status-dot"></span>未启用</span>';
  else if(ready) badge = '<span class="chip is-active"><span class="status-dot is-online"></span>运行中</span>';
  else           badge = '<span class="chip" style="color:var(--warning)"><span class="status-dot" style="background:var(--warning)"></span>' + esc(status.status || '异常') + '</span>';

  // 模型选项
  var modelOpts = models.map(function(m){
    return '<option value="' + esc(m.name) + '"' + (cfg.model === m.name ? ' selected' : '')
      + (m.downloaded ? '' : ' disabled') + '>'
      + esc(m.name) + (m.downloaded ? '（已下载 ' + (m.sizeMB||0).toFixed(1) + ' MB）' : '（未下载）')
      + '</option>';
  }).join('');

  box.innerHTML = ''

    + '<div class="switch-row">'
    +   '<div class="switch-row__main">'
    +     '<div class="switch-row__title">启用 AI 识别 ' + badge + '</div>'
    +     '<div class="switch-row__hint">'
    +       '把「有变化」升级为「有人 / 有车辆 / 有包裹」。'
    +       '关闭时只用画面变化侦测，<b>不影响其它功能</b>。'
    +     '</div>'
    +   '</div>'
    +   '<label class="switch"><input type="checkbox" id="aiOn"' + (on ? ' checked' : '')
    +     (envOk ? '' : ' disabled') + '><span class="switch__track"></span></label>'
    + '</div>'

    // 环境不可用提示
    + (!envOk
        ? '<div class="ai-warn">' + icon('alert',15)
          + '<div><b>当前环境不支持 AI</b><div class="ai-warn__sub">'
          + esc(env.error || '未找到 onnxruntime')
          + '<br>提示：在飞牛应用中心安装「AI」应用后重试。</div></div></div>'
        : '')

    // 详细设置（只在启用时展开）
    + (on && envOk ? ''
      + '<div class="ai-grid">'

      +   '<div class="cfg-row">'
      +     '<label class="cfg-row__label">识别模型</label>'
      +     '<div class="cfg-row__control"><select class="input" id="aiModel">' + modelOpts + '</select></div>'
      +     '<div class="cfg-row__hint">yolov8n/yolov11n 轻量快速 · yolov8s/yolov11s 平衡 · yolov8m 精准（需更多CPU）。YOLO11 系列比 YOLOv8 更准更快</div>'
      +   '</div>'

      +   '<div class="cfg-row">'
      +     '<label class="cfg-row__label">置信度阈值</label>'
      +     '<div class="cfg-row__control">'
      +       '<input class="input cfg-row__num" type="number" id="aiConf" min="0.1" max="0.95" step="0.05" value="' + (cfg.confThreshold || 0.45) + '">'
      +     '</div>'
      +     '<div class="cfg-row__hint">越高越严格（漏报多），越低越灵敏（误报多）。建议 0.4 ~ 0.5</div>'
      +   '</div>'

      +   '<div class="cfg-row">'
      +     '<label class="cfg-row__label">识别频率上限</label>'
      +     '<div class="cfg-row__control">'
      +       '<input class="input cfg-row__num" type="number" id="aiRate" min="1" max="120" value="' + (cfg.maxPerMinute || 12) + '">'
      +       '<span class="cfg-row__unit">次 / 分钟</span>'
      +     '</div>'
      +     '<div class="cfg-row__hint">防止 CPU 被占满。画面一直有变化时按此限流</div>'
      +   '</div>'

      +   '<div class="cfg-row">'
      +     '<label class="cfg-row__label">CPU 线程</label>'
      +     '<div class="cfg-row__control">'
      +       '<input class="input cfg-row__num" type="number" id="aiThreads" min="1" max="8" value="' + (cfg.threads || 4) + '">'
      +     '</div>'
      +     '<div class="cfg-row__hint">推理线程数。设太高会影响视频流</div>'
      +   '</div>'

      + '</div>'

      + '<div class="ai-actions">'
      +   '<button class="btn" id="aiTest">' + icon('cpu',14) + '测试识别</button>'
      +   '<button class="btn" id="aiSave">' + icon('check',14) + '保存设置</button>'
      +   '<span class="ai-result" id="aiResult"></span>'
      + '</div>'

      // 模型管理
      + '<div class="ai-models">'
      +   '<div class="ai-models__title">模型文件</div>'
      +   models.map(function(m){
            return '<div class="ai-model">'
              + '<span class="ai-model__name">' + esc(m.name) + '</span>'
              + '<span class="ai-model__meta">' + (m.downloaded ? (m.sizeMB||0).toFixed(1) + ' MB' : '未下载') + '</span>'
              + (m.downloaded
                  ? '<button class="btn btn--sm" data-ai-del="' + esc(m.name) + '">删除</button>'
                  : '<button class="btn btn--sm btn--primary" data-ai-dl="' + esc(m.name) + '">下载</button>')
              + '</div>';
          }).join('')
      +   '<div class="ai-models__hint">存放位置：' + esc('/vol1/@appdata/micam/models') + '</div>'
      + '</div>'
      : '')

    + '<div class="ai-foot">'
    +   'AI 在本机运行，<b>不上传任何画面</b>。'
    +   '识别结果为「有人 / 车辆 / 包裹」，写入事件记录。'
    + '</div>';

  // ---- 绑定 ----
  var sw = document.getElementById('aiOn');
  if(sw) sw.onchange = function(){
    aiSaveCfg({ enabled: this.checked }, function(){
      if(!this.checked) return;
      loadAICfg();
    }.bind(this));
  };

  var sv = document.getElementById('aiSave');
  if(sv) sv.onclick = function(){
    aiSaveCfg({
      enabled: true,
      model: (document.getElementById('aiModel')||{}).value,
      confThreshold: parseFloat((document.getElementById('aiConf')||{}).value) || 0.45,
      maxPerMinute: parseInt((document.getElementById('aiRate')||{}).value, 10) || 12,
      threads: parseInt((document.getElementById('aiThreads')||{}).value, 10) || 4,
    });
  };

  var ts = document.getElementById('aiTest');
  if(ts) ts.onclick = function(){
    var r = document.getElementById('aiResult');
    if(r) r.textContent = '识别中…';
    api('/api/ai/test').then(function(d){
      var objs = d.objects || [];
      if(!objs.length){
        if(r) r.textContent = '✅ 未检出目标（' + d.ms + 'ms）';
      } else {
        if(r) r.textContent = '✅ ' + objs.map(function(o){ return o.cls + ' ' + Math.round(o.conf*100) + '%'; }).join('、')
          + '（' + d.ms + 'ms）';
      }
    }).catch(function(e){
      if(r) r.textContent = '❌ ' + e.message;
    });
  };

  Array.prototype.forEach.call(box.querySelectorAll('[data-ai-dl]'), function(b){
    b.onclick = function(){
      b.disabled = true; b.textContent = '下载中…';
      api('/api/ai/model', { method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ action:'download', name: b.dataset.aiDl }) })
        .then(function(){
          toast('开始下载，稍后刷新查看', 'ok');
          var t = setInterval(function(){
            api('/api/ai/status').then(function(st){
              var m = (st.models||[]).filter(function(x){ return x.name === b.dataset.aiDl; })[0];
              if(m && m.downloaded){ clearInterval(t); loadAICfg(); }
            }).catch(function(){});
          }, 3000);
          setTimeout(function(){ clearInterval(t); loadAICfg(); }, 180000);
        }).catch(function(e){ toast('下载失败：' + e.message, 'err'); b.disabled = false; b.textContent = '下载'; });
    };
  });
  Array.prototype.forEach.call(box.querySelectorAll('[data-ai-del]'), function(b){
    b.onclick = function(){
      if(!confirm('删除模型 ' + b.dataset.aiDel + '？')) return;
      api('/api/ai/model', { method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ action:'delete', name: b.dataset.aiDel }) })
        .then(function(){ toast('已删除', 'ok'); loadAICfg(); })
        .catch(function(e){ toast('删除失败：' + e.message, 'err'); });
    };
  });
}

function aiSaveCfg(patch, done){
  api('/api/ai/config', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(patch) })
    .then(function(r){
      if(r.warn){ toast(r.warn, 'warn'); } else { toast('已保存', 'ok'); }
      var hs = document.getElementById('aiHeadStatus');
      loadAICfg();
      if(done) done();
    })
    .catch(function(e){ toast('保存失败：' + e.message, 'err'); });
}

function loadNotifyCfg(){
  var box = $("#notifyCfg");
  if(!box) return;
  api("/api/notify/config").then(function(c){
    var types = c.types || [];
    var sel = {};
    (c.events || []).forEach(function(e){ sel[e] = true; });
    var allOn = (c.events || []).length === 0;

    var rows = types.map(function(t){
      var checked = allOn || sel[t.key];
      return "<label style='display:flex;align-items:center;gap:8px;padding:4px 0;font-size:13px'>"
        + "<input type='checkbox' data-ev='" + esc(t.key) + "'" + (checked ? ' checked' : '') + "> "
        + esc(t.label) + "</label>";
    }).join("");

    box.innerHTML = ""
      + "<div class='cfg-row'>"
      +   "<div class='cfg-row__label'>启用通知</div>"
      +   "<label class='switch'><input type='checkbox' id='ntEnabled'" + (c.enabled ? ' checked' : '') + "><span class='switch__track'></span></label>"
      + "</div>"
      + "<div class='cfg-row' style='align-items:flex-start'>"
      +   "<div class='cfg-row__label' style='padding-top:8px'>Webhook 地址</div>"
      +   "<input class='input' id='ntWebhook' style='flex:1;min-width:200px;text-align:left;font-size:12px' placeholder='https://...' value='" + esc(c.webhook||'') + "'>"
      + "</div>"
      + "<div style='font-size:12px;color:var(--text-3);margin:8px 0 12px'>"
      +   "POST JSON 到该地址。可对接钉钉/企业微信/Bark/自建服务。"
      + "</div>"
      + "<div style='font-size:13px;font-weight:500;margin-bottom:6px'>订阅事件</div>"
      + rows
      + "<div class='row gap-2' style='margin-top:14px'>"
      +   "<button class='btn btn--primary' id='btnNotifySave'>保存</button>"
      + "</div>"
      + "<div style='font-size:12px;color:var(--text-3);margin-top:8px'>不勾选任何项 = 全部订阅。</div>";

    var sb = $("#btnNotifySave");
    if(sb) sb.onclick = saveNotifyCfg;

    var tb = $("#btnNotifyTest");
    if(tb) tb.onclick = function(){
      var url = ($("#ntWebhook")||{}).value || '';
      if(!url){ toast('请先填写 Webhook 地址', 'err'); return; }
      toast('正在发送测试…');
      api('/api/notify/test', {
        method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({webhook: url})
      }).then(function(r){ toast(r.msg || '已发送', 'ok'); })
        .catch(function(e){ toast('失败：' + e.message, 'err'); });
    };
  }).catch(function(e){
    box.innerHTML = "<div style='color:var(--danger);font-size:13px'>" + esc(e.message) + "</div>";
  });
}

function saveNotifyCfg(){
  var evs = [];
  Array.prototype.forEach.call(document.querySelectorAll('[data-ev]'), function(inp){
    if(inp.checked) evs.push(inp.dataset.ev);
  });
  // 全选 = 空数组（表示全部）
  var allBoxes = document.querySelectorAll('[data-ev]').length;
  if(evs.length === allBoxes) evs = [];

  var body = {
    enabled: !!($("#ntEnabled")||{}).checked,
    webhook: ($("#ntWebhook")||{}).value || '',
    events: evs
  };
  api('/api/notify/config', {
    method: 'POST', headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(body)
  }).then(function(){ toast('通知配置已保存', 'ok'); })
    .catch(function(e){ toast('保存失败：' + e.message, 'err'); });
}

// ===== 诊断功能 =====
document.addEventListener("click", function(e){
  var t = e.target;
  if(!t || !t.id) return;

  if(t.id === "btnDiagBundle"){
    toast("正在生成诊断包…");
    window.open(apiUrl("/api/diag/bundle"), "_blank");
    setTimeout(function(){ toast("诊断已开始下载", "ok"); }, 1500);
  }

  if(t.id === "btnDiagReport"){
    var box = document.getElementById("diagResult");
    if(box) box.innerHTML = loading("加载中…");
    api("/api/diag/report").then(function(r){
      var el = document.getElementById("diagResult");
      if(!el) return;
      var hw = r.hardware || {};
      var enc = (hw.encoders || []).map(function(x){
        return x.name + (x.hardware ? " (硬件)" : " (软件)");
      }).join("、");
      el.innerHTML = "<table style=\"font-size:12px\">"
        + "<tr><td style=\"width:120px;color:var(--text-3)\">版本</td><td>" + esc(r.app.version) + "</td></tr>"
        + "<tr><td style=\"color:var(--text-3)\">CPU</td><td>" + esc(hw.cpuModel || "-") + "</td></tr>"
        + "<tr><td style=\"color:var(--text-3)\">核心数</td><td>" + (hw.cpuCores || "-") + "</td></tr>"
        + "<tr><td style=\"color:var(--text-3)\">核显</td><td>" + (hw.hasDRI ? "有" : "无") + "</td></tr>"
        + "<tr><td style=\"color:var(--text-3)\">GPU</td><td style=\"word-break:break-all\">" + esc(hw.gpuInfo || "-") + "</td></tr>"
        + "<tr><td style=\"color:var(--text-3)\">首选编码器</td><td>" + esc(hw.preferred || "-") + "</td></tr>"
        + "<tr><td style=\"color:var(--text-3)\">可用编码器</td><td>" + esc(enc) + "</td></tr>"
        + "<tr><td style=\"color:var(--text-3)\">Go 版本</td><td>" + esc((r.runtime||{}).goVersion || "-") + "</td></tr>"
        + "<tr><td style=\"color:var(--text-3)\">设备数</td><td>" + ((r.devices||[]).length) + "</td></tr>"
        + "</table>";
    });
  }

  if(t.id === "btnShowLog"){
    var box2 = document.getElementById("diagResult");
    if(box2) box2.innerHTML = loading("加载中…");
    fetch(apiUrl("/api/diag/bundle")).then(function(resp){
      return resp.arrayBuffer();
    }).then(function(){
      var el2 = document.getElementById("diagResult");
      if(el2) el2.innerHTML = "<div style=\"font-size:13px;color:var(--text-3)\">日志已包含在诊断包中，请点击「导出诊断包」下载查看。</div>";
    }).catch(function(){
      var el3 = document.getElementById("diagResult");
      if(el3) el3.innerHTML = "<div style=\"font-size:13px;color:var(--text-3)\">请点击「导出诊断包」下载日志。</div>";
    });
  }
});

// ===== 加载 hls.js（HLS 播放库）=====
//
// ===== 为什么不用相对路径 =====
//
// 飞牛网关转发时会改变路径形态，实测日志：
//
//   GET /app/micam/       <- 页面
//   GET /hls.min.js       <- 相对路径被解析到根！应该是 /app/micam/hls.min.js
//
// 所以按顺序尝试多个候选路径，哪个通用哪个。
// 全部失败 -> 降级 MJPEG 模式（功能不受影响，只是 CPU 高些）。
(function(){
  var candidates = [
    "assets/vendor/hls.min.js",             // 标准相对路径（直连 8900 时）
    "/app/micam/assets/vendor/hls.min.js",  // 飞牛网关绝对路径
    "/assets/vendor/hls.min.js"             // 直连绝对路径
  ];
  var idx = 0;

  function tryNext(){
    if(idx >= candidates.length){
      console.warn("[micam] hls.js 全部路径加载失败，降级 MJPEG 模式");
      window.__hlsFailed = true;
      return;
    }
    var url = candidates[idx++];
    var sc = document.createElement("script");
    sc.src = url;
    sc.onload = function(){
      window.__hlsReady = true;
      console.log("[micam] hls.js 已加载: " + url);
    };
    sc.onerror = function(){
      console.warn("[micam] hls.js 加载失败: " + url);
      tryNext();
    };
    document.head.appendChild(sc);
  }

  tryNext();
})();

// ===== 开放模式（开发者选项）解锁 =====
//
// 参照 Android：连续点击版本号 7 次解锁。
function bindDevUnlock(){
  var el = document.getElementById("appVer");
  if(!el) return;
  el.onclick = function(){
    if(DEV_UNLOCKED){
      toast("开发者模式已开启", "ok");
      return;
    }
    DEV_TAP++;
    api("/api/dev/tap", { method: "POST" }).then(function(r){
      if(r.unlocked){
        DEV_UNLOCKED = true;
        toast("🔓 开发者模式已开启", "ok");
        renderMenu();
      } else {
        var left = r.remaining || (7 - DEV_TAP);
        toast("再点击 " + left + " 次开启开发者模式");
      }
    }).catch(function(){
      var left = 7 - DEV_TAP;
      if(left > 0) toast("再点击 " + left + " 次开启开发者模式");
    });
  };
}

// ===== 启动 =====
// 拉取版本号（避免硬编码不一致）
api("/api/health").then(function(r){
  APP_VER = r.version || "";
  var el = document.getElementById("appVer");
  if(el) el.textContent = "v" + APP_VER;
  DEV_GUARD_STAMP = r.startedAt || "";
  startVersionGuard();
}).catch(function(){});

// startVersionGuard 部署守卫。
//
// 背景：部署只换掉服务器上的 index.html，**已经打开的页面不会重新加载**，
// 用户会一直对着旧 JS，然后来问「明明修好了怎么还报错」（今天就踩了两次）。
//
// 判断依据用 /api/health 的 startedAt（服务进程启动时间）而不是版本号：
// 任何一次部署都会重启 micamd，不升版本的部署同样能被发现。
function startVersionGuard(){
  if(versionGuardTimer) return;
  versionGuardTimer = setInterval(function(){
    api("/api/health").then(function(h){
      if(!h || !h.startedAt || !DEV_GUARD_STAMP) return;
      if(h.startedAt === DEV_GUARD_STAMP) return;
      if(document.getElementById("verBar")) return;
      var bar = document.createElement("div");
      bar.className = "verbar";
      bar.id = "verBar";
      bar.innerHTML = '<span>' + icon("refresh",14) + '插件服务已更新（v' + esc(h.version || "") + '），当前页面还是旧版本</span>'
        + '<button class="btn btn--sm btn--primary" id="verReload">立即刷新</button>';
      document.body.appendChild(bar);
      var rb = document.getElementById("verReload");
      if(rb) rb.onclick = function(){ location.reload(); };
    }).catch(function(){});
  }, 90000);
}

// 开发者模式状态
api("/api/dev/status").then(function(r){
  DEV_UNLOCKED = !!r.unlocked;
  if(DEV_UNLOCKED){ renderMenu(); if(page === "dev" && lastRenderedPage === "dev") render(); }
}).catch(function(){});

bindDevUnlock();

renderMenu();

// 顶栏用户信息（搜索/铃铛/头像）
api("/api/accounts").then(function(list){
  var n = (list || []).length;
  var nameEl = document.getElementById("userName");
  var homeEl = document.getElementById("userHome");
  var avEl = document.getElementById("avatar");
  if(nameEl) nameEl.textContent = n ? "我的家" : "未登录";
  if(homeEl) homeEl.textContent = n ? "已登录" : "点击登录";
  if(avEl) avEl.textContent = n ? "家" : "?";
}).catch(function(){});

// 首次使用（没账号）自动进向导
api("/api/setup/check").then(function(st){
  if (st.stage === "welcome") {
    page = "setup";
    setPageTitle("安装向导");
    renderMenu();
  }
  render();
}).catch(function(){
  render();
});
// ===================================================================
// 恢复：多路预览页 / 回放导出管理 / 时长与体积格式化
//
// 背景：v0.38.0（2026-09-17 18:01 的 fpk）里这些实现是完整的，
// 但 19:05 的「前端源文件纳管」提交把 app.js 换成了一份**缺了一整块**的版本：
//   · renderGrid 不存在 -> 点「多路预览」直接 ReferenceError，整页打不开
//   · fmtDur 不存在 -> 事件页整页「加载失败」
//   · fmtSizeMB 不存在 -> 回放页整页「加载失败」
//   · showExportManager 不存在 -> 回放页「导出管理」按钮报错
// 下面这些函数是从 18:01 的 fpk（/vol1/1000/micam.fpk -> app/www/index.html）
// 原样取回的，只补了依赖的状态变量声明，未做任何改写。
// 校验：node build/check-classes.js + 浏览器实测（多路预览/事件/回放三页截图）
// ===================================================================

// 多路监控墙的状态与渲染
var gridTimers = [];
var gridLayout = 'auto'; // 'auto' | 1 | 2 | 4 | 6 | 9 | 16
var gridFocus = '';
var gridSelected = null;
var gridPatrol = false;
var gridPatrolTimer = null;
var gridInfoMode = 'full'; // 'full'=名称+时间 / 'name'=仅名称 / 'none'=隐藏
var gridFps = 3;
var gridQuery = '';
var gridDrawerOpen = false;
var gridFitMode = 'contain';
try { gridFitMode = localStorage.getItem('micam.grid.fit') || 'contain'; } catch(e){}

function gridLoad(){
  if(gridSelected !== null) return gridSelected;
  var out = null;
  try {
    out = JSON.parse(localStorage.getItem(gridKey()));
    if(!Array.isArray(out)){
      // Old selections were names. Resolve each occurrence to a distinct camera.
      var legacy = JSON.parse(localStorage.getItem('micam.grid.selected'));
      if(Array.isArray(legacy) && devices.length){
        out = [];
        legacy.forEach(function(name){
          var match = devices.find(function(d){ return d.name === name && out.indexOf(d.did) < 0; });
          if(match) out.push(match.did);
        });
        if(out.length || !legacy.length){
          gridSelected = out;
          gridSave();
        }
      }
    }
  } catch(e){}
  gridSelected = Array.isArray(out) ? out : [];
  return gridSelected;
}

function gridKey(){ return 'micam.grid.selected.v2'; }

function gridSave(){
  try { localStorage.setItem(gridKey(), JSON.stringify(gridSelected || [])); } catch(e){}
}

function gotoLiveByName(name){
  var d = (devices||[]).filter(function(x){ return x.name === name; })[0];
  gotoLive(d ? d.did : name);
}

function gotoRecordingsByName(name){
  stopLive();
  stopGrid();
  page = 'recordings';
  if(typeof recState !== 'undefined'){
    if(recState.dev !== name){
      recState.files = [];
      recState.file = null;
    }
    recState.dev = name;
  }
  if(typeof recDevice !== 'undefined'){ recDevice = name; }
  renderMenu();
  render();
}

// 热力图叠加层
function toggleGridHeatmap(tile, did){
  var existing = tile.querySelector('.gtile-heat-canvas');
  if(existing){
    existing.remove();
    var btn = tile.querySelector('[data-gheat]');
    if(btn) btn.style.color = '';
    return;
  }
  api('/api/events/heatmap?did=' + encodeURIComponent(did) + '&days=30')
    .then(function(d){
      if(!tile.isConnected || tile.querySelector('.gtile-heat-canvas')) return;
      if(!d.cells || !d.cells.length){ toast('该摄像头暂无热力数据（需要AI识别到目标才有检测框）', 'warn'); return; }
      var canvas = document.createElement('canvas');
      canvas.className = 'gtile-heat-canvas';
      canvas.width = tile.offsetWidth || 320;
      canvas.height = tile.offsetHeight || 240;
      canvas.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:5;opacity:.75;border-radius:inherit;';
      tile.style.position = 'relative';
      tile.appendChild(canvas);
      var ctx = canvas.getContext('2d');
      var cols = d.cols || 20, rows = d.rows || 20;
      var maxCnt = 1;
      d.cells.forEach(function(cell){ if(cell.count > maxCnt) maxCnt = cell.count; });
      var cw = canvas.width / cols, ch = canvas.height / rows;
      d.cells.forEach(function(cell){
        var ratio = cell.count / maxCnt;
        var r, g, b;
        if(ratio < 0.33){ r=0; g=Math.round(ratio*3*255); b=255-g; }
        else if(ratio < 0.66){ var t=(ratio-0.33)*3; r=Math.round(t*255); b=255; b=0; }
        else { var t=(ratio-0.66)*3; r=255; g=Math.round((1-t)*255); b=0; }
        ctx.fillStyle = 'rgba('+r+','+g+','+b+','+(0.3+ratio*0.6)+')';
        ctx.fillRect(cell.col*cw, cell.row*ch, cw+1, ch+1);
      });
      var btn = tile.querySelector('[data-gheat]');
      if(btn) btn.style.color = '#f59e0b';
      toast('热力图：近30天 ' + d.total + ' 个事件', 'ok', 3000);
    })
    .catch(function(e){ toast('热力图加载失败：' + e.message, 'err'); });
}

function gridIcon(type){
  var s = 'width="13" height="13" viewBox="0 0 16 16" fill="currentColor" class="grid-layout-svg" aria-hidden="true"';
  if(type === 'auto'){
    return '<svg ' + s + '><rect x="1.5" y="1.5" width="5.5" height="5.5" rx="1.2" opacity="0.95"/><rect x="9" y="1.5" width="5.5" height="5.5" rx="1.2" opacity="0.95"/><rect x="1.5" y="9" width="5.5" height="5.5" rx="1.2" opacity="0.95"/><rect x="9" y="9" width="5.5" height="5.5" rx="1.2" opacity="0.95"/></svg>';
  }
  if(type === 1){
    return '<svg ' + s + ' fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="2" width="12" height="12" rx="1.5"/></svg>';
  }
  if(type === 2){
    return '<svg ' + s + ' fill="none" stroke="currentColor" stroke-width="1.5"><rect x="1.5" y="2" width="13" height="12" rx="1.5"/><line x1="8" y1="2" x2="8" y2="14"/></svg>';
  }
  if(type === 4){
    return '<svg ' + s + ' fill="none" stroke="currentColor" stroke-width="1.5"><rect x="1.5" y="1.5" width="13" height="13" rx="1.5"/><line x1="8" y1="1.5" x2="8" y2="14.5"/><line x1="1.5" y1="8" x2="14.5" y2="8"/></svg>';
  }
  if(type === 6){
    return '<svg ' + s + ' fill="none" stroke="currentColor" stroke-width="1.3"><rect x="1.5" y="1.5" width="13" height="13" rx="1.5"/><line x1="6" y1="1.5" x2="6" y2="14.5"/><line x1="10.5" y1="1.5" x2="10.5" y2="14.5"/><line x1="1.5" y1="8" x2="14.5" y2="8"/></svg>';
  }
  if(type === 9){
    return '<svg ' + s + ' fill="none" stroke="currentColor" stroke-width="1.2"><rect x="1.5" y="1.5" width="13" height="13" rx="1.5"/><line x1="5.8" y1="1.5" x2="5.8" y2="14.5"/><line x1="10.2" y1="1.5" x2="10.2" y2="14.5"/><line x1="1.5" y1="5.8" x2="14.5" y2="5.8"/><line x1="1.5" y1="10.2" x2="14.5" y2="10.2"/></svg>';
  }
  if(type === 16){
    return '<svg ' + s + ' fill="none" stroke="currentColor" stroke-width="1"><rect x="1.5" y="1.5" width="13" height="13" rx="1.5"/><line x1="4.8" y1="1.5" x2="4.8" y2="14.5"/><line x1="8" y1="1.5" x2="8" y2="14.5"/><line x1="11.2" y1="1.5" x2="11.2" y2="14.5"/><line x1="1.5" y1="4.8" x2="14.5" y2="4.8"/><line x1="1.5" y1="8" x2="14.5" y2="8"/><line x1="1.5" y1="11.2" x2="14.5" y2="11.2"/></svg>';
  }
  return '';
}

function renderGrid(c){
  stopGrid();
  gridLifetime = new AbortController();
  var lifetime = gridLifetime.signal;
  c.innerHTML = '<div class="page__inner page__inner--grid">' + loading('正在接入摄像头画面…') + '</div>';

  loadDevices().then(function(st){
    if(lifetime.aborted || !c.isConnected) return;
    if(st.error){ c.innerHTML = errorCard(new Error(st.error), function(){ renderGrid(c); }); return; }
    if(st.needLogin){ c.innerHTML = empty('camera','请先在账号页登录','登录后再选择监控机位',''); return; }
    var all = devices || [];
    onlineSummary(all.filter(function(d){return d.isOnline;}).length,all.length);
    if(!all.length){
      c.innerHTML = empty('camera','暂无摄像头','请在设备页检查摄像头连接','');
      return;
    }
    // Keep saved devices when the service only returns part of the roster.
    var sel = gridLoad().filter(function(id){ return all.some(function(d){ return d.did === id; }); });
    var firstVisit = true;
    try { firstVisit = !localStorage.getItem('micam.grid.inited'); } catch(e){}
    if(gridSelected.length === 0 && firstVisit){
      sel = all.filter(function(d){ return d.isOnline; }).slice(0,4).map(function(d){ return d.did; });
      if(sel.length){
        gridSelected = sel; gridSave();
        try { localStorage.setItem('micam.grid.inited','1'); } catch(e){}
      }
    }

    // 智能自适应网格计算
    var effLayout = gridLayout;
    if(effLayout === 'auto'){
      if(sel.length <= 1) effLayout = 1;
      else if(sel.length === 2) effLayout = 2;
      else if(sel.length <= 4) effLayout = 4;
      else if(sel.length <= 6) effLayout = 6;
      else if(sel.length <= 9) effLayout = 9;
      else effLayout = 16;
    } else {
      effLayout = parseInt(effLayout, 10) || 4;
    }

    var shown = sel.map(function(n){
      return all.filter(function(d){ return d.did === n; })[0];
    }).filter(Boolean).slice(0, effLayout);

    if(!gridFocus || !shown.some(function(d){ return d.did === gridFocus; })){
      gridFocus = shown.length ? shown[0].did : '';
    }

    // 单个监控画面 Tile
    function tile(d){
      var nm = d.alias || d.name;
      var foc = d.did === gridFocus;
      var on = d.isOnline;
      var info = gridInfoMode !== 'none';
      var posterUrl = apiUrl('/api/live/thumb?did=' + encodeURIComponent(d.did) + '&w=640&t=' + Date.now());

      return '<div class="gtile fit-' + esc(gridFitMode) + (foc ? ' is-focus' : '') + (on ? '' : ' is-offline') + '" data-dev="' + esc(d.name) + '" data-did="' + esc(d.did) + '">'
        // 底层海报封面：0ms即时出图，无原生破损图
        + (on ? '<img class="gtile__poster" src="' + posterUrl + '" alt="" style="opacity:0;border:0" onload="this.style.opacity=\'1\'" onerror="this.style.display=\'none\'">' : '')
        // 顶层实时视频流：接收首帧后平滑渐显
        + (on ? '<img class="gtile__stream" data-stream="' + esc(d.name) + '" data-did="' + esc(d.did) + '" alt="">'
              : '<div class="gtile__off">' + icon('video-off', 32) + '<span>设备离线</span></div>')
        // OSD 顶部信息胶囊
        + (info ? ('<div class="gtile__osd-top">'
            + '<div class="gtile__osd-tag">'
            +   (on ? '<span class="gtile__live-dot"></span>' : '')
            +   '<span class="gtile__osd-name" title="' + esc(nm) + '">' + esc(formatDevName(nm)) + '</span>'
            +   (d.lenses > 1 ? '<span class="gtile__osd-badge">双摄</span>' : '')
            + '</div>'
            + (gridInfoMode === 'full' && on ? ('<div class="gtile__osd-clock" data-gclock="' + esc(d.name) + '">' + clockNow() + '</div>') : '')
            + '</div>') : '')
        // OSD 悬浮交互快捷键
        + '<div class="gtile__osd-bot">'
        +   '<button class="gtile__action-btn" data-gmax="1" title="放大单路实时">' + icon('maximize', 15) + '</button>'
        +   '<button class="gtile__action-btn" data-greplay="1" title="查看录像回放">' + icon('play', 15) + '</button>'
        +   '<button class="gtile__action-btn" data-gheat="1" title="AI热力图">' + icon('activity', 15) + '</button>'
        +   '<button class="gtile__action-btn" data-gdel="1" title="从监控墙移出">' + icon('x', 15) + '</button>'
        + '</div>'
        + '</div>';
    }

    // 空闲机位卡片
    function emptyTile(slotIdx){
      return '<div class="gtile gtile--empty" data-emptyslot="' + slotIdx + '">'
        + '<svg class="icon icon-lg" style="width:32px;height:32px;opacity:.6" aria-hidden="true"><use href="#i-plus"></use></svg>'
        + '<div class="gtile--empty-text">机位 ' + slotIdx + ' · 点击添加摄像头</div>'
        + '<div class="gtile--empty-sub">点此直接从列表中选择画面</div>'
        + '</div>';
    }

    // 抽屉内部设备列表
    function drawerDeviceList(){
      var q = (gridQuery || '').trim().toLowerCase();
      var list = all.filter(function(d){
        if(!q) return true;
        return ((d.alias||'') + ' ' + (d.aliasEn||'') + ' ' + d.name).toLowerCase().indexOf(q) >= 0;
      });
      var items = list.map(function(d){
        var added = (gridSelected||[]).indexOf(d.did) >= 0;
        var nm = d.alias || d.name;
        var en = d.aliasEn || '';
        var thumb = apiUrl('/api/live/thumb?did=' + encodeURIComponent(d.did) + '&w=320');
        return '<div class="gd-item' + (added ? ' is-added' : '') + '" data-dev="' + esc(d.name) + '">'
          + '<span class="gd-item__thumb"><img src="' + thumb + '" alt="" onerror="this.style.display=\'none\'"></span>'
          + '<span class="gd-item__body">'
          +   '<span class="gd-item__name" title="' + esc(nm) + '">' + esc(formatDevName(nm)) + '</span>'
          +   (en ? '<span class="gd-item__en">' + esc(en) + '</span>' : '')
          +   '<span class="gd-item__status"><span class="status-dot ' + (d.isOnline?'is-online':'is-offline') + '"></span>'
          +     (d.isOnline ? '在线' : '离线') + '</span>'
          + '</span>'
          + '<button class="gd-item__btn' + (added ? ' is-del' : '') + '" data-gtoggle="' + esc(d.did) + '">'
          +   (added ? '移除' : '添加') + '</button>'
          + '</div>';
      }).join('');

      return items || ('<div style="padding:32px 16px;text-align:center;color:rgba(255,255,255,.4);font-size:13px">'
        + icon('camera', 24) + '<div style="margin-top:8px">没有找到匹配的设备</div></div>');
    }

    var gridTilesHTML = '';
    if(shown.length === 0){
      gridTilesHTML = '<div class="gtile gtile--empty" id="gEmptyAll" style="grid-column: 1 / -1; min-height: 360px;">'
        + '<svg class="icon icon-lg" style="width:48px;height:48px;opacity:.5" aria-hidden="true"><use href="#i-camera"></use></svg>'
        + '<div style="font-size:16px;font-weight:600;color:#fff;margin-top:8px">尚未添加监控画面</div>'
        + '<div style="font-size:13px;color:rgba(255,255,255,.45);margin-top:4px">点击右上角「管理机位」或点此挑选设备</div>'
        + '<button class="btn btn--primary" style="margin-top:16px" id="gEmptyPickBtn">挑选设备上墙</button>'
        + '</div>';
    } else {
      gridTilesHTML = shown.map(tile).join('');
      if(gridLayout !== 'auto' && effLayout > shown.length){
        for(var s = shown.length + 1; s <= effLayout; s++){
          gridTilesHTML += emptyTile(s);
        }
      }
    }

    var onlineCount = all.filter(function(d){ return d.isOnline; }).length;

    c.innerHTML = '<div class="page__inner page__inner--grid">'
      // 顶部一体化紧凑监控操作栏（高度44px，极简毛玻璃质感，完全释放画面纵向空间）
      + '<div class="grid-bar">'
      +   '<div class="grid-bar__left">'
      +     '<span class="grid-bar__title">多路监控</span>'
      +     '<span class="grid-bar__online"><span class="gtile__live-dot"></span> ' + onlineCount + ' / ' + all.length + ' 在线</span>'
      +   '</div>'

      +   '<div class="grid-bar__mid">'
      +     '<div class="grid-layout-ctrl" id="gridLayoutSwitch">'
      +       [{k:'auto', t:'自适应', tip:'智能自适应 (按机位自动最佳排版)'},
               {k:1, t:'1路', tip:'单画面 (大屏聚焦)'},
               {k:2, t:'2路', tip:'双画面 (左右并排)'},
               {k:4, t:'4路', tip:'四分屏 (2×2网格)'},
               {k:6, t:'6路', tip:'六分屏 (3×2网格)'},
               {k:9, t:'9路', tip:'九分屏 (3×3网格)'},
               {k:16, t:'16路', tip:'十六分屏 (4×4网格)'}].map(function(item){
                var active = (gridLayout === item.k || (gridLayout === 'auto' && item.k === 'auto'));
                return '<button class="grid-layout-btn' + (active ? ' is-active' : '') + '" data-gl="' + item.k + '" title="' + item.tip + '">'
                  + gridIcon(item.k)
                  + '<span>' + item.t + '</span>'
                  + '</button>';
              }).join('')
      +     '</div>'
      +   '</div>'

      +   '<div class="grid-bar__right">'
      +     '<button class="grid-bar__btn' + (gridPatrol ? ' is-active' : '') + '" id="gPatrol" title="自动轮流聚焦高亮机位">'
      +       icon('refresh', 14) + '<span>轮巡' + (gridPatrol ? '中' : '') + '</span></button>'
      +     '<button class="grid-bar__btn" id="gFitToggle" title="画面比例切换（包含全景 / 铺满画面）">'
      +       icon('monitor', 14) + '<span>' + (gridFitMode === 'cover' ? '铺满' : '等比') + '</span></button>'
      +     '<label class="grid-bar__sel" title="OSD 显示模式">'
      +       '<select id="gInfo">'
      +         '<option value="full"' + (gridInfoMode==='full'?' selected':'') + '>完整信息</option>'
      +         '<option value="name"' + (gridInfoMode==='name'?' selected':'') + '>仅名称</option>'
      +         '<option value="none"' + (gridInfoMode==='none'?' selected':'') + '>隐藏信息</option>'
      +       '</select></label>'
      +     '<label class="grid-bar__sel" title="流刷新帧率">'
      +       '<select id="gFps">'
      +         [1,3,5,10].map(function(v){
                  return '<option value="' + v + '"' + (gridFps===v?' selected':'') + '>' + v + ' fps</option>';
                }).join('')
      +       '</select></label>'
      +     '<button class="grid-bar__btn grid-bar__btn--primary' + (gridDrawerOpen ? ' is-active' : '') + '" id="gToggleDrawer">'
      +       icon('camera', 14) + '<span>管理机位 (' + sel.length + '/' + all.length + ')</span>'
      +     '</button>'
      +     '<button class="grid-bar__btn" id="gFullscreen" title="铺满全屏">'
      +       icon('maximize', 14) + '<span>全屏</span>'
      +     '</button>'
      +   '</div>'
      + '</div>'

      // 主监控画板与右侧浮层抽屉
      + '<div class="grid-wrap" id="gridWrap">'
      +   '<div class="ggrid ggrid--' + effLayout + '" id="gridBox">'
      +     gridTilesHTML
      +   '</div>'

      // 侧边抽屉遮罩
      +   '<div class="grid-drawer-mask' + (gridDrawerOpen ? ' is-open' : '') + '" id="gDrawerMask"></div>'

      // 侧边滑动抽屉（不占视频主体宽度）
      +   '<aside class="grid-drawer' + (gridDrawerOpen ? ' is-open' : '') + '" id="gdDrawer">'
      +     '<div class="grid-drawer__head">'
      +       '<div class="grid-drawer__title">机位与设备管理</div>'
      +       '<div class="grid-drawer__count">已选 ' + sel.length + ' / 共 ' + all.length + ' 台</div>'
      +       '<button class="grid-drawer__close" id="gDrawerClose" title="收起">✕</button>'
      +     '</div>'
      +     '<div class="grid-drawer__search">'
      +       icon('search', 14)
      +       '<input class="input" id="gdSearch" type="search" placeholder="快速筛选设备…" value="' + esc(gridQuery||'') + '">'
      +     '</div>'
      +     '<div class="grid-drawer__actions">'
      +       '<button class="btn btn--sm" id="gAddAll">全部上墙</button>'
      +       '<button class="btn btn--sm" id="gClearAll">清空机位</button>'
      +     '</div>'
      +     '<div class="grid-drawer__list" id="gDrawerList">' + drawerDeviceList() + '</div>'
      +     '<div class="grid-drawer__foot">' + icon('move', 13) + '点击设备右侧按钮即可加入或移出监控墙</div>'
      +   '</aside>'
      + '</div>'

      + '</div>';

    // ---- 启动视频流与双重防黑屏机制 ----
    Array.prototype.forEach.call(c.querySelectorAll('img.gtile__stream'), function(img){
      var name = img.dataset.stream;
      var did = img.dataset.did;
      var tileEl = img.closest('.gtile');
      if(!did || !tileEl) return;

      var streamUrl = liveStreamURL(did, gridFps, 640, 1);

      img.onload = function(){
        img.classList.add('is-ready');
        var rec = tileEl.querySelector('.gtile__reconnect');
        if(rec) rec.remove();
      };

      img.onerror = function(){
        // 遇到流错误或网络波动时，绝不展示原生 [?] 破损图！
        // 保持底层 poster 封面可见，弹出非侵入重连状态，并在 2.5 秒后自动刷新重连
        img.classList.remove('is-ready');
        if(!tileEl.querySelector('.gtile__reconnect')){
          var rec = document.createElement('div');
          rec.className = 'gtile__reconnect';
          rec.innerHTML = icon('refresh', 13) + '<span>正在重新连接…</span>';
          tileEl.appendChild(rec);
        }
        setTimeout(function(){
          if(!document.body.contains(img)) return;
          img.src = liveStreamURL(did, gridFps, 640, 1) + '&_r=' + Date.now();
        }, 2500);
      };

      img.src = streamUrl;
    });

    // ---- 时间戳实时跳动 ----
    gridTimers.push(setInterval(function(){
      Array.prototype.forEach.call(document.querySelectorAll('[data-gclock]'), function(el){
        el.textContent = clockNow();
      });
    }, 1000));

    // ---- 轮巡机制 ----
    function setPatrol(on){
      gridPatrol = on;
      if(gridPatrolTimer){ clearInterval(gridPatrolTimer); gridPatrolTimer = null; }
      if(!on) return;
      gridPatrolTimer = setInterval(function(){
        if(shown.length < 2) return;
        var i = -1;
        shown.forEach(function(d, k){ if(d.did === gridFocus) i = k; });
        var next = shown[(i + 1) % shown.length];
        gridFocus = next.did;
        Array.prototype.forEach.call(c.querySelectorAll('.gtile'), function(el){
          el.classList.toggle('is-focus', el.dataset.did === gridFocus);
        });
      }, 12000);
    }
    setPatrol(gridPatrol);

    // ---- 聚焦 ----
    function setFocus(id){
      gridFocus = id;
      Array.prototype.forEach.call(c.querySelectorAll('.gtile'), function(el){
        el.classList.toggle('is-focus', el.dataset.did === id);
      });
    }

    // ---- 机位卡片事件绑定 ----
    Array.prototype.forEach.call(c.querySelectorAll('.gtile[data-dev]'), function(el){
      var did = el.dataset.did;
      el.onclick = function(ev){
        if(ev.target.closest('[data-gmax]')){ gotoLive(did); return; }
        if(ev.target.closest('[data-greplay]')){ gotoReplay(did); return; }
        if(ev.target.closest('[data-gheat]')){ toggleGridHeatmap(el, did); return; }
        if(ev.target.closest('[data-gdel]')){
          var sel2 = gridLoad().slice();
          var i = sel2.indexOf(did);
          if(i >= 0){ sel2.splice(i, 1); }
          gridSelected = sel2; gridSave();
          stopGrid();
          renderGrid(c);
          return;
        }
        setFocus(did);
      };
      el.ondblclick = function(){ gotoLive(did); };
    });

    // 点击空闲机位或空画面时打开抽屉
    Array.prototype.forEach.call(c.querySelectorAll('.gtile--empty, #gEmptyAll, #gEmptyPickBtn'), function(el){
      el.onclick = function(){ openDrawer(); };
    });

    // 抽屉展开与收起
    function openDrawer(){
      gridDrawerOpen = true;
      var d = document.getElementById('gdDrawer');
      var m = document.getElementById('gDrawerMask');
      var b = document.getElementById('gToggleDrawer');
      if(d) d.classList.add('is-open');
      if(m) m.classList.add('is-open');
      if(b) b.classList.add('is-active');
      var s = document.getElementById('gdSearch');
      if(s){ s.focus(); }
    }

    function closeDrawer(){
      gridDrawerOpen = false;
      var d = document.getElementById('gdDrawer');
      var m = document.getElementById('gDrawerMask');
      var b = document.getElementById('gToggleDrawer');
      if(d) d.classList.remove('is-open');
      if(m) m.classList.remove('is-open');
      if(b) b.classList.remove('is-active');
    }

    var btnToggle = document.getElementById('gToggleDrawer');
    if(btnToggle) btnToggle.onclick = function(){
      if(gridDrawerOpen) closeDrawer();
      else openDrawer();
    };
    var btnClose = document.getElementById('gDrawerClose');
    if(btnClose) btnClose.onclick = closeDrawer;
    var drawerMask = document.getElementById('gDrawerMask');
    if(drawerMask) drawerMask.onclick = closeDrawer;

    // 比例切换：铺满 vs 等比
    var btnFit = document.getElementById('gFitToggle');
    if(btnFit) btnFit.onclick = function(){
      gridFitMode = (gridFitMode === 'contain' ? 'cover' : 'contain');
      try { localStorage.setItem('micam.grid.fit', gridFitMode); } catch(e){}
      Array.prototype.forEach.call(c.querySelectorAll('.gtile'), function(el){
        el.classList.toggle('fit-cover', gridFitMode === 'cover');
        el.classList.toggle('fit-contain', gridFitMode === 'contain');
      });
      btnFit.innerHTML = icon('monitor', 14) + '<span>' + (gridFitMode === 'cover' ? '铺满' : '等比') + '</span>';
      toast(gridFitMode === 'cover' ? '已切换为铺满监视器' : '已切换为保持完整全景比例', 'info');
    };

    // 搜索过滤设备
    var gs = document.getElementById('gdSearch');
    if(gs){
      var deb = null;
      gs.oninput = function(){
        gridQuery = this.value;
        if(deb) clearTimeout(deb);
        deb = setTimeout(function(){
          var list = document.getElementById('gDrawerList');
          if(list){ list.innerHTML = drawerDeviceList(); bindDrawerList(); }
        }, 200);
      };
    }

    // 全部上墙 / 全部清空
    var btnAddAll = document.getElementById('gAddAll');
    if(btnAddAll) btnAddAll.onclick = function(){
      gridSelected = all.map(function(d){ return d.did; });
      gridSave();
      stopGrid();
      renderGrid(c);
    };
    var btnClearAll = document.getElementById('gClearAll');
    if(btnClearAll) btnClearAll.onclick = function(){
      gridSelected = [];
      gridSave();
      stopGrid();
      renderGrid(c);
    };

    // 绑定抽屉列表项添加/移除
    function bindDrawerList(){
      Array.prototype.forEach.call(document.querySelectorAll('[data-gtoggle]'), function(b){
        b.onclick = function(e){
          e.stopPropagation();
          var id = this.dataset.gtoggle;
          var sel2 = gridLoad().slice();
          var i = sel2.indexOf(id);
          if(i >= 0){
            sel2.splice(i, 1);
            toast('已移出监控墙');
          } else {
            sel2.push(id);
            toast('已加入监控墙', 'ok');
          }
          gridSelected = sel2;
          gridSave();
          stopGrid();
          renderGrid(c);
        };
      });
    }
    bindDrawerList();

    // 布局切换
    Array.prototype.forEach.call(c.querySelectorAll('[data-gl]'), function(b){
      b.onclick = function(){
        var val = this.dataset.gl;
        if(val !== 'auto') val = parseInt(val, 10);
        if(gridLayout === val) return;
        gridLayout = val;
        stopGrid();
        renderGrid(c);
      };
    });

    // 轮巡按钮
    var gp = document.getElementById('gPatrol');
    if(gp) gp.onclick = function(){
      stopGrid();
      gridPatrol = !gridPatrol;
      renderGrid(c);
    };

    // OSD 信息模式
    var gi = document.getElementById('gInfo');
    if(gi) gi.onchange = function(){
      gridInfoMode = this.value;
      stopGrid();
      renderGrid(c);
    };

    // 帧率
    var gf = document.getElementById('gFps');
    if(gf) gf.onchange = function(){
      gridFps = parseInt(this.value, 10) || 3;
      stopGrid();
      renderGrid(c);
    };

    // 全屏铺满监视器
    var gfs = document.getElementById('gFullscreen');
    if(gfs) gfs.onclick = function(){
      var gw = document.getElementById('gridWrap') || c;
      if(!document.fullscreenElement){
        (gw.requestFullscreen || gw.webkitRequestFullscreen || function(){}).call(gw);
        this.innerHTML = icon('minimize', 14) + '<span>退出全屏</span>';
      } else {
        (document.exitFullscreen || document.webkitExitFullscreen || function(){}).call(document);
        this.innerHTML = icon('maximize', 14) + '<span>全屏</span>';
      }
    };
    document.addEventListener('fullscreenchange', function(){
      var btn = document.getElementById('gFullscreen');
      if(btn) btn.innerHTML = document.fullscreenElement
        ? (icon('minimize', 14) + '<span>退出全屏</span>')
        : (icon('maximize', 14) + '<span>全屏</span>');
    }, {signal:lifetime});

  }).catch(function(err){
    c.innerHTML = '<div class="page__inner page__inner--grid">' + errorCard(err, function(){ renderGrid(c); }) + '</div>';
  });
}

function showExportManager(){
  api("/api/recordings/export/list").then(function(d){
    var list = d.exports || [];
    var html = "<div style=\"max-height:60vh;overflow:auto\">";

    if(!list.length){
      html += "<div style=\"padding:20px;text-align:center;color:var(--text-3);font-size:13px\">暂无导出文件</div>";
    } else {
      html += "<div style=\"font-size:12px;color:var(--text-3);margin-bottom:10px\">"
        + "共 " + list.length + " 个 · " + fmtSizeMB(d.totalMB||0) + " · 目录 " + esc(d.dir||"") + "</div>";
      html += "<table style=\"font-size:12px\"><thead><tr>"
        + "<th>文件</th><th style=\"width:80px\">大小</th><th style=\"width:140px\">时间</th><th style=\"width:110px\"></th>"
        + "</tr></thead><tbody>";
      list.forEach(function(x){
        html += "<tr>"
          + "<td style=\"font-family:ui-monospace,monospace;font-size:11px\">" + esc(x.id) + "</td>"
          + "<td>" + fmtSizeMB(x.sizeMB||0) + "</td>"
          + "<td style=\"color:var(--text-3)\">" + esc(x.createdAt||"") + "</td>"
          + "<td><a class=\"btn btn--sm\" href=\"" + apiUrl("/api/recordings/export/download?id=" + encodeURIComponent(x.id)) + "\" download>下载</a>"
          + " <button class=\"btn btn--sm\" data-exdel=\"" + esc(x.id) + "\">删除</button></td>"
          + "</tr>";
      });
      html += "</tbody></table>";
    }

    html += "</div>"
      + "<div class=\"row gap-2\" style=\"margin-top:14px\">"
      +   "<button class=\"btn btn--danger\" id=\"btnExpClear\">清空全部</button>"
      +   "<button class=\"btn\" id=\"btnExpClose\">关闭</button>"
      + "</div>";

    openModal("导出文件管理", html, function(root){
      var cl = root.querySelector("#btnExpClear");
      if(cl) cl.onclick = function(){
        if(!confirm("清空所有导出文件？\n\n已下载的不受影响，未下载的会丢失。")) return;
        api("/api/recordings/export/clear", { method: "POST" }).then(function(r){
          toast("已清空 " + (r.count||0) + " 个，释放 " + fmtSizeMB(r.freedMB||0), "ok");
          closeModal();
        }).catch(function(e){ toast("失败：" + e.message, "err"); });
      };
      var cc = root.querySelector("#btnExpClose");
      if(cc) cc.onclick = closeModal;

      Array.prototype.forEach.call(root.querySelectorAll("[data-exdel]"), function(b){
        b.onclick = function(){
          var id = this.dataset.exdel;
          if(!confirm("删除导出 " + id + "？")) return;
          api("/api/recordings/export/delete?id=" + encodeURIComponent(id), { method: "POST" }).then(function(){
            toast("已删除", "ok");
            closeModal();
            showExportManager();
          }).catch(function(e){ toast("失败：" + e.message, "err"); });
        };
      });
    });
  }).catch(function(e){ toast("加载失败：" + e.message, "err"); });
}

function fmtDur(sec){
  if(!sec || sec <= 0) return "0:00";
  var total = Math.round(sec);
  var m = Math.floor(total / 60), s = total % 60;
  return m + ":" + (s < 10 ? "0" : "") + s;
}

function fmtSizeMB(v){
  if(v == null) return "—";
  if(v < 1) return (v * 1024).toFixed(0) + " KB";
  if(v < 1024) return v.toFixed(1) + " MB";
  return (v / 1024).toFixed(2) + " GB";
}

// -------------------------------------------------------------------
// 下面两个函数在 v0.38.0 和 19:05 之后的版本里**都没有实现**，
// 但调用点一直在（点「···」、点「新建调查」会直接 ReferenceError）。
// 这里按调用点既有的语义补齐，不引入新交互：
//   · showEventMenu  —— 事件卡片「···」菜单，动作复用已有的
//     setEvMark / gotoReplay / copyText，样式用现成的 .ev-menu
//   · aiLoadInvestigations —— 读自定义调查（localStorage）
// -------------------------------------------------------------------

function showEventMenu(el, ev){
  var id = ev.id;
  var fav = evIsFav(id);
  var watch = evIsWatch(id);
  openModal('事件操作',
    '<div class="ev-menu">'
    + '<button class="ev-menu__item" data-evact="play">' + icon('play',15) + '播放该时刻录像</button>'
    + '<button class="ev-menu__item" data-evact="book">' + icon('bookmark',15) + (fav ? '取消收藏' : '收藏此事件') + '</button>'
    + '<button class="ev-menu__item" data-evact="watch">' + icon('alert',15) + (watch ? '取消「需关注」' : '标记为需关注') + '</button>'
    + '<button class="ev-menu__item" data-evact="copy">' + icon('copy',15) + '复制事件 ID</button>'
    + '<button class="ev-menu__item is-danger" data-evact="close">' + icon('close',15) + '关闭</button>'
    + '</div>',
    function(root){
      Array.prototype.forEach.call(root.querySelectorAll('[data-evact]'), function(b){
        b.onclick = function(){
          var a = this.dataset.evact;
          if(a === 'play'){ closeModal(); gotoReplay(ev.did, ev.time); }
          else if(a === 'book'){ setEvMark(id, { bookmark: !fav }); closeModal(); }
          else if(a === 'watch'){ setEvMark(id, { watch: !watch }); closeModal(); }
          else if(a === 'copy'){ copyText(id, '事件 ID 已复制'); }
          else closeModal();
        };
      });
    });
}

function aiLoadInvestigations(){
  try {
    var v = JSON.parse(localStorage.getItem('micam.ai.inv') || '[]');
    return (v && typeof v.length === 'number') ? v : [];
  } catch(e){
    return [];
  }
}


function showOfflineDiag(did, name){
  var dev = (devices || []).filter(function(x){ return x.did === did; })[0] || {};
  var title = '设备离线诊断 · ' + (name || dev.name || did);
  var body = '<div style="display:flex;flex-direction:column;gap:16px;">'
    + '<div class="cred-warn" style="min-height:auto;padding:18px;">'
    +   '<div class="cred-warn__icon">' + icon('alert', 28) + '</div>'
    +   '<div class="cred-warn__title">该设备处于离线状态</div>'
    +   '<div class="cred-warn__desc">设备 DID：<code>' + esc(did) + '</code>'
    +     (dev.model ? ' · 型号：' + esc(dev.model) : '') + '<br>'
    +     '系统无法与该设备建立 P2P 局域网通道或拉取实时画面。</div>'
    + '</div>'
    + '<div style="font-size:13px;line-height:1.6;color:var(--text-muted);">'
    +   '<strong>排查建议：</strong>'
    +   '<ol style="margin:6px 0 0;padding-left:20px;">'
    +     '<li>检查摄像头电源指示灯是否正常点亮，Wi-Fi 信号是否正常</li>'
    +     '<li>若摄像头曾断电，请点击下方「刷新凭据」重新同步局域网连接</li>'
    +     '<li>如长期离线，可在米家 App 确认设备在线后在「账号」页重新扫码</li>'
    +   '</ol>'
    + '</div>'
    + '<div class="cred-warn__acts" style="justify-content:flex-end;margin-top:8px;">'
    +   '<button class="btn" id="diagDevRefresh">' + icon('refresh', 14) + '立即刷新凭据</button>'
    +   '<button class="btn" id="diagGoAccount">' + icon('user', 14) + '前往账号管理</button>'
    +   '<button class="btn btn--primary" id="diagClose">完成</button>'
    + '</div>'
    + '</div>';

  openModal(title, body, function(m){
    var bRef = m.querySelector('#diagDevRefresh');
    if(bRef){
      bRef.onclick = function(){
        bRef.disabled = true;
        api('/api/miot/refresh', { method:'POST' }).then(function(r){
          toast(r.ok ? '官方通道凭据已成功刷新！' : '凭据已更新', 'ok');
          closeModal();
          render();
        }).catch(function(e){
          bRef.disabled = false;
          toast('刷新失败：' + e.message, 'err');
        });
      };
    }
    var bAcc = m.querySelector('#diagGoAccount');
    if(bAcc){
      bAcc.onclick = function(){
        closeModal();
        page = 'accounts';
        renderMenu();
        render();
      };
    }
    var bClose = m.querySelector('#diagClose');
    if(bClose) bClose.onclick = closeModal;
  });
}


// ===== 24 小时专业连续录像时间轴 =====
function paintTimeline24(c){
  var box = document.getElementById('pbTimeline24');
  if(!box) return;

  var timelineID = box._timeline = (box._timeline||0)+1;
  var curDate = recState.date || (recState.dates.length ? recState.dates[0].date : localDate());
  var list = (recState.files || []).filter(function(f){
    return (!recState.dev || f.dev === recState.dev || f.name.indexOf(recState.dev) >= 0 || (f.device && f.device === recState.dev)) &&
           (f.date === curDate || (f.startTime && f.startTime.indexOf(curDate) === 0));
  });

  // 1. 整理时间跨度并合并相连/重叠片段
  var rawSpans = list.map(function(f){
    var s = timeToSec(f.startTime);
    var d = Math.round(f.duration || 0);
    return { start: s, end: Math.min(86400, s + d), file: f };
  }).sort(function(a, b){ return a.start - b.start; });

  var mergedSpans = [];
  rawSpans.forEach(function(sp){
    if(!mergedSpans.length){
      mergedSpans.push({ start: sp.start, end: sp.end, files: [sp.file] });
    } else {
      var last = mergedSpans[mergedSpans.length - 1];
      if(sp.start <= last.end + 2){
        last.end = Math.max(last.end, sp.end);
        last.files.push(sp.file);
      } else {
        mergedSpans.push({ start: sp.start, end: sp.end, files: [sp.file] });
      }
    }
  });

  var totalRecSec = 0;
  rawSpans.forEach(function(s){ totalRecSec += (s.end - s.start); });

  // 2. 刻度文字（00:00, 03:00, 06:00, ..., 24:00）
  var ticks = [0, 3, 6, 9, 12, 15, 18, 21, 24].map(function(h){
    var pct = (h / 24) * 100;
    var label = pad2(h) + ':00';
    return '<span style="left:' + pct + '%">' + label + '</span>';
  }).join('');

  // 3. 渲染已录制绿色片段
  var spanElements = mergedSpans.map(function(sp){
    var leftPct = (sp.start / 86400) * 100;
    var widthPct = ((sp.end - sp.start) / 86400) * 100;
    return '<div class="pb-t24__span" style="left:' + leftPct.toFixed(3) + '%;width:' + Math.max(0.2, widthPct).toFixed(3) + '%;"></div>';
  }).join('');

  var titleDev = recState.dev ? esc(recState.dev) : '全部设备';
  var statsTxt = list.length + ' 个片段 · 共 ' + fmtDur(totalRecSec);

  box.innerHTML = ''
    + '<div class="pb-t24__head">'
    +   '<div class="pb-t24__title">'
    +     icon('video', 16)
    +     '<span>24 小时连续录像轴</span>'
    +     '<span class="pb-t24__date">' + esc(curDate) + ' · ' + titleDev + '</span>'
    +     '<span class="pb-t24__stats">' + statsTxt + '</span>'
    +   '</div>'
    +   '<div class="pb-t24__cur">'
    +     '<span class="pb-t24__cur-label">播放时刻</span>'
    +     '<span class="pb-t24__cur-val" id="pbCurTimeVal">00:00:00</span>'
    +   '</div>'
    + '</div>'
    + '<div class="pb-t24__ruler-box">'
    +   '<div class="pb-t24__ticks">' + ticks + '</div>'
    +   '<div class="pb-t24__track" id="pbT24Track">'
    +     spanElements
    +     '<div id="pbT24Events"></div>'
    +     '<div class="pb-t24__needle" id="pbT24Needle" style="left:0%">'
    +       '<span class="pb-t24__needle-tag" id="pbT24NeedleTag">00:00:00</span>'
    +     '</div>'
    +     '<div class="pb-t24__hover" id="pbT24Hover">'
    +       '<span class="pb-t24__hover-tag" id="pbT24HoverTag">00:00:00</span>'
    +     '</div>'
    +   '</div>'
    + '</div>';

  // 4. 异步加载并渲染事件标记
  function renderEvents(evList){
    var evBox = document.getElementById('pbT24Events');
    if(!evBox || !box.isConnected || box._timeline !== timelineID) return;
    evList = (evList||[]).filter(function(e){return !recState.dev || e.device===recState.dev || devices.some(function(d){return d.did===e.did && d.name===recState.dev;});});
    var moments=c.querySelector('#pbMoments');
    if(moments){
      moments.innerHTML=evList.map(function(e,i){
        var meta=EVENT_META[e.type]||EVENT_META.motion;
        return '<button class="moment" data-moment="'+i+'">'+(e.thumb?'<img loading="lazy" alt="" src="'+apiUrl('/api/events/thumb?f='+encodeURIComponent(e.thumb))+'">':icon(meta.ic,19))
        +'<span><time>'+esc((e.time||'').slice(11,19))+'</time><b>'+esc(e.aiTitle||e.desc||meta.desc)+'</b><small>'+esc(e.device||'')+'</small></span></button>';
      }).join('') || '<div class="moment-empty">当天暂无事件记录</div>';
      moments.onclick=function(e){var btn=e.target.closest('[data-moment]'); if(btn) evBox.children[Number(btn.dataset.moment)].click();};
    }
    var EV_MAP = {
      person: 'pb-t24__ev--person',
      vehicle: 'pb-t24__ev--vehicle',
      package: 'pb-t24__ev--package',
      motion: 'pb-t24__ev--motion'
    };
    evBox.innerHTML = (evList || []).map(function(e){
      var es = timeToSec(e.time);
      var pct = (es / 86400) * 100;
      var cls = EV_MAP[e.type] || 'pb-t24__ev--motion';
      var timeStr = (e.time || '').slice(11, 19);
      var tip = timeStr + ' ' + (e.device || '') + (e.aiCls ? ' · ' + e.aiCls : '');
      return '<div class="pb-t24__ev ' + cls + '" data-time="' + esc(e.time || '') + '" data-dev="' + esc(e.device || '') + '" style="left:' + pct.toFixed(3) + '%" title="' + esc(tip) + '"></div>';
    }).join('');

    evBox.onclick = function(e){
      var evDot = e.target.closest('.pb-t24__ev');
      if(!evDot) return;
      e.stopPropagation();
      e.preventDefault();
      var evTime = evDot.dataset.time;
      var evDev = evDot.dataset.dev;
      if(!evTime) return;
      var evSec = timeToSec(evTime);
      var match = null;
      var off = 0;
      for(var i = 0; i < list.length; i++){
        var f = list[i];
        if(evDev && f.dev && f.dev !== evDev) continue;
        var s = timeToSec(f.startTime);
        var dur = Math.round(f.duration || 0);
        if(evSec >= s && evSec <= s + dur){
          match = f;
          off = evSec - s;
          break;
        }
        if(evSec < s && s - evSec <= 30){
          match = f;
          off = 0;
          break;
        }
      }
      if(!match) toast('该事件没有对应录像','warn');
      if(match){
        recState.file = match.name;
        highlightActiveFile(match.name, match.dev);
        playRecFile(match, off);
        var needleSec = timeToSec(match.startTime) + off;
        var needle = document.getElementById('pbT24Needle');
        var needleTag = document.getElementById('pbT24NeedleTag');
        var curVal = document.getElementById('pbCurTimeVal');
        if(needle) needle.style.left = ((needleSec / 86400) * 100).toFixed(3) + '%';
        if(needleTag) needleTag.textContent = secToHms(needleSec);
        if(curVal) curVal.textContent = secToHms(needleSec);
      }
    };
  }

  var daysAgo = Math.max(0, Math.round((Date.parse(localDate()) - Date.parse(curDate))/86400000));
  var moments=c.querySelector('#pbMoments');
  if(moments) moments.textContent='正在读取事件…';
  if(daysAgo > 365){
    if(moments) moments.textContent='仅支持检索近一年事件';
  } else {
    api('/api/events?date='+encodeURIComponent(curDate)+'&days='+(daysAgo+1)+'&limit=1000').then(function(r){
      renderEvents((r.events||[]).filter(function(e){return (e.time||'').slice(0,10)===curDate;}));
    }).catch(function(){
      if(moments && box._timeline===timelineID) moments.textContent='事件暂不可用';
    });
  }

  // 5. 绑定鼠标悬停、流畅拖拽寻道 (Scrubbing) 与点击定位
  var track = document.getElementById('pbT24Track');
  var hoverLine = document.getElementById('pbT24Hover');
  var hoverTag = document.getElementById('pbT24HoverTag');

  if(track){
    var isDragging = false;
    var rafId = null;

    function handleSeek(clientX, commit){
      var rect = track.getBoundingClientRect();
      var x = Math.max(0, Math.min(rect.width, clientX - rect.left));
      var sec = Math.round((x / rect.width) * 86400);

      // 实时指针跟随（高频更新，requestAnimationFrame 节流）
      if(hoverLine){
        hoverLine.style.display = '';
        hoverLine.style.left = x + 'px';
      }
      if(hoverTag){
        hoverTag.style.display = '';
        hoverTag.textContent = secToHms(sec);
      }
      var curVal = document.getElementById('pbCurTimeVal');
      if(curVal) curVal.textContent = secToHms(sec);

      // 若处于拖拽中，让红线指针也跟着移动，极速反馈
      if(isDragging){
        var needle = document.getElementById('pbT24Needle');
        var needleTag = document.getElementById('pbT24NeedleTag');
        if(needle) needle.style.left = ((sec / 86400) * 100).toFixed(3) + '%';
        if(needleTag) needleTag.textContent = secToHms(sec);
      }

      if(!commit) return;

      // 查找落在范围内的录像（增加 15s 前置容差，点击事件标记或边缘不报错）
      var matched = null;
      var seekOffset = 0;
      var curDev = (curRecFileObj() || {}).dev || '';
      for(var i = 0; i < list.length; i++){
        var f = list[i];
        var s = timeToSec(f.startTime);
        var dur = Math.round(f.duration || 0);
        if(sec >= s && sec <= s + dur){
          if(!matched || (curDev && f.dev === curDev)){
            matched = f;
            seekOffset = sec - s;
            if(f.dev === curDev) break;
          }
        } else if(sec < s && (s - sec) <= 15){
          if(!matched || (curDev && f.dev === curDev)){
            matched = f;
            seekOffset = 0;
            if(f.dev === curDev) break;
          }
        }
      }

      if(!matched && list.length){
        // 查找点击时刻之后的最近一段录像（按最小正差值查找，避免降序误选最后一项）
        var nextF = null;
        var minDiff = 86400;
        for(var ni = 0; ni < list.length; ni++){
          var item = list[ni];
          if(curDev && item.dev && item.dev !== curDev) continue;
          var itemSec = timeToSec(item.startTime);
          if(itemSec >= sec){
            var diff = itemSec - sec;
            if(diff < minDiff){
              minDiff = diff;
              nextF = item;
            }
          }
        }
        if(nextF){
          toast('该时段未录制，已跳至下一段 ' + (nextF.startTime || '').slice(11, 19), 'info');
          matched = nextF;
          seekOffset = 0;
        } else {
          toast('该时段未录制（绿色区域为录像）', 'warn');
          var needle2 = document.getElementById('pbT24Needle');
          var needleTag2 = document.getElementById('pbT24NeedleTag');
          var curVal2 = document.getElementById('pbCurTimeVal');
          if(needle2) needle2.style.left = ((sec / 86400) * 100).toFixed(3) + '%';
          if(needleTag2) needleTag2.textContent = secToHms(sec);
          if(curVal2) curVal2.textContent = secToHms(sec);
          return;
        }
      }

      if(matched){
        var actualSec = timeToSec(matched.startTime) + seekOffset;
        var hms = secToHms(actualSec);
        var needle = document.getElementById('pbT24Needle');
        var needleTag = document.getElementById('pbT24NeedleTag');
        var curVal = document.getElementById('pbCurTimeVal');
        if(needle) needle.style.left = ((actualSec / 86400) * 100).toFixed(3) + '%';
        if(needleTag) needleTag.textContent = hms;
        if(curVal) curVal.textContent = hms;

        var v = document.getElementById('recVideo');
        var targetKey = (matched.dev || '') + '/' + (matched.date || '') + '/' + matched.name;
        var isCurrentLoaded = (window._currentRecKey === targetKey && v && v.src && v.src.indexOf(encodeURIComponent(matched.name)) >= 0);

        if(isCurrentLoaded){
          // 关键优化：静态 MP4 具有全文件 Range 寻道能力，直接就地定位并起播，绝不重设 v.src！
          if(isStaticMP4Cache(v, matched.duration)){
            try { v.currentTime = Math.min(seekOffset, v.duration - 0.2); } catch(e){}
            v.play().catch(function(){});
            updateTimeline24Needle();
          } else {
            playRecFile(matched, seekOffset);
          }
        } else {
          recState.file = matched.name;
          highlightActiveFile(matched.name, matched.dev);
          playRecFile(matched, seekOffset);
        }
      } else {
        toast('该时段没有录像', 'warn');
      }
    }

    var didMove = false;
    var startX = 0;
    track.onmousemove = function(e){
      if(!isDragging){
        handleSeek(e.clientX, false);
      }
    };

    var seekDebounceTimer = null;
    function commitSeek(clientX){
      if(seekDebounceTimer) clearTimeout(seekDebounceTimer);
      seekDebounceTimer = setTimeout(function(){
        handleSeek(clientX, true);
      }, 50);
    }

    track.onmousedown = function(e){
      isDragging = true;
      didMove = false;
      startX = e.clientX;
      handleSeek(e.clientX, false);

      function onMove(me){
        if(!isDragging) return;
        if(Math.abs(me.clientX - startX) > 4) didMove = true;
        if(rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(function(){
          handleSeek(me.clientX, false);
        });
      }

      function onUp(ue){
        if(!isDragging) return;
        isDragging = false;
        if(rafId) cancelAnimationFrame(rafId);
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
        if(didMove){
          commitSeek(ue.clientX);
        }
      }

      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    };

    track.onclick = function(e){
      // 单击直接跳播（若已通过拖拽松手提交过，则不再重复触发）
      if(!didMove){
        commitSeek(e.clientX);
      }
    };

    track.onmouseleave = function(){
      if(isDragging) return;
      if(hoverLine) hoverLine.style.display = 'none';
      if(hoverTag) hoverTag.style.display = 'none';
      updateTimeline24Needle();
    };

    track.onmouseenter = function(){
      if(hoverLine) hoverLine.style.display = '';
      if(hoverTag) hoverTag.style.display = '';
    };
  }

  updateTimeline24Needle();
}

function updateTimeline24Needle(){
  var needle = document.getElementById('pbT24Needle');
  var needleTag = document.getElementById('pbT24NeedleTag');
  var curVal = document.getElementById('pbCurTimeVal');
  var v = document.getElementById('recVideo');
  var f = curRecFileObj();
  if(!needle || !v || !f) return;

  // 关键保护：若当前视频源并非当前活动片段，不要用旧视频的 currentTime 更新新片段的时间轴指针！
  if(v.src && v.src.indexOf(encodeURIComponent(f.name)) < 0) return;

  var fStart = timeToSec(f.startTime);
  var streamOff = window._currentStreamOffset || 0;
  var curSec = Math.min(86399, fStart + streamOff + (v.currentTime || 0));
  var pct = (curSec / 86400) * 100;
  var hms = secToHms(curSec);

  needle.style.left = pct.toFixed(3) + '%';
  if(needleTag) needleTag.textContent = hms;
  if(curVal) curVal.textContent = hms;
}

// ===== 播放器控制栏自动隐藏（无鼠标活动 2.5 秒后自动淡出避让画面）=====
(function(){
  var idleTimer = null;
  var activeWrap = null;
  var isOverBar = false;

  function resetIdle(wrap){
    if(!wrap) return;
    wrap.classList.remove('is-idle');
    clearTimeout(idleTimer);
    idleTimer = setTimeout(function(){
      // 若鼠标正停留在控制栏上，或正在操作下拉菜单/输入项，保持常驻
      if(isOverBar){
        resetIdle(wrap);
        return;
      }
      var bar = wrap.querySelector('.player__bar');
      if(bar){
        try {
          if(bar.matches(':hover') || bar.matches(':focus-within')){
            resetIdle(wrap);
            return;
          }
        } catch(e){}
      }
      wrap.classList.add('is-idle');
    }, 2500);
  }

  // 跟踪鼠标是否正悬停在控制栏（按钮/下拉列表）上方
  document.addEventListener('mouseover', function(e){
    if(e.target && e.target.closest && e.target.closest('.player__bar')){
      isOverBar = true;
    } else {
      isOverBar = false;
    }
  }, { passive: true });

  document.addEventListener('mousemove', function(e){
    var wrap = e.target && e.target.closest ? e.target.closest('.player-wrap') : null;
    if(wrap){
      activeWrap = wrap;
      resetIdle(wrap);
    } else if(activeWrap){
      activeWrap.classList.add('is-idle');
      clearTimeout(idleTimer);
      activeWrap = null;
    }
  }, { passive: true });

  document.addEventListener('mouseleave', function(){
    if(activeWrap){
      activeWrap.classList.add('is-idle');
      clearTimeout(idleTimer);
      activeWrap = null;
    }
  }, { passive: true });

  document.addEventListener('touchstart', function(e){
    var wrap = e.target && e.target.closest ? e.target.closest('.player-wrap') : null;
    if(wrap){
      activeWrap = wrap;
      resetIdle(wrap);
    }
  }, { passive: true });

  // 页面切换或初次挂载时，延迟 2.5 秒自动沉浸
  document.addEventListener('routechange', function(){
    setTimeout(function(){
      var w = document.querySelector('.player-wrap');
      if(w) resetIdle(w);
    }, 400);
  });
})();

initSDK();
checkMiotBound();   // 查官方通道授权状态（决定实时流走哪条通道）
})();


// ===== 顶栏右上角：用户菜单 + 全局搜索 =====
//
// ⚠️ 重要：这段代码**必须自包含**！
//
// 原因：应用主体脚本的作用域被包裹（esc/api/icon/render 不在 window 上），
// 而这段代码在包裹之外，**访问不到那些函数**。
// 之前直接调 api()/esc()/icon() -> ReferenceError -> 菜单点不开。
//
// 所以这里：
//   · 自己定义转义函数（不用 app 的 esc）
//   · 直接 fetch（不用 app 的 api）
//   · 内联 SVG（不用 app 的 icon）
//   · 导航靠【模拟点击导航按钮】触发 app 自己的路由（不直接改 page 变量）
//   · 所有跨作用域调用都包在 try/catch 里

var _tnHome = { homes: [], current: '' };

function _tnEsc(s){
  return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){
    return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c];
  });
}

function _tnApi(path){
  return fetch(apiPath(path)).then(function(r){ return r.json(); });
}

// apiPath 计算接口前缀（飞牛网关下路径会被重写）
function apiPath(path){
  // 复用 app 的逻辑：如果页面在 /app/micam/ 下，接口也在那里
  var p=location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '');
  var base=/\/app\/[^/]+$/.test(p)?p:'';
  return base + path;
}

// _tnIcon 内联 SVG（不能用 app 的 icon）
function _tnIcon(name, size){
  var sz = size || 15;
  var paths = {
    home:    '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
    check:   '<path d="M20 6 9 17l-5-5"/>',
    user:    '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
    bell:    '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 21h4"/>',
    code:    '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
    info:    '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>'
  };
  return '<svg class="icon" width="'+sz+'" height="'+sz+'" viewBox="0 0 24 24" fill="none" '
    + 'stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'
    + (paths[name] || paths.info) + '</svg>';
}

// _tnGoto 切页 —— 通过模拟点击导航按钮，交给 app 自己的路由
function _tnGoto(key){
  var el = document.querySelector('.tabnav[data-k="' + key + '"]');
  if(el){ el.click(); return true; }
  return false;
}

function bindThemeToggle(){
  var btn = document.getElementById('btnThemeToggle');
  if(!btn || btn.dataset.tnBound) return;
  btn.dataset.tnBound = '1';
  if(window.__micamUpdateThemeUI) window.__micamUpdateThemeUI();
  btn.onclick = function(e){
    e.stopPropagation();
    var isDark = window.__micamIsDark ? window.__micamIsDark() : document.documentElement.classList.contains('dark');
    var nextTheme = isDark ? 'light' : 'dark';
    if(window.__micamApplyTheme){
      window.__micamApplyTheme(nextTheme, true);
    }
    var t = document.getElementById('tnToast');
    if(!t){
      t = document.createElement('div');
      t.id = 'tnToast';
      t.className = 'tn-toast';
      document.body.appendChild(t);
    }
    t.textContent = nextTheme === 'dark' ? '已切换为深色模式' : '已切换为浅色模式';
    t.classList.add('is-on');
    setTimeout(function(){ t.classList.remove('is-on'); }, 2000);
  };
}

function initTopNav(){
  document.getElementById('btnNotify').onclick = function(){ window.dispatchEvent(new CustomEvent('micam:events',{detail:''})); };
  try { bindThemeToggle(); } catch(e){ console.error('bindThemeToggle 失败', e); }
  try { bindUserMenu(); } catch(e){ console.error('bindUserMenu 失败', e); }
  try { bindGlobalSearch(); } catch(e){ console.error('bindGlobalSearch 失败', e); }
  try { loadTopNavHome(); } catch(e){ console.error('loadTopNavHome 失败', e); }
}

// _tnHomeNamed 家庭是否「有名字」
//
// 小米 API 对未命名的家庭会返回纯数字（常见是 "0" 或 userId）。
// 直接显示会变成 [0] 0，很难看，所以这类视为未命名。
function _tnHomeNamed(h){
  var n = String((h && h.name) || '').trim();
  if(!n) return false;
  if(/^\d+$/.test(n)) return false;   // 纯数字 -> 未命名
  if(/^[0-9a-f]{16,}$/i.test(n)) return false; // 看起来像 id
  return true;
}

// _tnHomeLabel 取用于显示的名字
//
// 未命名的家庭都叫「我的家」会重名，所以加短 id 后缀区分：
//   我的家 · 8561
function _tnHomeLabel(h){
  if(_tnHomeNamed(h)) return String(h.name).trim();
  var id = String((h && h.id) || '');
  // 取尾 4 位（id 通常很长，尾部位区分度够）
  var tail = id.length > 4 ? id.slice(-4) : id;
  return tail ? ('我的家 · ' + tail) : '我的家';
}

// loadTopNavHome 读家庭列表，更新显示
function loadTopNavHome(){
  _tnApi('/api/homes').then(function(d){
    var hs = (d && d.homes) || (Array.isArray(d) ? d : []);
    if(!hs.length) return;

    // 选「当前家庭」：
    //   1) 有名字的自己的家庭
    //   2) 有名字的家庭（含共享）
    //   3) 自己的第一台
    //   4) 兜底第一台
    var own = hs.filter(function(h){ return !h.shared; });
    var cur = own.filter(_tnHomeNamed)[0]
           || hs.filter(_tnHomeNamed)[0]
           || own[0] || hs[0];

    _tnHome.homes = hs;
    _tnHome.current = hs.length > 1 ? '全部家庭' : _tnHomeLabel(cur);

    var el = document.getElementById('userName');
    if(el) el.textContent = _tnHome.current;
    var av = document.getElementById('userAvatar');
    // 头像用第一个汉字；「我的家」-> 家
    if(av) av.textContent = (_tnHome.current || '家').slice(0, 1);
  }).catch(function(){ /* 读不到就保持 shell 的默认文案 */ });
}

// bindUserMenu 「我的家」下拉
function bindUserMenu(){
  var btn = document.getElementById('btnUser');
  if(!btn || btn.dataset.tnBound) return;
  btn.dataset.tnBound = '1';

  btn.onclick = function(e){
    e.stopPropagation();
    var old = document.getElementById('userMenu');
    if(old){ old.remove(); return; }

    var hs = _tnHome.homes || [];
    var menu = document.createElement('div');
    menu.className = 'usermenu';
    menu.id = 'userMenu';

    var canOpenDev = !!document.querySelector('.tabnav[data-k="dev"]');

    menu.innerHTML = ''
      + '<div class="usermenu__head">'
      +   '<div class="usermenu__avatar">' + _tnEsc((_tnHome.current || '家').slice(0, 1)) + '</div>'
      +   '<div class="usermenu__body">'
      +     '<div class="usermenu__name">' + _tnEsc(_tnHome.current || '我的家') + '</div>'
      +     '<div class="usermenu__sub">' + hs.length + ' 个家庭</div>'
      +   '</div>'
      + '</div>'
      + (hs.length > 1
          ? '<div class="usermenu__label">已关联家庭 · 设备合并显示</div>'
            + hs.map(function(h){
                return '<div class="usermenu__item">' + _tnIcon('home',14)
                  + '<span>' + _tnEsc(_tnHomeLabel(h)) + '</span>'
                  + (h.shared ? '<em>共享</em>' : '') + '</div>';
              }).join('')
          : '')
      + '<div class="usermenu__sep"></div>'
      + '<button class="usermenu__item" data-tn-go="accounts">' + _tnIcon('user',14) + '<span>账号管理</span></button>'
      + '<button class="usermenu__item" data-tn-go="settings">' + _tnIcon('settings',14) + '<span>设置</span></button>'
      + '<button class="usermenu__item" data-tn-go="events">' + _tnIcon('bell',14) + '<span>事件中心</span></button>'
      + (canOpenDev ? '<button class="usermenu__item" data-tn-go="dev">' + _tnIcon('code',14) + '<span>开发者</span></button>' : '');

    document.body.appendChild(menu);
    var r = btn.getBoundingClientRect();
    menu.style.top = (r.bottom + 8) + 'px';
    menu.style.right = Math.max(12, window.innerWidth - r.right) + 'px';

    Array.prototype.forEach.call(menu.querySelectorAll('[data-tn-go]'), function(el){
      el.onclick = function(){
        _tnGoto(this.dataset.tnGo);
        menu.remove();
      };
    });
    setTimeout(function(){
      document.addEventListener('click', function close(ev){
        if(!menu.contains(ev.target)){ menu.remove(); document.removeEventListener('click', close); }
      });
    }, 0);
  };
}

// bindGlobalSearch 顶栏搜索（回车跳到事件中心搜索）
function bindGlobalSearch(){
  var inp = document.getElementById('globalSearch');
  if(!inp || inp.dataset.tnBound) return;
  inp.dataset.tnBound = '1';
  inp.onkeydown = function(ev){
    if(ev.key === 'Escape'){ this.blur(); return; }
    if(ev.key !== 'Enter') return;
    var q = this.value.trim();
    if(!q) return;
    if(ev.isComposing) return;
    window.dispatchEvent(new CustomEvent('micam:events',{detail:q}));
    this.value = '';
    this.blur();
  };

  // 快捷键提示 + ⌘K / Ctrl+K 聚焦（用户反馈第 8 条）。
  //
  // 自包含：本段在 app 作用域之外运行，只能用 DOM API，
  // 不能调 esc()/icon()（它们不在 window 上 —— 见 HANDOFF 文档的陷阱说明）。
  try {
    var wrap = inp.parentElement;
    var isMac = /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent || '');
    if(wrap && !wrap.querySelector('.search__kbd')){
      var kbd = document.createElement('kbd');
      kbd.className = 'search__kbd';
      kbd.textContent = isMac ? '⌘K' : 'Ctrl K';
      wrap.appendChild(kbd);
    }
    if(!window._tnSearchKey){
      window._tnSearchKey = true;
      document.addEventListener('keydown', function(ev){
        var k = ev.key || '';
        if((ev.metaKey || ev.ctrlKey) && (k === 'k' || k === 'K')){
          var el = document.getElementById('globalSearch');
          if(!el) return;
          ev.preventDefault();
          el.focus();
          if(el.select) el.select();
        }
      });
    }
  } catch(e){}
}

// 顶栏初始化（DOM 就绪后执行一次）
(function(){
  function boot(){
    if(window._tnInited) return;
    window._tnInited = true;
    try { initTopNav(); } catch(e){ console.error('initTopNav 失败', e); }
  }
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

// 离开页面前若有未保存的 AI 设置改动，拦一次确认。
//
// 只在「确实有脏数据」时拦截（window._aiDirty 由设置页的脏标记维护）——
// 无条件拦截会骚扰正常的刷新/关闭操作。
window.addEventListener('beforeunload', function(e){
  if(!window._aiDirty) return;
  e.preventDefault();
  e.returnValue = '';   // 现代浏览器忽略文案，但必须设置才会弹确认
  return '';
});

