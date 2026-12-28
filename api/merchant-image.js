// Serves GSM Arena fallback photos from ESSIMU's own domain so Merchant
// Center does not have to fetch directly from a third-party image host.
// This endpoint is deliberately restricted to the exact public image host
// and image path used by the catalogue; it cannot be used as a general proxy.
const ALLOWED_HOST = 'fdn2.gsmarena.com';
const MAX_BYTES = 8 * 1024 * 1024;
const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);

function validImageUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' &&
      url.hostname === ALLOWED_HOST &&
      url.port === '' &&
      url.username === '' &&
      url.password === '' &&
      url.pathname.startsWith('/vv/bigpic/') &&
      !url.hash;
  } catch (_) {
    return false;
  }
}

async function inspectSource(source) {
  let target = source;
  for (let redirects = 0; redirects <= 3; redirects++) {
    const response = await fetch(target, {
      method: 'GET',
      redirect: 'manual',
      signal: AbortSignal.timeout(12000),
      headers: {
        Accept: 'image/*,*/*;q=0.8',
        Referer: 'https://www.gsmarena.com/',
        'User-Agent': 'Mozilla/5.0 (compatible; EssimuProductImage/1.0; +https://essimuuganda.site/)'
      }
    });
    if ([301, 302, 303, 307, 308].includes(response.status)) {
      const location = response.headers.get('location');
      if (!location || redirects === 3) return { source, status: response.status, contentType: null };
      target = new URL(location, target).toString();
      if (!validImageUrl(target)) return { source, status: 'redirect-outside-approved-host', contentType: null };
      continue;
    }
    const contentType = String(response.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
    try { await response.body?.cancel(); } catch (_) {}
    return { source, status: response.status, contentType };
  }
  return { source, status: 'redirect-limit', contentType: null };
}

export default async function handler(req, res) {
  if (!['GET', 'HEAD'].includes(req.method)) {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).send('Method not allowed');
  }

  if (req.query && req.query.check === '1') {
    let sources;
    try { sources = JSON.parse(String(req.query.srcs || '[]')); } catch (_) {
      return res.status(400).json({ error: 'Invalid source list' });
    }
    if (!Array.isArray(sources) || sources.length > 20 || !sources.every(validImageUrl)) {
      return res.status(400).json({ error: 'Provide up to 20 approved GSM Arena image URLs' });
    }
    const results = await Promise.all(sources.map(source =>
      inspectSource(source).catch(() => ({ source, status: 'fetch-error', contentType: null }))
    ));
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({ results });
  }

  const source = String((req.query && req.query.src) || '');
  if (!validImageUrl(source)) {
    return res.status(400).send('Invalid image source');
  }

  try {
    let upstreamUrl = source;
    let upstream;
    for (let redirects = 0; redirects <= 3; redirects++) {
      upstream = await fetch(upstreamUrl, {
        method: 'GET',
        redirect: 'manual',
        signal: AbortSignal.timeout(12000),
        headers: {
          Accept: 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
          Referer: 'https://www.gsmarena.com/',
          'User-Agent': 'Mozilla/5.0 (compatible; EssimuProductImage/1.0; +https://essimuuganda.site/)'
        }
      });

      if (![301, 302, 303, 307, 308].includes(upstream.status)) break;
      const location = upstream.headers.get('location');
      if (!location || redirects === 3) {
        return res.status(502).send('Image source redirect unavailable');
      }
      const nextUrl = new URL(location, upstreamUrl).toString();
      if (!validImageUrl(nextUrl)) {
        return res.status(502).send('Image source redirected outside the approved host');
      }
      upstreamUrl = nextUrl;
    }

    if (!upstream || !upstream.ok) {
      return res.status(502).send('Image source could not be retrieved (upstream status ' + (upstream ? upstream.status : 'unknown') + ')');
    }

    const contentType = String(upstream.headers.get('content-type') || '')
      .split(';')[0].trim().toLowerCase();
    if (!ALLOWED_TYPES.has(contentType)) {
      return res.status(502).send('Image source returned an unsupported content type');
    }

    const declaredLength = Number(upstream.headers.get('content-length') || 0);
    if (declaredLength > MAX_BYTES) {
      return res.status(413).send('Image is too large');
    }

    const bytes = Buffer.from(await upstream.arrayBuffer());
    if (!bytes.length || bytes.length > MAX_BYTES) {
      return res.status(413).send('Image is empty or too large');
    }

    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Length', String(bytes.length));
    res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Content-Disposition', 'inline');
    if (req.method === 'HEAD') return res.status(200).end();
    return res.status(200).send(bytes);
  } catch (error) {
    console.error('ESSIMU Merchant image proxy failed:', error);
    return res.status(502).send('Image source temporarily unavailable');
  }
}

export { validImageUrl };
