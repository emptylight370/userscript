import {
  GM_getValue,
  GM_registerMenuCommand,
  GM_setClipboard,
  GM_setValue,
} from '$';
declare const show_message: typeof import('../types/show_message').show_message;

(function () {
  'use strict';

  // 查看动漫章节
  if (location.href.match(/subject\/\d+\/ep$/i)) {
    const eps = document.querySelector('div.line_detail');
    const titles = eps?.querySelectorAll('h6');
    titles?.forEach((title) => {
      const aElement = title.querySelector('a');
      const spanElement = title.querySelector('span.tip') as HTMLSpanElement;
      if (aElement && aElement.textContent.length > 0) {
        const copyBtn = copyTitle(aElement, /(?<=\d\.)(.+)/);
        title.insertBefore(copyBtn, spanElement);
      }
      if (spanElement && spanElement.textContent.length > 0) {
        const copyBtn = copyTitle(spanElement, /(?<=\/\s+)(.+)/);
        title.appendChild(copyBtn);
      }
    });
  }
})();

// ANCHOR - 复制标题文本的函数
/**
 * 传入元素生成一个复制按钮用于复制元素文本
 * @param element 要复制的元素
 * @param regex 用于匹配元素文本的正则表达式，取第 1 个捕获组作为复制内容
 * @returns 复制传入元素的textContent的按钮
 */
function copyTitle(
  element: HTMLAnchorElement | HTMLSpanElement,
  regex: RegExp,
) {
  // 创建复制按钮
  const copyBtn = document.createElement('a');
  copyBtn.className = 'copy';
  copyBtn.innerHTML = '📋';
  copyBtn.title = '复制标题文本';
  copyBtn.style.cursor = 'pointer';
  copyBtn.addEventListener('click', () => {
    // textContent 可能为 null、match 可能未命中、捕获组可能缺省
    const matched = element.textContent?.match(regex)?.[1];
    if (matched === undefined) return;
    GM_setClipboard(matched, undefined, () => {
      if (GM_getValue('notification', true)) {
        show_message({
          message: `复制标题成功<br/>${matched}`,
          type: 'info',
          position: 'top-left',
          opacity: 0.7,
          autoClose: 2,
        });
      }
    });
  });
  return copyBtn;
}

/**
 * NOTE - 添加油猴设置项
 */
// SECTION 添加设置项 - 通知设置
if (GM_getValue('notification', true)) {
  var notification_setting_name = '脚本通知：启用';
} else {
  notification_setting_name = '脚本通知：禁用';
}
var notification_setting = GM_registerMenuCommand(
  notification_setting_name,
  notification_setting_click,
);

// SECTION 通知设置的点击事件
function notification_setting_click() {
  // GM_unregisterMenuCommand(notification_setting);
  GM_setValue('notification', !GM_getValue('notification', true));
  if (GM_getValue('notification', true)) {
    var notification_setting_name = '脚本通知：启用';
    show_message({
      message: '通知已启用，在此处显示',
      type: 'info',
      position: 'top-left',
      opacity: 0.7,
      autoClose: 2,
    });
  } else {
    notification_setting_name = '脚本通知：禁用';
  }
  notification_setting = GM_registerMenuCommand(
    notification_setting_name,
    notification_setting_click,
    {
      id: notification_setting,
    },
  );
}
// !SECTION 通知设置的点击事件
// !SECTION 添加设置项 - 通知设置
