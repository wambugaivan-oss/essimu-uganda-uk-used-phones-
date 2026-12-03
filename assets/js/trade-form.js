// ============================================================
// ESSIMU UGANDA — SWAP & TOP-UP REQUEST FORMS
// assets/js/trade-form.js
//
// One multi-step form used by two pages:
//   /swap.html    -> <div id="tradeApp" data-mode="swap">    => "Phone Swap"
//   /top-up.html  -> <div id="tradeApp" data-mode="topup">   => "Phone Top-Up"
// The service type comes from the page the customer opened, so they are
// never asked to choose it again.
//
// Storage: photos go to the private Supabase bucket "trade-in-photos"
// (<request-uuid>/<n>-<random>.jpg) and the request goes to public.trade_requests.
// Only the publishable key is used; only the owner can read requests (RLS).
// ============================================================
import { supabase } from './supabase.js';

const WHATSAPP = '256756922058';
const MAX_PHOTOS = 6;
const MAX_EDGE = 1400;          // px, longest side after compression
const JPEG_QUALITY = 0.8;
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // bucket limit

const MODES = {
  swap: {
    service: 'Phone Swap', prefix: 'SW', icon: '🔄',
    title: 'Swap your phone', lead: 'Tell us about your phone and the one you want. We value it and tell you the difference on WhatsApp.',
    wantTitle: 'Which phone do you want?', budgetTitle: 'How much can you add?',
    budgetHelp: 'The amount you can add on top of your current phone. Choose "Even swap" if you want to add nothing.',
    budgetCards: [[0, 'Even swap'], [100000, '100,000'], [200000, '200,000'], [300000, '300,000'], [500000, '500,000'], [1000000, '1,000,000'], [2000000, '2,000,000']],
    allowZero: true, budgetLabel: 'Willing to add', submit: 'Send swap request',
  },
  topup: {
    service: 'Phone Top-Up', prefix: 'TU', icon: '💳',
    title: 'Top up to a better phone', lead: 'Give us your current phone and add cash to upgrade. We value your phone and confirm the price on WhatsApp.',
    wantTitle: 'Which phone do you want?', budgetTitle: 'How much can you top up?',
    budgetHelp: 'The cash you can add on top of your current phone.',
    budgetCards: [[100000, '100,000'], [200000, '200,000'], [300000, '300,000'], [500000, '500,000'], [800000, '800,000'], [1000000, '1,000,000'], [2000000, '2,000,000']],
    allowZero: false, budgetLabel: 'Willing to top up', submit: 'Send top-up request',
  },
};

const STEPS = ['Your phone', 'Condition', 'Phone you want', 'Budget', 'Your details', 'Review'];
const CONDITIONS = [
  ['Like new', '✨', 'No scratches, works perfectly'],
  ['Good', '👍', 'Light wear, works well'],
  ['Fair', '🙂', 'Visible scratches or dents'],
  ['Damaged', '🛠️', 'Cracked screen or a fault'],
];
const TYPES = [['Brand New', '🆕', 'Sealed, full warranty'], ['UK Used', '🇬🇧', 'Tested, great value'], ['Either', '🤝', 'Show me the best deal']];
const GENERIC_STORAGE = ['32GB', '64GB', '128GB', '256GB', '512GB', '1TB'];
const PRIORITY_BRANDS = ['Apple', 'Samsung', 'Google Pixel', 'Tecno', 'Infinix', 'Oppo', 'Redmi', 'Xiaomi', 'itel', 'Nokia', 'Poco'];

// ---------- helpers ----------
const $ = (sel, el) => (el || document).querySelector(sel);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (n) => 'UGX ' + Number(n).toLocaleString('en-US');
const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); }));
const refCode = (prefix) => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  const buf = new Uint8Array(6);
  (crypto.getRandomValues ? crypto.getRandomValues(buf) : buf.forEach((_, i) => { buf[i] = Math.random() * 256; }));
  buf.forEach((b) => { s += chars[b % chars.length]; });
  return prefix + '-' + s;
};

/** Normalise a Ugandan (or international) number to +<digits>; returns '' if invalid. */
export function normalisePhone(raw) {
  let d = String(raw || '').replace(/[\s().-]/g, '');
  if (d.startsWith('00')) d = '+' + d.slice(2);
  if (/^0[0-9]{9}$/.test(d)) d = '+256' + d.slice(1);       // 0756922058
  else if (/^256[0-9]{9}$/.test(d)) d = '+' + d;             // 256756922058
  else if (/^[7][0-9]{8}$/.test(d)) d = '+256' + d;          // 756922058
  return /^\+[0-9]{9,15}$/.test(d) ? d : '';
}

// ---------- phone catalogue (brands -> models -> storages), from the products table ----------
async function loadCatalogue() {
  const KEY = 'essimu_trade_catalogue_v1';
  try {
    const c = JSON.parse(sessionStorage.getItem(KEY) || 'null');
    if (c && Date.now() - c.ts < 10 * 60 * 1000) return c.data;
  } catch (e) { /* no cache */ }
  const { data, error } = await supabase.from('products').select('brand,model,storage')
    .eq('active', true).eq('category', 'Phone').limit(2000);
  if (error || !data) return {};
  const out = {};
  data.forEach((r) => {
    if (!r.brand || !r.model) return;
    const b = (out[r.brand] = out[r.brand] || {});
    const m = (b[r.model] = b[r.model] || new Set());
    if (r.storage) m.add(String(r.storage).trim());
  });
  const plain = {};
  Object.keys(out).forEach((b) => {
    plain[b] = {};
    Object.keys(out[b]).sort((x, y) => x.localeCompare(y, undefined, { numeric: true })).forEach((m) => { plain[b][m] = [...out[b][m]]; });
  });
  try { sessionStorage.setItem(KEY, JSON.stringify({ ts: Date.now(), data: plain })); } catch (e) { /* ignore */ }
  return plain;
}

const storageRank = (s) => { const m = /([\d.]+)\s*(TB|GB)/i.exec(s); return m ? parseFloat(m[1]) * (m[2].toUpperCase() === 'TB' ? 1024 : 1) : 0; };

// ---------- image compression ----------
function compressImage(file) {
  return new Promise((resolve, reject) => {
    if (!/^image\/(jpeg|png|webp|heic|heif)$/i.test(file.type) && !/\.(jpe?g|png|webp|heic|heif)$/i.test(file.name)) { reject(new Error('Please choose a photo (JPG, PNG or WebP).')); return; }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, MAX_EDGE / Math.max(img.width, img.height));
      const w = Math.max(1, Math.round(img.width * scale)), h = Math.max(1, Math.round(img.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      canvas.toBlob((blob) => {
        if (!blob) { reject(new Error('Could not read that photo.')); return; }
        if (blob.size > MAX_UPLOAD_BYTES) { reject(new Error('That photo is too large.')); return; }
        resolve(blob);
      }, 'image/jpeg', JPEG_QUALITY);
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('That photo could not be opened. Try a JPG or PNG.')); };
    img.src = url;
  });
}

// ---------- the form ----------
export async function initTradeForm(root, modeKey) {
  const mode = MODES[modeKey];
  if (!mode || !root) return;
  const state = {
    step: 0, maxStep: 0, submitting: false, done: false,
    haveBrand: '', haveModel: '', haveModelCustom: false, haveStorage: '', condition: '', conditionNotes: '',
    photos: [], // { id, blob, url }
    wantBrand: '', wantModel: '', wantModelCustom: false, wantStorage: '', wantType: '',
    budget: null, budgetCustom: false,
    name: '', phone: '', notes: '', honeypot: '',
  };
  let catalogue = {};
  root.innerHTML = '<div class="tf-loading" role="status">Loading…</div>';
  catalogue = await loadCatalogue();

  const brandList = () => {
    const known = Object.keys(catalogue);
    const first = PRIORITY_BRANDS.filter((b) => known.includes(b));
    const rest = known.filter((b) => !PRIORITY_BRANDS.includes(b)).sort();
    const all = first.concat(rest);
    return all.length ? all : PRIORITY_BRANDS.slice(0, 8);
  };

  // ----- validation per step -----
  const errors = {};
  function validate(step) {
    const e = {};
    if (step === 0) {
      if (!state.haveBrand) e.haveBrand = 'Choose your phone brand.';
      if (!state.haveModel.trim()) e.haveModel = 'Choose or type your phone model.';
      if (!state.haveStorage) e.haveStorage = 'Choose the storage size (pick "Not sure" if unsure).';
    } else if (step === 1) {
      if (!state.condition) e.condition = 'Choose the condition that fits best.';
      if (state.photos.length < 1) e.photos = 'Add at least one photo. Front and back help us value it faster.';
    } else if (step === 2) {
      if (!state.wantBrand) e.wantBrand = 'Choose the brand you want.';
      if (!state.wantModel.trim()) e.wantModel = 'Choose or type the model you want.';
      if (!state.wantStorage) e.wantStorage = 'Choose the storage you want.';
      if (!state.wantType) e.wantType = 'Choose New, UK Used or Either.';
    } else if (step === 3) {
      if (state.budget === null || isNaN(state.budget)) e.budget = 'Choose an amount or type your own.';
      else if (!mode.allowZero && state.budget < 1) e.budget = 'Enter the amount you can add.';
      else if (state.budget > 50000000) e.budget = 'That amount looks too high. Please check it.';
    } else if (step === 4) {
      if (state.name.trim().length < 2) e.name = 'Enter your name.';
      if (!normalisePhone(state.phone)) e.phone = 'Enter a valid WhatsApp number, e.g. 0756 922 058.';
    }
    return e;
  }

  // ----- rendering -----
  const chip = (cls, attrs, inner) => `<button type="button" class="${cls}" ${attrs}>${inner}</button>`;
  const fieldErr = (k) => (errors[k] ? `<p class="tf-err" role="alert">${esc(errors[k])}</p>` : '');

  function brandPicker(prefix, current) {
    return `<div class="tf-chips" role="group" aria-label="Brand">${brandList().map((b) =>
      chip('tf-chip' + (current === b ? ' on' : ''), `data-act="${prefix}Brand" data-v="${esc(b)}" aria-pressed="${current === b}"`, esc(b))).join('')}${
      chip('tf-chip' + (current === 'Other' ? ' on' : ''), `data-act="${prefix}Brand" data-v="Other" aria-pressed="${current === 'Other'}"`, 'Other')}</div>`;
  }

  function modelPicker(prefix, brand, model, custom) {
    if (!brand) return '<p class="tf-hint">Choose a brand first.</p>';
    const models = brand !== 'Other' && catalogue[brand] ? Object.keys(catalogue[brand]) : [];
    if (!models.length || custom) {
      return `<input class="tf-input" type="text" id="${prefix}ModelText" data-bind="${prefix}Model" maxlength="100" autocomplete="off" placeholder="e.g. iPhone 11 Pro" value="${esc(model)}" aria-label="Phone model">${
        models.length ? `<button type="button" class="tf-link" data-act="${prefix}ModelList">← Pick from the list</button>` : ''}`;
    }
    return `<input class="tf-input" type="search" id="${prefix}ModelSearch" data-filter="${prefix}" placeholder="Search ${esc(brand)} models…" autocomplete="off" aria-label="Search models">
      <div class="tf-models" id="${prefix}Models" role="listbox" aria-label="Models">${modelButtons(prefix, brand, model, '')}</div>
      <button type="button" class="tf-link" data-act="${prefix}ModelCustom">My model is not listed →</button>`;
  }
  function modelButtons(prefix, brand, model, q) {
    const list = Object.keys(catalogue[brand] || {}).filter((m) => m.toLowerCase().includes(q.toLowerCase()));
    if (!list.length) return '<p class="tf-hint">No match. Use “My model is not listed”.</p>';
    return list.map((m) => chip('tf-model' + (model === m ? ' on' : ''), `data-act="${prefix}Model" data-v="${esc(m)}" role="option" aria-selected="${model === m}"`, esc(m))).join('');
  }

  function storagePicker(prefix, brand, model, current) {
    let opts = (catalogue[brand] && catalogue[brand][model]) ? catalogue[brand][model].slice() : [];
    opts = opts.length ? opts.sort((a, b) => storageRank(a) - storageRank(b)) : GENERIC_STORAGE.slice();
    if (prefix === 'have') opts.push('Not sure');
    return `<div class="tf-chips" role="group" aria-label="Storage">${opts.map((s) =>
      chip('tf-chip' + (current === s ? ' on' : ''), `data-act="${prefix}Storage" data-v="${esc(s)}" aria-pressed="${current === s}"`, esc(s))).join('')}</div>`;
  }

  function cardGrid(items, current, act) {
    return `<div class="tf-cards" role="group">${items.map(([v, ic, d]) =>
      chip('tf-card' + (current === v ? ' on' : ''), `data-act="${act}" data-v="${esc(v)}" aria-pressed="${current === v}"`,
        `<span class="tf-card-ic" aria-hidden="true">${ic}</span><strong>${esc(v)}</strong><small>${esc(d)}</small>`)).join('')}</div>`;
  }

  function photosHtml() {
    const tiles = state.photos.map((p, i) => `<div class="tf-photo"><img src="${p.url}" alt="Your phone photo ${i + 1}"><button type="button" class="tf-x" data-act="rmPhoto" data-v="${p.id}" aria-label="Remove photo ${i + 1}">✕</button></div>`).join('');
    const add = state.photos.length < MAX_PHOTOS
      ? `<label class="tf-add" for="tfFile"><span aria-hidden="true">📷</span><small>${state.photos.length ? 'Add more' : 'Add photos'}</small></label>` : '';
    return `<div class="tf-photos">${tiles}${add}</div>
      <input type="file" id="tfFile" accept="image/*" multiple hidden>
      <p class="tf-hint">Add up to ${MAX_PHOTOS} photos: <strong>front, back, sides</strong> and any <strong>damaged areas</strong>. Photos are resized automatically.</p>
      <p class="tf-photo-msg" id="tfPhotoMsg" role="status"></p>${fieldErr('photos')}`;
  }

  function budgetHtml() {
    const preset = mode.budgetCards.map(([v, label]) => chip('tf-card tf-money' + (!state.budgetCustom && state.budget === v ? ' on' : ''),
      `data-act="budget" data-v="${v}" aria-pressed="${!state.budgetCustom && state.budget === v}"`,
      v === 0 ? `<strong>${label}</strong><small>Add nothing</small>` : `<small>UGX</small><strong>${label}</strong>`)).join('');
    return `<div class="tf-cards">${preset}${chip('tf-card tf-money' + (state.budgetCustom ? ' on' : ''), `data-act="budgetCustom" aria-pressed="${state.budgetCustom}"`, '<strong>Other</strong><small>Type my own</small>')}</div>
      ${state.budgetCustom ? `<label class="tf-label" for="tfBudget">Amount in UGX</label><input class="tf-input" id="tfBudget" inputmode="numeric" data-bind="budgetText" placeholder="e.g. 450000" value="${state.budget != null ? esc(state.budget) : ''}" autocomplete="off">` : ''}
      ${fieldErr('budget')}`;
  }

  function reviewRows() {
    const have = `${state.haveBrand === 'Other' ? '' : state.haveBrand + ' '}${state.haveModel}`.trim();
    const want = `${state.wantBrand === 'Other' ? '' : state.wantBrand + ' '}${state.wantModel}`.trim();
    return [
      ['Service', mode.service, null],
      ['Your phone', `${have} · ${state.haveStorage}`, 0],
      ['Condition', state.condition + (state.conditionNotes.trim() ? ` — ${state.conditionNotes.trim()}` : ''), 1],
      ['Photos', `${state.photos.length} added`, 1],
      ['Phone you want', `${want} · ${state.wantStorage} · ${state.wantType}`, 2],
      [mode.budgetLabel, state.budget === 0 ? 'Even swap (UGX 0)' : fmt(state.budget), 3],
      ['Name', state.name.trim(), 4],
      ['WhatsApp', normalisePhone(state.phone), 4],
    ];
  }

  function stepHtml(s) {
    if (s === 0) return `<h2 class="tf-h" tabindex="-1">What phone do you have now?</h2>
      <p class="tf-sub">This is the phone you will give us.</p>
      <p class="tf-label">Brand</p>${brandPicker('have', state.haveBrand)}${fieldErr('haveBrand')}
      <p class="tf-label">Model</p>${modelPicker('have', state.haveBrand, state.haveModel, state.haveModelCustom)}${fieldErr('haveModel')}
      ${(state.haveModel || state.haveModelCustom) ? `<p class="tf-label">Storage</p>${storagePicker('have', state.haveBrand, state.haveModel, state.haveStorage)}${fieldErr('haveStorage')}` : ''}`;
    if (s === 1) return `<h2 class="tf-h" tabindex="-1">What condition is it in?</h2>
      <p class="tf-sub">Be honest. It helps us give you a fair value.</p>
      ${cardGrid(CONDITIONS, state.condition, 'condition')}${fieldErr('condition')}
      <label class="tf-label" for="tfCondNotes">Anything we should know? <span class="tf-opt">(optional)</span></label>
      <textarea class="tf-input" id="tfCondNotes" data-bind="conditionNotes" maxlength="500" rows="2" placeholder="e.g. battery health 82%, small crack at the corner">${esc(state.conditionNotes)}</textarea>
      <p class="tf-label">Photos of your phone</p>${photosHtml()}`;
    if (s === 2) return `<h2 class="tf-h" tabindex="-1">${esc(mode.wantTitle)}</h2>
      <p class="tf-sub">Pick the phone you would like to ${modeKey === 'swap' ? 'swap to' : 'upgrade to'}.</p>
      <p class="tf-label">Brand</p>${brandPicker('want', state.wantBrand)}${fieldErr('wantBrand')}
      <p class="tf-label">Model</p>${modelPicker('want', state.wantBrand, state.wantModel, state.wantModelCustom)}${fieldErr('wantModel')}
      ${(state.wantModel || state.wantModelCustom) ? `<p class="tf-label">Storage</p>${storagePicker('want', state.wantBrand, state.wantModel, state.wantStorage)}${fieldErr('wantStorage')}` : ''}
      <p class="tf-label">New or UK Used?</p>${cardGrid(TYPES, state.wantType, 'wantType')}${fieldErr('wantType')}`;
    if (s === 3) return `<h2 class="tf-h" tabindex="-1">${esc(mode.budgetTitle)}</h2>
      <p class="tf-sub">${esc(mode.budgetHelp)}</p>${budgetHtml()}`;
    if (s === 4) return `<h2 class="tf-h" tabindex="-1">How do we reach you?</h2>
      <p class="tf-sub">We reply on WhatsApp, usually within minutes.</p>
      <label class="tf-label" for="tfName">Your name</label>
      <input class="tf-input" id="tfName" data-bind="name" maxlength="80" autocomplete="name" placeholder="Full name" value="${esc(state.name)}">${fieldErr('name')}
      <label class="tf-label" for="tfPhone">WhatsApp number</label>
      <input class="tf-input" id="tfPhone" data-bind="phone" type="tel" inputmode="tel" maxlength="20" autocomplete="tel" placeholder="0756 922 058" value="${esc(state.phone)}">${fieldErr('phone')}
      <div class="tf-hp" aria-hidden="true"><label>Leave empty<input type="text" tabindex="-1" autocomplete="off" data-bind="honeypot"></label></div>`;
    return `<h2 class="tf-h" tabindex="-1">Check your request</h2>
      <p class="tf-sub">Make sure everything is right, then send.</p>
      <dl class="tf-review">${reviewRows().map(([k, v, to]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd>${to !== null ? `<button type="button" class="tf-link" data-act="goto" data-v="${to}">Edit</button>` : ''}</div>`).join('')}</dl>
      <div class="tf-review-photos">${state.photos.map((p, i) => `<img src="${p.url}" alt="Photo ${i + 1} of your phone">`).join('')}</div>
      <label class="tf-label" for="tfNotes">Message for us <span class="tf-opt">(optional)</span></label>
      <textarea class="tf-input" id="tfNotes" data-bind="notes" maxlength="500" rows="2" placeholder="Anything else?">${esc(state.notes)}</textarea>
      <p class="tf-hint">By sending you agree to be contacted on WhatsApp about this request. The final value is confirmed after we inspect your phone.</p>
      <p class="tf-err" id="tfSubmitErr" role="alert"></p>`;
  }

  function progressHtml() {
    return `<ol class="tf-steps" aria-label="Progress">${STEPS.map((n, i) =>
      `<li class="${i < state.step ? 'done' : ''}${i === state.step ? ' cur' : ''}"${i === state.step ? ' aria-current="step"' : ''}><span>${i < state.step ? '✓' : i + 1}</span><em>${esc(n)}</em></li>`).join('')}</ol>
      <div class="tf-bar" aria-hidden="true"><i style="width:${Math.round(((state.step + 1) / STEPS.length) * 100)}%"></i></div>
      <p class="tf-count">Step ${state.step + 1} of ${STEPS.length}</p>`;
  }

  function render(focusHeading) {
    if (state.done) return;
    const last = state.step === STEPS.length - 1;
    root.innerHTML = `<div class="tf-shell" data-mode="${modeKey}">
      <header class="tf-head"><span class="tf-badge">${mode.icon} ${esc(mode.service)}</span></header>
      ${progressHtml()}
      <form class="tf-body" novalidate>${stepHtml(state.step)}</form>
      <div class="tf-nav">
        ${state.step > 0 ? '<button type="button" class="tf-btn ghost" data-act="back">← Back</button>' : '<a class="tf-btn ghost" href="/">← Home</a>'}
        ${last ? `<button type="button" class="tf-btn go" data-act="submit">${esc(mode.submit)}</button>` : '<button type="button" class="tf-btn go" data-act="next">Next →</button>'}
      </div></div>`;
    if (focusHeading) { const h = $('.tf-h', root); if (h) { h.focus({ preventScroll: true }); h.scrollIntoView({ block: 'start', behavior: 'smooth' }); } }
  }

  // ----- actions -----
  function go(step) {
    state.step = Math.max(0, Math.min(STEPS.length - 1, step));
    Object.keys(errors).forEach((k) => delete errors[k]);
    render(true);
  }
  function next() {
    const e = validate(state.step);
    Object.keys(errors).forEach((k) => delete errors[k]);
    Object.assign(errors, e);
    if (Object.keys(e).length) { render(false); const el = $('.tf-err', root); if (el) el.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
    go(state.step + 1);
  }

  async function addFiles(fileList) {
    const msg = $('#tfPhotoMsg', root);
    const files = [...fileList].slice(0, MAX_PHOTOS - state.photos.length);
    if (!files.length) return;
    if (msg) msg.textContent = 'Preparing photos…';
    const problems = [];
    for (const f of files) {
      try {
        const blob = await compressImage(f);
        state.photos.push({ id: uuid(), blob, url: URL.createObjectURL(blob) });
      } catch (err) { problems.push(err.message); }
    }
    delete errors.photos;
    render(false);
    const m2 = $('#tfPhotoMsg', root);
    if (m2 && problems.length) m2.textContent = problems[0];
  }

  async function submit() {
    if (state.submitting) return;
    for (let s = 0; s < 5; s++) { const e = validate(s); if (Object.keys(e).length) { go(s); Object.assign(errors, e); render(false); return; } }
    if (state.honeypot) { showDone('SW-000000'); return; } // bots: pretend success, store nothing
    const errEl = $('#tfSubmitErr', root);
    const btn = $('[data-act="submit"]', root);
    state.submitting = true;
    if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }
    if (errEl) errEl.textContent = '';
    try {
      if (!state.requestId) { state.requestId = uuid(); state.reference = refCode(mode.prefix); state.uploaded = []; }
      // upload photos (resume safely if a previous attempt failed half-way)
      for (let i = 0; i < state.photos.length; i++) {
        const p = state.photos[i];
        if (p.path) continue;
        if (btn) btn.textContent = `Uploading photo ${i + 1} of ${state.photos.length}…`;
        const path = `${state.requestId}/${i + 1}-${uuid().slice(0, 8)}.jpg`;
        const { error } = await supabase.storage.from('trade-in-photos').upload(path, p.blob, { contentType: 'image/jpeg', upsert: false });
        if (error) throw new Error('A photo could not be uploaded. Check your internet and try again.');
        p.path = path;
      }
      if (btn) btn.textContent = 'Sending request…';
      const have = state.haveBrand === 'Other' ? 'Other' : state.haveBrand;
      const row = {
        id: state.requestId, reference: state.reference, service_type: mode.service,
        current_brand: have, current_model: state.haveModel.trim(),
        current_storage: state.haveStorage === 'Not sure' ? null : state.haveStorage,
        current_condition: state.condition, condition_notes: state.conditionNotes.trim() || null,
        photo_paths: state.photos.map((p) => p.path),
        desired_brand: state.wantBrand, desired_model: state.wantModel.trim(), desired_storage: state.wantStorage,
        desired_type: state.wantType, budget_ugx: Math.round(state.budget),
        customer_name: state.name.trim(), whatsapp: normalisePhone(state.phone), notes: state.notes.trim() || null,
      };
      const { error } = await supabase.from('trade_requests').insert(row);
      if (error) throw new Error('We could not save your request. Please try again, or message us on WhatsApp.');
      showDone(state.reference);
    } catch (err) {
      state.submitting = false;
      const e2 = $('#tfSubmitErr', root);
      if (e2) e2.textContent = err.message || 'Something went wrong. Please try again.';
      const b2 = $('[data-act="submit"]', root);
      if (b2) { b2.disabled = false; b2.textContent = mode.submit; }
    }
  }

  function waText(ref) {
    const have = `${state.haveBrand === 'Other' ? '' : state.haveBrand + ' '}${state.haveModel}`.trim();
    const want = `${state.wantBrand === 'Other' ? '' : state.wantBrand + ' '}${state.wantModel}`.trim();
    return `Hello Essimu Uganda, I just sent a ${mode.service} request. Ref ${ref}.\nMy phone: ${have} ${state.haveStorage} (${state.condition})\nI want: ${want} ${state.wantStorage} (${state.wantType})\n${mode.budgetLabel}: ${state.budget === 0 ? 'UGX 0 (even swap)' : fmt(state.budget)}`;
  }

  function showDone(ref) {
    state.done = true;
    const link = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(waText(ref))}`;
    root.innerHTML = `<div class="tf-shell tf-done" data-mode="${modeKey}">
      <div class="tf-check" aria-hidden="true">✓</div>
      <h2 class="tf-h" tabindex="-1">Request received!</h2>
      <p class="tf-sub">Thank you ${esc(state.name.trim().split(' ')[0])}. We will check your photos and contact you on WhatsApp (${esc(normalisePhone(state.phone))}) with your phone's value and the difference to pay.</p>
      <p class="tf-ref">Your reference<strong>${esc(ref)}</strong></p>
      <a class="tf-btn wa" href="${link}" target="_blank" rel="noopener">📲 Chat with us on WhatsApp now</a>
      <a class="tf-btn ghost" href="/">Back to the shop</a></div>`;
    const h = $('.tf-h', root); if (h) { h.focus({ preventScroll: true }); h.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
    state.photos.forEach((p) => URL.revokeObjectURL(p.url));
  }

  // ----- events (delegated) -----
  root.addEventListener('click', (ev) => {
    const t = ev.target.closest('[data-act]');
    if (!t || state.done) return;
    const act = t.dataset.act, v = t.dataset.v;
    const clear = (...k) => k.forEach((x) => delete errors[x]);
    switch (act) {
      case 'next': next(); return;
      case 'back': go(state.step - 1); return;
      case 'submit': submit(); return;
      case 'goto': go(Number(v)); return;
      case 'haveBrand': if (state.haveBrand !== v) { state.haveBrand = v; state.haveModel = ''; state.haveStorage = ''; state.haveModelCustom = v === 'Other'; } clear('haveBrand'); break;
      case 'wantBrand': if (state.wantBrand !== v) { state.wantBrand = v; state.wantModel = ''; state.wantStorage = ''; state.wantModelCustom = v === 'Other'; } clear('wantBrand'); break;
      case 'haveModel': state.haveModel = v; state.haveStorage = ''; clear('haveModel'); break;
      case 'wantModel': state.wantModel = v; state.wantStorage = ''; clear('wantModel'); break;
      case 'haveModelCustom': state.haveModelCustom = true; state.haveModel = ''; state.haveStorage = ''; break;
      case 'wantModelCustom': state.wantModelCustom = true; state.wantModel = ''; state.wantStorage = ''; break;
      case 'haveModelList': state.haveModelCustom = false; state.haveModel = ''; state.haveStorage = ''; break;
      case 'wantModelList': state.wantModelCustom = false; state.wantModel = ''; state.wantStorage = ''; break;
      case 'haveStorage': state.haveStorage = v; clear('haveStorage'); break;
      case 'wantStorage': state.wantStorage = v; clear('wantStorage'); break;
      case 'condition': state.condition = v; clear('condition'); break;
      case 'wantType': state.wantType = v; clear('wantType'); break;
      case 'budget': state.budgetCustom = false; state.budget = Number(v); clear('budget'); break;
      case 'budgetCustom': state.budgetCustom = true; state.budget = null; break;
      case 'rmPhoto': {
        const i = state.photos.findIndex((p) => p.id === v);
        if (i > -1) { URL.revokeObjectURL(state.photos[i].url); state.photos.splice(i, 1); }
        break;
      }
      default: return;
    }
    const scrollY = window.scrollY;
    render(false);
    window.scrollTo(0, scrollY);
    if (act.endsWith('ModelCustom')) { const el = $('#' + act.slice(0, 4) + 'ModelText', root); if (el) el.focus(); }
  });

  root.addEventListener('input', (ev) => {
    const t = ev.target;
    if (t.dataset.filter) {
      const p = t.dataset.filter, brand = p === 'have' ? state.haveBrand : state.wantBrand, model = p === 'have' ? state.haveModel : state.wantModel;
      const box = $('#' + p + 'Models', root); if (box) box.innerHTML = modelButtons(p, brand, model, t.value);
      return;
    }
    const b = t.dataset.bind;
    if (!b) return;
    if (b === 'budgetText') { const n = parseInt(String(t.value).replace(/[^\d]/g, ''), 10); state.budget = isNaN(n) ? null : n; delete errors.budget; return; }
    if (b === 'haveModel' || b === 'wantModel') { state[b] = t.value; delete errors[b]; return; }
    state[b] = t.value;
    delete errors[b];
  });
  root.addEventListener('change', (ev) => {
    const t = ev.target;
    if (t.id === 'tfFile') addFiles(t.files).then(() => { t.value = ''; });
  });
  root.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter' && ev.target.matches('input:not([type=search])')) { ev.preventDefault(); if (state.step < STEPS.length - 1) next(); }
  });

  render(false);
}

const app = document.getElementById('tradeApp');
if (app) initTradeForm(app, app.dataset.mode);
