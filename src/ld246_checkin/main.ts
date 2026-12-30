for (let i = 0; i < 10; i++) {
  const result = clickBtn();
  if (result) break;
  await new Promise((resolve) => setTimeout(resolve, 1000));
}

function clickBtn() {
  const button = document.querySelector('.btn.green') as HTMLElement;
  if (!button) {
    const i = document.querySelector('.btn');
    if (i?.innerHTML.match(/.*\d$/)) return true;
    else return false;
  }
  button.click();
  return true;
}
