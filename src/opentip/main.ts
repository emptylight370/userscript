click();

function click() {
  try {
    let loginButton = document.querySelector(
      "[data-testid='menu-navigation-footer-login']",
    );
    if (loginButton?.textContent.includes('@')) {
      return;
    } else if (loginButton?.textContent == 'Sign in') {
      (
        document.querySelector(
          "[data-testid='menu-navigation-footer-login']",
        ) as HTMLElement
      ).click();
    }
  } catch (error) {
    setTimeout(click, 300);
  }
  let inputs = document.querySelectorAll('.ant-checkbox-input');
  inputs.forEach((input) => {
    if (input instanceof HTMLInputElement && !input.checked) {
      input.click();
    }
  });
  (
    document.querySelector(
      '.ant-btn.AceptPrivacyMenu_loginButton_UDhpnVig',
    ) as HTMLElement
  ).click();
}
