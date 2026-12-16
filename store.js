/* WhatsApp auto messages (per language) */
Object.assign(T.ku,{waHi:'سڵاو، دەمەوێت ئۆردەر بکەم یان زانیاری زیاترم دەوێت.',waAsk:'سڵاو، زانیاری زیاترم دەربارەی ئەم بەرهەمە دەوێت:',waAskBtn:'پرسیار دەربارەی ئەم بەرهەمە'});
Object.assign(T.en,{waHi:'Hello, I would like to place an order or get more information.',waAsk:'Hello, I would like more information about this product:',waAskBtn:'Ask about this product'});
Object.assign(T.ar,{waHi:'مرحبا، أريد تقديم طلب أو الحصول على مزيد من المعلومات.',waAsk:'مرحبا، أريد معلومات أكثر عن هذا المنتج:',waAskBtn:'اسأل عن هذا المنتج'});

/* product texts: category / price labels for the WhatsApp message + the quality block (edit the sentences freely) */
Object.assign(T.ku,{waCat:'جۆر',waPrice:'نرخ',qualT:'جۆرێتی و ئاسوودەیی',q1:'قوماشێکی نەرم و ئاسوودە بۆ بەکارهێنانی ڕۆژانە و وەرزش',q2:'دروومانێکی قایم و بەهێز بۆ بەکارهێنانی درێژخایەن',q3:'دیزاینێکی مۆدێرن و وەرزشی کە لەگەڵ هەموو جلێک دەگونجێت',q4:'لە قیاس و ڕەنگی جیاواز بۆ هەموو خێزانەکە'});
Object.assign(T.en,{waCat:'Category',waPrice:'Price',qualT:'Quality & comfort',q1:'Soft, comfortable fabric for everyday wear and sport',q2:'Strong stitching built for long-lasting use',q3:'Modern sporty design that goes with everything',q4:'Different sizes and colors for the whole family'});
Object.assign(T.ar,{waCat:'الفئة',waPrice:'السعر',qualT:'الجودة والراحة',q1:'قماش ناعم ومريح للاستخدام اليومي والرياضة',q2:'خياطة قوية تدوم طويلاً',q3:'تصميم رياضي عصري يناسب كل الإطلالات',q4:'مقاسات وألوان متنوعة لكل العائلة'});
Object.assign(T.ku,{soldOut:'نەماوە',soldMsg:'ئەم بەرهەمە لە ئێستادا نەماوە',maxQ:'زۆرترین بڕی بەردەستت هەڵبژاردووە'});
Object.assign(T.en,{soldOut:'Out of stock',soldMsg:'This product is currently out of stock',maxQ:'You have chosen the maximum available amount'});
Object.assign(T.ar,{soldOut:'نفذت الكمية',soldMsg:'هذا المنتج غير متوفر حالياً',maxQ:'لقد اخترت أقصى كمية متاحة'});
Object.assign(T.ku,{google:'چوونەژوورەوە بە Google (Gmail)',or:'یان',askPrice:'نرخ بپرسە',askPriceMsg:'بۆ زانینی نرخ، پەیوەندیمان پێوە بکە لە واتساپ',disc:'ئەمە وێبسایتی فەرمی نییە و لقێکە لە لقەکانی Iraq Fashion and Sport.'});
Object.assign(T.en,{google:'Continue with Google (Gmail)',or:'or',askPrice:'Ask for price',askPriceMsg:'Contact us on WhatsApp to know the price',disc:'This is not an official website. It is one of the branches of Iraq Fashion and Sport.'});
Object.assign(T.ar,{google:'المتابعة عبر Google (Gmail)',or:'أو',askPrice:'اسأل عن السعر',askPriceMsg:'تواصل معنا عبر واتساب لمعرفة السعر',disc:'هذا ليس الموقع الرسمي، بل هو أحد فروع Iraq Fashion and Sport.'});
const GSVG='<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.9 2.4 30.4 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.8 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>';
/* store.js - the customer page */
document.documentElement.classList.add('js');
const $=id=>document.getElementById(id);
let P=[],PH={},loaded=false,S={...DEF},cat='all',cart=store.get('nfm2_cart',[]),cur=null,sel={size:'',color:'',qty:1,i:0},U=null,myC=[],myO=[],selC='',oNote='',acctMode='in';
/* sitewide sale (admin > Sale): S.sale = {on,pct,k,until}. eff(p) = price the customer pays */
const salePct=()=>{const x=S.sale;return x&&x.on&&(!x.until||Date.now()<new Date(x.until+'T23:59:59').getTime())?Math.min(90,+x.pct||0):0};
const pct=p=>(+p.price>0&&salePct())?salePct():(p.old>p.price?Math.round((1-p.price/p.old)*100):0);
const eff=p=>salePct()&&+p.price>0?+(p.price*(1-salePct()/100)).toFixed(2):+p.price;
const was=p=>salePct()&&+p.price>0?p.price:(p.old>p.price?p.old:0);
const priceH=p=>+p.price>0?`<span class="price">${fmt(eff(p))}</span>${was(p)?`<span class="old">${fmt(was(p))}</span>`:''}`:`<span class="askp">${t('askPrice')}</span>`;
const isNew=p=>(p.ts||0)>1e12&&Date.now()-p.ts<14*864e5; // products added in the last 14 days
const dots=(p)=>(p.colors||[]).map(c=>`<span class="dot ${colorOut(p,c)?'out':''}" style="background:${cbg(c)}" title="${esc(cname(c))}"></span>`).join('');
const ph=p=>{const im=p.img||Object.values(p.cv||{}).map(x=>x.th).find(Boolean)||(p.imgs&&p.imgs[0])||'';return`<div class="ph" style="${im?`background-image:url(${im})`:''}">${im?'':'<span class="lg"></span>'}${pct(p)?`<em class="badge">-${pct(p)}%</em>`:''}${isNew(p)?`<em class="badge new">${t('new')}</em>`:''}${soldOut(p)?`<em class="soldtag">${t('soldOut')}</em>`:''}</div>`};

/* stock: the number is typed in the admin page. Empty = not tracked (always available), 0 = out of stock. The customer only ever sees "out of stock". */
const lgq=p=>(p.qty==null||p.qty==='')?Infinity:Math.max(0,+p.qty||0);
const maxFor=(p,c,z)=>Math.min(50,lgq(p),sq(p,c,z));
const soldOut=p=>lgq(p)<=0||cols(p).every(c=>colorOut(p,c));
const itemOut=(p,i)=>soldOut(p)||sq(p,i.color,i.size)<=0;
const hasPrice=p=>+p.price>0;   // price is optional in the admin; no price = "ask for price"
/* sections: sport types inside Men/Women/Kids and inside Shoes; gender helpers */
const TYPES_G=['training','running','football','basketball','tennis','sportswear','casual','swimming'],TYPES_S=['running','training','casual','lifestyle','basketball','tennis','football'],GENS=['men','women','kids'];
let sub='all',gen='all';
const ptypes=p=>p.types||[];
const pgens=p=>GENS.filter(g=>pcats(p).includes(g));
const gk=p=>{const g=pgens(p);return g.length===1?g[0]:(g.length>1?'uni':'')};
const pcats=p=>(p.cats&&p.cats.length?p.cats:[p.cat]).filter(Boolean);
const prodLink=p=>location.href.split('#')[0].split('?')[0]+'?p='+encodeURIComponent(p.id);
/* the WhatsApp message about one product: name, category, price, chosen size/color and a link that opens that exact product */
function askMsg(p,x){const L=[t('waAsk'),'🛍 '+pname(p),pcats(p).length?'📂 '+t('waCat')+': '+pcats(p).map(c=>t(c)).join(lang==='en'?', ':'، '):'',hasPrice(p)?'💲 '+t('waPrice')+': '+fmt(p.price):''];
  if(x&&x.size)L.push('📏 '+t('size')+': '+x.size);if(x&&x.color)L.push('🎨 '+t('color')+': '+cname(x.color));L.push('🔗 '+prodLink(p));return L.filter(Boolean).join('\n')}

function render(){
  $('fAddr').textContent=S.addr;$('fAddr2').textContent=S.addr+(S.phone?' · '+S.phone:'');$('fHours').textContent=S.hours;
  applyTheme();const an=document.querySelector('.announce');if(an)an.textContent=salePct()?`${{xmas:'🎄',bf:'🖤',ny:'🎆'}[S.sale.theme]||'🔥'} ${t(S.sale.k||'saleGen')} -${salePct()}%`:t('ann');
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
  $('chips').innerHTML=['all',...CATS,'sale','new'].map(c=>`<button class="chip ${c===cat?'on':''}" data-c="${c}">${t(c)}</button>`).join('');
  const q=$('q').value.trim().toLowerCase(),isG=GENS.includes(cat),gsel=isG?'all':gen;
  const base=P.filter(p=>(cat==='all'||pcats(p).includes(cat)||(cat==='sale'&&pct(p))||(cat==='new'&&isNew(p)))&&(!q||Object.values(p.n).join(' ').toLowerCase().includes(q)));
  const byGen=base.filter(p=>gsel==='all'||pgens(p).includes(gsel)),list=byGen.filter(p=>sub==='all'||ptypes(p).includes(sub));
  /* sub bar: who is it for (men / women / kids) + sport type */
  const tl=isG?TYPES_G:(cat==='shoes'?TYPES_S:null);let sb='';
  if(!isG)sb+=`<div class="subrow"><b>${t('genBy')}</b><div class="seg">${['all',...GENS].map(g=>`<button type="button" class="g-${g} ${g===gen?'on':''}" data-gen="${g}">${t(g)}<i>${g==='all'?base.length:base.filter(p=>pgens(p).includes(g)).length}</i></button>`).join('')}</div></div>`;
  if(tl)sb+=`<div class="subrow types"><b>${t('typeBy')}</b>${['all',...tl].map(k=>{const n=k==='all'?byGen.length:byGen.filter(p=>ptypes(p).includes(k)).length;return`<button type="button" class="chip ${k===sub?'on':''} ${n?'':'zero'}" data-sub="${k}">${t(k==='all'?'alltypes':k)}<i>${n}</i></button>`}).join('')}</div>`;
  $('subbar').innerHTML=sb;
  const card=p=>`<button class="card ${soldOut(p)?'so':''}" data-id="${esc(p.id)}" data-g="${gk(p)}">${ph(p)}
    <div class="info">${!isG&&gk(p)?`<span class="gtag g-${gk(p)}">${t(gk(p))}</span>`:''}<div>${esc(pname(p))}</div>${priceH(p)}
    <div class="dots">${dots(p)}</div></div></button>`;
  /* men and women products are shown in separate, clearly labelled groups */
  const groups=['men','women','kids','uni',''].map(k=>[k,list.filter(p=>gk(p)===k)]).filter(x=>x[1].length),grouped=!isG&&gsel==='all'&&groups.length>=2;
  $('grid').innerHTML=list.length?(grouped?groups.map(([k,arr])=>`<h3 class="grphead g-${k||'x'}"><span class="gdot"></span>${cat==='shoes'&&k?t('shoes')+' · ':''}${k?t(k):t('other')}<small>${arr.length}</small></h3>`+arr.map(card).join('')).join(''):list.map(card).join('')):(loaded?`<p class="msg" style="grid-column:1/-1">${t('none')}</p>`:'<div class="card skel"></div>'.repeat(8));
  const fr=P.slice().sort((a,b)=>(b.ts||0)-(a.ts||0)).slice(0,12);$('fresh').hidden=!fr.length;$('strip').innerHTML=fr.map(card).join('');if(pio)document.querySelectorAll('.card[data-id]').forEach(c=>pio.observe(c));
  $('openAcct').hidden=!DB.live;$('openAcct').textContent=U?((U.displayName||U.email||'').split(' ')[0]||'👤'):t('signIn');
  $('couponBox').innerHTML=U?(myC.filter(c=>!c.used).map(c=>`<b>${esc(c.id)}</b><small>-${c.percent}% ${esc(c.note||'')}</small>`).join('')||`<small>${t('noCoupons')}</small>`):'';
  $('getC').hidden=!DB.live||!!U;
  const bit=`<span class="lg"></span><b>NIKE FAMILY MALL</b><span class="lg"></span><b>${t('floor')}</b><span class="lg"></span><b>${t('ann')}</b>`;
  document.querySelectorAll('.track').forEach(e=>{const h=bit.repeat(3);e.innerHTML=h+h});
  $('logoRow').innerHTML='<span class="lg"></span>'.repeat(12);
  $('cnt').textContent=cart.reduce((a,i)=>a+i.qty,0);
  fillLogos();
  if(cur&&$('modal').classList.contains('open'))openP(cur.id,true);
  if($('drawer').classList.contains('open'))drawCart();
}
/* photos: the card only has a small thumbnail; the full photos are loaded when the product is opened (or when the mouse/finger is over the card) */
const cimgs=(p,c)=>{const f=PH[p.id],k=ck(c);if(f&&f.cvim[k]&&f.cvim[k].length)return f.cvim[k];const o=cvOf(p,c);if(o.im&&o.im.length)return o.im;const done=!DB.live||!c||(f&&f.ok&&f.ok['c_'+c]);return !done&&o.th?[o.th]:[]};
const gimgs=p=>{const f=PH[p.id];if(f&&f.imgs.length)return f.imgs;if(p.imgs&&p.imgs.length)return p.imgs;const a=f?Object.values(f.cvim).flat():[];return a.length?a:(p.img?[p.img]:[])};
/* load only the photo docs that are needed now: the general photos + the selected color (not every color) */
function need(id,c){if(!DB.live)return;const F=PH[id]||(PH[id]={imgs:[],cvim:{},got:{},ok:{}}),redraw=()=>{if(cur&&cur.id===id&&$('modal').classList.contains('open'))openP(id,true)};
 ['main',...(c?['c_'+c]:[])].forEach(key=>{if(F.got[key])return;F.got[key]=1;
  DB.photoDoc(id,key).then(d=>{if(d){if(key==='main')F.imgs=d.imgs||[];else F.cvim[key.slice(2)]=d.im||[]}F.ok[key]=1;redraw()}).catch(e=>{console.error('photo',key,e);F.ok[key]=1;redraw()})});
 /* nothing found in those docs: read the whole photos folder once, so every photo of every color shows */
 if(F.ok.main&&(!c||F.ok['c_'+c])&&!F.full){const p=P.find(x=>x.id===id);if(p&&!F.imgs.length&&!(c&&(F.cvim[c]||[]).length)&&!(p.imgs&&p.imgs.length)&&!((cvOf(p,c).im||[]).length)){F.full=1;DB.photos(id).then(r=>{F.imgs=r.imgs;F.cvim=r.cvim;redraw()}).catch(e=>console.error(e))}}}
const defCol=p=>{const f=cols(p).find(c=>!colorOut(p,c));return f==null?'':f};
let pfc=0;const pio='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){pio.unobserve(e.target);if(pfc++<30){const p=P.find(x=>x.id===e.target.dataset.id);if(p)need(p.id,defCol(p))}}}),{rootMargin:'150px'}):null;
document.addEventListener('pointerover',e=>{const c=e.target.closest&&e.target.closest('.card[data-id]');if(c){const p=P.find(x=>x.id===c.dataset.id);if(p)need(p.id,defCol(p))}});
function openP(id,keep){
  cur=P.find(p=>p.id===id);if(!cur)return;
  if(!keep){const f=cols(cur).find(c=>!colorOut(cur,c));sel={size:'',color:f==null?'':f,qty:1,i:0};history.pushState({pv:1},'')}
  need(id,sel.color);const F=PH[id]||{ok:{}},ld=DB.live&&!(F.ok.main&&(!sel.color||F.ok['c_'+sel.color]));
  const ci=cimgs(cur,sel.color),im=ci.length?ci:gimgs(cur);
  if(sel.i>=im.length)sel.i=0;
  const SL=szs(cur,sel.color).filter(Boolean),CL=(cur.colors||[]).filter(Boolean);
  const sOut=z=>sq(cur,sel.color,z)<=0,so=soldOut(cur)||colorOut(cur,sel.color);
  const spec=[[t('cat'),pcats(cur).map(c=>t(c)).join(lang==='en'?', ':'، ')],[t('color'),sel.color?cname(sel.color):'']].filter(r=>r[1]);
  $('box').innerHTML=`<button class="backb" data-close="1">${lang==='en'?'←':'→'} ${t('back2')}</button><div class="gal ${ld?'ld':''}">${ph({...cur,img:im[sel.i]||''})}${im.length>1?`<div class="ths">${im.map((s,n)=>`<button class="th ${n===sel.i?'on':''}" data-gi="${n}" style="background-image:url(${s})" aria-label="photo ${n+1}"></button>`).join('')}</div>`:''}</div><div class="body">
   <div class="cats">${pcats(cur).map(c=>`<span class="tag g-${c}">${t(c)}</span>`).join('')}${ptypes(cur).map(k=>`<span class="tag ty">${t(k)}</span>`).join('')}</div>
   <h2>${esc(pname(cur))}</h2>
   <p class="pricerow">${priceH(cur)}${pct(cur)?`<em class="badge">-${pct(cur)}%</em>`:''}</p>
   ${cur.desc&&(cur.desc[lang]||cur.desc.en||cur.desc.ku)?`<p class="desc">${esc(cur.desc[lang]||cur.desc.en||cur.desc.ku)}</p>`:''}
   ${CL.length?`<p class="sh"><b>${t('color')}</b>${sel.color?`<small>${esc(cname(sel.color))}</small>`:''}</p>
   <div class="ctiles">${CL.map(c=>{const th=cvOf(cur,c).th;return`<button class="ctile ${c===sel.color?'on':''} ${colorOut(cur,c)?'out':''}" data-color="${esc(c)}" title="${esc(cname(c))}" aria-label="${esc(cname(c))}"><span style="${th?`background-image:url(${th})`:`background:${cbg(c)}`}"></span></button>`}).join('')}</div>`:''}
   ${SL.length?`<p class="sh"><b>${t('selSize')}</b></p>
   <div class="sgrid">${SL.map(z=>`<button class="stile ${z===sel.size?'on':''} ${sOut(z)?'out':''}" data-size="${esc(z)}" ${sOut(z)?'disabled':''}>${esc(z)}</button>`).join('')}</div>`:''}
   ${so||!hasPrice(cur)?`<p class="${so?'soldmsg':'askmsg'}">${so?t('soldMsg'):t('askPriceMsg')}</p>`:`<div class="buyrow"><div class="qty"><button data-q="-1">−</button><span>${sel.qty}</span><button data-q="1">+</button></div></div>
   <p id="warn" style="color:#d62828;min-height:1.5em;margin-top:6px"></p>
   <button class="btn" id="addBtn">${t('add')} · ${fmt(eff(cur)*sel.qty)}</button>`}
   <a class="btn alt" style="text-align:center;margin-top:8px" target="_blank" rel="noopener" href="https://wa.me/${S.wa}?text=${encodeURIComponent(askMsg(cur,sel))}">💬 ${t('waAskBtn')}</a>
   ${spec.length?`<div class="spec"><b>${t('det')}</b>${spec.map(r=>`<div><span>${esc(r[0])}</span><span dir="auto">${esc(r[1])}</span></div>`).join('')}</div>`:''}
   <div class="qual"><b>${t('qualT')}</b><ul><li>${t('q1')}</li><li>${t('q2')}</li><li>${t('q3')}</li><li>${t('q4')}</li></ul></div></div>`;
  fillLogos();$('modal').classList.add('open');document.body.style.overflow='hidden';if(!keep)$('modal').scrollTop=0;
}
/* seasonal theme (Christmas / Black Friday / New Year) chosen in admin > Sale: colors, decorations and falling snow */
function applyTheme(){const th=salePct()&&S.sale.theme||'';if(document.body.dataset.theme===th&&(th===''||$('fx')))return;document.body.dataset.theme=th;let f=$('fx');if(f)f.remove();if(!th)return;
  const sym={xmas:['❄','❅','❆','❄'],bf:['%','✦','🏷️','%'],ny:['🎉','✨','🎊','⭐']}[th]||[];f=document.createElement('div');f.id='fx';f.setAttribute('aria-hidden','true');
  for(let i=0;i<34;i++){const e=document.createElement('span');e.textContent=sym[i%sym.length];e.style.cssText=`left:${Math.random()*100}%;font-size:${10+Math.random()*18}px;animation-duration:${6+Math.random()*9}s;animation-delay:${-Math.random()*12}s;opacity:${.55+Math.random()*.45}`;f.appendChild(e)}
  document.body.appendChild(f)}
function cacheSave(){try{store.set('nfm_pc',P.map(p=>{const q={...p};delete q.imgs;if(q.cv){q.cv=JSON.parse(JSON.stringify(q.cv));for(const k in q.cv)delete q.cv[k].im}return q}))}catch(e){try{localStorage.removeItem('nfm_pc')}catch(x){}}try{const{pass,...c}=S;store.set('nfm_sc',c)}catch(e){}}
function drawCart(){
  let sum=0;
  const rows=cart.map((i,n)=>{const p=P.find(x=>x.id===i.id);if(!p)return'';const so=itemOut(p,i);if(!so)sum+=eff(p)*i.qty;
    return`<div class="row ${so?'so':''}"><div>${esc(pname(p))}<br><small>${esc([i.size,i.color?cname(i.color):''].filter(Boolean).join(' · '))}</small>
    ${so?`<div class="soldtxt">${t('soldOut')}</div>`:`<div class="qty sm"><button data-cq="${n}:-1">−</button><span>${i.qty}</span><button data-cq="${n}:1">+</button></div>`}</div>
    <div>${so?'':fmt(eff(p)*i.qty)} <button class="x" data-rm="${n}">×</button></div></div>`}).join('');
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
  const items=cart.map(i=>{const p=P.find(x=>x.id===i.id);if(!p||itemOut(p,i))return null;sum+=eff(p)*i.qty;return{id:p.id,n:p.n,size:i.size,color:i.color,qty:i.qty,price:eff(p)}}).filter(Boolean);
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
const closeAll=()=>{document.querySelectorAll('.modal,.drawer').forEach(x=>x.classList.remove('open'));if($('splash').classList.contains('out'))document.body.style.overflow=''};
window.addEventListener('popstate',closeAll);
const saveCart=()=>{store.set('nfm2_cart',cart);render()};
function send(){
  let sum=0;
  const lines=cart.map(i=>{const p=P.find(x=>x.id===i.id);if(!p||itemOut(p,i))return'';sum+=eff(p)*i.qty;
    return`• ${pname(p)} ${i.size?'| '+t('size')+': '+i.size+' ':''}${i.color?'| '+t('color')+': '+cname(i.color)+' ':''}| ×${i.qty} | ${fmt(eff(p)*i.qty)}\n  ${prodLink(p)}`});
  const cp=selC;
  const msg=`${t('store')}\n${lines.filter(Boolean).join('\n')}\n${t('total')}: ${fmt(sum)}${cp?'\n'+t('yourC')+': '+cp:''}`;
  window.open('https://wa.me/'+S.wa+'?text='+encodeURIComponent(msg),'_blank');
}

/* ----- splash ----- */
function hideSplash(){$('splash').classList.add('out');document.body.style.overflow='';}
document.body.style.overflow='hidden';setTimeout(hideSplash,3200);

/* ----- music: YouTube link comes from the admin ----- */
let yp=null,want=false;
const ytId=u=>{const m=String(u||'').match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);return m?m[1]:''};
function initMusic(){
  const id=ytId(S.yt);$('music').hidden=!id;$('mOpen').hidden=true;if(!id)return;
  const mk=()=>{yp=new YT.Player('ytbox',{width:220,height:124,videoId:id,playerVars:{playsinline:1,controls:0,rel:0,loop:1,playlist:id},
    events:{onReady:()=>{if(want)yp.playVideo()},onStateChange:e=>{$('mPlay').textContent=e.data===1?'⏸':'▶'}}})};
  if(window.YT&&YT.Player)mk();else{window.onYouTubeIframeAPIReady=mk;const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';document.head.appendChild(s)}
}

document.addEventListener('click',e=>{
  const g=s=>e.target.closest(s);
  if(g('#enter')){want=true;if(yp&&yp.playVideo)yp.playVideo();hideSplash()}
  else if(g('#mPlay')){if(yp&&yp.getPlayerState)yp.getPlayerState()===1?yp.pauseVideo():yp.playVideo();else want=true}
  else if(g('#mClose')){if(yp&&yp.pauseVideo)yp.pauseVideo();want=false;$('music').hidden=true;$('mOpen').hidden=false}
  else if(g('#mOpen')){$('music').hidden=false;$('mOpen').hidden=true}
  else if(g('[data-sub]')){sub=g('[data-sub]').dataset.sub;render()}
  else if(g('[data-gen]')){gen=g('[data-gen]').dataset.gen;sub='all';render()}
  else if(g('[data-c]')){const nc=g('[data-c]').dataset.c;if(nc!==cat){sub='all';gen='all'}cat=nc;render();if(g('[data-go]'))$('shop').scrollIntoView({behavior:'smooth'})}
  else if(g('#getC')||g('#openAcct')){openAcct()}
  else if(g('#googleGo')){oauth('google')}
  else if(g('[data-amode]')){acctMode=g('[data-amode]').dataset.amode;openAcct()}
  else if(g('#authGo')){authGo()}
  else if(g('#resendV')){const b=g('#resendV');DB.resendVerify().then(()=>{b.parentElement.textContent=t('verifySent')}).catch(x=>{b.parentElement.textContent=x.message})}
  else if(g('#forgot')){const em=($('aEmail').value||'').trim(),er=$('aerr');if(!em){er.style.color='#d62828';er.textContent=t('enterEmail');return}DB.reset(em).then(()=>{er.style.color='#2a9d4b';er.textContent=t('resetSent')}).catch(x=>{er.style.color='#d62828';er.textContent=x.message})}
  else if(g('#signOut')){DB.signOut().then(closeAll)}
  else if(g('#place')){place()}
  else if(g('.card')){openP(g('.card').dataset.id)}
  else if(g('[data-gi]')){sel.i=+g('[data-gi]').dataset.gi;openP(cur.id,true)}
  else if(g('[data-size]')){sel.size=g('[data-size]').dataset.size;openP(cur.id,true)}
  else if(g('[data-color]')){sel.color=g('[data-color]').dataset.color;sel.i=0;need(cur.id,sel.color);if(!szs(cur,sel.color).includes(sel.size)||sq(cur,sel.color,sel.size)<=0)sel.size='';openP(cur.id,true)}
  else if(g('[data-q]')){const mx=maxFor(cur,sel.color,sel.size),w=sel.qty+ +g('[data-q]').dataset.q;sel.qty=Math.max(1,Math.min(mx,w));openP(cur.id,true);if(w>mx&&$('warn'))$('warn').textContent=t('maxQ')}
  else if(g('#addBtn')){
    if((szs(cur,sel.color).filter(Boolean).length&&!sel.size)||(cur.colors&&cur.colors.length&&!sel.color)){$('warn').textContent=t('pick');return}
    if(soldOut(cur)||sq(cur,sel.color,sel.size)<=0||!hasPrice(cur))return;
    const f=cart.find(i=>i.id===cur.id&&i.size===sel.size&&i.color===sel.color);
    f?f.qty=Math.min(maxFor(cur,sel.color,sel.size),f.qty+sel.qty):cart.push({id:cur.id,size:sel.size,color:sel.color,qty:sel.qty});
    $('modal').classList.remove('open');saveCart();$('drawer').classList.add('open');drawCart();
  }
  else if(g('[data-cq]')){const[n,d]=g('[data-cq]').dataset.cq.split(':');const pp=P.find(x=>x.id===cart[n].id);cart[n].qty=Math.max(1,Math.min(pp?maxFor(pp,cart[n].color,cart[n].size):50,cart[n].qty+ +d));saveCart()}
  else if(g('[data-rm]')){cart.splice(+g('[data-rm]').dataset.rm,1);saveCart()}
  else if(g('#openCart')){$('drawer').classList.add('open');drawCart()}
  else if(g('#send')){send()}
  else if(g('#top2')){window.scrollTo({top:0,behavior:'smooth'})}
  else if(g('[data-close]')||e.target.classList.contains('modal')){history.state&&history.state.pv?history.back():closeAll()}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll();if(e.key==='Enter'&&e.target.id==='aPass')authGo()});
document.addEventListener('input',e=>{if(e.target.id==='oPhone')store.set('nfm_phone',e.target.value);if(e.target.id==='oNote')oNote=e.target.value});
document.addEventListener('change',e=>{if(e.target.id==='oCoupon'){selC=e.target.value;drawCart()}});
$('q').addEventListener('input',render);
window.addEventListener('scroll',()=>$('top2').classList.toggle('show',scrollY>600),{passive:true});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:0,rootMargin:'0px 0px -4% 0px'});
document.querySelectorAll('.rv').forEach(x=>io.observe(x));

{const cp=store.get('nfm_pc',null),cs=store.get('nfm_sc',null);if(DB.live&&cp&&cp.length){P=cp;loaded=true}if(DB.live&&cs)S={...DEF,...cs}}
applyLang();render();
(async()=>{try{[P,S]=await Promise.all([DB.products(all=>{P=all;loaded=true;render()}),DB.settings()]);if(DB.live)cacheSave()}catch(e){console.error(e)}loaded=true;render();initMusic();
  const m=location.search.match(/[?&]p=([^&]+)/);if(m){const id=decodeURIComponent(m[1]);if(P.find(x=>x.id===id)){hideSplash();openP(id)}}})();
DB.onUser(async u=>{U=u;myC=u?await DB.myCoupons(u.uid).catch(()=>[]):[];
  if(u){const pr=await DB.profile(u.uid).catch(()=>({}));if(pr.phone&&!store.get('nfm_phone',''))store.set('nfm_phone',pr.phone);if(pr.address&&!oNote)oNote=pr.address}
  render()});

/* hidden way to the admin page: tap the logo in the footer 5 times (works on phones). If you rename admin.html, change it here too. */
let tapN=0,tapT;
document.addEventListener('click',e=>{if(e.target.closest('footer .logo')){tapN++;clearTimeout(tapT);tapT=setTimeout(()=>tapN=0,1500);if(tapN>=5)location.href='admin.html'}});
