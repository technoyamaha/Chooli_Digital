// Some hosts internally rewrite the site root to a default index document.
const normalizePublicPath = (path = '/') => {
  const pathname = (path.split('?')[0].split('#')[0] || '/').replace(/\/+$/, '') || '/';
  return pathname === '/index.php' || pathname === '/index.html' ? '/' : pathname;
};

module.exports = { normalizePublicPath };
