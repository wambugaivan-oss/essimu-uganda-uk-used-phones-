// Builds the two static buying-guide pages: tablets.html and kids-tablets.html.
// Run:  node scripts/build-guide-pages.js
// tablets.html shows a live price list read from the shop database (category
// 'Tablet'); the kids guide still shows no prices.
const fs = require('fs');
const path = require('path');
const { page } = require('../api/product.js');
const Catalogue = globalThis.EssimuCatalogue;
const { layout, WA_ICON } = page;
const esc = Catalogue.escapeHtml;
const SITE = Catalogue.SITE_URL;
const wa = text => 'https://wa.me/256756922058?text=' + encodeURIComponent(text);

const EXTRA = `.gd-hero p{max-width:760px}.gd-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}
.gd-box{padding:16px;border:1px solid var(--border);background:var(--surface);border-radius:var(--radius)}.gd-box h3{font-size:1rem;margin-bottom:6px}.gd-box p{font-size:.88rem;color:var(--text2)}
.gd-faq details{border-bottom:1px solid var(--border);padding:12px 0}.gd-faq summary{font-weight:700;cursor:pointer}.gd-faq p{margin-top:8px}`;

const LIVE_SCRIPT = `
<script src="/assets/js/catalogue.js"></script>
<script>
(function () {
  var C = window.EssimuCatalogue, box = document.getElementById('tabletList');
  if (!C || !box) return;
  C.load().then(function (all) {
    var items = all.filter(function (p) { return p.category === 'Tablet' && p.price > 0 && (/^kids/i.test(p.series) === __KIDS__); })
      .sort(function (a, b) { return (a.brand === 'Apple') - (b.brand === 'Apple') || a.price - b.price; });
    if (!items.length) { box.innerHTML = '<p>Message us on WhatsApp for today’s tablet stock and prices.</p>'; return; }
    box.innerHTML = items.map(function (p) {
      var href = C.hasOwnPage(p) ? C.productPath(p) : C.whatsappLink(p);
      return '<a class="gd-box" href="' + C.escapeHtml(href) + '"><h3>' + C.escapeHtml(p.title) + '</h3><p>' +
        C.escapeHtml([p.storage, p.cond].filter(Boolean).join(' · ')) + '</p><p><strong>' + C.escapeHtml(C.priceText(p)) + '</strong></p></a>';
    }).join('');
  }).catch(function () { box.innerHTML = '<p>Message us on WhatsApp for today’s tablet stock and prices.</p>'; });
})();
</script>`;

function build(def) {
  const url = SITE + '/' + def.file;
  const crumbs = [{ name: 'Home', path: '/' }, { name: def.name, path: null }];
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', '@id': url + '#page', name: def.title, url, description: def.description,
      isPartOf: { '@type': 'WebSite', name: 'Essimu Uganda', url: SITE + '/' },
      about: { '@type': 'Thing', name: def.name } },
    { '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.path ? SITE + c.path : url })) },
    { '@type': 'FAQPage', mainEntity: def.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }
  ] };
  const body = '<main class="pp">\n<nav class="pp-crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li aria-current="page">' + esc(def.name) + '</li></ol></nav>\n' +
    '<div class="gd-hero"><div class="pp-brand">' + esc(def.eyebrow) + '</div><h1>' + esc(def.h1) + '</h1><p class="pp-note">' + esc(def.intro) + '</p>\n' +
    '<div class="pp-actions"><a class="pp-btn wa" href="' + esc(wa(def.waText)) + '" target="_blank" rel="noopener">' + WA_ICON + 'Ask for today’s price on WhatsApp</a><a class="pp-btn" href="tel:+256756922058">Call 0756 922 058</a></div></div>\n' +
    def.sections.map(s => '<section class="pp-sec"><h2>' + esc(s.h) + '</h2>' + s.html + '</section>').join('\n') + '\n' +
    '<section class="pp-sec gd-faq"><h2>Questions we are often asked</h2>' + def.faq.map(([q, a]) => '<details><summary>' + esc(q) + '</summary><p>' + esc(a) + '</p></details>').join('') + '</section>\n' +
    (def.live ? '<section class="pp-sec"><h2>' + (def.live === 'kids' ? 'Kids tablets and prices' : 'Tablets and prices') + '</h2><div id="tabletList" class="gd-list" aria-live="polite"><p>Loading tablets…</p></div><p class="pp-note">Prices are in UGX and can change with the market. Message us on WhatsApp to confirm today’s price and stock.</p></section>\n' : '') +
    '<section class="pp-sec"><h2>Visit Essimu Uganda</h2><p>' + esc(page.SHOP_ADDRESS) + '. Open every day, 8:00 AM – 8:00 PM.</p></section>\n' +
    '<section class="pp-sec"><div class="pp-links">' + def.links.map(l => '<a href="' + l[0] + '">' + esc(l[1]) + '</a>').join('') + '</div></section>\n</main>';
  const html = layout({ title: def.title, description: def.description, canonical: url, robots: 'index, follow', ogType: 'website', body: body + (def.live ? LIVE_SCRIPT.replace('__KIDS__', def.live === 'kids' ? 'true' : 'false') : ''), schema, extraStyle: EXTRA });
  fs.writeFileSync(path.join(__dirname, '..', def.file), html);
}

const box = (h, p) => '<div class="gd-box"><h3>' + esc(h) + '</h3><p>' + esc(p) + '</p></div>';
const list = items => '<ul>' + items.map(i => '<li>' + i + '</li>').join('') + '</ul>';
const common = [['/repair/tablets/', 'Tablet repair prices'], ['/laptops.html', 'Laptops'], ['/uk-used.html', 'UK used phones'], ['/samsung.html', 'Samsung'], ['/iphone.html', 'iPhone'], ['/terms.html#warranty', 'Warranty'], ['/terms.html#delivery', 'Delivery']];

build({
  file: 'tablets.html', live: 'tablets', name: 'Tablets', eyebrow: 'Tablets & iPads',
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
      'Cracked screen or weak battery? See our <a href="/repair/tablets/">tablet repair prices</a>.']) }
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
  file: 'kids-tablets.html', live: 'kids', name: 'Kids Tablets', eyebrow: 'Kids Tablets',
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
      'If it is dropped, we can help — see our <a href="/repair/tablets/">tablet repair prices</a>. Repairs carry a 3-month warranty on the part replaced.']) }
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
