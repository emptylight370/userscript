import { GM_openInTab } from '$';

// ScriptCat 后台/定时脚本：生命周期靠脚本返回的 Promise 跟踪。
// 源码用顶层 await/throw（构建产物由 vite.config.ts 的 scriptcat-return 插件
// 把 IIFE 改写为 return 语句，将 Promise 交给管理器），不要照搬 JS 版的顶层 return。
try {
  GM_openInTab('https://ld246.com/activity/checkin', {
    active: true,
    insert: false,
    setParent: false,
  });
  console.log('打开链滴签到成功');
} catch {
  // reject CATRetryError 触发管理器 10 秒后重试
  throw new CATRetryError('打开链滴签到失败', 10);
}
