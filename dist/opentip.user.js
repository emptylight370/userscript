// ==UserScript==
// @name               OpenTip Login
// @name:zh-CN         OpenTip登录
// @namespace          https://github.com/emptylight370/userscript
// @version            1.1.4
// @author             EmptyLight
// @description        Auto login to OpenTip. Currently some features are usable.
// @description:zh-CN  自动登录到OpenTip。目前部分功能可用。
// @license            MPL-2.0
// @icon               https://opentip.kaspersky.com/favicon.ico
// @homepage           https://github.com/emptylight370/userscript
// @homepageURL        https://github.com/emptylight370/userscript
// @source             https://github.com/emptylight370/userscript/blob/main/src/opentip/main.ts
// @supportURL         https://github.com/emptylight370/userscript/issues/new
// @match              https://opentip.kaspersky.com
// @run-at             document-end
// ==/UserScript==

(function() {
	"use strict";
	click();
	function click() {
		try {
			let loginButton = document.querySelector("[data-testid='menu-navigation-footer-login']");
			if (loginButton?.textContent.includes("@")) return;
			else if (loginButton?.textContent == "Sign in") document.querySelector("[data-testid='menu-navigation-footer-login']").click();
		} catch (error) {
			setTimeout(click, 300);
		}
		document.querySelectorAll(".ant-checkbox-input").forEach((input) => {
			if (input instanceof HTMLInputElement && !input.checked) input.click();
		});
		document.querySelector(".ant-btn.AceptPrivacyMenu_loginButton_UDhpnVig").click();
	}
})();
