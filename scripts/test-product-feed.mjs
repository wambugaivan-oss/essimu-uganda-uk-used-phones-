import assert from 'node:assert/strict';
import { buildFeedXml } from '../api/product-feed.xml.js';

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

console.log('Merchant product feed regression tests passed.');
