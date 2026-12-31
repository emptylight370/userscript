// ==UserScript==
// @name               Liu Yun forum auto checkin
// @name:zh-CN         链滴社区自动签到
// @namespace          https://github.com/emptylight370/userscript
// @version            1.0.2
// @author             EmptyLight
// @description        Auto click checkin button
// @description:zh-CN  自动点击签到按钮
// @license            MPL-2.0
// @icon               https://ld246.com/images/favicon-dark.png
// @homepage           https://github.com/emptylight370/userscript
// @homepageURL        https://github.com/emptylight370/userscript
// @source             https://github.com/emptylight370/userscript/blob/main/src/ld246_checkin/main.ts
// @supportURL         https://github.com/emptylight370/userscript/issues/new
// @match              https://ld246.com/activity/checkin
// @match              https://liuyun.io/activity/checkin
// @run-at             document-end
// ==/UserScript==

(async function() {
	"use strict";
	for (let i = 0; i < 10; i++) {
		if (clickBtn()) break;
		await new Promise((resolve) => setTimeout(resolve, 1e3));
	}
	function clickBtn() {
		const button = document.querySelector(".btn.green");
		if (!button) {
			if (document.querySelector(".btn")?.innerHTML.match(/.*\d$/)) return true;
			else return false;
		}
		button.click();
		return true;
	}
})();
