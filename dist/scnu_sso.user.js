// ==UserScript==
// @name               SCNU SSO redirect
// @name:zh-CN         SCNU统一认证登录跳转
// @namespace          https://github.com/emptylight370/userscript
// @version            1.1.4
// @author             EmptyLight
// @description        Auto redirect to SSO login page
// @description:zh-CN  自动跳转到统一认证登录页面
// @license            MPL-2.0
// @icon               https://sso.scnu.edu.cn/AccountService/static/fullscreen/images/scnulogo-icon.png
// @homepage           https://github.com/emptylight370/userscript
// @homepageURL        https://github.com/emptylight370/userscript
// @source             https://github.com/emptylight370/userscript/blob/main/src/scnu_sso/main.ts
// @supportURL         https://github.com/emptylight370/userscript/issues/new
// @match              https://moodle.scnu.edu.cn/login/index.php
// @match              https://jwxt.scnu.edu.cn/xtgl/login_slogin.html
// @match              https://jwxt.scnu.edu.cn/xtgl/index_initMenu.html
// @run-at             document-start
// ==/UserScript==

(function() {
	"use strict";
	delivery();
	function delivery() {
		try {
			if (location.href.includes("moodle")) moodleResolve();
			else if (location.href.includes("jwxt")) jwxtResolve();
		} catch (error) {
			setTimeout(delivery, 300);
		}
	}
	function moodleResolve() {
		const btn = document.querySelector("#ssobtn");
		if (btn) {
			const href = btn.getAttribute("href");
			if (href) location.href = href;
			else throw new Error("No such href included in the button!");
		} else throw new Error("No such button in the page!");
	}
	function jwxtResolve() {
		let btn = null;
		if (location.href.includes("login_slogin")) {
			btn = document.querySelector("#tysfyzdl");
			if (btn) btn.click();
			else throw new Error("No such login button found!");
		} else if (location.href.includes("index_initMenu")) {
			btn = document.querySelector("#btn_yd");
			if (btn) {
				if (btn.innerText !== "已阅读") setTimeout(jwxtResolve, 250);
				else btn.click();
			} else throw new Error("No any button found in the page!");
		}
	}
})();
