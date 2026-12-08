const { getRows, site } = require('./foldable-repairs.js');
module.exports = async function handler(req,res){
 try{
  const rows=await getRows();
  const urls=[site+'/foldable-phone-repairs'].concat(rows.map(r=>site+'/foldable-phone-repairs/'+r.slug));
  const xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>'<url><loc>'+u.replace(/&/g,'&amp;')+'</loc></url>').join('\n')+'\n</urlset>';
  res.statusCode=200;res.setHeader('Content-Type','application/xml; charset=utf-8');res.setHeader('Cache-Control','public, s-maxage=300, stale-while-revalidate=1800');return res.end(xml);
 }catch(e){console.error('foldable repair sitemap failed:',e);res.statusCode=502;res.setHeader('Cache-Control','no-store');return res.end('Sitemap temporarily unavailable');}
};