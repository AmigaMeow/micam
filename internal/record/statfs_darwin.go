package record

// 供开发机验证磁盘配额逻辑，使用 Darwin 自身的 Statfs_t。

import "syscall"

type syscallStatfs = syscall.Statfs_t

func statfs(path string, st *syscallStatfs) error {
	return syscall.Statfs(path, st)
}
