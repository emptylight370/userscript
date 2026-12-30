window.addEventListener('load', () => {
  const href = (document.querySelector('#loginHref') as HTMLAnchorElement).href;
  location.href = href;
});
