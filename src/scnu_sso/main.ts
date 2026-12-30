delivery();

/**
 * 处理不同域名的分拣
 */
function delivery() {
  try {
    if (location.href.includes('moodle')) {
      moodleResolve();
    } else if (location.href.includes('jwxt')) {
      jwxtResolve();
    }
  } catch (error) {
    setTimeout(delivery, 300);
  }
}

/**
 * 进行砺儒云跳转
 */
function moodleResolve() {
  const btn = document.querySelector('#ssobtn');
  if (btn) {
    const href = btn.getAttribute('href');
    if (href) {
      location.href = href;
    } else {
      throw new Error('No such href included in the button!');
    }
  } else {
    throw new Error('No such button in the page!');
  }
}

/**
 * 进行教务系统跳转
 */
function jwxtResolve() {
  let btn = null;
  if (location.href.includes('login_slogin')) {
    btn = document.querySelector('#tysfyzdl') as HTMLElement;
    if (btn) {
      btn.click();
    } else {
      throw new Error('No such login button found!');
    }
  } else if (location.href.includes('index_initMenu')) {
    btn = document.querySelector('#btn_yd') as HTMLElement;
    if (btn) {
      if (btn.innerText !== '已阅读') {
        setTimeout(jwxtResolve, 250);
      } else {
        btn.click();
      }
    } else {
      throw new Error('No any button found in the page!');
    }
  }
}
