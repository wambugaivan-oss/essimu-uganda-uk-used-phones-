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

.tab-bar{display:flex;gap:8px;overflow-x:auto;padding-bottom:14px;margin-bottom:22px;border-bottom:1px solid var(--border)}
.tab-bar::-webkit-scrollbar{height:4px}
.tab-btn{flex-shrink:0;background:var(--surface);border:1px solid var(--border);border-radius:100px;padding:8px 16px;font-size:.78rem;font-weight:600;color:var(--text2);white-space:nowrap;transition:all .2s}
.tab-btn.active,.tab-btn:hover{background:var(--blue);border-color:var(--blue);color:#fff}
.control-row{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:20px}
.search-input,.model-select{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-sm);padding:10px 14px;font-size:.85rem;color:var(--text);font-family:var(--font-body);outline:none}
.search-input{flex:1;min-width:200px}.model-select{min-width:180px;cursor:pointer}
.no-data-msg{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:30px;text-align:center;color:var(--text2);font-size:.9rem}.no-data-msg a{color:var(--green);font-weight:700}
.results-count{font-size:.8rem;color:var(--text3);margin-bottom:14px}
.repair-table-wrap{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);overflow:hidden}
.repair-table-wrap table{width:100%;border-collapse:collapse}
.repair-table-wrap thead th{text-align:left;font-size:.68rem;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:var(--text3);padding:12px 16px;border-bottom:1px solid var(--border);background:var(--surface2)}
.repair-table-wrap tbody td{padding:12px 16px;font-size:.82rem;border-bottom:1px solid var(--border);vertical-align:middle}
.repair-table-wrap tbody tr:last-child td{border-bottom:none}.repair-table-wrap tbody tr:hover{background:var(--surface2)}
.part-cell{display:flex;align-items:center;gap:12px;min-width:0}
.part-visual{display:block;flex:0 0 56px;width:56px;height:56px;border-radius:9px;border:1px solid var(--border);background-color:#fff;background-image:url("data:image/webp;base64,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");background-repeat:no-repeat;background-size:400% 400%;overflow:hidden}
.part-copy{display:flex;flex-direction:column;min-width:0}.part-name{font-weight:700}.part-model{color:var(--text3);font-size:.72rem}
.part-price{font-family:var(--font-display);font-weight:800;color:var(--text);white-space:nowrap}
.part-wa{background:var(--green);color:white;padding:6px 12px;border-radius:6px;font-size:.72rem;font-weight:700;white-space:nowrap;display:inline-block}
.col-dur{color:var(--text3);font-size:.75rem}
.rp-hub-links{margin:32px 0 8px}.rp-hub-links h2{font-family:var(--font-display);font-size:1.1rem;margin-bottom:12px}
@media(max-width:700px){.col-dur{display:none}.repair-table-wrap table,.repair-table-wrap thead,.repair-table-wrap tbody,.repair-table-wrap tr{display:block}.repair-table-wrap thead{display:none}.repair-table-wrap tbody tr{padding:12px 14px;border-bottom:1px solid var(--border)}.repair-table-wrap tbody td{display:flex;justify-content:space-between;align-items:center;padding:4px 0;border:none;font-size:.8rem}.repair-table-wrap tbody td:first-child{font-weight:700;font-size:.85rem;flex-direction:column;align-items:flex-start;gap:2px}.repair-table-wrap tbody td:before{content:attr(data-label);color:var(--text3);font-size:.68rem;font-weight:700;text-transform:uppercase}.repair-table-wrap tbody td:first-child:before{display:none}.part-visual{flex-basis:48px;width:48px;height:48px}}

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
  const url = SITE + hubPath(brand);
  const title = HUB_TITLES[brand] || labelOf[brand];
  const initial = PARTS.filter(p => p.s === brand);
  const tabs = CATEGORIES.map(c => '<button type="button" class="tab-btn' + (c.slug === brand ? ' active' : '') + '" data-slug="' + esc(c.slug) + '">' + esc(c.label) + '</button>').join('');
  const visualPosition = p => {
    const name = (p.p + ' ' + p.c).toLowerCase();
    let key = 'phone-motherboard';
    if (/screen|display|digitizer|lcd|panel/.test(name)) key = p.s === 'laptops' ? 'laptop-screen' : (p.s === 'tvs' ? 'tv-panel' : 'phone-screen');
    else if (/battery|cell replacement/.test(name)) key = p.s === 'laptops' ? 'laptop-battery' : 'phone-battery';
    else if (/charging port|dc jack|usb-c port|lightning connector|port repair/.test(name)) key = 'phone-charging-port';
    else if (/camera/.test(name)) key = 'phone-camera';
    else if (/speaker|earpiece|earbud/.test(name)) key = 'phone-speaker';
    else if (/flex|cable|antenna/.test(name)) key = 'phone-flex-cable';
    else if (/back glass|housing|back cover|controller shell/.test(name)) key = 'phone-back-glass';
    else if (/keyboard|trackpad/.test(name)) key = 'laptop-keyboard';
    else if (/cooling|fan/.test(name)) key = 'laptop-cooling-fan';
    else if (/ssd/.test(name)) key = 'ssd';
    else if (/ram|memory stick/.test(name)) key = 'ram';
    else if (/power supply|power adapter|charger|cmos|pcb|circuit board/.test(name)) key = 'power-board';
    else if (/motherboard|logic board|graphics card/.test(name)) key = (p.s === 'desktops' || p.s === 'tvs') ? 'power-board' : 'phone-motherboard';
    const positions = {'phone-screen':[0,0],'phone-battery':[1,0],'phone-charging-port':[2,0],'phone-camera':[3,0],'phone-speaker':[0,1],'phone-motherboard':[1,1],'phone-back-glass':[2,1],'phone-flex-cable':[3,1],'laptop-screen':[0,2],'laptop-battery':[1,2],'laptop-keyboard':[2,2],'laptop-cooling-fan':[3,2],'ssd':[0,3],'ram':[1,3],'tv-panel':[2,3],'power-board':[3,3]};
    const pos = positions[key] || [1,1];
    return (pos[0] * 100 / 3) + '% ' + (pos[1] * 100 / 3) + '%';
  };
  const format = n => 'UGX ' + Number(n).toLocaleString('en-US');
  const rowHtml = p => '<tr><td data-label="Part"><div class="part-cell"><span class="part-visual" role="img" aria-label="' + esc(p.p) + ' component illustration" style="background-position:' + visualPosition(p) + '"></span><span class="part-copy"><span class="part-name">' + esc(p.p) + '</span><span class="part-model">' + esc(p.m) + '</span></span></div></td><td data-label="Category">' + esc(p.c) + '</td><td data-label="Duration" class="col-dur">' + esc(p.d) + '</td><td data-label="Price" class="part-price">' + esc(format(p.pr)) + '</td><td data-label="Booking"><a class="part-wa" target="_blank" rel="noopener" href="' + esc(waLink(p.m, p.p, p.pr)) + '">Book</a></td></tr>';
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Repairs', path: '/repair.html' }, { name: title + ' repairs', path: null }];
  const body = '<main class="pp">' + crumbsHtml(crumbs) +
    '<div class="pp-brand">' + esc(title) + ' repair guide</div><h1>' + esc(title) + ' Repair Prices in Kampala</h1>' +
    '<p class="pp-note">Browse repair prices using the same category tabs, model selector and live search as our full Repair Price Guide. Choose a repair and book it directly on WhatsApp.</p>' +
    '<div class="pp-actions"><a class="pp-btn wa" href="' + 'https://wa.me/256756922058?text=Hello%20Essimu%20Uganda%2C%20I%20need%20a%20repair%20quote' + '" target="_blank" rel="noopener">' + WA_ICON + 'Ask on WhatsApp</a><a class="pp-btn" href="/repair.html">Full repair price guide</a></div>' +
    '<section class="pp-sec"><div class="tab-bar" id="rpTabBar" aria-label="Repair categories">' + tabs + '</div>' +
    '<div class="control-row"><select class="model-select" id="rpModelSelect" aria-label="Select device model"><option value="all">All Models</option></select>' +
    '<input class="search-input" id="rpSearchInput" type="search" placeholder="Search a part e.g. screen, battery, charging port..." aria-label="Search repair parts"></div>' +
    '<div class="results-count" id="rpResultsCount">' + initial.length + ' repair options found</div>' +
    '<div id="rpTableWrap"><div class="repair-table-wrap"><table><thead><tr><th>Model / Part</th><th>Category</th><th>Est. Duration</th><th>Price</th><th></th></tr></thead><tbody>' + initial.map(rowHtml).join('') + '</tbody></table></div></div>' +
    '<div role="navigation" aria-label="Other repair price guides" class="rp-hub-links"><h2>Repair prices by device</h2><div class="pp-links">' +
    CATEGORIES.filter(c => brands.has(c.slug) || SUMMARY_TYPES.indexOf(c.slug) !== -1).map(c => '<a href="' + hubPath(c.slug) + '">' + esc(c.label) + '</a>').join('') +
    '</div></div></section>' +
    '<section class="pp-sec"><h2>Repair information</h2><ul><li>Prices and estimated times come from the same shared catalogue as the full repair price guide.</li><li>Every qualifying repair includes a 3-month warranty on the part replaced and repair done, subject to the <a href="/terms.html#repair-warranty">repair warranty terms</a>.</li><li>We confirm the exact quote and part availability after diagnosis.</li></ul></section></main>' +
    '<script src="/assets/js/repair-data.js"><\/script><script>(function(){' +
    'var tabs=document.getElementById("rpTabBar"),model=document.getElementById("rpModelSelect"),search=document.getElementById("rpSearchInput"),wrap=document.getElementById("rpTableWrap"),count=document.getElementById("rpResultsCount");' +
    'var activeCat=' + JSON.stringify(brand) + ',activeModel="all",term="";' +
    'var visuals={"phone-screen":[0,0],"phone-battery":[1,0],"phone-charging-port":[2,0],"phone-camera":[3,0],"phone-speaker":[0,1],"phone-motherboard":[1,1],"phone-back-glass":[2,1],"phone-flex-cable":[3,1],"laptop-screen":[0,2],"laptop-battery":[1,2],"laptop-keyboard":[2,2],"laptop-cooling-fan":[3,2],"ssd":[0,3],"ram":[1,3],"tv-panel":[2,3],"power-board":[3,3]};' +
    'function esc(v){return String(v==null?"":v).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").split(String.fromCharCode(39)).join("&#39;");}' +
    'function fmt(n){return "UGX "+Number(n).toLocaleString("en-US");}' +
    'function pos(p){var n=(p.p+" "+p.c).toLowerCase(),k="phone-motherboard";if(/screen|display|digitizer|lcd|panel/.test(n))k=p.s==="laptops"?"laptop-screen":p.s==="tvs"?"tv-panel":"phone-screen";else if(/battery|cell replacement/.test(n))k=p.s==="laptops"?"laptop-battery":"phone-battery";else if(/charging port|dc jack|usb-c port|lightning connector|port repair/.test(n))k="phone-charging-port";else if(/camera/.test(n))k="phone-camera";else if(/speaker|earpiece|earbud/.test(n))k="phone-speaker";else if(/flex|cable|antenna/.test(n))k="phone-flex-cable";else if(/back glass|housing|back cover|controller shell/.test(n))k="phone-back-glass";else if(/keyboard|trackpad/.test(n))k="laptop-keyboard";else if(/cooling|fan/.test(n))k="laptop-cooling-fan";else if(/\\bssd\\b/.test(n))k="ssd";else if(/\\bram\\b|memory stick/.test(n))k="ram";else if(/power supply|power adapter|charger|cmos|pcb|circuit board/.test(n))k="power-board";else if(/motherboard|logic board|graphics card/.test(n))k=(p.s==="desktops"||p.s==="tvs")?"power-board":"phone-motherboard";var v=visuals[k]||[1,1];return (v[0]*100/3)+"% "+(v[1]*100/3)+"%";}' +
    'function wa(m,p,price){var msg="Hello, I want to book a repair: "+m+" - "+p+" ("+fmt(price)+")";return "https://wa.me/256756922058?text="+encodeURIComponent(msg);}' +
    'function populate(){var ms=[...new Set(PARTS.filter(function(p){return p.s===activeCat;}).map(function(p){return p.m;}))];model.innerHTML="<option value=\\\"all\\\">All Models</option>"+ms.map(function(m){return "<option value=\\\""+esc(m)+"\\\">"+esc(m)+"</option>";}).join("");activeModel="all";}' +
    'function render(){var list=PARTS.filter(function(p){return p.s===activeCat;});if(activeModel!=="all")list=list.filter(function(p){return p.m===activeModel;});if(term){var t=term.toLowerCase();list=list.filter(function(p){return (p.p+" "+p.m+" "+p.c).toLowerCase().indexOf(t)!==-1;});}count.textContent=list.length+" repair options found";if(!list.length){wrap.innerHTML="<div class=\\\"no-data-msg\\\">We do not have listed pricing for this category yet — <a href=\\\"https://wa.me/256756922058?text=Hello%2C%20I%20need%20a%20repair%20quote\\\" target=\\\"_blank\\\">WhatsApp us for a free quote</a>.</div>";return;}wrap.innerHTML="<div class=\\\"repair-table-wrap\\\"><table><thead><tr><th>Model / Part</th><th>Category</th><th>Est. Duration</th><th>Price</th><th></th></tr></thead><tbody>"+list.map(function(p){return "<tr><td data-label=\\\"Part\\\"><div class=\\\"part-cell\\\"><span class=\\\"part-visual\\\" role=\\\"img\\\" aria-label=\\\""+esc(p.p)+" component illustration\\\" style=\\\"background-position:"+pos(p)+"\\\"></span><span class=\\\"part-copy\\\"><span class=\\\"part-name\\\">"+esc(p.p)+"</span><span class=\\\"part-model\\\">"+esc(p.m)+"</span></span></div></td><td data-label=\\\"Category\\\">"+esc(p.c)+"</td><td data-label=\\\"Duration\\\" class=\\\"col-dur\\\">"+esc(p.d)+"</td><td data-label=\\\"Price\\\" class=\\\"part-price\\\">"+esc(fmt(p.pr))+"</td><td data-label=\\\"Booking\\\"><a class=\\\"part-wa\\\" target=\\\"_blank\\\" rel=\\\"noopener\\\" href=\\\""+esc(wa(p.m,p.p,p.pr))+"\\\">Book</a></td></tr>";}).join("")+"</tbody></table></div>";}' +
    'tabs.addEventListener("click",function(e){var b=e.target.closest(".tab-btn");if(!b)return;tabs.querySelectorAll(".tab-btn").forEach(function(x){x.classList.remove("active");});b.classList.add("active");activeCat=b.getAttribute("data-slug");search.value="";term="";populate();render();});' +
    'model.addEventListener("change",function(){activeModel=model.value;render();});search.addEventListener("input",function(){term=search.value;render();});populate();' +
    '})();<\/script>';
  const schema = { '@context': 'https://schema.org', '@graph': [crumbsSchema(crumbs, url)] };
  return layout({
    title: title + ' Repair Prices Uganda | Essimu',
    description: title + ' repair prices in Kampala. Browse repair categories, select a model, search repair parts and book directly on WhatsApp.',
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
