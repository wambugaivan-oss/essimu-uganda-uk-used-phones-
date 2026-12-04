'use strict';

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
    'macbook air m3': 'https://www.sathya.store/img/product/JunC8uNKpvguyZnZ.png',
    'macbook air m4': 'https://sidewalk-pro.s3-us-west-2.amazonaws.com/images/0448267b-711d-40e9-b002-09717666838f',
    'macbook pro m1': 'https://api.technodom.kz/f3/api/v1/images/230871_1.jpg',
    'macbook pro m2': 'https://creativehub.teliacompany.com/m/2cd1df17d830d83a/webimage-9109281-21r6pckGrOLQYdzejLbIqr.png',
    'macbook pro m3': 'https://www.laptopsdirect.co.uk/Images/MTL83BA_1_Supersize.png?height=750&v=15&width=750',
    'macbook pro m4': 'https://assets.getmobil.com/uploads/ab78e786-55ef-41cc-a7ff-76065f13973d/getmobil-apple-macbook-pro-14-2024-uzay-siyahi-1-.webp',
    'macbook pro 16 inch m4 max': 'https://media-cdn.bnn.in.th/443912/MacBook_Pro_16-inch_M4_Pro_or_Max_chip_Space_Black_1.jpg',
    'macbook pro m1 pro': 'https://buytec.it/cdn/shop/products/apple-apple-macbook-pro-16-m1-max-10-cpu-32-gpu-64gb-1tb-2021-b-7155403-b2-39534899986672_2048x2048.jpg?v=1676307721'
  },
  asus: {
    'expertbook b5': 'https://media.ldlc.com/r1600/ld/products/00/06/29/87/LD0006298713.jpg',
    'zenbook 14 oled': 'https://press.asus.com/assets/w_1024%2Ch_1024/81924e9b-0644-4e0f-85eb-c5e748f84180/ASUS%20Zenbook%2014%20OLED_UX3405MA_Product%20photo_3S_Foggy%20Silver_03.PNG',
    'rog strix g16': 'https://in.store.asus.com/media/catalog/product/g/6/g614ji-bg711ws_1_.jpg',
    'vivobook 15 oled': 'https://www.cdrmarket.cz/imgcache/6/8/pi54-185-m1505-oled249w-Vivobook-15-OLED-X1505V-M1505Y-noftp-1_-1_-1_236320.jpg',
    'tuf gaming f17': 'https://i5.walmartimages.com/seo/TUF-Gaming-F17-17-3-Full-HD-Gaming-Laptop-Intel-Core-i7-i7-13620H-NVIDIA-GeForce-RTX-4060-8-GB-1TB-SSD-Windows-11-Home-FX707VV-RB74_0766ce11-bc10-4e50-b5a1-393339b235c7.438f61f598bbbf730c3185f11a83e80c.jpeg',
    'rog zephyrus duo': 'https://f00.esfr.pl/foto/4/139005234201/37923363e959a544b29b87b9b4b1fd09/asus-laptop-gx650-16-r9-64gb-4tb-4090-w11p%2C139005234201_5.webp'
  },
  dell: {
    'g15': 'https://product.hstatic.net/200000722513/product/2078_2876146b169ea38fc161527a5d238e70_c5092f1c8a5b4a2b92d2df5725b30b30_ba403bfc7ed3435b876f0788753d0beb_master.jpg',
    'inspiron 14': 'https://i.dell.com/is/image/DellContent/content/dam/images/products/laptops-and-2-in-1s/inspiron/14-5440-metal-non-touch/in5440nt-cnb-05000ff095-ice-bl-fpr-metal.psd?%24S7-480wide%24=&layer=1&perspective=640%2C672%2C3356%2C672%2C3356%2C2380%2C640%2C2380&pos=-323%2C-593&src=is%7BDellContent%2Fadobestock-723780401%3Fsize%3D4000%2C4000%7D',
    'inspiron 15': 'https://cdn.vatanbilgisayar.com/Upload/PRODUCT/dell/thumb/150490-1_large.jpg',
    'inspiron 16': 'https://external.webstorage.gr/mmimages/image/21/98/85/60/1958986-DELL-NEWW-hero-560x560.jpg',
    'vostro 3400': 'https://benson.ph/cdn/shop/products/dv3400nt_cnb_05000ff090_bk.jpg?v=1614132166',
    'xps 13': 'https://r3new.com/cdn/shop/files/Dell_XPS_13_9380_13.3_Laptop_-_i7-8565U_-_16GB_RAM_-_512GB_SSD_-_Silver.png?v=1725998618&width=1600',
    'xps 15': 'https://bizweb.dktcdn.net/thumb/1024x1024/100/318/659/products/dell-xps-15-9520-2022-h1-41zn-4a-jpeg-b29b3731-eb4b-4f75-a5bf-b8ffcf0280e0.jpg?v=1665641677520',
    'xps 17': 'https://media.officedepot.com/images/f_auto%2Cq_auto%2Ce_sharpen%2Ch_450/products/9423561/9423561_o51_et_11690337/9423561',
    'latitude 5400': 'https://pro-jex.de/media/image/product/14521/lg/dell-latitude-5400.png',
    'latitude 5420': 'https://cdn.idealo.com/folder/Product/201733/3/201733394/s2_produktbild_max/dell-latitude-5420-767n6.jpg',
    'latitude 7420': 'https://www.cto-technology.com/cdn/shop/files/7420bk-1.jpg?v=1757362979',
    'latitude 7430': 'https://www.laptopsdirect.co.uk/Images/MR02Y_1_12430730_Supersize.jpg?v=5',
    'alienware x16': 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6560/6560994cv1d.jpg',
    'xps 13 plus': 'https://benson.ph/cdn/shop/products/xs9320t-cnb-00005ff090-sl.jpg?v=1674269600',
    'alienware m15 r4': 'https://www.notebookcheck.net/fileadmin/Notebooks/Alienware/m15_R4/Alienware_m15_R4_4.jpg',
    'latitude 5440': 'https://i.dell.com/is/image/DellContent/content/dam/images/products/laptops-and-2-in-1s/latitude/14-5440-non-touch/la5440nt-rgb-cnb-00000ff090-gy.psd?fmt=jpg&hei=2629&wid=4210',
    'precision 5560': 'https://data.gigacomputer.cz/Dell/Precision%205560/55601.jpg',
    'precision 5570': 'https://metrocs.co.uk/cdn/shop/files/99549580_1397707190_1024x1024%402x.jpg?v=1719488311',
    'vostro 3530': 'https://teknoraks.com.tr/cdn/shop/files/dell-vostro-3530-n1601pvnb3530u-i7-1355u-15-6-fullhd-freedos-tasinabilir-bilgisayar-318962.jpg?v=1724307540&width=1445',
    'precision 3520': 'https://cdn.cs.1worldsync.com/c3/00/c3006d91-368e-41d5-a960-457b741297b3.jpg'
  },
  hp: {
    'envy 13': 'https://storage.micromagma.ma/micromagma/f75975af70c2ccdb6eaef469fb0248df.jpg',
    'envy x360 i7 12th gen': 'https://product.hstatic.net/1000233206/product/hp-envy-x360-13-bf0090tu-76b13pa-i7-1250u-2_c676a3122a714bb085c50a91528d2e09_1024x1024.png',
    'omen transcend 16': 'https://laptopmedia.com/wp-content/uploads/2024/01/1-5-e1683108680523-680x600.jpg',
    'spectre x360 13': 'https://jp.ext.hp.com/content/dam/jp-ext-hp-com/jp/ja/ec/notebooks/personal/spectre_x360_13_aw0000/images/move14_full.jpg',
    'spectre x360 16': 'https://www.stephanis.com.cy/media/products/LAT_2593034926711.jpg?dimensions=1000x1000',
    'elitebook 840 g5': 'https://www.laptopsdirect.co.uk/Images/3JX27EA_1_supersize.jpg?v=2',
    'elitebook 840 g7': 'https://img.pccomponentes.com/articles/1086/10861483/1979-hp-elitebook-840-g7-intel-core-i7-i7-10610u-16gb-512gb-ssd-14-9e897208-814b-46f9-8ff1-2e377756c956.jpg',
    'elitebook 840 g9': 'https://www.mediaexpert.pl/media/cache/resolve/gallery/images/38/3836986/Laptop-HP-EliteBook-840-G9-1.jpg',
    'elitebook 840 g10': 'https://coremarketcomputers.ae/cdn/shop/files/819F9EA.png?v=1760610377',
    'omen 16': 'https://cdn.leroymerlin.com.br/products/hp_omen_16_%C2%B7_intel_12a_geracao_i7_12700h_rtx_3070_tela_16_fh_1570835109_9e8c_600x600.jpg',
    'probook 450 g9': 'https://cdn.ratake.com/md5_28728277bc76860048d5f28789cc48b2.jpg',
    'victus 15': 'https://www.compuzone.com.ec/images/thumbs/0045428_laptop-hp-victus-15-fb3012la-156-full-hd-amd-ryzen-5-8645hs-8gbram-rtx-3060-6gb-512gb-ssd-gris-oscur.png',
    'probook 440 g7': 'https://rondamo.co.ke/photok/669364.png',
    'zbook fury g9': 'https://cl-media.hptiendaenlinea.com/catalog/product/cache/74c1057f7991b4edb2bc7bdaa94de933/6/Y/6Y3E6LA-1_T1690304354.png',
    'zbook 15 g5': 'https://www.untech.co.uk/wp-content/uploads/2023/03/HP-ZBook-15-G5.jpg',
    'chromebook 14': 'https://laptopmedia.com/wp-content/uploads/2020/05/3-2-e1590653701248.jpg',
    'pavilion 14': 'https://images.hindustantimes.com/tech/img/2021/12/06/1600x900/hp_pavilion_14_1638785813531_1638785813685.jpg',
    'pavilion 15': 'https://laptopmedia.com/wp-content/uploads/2022/01/5-1-e1642680226284.jpg',
    'pavilion plus 14': 'https://www.notebookcheck.net/fileadmin/Notebooks/HP/Pavilion_Plus_14_2023/HP_Pavilion_Plus_14_2023_4.jpg'
  },
  lenovo: {
    'ideapad 3': 'https://static-01.daraz.lk/p/cb9486856d46868062db08cc612cd61c.jpg',
    'ideapad slim 5': 'https://www.prostore.ro/images/products/img_202103200752/101399/normal/laptop-lenovo-ideapad-slim-5-14imh9-14-inch-wuxga-oled-intel-core-ultra-7-155h-32gb-lpddr5x-1tb-ssd-intel-arc-cloud-grey-327725.jpg',
    'thinkpad t480': 'https://images-cdn.ubuy.co.in/63513a37f69e5e1e8f6a69b4-used-lenovo-thinkpad-t480-14-hd.jpg',
    'thinkpad t14 gen 3': 'https://mac24h.vn/images/detailed/90/T14_GEN_3_Mac24h_yn2j-b7_vhp8-j4.jpg',
    'thinkpad x1 carbon gen 9': 'https://i.ebayimg.com/images/g/mZIAAOSwbIZjJiAm/s-l1200.jpg',
    'legion 5': 'https://defis.ua/image/cache/catalog/2/21/21383-500x500.jpg',
    'legion pro 7': 'https://notebookspec.com/storage/notebook/13392-1.png',
    'yoga 9i': 'https://p4-ofp.static.pub/fes/cms/2024/02/08/js9ayj9ns3czgqz8c13sx9nwa3tb8q408836.png'
  },
  samsung: {
    '15w adaptive fast charger': 'https://tristaronline.com.au/cdn/shop/files/s-l1600_5_62ae3851-b227-4742-a51c-9a94193345c9.webp?v=1752289769',
    '25w car charger': 'https://i.ebayimg.com/images/g/XyYAAOSw8pZkRi1C/s-l400.jpg',
    '15w wireless charger pad': 'https://down-id.img.susercontent.com/file/id-11134207-822wi-mpvwxm8rva4t0c',
    'watch charger': 'https://target.scene7.com/is/image/Target/GUEST_73ba0d31-ccd6-4c25-bb5b-f5b849aa4590',
    'original usb c cable 1m': 'https://img.pchome.com.tw/cs/items/DYBA67A900GCERU/l000001_1727420397.jpg',
    'wireless charger duo': 'https://img.pchome.com.tw/cs/items/DYALA9A900GHPG0/000001_1689325458.jpg',
    'galaxy book4 pro': 'https://img.pccomponentes.com/articles/1081/10815456/1942-samsung-galaxy-book4-pro-14-np940xgk-kg1es-intel-evo-core-ultra-5-125h-16gb-512gb-ssd-14-tactil.jpg'
  },
  huawei: {
    'matebook x pro': 'https://img01.huaweifile.com/sg/ms/ae/pms/uomcdn/AE_HW_B2C/pms/202605/gbom/6942103127069/800_800_ED7DF3A65916A3E6EAE39B7C21408515mp.png'
  },
  lg: {
    'gram 17': 'https://cdn.cs.1worldsync.com/df/ea/dfea9965-a91d-4211-9ad8-ddced7976865.jpg'
  },
  msi: {
    'katana gf66': 'https://cdn.inet.se/product/688x386/1966381_0.jpg',
    'raider ge78': 'https://storage-asset.msi.com/global/picture/image/feature/nb/GE/Raider-GE78-HX-13V/kv-pd.png'
  },
  razer: {
    'blade 18': 'https://laptopsking.com/cdn/shop/files/RAZERBLADE18GAMINGRZ09_1_fb04d875-8e6e-49d7-848b-1438b0d31cc9.jpg?v=1693300451&width=1946'
  },
  microsoft: {
    'surface laptop 5': 'https://media.ldlc.com/r1600/ld/products/00/05/99/42/LD0005994261_0005994299_0005994321.jpg',
    'surface laptop 7': 'https://content.etilize.com/1300/1083839868.jpg',
    'surface pro 9': 'https://media-cdn.bnn.in.th/251020/Microsoft-Surface-Pro9-i5-8-256-Thai-Sapphire-QEZ-00051-2-square_medium.jpg',
    'surface pro 11': 'https://www.pc-canada.com/dd2/img/item/A-1500x1500/8747295-2.jpg',
    'surface laptop studio 2': 'https://www.notebookcheck.info/uploads/tx_nbc2/surface_laptop_studio_2.jpg',
    'surface book 3': 'https://www.evetech.co.za/repository/ProductImages/microsoft-surface-book-3-1350x900.jpg'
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
const TV_IMAGE_FALLBACKS = {
  samsung: {
    'du8000': 'https://images.samsung.com/is/image/samsung/p6pim/africa_en/ua65du8000uxke/gallery/africa-en-uhd-4k-tv-ua65du8000uxke-front-gray-542480040?%241164_776_PNG%24=',
    'qn90': 'https://cdn1.avstore.ro/qube/get/w684h547/a16131d652c9d4312a1ce35fb4a838a1',
    's90': 'https://germainlariviere.com/cdn/shop/files/798124_1_800x.jpg?v=1767897503',
    'q60': 'https://scarabdigital.com/wp-content/uploads/2023/06/65_SAM_QN65Q60_1.jpg',
    'the frame': 'https://images.kabum.com.br/produtos/fotos/magalu/953116/xlarge/Smart-TV-55-Samsung-4K-The-Frame-LS03F-QN55LS03FAGXZD-Tizen-2025_1762535541.jpg'
  },
  lg: {
    'qned80': 'https://www.lg.com/content/dam/channel/wcms/de/d2c-content/qned/127-qned80-65-65qned80t6a/gallery/2010x1334/2024_65_QNED80_EU_02.jpg/jcr%3Acontent/renditions/thum-1600x1062.jpeg',
    'nanocell nano75': 'https://www.lg.com/content/dam/channel/wcms/se/images/tv/65nano756pr_aeu_eesw_se_c/gallery/large01.jpg',
    'oled g series': 'https://www.lg.com/content/dam/channel/wcms/ph/images/tvs/oled77g4psa_aph_eacm_ph_c/gallery/DZ-6.jpg',
    'oled c series': 'https://www.lg.com/content/dam/channel/wcms/sa_en/images/tvs/oled55c36la_amve_emsj_sa_en_c/gallery/55-dz-01.jpg/jcr%3Acontent/renditions/thum-1600x1062.jpeg',
    'uhd ur series': 'https://www.lg.com/content/dam/channel/wcms/my/images/tvs/55ur7550psc_ats_eaml_my_c/gallery/DZ-01.jpg'
  },
  sony: {
    'oled a80 series': 'https://imgs.dev-almanea.com/media/catalog/product/1/3/139904699465041.jpg',
    'oled a95 series': 'https://hkele.com.hk/image/cache/product/Screenshot-2024-12-27-170326-800x800.jpg',
    'bravia smart 55': 'https://ecimg.elifemall.com.tw/App_Images/753/ERPItem/2026/0421/2155790_26828.webp',
    'bravia smart 65': 'https://cdn.shopify.com/s/files/1/0630/5362/7541/files/K75S38B.UKA_9_0cd8eff6-9a60-458f-b2fe-2497bd6c14aa.jpg?v=1767607461'
  },
  hisense: {
    'u7 uled': 'https://thumbs.ielectro.es/product/med/26766.webp',
  },
  tcl: {
    'c645': 'https://aws-obg-image-lb-4.tcl.com/content/dam/brandsite/region/europe/products/tv/c-series/c645/id-image/65-55-50c645/50-55-65-c64-front.png?t=1679637491642&w=800',
    'c845': 'https://www.appliancesonline.com.au/ak/4/2/f/e/42feb7a01fff275488b5ab04f201eabc0afb8df4_C845_55_65_75_85_front_inscreen-high.jpeg?width=814',
    'p635': 'https://assets.asaxiy.uz/product/items/desktop/b53b3a3d6ab90ce0268229151c9bde112022112617175322867PPhHXhcXyG.jpg.webp',
    'p735': 'https://cdn1.smartprix.com/rx-iZ9MD3ER8-w1200-h1200/Z9MD3ER8.webp'
  }
};

const ACCESSORY_IMAGE_FALLBACKS = {
  infinix: {
  },
  tecno: {
  },
  oppo: {
  },
  kingston: {
  },
  sandisk: {
  },
  seagate: {
    'portable external hard drive': 'https://online.westech.sk/seagate-expansion-portable-drive-2tb-2-5-usb_ie10091790.jpg'
  },
  universal: {
    's25 clear shockproof case': 'https://www.pbtech.co.nz/imgprod/M/P/MPPSGP09006.jpg?h=40104129',
    's25 privacy tempered glass': 'https://i5.walmartimages.com/seo/JETech-Privacy-Screen-Protector-for-Samsung-Galaxy-S25-5G-Anti-Spy-Tempered-Glass-Film-Fingerprint-ID-Compatible-2-Pack_5daf65d6-7e8b-430b-a8f9-0a2c47fcd0a8.2e48aa12154c319b4a5aff42e7380ed6.jpeg',
    's23 silicone case': 'https://www.rakuten.ne.jp/gold/iikakakustore/compass/user_data/picture/phone_case/case-EF-PS911/600.jpg',
    's23 tempered glass screen protector': 'https://m.media-amazon.com/images/I/71kX%2B2MmcBL.jpg',
    's23 privacy tempered glass': 'https://cdn.wes.com.au/prodimages/section17b_images/screen_images_1024/scg6030gtp_b.jpg',
    's23 plus clear shockproof case': 'https://static.wixstatic.com/media/dd69c5_49f734add28a4f2784e0e6fc5f12188d~mv2.png/v1/fill/w_1254%2Ch_1254%2Cal_c%2Cq_90%2Cenc_avif%2Cquality_auto/dd69c5_49f734add28a4f2784e0e6fc5f12188d~mv2.png',
    's22 ultra camera lens protector': 'https://www.phonelife.de/pub_images/original/AGL04751-01.jpg',
    's22 ultra silicone case': 'https://media.ldlc.com/r1600/ld/products/00/05/92/94/LD0005929417_1.jpg',
    's22 clear shockproof case': 'https://thumb.pccomponentes.com/w-530-530/articles/1009/10099681/1404-cool-funda-antishock-transparente-para-samsung-galaxy-s22-s901.jpg',
    's22 hydrogel screen protector': 'https://f00.esfr.pl/foto/1/172110115521/8e8eb76fd1ea7a020c23d00783a3664c/bizon-folia-hydro-f-samsung-galaxy-s22%2C172110115521_5.webp',
    's22 plus clear shockproof case': 'https://file.hstatic.net/1000190136/file/op-lung-trong-chong-soc-samsung-galaxy-s22-plus_result_28fa3afd92aa4b65a837eb9b301aaec2_grande.jpg',
    's22 plus tempered glass screen protector': 'https://www.punkcase.com/cdn/shop/files/galaxy-s22-plus-black-screen-protector-punkcase-glass-shield-samsung-galaxy-s22-plus-tempered-glass-screen-protector-0-33mm-thick-9h-bubble-free-2-5d-round-edges_2.jpg?v=1706653052',
    's23 clear shockproof case': 'https://m.media-amazon.com/images/I/61Q6HAqHgQL._SY500_.jpg',
    's23 ultra hydrogel screen protector': 'https://www.blueshift.co.nz/cdn/shop/products/PH-SPH-SAM-2301-S23U_SYL9JYIACI1A_600x600_crop_center.jpg?v=1676415272',
    'a60 clear case': 'https://microless.com/cdn/products/5d78cce6d0c815835e987fe9ae2510cd-hi.jpg',
    'a90 clear case': 'https://www.bigw.com.au/medias/sys_master/images/images/h45/h9e/175799398531102.jpg',
    'a60 silicone case': 'https://media.elkjop.com/assets/image/dv_web_D1800012824135084',
    'a70 tempered glass screen protector': 'https://celltime.co.za/cdn/shop/products/a70.jpg?v=1588876600',
    'camon 20 tempered glass screen protector': 'https://static-01.daraz.pk/p/3e849900ab36efb5e551d831cab248d5.jpg',
    'a70 silicone case': 'https://img.pccomponentes.com/articles/21/211285/funda-silicona-samsung-a705-galaxy-a70-negro.jpg',
    'a34 clear shockproof case': 'https://media.ldlc.com/r1600/ld/products/00/06/02/19/LD0006021999.jpg',
    'a34 leather wallet flip case': 'https://www.caseme-case.com/images/CaseMe-Samsung-A34-5G-003-Wallet-Case-Coffee.jpg',
    'a35 camera lens protector': 'https://iluminabenelux.com/cdn/shop/files/Camera-Lens-Protector-Samsung-Galaxy-A35-9H-Gehard-Glas-Anti-kras-Tempered-Glas-1-Pack.jpg?v=1774401728',
    'a35 leather wallet flip case': 'https://i5.walmartimages.com/seo/Samsung-Galaxy-A35-Premium-PU-Leather-Wallet-Flip-Case-RFID-Blocking-Magnetic-Card-Slots-Cash-Pocket-Kickstand-Multifunctional-Drop-Protective-Phone_1013579a-ee68-4966-a470-301690022c3f.379fe0f63ba158820d58f2a3a46bfdc4.jpeg',
    'a35 tempered glass screen protector': 'https://i.ebayimg.com/images/g/D9EAAOSwlMNl-y47/s-l1600.jpg',
    'a36 leather wallet flip case': 'https://cdn11.bigcommerce.com/s-2gwuho/images/stencil/1280x1280/products/231472/2459934/SYA002722006C__20493.1744704338.jpg?c=2',
    'a36 silicone case': 'https://m.media-amazon.com/images/I/418TwQwjT3L.jpg',
    's21 ultra leather wallet flip case': 'https://www.caseme-case.com/images/CaseMe-Samsung-S21-Ultra-013-Case-Blue.jpg',
    's21 ultra privacy tempered glass': 'https://phonelife.cdn-norce.tech/f6469174-1a7e-4916-8ae9-c405a79f213d?f=webp&q=75&w=3840',
    's21 privacy tempered glass': 'https://www.phonelook.ch/image/cache/data/prod/Tempered_Glass_vitre_de_protection_Privacy_anti-espion_Galaxy_S21_Tempered_Glass_Schutzglas_Privacy_anti-espion_Galaxy_S21-1000x1000.jpg',
    's21 plus camera lens protector': 'https://images-na.ssl-images-amazon.com/images/I/71oEbpgiGYL._AC_SL1500_.jpg',
    's21 plus tempered glass screen protector': 'https://images-na.ssl-images-amazon.com/images/I/71oEbpgiGYL._AC_SL1500_.jpg',
    's22 plus camera lens protector': 'https://a-static.mlcdn.com.br/800x560/capa-capinha-para-samsung-galaxy-s22-plus-5g-tela-de-6-6-polegadas-pelicula-full-9d-pelicula-de-camera-s22-plus-hard-glass-store/hardglass/qw-8d65-s8d2/45aea97c21d9bc2ce513d05a212d5036.jpeg',
    's23 plus camera lens protector': 'https://media.extra.com/s/aurora/100330621_800/PanzerGlass-Samsung-Galaxy-S23-Plus-Bundle-%28Screen-Protector-%2B-Camera-Lense-%2B-Hard-Case%29?locale=en-GB%2Cen-%2A%2C%2A',
    's23 plus tempered glass screen protector': 'https://media.extra.com/s/aurora/100330621_800/PanzerGlass-Samsung-Galaxy-S23-Plus-Bundle-%28Screen-Protector-%2B-Camera-Lense-%2B-Hard-Case%29?locale=en-GB%2Cen-%2A%2C%2A',
    's24 plus camera lens protector': 'https://assets.mmsrg.com/isr/166325/c1/-/ASSET_MP_154488207?align=center&cdx=536&cdy=402&cox=0&coy=0&ex=536&ey=402&format=jpg&quality=80&resizesource=&sp=yes&strip=yes&trim=&unsharp=1.5x1+0.7+0.02&x=536&y=402',
    's24 plus tempered glass screen protector': 'https://assets.mmsrg.com/isr/166325/c1/-/ASSET_MP_154488207?align=center&cdx=536&cdy=402&cox=0&coy=0&ex=536&ey=402&format=jpg&quality=80&resizesource=&sp=yes&strip=yes&trim=&unsharp=1.5x1+0.7+0.02&x=536&y=402',
    'a60 tempered glass screen protector': 'https://www.polartech.com.au/cdn/shop/files/4_b7a337dc-0c28-405b-a619-969cc45406ca.jpg?v=1746870338',
    'a70 clear case': 'https://media.s-bol.com/3QKZLDoYjkmQ/550x548.jpg',
    'a90 silicone case': 'https://img.ricardostatic.ch/images/29cc1fed-2250-404f-84cb-8d4bf5764dc2/t_1800x1350/hulle-anti-slip-grip-mit-glas-fur-samsung-galaxy-a90',
    'a90 tempered glass screen protector': 'https://img.ricardostatic.ch/images/29cc1fed-2250-404f-84cb-8d4bf5764dc2/t_1800x1350/hulle-anti-slip-grip-mit-glas-fur-samsung-galaxy-a90',
    'a56 privacy tempered glass': 'https://cdn.shopify.com/s/files/1/0932/0012/2196/files/177789.001-1_9d4c0789-4831-41f5-9998-09ea156a9c01.jpg?v=1764643696',
    's21 ultra camera lens protector': 'https://img-va.myshopline.com/image/store/2000321809/1635472136627/26932b780824431abedd1b05982e7262.jpeg?h=1500&w=1500',
    's23 ultra privacy tempered glass': 'https://www.cellmart.nz/cdn/shop/files/samsung-galaxy-s23-ultra-5g-3d-curved-edge-screen-protector-privacy-anti-peeping-8.jpg?v=1700082186',
    'z flip5 hydrogel screen protector': 'https://i.ebayimg.com/images/g/qhMAAeSwT81og08S/s-l1600.jpg',
    'z flip6 hydrogel screen protector': 'https://i.ebayimg.com/images/g/qhMAAeSwT81og08S/s-l1600.jpg',
    'z flip7 hydrogel screen protector': 'https://i.ebayimg.com/images/g/qhMAAeSwT81og08S/s-l1600.jpg',
    'z fold5 hydrogel screen protector': 'https://phonelife.cdn-norce.tech/d36b78a9-04e0-4e66-9329-386b4615d23e?f=webp&q=75&w=3840',
    'z fold6 hydrogel screen protector': 'https://tm-prd-cdn.themarket.co.nz/resizer/view?b=productimages&h=1080&key=721924397118b4f43ff5e5c7bc636795&w=1080',
    'z fold7 hydrogel screen protector': 'https://tm-prd-cdn.themarket.co.nz/resizer/view?b=productimages&h=1080&key=721924397118b4f43ff5e5c7bc636795&w=1080',
    'pova 5 tempered glass screen protector': 'https://content2.rozetka.com.ua/goods/images/big/360222303.png',
    'note 50 clear case': 'https://down-ph.img.susercontent.com/file/sg-11134201-7rent-m8hig4lex0nr21',
    'note 50 tempered glass screen protector': 'https://down-ph.img.susercontent.com/file/id-11134207-7rbk2-m95abci39zrya1',
    's26 clear shockproof case': 'https://static.ascendeo.fr/media/products/large/48102/3e5fc2c50d38ccb9b681dcbddfa51730e3133558.jpg',
    's26 tempered glass screen protector': 'https://static.ascendeo.fr/media/products/large/48102/3e5fc2c50d38ccb9b681dcbddfa51730e3133558.jpg',
    's26 plus clear shockproof case': 'https://media.ldlc.com/r1600/mktp/product/productImage/260401/132/f0fc5f7e16504b38973387fd29127f81.webp',
    's26 plus tempered glass screen protector': 'https://media.ldlc.com/r1600/mktp/product/productImage/260401/132/f0fc5f7e16504b38973387fd29127f81.webp',
    's21 hydrogel screen protector': 'https://www.blueshift.co.nz/cdn/shop/products/PH-SPH-SAM-2000-S20_SUM13PWD426L_1f6bcff1-6173-44bd-aff5-c06f51be57d4.jpg?v=1663370510&width=875',
    's22 privacy tempered glass': 'https://lacasadelascarcasas.com.mx/159910-large_default/cristal-templado-completo-antiespia-para-samsung-galaxy-s22.jpg',
    's23 plus privacy tempered glass': 'https://www.vxcase.com.br/cdn/shop/products/pel_cula-survivor-anti-impacto-vx-case-galaxy-s23-plus---privacidade.png?v=1698783795&width=1214',
    's24 hydrogel screen protector': 'https://down-id.img.susercontent.com/file/id-11134207-7r98z-lqzq02i2fkvtff',
    's24 plus hydrogel screen protector': 'https://down-id.img.susercontent.com/file/id-11134207-7r98z-lqzq02i2fkvtff',
    's21 ultra tempered glass screen protector': 'https://fonez.ie/cdn/shop/products/Curved-Tempered-Glass-Full-Glue-for-Samsung-Galaxy-S21-Ultra.jpg?v=1623250175',
    's22 camera lens protector': 'https://down-sg.img.susercontent.com/file/d7c4f671c008bf882d9347e8d5f6b009',
    's22 ultra leather wallet flip case': 'https://media.cdn.kaufland.de/product-images/1024x1024/a9ce7ebcb6f367b85cf5718a1e79c9d7.jpg',
    's22 plus privacy tempered glass': 'https://i5.walmartimages.com/seo/2-2-Pack-Samsung-Galaxy-S22-Plus-Privacy-Screen-Protector-Camera-Lens-9H-Hardness-Tempered-Glass-Saver-Full-Coverage-HD-Fingerprint-unlock-Anti-spy-6_a039a2b6-925f-4352-b046-c21713c1e634.f1408b40efd175fbae19931508bf4a7d.jpeg',
    's23 camera lens protector': 'https://i5.walmartimages.com/seo/2-2-Pack-Samsung-Galaxy-S23-Screen-Protector-Camera-Lens-Protector-9H-Tempered-Glass-Bubble-Free-Compatible-Fingerprint-3D-Curved-Full-Coverage-HD-6_b7833e45-180a-4ce1-a21c-becb61e086eb.7c12b063b0e85eead12393f600c748a5.jpeg',
    's23 plus leather wallet flip case': 'https://i5.walmartimages.com/seo/Furiet-Wallet-Case-Samsung-Galaxy-S23-Plus-S23-5G-Tempered-Glass-Screen-Protector-Slim-Flip-Purse-Shoulder-Strap-Card-Holder-Phone-Cover-S23plus-23S_97ccb525-2571-4b09-bb30-b0509540ac20.d17c532536477219da3cdf941c686261.jpeg',
    's24 privacy tempered glass': 'https://gorillacasestore.com/cdn/shop/products/galaxy-s24-privacy-tempered-glass-screen-protector-237554_1024x.jpg?v=1707499308',
    's24 camera lens protector': 'https://gorillacasestore.com/cdn/shop/products/galaxy-s24-privacy-tempered-glass-screen-protector-237554_1024x.jpg?v=1707499308',
    's21 plus hydrogel screen protector': 'https://next-media.elkjop.com/image/dv_web_D180001002670159/277488/skarmskydd-3d-soft-hydrogel-samsung-galaxy-s21-plus.jpg?q=75&w=1200',
    's22 plus hydrogel screen protector': 'https://i5.walmartimages.com/seo/3-Pack-Zonyee-Screen-Protector-for-Samsung-Galaxy-S22-Plus-6-6-HD-Hydrogel-Film-Soft-TPU-Protective-Film-Support-Fingerprint-Curved-Coverage_f2338e83-0f27-4932-8359-6987e9872d18.205d87d7b3017fecf7c2952e67372067.jpeg',
    's23 hydrogel screen protector': 'https://i5.walmartimages.com/seo/2-Sets-Dteck-Screen-Protector-Samsung-Galaxy-S23-Front-Back-Flexible-Clear-Film-Transparent-Soft-Hydrogel-Not-Glass-Full-Coverage-Anti-Scratch-S23_37799603-865f-4ef3-a90b-f9a204eb1209.a72a1306758a2c4d884c94bc926b05d2.jpeg',
    's24 plus leather wallet flip case': 'https://www.caseme-case.com/images/CaseMe-Samsung-S24-Plus-C22-Wallet-Case-Red.jpg',
    's25 plus leather wallet flip case': 'https://image.gsmpunt.nl/product/210000/206382/imageview/dux-ducis-skin-x-pro-samsung-galaxy-s25-plus-hoesje-magsafe-book-case-zwart_1.webp',
    's26 leather wallet flip case': 'https://assets.spares.nu/products/gallery/10e88ba1-ae09-4633-b945-6a64a0592ee8.jpg',
    's26 camera lens protector': 'https://assets.spares.nu/products/gallery/10e88ba1-ae09-4633-b945-6a64a0592ee8.jpg',
    's26 plus leather wallet flip case': 'https://electroeshop.com/cdn/shop/files/71LeTkSIgpL.jpg?v=1780162502&width=1200',
    's26 plus camera lens protector': 'https://electroeshop.com/cdn/shop/files/71LeTkSIgpL.jpg?v=1780162502&width=1200',
    's25 plus privacy tempered glass': 'https://i5.walmartimages.com/seo/FHDFHD-2-Pack-for-Samsung-Galaxy-S25-Plus-Privacy-Screen-Protector-Anti-Spy-Tempered-Glass-Anti-Scratch-Case-Friendly_8d6de6b5-6c3e-4149-bf3c-b1da22a88714.41cb2b298aaba72482400920bbc56afa.jpeg',
    's25 plus camera lens protector': 'https://www.spigen.com/cdn/shop/files/title_sp64e_sp67n_glas_tr_optik_pro_01.jpg?v=1744826625&width=1946',
    's25 camera lens protector': 'https://www.spigen.com/cdn/shop/files/title_sp64e_sp67n_glas_tr_optik_pro_01_d4d737b2-6d10-4bcc-858f-8d1750e7aafe.jpg?v=1744826625&width=1946',
    'z flip5 hinge protective case': 'https://m.araree.co.kr/web/product/extra/big/20230726/db4c6c3b3fae2617e13c330bc0809acd.jpg',
    'pova 6 clear case': 'https://down-id.img.susercontent.com/file/id-11134207-7r98s-lxnd9mrqdon105',
    'pova 6 tempered glass screen protector': 'https://down-id.img.susercontent.com/file/id-11134207-7r98s-lxnd9mrqdon105',
    'camon 20 silicone case': 'https://down-ph.img.susercontent.com/file/ph-11134207-7quky-lkhrmcgfbc24e2',
    'spark 20 clear case': 'https://down-ph.img.susercontent.com/file/id-11134207-7r98x-lqkc4jqjecke96',
    'spark 20 tempered glass screen protector': 'https://down-ph.img.susercontent.com/file/id-11134207-7r98x-lqkc4jqjecke96',
    'redmi 12 tempered glass screen protector': 'https://img.drz.lazcdn.com/static/pk/p/70ee759dfe9a35b705d6f9b6bd20aff1.jpg_720x720q80.jpg',
    'reno 10 clear case': 'https://i.ebayimg.com/images/g/19YAAOSwQa5lLqg2/s-l1200.jpg',
    'reno 10 tempered glass screen protector': 'https://i.ebayimg.com/images/g/19YAAOSwQa5lLqg2/s-l1200.jpg',
    'reno 12 clear case': 'https://cover-discount.ch/cdn/shop/files/6601106270A-1_1000X1000_c99a4b65-783a-4c5b-89b1-d87403820b8e.jpg?v=1723713511',
    'iphone 13 privacy tempered glass': 'https://images-na.ssl-images-amazon.com/images/I/715zX8EryZL._UL500_.jpg',
    'iphone 13 camera lens protector': 'https://images-na.ssl-images-amazon.com/images/I/715zX8EryZL._UL500_.jpg',
    'iphone 14 camera lens protector': 'https://images-na.ssl-images-amazon.com/images/I/715zX8EryZL._UL500_.jpg',
    'iphone 11 pro max privacy tempered glass': 'https://www.icasestores.com/cdn/shop/files/Privacy-Screen-Protector-for-iPhone-11-Pro-Max-01-1536x1536.jpg?v=1708204006',
    'iphone 12 pro max tempered glass screen protector': 'https://catalystlifestyle.com/cdn/shop/files/ScreenProtector_i12ProMax_L01.webp?v=1752132678&width=1000',
    'iphone 13 mini tempered glass screen protector': 'https://www.otterbox.com/dw/image/v2/BGMS_PRD/on/demandware.static/-/Sites-masterCatalog/default/dwef981c40/productimages/dis/cases-screen-protection/alpha-glass-iphl21/alpha-glass-iphl21-clear-1.jpg?sh=800&sw=800',
    'iphone 14 pro max tempered glass screen protector': 'https://www.imagineonline.store/cdn/shop/products/1_600x800_3c10c4dd-328d-4d4e-b037-c90a06caf8bd.png?v=1665465646',
    'iphone 15 pro tempered glass screen protector': 'https://www.otterbox.com/cdn/shop/files/glass-iphc23-clear-1.png?v=1773853748&width=1024',
    'iphone 16 pro max tempered glass screen protector': 'https://www.gogripp.com/cdn/shop/files/IMG1_cc67493d-fa6d-427d-9004-97f24686d345.jpg?v=1727689279',
    'iphone 17 pro max privacy tempered glass': 'https://www.hrwireless.com/uploads/products/large/PVTEM-17MAX-1.jpg',
    'iphone 11 tempered glass screen protector': 'https://i.ebayimg.com/images/g/nT0AAOSwoH1e~cLZ/s-l1600.jpg',
    'iphone 11 pro tempered glass screen protector': 'https://i.ebayimg.com/images/g/nT0AAOSwoH1e~cLZ/s-l1600.jpg',
    'iphone 11 pro max tempered glass screen protector': 'https://i.ebayimg.com/images/g/nT0AAOSwoH1e~cLZ/s-l1600.jpg',
    'iphone 13 mini privacy tempered glass': 'https://glide.itembox.cloud/product/022/000000002293/000000002293-01.jpg?size=l&t=20210914111136&w=ODAw',
    'iphone 13 pro privacy tempered glass': 'https://glide.itembox.cloud/product/022/000000002293/000000002293-01.jpg?size=l&t=20210914111136&w=ODAw',
    'iphone 13 pro max privacy tempered glass': 'https://glide.itembox.cloud/product/022/000000002293/000000002293-01.jpg?size=l&t=20210914111136&w=ODAw',
    'iphone 14 plus privacy tempered glass': 'https://mediadevil.com/cdn/shop/products/001-Priv-iPx_dddc613b-8663-4053-b0ef-8339584dd7e2.jpg?v=1662046804',
    'iphone 15 plus clear shockproof case': 'https://i.ebayimg.com/images/g/4aEAAeSwku5pdIfr/s-l500.jpg',
    'iphone 15 plus privacy tempered glass': 'https://i.ebayimg.com/images/g/4aEAAeSwku5pdIfr/s-l500.jpg',
    'iphone 16 plus privacy tempered glass': 'https://www.mybat.com/cdn/shop/files/mybat-pro-privacy-full-coverage-tempered-glass-screen-protector-for-apple-iphone-16-plus-black-497849_1000x.jpg?v=1747279337',
    'iphone 11 camera lens protector': 'https://azskin.vn/cdn/shop/files/o1cn014zot1e2gc5dtyh0xb-2211243479035-0-cib.webp?v=1690878480',
    'iphone 12 camera lens protector': 'https://azskin.vn/cdn/shop/files/o1cn014zot1e2gc5dtyh0xb-2211243479035-0-cib.webp?v=1690878480',
    'iphone 12 mini camera lens protector': 'https://azskin.vn/cdn/shop/files/o1cn014zot1e2gc5dtyh0xb-2211243479035-0-cib.webp?v=1690878480',
    'iphone 14 plus camera lens protector': 'https://static-01.daraz.pk/p/d76b6f4a473f786e6e2bf0fdd3455e93.jpg',
    'iphone 15 pro camera lens protector': 'https://down-ph.img.susercontent.com/file/sg-11134202-7rdwo-mbu4oj7xc21if8',
    'iphone 16 pro camera lens protector': 'https://down-ph.img.susercontent.com/file/sg-11134202-7rdwo-mbu4oj7xc21if8',
    'iphone 16 pro max camera lens protector': 'https://down-ph.img.susercontent.com/file/sg-11134202-7rdwo-mbu4oj7xc21if8',
    'iphone 12 mini privacy tempered glass': 'https://nillkin.org/image/cache/data/product-7184/800-800x800.jpg',
    'iphone 15 pro max privacy tempered glass': 'https://cdn.estore.no/170802/personvern-skjermbeskytter-herdet-glass-iphone-15-pro-max.jpg?height=1100&width=1100',
    'iphone 17 air camera lens protector': 'https://gomagcdn.ro/domains/accesorii-pitaka.ro/files/product/original/folie-de-camera-pentru-iphone-17-mov-deschis-copie-616357.jpg',
    'iphone 17 air privacy tempered glass': 'https://www.mobiletech.ie/user/products/9d%20privacy%201.jpg',
    'iphone 17 privacy tempered glass': 'https://kainos-img.dgn.lt/photos2_25_480716786/for-iphone-17-anti-peep-screen-protector-tempered-glass-film-a.jpg',
    'iphone 15 privacy tempered glass': 'https://doc.smarty.cz/pic/5NL9000601-600-600.webp',
    'iphone 16 privacy tempered glass': 'https://www.uoiea.in/cdn/shop/files/nPlusOne-Privacy-Tempered-Glass-for-iPhone-16-6.1-Inches_1.webp?v=1764695567',
    'iphone 14 pro max privacy tempered glass': 'https://www.warsawwireless.com/cdn/shop/files/MIP14PMSC67_1024x1024.jpg?v=1726603873',
    'iphone 14 pro privacy tempered glass': 'https://i.ebayimg.com/images/g/hCQAAOSwegpjRp5a/s-l1200.jpg',
    'iphone 12 pro max privacy tempered glass': 'https://img.gsmnet.ro/800X800/products/202772/folie-de-protectie-ecran-1-1744720124.jpg',
    '7 clear case': 'https://www.jiomart.com/images/product/original/rvfzfee9dh/rupelik-totu-google-pixel-7-transparent-soft-silicone-edge-to-edge-protection-back-case-cover-for-google-pixel-7-transparent-product-images-orvfzfee9dh-p597862888-0-202301251739.jpg?im=Resize%3D%281000%2C1000%29',
    'redmi 13 clear case': 'https://dealy.com/2610337-large_default/coque-xiaomi-redmi-13-4g-transparente-avec-protecteur-ecran-en-verre-trempe.jpg',
    'redmi 13 tempered glass screen protector': 'https://dealy.com/2610337-large_default/coque-xiaomi-redmi-13-4g-transparente-avec-protecteur-ecran-en-verre-trempe.jpg',
    'reno 12 tempered glass screen protector': 'https://boulanger.scene7.com/is/image/Boulanger/6231780962804_h_f_l_0?fmt=png-alpha&hei=535&op_usm=1.75%2C0.3%2C2%2C0&resMode=sharp2&wid=535',
    'hot 40 tempered glass screen protector': 'https://dstore.tn/3760-large_default/film-en-verre-trempe-super-glass-pour-infinix-hot-40.jpg',
    'hot 50 silicone case': 'https://m.media-amazon.com/images/I/51vo8ST6xbL._AC_SL1000_.jpg',
    'hot 50 tempered glass screen protector': 'https://m.media-amazon.com/images/I/51vo8ST6xbL._AC_SL1000_.jpg',
    'spark 30 clear case': 'https://click.ua/content/shop/products/174399/photos/cheholminusnakladka-becover-antiminusshock-dlya-tecno-spark-30-left-parenthesiskl6right-parenthesis-clear-left-parenthesis71315-800x800-b39f.jpg',
    'note 40 clear case': 'https://content.rozetka.com.ua/goods/images/big/479426444.jpg',
    'pova 5 clear case': 'https://f.nooncdn.com/p/pzsku/ZAC9423B99E52B0CCD480Z/45/1760197029/0735aa9d-c657-4b3e-93c0-af7d2bc7af59.jpg?width=480',
    'pova 6 pro tempered glass screen protector': 'https://down-th.img.susercontent.com/file/th-11134207-7rasf-mal63qu2qx1b34',
    'spark 30 tempered glass screen protector': 'https://down-tw.img.susercontent.com/file/cn-11134207-7ras8-m2vrrcowmj2l04',
    'samsung galaxy tab s9 tempered glass': 'https://www.ptcshop.com.au/cdn/shop/files/2_0cbcb86e-ef8a-436e-b9b6-afeb0adbc982.png?v=1694759738&width=1600',
    's21 leather wallet flip case': 'https://i5.walmartimages.com/asr/55c379bd-c81a-42b1-982e-697cff6e3ffa.97f128a3e67926100d62879077122c59.jpeg',
    's21 plus clear shockproof case': 'https://content.pearl.fr/media/cache/default/article_ultralarge_high_nocrop/shared/images/articles/T/TG1/coque-antichocs-transparente-pour-samsung-galaxy-s21-plus-ref_TG1706_3.jpg',
    's21 plus silicone case': 'https://media.ldlc.com/r1600/ld/products/00/05/77/15/LD0005771523_1.jpg',
    'a54 leather wallet flip case': 'https://i5.walmartimages.com/seo/Samsung-Galaxy-A54-5G-Leather-Phone-Case-Wallet-Folio-Flip-Cover-Casual-Business-RFID-Blocking-Multi-Hidden-Anti-theft-Card-Holder-Cash-Slot-Side-Mag_2162491c-0f0e-4847-87d4-5a4a4cb9590d.5a4a980cab5430762d6ab04c3942fbaf.jpeg?odnBg=FFFFFF&odnHeight=640&odnWidth=640',
    'a54 privacy tempered glass': 'https://media.elkjop.com/assets/image/dv_web_D180001283441343',
    'a54 silicone case': 'https://images.mobilefun.co.uk/graphics/productgalleries/92604/c.jpg',
    'a55 camera lens protector': 'https://down-th.img.susercontent.com/file/th-11134207-7r98o-lybnd7e2pev55d',
    'a55 leather wallet flip case': 'https://media.cdn.kaufland.de/product-images/1024x1024/2a13b6371ecc1fc08d8c179d3b8e1e28.jpg',
    's22 leather wallet flip case': 'https://i.ebayimg.com/images/g/DcYAAeSwHVlqsiWB/s-l1600.webp',
    's24 leather wallet flip case': 'https://img.casebus.com/upload/product/70736/70740/Samsung-Galaxy-Case-1.jpg',
    '8 silicone case': 'https://m-cdn.phonearena.com/images/articles/406539-800/Pixel-8-Cases-gray.jpg',
    'redmi note 13 pro tempered glass screen protector': 'https://www.blueshift.co.nz/cdn/shop/files/PH-XM-2403-RMN13P-5G.SPG_T86HBW3Z4J6N_6c63862f-f9e1-4e53-a13e-375ae2330161.jpg?v=1711769986',
    'pova 6 pro clear case': 'https://down-th.img.susercontent.com/file/sg-11134201-7rd4u-luobpbomxiscfd',
    'spark 20 pro tempered glass screen protector': 'https://img.tvcmall.com/dynamic/uploads/details/740x740_6604016039A-1.webp',
    'iphone 14 plus clear shockproof case': 'https://media.takealot.com/covers_images/9994d378921f4da18d83fae4af26803f/s-zoom.file',
    's24 plus clear shockproof case': 'https://www.akashi.fr/13421-thickbox_default/coque-anti-chocs-angles-renforces-galaxy-s24-plus.jpg',
    's22 ultra hydrogel screen protector': 'https://i5.walmartimages.com/seo/HD-Clear-Screen-Protector-Samsung-Galaxy-S22-Ultra-Curved-Edge-Protection-Support-Fingerprint-Hydrogel-Film-Soft-TPU-Protective-Film-Not-Tempered-Gla_327cae0a-8eb6-4e9f-b62c-9e87349e3ff9.afd3e79392152408e4681528326dc64f.jpeg',
    's22 ultra privacy tempered glass': 'https://phonecase.pk/cdn/shop/files/image_file__17729_216a4e47-f570-4ac9-975f-f6cef7697d86.jpg?v=1701689882',
    's21 ultra hydrogel screen protector': 'https://img.drz.lazcdn.com/static/bd/p/4f28980b932ea61d047de1016ac450d8.jpg_720x720q80.jpg',
    'a55 clear shockproof case': 'https://www.akashi.fr/14431-thickbox_default/coque-anti-chocs-angles-renforces-pour-samsung-galaxy-a55.jpg',
    'a35 clear shockproof case': 'https://www.akashi.fr/14447-thickbox_default/coque-anti-chocs-angles-renforces-pour-samsung-galaxy-a35.jpg',
    'a25 tempered glass screen protector': 'https://images-cdn.ubuy.co.in/6746213da66fe201df1b9a72-tempered-glass-screen-protector-2-5d-for.jpg',
    'a24 tempered glass screen protector': 'https://cdn.auchan.fr/media/A0220231030000339069PRIMARY_2048x2048/B2CD/?format=rw&height=1200&quality=75&width=1200',
    's26 ultra privacy tempered glass': 'https://cdn11.bigcommerce.com/s-uv4dd6xvbk/images/stencil/original/products/5165/28190/200121425_Hero__85689.1771978781.jpg?c=1%3Fformat%3Dwebp&quality=60',
    's26 ultra camera lens protector': 'https://www.dablew.pk/images/product_gallery/1770626860_4843_Buy-Aluguard_Camera_Lens_Protector_for_S.jpg',
    's25 ultra hydrogel screen protector': 'https://noco.co.nz/cdn/shop/files/hgel-glxs25u-3p-3-pack-samsung-galaxy-s25-ultra-5g-hydrogel-film-screen-protector-503_1200x1200.jpg?v=1742431503',
    's24 ultra privacy tempered glass': 'https://noco.co.nz/cdn/shop/files/tg-glxs24ult-nj1p-samsung-galaxy-s24-ultra-tempered-privacy-glass-screen-protector-0-18mm-129_1200x1200.jpg?v=1741116675',
    'a54 clear shockproof case': 'https://cdn2.coolaccesorios.com/53947-thickbox_default/cool-case-for-samsung-a546-galaxy-a54-5g-antishock-transparent.jpg',
    's24 ultra hydrogel screen protector': 'https://cdn.pacifiko.com/image/cache/catalog/p/Y2VmNTMyZG-500x500.jpg',
    'iphone 15 pro clear shockproof case': 'https://www.imobile.co.uk/assets/images/products/imobilestores-2481-29802-99897-1720765147-5002.webp',
    'iphone 16 pro tempered glass screen protector': 'https://www.otterbox.co.uk/cdn/shop/files/ob-glass-iphc24-clear-1.png?v=1773854403&width=3840',
    'iphone 17 tempered glass screen protector': 'https://cdn11.bigcommerce.com/s-f3ms8m/images/stencil/1280x1280/products/9741/65190/iphone-17-2-5-d-tempered-glass__44640.1777108237.jpg?c=2',
    'iphone 17 air tempered glass screen protector': 'https://img.zoreaksesuar.com/apple-iphone-17-air-zore-etnaa-cam-ekran-koruyucu-iphone-17-air-zore-484024-39-B.jpg',
    'iphone 17 pro tempered glass screen protector': 'https://img.zoreaksesuar.com/apple-iphone-17-pro-youngkit-25d-anti-reflective-parmak-izi-birakmayan-temperli-cam-ekran-koruyucu-iphone-17-pro-youngkit-524830-41-B.jpg',
    'iphone 17 clear shockproof case': 'https://www.bigw.com.au/medias/sys_master/images/images/h49/h8c/116007267893278.jpg',
    'iphone 17 air clear shockproof case': 'https://target.scene7.com/is/image/Target/GUEST_577f5a18-8657-4740-b91f-d113837d57c4',
    'iphone 14 clear shockproof case': 'https://mobiloveofficial.com/cdn/shop/files/71vC7Xts5SL._SL1420.jpg?v=1743952055',
    'iphone 15 clear shockproof case': 'https://multimedia.bbycastatic.ca/multimedia/products/500x500/184/18480/18480065.jpeg',
    'iphone 16 clear shockproof case': 'https://moviliario.es/50430-large_default/funda-esquinas-reforzadas-iphone-16.jpg',
    '7 tempered glass screen protector': 'https://gear31.com/cdn/shop/files/pixel-7-tempered-glass-1.jpg?v=1699005477&width=1445',
    '8 tempered glass screen protector': 'https://vitre-protection.fr/12625-large_default/google-pixel-8-verre-trempe-tm-concept-gamme-standard-premium.jpg',
    '9 pro tempered glass screen protector': 'https://perfect.lk/cdn/shop/files/837c66810b89755236de4abd33183513.jpg?v=1748597434&width=1445',
    'iphone 14 magsafe magnetic clear case': 'https://iplanet.one/cdn/shop/files/MPU13.png?v=1691162453',
    'iphone 14 pro magsafe magnetic clear case': 'https://media.ldlc.com/r1600/ld/products/00/05/97/81/LD0005978120.jpg',
    'iphone 14 pro max magsafe magnetic clear case': 'https://www.mobileciti.com.au/media/catalog/product/a/p/apple-iphone-14-pro-clear-case-with-magsafe_1.jpg?image-type=image&store=mobileciti',
    'iphone 15 magsafe magnetic clear case': 'https://ishop.gt/cdn/shop/files/IMG-10527014.png?v=1718924876',
    'iphone 15 plus magsafe magnetic clear case': 'https://images.tcdn.com.br/img/img_prod/1249456/capa_magsafe_para_iphone_15_plus_transparente_1_20251210164720_87a24f0b26f2.png',
    'iphone 15 pro magsafe magnetic clear case': 'https://api.technopolis.bg/medias/502356.jpg-Product-details-main?context=bWFzdGVyfHJvb3R8MTA0NjY2fGltYWdlL2pwZWd8YURabUwyaGhaaTh6TVRjM05qa3lNVGt4TVRNeU5pNXFjR2N8ZjQwMTI2MDZmNTM0OWIxOTM4OWFkODYzN2Y3N2IwYTczN2Y5OTMyMTlmMTEwYzQwNmI0YjhlOWExN2MxMWNmMw',
    'iphone 16 magsafe magnetic clear case': 'https://www.istudiosg.com/cdn/shop/files/iphone-16-clear-case-with-magsafe_MA6A4_AV3_d4970834-3ada-4eab-b5fb-9873f4f16ae5.png?v=1726223866&width=1445',
    'iphone 16 plus magsafe magnetic clear case': 'https://cdn2.coolaccesorios.com/59081-thickbox_default/carcasa-cool-para-iphone-16-plus-magnetica-transparente.jpg',
    'iphone 16 pro magsafe magnetic clear case': 'https://www.machines.com.my/cdn/shop/files/iphone-16-pro-clear-case-with-magsafe_MA7E4_AV2_caef6483-c8d3-4fd6-8b9e-3cf37bc8e37b.png?v=1726224323&width=1445',
    'iphone 16 pro max magsafe magnetic clear case': 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MA7F4_AV2?.v=cEMrK1BETUx0R013ckd3MURLdGo3MVZya2lKWlJmUEwrYndWOTJiVWJWQUYwVmtIbGRkS25RMVpBRlo0bk5DUVJsakxPWm1CZ1BPV2ljSkhYY2hhdnc&fmt=jpeg&hei=1144&qlt=90&wid=1144',
    'iphone 17 magsafe magnetic clear case': 'https://cdn.shopify.com/s/files/1/0851/2107/3460/files/IMG-17900051_m_jpeg_1.jpg?v=1758316198&width=1445',
    'iphone 17 air magsafe magnetic clear case': 'https://www.otofly.co/cdn/shop/files/iPhone-17-Air-clear-case-with-magsafe-transparent.jpg?v=1749196333&width=1000',
    'iphone 12 mini magsafe magnetic clear case': 'https://rossellimac.es/cdn/shop/products/IMG-5451468.png?v=1658835602&width=1445',
    'iphone 12 pro magsafe magnetic clear case': 'https://www.mobifan.ro/cdn/shop/files/husa-protectie-flippy-compatibila-cu-apple-iphone-12-12-pro-mag-safe-silicone-transparent-main-61f10a86b12b2_2048x.jpg?v=1698679789',
    'iphone 12 pro max magsafe magnetic clear case': 'https://www.deep-media.pl/hpeciai/5fad96044d663d1eef0c2cd290436f26/pol_pl_D-Pro-Hybrid-MagSafe-Case-etui-magnetyczne-do-iPhone-12-Pro-Max-4891_1.webp',
    'iphone 13 magsafe magnetic clear case': 'https://cdn2.coolaccesorios.com/45483-thickbox_default/carcasa-cool-para-iphone-13-magnetica-transparente.jpg',
    'iphone 13 mini magsafe magnetic clear case': 'https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/products/pictures/item/free/original/apple/491997847/0/FK4Y39S7eG-_jdBu1-SV2-Apple-iPhone-13-Mini-Mobile-Case-491997847-i-1-1200Wx1200H.jpeg',
    'iphone 13 pro magsafe magnetic clear case': 'https://img.pccomponentes.com/articles/78/781964/1363-cool-funda-magnetica-transparente-para-iphone-13-pro.jpg',
    'iphone 13 pro max magsafe magnetic clear case': 'https://media.takealot.com/covers_images/c1bc239cd85c4f08a3e99d80958a4347/s-zoom.file',
    'iphone 14 plus magsafe magnetic clear case': 'https://media.takealot.com/covers_images/bd413d594e684fd39562c9ba821aef6a/s-zoom.file',
    'iphone 11 pro clear shockproof case': 'https://media.takealot.com/covers_images/eb32e51084f240fbac117d1bba5bf0a1/s-zoom.file',
    'iphone 11 pro max clear shockproof case': 'https://i5.walmartimages.com/seo/Apple-iPhone-11-Pro-Max-Clear-Case-ShockProof-Raised-Edge-Protection-HD-Clarity-Compatible-with-iPhone-11-Pro-Max_a24d4e9b-b71f-4877-ba0f-432b7427a85f.ad69fcde429f9405e4b16e151a6d7461.jpeg?odnBg=FFFFFF&odnHeight=768&odnWidth=768',
    'iphone 12 mini clear shockproof case': 'https://cdn.webshopapp.com/shops/319423/files/382260775/1000x1000x2/ceezs-ceezs-shockproof-tpu-huelle-iphone-12-mini-t.jpg',
    'iphone 12 pro clear shockproof case': 'https://img.drz.lazcdn.com/static/pk/p/0b2f98a41d78f6e4b196f092fb51809b.jpg_960x960q80.jpg_.webp',
    'iphone 13 mini clear shockproof case': 'https://i5.walmartimages.com/seo/iPhone-13-Mini-Case-Crystal-Clear-Anti-Scratch-Shock-Absorption-Hard-Phone-Cover-TPU-Bumper-Reinforced-Corners-Iphone-13-Mini-5-4-inch-Cases_2d67d242-6647-43e1-b946-5a2779c6c07f.b63c62560a54b8ff48c47c3a079dc6e4.jpeg',
    'iphone 13 pro max clear shockproof case': 'https://www.akashi.fr/6560-thickbox_default/coque-anti-chocs-angles-renforces-iphone-13-pro-max-67.jpg',
    'iphone 12 silicone case': 'https://istore.lt/media/catalog/product/cache/3/image/9df78eab33525d08d6e5fb8d27136e95/m/h/mhl53-iphone-12-pro-silicone-case-white-3.jpg',
    'iphone 12 pro silicone case': 'https://istore.lt/media/catalog/product/cache/3/image/9df78eab33525d08d6e5fb8d27136e95/m/h/mhl53-iphone-12-pro-silicone-case-white-3.jpg',
    'iphone 12 pro max silicone case': 'https://oneclick.com.py/upload/produtos/4dea78ce1d2d00e3746a881bc50c7322.jpg',
    'iphone 13 silicone case': 'https://www.rudy.ae/image/cache/catalog/products/Covers/MM283ZEA5-1000x1000.png',
    'iphone 13 mini silicone case': 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MM233?.v=1645481448443&fmt=jpeg&hei=2000&qlt=95&wid=2000',
    'iphone 13 pro silicone case': 'https://pb.telo24.ee/api/files/vkk5rigdvft8lyf/xpgmtok9flsw107/i_phone_13_pro_silicone_case_midnight_9fF7qGBKzO.jpeg',
    'iphone 13 pro max silicone case': 'https://alephksa.com/cdn/shop/files/Silicone_Case_Blue_Jay_Pro_Max_PDP_Image_Position-1_en_US_4d584f86-e1b3-41de-9a9f-7078664fae64.jpg?v=1688788925',
    'iphone 14 plus silicone case': 'https://mcprod.jumbo.ae/media/catalog/product/1/3/13.1.8c0bc22563.999xx_dhjgqxmjqt4iyoy7.jpg',
    'iphone 14 pro silicone case': 'https://st-troy.mncdn.com/mnresize/1500/1500/Content/media/ProductImg/original/mptg3zma-iphone-14-pro-siliconemagsafe-productred-637990341855573139.jpg',
    'iphone 15 plus silicone case': 'https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MWNG3?.v=1708130871498&fmt=jpeg&hei=2000&qlt=95&wid=2000',
    'iphone 15 pro silicone case': 'https://shop.switch.com.my/cdn/shop/files/iphone-15-pro-silicone-case-with-magsafe-cypress_MT1J3_AV3.png?v=1717697680&width=823',
    'a24 camera lens protector': 'https://static-01.daraz.com.np/p/831fd5c26e0e416ca9886c89caeebd0d.jpg',
    'a24 silicone case': 'https://resources.claroshop.com/medios-plazavip/s2/16605/5178165/656fa6bf0fd32-samsung-a14-a24-01-1600x1600.jpg',
    'a25 camera lens protector': 'https://www.mytrendyphone.eu/images/Samsung-Galaxy-A25-Hat-Prince-Camera-Lens-Tempered-Glass-Protector-GreenNone-27032024-01-p.jpg',
    'a26 camera lens protector': 'https://cdn11.bigcommerce.com/s-5uiyhy/images/stencil/original/products/146687/862073/NCLRTEM-A26-2__82400.1756144305.jpg?c=2',
    'a26 clear shockproof case': 'https://i5.walmartimages.com/seo/For-Samsung-Galaxy-A26-Case-Clear-Colored-Shockproof-Transparent-Hard-PC-Rubber-TPU-Hybrid-Bumper-Shell-Slim-Protective-Phone-Cover-Clear_53ea718e-789b-4785-8d6e-4f972b93d148.1612e5c9d1233a3192b5e1a602451921.jpeg',
    'a24 privacy tempered glass': 'https://www.mytrendyphone.eu/images/Privacy-Tempered-Glass-Screen-Protector-for-Samsung-Galaxy-A24-4G-21042023-03-p.webp',
    'a25 privacy tempered glass': 'https://i5.walmartimages.com/seo/MyBat-Pro-Privacy-Full-Coverage-Tempered-Glass-Screen-Protector-for-Samsung-Galaxy-A25-5G-Black_0ba17197-3de0-47f5-9795-fc8d8a6dc9cd.740731e9294e2815f15b5e84cea5d696.jpeg',
    'a34 privacy tempered glass': 'https://cdn.awsli.com.br/2500x2500/2569/2569613/produto/252569815ff3becde97.jpg',
    'a35 privacy tempered glass': 'https://noco.co.nz/cdn/shop/files/tg-glxa35-nj1p-samsung-galaxy-a35-5g-tempered-privacy-glass-screen-protector-0-18mm-362_grande.jpg?v=1741117919',
    'a36 privacy tempered glass': 'https://i5.walmartimages.com/seo/FDN-Privacy-Full-Coverage-Tempered-Glass-Screen-Protector-for-Samsung-Galaxy-A36-5G-Black_e54566c1-5fb0-4f66-9be4-8d0b7fee8aa5.c1779f72b685d1ef25a0fe23da1e25ba.jpeg',
    'a14 camera lens protector': 'https://mythiki.gr/pub/media/catalog/product/r/o/rosso-tempered-glass-camera-lens-protector-samsung-galaxy-a14-transparent-1_1.jpg',
    'a14 leather wallet flip case': 'https://i5.walmartimages.com/seo/CaseMe-Calf-Leather-Lining-Microfibre-Wallet-Case-Samsung-Galaxy-A14-6-6-inch-RFID-Blocking-Magnetic-Closure-Card-Slots-Cash-Slot-Kickstand-Shockproo_bd5ed29a-a2e8-4f13-b0cf-06021a0fc13f.46317cee62153c5fabb36554f606c41a.jpeg',
    'a14 privacy tempered glass': 'https://down-br.img.susercontent.com/file/sg-11134201-7rcde-lr50ethmw98g98',
    'a15 camera lens protector': 'https://images-cdn.ubuy.co.in/66c6bfd8ca51fa6e9f5f4334-2-set-for-samsung-galaxy-a15-5g-camera.jpg',
    'a15 leather wallet flip case': 'https://cdn11.bigcommerce.com/s-2gwuho/images/stencil/1280x1280/products/204722/2257487/EDA005784105E__21315.1725523907.jpg?c=2',
    'a15 privacy tempered glass': 'https://ghostek.com/cdn/shop/files/GLASS-SAMSUNG-A15-01-P_700x700.jpg?v=1717101492',
    'a16 camera lens protector': 'https://cdn11.bigcommerce.com/s-2gwuho/images/stencil/500x659/products/210830/2307104/AA-A165G-CAMGLASS-SING__28032.1737769778.png?c=2',
    'a16 privacy tempered glass': 'https://cdn11.bigcommerce.com/s-5uiyhy/images/stencil/1280x1280/products/142429/816154/PVTEM-5gA16__92101.1733949719.jpg?c=2',
    'a14 silicone case': 'https://www.cell-phones.gr/image/cache/catalog/1.2023/44377/ewewewewew-800x800w.jpg',
    'a24 clear shockproof case': 'https://static-01.daraz.com.np/p/3712cd27e159517ebfb59d3cab9d070f.jpg',
    'a34 silicone case': 'https://cdn.x-kom.pl/i/setup/images/prod/big/product-new-big%2C%2C2023/3/pr_2023_3_28_10_45_52_810_00.jpg',
    'a35 clear case': 'https://files.foxtrot.com.ua/PhotoNew/img_0_1612_24962_0_1_sExzcV.jpg',
    'iphone 13 pro max tempered glass screen protector': 'https://resource.2valor.com/oservice/Images/20210717/RIP13PMSC85A.jpg?v=1633923049',
    '7 silicone case': 'https://images-cdn.ubuy.com.bd/65c6f46ec190ea6ef265e92d-original-google-official-pixel-7-case.jpg',
    's21 ultra clear shockproof case': 'https://www.bigw.com.au/medias/sys_master/images/images/hd2/h36/115991878139934.jpg',
    'spark 20 pro clear case': 'https://img.drz.lazcdn.com/static/pk/p/438c8ca02249c10fc7c35662b0d3b43d.png_720x720q80.png',
    'note 40 pro clear case': 'https://http2.mlstatic.com/D_Q_NP_2X_969224-MEC92272441096_092025-E.webp',
    'redmi note 13 pro silicone case': 'https://img.zoreaksesuar.com/xiaomi-redmi-note-13-pro-4g-kilif-kamera-korumali-zore-ananas-kapak-xiaomi-redmi-note-13-pro-4g-zore-354748-31-B.jpg',
    '8 clear case': 'https://cdn11.bigcommerce.com/s-2gwuho/images/stencil/1280x1280/products/155668/2290214/CM052728__62472.1727423938.png?c=2',
    'a26 silicone case': 'https://saruk-web-images.s3.eu-north-1.amazonaws.com/Samsung%20Galaxy%20A26%20Silicone%20Cover.jpg',
    'a14 clear shockproof case': 'https://storage.googleapis.com/catalog-pictures-carrefour-es/catalog/pictures/hd_510x_/8434847067148_1.jpg',
    'a14 tempered glass screen protector': 'https://assets.kogan.com/images/9eight5/NEF-8176737616066/1-3dac59f9c5-ph-sam-2303-a14-5gspg_szhlltmj55m7.jpg?auto=webp&bg-color=fff&canvas=1200%2C800&dpr=1&enable=upscale&fit=bounds&height=800&quality=90&width=1200',
    'a15 silicone case': 'https://attifunda.com/cdn/shop/files/Samsung-Galaxy-A15-03_a92a1fc4-8867-4369-98a1-ec19f2573513_2048x.jpg?v=1720206179',
    'a24 leather wallet flip case': 'https://i5.walmartimages.com/seo/Decase-Samsung-Galaxy-A24-4G-Flip-Wallet-Phone-Case-RFID-Blocking-Shockproof-Hybrid-PU-Leather-TPU-Bumper-Card-Holder-Slots-Kickstand-4G-Brown_032b8869-07a5-4bab-a9fd-ca576b3d674f.dd08191d3b501025b59671150fcdebb4.jpeg',
    'a25 clear shockproof case': 'https://screenhug.co.nz/cdn/shop/files/A25BumperHardCL.jpg?v=1712064552&width=1080',
    'camon 30 pro clear case': 'https://s.alicdn.com/@sc04/kf/H0628bf02dbe44736bf6d171ff4d7fb60Q.jpg_640x640.jpg',
    'a16 clear shockproof case': 'https://media.ldlc.com/r1600/mktp/product/productImage/241128/106/41e4d5e2c60845cfbb0f8bf314171a63.webp',
    's26 ultra clear shockproof case': 'https://armor-x.com/cdn/shop/files/AHN-SS26-S26U-ARMOR-X-Samsung-Galaxy-S26-Ultra-case-SM-S948-armorx-Ultra-slim-shockproof-crystal-clear-case-case-protective-case_2.jpg?v=1765874947&width=1000',
    'iphone 17 pro max silicone case': 'https://ishop.gt/cdn/shop/files/IMG-17899330_m_jpeg_1.jpg?v=1757450002',
    'iphone 17 pro max magsafe magnetic clear case': 'https://www.nfm.com/on/demandware.static/-/Sites-nfm-master-catalog/default/dw986ae757/images/069/04/69041713-1.jpg',
    'iphone 16 pro max silicone case': 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MYYT3?.v=bXBlZlZsUzFiRGJCaytzamZ0akR1Z2tuVHYzMERCZURia3c5SzJFOTlPZ3oveDdpQVpwS0ltY2w2UW05aU90T3Vja1hnNlRzcUJGZGVaZU5qN0t6a0E&fmt=jpeg&hei=1144&qlt=90&wid=1144',
    'iphone 16 pro max clear shockproof case': 'https://media.falabella.com/falabellaCL/137452813_01/w%3D1500%2Ch%3D1500%2Cfit%3Dcover',
    '9 pro clear case': 'https://www.otterbox.com/on/demandware.static/-/Sites-masterCatalog/default/dw6cccfb49/productimages/dis/cases-screen-protection/symmetry-pixel-9-pro/symmetry-pixel-9-pro-clear-1.png',
    'a16 silicone case': 'https://www.click-case.com/cdn/shop/files/CL-SLSC-SAMGA16_media-Blue-1.jpg?v=1753146565',
    'a16 leather wallet flip case': 'https://s3-us-west-2.amazonaws.com/selroclientsprod1/8627/55618_f3b7b848-5054-4b90-9f37-51f35bbe0a370.jpg',
    'camon 20 clear case': 'https://img.drz.lazcdn.com/static/pk/p/5165965d9945c69a47054405be7328d9.jpg_720x720q80.jpg',
    'iphone 12 clear shockproof case': 'https://perfect.lk/cdn/shop/files/61z4nI-ic6L.jpg?v=1723381570&width=1445',
    'camon 30 clear case': 'https://img.drz.lazcdn.com/static/bd/p/42a56512bf5652054e8c114e8a109697.jpg_960x960q80.jpg_.webp',
    'camon 30 silicone case': 'https://i.ebayimg.com/images/g/iBEAAOSwM5tmG5fB/s-l1200.jpg',
    'camon 30 tempered glass screen protector': 'https://img.zoreaksesuar.com/tecno-camon-30-zore-maxi-glass-temperli-cam-ekran-koruyucu-tecno-camon-30-zore-380090-33-B.jpg',
    'camon 30 pro tempered glass screen protector': 'https://img.zoreaksesuar.com/tecno-camon-30-pro-5g-zore-maxi-glass-temperli-cam-ekran-koruyucu-tecno-camon-30-pro-5g-zore-380098-33-B.jpg',
    'iphone 17 pro magsafe magnetic clear case': 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MGFT4?.v=1757507958301&fmt=jpeg&hei=4000&qlt=90&wid=4000',
    'redmi note 14 pro plus clear case': 'https://www.cdiscount.com/pdt2/5/3/6/1/700x700/aaaob72536/rw/coque-pour-xiaomi-redmi-note.jpg',
    'phone ring holder pop grip': 'https://media.s-bol.com/34g5vB6qjBO/550x553.jpg',
    'samsung galaxy watch silicone band': 'https://images.prom.ua/6529714887_w640_h640_remeshok-ridge-sport.jpg',
    '45w pd car charger': 'https://cdn.hstatic.net/products/200000567141/01_8f9c9761a61e4b1583397852fda13ca6_666cb390259641baa0cfc9164db08c32_master.jpg',
    'car charger with type c cable': 'https://i.ebayimg.com/images/g/ahYAAOSwUTdk7hIN/s-l500.jpg',
    'dual usb 3 1a car charger': 'https://down-id.img.susercontent.com/file/id-11134207-7qul6-lfmcbvez8wy675',
    '20mm smartwatch strap': 'https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/MTA-8657532/no_brand_queen_strap_tali_jam_20mm_silicone_rubber_universal_quick_relase_pin_-_amazfit_haylou_mibro_-20mm-_full04_t76bbs1a.jpg',
    '22mm smartwatch strap': 'https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/90/MTA-133462143/queen_strap_tali_jam_22mm_universal_quick_relase_karet_jam_haylou_amazfit_full09_5gu7knj.jpg',
    '10w qi wireless charger pad': 'https://i5.walmartimages.com/seo/Qi-Wireless-Fast-Charger-For-Samsung-Galaxy-S10-S9-S8-For-iPhone-11-11Pro-Max-XS_748ce5f3-6a26-4fab-acfa-373da6956817.7a0984b8640d7c858577c7689c80ce5a.jpeg?odnBg=FFFFFF&odnHeight=640&odnWidth=640',
    'wired lavalier microphone': 'https://multimedia.bbycastatic.ca/multimedia/products/500x500/153/15325/15325612.jpg',
    'travel adapter': 'https://statics.qloud.ar/dps-digital-08-2021/230_19-01-2023-05-01-48-adap-allinonea-1.jpg',
    'usb c hub 4 in 1': 'https://www.fieldthree.co.jp/images/feeltek/hcm004ap2f.jpg',
    'car air vent phone holder': 'https://http2.mlstatic.com/D_Q_NP_2X_983944-MLB108343427255_032026-P-suporte-celular-gps-veicular-carro-ar-condicionado-gira-360.webp',
    'mobile gaming trigger controller': 'https://www.jiomart.com/images/product/original/rvhgy70um7/spinbot-battlemods-argo-4-buttons-capacitive-gaming-trigger-black-product-images-orvhgy70um7-p603898227-2-202308161026.jpg?im=Resize%3D%281000%2C1000%29',
    '20000mah solar power bank': 'https://cdn.taw9eel.com/media/catalog/product/cache/1/image/519x/9df78eab33525d08d6e5fb8d27136e95/m/e/mega223-.jpg',
    'smartwatch screen protector film': 'https://media.s-bol.com/DE8MKqRm3zMY/gLO5y9/550x614.jpg',
    '3 in 1 foldable wireless charging stand': 'https://royalcovers.pk/cdn/shop/files/3in1MagneticFoldableWirelessCharger1.webp?v=1758797935&width=600',
    'wireless charging car phone mount': 'https://images-na.ssl-images-amazon.com/images/I/71OiureMVPL.jpg',
    'usb c microsd card reader': 'https://c1.neweggimages.com/productimage/nb640/C3WGD2512050CM1BM3D.jpg',
    'usb c to ethernet adapter': 'https://cdn.gsmpunt.nl/product/150000/143791/ugreen-usb-c-naar-ethernet-internet-gigabit-adapter-1000mbps-zwart_1.jpg?class=imageview',
    'bluetooth fm transmitter car kit': 'https://i5.walmartimages.com/seo/VIGOR-Bluetooth-Car-Fm-Transmitter-Mp3-Player-Hands-Free-Radio-Adapter-Kit-Usb-Charger_393da446-5ca7-4db6-a61b-5bdb1bfb3d90.0320c80f6aff95f10ff70df5e800de9c.jpeg',
    'mobile phone cooling fan': 'https://bd-live-21.slatic.net/kf/S43778ac8e31e4247af7e693b3db423aa9.jpg',
    'tripod stand with bluetooth remote': 'https://i5.walmartimages.com/seo/Adjustable-62-Cell-Phone-Tripod-Versatile-Travel-Tripod-for-Convenient-and-Functional-Shooting-Compatible-with-iPhone-and-Android_63c171b6-9fd5-433a-8a8b-924a5556bea1.e774d0fc4b8a5727ca710d544f9fffab.jpeg',
    'lightning flash drive for iphone 128gb': 'https://c1.neweggimages.com/ProductImage/20-141-683-01.jpg',
    'usb memory card reader': 'https://image.rakuten.co.jp/ugreen-gear/cabinet/compass1663231544.jpg',
    'lightning cable mfi 2m': 'https://screenshelf.ie/cdn/shop/files/Hace010e094db4695bff064ea1c9117485.jpg_960x960_53420f4c-c83b-4e70-b528-a235a3a4a770.jpg?v=1695114068',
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
    '30w type c pd charger for iphone and android': 'https://myhypergear.com/cdn/shop/files/16313-HYG-30W-PD-Wall-Charger-White-003_54f97702-b918-4ad0-b44d-d20f2d203054_1200x1200.jpg?v=1755022521',
    'iphone 16 plus clear shockproof case': 'https://content2.rozetka.com.ua/goods/images/big/655214445.webp',
    'iphone 14 privacy tempered glass': 'https://media.extra.com/s/aurora/100317235_800/Hyphen-Defendr-Privacy-Tempered-Glass-for-iPhone-14%2CSelf-Installation-Applicator-Included%2C-Transpare?locale=en-GB%2Cen-%2A%2C%2A',
    's25 hydrogel screen protector': 'https://static.fnac-static.com/multimedia/Images/6B/E6/E6/1A/28208747-1505-3756-1.jpg',
    's24 clear shockproof case': 'https://www.akashi.fr/13413-thickbox_default/coque-anti-chocs-angles-renforces-galaxy-s24.jpg',
    'a36 clear shockproof case': 'https://www.toptecnouy.com/imgs/productos/productos32_25957.jpg',
    'a35 silicone case': 'https://www.samsungmobilestore.ro/image/cache/data/Accesorii_Galaxy_A_2024/A35/Silicone_Cover/ef-pa356tmegww-husa-samsung-silicone-cover-galaxy-a35-lime-800x700.jpg',
    'a25 leather wallet flip case': 'https://www.caseme-case.com/images/CaseMe-Samsung-A25-5G-023-Wallet-Case-Brown.jpg',
    'a16 tempered glass screen protector': 'https://www.blueshift.co.nz/cdn/shop/files/PH-SAM-2412-A16-5G.SPG_TF03KLDLCPYH.jpg?v=1736473928&width=1422',
    '9 tempered glass screen protector': 'https://gear31.com/cdn/shop/files/pixel-9-1.jpg?v=1756190354',
    'note 50 silicone case': 'https://img.tvcmall.com/dynamic/uploads/details/740x740_6601169652C-1.webp',
    'camon 30 pro silicone case': 'https://down-vn.img.susercontent.com/file/sg-11134201-7rdyt-lzg0wt5iotkn57',
    'a26 leather wallet flip case': 'https://i5.walmartimages.com/seo/CaseMe-Calf-Leather-Lining-Microfibre-Wallet-Case-Samsung-Galaxy-A26-5G-6-5-inch-RFID-Blocking-Magnetic-Closure-Card-Slots-Cash-Slot-Kickstand-Shockp_1818856d-5522-481b-960a-25de9e7e0722.a7124f61a61bf389dda4a23e27ae86d9.jpeg',
    'a25 silicone case': 'https://media.takealot.com/covers_images/5fc53587f03b48b8948dfeeee4bf264a/s-zoom.file',
    'a54 camera lens protector': 'https://resources.cdn-kaspi.kz/img/m/p/h8d/hf9/83007017025566.jpg?format=gallery-large',
    's23 ultra silicone case': 'https://cdn.samsungshop.com.ua/products/7762/cover/184650/ef-ps918_001_front_orange_221227.webp',
    'pixel 8 silicone case': 'https://m-cdn.phonearena.com/images/articles/406539-image/Pixel-8-Cases-gray.jpg',
    'a26 tempered glass screen protector': 'https://www.strike.com.au/cdn/shop/files/samsung-galaxy-a26-screen-protector-from-strike.jpg?v=1744007645',
    'a34 camera lens protector': 'https://www.giztop.com/media/catalog/product/cache/97cc1143d2e20f2b0c8ea91aaa12053c/s/a/samsung_galaxy_a34_case-_1.jpg',
    'reno 12 silicone case': 'https://gadgetguard.co.in/cdn/shop/files/5_a424aae0-b95c-41f0-ac62-da990410aa86.png?v=1755797309&width=1445',
    'a36 tempered glass screen protector': 'https://tm-prd-cdn.themarket.co.nz/resizer/view?b=productimages&h=1080&key=fa987352e397cf04a9f936c12618e9eb&w=1080',
    'a34 tempered glass screen protector': 'https://media.takealot.com/covers_images/3502395cd4324c12b331bbe046e708c3/s-zoom.file',
    'a54 tempered glass screen protector': 'https://cdn11.bigcommerce.com/s-rv26v3fbbl/images/stencil/1280x1280/products/42963/11364707/PH_SAM_2305_A54_5G.SPG_T10UIQ3ZBGNJ__10898.1758679564.jpg?c=1',
    'a55 tempered glass screen protector': 'https://tm-prd-cdn.themarket.co.nz/resizer/view?b=productimages&h=1080&key=221e0aca5ec26f6d415b105e3ccc7bb0&w=1080',
    'a36 camera lens protector': 'https://galaxystore.com.ua/content/images/2/zashchitnoe-steklo-na-kameru-imak-black-glass-lens-dlya-samsung-galaxy-a36-a366-75348509244954.jpg',
    'a56 leather wallet flip case': 'https://i.ebayimg.com/images/g/kIoAAeSwWTFn2s1W/s-l1200.jpg',
    'a56 clear shockproof case': 'https://img.pccomponentes.com/articles/1087/10874014/1985-carcasa-cool-para-samsung-galaxy-a56-5g-antishock-transparente.jpg',
    'a56 camera lens protector': 'https://panzerglass.com/cdn/shop/files/sarritrg38380_0_93898e33-fbbd-4088-a2ce-5929c029fea2.jpg?v=1751528992',
    'a56 tempered glass screen protector': 'https://thumb.pccomponentes.com/w-530-530/articles/1087/10872032/2356-samsung-protector-de-pantalla-para-samsung-galaxy-a56-5g-opiniones.jpg',
    'a26 privacy tempered glass': 'https://www.pbtech.co.nz/imgprod/M/P/MPPGEN0814__1.jpg?h=2890834654',
    'a55 privacy tempered glass': 'https://www.mytrendyphone.eu/images/Privacy-Full-Cover-Tempered-Glass-Screen-Protector-Samsung-Galaxy-A55-Black-Edge-20032024-01-p.webp',
    'iphone 17 pro privacy tempered glass': 'https://www.mybat.com/cdn/shop/files/BIP17PSCF112-1.jpg?v=1774053326',
    's23 ultra leather wallet flip case': 'https://multimedia.bbycastatic.ca/multimedia/products/500x500/172/17233/17233803.jpeg',
    's21 ultra silicone case': 'https://next-media.elkjop.com/image/dv_web_D180001002692146/289171/samsung-original-galaxy-s21-ultra-kuori-silicone-cover-s-pen-musta.jpg',
  },
  apple: {
    '96w macbook charger': 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MW2L3_GEO_BR?.v=1711746828728&fmt=jpeg&hei=2000&qlt=95&wid=2000',
    'original lightning cable': 'https://media.4rgos.it/i/Argos/1168790_R_Z004A',
    'watch magnetic fast charging cable': 'https://cf.shopee.tw/file/tw-11134207-7r98t-lx6efgxer4ti73',
    'magsafe battery pack': 'https://ec.treasure-f.com/images/1085000892502553/1500/1085000892502553_02_0915w.jpeg',
    '20w usb c fast charger': 'https://store.storeimages.cdn-apple.com/8567/as-images.apple.com/is/MU7T2_AV2_GEO_JP?.v=1542406385978&fmt=jpeg&hei=1144&qlt=90&wid=1144',
    '30w usb c charger': 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MY1W2_GEO_BR?.v=1595349845000&fmt=jpeg&hei=2000&qlt=95&wid=2000',
    '61w macbook charger': 'https://i.ebayimg.com/images/g/8TMAAOSwFNdjGm8j/s-l1200.jpg',
    'magsafe charger 15w': 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MHXH3_AV1?.v=M1VzY2ljeFlzTWQ3Nk00MURQVnpSMVZya2lKWlJmUEwrYndWOTJiVWJWQUYwVmtIbGRkS25RMVpBRlo0bk5DUUJrc0hiZWVveXB2VlZCZXFveE1jSUE&fmt=jpeg&hei=1144&qlt=90&wid=1144',
    'usb c charge cable 1m': 'https://admin.js.qa/cdn-cgi/image/format%3Dwebp%2Cquality%3D80/media/catalog/product/cache/ad992bc691f4810f5e4a3ed19a3544f2/6/0/601001000006946_1.jpg',
    'iphone premium glass': 'https://sumahocase.shop/cdn/shop/files/2023-08-2716.22.46_84300245-d20f-4bf3-ae89-caf1de17103f.jpg?v=1693124147',
    '35w dual usb c port compact power adapter': 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MNWP3_GEO_CN?.v=cFgzRmJQU0dkUlZ3TWE0YmJhUlljVnFwc3MzeTdYYk93SEk5TXdaOTI1eStpNFY0WVMxUVlnblJXSGt4T2pKc05YajRySzdhTG5JS2RCRzRBYTNjWlE&fmt=jpeg&hei=1144&qlt=90&wid=1144'
  },
  anker: {
    '20000mah': 'https://down-sg.img.susercontent.com/file/sg-11134207-824gn-mfnfqx6t1y4p23',
    '20 000mah': 'https://down-sg.img.susercontent.com/file/sg-11134207-824gn-mfnfqx6t1y4p23',
    '737 24000mah 140w power bank': 'https://cdn.shopify.com/s/files/1/0493/9834/9974/products/A1289011-Anker_737_Power_Bank_PowerCore_24K_1.png?v=1775967275&width=3840',
    '3 in 1 wireless charging station': 'https://www.notebookcheck.net/fileadmin/_processed_/f/0/csm_Anker-3-in-1-Prime-Wireless-charging-station-1_f15e2c3da0.png',
    'powercore 10000mah': 'https://rokbucket.rokomari.io/ProductNew20190903/1104X1581/Anker_PowerCore_10000_PD_Redux_Power_Ban-Anker-7cb01-355007.jpg',
    'maggo 10000mah': 'https://down-my.img.susercontent.com/file/my-11134207-7ras9-m73anjp8iaaqa3'
  },
  baseus: {
    '10000mah 20w': 'https://cellphones.com.vn/media/catalog/product/p/i/pin-sac-du-phong-baseus-bipow-10000mah-20w-man-hinh-lcd_1_.png',
    '20000mah 65w power bank': 'https://gobaseus.com/cdn/shop/files/PWBSTAR-LORDDIGITAL20000_media-06.jpg?v=1703016561&width=1445'
  },
  'google pixel': {
    '30w usb c charger': 'https://static01.galaxus.com/productimages/3/8/5/4/5/7/2/3/8/5/7/6/6/0/5/7/0/0/8/019c2223-e232-7e9a-9713-09d54477ae2b_720.jpeg'
  },
  sandisk: {
    'ultra microsd card 512gb': 'https://media2.nbb-cdn.de/images/products/sandisksdxc512GB_740e.jpg'
  },
  seagate: {
    'portable external hard drive 2tb': 'https://s3.us-east-1.amazonaws.com/product-image-bucket-prod-us/527636-Product-0-I-637617023901551247.jpg'
  },
  kingston: {
    'datatraveler exodia usb flash drive': 'https://tuanphong.vn/pictures/full/2021/10/1634005371-662-usb-256gb-datatraveler-exodia-dtx-2.jpg',
    'canvas select microsd card 128gb': 'https://www.scan.co.uk/images/products/xlarge/2951689-xl-c.jpg'
  },
  oraimo: {
    '20000mah': 'https://djokstore.ci/cdn/shop/files/1_50471d38-dc64-4268-88ce-49609bf1e8ed.jpg?v=1699532264',
    'slim 5000mah power bank': 'https://down-tw.img.susercontent.com/file/tw-11134207-7rasc-m2ryya77cmsre4',
    'drivegan 69w dual super car charger': 'https://cdn-img.oraimo.com/UG/2025/11/25/OCC-7691D-6.png',
    'hydra 8 strong magnetic car mount': 'https://neotechaccessories.com/cdn/shop/files/oraimo-hydra-8-magnetic-air-vent-car-phone-mountneo-tech-accessories-8066670.webp?v=1780881618',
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
    'powercube 10w': 'https://cdn-img.oraimo.com/fit-in/600x600/KE/product/2024/11/20/OCW-1111U-M53.png',
  },
  oppo: {
    '33w supervooc charger': 'https://www.bscom.cz/images/0/082d1fcae77407c9/2/oppo-nabijecka-vcb3haeh-3a-33w-usb3-0-white-eu.jpg?hash=488245943',
    '65w supervooc charger': 'https://down-my.img.susercontent.com/file/my-11134207-7rase-ma12mub11ecl8c',
    '80w supervooc charger': 'https://cdn.grupoelcorteingles.es/SGFM/dctm/MEDIA03/202408/28/00189050605206____3__1200x1200.jpg?height=1200&impolicy=Resize&width=1200'
  },
  romoss: {
    '30000mah': 'https://www.firstshop.co.za/cdn/shop/files/pmt30-192-2133h-power-adapters-inverters-59657771909487.jpg?v=1737600765&width=1200',
    '20000mah': 'https://cdn.comfy.ua/media/catalog/product/cache/5/image/600x/9df78eab33525d08d6e5fb8d27136e95/4/0/4032138112.webp.jpg'
  },
  samsung: {
    'wireless charger': 'https://sitem.ssgcdn.com/86/83/69/item/1000385698386_i1_750.jpg',
    'curved screen protector': 'https://i.ebayimg.com/images/g/2IMAAeSwBB9pCs51/s-l1600.jpg',
    '25w car charger': 'https://i.ebayimg.com/images/g/XyYAAOSw8pZkRi1C/s-l400.jpg',
    'evo plus microsd card 64gb': 'https://media.binglee.com.au/cdn-cgi/image/fit%3Dscale-down%2Cf%3Dauto%2Cw%3D1079/8/9/5/7/8957d909675d76bb3448e5a73bba2b2ef30abb09_Samsung_MB_MC64SA_APC_Memory_Cards___Readers_Hero_1.jpg',
    'evo plus microsd card 128gb': 'https://images.samsung.com/kdp/goods/2026/03/30/b024e0ad-9bec-4e8e-a508-f354fc20b0b8.png',
    'evo plus microsd card 256gb': 'https://cdn.mwave.com.au/images/400/samsung_256gb_evo_plus_microsdxc_v30_a2_u3_memory_card_160mbs_ac91628_6550.jpg',
    '10000mah 25w': 'https://www.megatone.net/images/Articulos/zoom2x/99/MKT1943MTP-2.jpg',
    'portable ssd t7': 'https://media.ldlc.com/r1600/ld/products/00/05/65/57/LD0005655730_2_0005655840.jpg',
    'original usb c cable 1m': 'https://img.pchome.com.tw/cs/items/DYBA67A900GCERU/l000001_1727420397.jpg',
    'watch charger': 'https://multimedia.bbycastatic.ca/multimedia/products/1500x1500/184/18479/18479028.jpg',
    '15w wireless charger pad': 'https://sitem.ssgcdn.com/86/83/69/item/1000385698386_i1_750.jpg',
    'wireless charger duo': 'https://springkart.in/cdn/shop/files/samsung-wireless-charger-dual-usb-port-view.webp?v=1744622460&width=1445',
    '15w adaptive fast charger': 'https://cdn.manomano.com/pim-media/images/medium/9ef9279c0b7d4b1b5755e47d911cdb1bd6385972.jpg'
  },
  tecno: {
    '10000mah power bank': 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7/p/o/powerbank_tecno_l101q_-_10000mah_1_.jpg',
    '18w fast charger': 'https://ph-live-01.slatic.net/p/b673f3e5ba09fd93fd0c743b1f986eb3.jpg',
    '45w fast charger': 'https://down-ph.img.susercontent.com/file/cn-11134207-7ras8-maxu7ra3h9649d',
    '70w ultra fast charger': 'https://img.drz.lazcdn.com/static/pk/p/9ca5c8535916b50d1039d30367816517.jpg_960x960q80.jpg_.webp',
    '33w fast charger': 'https://site.glotelho.cm/media/catalog/product/cache/3d5322e2293df1ca8e64a115bdb04917/c/h/chargeur_rapide_-_tecno_u330teb_c11.jpg'
  },
  infinix: {
    '18w fast charger': 'https://infinixmobiles.in/cdn/shop/files/6_320189b6-397d-43c7-930c-ef0d391cd3ff.webp?v=1767591723&width=2000',
    '33w fast charger': 'https://pk.xpark.com/media/catalog/product/cache/cc4974be1c303eaafb326ed210fe8c88/w/h/whatsapp_image_2025-04-28_at_16.26.07_3__1.jpeg',
    '45w fast charger': 'https://pk.xpark.com/media/catalog/product/cache/cc4974be1c303eaafb326ed210fe8c88/w/h/whatsapp_image_2025-04-28_at_16.26.07_1.jpeg'
  },
  itel: {
    '18w fast charger': 'https://site.glotelho.cm/media/catalog/product/cache/a58e2aabece67ef1697e83a3a038bdf7/c/h/chargeur_-_itel_icw_182ec_-_18_watts_-_avec_cordon_usb_vers_type-c_9__1.jpg',
    '10w charger': 'https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/93/MTA-155622126/itel_itel_10w_kepala_charger_kabel_type-c_fast_charging_icw-102ec_adapter_full03_tc5ggcrf.jpg'
  },
  xiaomi: {
    '20000mah': 'https://down-sg.img.susercontent.com/file/sg-11134207-23010-ayqlrlw203lv04',
    '10000mah 22 5w': 'https://laptopmarket.az/image/cache/catalog/Xiaomi-Power-Bank-3-10000mAh-22-5W-PB100DZM-QC3-0-PD-Type-C-Two-way-Fast01-1000x1000.jpg',
    '33w fast charger': 'https://xiaomistoreph.com/cdn/shop/files/Xiaomi_33WChargingComboType-AEU_WBG_2_1198x1198.jpg?v=1749552534',
    '30000mah 50w power bank': 'https://down-my.img.susercontent.com/file/my-11134207-7rasm-m8k8mjqlok6s04'
  }
};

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
    'watch ultra': 'https://fdn2.gsmarena.com/vv/pics/apple/apple-watch-ultra-1.jpg',
    'watch series 10': 'https://fdn2.gsmarena.com/vv/bigpic/apple-watch-series-10.jpg',
    'watch series 6': 'https://cdsassets.apple.com/live/7WUAS350/images/apple-watch/apple-watch-series6-aluminum-gps-colors.png',
    'watch series 3': 'https://cdsassets.apple.com/live/7WUAS350/images/apple-watch/series3-apple-watch-gps-aluminum.png',
    'watch series 9': 'https://fdn2.gsmarena.com/vv/bigpic/apple-watch-series-9.jpg',
    'watch se': 'https://fdn2.gsmarena.com/vv/bigpic/apple-watch-se-2022.jpg',
    'se 1st gen': 'https://i.ebayimg.com/images/g/6MYAAOSw4OBjh7nB/s-l1200.png'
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
    'watch 4': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-watch4.jpg',
    'watch 4 classic': 'https://fdn2.gsmarena.com/vv/pics/samsung/galaxy-watch4-classic-1.jpg',
    'watch 5': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-watch5.jpg',
    'watch 5 pro': 'https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-watch5pro-1.jpg',
    'watch active 2': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-watch-active2-stainless-steel.jpg',
    'watch 8 classic': 'https://api.samsungmobilepress.com/file/5495BF8144384EE8F4F31254738F9871BE8B11EB552D4F792499937805A123A53F051E9A7FAC6A8499AC9150BD986600DE33B0D2CFACD9366B09B2236275808A365F198DAB89B4ED9C19B4469290D41ED67D25E9E2C78856B69FF004CD241287E29EA0C5F10FCFF6034D6FDBC5CCE88E2732F47F',
    'watch6 classic': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-watch6-classic.jpg',
    'watch6': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-watch6.jpg',
    'watch 6': 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-watch6.jpg'
  },
  bebe: {
    'tab b52 plus hd kids tablet': 'https://iziway.cm/images/thumbs/0051828_tablette-educative-bebe-tab-b52-16-go-2-go-2000-mah-petite-voiture-offerte-6-mois-garantis.jpeg'
  },
  xiaomi: {
    'pad 7 pro': 'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-pad-7-pro.jpg',
    'pad 7': 'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-pad-7.jpg',
    'pad 6': 'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-pad-6.jpg',
    'smart band 9': 'https://fdn2.gsmarena.com/vv/bigpic/xiaomi-smart-band-9.jpg'
  }
};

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

function normalizedFallbackModel(row) {
  let model = String(row.model || '').toLowerCase().replace(/(\d),(\d{3})/g, '$1$2').replace(/\+/g, ' plus ').replace(/[^a-z0-9]+/g, ' ');
  const brand = String(row.brand || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  if (brand) model = model.replace(new RegExp('^' + brand + ' '), '');
  model = model.replace(/^(google pixel|pixel|galaxy |apple watch )/, '');
  model = model.replace(/\b(32|64|128|256|512|1024)\s?gb\b/g, ' ')
    .replace(/\b(2|3|4|6|8|12|16)\s?gb\s?ram\b/g, ' ')
    .replace(/\s+/g, ' ').trim();
  if (String(row.category || '').toLowerCase() === 'accessory') {
    const storage = String(row.storage || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    if (storage && !model.includes(storage)) model = (model + ' ' + storage).trim();
  }
  if (String(row.category || '').toLowerCase() === 'smartwatch' && brand === 'apple') {
    if (!/^se 1st gen\b/.test(model) && /^(series |ultra|se\b)/.test(model)) model = 'watch ' + model;
  }
  return model;
}

function phoneFallbackPhoto(row) {
  if (!row || String(row.category || '').toLowerCase() !== 'phone' ||
      !['brand new', 'uk used'].includes(String(row.condition || '').trim().toLowerCase())) return null;
  const brand = String(row.brand || '').trim().toLowerCase();
  if (brand === 'samsung') {
    const model = String(row.model || '')
      .toLowerCase().replace(/\+/g, ' plus ').replace(/[^a-z0-9]+/g, ' ')
      .replace(/^(samsung )?(galaxy )?/, '')
      .replace(/\b(64|128|256|512|1024)\s?gb\b/g, ' ')
      .replace(/\b(4|6|8|12|16)\s?gb\s?ram\b/g, ' ')
      .replace(/\b(4|6|8|12|16)\s?gb\b/g, ' ')
      .replace(/\s+/g, ' ').trim();
    return SAMSUNG_PRODUCT_IMAGES[model] || null;
  }
  if (brand === 'apple') {
    const model = String(row.model || '').toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ').trim()
      .replace(/\s+(64|128|256|512)gb.*$/i, '').trim();
    return SEO_PRODUCT_IMAGES[model] || null;
  }
  const wanted = brand.replace(/[^a-z0-9]+/g, '');
  const mapName = Object.keys(OTHER_PHONE_IMAGES).find(name =>
    name.toLowerCase().replace(/[^a-z0-9]+/g, '') === wanted
  );
  if (!mapName) return null;
  const model = normalizedFallbackModel(row)
    .replace(/\b(5g|4g|lte)\b/g, ' ').replace(/\s+/g, ' ').trim();
  return OTHER_PHONE_IMAGES[mapName][model] || null;
}

function mappedFallback(map, model) {
  if (!map || !model) return null;
  const key = Object.keys(map).sort((a, b) => b.length - a.length)
    .find(candidate => model === candidate || model.startsWith(candidate + ' '));
  return key ? map[key] : null;
}

function tvFallbackPhoto(row) {
  if (!row || String(row.category || '').toLowerCase() !== 'tv' ||
      !['brand new', 'uk used'].includes(String(row.condition || '').trim().toLowerCase())) return null;
  const map = TV_IMAGE_FALLBACKS[String(row.brand || '').trim().toLowerCase()];
  if (!map) return null;
  const model = normalizedFallbackModel(row);
  const key = Object.keys(map).sort((a,b) => b.length-a.length).find(k => model.includes(k));
  return key ? map[key] : null;
}

function accessoryFallbackPhoto(row) {
  if (!row || String(row.category || '').toLowerCase() !== 'accessory' ||
      !['brand new', 'uk used'].includes(String(row.condition || '').trim().toLowerCase())) return null;
  const map = ACCESSORY_IMAGE_FALLBACKS[String(row.brand || '').trim().toLowerCase()];
  return mappedFallback(map, normalizedFallbackModel(row));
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



module.exports = function productImageFallback(row) {
  return phoneFallbackPhoto(row) || laptopFallbackPhoto(row) || tvFallbackPhoto(row) || accessoryFallbackPhoto(row) || audioFallbackPhoto(row) || deviceFallbackPhoto(row);
};
