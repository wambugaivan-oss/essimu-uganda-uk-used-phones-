// ============================================================
// ESSIMU UGANDA — REPAIR PAGES
//   /repair/<brand>/                 one hub per device brand/type
//   /repair/<brand>-<model>-repair/  one page per model
//
// Built on the server from the repair catalogue in
// assets/js/repair-data.js — the same records the repair price
// guide (repair.html) uses. Prices are read from that file when
// the page is built; they are never typed into this code, so a
// price changed there changes everywhere.
//
// A model gets its own page only when the catalogue lists at
// least 3 priced repairs for it, so no page is thin.
// These are Service pages (not Product pages).
// vercel.json rewrites /repair/:slug to this function.
// ============================================================
const Catalogue = (require('../assets/js/catalogue.js'), globalThis.EssimuCatalogue);
const { PARTS, CATEGORIES } = require('../assets/js/repair-data.js');
const { page } = require('./product.js');
const { layout, send, jsonLd, WA_ICON, SHOP_ADDRESS } = page;

const esc = Catalogue.escapeHtml;
const fmt = Catalogue.formatUGX;
const SITE = Catalogue.SITE_URL;
const MIN_REPAIRS = 3;
// Device types whose catalogue entries are many near-identical models (a TV in
// every size, laptops by class). One summary page each, not one page per row.
const SUMMARY_TYPES = ['tvs', 'laptops'];
// Types with no distinct models (universal / any model): left to the repair guide.
const GUIDE_ONLY = ['desktops', 'powerbanks', 'routers', 'accessories', 'audio'];

// Names shown for the brand tabs of the repair guide. Phone brands are put
// in front of model names that do not already carry them (e.g. "Galaxy S23").
const PHONE_BRANDS = { apple: 'Apple', samsung: 'Samsung', tecno: 'Tecno', infinix: 'Infinix', itel: 'itel', pixel: 'Google',
  oppo: 'Oppo', redmi: 'Xiaomi', nokia: 'Nokia', huawei: 'Huawei', motorola: 'Motorola', sony: 'Sony', vivo: 'Vivo' };
const HUB_TITLES = { apple: 'iPhone', samsung: 'Samsung Phone', tecno: 'Tecno Phone', infinix: 'Infinix Phone', itel: 'itel Phone',
  pixel: 'Google Pixel', oppo: 'Oppo Phone', redmi: 'Redmi & Xiaomi Phone', nokia: 'Nokia Phone', huawei: 'Huawei Phone',
  motorola: 'Motorola Phone', sony: 'Sony Xperia', vivo: 'Vivo Phone', tvs: 'TV', laptops: 'Laptop', tablets: 'Tablet',
  smartwatches: 'Smartwatch', audio: 'Audio & Earbuds', gaming: 'Gaming Console', desktops: 'Desktop PC',
  powerbanks: 'Power Bank', routers: 'Router & Modem', accessories: 'Accessory' };

const labelOf = {};
CATEGORIES.forEach(c => { labelOf[c.slug] = c.label; });

function displayName(slug, model) {
  const prefix = PHONE_BRANDS[slug];
  if (!prefix || model.toLowerCase().indexOf(prefix.toLowerCase()) === 0 || /^iphone|^ipad/i.test(model)) return model;
  return prefix + ' ' + model;
}

// ---- build the index once per server start ----
const models = new Map();   // slug → { brand, model, name, parts[] }
const brands = new Map();   // brand → models[]
(function build() {
  PARTS.forEach(part => {
    const key = part.s + '\u0000' + part.m;
    if (!models.has(key)) models.set(key, { brand: part.s, model: part.m, name: displayName(part.s, part.m), parts: [] });
    models.get(key).parts.push(part);
  });
  const bySlug = new Map();
  models.forEach(m => {
    if (m.parts.length < MIN_REPAIRS || SUMMARY_TYPES.indexOf(m.brand) !== -1 || GUIDE_ONLY.indexOf(m.brand) !== -1) return;
    m.slug = Catalogue.slugify(m.name) + '-repair'; // name already carries the brand
    if (bySlug.has(m.slug)) m.slug += '-' + Catalogue.slugify(m.model); // never let two models share an address
    bySlug.set(m.slug, m);
    if (!brands.has(m.brand)) brands.set(m.brand, []);
    brands.get(m.brand).push(m);
  });
  models.bySlug = bySlug;
})();

// Keep repair URLs slashless so they match the Vercel /repair/:slug rewrite.
// The redirect above normalizes any older trailing-slash links to these canonicals.
const pathOf = m => '/repair/' + m.slug;
const hubPath = brand => '/repair/' + brand;

const EXTRA_STYLE = `
.rp-image-slot{min-height:190px;aspect-ratio:16/7;display:flex;align-items:center;justify-content:center;border:1px dashed var(--border2);border-radius:14px;background:linear-gradient(135deg,var(--bg3),var(--surface));color:var(--text3);font-size:.88rem;font-weight:600}.rp-image-caption{font-size:.78rem;color:var(--text3);margin-top:8px}
.rp-hub-controls{display:grid;grid-template-columns:minmax(180px,.8fr) minmax(240px,1.2fr);gap:12px;margin:22px 0 10px}.rp-hub-controls select,.rp-hub-controls input{width:100%;min-height:46px;padding:11px 14px;border:1px solid var(--border2);border-radius:10px;background:var(--surface);color:var(--text);font:inherit}.rp-hub-count{font-size:.8rem;color:var(--text2);margin:10px 0 14px}.rp-hub-table{width:100%;border-collapse:collapse;font-size:.88rem}.rp-hub-table th,.rp-hub-table td{text-align:left;padding:12px 13px;border-bottom:1px solid var(--border);vertical-align:middle}.rp-hub-table th{font-size:.7rem;text-transform:uppercase;letter-spacing:1px;color:var(--text2)}.rp-hub-table a{color:var(--text);font-weight:650}.rp-hub-table a:hover{color:var(--blue)}.rp-hub-model{display:block;font-size:.73rem;color:var(--text3);font-weight:400;margin-top:3px}.rp-hub-price{font-weight:800;white-space:nowrap}.rp-hub-empty{padding:24px;border:1px solid var(--border);border-radius:12px;color:var(--text2)}@media(max-width:650px){.rp-hub-controls{grid-template-columns:1fr}.rp-hub-table th:nth-child(2),.rp-hub-table td:nth-child(2){display:none}.rp-hub-table th,.rp-hub-table td{padding:10px 8px;font-size:.78rem}}
.rp-table{width:100%;border-collapse:collapse;font-size:.92rem;margin-top:8px}
.rp-table th,.rp-table td{text-align:left;padding:10px 12px;border-bottom:1px solid var(--border);vertical-align:top}
.rp-table th{color:var(--text2);font-size:.74rem;text-transform:uppercase;letter-spacing:1px}
.rp-table td.price{font-weight:800;white-space:nowrap}.rp-table td.time{color:var(--text2);font-size:.82rem}
.rp-wrap{overflow-x:auto}.pp-sec h2+p{margin-top:-4px}
@media(max-width:560px){.rp-table th:nth-child(2),.rp-table td:nth-child(2){display:none}}
`;

function waLink(text) {
  return 'https://wa.me/256756922058?text=' + encodeURIComponent(text);
}

function crumbsHtml(items) {
  return '<nav class="pp-crumbs" aria-label="Breadcrumb"><ol>' + items.map((c, i) => i === items.length - 1
    ? '<li aria-current="page">' + esc(c.name) + '</li>' : '<li><a href="' + c.path + '">' + esc(c.name) + '</a></li>').join('') + '</ol></nav>';
}

function crumbsSchema(items, url) {
  return { '@type': 'BreadcrumbList', itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name,
    item: c.path ? SITE + c.path : url })) };
}

function modelPage(m) {
  const url = SITE + pathOf(m);
  const brandLabel = HUB_TITLES[m.brand] || labelOf[m.brand];
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Repairs', path: '/repair.html' },
    { name: brandLabel + ' repairs', path: hubPath(m.brand) }, { name: m.name, path: null }];
  const parts = m.parts.slice().sort((a, b) => a.c.localeCompare(b.c) || a.pr - b.pr);
  const screen = parts.find(p => /^screen\b/i.test(p.p));
  const lead = screen ? 'screen replacement from ' + fmt(screen.pr) : 'prices for ' + parts.length + ' repairs';
  const others = (brands.get(m.brand) || []).filter(x => x !== m).slice(0, 12);

  const service = {
    '@type': 'Service', '@id': url + '#service',
    name: m.name + ' repair', serviceType: 'Device repair',
    description: 'Repair of the ' + m.name + ' at Essimu Uganda, Kampala: ' + parts.slice(0, 5).map(p => p.p.toLowerCase()).join(', ') + ' and more.',
    provider: { '@type': 'Store', name: 'Essimu Uganda', url: SITE + '/', telephone: '+256756922058' },
    areaServed: { '@type': 'City', name: 'Kampala' },
    url,
    hasOfferCatalog: { '@type': 'OfferCatalog', name: m.name + ' repair prices',
      itemListElement: parts.map(p => ({ '@type': 'Offer', priceCurrency: 'UGX', price: String(p.pr),
        itemOffered: { '@type': 'Service', name: m.name + ' ' + p.p + ' repair' } })) }
  };
  const schema = { '@context': 'https://schema.org', '@graph': [service, crumbsSchema(crumbs, url)] };

  const body = '<main class="pp">\n' + crumbsHtml(crumbs) + '\n' +
    '<div class="pp-brand">' + esc(brandLabel) + ' repair</div>\n<h1>' + esc(m.name) + ' Repair Prices in Kampala</h1>\n' +
    '<p class="pp-note">Essimu Uganda repairs the ' + esc(m.name) + ' at our shop on William Street, Kampala — ' + esc(lead) + '. ' +
    'These are our current list prices; we confirm the exact price after a free diagnosis.</p>\n' +
    '<div class="pp-actions"><a class="pp-btn wa" href="' + esc(waLink('Hello Essimu Uganda, I need a repair for my ' + m.name)) + '" target="_blank" rel="noopener">' + WA_ICON + 'Book this repair on WhatsApp</a>' +
    '<a class="pp-btn" href="tel:+256756922058">Call 0756 922 058</a></div>\n' +
    '<section class="pp-sec rp-image-section"><h2>Repair reference image</h2><div class="rp-image-slot" role="img" aria-label="Image space reserved for ' + esc(m.name) + ' repair parts"><span>Image coming soon</span></div><p class="rp-image-caption">A reference image for this device and its repair components will be added here.</p></section>\n' +
    '<section class="pp-sec"><h2>' + esc(m.name) + ' repair price list</h2><div class="rp-wrap"><table class="rp-table"><thead><tr><th>Repair</th><th>Type</th><th>Price</th><th>Time</th></tr></thead><tbody>' +
    parts.map(p => '<tr id="repair-' + m.parts.indexOf(p) + '"><td>' + esc(p.p) + '</td><td>' + esc(p.c) + '</td><td class="price">' + esc(fmt(p.pr)) + '</td><td class="time">' + esc(p.d) + '</td></tr>').join('') +
    '</tbody></table></div></section>\n' +
    '<section class="pp-sec"><h2>What to expect</h2><ul>' +
    '<li>Free diagnosis: send a photo or describe the fault on WhatsApp and we will quote you.</li>' +
    '<li>3-month warranty on the part replaced and the repair done. <a href="/terms.html#repair-warranty">Repair warranty terms</a>.</li>' +
    '<li>Back up your data where you can before the repair. <a href="/terms.html#repairs">How we handle your device and data</a>.</li>' +
    '<li>Not worth repairing? We also buy used phones and offer swaps and top-ups — <a href="' + esc(waLink('Hello Essimu Uganda, I want to swap or sell my ' + m.name)) + '" target="_blank" rel="noopener">ask us</a>.</li></ul></section>\n' +
    '<section class="pp-sec"><h2>Visit Essimu Uganda</h2><p>' + esc(SHOP_ADDRESS) + '. Open every day, 8:00 AM – 8:00 PM.</p></section>\n' +
    (others.length ? '<section class="pp-sec"><h2>Other ' + esc(brandLabel.toLowerCase()) + ' repair prices</h2><div class="pp-links">' +
      others.map(o => '<a href="' + pathOf(o) + '">' + esc(o.name) + '</a>').join('') + '</div></section>\n' : '') +
    '<section class="pp-sec"><div class="pp-links"><a href="' + hubPath(m.brand) + '">All ' + esc(brandLabel) + ' repairs</a><a href="/repair.html">Full repair price guide</a><a href="/uk-used.html">UK used phones</a><a href="/brand-new.html">Brand new phones</a></div></section>\n</main>';

  return layout({
    title: m.name.replace(/^Samsung Galaxy /i, 'Galaxy ').replace(/^Google Pixel /i, 'Pixel ') + ' Repair Prices Uganda | Essimu',
    description: m.name + ' repair in Kampala: ' + (screen ? 'screen replacement from ' + fmt(screen.pr) + ', ' : '') + parts.length +
      ' repairs priced. Free diagnosis, 3-month repair warranty. Book on WhatsApp 0756 922 058.',
    canonical: url, robots: 'index, follow', ogType: 'website', body, schema, extraStyle: EXTRA_STYLE
  });
}

function hubPage(brand) {
  const list = (brands.get(brand) || []).slice().sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }));
  const url = SITE + hubPath(brand);
  const title = HUB_TITLES[brand] || labelOf[brand];
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Repairs', path: '/repair.html' }, { name: title + ' repairs', path: null }];
  const rows = list.flatMap(m => m.parts.slice().sort((a, b) => a.c.localeCompare(b.c) || a.p.localeCompare(b.p)).map((p, i) => ({
    model: m, part: p, index: m.parts.indexOf(p)
  })));
  const body = '<main class="pp">\n' + crumbsHtml(crumbs) + '\n' +
    '<div class="pp-brand">' + esc(title) + ' repair guide</div>\n<h1>' + esc(title) + ' Repair Prices in Kampala</h1>\n' +
    '<p class="pp-note">Browse repair options from the same live repair catalogue used by our full Repair Price Guide. Filter by model or search for a part. Select any repair to open its model page at the exact repair and see the price, estimated time, warranty and booking details.</p>\n' +
    '<div class="pp-actions"><a class="pp-btn wa" href="' + esc(waLink('Hello Essimu Uganda, I need a ' + title + ' repair')) + '" target="_blank" rel="noopener">' + WA_ICON + 'Ask on WhatsApp</a><a class="pp-btn" href="/repair.html">Full repair price guide</a></div>\n' +
    '<section class="pp-sec"><h2>' + rows.length + ' repair options across ' + list.length + ' models</h2>' +
    '<div class="rp-hub-controls"><select id="rpModelFilter" aria-label="Filter by model"><option value="">All ' + esc(title.toLowerCase()) + ' models</option>' +
    list.map(m => '<option value="' + esc(m.name.toLowerCase()) + '">' + esc(m.name) + '</option>').join('') +
    '</select><input id="rpPartSearch" type="search" placeholder="Search model or repair (screen, battery, camera…)" aria-label="Search repair options"></div>' +
    '<p class="rp-hub-count" id="rpHubCount">' + rows.length + ' repair options found</p><div class="rp-wrap"><table class="rp-hub-table"><thead><tr><th>Repair / Model</th><th>Category</th><th>Estimated time</th><th>Price</th></tr></thead><tbody id="rpHubRows">' +
    rows.map(r => '<tr data-model="' + esc(r.model.name.toLowerCase()) + '" data-search="' + esc((r.model.name + ' ' + r.part.p + ' ' + r.part.c).toLowerCase()) + '"><td><a href="' + pathOf(r.model) + '#repair-' + r.index + '">' + esc(r.part.p) + '<span class="rp-hub-model">' + esc(r.model.name) + '</span></a></td><td>' + esc(r.part.c) + '</td><td class="time">' + esc(r.part.d) + '</td><td class="rp-hub-price">' + esc(fmt(r.part.pr)) + '</td></tr>').join('') +
    '</tbody></table></div><p class="rp-hub-empty" id="rpHubEmpty" hidden>No matching repairs found. Try another search or ask us for a quote on WhatsApp.</p></section>\n' +
    '<section class="pp-sec"><h2>Repair information</h2><ul><li>Prices and estimated times are pulled from the same repair catalogue as the full price guide.</li><li>Every repair includes a 3-month warranty on the part replaced and repair done, subject to the <a href="/terms.html#repair-warranty">repair warranty terms</a>.</li><li>We confirm the exact quote after a free diagnosis.</li></ul></section>\n' +
    '<section class="pp-sec"><div class="pp-links"><a href="/repair.html">Full repair price guide</a><a href="/terms.html#repair-warranty">Repair warranty terms</a></div></section>\n</main>' +
    '<script>(function(){var model=document.getElementById("rpModelFilter"),search=document.getElementById("rpPartSearch"),rows=[].slice.call(document.querySelectorAll("#rpHubRows tr")),count=document.getElementById("rpHubCount"),empty=document.getElementById("rpHubEmpty");function apply(){var m=model.value,q=search.value.trim().toLowerCase(),n=0;rows.forEach(function(row){var show=(!m||row.getAttribute("data-model")===m)&&(!q||row.getAttribute("data-search").indexOf(q)!==-1);row.hidden=!show;if(show)n++;});count.textContent=n+" repair options found";empty.hidden=n!==0;}model.addEventListener("change",apply);search.addEventListener("input",apply);})();</script>';
  const schema = { '@context': 'https://schema.org', '@graph': [crumbsSchema(crumbs, url)] };
  return layout({
    title: title + ' Repair Prices Uganda | Essimu',
    description: title + ' repair prices in Kampala. Browse ' + rows.length + ' model-specific screen, battery, camera and other repair options, with prices and estimated times from Essimu Uganda.',
    canonical: url, robots: 'index, follow', ogType: 'website', body, schema, extraStyle: EXTRA_STYLE
  });
}

// One page per summary type: for each repair, the lowest and highest list price across the models.
function summaryPage(type) {
  const rows = new Map();
  const group = [];
  models.forEach(m => { if (m.brand === type) { group.push(m); m.parts.forEach(p => {
    const key = p.c + '\u0000' + p.p;
    const row = rows.get(key) || { name: p.p, type: p.c, lo: Infinity, hi: 0, time: p.d };
    row.lo = Math.min(row.lo, p.pr); row.hi = Math.max(row.hi, p.pr); rows.set(key, row);
  }); } });
  const list = [...rows.values()].sort((a, b) => a.type.localeCompare(b.type) || a.name.localeCompare(b.name));
  const title = HUB_TITLES[type];
  const url = SITE + hubPath(type);
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Repairs', path: '/repair.html' }, { name: title + ' repairs', path: null }];
  const range = r => r.lo === r.hi ? fmt(r.lo) : fmt(r.lo) + ' – ' + fmt(r.hi);
  const body = '<main class="pp">\n' + crumbsHtml(crumbs) + '\n<h1>' + esc(title) + ' Repair Prices in Kampala</h1>\n' +
    '<p class="pp-note">Essimu Uganda repairs ' + esc(title.toLowerCase()) + 's at our shop on William Street, Kampala. The price depends on the model' + (type === 'tvs' ? ' and screen size' : ' and class') +
    ' — the ranges below cover the ' + group.length + ' entries in our price guide, and we confirm the exact price after a free diagnosis.</p>\n' +
    '<div class="pp-actions"><a class="pp-btn wa" href="' + esc(waLink('Hello Essimu Uganda, I need a ' + title.toLowerCase() + ' repair')) + '" target="_blank" rel="noopener">' + WA_ICON + 'Get an exact quote on WhatsApp</a>' +
    '<a class="pp-btn" href="/repair.html">See the full price guide</a></div>\n' +
    '<section class="pp-sec"><h2>' + esc(title) + ' repair price ranges</h2><div class="rp-wrap"><table class="rp-table"><thead><tr><th>Repair</th><th>Type</th><th>Price</th><th>Time</th></tr></thead><tbody>' +
    list.map(r => '<tr><td>' + esc(r.name) + '</td><td>' + esc(r.type) + '</td><td class="price">' + esc(range(r)) + '</td><td class="time">' + esc(r.time) + '</td></tr>').join('') +
    '</tbody></table></div></section>\n' +
    '<section class="pp-sec"><h2>What to expect</h2><ul><li>Free diagnosis: send a photo or describe the fault on WhatsApp.</li>' +
    '<li>3-month warranty on the part replaced and the repair done. <a href="/terms.html#repair-warranty">Repair warranty terms</a>.</li></ul></section>\n' +
    '<section class="pp-sec"><h2>Visit Essimu Uganda</h2><p>' + esc(SHOP_ADDRESS) + '. Open every day, 8:00 AM – 8:00 PM.</p></section>\n</main>';
  const service = { '@type': 'Service', '@id': url + '#service', name: title + ' repair', serviceType: 'Device repair', url,
    provider: { '@type': 'Store', name: 'Essimu Uganda', url: SITE + '/', telephone: '+256756922058' }, areaServed: { '@type': 'City', name: 'Kampala' } };
  return layout({
    title: title + ' Repair Prices in Uganda | Essimu Uganda',
    description: title + ' repair prices in Kampala: screens, batteries, charging ports and more. Free diagnosis and a 3-month repair warranty at Essimu Uganda.',
    canonical: url, robots: 'index, follow', ogType: 'website', body,
    schema: { '@context': 'https://schema.org', '@graph': [service, crumbsSchema(crumbs, url)] }, extraStyle: EXTRA_STYLE });
}

function notFound() {
  return layout({ title: 'Repair page not found | Essimu Uganda', description: 'This repair page is not available.', robots: 'noindex, follow', ogType: 'website', extraStyle: EXTRA_STYLE,
    body: '<main class="pp"><h1>We could not find that repair page</h1><p class="pp-note">See all repair prices or ask us on WhatsApp.</p><div class="pp-actions"><a class="pp-btn" href="/repair.html">Repair price guide</a><a class="pp-btn wa" href="' +
      esc(waLink('Hello Essimu Uganda, I need a repair.')) + '" target="_blank" rel="noopener">Ask on WhatsApp</a></div></main>' });
}

function handler(req, res) {
  const slug = String((req.query && req.query.slug) || '').toLowerCase().replace(/\/+$/, '');
  const model = models.bySlug.get(slug);
  if (model) return send(res, 200, modelPage(model), 'public, s-maxage=3600, stale-while-revalidate=86400');
  if (brands.has(slug)) return send(res, 200, hubPage(slug), 'public, s-maxage=3600, stale-while-revalidate=86400');
  if (SUMMARY_TYPES.indexOf(slug) !== -1) return send(res, 200, summaryPage(slug), 'public, s-maxage=3600, stale-while-revalidate=86400');
  return send(res, 404, notFound(), 'public, s-maxage=300');
}

function sitemapUrls() {
  const urls = [];
  brands.forEach((_, brand) => urls.push(SITE + hubPath(brand)));
  SUMMARY_TYPES.forEach(type => urls.push(SITE + hubPath(type)));
  models.bySlug.forEach(m => urls.push(SITE + pathOf(m)));
  return urls;
}

module.exports = handler;
module.exports.sitemapUrls = sitemapUrls;
module.exports.brands = brands;
module.exports.SUMMARY_TYPES = SUMMARY_TYPES;
module.exports.modelBySlug = models.bySlug;
