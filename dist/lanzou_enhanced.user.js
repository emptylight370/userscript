// ==UserScript==
// @name               Lanzou Enhanced
// @name:zh-CN         蓝奏云增强
// @namespace          https://github.com/emptylight370/userscript
// @version            1.1.2
// @author             EmptyLight
// @description        Add some actions to lanzou.
// @description:zh-CN  为蓝奏云添加一些功能。
// @license            MPL-2.0
// @icon               https://images.bakstotre.com/assets/favicon.ico
// @homepage           https://github.com/emptylight370/userscript
// @homepageURL        https://github.com/emptylight370/userscript
// @source             https://github.com/emptylight370/userscript/blob/main/src/lanzou_enhanced/main.ts
// @supportURL         https://github.com/emptylight370/userscript/issues/new
// @include            https://*.lanzou*.com/*
// @run-at             document-end
// ==/UserScript==

(function() {
	"use strict";
	if (document.querySelector("#pwd")) document.addEventListener("keydown", (e) => {
		if (e.key === "Enter") {
			const button = document.querySelector("#sub");
			if (button) button.click();
		}
	});
})();
