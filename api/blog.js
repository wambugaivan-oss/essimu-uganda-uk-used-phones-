// ============================================================
// ESSIMU UGANDA — BLOG ARTICLE PAGES   /blog/<slug>/
//
// Each article is read from the `blog_posts` table (the same table the
// admin panel edits) and rendered on the server, so Google and WhatsApp
// previews get the full text, title, description, Article and FAQ data
// without running any JavaScript. New or edited posts appear without
// editing any file. vercel.json rewrites /blog/:slug to this function.
//
// Writing helpers available inside an article's body_html:
//   <div class="takeaways"><h3>…</h3><ul>…</ul></div>   key points card
//   <div class="callout tip|warn|info">…</div>          highlighted note
//   <table class="cmp">…</table>                        comparison table
//   <details class="faq"><summary>Q</summary><p>A</p></details>  question & answer
// ============================================================
const Catalogue = (require('../assets/js/catalogue.js'), globalThis.EssimuCatalogue);
const { page } = require('./product.js');
const { layout, send, jsonLd, WA_ICON } = page;

const esc = Catalogue.escapeHtml;
const SITE = Catalogue.SITE_URL;
const SUPABASE_URL = 'https://ptlciktuhfmmbrgmowid.supabase.co';
const PUBLISHABLE_KEY = 'sb_publishable_lBRCkzGE-erx7XgD3NhPag_3znsuUju';
const HEADERS = { apikey: PUBLISHABLE_KEY, Authorization: 'Bearer ' + PUBLISHABLE_KEY };
const COLUMNS = 'slug,title,tag,emoji,excerpt,meta_description,body_html,image_url,created_at,updated_at';

const EXTRA = `
.bl{max-width:1100px;margin:0 auto;padding:92px 5% 56px}
.bl-hero{border-radius:22px;padding:38px 6% 34px;margin-bottom:32px;position:relative;overflow:hidden;background:linear-gradient(135deg,var(--g1,#1d4ed8),var(--g2,#0f172a));color:#fff}
.bl-hero::after{content:attr(data-emoji);position:absolute;right:4%;bottom:-18px;font-size:7.5rem;opacity:.22;line-height:1}
.bl-crumbs{font-size:.78rem;opacity:.85;margin-bottom:14px}.bl-crumbs a{text-decoration:underline}
.bl-tag{display:inline-block;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.3);border-radius:100px;padding:5px 14px;font-size:.72rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin-bottom:14px}
.bl-hero h1{font-family:var(--font-display);font-size:clamp(1.7rem,4.6vw,2.7rem);font-weight:800;line-height:1.15;letter-spacing:-.5px;max-width:760px;position:relative;z-index:1}
.bl-meta{margin-top:16px;font-size:.85rem;opacity:.92;display:flex;flex-wrap:wrap;gap:6px 16px;position:relative;z-index:1}
.bl-layout{display:grid;grid-template-columns:minmax(0,1fr) 270px;gap:44px;align-items:start}
.bl-article{min-width:0;max-width:760px;font-size:1.04rem;line-height:1.8;color:var(--text2)}
.bl-article>p:first-of-type{font-size:1.15rem;color:var(--text);line-height:1.75}
.bl-article h2{font-family:var(--font-display);font-size:1.5rem;font-weight:800;color:var(--text);margin:44px 0 14px;padding-left:14px;border-left:4px solid var(--blue);line-height:1.25;scroll-margin-top:90px}
.bl-article h3{font-size:1.1rem;color:var(--text);margin:26px 0 8px}
.bl-article p{margin-bottom:16px}.bl-article strong{color:var(--text)}
.bl-article ul,.bl-article ol{margin:0 0 18px 4px;padding-left:22px;display:grid;gap:9px}
.bl-article a{color:var(--blue);text-decoration:underline;text-underline-offset:3px}
.bl-article img{border-radius:14px;margin:22px 0;width:100%;height:auto}.bl-feature-image{margin:0 0 26px;aspect-ratio:16/9;overflow:hidden;border-radius:16px;background:var(--surface2)}.bl-feature-image img{display:block;width:100%;height:100%;object-fit:cover;margin:0}
.takeaways{background:linear-gradient(135deg,rgba(59,130,246,.14),rgba(34,197,94,.1));border:1px solid var(--border2);border-radius:16px;padding:20px 22px;margin:8px 0 28px}
.takeaways h3{margin:0 0 10px;font-size:1rem;text-transform:uppercase;letter-spacing:.06em;color:var(--blue)}
.takeaways ul{margin:0}
.callout{border-radius:14px;padding:16px 18px;margin:22px 0;border:1px solid var(--border2);border-left-width:5px;background:var(--surface);color:var(--text2)}
.callout p:last-child{margin-bottom:0}.callout strong:first-child{color:var(--text)}
.callout.tip{border-left-color:#22c55e}.callout.warn{border-left-color:#f59e0b}.callout.info{border-left-color:var(--blue)}
.cmp-wrap{overflow-x:auto;margin:22px 0;border:1px solid var(--border2);border-radius:14px}
table.cmp{width:100%;border-collapse:collapse;font-size:.92rem;min-width:420px}
table.cmp th,table.cmp td{padding:12px 14px;text-align:left;border-bottom:1px solid var(--border)}
table.cmp th{background:var(--surface2);color:var(--text);font-size:.8rem;text-transform:uppercase;letter-spacing:.05em}
table.cmp tr:last-child td{border-bottom:0}table.cmp td:first-child{color:var(--text);font-weight:600}
.faq{border:1px solid var(--border2);border-radius:14px;background:var(--surface);margin:10px 0;overflow:hidden}
.faq summary{cursor:pointer;padding:15px 18px;font-weight:700;color:var(--text);list-style:none;display:flex;justify-content:space-between;gap:12px;align-items:center}
.faq summary::-webkit-details-marker{display:none}.faq summary::after{content:"+";font-size:1.4rem;color:var(--blue);line-height:1;flex-shrink:0}
.faq[open] summary::after{content:"–"}.faq[open] summary{border-bottom:1px solid var(--border)}
.faq p{padding:14px 18px 2px;margin:0 0 12px}
.bl-side{position:sticky;top:90px;display:grid;gap:16px}
.bl-card{background:var(--surface);border:1px solid var(--border2);border-radius:16px;padding:18px}
.bl-card h4{font-size:.78rem;text-transform:uppercase;letter-spacing:.08em;color:var(--text3);margin-bottom:10px}
.bl-toc{list-style:none;display:grid;gap:4px;padding:0;margin:0}
.bl-toc a{display:block;padding:6px 10px;border-radius:8px;font-size:.88rem;color:var(--text2);border-left:2px solid transparent}
.bl-toc a:hover,.bl-toc a.on{background:var(--surface2);color:var(--text);border-left-color:var(--blue)}
.bl-wa{display:flex;align-items:center;justify-content:center;gap:8px;background:#25d366;color:#052e16;border-radius:12px;padding:12px 14px;font-weight:700;font-size:.9rem}
.bl-share{display:flex;gap:8px;flex-wrap:wrap}.bl-share a{flex:1;text-align:center;padding:9px 10px;border:1px solid var(--border2);border-radius:10px;font-size:.82rem;font-weight:600;color:var(--text)}
.bl-cta{margin:40px 0 10px;padding:26px;border-radius:18px;background:linear-gradient(135deg,var(--blue2,#2563eb),#0f172a);color:#fff}
.bl-cta h3{font-family:var(--font-display);font-size:1.3rem;margin-bottom:8px;color:#fff}.bl-cta p{color:#e2e8f0;margin-bottom:16px}
.bl-cta a{display:inline-block;background:#fff;color:#0f172a;border-radius:100px;padding:11px 22px;font-weight:700;text-decoration:none}
.bl-related{margin-top:46px}.bl-related h2{font-family:var(--font-display);font-size:1.3rem;margin-bottom:16px}
.bl-rel-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:14px}
.bl-rel{display:block;background:var(--surface);border:1px solid var(--border2);border-radius:14px;padding:16px;transition:transform .2s,border-color .2s}
.bl-rel:hover{transform:translateY(-3px);border-color:var(--blue)}.bl-rel small{color:var(--blue);font-weight:700;text-transform:uppercase;font-size:.68rem;letter-spacing:.08em}
.bl-rel b{display:block;margin-top:6px;color:var(--text);line-height:1.35}
.bl-progress{position:fixed;top:0;left:0;height:3px;width:0;background:linear-gradient(90deg,var(--blue),#22c55e);z-index:200;transition:width .1s}
@media(max-width:900px){.bl-layout{grid-template-columns:1fr}.bl-side{position:static}.bl-side .bl-toc-card{display:none}}
@media(max-width:600px){.bl{padding-top:84px}.bl-hero{padding:28px 20px}.bl-hero::after{font-size:5rem}}
@media(prefers-reduced-motion:reduce){.bl-rel,.bl-progress{transition:none}}`;

// Gradient colours per article category (falls back to blue).
const TAG_COLOURS = {
  'buying guide': ['#2563eb', '#0f172a'], 'buyer protection': ['#059669', '#0f172a'], recommendations: ['#d97706', '#1e1b4b'],
  comparison: ['#7c3aed', '#0f172a'], 'phone care': ['#0891b2', '#0f172a'], 'swap & sell': ['#db2777', '#1e1b4b'],
  repairs: ['#ea580c', '#0f172a'], news: ['#4f46e5', '#0f172a'], tablets: ['#0d9488', '#0f172a']
};
const colours = tag => TAG_COLOURS[String(tag || '').toLowerCase()] || ['#2563eb', '#0f172a'];

const plain = html => String(html || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const readMinutes = html => Math.max(1, Math.round(plain(html).split(' ').length / 200));
const dateText = iso => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Kampala' });

// Adds an id to every <h2> and returns the table of contents.
function prepareBody(html) {
  const toc = [];
  const used = {};
  const body = String(html || '')
    .replace(/<table class="cmp"/g, '<div class="cmp-wrap"><table class="cmp"').replace(/<\/table>/g, '</table></div>')
    .replace(/<h2>(.*?)<\/h2>/gi, (m, inner) => {
      let id = Catalogue.slugify(plain(inner)).slice(0, 60) || 'section';
      used[id] = (used[id] || 0) + 1;
      if (used[id] > 1) id += '-' + used[id];
      toc.push({ id, text: plain(inner) });
      return '<h2 id="' + id + '">' + inner + '</h2>';
    });
  return { body, toc };
}

// Questions and answers written as <details class="faq"> become FAQ data for Google.
function faqs(html) {
  const out = [];
  const re = /<details[^>]*>\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/gi;
  let m;
  while ((m = re.exec(String(html || '')))) out.push({ q: plain(m[1]), a: plain(m[2]) });
  return out;
}

async function getJson(path) {
  const response = await fetch(SUPABASE_URL + '/rest/v1/' + path, { headers: HEADERS });
  if (!response.ok) throw new Error('Blog request failed: ' + response.status);
  return response.json();
}

function seoArticleTitle(post) {
  const preferred = {
    'best-budget-phones-kampala': 'Best Budget Phones in Kampala | Essimu',
    'spot-genuine-uk-used-phone': 'How to Spot a Genuine UK Used Phone | Essimu',
    'uk-used-vs-brand-new': 'UK Used vs Brand New Phones in Uganda | Essimu'
  };
  if (preferred[post.slug]) return preferred[post.slug];
  const suffix = ' | Essimu';
  const maxBase = 60 - suffix.length;
  const raw = String(post.title || '').trim();
  if (raw.length <= maxBase) return raw + suffix;
  const shortened = raw.slice(0, maxBase).replace(/\\s+\\S*$/, '').trim();
  return (shortened || raw.slice(0, maxBase)) + suffix;
}

function articlePage(post, related) {
  const url = SITE + '/blog/' + post.slug;
  const [g1, g2] = colours(post.tag);
  const { body, toc } = prepareBody(post.body_html);
  const questions = faqs(post.body_html);
  const description = post.meta_description || post.excerpt || plain(post.body_html).slice(0, 155);
  const minutes = readMinutes(post.body_html);
  const updated = post.updated_at || post.created_at;
  const shareText = encodeURIComponent(post.title + ' — ' + url);

  const graph = [
    { '@type': 'BlogPosting', '@id': url + '#article', headline: post.title, description, url, mainEntityOfPage: url,
      datePublished: post.created_at, dateModified: updated, articleSection: post.tag || 'Guides', inLanguage: 'en-UG',
      author: { '@type': 'Organization', name: 'Essimu Uganda', url: SITE + '/' },
      publisher: { '@type': 'Organization', name: 'Essimu Uganda', url: SITE + '/', logo: { '@type': 'ImageObject', url: SITE + '/essimu-uganda-logo-navy-gold.png' } },
      image: post.image_url ? [post.image_url] : undefined },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: SITE + '/blog.html' },
      { '@type': 'ListItem', position: 3, name: post.title, item: url }] }
  ];
  if (questions.length) graph.push({ '@type': 'FAQPage', mainEntity: questions.map(q => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.a } })) });

  const tocHtml = toc.length >= 3
    ? '<div class="bl-card bl-toc-card"><h4>In this article</h4><ul class="bl-toc">' + toc.map(t => '<li><a href="#' + t.id + '">' + esc(t.text) + '</a></li>').join('') + '</ul></div>' : '';

  const html =
    '<div class="bl-progress" id="blProgress" aria-hidden="true"></div>\n<main class="bl">\n' +
    '<header class="bl-hero" style="--g1:' + g1 + ';--g2:' + g2 + '" data-emoji="' + esc(post.emoji || '📱') + '">\n' +
    '<div class="bl-crumbs"><a href="/">Home</a> / <a href="/blog.html">Blog</a></div>\n' +
    (post.tag ? '<span class="bl-tag">' + esc(post.tag) + '</span>\n' : '') + '<h1>' + esc(post.title) + '</h1>\n' +
    '<div class="bl-meta"><span>By Essimu Uganda</span><span>Updated ' + esc(dateText(updated)) + '</span><span>' + minutes + ' min read</span></div>\n</header>\n' +
    '<div class="bl-layout">\n<article class="bl-article">\n' +
    (post.image_url ? '<figure class="bl-feature-image"><img src="' + esc(post.image_url) + '" alt="' + esc(post.title) + ' — Essimu Uganda article cover" width="1200" height="675" fetchpriority="high" loading="eager" decoding="async"></figure>\n' : '') +
    body + '\n' +
    '<div class="bl-cta"><h3>Have a question about a specific phone?</h3><p>Chat with us on WhatsApp. We reply fast and can check stock and today’s price for you.</p>' +
    '<a href="https://wa.me/256756922058?text=' + encodeURIComponent('Hello Essimu Uganda, I read your article "' + post.title + '" and have a question') + '" target="_blank" rel="noopener">Chat on WhatsApp</a></div>\n' +
    (related.length ? '<section class="bl-related"><h2>Keep reading</h2><div class="bl-rel-grid">' + related.map(r =>
      '<a class="bl-rel" href="/blog/' + esc(r.slug) + '"><small>' + esc(r.tag || 'Guide') + '</small><b>' + esc(r.title) + '</b></a>').join('') + '</div></section>\n' : '') +
    '</article>\n<aside class="bl-side">\n' + tocHtml +
    '<div class="bl-card"><h4>Talk to us</h4><a class="bl-wa" href="https://wa.me/256756922058?text=' + encodeURIComponent('Hello Essimu Uganda, I have a question') + '" target="_blank" rel="noopener">' + WA_ICON + 'WhatsApp 0756 922 058</a></div>\n' +
    '<div class="bl-card"><h4>Share this article</h4><div class="bl-share"><a href="https://wa.me/?text=' + shareText + '" target="_blank" rel="noopener">WhatsApp</a>' +
    '<a href="https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url) + '" target="_blank" rel="noopener">Facebook</a></div></div>\n' +
    '</aside>\n</div>\n</main>\n' +
    '<script>(function(){var b=document.getElementById("blProgress"),a=document.querySelector(".bl-article"),l=document.querySelectorAll(".bl-toc a");' +
    'function f(){if(!a)return;var r=a.getBoundingClientRect(),t=r.height-innerHeight*.6;b.style.width=Math.max(0,Math.min(100,(-r.top/Math.max(t,1))*100))+"%";' +
    'var cur=null;l.forEach(function(x){var h=document.getElementById(x.getAttribute("href").slice(1));if(h&&h.getBoundingClientRect().top<140)cur=x;x.classList.remove("on")});if(cur)cur.classList.add("on")}' +
    'addEventListener("scroll",f,{passive:true});f()})();</script>';

  return layout({ title: seoArticleTitle(post), description, canonical: url, robots: 'index, follow', ogType: 'article',
    body: html, schema: { '@context': 'https://schema.org', '@graph': graph }, extraStyle: EXTRA });
}

function notFound() {
  return layout({ title: 'Article not found | Essimu Uganda', description: 'This article could not be found.', canonical: '', robots: 'noindex, follow', ogType: 'website',
    body: '<main class="bl"><div class="bl-hero"><h1>Article not found</h1></div><p style="color:var(--text2)">We could not find that article. <a href="/blog.html" style="color:var(--blue)">See all guides</a>.</p></main>', extraStyle: EXTRA });
}

async function handler(req, res) {
  const slug = String((req.query && req.query.slug) || '').replace(/\/+$/, '').toLowerCase();
  if (!/^[a-z0-9-]{1,120}$/.test(slug)) return send(res, 404, notFound(), 'public, s-maxage=300');
  try {
    const rows = await getJson('blog_posts?select=' + COLUMNS + '&published=eq.true&slug=eq.' + encodeURIComponent(slug) + '&limit=1');
    if (!rows.length) return send(res, 404, notFound(), 'public, s-maxage=300');
    const post = rows[0];
    const others = await getJson('blog_posts?select=slug,title,tag&published=eq.true&slug=neq.' + encodeURIComponent(slug) + '&order=created_at.desc&limit=12');
    const related = others.filter(o => o.tag === post.tag).concat(others.filter(o => o.tag !== post.tag)).slice(0, 3);
    return send(res, 200, articlePage(post, related), 'public, s-maxage=600, stale-while-revalidate=86400');
  } catch (error) {
    console.error('blog page failed:', error);
    res.statusCode = 502;
    res.setHeader('Cache-Control', 'no-store');
    res.end('This article is temporarily unavailable. Please try again in a minute.');
  }
}

module.exports = handler;
module.exports.articlePage = articlePage;
module.exports.prepareBody = prepareBody;
module.exports.faqs = faqs;
