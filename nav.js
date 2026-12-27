(() => {
  if (location.protocol === 'file:') {
    const patchLinks = () => {
      document.querySelectorAll('a[href]').forEach((a) => {
        const href = a.getAttribute('href');
        if (href && href.endsWith('/') && !/^[a-z][a-z0-9+.-]*:/i.test(href) && !href.startsWith('//')) {
          a.setAttribute('href', href + 'index.html');
        }
      });
    };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', patchLinks, { once: true });
    } else {
      patchLinks();
    }
  } else if (/\/index\.html$/i.test(location.pathname)) {
    const cleanPath = location.pathname.replace(/\/index\.html$/i, '/');
    history.replaceState(null, '', cleanPath + location.search + location.hash);
  }
})();
