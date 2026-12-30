// ==UserScript==
// @name         GKD快照审查器跳转
// @namespace    https://github.com/emptylight370/userscript
// @version      1.1.3
// @author       EmptyLight
// @description  重定向 i.gkd.li 到第三方快照审查器
// @homepage     https://github.com/emptylight370/userscript
// @homepageURL  https://github.com/emptylight370/userscript
// @source       https://github.com/emptylight370/userscript/blob/main/src/gkd_redirect/main.ts
// @supportURL   https://github.com/emptylight370/userscript/issues/new
// @match        https://i.gkd.li/*
// @match        https://li.chenge.eu.org/*
// @grant        GM_deleteValue
// @grant        GM_getValue
// @grant        GM_registerMenuCommand
// @grant        GM_setValue
// @run-at       document-start
// ==/UserScript==

(function() {
	"use strict";
	var _GM_deleteValue = (() => typeof GM_deleteValue != "undefined" ? GM_deleteValue : void 0)();
	var _GM_getValue = (() => typeof GM_getValue != "undefined" ? GM_getValue : void 0)();
	var _GM_registerMenuCommand = (() => typeof GM_registerMenuCommand != "undefined" ? GM_registerMenuCommand : void 0)();
	var _GM_setValue = (() => typeof GM_setValue != "undefined" ? GM_setValue : void 0)();
	(function() {
		"use strict";
		if (location.hostname !== "i.gkd.li") return;
		const target = _GM_getValue("gkd_target", "https://li.chenge.eu.org");
		const path = location.pathname;
		const search = location.search;
		location.href = target + path + search;
	})();
	_GM_registerMenuCommand("设置自定义目标域名", () => {
		const input = prompt("请输入自定义域名 (含协议)，例如 https://example.com", _GM_getValue("gkd_target", "https://li.chenge.eu.org"));
		if (!input) {
			_GM_deleteValue("gkd_target");
			return;
		}
		try {
			const parsed = new URL(input);
			_GM_setValue("gkd_target", parsed.origin);
			alert("已保存，将在刷新后生效：" + parsed.origin);
		} catch (e) {
			alert("域名格式不正确，请包含 http/https");
		}
	});
})();
