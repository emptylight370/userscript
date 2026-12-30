/**
 * ScriptCat 后台/定时脚本运行时注入的全局构造器。
 * 在 Promise reject 一个 CATRetryError 时触发管理器的定时重试（最小间隔 5 秒）。
 * 仅在 background/crontab 脚本的沙箱中存在；@grant none 模式下不可用。
 */
declare const CATRetryError: new (message: string, seconds?: number) => Error;
