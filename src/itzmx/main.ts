import { GM_getValue, GM_registerMenuCommand, GM_setValue } from '$';
declare const elmGetter: typeof import('../types/element_getter').elmGetter;

(async function () {
  'use strict';

  const lastrun = GM_getValue('lastrun', '0000');
  const day = new Date().getDate().toString().padStart(2, '0');
  const month = new Date().getMonth().toString().padStart(2, '0');
  const today = month + day;
  if (lastrun === today && GM_getValue('hasCheckin', false)) {
    return;
  }

  // Your code here...
  const check = await elmGetter.get('#qiandao', document, 10000);
  if (check) {
    const time = new Date().getMilliseconds();
    const id = time % 9;
    let emo: HTMLElement | null | undefined;
    if (id == 0) {
      emo = await elmGetter.get<HTMLElement>('#kx');
    } else if (id == 1) {
      emo = await elmGetter.get<HTMLElement>('#ng');
    } else if (id == 2) {
      emo = await elmGetter.get<HTMLElement>('#ym');
    } else if (id == 3) {
      emo = await elmGetter.get<HTMLElement>('#wl');
    } else if (id == 4) {
      emo = await elmGetter.get<HTMLElement>('#nu');
    } else if (id == 5) {
      emo = await elmGetter.get<HTMLElement>('#ch');
    } else if (id == 6) {
      emo = await elmGetter.get<HTMLElement>('#fd');
    } else if (id == 7) {
      emo = await elmGetter.get<HTMLElement>('#yl');
    } else if (id == 8) {
      emo = await elmGetter.get<HTMLElement>('#shuai');
    }
    emo!.click();
    const say = await elmGetter.get<HTMLInputElement>('#todaysay');
    say!.value = '签到qd' + day;
    if (GM_getValue('clickCheckin', true)) {
      const checkin = await elmGetter.get<HTMLElement>(
        '#qiandao > p > button > strong',
      );
      checkin!.click();
      GM_setValue('hasCheckin', true);
    } else {
      GM_setValue('hasCheckin', false);
    }
    GM_setValue('lastrun', today);
  } else {
    GM_setValue('hasCheckin', false);
  }
})();

if (GM_getValue('clickCheckin', false)) {
  var isClick = GM_registerMenuCommand('✅点击签到按钮', () => {
    switchCheckout();
  });
} else {
  isClick = GM_registerMenuCommand('❌点击签到按钮', () => {
    switchCheckout();
  });
}

function switchCheckout() {
  GM_setValue('clickCheckin', !GM_getValue('clickCheckin', true));
  if (GM_getValue('clickCheckin', false)) {
    GM_registerMenuCommand(
      '✅点击签到按钮',
      () => {
        switchCheckout();
      },
      { id: isClick },
    );
  } else {
    GM_registerMenuCommand(
      '❌点击签到按钮',
      () => {
        switchCheckout();
      },
      { id: isClick },
    );
  }
}
