import productImageFallback from '../lib/product-image-fallbacks.js';
import knownBrokenMerchantImages from '../lib/merchant-broken-images.js';

const SUPABASE_URL = 'https://ptlciktuhfmmbrgmowid.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_lBRCkzGE-erx7XgD3NhPag_3znsuUju';
const SITE_URL = 'https://essimuuganda.site';
const BRAND_PAGE = {
  Samsung: 'samsung.html', Apple: 'iphone.html', 'Google Pixel': 'pixel.html',
  Oppo: 'oppo.html', Redmi: 'redmi.html', Xiaomi: 'redmi.html', Poco: 'redmi.html',
  Tecno: 'tecno.html', Infinix: 'infinix.html', itel: 'itel.html', Nokia: 'nokia.html'
};
const GOOGLE_PRODUCT_CATEGORY_MOBILE_PHONES = '267';
const PAGE_SIZE = 1000;

function csv(value) {
  return '"' + String(value == null ? '' : value).replace(/"/g, '""') + '"';
}
function specsLine(p) {
  return [p.storage, p.ram ? p.ram + ' RAM' : '', p.colour, p.specs].filter(Boolean).join(' · ');
}
function titleFor(p) {
  const brand = String(p.brand || '').trim();
  const model = String(p.model || '').trim();
  const lowerBrand = brand.toLowerCase();
  const lowerModel = model.toLowerCase();
  let titleModel = model;
  if (lowerBrand === 'google pixel' && lowerModel.startsWith('pixel ')) titleModel = model.slice(6);
  else if (lowerModel.startsWith(lowerBrand + ' ')) titleModel = model.slice(brand.length + 1);
  return (brand + ' ' + titleModel).trim();
}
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
function buildCsv(products) {
  const header = ['id','title','description','link','image_link','availability','price','brand','condition','google_product_category'];
  const rows = (products || []).map(p => {
    if (!p || !Object.prototype.hasOwnProperty.call(BRAND_PAGE, p.brand)) return null;
    const category = String(p.category || '').trim().toLowerCase().replace(/s$/, '');
    const condition = String(p.condition || '').trim();
    if (category !== 'phone' || !['Brand New','UK Used'].includes(condition)) return null;
    if (p.id == null || !Number.isFinite(Number(p.price)) || Number(p.price) <= 0 || Number(p.stock) <= 0) return null;
    const image = p.image_url || productImageFallback({ ...p, category: 'phone' });
    if (!image || knownBrokenMerchantImages.has(image)) return null;
    const title = titleFor(p);
    const description = String(p.description || specsLine(p) || (title + ' (' + condition + ') — available at Essimu Uganda, William Street, Kampala.'));
    const link = SITE_URL + '/' + BRAND_PAGE[p.brand] + '#product-' + encodeURIComponent(p.id);
    return [
      p.id, title, description, link, merchantImageUrl(image), 'in stock', Number(p.price) + ' UGX',
      p.brand, condition === 'Brand New' ? 'new' : 'used', GOOGLE_PRODUCT_CATEGORY_MOBILE_PHONES
    ].map(csv).join(',');
  }).filter(Boolean);
  return '\uFEFF' + header.join(',') + '\n' + rows.join('\n') + '\n';
}
async function fetchProducts(fetchImpl = fetch) {
  const all = [];
  const brands = Object.keys(BRAND_PAGE).map(b => '"' + b + '"').join(',');
  for (let offset = 0; ; offset += PAGE_SIZE) {
    const params = new URLSearchParams({
      select: '*', active: 'eq.true', category: 'eq.Phone',
      condition: 'in.("Brand New","UK Used")', brand: 'in.(' + brands + ')',
      stock: 'gt.0', price: 'gt.0', order: 'id.asc',
      limit: String(PAGE_SIZE), offset: String(offset)
    });
    const response = await fetchImpl(SUPABASE_URL + '/rest/v1/products?' + params.toString(), {
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Authorization: 'Bearer ' + SUPABASE_PUBLISHABLE_KEY,
        Range: offset + '-' + (offset + PAGE_SIZE - 1),
        'Range-Unit': 'items'
      }
    });
    if (!response.ok) throw new Error('Supabase product query failed: ' + response.status);
    const page = await response.json();
    if (!Array.isArray(page)) throw new Error('Supabase product query returned a non-list response');
    all.push(...page);
    if (page.length < PAGE_SIZE) break;
  }
  return all;
}
export default async function handler(req, res) {
  try {
    const products = await fetchProducts();
    const csvText = buildCsv(products);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'inline; filename="essimu-google-merchant-products.csv"');
    res.setHeader('Cache-Control', 'public, max-age=900, stale-while-revalidate=3600');
    res.status(200).send(csvText);
  } catch (error) {
    console.error('ESSIMU CSV product feed failed:', error);
    res.status(502).send('Product feed generation failed.');
  }
}
export { buildCsv, fetchProducts, BRAND_PAGE };
