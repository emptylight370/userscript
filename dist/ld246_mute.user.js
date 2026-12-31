// ==UserScript==
// @name               Liu Yun forum video auto mute
// @name:zh-CN         链滴社区视频自动静音
// @namespace          https://github.com/emptylight370/userscript
// @version            1.0.3
// @author             EmptyLight
// @description        Auto mute video after load page
// @description:zh-CN  页面加载后自动静音视频
// @license            MPL-2.0
// @icon               https://ld246.com/images/favicon-dark.png
// @homepage           https://github.com/emptylight370/userscript
// @homepageURL        https://github.com/emptylight370/userscript
// @source             https://github.com/emptylight370/userscript/blob/main/src/ld246_mute/main.ts
// @supportURL         https://github.com/emptylight370/userscript/issues/new
// @match              https://ld246.com/article/*
// @match              https://liuyun.io/article/*
// @require            https://scriptcat.org/lib/2253/1.0.1/show_message.js?sha384-Q0BbaLOJiTRt8J+rVUJmEyfqypzuAkkSPFfCETaElFACP1VhsCv9HVf9pXP5grl1
// @grant              GM_getValue
// @grant              GM_registerMenuCommand
// @grant              GM_setClipboard
// @grant              GM_setValue
// @run-at             document-end
// ==/UserScript==

(function() {
	"use strict";
	var _GM_getValue = (() => typeof GM_getValue != "undefined" ? GM_getValue : void 0)();
	var _GM_registerMenuCommand = (() => typeof GM_registerMenuCommand != "undefined" ? GM_registerMenuCommand : void 0)();
	var _GM_setClipboard = (() => typeof GM_setClipboard != "undefined" ? GM_setClipboard : void 0)();
	var _GM_setValue = (() => typeof GM_setValue != "undefined" ? GM_setValue : void 0)();
	if (location.href.match(/subject\/\d+\/ep$/i)) (document.querySelector("div.line_detail")?.querySelectorAll("h6"))?.forEach((title) => {
		const aElement = title.querySelector("a");
		const spanElement = title.querySelector("span.tip");
		if (aElement && aElement.textContent.length > 0) {
			const copyBtn = copyTitle(aElement, /(?<=\d\.)(.+)/);
			title.insertBefore(copyBtn, spanElement);
		}
		if (spanElement && spanElement.textContent.length > 0) {
			const copyBtn = copyTitle(spanElement, /(?<=\/\s+)(.+)/);
			title.appendChild(copyBtn);
		}
	});
	function copyTitle(element, regex) {
		const copyBtn = document.createElement("a");
		copyBtn.className = "copy";
		copyBtn.innerHTML = "📋";
		copyBtn.title = "复制标题文本";
		copyBtn.style.cursor = "pointer";
		copyBtn.addEventListener("click", () => {
			const matched = element.textContent?.match(regex)?.[1];
			if (matched === void 0) return;
			_GM_setClipboard(matched, void 0, () => {
				if (_GM_getValue("notification", true)) show_message({
					message: `复制标题成功<br/>${matched}`,
					type: "info",
					position: "top-left",
					opacity: .7,
					autoClose: 2
				});
			});
		});
		return copyBtn;
	}
	if (_GM_getValue("notification", true)) var notification_setting_name = "脚本通知：启用";
	else notification_setting_name = "脚本通知：禁用";
	var notification_setting = _GM_registerMenuCommand(notification_setting_name, notification_setting_click);
	function notification_setting_click() {
		_GM_setValue("notification", !_GM_getValue("notification", true));
		if (_GM_getValue("notification", true)) {
			var notification_setting_name = "脚本通知：启用";
			show_message({
				message: "通知已启用，在此处显示",
				type: "info",
				position: "top-left",
				opacity: .7,
				autoClose: 2
			});
		} else notification_setting_name = "脚本通知：禁用";
		notification_setting = _GM_registerMenuCommand(notification_setting_name, notification_setting_click, { id: notification_setting });
	}
})();
