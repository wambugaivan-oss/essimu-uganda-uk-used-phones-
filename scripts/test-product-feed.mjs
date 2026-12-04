import assert from 'node:assert/strict';
import { buildFeedXml } from '../api/product-feed.xml.js';
import productImageFallback from '../lib/product-image-fallbacks.js';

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
assert.match(xml, /<title>Oppo Reno17 Pro<\/title>/, 'brand should not be duplicated in title');
assert.doesNotMatch(xml, /Unmapped Prototype/, 'unmapped models must not receive invented imagery');
assert.doesNotMatch(xml, /10004|10005|10006/, 'zero-stock, invalid-price and non-phone rows must be excluded');

const fallbackCases = [
  { brand: 'Universal', model: 'iPhone 12 Mini MagSafe Magnetic Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 12 Pro MagSafe Magnetic Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 12 Pro Max MagSafe Magnetic Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 13 MagSafe Magnetic Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 13 Mini MagSafe Magnetic Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 13 Pro MagSafe Magnetic Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 13 Pro Max MagSafe Magnetic Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 14 Plus MagSafe Magnetic Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 11 Pro Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 11 Pro Max Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 12 Mini Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 12 Pro Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 13 Mini Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 13 Pro Max Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 12 Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 12 Pro Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 12 Pro Max Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 13 Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 13 Mini Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 13 Pro Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 13 Pro Max Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 14 Plus Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 14 Pro Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 15 Plus Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'iPhone 15 Pro Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A24 Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A24 Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A25 Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A25 Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A26 Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A26 Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A24 Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A25 Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A34 Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A35 Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A36 Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Dell', model: 'Dell G15', category: 'Laptop', condition: 'Brand New' },
  { brand: 'Dell', model: 'Dell Inspiron 14', category: 'Laptop', condition: 'Brand New' },
  { brand: 'Dell', model: 'Dell Inspiron 15', category: 'Laptop', condition: 'Brand New' },
  { brand: 'Dell', model: 'Dell Inspiron 16', category: 'Laptop', condition: 'Brand New' },
  { brand: 'Dell', model: 'Dell Vostro 3400', category: 'Laptop', condition: 'Brand New' },
  { brand: 'Dell', model: 'Dell XPS 13', category: 'Laptop', condition: 'Brand New' },
  { brand: 'Dell', model: 'Dell XPS 15', category: 'Laptop', condition: 'Brand New' },
  { brand: 'Dell', model: 'Dell XPS 17', category: 'Laptop', condition: 'Brand New' },
  { brand: 'HP', model: 'HP Envy 13', category: 'Laptop', condition: 'Brand New' },
  { brand: 'HP', model: 'HP Envy x360 (i7 12th Gen)', category: 'Laptop', condition: 'Brand New' },
  { brand: 'HP', model: 'HP Omen Transcend 16 (RTX 4080)', category: 'Laptop', condition: 'Brand New' },
  { brand: 'HP', model: 'HP Spectre x360 13', category: 'Laptop', condition: 'Brand New' },
  { brand: 'HP', model: 'HP Spectre x360 16', category: 'Laptop', condition: 'Brand New' },
  { brand: 'Apple', model: 'Apple MacBook Pro M1', category: 'Laptop', condition: 'Brand New' },
  { brand: 'Apple', model: 'Apple MacBook Pro M2', category: 'Laptop', condition: 'Brand New' },
  { brand: 'Apple', model: 'Apple MacBook Pro M3', category: 'Laptop', condition: 'Brand New' },
  { brand: 'Apple', model: 'Apple MacBook Pro M4', category: 'Laptop', condition: 'Brand New' },
  { brand: 'Asus', model: 'Asus ExpertBook B5', category: 'Laptop', condition: 'Brand New' },
  { brand: 'Lenovo', model: 'Lenovo IdeaPad 3', category: 'Laptop', condition: 'Brand New' },
  { brand: 'Lenovo', model: 'Lenovo IdeaPad Slim 5', category: 'Laptop', condition: 'Brand New' },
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
  { brand: 'Universal', model: 'Galaxy A14 Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A14 Leather Wallet Flip Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A14 Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A15 Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A15 Leather Wallet Flip Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A15 Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A16 Camera Lens Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A16 Leather Wallet Flip Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A16 Privacy Tempered Glass', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A14 Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A14 Tempered Glass Screen Protector', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A15 Silicone Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A24 Leather Wallet Flip Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy A25 Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Camon 30 Pro Clear Case', category: 'Accessory', condition: 'Brand New' },
  { brand: 'Universal', model: 'Galaxy S21 Ultra Clear Shockproof Case', category: 'Accessory', condition: 'Brand New' },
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
  { brand: 'SanDisk', model: 'Ultra microSD Card', storage: '256GB', category: 'Accessory', condition: 'Brand New' }
];
for (const row of fallbackCases) {
  assert.ok(productImageFallback(row), `expected a model-specific fallback for ${row.model}`);
}
assert.equal(productImageFallback({
  brand: 'Hisense', model: 'Hisense Smart TV 55 inch',
  category: 'TV', condition: 'Brand New'
}), null, 'generic TV models must not receive a guessed image');

console.log('Merchant feed and shared product-image regression tests passed.');
