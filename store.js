/* WhatsApp auto messages (per language) */
Object.assign(T.ku,{waHi:'سڵاو، دەمەوێت ئۆردەر بکەم یان زانیاری زیاترم دەوێت.',waAsk:'سڵاو، زانیاری زیاترم دەربارەی ئەم بەرهەمە دەوێت:',waAskBtn:'پرسیار دەربارەی ئەم بەرهەمە'});
Object.assign(T.en,{waHi:'Hello, I would like to place an order or get more information.',waAsk:'Hello, I would like more information about this product:',waAskBtn:'Ask about this product'});
Object.assign(T.ar,{waHi:'مرحبا، أريد تقديم طلب أو الحصول على مزيد من المعلومات.',waAsk:'مرحبا، أريد معلومات أكثر عن هذا المنتج:',waAskBtn:'اسأل عن هذا المنتج'});

Object.assign(T.ku,{waCat:'جۆر',waPrice:'نرخ',qualT:'جۆرێتی و ئاسوودەیی',q1:'قوماشێکی نەرم و ئاسوودە بۆ بەکارهێنانی ڕۆژانە و وەرزش',q2:'دروومانێکی قایم و بەهێز بۆ بەکارهێنانی درێژخایەن',q3:'دیزاینێکی مۆدێرن و وەرزشی کە لەگەڵ هەموو جلێک دەگونجێت',q4:'لە قیاس و ڕەنگی جیاواز بۆ هەموو خێزانەکە'});
Object.assign(T.en,{waCat:'Category',waPrice:'Price',qualT:'Quality & comfort',q1:'Soft, comfortable fabric for everyday wear and sport',q2:'Strong stitching built for long-lasting use',q3:'Modern sporty design that goes with everything',q4:'Different sizes and colors for the whole family'});
Object.assign(T.ar,{waCat:'الفئة',waPrice:'السعر',qualT:'الجودة والراحة',q1:'قماش ناعم ومريح للاستخدام اليومي والرياضة',q2:'خياطة قوية تدوم طويلاً',q3:'تصميم رياضي عصري يناسب كل الإطلالات',q4:'مقاسات وألوان متنوعة لكل العائلة'});
Object.assign(T.ku,{soldOut:'نەماوە',soldMsg:'ئەم بەرهەمە لە ئێستادا نەماوە',maxQ:'زۆرترین بڕی بەردەستت هەڵبژاردووە'});
Object.assign(T.en,{soldOut:'Out of stock',soldMsg:'This product is currently out of stock',maxQ:'You have chosen the maximum available amount'});
Object.assign(T.ar,{soldOut:'نفذت الكمية',soldMsg:'هذا المنتج غير متوفر حالياً',maxQ:'لقد اخترت أقصى كمية متاحة'});
Object.assign(T.ku,{back:'گەڕانەوە'});Object.assign(T.en,{back:'Back'});Object.assign(T.ar,{back:'رجوع'});
Object.assign(T.ku,{google:'چوونەژوورەوە بە Google (Gmail)',or:'یان',askPrice:'نرخ بپرسە',askPriceMsg:'بۆ زانینی نرخ، پەیوەندیمان پێوە بکە لە واتساپ',disc:'بریکاری باوەڕپێکراوی Nike لە کوردستان — کۆمپانیای Iraq Sports and Fashion'});
Object.assign(T.en,{google:'Continue with Google (Gmail)',or:'or',askPrice:'Ask for price',askPriceMsg:'Contact us on WhatsApp to know the price',disc:'Trusted Nike agent in Kurdistan — Iraq Sports and Fashion Company'});
Object.assign(T.ar,{google:'المتابعة عبر Google (Gmail)',or:'أو',askPrice:'اسأل عن السعر',askPriceMsg:'تواصل معنا عبر واتساب لمعرفة السعر',disc:'الوكيل الموثوق لشركة Nike في كوردستان — شركة Iraq Sports and Fashion'});
const GSVG='<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.9 2.4 30.4 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.8 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>';

/* store.js - the customer page */
document.documentElement.classList.add('js');
if(!location.hash){if('scrollRestoration' in history)history.scrollRestoration='manual';window.scrollTo(0,0)}
const $=id=>document.getElementById(id);
let P=[],S={...DEF},cat='all',cart=store.get('nfm2_cart',[]),favs=store.get('nfm_favs',[]),cur=null,sel={size:'',size2:'',part:'both',color:'',color2:'',focus:'shared',qty:1,i:0},U=null,myC=[],myO=[],selC='',oNote='',acctMode='in';
let sub='all',gen='all',discPct='all',loaded=false;

const epi=p=>effPriceInfo(p,S);
const ePrice=p=>epi(p).price;
const eOld=p=>epi(p).old;
const pct=p=>epi(p).pct;
const isNew=p=>(p.ts||0)>1e12&&Date.now()-p.ts<14*864e5;
const dots=(p)=>(p.colors||[]).map(c=>`<span class="dot" style="background:${cbg(c)}" title="${esc(cname(c))}"></span>`).join('');
const stockOf=p=>(p.qty===undefined||p.qty===null||p.qty==='')?Infinity:Math.max(0,+p.qty||0);
const soldOut=p=>hasParts(p)?(partSold(p,'p0')&&partSold(p,'p1')):stockOf(p)<=0;
const hasPrice=p=>hasParts(p)?(partPriceInfo(p,S,'p0').price>0||partPriceInfo(p,S,'p1').price>0||partPriceInfo(p,S,'both').price>0):ePrice(p)>0;

const ph=p=>`<div class="ph" style="${p.img?`background-image:url(${p.img})`:''}">${p.img?'':'<span class="lg"></span>'}${pct(p)?`<em class="badge">-${pct(p)}%</em>`:''}${isNew(p)?`<em class="badge new">${t('new')}</em>`:''}<span class="favbtn ${favs.includes(p.id)?'on':''}" data-fav="${esc(p.id)}" role="button" aria-label="favorite">♥</span>${soldOut(p)?`<em class="soldtag">${t('soldOut')}</em>`:''}</div>`;

const PH={};
async function loadPh(p){if(PH[p.id])return PH[p.id];let m={};try{m=await DB.photos(p.id)}catch(e){}PH[p.id]=m;return m}
const vOf=(p,c,idx)=>{const vs=idx===0||idx===1?pVars(p,idx):(p.variants||[]);return c?vs.find(v=>v.color===c):null};
const vqty=(p,c,idx)=>{const v=vOf(p,c,idx);return v&&v.qty!=null&&v.qty!==''?Math.max(0,+v.qty):Infinity};
const sqtyOf=(p,color,sz,idx)=>{const v=vOf(p,color,idx);if(v&&v.szq&&sz&&v.szq[sz]!==undefined&&v.szq[sz]!==null&&v.szq[sz]!=='')return Math.max(0,+v.szq[sz]);return Infinity};
const sizeSold=(p,color,sz,idx)=>{if(color)return sqtyOf(p,color,sz,idx)<=0;const vs=(idx===0||idx===1?pVars(p,idx):(p.variants||[])).filter(v=>v.color);return vs.length?vs.every(v=>sqtyOf(p,v.color,sz,idx)<=0):false};
const capQ=(p,color,sz,mode,color2,sz2)=>{
  if(hasParts(p)){
    const q0=Math.min(partQty(p,0),vqty(p,color,0),sqtyOf(p,color,sz,0));
    const q1=Math.min(partQty(p,1),vqty(p,color2,1),sqtyOf(p,color2,sz2,1));
    const bq=mode==='p0'?q0:(mode==='p1'?q1:Math.min(q0,q1));
    return Math.min(50,bq);
  }
  return Math.min(50,stockOf(p),vqty(p,color),sqtyOf(p,color,sz));
};

function gimgs(p,x){
  const ph=PH[p.id]||{};
  if(!hasParts(p)){
    const color=typeof x==='string'?x:(x&&x.color||''),vs=p.variants||[],v=vOf(p,color);
    if(v&&ph[v.vid]&&ph[v.vid].length)return ph[v.vid];
    if(ph.shared&&ph.shared.length)return ph.shared;
    if(!color){const f=vs.find(vv=>ph[vv.vid]&&ph[vv.vid].length);if(f)return ph[f.vid]}
    if(p.imgs&&p.imgs.length)return p.imgs;
    return p.img?[p.img]:[];
  }
  const st=x||sel,imS=ph.shared||[];
  const v0=vOf(p,st.color,0),v1=vOf(p,st.color2,1);
  const im0=(v0&&ph[v0.vid]&&ph[v0.vid].length)?ph[v0.vid]:[];
  const im1=(v1&&ph[v1.vid]&&ph[v1.vid].length)?ph[v1.vid]:[];
  const allOf=idx=>pVars(p,idx).reduce((a,vv)=>a.concat(ph[vv.vid]||[]),[]);
  let out=[];
  if(st.part==='p0')out=im0.length?im0:[...imS,...allOf(0)];
  else if(st.part==='p1')out=im1.length?im1:[...imS,...allOf(1)];
  else{
    if(st.focus==='p0'&&im0.length)out=[...im0,...im1,...imS];
    else if(st.focus==='p1'&&im1.length)out=[...im1,...im0,...imS];
    else out=[...imS,...im0,...im1];
    if(!out.length)out=[...allOf(0),...allOf(1)];
  }
  out=[...new Set(out.filter(Boolean))];
  return out.length?out:(p.img?[p.img]:[]);
}

const TYPES_G=['training','running','football','basketball','tennis','sportswear','casual','swimming'],TYPES_S=['running','training','casual','lifestyle','basketball','tennis','football'],GENS=['men','women','kids'];
const skel=n=>Array.from({length:n},()=>'<div class="card sk"><div class="ph"></div><div class="info"><i></i><i></i></div></div>').join('');
const ptypes=p=>p.types||[];
const pgens=p=>GENS.filter(g=>pcats(p).includes(g));
const gk=p=>{const g=pgens(p);return g.length===1?g[0]:(g.length>1?'uni':'')};
const pcats=p=>(p.cats&&p.cats.length?p.cats:[p.cat]).filter(Boolean);
const prodLink=p=>location.href.split('#')[0].split('?')[0]+'?p='+encodeURIComponent(p.id);

function askMsg(p,x){const isS=hasParts(p),inf=isS?partPriceInfo(p,S,(x&&x.part)||'both'):epi(p),pr=inf.price;
  const pLbl=isS?(x&&x.part==='p0'?pnamePart(p.parts[0]):(x&&x.part==='p1'?pnamePart(p.parts[1]):t('buyBoth'))):'';
  const L=[t('waAsk'),'🛍 '+pname(p)+(pLbl?' ('+pLbl+')':''),pcats(p).length?'📂 '+t('waCat')+': '+pcats(p).map(c=>t(c)).join(lang==='en'?', ':'، '):'',pr>0?'💲 '+t('waPrice')+': '+fmt(pr)+(inf.pct?` (-${inf.pct}%)`:''):''];
  if(!isS){if(x&&x.size)L.push('📏 '+t('size')+': '+x.size);if(x&&x.color)L.push('🎨 '+t('color')+': '+cname(x.color))}
  else if(x){
    if(x.part==='p0'){if(x.color)L.push('🎨 '+t('color')+': '+cname(x.color));if(x.size)L.push('📏 '+t('size')+': '+x.size)}
    else if(x.part==='p1'){if(x.color2)L.push('🎨 '+t('color')+': '+cname(x.color2));if(x.size2)L.push('📏 '+t('size')+': '+x.size2)}
    else{
      if(x.color||x.size)L.push('👕 '+pnamePart(p.parts[0])+': '+[x.color?cname(x.color):'',x.size].filter(Boolean).join(' · '));
      if(x.color2||x.size2)L.push('👖 '+pnamePart(p.parts[1])+': '+[x.color2?cname(x.color2):'',x.size2].filter(Boolean).join(' · '));
    }
  }
  L.push('🔗 '+prodLink(p));return L.filter(Boolean).join('\n')}

function applyTheme(){
  const th=S.theme||'';document.body.dataset.theme=th;
  let fx=$('fx');
  if(!th){if(fx)fx.remove();return}
  if(!fx){fx=document.createElement('div');fx.id='fx';document.body.appendChild(fx)}
  if(fx.dataset.t!==th){fx.dataset.t=th;
    const ch=th==='xmas'?'❄':(th==='bf'?'%':'✦');
    fx.innerHTML=Array.from({length:18},(_,i)=>{
      const dot=th==='xmas'&&i%3===0,sz=dot?(6+(i%3)*3):(11+(i%4)*4);
      return`<span class="${dot?'snowdot':''}" style="left:${(i*5.6)%100}%;${dot?`width:${sz}px;height:${sz}px;`:`font-size:${sz}px;`}opacity:${(.4+(i%4)*.12).toFixed(2)};animation-duration:${(8+(i%5)*2).toFixed(1)}s;animation-delay:${-(i*1.1).toFixed(1)}s">${dot?'':ch}</span>`;
    }).join('');
  }
}

function render(){
  applyTheme();
  const annEl=document.querySelector('.announce'),gs=S.globalSale||{};
  if(annEl)annEl.textContent=(gs.active&&gs.pct>0)?(gs.title||t('upTo').replace('{n}',gs.pct)):t('ann');
  $('fAddr').textContent=S.addr;$('fAddr2').textContent=S.addr+(S.phone?' · '+S.phone:'');$('fHours').textContent=S.hours;
  const wa='https://wa.me/'+S.wa;
  $('mapL').href=S.map||'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(S.addr);
  $('callL').href=S.phone?'tel:'+S.phone:wa;
  [['igL',S.ig],['fbL',S.fb]].forEach(([i,u])=>{$(i).href=u||'#';$(i).style.display=u?'':'none'});
  document.querySelectorAll('.waL').forEach(a=>a.href=wa+'?text='+encodeURIComponent(t('waHi')));
  const CI={...DEFIMG};Object.entries(S.catImg||{}).forEach(([k,v])=>{if(v)CI[k]=v});
  $('tiles').innerHTML=CATS.map(c=>{const im=CI[c],n=P.filter(p=>pcats(p).includes(c)).length;return`<button class="cat" data-c="${c}" data-go="1"><span class="circ" ${im?`style="background-image:url(${im})"`:''}>${im?'':'<span class="lg"></span>'}</span><b>${t(c)}</b><small>${n} ${t('items')}</small></button>`}).join('');
  const hi=$('heroImg');if(hi){hi.style.backgroundImage=CI.hero?`url(${CI.hero})`:'';hi.classList.toggle('has',!!CI.hero)}
  const mp=Math.max(0,...P.map(pct)),pp=$('promoPct');if(pp)pp.textContent=mp?t('upTo').replace('{n}',mp):t('sale');
  [['promo1',CI.p1],['promo2',CI.p2]].forEach(([id,im])=>{const e=$(id);if(e)e.style.backgroundImage=im?`linear-gradient(#0007,#0007),url(${im})`:''});
  const saleN=P.filter(p=>pct(p)>0).length;
  $('chips').innerHTML=['all',...CATS,'sale','new','fav'].map(c=>`<button class="chip ${c===cat?'on':''}" data-c="${c}">${c==='fav'?'♥ '+t('favs'):t(c)}${c==='sale'&&saleN?` <i>${saleN}</i>`:''}${c==='fav'&&favs.length?` <i>${favs.length}</i>`:''}</button>`).join('');

  const q=$('q').value.trim().toLowerCase(),qm=q.match(/^(\d{1,2})\s*%$/),qPct=qm?+qm[1]:0;
  const isG=GENS.includes(cat),gsel=isG?'all':gen;
  const base=P.filter(p=>{
    const pPct=pct(p);
    const catOk=cat==='all'||pcats(p).includes(cat)||(cat==='sale'&&pPct>0)||(cat==='new'&&isNew(p))||(cat==='fav'&&favs.includes(p.id));
    const discOk=discPct==='all'||pPct===+discPct;
    const qOk=!q||(qPct>0?pPct===qPct:Object.values(p.n||{}).join(' ').toLowerCase().includes(q));
    return catOk&&discOk&&qOk;
  });
  const byGen=base.filter(p=>gsel==='all'||pgens(p).includes(gsel)),list=byGen.filter(p=>sub==='all'||ptypes(p).includes(sub));
  if(cat==='all')list.sort((x,y)=>(y.ts||0)-(x.ts||0));

  const tl=isG?TYPES_G:(cat==='shoes'?TYPES_S:null),allPcts=[...new Set(P.map(pct).filter(x=>x>0))].sort((a,b)=>a-b);
  let sb='';
  if(!isG)sb+=`<div class="subrow"><b>${t('genBy')}</b><div class="seg">${['all',...GENS].map(g=>`<button type="button" class="g-${g} ${g===gen?'on':''}" data-gen="${g}">${t(g)}<i>${g==='all'?base.length:base.filter(p=>pgens(p).includes(g)).length}</i></button>`).join('')}</div></div>`;
  if(tl)sb+=`<div class="subrow types"><b>${t('typeBy')}</b>${['all',...tl].map(k=>{const n=k==='all'?byGen.length:byGen.filter(p=>ptypes(p).includes(k)).length;return`<button type="button" class="chip ${k===sub?'on':''} ${n?'':'zero'}" data-sub="${k}">${t(k==='all'?'alltypes':k)}<i>${n}</i></button>`}).join('')}</div>`;
  if(allPcts.length&&(cat==='sale'||allPcts.length>1||discPct!=='all')){
    sb+=`<div class="subrow discfilter"><b>🏷 ${t('discFilter')}</b><button type="button" class="chip ${discPct==='all'?'on':''}" data-dpct="all">${t('discAll')}<i>${saleN}</i></button>${allPcts.map(pc=>{const n=P.filter(p=>pct(p)===pc).length;return`<button type="button" class="chip ${String(discPct)===String(pc)?'on':''}" data-dpct="${pc}">-${pc}%<i>${n}</i></button>`}).join('')}</div>`;
  }
  $('subbar').innerHTML=sb;

  const card=(p,tag=!isG)=>{const isS=hasParts(p),pr=ePrice(p),ol=eOld(p);
    let prHtml='';
    if(isS){const a=partPriceInfo(p,S,'p0').price,b=partPriceInfo(p,S,'p1').price,both=partPriceInfo(p,S,'both'),vals=[a,b,both.price].filter(x=>x>0),mn=vals.length?Math.min(...vals):0;
      prHtml=`<div class="prwrap"><span class="price">${mn===both.price?fmt(both.price):fmt(mn)+' – '+fmt(both.price)}</span>${both.old>both.price?`<span class="old">${fmt(both.old)}</span>`:''}</div>`}
    else prHtml=pr>0?`<div class="prwrap"><span class="price">${fmt(pr)}</span>${ol>pr?`<span class="old">${fmt(ol)}</span>`:''}</div>`:`<span class="askp">${t('askPrice')}</span>`;
    return`<button class="card ${soldOut(p)?'so':''}" data-id="${esc(p.id)}" data-g="${gk(p)}">${ph(p)}
    <div class="info">${tag&&gk(p)?`<span class="gtag g-${gk(p)}">${t(gk(p))}</span>`:''}${isS?`<span class="set-badge">👕👖 ${t('setBadge')}</span>`:''}<div class="ptitle">${esc(pname(p))}</div>${prHtml}
    <div class="dots">${dots(p)}</div>${p.ts?`<small class="ago">🕒 ${ago(p.ts)}</small>`:''}</div></button>`};

  const groups=['men','women','kids','uni',''].map(k=>[k,list.filter(p=>gk(p)===k)]).filter(x=>x[1].length),grouped=!isG&&cat!=='all'&&gsel==='all'&&groups.length>=2;
  const fresh=[...P].sort((x,y)=>(y.ts||0)-(x.ts||0)).slice(0,10);$('strip').innerHTML=loaded?fresh.map(p=>card(p,true)).join(''):skel(5);$('fresh').hidden=loaded&&!fresh.length;
  $('grid').innerHTML=!loaded?skel(8):list.length?(grouped?groups.map(([k,arr])=>`<h3 class="grphead g-${k||'x'}"><span class="gdot"></span>${cat==='shoes'&&k?t('shoes')+' · ':''}${k?t(k):t('other')}<small>${arr.length}</small></h3>`+arr.map(p=>card(p)).join('')).join(''):list.map(p=>card(p)).join('')):`<p class="msg" style="grid-column:1/-1">${t('none')}</p>`;
  $('openAcct').hidden=!DB.live;$('openAcct').textContent=U?((U.displayName||U.email||'').split(' ')[0]||'👤'):t('signIn');
  $('couponBox').innerHTML=U?(myC.filter(c=>!c.used).map(c=>`<b>${esc(c.id)}</b><small>-${c.percent}% ${esc(c.note||'')}</small>`).join('')||`<small>${t('noCoupons')}</small>`):'';
  $('getC').hidden=!DB.live||!!U;
  const bit=`<span class="lg"></span><b>NIKE FAMILY MALL</b><span class="lg"></span><b>${t('floor')}</b><span class="lg"></span><b>${(gs.active&&gs.pct>0)?t('upTo').replace('{n}',gs.pct):t('ann')}</b>`;
  document.querySelectorAll('.track').forEach(e=>{const h=bit.repeat(3);e.innerHTML=h+h});
  $('logoRow').innerHTML='<span class="lg"></span>'.repeat(12);
  $('cnt').textContent=cart.reduce((a,i)=>a+i.qty,0);
  fillLogos();
  if(cur&&$('modal').classList.contains('open'))openP(cur.id,true);
  if($('drawer').classList.contains('open'))drawCart();
}
function openP(id,keep){
  cur=P.find(p=>p.id===id);if(!cur)return;
  const mdl=$('modal'),opening=!mdl.classList.contains('open'),isS=hasParts(cur);
  if(!keep){
    const defPart=isS?(!partSold(cur,'both')?'both':(!partSold(cur,'p0')?'p0':'p1')):'both';
    sel={size:'',size2:'',part:defPart,color:'',color2:'',focus:'shared',qty:1,i:0};
  }
  const firstLoad=!PH[cur.id],im=gimgs(cur,sel);if(sel.i>=im.length)sel.i=0;
  const ph0=PH[cur.id]||{};
  const inf=isS?partPriceInfo(cur,S,sel.part):epi(cur),pr=inf.price,ol=inf.old,pc=inf.pct;
  const partSz=idx=>isS&&cur.parts[idx]&&cur.parts[idx].sizes&&cur.parts[idx].sizes.length?cur.parts[idx].sizes:(cur.sizes||[]);
  const colsOf=idx=>{const vs=idx===0||idx===1?pVars(cur,idx):(cur.variants||[]);const cs=vs.map(v=>v.color).filter(Boolean);return cs.length?cs:(!isS?(cur.colors||[]):[])};
  const cBtn=(c,curC,curZ,attr,idx)=>{const v=vOf(cur,c,idx),th=v&&ph0[v.vid]&&ph0[v.vid][0],so=vqty(cur,c,idx)<=0||(curZ&&sqtyOf(cur,c,curZ,idx)<=0);
    return`<button class="cbtn ${c===curC?'on':''} ${so?'so':''}" ${attr}="${esc(c)}" ${so?'disabled':''} title="${esc(cname(c))}${so?' - '+t('soldOut'):''}" aria-label="${esc(cname(c))}">${th?`<span class="cimg" style="background-image:url(${th})"></span>`:`<span class="cdot" style="background:${cbg(c)}"></span>`}</button>`};
  const sBtn=(z,curZ,curC,attr,idx)=>{const so=sizeSold(cur,curC,z,idx);return`<button class="sbtn ${z===curZ?'on':''} ${so?'so':''}" ${attr}="${esc(z)}" ${so?'disabled':''}>${esc(z)}</button>`};

  let optHtml='';
  if(!isS){
    const cs=colsOf(-1),sz=cur.sizes||[];
    if(cs.length)optHtml+=`<div class="blk"><div class="bl"><b>${t('color')}</b><span>${sel.color?esc(cname(sel.color)):''}</span></div><div class="cbtns">${cs.map(c=>cBtn(c,sel.color,sel.size,'data-color',-1)).join('')}</div></div>`;
    if(sz.length)optHtml+=`<div class="blk"><div class="bl"><b>${t('size')}</b></div><div class="sgrid">${sz.map(z=>sBtn(z,sel.size,sel.color,'data-size',-1)).join('')}</div></div>`;
  }else{
    optHtml+=`<div class="blk"><div class="bl"><b>${t('buyOpt')}</b></div><div class="part-tabs">
      <button type="button" class="part-btn ${sel.part==='both'?'on':''} ${partSold(cur,'both')?'so':''}" data-part="both" ${partSold(cur,'both')?'disabled':''}><b>${t('buyBoth')}</b><span>${partSold(cur,'both')?t('soldOut'):fmt(partPriceInfo(cur,S,'both').price)}</span></button>
      <button type="button" class="part-btn ${sel.part==='p0'?'on':''} ${partSold(cur,'p0')?'so':''}" data-part="p0" ${partSold(cur,'p0')?'disabled':''}><b>${esc(pnamePart(cur.parts[0]))}</b><span>${partSold(cur,'p0')?t('soldOut'):fmt(partPriceInfo(cur,S,'p0').price)}</span></button>
      <button type="button" class="part-btn ${sel.part==='p1'?'on':''} ${partSold(cur,'p1')?'so':''}" data-part="p1" ${partSold(cur,'p1')?'disabled':''}><b>${esc(pnamePart(cur.parts[1]))}</b><span>${partSold(cur,'p1')?t('soldOut'):fmt(partPriceInfo(cur,S,'p1').price)}</span></button>
    </div></div>`;
    if(sel.part==='both'||sel.part==='p0'){
      const c0=colsOf(0),sz0=partSz(0),lbl=esc(pnamePart(cur.parts[0]));
      if(c0.length||sz0.length)optHtml+=`<div class="part-pick">${sel.part==='both'?`<b class="pp-h">👕 ${lbl}</b>`:''}
        ${c0.length?`<div class="blk"><div class="bl"><b>${t('color')}</b><span>${sel.color?esc(cname(sel.color)):''}</span></div><div class="cbtns">${c0.map(c=>cBtn(c,sel.color,sel.size,'data-color',0)).join('')}</div></div>`:''}
        ${sz0.length?`<div class="blk"><div class="bl"><b>${t('size')}</b></div><div class="sgrid">${sz0.map(z=>sBtn(z,sel.size,sel.color,'data-size',0)).join('')}</div></div>`:''}
      </div>`;
    }
    if(sel.part==='both'||sel.part==='p1'){
      const c1=colsOf(1),sz1=partSz(1),lbl=esc(pnamePart(cur.parts[1]));
      if(c1.length||sz1.length)optHtml+=`<div class="part-pick">${sel.part==='both'?`<b class="pp-h">👖 ${lbl}</b>`:''}
        ${c1.length?`<div class="blk"><div class="bl"><b>${t('color')}</b><span>${sel.color2?esc(cname(sel.color2)):''}</span></div><div class="cbtns">${c1.map(c=>cBtn(c,sel.color2,sel.size2,'data-color2',1)).join('')}</div></div>`:''}
        ${sz1.length?`<div class="blk"><div class="bl"><b>${t('size')}</b></div><div class="sgrid">${sz1.map(z=>sBtn(z,sel.size2,sel.color2,'data-size2',1)).join('')}</div></div>`:''}
      </div>`;
    }
  }

  const curSold=isS?partSold(cur,sel.part):soldOut(cur);
  const bd=`${pc?`<em class="badge">-${pc}%</em>`:''}${isNew(cur)?`<em class="badge new">${t('new')}</em>`:''}${soldOut(cur)?`<em class="soldtag">${t('soldOut')}</em>`:''}`;
  mdl.classList.add('pdp');
  $('box').innerHTML=`<div class="pdpbar"><button class="back" data-close="1" aria-label="back"><span>${t('back')}</span></button><b>${esc(pname(cur))}</b><button type="button" class="pill favpdp ${favs.includes(cur.id)?'on':''}" data-fav="${esc(cur.id)}">♥</button></div>
  <div class="pdpgrid">
   <div class="gal ${firstLoad&&DB.live?'ld':''}"><div class="gmain" data-zoom="1">${im[sel.i]?`<img class="gimg" src="${im[sel.i]}" alt="">`:'<span class="lg"></span>'}${bd}${im.length>1?`<button class="gnav gprev" data-gnav="-1" aria-label="prev">‹</button><button class="gnav gnext" data-gnav="1" aria-label="next">›</button><span class="gcount">${sel.i+1} / ${im.length}</span>`:''}</div>
    ${im.length>1?`<div class="ths">${im.map((x,n)=>`<button class="th ${n===sel.i?'on':''}" data-gi="${n}" style="background-image:url(${x})" aria-label="photo ${n+1}"></button>`).join('')}</div>`:''}</div>
   <div class="body">
    <div class="cats">${pcats(cur).map(c=>`<span class="tag g-${c}">${t(c)}</span>`).join('')}${ptypes(cur).map(k=>`<span class="tag ty">${t(k)}</span>`).join('')}</div>
    <h1 class="pname">${esc(pname(cur))}</h1>
    <div class="pprice">${pr>0?`<span class="price">${fmt(pr)}</span>${ol>pr?`<span class="old">${fmt(ol)}</span>`:''}${pc?`<em class="badge inline">-${pc}%</em>`:''}`:`<span class="askp">${t('askPrice')}</span>`}</div>
    ${optHtml}
    <div class="buy">${curSold||pr<=0?`<p class="${curSold?'soldmsg':'askmsg'}">${curSold?t('soldMsg'):t('askPriceMsg')}</p>`:`<p id="warn" class="warn"></p><div class="buyrow"><div class="qty"><button data-q="-1">−</button><span>${sel.qty}</span><button data-q="1">+</button></div><button class="btn big" id="addBtn">${t('add')} · ${fmt(pr*sel.qty)}</button></div>`}
     <a class="btn alt wab" target="_blank" rel="noopener" href="https://wa.me/${S.wa}?text=${encodeURIComponent(askMsg(cur,sel))}">💬 ${t('waAskBtn')}</a></div>
    ${cur.desc&&(cur.desc[lang]||cur.desc.en||cur.desc.ku)?`<div class="desc">${esc(cur.desc[lang]||cur.desc.en||cur.desc.ku)}</div>`:''}
    ${cur.ts?`<p class="added">🕒 ${t('addedAt')}: <b>${fdt(cur.ts)}</b> · ${ago(cur.ts)}</p>`:''}
    <div class="qual"><b>${t('qualT')}</b><ul><li>${t('q1')}</li><li>${t('q2')}</li><li>${t('q3')}</li><li>${t('q4')}</li></ul></div>
   </div></div>`;
  mdl.classList.add('open');
  if(opening){try{history.pushState({pdp:1},'')}catch(e){}mdl.scrollTop=0}
  if(firstLoad)loadPh(cur).then(()=>{if(cur&&cur.id===id&&mdl.classList.contains('open'))openP(id,true)});
}
let lbI=0;
function lbShow(){const im=cur?gimgs(cur,sel):[];if(!im.length)return;lbI=(lbI+im.length)%im.length;$('lbimg').src=im[lbI];$('lb').hidden=false}
let tch=null;
document.addEventListener('touchstart',e=>{const z=e.target.closest&&e.target.closest('.gmain,#lb');tch=z?{x:e.touches[0].clientX,lb:!!e.target.closest('#lb')}:null},{passive:true});
document.addEventListener('touchend',e=>{if(!tch||!cur)return;const dx=e.changedTouches[0].clientX-tch.x;if(Math.abs(dx)>50){const im=gimgs(cur,sel);if(im.length>1){const d=dx<0?1:-1;if(tch.lb){lbI+=d;lbShow()}else{sel.i=(sel.i+d+im.length)%im.length;openP(cur.id,true)}}}tch=null},{passive:true});
window.addEventListener('popstate',()=>{if($('lb')&&!$('lb').hidden){$('lb').hidden=true;return}document.querySelectorAll('.modal,.drawer').forEach(x=>x.classList.remove('open'))});

function drawCart(){
  let sum=0;
  const rows=cart.map((i,n)=>{const p=P.find(x=>x.id===i.id);if(!p)return'';const so=hasParts(p)&&i.part?partSold(p,i.part):soldOut(p),pr=(hasParts(p)&&i.part)?partPriceInfo(p,S,i.part).price:ePrice(p),pLbl=(hasParts(p)&&i.part)?(i.part==='both'?t('buyBoth'):pnamePart(p.parts[i.part==='p0'?0:1])):'';if(!so)sum+=pr*i.qty;
    return`<div class="row ${so?'so':''}"><div>${esc(pname(p))}<br><small>${esc([pLbl,i.size,i.color?cname(i.color):''].filter(Boolean).join(' · '))}</small>
    ${so?`<div class="soldtxt">${t('soldOut')}</div>`:`<div class="qty sm"><button data-cq="${n}:-1">−</button><span>${i.qty}</span><button data-cq="${n}:1">+</button></div>`}</div>
    <div>${so?'':fmt(pr*i.qty)} <button class="x" data-rm="${n}">×</button></div></div>`}).join('');
  const cs=myC.filter(c=>!c.used),pc=(cs.find(c=>c.id===selC)||{}).percent||0,disc=sum*pc/100;if(!pc)selC='';
  $('drawer').innerHTML=`<div class="row"><b>${t('cart')}</b><button class="x" data-close="1">×</button></div>
   ${rows||`<p class="msg">${t('empty')}</p>`}
   ${rows?`<div class="row"><b>${t('total')}</b><b>${fmt(sum)}</b></div>
   ${DB.live?`<input id="oPhone" type="tel" dir="ltr" placeholder="${t('phoneL')}" value="${esc(store.get('nfm_phone',''))}">
   <input id="oNote" placeholder="${t('noteL')}" value="${esc(oNote)}">
   ${cs.length?`<select id="oCoupon"><option value="">${t('noneOpt')}</option>${cs.map(c=>`<option value="${esc(c.id)}" ${c.id===selC?'selected':''}>${esc(c.id)} · -${c.percent}%</option>`).join('')}</select>`:''}
   ${pc?`<div class="row"><span>${t('discount')} ${pc}%</span><b>-${fmt(disc)}</b></div><div class="row"><b>${t('total')}</b><b>${fmt(sum-disc)}</b></div>`:''}
   <p id="oWarn" style="color:#d62828"></p><button class="btn" id="place">${t('place')}</button>`:''}
   <button class="btn alt" id="send">${t('order')}</button>`:''}`;
}
async function place(){
  if(!U){$('drawer').classList.remove('open');openAcct();return}
  const w=$('oWarn'),phone=($('oPhone').value||'').trim();
  if(!U.emailVerified){try{await U.reload();await U.getIdToken(true)}catch(e){}}
  if(!U.emailVerified){w.innerHTML=`${t('verifyNeed')} <button class="pill" id="resendV">${t('resend')}</button>`;return}
  if(!phone){w.textContent=t('needPhone');return}
  let sum=0;
  const items=cart.map(i=>{const p=P.find(x=>x.id===i.id);if(!p||(hasParts(p)&&i.part?partSold(p,i.part):soldOut(p)))return null;const pr=(hasParts(p)&&i.part)?partPriceInfo(p,S,i.part).price:ePrice(p),pLbl=(hasParts(p)&&i.part)?(i.part==='both'?t('buyBoth'):pnamePart(p.parts[i.part==='p0'?0:1])):'';sum+=pr*i.qty;return{id:p.id,n:p.n,size:[pLbl,i.size].filter(Boolean).join(' · '),color:i.color,code:i.code||'',qty:i.qty,price:pr}}).filter(Boolean);
  if(!items.length){w.textContent=t('soldOut');return}
  const c=myC.find(x=>x.id===selC&&!x.used),pc=c?c.percent:0;
  const o={userId:U.uid,name:U.displayName||'',email:U.email||'',phone,note:oNote,items,total:+(sum*(1-pc/100)).toFixed(2),coupon:c?c.id:'',percent:pc,status:'pending',ts:Date.now()};
  try{await DB.placeOrder(o);cart=[];selC='';oNote='';store.set('nfm2_cart',cart);render();
    $('drawer').innerHTML=`<div class="row"><b>${t('cart')}</b><button class="x" data-close="1">×</button></div><p class="msg">${t('orderOk')}</p>`}
  catch(e){w.textContent=e.message}
}
async function openAcct(){
  $('acctM').classList.add('open');const b=$('acctBox');
  if(U)await U.reload().catch(()=>{});
  if(!U){const up=acctMode==='up';
    b.innerHTML=`<div class="body"><button class="x" data-close="1" aria-label="close">×</button>
   <button class="btn gbtn" id="googleGo">${GSVG} ${t('google')}</button><div class="or"><span>${t('or')}</span></div>
   <div class="tabs"><button class="chip ${up?'':'on'}" data-amode="in">${t('login')}</button><button class="chip ${up?'on':''}" data-amode="up">${t('signUp')}</button></div>
   ${up?`<input id="aName" placeholder="${t('nameL')}" autocomplete="name"><input id="aPhone" type="tel" dir="ltr" placeholder="${t('phoneL')}" autocomplete="tel"><input id="aAddr" placeholder="${t('addr')}">`:''}
   <input id="aEmail" type="email" dir="ltr" placeholder="${t('email')}" autocomplete="email"><input id="aPass" type="password" dir="ltr" placeholder="${t('pass')}" autocomplete="${up?'new-password':'current-password'}">
   <p id="aerr" style="color:#d62828;min-height:1.4em"></p><button class="btn" id="authGo">${up?t('signUp'):t('login')}</button>${up?'':`<button class="linkb" id="forgot">${t('forgot')}</button>`}</div>`;return}
  b.innerHTML=`<div class="body"><button class="x" data-close="1" aria-label="close">×</button><h2>${esc(U.displayName||U.email)}</h2><small>${esc(U.email||'')}</small>
   ${U.emailVerified?'':`<p class="warnbox">${t('verifyNeed')}<br><button class="pill" id="resendV">${t('resend')}</button></p>`}
   <h3>${t('myCoupons')}</h3><div id="aC">…</div><h3>${t('myOrders')}</h3><div id="aO">…</div>
   <button class="btn danger" id="signOut" style="margin-top:14px">${t('logout')}</button></div>`;
  myC=await DB.myCoupons(U.uid).catch(()=>myC);
  $('aC').innerHTML=myC.length?myC.map(c=>`<div class="row"><b dir="ltr">${esc(c.id)}</b><small>-${c.percent}% ${esc(c.note||'')}</small><small>${c.used?t('used'):'✓'}</small></div>`).join(''):`<small>${t('noCoupons')}</small>`;
  myO=await DB.myOrders(U.uid).catch(()=>[]);
  $('aO').innerHTML=myO.length?myO.map(o=>`<div class="row"><small>${new Date(o.ts).toLocaleDateString()}</small><b>${fmt(o.total)}</b><small>${t('s_'+o.status)}</small></div>`).join(''):`<small>${t('noOrders')}</small>`;
}
async function authGo(){
  const g=id=>($(id)||{value:''}).value.trim(),err=$('aerr');
  try{if(acctMode==='up'){U=await DB.signUp(g('aEmail'),$('aPass').value,{name:g('aName'),phone:g('aPhone'),address:g('aAddr')});openAcct()}else{await DB.signInEmail(g('aEmail'),$('aPass').value);$('acctM').classList.remove('open')}}
  catch(x){err.textContent=({'auth/email-already-in-use':t('errEmail'),'auth/weak-password':t('errWeak'),'auth/invalid-credential':t('errCred'),'auth/wrong-password':t('errCred'),'auth/user-not-found':t('errCred'),'auth/invalid-email':t('errCred')})[x.code]||x.message}
}
async function oauth(n){try{await DB.signIn(n);$('acctM').classList.remove('open')}catch(e){const a=$('aerr');if(a)a.textContent=e.code==='auth/popup-closed-by-user'?'':e.message}}
const closeAll=()=>{if($('lb')&&!$('lb').hidden){$('lb').hidden=true;return}if($('modal').classList.contains('open')&&history.state&&history.state.pdp){history.back();return}document.querySelectorAll('.modal,.drawer').forEach(x=>x.classList.remove('open'))};
const saveCart=()=>{store.set('nfm2_cart',cart);render()};
function send(){
  let sum=0;
  const lines=cart.map(i=>{const p=P.find(x=>x.id===i.id);if(!p||(hasParts(p)&&i.part?partSold(p,i.part):soldOut(p)))return'';const pr=(hasParts(p)&&i.part)?partPriceInfo(p,S,i.part).price:ePrice(p),pLbl=(hasParts(p)&&i.part)?(i.part==='both'?t('buyBoth'):pnamePart(p.parts[i.part==='p0'?0:1])):'';sum+=pr*i.qty;
    return`• ${pname(p)} ${pLbl?'('+pLbl+') ':''}${i.size?'| '+t('size')+': '+i.size+' ':''}${i.color?'| '+t('color')+': '+cname(i.color)+' ':''}| ×${i.qty} | ${fmt(pr*i.qty)}\n  ${prodLink(p)}`});
  const cp=selC;
  const msg=`${t('store')}\n${lines.filter(Boolean).join('\n')}\n${t('total')}: ${fmt(sum)}${cp?'\n'+t('yourC')+': '+cp:''}`;
  window.open('https://wa.me/'+S.wa+'?text='+encodeURIComponent(msg),'_blank');
}

function hideSplash(){const sp=$('splash');if(sp)sp.classList.add('out');if(!location.hash&&!$('modal').classList.contains('open'))window.scrollTo(0,0)}
setTimeout(hideSplash,2800);

let yp=null,want=false;
const ytId=u=>{const m=String(u||'').match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);return m?m[1]:''};
let ytLoading=false;
function ensureYT(){const id=ytId(S.yt);if(!id||yp||ytLoading)return;ytLoading=true;
  const mk=()=>{yp=new YT.Player('ytbox',{width:220,height:124,videoId:id,playerVars:{playsinline:1,controls:0,rel:0,loop:1,playlist:id},
    events:{onReady:()=>{if(want)yp.playVideo()},onStateChange:e=>{$('mPlay').textContent=e.data===1?'⏸':'▶'}}})};
  if(window.YT&&YT.Player)mk();else{window.onYouTubeIframeAPIReady=mk;const sc=document.createElement('script');sc.src='https://www.youtube.com/iframe_api';document.head.appendChild(sc)}}
function initMusic(){const id=ytId(S.yt);$('music').hidden=!id;$('mOpen').hidden=true;if(!id)return;if(want)ensureYT()}

document.addEventListener('click',e=>{
  const g=s=>e.target.closest(s);
  if(g('[data-fav]')){e.stopPropagation();const id=g('[data-fav]').dataset.fav,ix=favs.indexOf(id);ix<0?favs.push(id):favs.splice(ix,1);store.set('nfm_favs',favs);toast(ix<0?t('favAdded'):t('favRm'));render()}
  else if(g('#enter')){want=true;ensureYT();if(yp&&yp.playVideo)yp.playVideo();hideSplash()}
  else if(g('#mPlay')){if(yp&&yp.getPlayerState)yp.getPlayerState()===1?yp.pauseVideo():yp.playVideo();else{want=true;ensureYT()}}
  else if(g('#mClose')){if(yp&&yp.pauseVideo)yp.pauseVideo();want=false;$('music').hidden=true;$('mOpen').hidden=false}
  else if(g('#mOpen')){$('music').hidden=false;$('mOpen').hidden=true}
  else if(g('[data-sub]')){sub=g('[data-sub]').dataset.sub;render()}
  else if(g('[data-gen]')){gen=g('[data-gen]').dataset.gen;sub='all';render()}
  else if(g('[data-dpct]')){discPct=g('[data-dpct]').dataset.dpct;render()}
  else if(g('[data-c]')){const nc=g('[data-c]').dataset.c;if(nc!==cat){sub='all';gen='all';discPct='all'}cat=nc;render();if(g('[data-go]'))$('shop').scrollIntoView({behavior:'smooth'})}
  else if(g('#getC')||g('#openAcct')){openAcct()}
  else if(g('#googleGo')){oauth('google')}
  else if(g('[data-amode]')){acctMode=g('[data-amode]').dataset.amode;openAcct()}
  else if(g('#authGo')){authGo()}
  else if(g('#resendV')){const b=g('#resendV');DB.resendVerify().then(()=>{b.parentElement.textContent=t('verifySent')}).catch(x=>{b.parentElement.textContent=x.message})}
  else if(g('#forgot')){const em=($('aEmail').value||'').trim(),er=$('aerr');if(!em){er.style.color='#d62828';er.textContent=t('enterEmail');return}DB.reset(em).then(()=>{er.style.color='#2a9d4b';er.textContent=t('resetSent')}).catch(x=>{er.style.color='#d62828';er.textContent=x.message})}
  else if(g('#signOut')){DB.signOut().then(closeAll)}
  else if(g('#place')){place()}
  else if(g('.card')){openP(g('.card').dataset.id)}
  else if(g('[data-gnav]')){const im=gimgs(cur,sel);sel.i=(sel.i+ +g('[data-gnav]').dataset.gnav+im.length)%im.length;openP(cur.id,true)}
  else if(g('[data-zoom]')){if(gimgs(cur,sel).length){lbI=sel.i;lbShow()}}
  else if(g('[data-lbp]')){lbI+= +g('[data-lbp]').dataset.lbp;lbShow()}
  else if(g('[data-lbx]')||e.target.id==='lb'){$('lb').hidden=true}
  else if(g('[data-gi]')){sel.i=+g('[data-gi]').dataset.gi;openP(cur.id,true)}
  else if(g('[data-part]')){sel.part=g('[data-part]').dataset.part;sel.size='';sel.size2='';sel.focus=sel.part;sel.i=0;sel.qty=1;openP(cur.id,true)}
  else if(g('[data-size]')){sel.size=g('[data-size]').dataset.size;sel.qty=Math.max(1,Math.min(sel.qty,capQ(cur,sel.color,sel.size,sel.part,sel.color2,sel.size2)));openP(cur.id,true)}
  else if(g('[data-size2]')){sel.size2=g('[data-size2]').dataset.size2;sel.qty=Math.max(1,Math.min(sel.qty,capQ(cur,sel.color,sel.size,sel.part,sel.color2,sel.size2)));openP(cur.id,true)}
  else if(g('[data-color]')){sel.color=g('[data-color]').dataset.color;sel.focus=hasParts(cur)?'p0':'shared';sel.i=0;sel.qty=Math.max(1,Math.min(sel.qty,capQ(cur,sel.color,sel.size,sel.part,sel.color2,sel.size2)));openP(cur.id,true)}
  else if(g('[data-color2]')){sel.color2=g('[data-color2]').dataset.color2;sel.focus='p1';sel.i=0;sel.qty=Math.max(1,Math.min(sel.qty,capQ(cur,sel.color,sel.size,sel.part,sel.color2,sel.size2)));openP(cur.id,true)}
  else if(g('[data-q]')){const mx=capQ(cur,sel.color,sel.size,sel.part,sel.color2,sel.size2),w=sel.qty+ +g('[data-q]').dataset.q;sel.qty=Math.max(1,Math.min(mx,w));openP(cur.id,true);if(w>mx&&$('warn'))$('warn').textContent=t('maxQ')}
  else if(g('#addBtn')){
    const isS=hasParts(cur);
    if((isS?partSold(cur,sel.part):soldOut(cur))||!hasPrice(cur))return;
    let szStr='',colStr='',codeStr='',partKey='';
    if(!isS){
      if((cur.sizes&&cur.sizes.length&&!sel.size)||(cur.colors&&cur.colors.length&&!sel.color)){$('warn').textContent=t('pick');return}
      szStr=sel.size;colStr=sel.color;codeStr=(vOf(cur,sel.color)||{}).code||'';
    }else{
      partKey=sel.part;
      const partSz=idx=>cur.parts[idx]&&cur.parts[idx].sizes&&cur.parts[idx].sizes.length?cur.parts[idx].sizes:(cur.sizes||[]);
      const c0=pVars(cur,0).map(v=>v.color).filter(Boolean),c1=pVars(cur,1).map(v=>v.color).filter(Boolean);
      const sz0=partSz(0),sz1=partSz(1);
      if(sel.part==='p0'){
        if((c0.length&&!sel.color)||(sz0.length&&!sel.size)){$('warn').textContent=t('pick');return}
        szStr=sel.size;colStr=sel.color;codeStr=(vOf(cur,sel.color,0)||{}).code||'';
      }else if(sel.part==='p1'){
        if((c1.length&&!sel.color2)||(sz1.length&&!sel.size2)){$('warn').textContent=t('pick');return}
        szStr=sel.size2;colStr=sel.color2;codeStr=(vOf(cur,sel.color2,1)||{}).code||'';
      }else{
        if((c0.length&&!sel.color)||(c1.length&&!sel.color2)||(sz0.length&&!sel.size)||(sz1.length&&!sel.size2)){$('warn').textContent=t('pick');return}
        const t0=[sel.color?cname(sel.color):'',sel.size].filter(Boolean).join(' · ');
        const t1=[sel.color2?cname(sel.color2):'',sel.size2].filter(Boolean).join(' · ');
        szStr=[t0?pnamePart(cur.parts[0])+': '+t0:'',t1?pnamePart(cur.parts[1])+': '+t1:''].filter(Boolean).join(' / ');
        codeStr=[(vOf(cur,sel.color,0)||{}).code,(vOf(cur,sel.color2,1)||{}).code].filter(Boolean).join(' + ');
      }
    }
    const f=cart.find(i=>i.id===cur.id&&i.size===szStr&&(i.color||'')===colStr&&(i.part||'')===partKey);
    const mx=capQ(cur,sel.color,sel.size,sel.part,sel.color2,sel.size2);
    f?f.qty=Math.min(mx,f.qty+sel.qty):cart.push({id:cur.id,size:szStr,color:colStr,code:codeStr,qty:sel.qty,part:partKey});
    $('modal').classList.remove('open');saveCart();toast(t('addedToast'));$('drawer').classList.add('open');drawCart();
  }
  else if(g('[data-cq]')){const[n,d]=g('[data-cq]').dataset.cq.split(':');const pp=P.find(x=>x.id===cart[n].id);cart[n].qty=Math.max(1,Math.min(pp?capQ(pp,cart[n].color,cart[n].size,cart[n].part):50,cart[n].qty+ +d));saveCart()}
  else if(g('[data-rm]')){cart.splice(+g('[data-rm]').dataset.rm,1);saveCart()}
  else if(g('#openCart')){$('drawer').classList.add('open');drawCart()}
  else if(g('#send')){send()}
  else if(g('#top2')){window.scrollTo({top:0,behavior:'smooth'})}
  else if(g('[data-close]')||(e.target.classList.contains('modal')&&!e.target.classList.contains('pdp'))){closeAll()}
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')closeAll();
  if($('lb')&&!$('lb').hidden){if(e.key==='ArrowLeft'){lbI--;lbShow()}if(e.key==='ArrowRight'){lbI++;lbShow()}}
  if(e.key==='Enter'&&e.target.id==='aPass')authGo();
});
document.addEventListener('input',e=>{if(e.target.id==='oPhone')store.set('nfm_phone',e.target.value);if(e.target.id==='oNote')oNote=e.target.value});
document.addEventListener('change',e=>{if(e.target.id==='oCoupon'){selC=e.target.value;drawCart()}});
$('q').addEventListener('input',render);
window.addEventListener('scroll',()=>$('top2').classList.toggle('show',scrollY>600),{passive:true});

applyLang();render();
const t0=Date.now();let firstData=true;
DB.watchProducts(L=>{P=L;loaded=true;render();
  if(firstData){firstData=false;const m=location.search.match(/[?&]p=([^&]+)/);
    if(m&&P.find(x=>x.id===decodeURIComponent(m[1]))){hideSplash();openP(decodeURIComponent(m[1]))}else setTimeout(hideSplash,Math.max(250,1200-(Date.now()-t0)))}});
DB.settings().then(x=>{S=x;render();initMusic()}).catch(e=>{console.error(e);initMusic()});
DB.onUser(async u=>{U=u;myC=u?await DB.myCoupons(u.uid).catch(()=>[]):[];
  if(u){const pr=await DB.profile(u.uid).catch(()=>({}));if(pr.phone&&!store.get('nfm_phone',''))store.set('nfm_phone',pr.phone);if(pr.address&&!oNote)oNote=pr.address}
  render()});

let tapN=0,tapT;
document.addEventListener('click',e=>{if(e.target.closest('footer .logo')){tapN++;clearTimeout(tapT);tapT=setTimeout(()=>tapN=0,1500);if(tapN>=5)location.href='admin.html'}});
startClock();
/* END OF store.js */
