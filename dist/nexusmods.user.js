// ==UserScript==
// @name               Better Nexus Mods
// @name:zh-CN         更好的Nexus Mods
// @namespace          https://github.com/emptylight370/userscript
// @version            1.3.4
// @author             EmptyLight
// @description        Try to do something on nexusmods website.
// @description:zh-CN  尝试在nexusmods网站上做一些事情。
// @license            MPL-2.0
// @icon               https://nexusmods.com/favicon.ico
// @homepage           https://github.com/emptylight370/userscript
// @homepageURL        https://github.com/emptylight370/userscript
// @source             https://github.com/emptylight370/userscript/blob/main/src/nexusmods/main.ts
// @supportURL         https://github.com/emptylight370/userscript/issues/new
// @match              https://www.nexusmods.com/*
// @run-at             document-end
// ==/UserScript==

(function() {
	"use strict";
	removeADs();
	setTimeout(checkProblems, 3e3);
	window.addEventListener("popstate", checkProblems);
	function removeADs() {
		let adsContainer = document.querySelector(".ads");
		let flag = false;
		if (!adsContainer) {
			adsContainer = document.querySelector("[data-testid=\"ad-container-player\"]");
			if (adsContainer) {
				adsContainer.parentElement?.parentElement?.removeChild(adsContainer.parentElement);
				flag = true;
			}
		} else {
			adsContainer.parentElement?.removeChild(adsContainer);
			flag = true;
		}
		if (flag) setTimeout(removeADs, 3e3);
	}
	function checkProblems() {
		var center = document.querySelector(".text-center");
		console.log(center);
		if (center?.firstChild?.textContent === "Oops!") {
			location.reload();
			console.log("error occurs! reload page!");
			setTimeout(checkProblems, 3e3);
		}
	}
})();
