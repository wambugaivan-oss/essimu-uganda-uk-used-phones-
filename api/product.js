// ============================================================
// ESSIMU UGANDA — PRODUCT PAGES  /product/<name>-<id>/
//
// Renders one complete HTML page per product on the server, so
// Google and WhatsApp previews see the name, price, details,
// links and structured data without running any JavaScript.
//
// Data comes live from the Supabase `products` table (read-only,
// publishable key). A price edited in the admin dashboard is on
// the page within the cache window below. Nothing is written.
//
// vercel.json rewrites /product/:slug to this function.
// Page rules live in assets/js/catalogue.js (shared with the site).
// ============================================================
globalThis.EssimuProductImageFallbacks = require('../lib/product-image-fallbacks.js');
const Catalogue = (require('../assets/js/catalogue.js'), globalThis.EssimuCatalogue);
const shell = require('./_shell.js');

const { escapeHtml: esc, formatUGX, priceText, SITE_URL } = Catalogue;
const SUPABASE_URL = 'https://ptlciktuhfmmbrgmowid.supabase.co';
const PUBLISHABLE_KEY = 'sb_publishable_lBRCkzGE-erx7XgD3NhPag_3znsuUju';
const SHOP_ADDRESS = 'Kisa Kya Maria Building, Shop B118, Basement, William Street, Kampala, Uganda';

async function query(params) {
  const response = await fetch(SUPABASE_URL + '/rest/v1/products?' + params, {
    headers: { apikey: PUBLISHABLE_KEY, Authorization: 'Bearer ' + PUBLISHABLE_KEY }
  });
  if (!response.ok) throw new Error('Supabase responded ' + response.status);
  return response.json();
}

async function queryReviews(productId) {
  const params = new URLSearchParams({ select: 'reviewer_name,rating,review_text,verified_purchase,created_at', product_id: 'eq.' + productId, status: 'eq.approved', order: 'created_at.desc', limit: '30' });
  const response = await fetch(SUPABASE_URL + '/rest/v1/product_reviews?' + params.toString(), { headers: { apikey: PUBLISHABLE_KEY, Authorization: 'Bearer ' + PUBLISHABLE_KEY } });
  if (!response.ok) throw new Error('Review query failed: ' + response.status);
  return response.json();
}

function renderReviews(reviews) {
  if (!reviews || !reviews.length) return '<section class="pp-sec"><h2>Customer ratings &amp; reviews</h2><p>No ratings yet. Anyone interested in this product can share a star rating from the product preview. Verified purchases are identified separately.</p></section>';
  const avg = reviews.reduce((sum, r) => sum + Number(r.rating || 0), 0) / reviews.length;
  return '<section class="pp-sec" id="product-reviews"><h2>Customer reviews</h2><p class="pp-review-summary"><strong>' + avg.toFixed(1) + ' / 5</strong> · ' + reviews.length + ' approved review' + (reviews.length === 1 ? '' : 's') + '</p>' +
    reviews.map(r => '<article class="pp-review"><div class="pp-review-top"><strong>' + esc(r.reviewer_name) + '</strong><span>' + '★'.repeat(Number(r.rating)) + '☆'.repeat(5 - Number(r.rating)) + '</span></div>' + (r.review_text ? '<p>' + esc(r.review_text) + '</p>' : '<p class="pp-review-rating-only">Star rating submitted without a written comment.</p>') + '<small>' + (r.verified_purchase ? 'Verified purchase' : 'General customer feedback') + ' · ' + new Date(r.created_at).toLocaleDateString('en-GB') + '</small></article>').join('') + '</section>';
}

const enc = encodeURIComponent;

function jsonLd(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function conditionUrl(p) {
  if (p.cond === 'Brand New') return 'https://schema.org/NewCondition';
  if (p.cond === 'UK Used') return 'https://schema.org/UsedCondition';
  return null;
}

function pageTitle(p) {
  // Keep the product identity and condition while staying within a concise search title.
  const detail = [p.title, p.storage, p.category === 'Accessory' ? '' : p.cond].filter(Boolean).join(' ');
  const suffix = ' Price in Uganda | Essimu';
  const maxBase = 60 - suffix.length;
  const shortened = detail.length > maxBase
    ? detail.slice(0, maxBase).replace(/\s+\S*$/, '').trim()
    : detail;
  return (shortened || detail.slice(0, maxBase)) + suffix;
}

function metaDescription(p) {
  const what = [p.title, p.storage].filter(Boolean).join(' ') + (p.cond ? ' (' + p.cond + ')' : '');
  const price = p.priceMax ? 'from ' + formatUGX(p.price) : formatUGX(p.price);
  return 'Buy ' + what + ' in Uganda, ' + price + '. Confirm stock, unit details and warranty with Essimu on WhatsApp: 0756 922 058.';
}

function productSummary(p) {
  if (p.description) return p.description;
  const type = ({
    Phone: 'phone', Laptop: 'laptop', TV: 'TV', Audio: 'audio product',
    Smartwatch: 'smartwatch', Tablet: 'tablet', Accessory: 'accessory'
  })[p.category] || 'product';
  const details = [
    p.storage ? p.storage + ' storage' : '',
    p.ram ? p.ram + ' RAM' : '',
    p.colour ? p.colour + ' colour' : ''
  ].filter(Boolean);
  const recorded = details.length ? 'Recorded details: ' + details.join(', ') + '. ' : '';
  const condition = p.cond ? 'It is listed as ' + p.cond + '. ' : '';
  return 'This ' + type + ' listing is for the ' + p.title + '. ' + recorded + condition +
    'Contact Essimu Uganda to confirm the exact unit, included items, current availability and final price before ordering.';
}

function categoryCrumb(p) {
  if (p.category === 'Phone') {
    const brand = Catalogue.BRANDS[p.brand];
    return brand ? { name: p.brand + ' Phones', path: brand.page } : { name: 'Phones', path: '/' };
  }
  const category = Catalogue.CATEGORIES[p.category];
  return { name: category.label, path: category.page };
}

function structuredData(p, url, crumb, reviews) {
  const availability = p.soldOut ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock';
  const seller = { '@type': 'Organization', name: 'Essimu Uganda', url: SITE_URL + '/' };
  const condition = conditionUrl(p);
  const offer = p.priceMax
    ? { '@type': 'AggregateOffer', priceCurrency: 'UGX', lowPrice: String(p.price), highPrice: String(p.priceMax),
        availability, url, seller }
    : { '@type': 'Offer', priceCurrency: 'UGX', price: String(p.price),
        availability, url, seller };
  if (condition) offer.itemCondition = condition;
  // Link each product offer to the store-wide policies published on the Terms page.
  // Change-of-mind returns are not accepted; qualifying faults are handled under
  // the two-week guarantee and product warranty described on that page.
  offer.hasMerchantReturnPolicy = { '@id': SITE_URL + '/terms.html#merchant-return-policy' };
  // Reuse the published delivery service: Kampala delivery is free where available;
  // delivery elsewhere in Uganda is quoted by location, not assigned a false flat fee.
  offer.shippingDetails = {
    '@type': 'OfferShippingDetails',
    hasShippingService: { '@id': SITE_URL + '/terms.html#shipping-service' }
  };
  const product = {
    '@type': 'Product',
    '@id': url + '#product',
    name: [p.title, p.storage, p.cond].filter(Boolean).join(' '),
    sku: String(p.id),
    brand: { '@type': 'Brand', name: p.brand },
    category: p.category,
    description: p.description || productSummary(p),
    url,
    offers: offer
  };
  // Include any real product image available to the page, including the
  // model-specific catalogue fallback. Never invent a product image URL.
  if (p.image) product.image = p.image;
  // Only approved, genuine customer feedback is eligible for review markup.
  // Keep individual reviews and the aggregate score consistent with the same set.
  const validReviews = (reviews || []).filter(r => {
    const rating = Number(r.rating);
    return Number.isFinite(rating) && rating >= 1 && rating <= 5 &&
      r.reviewer_name && r.created_at;
  });
  if (validReviews.length) {
    product.review = validReviews.map(r => {
      const review = {
        '@type': 'Review',
        author: { '@type': 'Person', name: r.reviewer_name },
        datePublished: new Date(r.created_at).toISOString(),
        reviewRating: {
          '@type': 'Rating',
          ratingValue: String(Number(r.rating)),
          bestRating: '5',
          worstRating: '1'
        }
      };
      if (r.review_text) review.reviewBody = r.review_text;
      return review;
    });
    product.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: (validReviews.reduce((sum, r) => sum + Number(r.rating), 0) / validReviews.length).toFixed(1),
      reviewCount: String(validReviews.length),
      bestRating: '5',
      worstRating: '1'
    };
  }
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: crumb.name, path: crumb.path },
    { name: p.title, path: null }
  ];
  const breadcrumbs = {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => Object.assign(
      { '@type': 'ListItem', position: i + 1, name: c.name },
      c.path ? { item: SITE_URL + c.path } : { item: url }))
  };
  return { '@context': 'https://schema.org', '@graph': [product, breadcrumbs] };
}

function photoHtml(p) {
  if (!p.image) {
    return '<div class="pp-photo-fallback" role="img" aria-label="' + esc(p.title) + '"><span>' + esc(p.icon) + '</span><b>' + esc(p.title) + '</b></div>';
  }
  const alt = esc(p.title + ' ' + (p.storage || '') + ' ' + p.cond).replace(/\s+/g, ' ');
  return '<button class="pp-photo-open" type="button" aria-label="Enlarge product photo" aria-haspopup="dialog" aria-controls="pp-image-dialog">' +
    '<img src="' + esc(p.image) + '" alt="' + alt +
    '" width="800" height="800" decoding="async" fetchpriority="high" referrerpolicy="no-referrer">' +
    '<span class="pp-photo-hint">Tap to enlarge <span aria-hidden="true">↗</span></span></button>';
}

function relatedCard(p) {
  return '<a class="pp-card" href="' + Catalogue.productPath(p) + '"><span class="pp-card-cond">' + esc(p.cond) + '</span>' +
    '<span class="pp-card-name">' + esc(p.title) + '</span>' +
    '<span class="pp-card-spec">' + esc([p.storage, p.ram && p.ram + ' RAM'].filter(Boolean).join(' · ')) + '</span>' +
    '<span class="pp-card-price">' + (p.priceMax ? 'From ' : '') + esc(formatUGX(p.price)) + '</span></a>';
}

const STYLE = `
.pp-review-summary{color:var(--text2);margin:8px 0 14px}.pp-review-summary strong{color:var(--gold);font-size:1.1rem}.pp-review{padding:14px 0;border-top:1px solid var(--border)}.pp-review-top{display:flex;justify-content:space-between;gap:12px}.pp-review-top span{color:var(--gold);letter-spacing:1px}.pp-review p{margin:8px 0;color:var(--text2)}.pp-review small{font-size:.72rem;color:var(--text3)}
:root{--bg:#0d0d0f;--bg2:#131316;--bg3:#1a1a1f;--surface:#1e1e24;--surface2:#26262d;--border:rgba(255,255,255,.07);--border2:rgba(255,255,255,.12);--text:#f0f0f4;--text2:#a0a0b0;--text3:#6a6a7a;--blue:#3b82f6;--blue2:#2563eb;--green:#22c55e;--gold:#f59e0b;--red:#ef4444;--radius:14px;--radius-sm:8px;--font-body:'DM Sans',system-ui,sans-serif;--font-display:'Syne','DM Sans',system-ui,sans-serif}
html[data-theme=light]{--bg:#f8f8fc;--bg2:#f0f0f6;--bg3:#e8e8f0;--surface:#fff;--surface2:#f4f4f8;--border:rgba(0,0,0,.08);--border2:rgba(0,0,0,.14);--text:#0d0d1a;--text2:#444458;--text3:#6b6b7b}
*{margin:0;padding:0;box-sizing:border-box}html{font-size:16px}
body{font-family:var(--font-body);background:var(--bg);color:var(--text);line-height:1.55;overflow-x:hidden}
a{color:inherit;text-decoration:none}img{max-width:100%;display:block}button{font-family:inherit;cursor:pointer}
main.pp{max-width:1100px;margin:0 auto;padding:92px 5% 56px}
.pp-crumbs{font-size:.78rem;color:var(--text2);margin-bottom:18px}.pp-crumbs ol{list-style:none;display:flex;flex-wrap:wrap;gap:6px}
.pp-crumbs li+li::before{content:"›";margin-right:6px;color:var(--text3)}.pp-crumbs a{color:var(--blue)}
.pp-top{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:32px;align-items:start}
.pp-photo{background:var(--bg3);border:1px solid var(--border);border-radius:var(--radius);aspect-ratio:1/1;display:flex;align-items:center;justify-content:center;overflow:hidden}
.pp-photo-open{position:relative;width:100%;height:100%;min-height:220px;border:0;background:transparent;display:flex;align-items:center;justify-content:center;padding:0;color:inherit}
.pp-photo-open img{width:100%;height:100%;max-height:560px;object-fit:contain;padding:20px;transition:transform .2s ease}
.pp-photo-open:focus-visible{outline:3px solid var(--blue);outline-offset:3px}
.pp-photo-hint{position:absolute;right:12px;bottom:12px;padding:7px 10px;border-radius:100px;background:rgba(0,0,0,.72);color:#fff;font-size:.75rem;font-weight:700}
.pp-image-dialog{width:min(96vw,1100px);max-width:none;max-height:96vh;margin:auto;padding:14px;background:#101014;color:#fff;border:1px solid rgba(255,255,255,.2);border-radius:16px;overflow:hidden}
.pp-image-dialog::backdrop{background:rgba(0,0,0,.88)}
.pp-image-dialog img{display:block;width:100%;height:calc(96vh - 90px);object-fit:contain}
.pp-image-dialog-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px;font-size:.85rem}
.pp-image-close{border:1px solid rgba(255,255,255,.3);border-radius:8px;background:#26262d;color:#fff;padding:8px 12px;font-weight:700}
.pp-photo-open:hover .pp-photo-hint{background:var(--blue)}
@media(max-width:760px){.pp-image-dialog{width:100vw;height:100dvh;max-height:100dvh;border:0;border-radius:0;padding:12px}.pp-image-dialog img{height:calc(100dvh - 74px);padding-bottom:env(safe-area-inset-bottom)}}
.pp-photo-fallback{display:flex;flex-direction:column;align-items:center;gap:12px;padding:24px;text-align:center;color:var(--text2)}.pp-photo-fallback span{font-size:4.5rem}
.pp-brand{font-size:.72rem;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--blue);margin-bottom:6px}
h1{font-family:var(--font-display);font-size:clamp(1.5rem,4vw,2.1rem);line-height:1.2;letter-spacing:-.3px;margin-bottom:12px}
.pp-badges{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px}
.pp-badge{font-size:.7rem;font-weight:700;letter-spacing:.5px;text-transform:uppercase;padding:4px 10px;border-radius:100px;border:1px solid}
.pp-badge.new{color:var(--green);background:rgba(34,197,94,.12);border-color:rgba(34,197,94,.3)}.pp-badge.used{color:var(--gold);background:rgba(245,158,11,.12);border-color:rgba(245,158,11,.3)}.pp-badge.out{color:var(--red);background:rgba(239,68,68,.12);border-color:rgba(239,68,68,.3)}
.pp-price{font-family:var(--font-display);font-size:1.9rem;font-weight:800;line-height:1.2}.pp-price small{font-size:.8rem;font-weight:600;color:var(--text3);margin-right:4px}
.pp-was{color:var(--text3);text-decoration:line-through;font-size:.9rem}.pp-range{color:var(--blue);font-weight:600;font-size:.9rem;margin-top:2px}
.pp-note{font-size:.82rem;color:var(--text2);margin:10px 0 18px}
.pp-actions{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:22px}
.pp-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:13px 22px;border-radius:var(--radius-sm);font-weight:700;font-size:.92rem;border:1px solid var(--border2);background:var(--surface);color:var(--text);min-height:46px}
.pp-btn.wa{background:var(--green);border-color:var(--green);color:#fff}.pp-btn:hover{opacity:.88}
.pp-specs{width:100%;border-collapse:collapse;font-size:.9rem}.pp-specs th,.pp-specs td{text-align:left;padding:9px 12px;border-bottom:1px solid var(--border)}.pp-specs th{width:38%;color:var(--text2);font-weight:600}
section.pp-sec{margin-top:36px}h2{font-family:var(--font-display);font-size:1.25rem;margin-bottom:12px}
.pp-sec p,.pp-sec li{color:var(--text2);font-size:.93rem}.pp-sec ul{padding-left:20px}.pp-sec li{margin:4px 0}.pp-sec a{color:var(--blue)}
.pp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}
.pp-card{display:flex;flex-direction:column;gap:3px;padding:14px;border:1px solid var(--border);background:var(--surface);border-radius:var(--radius)}.pp-card:hover{border-color:var(--blue)}
.pp-card-cond{font-size:.66rem;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--gold)}.pp-card-name{font-weight:700;font-size:.92rem}.pp-card-spec{font-size:.78rem;color:var(--text3)}.pp-card-price{font-weight:800;margin-top:4px}
.pp-links{display:flex;gap:8px;flex-wrap:wrap}.pp-links a{padding:8px 14px;border:1px solid var(--border2);border-radius:100px;font-size:.82rem;color:var(--text)}
.float-wa{position:fixed;bottom:24px;right:24px;z-index:800;width:54px;height:54px;background:var(--green);border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 20px rgba(34,197,94,.4)}.float-wa svg{width:26px;height:26px;fill:#fff}
@media(max-width:760px){.pp-top{grid-template-columns:1fr;gap:20px}.pp-btn{flex:1 1 100%}}
`;

const WA_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';

function layout({ title, description, canonical, robots, body, schema, ogType, ogImage, extraStyle }) {
  return '<!DOCTYPE html>\n<html lang="en" data-theme="dark">\n<head>\n<meta charset="UTF-8">\n' +
    '<meta name="viewport" content="width=device-width, initial-scale=1.0">\n' +
    '<script src="/assets/js/shell.js"></script>\n' +
    '<title>' + esc(title) + '</title>\n' +
    '<meta name="description" content="' + esc(description) + '">\n' +
    '<meta name="robots" content="' + robots + '">\n' +
    (canonical ? '<link rel="canonical" href="' + esc(canonical) + '">\n' +
      '<meta property="og:type" content="' + (ogType || 'product') + '">\n<meta property="og:title" content="' + esc(title) + '">\n' +
      '<meta property="og:description" content="' + esc(description) + '">\n<meta property="og:url" content="' + esc(canonical) + '">\n' +
      (ogImage ? '<meta property="og:image" content="' + esc(ogImage) + '">\n<meta property="og:image:alt" content="' + esc(title) + '">\n' : '') +
      '<meta property="og:site_name" content="Essimu Uganda">\n<meta name="twitter:card" content="' + (ogImage ? 'summary_large_image' : 'summary') + '">\n' +
      (ogImage ? '<meta name="twitter:image" content="' + esc(ogImage) + '">\n' : '') : '') +
    '<link rel="icon" href="/favicon.ico">\n' +
    '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n' +
    '<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Syne:wght@700;800&display=swap" rel="stylesheet">\n' +
    (schema ? '<script type="application/ld+json">' + jsonLd(schema) + '</script>\n' : '') +
    '<style>' + STYLE + (extraStyle || '') + '</style>\n<link rel="stylesheet" href="/assets/css/site-shell.css">\n</head>\n<body>\n' +
    shell.nav + '\n' + shell.menu + '\n' + body + '\n' + shell.footer +
    '\n<a href="https://wa.me/256756922058" class="float-wa" target="_blank" rel="noopener" aria-label="WhatsApp Essimu Uganda">' +
    WA_ICON.replace('width="18" height="18"', '') + '</a>\n</body>\n</html>\n';
}

function renderProductPage(p, siblings, related, reviews) {
  const url = SITE_URL + Catalogue.productPath(p);
  const crumb = categoryCrumb(p);
  const isUsed = p.cond === 'UK Used';
  const rows = [['Category', p.category], ['Brand', p.brand], ['Model', p.model]]
    .concat(p.cond ? [['Condition', p.cond]] : [])
    .concat(Catalogue.specsList(p).filter(r => r[0] !== 'Series' || r[1]))
    .concat([['Availability', p.soldOut ? 'Sold out — ask us when it is back' : 'In stock']]);
  const badgeClass = p.soldOut ? 'out' : (isUsed ? 'used' : 'new');
  const display = [p.title, p.storage].filter(Boolean).join(' ');

  const conditionText = isUsed
    ? ((p.category === 'Phone' || p.category === 'Laptop')
      ? 'This is a UK used device. Every used device we sell is tested (display, touch, cameras, speakers, charging, network, battery and more) and graded honestly. Minor signs of previous use are normal, and we explain the exact condition of your unit before you pay. See the <a href="/terms.html#used-condition">condition grades</a>.'
      : 'This item is listed as UK used. Contact us to confirm the exact unit condition and included items before purchase.')
    : (p.cond === 'Brand New'
      ? 'This is a brand new product. Please inspect it in the shop or on delivery and ask us anything before you pay.'
      : 'Please contact Essimu Uganda to confirm the exact condition and included items before ordering.');

  const body =
    '<main class="pp">\n' +
    '<nav class="pp-crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><a href="' + crumb.path + '">' + esc(crumb.name) + '</a></li><li aria-current="page">' + esc(p.title) + '</li></ol></nav>\n' +
    '<div class="pp-top">\n<div class="pp-photo">' + photoHtml(p) + '</div>\n<div>\n' +
    '<div class="pp-brand">' + esc(p.brand) + '</div>\n<h1>' + esc(display) + (p.cond ? ' — ' + esc(p.cond) : '') + '</h1>\n' +
    '<div class="pp-badges"><span class="pp-badge ' + badgeClass + '">' + (p.soldOut ? 'Sold out' : esc(p.cond)) + '</span>' +
    (p.hotDeal ? '<span class="pp-badge out">Hot deal</span>' : '') + '</div>\n' +
    '<div class="pp-price">' + (p.priceMax ? '<small>From</small>' : '') + esc(formatUGX(p.price)) + '</div>\n' +
    (p.oldPrice ? '<div class="pp-was">Was ' + esc(formatUGX(p.oldPrice)) + '</div>\n' : '') +
    (p.priceMax ? '<div class="pp-range">Up to ' + esc(formatUGX(p.priceMax)) + ' depending on the unit</div>\n' : '') +
    '<p class="pp-note">' + (p.priceMax ? 'The price depends on the exact unit and its condition. Message us for today’s price and photos of the units we have. ' : '') +
    'Prices are in Ugandan Shillings and can change with the market, so please confirm on WhatsApp before you pay.</p>\n' +
    '<div class="pp-actions"><a class="pp-btn wa" href="' + esc(Catalogue.orderLink(p)) + '" target="_blank" rel="noopener">' + WA_ICON + (p.soldOut ? 'Ask on WhatsApp' : 'Order on WhatsApp') + '</a>' +
    '<a class="pp-btn" href="tel:+256756922058">Call 0756 922 058</a></div>\n' +
    '<table class="pp-specs"><tbody>' + rows.map(r => '<tr><th scope="row">' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>').join('') + '</tbody></table>\n' +
    '</div>\n</div>\n' +
    '<section class="pp-sec"><h2>About this ' + esc(p.category === 'Phone' ? 'phone' : 'product') + '</h2><p>' + esc(productSummary(p)) + '</p></section>\n' +
    (p.cond ? '<section class="pp-sec"><h2>Condition</h2><p>' + conditionText + '</p></section>\n' : '') +
    renderReviews(reviews) +
    (siblings.length ? '<section class="pp-sec"><h2>Other versions of the ' + esc(p.model) + '</h2><div class="pp-grid">' + siblings.map(relatedCard).join('') + '</div></section>\n' : '') +
    '<section class="pp-sec"><h2>Warranty, delivery and payment</h2><ul>' +
    '<li>3-month warranty on products, plus a 2-week guarantee, as set out on your receipt. <a href="/terms.html#warranty">Read the warranty</a>.</li>' +
    '<li>Free delivery in Kampala and nearby areas where available (up to around 2 hours after processing, depending on location). Outside Kampala, delivery costs extra and generally takes at least 1 day, or around 1.5 days for farther border areas. <a href="/terms.html#delivery">Delivery policy</a>.</li>' +
    '<li>Pay with cash, MTN Mobile Money, Airtel Money or bank transfer.</li>' +
    '<li>Swap your old phone or top up to upgrade — <a href="https://wa.me/256756922058?text=' + enc('Hello Essimu Uganda, I want to swap or top up for ' + display) + '" target="_blank" rel="noopener">ask about a swap</a>.</li>' +
    (p.category === 'Phone' || p.category === 'Laptop' ? '<li>Need it fixed later? We repair screens, batteries and more — see <a href="/repair.html">repairs</a>.</li>' : '') +
    '</ul></section>\n' +
    '<section class="pp-sec"><h2>Visit Essimu Uganda</h2><p>' + esc(SHOP_ADDRESS) + '. Open every day, 8:00 AM – 8:00 PM. WhatsApp and calls: 0756 922 058.</p></section>\n' +
    (related.length ? '<section class="pp-sec"><h2>More ' + esc(p.category === 'Phone' ? p.brand + ' phones' : crumb.name.toLowerCase()) + '</h2><div class="pp-grid">' + related.map(relatedCard).join('') + '</div></section>\n' : '') +
    '<section class="pp-sec"><h2>Keep browsing</h2><div class="pp-links"><a href="' + crumb.path + '">All ' + esc(crumb.name) + '</a><a href="/uk-used.html">UK used phones</a><a href="/brand-new.html">Brand new phones</a><a href="/samsung.html">Samsung</a><a href="/iphone.html">iPhone</a><a href="/repair.html">Repairs</a></div></section>\n' +
    '</main>' +
    (p.image ? '<dialog class="pp-image-dialog" id="pp-image-dialog" aria-label="Enlarged product photo"><div class="pp-image-dialog-head"><span>' + esc(display) + '</span><button class="pp-image-close" type="button" data-close-image>Close ✕</button></div><img src="' + esc(p.image) + '" alt="' + esc(display + ' product photo') + '" width="1200" height="1200"></dialog><script>(function(){var d=document.getElementById("pp-image-dialog");var b=document.querySelector(".pp-photo-open");var x=d&&d.querySelector("[data-close-image]");if(!d||!b||!x||typeof d.showModal!=="function")return;b.addEventListener("click",function(){d.showModal();});x.addEventListener("click",function(){d.close();});d.addEventListener("click",function(e){if(e.target===d)d.close();});})();</script>' : '');

  return layout({
    title: pageTitle(p), description: metaDescription(p), canonical: url, robots: 'index, follow',
    ogImage: p.image, body, schema: structuredData(p, url, crumb, reviews)
  });
}

function renderNotFound() {
  const body = '<main class="pp"><h1>This product is no longer listed</h1>' +
    '<p class="pp-note">It may have been sold or removed. Browse what we have in stock, or ask us on WhatsApp.</p>' +
    '<div class="pp-actions"><a class="pp-btn" href="/">See all phones</a><a class="pp-btn wa" href="https://wa.me/256756922058?text=' +
    enc('Hello Essimu Uganda, I was looking for a product on your website.') + '" target="_blank" rel="noopener">Ask on WhatsApp</a></div>' +
    '<div class="pp-links"><a href="/samsung.html">Samsung</a><a href="/iphone.html">iPhone</a><a href="/uk-used.html">UK used</a><a href="/brand-new.html">Brand new</a></div></main>';
  return layout({ title: 'Product not found | Essimu Uganda', description: 'This product is no longer listed.', robots: 'noindex, follow', body });
}

// Picks up to 8 other products from the same brand and category, nearest in price first.
function pickRelated(p, rows) {
  return rows.map(Catalogue.toProduct).filter(x => x && x.id !== p.id && Catalogue.hasOwnPage(x) && x.model !== p.model)
    .sort((a, b) => Math.abs(a.price - p.price) - Math.abs(b.price - p.price) || a.id - b.id).slice(0, 8);
}

async function handler(req, res) {
  try {
    const slug = String((req.query && req.query.slug) || '').toLowerCase();
    const id = Catalogue.idFromSlug(slug);
    if (!id) return send(res, 404, renderNotFound(), 'public, s-maxage=300');

    const found = await query('select=' + Catalogue.COLUMNS + '&id=eq.' + id + '&active=eq.true');
    const product = found[0] && Catalogue.toProduct(found[0]);
    if (!product || !Catalogue.hasOwnPage(product)) return send(res, 404, renderNotFound(), 'public, s-maxage=300');

    const canonicalPath = Catalogue.productPath(product);
    if (canonicalPath !== '/product/' + slug.replace(/\/+$/, '')) {
      res.statusCode = 301;
      res.setHeader('Location', canonicalPath);
      res.setHeader('Cache-Control', 'public, s-maxage=3600');
      return res.end();
    }

    const sameBrand = await query('select=' + Catalogue.COLUMNS + '&brand=eq.' + enc(product.brand) +
      '&category=eq.' + enc(product.category) + '&active=eq.true&order=id.asc&limit=300');
    const peers = sameBrand.map(Catalogue.toProduct).filter(x => x && x.id !== product.id && Catalogue.hasOwnPage(x));
    const siblings = peers.filter(x => x.model === product.model).slice(0, 6);
    let reviews = [];
    try { reviews = await queryReviews(product.id); } catch (reviewError) { console.error('product reviews unavailable:', reviewError); }
    send(res, 200, renderProductPage(product, siblings, pickRelated(product, sameBrand), reviews),
      'public, s-maxage=300, stale-while-revalidate=3600');
  } catch (error) {
    console.error('product page failed:', error);
    // Not cached, and never a 200: crawlers retry later instead of indexing an error.
    send(res, 502, '<!DOCTYPE html><title>Please try again</title><p>This page could not load right now. Please try again in a moment.</p>', 'no-store');
  }
}

function send(res, status, html, cache) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', cache);
  res.end(html);
}

module.exports = handler;
module.exports.renderProductPage = renderProductPage;
module.exports.renderNotFound = renderNotFound;
// Shared with the repair pages (api/repair.js) so header, footer and styling exist once.
module.exports.page = { layout, send, jsonLd, WA_ICON, SHOP_ADDRESS };
