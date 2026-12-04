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
    'macbook pro 16 inch m4 max': 'https://media-cdn.bnn.in.th/443912/MacBook_Pro_16-inch_M4_Pro_or_Max_chip_Space_Black_1.jpg',
    'macbook pro m1 pro': 'https://buytec.it/cdn/shop/products/apple-apple-macbook-pro-16-m1-max-10-cpu-32-gpu-64gb-1tb-2021-b-7155403-b2-39534899986672_2048x2048.jpg?v=1676307721'
  },
  asus: {
    'zenbook 14 oled': 'https://press.asus.com/assets/w_1024%2Ch_1024/81924e9b-0644-4e0f-85eb-c5e748f84180/ASUS%20Zenbook%2014%20OLED_UX3405MA_Product%20photo_3S_Foggy%20Silver_03.PNG',
    'rog strix g16': 'https://in.store.asus.com/media/catalog/product/g/6/g614ji-bg711ws_1_.jpg',
    'vivobook 15 oled': 'https://www.cdrmarket.cz/imgcache/6/8/pi54-185-m1505-oled249w-Vivobook-15-OLED-X1505V-M1505Y-noftp-1_-1_-1_236320.jpg',
    'tuf gaming f17': 'https://i5.walmartimages.com/seo/TUF-Gaming-F17-17-3-Full-HD-Gaming-Laptop-Intel-Core-i7-i7-13620H-NVIDIA-GeForce-RTX-4060-8-GB-1TB-SSD-Windows-11-Home-FX707VV-RB74_0766ce11-bc10-4e50-b5a1-393339b235c7.438f61f598bbbf730c3185f11a83e80c.jpeg',
    'rog zephyrus duo': 'https://f00.esfr.pl/foto/4/139005234201/37923363e959a544b29b87b9b4b1fd09/asus-laptop-gx650-16-r9-64gb-4tb-4090-w11p%2C139005234201_5.webp'
  },
  dell: {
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
,    'spectre x360 16': 'https://media2.nbb-cdn.de/images/products/23C2_Spectre_x360_Herbie_16_NightfallBlack_9MPCam_wPen_Win11_Tablet_03_0696.png?size=390'  },
  lenovo: {
    'thinkpad t480': 'https://images-cdn.ubuy.co.in/63513a37f69e5e1e8f6a69b4-used-lenovo-thinkpad-t480-14-hd.jpg',
    'thinkpad t14 gen 3': 'https://mac24h.vn/images/detailed/90/T14_GEN_3_Mac24h_yn2j-b7_vhp8-j4.jpg',
    'thinkpad x1 carbon gen 9': 'https://i.ebayimg.com/images/g/mZIAAOSwbIZjJiAm/s-l1200.jpg',
    'legion 5': 'https://defis.ua/image/cache/catalog/2/21/21383-500x500.jpg',
    'legion pro 7': 'https://notebookspec.com/storage/notebook/13392-1.png',
    'yoga 9i': 'https://p4-ofp.static.pub/fes/cms/2024/02/08/js9ayj9ns3czgqz8c13sx9nwa3tb8q408836.png'
  },
  samsung: {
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
    'uhd ur series': 'https://www.lg.com/content/dam/channel/wcms/my/images/tvs/55ur7550psc_ats_eaml_my_c/gallery/DZ-01.jpg'
  },
  sony: {
    'oled a80 series': 'https://imgs.dev-almanea.com/media/catalog/product/1/3/139904699465041.jpg',
    'oled a95 series': 'https://hkele.com.hk/image/cache/product/Screenshot-2024-12-27-170326-800x800.jpg'
  },
  hisense: {
    'u7 uled': 'https://thumbs.ielectro.es/product/med/26766.webp'
  },
  tcl: {
    'c645': 'https://aws-obg-image-lb-4.tcl.com/content/dam/brandsite/region/europe/products/tv/c-series/c645/id-image/65-55-50c645/50-55-65-c64-front.png?t=1679637491642&w=800',
    'c845': 'https://www.appliancesonline.com.au/ak/4/2/f/e/42feb7a01fff275488b5ab04f201eabc0afb8df4_C845_55_65_75_85_front_inscreen-high.jpeg?width=814',
    'p635': 'https://assets.asaxiy.uz/product/items/desktop/b53b3a3d6ab90ce0268229151c9bde112022112617175322867PPhHXhcXyG.jpg.webp',
    'p735': 'https://cdn1.smartprix.com/rx-iZ9MD3ER8-w1200-h1200/Z9MD3ER8.webp'
  }
};

const ACCESSORY_IMAGE_FALLBACKS = {
  universal: {
    'pova 6 pro clear case': 'https://www.jiomart.com/images/product/original/rvl2q33ts2/casotec-crystal-clear-back-case-for-tecno-pova-6-pro-5g-raised-bumps-for-camera-screen-protection-clear-soft-silicone-back-case-cover-for-tecno-pova-6-pro-5g-tpu-transparent-product-images-orvl2q33ts2-p609342660-0-202406130752.jpg?im=Resize%3D%28420%2C420%29',
    'pova 6 pro silicone case': 'https://www.jiomart.com/images/product/original/rvl2q33ts2/casotec-crystal-clear-back-case-for-tecno-pova-6-pro-5g-raised-bumps-for-camera-screen-protection-clear-soft-silicone-back-case-cover-for-tecno-pova-6-pro-5g-tpu-transparent-product-images-orvl2q33ts2-p609342660-0-202406130752.jpg?im=Resize%3D%28420%2C420%29',
    'pova 6 pro tempered glass screen protector': 'https://down-ph.img.susercontent.com/file/cn-11134208-7r98o-lsxec8lrcqzxab',
    'pova 6 pro camera lens protector': 'https://down-ph.img.susercontent.com/file/cn-11134208-7r98o-lsxec8lrcqzxab',
    'smart 9 clear case': 'https://down-sg.img.susercontent.com/file/sg-11134301-824hh-mf0k3n5lwvez14',
    'smart 9 tempered glass screen protector': 'https://down-sg.img.susercontent.com/file/sg-11134301-824hh-mf0k3n5lwvez14',
    'smart 9 camera lens protector': 'https://down-sg.img.susercontent.com/file/sg-11134301-824hh-mf0k3n5lwvez14',
    'hot 40 tempered glass screen protector': 'https://dstore.tn/3760-large_default/film-en-verre-trempe-super-glass-pour-infinix-hot-40.jpg',
    'hot 40 pro tempered glass screen protector': 'https://a.allegroimg.com/original/115853/1e55fc474cdcb56eb9f20da99517/ETUI-do-Infinix-HOT-40-Pro-X6837-4G-LTE-PANCERNE-PHANTOM-zielone-i-SZKLO',
    'reno 8 clear case': 'https://ibroz.com/14203-thickbox_default/oppo-reno-8-5g-pack-coque-antichoc-protection-ecran-9h-transparent.jpg',
    'reno 8 silicone case': 'https://down-my.img.susercontent.com/file/my-11134207-7rase-m3nk55r664xo48',
    'reno 8 tempered glass screen protector': 'https://ibroz.com/14203-thickbox_default/oppo-reno-8-5g-pack-coque-antichoc-protection-ecran-9h-transparent.jpg',
    'reno 10 clear case': 'https://i.ebayimg.com/images/g/19YAAOSwQa5lLqg2/s-l1200.jpg',
    'reno 10 silicone case': 'https://i.ebayimg.com/images/g/19YAAOSwQa5lLqg2/s-l1200.jpg',
    'reno 10 tempered glass screen protector': 'https://i.ebayimg.com/images/g/19YAAOSwQa5lLqg2/s-l1200.jpg',
    'reno 12 clear case': 'https://boulanger.scene7.com/is/image/Boulanger/6231780962910_pdm_0?fmt=png-alpha&hei=535&op_usm=1.75%2C0.3%2C2%2C0&resMode=sharp2&wid=535',
    'reno 12 silicone case': 'https://cover-discount.ch/cdn/shop/files/6601106270A-1_1000X1000_c99a4b65-783a-4c5b-89b1-d87403820b8e.jpg?v=1723713511',
    'reno 12 tempered glass screen protector': 'https://boulanger.scene7.com/is/image/Boulanger/6231780962910_pdm_0?fmt=png-alpha&hei=535&op_usm=1.75%2C0.3%2C2%2C0&resMode=sharp2&wid=535',
    'redmi 13 clear case': 'https://dealy.com/2610337-large_default/coque-xiaomi-redmi-13-4g-transparente-avec-protecteur-ecran-en-verre-trempe.jpg',
    'redmi 13 silicone case': 'https://dealy.com/2610337-large_default/coque-xiaomi-redmi-13-4g-transparente-avec-protecteur-ecran-en-verre-trempe.jpg',
    'redmi 13 tempered glass screen protector': 'https://dealy.com/2610337-large_default/coque-xiaomi-redmi-13-4g-transparente-avec-protecteur-ecran-en-verre-trempe.jpg',
    'redmi note 12 clear case': 'https://media.cdnws.com/_i/58003/5068/3243/68/coque-transparente-verres-trempes-x2-tpu-redmi-note-12-4g-little-boutik.jpeg',
    'redmi note 13 pro clear case': 'https://a.allegroimg.com/original/112fbb/861a91cb4001bf1373d9a40ddede/Etui-do-XIAOMI-REDMI-NOTE-13-PRO-5G-ANTI-SHOCK-OBUDOWA-CASE-CLEAR-2X-SZKLO',
    'redmi note 13 pro tempered glass screen protector': 'https://a.allegroimg.com/original/112fbb/861a91cb4001bf1373d9a40ddede/Etui-do-XIAOMI-REDMI-NOTE-13-PRO-5G-ANTI-SHOCK-OBUDOWA-CASE-CLEAR-2X-SZKLO',
    'redmi note 14 pro plus tempered glass screen protector': 'https://static-01.daraz.com.np/p/34bcc2e3f004c04e0ec92bbb457e5071.jpg',
    'note 40 clear case': 'https://down-id.img.susercontent.com/file/id-11134207-7r98u-ltm81e3r1da0dd',
    'note 40 tempered glass screen protector': 'https://down-id.img.susercontent.com/file/id-11134207-7r98u-ltm81e3r1da0dd',
    'note 40 pro silicone case': 'https://images-cdn.ubuy.co.in/667ecb0d2ab3212d2472e428-phone-case-for-infinix-note-40-pro-5g.jpg',
    'note 40 pro tempered glass screen protector': 'https://images-cdn.ubuy.co.in/667ecb0d2ab3212d2472e428-phone-case-for-infinix-note-40-pro-5g.jpg',
    'note 50 clear case': 'https://down-ph.img.susercontent.com/file/sg-11134201-7rent-m8hig4lex0nr21',
    'note 50 silicone case': 'https://img.ltwebstatic.com/v4/j/spmp/2025/05/14/6e/17471852578044da2f92052a3417ba35bf0333ad89_square_thumbnail_750x999.webp',
    'note 50 tempered glass screen protector': 'https://img.ltwebstatic.com/v4/j/spmp/2025/05/14/6e/17471852578044da2f92052a3417ba35bf0333ad89_square_thumbnail_750x999.webp',
    'note 50 pro silicone case': 'https://img.ltwebstatic.com/v4/j/spmp/2025/05/14/6e/17471852578044da2f92052a3417ba35bf0333ad89_square_thumbnail_750x999.webp',
    'note 50 pro tempered glass screen protector': 'https://img.ltwebstatic.com/v4/j/spmp/2025/05/14/6e/17471852578044da2f92052a3417ba35bf0333ad89_square_thumbnail_750x999.webp',
    'hot 50 silicone case': 'https://m.media-amazon.com/images/I/51vo8ST6xbL._AC_SL1000_.jpg',
    'hot 50 tempered glass screen protector': 'https://m.media-amazon.com/images/I/51vo8ST6xbL._AC_SL1000_.jpg',
    's26 silicone case': 'https://www.ringkestore.com/cdn/shop/files/SILICONE_MAG_WARM-GRAY_ESTG_CAMERA_1c48587f-3bf5-4920-adf2-d3ad18633101.jpg?v=1770842818&width=1290',
    's26 camera lens protector': 'https://www.ringkestore.com/cdn/shop/files/SILICONE_MAG_WARM-GRAY_ESTG_CAMERA_1c48587f-3bf5-4920-adf2-d3ad18633101.jpg?v=1770842818&width=1290',
    's26 tempered glass screen protector': 'https://www.ringkestore.com/cdn/shop/files/SILICONE_MAG_WARM-GRAY_ESTG_CAMERA_1c48587f-3bf5-4920-adf2-d3ad18633101.jpg?v=1770842818&width=1290',
    's26 plus clear shockproof case': 'https://cdn11.bigcommerce.com/s-824b2/products/34806/images/404033/efcsg299d3obdl__1__04506.1773982112.650.650.jpg?c=2',
    's26 plus camera lens protector': 'https://cdn11.bigcommerce.com/s-824b2/products/34806/images/404033/efcsg299d3obdl__1__04506.1773982112.650.650.jpg?c=2',
    's26 plus tempered glass screen protector': 'https://cdn11.bigcommerce.com/s-824b2/products/34806/images/404033/efcsg299d3obdl__1__04506.1773982112.650.650.jpg?c=2',
    's26 plus silicone case': 'https://media.ldlc.com/r1600/mktp/product/productImage/260401/132/f0fc5f7e16504b38973387fd29127f81.webp',
    's25 clear shockproof case': 'https://panzerglass.com/cdn/shop/files/crrchpug38388_01_115ff5a7-d3d5-4c10-b7a7-f9649a362c1d.jpg?v=1751528384',
    's25 camera lens protector': 'https://panzerglass.com/cdn/shop/files/crrchpug38388_01_115ff5a7-d3d5-4c10-b7a7-f9649a362c1d.jpg?v=1751528384',
    's25 tempered glass screen protector': 'https://panzerglass.com/cdn/shop/files/crrchpug38388_01_115ff5a7-d3d5-4c10-b7a7-f9649a362c1d.jpg?v=1751528384',
    's24 leather wallet flip case': 'https://i5.walmartimages.com/seo/MONASAY-Wallet-Case-Fit-Galaxy-S24-5G-Screen-Protector-lens-protector-RFID-Blocking-Flip-Folio-Leather-Cell-Phone-Cover-Credit-Card-Holder-6-2-inch-B_6fea3b42-1eef-4b92-aa77-b23bc8c3c038.6fbc8cfce46ccf5321c7da54b3e945c4.jpeg?odnBg=FFFFFF&odnHeight=768&odnWidth=768',
    's24 camera lens protector': 'https://i5.walmartimages.com/seo/MONASAY-Wallet-Case-Fit-Galaxy-S24-5G-Screen-Protector-lens-protector-RFID-Blocking-Flip-Folio-Leather-Cell-Phone-Cover-Credit-Card-Holder-6-2-inch-B_6fea3b42-1eef-4b92-aa77-b23bc8c3c038.6fbc8cfce46ccf5321c7da54b3e945c4.jpeg?odnBg=FFFFFF&odnHeight=768&odnWidth=768',
    's24 tempered glass screen protector': 'https://i5.walmartimages.com/seo/MONASAY-Wallet-Case-Fit-Galaxy-S24-5G-Screen-Protector-lens-protector-RFID-Blocking-Flip-Folio-Leather-Cell-Phone-Cover-Credit-Card-Holder-6-2-inch-B_6fea3b42-1eef-4b92-aa77-b23bc8c3c038.6fbc8cfce46ccf5321c7da54b3e945c4.jpeg?odnBg=FFFFFF&odnHeight=768&odnWidth=768',
    'iphone 13 pro max clear shockproof case': 'https://media.ldlc.com/r1600/mktp/product/productImage/250321/117/afe06517f95c46e3b076ad34e79866b5.webp',
    'iphone 13 pro max magsafe magnetic clear case': 'https://media.ldlc.com/r1600/mktp/product/productImage/250321/117/afe06517f95c46e3b076ad34e79866b5.webp',
    'iphone 13 pro max camera lens protector': 'https://media.ldlc.com/r1600/mktp/product/productImage/250321/117/afe06517f95c46e3b076ad34e79866b5.webp',
    'iphone 14 pro clear shockproof case': 'https://panzerglass.dk/cdn/shop/files/b0402-p2784_0.jpg?crop=center&height=%7Bheight%7D&v=1751526064&width=%7Bwidth%7D',
    'iphone 14 pro max clear shockproof case': 'https://cdn.media.amplience.net/i/xcite/538787-02?fmt=auto&img404=default&qlt=75&w=2048',
    'iphone 11 camera lens protector': 'https://c1.neweggimages.com/productimage/nb640/AG29D2305080HXRBZDF.jpg',
    'iphone 11 privacy tempered glass': 'https://c1.neweggimages.com/productimage/nb640/AG29D2305080HXRBZDF.jpg',
    'iphone 12 mini camera lens protector': 'https://i5.walmartimages.com/seo/3-3-iPhone-12-Mini-5-4-3-Pack-Anti-Spy-Private-Tempered-Glass-Film-Privacy-Screen-Protector-3-Pack-Camera-Lens-Protector-Not-Affect-Flash_019517c9-83a5-433d-9b99-398d33c616e2.74468318ff0c1aed74a15a5d20eddbd4.jpeg',
    'iphone 12 mini privacy tempered glass': 'https://i5.walmartimages.com/seo/3-3-iPhone-12-Mini-5-4-3-Pack-Anti-Spy-Private-Tempered-Glass-Film-Privacy-Screen-Protector-3-Pack-Camera-Lens-Protector-Not-Affect-Flash_019517c9-83a5-433d-9b99-398d33c616e2.74468318ff0c1aed74a15a5d20eddbd4.jpeg',
    'iphone 13 mini clear shockproof case': 'https://rimage.ripley.com.pe/home.ripley/Attachment/MKP/1498/PMP20000802621/full_image-1.jpeg',
    'iphone 13 mini camera lens protector': 'https://rimage.ripley.com.pe/home.ripley/Attachment/MKP/1498/PMP20000802621/full_image-1.jpeg',
    'iphone 13 mini privacy tempered glass': 'https://rimage.ripley.com.pe/home.ripley/Attachment/MKP/1498/PMP20000802621/full_image-1.jpeg',
    'z flip5 hydrogel screen protector': 'https://styleeo.com/cdn/shop/files/soft-tpu-hydrogel-screen-protector-film-for-samsung-galaxy-z-flip-5-styleeo-39530198597848.jpg?v=1713234491&width=1500',
    'z flip6 hydrogel screen protector': 'https://styleeo.com/cdn/shop/files/soft-tpu-hydrogel-screen-protector-film-for-samsung-galaxy-z-flip-5-styleeo-39530198597848.jpg?v=1713234491&width=1500',
    'z flip7 hydrogel screen protector': 'https://img.drz.lazcdn.com/g/kf/S9a0411e7755c426ca5f3b1216727ac450.jpg_720x720q80.jpg',
    'z fold5 hydrogel screen protector': 'https://i.ebayimg.com/images/g/BMUAAOSwpnFkuU-F/s-l500.jpg',
    'z fold6 hydrogel screen protector': 'https://i.ebayimg.com/images/g/BMUAAOSwpnFkuU-F/s-l500.jpg',
    'z fold7 hydrogel screen protector': 'https://i.ebayimg.com/images/g/BMUAAOSwpnFkuU-F/s-l500.jpg',
    's26 ultra camera lens protector': 'https://i5.walmartimages.com/seo/2-2-Pack-Privacy-Screen-Protector-Samsung-Galaxy-S26-Ultra-Anti-Spy-Shatterproof-Tempered-Glass-Camera-Lens-Tempered-Glass-9H-Hardness-Bubble-Free-An_b4ea2a64-d645-4709-8379-e523ad2912e5.1ab42656abb0eea8ea43926be4de421d.jpeg?odnBg=FFFFFF&odnHeight=573&odnWidth=573',
    's26 ultra leather wallet flip case': 'https://torro-es.com/cdn/shop/files/torro-samsung-galaxy-s26-ultra-detachable-leather-dark-brown-white-background-1.jpg?crop=center&v=1767625799&width=640',
    's26 plus leather wallet flip case': 'https://www.polartech.com.au/cdn/shop/files/O1CN01WQyZSg1kunoLOjY7A__2212444744-0-cib_535x.jpg?v=1770880698',
    'a60 tempered glass screen protector': 'https://ae01.alicdn.com/kf/Hcb4223b948264f2ca420276380dfbebaQ.jpg',
    'a70 clear case': 'https://www.cdiscount.com/pdt2/3/9/9/1/700x700/top3666698005399/rw/coque-samsung-galaxy-a70-2-verres-trempes-protec.jpg',
    'a70 silicone case': 'https://media2.apokin.es/175884/double-case-samsung-galaxy-a70-silicone-transparent-front-and-back.jpg',
    'a70 tempered glass screen protector': 'https://www.cdiscount.com/pdt2/3/9/9/1/700x700/top3666698005399/rw/coque-samsung-galaxy-a70-2-verres-trempes-protec.jpg',
    'a90 clear case': 'https://img.ricardostatic.ch/images/29cc1fed-2250-404f-84cb-8d4bf5764dc2/t_1800x1350/hulle-anti-slip-grip-mit-glas-fur-samsung-galaxy-a90',
    'a90 silicone case': 'https://file.hstatic.net/1000190136/file/op-lung-trong-chong-soc-samsung-a80-a90-hieu-gor-4_7a1b694d66c347d4b7977032b8a806a9_grande.jpg',
    'a90 tempered glass screen protector': 'https://img.ricardostatic.ch/images/29cc1fed-2250-404f-84cb-8d4bf5764dc2/t_1800x1350/hulle-anti-slip-grip-mit-glas-fur-samsung-galaxy-a90',
    'a54 camera lens protector': 'https://www.ringkestore.com/cdn/shop/files/GA54_CLFG_Main_3e40cb6a-f2a2-43e3-a208-9bbc4c3720d9.jpg?v=1750025459&width=1290',
    'a54 privacy tempered glass': 'https://media7plus.co/cdn/shop/files/61zcBJygxlL._AC_SL1500.jpg?v=1727358033',
    'a55 camera lens protector': 'https://www.ringkestore.com/cdn/shop/files/A35_55_CLFG_Main.jpg?crop=center&height=1200&v=1750088282&width=1200',
    'a55 privacy tempered glass': 'https://www.cdiscount.com/pdt2/1/9/4/1/700x700/1001713068774194/rw/verre-trempe-anti-espion-pour-samsung-galaxy-a55-5.jpg',
    'a56 camera lens protector': 'https://f.nooncdn.com/p/pzsku/Z24278DD465FA445D4818Z/45/1744992582/0e2990db-0f4f-4da4-871a-2ba9acb55b05.jpg?width=480',
    's23 hydrogel screen protector': 'https://protectionecran.com/cdn/shop/files/Protection_Integrale_Pour_Samsung_S23_1200x1497.png?v=1733823252',
    's23 privacy tempered glass': 'https://a-static.mlcdn.com.br/800x600/kit-capa-transparente-pelicula-privativa-fosca-p-samsung-galaxy-s23-tela-6-1-lxl/bibteconline/btc698/fa8c7d1799601e397052cd6e294863da.jpeg',
    's23 silicone case': 'https://surphy.net/cdn/shop/files/S23.jpg?v=1709188169&width=2000',
    's23 ultra privacy tempered glass': 'https://microless.com/cdn/products/b174a94d143b6f67a9e476cb8c9c37a1-md.jpg',
    's23 ultra silicone case': 'https://media.cdnws.com/_i/58003/m1440-4333/1407/36/coque-silicone-s23-ultra-verre-trempe-x2-little-boutik.jpeg',
    's23 plus privacy tempered glass': 'https://images.yampi.me/assets/stores/bibtec/uploads/images/kit-capa-transparente-pelicula-privativa-fosca-samsung-galaxy-s23-plus-64f62e99e7c5e-large.png',
    's23 plus tempered glass screen protector': 'https://down-br.img.susercontent.com/file/sg-11134201-7qven-lfpmi6f5fzk1f6',
    's21 leather wallet flip case': 'https://i5.walmartimages.com/seo/MONASAY-Galaxy-S21-5G-Wallet-Case-6-2-inch-Screen-Protector-Included-RFID-Blocking-Flip-Folio-Leather-Cell-Phone-Cover-Credit-Card-Holder-Samsung_a29eee6c-da21-4778-9686-dd85c916600d.32e2585491cef666d3ccb0af5eb0ae7d.jpeg',
    's21 ultra leather wallet flip case': 'https://www.caseme-case.com/images/CaseMe-Samsung-S21-Ultra-C22-Wallet-Case-Brown.jpg',
    's22 ultra camera lens protector': 'https://www.bigw.com.au/medias/sys_master/images/images/hbb/h46/120553531375646.jpg',
    's22 ultra leather wallet flip case': 'https://microless.com/cdn/products/b73ce1bc6d82867c6650dd5287f47745-hi.jpg',
    'iphone 14 plus clear shockproof case': 'https://cdn11.bigcommerce.com/s-5uiyhy/images/stencil/1280x1280/products/132455/701427/111-PLUS14-CMAG-CLEAR-00-28527-IPH14-A1-3MAX-A2__05554.1672714526.jpg?c=2',
    'iphone 14 plus magsafe magnetic clear case': 'https://cdn11.bigcommerce.com/s-5uiyhy/images/stencil/1280x1280/products/132455/701427/111-PLUS14-CMAG-CLEAR-00-28527-IPH14-A1-3MAX-A2__05554.1672714526.jpg?c=2',
    'iphone 14 plus camera lens protector': 'https://cdn11.bigcommerce.com/s-5uiyhy/images/stencil/1280x1280/products/132455/701427/111-PLUS14-CMAG-CLEAR-00-28527-IPH14-A1-3MAX-A2__05554.1672714526.jpg?c=2',
    'iphone 15 plus clear shockproof case': 'https://www.bufflabs.com.tr/file/open/1717918897/2-15-5dp.jpg',
    'iphone 15 plus magsafe magnetic clear case': 'https://cdn.awsli.com.br/2500x2500/35/35541/produto/248600671bfd3ae8083.jpg',
    'iphone 15 plus privacy tempered glass': 'https://cdn.awsli.com.br/2500x2500/35/35541/produto/248600671bfd3ae8083.jpg',
    'iphone 15 plus camera lens protector': 'https://www.bufflabs.com.tr/file/open/1717918897/2-15-5dp.jpg',
    'iphone 14 pro privacy tempered glass': 'https://microless.com/cdn/products/b156f60cad5212d2251d1622bf5ec6bc-hi.jpg',
    'iphone 14 pro camera lens protector': 'https://microless.com/cdn/products/b156f60cad5212d2251d1622bf5ec6bc-hi.jpg',
    'iphone 14 pro max privacy tempered glass': 'https://images-na.ssl-images-amazon.com/images/I/71GTu1yc6VL.jpg',
    'iphone 14 pro max camera lens protector': 'https://images-na.ssl-images-amazon.com/images/I/71GTu1yc6VL.jpg',
    'iphone 15 pro privacy tempered glass': 'https://www.monofe.com/userfiles/urunler/orjinal/ESR_Privacy_Apple_iPhone_15_Plus_Temperli_Cam_Ekran_ve_Kamera_Koruyucu_Seti4_Adet_1695195099_8.jpg',
    'iphone 15 pro camera lens protector': 'https://www.monofe.com/userfiles/urunler/orjinal/ESR_Privacy_Apple_iPhone_15_Plus_Temperli_Cam_Ekran_ve_Kamera_Koruyucu_Seti4_Adet_1695195099_8.jpg',
    'iphone 15 pro max clear shockproof case': 'https://www.bufflabs.com.tr/file/open/1792676015/2-15pm-5dp.jpg',
    'iphone 15 pro max privacy tempered glass': 'https://www.bufflabs.com.tr/file/open/1792676015/2-15pm-5dp.jpg',
    'iphone 15 pro max camera lens protector': 'https://www.bufflabs.com.tr/file/open/1792676015/2-15pm-5dp.jpg',
    'iphone 16 pro max privacy tempered glass': 'https://www.esrtech.com/cdn/shop/files/iPhone_16_Pro_Classic_Hybrid_Magsafe_Case_with_Stand_and_Privacy_Screen_and_Camera_lens_Protector_Clear_Black_535dddbf-aad3-4556-ba79-587a31137431.jpg?v=1747293208&width=1946',
    'iphone 16 pro max camera lens protector': 'https://www.esrtech.com/cdn/shop/files/iPhone_16_Pro_Classic_Hybrid_Magsafe_Case_with_Stand_and_Privacy_Screen_and_Camera_lens_Protector_Clear_Black_535dddbf-aad3-4556-ba79-587a31137431.jpg?v=1747293208&width=1946',
    'iphone 17 pro clear shockproof case': 'https://www.esrtech.com/cdn/shop/files/iPhone-17-Pro-Bundle-Classic-Hybrid-Magnetic-Case-_Camera-Control_-Stash-Stand_-and-Armorite-Privacy-Screen-Protector-Frosted-Orange-ESR-225650918.jpg?v=1756288886',
    'iphone 17 pro privacy tempered glass': 'https://www.esrtech.com/cdn/shop/files/iPhone-17-Pro-Bundle-Classic-Hybrid-Magnetic-Case-_Camera-Control_-Stash-Stand_-and-Armorite-Privacy-Screen-Protector-Frosted-Orange-ESR-225650918.jpg?v=1756288886',
    'iphone 17 pro camera lens protector': 'https://www.esrtech.com/cdn/shop/files/iPhone-17-Pro-Bundle-Classic-Hybrid-Magnetic-Case-_Camera-Control_-Stash-Stand_-and-Armorite-Privacy-Screen-Protector-Frosted-Orange-ESR-225650918.jpg?v=1756288886',
    'iphone 17 air clear shockproof case': 'https://d1auy89oi7zwzb.cloudfront.net/media/catalog/product/3e4f5c80-b677-4ac4-b70d-d4a5d85ff093',
    'iphone 17 air privacy tempered glass': 'https://d1auy89oi7zwzb.cloudfront.net/media/catalog/product/3e4f5c80-b677-4ac4-b70d-d4a5d85ff093',
    'iphone 17 air camera lens protector': 'https://d1auy89oi7zwzb.cloudfront.net/media/catalog/product/3e4f5c80-b677-4ac4-b70d-d4a5d85ff093',
    'iphone 17 pro max clear shockproof case': 'https://www.esrtech.com/cdn/shop/files/iPhone-17-Pro-Max-Bundle-Classic-Hybrid-Magnetic-Case-_Stash-Stand_-and-Armorite-Pro-Privacy-Screen-Protector-Frosted-Blue-ESR-234619749.jpg?v=1767184483',
    'iphone 17 pro max privacy tempered glass': 'https://www.esrtech.com/cdn/shop/files/iPhone-17-Pro-Max-Bundle-Classic-Hybrid-Magnetic-Case-_Stash-Stand_-and-Armorite-Pro-Privacy-Screen-Protector-Frosted-Blue-ESR-234619749.jpg?v=1767184483',
    'iphone 17 pro max camera lens protector': 'https://www.esrtech.com/cdn/shop/files/iPhone-17-Pro-Max-Bundle-Classic-Hybrid-Magnetic-Case-_Stash-Stand_-and-Armorite-Pro-Privacy-Screen-Protector-Frosted-Blue-ESR-234619749.jpg?v=1767184483',
    'iphone 11 pro clear shockproof case': 'https://rimage.ripley.com.pe/home.ripley/Attachment/MKP/810/PMP20000802750/full_image-1.jpeg',
    'iphone 11 pro privacy tempered glass': 'https://rimage.ripley.com.pe/home.ripley/Attachment/MKP/810/PMP20000802750/full_image-1.jpeg',
    'iphone 11 pro camera lens protector': 'https://rimage.ripley.com.pe/home.ripley/Attachment/MKP/810/PMP20000802750/full_image-1.jpeg',
    'iphone 11 pro tempered glass screen protector': 'https://i5.walmartimages.com/seo/2-2Pack-For-iphone-11-Pro-Screen-Protector-Camera-Lens-Protector-Sensor-Protection-Dynamic-Island-Compatible-Case-Friendly-Tempered-Glass-Film-9H-Har_66ad007a-d4b4-4168-8ae2-4d230803ec5a.c6559f5344f18692e5424bba097d3cd5.jpeg?odnBg=FFFFFF&odnHeight=768&odnWidth=768',
    'iphone 11 pro max leather wallet flip case': 'https://cdn11.bigcommerce.com/s-824b2/images/stencil/original/products/24628/331821/f-11pmax-walletbundle2__1__78907.1700115080.jpg?c=2',
    'iphone 11 pro max tempered glass screen protector': 'https://cdn11.bigcommerce.com/s-824b2/images/stencil/original/products/24628/331821/f-11pmax-walletbundle2__1__78907.1700115080.jpg?c=2',
    'iphone 11 pro max privacy tempered glass': 'https://i5.walmartimages.com/seo/3-3-iPhone-11-Pro-Max-6-5-3-Pack-Anti-Spy-Private-Tempered-Glass-Film-Privacy-Screen-Protector-3-Pack-Camera-Lens-Protector-Not-Affect-Flash_f390d457-2b92-4e9b-82e9-1182652a138f.2f1dfa42a80ad988592a31ce159425b3.jpeg',
    'iphone 11 pro max camera lens protector': 'https://i5.walmartimages.com/seo/3-3-iPhone-11-Pro-Max-6-5-3-Pack-Anti-Spy-Private-Tempered-Glass-Film-Privacy-Screen-Protector-3-Pack-Camera-Lens-Protector-Not-Affect-Flash_f390d457-2b92-4e9b-82e9-1182652a138f.2f1dfa42a80ad988592a31ce159425b3.jpeg',
    's24 plus leather wallet flip case': 'https://i5.walmartimages.com/seo/Cutyskin-Samsung-Galaxy-S24-Plus-Flip-Wallet-Case-Built-in-Camera-Lens-Protector-Compatible-MagSafe-Plating-Transparent-Business-PU-Leather-RFID-Bloc_602554eb-b873-419b-a1ef-1c3a4e24ae1a.81a4d096ece06ff3e401e90a767a37c1.jpeg?odnBg=FFFFFF&odnHeight=768&odnWidth=768',
    's24 plus camera lens protector': 'https://i5.walmartimages.com/seo/Cutyskin-Samsung-Galaxy-S24-Plus-Flip-Wallet-Case-Built-in-Camera-Lens-Protector-Compatible-MagSafe-Plating-Transparent-Business-PU-Leather-RFID-Bloc_602554eb-b873-419b-a1ef-1c3a4e24ae1a.81a4d096ece06ff3e401e90a767a37c1.jpeg?odnBg=FFFFFF&odnHeight=768&odnWidth=768',
    's24 plus privacy tempered glass': 'https://panzerglass.com/cdn/shop/files/crrchpug37942_01.jpg?v=1751528377',
    's24 ultra leather wallet flip case': 'https://saharacase.com/cdn/shop/files/s24ultra-bundle2-leather-violet.jpg?v=1726347697&width=1500',
    's24 ultra tempered glass screen protector': 'https://saharacase.com/cdn/shop/files/s24ultra-bundle2-leather-violet.jpg?v=1726347697&width=1500',
    's24 ultra camera lens protector': 'https://saharacase.com/cdn/shop/files/s24ultra-bundle2-leather-violet.jpg?v=1726347697&width=1500',
    's24 ultra privacy tempered glass': 'https://www.monofe.com/userfiles/urunler/orjinal/araree_Privacy_Galaxy_S24_Ultra_Ekran_Koruyucu_1719300486_1.jpg',
    's25 plus privacy tempered glass': 'https://panzerglass.com/cdn/shop/files/crrchpug37942_01.jpg?v=1751528377',
    's25 plus camera lens protector': 'https://panzerglass.com/cdn/shop/files/crrchpug37942_01.jpg?v=1751528377',
    's25 plus leather wallet flip case': 'https://a.allegroimg.com/original/116dfb/b6625e66433dba1a3a649251a8b2/Etui-z-Klapka-do-Samsung-Galaxy-S24-Plus-S25-Plus-Skorzane-Szklo-9H-Czarne',
    's25 ultra privacy tempered glass': 'https://www.esrtech.com/cdn/shop/files/Galaxy-S25-Ultra-Clear-Case-with-Privacy-Screen-Protector-Clear.jpg?v=1742216480',
    's25 ultra camera lens protector': 'https://www.esrtech.com/cdn/shop/files/Galaxy-S25-Ultra-Clear-Case-with-Privacy-Screen-Protector-Clear.jpg?v=1742216480',
    's25 ultra clear shockproof case': 'https://www.esrtech.com/cdn/shop/files/Galaxy-S25-Ultra-Clear-Case-with-Privacy-Screen-Protector-Clear.jpg?v=1742216480',
    's25 ultra leather wallet flip case': 'https://i.ebayimg.com/thumbs/images/g/mmAAAOSw9Rln5PkJ/s-l500.jpg',
    's25 ultra tempered glass screen protector': 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/abdb4a3b-ca6d-458f-b04c-c53feda4355c.jpg',
    's21 plus leather wallet flip case': 'https://i5.walmartimages.com/seo/MYKOMI-Phone-Case-Samsung-Galaxy-S21-Plus-Glaxay-S21-5G-HD-Screen-Protector-Credit-Card-Holder-Wallet-Cover-Stand-Leather-Cell-Gaxaly-S21-5G-S21plus_a9e98c52-351d-4936-bf48-94313c1190d6.77f13fdcb13097caebed20e82c8e1344.jpeg',
    's21 plus tempered glass screen protector': 'https://i5.walmartimages.com/seo/MYKOMI-Phone-Case-Samsung-Galaxy-S21-Plus-Glaxay-S21-5G-HD-Screen-Protector-Credit-Card-Holder-Wallet-Cover-Stand-Leather-Cell-Gaxaly-S21-5G-S21plus_a9e98c52-351d-4936-bf48-94313c1190d6.77f13fdcb13097caebed20e82c8e1344.jpeg',
    's22 plus clear shockproof case': 'https://www.tauricase.com/cdn/shop/products/1.jpg?v=1652155036',
    's22 plus privacy tempered glass': 'https://i5.walmartimages.com/seo/2-2-Pack-Samsung-Galaxy-S22-Plus-Privacy-Screen-Protector-Camera-Lens-9H-Hardness-Tempered-Glass-Saver-Full-Coverage-HD-Fingerprint-unlock-Anti-spy-6_a039a2b6-925f-4352-b046-c21713c1e634.f1408b40efd175fbae19931508bf4a7d.jpeg',
    's22 plus camera lens protector': 'https://i5.walmartimages.com/seo/2-2-Pack-Samsung-Galaxy-S22-Plus-Privacy-Screen-Protector-Camera-Lens-9H-Hardness-Tempered-Glass-Saver-Full-Coverage-HD-Fingerprint-unlock-Anti-spy-6_a039a2b6-925f-4352-b046-c21713c1e634.f1408b40efd175fbae19931508bf4a7d.jpeg',
    's22 plus hydrogel screen protector': 'https://i5.walmartimages.com/asr/a12ec61a-d93c-45cd-8bff-dbbd3ca94066.585c44519c35b2c47a8a120873df2b7f.jpeg?odnBg=FFFFFF&odnHeight=768&odnWidth=768',
    's22 plus leather wallet flip case': 'https://assets.mmsrg.com/isr/166325/c1/-/ASSET_MP_144759827/fee_786_587_png',
    's22 plus tempered glass screen protector': 'https://i5.walmartimages.com/asr/164c1f49-01ce-4053-8b3e-d1fba43e71cc.f99591b6ce038a64e06e0ef72936898a.jpeg?odnBg=FFFFFF&odnHeight=768&odnWidth=768',
    's23 plus leather wallet flip case': 'https://i5.walmartimages.com/seo/Furiet-Wallet-Case-Samsung-Galaxy-S23-Plus-S23-5G-Tempered-Glass-Screen-Protector-Slim-Flip-Purse-Shoulder-Strap-Card-Holder-Phone-Cover-S23plus-23S_97ccb525-2571-4b09-bb30-b0509540ac20.d17c532536477219da3cdf941c686261.jpeg',
    's23 plus hydrogel screen protector': 'https://www.bigw.com.au/medias/sys_master/images/images/h15/h00/120551966998558.jpg',
    's23 leather wallet flip case': 'https://i5.walmartimages.com/seo/Phone-Case-Samsung-Galaxy-S23-5G-Wallet-Detachable-Cover-Tempered-Glass-Screen-Protector-Leather-Flip-Credit-Card-Holder-Cell-S-23-23S-GS23-G5-SM-S91_73e7e353-68b8-4a6e-b667-3d9b2301a0ad.7e3686471c253020d8b2f3532f318280.jpeg',
    's23 ultra leather wallet flip case': 'https://i5.walmartimages.com/seo/Petocase-for-Samsung-Galaxy-S23-Ultra-Wallet-Case-with-Double-Clasp-Shockproof-Card-Holder-for-Girls-Women-with-2-Lens-Protector-Phone-Cover-Brown_0a847daa-2836-4be9-97fc-48b75f277f5c.b46e5188493303ac7099da7b6ac1bbd8.jpeg',
    's23 ultra camera lens protector': 'https://i5.walmartimages.com/seo/Petocase-for-Samsung-Galaxy-S23-Ultra-Wallet-Case-with-Double-Clasp-Shockproof-Card-Holder-for-Girls-Women-with-2-Lens-Protector-Phone-Cover-Brown_0a847daa-2836-4be9-97fc-48b75f277f5c.b46e5188493303ac7099da7b6ac1bbd8.jpeg',
    'a34 tempered glass screen protector': 'https://www.cdiscount.com/pdt2/6/9/2/1/700x700/boo3665329290692/rw/coque-pour-samsung-galaxy-a34-5g-2-verres-trempe.jpg',
    'a54 leather wallet flip case': 'https://www.cdiscount.com/pdt2/2/2/0/1/700x700/boo1701446200220/rw/coque-2-verres-trempes-pour-samsung-galaxy-a54-5.jpg',
    'a56 leather wallet flip case': 'https://img.offers-cdn.net/assets/uploads/offers/nl/58114544/coolblue-bluebuilt-samsung-galaxy-a56-book-case-leer-zwart-bluebuilt-privacy-screenprotector-glas-aanbieding-normal.jpeg',
    'a56 privacy tempered glass': 'https://img.offers-cdn.net/assets/uploads/offers/nl/58114544/coolblue-bluebuilt-samsung-galaxy-a56-book-case-leer-zwart-bluebuilt-privacy-screenprotector-glas-aanbieding-normal.jpeg',
    'redmi 12 clear case': 'https://down-br.img.susercontent.com/file/sg-11134201-7rbln-lndan8kt80yi8d',
    'redmi 12 tempered glass screen protector': 'https://down-br.img.susercontent.com/file/sg-11134201-7rbln-lndan8kt80yi8d',
    'redmi 12 camera lens protector': 'https://down-br.img.susercontent.com/file/sg-11134201-7rbln-lndan8kt80yi8d',
    'redmi note 13 clear case': 'https://down-br.img.susercontent.com/file/sg-11134201-7rdwd-lxle01g7oaq0b1',
    'redmi note 13 tempered glass screen protector': 'https://down-br.img.susercontent.com/file/sg-11134201-7rdwd-lxle01g7oaq0b1',
    'redmi note 13 camera lens protector': 'https://down-br.img.susercontent.com/file/sg-11134201-7rdwd-lxle01g7oaq0b1',
    'redmi note 12 silicone case': 'https://asset.productmarketingcloud.com/api/assetstorage/1995_74610c43-a26b-4ce5-abfe-06143a6d8c3e/285529.jpg',
    'redmi note 12 tempered glass screen protector': 'https://asset.productmarketingcloud.com/api/assetstorage/1995_74610c43-a26b-4ce5-abfe-06143a6d8c3e/285529.jpg',
    '7 clear case': 'https://i.ebayimg.com/00/s/MTUwMFgxNDYy/z/mBsAAOSw7ZVjQZiF/%24_57.JPG?set_id=880000500F',
    'pixel 7 silicone case': 'https://www.cdiscount.com/pdt2/9/5/0/1/700x700/lit3664780044950/rw/coque-silicone-noire-vitre-protection-ecran-pour.jpg',
    '7 tempered glass screen protector': 'https://i.ebayimg.com/00/s/MTUwMFgxNDYy/z/mBsAAOSw7ZVjQZiF/%24_57.JPG?set_id=880000500F',
    'pixel 8 clear case': 'https://icatchy.com/cdn/shop/files/77db15c1-Google-Pixel-8-Clr-back-cover2-TGlass-1_1200x.jpg?v=1755678429',
    '8 tempered glass screen protector': 'https://icatchy.com/cdn/shop/files/77db15c1-Google-Pixel-8-Clr-back-cover2-TGlass-1_1200x.jpg?v=1755678429',
    '9 tempered glass screen protector': 'https://i5.walmartimages.com/seo/Dteck-Google-Pixel-9-Case-Screen-Protector-Camera-Lens-Protector-Ultra-Slim-Flexible-Scratch-Resistant-Clear-TPU-Gel-Rubber-Full-Body-Protective-9-Tr_585e7f40-20de-413c-9737-afa699b56d4c.c932dabe8558aa8e3b0af84c91698a9a.jpeg',
    '9 camera lens protector': 'https://i5.walmartimages.com/seo/Dteck-Google-Pixel-9-Case-Screen-Protector-Camera-Lens-Protector-Ultra-Slim-Flexible-Scratch-Resistant-Clear-TPU-Gel-Rubber-Full-Body-Protective-9-Tr_585e7f40-20de-413c-9737-afa699b56d4c.c932dabe8558aa8e3b0af84c91698a9a.jpeg',
    'spark 20 clear case': 'https://down-ph.img.susercontent.com/file/id-11134207-7r98x-lqkc4jqjecke96',
    'spark 20 tempered glass screen protector': 'https://down-ph.img.susercontent.com/file/id-11134207-7r98x-lqkc4jqjecke96',
    'pova 5 clear case': 'https://down-id.img.susercontent.com/file/id-11134207-7r98q-ll6gm2bn9nd0e5',
    'pova 5 tempered glass screen protector': 'https://down-id.img.susercontent.com/file/id-11134207-7r98q-ll6gm2bn9nd0e5',
    'camon 30 silicone case': 'https://img.drz.lazcdn.com/static/bd/p/42a56512bf5652054e8c114e8a109697.jpg_960x960q80.jpg_.webp',
    'camon 30 tempered glass screen protector': 'https://static-01.daraz.pk/p/940ffa1da0a7e4b476922cb63be8c9d3.jpg',
    'camon 30 camera lens protector': 'https://static-01.daraz.pk/p/940ffa1da0a7e4b476922cb63be8c9d3.jpg',
    'iphone 12 magsafe magnetic clear case': 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/20b97d50-0a0e-4625-861f-7e8000358952.jpg%3BmaxHeight%3D1920%3BmaxWidth%3D900?format=webp',
    'iphone 12 camera lens protector': 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/20b97d50-0a0e-4625-861f-7e8000358952.jpg%3BmaxHeight%3D1920%3BmaxWidth%3D900?format=webp',
    'iphone 12 tempered glass screen protector': 'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/20b97d50-0a0e-4625-861f-7e8000358952.jpg%3BmaxHeight%3D1920%3BmaxWidth%3D900?format=webp',
    'iphone 12 pro clear shockproof case': 'https://miracase.com/cdn/shop/files/6391ace427ade714b70fb966024ae804_7c018916-9f70-443d-89f0-06a6757b4e70.jpg?v=1744699020&width=1600',
    'iphone 12 pro magsafe magnetic clear case': 'https://miracase.com/cdn/shop/files/6391ace427ade714b70fb966024ae804_7c018916-9f70-443d-89f0-06a6757b4e70.jpg?v=1744699020&width=1600',
    'iphone 12 pro camera lens protector': 'https://miracase.com/cdn/shop/files/6391ace427ade714b70fb966024ae804_7c018916-9f70-443d-89f0-06a6757b4e70.jpg?v=1744699020&width=1600',
    'iphone 12 pro tempered glass screen protector': 'https://miracase.com/cdn/shop/files/6391ace427ade714b70fb966024ae804_7c018916-9f70-443d-89f0-06a6757b4e70.jpg?v=1744699020&width=1600',
    'iphone 12 pro max clear shockproof case': 'https://www.cdiscount.com/pdt2/3/9/5/1/700x700/aaaao46395/rw/pack-5-en-1-pour-iphone-12.jpg',
    'iphone 12 pro max magsafe magnetic clear case': 'https://www.cdiscount.com/pdt2/3/9/5/1/700x700/aaaao46395/rw/pack-5-en-1-pour-iphone-12.jpg',
    'iphone 12 pro max camera lens protector': 'https://www.cdiscount.com/pdt2/3/9/5/1/700x700/aaaao46395/rw/pack-5-en-1-pour-iphone-12.jpg',
    'iphone 12 pro max tempered glass screen protector': 'https://www.cdiscount.com/pdt2/3/9/5/1/700x700/aaaao46395/rw/pack-5-en-1-pour-iphone-12.jpg',
    'iphone 12 mini clear shockproof case': 'https://img.ricardostatic.ch/images/d3b7e69f-6e21-43d0-9b4f-96922e2b56d2/t_1000x750/iphone-12-mini-clear-case-magsafe-mit-panzerglass',
    'iphone 12 mini magsafe magnetic clear case': 'https://img.ricardostatic.ch/images/d3b7e69f-6e21-43d0-9b4f-96922e2b56d2/t_1000x750/iphone-12-mini-clear-case-magsafe-mit-panzerglass',
    'iphone 12 mini tempered glass screen protector': 'https://img.ricardostatic.ch/images/d3b7e69f-6e21-43d0-9b4f-96922e2b56d2/t_1000x750/iphone-12-mini-clear-case-magsafe-mit-panzerglass',
    'iphone 13 clear shockproof case': 'https://www.bigw.com.au/medias/sys_master/images/images/h3c/h91/139480902500382.jpg',
    'iphone 13 magsafe magnetic clear case': 'https://www.bigw.com.au/medias/sys_master/images/images/h3c/h91/139480902500382.jpg',
    'iphone 13 camera lens protector': 'https://www.bigw.com.au/medias/sys_master/images/images/h3c/h91/139480902500382.jpg',
    'iphone 13 tempered glass screen protector': 'https://www.bigw.com.au/medias/sys_master/images/images/h3c/h91/139480902500382.jpg',
    'iphone 14 clear shockproof case': 'https://www.bufflabs.com.tr/file/open/1707246117/2-14-5dp.jpg',
    'iphone 14 magsafe magnetic clear case': 'https://www.bufflabs.com.tr/file/open/1707246117/2-14-5dp.jpg',
    'iphone 14 camera lens protector': 'https://www.bufflabs.com.tr/file/open/1707246117/2-14-5dp.jpg',
    'iphone 14 privacy tempered glass': 'https://www.bufflabs.com.tr/file/open/1707246117/2-14-5dp.jpg',
    'iphone 15 clear shockproof case': 'https://static.fnac-static.com/multimedia/Images/7F/B7/30/15/22219647-1505-3756-1.jpg',
    'iphone 15 magsafe magnetic clear case': 'https://static.fnac-static.com/multimedia/Images/7F/B7/30/15/22219647-1505-3756-1.jpg',
    'iphone 15 camera lens protector': 'https://static.fnac-static.com/multimedia/Images/7F/B7/30/15/22219647-1505-3756-1.jpg',
    'iphone 15 tempered glass screen protector': 'https://static.fnac-static.com/multimedia/Images/7F/B7/30/15/22219647-1505-3756-1.jpg',
    'iphone 16 clear shockproof case': 'https://ak-asset.jarir.com/akeneo-prod/asset/a/e/0/2/ae02ac404fd0b6feb83eb0105cc7b993204b8f70_643589.jpg',
    'iphone 16 magsafe magnetic clear case': 'https://ak-asset.jarir.com/akeneo-prod/asset/a/e/0/2/ae02ac404fd0b6feb83eb0105cc7b993204b8f70_643589.jpg',
    'iphone 16 camera lens protector': 'https://ak-asset.jarir.com/akeneo-prod/asset/a/e/0/2/ae02ac404fd0b6feb83eb0105cc7b993204b8f70_643589.jpg',
    'iphone 16 privacy tempered glass': 'https://ak-asset.jarir.com/akeneo-prod/asset/a/e/0/2/ae02ac404fd0b6feb83eb0105cc7b993204b8f70_643589.jpg',
    'iphone 17 clear shockproof case': 'https://www.esrtech.com/cdn/shop/files/iPhone-17-Bundle-Classic-Hybrid-Magnetic-Case-_Camera-Control_-and-Armorite-Privacy-Screen-Protector-Clear-ESR-227831738.jpg?v=1758191811',
    'iphone 17 magsafe magnetic clear case': 'https://www.esrtech.com/cdn/shop/files/iPhone-17-Bundle-Classic-Hybrid-Magnetic-Case-_Camera-Control_-and-Armorite-Privacy-Screen-Protector-Clear-ESR-227831738.jpg?v=1758191811',
    'iphone 17 camera lens protector': 'https://www.esrtech.com/cdn/shop/files/iPhone-17-Bundle-Classic-Hybrid-Magnetic-Case-_Camera-Control_-and-Armorite-Privacy-Screen-Protector-Clear-ESR-227831738.jpg?v=1758191811',
    'iphone 17 privacy tempered glass': 'https://www.esrtech.com/cdn/shop/files/iPhone-17-Bundle-Classic-Hybrid-Magnetic-Case-_Camera-Control_-and-Armorite-Privacy-Screen-Protector-Clear-ESR-227831738.jpg?v=1758191811',
    's23 camera lens protector': 'https://cdn.salla.sa/qqRYZ/dEDk3MXXiU4i7hMoniUMwxCbpFyvP9K8QKqQfe3u.jpg',
    's23 clear shockproof case': 'https://cdn.salla.sa/qqRYZ/dEDk3MXXiU4i7hMoniUMwxCbpFyvP9K8QKqQfe3u.jpg',
    's23 plus camera lens protector': 'https://media.extra.com/s/aurora/100330621_800/PanzerGlass-Samsung-Galaxy-S23-Plus-Bundle-%28Screen-Protector-%2B-Camera-Lense-%2B-Hard-Case%29?locale=en-GB%2Cen-%2A%2C%2A',
    's23 plus clear shockproof case': 'https://media.extra.com/s/aurora/100330621_800/PanzerGlass-Samsung-Galaxy-S23-Plus-Bundle-%28Screen-Protector-%2B-Camera-Lense-%2B-Hard-Case%29?locale=en-GB%2Cen-%2A%2C%2A',
    's24 clear shockproof case': 'https://multimedia.bbycastatic.ca/multimedia/products/500x500/177/17728/17728773.webp',
    's24 ultra hydrogel screen protector': 'https://www.esrtech.com/cdn/shop/files/Galaxy-S24-Ultra-Tempered-Glass-Screen-and-Camera-Lens-Protectors-Set-c02-zt01.jpg',
    's25 ultra hydrogel screen protector': 'https://panzerglass.com/cdn/shop/files/crrchnug38488_01_833226ce-673b-407d-83eb-e988347ec9ac.jpg?v=1751528368',
    's25 plus hydrogel screen protector': 'https://cdn.multitronic.fi/images/prod/1/F/CARCRRCHNUG37942-1.webp',
    'a24 tempered glass screen protector': 'https://m.highon.kr/web/product/big/202304/e9cde08ce7c4aafcb46a99fdcf6fd4b3.jpg',
    'a25 silicone case': 'https://asset.productmarketingcloud.com/api/assetstorage/1995_e010521e-3a8e-4d5a-b43b-213b0ea55932/297345.jpg',
    'a25 tempered glass screen protector': 'https://asset.productmarketingcloud.com/api/assetstorage/1995_e010521e-3a8e-4d5a-b43b-213b0ea55932/297345.jpg',
    'a26 leather wallet flip case': 'https://i5.walmartimages.com/seo/CaseMe-Calf-Leather-Lining-Microfibre-Wallet-Case-Samsung-Galaxy-A26-5G-6-5-inch-RFID-Blocking-Magnetic-Closure-Card-Slots-Cash-Slot-Kickstand-Shockp_1818856d-5522-481b-960a-25de9e7e0722.a7124f61a61bf389dda4a23e27ae86d9.jpeg',
    'a34 privacy tempered glass': 'https://cdn.awsli.com.br/2500x2500/2569/2569613/produto/252569815ff3becde97.jpg',
    'a35 silicone case': 'https://cdn11.bigcommerce.com/s-rb8132g/images/stencil/500x659/products/8454/56823/43f583a6-d275-454b-84f3-f97867e86e63__72413.1708001946.jpg?c=2',
    'a36 camera lens protector': 'https://galaxystore.com.ua/content/images/2/zashchitnoe-steklo-na-kameru-imak-black-glass-lens-dlya-samsung-galaxy-a36-a366-75348509244954.jpg',
    'a35 clear shockproof case': 'https://ringke.co.in/cdn/shop/files/71XUof_05FL._SX466.jpg?v=1708345240',
    'a35 leather wallet flip case': 'https://m.media-amazon.com/images/I/81fwJ5O8HaL.jpg',
    'a36 leather wallet flip case': 'https://cdn11.bigcommerce.com/s-2gwuho/products/265774/images/2706303/SYA002997705A__15078.1757208559.600.600.jpg?c=2',
    's21 privacy tempered glass': 'https://i5.walmartimages.com/seo/2-2-Pack-Privacy-Screen-Protector-Camera-Lens-Samsung-Galaxy-S21-5g-6-2-Inch-Tempered-Glass-Saver-Full-Coverage-9H-Hardness-HD-Anti-spy-Compatible-Ca_b1f29b69-19c3-4748-b77c-edb3885374bd.3e19664f40b1641743899c9570428832.jpeg',
    's21 ultra privacy tempered glass': 'https://www.bigw.com.au/medias/sys_master/images/images/hcc/h4f/120554449240094.jpg',
    's21 ultra camera lens protector': 'https://www.bigw.com.au/medias/sys_master/images/images/hcc/h4f/120554449240094.jpg',
    's22 privacy tempered glass': 'https://i5.walmartimages.com/seo/2-2-Pack-Privacy-Screen-Protector-Camera-Lens-Protector-Samsung-Galaxy-S22-6-1-inch-Tempered-Glass-Saver-Full-Coverage-9H-Hardness-HD-Anti-Spy-Finger_94cad5e9-9bb0-41d9-a429-5d99cab08f31.67b9678bfda47da4fac1bd170547e2c4.jpeg',
    's22 ultra hydrogel screen protector': 'https://microless.com/cdn/products/ed7e2a9a8607037cf0dd6c225d38463f-hi.jpg',
    's22 ultra privacy tempered glass': 'https://microless.com/cdn/products/ed7e2a9a8607037cf0dd6c225d38463f-hi.jpg',
    'a16 tempered glass screen protector': 'https://www.blueshift.co.nz/cdn/shop/files/PH-SAM-2412-A16-5G.SPGF_TF03KNCST00N.jpg?v=1736658731',
    'a24 silicone case': 'https://img.zoreaksesuar.com/galaxy-a24-kilif-zore-mara-lansman-kapak-galaxy-a24-zore-278570-26-B.jpg',
    'a25 leather wallet flip case': 'https://cdn11.bigcommerce.com/s-2gwuho/products/181845/images/2098471/SYA002438104C__82643.1710888881.600.600.jpg?c=2',
    'a26 tempered glass screen protector': 'https://cdn11.bigcommerce.com/s-2gwuho/images/stencil/1280x1280/products/245565/2702293/SYA002328125A__36441.1757207068.jpg?c=2',
    'a34 camera lens protector': 'https://a.allegroimg.com/original/11a9c2/8b867c414a378a8fda5b9b6e707b/Szklo-na-Aparat-Tyl-do-Samsung-Galaxy-A34-5G-OCHRONNE',
    'a14 silicone case': 'https://www.cell-phones.gr/image/cache/catalog/1.2023/44377/ewewewewew-800x800w.jpg',
    'a24 clear shockproof case': 'https://static-01.daraz.com.np/p/3712cd27e159517ebfb59d3cab9d070f.jpg',
    'a34 silicone case': 'https://cdn.x-kom.pl/i/setup/images/prod/big/product-new-big%2C%2C2023/3/pr_2023_3_28_10_45_52_810_00.jpg',
    'a35 clear case': 'https://files.foxtrot.com.ua/PhotoNew/img_0_1612_24962_0_1_sExzcV.jpg',
    'a36 clear shockproof case': 'https://img.pccomponentes.com/articles/1087/10874016/1431-carcasa-cool-para-samsung-galaxy-a36-5g-antishock-transparente.jpg',
    'a36 silicone case': 'https://multimedia.bbycastatic.ca/multimedia/products/1500x1500/192/19207/19207060_2.jpg',
    'a54 tempered glass screen protector': 'https://i.ebayimg.com/images/g/5ksAAOSw7ItkFN3l/s-l1200.jpg',
    'a55 clear shockproof case': 'https://cdn5.coppel.com/mkp/439021569-1.jpg',
    'a56 clear shockproof case': 'https://img.pccomponentes.com/articles/1087/10874014/1985-carcasa-cool-para-samsung-galaxy-a56-5g-antishock-transparente.jpg',
    'a36 privacy tempered glass': 'https://i5.walmartimages.com/asr/5cfe90bd-e61d-4f67-a442-5b55b16a64f2.e0d99cbb110d55d2a7cca3c89841eb73.jpeg?odnBg=FFFFFF&odnHeight=768&odnWidth=768',
    'a54 silicone case': 'https://image-us.samsung.com/SamsungUS/home/mobile/mobile-accessories/phones/03102023/silicone_case_lime/SDSAC-5611-EF-PA546T_005_Front-Case-Only_Lime-1600x1200.jpg',
    'a55 silicone case': 'https://mcprod.jumbo.ae/media/catalog/product/e/f/ef-pa556tmegww_6.jpg',
    'a56 tempered glass screen protector': 'https://screenhug.co.nz/cdn/shop/files/A56GSP.jpg?v=1759155684&width=1445',
    'a36 tempered glass screen protector': 'https://tm-prd-cdn.themarket.co.nz/resizer/view?b=productimages&h=1080&key=fa987352e397cf04a9f936c12618e9eb&w=1080',
    'a54 clear shockproof case': 'https://cdn2.coolaccesorios.com/53947-thickbox_default/cool-case-for-samsung-a546-galaxy-a54-5g-antishock-transparent.jpg',
    'a55 tempered glass screen protector': 'https://tm-prd-cdn.themarket.co.nz/resizer/view?b=productimages&h=1080&key=221e0aca5ec26f6d415b105e3ccc7bb0&w=1080',
    'iphone 13 pro max tempered glass screen protector': 'https://resource.2valor.com/oservice/Images/20210717/RIP13PMSC85A.jpg?v=1633923049',
    '7 silicone case': 'https://images-cdn.ubuy.com.bd/65c6f46ec190ea6ef265e92d-original-google-official-pixel-7-case.jpg',
    's21 ultra clear shockproof case': 'https://www.bigw.com.au/medias/sys_master/images/images/hd2/h36/115991878139934.jpg',
    's21 ultra silicone case': 'https://i.ebayimg.com/images/g/l4gAAOSwih1lXXJz/s-l1200.jpg',
    's21 ultra tempered glass screen protector': 'https://fonez.ie/cdn/shop/products/Curved-Tempered-Glass-Full-Glue-for-Samsung-Galaxy-S21-Ultra.jpg?v=1623250175',
    's22 clear shockproof case': 'https://thumb.pccomponentes.com/w-530-530/articles/1009/10099681/1404-cool-funda-antishock-transparente-para-samsung-galaxy-s22-s901.jpg',
    's22 ultra silicone case': 'https://www.virginmegastore.bh/medias/802129?context=bWFzdGVyfHJvb3R8NjQxNDAzfGltYWdlL2pwZWd8YURjMEwyaG1OeTg1T1RRM016azFNekkxT1RneUx6Z3dNakV5T1F8MWE2OTZmOWU5Y2I1OTI1NmQzZjQyN2JhZjExYzMyNjQ3ZDNjZmZjNmY4NTMxNDZjMGYwNmQ0MzAxZGE2NzdjZQ',
    'spark 20 pro clear case': 'https://img.drz.lazcdn.com/static/pk/p/438c8ca02249c10fc7c35662b0d3b43d.png_720x720q80.png',
    'note 40 pro clear case': 'https://http2.mlstatic.com/D_Q_NP_2X_969224-MEC92272441096_092025-E.webp',
    'redmi note 13 pro silicone case': 'https://img.zoreaksesuar.com/xiaomi-redmi-note-13-pro-4g-kilif-kamera-korumali-zore-ananas-kapak-xiaomi-redmi-note-13-pro-4g-zore-354748-31-B.jpg',
    '8 clear case': 'https://cdn11.bigcommerce.com/s-2gwuho/images/stencil/1280x1280/products/155668/2290214/CM052728__62472.1727423938.png?c=2',
    'a26 silicone case': 'https://saruk-web-images.s3.eu-north-1.amazonaws.com/Samsung%20Galaxy%20A26%20Silicone%20Cover.jpg',
    'a14 clear shockproof case': 'https://storage.googleapis.com/catalog-pictures-carrefour-es/catalog/pictures/hd_510x_/8434847067148_1.jpg',
    'a14 tempered glass screen protector': 'https://assets.kogan.com/images/9eight5/NEF-8176737616066/1-3dac59f9c5-ph-sam-2303-a14-5gspg_szhlltmj55m7.jpg?auto=webp&bg-color=fff&canvas=1200%2C800&dpr=1&enable=upscale&fit=bounds&height=800&quality=90&width=1200',
    'a14 camera lens protector': 'https://media.takealot.com/covers_images/44e790dcc8074a98bce2beb370ad72c4/s-zoom.file',
    'a14 leather wallet flip case': 'https://i5.walmartimages.com/seo/CaseMe-Calf-Leather-Lining-Microfibre-Wallet-Case-Samsung-Galaxy-A14-6-6-inch-RFID-Blocking-Magnetic-Closure-Card-Slots-Cash-Slot-Kickstand-Shockproo_bd5ed29a-a2e8-4f13-b0cf-06021a0fc13f.46317cee62153c5fabb36554f606c41a.jpeg',
    'a14 privacy tempered glass': 'https://screenhug.co.nz/cdn/shop/files/A144GPrivacyGSP.jpg?v=1689389300',
    'a15 camera lens protector': 'https://panzerglass.co.uk/cdn/shop/files/safe95681_02.jpg?v=1752128851',
    'a15 leather wallet flip case': 'https://cdn11.bigcommerce.com/s-2gwuho/images/stencil/1280x1280/products/204722/2257487/EDA005784105E__21315.1725523907.jpg?c=2',
    'a15 privacy tempered glass': 'https://ghostek.com/cdn/shop/files/GLASS-SAMSUNG-A15-01-P_700x700.jpg?v=1717101492',
    'a16 camera lens protector': 'https://static07.galaxus.com/productimages/6/4/8/7/4/8/2/4/0/9/6/2/5/5/2/1/9b7d93ef-0b01-4a9e-aeb4-6baf012537a7_cropped.jpg_sea.jpeg',
    'a16 privacy tempered glass': 'https://cdn11.bigcommerce.com/s-5uiyhy/images/stencil/1280x1280/products/142429/816154/PVTEM-5gA16__92101.1733949719.jpg?c=2',
    'a24 camera lens protector': 'https://img.drz.lazcdn.com/static/pk/p/fdeaf86dfca901e878bfb663df01f758.jpg_720x720q80.jpg',
    'a24 privacy tempered glass': 'https://www.mytrendyphone.eu/images/Privacy-Tempered-Glass-Screen-Protector-for-Samsung-Galaxy-A24-4G-21042023-03-p.webp',
    'a25 camera lens protector': 'https://cdn.obchod-samsung.cz/files/photos/400/a/aba49dd42d6dffd00b1eab70596920de61820296.jpg',
    'a25 privacy tempered glass': 'https://i5.walmartimages.com/seo/Zonyee-3-Pack-Privacy-Screen-Protector-for-Samsung-Galaxy-A25-6-5in-Anti-Spy-Tempered-Glass-Film-Bubble-Free-Easy-Install_8a95b829-baec-4058-b566-c84b17aa6f73.3f9fd7b06df842f9816cb299392dc2c0.jpeg',
    'a26 camera lens protector': 'https://www.macoque.com/3046652-large_default/lentille-de-protection-en-verre-trempe-pour-samsung-galaxy-a26-5g-version-noire.jpg',
    'a26 privacy tempered glass': 'https://i5.walmartimages.com/seo/KIQ-2-Pack-Privacy-Full-Cover-Tempered-Glass-Screen-Protector-with-Silk-Printed-Black-Edges-for-Samsung-Galaxy-A26-5G_2ad138e5-044d-4823-901f-67c5a4d20488.9cebceda42df9fc4dfa4359eb4638c28.jpeg?odnBg=FFFFFF&odnHeight=640&odnWidth=640',
    'a26 clear shockproof case': 'https://thumb.pccomponentes.com/w-530-530/articles/1087/10874017/1700-carcasa-cool-para-samsung-galaxy-a26-5g-antishock-transparente.jpg',
    'a34 clear shockproof case': 'https://down-br.img.susercontent.com/file/sg-11134201-7rbnl-lnp227fmnclob5',
    'a34 leather wallet flip case': 'https://www.cdiscount.com/pdt2/6/9/2/1/700x700/boo3665329290692/rw/coque-pour-samsung-galaxy-a34-5g-2-verres-trempe.jpg',
    'a35 camera lens protector': 'https://i5.walmartimages.com/seo/3-Pack-Samsung-Galaxy-A35-Camera-Lens-Protector-9H-Hardness-Tempered-Glass-Ultra-HD-Anti-Scratch-Case-Friendly-Does-not-Affect-Night-Shots_76f79c13-8fa2-4fe9-9983-773b067a6030.922be6d2a2b5e5921e79609cf06d1b2f.jpeg',
    'a35 tempered glass screen protector': 'https://www.my-personnalisation.com/21752-large_default/verre-trempe-samsung-galaxy-a35-5g.jpg',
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
    'camon 20 silicone case': 'https://img.drz.lazcdn.com/static/pk/p/857fb2349133385dd557e1a7bdab8215.jpg_720x720q80.jpg',
    'camon 20 tempered glass screen protector': 'https://static-01.daraz.pk/p/3e849900ab36efb5e551d831cab248d5.jpg',
    'camon 30 pro silicone case': 'https://img.zoreaksesuar.com/tecno-camon-30-pro-5g-kilif-zore-biye-silikon-tecno-camon-30-pro-5g-zore-406835-32-B.jpg',
    'camon 30 pro tempered glass screen protector': 'https://img.zoreaksesuar.com/tecno-camon-30-pro-5g-zore-maxi-glass-temperli-cam-ekran-koruyucu-tecno-camon-30-pro-5g-zore-380098-33-B.jpg',
    'iphone 12 clear shockproof case': 'https://perfect.lk/cdn/shop/files/61z4nI-ic6L.jpg?v=1723381570&width=1445',
    'camon 30 clear case': 'https://img.drz.lazcdn.com/static/bd/p/42a56512bf5652054e8c114e8a109697.jpg_960x960q80.jpg_.webp',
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
    '30w type c pd charger for iphone and android': 'https://myhypergear.com/cdn/shop/files/16313-HYG-30W-PD-Wall-Charger-White-003_54f97702-b918-4ad0-b44d-d20f2d203054_1200x1200.jpg?v=1755022521'
  },
  apple: {
    '96w macbook charger': 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MW2L3_GEO_BR?.v=1711746828728&fmt=jpeg&hei=2000&qlt=95&wid=2000',
    'original lightning cable': 'https://media.4rgos.it/i/Argos/1168790_R_Z004A',
    'watch magnetic fast charging cable': 'https://cf.shopee.tw/file/tw-11134207-7r98t-lx6efgxer4ti73',
    'magsafe battery pack': 'https://gsm-bg.net/assets/products/large/p_0f15a53875bb829fd0741f4ce40a0e0f_146388840bb215982e25881fe700fdc9.jpg',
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
    'maggo 10000mah': 'https://down-id.img.susercontent.com/file/sg-11134201-7repr-m8khgn5rwutx2a'
  },
  baseus: {
    '10000mah 20w': 'https://cellphones.com.vn/media/catalog/product/p/i/pin-sac-du-phong-baseus-bipow-10000mah-20w-man-hinh-lcd_1_.png',
    '20000mah 65w power bank': 'https://gobaseus.com/cdn/shop/files/PWBSTAR-LORDDIGITAL20000_media-06.jpg?v=1703016561&width=1445'
  },
  'google pixel': {
    '30w usb c charger': 'https://static01.galaxus.com/productimages/3/8/5/4/5/7/2/3/8/5/7/6/6/0/5/7/0/0/8/019c2223-e232-7e9a-9713-09d54477ae2b_720.jpeg'
  },
  sandisk: {
    'ultra microsd card 32gb': 'https://www.sandisk.com/content/dam/store/en-us/assets/products/memory-cards/ultra-lite-uhs-i-microsd/gallery/sandisk-ultra-lite-uhs-i-microsd-32gb.png.thumb.1280.1280.png',
    'ultra microsd card 64gb': 'https://www.centurysystems.co.ke/img/product/SanDisk-Ultra-Micro-SD-100mbps-64gb/1.webp',
    'ultra microsd card 256gb': 'https://static.webx.pk/files/2603/Images/sandisk-ultra-lite-uhs-i-microsd-256gb.png.wdthumb.1280.1280-2603-2280109-171224020846965.png',
    'ultra microsd card 512gb': 'https://media2.nbb-cdn.de/images/products/sandisksdxc512GB_740e.jpg'
  },
  seagate: {
    'portable external hard drive 2tb': 'https://s3.us-east-1.amazonaws.com/product-image-bucket-prod-us/527636-Product-0-I-637617023901551247.jpg'
  },
  kingston: {
    'datatraveler exodia usb flash drive': 'https://tuanphong.vn/pictures/full/2021/10/1634005371-662-usb-256gb-datatraveler-exodia-dtx-2.jpg',
    'canvas select microsd card 32gb': 'https://vmart.pk/cdn/shop/files/products-SDCS32GBSP__1.jpg?v=1737390247',
    'canvas select microsd card 64gb': 'https://www.electromisiones.com.ar/39845-large_default/memoria_micro_sd_kingston_canvas_select_64gb.jpg',
    'canvas select microsd card 128gb': 'https://www.scan.co.uk/images/products/xlarge/2951689-xl-c.jpg'
  },
  oraimo: {
    '20000mah': 'https://djokstore.ci/cdn/shop/files/1_50471d38-dc64-4268-88ce-49609bf1e8ed.jpg?v=1699532264',
    'slim 5000mah power bank': 'https://down-tw.img.susercontent.com/file/tw-11134207-7rasc-m2ryya77cmsre4',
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
    'powernova l11': 'https://www.techdenbd.com/backend/img/product/oraimo-powernova-l11-10000mah-22-5w-power-bank-opb-7103c-20260226-699ff073bc502.jpg',
    'traveler 15': 'https://ug.jumia.is/cms/external/pet/OR212EA3HK4AVNAFAMZ/e671969499ec09c1e4449fc89e82c2bb.jpg',
    'type c 3a fast charging cable': 'https://cdn.youcan.shop/stores/b327a01623c22917cd8de22d24301f03/products/rzSoWl8Nw00rCMhB8UikNqFreRHmepi4Xr0378Ft.webp',
    'lightning 2a cable': 'https://almiria.co.ke/media/products/2023/11/OCD-L53.jpg',
    'powercube 10w': 'https://cdn-img.oraimo.com/fit-in/600x600/KE/product/2024/11/20/OCW-1111U-M53.png'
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
