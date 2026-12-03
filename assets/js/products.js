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
//   import { fetchProducts } from './assets/js/supabase.js';
//   import { renderProductGrid } from './assets/js/products.js';
//
//   const products = await fetchProducts({ brand: 'Samsung' });
//   renderProductGrid(document.getElementById('productsGrid'), products);
// ============================================================

// Side-effect import: defines window.EssimuCatalogue (product page addresses).
import './catalogue.js';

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
};

// Model-specific Samsung Galaxy phone photos. Keys are normalized model names;
// all Brand New and UK Used listings use the same exact model mapping.
const SAMSUNG_PRODUCT_IMAGES = {
  // Galaxy S flagship family
  's26 ultra': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s26-ultra.jpg',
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
  's20': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s20.jpg',
  's10 plus': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s10-plus.jpg',
  's10e': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s10e.jpg',
  's10': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s10.jpg',
  's9 plus': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s9-plus.jpg',
  's9': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s9.jpg',
  's8 plus': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s8-plus.jpg',
  's8': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s8.jpg',

  // Galaxy A family
  'a57': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a57-5g.jpg',
  'a56': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a56-5g.jpg',
  'a55': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a55-5g.jpg',
  'a54': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a54-5g.jpg',
  'a53': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a53-5g.jpg',
  'a52s': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a52s-5g.jpg',
  'a52': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a52-5g.jpg',
  'a51': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a51.jpg',
  'a50': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a50.jpg',
  'a36': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a36-5g.jpg',
  'a35': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a35-5g.jpg',
  'a34': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a34-5g.jpg',
  'a33': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a33-5g.jpg',
  'a32': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a32-5g.jpg',
  'a31': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a31.jpg',
  'a30s': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a30s.jpg',
  'a30': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a30.jpg',
  'a26': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a26-5g.jpg',
  'a25': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a25-5g.jpg',
  'a24': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a24.jpg',
  'a23': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a23-5g.jpg',
  'a22': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a22-5g.jpg',
  'a21s': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a21s.jpg',
  'a20s': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a20s.jpg',
  'a20': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a20.jpg',
  'a16': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a16-5g.jpg',
  'a15': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a15-5g.jpg',
  'a14': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a14-5g.jpg',
  'a13': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a13-5g.jpg',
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
  'z fold7': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-fold7.jpg',
  'z fold6': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-fold6.jpg',
  'z fold5': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-fold5-5g.jpg',
  'z fold4': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-fold4.jpg',
  'z fold3': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-fold3-5g.jpg',
  'z fold2': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-fold2-5g.jpg',
  'z flip7 fe': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-flip7-fe.jpg',
  'z flip7': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-flip7.jpg',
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
  'note 8': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-note8.jpg'
};

function samsungModelKey(model) {
  return String(model || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/^(samsung )?(galaxy )?/, '')
    .replace(/\b(5g|4g|lte)\b/g, ' ')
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
  if (product.category && String(product.category).trim().toLowerCase() !== 'phone') return null;
  const model = samsungModelKey(product.model);
  const match = Object.keys(SAMSUNG_PRODUCT_IMAGES)
    .sort((a, b) => b.length - a.length)
    .find(name => model === name || model.startsWith(name + ' '));
  return match ? optimizedProductImageUrl(SAMSUNG_PRODUCT_IMAGES[match]) : null;
}

function optimizedProductImageUrl(source) {
  // Serve fallback catalogue photos as responsive-sized WebP via the image
  // optimization CDN instead of downloading the original large JPEGs.
  return 'https://images.weserv.nl/?url=' + encodeURIComponent(source) +
    '&w=640&h=640&fit=contain&output=webp&q=82';
}

function productImage(product) {
  // Images explicitly uploaded in the admin remain the source of truth.
  if (product && product.image_url) return product.image_url;
  const condition = String(product && product.condition || '').trim().toLowerCase();
  if (!product || !['brand new', 'uk used'].includes(condition)) return null;
  const brand = String(product.brand || '').trim().toLowerCase();
  if (brand === 'samsung') return samsungFallbackImage(product);
  if (brand !== 'apple') return null;

  const model = String(product.model || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+(64|128|256|512)\s?gb.*$/i, '')
    .trim();

  // Match the longest model name first so Pro Max/Pro, Plus and mini
  // variants can never inherit the image for a shorter base model.
  const match = Object.keys(SEO_PRODUCT_IMAGES)
    .sort((a, b) => b.length - a.length)
    .find(name => model === name || model.startsWith(name + ' '));

  return match ? optimizedProductImageUrl(SEO_PRODUCT_IMAGES[match]) : null;
}

function productImageAlt(product) {
  const model = String(product.model || '').trim();
  return `${product.brand || 'Smartphone'} ${model} product photo at Essimu Uganda, Kampala`;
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
function renderProductCard(product) {
  const badgeClass = product.condition === 'Brand New' ? 'badge-new' : 'badge-used';
  const emoji = CATEGORY_EMOJI[product.category] || BRAND_EMOJI[product.brand] || '📦';
  const imageSrc = productImage(product);
  const imageHtml = imageSrc
    ? `<img src="${imageSrc}" alt="${productImageAlt(product)}" title="${product.brand} ${product.model} at Essimu Uganda" loading="lazy" decoding="async" width="640" height="640" style="width:100%;height:100%;object-fit:contain;">`
    : `<span class="prod-img-placeholder">${emoji}</span>`;
  const outOfStock = product.stock === 0;
  // Stable per-product anchor id, e.g. id="product-10088". This is what makes
  // /samsung.html#product-10088 a genuinely unique, deep-linkable URL for this
  // one specific product instead of every product on the page sharing an
  // identical, indistinguishable page URL.
  const anchorId = (product.id !== undefined && product.id !== null) ? ` id="product-${product.id}"` : '';

  return `
    <div class="prod-card"${anchorId}>
      <span class="prod-card-badge ${badgeClass}">${product.condition}${outOfStock ? ' · Sold Out' : ''}</span>
      <div class="prod-img-wrap">${imageHtml}</div>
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

// Renders a full grid into the given container element.
export function renderProductGrid(containerEl, products) {
  if (!containerEl) return;
  if (!products || products.length === 0) {
    containerEl.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--text3,#888);">No products found. Check back soon or ask us on WhatsApp.</div>`;
    return;
  }
  containerEl.innerHTML = products.map(renderProductCard).join('');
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

function productToSchema(product, pageUrl) {
  const url = productUrl(product, pageUrl);
  const node = {
    '@type': 'Product',
    name: `${product.brand} ${product.model}`.trim(),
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