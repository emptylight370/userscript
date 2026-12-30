// 输入密码界面生效
const pwd = document.querySelector('#pwd');
if (pwd) {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const button = document.querySelector('#sub') as HTMLElement;
      if (button) button.click();
    }
  });
}
