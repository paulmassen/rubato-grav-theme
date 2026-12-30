(() => {
  const links = document.querySelectorAll('.site-nav a');
  links.forEach((link) => {
    if (link.href === window.location.href) link.setAttribute('aria-current', 'page');
  });
})();
