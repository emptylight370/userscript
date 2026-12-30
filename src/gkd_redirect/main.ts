import {
  GM_deleteValue,
  GM_getValue,
  GM_registerMenuCommand,
  GM_setValue,
} from '$';

(function () {
  'use strict';

  if (location.hostname !== 'i.gkd.li') return;

  const target = GM_getValue('gkd_target', 'https://li.chenge.eu.org');
  const path = location.pathname;
  const search = location.search;
  location.href = target + path + search;
})();

GM_registerMenuCommand('设置自定义目标域名', () => {
  const input = prompt(
    '请输入自定义域名 (含协议)，例如 https://example.com',
    GM_getValue('gkd_target', 'https://li.chenge.eu.org'),
  );
  if (!input) {
    GM_deleteValue('gkd_target');
    return;
  }
  try {
    const parsed = new URL(input);
    GM_setValue('gkd_target', parsed.origin);
    alert('已保存，将在刷新后生效：' + parsed.origin);
  } catch (e) {
    alert('域名格式不正确，请包含 http/https');
  }
});
