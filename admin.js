/* admin.js - ONLY the admin sees this: orders, products, song, coupons, settings */
let editing=null,imgs=[],ok=false,gUser=null,list=[],S={},orders=[],users=[],coups=[],unsub=null;
const app=document.getElementById('app'),$=id=>document.getElementById(id),v=id=>$(id).value.trim();

async function render(){
  if(!ok){loginView();return}
  try{
    [list,S]=await Promise.all([DB.products(),DB.settings()]);
    if(DB.live){[users,coups]=await Promise.all([DB.users(),DB.coupons()])}
  }catch(e){app.innerHTML='<div class="panel">'+esc(e.message)+'</div>';return}
  panel();
}
function loginView(){
  app.innerHTML=`<div class="panel">${gUser?`<p style="color:#d62828">${t('noAccess')}</p>`:''}
   ${DB.live?`<label>${t('email')}</label><input id="em" type="email" dir="ltr" autocomplete="username">`:`<p>${t('demo')}</p>`}
   <label>${t('pass')}</label><input type="password" id="pw" autocomplete="current-password"><p id="err" style="color:#d62828"></p>
   <button class="btn" id="go">${t('login')}</button>${gUser?`<button class="btn alt" id="out">${t('logout')}</button>`:''}</div>`;
}
const ordersHtml=()=>orders.length?orders.map(o=>`<div class="ord ${o.status==='pending'?'fresh':''}">
  <div class="row"><b>${esc(o.name||o.email)}</b><small>${new Date(o.ts).toLocaleString()}</small></div>
  <small dir="ltr">${esc(o.email)} · <a href="tel:${esc(o.phone)}">${esc(o.phone)}</a></small>
  ${o.note?`<div>📍 ${esc(o.note)}</div>`:''}
  <ul>${o.items.map(i=>`<li>${esc((i.n&&(i.n[lang]||i.n.en))||'')} · ${esc(i.size)} · ${t(i.color)} · ×${i.qty} · ${fmt(i.price*i.qty)}</li>`).join('')}</ul>
  <div class="row"><b>${fmt(o.total)}</b>${o.coupon?`<small>🎟 ${esc(o.coupon)} (-${o.percent}%)</small>`:''}
  <select data-st="${esc(o.id)}">${['pending','approved','completed','cancelled'].map(s=>`<option value="${s}" ${o.status===s?'selected':''}>${t('s_'+s)}</option>`).join('')}</select></div></div>`).join(''):'<p class="msg">—</p>';
function ordersCount(){const n=orders.filter(o=>o.status==='pending').length,c=$('ocnt');if(c)c.textContent=n?`(${n} ${t('s_pending')})`:'';document.title=(n?`(${n}) `:'')+'Admin'}

const prevHtml=()=>imgs.map((s,i)=>`<div class="pv"><div class="thumb" style="background-image:url(${s})"></div><button class="x" data-rmimg="${i}" aria-label="remove">×</button>${i?'':'<small>★</small>'}</div>`).join('');
function form(p){
  const sel=p?p.colors:[];
  return`<div class="panel"><h2>${p?t('editP'):t('addP')}</h2>
   <label>${t('nKu')}</label><input id="nku" dir="rtl" value="${esc(p?.n.ku)}">
   <label>${t('nEn')}</label><input id="nen" dir="ltr" value="${esc(p?.n.en)}">
   <label>${t('nAr')}</label><input id="nar" dir="rtl" value="${esc(p?.n.ar)}">
   <label>${t('cat')}</label><select id="cat">${CATS.map(c=>`<option value="${c}" ${p?.cat===c?'selected':''}>${t(c)}</option>`).join('')}</select>
   <label>${t('price')}</label><input id="price" type="number" min="0" step="0.01" value="${p?.price||''}">
   <label>${t('old')}</label><input id="old" type="number" min="0" step="0.01" value="${p?.old||''}">
   <label>${t('sizes')}</label><input id="sizes" dir="ltr" placeholder="S, M, L, XL  /  40, 41, 42" value="${esc(p?.sizes.join(', '))}">
   <label>${t('colors')}</label><div class="sw">${Object.keys(COLORS).map(c=>`<label><input type="checkbox" class="col" value="${c}" ${sel.includes(c)?'checked':''}><span class="dot" style="background:${COLORS[c]}"></span>${t(c)}</label>`).join('')}</div>
   <label>${t('img')} (max 6)</label><input type="file" id="file" accept="image/*" multiple>
   <div class="prevs" id="prev">${prevHtml()}</div>
   <p id="err" style="color:#d62828"></p>
   <div style="display:flex;gap:8px"><button class="btn" id="save">${t('save')}</button>${p?`<button class="btn alt" id="cancel">${t('cancel')}</button>`:''}</div></div>`;
}
const couponsPanel=()=>`<div class="panel"><h2>🎟 ${t('coupons')}</h2>
  <label>${t('customer')}</label><select id="cu">${users.map(u=>`<option value="${esc(u.id)}">${esc(u.name||'')} · ${esc(u.email||'')}</option>`).join('')}</select>
  <label>${t('percent')}</label><input id="cp" type="number" min="1" max="100" value="10">
  <label>${t('noteC')}</label><input id="cn">
  <button class="btn" id="mkC">${t('create')}</button>
  ${coups.map(c=>`<div class="row"><div><b dir="ltr">${esc(c.id)}</b><br><small>${esc(c.name||'')} · ${esc(c.email||'')}</small></div><small>-${c.percent}% ${esc(c.note||'')}</small>
  <div><button class="pill" data-cused="${esc(c.id)}">${c.used?'↩':t('used')}</button><button class="pill" data-cdel="${esc(c.id)}">${t('del')}</button></div></div>`).join('')}</div>`;
const catPanel=()=>`<div class="panel"><h2>${t('catPhotos')}</h2><div class="prevs">${['hero','p1','p2',...CATS].map(c=>{const cm=(S.catImg||{})[c],im=cm||DEFIMG[c];return`<div style="display:grid;gap:4px;justify-items:center"><b>${t(c)}</b><div class="pv"><div class="thumb" style="width:80px;height:80px;${im?`background-image:url(${im})`:''}"></div>${cm?`<button class="x" data-catrm="${c}">×</button>`:''}</div><input type="file" accept="image/*" data-cat="${c}" style="width:110px"></div>`}).join('')}</div><p id="catMsg" style="color:#2a9d4b"></p></div>`;
function panel(){
  const L=DB.live;
  app.innerHTML=(L?'':`<div class="panel" style="background:#fff4e5">${t('demo')}</div>`)+
  (L?`<div class="panel"><h2>${t('orders')} <span id="ocnt"></span></h2><div id="orders" style="display:grid;gap:10px">${ordersHtml()}</div></div>`:'')+
  `<div class="panel"><h2>♫ ${t('yt')}</h2><input id="yt" dir="ltr" placeholder="https://www.youtube.com/watch?v=..." value="${esc(S.yt)}">
   <button class="btn" id="saveSong">${t('save')}</button><p id="songMsg" style="color:#2a9d4b"></p></div>`+
  form(editing)+`<div class="panel"><h2>${t('list')} (${list.length})</h2>
   ${list.map(p=>`<div class="row"><div style="display:flex;gap:10px;align-items:center"><div class="thumb" style="${p.img?`background-image:url(${p.img})`:''}"></div><div>${esc(pname(p))}<br><small>${t(p.cat)} · ${fmt(p.price)}</small></div></div>
   <div><button class="pill" data-edit="${esc(p.id)}">${t('edit')}</button><button class="pill" data-del="${esc(p.id)}">${t('del')}</button></div></div>`).join('')}</div>`+
  (L?couponsPanel():'')+
  catPanel()+
  `<div class="panel"><h2>${t('set')}</h2>
   <label>${t('wa')}</label><input id="wa" dir="ltr" value="${esc(S.wa)}">
   <label>${t('phone')}</label><input id="ph" dir="ltr" value="${esc(S.phone)}">
   <label>${t('ig')}</label><input id="ig" dir="ltr" placeholder="https://instagram.com/..." value="${esc(S.ig)}">
   <label>${t('fb')}</label><input id="fb" dir="ltr" placeholder="https://facebook.com/..." value="${esc(S.fb)}">
   <label>${t('map')}</label><input id="mp" dir="ltr" value="${esc(S.map)}">
   <label>${t('addr')}</label><input id="addr" value="${esc(S.addr)}">
   <label>${t('hours')}</label><input id="hrs" value="${esc(S.hours)}">
   ${L?'':`<label>${t('newPass')}</label><input id="np" type="password">`}
   <button class="btn" id="saveSet">${t('save')}</button><p id="setMsg" style="color:#2a9d4b"></p>
   <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn alt" id="exp">${t('exp')}</button>
   <label class="btn alt">${t('imp')}<input type="file" id="imp" accept=".json" hidden></label>
   <button class="btn danger" id="out">${t('logout')}</button></div></div>`;
  ordersCount();
}
/* shrink the photo so it is small enough to store */
function readImg(file,max=520){return new Promise(r=>{const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{
  const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;
  c.getContext('2d').drawImage(im,0,0,c.width,c.height);r(c.toDataURL('image/jpeg',.72))};im.src=fr.result};fr.readAsDataURL(file)})}

document.addEventListener('click',async e=>{
  const g=s=>e.target.closest(s);
  try{
  if(g('#go')){const r=await DB.login(DB.live?v('em'):'',v('pw'));if(!r)$('err').textContent=t('wrong');else if(!DB.live){ok=true;render()}}
  else if(g('#out')){await DB.logout();if(!DB.live){ok=false;render()}}
  else if(g('#save')){
    const price=+v('price'),sizes=v('sizes').split(',').map(x=>x.trim()).filter(Boolean),colors=[...document.querySelectorAll('.col:checked')].map(c=>c.value);
    if(!v('nku')||!v('nen')||!v('nar')||!price||!sizes.length||!colors.length){$('err').textContent=t('fill');return}
    await DB.saveProduct({id:editing?editing.id:'',ts:editing?editing.ts:0,cat:v('cat'),n:{ku:v('nku'),en:v('nen'),ar:v('nar')},price,old:+v('old')||0,sizes,colors,imgs,img:imgs[0]||''});
    editing=null;imgs=[];await render();window.scrollTo(0,0);
  }
  else if(g('[data-rmimg]')){imgs.splice(+g('[data-rmimg]').dataset.rmimg,1);$('prev').innerHTML=prevHtml()}
  else if(g('#cancel')){editing=null;imgs=[];panel()}
  else if(g('[data-edit]')){editing=list.find(p=>p.id===g('[data-edit]').dataset.edit);imgs=editing.imgs&&editing.imgs.length?[...editing.imgs]:(editing.img?[editing.img]:[]);panel();window.scrollTo(0,0)}
  else if(g('[data-del]')){if(confirm(t('sure'))){await DB.delProduct(g('[data-del]').dataset.del);render()}}
  else if(g('#mkC')){const u=users.find(x=>x.id===v('cu'));if(!u)return;await DB.createCoupon({uid:u.id,email:u.email||'',name:u.name||'',percent:Math.min(100,+v('cp')||10),note:v('cn')});await render()}
  else if(g('[data-cused]')){const c=coups.find(x=>x.id===g('[data-cused]').dataset.cused);await DB.setCoupon(c.id,{used:!c.used});await render()}
  else if(g('[data-cdel]')){if(confirm(t('sure'))){await DB.delCoupon(g('[data-cdel]').dataset.cdel);await render()}}
  else if(g('[data-catrm]')){S.catImg={...(S.catImg||{}),[g('[data-catrm]').dataset.catrm]:''};await DB.saveSettings({catImg:S.catImg});panel()}
  else if(g('#saveSong')){await DB.saveSettings({yt:v('yt')});$('songMsg').textContent=t('saved')}
  else if(g('#saveSet')){const s={wa:v('wa'),phone:v('ph'),ig:v('ig'),fb:v('fb'),map:v('mp'),addr:v('addr'),hours:v('hrs')};
    if(!DB.live&&$('np')&&v('np'))s.pass=v('np');await DB.saveSettings(s);$('setMsg').textContent=t('saved')}
  else if(g('#exp')){const a=document.createElement('a');const s={...S};delete s.pass;a.href=URL.createObjectURL(new Blob([JSON.stringify({p:list,s})],{type:'application/json'}));a.download='nike-family-mall-backup.json';a.click()}
  }catch(err){alert(err.message)}
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.target.id==='pw'))$('go').click()});
document.addEventListener('change',async e=>{
  try{
  if(e.target.dataset&&e.target.dataset.st){const o=orders.find(x=>x.id===e.target.dataset.st);await DB.setStatus(o,e.target.value)}
  if(e.target.dataset&&e.target.dataset.cat&&e.target.files[0]){S.catImg={...(S.catImg||{}),[e.target.dataset.cat]:await readImg(e.target.files[0],e.target.dataset.cat==='hero'?1000:520)};await DB.saveSettings({catImg:S.catImg});panel();$('catMsg').textContent=t('saved')}
  if(e.target.id==='file'){for(const f of e.target.files){if(imgs.length>=6)break;imgs.push(await readImg(f))}e.target.value='';$('prev').innerHTML=prevHtml()}
  if(e.target.id==='imp'&&e.target.files[0]){const d=JSON.parse(await e.target.files[0].text());for(const p of d.p)await DB.saveProduct(p);if(d.s)await DB.saveSettings(d.s);render()}
  }catch(err){alert(err.message)}
});
applyLang();
DB.onAdmin((isAdm,u)=>{
  ok=isAdm;gUser=u;
  if(isAdm&&DB.live&&!unsub)unsub=DB.watchOrders(os=>{orders=os;const el=$('orders');if(el)el.innerHTML=ordersHtml();ordersCount()});
  if(!isAdm&&unsub){unsub();unsub=null;orders=[]}
  render();
});
