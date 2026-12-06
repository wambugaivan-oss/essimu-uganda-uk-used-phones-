// ============================================================
// ESSIMU UGANDA — LIGHTWEIGHT PUBLIC PRODUCT DATA
// assets/js/catalogue-api.js
//
// Public catalogue pages only need read access to the products
// table. Calling the full Supabase client also downloads Auth
// code that these pages never use. This module uses the same
// publishable key and PostgREST endpoint directly, while keeping
// the existing 3-minute session cache and filter behaviour.
//
// Admin, blog and trade-request flows continue using supabase.js.
// ============================================================

const SUPABASE_URL = 'https://ptlciktuhfmmbrgmowid.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_lBRCkzGE-erx7XgD3NhPag_3znsuUju';
const CACHE_PREFIX = 'essimu_products_';
const CACHE_TTL_MS = 3 * 60 * 1000;
const PAGE_SIZE = 1000;

function readCache(key) {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return null;
    const entry = JSON.parse(raw);
    if (!Array.isArray(entry.data) || typeof entry.ts !== 'number') return null;
    if (Date.now() - entry.ts >= CACHE_TTL_MS) return null;
    return entry.data;
  } catch (error) {
    return null;
  }
}

function writeCache(key, data) {
  try {
    sessionStorage.setItem(key, JSON.stringify({ data, ts: Date.now() }));
  } catch (error) {
    // Storage is optional; the catalogue still works without it.
  }
}

function buildQuery(filters, offset) {
  const params = new URLSearchParams();
  params.set('select', '*');
  params.set('active', 'eq.true');
  params.set('order', 'created_at.desc');
  params.set('limit', String(PAGE_SIZE));
  params.set('offset', String(offset));

  if (filters.brand) params.set('brand', 'eq.' + filters.brand);
  if (Array.isArray(filters.brands) && filters.brands.length) {
    const values = filters.brands.map(value =>
      '"' + String(value).replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"'
    );
    params.set('brand', 'in.(' + values.join(',') + ')');
  }
  if (filters.category) params.set('category', 'eq.' + filters.category);
  if (filters.condition) params.set('condition', 'eq.' + filters.condition);
  if (filters.featured) params.set('featured', 'eq.true');

  return params.toString();
}

// Fetch active products, optionally filtered by brand/category/condition.
// Supports the same filters as the former Supabase-client implementation.
// All pages are fetched in 1,000-row batches so broad catalogues are complete.
export async function fetchProducts(filters = {}) {
  const { skipCache, throwOnError, ...queryFilters } = filters;
  const cacheKey = CACHE_PREFIX + JSON.stringify(queryFilters);

  if (!skipCache) {
    const cached = readCache(cacheKey);
    if (cached) return cached;
  }

  const rows = [];
  try {
    for (let offset = 0; ; offset += PAGE_SIZE) {
      const response = await fetch(
        SUPABASE_URL + '/rest/v1/products?' + buildQuery(queryFilters, offset),
        {
          headers: {
            apikey: SUPABASE_PUBLISHABLE_KEY,
            Authorization: 'Bearer ' + SUPABASE_PUBLISHABLE_KEY
          }
        }
      );

      if (!response.ok) {
        throw new Error('Product request failed: ' + response.status);
      }

      const page = await response.json();
      if (!Array.isArray(page)) throw new Error('Product response was not a list');
      rows.push(...page);
      if (page.length < PAGE_SIZE) break;
    }

    writeCache(cacheKey, rows);
    return rows;
  } catch (error) {
    console.error('Error fetching products:', error);
    if (throwOnError) throw error;
    return [];
  }
}
