import productImageFallback from '../lib/product-image-fallbacks.js';
import knownBrokenMerchantImages from '../lib/merchant-broken-images.js';

// ============================================================
// ESSIMU UGANDA — LIVE GOOGLE MERCHANT CENTER PRODUCT FEED
// /api/product-feed.xml
//
// Why this exists: structured data on the product pages helps
// Google Search understand products, but Merchant Center's
// primary, most reliable ingestion path is a real submitted feed
// (Merchant Center → Products → Feeds → "Scheduled fetch"), not
// scraped structured data. This endpoint queries the live
// Supabase products table on every request, so product
// additions, price edits, stock changes, and removals made in
// the admin dashboard are reflected the next time Merchant
// Center fetches this URL — no manual re-export, ever.
//
// Setup (one-time, in Google Merchant Center):
//   Products → Feeds → + → Google Sheets/Scheduled fetch →
//   Scheduled fetch → URL: https://essimuuganda.site/api/product-feed.xml
//   Fetch frequency: daily (or as needed)
//
// Scope: phone listings from the 9 supported phone brands
// (Samsung, Apple, Google Pixel, Oppo, Redmi/Xiaomi/Poco,
// Tecno, Infinix, itel, Nokia). The feed deliberately remains
// phone-only: its brand-to-landing-page mapping and Google
// product taxonomy are specifically configured for phones.
// Other catalogue categories have their own database-driven
// pages, but should only be added after their feed mappings,
// category taxonomy, and image eligibility are verified.
// ============================================================

const SUPABASE_URL = 'https://ptlciktuhfmmbrgmowid.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_lBRCkzGE-erx7XgD3NhPag_3znsuUju';
const SITE_URL = 'https://essimuuganda.site';

// Same brand → live category page mapping used across the site's own
// pages (samsung.html, iphone.html, etc.) — kept here rather than
// imported, since this runs in a separate serverless runtime, not the
// browser, and can't import the client-side assets/js modules directly.
const BRAND_PAGE = {
  'Samsung': 'samsung.html',
  'Apple': 'iphone.html',
  'Google Pixel': 'pixel.html',
  'Oppo': 'oppo.html',
  'Redmi': 'redmi.html',
  'Xiaomi': 'redmi.html',
  'Poco': 'redmi.html',
  'Tecno': 'tecno.html',
  'Infinix': 'infinix.html',
  'itel': 'itel.html',
  'Nokia': 'nokia.html',
};

// Google's official, stable taxonomy ID for "Electronics > Communications
// > Telephony > Mobile Phones". Every product reaching the feed is a
// phone from the brand list above, so this one real, public Google
// category ID is accurate for all of them — not invented.
const GOOGLE_PRODUCT_CATEGORY_MOBILE_PHONES = '267';

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function conditionToFeedValue(condition) {
  return condition === 'Brand New' ? 'new' : 'used';
}

function specsLine(product) {
  const parts = [];
  if (product.storage) parts.push(product.storage);
  if (product.ram) parts.push(product.ram + ' RAM');
  if (product.colour) parts.push(product.colour);
  if (product.specs) parts.push(product.specs);
  return parts.join(' · ');
}

// Pure transformation: real Supabase rows in, valid Merchant feed XML out.
// Exported and unit-tested independently of the network/handler code below,
// since this sandbox has no route to the live Supabase API to test that
// part end-to-end — the transformation logic itself is fully verifiable
// without it.
function merchantImageUrl(image) {
  try {
    const parsed = new URL(image);
    if (parsed.protocol === 'https:' && parsed.hostname === 'fdn2.gsmarena.com' &&
        parsed.pathname.startsWith('/vv/bigpic/')) {
      return SITE_URL + '/api/merchant-image?src=' + encodeURIComponent(parsed.toString());
    }
  } catch (_) {}
  return image;
}

function buildFeedXml(products) {
  const eligible = (products || []).map(p => {
    if (!p || !Object.prototype.hasOwnProperty.call(BRAND_PAGE, p.brand)) return null;
    const category = String(p.category || '').trim().toLowerCase().replace(/s$/, '');
    const condition = String(p.condition || '').trim().toLowerCase();
    if (category !== 'phone' || !['brand new', 'uk used'].includes(condition)) return null;
    if (p.id == null || p.price == null || !Number.isFinite(Number(p.price)) || Number(p.price) <= 0) return null;
    if (p.stock != null && Number(p.stock) === 0) return null;

    // Reuse the exact-model fallback map already used by product pages and
    // the product sitemap. Never substitute a generic brand image: unmatched
    // models remain excluded until a real product photo is supplied.
    const image = p.image_url || productImageFallback({ ...p, category: 'phone' });
    return image && !knownBrokenMerchantImages.has(image) ? { ...p, feedImage: merchantImageUrl(image) } : null;
  }).filter(Boolean);

  const items = eligible.map(p => {
    const page = BRAND_PAGE[p.brand];
    const link = `${SITE_URL}/${page}#product-${p.id}`;
    const modelName = String(p.model || '').trim();
    const brandName = String(p.brand || '').trim();
    const lowerBrand = brandName.toLowerCase();
    const lowerModel = modelName.toLowerCase();
    let titleModel = modelName;
    if (lowerBrand === 'google pixel' && lowerModel.startsWith('pixel ')) {
      titleModel = modelName.slice(6);
    } else if (lowerModel.startsWith(lowerBrand + ' ')) {
      titleModel = modelName.slice(brandName.length + 1);
    }
    const title = `${brandName} ${titleModel}`.trim();
    const description = specsLine(p) || `${title} (${p.condition}) — available at Essimu Uganda, William Street, Kampala.`;

    return `  <item>
    <g:id>${escapeXml(p.id)}</g:id>
    <title>${escapeXml(title)}</title>
    <description>${escapeXml(description)}</description>
    <link>${escapeXml(link)}</link>
    <g:image_link>${escapeXml(p.feedImage)}</g:image_link>
    <g:availability>in stock</g:availability>
    <g:price>${p.price} UGX</g:price>
    <g:brand>${escapeXml(p.brand)}</g:brand>
    <g:condition>${conditionToFeedValue(p.condition)}</g:condition>
    <g:google_product_category>${GOOGLE_PRODUCT_CATEGORY_MOBILE_PHONES}</g:google_product_category>
  </item>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
<channel>
  <title>Essimu Uganda Product Feed</title>
  <link>${SITE_URL}/</link>
  <description>Live product feed for Essimu Uganda — Samsung, iPhone, Google Pixel, Oppo, Redmi, Tecno, Infinix, itel and Nokia phones, Brand New and UK Used.</description>
${items}
</channel>
</rss>
`;
}

// Keep the database query scoped to feed-eligible phones. Fetching every
// active catalogue row first can exceed PostgREST's default 1,000-row cap,
// silently dropping eligible phones from the Merchant Center feed.
const FEED_PAGE_SIZE = 1000;

function buildFeedPageUrl(offset) {
  const params = new URLSearchParams();
  params.set('select', '*');
  params.set('active', 'eq.true');
  params.set('category', 'eq.Phone');
  params.set('condition', 'in.("Brand New","UK Used")');
  params.set('brand', 'in.(' + Object.keys(BRAND_PAGE).map(brand => '"' + brand + '"').join(',') + ')');
  params.set('stock', 'gt.0');
  params.set('price', 'gt.0');
  params.set('order', 'id.asc');
  params.set('limit', String(FEED_PAGE_SIZE));
  params.set('offset', String(offset));
  return `${SUPABASE_URL}/rest/v1/products?${params.toString()}`;
}

async function fetchFeedProducts(fetchImpl = fetch) {
  const products = [];
  for (let offset = 0; ; offset += FEED_PAGE_SIZE) {
    const resp = await fetchImpl(buildFeedPageUrl(offset), {
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
        Range: `${offset}-${offset + FEED_PAGE_SIZE - 1}`,
        'Range-Unit': 'items',
      },
    });

    if (!resp.ok) {
      throw new Error(`Supabase product query failed: ${resp.status}`);
    }

    const page = await resp.json();
    if (!Array.isArray(page)) {
      throw new Error('Supabase product query returned a non-list response');
    }
    products.push(...page);
    if (page.length < FEED_PAGE_SIZE) break;
  }
  return products;
}

// Node serverless handler (Vercel's default runtime for files under /api —
// no framework, no extra dependencies, just the standard req/res shape).
export default async function handler(req, res) {
  try {
    const products = await fetchFeedProducts();
    const xml = buildFeedXml(products);

    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=900, stale-while-revalidate=3600');
    res.status(200).send(xml);
  } catch (err) {
    // Do not return an empty feed during an upstream outage: Merchant Center
    // should keep its last successful ingestion rather than remove listings.
    console.error('product-feed.xml generation failed:', err);
    res.status(502).send('Feed generation failed.');
  }
}

// Exported for the standalone test suite (not used by Vercel itself).
export { buildFeedXml, escapeXml, conditionToFeedValue, BRAND_PAGE, buildFeedPageUrl, fetchFeedProducts };
