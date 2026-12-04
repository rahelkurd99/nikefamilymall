/* store.js - the customer page */
document.documentElement.classList.add('js');
const $=id=>document.getElementById(id);
let P=[],S={...DEF},cat='all',cart=store.get('nfm2_cart',[]),cur=null,sel={size:'',color:'',qty:1,i:0};
const pct=p=>p.old>p.price?Math.round((1-p.price/p.old)*100):0;
const dots=(p)=>p.colors.map(c=>`<span class="dot" style="background:${COLORS[c]}" title="${t(c)}"></span>`).join('');
const ph=p=>`<div class="ph" style="${p.img?`background-image:url(${p.img})`:''}">${p.img?'':'<span class="lg"></span>'}${pct(p)?`<em class="badge">-${pct(p)}%</em>`:''}</div>`;

function render(){
  $('fAddr').textContent=S.addr;$('fAddr2').textContent=S.addr+(S.phone?' · '+S.phone:'');$('fHours').textContent=S.hours;
  const wa='https://wa.me/'+S.wa;
  $('mapL').href=S.map||'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(S.addr);
  $('callL').href=S.phone?'tel:'+S.phone:wa;
  [['igL',S.ig],['fbL',S.fb]].forEach(([i,u])=>{$(i).href=u||'#';$(i).style.display=u?'':'none'});
  document.querySelectorAll('.waL').forEach(a=>a.href=wa);
  $('tiles').innerHTML=CATS.map(c=>`<button class="tile" data-c="${c}" data-go="1"><span class="lg"></span>${t(c)}</button>`).join('');
  $('chips').innerHTML=['all',...CATS,'sale'].map(c=>`<button class="chip ${c===cat?'on':''}" data-c="${c}">${t(c)}</button>`).join('');
  const q=$('q').value.trim().toLowerCase();
  const list=P.filter(p=>(cat==='all'||p.cat===cat||(cat==='sale'&&pct(p)))&&(!q||Object.values(p.n).join(' ').toLowerCase().includes(q)));
  $('grid').innerHTML=list.length?list.map(p=>`<button class="card" data-id="${esc(p.id)}">${ph(p)}
    <div class="info"><div>${esc(pname(p))}</div><span class="price">${fmt(p.price)}</span>${p.old>p.price?`<span class="old">${fmt(p.old)}</span>`:''}
    <div class="dots">${dots(p)}</div></div></button>`).join(''):`<p class="msg" style="grid-column:1/-1">${t('none')}</p>`;
  const cp=store.get('nfm2_coupon','');$('couponBox').innerHTML=cp?`<small>${t('yourC')}</small><b>${cp}</b><small>${t('coffee')}</small>`:'';
  $('getC').style.display=cp?'none':'';
  const bit=`<span class="lg"></span><b>NIKE FAMILY MALL</b><span class="lg"></span><b>${t('floor')}</b><span class="lg"></span><b>${t('ann')}</b>`;
  document.querySelectorAll('.track').forEach(e=>{const h=bit.repeat(3);e.innerHTML=h+h});
  $('logoRow').innerHTML='<span class="lg"></span>'.repeat(12);
  $('cnt').textContent=cart.reduce((a,i)=>a+i.qty,0);
  fillLogos();
  if(cur&&$('modal').classList.contains('open'))openP(cur.id,true);
  if($('drawer').classList.contains('open'))drawCart();
}
function openP(id,keep){
  cur=P.find(p=>p.id===id);if(!cur)return;
  if(!keep)sel={size:'',color:'',qty:1,i:0};
  const im=cur.imgs&&cur.imgs.length?cur.imgs:(cur.img?[cur.img]:[]);
  $('box').innerHTML=`<div class="gal">${ph({...cur,img:im[sel.i]||''})}${im.length>1?`<div class="ths">${im.map((s,n)=>`<button class="th ${n===sel.i?'on':''}" data-gi="${n}" style="background-image:url(${s})" aria-label="photo ${n+1}"></button>`).join('')}</div>`:''}</div><div class="body">
   <button class="x" data-close="1" aria-label="close">×</button>
   <h2>${esc(pname(cur))}</h2>
   <p><span class="price">${fmt(cur.price)}</span>${cur.old>cur.price?`<span class="old">${fmt(cur.old)}</span>`:''}</p>
   <p style="margin-top:12px"><b>${t('size')}</b></p>
   <div>${cur.sizes.map(s=>`<button class="pill ${s===sel.size?'on':''}" data-size="${esc(s)}">${esc(s)}</button>`).join('')}</div>
   <p style="margin-top:12px"><b>${t('color')}</b></p>
   <div class="sw" style="gap:10px">${cur.colors.map(c=>`<button class="dot ${c===sel.color?'on':''}" data-color="${c}" style="background:${COLORS[c]};width:28px;height:28px;padding:0" title="${t(c)}" aria-label="${t(c)}"></button>`).join('')}</div>
   <p style="margin-top:12px"><b>${t('qty')}</b></p>
   <div class="qty"><button data-q="-1">−</button><span>${sel.qty}</span><button data-q="1">+</button></div>
   <p id="warn" style="color:#d62828;min-height:1.5em;margin-top:8px"></p>
   <button class="btn" id="addBtn">${t('add')} · ${fmt(cur.price*sel.qty)}</button></div>`;
  fillLogos();$('modal').classList.add('open');
}
function drawCart(){
  let sum=0;
  const rows=cart.map((i,n)=>{const p=P.find(x=>x.id===i.id);if(!p)return'';sum+=p.price*i.qty;
    return`<div class="row"><div>${esc(pname(p))}<br><small>${esc(i.size)} · ${t(i.color)}</small>
    <div class="qty sm"><button data-cq="${n}:-1">−</button><span>${i.qty}</span><button data-cq="${n}:1">+</button></div></div>
    <div>${fmt(p.price*i.qty)} <button class="x" data-rm="${n}">×</button></div></div>`}).join('');
  $('drawer').innerHTML=`<div class="row"><b>${t('cart')}</b><button class="x" data-close="1">×</button></div>
   ${rows||`<p class="msg">${t('empty')}</p>`}
   ${rows?`<div class="row"><b>${t('total')}</b><b>${fmt(sum)}</b></div><button class="btn" id="send">${t('order')}</button>`:''}`;
}
const saveCart=()=>{store.set('nfm2_cart',cart);render()};
function send(){
  let sum=0;
  const lines=cart.map(i=>{const p=P.find(x=>x.id===i.id);if(!p)return'';sum+=p.price*i.qty;
    return`• ${pname(p)} | ${t('size')}: ${i.size} | ${t('color')}: ${t(i.color)} | ×${i.qty} | ${fmt(p.price*i.qty)}`});
  const cp=store.get('nfm2_coupon','');
  const msg=`${t('store')}\n${lines.join('\n')}\n${t('total')}: ${fmt(sum)}${cp?'\n'+t('yourC')+': '+cp:''}`;
  window.open('https://wa.me/'+S.wa+'?text='+encodeURIComponent(msg),'_blank');
}

/* ----- splash ----- */
function hideSplash(){$('splash').classList.add('out');document.body.style.overflow='';}
document.body.style.overflow='hidden';setTimeout(hideSplash,7000);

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
  else if(g('[data-c]')){cat=g('[data-c]').dataset.c;render();if(g('[data-go]'))$('shop').scrollIntoView({behavior:'smooth'})}
  else if(g('#getC')){const c='NFM-'+Math.random().toString(36).slice(2,6).toUpperCase();store.set('nfm2_coupon',c);DB.addCoupon(c).catch(()=>{});render()}
  else if(g('.card')){openP(g('.card').dataset.id)}
  else if(g('[data-gi]')){sel.i=+g('[data-gi]').dataset.gi;openP(cur.id,true)}
  else if(g('[data-size]')){sel.size=g('[data-size]').dataset.size;openP(cur.id,true)}
  else if(g('[data-color]')){sel.color=g('[data-color]').dataset.color;openP(cur.id,true)}
  else if(g('[data-q]')){sel.qty=Math.max(1,Math.min(50,sel.qty+ +g('[data-q]').dataset.q));openP(cur.id,true)}
  else if(g('#addBtn')){
    if(!sel.size||!sel.color){$('warn').textContent=t('pick');return}
    const f=cart.find(i=>i.id===cur.id&&i.size===sel.size&&i.color===sel.color);
    f?f.qty+=sel.qty:cart.push({id:cur.id,size:sel.size,color:sel.color,qty:sel.qty});
    $('modal').classList.remove('open');saveCart();$('drawer').classList.add('open');drawCart();
  }
  else if(g('[data-cq]')){const[n,d]=g('[data-cq]').dataset.cq.split(':');cart[n].qty=Math.max(1,cart[n].qty+ +d);saveCart()}
  else if(g('[data-rm]')){cart.splice(+g('[data-rm]').dataset.rm,1);saveCart()}
  else if(g('#openCart')){$('drawer').classList.add('open');drawCart()}
  else if(g('#send')){send()}
  else if(g('#top2')){window.scrollTo({top:0,behavior:'smooth'})}
  else if(g('[data-close]')||e.target===$('modal')){$('modal').classList.remove('open');$('drawer').classList.remove('open')}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('modal').classList.remove('open');$('drawer').classList.remove('open')}});
$('q').addEventListener('input',render);
window.addEventListener('scroll',()=>$('top2').classList.toggle('show',scrollY>600),{passive:true});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.08});
document.querySelectorAll('.rv').forEach(x=>io.observe(x));

applyLang();render();
(async()=>{try{[P,S]=await Promise.all([DB.products(),DB.settings()])}catch(e){console.error(e)}render();initMusic()})();
