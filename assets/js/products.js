// ============================================================
// ESSIMU UGANDA — SHARED PRODUCT RENDERING
// assets/js/products.js
//
// Renders product cards from Supabase rows into the exact same
// markup/classes your pages already style (prod-card, prod-body,
// prod-price, etc.) — no CSS changes needed to start using this.
//
// Usage on a page like samsung.html:
//
//   import { fetchProducts } from './assets/js/catalogue-api.js';
//   import { renderProductGrid } from './assets/js/products.js';
//
//   const products = await fetchProducts({ brand: 'Samsung' });
//   renderProductGrid(document.getElementById('productsGrid'), products);
// ============================================================

// Side-effect import: defines window.EssimuCatalogue (product page addresses).
import './catalogue.js';
import { supabase } from './supabase.js';

const WHATSAPP_NUMBER = '256756922058';

const BRAND_EMOJI = {
  Samsung: '📱', Apple: '🍎', 'Google Pixel': '🔵', Oppo: '🟢',
  Redmi: '🟠', Xiaomi: '🟠', Poco: '🟠', Tecno: '🟡', Infinix: '🟣',
  itel: '⚪', Nokia: '🔷'
};
const CATEGORY_EMOJI = {
  Phone: '📱', Laptop: '💻', TV: '📺', Smartwatch: '⌚',
  Audio: '🎧', Accessory: '🔌', Tablet: '📱'
};

function fmtUGX(n) {
  return 'UGX ' + Number(n).toLocaleString('en-US');
}

// Turns a price + optional price_max into the display string
// your existing pages use, e.g. "UGX 2,800,000 – 3,700,000"
function fmtPriceRange(product) {
  if (product.price_max && product.price_max > product.price) {
    return `${fmtUGX(product.price)} – ${fmtUGX(product.price_max)}`;
  }
  return fmtUGX(product.price);
}

// Dynamically builds the WhatsApp message at click time instead of
// reading a stored waMsg string (per migration spec: don't store
// pre-written messages, generate them from live product data).
function buildWhatsAppLink(product) {
  const priceText = fmtPriceRange(product);
  const message = `Hello, I want to buy: ${product.model} ${product.brand} ${product.condition} - ${priceText}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Whole-number discount % computed from original_price -> price.
// Returns null (never a fake number) when there's no reliable
// original_price to compare against, or it isn't actually higher.
function discountPercent(product) {
  if (!product.original_price || product.original_price <= product.price) return null;
  return Math.round((1 - product.price / product.original_price) * 100);
}

// Product-photo fallbacks for Apple iPhones across Brand New and UK Used stock.
// Existing admin-uploaded images remain the source of truth. The same exact
// model-to-photo mapping is used for both conditions; other conditions and
// non-Apple products are left untouched.
const SEO_PRODUCT_IMAGES = {
  'iphone 8': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-8.jpg',
  'iphone 8 plus': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-8-plus.jpg',
  'iphone x': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-x.jpg',
  'iphone xr': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-xr.jpg',
  'iphone xs': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-xs.jpg',
  'iphone xs max': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-xs-max.jpg',
  'iphone 11': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-11.jpg',
  'iphone 11 pro': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-11-pro.jpg',
  'iphone 11 pro max': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-11-pro-max.jpg',
  'iphone se 2020': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-se-2020.jpg',
  'iphone se 2022': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-se-2022.jpg',
  'iphone 12 mini': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-12-mini.jpg',
  'iphone 12': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-12.jpg',
  'iphone 12 pro': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-12-pro.jpg',
  'iphone 12 pro max': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-12-pro-max.jpg',
  'iphone 13 mini': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-13-mini.jpg',
  'iphone 13': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-13.jpg',
  'iphone 13 pro': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-13-pro.jpg',
  'iphone 13 pro max': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-13-pro-max.jpg',
  'iphone 14': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-14.jpg',
  'iphone 14 plus': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-14-plus.jpg',
  'iphone 14 pro': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-14-pro.jpg',
  'iphone 14 pro max': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-14-pro-max.jpg',
  'iphone 15': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15.jpg',
  'iphone 15 plus': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15-plus.jpg',
  'iphone 15 pro': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15-pro.jpg',
  'iphone 15 pro max': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15-pro-max.jpg',
  'iphone 16e': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-16e.jpg',
  'iphone 16': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-16.jpg',
  'iphone 16 plus': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-16-plus.jpg',
  'iphone 16 pro': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-16-pro.jpg',
  'iphone 16 pro max': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-16-pro-max.jpg',
  'iphone 17 air': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-air.jpg',
  'iphone 17': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-17.jpg',
  'iphone 17 pro': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-17-pro.jpg',
  'iphone 17 pro max': 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-17-pro-max.jpg',
  'iphone 18 pro': 'https://ak-asset.jarir.com/akeneo-prod/asset/6/a/4/e/6a4e0323aad6a3e3091eca43c25c3e3e286880ca_689700.jpg',
  'iphone 18 pro max': 'https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/iphone-18-pro-max.png',
  'iphone duo': 'https://cdn.beebom.com/content/2026/09/iphone-duo-colourways-overview.jpg',
};

// Model-specific Samsung Galaxy phone photos. Keys are normalized model names;
// all Brand New and UK Used listings use the same exact model mapping.
const SAMSUNG_PRODUCT_IMAGES = {
  // Galaxy S flagship family
  's26 ultra': 'https://buymobile.com.au/cdn/shop/files/SamsungGalaxyS26UltraCobaltViolet.jpg?v=1773648639&width=1000',
  's26 plus': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s26-plus.jpg',
  's26': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s26.jpg',
  's25 ultra': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s25-ultra-5g.jpg',
  's25 edge': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s25-edge.jpg',
  's25 plus': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s25-plus-5g.jpg',
  's25': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s25-5g.jpg',
  's24 ultra': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s24-ultra-5g.jpg',
  's24 plus': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s24-plus-5g.jpg',
  's24 fe': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s24-fe-5g.jpg',
  's24': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s24-5g.jpg',
  's23 ultra': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s23-ultra-5g.jpg',
  's23 plus': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s23-plus-5g.jpg',
  's23 fe': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s23-fe-5g.jpg',
  's23': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s23-5g.jpg',
  's22 ultra': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s22-ultra-5g.jpg',
  's22 plus': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s22-plus-5g.jpg',
  's22': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s22-5g.jpg',
  's21 ultra': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s21-ultra-5g.jpg',
  's21 plus': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s21-plus-5g.jpg',
  's21 fe': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s21-fe-5g.jpg',
  's21': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s21-5g.jpg',
  's20 ultra': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s20-ultra.jpg',
  's20 plus': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s20-plus.jpg',
  's20 fe': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s20-fe.jpg',
  's20 fe 4g': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s20-fe.jpg',
  's20 fe 5g': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s20-fe.jpg',
  's20': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s20.jpg',
  's10 plus': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s10-plus.jpg',
  's10e': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s10e.jpg',
  's10': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s10.jpg',
  's10 5g': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s10-5g.jpg',
  's9 plus': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s9-plus.jpg',
  's9': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s9.jpg',
  's8 plus': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s8-plus.jpg',
  's8': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s8.jpg',
  's7 edge': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s7-edge.jpg',
  's7': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s7.jpg',
  'a01 core': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a01-core.jpg',
  'a01': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a01.jpg',

  // Galaxy A family
  'a57': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a57-5g.jpg',
  'a56': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a56-5g.jpg',
  'a56 5g': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a56-5g.jpg',
  'a55': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a55-5g.jpg',
  'a55 5g': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a55-5g.jpg',
  'a54': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a54-5g.jpg',
  'a54 5g': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a54-5g.jpg',
  'a53': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a53-5g.jpg',
  'a53 5g': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a53-5g.jpg',
  'a52s': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a52s-5g.jpg',
  'a52s 5g': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a52s-5g.jpg',
  'a52': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a52.jpg',
  'a52 5g': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a52-5g.jpg',
  'a51': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a51.jpg',
  'a51 5g': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a51-5g.jpg',
  'a50': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a50.jpg',
  'a36': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a36-5g.jpg',
  'a36 5g': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a36-5g.jpg',
  'a35': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a35-5g.jpg',
  'a35 5g': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a35-5g.jpg',
  'a34': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a34-5g.jpg',
  'a34 5g': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a34-5g.jpg',
  'a33': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a33-5g.jpg',
  'a33 5g': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a33-5g.jpg',
  'a32': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a32.jpg',
  'a32 5g': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a32-5g.jpg',
  'a31': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a31.jpg',
  'a30s': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a30s.jpg',
  'a30': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a30.jpg',
  'a26': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a26-5g.jpg',
  'a26 5g': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a26-5g.jpg',
  'a25': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a25-5g.jpg',
  'a25 5g': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a25-5g.jpg',
  'a24': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a24.jpg',
  'a23': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a23.jpg',
  'a23 5g': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a23-5g.jpg',
  'a22': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a22.jpg',
  'a22 5g': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a22-5g.jpg',
  'a21s': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a21s.jpg',
  'a20s': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a20s.jpg',
  'a20': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a20.jpg',
  'a16': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a16-4g.jpg',
  'a16 5g': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a16-5g.jpg',
  'a15': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a15.jpg',
  'a15 5g': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a15-5g.jpg',
  'a14': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a14.jpg',
  'a14 5g': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a14-5g.jpg',
  'a13': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a13.jpg',
  'a13 5g': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a13-5g.jpg',
  'a12': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a12.jpg',
  'a11': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a11.jpg',
  'a10s': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a10s.jpg',
  'a10': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a10.jpg',
  'a07': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a07.jpg',
  'a06': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a06.jpg',
  'a05s': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a05s.jpg',
  'a05': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a05.jpg',
  'a04s': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a04s.jpg',
  'a04e': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a04e.jpg',
  'a04': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a04.jpg',
  'a03s': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a03s.jpg',
  'a03 core': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a03-core.jpg',
  'a03': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a03.jpg',
  'a02s': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a02s.jpg',
  'a02': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a02.jpg',

  'a90': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a90-5g.jpg',
  'a80': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a80.jpg',
  'a73': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a73-5g.jpg',
  'a73 5g': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a73-5g.jpg',
  'a72': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a72.jpg',
  'a71': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a71.jpg',
  'a70': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a70.jpg',

  // Galaxy M family
  'm55': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-m55.jpg',
  'm54': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-m54-5g.jpg',
  'm53': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-m53-5g.jpg',
  'm52': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-m52-5g.jpg',
  'm51': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-m51.jpg',
  'm34': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-m34-5g.jpg',
  'm33': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-m33-5g.jpg',
  'm32': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-m32.jpg',
  'm31s': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-m31s.jpg',
  'm31': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-m31.jpg',
  'm30s': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-m30s.jpg',
  'm30': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-m30.jpg',
  'm23': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-m23-5g.jpg',
  'm22': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-m22.jpg',
  'm21': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-m21.jpg',
  'm14': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-m14-5g.jpg',
  'm13': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-m13.jpg',
  'm12': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-m12.jpg',
  'm11': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-m11.jpg',
  'm10': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-m10.jpg',

  // Galaxy J family
  'j8': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-j8.jpg',
  'j7 prime': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-j7-prime.jpg',
  'j7 pro': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-j7-pro.jpg',
  'j7': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-j7-2017.jpg',
  'j6 plus': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-j6-plus.jpg',
  'j6': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-j6.jpg',
  'j5': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-j5-2017.jpg',
  'j4 plus': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-j4-plus.jpg',
  'j4': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-j4.jpg',

  // Galaxy F family
  'f55': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-f55.jpg',
  'f54': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-f54-5g.jpg',
  'f34': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-f34-5g.jpg',
  'f23': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-f23-5g.jpg',
  'f22': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-f22.jpg',
  'f13': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-f13.jpg',
  'f12': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-f12.jpg',

  // Galaxy Z foldables
  'z fold8 ultra': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-fold8-ultra.jpg',
  'z fold8': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-fold8.jpg',
  'z fold7': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-fold7.jpg',
  'z fold6': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-fold6.jpg',
  'z fold5': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-fold5-5g.jpg',
  'z fold4': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-fold4.jpg',
  'z fold3': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-fold3-5g.jpg',
  'z fold2': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-fold2-5g.jpg',
  'z flip8': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-flip8.jpg',
  'z flip7 fe': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-flip7-fe.jpg',
  'z flip7': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-flip7.jpg',
  'z flip': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-flip.jpg',
  'z flip 5g': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-flip-5g.jpg',
  'z flip6': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-flip6.jpg',
  'z flip5': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-flip5-5g.jpg',
  'z flip4': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-flip4.jpg',
  'z flip3': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-flip3-5g.jpg',

  // Galaxy Note family
  // Compact and unspaced Note model aliases
  'note20 ultra': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-note20-ultra-5g.jpg',
  'note20': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-note20-5g.jpg',
  'note10 plus': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-note10-plus.jpg',
  'note10 lite': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-note10-lite.jpg',
  'note10': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-note10.jpg',
  'note 20 ultra': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-note20-ultra-5g.jpg',
  'note 20': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-note20-5g.jpg',
  'note 10 plus': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-note10-plus.jpg',
  'note 10 lite': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-note10-lite.jpg',
  'note 10': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-note10.jpg',
  'note 9': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-note9.jpg',
  'note 8': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-note8.jpg',
  'fold': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-fold.jpg',
  'fold 1st gen': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-fold.jpg'
};

 
// Model-specific fallback photos for the remaining phone brands.
// Only exact model-family matches are used; unknown models keep their
// existing uploaded photo or the normal placeholder rather than showing
// a misleading image. Applies to Brand New and UK Used stock.
const OTHER_PHONE_IMAGES = {
  'Google Pixel': {
    '10':'https://img-resizer.cyberport.de/cp/images/684x684/PI_698296833',
    '11':'https://cdn.beebom.com/mobile/google-pixel-11-front-back-3.png',
    '10a':'https://shop.urbanrepublic.com.my/cdn/shop/files/GooglePixel10a.002.jpg?v=1772608442&width=1445',
    '10 pro':'https://www.techspecs.info/uploads/GOOGLE_PIXEL_10_PRO_5_G_61b6c2759b.png',
    '10 pro xl':'https://static01.galaxus.com/productimages/4/0/7/5/3/0/7/2/7/9/5/9/6/6/6/1/9/0/01985fc3-d8ec-7f09-8609-f347dc5b6ae6_sea.jpeg',
    '10 pro fold':'https://egyptoutlet.com/public/uploads/all/LqflRjWAApky1EQ3vWToaWdn3v5Z1zy857bX9RaW.webp',
    '11 pro':'https://www.videotron.com/sites/default/files/styles/cropped_small/public/image/google-pixel-11-pro-obsidian-front-and-back.png?itok=EGhv6fmc',
    '11 pro xl':'https://cdn.beebom.com/mobile/google-pixel-11-pro-xl-back-front-3.png',
    '11 pro fold':'https://ss7.vzw.com/is/image/VerizonWireless/google-pixel-11-pro-fold-256-gb-obsidian?fmt=webp-alpha&hei=3840&wid=3840',
    '5a':'https://fdn2.gsmarena.com/vv/bigpic/google-pixel-5a-5g.jpg',
    '5':'https://fdn2.gsmarena.com/vv/bigpic/google-pixel-5.jpg',
    '4a':'https://fdn2.gsmarena.com/vv/bigpic/google-pixel-4a.jpg',
    '4 xl':'https://fdn2.gsmarena.com/vv/bigpic/google-pixel-4-xl.jpg',
    '3 xl':'https://fdn2.gsmarena.com/vv/bigpic/google-pixel-3-xl.jpg',
    '9 pro xl':'https://fdn2.gsmarena.com/vv/bigpic/google-pixel-9-pro-xl.jpg',
    '9 pro fold':'https://fdn2.gsmarena.com/vv/bigpic/google-pixel-9-pro-fold.jpg',
    '9 pro':'https://fdn2.gsmarena.com/vv/bigpic/google-pixel-9-pro.jpg',
    '9':'https://fdn2.gsmarena.com/vv/bigpic/google-pixel-9.jpg',
    '8 pro':'https://fdn2.gsmarena.com/vv/bigpic/google-pixel-8-pro.jpg',
    '8a':'https://fdn2.gsmarena.com/vv/bigpic/google-pixel-8a.jpg',
    '8':'https://fdn2.gsmarena.com/vv/bigpic/google-pixel-8.jpg',
    '7 pro':'https://fdn2.gsmarena.com/vv/bigpic/google-pixel-7-pro.jpg',
    '7a':'https://fdn2.gsmarena.com/vv/bigpic/google-pixel-7a.jpg',
    '7':'https://fdn2.gsmarena.com/vv/bigpic/google-pixel-7.jpg',
    '6 pro':'https://fdn2.gsmarena.com/vv/bigpic/google-pixel-6-pro.jpg',
    '6a':'https://fdn2.gsmarena.com/vv/bigpic/google-pixel-6a.jpg',
    '6':'https://fdn2.gsmarena.com/vv/bigpic/google-pixel-6.jpg'
  },
  'Oppo': {
    'find x8 ultra':'https://fdn2.gsmarena.com/vv/bigpic/oppo-find-x8-ultra.jpg',
    'find x8 pro':'https://fdn2.gsmarena.com/vv/bigpic/oppo-find-x8-pro.jpg',
    'find x8':'https://fdn2.gsmarena.com/vv/bigpic/oppo-find-x8.jpg',
    'find x7 ultra':'https://fdn2.gsmarena.com/vv/bigpic/oppo-find-x7-ultra.jpg',
    'find x6':'https://fdn2.gsmarena.com/vv/bigpic/oppo-find-x6.jpg',
    'find x5':'https://fdn2.gsmarena.com/vv/bigpic/oppo-find-x5.jpg',
    'reno 12':'https://fdn2.gsmarena.com/vv/bigpic/oppo-reno12.jpg',
    'reno 10':'https://fdn2.gsmarena.com/vv/bigpic/oppo-reno10.jpg',
    'reno 8':'https://fdn2.gsmarena.com/vv/bigpic/oppo-reno8-5g.jpg',
    'f23':'https://fdn2.gsmarena.com/vv/bigpic/oppo-f23.jpg',
    'f21 pro':'https://fdn2.gsmarena.com/vv/bigpic/oppo-f21-pro.jpg',
    'a54':'https://fdn2.gsmarena.com/vv/bigpic/oppo-a54.jpg',
    'a17':'https://fdn2.gsmarena.com/vv/bigpic/oppo-a17.jpg',
    'reno14 pro':'https://fdn2.gsmarena.com/vv/bigpic/oppo-reno14-pro.jpg',
    'reno14':'https://fdn2.gsmarena.com/vv/bigpic/oppo-reno14.jpg',
    'reno13 pro':'https://fdn2.gsmarena.com/vv/bigpic/oppo-reno13-pro.jpg',
    'reno13':'https://fdn2.gsmarena.com/vv/bigpic/oppo-reno13.jpg',
    'reno12 pro':'https://fdn2.gsmarena.com/vv/bigpic/oppo-reno12-pro.jpg',
    'reno12':'https://fdn2.gsmarena.com/vv/bigpic/oppo-reno12.jpg',
    'reno11 pro':'https://fdn2.gsmarena.com/vv/bigpic/oppo-reno11-pro.jpg',
    'reno11':'https://fdn2.gsmarena.com/vv/bigpic/oppo-reno11.jpg',
    'reno10 pro plus':'https://fdn2.gsmarena.com/vv/bigpic/oppo-reno10-pro-plus.jpg',
    'reno10 pro':'https://fdn2.gsmarena.com/vv/bigpic/oppo-reno10-pro.jpg',
    'reno10':'https://fdn2.gsmarena.com/vv/bigpic/oppo-reno10.jpg',
    'reno8':'https://fdn2.gsmarena.com/vv/bigpic/oppo-reno8-5g.jpg',
    'a98':'https://fdn2.gsmarena.com/vv/bigpic/oppo-a98.jpg',
    'a7 pro max':'https://www.oppo.com/content/dam/oppo_com/common/mkt/v2-2/oppo-a7-pro-serice-en/navigation/a7-pro-max/440-440-blue.png',
    'find x10':'https://www.superplanshet.ru/images/Oppo-Find-X10-Llight-Titanium.jpg',
    'find x10 pro max':'https://cdn.beebom.com/mobile/oppo-find-x10-pro-max-front-and-back3.png',
    'reno16':'https://www.mobiledokan.com/media/oppo-reno16-china-black-official-image.webp',
    'reno16 pro':'https://bludiode.com/img/p/6/9/5/7/3/69573.jpg',
    'reno17':'https://cdn1.smartprix.com/rx-i38y8Vzx1-w1200-h1200/38y8Vzx1.webp',
    'a78':'https://fdn2.gsmarena.com/vv/bigpic/oppo-a78-5g.jpg',
    'a58':'https://fdn2.gsmarena.com/vv/bigpic/oppo-a58.jpg',
    'a38':'https://fdn2.gsmarena.com/vv/bigpic/oppo-a38.jpg',
    'a18':'https://fdn2.gsmarena.com/vv/bigpic/oppo-a18.jpg'
  },
  'Redmi': {
    'note 14 pro plus':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-note-14-pro-plus-5g.jpg',
    'note 14 pro':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-note-14-pro-5g.jpg',
    'note 14':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-note-14-5g.jpg',
    'note 13 pro plus':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-note-13-pro-plus-5g.jpg',
    'note 13 pro':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-note-13-pro-5g.jpg',
    'note 13':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-note-13-5g.jpg',
    'note 12 pro plus':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-note-12-pro-plus-5g.jpg',
    'note 12 pro':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-note-12-pro-5g.jpg',
    'note 12':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-note-12.jpg',
    '13 pro plus':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-13-pro-plus.jpg',
    '13c':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-13c.jpg',
    '13':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-13.jpg',
    '12c':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-12c.jpg',
    '12':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-12.jpg',
    'a3':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-a3.jpg',
    '15c':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-15c.jpg',
    '15 pro':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-15-pro.jpg',
    'note 17 pro max':'https://mobileplanet.ua/uploads/product/2026-09-03/xiaomi-redmi-note-17-pro-max-5g-8-512gb-1788507814-396566.webp',
    'note 17 pro':'https://www.xiaomistore.pt/cdn/shop/files/redmi-note-pro-17-5g.png?v=1787843861&width=1200',
    'note 17':'https://www.xiaomistore.pt/cdn/shop/files/redmi-note-17-5g_9d2a9e3d-46bb-49cf-9112-25d13e0b8e2f.png?v=1787818931&width=600',
    'note 15 pro plus':'https://media.materiel.net/r550/products/MN0006310908_0006310921.jpg',
    'note 15 pro':'https://media.materiel.net/r900/products/MN0006310834.jpg',
    '15':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-15.jpg'
  },
  'Xiaomi': {
    '13':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-13.jpg',
    '15 ultra':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-15-ultra.jpg',
    '15t pro':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-15t-pro.jpg',
    '15t':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-15t.jpg',
    '15 pro':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-15-pro.jpg',
    '15':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-15.jpg',
    '14 ultra':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-14-ultra.jpg',
    '14t pro':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-14t-pro.jpg',
    '14t':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-14t.jpg',
    '14 pro':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-14-pro.jpg',
    '14':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-14.jpg'
  },
  'Poco': {
    'f6 pro':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-poco-f6-pro.jpg',
    'f5':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-poco-f5.jpg',
    'x5 pro':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-poco-x5-pro.jpg',
    'f7 ultra':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-poco-f7-ultra.jpg',
    'f7 pro':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-poco-f7-pro.jpg',
    'f7':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-poco-f7.jpg',
    'x7 pro':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-poco-x7-pro.jpg',
    'x7':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-poco-x7.jpg',
    'x6 pro':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-poco-x6-pro.jpg',
    'x6':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-poco-x6.jpg',
    'm7 pro':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-poco-m7-pro-5g.jpg',
    'm6 pro':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-poco-m6-pro.jpg'
  },
  'Tecno': {
    'phantom 9':'https://fdn2.gsmarena.com/vv/bigpic/tecno-phantom-9.jpg',
    'phantom 8':'https://fdn2.gsmarena.com/vv/bigpic/tecno-phantom-8.jpg',
    'phantom x':'https://fdn2.gsmarena.com/vv/bigpic/tecno-phantom-x.jpg',
    'camon 20 pro':'https://fdn2.gsmarena.com/vv/bigpic/tecno-camon-20-pro.jpg',
    'camon 20':'https://fdn2.gsmarena.com/vv/bigpic/tecno-camon-20.jpg',
    'camon 19 pro':'https://fdn2.gsmarena.com/vv/bigpic/tecno-camon-19-pro.jpg',
    'camon 19':'https://fdn2.gsmarena.com/vv/bigpic/tecno-camon-19.jpg',
    'camon 17':'https://fdn2.gsmarena.com/vv/bigpic/tecno-camon-17.jpg',
    'camon 15':'https://fdn2.gsmarena.com/vv/bigpic/tecno-camon-15.jpg',
    'pop 10':'https://fdn2.gsmarena.com/vv/bigpic/tecno-pop-10.jpg',
    'pop 8':'https://fdn2.gsmarena.com/vv/bigpic/tecno-pop-8.jpg',
    'pop 5':'https://fdn2.gsmarena.com/vv/bigpic/tecno-pop-5.jpg',
    'pova 5 pro':'https://fdn2.gsmarena.com/vv/bigpic/tecno-pova-5-pro.jpg',
    'pova 5':'https://fdn2.gsmarena.com/vv/bigpic/tecno-pova-5.jpg',
    'pova 3':'https://fdn2.gsmarena.com/vv/bigpic/tecno-pova-3.jpg',
    'pova':'https://fdn2.gsmarena.com/vv/bigpic/tecno-pova.jpg',
    'spark 40':'https://fdn2.gsmarena.com/vv/bigpic/tecno-spark-40.jpg',
    'spark 8':'https://fdn2.gsmarena.com/vv/bigpic/tecno-spark-8.jpg',
    'spark 5':'https://fdn2.gsmarena.com/vv/bigpic/tecno-spark-5.jpg',
    'phantom v fold2':'https://fdn2.gsmarena.com/vv/bigpic/tecno-phantom-v-fold2.jpg',
    'phantom v flip2':'https://fdn2.gsmarena.com/vv/bigpic/tecno-phantom-v-flip2.jpg',
    'phantom v fold':'https://fdn2.gsmarena.com/vv/bigpic/tecno-phantom-v-fold.jpg',
    'phantom v flip':'https://fdn2.gsmarena.com/vv/bigpic/tecno-phantom-v-flip.jpg',
    'phantom x2 pro':'https://fdn2.gsmarena.com/vv/bigpic/tecno-phantom-x2-pro.jpg',
    'phantom x2':'https://fdn2.gsmarena.com/vv/bigpic/tecno-phantom-x2.jpg',
    'camon 40 premier':'https://fdn2.gsmarena.com/vv/bigpic/tecno-camon-40-premier.jpg',
    'camon 40 pro':'https://fdn2.gsmarena.com/vv/bigpic/tecno-camon-40-pro.jpg',
    'camon 40':'https://fdn2.gsmarena.com/vv/bigpic/tecno-camon-40.jpg',
    'camon 30 premier':'https://fdn2.gsmarena.com/vv/bigpic/tecno-camon-30-premier.jpg',
    'camon 30 pro':'https://fdn2.gsmarena.com/vv/bigpic/tecno-camon-30-pro.jpg',
    'camon 30':'https://fdn2.gsmarena.com/vv/bigpic/tecno-camon-30.jpg',
    'spark 30 pro':'https://fdn2.gsmarena.com/vv/bigpic/tecno-spark-30-pro.jpg',
    'spark 30':'https://fdn2.gsmarena.com/vv/bigpic/tecno-spark-30.jpg',
    'spark 20 pro':'https://fdn2.gsmarena.com/vv/bigpic/tecno-spark-20-pro.jpg',
    'spark 20':'https://fdn2.gsmarena.com/vv/bigpic/tecno-spark-20.jpg',
    'spark 10 pro':'https://fdn2.gsmarena.com/vv/bigpic/tecno-spark-10-pro.jpg',
    'spark 10':'https://fdn2.gsmarena.com/vv/bigpic/tecno-spark-10.jpg',
    'pova 6 pro':'https://fdn2.gsmarena.com/vv/bigpic/tecno-pova-6-pro.jpg',
    'camon 50 pro':'https://d13pvy8xd75yde.cloudfront.net/camon/cn5c-%E5%86%B7%E6%9D%89%E7%BB%BF.png',
    'camon 50':'https://d13pvy8xd75yde.cloudfront.net/camon/CN5-%E8%8E%AB%E5%A5%88%E7%B4%AB.png',
    'spark 50 pro':'https://d13pvy8xd75yde.cloudfront.net/global/spark50pro_ko5/800%2A800/Titanium%20Grey.png',
    'spark 50':'https://d13pvy8xd75yde.cloudfront.net/global/spark50_kn4_kn4n/800%2A800/aurora-puple.png',
    'pop 20':'https://backend-shop.mtn.ng/media/catalog/product/t/e/tecno_pop_20_4gb_128gb_rom_-_purple.png?fit=bounds&height=&optimize=medium&width=',
    'pova 6':'https://fdn2.gsmarena.com/vv/bigpic/tecno-pova-6.jpg'
  },
  'Infinix': {
    'zero x pro':'https://fdn2.gsmarena.com/vv/bigpic/infinix-zero-x-pro.jpg',
    'zero ultra':'https://fdn2.gsmarena.com/vv/bigpic/infinix-zero-ultra.jpg',
    'zero flip':'https://fdn2.gsmarena.com/vv/bigpic/infinix-zero-flip.jpg',
    'zero 8':'https://fdn2.gsmarena.com/vv/bigpic/infinix-zero-8.jpg',
    'smart 7':'https://fdn2.gsmarena.com/vv/bigpic/infinix-smart-7.jpg',
    'smart 5':'https://fdn2.gsmarena.com/vv/bigpic/infinix-smart-5.jpg',
    'note 12 pro':'https://fdn2.gsmarena.com/vv/bigpic/infinix-note-12-pro.jpg',
    'note 12':'https://fdn2.gsmarena.com/vv/bigpic/infinix-note-12.jpg',
    'note 11':'https://fdn2.gsmarena.com/vv/bigpic/infinix-note-11.jpg',
    'note 7':'https://fdn2.gsmarena.com/vv/bigpic/infinix-note-7.jpg',
    'hot 30':'https://fdn2.gsmarena.com/vv/bigpic/infinix-hot-30.jpg',
    'hot 20':'https://fdn2.gsmarena.com/vv/bigpic/infinix-hot-20.jpg',
    'hot 12':'https://fdn2.gsmarena.com/vv/bigpic/infinix-hot-12.jpg',
    'hot 10':'https://fdn2.gsmarena.com/vv/bigpic/infinix-hot-10.jpg',
    'zero 40':'https://fdn2.gsmarena.com/vv/bigpic/infinix-zero-40.jpg',
    'zero 30':'https://fdn2.gsmarena.com/vv/bigpic/infinix-zero-30.jpg',
    'note 50 pro plus':'https://fdn2.gsmarena.com/vv/bigpic/infinix-note-50-pro-plus.jpg',
    'note 50 pro':'https://fdn2.gsmarena.com/vv/bigpic/infinix-note-50-pro.jpg',
    'note 50':'https://fdn2.gsmarena.com/vv/bigpic/infinix-note-50.jpg',
    'note 40 pro':'https://fdn2.gsmarena.com/vv/bigpic/infinix-note-40-pro.jpg',
    'note 40 pro plus':'https://fdn2.gsmarena.com/vv/bigpic/infinix-note-40-pro-plus-5g.jpg',
    'note 40':'https://fdn2.gsmarena.com/vv/bigpic/infinix-note-40.jpg',
    'note 30 pro':'https://fdn2.gsmarena.com/vv/bigpic/infinix-note-30-pro.jpg',
    'note 30':'https://fdn2.gsmarena.com/vv/bigpic/infinix-note-30.jpg',
    'hot 50 pro plus':'https://fdn2.gsmarena.com/vv/bigpic/infinix-hot-50-pro-plus.jpg',
    'hot 50 pro':'https://fdn2.gsmarena.com/vv/bigpic/infinix-hot-50-pro.jpg',
    'hot 50':'https://fdn2.gsmarena.com/vv/bigpic/infinix-hot-50.jpg',
    'hot 40 pro':'https://fdn2.gsmarena.com/vv/bigpic/infinix-hot-40-pro.jpg',
    'hot 40':'https://fdn2.gsmarena.com/vv/bigpic/infinix-hot-40.jpg',
    'smart 9':'https://fdn2.gsmarena.com/vv/bigpic/infinix-smart-9.jpg',
    'smart 8':'https://fdn2.gsmarena.com/vv/bigpic/infinix-smart-8.jpg'
  },
  'itel': {
    'vision 5':'https://fdn2.gsmarena.com/vv/bigpic/itel-vision-5.jpg',
    's23':'https://fdn2.gsmarena.com/vv/bigpic/itel-s23.jpg',
    'p65':'https://fdn2.gsmarena.com/vv/bigpic/itel-p65.jpg',
    'a90':'https://fdn2.gsmarena.com/vv/bigpic/itel-a90.jpg',
    'a60':'https://fdn2.gsmarena.com/vv/bigpic/itel-a60.jpg',
    's25 ultra':'https://fdn2.gsmarena.com/vv/bigpic/itel-s25-ultra.jpg',
    's25':'https://fdn2.gsmarena.com/vv/bigpic/itel-s25.jpg',
    's24':'https://fdn2.gsmarena.com/vv/bigpic/itel-s24.jpg',
    'p55':'https://fdn2.gsmarena.com/vv/bigpic/itel-p55.jpg',
    'p40':'https://fdn2.gsmarena.com/vv/bigpic/itel-p40.jpg',
    'a70':'https://fdn2.gsmarena.com/vv/bigpic/itel-a70.jpg',
    's26 ultra':'https://compughana.com/cdn/shop/files/itel_s26_ultra_blueblack_1.png?v=1773033186&width=1946',
    'a300c':'https://image.idntimes.com/post/20260919/1000299443_d9e512bb-56f8-4534-8f74-2b73c8f9351b.jpg',
    'a200':'https://resource.megaeletronicos.com/uploads/Product/new/1/6/1/6/8/3/161683/1777291217_1777291217.webp',
    'a100c':'https://itel-pk.com/cdn/shop/files/green-46.png?v=1773924516&width=1000',
    'city 200':'https://itel-pk.com/cdn/shop/files/Black_Back_Front_-Right-45.png?v=1775729811&width=1000',
    'city 100':'https://www.itel-bd.com/cdn/shop/files/MeteorTitanium_f0b7f9de-a039-4393-bda3-a7842632e23f_750x.jpg?v=1766487619',
    'a60s':'https://fdn2.gsmarena.com/vv/bigpic/itel-a60s.jpg'
  },
  'Nokia': {
    'g60':'https://fdn2.gsmarena.com/vv/bigpic/nokia-g60-5g.jpg',
    'g42':'https://fdn2.gsmarena.com/vv/bigpic/nokia-g42-5g.jpg',
    'g22':'https://fdn2.gsmarena.com/vv/bigpic/nokia-g22.jpg',
    'g21':'https://fdn2.gsmarena.com/vv/bigpic/nokia-g21.jpg',
    'x30':'https://fdn2.gsmarena.com/vv/bigpic/nokia-x30-5g.jpg',
    'x20':'https://fdn2.gsmarena.com/vv/bigpic/nokia-x20-5g.jpg',
    'c32':'https://fdn2.gsmarena.com/vv/bigpic/nokia-c32.jpg',
    'c31':'https://fdn2.gsmarena.com/vv/bigpic/nokia-c31.jpg',
    'c22':'https://fdn2.gsmarena.com/vv/bigpic/nokia-c22.jpg',
    'c21':'https://fdn2.gsmarena.com/vv/bigpic/nokia-c21.jpg',
    '108':'https://gadgetcity.lk/wp-content/uploads/2026/04/nokia-108-4g-dual-sim-back-view.jpg',
    '125':'https://static-data2.manualslib.com/product-images/de3/3518243/nokia-125-2020-cell-phone.jpg',
    '105 2024':'https://cdn.al.to/i/setup/images/prod/big/product-new-big%2C%2C2025/2/pr_2025_2_25_12_26_33_464_03.jpg',
    '106 2023':'https://img-prd-pim.poorvika.com/product/nokia-106-2023-single-sim-green-front-back-view.png',
    '110 2024':'https://files.foxtrot.com.ua/PhotoNew/img_0_60_11465_0_1_oWe8SM.jpg',
    '130 2023':'https://cdn.kalvo.com/uploads/img/gallery/54275-nokia-130-2023-3.jpg',
    '150 2023':'https://artline.ua/storage/images/products/24855/gallery/262451/1400_gallery_1716546893223246_0.webp',
    '215 2024':'https://down-th.img.susercontent.com/file/th-11134207-7r98q-lvvhf47teg8gd2',
    '235 2024':'https://www.dateks.lv/images/pic/2400/2400/120/1829.jpg',
    '2660 flip':'https://img.myshopline.com/image/store/1759472791688/653344-Product-0-I-638241138022987555.webp?h=2048&q=80&w=2048'
  }
};

// Tablets and watches also get exact-model fallbacks when the catalogue
// identifies their product category. No generic laptop/TV/accessory image
// is substituted for a specific model.
const OTHER_DEVICE_IMAGES = {
  'Apple': {
    'ipad pro 13':'https://fdn2.gsmarena.com/vv/bigpic/apple-ipad-pro-13-2024.jpg',
    'ipad pro 11':'https://fdn2.gsmarena.com/vv/bigpic/apple-ipad-pro-11-2024.jpg',
    'ipad air 13':'https://fdn2.gsmarena.com/vv/bigpic/apple-ipad-air-13-2024.jpg',
    'ipad air 11':'https://fdn2.gsmarena.com/vv/bigpic/apple-ipad-air-11-2024.jpg',
    'ipad 10':'https://fdn2.gsmarena.com/vv/bigpic/apple-ipad-10-2022.jpg',
    'ipad mini':'https://fdn2.gsmarena.com/vv/bigpic/apple-ipad-mini-2021.jpg',
    'watch ultra 2':'https://fdn2.gsmarena.com/vv/bigpic/apple-watch-ultra-2.jpg',
    'watch ultra':'https://fdn2.gsmarena.com/vv/pics/apple/apple-watch-ultra-1.jpg',
    'watch series 10':'https://fdn2.gsmarena.com/vv/bigpic/apple-watch-series-10.jpg',
    'watch series 6':'https://cdsassets.apple.com/live/7WUAS350/images/apple-watch/apple-watch-series6-aluminum-gps-colors.png',
    'watch series 3':'https://cdsassets.apple.com/live/7WUAS350/images/apple-watch/series3-apple-watch-gps-aluminum.png',
    'watch series 9':'https://fdn2.gsmarena.com/vv/bigpic/apple-watch-series-9.jpg',
    'watch se':'https://fdn2.gsmarena.com/vv/bigpic/apple-watch-se-2022.jpg',
    'se 1st gen':'https://i.ebayimg.com/images/g/6MYAAOSw4OBjh7nB/s-l1200.png'
  },
  'Samsung': {
    'tab s10 ultra':'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-tab-s10-ultra.jpg',
    'tab s10 plus':'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-tab-s10-plus.jpg',
    'tab s10':'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-tab-s10.jpg',
    'tab s9 ultra':'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-tab-s9-ultra.jpg',
    'tab s9 fe':'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-tab-s9-fe.jpg',
    'tab s9':'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-tab-s9.jpg',
    'tab a9 plus':'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-tab-a9-plus.jpg',
    'tab a9':'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-tab-a9.jpg',
    'watch ultra':'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-watch-ultra.jpg',
    'watch7':'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-watch7.jpg',
    'watch 7':'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-watch7.jpg',
    'watch 4':'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-watch4.jpg',
    'watch 4 classic':'https://fdn2.gsmarena.com/vv/pics/samsung/galaxy-watch4-classic-1.jpg',
    'watch 5':'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-watch5.jpg',
    'watch 5 pro':'https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-watch5pro-1.jpg',
    'watch active 2':'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-watch-active2-stainless-steel.jpg',
    'watch 8 classic':'https://api.samsungmobilepress.com/file/5495BF8144384EE8F4F31254738F9871BE8B11EB552D4F792499937805A123A53F051E9A7FAC6A8499AC9150BD986600DE33B0D2CFACD9366B09B2236275808A365F198DAB89B4ED9C19B4469290D41ED67D25E9E2C78856B69FF004CD241287E29EA0C5F10FCFF6034D6FDBC5CCE88E2732F47F',
    'watch6 classic':'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-watch6-classic.jpg',
    'watch6':'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-watch6.jpg',
    'watch 6':'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-watch6.jpg'
  },
  'Xiaomi': {
    'pad 7 pro':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-pad-7-pro.jpg',
    'pad 7':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-pad-7.jpg',
    'pad 6':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-pad-6.jpg',
    'smart band 9':'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-smart-band-9.jpg'
  }
};

// Exact-model photo fallbacks for audio products. Only use a photo when the
// catalogue model resolves to that specific product; uploaded admin photos win.
const TV_PRODUCT_IMAGES = {
  Samsung: {
    'du8000': 'https://images.samsung.com/is/image/samsung/p6pim/africa_en/ua65du8000uxke/gallery/africa-en-uhd-4k-tv-ua65du8000uxke-front-gray-542480040?%241164_776_PNG%24=',
    'qn90': 'https://cdn1.avstore.ro/qube/get/w684h547/a16131d652c9d4312a1ce35fb4a838a1',
    's90': 'https://germainlariviere.com/cdn/shop/files/798124_1_800x.jpg?v=1767897503',
    'q60': 'https://scarabdigital.com/wp-content/uploads/2023/06/65_SAM_QN65Q60_1.jpg',
    'the frame': 'https://images.kabum.com.br/produtos/fotos/magalu/953116/xlarge/Smart-TV-55-Samsung-4K-The-Frame-LS03F-QN55LS03FAGXZD-Tizen-2025_1762535541.jpg'
  },
  LG: {
    'qned80': 'https://www.lg.com/content/dam/channel/wcms/de/d2c-content/qned/127-qned80-65-65qned80t6a/gallery/2010x1334/2024_65_QNED80_EU_02.jpg/jcr%3Acontent/renditions/thum-1600x1062.jpeg',
    'nanocell nano75': 'https://www.lg.com/content/dam/channel/wcms/se/images/tv/65nano756pr_aeu_eesw_se_c/gallery/large01.jpg',
    'oled g series': 'https://www.lg.com/content/dam/channel/wcms/ph/images/tvs/oled77g4psa_aph_eacm_ph_c/gallery/DZ-6.jpg',
    'uhd ur series': 'https://www.lg.com/content/dam/channel/wcms/my/images/tvs/55ur7550psc_ats_eaml_my_c/gallery/DZ-01.jpg'
  },
  Sony: {
    'oled a80 series': 'https://imgs.dev-almanea.com/media/catalog/product/1/3/139904699465041.jpg',
    'oled a95 series': 'https://hkele.com.hk/image/cache/product/Screenshot-2024-12-27-170326-800x800.jpg'
  },
  Hisense: {
    'u7 uled': 'https://thumbs.ielectro.es/product/med/26766.webp'
  },
  TCL: {
    'c645': 'https://aws-obg-image-lb-4.tcl.com/content/dam/brandsite/region/europe/products/tv/c-series/c645/id-image/65-55-50c645/50-55-65-c64-front.png?t=1679637491642&w=800',
    'c845': 'https://www.appliancesonline.com.au/ak/4/2/f/e/42feb7a01fff275488b5ab04f201eabc0afb8df4_C845_55_65_75_85_front_inscreen-high.jpeg?width=814',
    'p635': 'https://assets.asaxiy.uz/product/items/desktop/b53b3a3d6ab90ce0268229151c9bde112022112617175322867PPhHXhcXyG.jpg.webp',
    'p735': 'https://cdn1.smartprix.com/rx-iZ9MD3ER8-w1200-h1200/Z9MD3ER8.webp'
  }
};

const ACCESSORY_PRODUCT_IMAGES = {
  Universal: {
    '12w dual usb fast charger': 'https://coolboxpe.vtexassets.com/arquivos/ids/326612/WC02_1.jpg?v=638351617816900000',
    '25w usb c super fast charger': 'https://m.media-amazon.com/images/I/31x2Kjx347L._AC_UF1000%2C1000_QL80_.jpg',
    '45w usb c super fast charger': 'https://media.falabella.com/falabellaCO/118965213_01/w%3D1500%2Ch%3D1500%2Cfit%3Dcover',
    '67w usb c fast charger': 'https://down-br.img.susercontent.com/file/br-11134207-7qukw-lguzhojfc5o6f8',
    '10w usb wall charger': 'https://fix4u.au/cdn/shop/products/6972475750435_3.png?v=1710304422&width=416',
    '5000mah power bank': 'https://www.okzupower.com/Uploads/639983e229b31.jpg',
    '10000mah power bank': 'https://www.promosyonfix.com/upload/urunler/1695717858896.jpg',
    '20000mah power bank': 'https://assets.spares.nu/products/gallery/OEM001528_k26QkbTZOPcn2h3d1pswn.png',
    '30000mah power bank': 'https://media.falabella.com/falabellaCL/149576470_01/public',
    '20w usb c pd fast charger': 'https://i.ebayimg.com/images/g/yHwAAOSwVthhlLGU/s-l1200.jpg',
    '33w fast charger with type c cable': 'https://sc04.alicdn.com/kf/Hc15d179314e6429692163fcd1ea4c1f9W.jpg',
    '120w 4 port gan charger': 'https://cabletimetech.com/cdn/shop/files/CT-GAN120-PW.jpg?v=1776319309&width=2048',
    '18w fast charger': 'https://media2.gsm55.com/media/catalog/product/images/s2/sec-ibh-wh-ip5/neutre-dv4/sec-ibh-wh-ip5-dv4-3.jpg',
    '30w 3 port usb wall charger': 'https://i5.walmartimages.com/seo/Portable-USB-Transformer-3-Port-Adapter-Wall-Charger-Fast-Quick-Charger-Power-Supply-WHITE-UK_c0942fbe-d700-455f-ba1f-eb9faa243629.af345740d20354c42c043104fa4bf018.jpeg?odnBg=FFFFFF&odnHeight=768&odnWidth=768',
    'hot 50 clear case': 'https://img.drz.lazcdn.com/g/kf/Sebb9dde9a24749608919a4a17f4e8e09W.png_720x720q80.png',
    'micro usb data cable 1m': 'https://www.tutiendastore.es/16557-large_default/cable-micro-usb-de-carga-y-transferencia-de-datos.jpg',
    'micro usb 2a fast charging cable': 'https://down-ph.img.susercontent.com/file/f13a2b6587d393952777768ae9784a2d',
    'usb c to usb c cable 60w 2m': 'https://www.accetel.es/15008-cu2207-cable-carga-rapida-60w-type-c-a-type-c-max20v-3a-2m-blanco.jpg',
    'usb a to type c 3a fast charging cable 1m': 'https://images4.joy-sourcing.com/product/jfsintlpro-000-product/t1/4294967296/7340032/10161432272139538/101706/689f0accEc37d863c/42b10752b5083d5e.jpg%21q70.webp',
    '3 in 1 charging cable lightning type c micro usb': 'https://www.prettybuyers.in/cdn/shop/files/05_37d02134-1f01-46c2-ba91-be65742665ec.jpg?v=1740299541&width=1946',
    'lightning cable mfi 1m': 'https://screenshelf.ie/cdn/shop/files/Hace010e094db4695bff064ea1c9117485.jpg_960x960_53420f4c-c83b-4e70-b528-a235a3a4a770.jpg?v=1695114068',
    'usb c to usb c cable 60w 1m': 'https://www.retechmobile.ca/web/image/product.template/28/image_1024?unique=38fde96',
    'braided type c cable 66w': 'https://http2.mlstatic.com/D_NQ_NP_616140-MLM84443620359_052025-O-zy-cable-de-carga-tipo-c-pd-66w.webp',
    'usb c to hdmi adapter 4k': 'https://down-br.img.susercontent.com/file/br-11134207-7qukw-lf1fjfqetau7d0',
    'lightning to 3 5mm headphone adapter': 'https://www.centec.cl/cdn/shop/files/original_9c3564eb-34f5-4903-90e6-8a4d32dd8fce.png?v=1770067784&width=2000',
    'usb c to 3 5mm headphone jack adapter': 'https://img.pccomponentes.com/articles/1081/10810081/1912-nubbeh-soul-adaptador-usb-c-a-jack-35mm-blanco-foto.jpg',
    '65w gan charger': 'https://i5.walmartimages.com/seo/Sharp-USB-C-Charger-65W-3-Port-USB-1A-2C-Compact-Foldable-GaN-Fast-Charge-MacBook-Pro-Air-iPad-Pro-Galaxy-S23-Dell-XPS-13-Note-20-10-iPhone-15-Pro-Wh_c01f1e38-faf6-44cb-8fc4-9ec12952a36c.8dabe3650ef7e221d42549df42ae2e83.jpeg?odnBg=FFFFFF&odnHeight=580&odnWidth=580',
    '100w gan charger': 'https://www.shellcharger.com/upload/images/product/20231024/16981152014292023.png',
    'type c cable': 'https://techmarket.co.uk/cdn/shop/products/USB-C_Charge_Cable_1m_900x.jpg?v=1749564548',
    '3 in 1 magnetic charging cable': 'https://www.mrslm.com/cdn/shop/products/1618817653328.jpg?v=1679825806',
    'hdmi cable 10m': 'https://images.tcdn.com.br/img/img_prod/1044583/cabo_hdmi_10_metros_ultra_hd_fio_grande_2305_1_ec03d2e6648128b41f75c566e1c34590.jpg',
    'ethernet lan cable cat6 5m': 'https://img.drz.lazcdn.com/static/pk/p/d0e6246cec94a5dfabd1cb2348a6208c.png_720x720q80.png',
    'ethernet lan cable cat6 10m': 'https://static-01.daraz.lk/p/2acca85ad5cc8a08528df6140a2de6ac.png',
    'vga cable 1 5m': 'https://down-th.img.susercontent.com/file/sg-11134201-7qvdu-lhzvfsdl9sv977',
    'micro usb otg cable': 'https://static-01.shop.com.mm/p/d1f2d9cbdb4807f8c05b1afb9f27da24.jpg',
    'smartwatch 2 pin charging cable': 'https://i5.walmartimages.com/asr/dd045bb6-5920-453c-a462-0644a778ebd8.9a8fccf165287bdc39b0d7cd7e6e6b05.jpeg',
    'lightning to hdmi adapter': 'https://www.paycheap.co.za/media/catalog/product/cache/207e23213cf636ccdef205098cf3c8a3/image/6058ac03/lightning-digital-av-audio-video-adapter-for-apple-iphone-7-7s-6-6s-5s.jpg',
    '6 port usb charging station': 'https://soundinduction.co.uk/media/catalog/product/cache/1181bd02df03f3cab8ff237565ba4950/u/n/univox_usb_6_port_charging_station.jpg',
    'micro usb 2a charger with cable': 'https://www.cdiscount.com/pdt2/5/6/7/1/700x700/1001710562584567/rw/chargeur-5v-2a-pour-xiaomi-9a-10a-9c-12c-samsung-g.jpg',
    'lightning 20w fast charger with cable': 'https://www.cdiscount.com/pdt2/5/7/1/1/700x700/auc3094844779571/rw/chargeur-rapide-usb-c-certifie-mfi-pd-20w-avec.jpg',
    '30w type c pd charger for iphone and android': 'https://myhypergear.com/cdn/shop/files/16313-HYG-30W-PD-Wall-Charger-White-003_54f97702-b918-4ad0-b44d-d20f2d203054_1200x1200.jpg?v=1755022521'
  },
  Apple: {
    '96w macbook charger': 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MW2L3_GEO_BR?.v=1711746828728&fmt=jpeg&hei=2000&qlt=95&wid=2000',
    'original lightning cable': 'https://media.4rgos.it/i/Argos/1168790_R_Z004A',
    'watch magnetic fast charging cable': 'https://cf.shopee.tw/file/tw-11134207-7r98t-lx6efgxer4ti73',
    'magsafe battery pack': 'https://gsm-bg.net/assets/products/large/p_0f15a53875bb829fd0741f4ce40a0e0f_146388840bb215982e25881fe700fdc9.jpg',
    '20w usb c fast charger': 'https://store.storeimages.cdn-apple.com/8567/as-images.apple.com/is/MU7T2_AV2_GEO_JP?.v=1542406385978&fmt=jpeg&hei=1144&qlt=90&wid=1144',
    '30w usb c charger': 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MY1W2_GEO_BR?.v=1595349845000&fmt=jpeg&hei=2000&qlt=95&wid=2000',
    '61w macbook charger': 'https://i.ebayimg.com/images/g/8TMAAOSwFNdjGm8j/s-l1200.jpg',
    'magsafe charger 15w': 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MHXH3_AV1?.v=M1VzY2ljeFlzTWQ3Nk00MURQVnpSMVZya2lKWlJmUEwrYndWOTJiVWJWQUYwVmtIbGRkS25RMVpBRlo0bk5DUUJrc0hiZWVveXB2VlZCZXFveE1jSUE&fmt=jpeg&hei=1144&qlt=90&wid=1144',
    'usb c charge cable 1m': 'https://admin.js.qa/cdn-cgi/image/format%3Dwebp%2Cquality%3D80/media/catalog/product/cache/ad992bc691f4810f5e4a3ed19a3544f2/6/0/601001000006946_1.jpg',
    '35w dual usb c port compact power adapter': 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MNWP3_GEO_CN?.v=cFgzRmJQU0dkUlZ3TWE0YmJhUlljVnFwc3MzeTdYYk93SEk5TXdaOTI1eStpNFY0WVMxUVlnblJXSGt4T2pKc05YajRySzdhTG5JS2RCRzRBYTNjWlE&fmt=jpeg&hei=1144&qlt=90&wid=1144'
  },
  Anker: {
    '20000mah': 'https://down-sg.img.susercontent.com/file/sg-11134207-824gn-mfnfqx6t1y4p23',
    '20 000mah': 'https://down-sg.img.susercontent.com/file/sg-11134207-824gn-mfnfqx6t1y4p23',
    '737 24000mah 140w power bank': 'https://cdn.shopify.com/s/files/1/0493/9834/9974/products/A1289011-Anker_737_Power_Bank_PowerCore_24K_1.png?v=1775967275&width=3840',
    '3 in 1 wireless charging station': 'https://www.notebookcheck.net/fileadmin/_processed_/f/0/csm_Anker-3-in-1-Prime-Wireless-charging-station-1_f15e2c3da0.png',
    'powercore 10000mah': 'https://rokbucket.rokomari.io/ProductNew20190903/1104X1581/Anker_PowerCore_10000_PD_Redux_Power_Ban-Anker-7cb01-355007.jpg',
    'maggo 10000mah': 'https://down-id.img.susercontent.com/file/sg-11134201-7repr-m8khgn5rwutx2a'
  },
  Baseus: {
    '10000mah 20w': 'https://cellphones.com.vn/media/catalog/product/p/i/pin-sac-du-phong-baseus-bipow-10000mah-20w-man-hinh-lcd_1_.png',
    '20000mah 65w power bank': 'https://gobaseus.com/cdn/shop/files/PWBSTAR-LORDDIGITAL20000_media-06.jpg?v=1703016561&width=1445'
  },
  'Google Pixel': {
    '30w usb c charger': 'https://static01.galaxus.com/productimages/3/8/5/4/5/7/2/3/8/5/7/6/6/0/5/7/0/0/8/019c2223-e232-7e9a-9713-09d54477ae2b_720.jpeg'
  },
  Kingston: {
    'datatraveler exodia usb flash drive': 'https://tuanphong.vn/pictures/full/2021/10/1634005371-662-usb-256gb-datatraveler-exodia-dtx-2.jpg',
    'canvas select microsd card 32gb': 'https://vmart.pk/cdn/shop/files/products-SDCS32GBSP__1.jpg?v=1737390247',
    'canvas select microsd card 64gb': 'https://www.electromisiones.com.ar/39845-large_default/memoria_micro_sd_kingston_canvas_select_64gb.jpg',
    'canvas select microsd card 128gb': 'https://www.scan.co.uk/images/products/xlarge/2951689-xl-c.jpg'
  },
  Oraimo: {
    'drivegan 69w dual super car charger': 'https://cdn-img.oraimo.com/UG/2025/11/25/OCC-7691D-6.png',
    'hydra 8 strong magnetic car mount': 'https://neotechaccessories.com/cdn/shop/files/oraimo-hydra-8-magnetic-air-vent-car-phone-mountneo-tech-accessories-8066670.webp?v=1780881618',
    'hypergan 65w gan charger kit with 100w cable': 'https://cdn-img.oraimo.com/fit-in/600x600/KE/product/2024/11/27/OCW-7652U-1080.png',
    'highway 15 15 5w car charger': 'https://cdn-img.oraimo.com/tinymce/images/3cabac3890bf463f65ce7778ef73ee11668e27f0042d3.jpg',
    'powerflow b11 10000mah 15w power bank': 'https://cdn-img.oraimo.com/EG/2026/01/29/oraimo-PowerFlow-B11-10000mAh-TYPE-C-Power-Bank-OPB-1102-1.jpg',
    'powernova q21 20000mah 22 5w power bank': 'https://cdn-img.oraimo.com/GH/2025/07/03/oraimo-power-bank-powernova-q21-opb-7200q-1.jpg',
    'powergan 35w gan fast charger kit': 'https://cdn-img.oraimo.com/BD/2025/11/25/oraimo-OCE-5351U-1.jpg',
    'powerjet 130 27600mah 130w power bank': 'https://static-01.daraz.com.bd/p/9bdbcdd1914484d0a7d7e8a0463616d2.jpg',
    'powergan 25w gan fast charger': 'https://cdn-img.oraimo.com/CI/2025/12/26/oraimo-charger-powergan-251-OCW-5251-01-25W-GaN-Ultra-Fast.jpg',
    'powergan 35w gan charger kit': 'https://cdn-img.oraimo.com/BD/2025/11/25/oraimo-OCE-5351U-1.jpg',
    'powergan 45w gan fast wall charger': 'https://ke.jumia.is/cms/external/pet/OR019EA6HXVXWNAFAMZ/e0f54b417ff9e00ab01f687191e791b9.jpg',
    'magpower 15 10000mah wireless power bank': 'https://be.oraimo.com/cdn/shop/files/magpower-15-opb-7102w-1.webp?v=1748253486&width=600',
    'hypergan 65w gan charger kit with 100w cable': 'https://cdn-img.oraimo.com/fit-in/600x600/NG/product/2024/08/14/OCW-7652U.png',
    'powernova l11': 'https://www.techdenbd.com/backend/img/product/oraimo-powernova-l11-10000mah-22-5w-power-bank-opb-7103c-20260226-699ff073bc502.jpg',
    'traveler 15': 'https://ug.jumia.is/cms/external/pet/OR212EA3HK4AVNAFAMZ/e671969499ec09c1e4449fc89e82c2bb.jpg',
    'type c 3a fast charging cable': 'https://cdn.youcan.shop/stores/b327a01623c22917cd8de22d24301f03/products/rzSoWl8Nw00rCMhB8UikNqFreRHmepi4Xr0378Ft.webp',
    'lightning 2a cable': 'https://almiria.co.ke/media/products/2023/11/OCD-L53.jpg',
    'powercube 10w': 'https://cdn-img.oraimo.com/fit-in/600x600/KE/product/2024/11/20/OCW-1111U-M53.png'
  },
  Oppo: {
    '33w supervooc charger': 'https://www.bscom.cz/images/0/082d1fcae77407c9/2/oppo-nabijecka-vcb3haeh-3a-33w-usb3-0-white-eu.jpg?hash=488245943',
    '65w supervooc charger': 'https://down-my.img.susercontent.com/file/my-11134207-7rase-ma12mub11ecl8c',
    '80w supervooc charger': 'https://cdn.grupoelcorteingles.es/SGFM/dctm/MEDIA03/202408/28/00189050605206____3__1200x1200.jpg?height=1200&impolicy=Resize&width=1200'
  },
  Romoss: {
    '30000mah': 'https://www.firstshop.co.za/cdn/shop/files/pmt30-192-2133h-power-adapters-inverters-59657771909487.jpg?v=1737600765&width=1200',
    '20000mah': 'https://cdn.comfy.ua/media/catalog/product/cache/5/image/600x/9df78eab33525d08d6e5fb8d27136e95/4/0/4032138112.webp.jpg'
  },
  Samsung: {
    '25w car charger': 'https://i.ebayimg.com/images/g/XyYAAOSw8pZkRi1C/s-l400.jpg',
    'evo plus microsd card 64gb': 'https://media.binglee.com.au/cdn-cgi/image/fit%3Dscale-down%2Cf%3Dauto%2Cw%3D1079/8/9/5/7/8957d909675d76bb3448e5a73bba2b2ef30abb09_Samsung_MB_MC64SA_APC_Memory_Cards___Readers_Hero_1.jpg',
    'evo plus microsd card 128gb': 'https://images.samsung.com/kdp/goods/2026/03/30/b024e0ad-9bec-4e8e-a508-f354fc20b0b8.png',
    'evo plus microsd card 256gb': 'https://cdn.mwave.com.au/images/400/samsung_256gb_evo_plus_microsdxc_v30_a2_u3_memory_card_160mbs_ac91628_6550.jpg',
    '10000mah 25w': 'https://www.megatone.net/images/Articulos/zoom2x/99/MKT1943MTP-2.jpg',
    'portable ssd t7': 'https://media.ldlc.com/r1600/ld/products/00/05/65/57/LD0005655730_2_0005655840.jpg',
    'original usb c cable 1m': 'https://img.pchome.com.tw/cs/items/DYBA67A900GCERU/l000001_1727420397.jpg',
    'watch charger': 'https://multimedia.bbycastatic.ca/multimedia/products/1500x1500/184/18479/18479028.jpg',
    '15w wireless charger pad': 'https://cdn.talaco.net/talaco/assets/images/2022/08/31104446/levant-ep-p2400-ep-p2400tbegww-531924216.jpg',
    'wireless charger duo': 'https://springkart.in/cdn/shop/files/samsung-wireless-charger-dual-usb-port-view.webp?v=1744622460&width=1445',
    '15w adaptive fast charger': 'https://cdn.manomano.com/pim-media/images/medium/9ef9279c0b7d4b1b5755e47d911cdb1bd6385972.jpg'
  },
  Tecno: {
    '18w fast charger': 'https://ph-live-01.slatic.net/p/b673f3e5ba09fd93fd0c743b1f986eb3.jpg',
    '45w fast charger': 'https://down-ph.img.susercontent.com/file/cn-11134207-7ras8-maxu7ra3h9649d',
    '70w ultra fast charger': 'https://img.drz.lazcdn.com/static/pk/p/9ca5c8535916b50d1039d30367816517.jpg_960x960q80.jpg_.webp',
    '33w fast charger': 'https://site.glotelho.cm/media/catalog/product/cache/3d5322e2293df1ca8e64a115bdb04917/c/h/chargeur_rapide_-_tecno_u330teb_c11.jpg'
  },
  Infinix: {
    '18w fast charger': 'https://infinixmobiles.in/cdn/shop/files/6_320189b6-397d-43c7-930c-ef0d391cd3ff.webp?v=1767591723&width=2000',
    '33w fast charger': 'https://pk.xpark.com/media/catalog/product/cache/cc4974be1c303eaafb326ed210fe8c88/w/h/whatsapp_image_2025-04-28_at_16.26.07_3__1.jpeg',
    '45w fast charger': 'https://pk.xpark.com/media/catalog/product/cache/cc4974be1c303eaafb326ed210fe8c88/w/h/whatsapp_image_2025-04-28_at_16.26.07_1.jpeg'
  },
  itel: {
    '18w fast charger': 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7/c/h/chargeur_-_itel_icw_182ec_-_18_watts_-_avec_cordon_usb_vers_type-c_9__1.jpg',
    '10w charger': 'https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/93/MTA-155622126/itel_itel_10w_kepala_charger_kabel_type-c_fast_charging_icw-102ec_adapter_full03_tc5ggcrf.jpg'
  },
  Xiaomi: {
    '10000mah 22 5w': 'https://laptopmarket.az/image/cache/catalog/Xiaomi-Power-Bank-3-10000mAh-22-5W-PB100DZM-QC3-0-PD-Type-C-Two-way-Fast01-1000x1000.jpg',
    '33w fast charger': 'https://xiaomistoreph.com/cdn/shop/files/Xiaomi_33WChargingComboType-AEU_WBG_2_1198x1198.jpg?v=1749552534',
    '30000mah 50w power bank': 'https://down-my.img.susercontent.com/file/my-11134207-7rasm-m8k8mjqlok6s04'
  }
};

const AUDIO_PRODUCT_IMAGES = {
  Apple: {
    'airpods 2nd gen': 'https://content.macstore.mx/img/sku/accapp701_FZ.jpg',
    'airpods 3rd gen': 'https://cdn.shopify.com/s/files/1/0525/9290/2303/products/MME73_1600x.jpg?v=1635329076',
    'airpods 4 with anc': 'https://app-area.riointernational.com.bd/productImages/ZCynf1734524717.png',
    'airpods pro 2nd gen': 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MTJV3?wid=1000&hei=1000&fmt=jpeg&qlt=90&.v=1694014871985',
    'airpods max': 'https://i.ebayimg.com/images/g/bNcAAeSwS~5pjivm/s-l1200.png'
  },
  Samsung: {
    'buds fe': 'https://resized-images.tiendamia.com/TMWIDTHxTMHEIGHT/marketplace_manager_service/production/product_362d2da2_mirakl_image_1_large.jpg',
    'buds2': 'https://hotline.ua/img/tx/292/2923508675.jpg',
    'buds2 pro': 'https://connecteddevices.co.za/cdn/shop/products/LD0005969904_700x700.jpg?v=1669115141',
    'buds3 pro': 'https://service.pcconnection.com/images/inhouse/9839014E-0543-4CF6-9189-F32E52FE57EE.jpg?downsize=800%3A%2A&interpolation=lanczos-none',
  },
  JBL: {
    'tune buds': 'https://www.jbl.com.au/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw14ea1478/01.JBL_Tune%20Buds_Product%20Image_Hero_Black.png',
    'charge 5': 'https://media.guitarcenter.com/is/image/MMGS7/L86965000001000-00-2000x2000.jpg',
    'flip 6': 'https://in.jbl.com/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw08652a69/3_JBL_FLIP6_FRONT_BLACK_29509_x2.png?sh=1605&sw=1605',
    'xtreme 3': 'https://www.kjell.com/globalassets/productimages/917218_24814_01.jpg?format=jpg&h=960&mode=pad&w=960',
    'partybox 310': 'https://kr.jbl.com/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw50976b6f/JBL_PartyBox_310_Hero_0176_x3.png',
    'partybox 710': 'https://www.germanos.gr/images/type6/20408693/20408693_BluetoothJBLPartyBox710_medium_1.png',
    'tour one': 'https://www.jbl.se/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw7a69268f/JBL_TOUR_ONE_BLK_Hero.png?sh=680&sw=680'
  },
  Sony: {
    'wf 1000xm5': 'https://www.istudio.store/cdn/shop/files/SonyWF-1000XM5-Black._001.jpg?v=1733912717&width=823',
    'wh 1000xm4': 'https://www.buyitdirect.ie/Images/WH1000XM4B.CE7_1_12455218_Supersize.jpg?v=15',
    'wh 1000xm5': 'https://pcdiga-prod.eu.saleor.cloud/media/thumbnails/products/P044643_4402f3bd_thumbnail_1024.jpg',
  },
  Anker: {
    'soundcore motion': 'https://i5.walmartimages.com/asr/3b545d73-4892-44bc-910c-e89360643bce.646eab804f27aa3cf48fad6dfd5aa554.jpeg',
    'soundcore boom 2': 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/811ff2bd-b522-46c7-9574-7cdabb9aadf0.png%3BmaxHeight%3D1920%3BmaxWidth%3D900?format=webp',
  }
};

// Verified model-specific laptop photos. Unmatched laptop models deliberately
// keep the existing placeholder rather than inheriting a generic brand image.
const LAPTOP_PRODUCT_IMAGES = {
  Acer: {
    'aspire 5': 'https://fujiokadistribuidor.vteximg.com.br/arquivos/ids/418178',
    'nitro 5': 'https://nvs.tn-cdn.net/2023/09/acer-nitro-5-tiger-2022-an515-58-50d2.jpg',
    'swift go': 'https://hnau.imgix.net/media/catalog/product/a/c/acer-swift-go-14-sfg14-71-sfg14-71t-with-fingerprint-with-backlit-wallpaper-win11-pure-silver-02.jpg',
    'predator helios neo 16': 'https://laptopmarket.az/image/cache/catalog/NOUTBUKLAR/ACER/NH.QRFER.001/Acer%20Predator%20Helios%20Neo%2016%20PHN16-72-94N9%20NH.QRFER.001-baki-550x550.jpg'
  },
  Apple: {
    'macbook air m1': 'https://basselectronics.ca/cdn/shop/products/MGN63LL_1200x.jpg?v=1637980344',
    'macbook air m2': 'https://www.apple.com/newsroom/images/product/mac/standard/Apple-WWDC22-MacBook-Air-hero-220606_big.jpg.large_2x.jpg',
    'macbook air m3': 'https://www.sathya.store/img/product/JunC8uNKpvguyZnZ.png',
    'macbook air m4': 'https://sidewalk-pro.s3-us-west-2.amazonaws.com/images/0448267b-711d-40e9-b002-09717666838f',
    'macbook pro 16 inch m4 max': 'https://media-cdn.bnn.in.th/443912/MacBook_Pro_16-inch_M4_Pro_or_Max_chip_Space_Black_1.jpg',
    'macbook pro m1 pro': 'https://buytec.it/cdn/shop/products/apple-apple-macbook-pro-16-m1-max-10-cpu-32-gpu-64gb-1tb-2021-b-7155403-b2-39534899986672_2048x2048.jpg?v=1676307721'
  },
  Asus: {
    'zenbook 14 oled': 'https://press.asus.com/assets/w_1024%2Ch_1024/81924e9b-0644-4e0f-85eb-c5e748f84180/ASUS%20Zenbook%2014%20OLED_UX3405MA_Product%20photo_3S_Foggy%20Silver_03.PNG',
    'rog strix g16': 'https://in.store.asus.com/media/catalog/product/g/6/g614ji-bg711ws_1_.jpg',
    'vivobook 15 oled': 'https://www.cdrmarket.cz/imgcache/6/8/pi54-185-m1505-oled249w-Vivobook-15-OLED-X1505V-M1505Y-noftp-1_-1_-1_236320.jpg',
    'tuf gaming f17': 'https://i5.walmartimages.com/seo/TUF-Gaming-F17-17-3-Full-HD-Gaming-Laptop-Intel-Core-i7-i7-13620H-NVIDIA-GeForce-RTX-4060-8-GB-1TB-SSD-Windows-11-Home-FX707VV-RB74_0766ce11-bc10-4e50-b5a1-393339b235c7.438f61f598bbbf730c3185f11a83e80c.jpeg',
    'rog zephyrus duo': 'https://f00.esfr.pl/foto/4/139005234201/37923363e959a544b29b87b9b4b1fd09/asus-laptop-gx650-16-r9-64gb-4tb-4090-w11p%2C139005234201_5.webp'
  },
  Dell: {
    'latitude 5400': 'https://pro-jex.de/media/image/product/14521/lg/dell-latitude-5400.png',
    'latitude 5420': 'https://cdn.idealo.com/folder/Product/201733/3/201733394/s2_produktbild_max/dell-latitude-5420-767n6.jpg',
    'latitude 7420': 'https://www.cto-technology.com/cdn/shop/files/7420bk-1.jpg?v=1757362979',
    'latitude 7430': 'https://www.laptopsdirect.co.uk/Images/MR02Y_1_12430730_Supersize.jpg?v=5',
    'alienware x16': 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6560/6560994cv1d.jpg',
    'xps 13 plus': 'https://benson.ph/cdn/shop/products/xs9320t-cnb-00005ff090-sl.jpg?v=1674269600',
    'alienware m15 r4': 'https://www.notebookcheck.net/fileadmin/Notebooks/Alienware/m15_R4/Alienware_m15_R4_4.jpg',
    'latitude 5440': 'https://i.dell.com/is/image/DellContent/content/dam/images/products/laptops-and-2-in-1s/latitude/14-5440-non-touch/la5440nt-rgb-cnb-00000ff090-gy.psd?fmt=jpg&hei=2629&wid=4210',
    // Latitude 7430 intentionally omitted until a verified laptop photo is sourced
    'precision 5560': 'https://data.gigacomputer.cz/Dell/Precision%205560/55601.jpg',
    'precision 5570': 'https://metrocs.co.uk/cdn/shop/files/99549580_1397707190_1024x1024%402x.jpg?v=1719488311',
    'vostro 3530': 'https://teknoraks.com.tr/cdn/shop/files/dell-vostro-3530-n1601pvnb3530u-i7-1355u-15-6-fullhd-freedos-tasinabilir-bilgisayar-318962.jpg?v=1724307540&width=1445',
    'precision 3520': 'https://cdn.cs.1worldsync.com/c3/00/c3006d91-368e-41d5-a960-457b741297b3.jpg'
  },
  HP: {
    'elitebook 840 g5': 'https://www.laptopsdirect.co.uk/Images/3JX27EA_1_supersize.jpg?v=2',
    'elitebook 840 g7': 'https://img.pccomponentes.com/articles/1086/10861483/1979-hp-elitebook-840-g7-intel-core-i7-i7-10610u-16gb-512gb-ssd-14-9e897208-814b-46f9-8ff1-2e377756c956.jpg',
    'elitebook 840 g9': 'https://www.mediaexpert.pl/media/cache/resolve/gallery/images/38/3836986/Laptop-HP-EliteBook-840-G9-1.jpg',
    'elitebook 840 g10': 'https://coremarketcomputers.ae/cdn/shop/files/819F9EA.png?v=1760610377',
    'omen 16': 'https://cdn.leroymerlin.com.br/products/hp_omen_16_%C2%B7_intel_12a_geracao_i7_12700h_rtx_3070_tela_16_fh_1570835109_9e8c_600x600.jpg',
    'probook 450 g9': 'https://cdn.ratake.com/md5_28728277bc76860048d5f28789cc48b2.jpg',
    'victus 15': 'https://www.compuzone.com.ec/images/thumbs/0045428_laptop-hp-victus-15-fb3012la-156-full-hd-amd-ryzen-5-8645hs-8gbram-rtx-3060-6gb-512gb-ssd-gris-oscur.png'
  },
  Lenovo: {
    'thinkpad t480': 'https://images-cdn.ubuy.co.in/63513a37f69e5e1e8f6a69b4-used-lenovo-thinkpad-t480-14-hd.jpg',
    'thinkpad t14 gen 3': 'https://mac24h.vn/images/detailed/90/T14_GEN_3_Mac24h_yn2j-b7_vhp8-j4.jpg',
    'thinkpad x1 carbon gen 9': 'https://i.ebayimg.com/images/g/mZIAAOSwbIZjJiAm/s-l1200.jpg',
    'legion 5': 'https://defis.ua/image/cache/catalog/2/21/21383-500x500.jpg',
    'legion pro 7': 'https://notebookspec.com/storage/notebook/13392-1.png',
    'yoga 9i': 'https://p4-ofp.static.pub/fes/cms/2024/02/08/js9ayj9ns3czgqz8c13sx9nwa3tb8q408836.png'
  },
  Samsung: {
    'galaxy book4 pro': 'https://img.pccomponentes.com/articles/1081/10815456/1942-samsung-galaxy-book4-pro-14-np940xgk-kg1es-intel-evo-core-ultra-5-125h-16gb-512gb-ssd-14-tactil.jpg'
  },
  Hp: {
    'probook 440 g7': 'https://rondamo.co.ke/photok/669364.png',
    'zbook fury g9': 'https://cl-media.hptiendaenlinea.com/catalog/product/cache/74c1057f7991b4edb2bc7bdaa94de933/6/Y/6Y3E6LA-1_T1690304354.png',
    'zbook 15 g5': 'https://www.untech.co.uk/wp-content/uploads/2023/03/HP-ZBook-15-G5.jpg',
    'chromebook 14': 'https://laptopmedia.com/wp-content/uploads/2020/05/3-2-e1590653701248.jpg',
    'pavilion 14': 'https://images.hindustantimes.com/tech/img/2021/12/06/1600x900/hp_pavilion_14_1638785813531_1638785813685.jpg',
    'pavilion 15': 'https://laptopmedia.com/wp-content/uploads/2022/01/5-1-e1642680226284.jpg',
    'pavilion plus 14': 'https://www.notebookcheck.net/fileadmin/Notebooks/HP/Pavilion_Plus_14_2023/HP_Pavilion_Plus_14_2023_4.jpg'
  },
  Huawei: {
    'matebook x pro': 'https://img01.huaweifile.com/sg/ms/ae/pms/uomcdn/AE_HW_B2C/pms/202605/gbom/6942103127069/800_800_ED7DF3A65916A3E6EAE39B7C21408515mp.png'
  },
  Lg: {
    'gram 17': 'https://cdn.cs.1worldsync.com/df/ea/dfea9965-a91d-4211-9ad8-ddced7976865.jpg'
  },
  Msi: {
    'katana gf66': 'https://cdn.inet.se/product/688x386/1966381_0.jpg',
    'raider ge78': 'https://storage-asset.msi.com/global/picture/image/feature/nb/GE/Raider-GE78-HX-13V/kv-pd.png'
  },
  Razer: {
    'blade 18': 'https://laptopsking.com/cdn/shop/files/RAZERBLADE18GAMINGRZ09_1_fb04d875-8e6e-49d7-848b-1438b0d31cc9.jpg?v=1693300451&width=1946'
  },
  Microsoft: {
    'surface laptop 5': 'https://media.ldlc.com/r1600/ld/products/00/05/99/42/LD0005994261_0005994299_0005994321.jpg',
    'surface laptop 7': 'https://content.etilize.com/1300/1083839868.jpg',
    'surface pro 9': 'https://media-cdn.bnn.in.th/251020/Microsoft-Surface-Pro9-i5-8-256-Thai-Sapphire-QEZ-00051-2-square_medium.jpg',
    'surface pro 11': 'https://www.pc-canada.com/dd2/img/item/A-1500x1500/8747295-2.jpg',
    'surface laptop studio 2': 'https://www.notebookcheck.info/uploads/tx_nbc2/surface_laptop_studio_2.jpg',
    'surface book 3': 'https://www.evetech.co.za/repository/ProductImages/microsoft-surface-book-3-1350x900.jpg'
  }
};

function laptopFallbackImage(product) {
  const condition = String(product && product.condition || '').trim().toLowerCase();
  if (!product || normalizedCategory(product) !== 'laptop' ||
      !['brand new', 'uk used'].includes(condition)) return null;
  const map = brandMapFor(LAPTOP_PRODUCT_IMAGES, product.brand);
  return map ? mappedImage(map, product.model, product.brand) : null;
}

function normalizedOtherModel(model, brand) {
  let value = String(model || '').toLowerCase().replace(/\+/g, ' plus ').replace(/[^a-z0-9]+/g, ' ');
  const brandPrefix = String(brand || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  if (brandPrefix) value = value.replace(new RegExp('^' + brandPrefix + ' '), '');
  value = value.replace(/^(google pixel|pixel|galaxy |apple watch )/, '');
  return value
    .replace(/\b(5g|4g|lte)\b/g, ' ')
    .replace(/\b(32|64|128|256|512|1024)\s?gb\b/g, ' ')
    .replace(/\b(2|3|4|6|8|12|16)\s?gb\s?ram\b/g, ' ')
    .replace(/\s+/g, ' ').trim();
}
function brandMapFor(collection, brand) {
  const wanted = String(brand || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '');
  const key = Object.keys(collection || {}).find(name =>
    name.toLowerCase().replace(/[^a-z0-9]+/g, '') === wanted
  );
  return key ? collection[key] : null;
}
function normalizedCategory(product) {
  return String(product && product.category || '').trim().toLowerCase()
    .replace(/s$/, '').replace(/\s+/g, ' ');
}
function mappedImage(map, model, brand, storage) {
  let normalized = normalizedOtherModel(model, brand);
  const capacity = String(storage || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  if (capacity && !normalized.includes(capacity)) normalized = (normalized + ' ' + capacity).trim();
  const keys = Object.keys(map || {}).sort((a,b) => b.length-a.length);
  const match = keys.find(key => normalized === key || normalized.startsWith(key + ' '));
  return match ? optimizedProductImageUrl(map[match]) : null;
}
function mappedPhoneImageExact(map, model, brand) {
  const normalized = normalizedOtherModel(model, brand);
  const source = map && map[normalized];
  return source ? ((model === 'iphone 18 pro' || model === 'iphone 18 pro max') ? source : optimizedProductImageUrl(source)) : null;
}
function otherBrandFallbackImage(product) {
  const brand = String(product && product.brand || '').trim();
  const condition = String(product && product.condition || '').trim().toLowerCase();
  if (!product || !['brand new','uk used'].includes(condition)) return null;
  const map = brandMapFor(OTHER_PHONE_IMAGES, brand);
  return map ? mappedPhoneImageExact(map, product.model, brand) : null;
}
function otherDeviceFallbackImage(product) {
  const category = normalizedCategory(product);
  if (!product || !['tablet','smartwatch'].includes(category)) return null;
  const map = brandMapFor(OTHER_DEVICE_IMAGES, product.brand);
  return map ? mappedImage(map, product.model, product.brand) : null;
}

function tvFallbackImage(product) {
  const condition = String(product && product.condition || '').trim().toLowerCase();
  if (!product || normalizedCategory(product) !== 'tv' ||
      !['brand new', 'uk used'].includes(condition)) return null;
  const map = brandMapFor(TV_PRODUCT_IMAGES, product.brand);
  if (!map) return null;
  const model = normalizedOtherModel(product.model, product.brand);
  const key = Object.keys(map).sort((a,b) => b.length-a.length).find(k => model.includes(k));
  return key ? optimizedProductImageUrl(map[key]) : null;
}

function accessoryFallbackImage(product) {
  const condition = String(product && product.condition || '').trim().toLowerCase();
  if (!product || normalizedCategory(product) !== 'accessory' ||
      !['brand new', 'uk used'].includes(condition)) return null;
  const map = brandMapFor(ACCESSORY_PRODUCT_IMAGES, product.brand);
  return map ? mappedImage(map, product.model, product.brand, product.storage) : null;
}

function audioFallbackImage(product) {
  const condition = String(product && product.condition || '').trim().toLowerCase();
  if (!product || normalizedCategory(product) !== 'audio' ||
      !['brand new', 'uk used'].includes(condition)) return null;
  const map = brandMapFor(AUDIO_PRODUCT_IMAGES, product.brand);
  if (!map) return null;
  return mappedImage(map, product.model, product.brand);
}

function samsungModelKey(model) {
  return String(model || '')
    .toLowerCase()
    .replace(/\+/g, ' plus ')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/^(samsung )?(galaxy )?/, '')
    .replace(/\b(64|128|256|512|1024)\s?gb\b/g, ' ')
    .replace(/\b(4|6|8|12|16)\s?gb\s?ram\b/g, ' ')
    .replace(/\b(4|6|8|12|16)\s?gb\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function samsungFallbackImage(product) {
  const condition = String(product && product.condition || '').trim().toLowerCase();
  if (!product || String(product.brand || '').trim().toLowerCase() !== 'samsung' ||
      !['brand new', 'uk used'].includes(condition)) return null;
  if (product.category && !['phone','smartphone','mobile'].includes(normalizedCategory(product))) return null;
  const model = samsungModelKey(product.model);
  const source = SAMSUNG_PRODUCT_IMAGES[model];
  return source ? optimizedProductImageUrl(source) : null;
}

function optimizedProductImageUrl(source) {
  // Keep local assets and already-optimized URLs untouched. Remote catalogue
  // images are resized and converted to WebP to reduce mobile image weight.
  const remote = String(source || '');
  if (!remote.startsWith('http://') && !remote.startsWith('https://')) return source;
  if (remote.includes('images.weserv.nl')) return source;
  return 'https://images.weserv.nl/?url=' + encodeURIComponent(source) +
    '&w=640&h=640&fit=contain&output=webp&q=80';
}

function productImage(product) {
  // Keep admin-uploaded images as the source of truth; optimize delivery only.
  if (product && product.image_url) return optimizedProductImageUrl(product.image_url);
  const condition = String(product && product.condition || '').trim().toLowerCase();
  if (!product || !['brand new', 'uk used'].includes(condition)) return null;
  const brand = String(product.brand || '').trim().toLowerCase();
  const tvImage = tvFallbackImage(product);
  if (tvImage) return tvImage;
  const accessoryImage = accessoryFallbackImage(product);
  if (accessoryImage) return accessoryImage;
  const audioImage = audioFallbackImage(product);
  if (audioImage) return audioImage;
  const laptopImage = laptopFallbackImage(product);
  if (laptopImage) return laptopImage;
  if (brand === 'samsung') {
    const samsungPhone = samsungFallbackImage(product);
    if (samsungPhone) return samsungPhone;
  }
  if (brand === 'apple') {
    const appleDevice = mappedImage(OTHER_DEVICE_IMAGES.Apple, product.model, brand);
    if (appleDevice && ['tablet','smartwatch'].includes(normalizedCategory(product))) return appleDevice;
  }
  const otherPhone = otherBrandFallbackImage(product);
  if (otherPhone) return otherPhone;
  const otherDevice = otherDeviceFallbackImage(product);
  if (otherDevice) return otherDevice;
  if (brand !== 'apple') return null;

  const model = String(product.model || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+(64|128|256|512)\s?gb.*$/i, '')
    .trim();

  // Match the longest model name first so Pro Max/Pro, Plus and mini
  // variants can never inherit the image for a shorter base model.
  const source = SEO_PRODUCT_IMAGES[model];
  return source ? optimizedProductImageUrl(source) : null;
}

function productImageAlt(product) {
  const brand = String(product.brand || '').trim();
  const model = String(product.model || '').trim();
  const productName = brand && model.toLowerCase().startsWith(brand.toLowerCase())
    ? model
    : [brand, model].filter(Boolean).join(' ');
  const category = String(product.category || 'product').trim().toLowerCase();
  return `${productName || 'Product'} ${category} product photo at Essimu Uganda, Kampala, Uganda`;
}

function specsLine(product) {
  const parts = [];
  if (product.storage) parts.push(product.storage);
  if (product.ram) parts.push(product.ram + ' RAM');
  if (product.colour) parts.push(product.colour);
  if (product.specs) parts.push(product.specs);
  return parts.join(' · ');
}

const WA_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`;

// Product name, linked to its own page when it has one (crawlable link).
function productLink(row) {
  const catalogue = window.EssimuCatalogue;
  const product = catalogue && catalogue.toProduct(row);
  if (!product || !catalogue.hasOwnPage(product)) return row.model;
  return `<a href="${catalogue.productPath(product)}" style="color:inherit">${row.model}</a>`;
}

// Renders one product's card HTML. image_url falls back to an
// emoji placeholder until real product photos are sourced.
function renderProductCard(product, index = 99) {
  const badgeClass = product.condition === 'Brand New' ? 'badge-new' : 'badge-used';
  const priorityImage = index < 2;
  const imageLoading = priorityImage ? 'eager' : 'lazy';
  const imagePriority = priorityImage ? 'high' : 'auto';
  const emoji = CATEGORY_EMOJI[product.category] || BRAND_EMOJI[product.brand] || '📦';
  const imageSrc = productImage(product);
  const imageHtml = imageSrc
    ? `<button class="prod-image-open" type="button" data-product-preview="${product.id}" aria-label="View ${product.brand} ${product.model} details"><img src="${imageSrc}" alt="${productImageAlt(product)}" title="Tap to view product details" loading="${imageLoading}" fetchpriority="${imagePriority}" decoding="async" width="640" height="640" sizes="(max-width: 560px) 50vw, (max-width: 900px) 33vw, 25vw"></button>`
    : `<button class="prod-image-open prod-image-placeholder-open" type="button" data-product-preview="${product.id}" aria-label="View ${product.brand} ${product.model} details"><span class="prod-img-placeholder">${emoji}</span></button>`;
  const outOfStock = product.stock === 0;
  // Stable per-product anchor id, e.g. id="product-10088". This is what makes
  // /samsung.html#product-10088 a genuinely unique, deep-linkable URL for this
  // one specific product instead of every product on the page sharing an
  // identical, indistinguishable page URL.
  const anchorId = (product.id !== undefined && product.id !== null) ? ` id="product-${product.id}"` : '';

  return `
    <div class="prod-card"${anchorId}>
      <span class="prod-card-badge ${badgeClass}">${product.condition}${outOfStock ? ' · Sold Out' : ''}</span>
      <div class="prod-img-wrap">${imageHtml}<span class="prod-image-hint">Tap to view</span></div>
      <div class="prod-body">
        <div class="prod-series">${product.brand}</div>
        <div class="prod-name">${productLink(product)}</div>
        <div class="prod-specs">${specsLine(product)}</div>
        <div class="prod-price">${fmtPriceRange(product)}</div>
        <a class="prod-btn-wa" target="_blank" href="${buildWhatsAppLink(product)}" ${outOfStock ? 'style="opacity:.5;pointer-events:none;"' : ''}>
          ${WA_SVG}
          ${outOfStock ? 'Sold Out' : 'Ask on WhatsApp'}
        </a>
      </div>
    </div>
  `;
}

// If the page was opened with a #product-<id> fragment (exactly what the
// structured data below now points to for every eligible product), scroll
// that specific card into view and draw the eye to it briefly. Pure visual
// aid — does nothing if there's no matching hash, never throws if the id
// doesn't exist (e.g. a stale/shared link to a product that was removed).
function highlightProductFromHash() {
  const hash = location.hash;
  if (!hash || !hash.startsWith('#product-')) return;
  const el = document.getElementById(hash.slice(1));
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  const prevTransition = el.style.transition;
  const prevShadow = el.style.boxShadow;
  el.style.transition = 'box-shadow .3s ease';
  el.style.boxShadow = '0 0 0 3px #3b82f6, 0 8px 24px rgba(59,130,246,.35)';
  setTimeout(() => {
    el.style.boxShadow = prevShadow;
    setTimeout(() => { el.style.transition = prevTransition; }, 320);
  }, 2400);
}

// Quick product preview shared by all category/listing pages. The image itself
// opens the same kind of product summary used on the homepage; tapping its
// image again opens a full-screen image viewer.
function escapePreview(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

function ensureProductPreview() {
  if (document.getElementById('essimu-product-preview')) return;
  const style = document.createElement('style');
  style.id = 'essimu-product-preview-styles';
  style.textContent = `
    .prod-image-open{display:flex;align-items:center;justify-content:center;width:100%;height:100%;min-height:150px;padding:0;border:0;background:transparent;cursor:pointer}
    .prod-image-open img{display:block;width:100%;height:100%;object-fit:contain;transition:transform .18s ease}
    .prod-image-open:focus-visible{outline:3px solid var(--blue,#4388ed);outline-offset:3px}
    .prod-img-wrap{position:relative}
    .prod-image-hint{position:absolute;right:8px;bottom:8px;padding:5px 8px;border-radius:20px;background:rgba(0,0,0,.68);color:#fff;font-size:.65rem;font-weight:700;pointer-events:none}
    .prod-image-open:hover img{transform:scale(1.025)}
    .essimu-preview-backdrop{position:fixed;inset:0;z-index:9998;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.78)}
    .essimu-preview-backdrop.is-open{display:flex}
    .essimu-preview-card{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);width:min(900px,96vw);max-height:90vh;overflow:auto;background:var(--bg2,#f7f7fa);color:var(--text,#171717);border:1px solid var(--border2,#ddd);border-radius:20px;box-shadow:0 24px 80px rgba(0,0,0,.35)}
    .essimu-preview-visual{min-height:360px;display:flex;align-items:center;justify-content:center;padding:22px;background:var(--bg3,#eee);cursor:zoom-in}
    .essimu-preview-visual img{width:100%;height:100%;max-height:520px;object-fit:contain}
    .essimu-preview-info{padding:30px 26px;overflow:auto}
    .essimu-preview-brand{font-size:.68rem;letter-spacing:2px;font-weight:800;color:var(--blue,#4388ed);text-transform:uppercase}
    .essimu-preview-title{font-size:1.5rem;line-height:1.2;margin:8px 0 12px}
    .essimu-preview-price{font-size:1.8rem;font-weight:850;color:var(--blue,#4388ed);margin:10px 0}
    .essimu-preview-condition{display:inline-block;padding:5px 9px;border-radius:30px;background:var(--surface,#eee);font-size:.75rem;font-weight:700}
    .essimu-preview-specs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:16px 0}
    .essimu-preview-spec{padding:10px;border:1px solid var(--border,#ddd);border-radius:9px;background:var(--surface,#fff);min-width:0}
    .essimu-preview-label{font-size:.6rem;letter-spacing:1px;text-transform:uppercase;color:var(--text3,#777);font-weight:800}
    .essimu-preview-value{font-size:.82rem;font-weight:650;overflow-wrap:anywhere;margin-top:3px}
    .essimu-feedback{margin:18px 0 16px;padding:14px;border:1px solid var(--border2,#ddd);border-radius:12px;background:var(--surface,#fff)}
    .essimu-feedback-heading{font-weight:800;margin-bottom:4px}
    .essimu-feedback-summary{font-size:.78rem;color:var(--text3,#777);margin-bottom:10px}
    .essimu-feedback-stars{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}
    .essimu-feedback-star{border:0;background:transparent;color:#b7b7bf;font-size:1.8rem;line-height:1;padding:2px;cursor:pointer}
    .essimu-feedback-star.is-selected{color:#e5a000}
    .essimu-feedback-star:focus-visible{outline:2px solid var(--blue,#4388ed);border-radius:5px}
    .essimu-feedback-label{font-size:.8rem;font-weight:750;min-height:1.2em}
    .essimu-feedback input,.essimu-feedback textarea{display:block;width:100%;margin-top:9px;padding:10px;border:1px solid var(--border2,#ccc);border-radius:8px;background:var(--bg2,#fff);color:inherit;font:inherit;font-size:.85rem}
    .essimu-feedback textarea{min-height:68px;resize:vertical}
    .essimu-feedback-submit{width:100%;margin-top:10px;padding:11px;border:0;border-radius:8px;background:var(--blue,#3478e5);color:white;font-weight:800}
    .essimu-feedback-note,.essimu-feedback-status{font-size:.72rem;color:var(--text3,#777);margin-top:8px}
    .essimu-feedback-status{font-weight:700}
    .essimu-preview-actions{display:grid;gap:9px}
    .essimu-preview-actions a{display:block;text-align:center;text-decoration:none;padding:12px;border-radius:9px;font-weight:750}
    .essimu-preview-wa{background:#20c768;color:white}
    .essimu-preview-details{border:1px solid var(--border2,#ccc);color:var(--text,#222)}
    .essimu-preview-close{position:absolute;z-index:2;top:12px;right:12px;width:34px;height:34px;border:1px solid var(--border2,#ccc);border-radius:50%;background:var(--bg2,#fff);color:var(--text,#222);font-size:20px;cursor:pointer}
    .essimu-image-zoom{position:fixed;inset:0;z-index:10000;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.94);padding:16px}
    .essimu-image-zoom.is-open{display:flex}
    .essimu-image-zoom img{width:100%;height:100%;object-fit:contain}
    .essimu-image-zoom button{position:absolute;top:16px;right:16px;border:1px solid #777;border-radius:30px;background:#222;color:white;padding:9px 14px}
    @media(max-width:650px){.essimu-preview-backdrop{padding:10px}.essimu-preview-card{grid-template-columns:1fr;max-height:92vh;width:min(560px,96vw)}.essimu-preview-visual{min-height:210px;height:30vh;padding:12px}.essimu-preview-visual img{max-height:30vh}.essimu-preview-info{padding:18px}.essimu-preview-title{font-size:1.25rem}.essimu-preview-price{font-size:1.55rem}}
  `;
  document.head.appendChild(style);
  const backdrop = document.createElement('div');
  backdrop.id = 'essimu-product-preview';
  backdrop.className = 'essimu-preview-backdrop';
  backdrop.innerHTML = '<section class="essimu-preview-card" role="dialog" aria-modal="true" aria-label="Product preview"><button class="essimu-preview-close" type="button" aria-label="Close">×</button><button class="essimu-preview-visual" type="button" aria-label="Enlarge product image"><img alt=""></button><div class="essimu-preview-info"><div class="essimu-preview-brand"></div><h2 class="essimu-preview-title"></h2><span class="essimu-preview-condition"></span><div class="essimu-preview-price"></div><div class="essimu-preview-specs"></div><section class="essimu-feedback" aria-label="Rate this product"><div class="essimu-feedback-heading">Rate this product</div><div class="essimu-feedback-summary" data-feedback-summary>Loading customer ratings…</div><div class="essimu-feedback-stars" role="group" aria-label="Choose a rating"><button type="button" class="essimu-feedback-star" data-rating="1" aria-label="1 star">★</button><button type="button" class="essimu-feedback-star" data-rating="2" aria-label="2 stars">★</button><button type="button" class="essimu-feedback-star" data-rating="3" aria-label="3 stars">★</button><button type="button" class="essimu-feedback-star" data-rating="4" aria-label="4 stars">★</button><button type="button" class="essimu-feedback-star" data-rating="5" aria-label="5 stars">★</button></div><div class="essimu-feedback-label" data-feedback-label>Tap a star to rate</div><input type="text" maxlength="80" data-feedback-name placeholder="Your name (optional)"><textarea maxlength="2000" data-feedback-text placeholder="Write a comment (optional)"></textarea><button type="button" class="essimu-feedback-submit" data-feedback-submit>Send rating</button><div class="essimu-feedback-note">You can rate this product even if you have not purchased it. General ratings are not marked as verified purchases.</div><div class="essimu-feedback-status" role="status" data-feedback-status></div></section><div class="essimu-preview-actions"></div></div></section>';
  document.body.appendChild(backdrop);
  const zoom = document.createElement('div');
  zoom.id = 'essimu-product-image-zoom';
  zoom.className = 'essimu-image-zoom';
  zoom.innerHTML = '<button type="button">Close ✕</button><img alt="Enlarged product image">';
  document.body.appendChild(zoom);

  let activeProduct = null;
  function closePreview(){backdrop.classList.remove('is-open');document.body.style.overflow='';}
  function openZoom(){
    const img=zoom.querySelector('img');
    const source=backdrop.querySelector('.essimu-preview-visual img').src;
    if(!source)return;
    img.src=source;img.alt=backdrop.querySelector('.essimu-preview-visual img').alt;
    zoom.classList.add('is-open');
  }
  function openPreview(product){
    activeProduct=product;
    const img=backdrop.querySelector('.essimu-preview-visual img');
    const visual=backdrop.querySelector('.essimu-preview-visual');
    const source=productImage(product);
    img.src=source||'';img.alt=productImageAlt(product);
    visual.style.display=source?'flex':'none';
    backdrop.querySelector('.essimu-preview-brand').textContent=product.brand||'Essimu Uganda';
    backdrop.querySelector('.essimu-preview-title').textContent=[product.brand,product.model].filter(Boolean).join(' ');
    backdrop.querySelector('.essimu-preview-condition').textContent=product.condition||'Condition to be confirmed';
    backdrop.querySelector('.essimu-preview-price').textContent=fmtPriceRange(product);
    const specs=[
      ['Storage',product.storage],['RAM',product.ram],['Colour',product.colour],
      ['Series',product.series],['Details',product.specs],['Availability',Number(product.stock)>0?'In stock':'Out of stock']
    ].filter(x=>x[1]!==null&&x[1]!==undefined&&String(x[1]).trim()!=='');
    backdrop.querySelector('.essimu-preview-specs').innerHTML=specs.map(x=>'<div class="essimu-preview-spec"><div class="essimu-preview-label">'+escapePreview(x[0])+'</div><div class="essimu-preview-value">'+escapePreview(x[1])+'</div></div>').join('');
    const detailsPath=window.EssimuCatalogue&&window.EssimuCatalogue.productPath
      ? window.EssimuCatalogue.productPath({title:[product.brand,product.model].filter(Boolean).join(' '),storage:product.storage||'',cond:product.condition||'',id:product.id})
      : '#product-'+product.id;
    const sold=Number(product.stock)===0;
    const wa=buildWhatsAppLink(product);
    backdrop.querySelector('.essimu-preview-actions').innerHTML=
      '<a class="essimu-preview-wa" href="'+escapePreview(wa)+'" target="_blank" rel="noopener" '+(sold?'aria-disabled="true" style="opacity:.5;pointer-events:none"':'')+'>'+(sold?'Sold Out':'Order on WhatsApp')+'</a>'+
      '<a class="essimu-preview-details" href="'+escapePreview(detailsPath)+'">Full details and photos →</a>';
    backdrop.querySelectorAll('[data-rating]').forEach(b=>{b.classList.remove('is-selected');b.setAttribute('aria-pressed','false');});
    backdrop.dataset.productId=String(product.id);
    backdrop.dataset.selectedRating='';
    backdrop.querySelector('[data-feedback-label]').textContent='Tap a star to rate';
    backdrop.querySelector('[data-feedback-status]').textContent='';
    backdrop.querySelector('[data-feedback-name]').value='';
    backdrop.querySelector('[data-feedback-text]').value='';
    backdrop.querySelector('[data-feedback-submit]').disabled=false;
    backdrop.querySelector('[data-feedback-submit]').textContent='Send rating';
    loadProductFeedback(product.id);
    backdrop.classList.add('is-open');document.body.style.overflow='hidden';
  }
  const ratingLabels={1:'Not for me',2:'Fair',3:'Good',4:'Very good',5:'Loved it'};
  async function loadProductFeedback(productId){
    const summary=backdrop.querySelector('[data-feedback-summary]');
    try{
      const {data,error}=await supabase.from('product_reviews').select('rating').eq('product_id',productId).eq('status','approved').limit(200);
      if(error)throw error;
      if(!data||!data.length){summary.textContent='No ratings yet. Be the first to share your opinion.';return;}
      const avg=data.reduce((sum,r)=>sum+Number(r.rating||0),0)/data.length;
      summary.textContent=avg.toFixed(1)+' / 5 · '+data.length+' approved rating'+(data.length===1?'':'s');
    }catch(error){summary.textContent='Share your rating with Essimu Uganda.';}
  }
  backdrop.addEventListener('click',async event=>{
    const star=event.target.closest('[data-rating]');
    if(star){
      const rating=Number(star.dataset.rating);
      backdrop.dataset.selectedRating=String(rating);
      backdrop.querySelectorAll('[data-rating]').forEach(b=>{
        const selected=Number(b.dataset.rating)<=rating;
        b.classList.toggle('is-selected',selected);
        b.setAttribute('aria-pressed',selected?'true':'false');
      });
      backdrop.querySelector('[data-feedback-label]').textContent=ratingLabels[rating];
      return;
    }
    const submit=event.target.closest('[data-feedback-submit]');
    if(submit){
      const productId=Number(backdrop.dataset.productId);
      const rating=Number(backdrop.dataset.selectedRating);
      const status=backdrop.querySelector('[data-feedback-status]');
      if(!rating){status.textContent='Please choose a star rating first.';return;}
      submit.disabled=true;submit.textContent='Sending…';status.textContent='';
      const {error}=await supabase.rpc('submit_essimu_public_product_feedback',{
        p_product_id:productId,
        p_reviewer_name:backdrop.querySelector('[data-feedback-name]').value.trim(),
        p_rating:rating,
        p_review_text:backdrop.querySelector('[data-feedback-text]').value.trim()
      });
      submit.disabled=false;submit.textContent='Send rating';
      if(error){status.textContent=error.message||'Could not send your rating. Please try again.';return;}
      status.textContent='Thank you! Your rating has been received and will appear after approval.';
      backdrop.querySelectorAll('[data-rating]').forEach(b=>{b.classList.remove('is-selected');b.setAttribute('aria-pressed','false');});
      backdrop.dataset.selectedRating='';
      backdrop.querySelector('[data-feedback-label]').textContent='Tap a star to rate';
      backdrop.querySelector('[data-feedback-name]').value='';
      backdrop.querySelector('[data-feedback-text]').value='';
    }
  });
  backdrop.addEventListener('click',event=>{
    if(event.target===backdrop||event.target.closest('.essimu-preview-close'))closePreview();
    else if(event.target.closest('.essimu-preview-visual'))openZoom();
  });
  zoom.addEventListener('click',event=>{if(event.target===zoom||event.target.tagName==='BUTTON')zoom.classList.remove('is-open');});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'){zoom.classList.remove('is-open');closePreview();}});
  document.addEventListener('click',event=>{
    const trigger=event.target.closest('[data-product-preview]');
    if(!trigger)return;
    const product=(window.__essimuListingProducts||[]).find(p=>String(p.id)===String(trigger.getAttribute('data-product-preview')));
    if(product)openPreview(product);
  });
}

// Renders a full grid into the given container element.
export function renderProductGrid(containerEl, products) {
  if (!containerEl) return;
  if (!products || products.length === 0) {
    containerEl.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--text3,#888);">No products found. Check back soon or ask us on WhatsApp.</div>`;
    return;
  }
  containerEl.innerHTML = products.map((product, index) => renderProductCard(product, index)).join('');
  window.__essimuListingProducts = products;
  ensureProductPreview();
  highlightProductFromHash();
}

// Default promotional discount used by Hot Deals and Wholesale:
// 5% off the normal price, rounded to the nearest UGX 1,000.
// Nothing is saved - prices in the database stay as they are.
const PROMO_DISCOUNT_PERCENT = 5;
function promoPrice(price) {
  return Math.round(Number(price) * (100 - PROMO_DISCOUNT_PERCENT) / 100 / 1000) * 1000;
}

export { PROMO_DISCOUNT_PERCENT, promoPrice, fmtUGX, fmtPriceRange, buildWhatsAppLink, discountPercent, specsLine, BRAND_EMOJI, CATEGORY_EMOJI, highlightProductFromHash };

// ============================================================
// PRODUCT STRUCTURED DATA (Schema.org Product + Offer)
//
// Why this exists: Google Search Console's "Merchant Opportunities"
// check requires Product/Offer structured data before it will treat
// any page as Shopping-tab eligible. This generates it from the
// exact same live Supabase rows already being rendered into cards —
// no separate data source, so it can never drift from what's on
// the page or what the admin dashboard shows.
//
// Deliberately conservative: a product is only included if it has
// ALL of — a real photo (image_url), a real price, and is in stock.
// Google requires `image` on every Product node; inventing a stock
// photo or using the site logo as a placeholder is against Google's
// Merchant policies and would risk a suspension, not just a warning.
// Products still missing real photos are silently skipped rather
// than shipped with a fake image.
// ============================================================
function conditionSchemaUrl(condition) {
  return condition === 'Brand New'
    ? 'https://schema.org/NewCondition'
    : 'https://schema.org/UsedCondition';
}

// Builds the most specific honest URL available for a product:
// - if it has a stable id, point at its own anchor on the category page
//   (e.g. https://essimuuganda.site/samsung.html#product-10088), which
//   highlightProductFromHash() above turns into a real, working, scroll-
//   to-and-highlight deep link — not a fake/unused fragment.
// - otherwise fall back to the plain category page URL.
// This is not the same as a dedicated per-product page (the site doesn't
// have those), but it is a genuinely unique, working, bookmarkable URL
// per product rather than every product on the page sharing one identical
// URL with no way to tell them apart.
function productUrl(product, basePageUrl) {
  const base = basePageUrl.split('#')[0];
  if (product.id !== undefined && product.id !== null) {
    return `${base}#product-${product.id}`;
  }
  return base;
}

function productSchemaName(product) {
  const brand = String(product && product.brand || '').trim();
  const model = String(product && product.model || '').trim();
  if (!brand) return model;
  if (!model) return brand;
  if (brand.toLowerCase() === 'google pixel' && /^pixel\\b/i.test(model)) return 'Google ' + model;
  if (model.toLowerCase().startsWith(brand.toLowerCase() + ' ')) return model;
  return brand + ' ' + model;
}

function productToSchema(product, pageUrl) {
  const url = productUrl(product, pageUrl);
  const node = {
    '@type': 'Product',
    name: productSchemaName(product),
    url,
    image: productImage(product),
    description: specsLine(product) || `${product.brand} ${product.model} (${product.condition}) — available at Essimu Uganda, William Street, Kampala.`,
    brand: { '@type': 'Brand', name: product.brand },
    itemCondition: conditionSchemaUrl(product.condition),
    offers: {
      '@type': 'Offer',
      url,
      priceCurrency: 'UGX',
      price: String(product.price),
      itemCondition: conditionSchemaUrl(product.condition),
      availability: 'https://schema.org/InStock',
      seller: { '@type': 'Organization', name: 'Essimu Uganda' },
    },
  };
  // Deliberately NOT set: gtin/mpn (no real manufacturer identifiers on
  // file — inventing these risks a Merchant Center suspension, not just
  // a warning), aggregateRating/review (no genuine reviews collected),
  // hasMerchantReturnPolicy (the site's real return policy exists as a
  // PDF, not as structured terms I have verified figures for — adding
  // this later once the exact window/conditions are confirmed is a
  // legitimate follow-up, not something to guess at now).
  if (product.id !== undefined && product.id !== null) {
    node.sku = String(product.id);
  }
  return node;
}

// Call once per page, after fetchProducts() resolves, with the same
// array that got rendered into cards. Injects a single <script
// type="application/ld+json"> into <head> — it does not touch the
// existing static Store/BreadcrumbList block already in the page.
// Catalogue pages describe collections of products, not one purchasable product.
// Use ItemList links to the individual product detail URLs so Google does not
// interpret every card on a listing page as a separate merchant listing.
export function injectProductItemListSchema(products, pageUrl) {
  if (!Array.isArray(products) || !products.length) return;

  const page = pageUrl || document.querySelector('link[rel="canonical"]')?.href || location.href;
  const catalogue = globalThis.EssimuCatalogue;
  if (!catalogue || typeof catalogue.toProduct !== 'function' ||
      typeof catalogue.productPath !== 'function' ||
      typeof catalogue.hasOwnPage !== 'function') return;

  const items = products
    .map(row => {
      const product = catalogue.toProduct(row);
      if (!product || !catalogue.hasOwnPage(product)) return null;
      const path = catalogue.productPath(product);
      if (!path) return null;
      return {
        '@type': 'ListItem',
        position: 0,
        url: new URL(path, location.origin).href
      };
    })
    .filter(Boolean);

  if (!items.length) return;
  items.forEach((item, index) => { item.position = index + 1; });

  const existing = document.getElementById('product-schema-jsonld');
  if (existing) existing.remove();

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.id = 'product-schema-jsonld';
  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': page.split('#')[0] + '#catalogue-list',
    url: page.split('#')[0],
    numberOfItems: items.length,
    itemListElement: items
  });
  document.head.appendChild(script);

  return { total: products.length, listed: items.length };
}

export function injectProductSchema(products, pageUrl) {
  if (!Array.isArray(products) || !products.length) return;

  const url = pageUrl || document.querySelector('link[rel="canonical"]')?.href || location.href;

  const eligible = products.filter(p =>
    p && productImage(p) && p.price != null && p.stock !== 0
  );
  if (!eligible.length) return;

  const graph = eligible.map(p => productToSchema(p, url));

  // Guard against double-injection if a page ever calls this twice.
  const existing = document.getElementById('product-schema-jsonld');
  if (existing) existing.remove();

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.id = 'product-schema-jsonld';
  script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  document.head.appendChild(script);

  return { total: products.length, eligible: eligible.length, skipped: products.length - eligible.length };
}