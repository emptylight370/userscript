removeADs();
setTimeout(checkProblems, 3000);

window.addEventListener('popstate', checkProblems);

function removeADs() {
  let adsContainer = document.querySelector('.ads');
  let flag = false;
  if (!adsContainer) {
    adsContainer = document.querySelector(
      '[data-testid="ad-container-player"]',
    );
    if (adsContainer) {
      adsContainer.parentElement?.parentElement?.removeChild(
        adsContainer.parentElement,
      );
      flag = true;
    }
  } else {
    adsContainer.parentElement?.removeChild(adsContainer);
    flag = true;
  }
  if (flag) {
    setTimeout(removeADs, 3000);
  }
}

function checkProblems() {
  var center = document.querySelector('.text-center');
  console.log(center);
  if (center?.firstChild?.textContent === 'Oops!') {
    location.reload();
    console.log('error occurs! reload page!');
    setTimeout(checkProblems, 3000);
  }
}
