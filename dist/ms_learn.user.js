// ==UserScript==
// @name         Microsoft Learn跳转中文版本
// @namespace    https://github.com/emptylight370/userscript
// @version      1.0.3
// @author       EmptyLight
// @description  打开Microsoft Learn自动从英文跳转到中文版本
// @license      MPL-2.0
// @homepage     https://github.com/emptylight370/userscript
// @homepageURL  https://github.com/emptylight370/userscript
// @source       https://github.com/emptylight370/userscript/blob/main/src/ms_learn/main.ts
// @supportURL   https://github.com/emptylight370/userscript/issues/new
// @match        https://learn.microsoft.com/*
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
	if (!location.pathname.includes(_GM_getValue("target_language", "zh-cn"))) {
		const target = _GM_getValue("target_language", "zh-cn");
		const href = location.href.replace(/(?<=\/)\w{2}-\w{2}(?=\/)/i, target);
		location.href = href;
	}
	_GM_registerMenuCommand("设置目标语言", () => {
		const input = prompt("请输入自定义语言标识，例如 zh-cn", _GM_getValue("target_language", "zh-cn"));
		if (!input) {
			_GM_deleteValue("target_language");
			return;
		}
		if (!input.match(/^\w{2}-\w{2}$/i)) alert("语言标识格式不正确，请使用 xx-xx 格式");
		_GM_setValue("target_language", input);
		alert("已保存，将在刷新后生效：" + input);
	});
})();
