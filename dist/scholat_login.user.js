// ==UserScript==
// @name         Scholat login
// @namespace    https://github.com/emptylight370/userscript
// @version      1.0.5
// @author       EmptyLight
// @description  Auto redirect to login page when open scholat website.
// @license      MPL-2.0
// @icon         https://scholat.com/favicon.ico
// @homepage     https://github.com/emptylight370/userscript
// @homepageURL  https://github.com/emptylight370/userscript
// @source       https://github.com/emptylight370/userscript/blob/main/src/scholat_login/main.ts
// @supportURL   https://github.com/emptylight370/userscript/issues/new
// @match        https://www.scholat.com
// @run-at       document-end
// ==/UserScript==

(function() {
	"use strict";
	window.addEventListener("load", () => {
		const href = document.querySelector("#loginHref").href;
		location.href = href;
	});
})();
