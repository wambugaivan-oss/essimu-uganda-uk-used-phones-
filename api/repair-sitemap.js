// ============================================================
// ESSIMU UGANDA — REPAIR SITEMAP  /repair-sitemap.xml
// Lists the repair pages built by api/repair.js. Static data, so
// it only changes when assets/js/repair-data.js changes.
// ============================================================
const { sitemapUrls } = require('./repair.js');

module.exports = function handler(req, res) {
  const urls = sitemapUrls().map(u => '<url><loc>' + u + '</loc></url>').join('\n');
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=604800');
  res.end('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '\n</urlset>\n');
};
