// Builds tablets.html and kids-tablets.html from the laptops.html category-page
// template, so they look and behave like every other category page: the same
// product cards, condition filters, brand dropdown and sort. Tablets come from
// the shop database (category 'Tablet') and are grouped under their brand.
// Run:  node scripts/build-guide-pages.js
const fs = require('fs');
const path = require('path');
const { page } = require('../api/product.js');
const Catalogue = globalThis.EssimuCatalogue;
const { WA_ICON } = page;
const esc = Catalogue.escapeHtml;
const SITE = Catalogue.SITE_URL;
const ROOT = path.join(__dirname, '..');
const wa = text => 'https://wa.me/256756922058?text=' + encodeURIComponent(text);

const EXTRA_CSS = `
.brand-group{margin-bottom:40px;}
.brand-group h2{font-family:var(--font-display);font-size:1.25rem;font-weight:700;margin-bottom:14px;display:flex;align-items:baseline;gap:10px;}
.brand-group h2 span{font-size:.8rem;font-weight:500;color:var(--text3);}
.empty-note{padding:40px 0;text-align:center;color:var(--text2);}
.guide{margin-top:56px;max-width:900px;}
.guide h2{font-family:var(--font-display);font-size:1.3rem;font-weight:700;margin:30px 0 12px;}
.guide p,.guide li{color:var(--text2);line-height:1.7;font-size:.95rem;}
.guide ul{padding-left:20px;display:grid;gap:8px;}
.guide a{color:var(--blue);text-decoration:underline;}
.gd-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px;margin-bottom:14px;}
.gd-box{padding:16px;border:1px solid var(--border);background:var(--surface);border-radius:var(--radius);}
.gd-box h3{font-size:1rem;margin-bottom:6px;}.gd-box p{font-size:.88rem;}
.gd-faq details{border-bottom:1px solid var(--border);padding:12px 0;}.gd-faq summary{font-weight:700;cursor:pointer;color:var(--text);}.gd-faq p{margin-top:8px;}
.guide-links{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px;}
.guide-links a{text-decoration:none;color:var(--text);background:var(--surface);border:1px solid var(--border);border-radius:100px;padding:7px 16px;font-size:.8rem;font-weight:600;}
.guide-links a:hover{border-color:var(--blue);color:var(--blue);}`;

const SCRIPT = `<script type="module">
import { fetchProducts } from './assets/js/catalogue-api.js';
import { renderProductGrid, injectProductItemListSchema } from './assets/js/products.js';

const KIDS = __KIDS__;
const grid = document.getElementById('productsGrid');
const countEl = document.getElementById('resultsCount');
const cntAll = document.getElementById('cnt-all');
const brandSelect = document.getElementById('brandSelect');
const FIRST = ['Samsung', 'Apple'];   // flagship brands lead, like every other page

let ALL_PRODUCTS = [];
let condFilter = 'all';
let brandFilter = 'all';
let sortMode = 'default';

const brandRank = b => { const i = FIRST.indexOf(b); return i === -1 ? FIRST.length : i; };
const byBrand = (a, b) => brandRank(a) - brandRank(b) || a.localeCompare(b);

function applyFiltersAndRender(){
  let list = ALL_PRODUCTS.filter(p =>
    (condFilter === 'all' || p.condition === condFilter) &&
    (brandFilter === 'all' || p.brand === brandFilter)
  );
  countEl.textContent = list.length + ' tablets found';
  grid.innerHTML = '';
  if (!list.length) {
    grid.innerHTML = '<div class="empty-note">No tablets match these filters right now. Message us on WhatsApp and we will find one for you.</div>';
    return;
  }
  if (sortMode === 'low')  list = list.slice().sort((a, b) => a.price - b.price);
  if (sortMode === 'high') list = list.slice().sort((a, b) => b.price - a.price);
  if (brandFilter === 'all' && sortMode === 'default') {
    // grouped by brand: Samsung, Apple, then the rest A to Z
    const brands = [...new Set(list.map(p => p.brand))].sort(byBrand);
    brands.forEach(brand => {
      const items = list.filter(p => p.brand === brand).sort((a, b) => a.price - b.price);
      const section = document.createElement('section');
      section.className = 'brand-group';
      section.innerHTML = '<h2>' + brand.replace(/[<>&]/g, '') + ' tablets <span>' + items.length + (items.length === 1 ? ' item' : ' items') + '</span></h2><div class="products-grid"></div>';
      grid.appendChild(section);
      renderProductGrid(section.querySelector('.products-grid'), items);
    });
  } else {
    const flat = document.createElement('div');
    flat.className = 'products-grid';
    grid.appendChild(flat);
    renderProductGrid(flat, list);
  }
}

async function init(){
  grid.innerHTML = '<div class="empty-note">Loading tablets…</div>';
  const rows = await fetchProducts({ category: 'Tablet' });
  ALL_PRODUCTS = rows.filter(p => p.price > 0 && /^kids/i.test(p.series || '') === KIDS);
  cntAll.textContent = ALL_PRODUCTS.length;
  [...new Set(ALL_PRODUCTS.map(p => p.brand))].sort(byBrand).forEach(brand => {
    const option = document.createElement('option');
    option.value = brand; option.textContent = brand;
    brandSelect.appendChild(option);
  });
  if (ALL_PRODUCTS.length) injectProductItemListSchema(ALL_PRODUCTS, document.querySelector('link[rel="canonical"]').href);
  applyFiltersAndRender();
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    condFilter = btn.dataset.cond;
    applyFiltersAndRender();
  });
});
brandSelect.addEventListener('change', e => { brandFilter = e.target.value; applyFiltersAndRender(); });
document.getElementById('sortSelect').addEventListener('change', e => { sortMode = e.target.value; applyFiltersAndRender(); });

init();
</script>`;

function build(def) {
  const url = SITE + '/' + def.file;
  const crumbs = [{ name: 'Home', path: '/' }, { name: def.name, path: null }];
  let html = fs.readFileSync(path.join(ROOT, 'laptops.html'), 'utf8');
  const swap = (re, to) => { if (!re.test(html)) throw new Error('template changed: ' + re); html = html.replace(re, () => to); };

  // ---- head: title, description, canonical, social tags ----
  swap(/<title>.*?<\/title>/, '<title>' + esc(def.title) + '</title>');
  swap(/<meta name="description" content=".*?">/, '<meta name="description" content="' + esc(def.description) + '">');
  swap(/<meta name="keywords" content=".*?">/, '<meta name="keywords" content="' + esc(def.keywords) + '">');
  swap(/<link rel="canonical" href=".*?">/, '<link rel="canonical" href="' + url + '">');
  swap(/<meta property="og:title" content=".*?">/, '<meta property="og:title" content="' + esc(def.title) + '">');
  swap(/<meta property="og:description" content=".*?">/, '<meta property="og:description" content="' + esc(def.description) + '">');
  swap(/<meta property="og:url" content=".*?">/, '<meta property="og:url" content="' + url + '">');

  // ---- structured data: keep the shop (Store) entry, add page, breadcrumb and FAQ ----
  const ld = /<script type="application\/ld\+json">\s*(.*?)\s*<\/script>/s.exec(html);
  const store = JSON.parse(ld[1])['@graph'].find(x => x['@type'] === 'Store');
  const schema = { '@context': 'https://schema.org', '@graph': [ store,
    { '@type': 'CollectionPage', '@id': url + '#page', name: def.title, url, description: def.description,
      isPartOf: { '@type': 'WebSite', name: 'Essimu Uganda', url: SITE + '/' }, about: { '@type': 'Thing', name: def.name } },
    { '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.path ? SITE + c.path : url })) },
    { '@type': 'FAQPage', mainEntity: def.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }
  ] };
  html = html.replace(ld[0], () => '<script type="application/ld+json">\n' + JSON.stringify(schema) + '\n</script>');

  // ---- WhatsApp links say "tablet" instead of "laptop" ----
  html = html.split('about%20a%20laptop').join('about%20a%20tablet');

  // ---- page body: hero, filters, grouped grid, repair strip, buying guide ----
  const heroWords = def.hero;
  const main = '<section class="cat-hero">\n<div class="cat-hero-bg"></div>\n<div class="breadcrumb"><a href="/">Home</a> / ' + esc(def.name) + '</div>\n' +
    '<h1>' + esc(heroWords[0]) + '<em>' + esc(heroWords[1]) + '</em></h1>\n<p>' + esc(def.intro) + '</p>\n</section>\n\n' +
    '<section class="section">\n<div class="filter-bar">\n' +
    '<button class="filter-btn active" data-cond="all">All (<span id="cnt-all">0</span>)</button>\n' +
    '<button class="filter-btn" data-cond="UK Used">UK Used</button>\n<button class="filter-btn" data-cond="Brand New">Brand New</button>\n' +
    '<select class="filter-select" id="brandSelect" aria-label="Filter by brand">\n<option value="all">All Brands</option>\n</select>\n' +
    '<select class="filter-select" id="sortSelect" aria-label="Sort tablets">\n<option value="default">Sort: Default</option>\n<option value="low">Price: Low to High</option>\n<option value="high">Price: High to Low</option>\n</select>\n</div>\n' +
    '<div class="results-count" id="resultsCount">Loading…</div>\n<div id="productsGrid"></div>\n\n' +
    '<div class="repair-strip">\n<div><h3>Need Tablet Repair?</h3><p>Cracked screen, weak battery or charging problem? See our tablet repair prices.</p></div>\n' +
    '<a href="/repair/tablets" class="btn-outline">See Tablet Repair Prices →</a>\n</div>\n\n' +
    '<div class="guide">\n' + def.sections.map(s => '<h2>' + esc(s.h) + '</h2>' + s.html).join('\n') + '\n' +
    '<div class="gd-faq"><h2>Questions we are often asked</h2>' + def.faq.map(([q, a]) => '<details><summary>' + esc(q) + '</summary><p>' + esc(a) + '</p></details>').join('') + '</div>\n' +
    '<h2>Visit Essimu Uganda</h2><p>' + esc(page.SHOP_ADDRESS) + '. Open every day, 8:00 AM – 8:00 PM.</p>\n' +
    '<p><a href="' + esc(wa(def.waText)) + '" target="_blank" rel="noopener">Ask for today’s price on WhatsApp</a></p>\n' +
    '<div class="guide-links">' + def.links.map(l => '<a href="' + l[0] + '">' + esc(l[1]) + '</a>').join('') + '</div>\n</div>\n</section>\n\n';
  swap(/<section class="cat-hero">[\s\S]*?<\/section>\s*<section class="section">[\s\S]*?<\/section>\s*(?=<footer)/, main);

  // ---- styles and script ----
  swap(/<\/style>/, EXTRA_CSS + '\n</style>');
  swap(/<script type="module">[\s\S]*?<\/script>/, SCRIPT.replace('__KIDS__', def.kids ? 'true' : 'false'));

  fs.writeFileSync(path.join(ROOT, def.file), html);
}

const box = (h, p) => '<div class="gd-box"><h3>' + esc(h) + '</h3><p>' + esc(p) + '</p></div>';
const list = items => '<ul>' + items.map(i => '<li>' + i + '</li>').join('') + '</ul>';
const common = [['/repair/tablets', 'Tablet repair prices'], ['/laptops.html', 'Laptops'], ['/uk-used.html', 'UK used phones'], ['/samsung.html', 'Samsung'], ['/iphone.html', 'iPhone'], ['/terms.html#warranty', 'Warranty'], ['/terms.html#delivery', 'Delivery']];

build({
  file: 'tablets.html', kids: false, hero: ['Tablets & iPads in ', 'Kampala'], keywords: 'tablets Uganda, iPad price Uganda, Samsung Galaxy Tab Uganda, buy tablet Kampala, kids tablet Uganda', name: 'Tablets', eyebrow: 'Tablets & iPads',
  title: 'Tablets in Uganda – Samsung Galaxy Tab, iPad, Lenovo & More | Essimu Uganda',
  description: 'Tablets and iPads in Kampala from Essimu Uganda: Samsung Galaxy Tab, iPad, Lenovo, Redmi Pad and more. Brand new and UK used, warranty and delivery. Ask for today’s price on WhatsApp.',
  h1: 'Tablets & iPads in Kampala', waText: 'Hello Essimu Uganda, I want to buy a tablet. Which ones do you have and at what price?',
  intro: 'Essimu Uganda sells brand new and UK used tablets and can help you pick the right one for study, work, entertainment or your children. Tablet stock and prices change often, so we confirm today’s price and availability on WhatsApp before you pay.',
  sections: [
    { h: 'Brands to ask us about', html: '<div class="gd-list">' +
      box('Samsung Galaxy Tab', 'A-series for everyday use and study; S-series for a bigger, brighter screen and a stylus.') +
      box('Apple iPad', 'iPad, iPad Air and iPad Pro — long software support and a large app library.') +
      box('Lenovo Tab', 'Practical Android tablets for school, videos and family use.') +
      box('Redmi Pad & Xiaomi Pad', 'Large screens and good battery life at friendly prices.') +
      box('Tecno MegaPad', 'Affordable Android tablets for study and entertainment.') +
      box('Kids tablets', 'itel KidPad, BeBe, Smartberry and Amazon Fire Kids. See our <a href="/kids-tablets.html">kids tablets guide</a>.'.replace(/<[^>]+>/g, '')) +
      '</div><p>Not every model is in stock at all times — message us the model you want and we will tell you what we have or can find.</p>' },
    { h: 'How to choose a tablet', html: list([
      '<strong>Storage:</strong> 64GB is fine for study and video apps; choose 128GB or more if you keep lots of downloads, photos or games.',
      '<strong>Wi-Fi or SIM:</strong> Wi-Fi-only tablets are cheaper. A SIM or LTE model lets you use mobile data when there is no Wi-Fi.',
      '<strong>Screen size:</strong> 8 inches is easy to carry; 10 to 11 inches is better for reading, notes and video.',
      '<strong>Battery and charger:</strong> check battery health on a used tablet and that the charger is included.',
      '<strong>Software updates:</strong> newer models keep getting updates and app support for longer.',
      '<strong>Brand new or UK used:</strong> UK used saves money; brand new gives you the longest life. We tell you the exact condition before you pay.']) },
    { h: 'Buying a UK used tablet', html: '<p>Every used device we sell is tested — display, touch, cameras, speakers, charging, WiFi and Bluetooth, battery and more — and graded honestly. See our <a href="/terms.html#used-condition">condition grades</a>, and test the tablet in front of us before you accept it.</p>' },
    { h: 'Warranty, delivery, swaps and repairs', html: list([
      '3-month warranty and a 2-week guarantee as set out on your receipt — <a href="/terms.html#warranty">warranty terms</a>.',
      'Free delivery in Kampala and nearby areas; delivery to other towns at extra cost — <a href="/terms.html#delivery">delivery policy</a>.',
      'Swap your old phone or tablet and top up the difference, or sell us your used device.',
      'Cracked screen or weak battery? See our <a href="/repair/tablets">tablet repair prices</a>.']) }
  ],
  faq: [
    ['Do you sell UK used tablets?', 'Yes. We sell brand new and UK used electronics, and tell you the exact condition of the tablet before you pay.'],
    ['What are your tablet prices?', 'Our current tablet prices are listed on this page. They change with stock and the market, so message us the model you want on WhatsApp 0756 922 058 to confirm today’s price.'],
    ['Can I swap my old phone for a tablet?', 'Yes. We accept swaps and top-ups: we value your device and you pay the difference.'],
    ['Do you repair tablets?', 'Yes. We repair tablet screens, batteries, charging ports and more. See the tablet repair price list on our repair pages.'],
    ['Do you deliver outside Kampala?', 'Yes. Delivery in Kampala and nearby areas is free; for other towns the delivery fee depends on the location and is paid before dispatch.']
  ],
  links: [['/kids-tablets.html', 'Kids tablets']].concat(common)
});

build({
  file: 'kids-tablets.html', kids: true, hero: ['Kids Tablets in ', 'Kampala'], keywords: 'kids tablet Uganda, Amazon Fire Kids Uganda, children tablet Kampala, learning tablet Uganda', name: 'Kids Tablets', eyebrow: 'Kids Tablets',
  title: 'Kids Tablets in Uganda – Learning & Study Tablets, Buying Guide | Essimu Uganda',
  description: 'Choosing a kids tablet in Kampala: what to look for by age, parental controls and durable cases. Ask Essimu Uganda about itel KidPad, BeBe, Smartberry, Amazon Fire Kids and Samsung or Lenovo tablets.',
  h1: 'Kids Tablets in Kampala — Buying Guide', waText: 'Hello Essimu Uganda, I want a tablet for my child. What do you have and at what price?',
  intro: 'A good kids tablet is tough, easy to control and fast enough for learning apps and videos. Tell us your child’s age and your budget and Essimu Uganda will suggest what we have. We confirm today’s price and availability on WhatsApp.',
  sections: [
    { h: 'Kids tablets to ask us about', html: '<div class="gd-list">' +
      box('itel KidPad', 'A kids-focused tablet from itel with child-friendly features.') +
      box('BeBe kids tablets', 'Budget tablets made for children’s learning and play.') +
      box('Smartberry', 'Kids learning tablets popular with young children.') +
      box('Amazon Fire Kids', 'Fire 7 and Fire HD 8 Kids editions with a protective case and parental controls.') +
      box('Samsung Galaxy Tab A and Lenovo Tab', 'Regular tablets that grow with your child — add a rugged case and parental controls.') +
      '</div><p>Stock changes often, so please message us before you come. Current kids tablet prices are listed on this page.</p>' },
    { h: 'Which tablet for which age?', html: list([
      '<strong>Ages 3–6:</strong> an 8-inch screen is easy for small hands. Look for 32–64GB storage, a thick bumper case and built-in parental controls.',
      '<strong>Ages 7–12:</strong> a 10-inch screen, around 4GB RAM and 64–128GB storage suit schoolwork, reading and videos. A big battery helps for long days.',
      '<strong>Teens:</strong> a larger screen, 128GB storage and a keyboard make homework and notes easier.']) },
    { h: 'Parental controls', html: '<p>Pick one system and set it up on the first day: Google Family Link on Android tablets, or Screen Time on an iPad. Set daily screen-time limits, approve new apps and turn on content filters. Ask us and we will help you set them up when you collect the tablet.</p>' },
    { h: 'Make it last', html: list([
      'Use a shock-absorbing case with raised edges and a tempered-glass screen protector.',
      'Teach children to charge with the original charger and cable.',
      'If it is dropped, we can help — see our <a href="/repair/tablets">tablet repair prices</a>. Repairs carry a 3-month warranty on the part replaced.']) }
  ],
  faq: [
    ['What is the best tablet for a young child?', 'For ages 3–6, choose a small, tough tablet with parental controls and a protective case. Tell us your child’s age and budget on WhatsApp and we will suggest what we have.'],
    ['How much is a kids tablet?', 'Current prices are listed on this page. They change with stock and the market, so message us on WhatsApp 0756 922 058 to confirm today’s price.'],
    ['Can I add parental controls?', 'Yes. Android tablets use Google Family Link and iPads use Screen Time. We can help you set them up.'],
    ['Do you repair kids tablets?', 'Yes. We repair tablet screens, batteries and charging ports. See our tablet repair prices.'],
    ['Do you deliver?', 'Yes. Delivery in Kampala and nearby areas is free; other towns cost extra and are paid before dispatch.']
  ],
  links: [['/tablets.html', 'All tablets']].concat(common)
});
console.log('built tablets.html and kids-tablets.html');
