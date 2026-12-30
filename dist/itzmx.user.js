// ==UserScript==
// @name         Itzmx签到脚本
// @namespace    https://github.com/emptylight370/userscript
// @version      1.2.3
// @author       EmptyLight
// @description  自动完成itzmx论坛的签到
// @icon         https://bbs.itzmx.com/favicon.ico
// @homepage     https://github.com/emptylight370/userscript
// @homepageURL  https://github.com/emptylight370/userscript
// @source       https://github.com/emptylight370/userscript/blob/main/src/itzmx/main.ts
// @supportURL   https://github.com/emptylight370/userscript/issues/new
// @match        https://bbs.itzmx.com/*
// @require      https://scriptcat.org/lib/513/2.1.0/ElementGetter.js#sha256=aQF7JFfhQ7Hi+weLrBlOsY24Z2ORjaxgZNoni7pAz5U=
// @grant        GM_getValue
// @grant        GM_registerMenuCommand
// @grant        GM_setValue
// @run-at       document-end
// ==/UserScript==

(function() {
	"use strict";
	var _GM_getValue = (() => typeof GM_getValue != "undefined" ? GM_getValue : void 0)();
	var _GM_registerMenuCommand = (() => typeof GM_registerMenuCommand != "undefined" ? GM_registerMenuCommand : void 0)();
	var _GM_setValue = (() => typeof GM_setValue != "undefined" ? GM_setValue : void 0)();
	(async function() {
		"use strict";
		const lastrun = _GM_getValue("lastrun", "0000");
		const day = new Date().getDate().toString().padStart(2, "0");
		const today = new Date().getMonth().toString().padStart(2, "0") + day;
		if (lastrun === today && _GM_getValue("hasCheckin", false)) return;
		if (await elmGetter.get("#qiandao", document, 1e4)) {
			const id = new Date().getMilliseconds() % 9;
			let emo;
			if (id == 0) emo = await elmGetter.get("#kx");
			else if (id == 1) emo = await elmGetter.get("#ng");
			else if (id == 2) emo = await elmGetter.get("#ym");
			else if (id == 3) emo = await elmGetter.get("#wl");
			else if (id == 4) emo = await elmGetter.get("#nu");
			else if (id == 5) emo = await elmGetter.get("#ch");
			else if (id == 6) emo = await elmGetter.get("#fd");
			else if (id == 7) emo = await elmGetter.get("#yl");
			else if (id == 8) emo = await elmGetter.get("#shuai");
			emo.click();
			const say = await elmGetter.get("#todaysay");
			say.value = "签到qd" + day;
			if (_GM_getValue("clickCheckin", true)) {
				(await elmGetter.get("#qiandao > p > button > strong")).click();
				_GM_setValue("hasCheckin", true);
			} else _GM_setValue("hasCheckin", false);
			_GM_setValue("lastrun", today);
		} else _GM_setValue("hasCheckin", false);
	})();
	if (_GM_getValue("clickCheckin", false)) var isClick = _GM_registerMenuCommand("✅点击签到按钮", () => {
		switchCheckout();
	});
	else isClick = _GM_registerMenuCommand("❌点击签到按钮", () => {
		switchCheckout();
	});
	function switchCheckout() {
		_GM_setValue("clickCheckin", !_GM_getValue("clickCheckin", true));
		if (_GM_getValue("clickCheckin", false)) _GM_registerMenuCommand("✅点击签到按钮", () => {
			switchCheckout();
		}, { id: isClick });
		else _GM_registerMenuCommand("❌点击签到按钮", () => {
			switchCheckout();
		}, { id: isClick });
	}
})();
