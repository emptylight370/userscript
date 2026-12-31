// ==UserScript==
// @name         打开链滴签到
// @namespace    https://github.com/emptylight370/userscript
// @version      1.0.2
// @author       EmptyLight
// @description  打开链滴签到页触发签到脚本
// @license      MPL-2.0
// @icon         https://ld246.com/images/favicon-dark.png
// @homepage     https://github.com/emptylight370/userscript
// @homepageURL  https://github.com/emptylight370/userscript
// @source       https://github.com/emptylight370/userscript/blob/main/src/ld246_checkin_bg/main.ts
// @supportURL   https://github.com/emptylight370/userscript/issues/new
// @grant        GM_openInTab
// @crontab      * * once * *
// ==/UserScript==

return (async function() {
	"use strict";
	var _GM_openInTab = (() => typeof GM_openInTab != "undefined" ? GM_openInTab : void 0)();
	try {
		_GM_openInTab("https://ld246.com/activity/checkin", {
			active: true,
			insert: false,
			setParent: false
		});
		console.log("打开链滴签到成功");
	} catch {
		throw new CATRetryError("打开链滴签到失败", 10);
	}
})();
