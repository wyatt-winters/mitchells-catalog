/* Mitchell's Furniture catalog embed - fully static (no database at runtime) */
var __MFC_BASE=(function(){var c=document.currentScript;var u=c&&c.src?c.src:'';return u?u.replace(/[^\/]*$/,''):'https://wyatt-winters.github.io/mitchells-catalog/';})();
(function(){
  var HOST=document.querySelector("[data-mf-catalog]"); if(!HOST||document.getElementById("mfc-root")) return;
  var head=document.head;
  ["<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">", "<link href=\"https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600&family=Inter:wght@400;500;600;700&display=swap\" rel=\"stylesheet\">"].forEach(function(h){ var t=document.createElement("template"); t.innerHTML=h; head.appendChild(t.content.firstChild); });
  var st=document.createElement("style"); st.textContent="\n.mfc{--navy:#1B3556;--navy9:#132640;--ink:#17212E;--gold:#C9962A;--gold2:#E8C46A;--cream:#FDFAF4;--cream2:#F7F0E3;--line:#EDE2CD;--muted:#5d6878;\n  font-family:Inter,ui-sans-serif,system-ui,-apple-system,\"Segoe UI\",sans-serif;color:var(--ink);background:var(--cream);box-sizing:border-box;width:100%;padding:28px 16px 48px}\n.mfc *{box-sizing:border-box}\n.mfc-in{max-width:1180px;margin:0 auto}\n.mfc h2{font-family:Fraunces,Georgia,serif;font-weight:400;color:var(--navy9);font-size:clamp(28px,4vw,38px);margin:0 0 6px;line-height:1.1}\n.mfc-top{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-end;justify-content:space-between;margin-bottom:18px}\n.mfc-sub{margin:0;color:var(--muted);font-size:15px}\n.mfc-promise{color:var(--gold);font-weight:600;font-size:14px;text-decoration:none}\n.mfc-search{position:relative;margin-bottom:14px}\n.mfc-search input{width:100%;font:inherit;font-size:16px;padding:14px 16px 14px 44px;border:1px solid var(--line);border-radius:12px;background:#fff;color:var(--ink);outline:none}\n.mfc-search input:focus{border-color:var(--gold);box-shadow:0 0 0 3px rgba(201,150,42,.18)}\n.mfc-search svg{position:absolute;left:15px;top:50%;transform:translateY(-50%);color:var(--muted)}\n.mfc-pills{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px;margin-bottom:14px;scrollbar-width:none}\n.mfc-pills::-webkit-scrollbar{display:none}\n.mfc-pill{flex:none;font:inherit;font-size:14px;font-weight:600;padding:9px 16px;border-radius:999px;border:1px solid var(--line);background:#fff;color:var(--navy9);cursor:pointer;white-space:nowrap}\n.mfc-pill[aria-pressed=true]{background:var(--navy);border-color:var(--navy);color:#fff}\n.mfc-filters{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin-bottom:12px}\n.mfc-filters [hidden]{display:none!important}\n.mfc-filters label{display:block;font-size:13px;font-weight:600;color:var(--navy9);margin-bottom:5px}\n.mfc-filters select{width:100%;font:inherit;font-size:15px;font-weight:600;color:var(--navy9);padding:11px 12px;border:1px solid var(--line);border-radius:12px;background:#fff}\n.mfc-brands{display:flex;gap:10px;overflow-x:auto;padding:2px 2px 6px;margin-bottom:14px;scrollbar-width:none}\n.mfc-brands::-webkit-scrollbar{display:none}\n.mfc-blogo{flex:none;width:132px;height:60px;display:flex;align-items:center;justify-content:center;padding:8px 12px;background:#fff;border:1px solid var(--line);border-radius:12px;cursor:pointer;transition:border-color .15s,box-shadow .15s}\n.mfc-blogo img{display:block;max-width:100%;max-height:38px;width:auto;height:auto;object-fit:contain;mix-blend-mode:multiply}\n.mfc-blogo:hover{border-color:var(--gold2)}\n.mfc-blogo[aria-pressed=true]{border-color:var(--gold);box-shadow:inset 0 0 0 2px var(--gold)}\n.mfc-blogo:focus-visible{outline:3px solid var(--gold);outline-offset:2px}\n@media(max-width:719px){.mfc-blogo{width:112px;height:52px}.mfc-blogo img{max-height:32px}}\n.mfc-dlogo{display:block;max-height:40px;max-width:180px;width:auto;height:auto;margin:2px 0 8px;mix-blend-mode:multiply}\n.mfc-count{font-size:13px;color:var(--muted);margin:6px 0 14px;min-height:18px}\n.mfc-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\n@media(min-width:720px){.mfc-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.mfc{padding:36px 24px 56px}}\n@media(min-width:1024px){.mfc-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}\n.mfc-card{display:flex;flex-direction:column;text-align:left;font:inherit;color:inherit;background:#fff;border:1px solid var(--line);border-radius:16px;overflow:hidden;cursor:pointer;padding:0;transition:box-shadow .15s,transform .15s}\n.mfc-card:hover{box-shadow:0 10px 28px rgba(19,38,64,.10);transform:translateY(-2px)}\n.mfc-card:focus-visible{outline:3px solid var(--gold);outline-offset:2px}\n.mfc-img{aspect-ratio:1/1;background:var(--cream2);display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;min-height:0}\n.mfc-img img{position:absolute;inset:0;box-sizing:border-box;width:100%;height:100%;object-fit:contain;padding:10px;mix-blend-mode:multiply}\n.mfc-ph{font-family:Fraunces,Georgia,serif;color:#b9a682;font-size:14px;padding:10px;text-align:center}\n.mfc-tag{position:absolute;top:8px;left:8px;background:var(--navy);color:#fff;font-size:11px;font-weight:700;padding:4px 8px;border-radius:999px;z-index:1}\n.mfc-body{padding:12px 12px 14px;display:flex;flex-direction:column;gap:3px;flex:1}\n.mfc-brand{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--gold)}\n.mfc-name{font-size:14px;font-weight:600;color:var(--navy9);line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.6em}\n.mfc-type{font-size:12px;color:var(--muted)}\n.mfc-price{margin-top:auto;padding-top:6px;font-size:13px;font-weight:700;color:var(--navy)}\n.mfc-more{display:flex;flex-direction:column;align-items:center;gap:8px;margin-top:22px}\n.mfc-btn{font:inherit;font-size:15px;font-weight:600;border-radius:999px;padding:12px 22px;border:0;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;gap:8px}\n.mfc-btn-navy{background:var(--navy);color:#fff}\n.mfc-btn-gold{background:var(--gold2);color:var(--navy9)}\n.mfc-btn-line{background:#fff;color:var(--navy9);border:1px solid var(--line)}\n.mfc-btn[disabled]{opacity:.5;cursor:default}\n.mfc-empty,.mfc-err{background:#fff;border:1px solid var(--line);border-radius:16px;padding:28px;text-align:center;color:var(--muted)}\n.mfc-skel{background:linear-gradient(90deg,#f3ead8 25%,#faf4e8 50%,#f3ead8 75%);background-size:200% 100%;animation:mfcsh 1.2s infinite;border-radius:16px;aspect-ratio:3/4}\n@keyframes mfcsh{to{background-position:-200% 0}}\n/* detail */\n.mfc-modal{position:fixed;inset:0;z-index:2147483000;background:rgba(19,38,64,.55);display:none;align-items:flex-end;justify-content:center}\n.mfc-modal[data-open=true]{display:flex}\n@media(min-width:720px){.mfc-modal{align-items:center;padding:24px}}\n.mfc-sheet{background:var(--cream);width:100%;max-width:980px;max-height:92vh;overflow:auto;border-radius:20px 20px 0 0;position:relative;font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:var(--ink)}\n@media(min-width:720px){.mfc-sheet{border-radius:20px}}\n.mfc-x{position:sticky;top:10px;float:right;margin:10px 10px 0 0;z-index:2;width:40px;height:40px;border-radius:999px;border:1px solid var(--line);background:#fff;font-size:22px;line-height:1;cursor:pointer;color:var(--navy9)}\n.mfc-dgrid{display:grid;gap:20px;padding:16px 18px 26px}\n@media(min-width:720px){.mfc-dgrid{grid-template-columns:1.1fr 1fr;padding:22px 26px 30px}}\n.mfc-main{background:#fff;border:1px solid var(--line);border-radius:16px;display:flex;align-items:center;justify-content:center;overflow:hidden;min-height:220px}\n.mfc-main img{display:block;width:100%;height:auto;max-height:68vh;object-fit:contain}\n.mfc-main .mfc-ph{padding:80px 20px}\n.mfc-dgrid{align-items:center}\n.mfc-thumbs{display:flex;gap:8px;margin-top:10px;overflow-x:auto}\n.mfc-thumbs button{flex:none;width:64px;height:64px;border-radius:10px;border:2px solid transparent;background:#fff;padding:3px;cursor:pointer}\n.mfc-thumbs button[aria-current=true]{border-color:var(--gold)}\n.mfc-thumbs img{width:100%;height:100%;object-fit:cover;border-radius:6px}\n.mfc-dname{font-family:Fraunces,Georgia,serif;font-weight:400;font-size:clamp(24px,3vw,32px);color:var(--navy9);margin:4px 0 6px;line-height:1.15}\n.mfc-meta{font-size:13px;color:var(--muted);margin-bottom:12px}\n.mfc-pricebox{background:#fff;border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin:12px 0;font-size:14px}\n.mfc-pricebox b{color:var(--navy9);font-size:18px}\n.mfc-desc{font-size:15px;line-height:1.6;color:#2b3645;white-space:pre-line}\n.mfc-specs{display:grid;grid-template-columns:auto 1fr;gap:4px 14px;font-size:14px;margin:14px 0}\n.mfc-specs dt{color:var(--muted)}\n.mfc-specs dd{margin:0;font-weight:600;color:var(--navy9)}\n.mfc-ctas{display:grid;gap:10px;margin-top:16px}\n.mfc-ctas .row{display:grid;grid-template-columns:1fr 1fr;gap:10px}\n.mfc-call{flex-direction:column;gap:1px;padding:9px 12px;line-height:1.2;text-align:center}\n.mfc-call span{white-space:nowrap;font-size:14px}\n.mfc-call small{white-space:nowrap;font-size:13px;font-weight:500;color:var(--muted)}\n.mfc-note{font-size:12px;color:var(--muted);margin-top:10px}\n"; head.appendChild(st);
  HOST.innerHTML="<div class=\"mfc\" id=\"mfc-root\" data-lang=\"en\">\n  <div class=\"mfc-in\">\n    <div class=\"mfc-top\">\n      <div><h2 data-t=\"title\">Our catalog</h2><p class=\"mfc-sub\" data-t=\"sub\">Every piece we can get for you. Find what you love, then come sit in it.</p></div>\n      <a class=\"mfc-promise\" href=\"sms:+14325205590\" data-t=\"promise\">Cry Like a Baby prices. Seen it cheaper? Text us the ad.</a>\n    </div>\n    <div class=\"mfc-search\">\n      <svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.5-3.5\"/></svg>\n      <input id=\"mfc-q\" type=\"search\" autocomplete=\"off\" aria-label=\"Search the catalog\">\n    </div>\n    <div class=\"mfc-pills\" id=\"mfc-pills\" role=\"group\" aria-label=\"Category\"></div>\n    <div class=\"mfc-brands\" id=\"mfc-brands\" role=\"group\" aria-label=\"Shop by brand\" hidden></div>\n    <div class=\"mfc-filters\">\n      <div id=\"mfc-typew\" hidden><label for=\"mfc-type\" data-t=\"type\">Type</label><select id=\"mfc-type\"></select></div>\n      <div id=\"mfc-sizew\" hidden><label for=\"mfc-size\" data-t=\"size\">Size</label><select id=\"mfc-size\"></select></div>\n      <div><label for=\"mfc-brand\" data-t=\"brand\">Brand</label><select id=\"mfc-brand\"></select></div>\n      <div><label for=\"mfc-sort\" data-t=\"sort\">Sort</label><select id=\"mfc-sort\"></select></div>\n    </div>\n    <div class=\"mfc-count\" id=\"mfc-count\" aria-live=\"polite\"></div>\n    <div class=\"mfc-grid\" id=\"mfc-grid\"></div>\n    <div class=\"mfc-more\"><button class=\"mfc-btn mfc-btn-navy\" id=\"mfc-more\" hidden></button></div>\n  </div>\n  <div class=\"mfc-modal\" id=\"mfc-modal\" role=\"dialog\" aria-modal=\"true\" aria-label=\"Product details\">\n    <div class=\"mfc-sheet\" id=\"mfc-sheet\"></div>\n  </div>\n</div>";
})();

(function(){
  /* ===== EDIT PER PAGE ===== */
  var HOST = document.querySelector("[data-mf-catalog]"); if(!HOST) return;
  var DEFAULT_CATEGORY = HOST.getAttribute("data-category")||"";   /* "", living-room, mattresses, bedroom, dining, home-office, home-decor */
  var LANG = HOST.getAttribute("data-lang")||"";               /* "", "en" or "es" ("" = auto from URL) */
  /* ========================= */
  var BASE = window.__MFC_BASE_OVERRIDE || __MFC_BASE;
  var MIRROR = "https://cdn.jsdelivr.net/gh/wyatt-winters/mitchells-catalog@main/";  /* backup CDN, separate company from Vercel */
  var PAGE = 24;
  var STORES = { midland:{name:"Midland",tel:"+14325205590",disp:"(432) 520-5590"}, bigspring:{name:"Big Spring",tel:"+14322678491",disp:"(432) 267-8491"} };

  var root = document.getElementById("mfc-root");
  if (!root || root.getAttribute("data-booted")) return; root.setAttribute("data-booted","1");
  var lang = LANG || ((location.pathname.indexOf("/es")===0 || (document.documentElement.lang||"").indexOf("es")===0) ? "es" : "en");

  var T = {
    en:{title:"Our catalog",sub:"Every piece we can get for you. Find what you love, then come sit in it.",promise:"Cry Like a Baby prices. Seen it cheaper? Text us the ad.",
      search:"Search sofas, Tempur-Pedic, recliners, SKU\u2026",brand:"Brand",sort:"Sort",allBrands:"All brands",featured:"Featured",az:"Name A\u2013Z",
      all:"All",items:function(n){return n.toLocaleString()+" item"+(n===1?"":"s")},showing:function(a,b){return "Showing "+a.toLocaleString()+" of "+b.toLocaleString()},
      more:"Show more",empty:"Nothing matched. Try a different word, or text us a photo and we'll find it.",err:"The catalog didn't load. Check your connection and try again.",retry:"Try again",
      callPrice:"Call or text for today's price",sale:"Sale",askPrice:"Ask for today's price \u2014 we'll beat what you've seen.",
      sku:"SKU",type:"Type",dims:"Dimensions",coll:"Collection",book:"Visit a store to see it",size:"Size",allTypes:"All types",allSizes:"All sizes",textM:"Text Midland",textB:"Text Big Spring",
      note:"Not every piece is on our floor. Text us and we'll check stock at both showrooms or order it for you.",
      sms:function(p,u){return "Hi Mitchell's! Do you have this? "+p.brand+" "+p.name+(p.sku?" (SKU "+p.sku+")":"")+" "+u},express:"Ships fast",close:"Close",call:"Call"},
    es:{title:"Nuestro cat\u00E1logo",sub:"Todo lo que podemos conseguirle. Encuentre lo que le gusta y venga a probarlo.",promise:"Precios Cry Like a Baby. \u00BFLo vio m\u00E1s barato? M\u00E1ndenos el anuncio.",
      search:"Busque sof\u00E1s, Tempur-Pedic, reclinables, SKU\u2026",brand:"Marca",sort:"Ordenar",allBrands:"Todas las marcas",featured:"Destacados",az:"Nombre A\u2013Z",
      all:"Todo",items:function(n){return n.toLocaleString()+" art\u00EDculo"+(n===1?"":"s")},showing:function(a,b){return "Mostrando "+a.toLocaleString()+" de "+b.toLocaleString()},
      more:"Ver m\u00E1s",empty:"No encontramos nada. Pruebe otra palabra o m\u00E1ndenos una foto por texto.",err:"El cat\u00E1logo no carg\u00F3. Revise su conexi\u00F3n e intente de nuevo.",retry:"Intentar de nuevo",
      callPrice:"Llame o mande texto para el precio de hoy",sale:"Oferta",askPrice:"Pregunte por el precio de hoy \u2014 mejoramos lo que haya visto.",
      sku:"SKU",type:"Tipo",dims:"Medidas",coll:"Colecci\u00F3n",book:"Visite una tienda para verlo",size:"Tama\u00F1o",allTypes:"Todos los tipos",allSizes:"Todos los tama\u00F1os",textM:"Texto a Midland",textB:"Texto a Big Spring",
      note:"No todas las piezas est\u00E1n en la tienda. M\u00E1ndenos texto y revisamos ambas tiendas o se lo pedimos.",
      sms:function(p,u){return "\u00A1Hola Mitchell's! \u00BFTienen esto? "+p.brand+" "+p.name+(p.sku?" (SKU "+p.sku+")":"")+" "+u},express:"Env\u00EDo r\u00E1pido",close:"Cerrar",call:"Llamar a"}
  }[lang];

  var CATS = [["","all"],["living-room","Living Room","Sala"],["mattresses","Mattresses","Colchones"],["bedroom","Bedroom","Rec\u00E1mara"],["dining","Dining Room","Comedor"],
    ["home-office","Home Office","Oficina"],["home-decor","Rugs & Decor","Tapetes y decoraci\u00F3n"],["furniture","More Furniture","M\u00E1s muebles"],["appliances","Lighting","Iluminaci\u00F3n"]];

  var $ = function(id){return document.getElementById(id)};
  var qEl=$("mfc-q"), pills=$("mfc-pills"), brandEl=$("mfc-brand"), sortEl=$("mfc-sort"), grid=$("mfc-grid"), countEl=$("mfc-count"), moreBtn=$("mfc-more"), modal=$("mfc-modal"), sheet=$("mfc-sheet"), typeEl=$("mfc-type"), sizeEl=$("mfc-size"), typeW=$("mfc-typew"), sizeW=$("mfc-sizew");
  root.setAttribute("data-lang",lang);
  [].forEach.call(root.querySelectorAll("[data-t]"),function(e){var k=e.getAttribute("data-t"); if(typeof T[k]==="string") e.textContent=T[k];});
  qEl.placeholder=T.search; moreBtn.textContent=T.more;
  sortEl.innerHTML='<option value="featured">'+T.featured+'</option><option value="name">'+T.az+'</option>';

  var params = new URLSearchParams(location.search);
  var state = { c: params.has("c") ? params.get("c") : DEFAULT_CATEGORY, q: params.get("q")||"", brand: params.get("brand")||"", type: params.get("type")||"", size: params.get("size")||"", sort: params.get("sort")||"featured", off:0, total:0, items:[] };
  qEl.value = state.q; sortEl.value = state.sort==="name"?"name":"featured";
  var seq = 0;
  var LOGO_BASE = BASE+"logos/";
  var LOGOS = "furniture-of-america ashley-furniture bassett-furniture crestview-collections uttermost new-classic-furniture elements hooker-furniture best-home-furnishings oriental-weavers flexsteel craftmaster-furniture legacy-classic-furniture magnussen-home legends sunny-designs hf-custom parker-house new-pacific-direct steve-silver-co vaughan-bassett beautyrest tempur-pedic archbold-furniture night-and-day-furniture mayo-furniture stearns-foster homestretch trisha-yearwood pulaski-furniture sealy mega-motion cozzia".split(" ");
  function logoUrl(b){ var s=String(b||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,""); return LOGOS.indexOf(s)>=0 ? LOGO_BASE+s+".webp" : ""; }
  var railEl = $("mfc-brands");
  function renderRail(rows){
    railEl.innerHTML = rows.filter(function(r){return logoUrl(r.brand)}).map(function(r){
      return '<button type="button" class="mfc-blogo" data-b="'+esc(r.brand)+'" aria-pressed="'+(state.brand===r.brand)+'" title="'+esc(r.brand)+'"><img src="'+logoUrl(r.brand)+'" alt="'+esc(r.brand)+'" loading="lazy" decoding="async"></button>'; }).join("");
    railEl.hidden = !railEl.children.length;
  }
  function syncRail(){ [].forEach.call(railEl.children,function(b){ b.setAttribute("aria-pressed",String(b.getAttribute("data-b")===state.brand)); }); }
  railEl.addEventListener("click",function(e){ var b=e.target.closest("[data-b]"); if(!b) return; var v=b.getAttribute("data-b");
    state.brand = state.brand===v ? "" : v; brandEl.value = state.brand; syncRail(); reload(); });

  function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
  /* ---------- static data layer ---------- */
  var V = "", META = null, cache = {};
  function getJSON(path){
    if(cache[path]) return cache[path];
    var q = V?"?v="+V:"";
    var go = function(b){ return fetch(b+"data/"+path+q).then(function(r){ if(!r.ok) throw new Error(r.status); return r.json(); }); };
    var p = go(BASE).catch(function(){ return go(MIRROR); }).catch(function(){ return new Promise(function(r){setTimeout(r,1200)}).then(function(){ return go(BASE); }).catch(function(){ return go(MIRROR); }); });
    cache[path] = p; p.catch(function(){ delete cache[path]; });
    return p;
  }
  function meta(){ if(!META) META = getJSON("meta.json").then(function(m){ V = m.built ? String(Date.parse(m.built)) : ""; return m; }); return META; }
  function catsFor(c, m){ return c ? (m.cats[c]!=null ? [c] : []) : Object.keys(m.cats); }
  function hydrate(r, m){ var im=r[5]; return { id:r[0], name:r[1], brand:m.dict.b[r[2]]||"", type:r[3]<0?null:m.dict.t[r[3]], size:r[4]<0?null:m.dict.s[r[4]],
      images: im ? [im.charAt(0)==="~" ? m.img+im.slice(1) : im] : [], price_regular:r[6], price_sale:r[7],
      flags:(r[8]&1?["ashley-express"]:[]).concat(r[8]&2?["custom"]:[]), sku:r[9], g:r[10], category:m.dict.c[r[11]] }; }
  function loadIdx(c, m){ return Promise.all(catsFor(c,m).map(function(k){ return getJSON("idx/"+k+".json").then(function(rows){ return rows.map(function(r){ return hydrate(r,m); }); }); }))
      .then(function(parts){ var all=[].concat.apply([],parts); if(parts.length>1) all.sort(function(a,b){return a.g-b.g}); return all; }); }
  function loadTxt(c, m){ return Promise.all(catsFor(c,m).map(function(k){ return Promise.all([getJSON("idx/"+k+".json"), getJSON("txt/"+k+".json")]).then(function(x){
      var map={}; x[0].forEach(function(r,i){ map[r[0]]=x[1][i]; }); return map; }); })).then(function(maps){ return Object.assign.apply(null,[{}].concat(maps)); }); }
  function parseQ(q){ var inc=[], exc=[], re=/(-?)"([^"]+)"|(-?)(\S+)/g, mm;
    while((mm=re.exec(q.toLowerCase()))){ var neg=mm[1]||mm[3], term=(mm[2]||mm[4]||"").replace(/^[^a-z0-9]+|[^a-z0-9]+$/g,""); if(!term||term==="or") continue; (neg?exc:inc).push(term); }
    return {inc:inc, exc:exc}; }
  function hit(txt, t){ if(t.indexOf(" ")>=0) return txt.indexOf(t)>=0; var i=txt.indexOf(t); while(i>=0){ if(i===0||txt.charAt(i-1)===" ") return true; i=txt.indexOf(t,i+1); } return false; }
  function query(st){
    return meta().then(function(m){
      var c=st.c, plain = !st.q && !st.brand && !st.type && !st.size && st.sort==="featured";
      if(plain && st.off===0){ /* instant first page from the small head file */
        return getJSON("head/"+(c||"_all")+".json").then(function(rows){ var tot=c?(m.cats[c]||0):m.total;
          return { rows: rows.slice(0,PAGE).map(function(r){ var o=hydrate(r,m); return o; }), total: tot }; }); }
      return loadIdx(c,m).then(function(list){
        list=list.filter(function(p){ return (!st.brand||p.brand===st.brand)&&(!st.type||p.type===st.type)&&(!st.size||p.size===st.size); });
        var qq=(st.q||"").trim();
        var done=function(L){ return { rows:L.slice(st.off, st.off+PAGE), total:L.length }; };
        if(!qq){ if(st.sort==="name") list=list.slice().sort(function(a,b){return a.name<b.name?-1:a.name>b.name?1:a.g-b.g}); return done(list); }
        return loadTxt(c,m).then(function(txt){
          var P=parseQ(qq), ql=qq.toLowerCase();
          var L=list.filter(function(p){ if(p.sku && p.sku.toLowerCase()===ql) return true; var t=txt[p.id]||""; if(!P.inc.length) return false;
            for(var i=0;i<P.inc.length;i++) if(!hit(t,P.inc[i])) return false; for(var j=0;j<P.exc.length;j++) if(hit(t,P.exc[j])) return false; return true; });
          L.forEach(function(p){ p._s=(p.sku&&p.sku.toLowerCase()===ql?2:0)+(p.name.toLowerCase().indexOf(ql)>=0?1:0); });
          L.sort(st.sort==="name" ? function(a,b){return a.name<b.name?-1:a.name>b.name?1:a.g-b.g} : function(a,b){return (b._s-a._s)||(a.g-b.g)});
          return done(L); });
      });
    });
  }
  function shardFor(id){ return getJSON("p/"+String(id).slice(0,2)+".json").then(function(s){ return s[id]||null; }); }
  function syncUrl(push, item){
    var p = new URLSearchParams(location.search);
    ["c","q","brand","type","size","sort","item"].forEach(function(k){p.delete(k)});
    if(state.c) p.set("c",state.c); if(state.q) p.set("q",state.q); if(state.brand) p.set("brand",state.brand); if(state.type) p.set("type",state.type); if(state.size) p.set("size",state.size);
    if(state.sort!=="featured") p.set("sort",state.sort); if(item) p.set("item",item);
    var u = location.pathname + (p.toString()?"?"+p.toString():"");
    try{ (push?history.pushState:history.replaceState).call(history,{mfc:1,item:item||null},"",u);}catch(e){}
  }
  function catLabel(c){ return lang==="es"?c[2]:c[1]; }
  function renderPills(){
    pills.innerHTML = CATS.map(function(c){ var lbl = c[0]===""?T.all:catLabel(c);
      return '<button type="button" class="mfc-pill" data-c="'+c[0]+'" aria-pressed="'+(state.c===c[0])+'">'+esc(lbl)+'</button>'; }).join("");
  }
  pills.addEventListener("click",function(e){ var b=e.target.closest("[data-c]"); if(!b) return; state.c=b.getAttribute("data-c"); state.brand=""; state.type=""; state.size=""; renderPills(); loadBrands(); loadSub(); reload(); });

  function loadBrands(){
    var cur = state.brand;
    brandEl.innerHTML='<option value="">'+T.allBrands+'</option>';
    meta().then(function(m){ var rows=(m.facets.brands[state.c]||[]).map(function(x){return {brand:x[0],n:x[1]}});
      brandEl.innerHTML='<option value="">'+T.allBrands+'</option>'+rows.map(function(r){return '<option value="'+esc(r.brand)+'">'+esc(r.brand)+' ('+Number(r.n).toLocaleString()+')</option>'}).join("");
      brandEl.value = cur; if(brandEl.value!==cur){ state.brand=""; }
      renderRail(rows);
    }).catch(function(){});
  }
  brandEl.addEventListener("change",function(){ state.brand=brandEl.value; syncRail(); loadSub(); reload(); });
  typeEl.addEventListener("change",function(){ state.type=typeEl.value; reload(); });
  sizeEl.addEventListener("change",function(){ state.size=sizeEl.value; reload(); });
  var TYPE_LBL={"Beds / Headboards / Footboards / Canopy Frames / Rails":["Beds & headboards","Camas y cabeceras"],"Bedroom Groupsets":["Bedroom sets","Juegos de recámara"],"Armoires / Dressers / Cabinets":["Dressers & armoires","Cómodas y armarios"],"Nightstands":["Nightstands","Burós"],"Chests":["Chests","Chifoneros"],"Vanity Tables / Mirrors":["Vanities & mirrors","Tocadores y espejos"],"Benches":["Benches","Bancas"],"Bed Linens":["Bed linens","Ropa de cama"],"Bedroom Chairs":["Bedroom chairs","Sillas de recámara"],"Desks":["Desks","Escritorios"],"Bookcases":["Bookcases","Libreros"],"Hutches":["Hutches","Vitrinas"],"Pillows":["Pillows","Almohadas"],"Mattress Protectors":["Mattress protectors","Protectores de colchón"],"Mattress Encasements":["Mattress encasements","Fundas de colchón"],"Toppers And Pads":["Toppers & pads","Cubrecolchones"],"Bedding Accessories":["Bedding accessories","Accesorios de cama"],"Extensions":["Bed extensions","Extensiones de cama"],"Tight Top":["Tight top mattresses","Colchones tight top"],"Pillow Top":["Pillow top mattresses","Colchones pillow top"],"Euro Top":["Euro top mattresses","Colchones euro top"],"Mattress Foundations":["Foundations & box springs","Bases y box springs"],"Adjustable Bed Frames":["Adjustable bases","Bases ajustables"],"Mattresses":["Other mattresses","Otros colchones"]};
  var SIZE_ORDER=["Twin","Twin XL","Full","Queen","King","Split King","Cal King","Split Cal King"];
  var SIZE_ES={"Twin":"Individual (Twin)","Twin XL":"Individual XL (Twin XL)","Full":"Matrimonial (Full)","Queen":"Queen","King":"King","Split King":"King dividida","Cal King":"California King","Split Cal King":"California King dividida"};
  var TYPE_CAT={
    "living-room":{"Sofas":["Sofas","Sofás"],"Loveseats":["Loveseats","Loveseats"],"Sectionals":["Sectionals","Seccionales"],"Chairs":["Accent chairs","Sillones"],"Recliners":["Recliners","Reclinables"],"Ottomans":["Ottomans","Otomanas"],"Tables":["Coffee & end tables","Mesas de centro y laterales"],"TV Stand / Table":["TV stands","Muebles para TV"],"Cabinets / Consoles":["Consoles & cabinets","Consolas y gabinetes"],"Living Room Groupsets":["Living room sets","Juegos de sala"],"Sleepers":["Sleeper sofas","Sofá camas"],"Benches":["Benches","Bancas"],"Bookcases":["Bookcases","Libreros"],"Chests":["Accent chests","Cofres"],"Wedges":["Sectional wedges","Esquineros"],"Lamps":["Lamps","Lámparas"]},
    "dining":{"Tables":["Dining tables","Mesas de comedor"],"Chairs":["Dining chairs","Sillas de comedor"],"Dining Room Groupsets":["Dining sets","Juegos de comedor"],"Bar Stools":["Bar stools","Bancos de bar"],"Servers / Buffets / Sideboards":["Servers & buffets","Aparadores y bufeteras"],"Benches":["Dining benches","Bancas de comedor"],"Mirrors":["Mirrors","Espejos"],"Cabinets":["Cabinets & curios","Gabinetes y vitrinas"],"Hutches":["China hutches","Vitrinas"],"Chests":["Chests","Cofres"]},
    "home-office":{"Desks":["Desks","Escritorios"],"Chairs":["Office chairs","Sillas de oficina"],"Bookcases / Curios / Cupboards / Armoires":["Bookshelves & cabinets","Libreros y gabinetes"],"Cabinets / Chests":["File cabinets & chests","Archiveros y cofres"],"Home Office Groupsets":["Office sets","Juegos de oficina"],"Hutches":["Hutches","Repisas para escritorio"],"Tables":["Tables","Mesas"],"Other Home Office Furniture":["Other office furniture","Otros muebles de oficina"]},
    "appliances":{"Ceiling Lights":["Ceiling lights","Lámparas de techo"],"Wall Lights":["Wall lights","Lámparas de pared"],"Heater":["Heaters","Calentadores"]},
    "home-decor":{"Other Home Accents":["Home accents","Accesorios decorativos"],"Rugs":["Rugs","Tapetes"],"Lamps":["Lamps","Lámparas"],"Pillows":["Throw pillows","Cojines"],"Clocks":["Clocks","Relojes"],"Throws":["Throws","Mantas"]},
    "furniture":{"Patio Furniture":["Patio furniture","Muebles de patio"],"Miscellaneous Furniture":["Accent furniture","Muebles decorativos"],"All Media Consoles And Wall Units":["Media consoles & wall units","Centros de entretenimiento"],"Other Outdoor Products":["Outdoor accessories","Accesorios de exterior"],"Vanity":["Vanities","Tocadores"],"Mirror":["Mirrors","Espejos"],"Home Theatre Seating":["Home theater seating","Asientos de cine en casa"]}
  };
  function typeLabel(v,cat){ var c=TYPE_CAT[cat||state.c], m=(c&&c[v])||TYPE_LBL[v]; return m ? m[lang==="es"?1:0] : String(v||"").replace(/ \/ /g,", "); }
  function sizeLabel(v){ return lang==="es" ? (SIZE_ES[v]||v) : v; }
  var subSeq=0;
  function loadSub(){
    var my=++subSeq;
    if(!state.c){ typeW.hidden=true; sizeW.hidden=true; return; }
    meta().then(function(m){ var f=((m.facets.sub[state.c]||{})[state.brand||""])||{t:[],s:[]};
      var rows=f.t.map(function(x){return {kind:"type",value:x[0],n:x[1]}}).concat(f.s.map(function(x){return {kind:"size",value:x[0],n:x[1]}}));
      if(my!==subSeq) return;
      var types=rows.filter(function(r){return r.kind==="type" && r.value!=="Other"}).sort(function(a,b){return b.n-a.n});
      var sizes=rows.filter(function(r){return r.kind==="size"}).sort(function(a,b){return SIZE_ORDER.indexOf(a.value)-SIZE_ORDER.indexOf(b.value)});
      typeEl.innerHTML='<option value="">'+T.allTypes+'</option>'+types.map(function(r){return '<option value="'+esc(r.value)+'">'+esc(typeLabel(r.value))+' ('+Number(r.n).toLocaleString()+')</option>'}).join("");
      sizeEl.innerHTML='<option value="">'+T.allSizes+'</option>'+sizes.map(function(r){return '<option value="'+esc(r.value)+'">'+esc(sizeLabel(r.value))+' ('+Number(r.n).toLocaleString()+')</option>'}).join("");
      typeEl.value=state.type; sizeEl.value=state.size;
      typeW.hidden = types.length<2; sizeW.hidden = !sizes.length;
    }).catch(function(){ typeW.hidden=true; sizeW.hidden=true; });
  }
  sortEl.addEventListener("change",function(){ state.sort=sortEl.value; reload(); });
  var tmr; qEl.addEventListener("input",function(){ clearTimeout(tmr); tmr=setTimeout(function(){ state.q=qEl.value.trim(); reload(); },320); });
  qEl.addEventListener("keydown",function(e){ if(e.key==="Enter"){ clearTimeout(tmr); state.q=qEl.value.trim(); reload(); qEl.blur(); }});

  function priceHtml(p){
    var s = p.price_sale!=null ? Number(p.price_sale) : null, r = p.price_regular!=null ? Number(p.price_regular) : null;
    if(s!=null) return (r!=null && r>s ? '<s style="color:#8a94a3;font-weight:500">$'+r.toLocaleString()+'</s> ' : '')+'$'+s.toLocaleString();
    if(r!=null) return '$'+r.toLocaleString();
    return T.callPrice;
  }
  function card(p){
    var img = p.images && p.images[0];
    var tag = (p.flags||[]).indexOf("ashley-express")>=0 ? '<span class="mfc-tag">'+T.express+'</span>' : (p.price_sale!=null?'<span class="mfc-tag">'+T.sale+'</span>':'');
    return '<button type="button" class="mfc-card" data-id="'+esc(p.id)+'"><div class="mfc-img">'+tag+
      (img?'<img loading="lazy" decoding="async" src="'+esc(img)+'" alt="'+esc(p.name)+'" referrerpolicy="no-referrer">':'<span class="mfc-ph">'+esc(p.type||"Mitchell's")+'</span>')+
      '</div><div class="mfc-body"><span class="mfc-brand">'+esc(p.brand)+'</span><span class="mfc-name">'+esc(p.name)+'</span><span class="mfc-type">'+esc(p.type?typeLabel(p.type,p.category):"")+'</span><span class="mfc-price">'+priceHtml(p)+'</span></div></button>';
  }
  root.addEventListener("error",function(e){ var t=e.target; if(t.tagName==="IMG" && t.src.indexOf(BASE+"logos/")===0){ t.src=MIRROR+t.src.slice(BASE.length); } },true);
  grid.addEventListener("error",function(e){ var t=e.target; if(t.tagName==="IMG" && !t.dataset.f){ t.dataset.f=1; var ph=document.createElement("span"); ph.className="mfc-ph"; ph.textContent="Mitchell's"; t.replaceWith(ph);} },true);
  grid.addEventListener("click",function(e){ var c=e.target.closest(".mfc-card"); if(!c) return; var id=c.getAttribute("data-id"); var p=state.items.filter(function(x){return x.id===id})[0]; openItem(id,p,true); });

  function skeleton(n){ var h=""; for(var i=0;i<n;i++) h+='<div class="mfc-skel"></div>'; return h; }
  function reload(){ state.off=0; state.items=[]; syncUrl(false); fetchPage(true); }
  function fetchPage(fresh){
    var my = ++seq;
    if(fresh){ grid.innerHTML = skeleton(8); countEl.textContent=""; moreBtn.hidden=true; }
    moreBtn.disabled = true;
    query(state).then(function(res){
      if(my!==seq) return; var rows=res.rows;
      state.total = res.total;
      state.items = state.items.concat(rows); state.off += rows.length;
      if(fresh) grid.innerHTML="";
      if(!state.items.length){ grid.innerHTML='<div class="mfc-empty" style="grid-column:1/-1">'+T.empty+'</div>'; countEl.textContent=T.items(0); return; }
      grid.insertAdjacentHTML("beforeend", rows.map(card).join(""));
      countEl.textContent = state.items.length < state.total ? T.showing(state.items.length,state.total) : T.items(state.total);
      moreBtn.hidden = state.items.length >= state.total; moreBtn.disabled=false;
    }).catch(function(){
      if(my!==seq) return;
      if(fresh) grid.innerHTML='<div class="mfc-err" style="grid-column:1/-1">'+T.err+'<br><br><button type="button" class="mfc-btn mfc-btn-navy" id="mfc-retry">'+T.retry+'</button></div>';
      var r=$("mfc-retry"); if(r) r.onclick=function(){fetchPage(true)};
      moreBtn.disabled=false;
    });
  }
  moreBtn.addEventListener("click",function(){ fetchPage(false); });

  /* ---------- detail ---------- */
  var lastFocus=null;
  function fmtIn(v){ if(v==null) return null; var n=Number(v); return (Math.round(n*10)/10)+'"'; }
  function openItem(id, p, push){
    lastFocus=document.activeElement;
    modal.setAttribute("data-open","true"); document.documentElement.style.overflow="hidden";
    if(push) syncUrl(true,id);
    if(p) renderDetail(p); else sheet.innerHTML='<div style="padding:40px;text-align:center" class="mfc-count">\u2026</div>';
    shardFor(id).then(function(full){ if(modal.getAttribute("data-open")!=="true") return; if(full) renderDetail(full); else if(!p) closeItem(); }).catch(function(){ if(!p) closeItem(); });
  }
  function renderDetail(p){
    var imgs=(p.images||[]).filter(Boolean), url=location.origin+location.pathname+"?item="+encodeURIComponent(p.id);
    var dims=[["W",fmtIn(p.width_in)],["D",fmtIn(p.depth_in)],["H",fmtIn(p.height_in)]].filter(function(d){return d[1]}).map(function(d){return d[0]+" "+d[1]}).join(" \u00D7 ");
    var specs=[[T.sku,p.sku],[T.type,p.type],[T.coll,p.collection],[T.dims,dims]].filter(function(s){return s[1]});
    var feats=(p.features||[]).filter(Boolean);
    var sms=function(s){return "sms:"+STORES[s].tel+"?&body="+encodeURIComponent(T.sms(p,url))};
    var bookUrl=lang==="es"?"/es-tiendas":"/stores";
    sheet.innerHTML='<button type="button" class="mfc-x" id="mfc-x" aria-label="'+T.close+'">&times;</button><div class="mfc-dgrid"><div>'+
      '<div class="mfc-main" id="mfc-main">'+(imgs[0]?'<img src="'+esc(imgs[0])+'" alt="'+esc(p.name)+'" referrerpolicy="no-referrer">':'<span class="mfc-ph">'+esc(p.type||"")+'</span>')+'</div>'+
      (imgs.length>1?'<div class="mfc-thumbs" id="mfc-thumbs">'+imgs.map(function(u,i){return '<button type="button" data-i="'+i+'" aria-current="'+(i===0)+'"><img loading="lazy" src="'+esc(u)+'" alt="" referrerpolicy="no-referrer"></button>'}).join("")+'</div>':'')+
      '</div><div>'+(logoUrl(p.brand)?'<img class="mfc-dlogo" src="'+logoUrl(p.brand)+'" alt="'+esc(p.brand)+'">':'<span class="mfc-brand">'+esc(p.brand)+'</span>')+'<h3 class="mfc-dname">'+esc(p.name)+'</h3>'+
      '<div class="mfc-pricebox"><b>'+priceHtml(p)+'</b><div style="margin-top:4px;color:var(--muted)">'+T.askPrice+'</div></div>'+
      (p.description?'<div class="mfc-desc">'+esc(p.description)+'</div>':'')+
      (specs.length?'<dl class="mfc-specs">'+specs.map(function(s){return '<dt>'+s[0]+'</dt><dd>'+esc(s[1])+'</dd>'}).join("")+'</dl>':'')+
      (feats.length?'<ul style="margin:0 0 8px 18px;padding:0;font-size:14px;color:#2b3645">'+feats.map(function(f){return '<li>'+esc(f)+'</li>'}).join("")+'</ul>':'')+
      '<div class="mfc-ctas"><a class="mfc-btn mfc-btn-gold" href="'+bookUrl+'">'+T.book+'</a><div class="row">'+
      '<a class="mfc-btn mfc-btn-navy" href="'+sms("midland")+'">'+T.textM+'</a><a class="mfc-btn mfc-btn-navy" href="'+sms("bigspring")+'">'+T.textB+'</a></div>'+
      '<div class="row"><a class="mfc-btn mfc-btn-line mfc-call" href="tel:'+STORES.midland.tel+'"><span>'+T.call+' Midland</span><small>'+STORES.midland.disp+'</small></a><a class="mfc-btn mfc-btn-line mfc-call" href="tel:'+STORES.bigspring.tel+'"><span>'+T.call+' Big Spring</span><small>'+STORES.bigspring.disp+'</small></a></div></div>'+
      '<p class="mfc-note">'+T.note+'</p></div></div>';
    $("mfc-x").onclick=function(){ history.state&&history.state.item ? history.back() : closeItem(); };
    var th=$("mfc-thumbs"); if(th) th.onclick=function(e){ var b=e.target.closest("[data-i]"); if(!b) return; var i=+b.getAttribute("data-i");
      $("mfc-main").innerHTML='<img src="'+esc(imgs[i])+'" alt="'+esc(p.name)+'" referrerpolicy="no-referrer">';
      [].forEach.call(th.children,function(c,j){c.setAttribute("aria-current",String(j===i))}); };
    sheet.scrollTop=0; $("mfc-x").focus();
  }
  function closeItem(){ modal.setAttribute("data-open","false"); document.documentElement.style.overflow=""; if(new URLSearchParams(location.search).get("item")) syncUrl(false); if(lastFocus&&lastFocus.focus) lastFocus.focus(); }
  modal.addEventListener("click",function(e){ if(e.target===modal) { history.state&&history.state.item ? history.back() : closeItem(); } });
  document.addEventListener("keydown",function(e){ if(e.key==="Escape" && modal.getAttribute("data-open")==="true"){ history.state&&history.state.item ? history.back() : closeItem(); }});
  window.addEventListener("popstate",function(){ var it=new URLSearchParams(location.search).get("item");
    if(it) openItem(it, state.items.filter(function(x){return x.id===it})[0], false); else if(modal.getAttribute("data-open")==="true") closeItem(); });

  /* keep site nav links (?c=\u2026) working without a full reload */
  document.addEventListener("click",function(e){ var a=e.target.closest&&e.target.closest("a[href*='/catalog']"); if(!a||root.contains(a)) return;
    try{ var u=new URL(a.href,location.href); if(u.origin!==location.origin||u.pathname!==location.pathname) return; e.preventDefault();
      state.c=u.searchParams.get("c")||""; state.q=u.searchParams.get("q")||""; qEl.value=state.q; state.brand=u.searchParams.get("brand")||""; state.type=u.searchParams.get("type")||""; state.size=u.searchParams.get("size")||""; renderPills(); loadBrands(); loadSub(); reload(); root.scrollIntoView({behavior:"smooth"}); }catch(_){} });

  renderPills(); loadBrands(); loadSub(); fetchPage(true);
  if(params.get("item")) openItem(params.get("item"), null, false);
})();
