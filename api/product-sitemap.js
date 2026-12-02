// ============================================================
// ESSIMU UGANDA — PRODUCT SITEMAP  /product-sitemap.xml
//
// Lists every product page (active products that have enough
// information for their own page). Generated live from the
// database, so new products appear and removed ones disappear
// without editing any file. Sold-out products stay listed.
// ============================================================
const Catalogue = (require('../assets/js/catalogue.js'), globalThis.EssimuCatalogue);

const SUPABASE_URL = 'https://ptlciktuhfmmbrgmowid.supabase.co';
const PUBLISHABLE_KEY = 'sb_publishable_lBRCkzGE-erx7XgD3NhPag_3znsuUju';

function buildSitemap(rows) {
  const urls = rows.map(Catalogue.toProduct).filter(p => p && Catalogue.hasOwnPage(p)).map(p =>
    '<url><loc>' + Catalogue.escapeHtml(Catalogue.SITE_URL + Catalogue.productPath(p)) + '</loc>' +
    (p.updatedAt ? '<lastmod>' + String(p.updatedAt).slice(0, 10) + '</lastmod>' : '') + '</url>');
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.join('\n') + '\n</urlset>\n';
}

async function handler(req, res) {
  try {
    const rows = await Catalogue.fetchRows({
      headers: { apikey: PUBLISHABLE_KEY, Authorization: 'Bearer ' + PUBLISHABLE_KEY }
    });
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    res.end(buildSitemap(rows));
  } catch (error) {
    console.error('product sitemap failed:', error);
    res.statusCode = 502; // never an empty 200, so a blip cannot wipe the sitemap
    res.setHeader('Cache-Control', 'no-store');
    res.end('Sitemap temporarily unavailable.');
  }
}

module.exports = handler;
module.exports.buildSitemap = buildSitemap;
