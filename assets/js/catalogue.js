// ============================================================
// ESSIMU UGANDA — PRODUCT CATALOGUE (shared logic)
// assets/js/catalogue.js
//
// One place for turning rows from the Supabase `products` table
// into what the site shows: names, prices, specs, links, search.
//
// Classic script on purpose: it works with a plain <script> tag
// in the browser (window.EssimuCatalogue) and can also be
// imported by the serverless functions in /api
// (globalThis.EssimuCatalogue). It has no dependencies, so pages
// that use it do not need to download the Supabase library just
// to read products.
//
// Only the PUBLISHABLE key is used here. Never add a secret or
// service-role key to this file.
// ============================================================
(function (root) {
  'use strict';

  const SUPABASE_URL = 'https://ptlciktuhfmmbrgmowid.supabase.co';
  const PUBLISHABLE_KEY = 'sb_publishable_lBRCkzGE-erx7XgD3NhPag_3znsuUju';
  const SITE_URL = 'https://essimuuganda.site';
  const WHATSAPP = '256756922058';

  const COLUMNS = 'id,brand,model,category,condition,storage,ram,colour,price,price_max,' +
    'original_price,stock,specs,description,series,featured,is_hot_deal,image_url,updated_at';

  // Photos the homepage already used before it moved to the database.
  // A photo uploaded in the admin dashboard (image_url) always wins.
  // These are linked from a third-party site and should be replaced
  // with Essimu Uganda's own photos over time.
  const LEGACY_PHOTO_BASE = 'https://fdn2.gsmarena.com/vv/bigpic/';
  const LEGACY_PHOTOS = {
    'samsung galaxy s7 edge': 'samsung-galaxy-s7-edge',
    'samsung galaxy s7': 'samsung-galaxy-s7',
    'samsung galaxy s8': 'samsung-galaxy-s8',
    'samsung galaxy s8 plus': 'samsung-galaxy-s8-plus',
    'samsung galaxy s9': 'samsung-galaxy-s9',
    'samsung galaxy s9 plus': 'samsung-galaxy-s9-plus',
    'samsung galaxy s10e': 'samsung-galaxy-s10e',
    'samsung galaxy s10': 'samsung-galaxy-s10',
    'samsung galaxy s10 plus': 'samsung-galaxy-s10-plus',
    'samsung galaxy s10 5g': 'samsung-galaxy-s10-5g',
    'samsung galaxy s20': 'samsung-galaxy-s20',
    'samsung galaxy s20 plus': 'samsung-galaxy-s20-plus',
    'samsung galaxy s20 ultra': 'samsung-galaxy-s20-ultra',
    'samsung galaxy s20 fe': 'samsung-galaxy-s20-fe',
    'samsung galaxy s21': 'samsung-galaxy-s21-5g',
    'samsung galaxy s21 plus': 'samsung-galaxy-s21-plus-5g',
    'samsung galaxy s21 ultra': 'samsung-galaxy-s21-ultra-5g',
    'samsung galaxy s21 fe': 'samsung-galaxy-s21-fe-5g',
    'samsung galaxy s22': 'samsung-galaxy-s22-5g',
    'samsung galaxy s22 plus': 'samsung-galaxy-s22-plus-5g',
    'samsung galaxy s22 ultra': 'samsung-galaxy-s22-ultra-5g',
    'samsung galaxy s23': 'samsung-galaxy-s23-5g',
    'samsung galaxy s23 plus': 'samsung-galaxy-s23-plus-5g',
    'samsung galaxy s23 ultra': 'samsung-galaxy-s23-ultra-5g',
    'samsung galaxy s23 fe': 'samsung-galaxy-s23-fe-5g',
    'samsung galaxy s24': 'samsung-galaxy-s24-5g',
    'samsung galaxy s24 plus': 'samsung-galaxy-s24-plus-5g',
    'samsung galaxy s24 ultra': 'samsung-galaxy-s24-ultra-5g',
    'samsung galaxy s24 fe': 'samsung-galaxy-s24-fe-5g',
    'samsung galaxy s25': 'samsung-galaxy-s25-5g',
    'samsung galaxy s25 plus': 'samsung-galaxy-s25-plus-5g',
    'samsung galaxy s25 ultra': 'samsung-galaxy-s25-ultra-5g',
    'samsung galaxy s25 edge': 'samsung-galaxy-s25-edge',
    'samsung galaxy s26': 'samsung-galaxy-s26',
    'samsung galaxy s26 plus': 'samsung-galaxy-s26-plus',
    'samsung galaxy s26 ultra': 'https://buymobile.com.au/cdn/shop/files/SamsungGalaxyS26UltraCobaltViolet.jpg?v=1773648639&width=1000',
    'apple iphone x': 'apple-iphone-x',
    'apple iphone xs': 'apple-iphone-xs',
    'apple iphone xs max': 'apple-iphone-xs-max',
    'apple iphone xr': 'apple-iphone-xr',
    'apple iphone 11': 'apple-iphone-11',
    'apple iphone 11 pro': 'apple-iphone-11-pro',
    'apple iphone 11 pro max': 'apple-iphone-11-pro-max',
    'apple iphone 12 mini': 'apple-iphone-12-mini',
    'apple iphone 12': 'apple-iphone-12',
    'apple iphone 12 pro': 'apple-iphone-12-pro',
    'apple iphone 12 pro max': 'apple-iphone-12-pro-max',
    'apple iphone 13 mini': 'apple-iphone-13-mini',
    'apple iphone 13': 'apple-iphone-13',
    'apple iphone 13 pro': 'apple-iphone-13-pro',
    'apple iphone 13 pro max': 'apple-iphone-13-pro-max',
    'apple iphone 14': 'apple-iphone-14',
    'apple iphone 14 plus': 'apple-iphone-14-plus',
    'apple iphone 14 pro': 'apple-iphone-14-pro',
    'apple iphone 14 pro max': 'apple-iphone-14-pro-max',
    'apple iphone 15': 'apple-iphone-15',
    'apple iphone 15 plus': 'apple-iphone-15-plus',
    'apple iphone 15 pro': 'apple-iphone-15-pro',
    'apple iphone 15 pro max': 'apple-iphone-15-pro-max',
    'apple iphone 16': 'apple-iphone-16',
    'apple iphone 16 plus': 'apple-iphone-16-plus',
    'apple iphone 16 pro': 'apple-iphone-16-pro',
    'apple iphone 16 pro max': 'apple-iphone-16-pro-max',
    'apple iphone 16e': 'apple-iphone-16e',
    'apple iphone 17': 'apple-iphone-17',
    'apple iphone 17 air': 'apple-iphone-air',
    'apple iphone 17 pro': 'apple-iphone-17-pro',
    'apple iphone 17 pro max': 'apple-iphone-17-pro-max',
    'apple iphone 18 pro': 'https://ak-asset.jarir.com/akeneo-prod/asset/6/a/4/e/6a4e0323aad6a3e3091eca43c25c3e3e286880ca_689700.jpg',
    'apple iphone 18 pro max': 'https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/iphone-18-pro-max.png',
    'apple iphone duo': 'https://cdn.beebom.com/content/2026/09/iphone-duo-colourways-overview.jpg',
    'tecno camon 50': 'https://d13pvy8xd75yde.cloudfront.net/camon/CN5-%E8%8E%AB%E5%A5%88%E7%B4%AB.png',
    'tecno camon 50 pro': 'https://d13pvy8xd75yde.cloudfront.net/camon/cn5c-%E5%86%B7%E6%9D%89%E7%BB%BF.png',
    'tecno spark 50': 'https://d13pvy8xd75yde.cloudfront.net/global/spark50_kn4_kn4n/800%2A800/aurora-puple.png',
    'tecno spark 50 pro': 'https://d13pvy8xd75yde.cloudfront.net/global/spark50pro_ko5/800%2A800/Titanium%20Grey.png',
    'tecno pop 20': 'https://backend-shop.mtn.ng/media/catalog/product/t/e/tecno_pop_20_4gb_128gb_rom_-_purple.png?fit=bounds&height=&optimize=medium&width=',
    'redmi 15c': 'https://redmitanzania.com/cdn/shop/files/REDMI-15C3.jpg?v=1757526305&width=1920',
    'redmi note 15 pro 5g': 'https://media.materiel.net/r900/products/MN0006310834.jpg',
    'redmi note 15 pro plus 5g': 'https://media.materiel.net/r550/products/MN0006310908_0006310921.jpg',
    'redmi note 17 5g': 'https://www.xiaomistore.pt/cdn/shop/files/redmi-note-17-5g_9d2a9e3d-46bb-49cf-9112-25d13e0b8e2f.png?v=1787818931&width=600',
    'redmi note 17 pro 5g': 'https://www.xiaomistore.pt/cdn/shop/files/redmi-note-pro-17-5g.png?v=1787843861&width=1200',
    'redmi note 17 pro max 5g': 'https://mobileplanet.ua/uploads/product/2026-09-03/xiaomi-redmi-note-17-pro-max-5g-8-512gb-1788507814-396566.webp',
    'itel city 100': 'https://www.itel-bd.com/cdn/shop/files/MeteorTitanium_f0b7f9de-a039-4393-bda3-a7842632e23f_750x.jpg?v=1766487619',
    'itel city 200': 'https://itel-pk.com/cdn/shop/files/Black_Back_Front_-Right-45.png?v=1775729811&width=1000',
    'itel a100c': 'https://itel-pk.com/cdn/shop/files/green-46.png?v=1773924516&width=1000',
    'itel a200': 'https://resource.megaeletronicos.com/uploads/Product/new/1/6/1/6/8/3/161683/1777291217_1777291217.webp',
    'itel a300c': 'https://image.idntimes.com/post/20260919/1000299443_d9e512bb-56f8-4534-8f74-2b73c8f9351b.jpg',
    'itel s26 ultra': 'https://compughana.com/cdn/shop/files/itel_s26_ultra_blueblack_1.png?v=1773033186&width=1946',
    'google pixel 3': 'google-pixel-3',
    'google pixel 3 xl': 'google-pixel-3-xl',
    'google pixel 3a': 'google-pixel-3a',
    'google pixel 4': 'google-pixel-4',
    'google pixel 4 xl': 'google-pixel-4-xl',
    'google pixel 4a': 'google-pixel-4a',
    'google pixel 5': 'google-pixel-5',
    'google pixel 5a': 'google-pixel-5a-5g',
    'google pixel 6': 'google-pixel-6',
    'google pixel 6 pro': 'google-pixel-6-pro',
    'google pixel 6a': 'google-pixel-6a',
    'google pixel 7': 'google-pixel-7',
    'google pixel 7 pro': 'google-pixel-7-pro',
    'google pixel 7a': 'google-pixel-7a',
    'google pixel 8': 'google-pixel-8',
    'google pixel 8 pro': 'google-pixel-8-pro',
    'google pixel 8a': 'google-pixel-8a',
    'google pixel 9': 'google-pixel-9',
    'google pixel 9 pro': 'google-pixel-9-pro',
    'google pixel 9 pro xl': 'google-pixel-9-pro-xl',
    'google pixel 9 pro fold': 'google-pixel-9-pro-fold',
    'google pixel 10a': 'https://shop.urbanrepublic.com.my/cdn/shop/files/GooglePixel10a.002.jpg?v=1772608442&width=1445',
    'google pixel 10': 'https://img-resizer.cyberport.de/cp/images/684x684/PI_698296833',
    'google pixel 10 pro': 'https://www.techspecs.info/uploads/GOOGLE_PIXEL_10_PRO_5_G_61b6c2759b.png',
    'google pixel 10 pro xl': 'https://static01.galaxus.com/productimages/4/0/7/5/3/0/7/2/7/9/5/9/6/6/6/1/9/0/01985fc3-d8ec-7f09-8609-f347dc5b6ae6_sea.jpeg',
    'google pixel 10 pro fold': 'https://egyptoutlet.com/public/uploads/all/LqflRjWAApky1EQ3vWToaWdn3v5Z1zy857bX9RaW.webp',
    'google pixel 11': 'https://cdn.beebom.com/mobile/google-pixel-11-front-back-3.png',
    'google pixel 11 pro': 'https://www.videotron.com/sites/default/files/styles/cropped_small/public/image/google-pixel-11-pro-obsidian-front-and-back.png?itok=EGhv6fmc',
    'google pixel 11 pro xl': 'https://cdn.beebom.com/mobile/google-pixel-11-pro-xl-back-front-3.png',
    'google pixel 11 pro fold': 'https://ss7.vzw.com/is/image/VerizonWireless/google-pixel-11-pro-fold-256-gb-obsidian?fmt=webp-alpha&hei=3840&wid=3840',
    'oppo find x8 pro': 'oppo-find-x8-pro',
    'oppo reno 12 pro': 'oppo-reno12-pro',
    'oppo a3 pro': 'oppo-a3-pro',
    'redmi note 14 pro plus': 'xiaomi-redmi-note-14-pro-plus-5g',
    'redmi 14c 5g': 'xiaomi-redmi-14c',
    'tecno phantom v fold2': 'tecno-phantom-v-fold2',
    'infinix note 40 pro plus': 'infinix-note-40-pro-plus-5g',
    'samsung galaxy buds3 pro': 'samsung-galaxy-buds3-pro',
    'samsung galaxy a05': 'samsung-galaxy-a05',
    'samsung galaxy a05s': 'samsung-galaxy-a05s',
    'samsung galaxy a06': 'samsung-galaxy-a06',
    'samsung galaxy a07': 'samsung-galaxy-a07',
    'samsung galaxy a13': 'samsung-galaxy-a13',
    'samsung galaxy a13 5g': 'samsung-galaxy-a13-5g',
    'samsung galaxy a14': 'samsung-galaxy-a14',
    'samsung galaxy a14 5g': 'samsung-galaxy-a14-5g',
    'samsung galaxy a15': 'samsung-galaxy-a15',
    'samsung galaxy a15 5g': 'samsung-galaxy-a15-5g',
    'samsung galaxy a17': 'samsung-galaxy-a17',
    'samsung galaxy a21': 'samsung-galaxy-a21',
    'samsung galaxy a21s': 'samsung-galaxy-a21s',
    'samsung galaxy a22': 'samsung-galaxy-a22',
    'samsung galaxy a22 5g': 'samsung-galaxy-a22-5g',
    'samsung galaxy a23': 'samsung-galaxy-a23',
    'samsung galaxy a23 5g': 'samsung-galaxy-a23-5g',
    'samsung galaxy a24': 'samsung-galaxy-a24',
    'samsung galaxy a25 5g': 'samsung-galaxy-a25-5g',
    'samsung galaxy a30': 'samsung-galaxy-a30',
    'samsung galaxy a30s': 'samsung-galaxy-a30s',
    'samsung galaxy a31': 'samsung-galaxy-a31',
    'samsung galaxy a32': 'samsung-galaxy-a32',
    'samsung galaxy a32 5g': 'samsung-galaxy-a32-5g',
    'apple iphone 6s': 'apple-iphone-6s',
    'apple iphone 7': 'apple-iphone-7',
    'apple iphone 7 plus': 'apple-iphone-7-plus',
    'apple iphone 8': 'apple-iphone-8',
    'apple iphone 8 plus': 'apple-iphone-8-plus',
    'apple iphone se 2020': 'apple-iphone-se-2020',
    'apple iphone se 2022': 'apple-iphone-se-2022',
    'oppo a17': 'oppo-a17',
    'oppo a17k': 'oppo-a17k',
    'oppo a18': 'oppo-a18',
    'oppo a38': 'oppo-a38',
    'oppo a58': 'oppo-a58',
    'oppo a78': 'oppo-a78-5g',
    'oppo a98 5g': 'oppo-a98',
    'oppo reno 8': 'oppo-reno8-5g',
    'oppo reno 8 pro': 'oppo-reno8-pro',
    'oppo reno 10': 'oppo-reno10',
    'oppo reno 10 pro': 'oppo-reno10-pro',
    'oppo reno 11': 'oppo-reno11',
    'oppo reno 11 pro': 'oppo-reno11-pro',
    'oppo find x7': 'oppo-find-x7',
    'tecno pop 7': 'tecno-pop-7',
    'tecno pop 8': 'tecno-pop-8',
    'tecno pop 9': 'tecno-pop-9',
    'tecno spark 10': 'tecno-spark-10',
    'tecno spark 10 pro': 'tecno-spark-10-pro',
    'tecno spark 20': 'tecno-spark-20',
    'tecno spark 20 pro': 'tecno-spark-20-pro',
    'tecno spark 20 pro plus': 'tecno-spark-20-pro-plus',
    'tecno camon 20': 'tecno-camon-20',
    'tecno camon 20 pro': 'tecno-camon-20-pro',
    'tecno camon 20 premier': 'tecno-camon-20-premier',
    'tecno pova 5': 'tecno-pova-5',
    'tecno pova 6 pro': 'tecno-pova-6-pro',
    'tecno phantom x2': 'tecno-phantom-x2',
    'tecno phantom x2 pro': 'tecno-phantom-x2-pro',
    'infinix smart 8': 'infinix-smart-8',
    'infinix smart 8 plus': 'infinix-smart-8-plus',
    'infinix hot 30': 'infinix-hot-30',
    'infinix hot 30 play': 'infinix-hot-30-play',
    'infinix hot 40': 'infinix-hot-40',
    'infinix hot 40 pro': 'infinix-hot-40-pro',
    'infinix zero 30': 'infinix-zero-30',
    'infinix zero 30 5g': 'infinix-zero-30',
    'infinix zero 40 5g': 'infinix-zero-40-5g',
    'infinix note 30': 'infinix-note-30',
    'infinix note 30 pro': 'infinix-note-30-pro',
    'infinix note 30 5g': 'infinix-note-30-5g',
    'infinix note 40': 'infinix-note-40',
    'apple iphone 18 pro': 'https://ak-asset.jarir.com/akeneo-prod/asset/6/a/4/e/6a4e0323aad6a3e3091eca43c25c3e3e286880ca_689700.jpg',
    'apple iphone 18 pro max': 'https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/iphone-18-pro-max.png',
    'infinix hot 10': 'infinix-hot-10',
    'infinix hot 12': 'infinix-hot-12',
    'infinix hot 20': 'infinix-hot-20',
    'infinix hot 50': 'infinix-hot-50',
    'infinix hot 50 pro': 'infinix-hot-50-pro',
    'infinix note 11': 'infinix-note-11',
    'infinix note 12': 'infinix-note-12',
    'infinix note 12 pro': 'infinix-note-12-pro',
    'infinix note 40 pro': 'infinix-note-40-pro',
    'infinix note 50': 'infinix-note-50',
    'infinix note 50 pro': 'infinix-note-50-pro',
    'infinix note 7': 'infinix-note-7',
    'infinix smart 5': 'infinix-smart-5',
    'infinix smart 7': 'infinix-smart-7',
    'infinix smart 9': 'infinix-smart-9',
    'infinix zero 40': 'infinix-zero-40',
    'infinix zero 8': 'infinix-zero-8',
    'infinix zero flip': 'infinix-zero-flip',
    'infinix zero ultra': 'infinix-zero-ultra',
    'infinix zero x pro': 'infinix-zero-x-pro',
    'itel a60': 'itel-a60',
    'itel a70': 'itel-a70',
    'itel a90': 'itel-a90',
    'itel p40': 'itel-p40',
    'itel p55': 'itel-p55',
    'itel p65': 'itel-p65',
    'itel s23': 'itel-s23',
    'itel s24': 'itel-s24',
    'itel vision 5': 'itel-vision-5',
    'nokia c32': 'nokia-c32',
    'nokia g22': 'nokia-g22',
    'nokia g60 5g': 'nokia-g60-5g',
    'nokia x30 5g': 'nokia-x30-5g',
    'oppo find x5': 'oppo-find-x5',
    'oppo find x6': 'oppo-find-x6',
    'oppo find x7 ultra': 'oppo-find-x7-ultra',
    'oppo a54': 'oppo-a54',
    'oppo a98': 'oppo-a98',
    'oppo f21 pro': 'oppo-f21-pro',
    'oppo f23': 'oppo-f23',
    'oppo reno 12': 'oppo-reno12',
    'poco f5': 'xiaomi-poco-f5',
    'poco f6 pro': 'xiaomi-poco-f6-pro',
    'poco m6 pro': 'xiaomi-poco-m6-pro',
    'poco x5 pro': 'xiaomi-poco-x5-pro',
    'poco x6 pro': 'xiaomi-poco-x6-pro',
    'redmi 12': 'xiaomi-redmi-12',
    'redmi 13': 'xiaomi-redmi-13',
    'redmi a3': 'xiaomi-redmi-a3',
    'redmi note 12': 'xiaomi-redmi-note-12',
    'redmi note 13 pro': 'xiaomi-redmi-note-13-pro-5g',
    'redmi note 14 pro': 'xiaomi-redmi-note-14-pro-5g',
    'samsung galaxy a01': 'samsung-galaxy-a01',
    'samsung galaxy a01 core': 'samsung-galaxy-a01-core',
    'samsung galaxy a02': 'samsung-galaxy-a02',
    'samsung galaxy a02s': 'samsung-galaxy-a02s',
    'samsung galaxy a03': 'samsung-galaxy-a03',
    'samsung galaxy a03 core': 'samsung-galaxy-a03-core',
    'samsung galaxy a03s': 'samsung-galaxy-a03s',
    'samsung galaxy a04': 'samsung-galaxy-a04',
    'samsung galaxy a04e': 'samsung-galaxy-a04e',
    'samsung galaxy a04s': 'samsung-galaxy-a04s',
    'samsung galaxy a10': 'samsung-galaxy-a10',
    'samsung galaxy a10s': 'samsung-galaxy-a10s',
    'samsung galaxy a11': 'samsung-galaxy-a11',
    'samsung galaxy a12': 'samsung-galaxy-a12',
    'samsung galaxy a16': 'samsung-galaxy-a16-4g',
    'samsung galaxy a16 5g': 'samsung-galaxy-a16-5g',
    'samsung galaxy a26 5g': 'samsung-galaxy-a26-5g',
    'samsung galaxy a33 5g': 'samsung-galaxy-a33-5g',
    'samsung galaxy a34 5g': 'samsung-galaxy-a34-5g',
    'samsung galaxy a35 5g': 'samsung-galaxy-a35-5g',
    'samsung galaxy a36 5g': 'samsung-galaxy-a36-5g',
    'samsung galaxy a50': 'samsung-galaxy-a50',
    'samsung galaxy a51': 'samsung-galaxy-a51',
    'samsung galaxy a51 5g': 'samsung-galaxy-a51-5g',
    'samsung galaxy a52': 'samsung-galaxy-a52',
    'samsung galaxy a52 5g': 'samsung-galaxy-a52-5g',
    'samsung galaxy a52s 5g': 'samsung-galaxy-a52s-5g',
    'samsung galaxy a53 5g': 'samsung-galaxy-a53-5g',
    'samsung galaxy a54 5g': 'samsung-galaxy-a54-5g',
    'samsung galaxy a55 5g': 'samsung-galaxy-a55-5g',
    'samsung galaxy a56 5g': 'samsung-galaxy-a56-5g',
    'samsung galaxy a72': 'samsung-galaxy-a72',
    'samsung galaxy a73 5g': 'samsung-galaxy-a73-5g',
    'samsung galaxy fold 1st gen': 'samsung-galaxy-fold',
    'samsung galaxy note 10': 'samsung-galaxy-note10',
    'samsung galaxy note 20': 'samsung-galaxy-note20-5g',
    'samsung galaxy note 20 ultra': 'samsung-galaxy-note20-ultra-5g',
    'samsung galaxy note 8': 'samsung-galaxy-note8',
    'samsung galaxy note 9': 'samsung-galaxy-note9',
    'samsung galaxy s20 fe 4g': 'samsung-galaxy-s20-fe',
    'samsung galaxy s20 fe 5g': 'samsung-galaxy-s20-fe',
    'samsung galaxy z flip': 'samsung-galaxy-z-flip',
    'samsung galaxy z flip 5g': 'samsung-galaxy-z-flip-5g',
    'samsung galaxy z flip3': 'samsung-galaxy-z-flip3-5g',
    'samsung galaxy z flip4': 'samsung-galaxy-z-flip4',
    'samsung galaxy z flip5': 'samsung-galaxy-z-flip5-5g',
    'samsung galaxy z flip6': 'samsung-galaxy-z-flip6',
    'samsung galaxy z flip7': 'samsung-galaxy-z-flip7',
    'samsung galaxy z flip8': 'samsung-galaxy-z-flip8',
    'samsung galaxy z fold2': 'samsung-galaxy-z-fold2-5g',
    'samsung galaxy z fold3': 'samsung-galaxy-z-fold3-5g',
    'samsung galaxy z fold4': 'samsung-galaxy-z-fold4',
    'samsung galaxy z fold5': 'samsung-galaxy-z-fold5-5g',
    'samsung galaxy z fold6': 'samsung-galaxy-z-fold6',
    'samsung galaxy z fold7': 'samsung-galaxy-z-fold7',
    'samsung galaxy z fold8': 'samsung-galaxy-z-fold8',
    'samsung galaxy z fold8 ultra': 'samsung-galaxy-z-fold8-ultra',
    'tecno camon 15': 'tecno-camon-15',
    'tecno camon 17': 'tecno-camon-17',
    'tecno camon 19': 'tecno-camon-19',
    'tecno camon 19 pro': 'tecno-camon-19-pro',
    'tecno camon 30': 'tecno-camon-30',
    'tecno camon 30 pro': 'tecno-camon-30-pro',
    'tecno camon 40': 'tecno-camon-40',
    'tecno phantom 8': 'tecno-phantom-8',
    'tecno phantom 9': 'tecno-phantom-9',
    'tecno phantom v flip': 'tecno-phantom-v-flip',
    'tecno phantom v fold': 'tecno-phantom-v-fold',
    'tecno phantom x': 'tecno-phantom-x',
    'tecno pop 10': 'tecno-pop-10',
    'tecno pop 5': 'tecno-pop-5',
    'tecno pova': 'tecno-pova',
    'tecno pova 3': 'tecno-pova-3',
    'tecno pova 5 pro': 'tecno-pova-5-pro',
    'tecno pova 6': 'tecno-pova-6',
    'tecno spark 30': 'tecno-spark-30',
    'tecno spark 40': 'tecno-spark-40',
    'tecno spark 5': 'tecno-spark-5',
    'tecno spark 8': 'tecno-spark-8',
    'xiaomi 13': 'xiaomi-13',
    'xiaomi 14': 'xiaomi-14',
    'xiaomi 15 ultra': 'xiaomi-15-ultra',
    'samsung galaxy note 10 plus': 'samsung-galaxy-note10-plus',
  };

  // Brand → group key and existing listing page. Samsung and Apple lead.
  const BRANDS = {
    'Samsung':      { key: 'samsung', page: '/samsung.html', rank: 0 },
    'Apple':        { key: 'apple',   page: '/iphone.html',  rank: 1 },
    'Google Pixel': { key: 'pixel',   page: '/pixel.html',   rank: 2 },
    'Oppo':         { key: 'oppo',    page: '/oppo.html',    rank: 3 },
    'Redmi':        { key: 'redmi',   page: '/redmi.html',   rank: 4 },
    'Xiaomi':       { key: 'redmi',   page: '/redmi.html',   rank: 5 },
    'Poco':         { key: 'redmi',   page: '/redmi.html',   rank: 6 },
    'Tecno':        { key: 'tecno',   page: '/tecno.html',   rank: 7 },
    'Infinix':      { key: 'infinix', page: '/infinix.html', rank: 8 },
    'itel':         { key: 'itel',    page: '/itel.html',    rank: 9 },
    'Nokia':        { key: 'nokia',   page: '/nokia.html',   rank: 10 }
  };

  const CATEGORIES = {
    'Phone':      { label: 'Phones',        page: '/',                  icon: '📱' },
    'Tablet':     { label: 'Tablets',       page: '/tablets.html',      icon: '📱' },
    'Laptop':     { label: 'Laptops',       page: '/laptops.html',      icon: '💻' },
    'TV':         { label: 'TVs',           page: '/tvs.html',          icon: '📺' },
    'Smartwatch': { label: 'Smartwatches',  page: '/smartwatches.html', icon: '⌚' },
    'Audio':      { label: 'Audio & Earbuds', page: '/audio.html',      icon: '🎧' },
    'Accessory':  { label: 'Accessories',   page: '/accessories.html',  icon: '🔌' }
  };

  const BRAND_ICONS = {
    'Samsung': '📱', 'Apple': '🍎', 'Google Pixel': '🔵', 'Oppo': '🟢', 'Redmi': '🟠',
    'Xiaomi': '🟠', 'Poco': '🟠', 'Tecno': '🟡', 'Infinix': '🟣', 'itel': '🔶', 'Nokia': '📞'
  };

  // ---------- text helpers ----------

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function normalise(value) {
    return String(value == null ? '' : value).toLowerCase()
      .replace(/(\d),(?=\d{3})/g, '$1') // 20,000mAh → 20000mah
      .replace(/\+/g, ' plus ')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  function slugify(value) {
    return normalise(value).replace(/\s+/g, '-');
  }

  // "Samsung" + "Galaxy S23"  → "Samsung Galaxy S23"
  // "Dell"    + "Dell XPS 15" → "Dell XPS 15" (brand not repeated)
  function fullName(brand, model) {
    const b = String(brand || '').trim();
    const m = String(model || '').trim();
    if (b === 'Google Pixel' && /^pixel\b/i.test(m)) return 'Google ' + m;
    if (m.toLowerCase().indexOf(b.toLowerCase() + ' ') === 0) return m;
    return (b + ' ' + m).trim();
  }

  function formatUGX(amount) {
    return 'UGX ' + Number(amount).toLocaleString('en-US');
  }

  function priceText(p) {
    return p.priceMax ? formatUGX(p.price) + ' – ' + Number(p.priceMax).toLocaleString('en-US') : formatUGX(p.price);
  }

  function legacyPhoto(title) {
    const slug = LEGACY_PHOTOS[normalise(title)];
    if (!slug) return null;
    if (/^https?:\/\//i.test(slug)) return slug;
    const source = LEGACY_PHOTO_BASE + slug + '.jpg';
    // Use the same responsive WebP optimization as the brand catalogue pages.
    return 'https://images.weserv.nl/?url=' + encodeURIComponent(source) +
      '&w=640&h=640&fit=contain&output=webp&q=82';
  }

  // Model-specific laptop fallbacks shared by catalogue cards, product pages
  // and the product sitemap. Admin-uploaded image_url always takes priority.
  // Keep this list conservative: unmatched models retain the honest placeholder.
  const LAPTOP_IMAGE_FALLBACKS = {
    acer: {
      'aspire 5': 'https://fujiokadistribuidor.vteximg.com.br/arquivos/ids/418178',
      'nitro 5': 'https://nvs.tn-cdn.net/2023/09/acer-nitro-5-tiger-2022-an515-58-50d2.jpg',
      'swift go': 'https://hnau.imgix.net/media/catalog/product/a/c/acer-swift-go-14-sfg14-71-sfg14-71t-with-fingerprint-with-backlit-wallpaper-win11-pure-silver-02.jpg',
      'predator helios neo 16': 'https://laptopmarket.az/image/cache/catalog/NOUTBUKLAR/ACER/NH.QRFER.001/Acer%20Predator%20Helios%20Neo%2016%20PHN16-72-94N9%20NH.QRFER.001-baki-550x550.jpg'
    },
    apple: {
      'macbook air m1': 'https://basselectronics.ca/cdn/shop/products/MGN63LL_1200x.jpg?v=1637980344',
      'macbook air m2': 'https://www.apple.com/newsroom/images/product/mac/standard/Apple-WWDC22-MacBook-Air-hero-220606_big.jpg.large_2x.jpg',
      'macbook air m4': 'https://sidewalk-pro.s3-us-west-2.amazonaws.com/images/0448267b-711d-40e9-b002-09717666838f',
      'macbook pro 16 inch m4 max': 'https://media-cdn.bnn.in.th/443912/MacBook_Pro_16-inch_M4_Pro_or_Max_chip_Space_Black_1.jpg',
      'macbook pro m1 pro': 'https://buytec.it/cdn/shop/products/apple-apple-macbook-pro-16-m1-max-10-cpu-32-gpu-64gb-1tb-2021-b-7155403-b2-39534899986672_2048x2048.jpg?v=1676307721'
    },
    asus: {
      'zenbook 14 oled': 'https://press.asus.com/assets/w_1024%2Ch_1024/81924e9b-0644-4e0f-85eb-c5e748f84180/ASUS%20Zenbook%2014%20OLED_UX3405MA_Product%20photo_3S_Foggy%20Silver_03.PNG'
    },
    dell: {
      'latitude 5400': 'https://pro-jex.de/media/image/product/14521/lg/dell-latitude-5400.png',
      'latitude 5420': 'https://cdn.idealo.com/folder/Product/201733/3/201733394/s2_produktbild_max/dell-latitude-5420-767n6.jpg'
    },
    hp: {
      'elitebook 840 g7': 'https://img.pccomponentes.com/articles/1086/10861483/1979-hp-elitebook-840-g7-intel-core-i7-i7-10610u-16gb-512gb-ssd-14-9e897208-814b-46f9-8ff1-2e377756c956.jpg',
      'elitebook 840 g9': 'https://www.mediaexpert.pl/media/cache/resolve/gallery/images/38/3836986/Laptop-HP-EliteBook-840-G9-1.jpg',
      'elitebook 840 g10': 'https://coremarketcomputers.ae/cdn/shop/files/819F9EA.png?v=1760610377'
    },
    lenovo: {
      'thinkpad t480': 'https://images-cdn.ubuy.co.in/63513a37f69e5e1e8f6a69b4-used-lenovo-thinkpad-t480-14-hd.jpg'
    }
  };

  function laptopFallbackPhoto(row) {
    if (!row || String(row.category || '').toLowerCase() !== 'laptop' ||
        !['brand new', 'uk used'].includes(String(row.condition || '').trim().toLowerCase())) return null;
    const brand = String(row.brand || '').trim().toLowerCase();
    const map = LAPTOP_IMAGE_FALLBACKS[brand];
    if (!map) return null;
    let model = String(row.model || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    const prefix = brand.replace(/[^a-z0-9]+/g, ' ').trim();
    if (prefix) model = model.replace(new RegExp('^' + prefix + ' '), '');
    model = model.replace(/\b\d+\s?gb\b/g, ' ').replace(/\s+/g, ' ').trim();
    const key = Object.keys(map).sort((a, b) => b.length - a.length)
      .find(candidate => model === candidate || model.startsWith(candidate + ' '));
    return key ? map[key] : null;
  }

  // Exact-model audio and tablet/watch fallbacks shared with server pages and sitemap.
  const AUDIO_IMAGE_FALLBACKS = {
    apple: {
      'airpods 2nd gen': 'https://content.macstore.mx/img/sku/accapp701_FZ.jpg',
      'airpods 3rd gen': 'https://cdn.shopify.com/s/files/1/0525/9290/2303/products/MME73_1600x.jpg?v=1635329076',
      'airpods 4 with anc': 'https://app-area.riointernational.com.bd/productImages/ZCynf1734524717.png',
      'airpods pro 2nd gen': 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MTJV3?wid=1000&hei=1000&fmt=jpeg&qlt=90&.v=1694014871985',
      'airpods max': 'https://i.ebayimg.com/images/g/bNcAAeSwS~5pjivm/s-l1200.png'
    },
    samsung: {
      'buds fe': 'https://resized-images.tiendamia.com/TMWIDTHxTMHEIGHT/marketplace_manager_service/production/product_362d2da2_mirakl_image_1_large.jpg',
      'buds2': 'https://hotline.ua/img/tx/292/2923508675.jpg',
      'buds2 pro': 'https://connecteddevices.co.za/cdn/shop/products/LD0005969904_700x700.jpg?v=1669115141',
      'buds3 pro': 'https://service.pcconnection.com/images/inhouse/9839014E-0543-4CF6-9189-F32E52FE57EE.jpg?downsize=800%3A%2A&interpolation=lanczos-none'
    },
    jbl: {
      'tune buds': 'https://www.jbl.com.au/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw14ea1478/01.JBL_Tune%20Buds_Product%20Image_Hero_Black.png',
      'charge 5': 'https://media.guitarcenter.com/is/image/MMGS7/L86965000001000-00-2000x2000.jpg',
      'flip 6': 'https://in.jbl.com/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw08652a69/3_JBL_FLIP6_FRONT_BLACK_29509_x2.png?sh=1605&sw=1605',
      'xtreme 3': 'https://www.kjell.com/globalassets/productimages/917218_24814_01.jpg?format=jpg&h=960&mode=pad&w=960',
      'partybox 310': 'https://kr.jbl.com/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw50976b6f/JBL_PartyBox_310_Hero_0176_x3.png',
      'partybox 710': 'https://www.germanos.gr/images/type6/20408693/20408693_BluetoothJBLPartyBox710_medium_1.png',
      'tour one': 'https://www.jbl.se/dw/image/v2/BFND_PRD/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw7a69268f/JBL_TOUR_ONE_BLK_Hero.png?sh=680&sw=680'
    },
    sony: {
      'wf 1000xm5': 'https://www.istudio.store/cdn/shop/files/SonyWF-1000XM5-Black._001.jpg?v=1733912717&width=823',
      'wh 1000xm4': 'https://www.buyitdirect.ie/Images/WH1000XM4B.CE7_1_12455218_Supersize.jpg?v=15',
      'wh 1000xm5': 'https://pcdiga-prod.eu.saleor.cloud/media/thumbnails/products/P044643_4402f3bd_thumbnail_1024.jpg'
    },
    anker: {
      'soundcore motion': 'https://i5.walmartimages.com/asr/3b545d73-4892-44bc-910c-e89360643bce.646eab804f27aa3cf48fad6dfd5aa554.jpeg',
      'soundcore boom 2': 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/811ff2bd-b522-46c7-9574-7cdabb9aadf0.png%3BmaxHeight%3D1920%3BmaxWidth%3D900?format=webp'
    }
  };

  const DEVICE_IMAGE_FALLBACKS = {
    apple: {
      'ipad pro 13': 'https://fdn2.gsmarena.com/vv/bigpic/apple-ipad-pro-13-2024.jpg',
      'ipad pro 11': 'https://fdn2.gsmarena.com/vv/bigpic/apple-ipad-pro-11-2024.jpg',
      'ipad air 13': 'https://fdn2.gsmarena.com/vv/bigpic/apple-ipad-air-13-2024.jpg',
      'ipad air 11': 'https://fdn2.gsmarena.com/vv/bigpic/apple-ipad-air-11-2024.jpg',
      'ipad 10': 'https://fdn2.gsmarena.com/vv/bigpic/apple-ipad-10-2022.jpg',
      'ipad mini': 'https://fdn2.gsmarena.com/vv/bigpic/apple-ipad-mini-2021.jpg',
      'watch ultra 2': 'https://fdn2.gsmarena.com/vv/bigpic/apple-watch-ultra-2.jpg',
      'watch series 10': 'https://fdn2.gsmarena.com/vv/bigpic/apple-watch-series-10.jpg',
      'watch series 9': 'https://fdn2.gsmarena.com/vv/bigpic/apple-watch-series-9.jpg',
      'watch se': 'https://fdn2.gsmarena.com/vv/bigpic/apple-watch-se-2022.jpg'
    },
    samsung: {
      'tab s10 ultra': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-tab-s10-ultra.jpg',
      'tab s10 plus': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-tab-s10-plus.jpg',
      'tab s10': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-tab-s10.jpg',
      'tab s9 ultra': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-tab-s9-ultra.jpg',
      'tab s9 fe': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-tab-s9-fe.jpg',
      'tab s9': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-tab-s9.jpg',
      'tab a9 plus': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-tab-a9-plus.jpg',
      'tab a9': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-tab-a9.jpg',
      'watch ultra': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-watch-ultra.jpg',
      'watch7': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-watch7.jpg',
      'watch 7': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-watch7.jpg',
      'watch6 classic': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-watch6-classic.jpg',
      'watch6': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-watch6.jpg',
      'watch 6': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-watch6.jpg'
    },
    xiaomi: {
      'pad 7 pro': 'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-pad-7-pro.jpg',
      'pad 7': 'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-pad-7.jpg',
      'pad 6': 'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-pad-6.jpg',
      'smart band 9': 'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-smart-band-9.jpg'
    }
  };

  function normalizedFallbackModel(row) {
    let model = String(row.model || '').toLowerCase().replace(/\\+/g, ' plus ').replace(/[^a-z0-9]+/g, ' ');
    const brand = String(row.brand || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    if (brand) model = model.replace(new RegExp('^' + brand + ' '), '');
    model = model.replace(/^(google pixel|pixel|galaxy |apple watch )/, '');
    model = model.replace(/\\b(32|64|128|256|512|1024)\\s?gb\\b/g, ' ')
      .replace(/\\b(2|3|4|6|8|12|16)\\s?gb\\s?ram\\b/g, ' ')
      .replace(/\\s+/g, ' ').trim();
    if (String(row.category || '').toLowerCase() === 'smartwatch' && brand === 'apple') {
      if (/^se 1st gen\\b/.test(model)) return '';
      if (/^(series |ultra|se\\b)/.test(model)) model = 'watch ' + model;
    }
    return model;
  }

  function mappedFallback(map, model) {
    if (!map || !model) return null;
    const key = Object.keys(map).sort((a, b) => b.length - a.length)
      .find(candidate => model === candidate || model.startsWith(candidate + ' '));
    return key ? map[key] : null;
  }

  function audioFallbackPhoto(row) {
    if (!row || String(row.category || '').toLowerCase() !== 'audio' ||
        !['brand new', 'uk used'].includes(String(row.condition || '').trim().toLowerCase())) return null;
    const map = AUDIO_IMAGE_FALLBACKS[String(row.brand || '').trim().toLowerCase()];
    return mappedFallback(map, normalizedFallbackModel(row));
  }

  function deviceFallbackPhoto(row) {
    if (!row || !['tablet', 'smartwatch'].includes(String(row.category || '').toLowerCase()) ||
        !['brand new', 'uk used'].includes(String(row.condition || '').trim().toLowerCase())) return null;
    const map = DEVICE_IMAGE_FALLBACKS[String(row.brand || '').trim().toLowerCase()];
    return mappedFallback(map, normalizedFallbackModel(row));
  }

  // ---------- database rows → products ----------

  // Returns null for rows that must not be shown (no confirmed price).
  function optimizedPhoto(source) {
    const remote = String(source || '');
    if (!remote.startsWith('http://') && !remote.startsWith('https://')) return source;
    if (remote.includes('images.weserv.nl')) return source;
    return 'https://images.weserv.nl/?url=' + encodeURIComponent(remote) +
      '&w=800&h=800&fit=contain&output=webp&q=82';
  }

  function toProduct(row) {
    if (!row || !row.brand || !row.model || !(Number(row.price) > 0)) return null;
    const title = fullName(row.brand, row.model);
    const category = row.category || 'Phone';
    const brand = BRANDS[row.brand];
    const price = Number(row.price);
    const priceMax = Number(row.price_max) > price ? Number(row.price_max) : null;
    const sourceImage = row.image_url || (category === 'Phone' || category === 'Audio' ? legacyPhoto(title) : null) || laptopFallbackPhoto(row) || audioFallbackPhoto(row) || deviceFallbackPhoto(row);
    // A discount is only shown when the shop recorded a real earlier price.
    const oldPrice = Number(row.original_price) > price ? Number(row.original_price) : null;
    return {
      id: row.id,
      brand: row.brand,
      model: row.model,
      title: title,
      slug: slugify(title),
      category: category,
      group: category === 'Phone' ? (brand ? brand.key : 'other') : (category === 'Accessory' ? 'accessories' : category.toLowerCase()),
      cond: row.condition || '',
      storage: row.storage || '',
      ram: row.ram || '',
      colour: row.colour || '',
      series: row.series || '',
      specsNote: row.specs || '',
      description: row.description || '',
      price: price,
      priceMax: priceMax,
      oldPrice: oldPrice,
      soldOut: row.stock === 0,
      featured: !!row.featured,
      hotDeal: !!row.is_hot_deal,
      image: optimizedPhoto(sourceImage),
      ownPhoto: !!row.image_url,
      icon: (category === 'Phone' ? BRAND_ICONS[row.brand] : (CATEGORIES[category] || {}).icon) || '📱',
      updatedAt: row.updated_at || null
    };
  }

  function specsList(p) {
    const list = [];
    if (p.storage) list.push(['Storage', p.storage]);
    if (p.ram) list.push(['RAM', p.ram]);
    if (p.colour) list.push(['Colour', p.colour]);
    if (p.series) list.push(['Series', p.series]);
    if (p.specsNote && p.specsNote !== p.series) list.push(['Details', p.specsNote]);
    return list;
  }

  function specsLine(p) {
    return [p.storage, p.ram && p.ram + ' RAM', p.colour, p.specsNote]
      .filter(Boolean).join(' · ');
  }

  // Label used in the cart and in WhatsApp messages.
  function orderName(p) {
    return [p.title, p.storage].filter(Boolean).join(' ') + (p.cond ? ' (' + p.cond + ')' : '');
  }

  function whatsappLink(message) {
    return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(message);
  }

  function orderLink(p) {
    return whatsappLink('Hello Essimu Uganda, I want to order: ' + orderName(p) + ' - ' + priceText(p));
  }

  function listingPage(p) {
    if (p.category === 'Phone') return BRANDS[p.brand] ? BRANDS[p.brand].page : '/';
    return CATEGORIES[p.category] ? CATEGORIES[p.category].page : '/';
  }

  // ---------- product pages ----------

  const PAGE_CATEGORIES = ['Phone', 'Tablet', 'Laptop', 'Smartwatch', 'Audio', 'TV', 'Accessory'];

  // A product gets its own page only when there is real information to
  // put on it (a price plus at least one confirmed detail). Everything
  // else stays on the listing pages, so there are no thin or empty pages.
  function hasOwnPage(p) {
    return PAGE_CATEGORIES.indexOf(p.category) !== -1 && p.price > 0 &&
      !!(p.storage || p.ram || p.colour || p.description || (p.specsNote && p.specsNote !== p.series));
  }

  // e.g. /product/samsung-galaxy-s23-ultra-256gb-uk-used-4/
  // The trailing number is the database id, so the address stays unique
  // and keeps working if the wording of the name is tidied later.
  function productPath(p) {
    const named = slugify([p.title, p.storage, p.cond].filter(Boolean).join(' '));
    // Canonical product routes are slashless to match the Vercel rewrite.
    // A permanent redirect in vercel.json preserves old trailing-slash links.
    return '/product/' + named + '-' + p.id;
  }

  function idFromSlug(slug) {
    const match = /-(\d+)$/.exec(String(slug || '').replace(/\/+$/, ''));
    return match ? Number(match[1]) : null;
  }

  // Default shop order: items the owner marked "featured" first, then
  // Samsung and Apple alternating, then other brands. Newest/highest
  // priced models lead within each brand.
  function defaultOrder(products) {
    const byPrice = (a, b) => b.price - a.price || a.id - b.id;
    const interleave = lists => {
      const out = [];
      const longest = lists.reduce((n, l) => Math.max(n, l.length), 0);
      for (let i = 0; i < longest; i++) lists.forEach(l => { if (l[i]) out.push(l[i]); });
      return out;
    };
    const brandList = (list, name) => list.filter(p => p.brand === name).sort(byPrice);
    const arrange = list => {
      const leaders = interleave([brandList(list, 'Samsung'), brandList(list, 'Apple')]);
      const others = Object.keys(BRANDS).filter(n => n !== 'Samsung' && n !== 'Apple').map(n => brandList(list, n));
      const unknown = list.filter(p => !BRANDS[p.brand]).sort(byPrice);
      return leaders.concat(interleave(others), unknown);
    };
    return arrange(products.filter(p => p.featured)).concat(arrange(products.filter(p => !p.featured)));
  }

  // ---------- search ----------

  // Common spellings and everyday words customers type.
  const ALIASES = {
    samsang: 'samsung', samsumg: 'samsung', samung: 'samsung', sumsung: 'samsung', sam: 'samsung',
    iphon: 'iphone', iphones: 'iphone', ipone: 'iphone', ifone: 'iphone', aiphone: 'iphone',
    tekno: 'tecno', techno: 'tecno', tecknno: 'tecno',
    infinex: 'infinix', infinics: 'infinix', infnix: 'infinix',
    redme: 'redmi', readmi: 'redmi', xiomi: 'xiaomi', pixle: 'pixel', pixcel: 'pixel',
    opo: 'oppo', nokya: 'nokia',
    labtop: 'laptop', laptops: 'laptop', lapto: 'laptop', computer: 'laptop', computers: 'laptop',
    tvs: 'tv', television: 'tv', televisions: 'tv',
    watches: 'watch', smartwatches: 'smartwatch',
    earphone: 'audio', earphones: 'audio', headphone: 'audio', headphones: 'audio',
    earbud: 'audio', earbuds: 'audio', speakers: 'speaker',
    chargers: 'charger', cables: 'cable', covers: 'case', cover: 'case', cases: 'case',
    protector: 'glass', protectors: 'glass', powerbanks: 'powerbank',
    secondhand: 'used', refurbished: 'used', phones: 'phone', smartphone: 'phone', smartphones: 'phone'
  };
  const IGNORED = { for: 1, in: 1, the: 1, a: 1, price: 1, prices: 1, uganda: 1, kampala: 1, buy: 1, gb: 1 };

  const searchIndex = new WeakMap();
  function indexFor(p) {
    let entry = searchIndex.get(p);
    if (!entry) {
      const categoryWords = p.category === 'Phone' ? 'phone smartphone' :
        p.category === 'Smartwatch' ? 'smartwatch watch' :
        p.category + ' ' + ((CATEGORIES[p.category] || {}).label || '');
      const text = normalise([p.title, p.brand, p.model, p.storage, p.ram && p.ram + ' ram', p.colour,
        p.cond, categoryWords, p.series, p.specsNote, /\dmah\b/i.test(p.model) && 'powerbank'].filter(Boolean).join(' '));
      entry = {
        words: text.split(' '),
        squashed: normalise(p.title + ' ' + p.storage).replace(/ /g, ''),
        title: normalise(p.title),
        model: normalise(p.model)
      };
      searchIndex.set(p, entry);
    }
    return entry;
  }

  function queryTokens(query) {
    const cleaned = normalise(String(query).toLowerCase()
      .replace(/power\s*bank/g, 'powerbank')
      .replace(/second[\s-]*hand/g, 'secondhand')
      .replace(/(\d+)\s*(gb|tb)\b/g, '$1$2'));
    return cleaned.split(' ').filter(Boolean)
      .map(t => ALIASES[t] || t)
      .filter(t => !IGNORED[t]);
  }

  // True when the two words differ by at most one typing mistake.
  function oneEditApart(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0, j = 0, edits = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++edits > 1) return false;
      if (a.length === b.length && a[i] === b[j + 1] && a[i + 1] === b[j]) { i += 2; j += 2; continue; }
      if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; }
    }
    return edits + (a.length - i) + (b.length - j) <= 1;
  }

  function matchScore(p, tokens, squashedQuery, fuzzy) {
    const e = indexFor(p);
    let score = 0;
    for (const token of tokens) {
      if (e.words.indexOf(token) !== -1) score += 3;
      else if (e.words.some(w => w.indexOf(token) === 0)) score += 2;
      else if (fuzzy && token.length >= 4 && /^[a-z]+$/.test(token) && e.words.some(w => oneEditApart(token, w))) score += 1;
      else {
        // "s23ultra" or "iphone15pro" typed without spaces
        return squashedQuery.length >= 3 && e.squashed.indexOf(squashedQuery) !== -1 ? 1 : 0;
      }
    }
    const joined = tokens.join(' ');
    if (e.title === joined || e.model === joined) score += 20;
    else if ((' ' + e.title + ' ').indexOf(' ' + joined + ' ') !== -1) score += 6;
    return score;
  }

  // Returns matching products, best first; `products` order breaks ties.
  function search(products, query) {
    const tokens = queryTokens(query);
    if (!tokens.length) return [];
    const squashed = normalise(query).replace(/ /g, '');
    for (const fuzzy of [false, true]) {
      const hits = [];
      products.forEach((p, i) => {
        const score = matchScore(p, tokens, squashed, fuzzy);
        // Shorter titles win ties so "iPhone 15" ranks above "iPhone 15 Pro Max".
        if (score) hits.push({ p, score, i, len: indexFor(p).title.length });
      });
      if (hits.length) {
        return hits.sort((a, b) => b.score - a.score || a.len - b.len || a.i - b.i).map(h => h.p);
      }
    }
    return [];
  }

  function isRepairQuery(query) {
    return /\b(repair|repairs|fix|fixing|broken|crack|cracked|replace|replacement)\b/i.test(query);
  }

  // ---------- loading ----------

  const CACHE_KEY = 'essimu_catalogue_v1';
  const CACHE_TTL_MS = 3 * 60 * 1000; // short, so admin price edits show quickly

  function readCache() {
    try {
      const entry = JSON.parse(root.sessionStorage.getItem(CACHE_KEY));
      return entry && Array.isArray(entry.rows) ? entry : null;
    } catch (e) { return null; }
  }

  function writeCache(rows) {
    try { root.sessionStorage.setItem(CACHE_KEY, JSON.stringify({ rows, ts: Date.now() })); } catch (e) { /* optional */ }
  }

  // All active rows, in pages of 1000 (the API's default row limit).
  async function fetchRows(options) {
    const rows = [];
    const size = 1000;
    for (let from = 0; ; from += size) {
      const url = SUPABASE_URL + '/rest/v1/products?select=' + COLUMNS +
        '&active=eq.true&order=id.asc&limit=' + size + '&offset=' + from;
      const response = await fetch(url, Object.assign({
        headers: { apikey: PUBLISHABLE_KEY, Authorization: 'Bearer ' + PUBLISHABLE_KEY }
      }, options));
      if (!response.ok) throw new Error('Product request failed: ' + response.status);
      const page = await response.json();
      rows.push.apply(rows, page);
      if (page.length < size) return rows;
    }
  }

  // Browser: cached for a few minutes; falls back to the last copy if
  // the network fails, and throws only when there is nothing to show.
  async function load() {
    const cached = readCache();
    if (cached && Date.now() - cached.ts < CACHE_TTL_MS) return cached.rows.map(toProduct).filter(Boolean);
    try {
      const signal = root.AbortSignal && root.AbortSignal.timeout ? root.AbortSignal.timeout(15000) : undefined;
      const rows = await fetchRows({ signal });
      writeCache(rows);
      return rows.map(toProduct).filter(Boolean);
    } catch (error) {
      if (cached) return cached.rows.map(toProduct).filter(Boolean);
      throw error;
    }
  }

  root.EssimuCatalogue = {
    SITE_URL, BRANDS, CATEGORIES,
    escapeHtml, normalise, slugify, fullName, formatUGX, priceText,
    hasOwnPage, productPath, idFromSlug, PAGE_CATEGORIES, COLUMNS,
    toProduct, specsList, specsLine, orderName, orderLink, whatsappLink, listingPage,
    defaultOrder, search, isRepairQuery, fetchRows, load
  };
})(typeof window !== 'undefined' ? window : globalThis);
