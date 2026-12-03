// ============================================================
// ESSIMU UGANDA — BLOG SITEMAP  /blog-sitemap.xml
// Every published article, built live from the blog_posts table.
// ============================================================
const Catalogue = (require('../assets/js/catalogue.js'), globalThis.EssimuCatalogue);
const SUPABASE_URL = 'https://ptlciktuhfmmbrgmowid.supabase.co';
const PUBLISHABLE_KEY = 'sb_publishable_lBRCkzGE-erx7XgD3NhPag_3znsuUju';

function buildSitemap(posts) {
  const urls = posts.map(p => '<url><loc>' + Catalogue.escapeHtml(Catalogue.SITE_URL + '/blog/' + p.slug + '/') + '</loc>' +
    '<lastmod>' + String(p.updated_at || p.created_at).slice(0, 10) + '</lastmod></url>');
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.join('\n') + '\n</urlset>\n';
}

async function handler(req, res) {
  try {
    const response = await fetch(SUPABASE_URL + '/rest/v1/blog_posts?select=slug,created_at,updated_at&published=eq.true&order=created_at.desc',
      { headers: { apikey: PUBLISHABLE_KEY, Authorization: 'Bearer ' + PUBLISHABLE_KEY } });
    if (!response.ok) throw new Error('Blog request failed: ' + response.status);
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    res.end(buildSitemap(await response.json()));
  } catch (error) {
    console.error('blog sitemap failed:', error);
    res.statusCode = 502; // never an empty 200
    res.setHeader('Cache-Control', 'no-store');
    res.end('Sitemap temporarily unavailable.');
  }
}

module.exports = handler;
module.exports.buildSitemap = buildSitemap;
