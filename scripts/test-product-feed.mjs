import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildFeedXml } from '../api/product-feed.xml.js';
import productImageFallback from '../lib/product-image-fallbacks.js';

const blogTemplate = readFileSync(new URL('../blog-post.html', import.meta.url), 'utf8');
assert.match(blogTemplate, /<meta name="robots" content="noindex, follow">/,
  'the legacy query-driven blog template must stay out of the index; canonical article pages use /blog/:slug');

const fallbackSource = readFileSync(new URL('../lib/product-image-fallbacks.js', import.meta.url), 'utf8');
const accessoryStart = fallbackSource.indexOf('const ACCESSORY_IMAGE_FALLBACKS = {');
const accessoryEnd = fallbackSource.indexOf('\nconst AUDIO_IMAGE_FALLBACKS', accessoryStart);
const accessorySection = fallbackSource.slice(accessoryStart, accessoryEnd);
const accessoryBrands = [...accessorySection.matchAll(/^\s{2}([a-z0-9_]+): \{/gm)];
for (let i = 0; i < accessoryBrands.length; i++) {
  const brand = accessoryBrands[i][1];
  const sectionStart = accessoryBrands[i].index;
  const sectionEnd = i + 1 < accessoryBrands.length ? accessoryBrands[i + 1].index : accessorySection.length;
  const brandSection = accessorySection.slice(sectionStart, sectionEnd);
  const keys = [...brandSection.matchAll(/^\s{4}'([^']+)':/gm)].map(match => match[1]);
  assert.equal(new Set(keys).size, keys.length,
    `accessory fallback map for ${brand} must not contain duplicate keys`);
}

const rows = [
  {
    id: 10001, brand: 'Samsung', model: 'Galaxy S7 Edge', category: 'Phone',
    condition: 'Brand New', price: 350000, stock: 2, image_url: null,
    storage: '32GB', ram: '4GB'
  },
  {
    id: 10002, brand: 'Oppo', model: 'Oppo Reno17 Pro', category: 'Phone',
    condition: 'Brand New', price: 1800000, stock: 1,
    image_url: 'https://example.com/oppo-reno17-pro.jpg'
  },
  {
    id: 10003, brand: 'Samsung', model: 'Unmapped Prototype', category: 'Phone',
    condition: 'Brand New', price: 100000, stock: 1, image_url: null
  },
  {
    id: 10004, brand: 'Samsung', model: 'Galaxy S7 Edge', category: 'Phone',
    condition: 'Brand New', price: 350000, stock: 0,
    image_url: 'https://example.com/s7.jpg'
  },
  {
    id: 10005, brand: 'Samsung', model: 'Galaxy S7 Edge', category: 'Phone',
    condition: 'Brand New', price: 0, stock: 1,
    image_url: 'https://example.com/s7.jpg'
  },
  {
    id: 10006, brand: 'Samsung', model: 'Galaxy S7 Edge', category: 'Laptop',
    condition: 'Brand New', price: 350000, stock: 1,
    image_url: 'https://example.com/s7.jpg'
  }
];

const xml = buildFeedXml(rows);
assert.equal((xml.match(/<item>/g) || []).length, 2, 'only the two valid phone rows should be emitted');
assert.match(xml, /<g:id>10001<\/g:id>/, 'known exact-model fallback should be included');
assert.match(xml, /<g:image_link>https:\/\/fdn2\.gsmarena\.com\/vv\/bigpic\/samsung-galaxy-s7-edge\.jpg<\/g:image_link>/, 'Samsung fallback image should be exact-model');
assert.doesNotMatch(xml, /<g:identifier_exists>no<\/g:identifier_exists>/, 'do not falsely claim branded phones lack product identifiers');
assert.match(xml, /<title>Oppo Reno17 Pro<\/title>/, 'brand should not be duplicated in title');
assert.doesNotMatch(xml, /Unmapped Prototype/, 'unmapped models must not receive invented imagery');
assert.doesNotMatch(xml, /10004|10005|10006/, 'zero-stock, invalid-price and non-phone rows must be excluded');

// Keep each accessory fallback tied to its exact supported phone model.
const fallbackCases = [
  { brand: 'Apple', model: 'Apple AirPods Pro 2nd Gen (USB-C)', category: 'Audio', condition: 'Brand New' },
  { brand: 'Anker', model: 'Anker Soundcore Boom 2', category: 'Audio', condition: 'Brand New' },
  { brand: 'Apple', model: 'Apple Series 10 (42/46mm)', category: 'Smartwatch', condition: 'Brand New' },
  { brand: 'Samsung', model: 'Samsung Watch 8 Classic', category: 'Smartwatch', condition: 'Brand New' },
  { brand: 'Samsung', model: 'Samsung Crystal UHD DU8000 55 inch', category: 'TV', condition: 'Brand New' },
  { brand: 'Hisense', model: 'Hisense U7 ULED 65 inch', category: 'TV', condition: 'Brand New' },
  { brand: 'Anker', model: 'Anker 20,000mAh', category: 'Accessory', condition: 'Brand New' },
  { brand: 'SanDisk', model: 'Ultra microSD Card', storage: '512GB', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Seagate', model: 'Portable External Hard Drive', storage: '2TB', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Universal Travel Adapter', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'USB-C to Ethernet Adapter', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Bluetooth FM Transmitter Car Kit', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Mobile Phone Cooling Fan', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Tripod Stand with Bluetooth Remote', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Lightning Flash Drive for iPhone', storage: '128GB', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'USB Memory Card Reader', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Lightning Cable MFi 2m', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Universal Travel Adapter', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'USB-C Hub 4-in-1', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Car Air Vent Phone Holder', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Mobile Gaming Trigger Controller', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: '20000mAh Solar Power Bank', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Smartwatch Screen Protector Film', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: '3-in-1 Foldable Wireless Charging Stand', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Wireless Charging Car Phone Mount', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'USB-C microSD Card Reader', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: '45W PD Car Charger', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Car Charger with Type-C Cable', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Dual USB 3.1A Car Charger', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: '20mm Smartwatch Strap', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: '22mm Smartwatch Strap', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: '10W Qi Wireless Charger Pad', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Wired Lavalier Microphone', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Phone Ring Holder Pop Grip', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Samsung Galaxy Watch Silicone Band', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A14 Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A36 Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A36 Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A54 Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A55 Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A36 Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A54 Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A55 Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A56 Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A36 Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A54 Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A55 Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A56 Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A16 Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A24 Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A25 Leather Wallet Flip Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A26 Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A34 Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A24 Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A25 Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A25 Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A26 Leather Wallet Flip Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A34 Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A35 Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A36 Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S23 Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S23 Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S23+ Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S23+ Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S24 Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S24 Ultra Hydrogel Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S25 Ultra Hydrogel Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S25+ Hydrogel Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 13 Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 13 Magsafe Magnetic Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 13 Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 13 Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 14 Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 14 Magsafe Magnetic Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 14 Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 14 Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 15 Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 15 Magsafe Magnetic Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 15 Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 15 Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 16 Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 16 Magsafe Magnetic Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 16 Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 16 Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 17 Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 17 Magsafe Magnetic Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 17 Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 17 Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 12 Magsafe Magnetic Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 12 Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 12 Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 12 pro Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 12 pro Magsafe Magnetic Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 12 pro Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 12 pro Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 12 pro max Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 12 pro max Magsafe Magnetic Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 12 pro max Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 12 pro max Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 12 mini Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 12 mini Magsafe Magnetic Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 12 mini Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Spark 20 Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Spark 20 Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Pova 5 Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Pova 5 Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Camon 30 Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Camon 30 Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Camon 30 Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Pixel 7 Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Pixel 7 Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Pixel 8 Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Pixel 9 Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Pixel 9 Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Redmi 12 Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Redmi 12 Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Redmi 12 Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Redmi Note 13 Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Redmi Note 13 Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Redmi Note 13 Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Redmi Note 12 Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Redmi Note 12 Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A34 Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A54 Leather Wallet Flip Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A56 Leather Wallet Flip Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A56 Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S21+ Leather Wallet Flip Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S21+ Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S22+ Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S22+ Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S22+ Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S22+ Hydrogel Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S22+ Leather Wallet Flip Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S22+ Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S23+ Leather Wallet Flip Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S23+ Hydrogel Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S23 Leather Wallet Flip Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S23 Ultra Leather Wallet Flip Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S23 Ultra Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S24 plus Leather Wallet Flip Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S24 plus Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S24 plus Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S24 ultra Leather Wallet Flip Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S24 ultra Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S24 ultra Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S24 ultra Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S25 plus Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S25 plus Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S25 plus Leather Wallet Flip Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S25 ultra Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S25 ultra Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S25 ultra Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S25 ultra Leather Wallet Flip Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S25 ultra Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A35 Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A35 Leather Wallet Flip Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A36 Leather Wallet Flip Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S21 Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S21 Ultra Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S21 Ultra Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S22 Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S22 Ultra Hydrogel Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S22 Ultra Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A14 Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A15 Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A24 Leather Wallet Flip Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A25 Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Camon 30 Pro Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Camon 20 Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Camon 20 Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Camon 30 Pro Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Camon 30 Pro Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S21 Ultra Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S21 Ultra Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S21 Ultra Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S22 Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S22 Ultra Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Spark 20 Pro Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Note 40 Pro Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Redmi Note 13 Pro Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Pixel 8 Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A26 Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A14 Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A24 Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A34 Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A35 Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 13 Pro Max Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Pixel 7 Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A16 Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S26 Ultra Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 17 Pro Max Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 17 Pro Max MagSafe Magnetic Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 16 Pro Max Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 16 Pro Max Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Redmi Note 14 Pro+ Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Pixel 9 Pro Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A16 Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A16 Leather Wallet Flip Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A14 Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A14 Leather Wallet Flip Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A14 Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A15 Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A15 Leather Wallet Flip Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A15 Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A16 Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A16 Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A24 Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A24 Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A25 Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A25 Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A26 Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A26 Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A26 Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A34 Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A34 Leather Wallet Flip Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A35 Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A35 Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Camon 20 Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 12 Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Camon 30 Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 17 Pro MagSafe Magnetic Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Apple', model: 'iPhone Premium Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Oraimo', model: 'Oraimo 20,000mAh', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Oraimo', model: 'Slim 5000mAh Power Bank', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Samsung', model: 'Samsung Wireless Charger', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Samsung', model: 'Samsung Curved Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Tecno', model: 'Tecno 10000mAh Power Bank', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Xiaomi', model: 'Xiaomi 20,000mAh', category: 'Accessory', condition: 'Brand New' },
  { brand: 'SanDisk', model: 'Ultra microSD Card', storage: '32GB', category: 'Accessory', condition: 'Brand New' },
  { brand: 'SanDisk', model: 'Ultra microSD Card', storage: '64GB', category: 'Accessory', condition: 'Brand New' },
  { brand: 'SanDisk', model: 'Ultra microSD Card', storage: '256GB', category: 'Accessory', condition: 'Brand New' },
  { brand: 'SanDisk', model: 'Ultra microSD Card', storage: '512GB', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Kingston', model: 'Canvas Select microSD Card', storage: '32GB', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Kingston', model: 'Canvas Select microSD Card', storage: '64GB', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Kingston', model: 'Canvas Select microSD Card', storage: '128GB', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Samsung', model: 'EVO Plus microSD Card', storage: '64GB', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Samsung', model: 'EVO Plus microSD Card', storage: '128GB', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Samsung', model: 'EVO Plus microSD Card', storage: '256GB', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Samsung', model: 'Portable SSD T7', storage: '500GB', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Samsung', model: 'Portable SSD T7', storage: '1TB', category: 'Accessory', condition: 'Brand New' }
  { brand: 'Universal', model: 'iPhone 11 Pro Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 11 Pro Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 11 Pro Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 11 Pro Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 11 Pro Max Leather Wallet Flip Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 11 Pro Max Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 11 Pro Max Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 11 Pro Max Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 16 Pro Max Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 16 Pro Max Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 17 Pro Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 17 Pro Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 17 Pro Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 17 Air Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 17 Air Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 17 Air Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 17 Pro Max Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 17 Pro Max Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 17 Pro Max Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
];
for (const row of fallbackCases) {
  assert.ok(productImageFallback(row), `expected a model-specific fallback for ${row.model}`);
}
assert.equal(productImageFallback({
  brand: 'Hisense', model: 'Hisense Smart TV 55 inch',
  category: 'TV', condition: 'Brand New'
}), null, 'generic TV models must not receive a guessed image');


// Laptop fallbacks are model-specific too; keep both conditions covered.
const laptopFallbackCases = [
  { brand: 'Acer', model: 'Acer Aspire 5 (i7 12th Gen)', category: 'Laptop', condition: 'Brand New' },
  { brand: 'Apple', model: 'Apple MacBook Air M4', category: 'Laptop', condition: 'UK Used' },
  { brand: 'Asus', model: 'Asus TUF Gaming F17 (RTX 4060)', category: 'Laptop', condition: 'Brand New' },
  { brand: 'Dell', model: 'Dell Latitude 7420', category: 'Laptop', condition: 'UK Used' },
  { brand: 'Dell', model: 'Dell Precision 5570', category: 'Laptop', condition: 'Brand New' },
  { brand: 'HP', model: 'HP EliteBook 840 G10', category: 'Laptop', condition: 'UK Used' },
  { brand: 'HP', model: 'HP Spectre x360 16', category: 'Laptop', condition: 'Brand New' },
  { brand: 'Lenovo', model: 'Lenovo ThinkPad T480', category: 'Laptop', condition: 'Brand New' },
  { brand: 'Microsoft', model: 'Microsoft Surface Pro 11', category: 'Laptop', condition: 'UK Used' },
  { brand: 'Razer', model: 'Razer Blade 18', category: 'Laptop', condition: 'Brand New' },
  { brand: 'Samsung', model: 'Samsung Galaxy Book4 Pro', category: 'Laptop', condition: 'UK Used' }
];
for (const row of laptopFallbackCases) {
  assert.ok(productImageFallback(row), `expected a model-specific laptop fallback for ${row.model}`);
}
assert.equal(productImageFallback({
  brand: 'Dell', model: 'Dell Unknown Notebook 17', category: 'Laptop', condition: 'Brand New'
}), null, 'unmapped laptop models must not receive a guessed image');
assert.equal(productImageFallback({
  brand: 'Dell', model: 'Dell Latitude 7420', category: 'Laptop', condition: 'Refurbished'
}), null, 'unsupported condition labels must not receive a fallback');

console.log('Merchant feed and shared product-image regression tests passed.');
