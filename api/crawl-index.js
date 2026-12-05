// Crawlable HTML directory for search engines and visitors.
// Product/category cards on the main storefront are hydrated in the browser;
// this server-rendered directory gives crawlers ordinary HTML links to every
// published product, repair page and blog article.
const Catalogue = (require('../assets/js/catalogue.js'), globalThis.EssimuCatalogue);
const Repair = require('./repair.js');

const SITE = Catalogue.SITE_URL;
const SUPABASE_URL = 'https://ptlciktuhfmmbrgmowid.supabase.co';
const PUBLISHABLE_KEY = 'sb_publishable_lBRCkzGE-erx7XgD3NhPag_3znsuUju';
const PAGE_SIZE = 200;

function esc(value) {
  return String(value == null ? '' : value).replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function shell(title, description, canonical, body) {
  return '<!doctype html><html lang="en"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + esc(title) + ' | Essimu Uganda</title>' +
    '<meta name="description" content="' + esc(description) + '">' +
    '<meta name="robots" content="index,follow">' +
    '<link rel="canonical" href="' + esc(canonical) + '">' +
    '<meta name="theme-color" content="#101827">' +
    '<style>body{font:16px/1.65 system-ui,sans-serif;max-width:1100px;margin:auto;padding:24px;color:#172033}a{color:#1456a0}h1,h2{line-height:1.2}ul{padding-left:22px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:8px 28px}.grid li{padding:3px 0}.pager{display:flex;gap:18px;flex-wrap:wrap;margin:28px 0;padding:16px 0;border-top:1px solid #ddd;border-bottom:1px solid #ddd}.muted{color:#586579}header,footer{padding:16px 0}footer{border-top:1px solid #ddd;margin-top:36px}</style>' +
    '</head><body><header><a href="/">Essimu Uganda</a> · <a href="/sitemap.xml">XML sitemap</a></header>' +
    body + '<footer><a href="/">Home</a> · <a href="/blog.html">Blog</a> · <a href="/repair.html">Repairs</a> · <a href="/accessories.html">Accessories</a></footer></body></html>';
}

function pagination(type, page, total) {
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const parts = [];
  if (page > 1) parts.push('<a rel="prev" href="/crawl-index.html?type=' + type + '&amp;page=' + (page - 1) + '">← Previous</a>');
  parts.push('<span class="muted">Page ' + page + ' of ' + pages + ' · ' + total + ' entries</span>');
  if (page < pages) parts.push('<a rel="next" href="/crawl-index.html?type=' + type + '&amp;page=' + (page + 1) + '">Next →</a>');
  return '<nav class="pager" aria-label="Directory pages">' + parts.join('') + '</nav>';
}

function listPage(type, page, products, repairs, blogs) {
  let items = [];
  let heading = '';
  let description = '';
  if (type === 'products') {
    heading = 'All product pages';
    description = 'Browse every published phone, laptop, tablet and accessory product page at Essimu Uganda.';
    items = products.map(p => ({ url: Catalogue.productPath(p), label: [p.title, p.storage, p.cond].filter(Boolean).join(' · ') }));
  } else if (type === 'repairs') {
    heading = 'All repair price pages';
    description = 'Browse model-specific repair prices and service pages at Essimu Uganda, Kampala.';
    items = repairs.map(url => {
      const slug = url.slice((SITE + '/repair/').length);
      const model = Repair.modelBySlug.get(slug);
      return { url: '/repair/' + slug, label: model ? model.name + ' repair prices' : slug.replace(/-/g, ' ') + ' repair prices' };
    });
  } else {
    heading = 'All blog articles';
    description = 'Read every published phone, laptop and technology guide from Essimu Uganda.';
    items = blogs.map(p => ({ url: '/blog/' + p.slug, label: p.title || p.slug }));
  }
  const total = items.length;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const safePage = Math.min(Math.max(1, page), pages);
  const slice = items.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const links = slice.map(item => '<li><a href="' + esc(item.url) + '">' + esc(item.label) + '</a></li>').join('');
  const body = '<main><p><a href="/crawl-index.html">All directories</a></p><h1>' + esc(heading) + '</h1><p>' +
    esc(description) + '</p>' + pagination(type, safePage, total) + '<ul class="grid">' + links +
    '</ul>' + pagination(type, safePage, total) + '</main>';
  return shell(heading, description, SITE + '/crawl-index.html?type=' + type + '&page=' + safePage, body);
}

function landing(products, repairs, blogs) {
  const groups = [
    ['products', 'Product pages', products.length, 'Every active product with enough confirmed details for its own page'],
    ['repairs', 'Repair price pages', repairs.length, 'Brand, device and model-specific repair pages'],
    ['blog', 'Blog articles', blogs.length, 'Published buying guides and technology articles']
  ];
  const body = '<main><h1>Explore the Essimu Uganda website</h1>' +
    '<p>Browse our complete product catalogue, repair price pages and published guides. Every link below is a normal HTML link to a live page.</p>' +
    '<div class="grid">' + groups.map(g => '<section><h2>' + esc(g[1]) + '</h2><p>' + g[2] + ' pages</p><p class="muted">' + esc(g[3]) + '</p><p><a href="/crawl-index.html?type=' + g[0] + '&amp;page=1">Browse ' + esc(g[1].toLowerCase()) + ' →</a></p></section>').join('') +
    '</div><h2>Shop and services</h2><ul><li><a href="/samsung.html">Samsung phones</a></li><li><a href="/iphone.html">iPhones</a></li><li><a href="/accessories.html">Accessories</a></li><li><a href="/laptops.html">Laptops</a></li><li><a href="/repair.html">Repair price guide</a></li><li><a href="/blog.html">Blog home</a></li></ul>' +
    '<section><h2>About this catalogue</h2><p>Esimu Uganda is a Kampala-based phone and technology shop. The catalogue includes brand-new and UK-used smartphones, laptops, tablets, TVs, smartwatches, audio products and accessories. Product pages show the model details, condition and listed price recorded for each item. Stock can change, so customers should confirm the exact unit and current availability before ordering.</p>' +
    '<p>Repair directories organise screen, battery, charging and other service prices by brand and model. The blog contains practical phone and laptop buying guides, device-care advice and information for customers in Uganda. Use the product or service page to check details, then contact Essimu Uganda through WhatsApp or by phone if you need a current quote.</p></section></main>';
  return shell('Website directory', 'Browse Essimu Uganda product listings, phone and gadget repair prices, and practical buying guides for customers in Kampala and across Uganda.', SITE + '/crawl-index.html', body);
}

async function handler(req, res) {
  try {
    const rows = await Catalogue.fetchRows();
    const products = rows.map(Catalogue.toProduct).filter(p => p && Catalogue.hasOwnPage(p));
    const repairs = Repair.sitemapUrls();
    const response = await fetch(SUPABASE_URL + '/rest/v1/blog_posts?select=slug,title&published=eq.true&order=created_at.desc', {
      headers: { apikey: PUBLISHABLE_KEY, Authorization: 'Bearer ' + PUBLISHABLE_KEY }
    });
    if (!response.ok) throw new Error('Blog directory request failed: ' + response.status);
    const blogs = await response.json();
    const query = req.query || {};
    const type = ['products', 'repairs', 'blog'].includes(String(query.type || '')) ? String(query.type) : '';
    const requestedPage = Number.parseInt(query.page, 10);
    const page = Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1;
    const html = type ? listPage(type, page, products, repairs, blogs) : landing(products, repairs, blogs);
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=1800, stale-while-revalidate=86400');
    res.end(html);
  } catch (error) {
    console.error('crawl index failed:', error);
    res.statusCode = 502;
    res.setHeader('Cache-Control', 'no-store');
    res.end('Website directory temporarily unavailable.');
  }
}

module.exports = handler;
module.exports.landing = landing;
module.exports.listPage = listPage;
module.exports.pagination = pagination;
