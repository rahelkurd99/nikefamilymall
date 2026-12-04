/* admin.js - add / edit / delete products, change the song, settings, coupons */
let editing=null,imgs=[],ok=false,list=[],S={},coup=[];
const app=document.getElementById('app'),$=id=>document.getElementById(id),v=id=>$(id).value.trim();

async function render(){
  if(!ok){loginView();return}
  try{[list,S]=await Promise.all([DB.products(),DB.settings()]);coup=await DB.coupons().catch(()=>[])}catch(e){app.innerHTML='<div class="panel">'+esc(e.message)+'</div>';return}
  panel();
}
function loginView(){
  app.innerHTML=`<div class="panel">${DB.live?`<label>${t('email')}</label><input id="em" type="email" dir="ltr">`:`<p>${t('demo')}</p>`}
   <label>${t('pass')}</label><input type="password" id="pw"><p id="err" style="color:#d62828"></p><button class="btn" id="go">${t('login')}</button></div>`;
}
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
function panel(){
  app.innerHTML=(DB.live?'':`<div class="panel" style="background:#fff4e5">${t('demo')}</div>`)+
  `<div class="panel"><h2>♫ ${t('yt')}</h2><input id="yt" dir="ltr" placeholder="https://www.youtube.com/watch?v=..." value="${esc(S.yt)}">
   <button class="btn" id="saveSong">${t('save')}</button><p id="songMsg" style="color:#2a9d4b"></p></div>`+
  form(editing)+`<div class="panel"><h2>${t('list')} (${list.length})</h2>
   ${list.map(p=>`<div class="row"><div style="display:flex;gap:10px;align-items:center"><div class="thumb" style="${p.img?`background-image:url(${p.img})`:''}"></div><div>${esc(pname(p))}<br><small>${t(p.cat)} · ${fmt(p.price)}</small></div></div>
   <div><button class="pill" data-edit="${esc(p.id)}">${t('edit')}</button><button class="pill" data-del="${esc(p.id)}">${t('del')}</button></div></div>`).join('')}</div>
   <div class="panel"><h2>${t('coupons')} (${coup.length})</h2>
   ${coup.map(c=>`<div class="row"><b dir="ltr">${esc(c.id)}</b><small>${new Date(c.ts).toLocaleDateString()}</small><button class="pill" data-used="${esc(c.id)}">${t('used')}</button></div>`).join('')}</div>
   <div class="panel"><h2>${t('set')}</h2>
   <label>${t('wa')}</label><input id="wa" dir="ltr" value="${esc(S.wa)}">
   <label>${t('phone')}</label><input id="ph" dir="ltr" value="${esc(S.phone)}">
   <label>${t('ig')}</label><input id="ig" dir="ltr" placeholder="https://instagram.com/..." value="${esc(S.ig)}">
   <label>${t('fb')}</label><input id="fb" dir="ltr" placeholder="https://facebook.com/..." value="${esc(S.fb)}">
   <label>${t('map')}</label><input id="mp" dir="ltr" value="${esc(S.map)}">
   <label>${t('addr')}</label><input id="addr" value="${esc(S.addr)}">
   <label>${t('hours')}</label><input id="hrs" value="${esc(S.hours)}">
   ${DB.live?'':`<label>${t('newPass')}</label><input id="np" type="password">`}
   <button class="btn" id="saveSet">${t('save')}</button><p id="setMsg" style="color:#2a9d4b"></p>
   <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn alt" id="exp">${t('exp')}</button>
   <label class="btn alt">${t('imp')}<input type="file" id="imp" accept=".json" hidden></label>
   <button class="btn danger" id="out">${t('logout')}</button></div></div>`;
}
/* shrink the photo so it is small enough to store */
function readImg(file){return new Promise(r=>{const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{
  const k=Math.min(1,520/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;
  c.getContext('2d').drawImage(im,0,0,c.width,c.height);r(c.toDataURL('image/jpeg',.72))};im.src=fr.result};fr.readAsDataURL(file)})}

document.addEventListener('click',async e=>{
  const g=s=>e.target.closest(s);
  try{
  if(g('#go')){if(await DB.login(DB.live?v('em'):'',v('pw'))){ok=true;render()}else $('err').textContent=t('wrong')}
  else if(g('#out')){DB.logout();ok=false;render()}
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
  else if(g('[data-used]')){await DB.delCoupon(g('[data-used]').dataset.used);render()}
  else if(g('#saveSong')){await DB.saveSettings({yt:v('yt')});$('songMsg').textContent=t('saved')}
  else if(g('#saveSet')){const s={wa:v('wa'),phone:v('ph'),ig:v('ig'),fb:v('fb'),map:v('mp'),addr:v('addr'),hours:v('hrs')};
    if(!DB.live&&$('np')&&v('np'))s.pass=v('np');await DB.saveSettings(s);$('setMsg').textContent=t('saved')}
  else if(g('#exp')){const a=document.createElement('a');const s={...S};delete s.pass;a.href=URL.createObjectURL(new Blob([JSON.stringify({p:list,s})],{type:'application/json'}));a.download='nike-family-mall-backup.json';a.click()}
  }catch(err){alert(err.message)}
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='pw')$('go').click()});
document.addEventListener('change',async e=>{
  if(e.target.id==='file'){for(const f of e.target.files){if(imgs.length>=6)break;imgs.push(await readImg(f))}e.target.value='';$('prev').innerHTML=prevHtml()}
  if(e.target.id==='imp'&&e.target.files[0]){const d=JSON.parse(await e.target.files[0].text());for(const p of d.p)await DB.saveProduct(p);if(d.s)await DB.saveSettings(d.s);render()}
});
applyLang();DB.onAuth(u=>{ok=u;render()});
