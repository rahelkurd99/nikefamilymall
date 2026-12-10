/* app.js - shared by store + admin: texts (3 languages), data layer (Firebase or demo), helpers */
const D={ // key:[Kurdish, English, Arabic]
store:['نایک فامیلی مۆڵ','Nike Family Mall','نايك فاميلي مول'],
all:['هەموو','All','الكل'],men:['پیاوان','Men','رجال'],women:['ژنان','Women','نساء'],kids:['منداڵان','Kids','أطفال'],shoes:['پێڵاو','Shoes','أحذية'],acc:['ئەکسسوار','Accessories','إكسسوارات'],sale:['داشکاندن','Sale','تخفيضات'],
search:['گەڕان بۆ بەرهەم...','Search products...','ابحث عن منتج...'],
heroT:['جلوبەرگی نوێ، هەموو خێزانەکەت','New styles for the whole family','أحدث الأزياء لكل العائلة'],
heroS:['باشترین جۆر و نرخ بۆ پیاو، ژن و منداڵ','Quality clothing and shoes for men, women and kids','ملابس وأحذية عالية الجودة للرجال والنساء والأطفال'],
shop:['بڕۆ بۆ بەرهەمەکان','Shop now','تسوق الآن'],
nHome:['سەرەتا','Home','الرئيسية'],nShop:['بەرهەمەکان','Shop','المنتجات'],nOffer:['ئۆفەر','Offer','العرض'],nWhy:['بۆچی ئێمە','Why us','لماذا نحن'],nLoc:['ناونیشان','Location','الموقع'],
add:['زیادکردن بۆ سەبەتە','Add to cart','أضف إلى السلة'],cart:['سەبەتە','Cart','السلة'],empty:['سەبەتەکەت بەتاڵە','Your cart is empty','سلتك فارغة'],total:['کۆی گشتی','Total','المجموع'],
order:['داواکردن بە واتساپ','Order on WhatsApp','اطلب عبر واتساب'],qty:['ژمارە','Quantity','الكمية'],size:['قیاس','Size','المقاس'],color:['ڕەنگ','Color','اللون'],
pick:['تکایە قیاس و ڕەنگ هەڵبژێرە','Please choose a size and a color','يرجى اختيار المقاس واللون'],none:['هیچ بەرهەمێک نەدۆزرایەوە','No products found','لا توجد منتجات'],
contact:['پەیوەندی','Contact','تواصل معنا'],addr:['ناونیشان','Address','العنوان'],hours:['کاتی کارکردن','Opening hours','ساعات العمل'],
floor:['فامیلی مۆڵ، نهۆمی دووەم','Family Mall, 2nd Floor','فاميلي مول، الطابق الثاني'],
black:['ڕەش','Black','أسود'],white:['سپی','White','أبيض'],red:['سوور','Red','أحمر'],blue:['شین','Blue','أزرق'],green:['سەوز','Green','أخضر'],grey:['خۆڵەمێشی','Grey','رمادي'],beige:['کرێمی','Beige','بيج'],navy:['شینی تۆخ','Navy','كحلي'],
ann:['🎁 یەکەم سەردان: ٪١٠ داشکاندن + قاوەیەکی خۆڕایی!','🎁 First visit: 10% off + a free coffee!','🎁 أول زيارة: خصم ١٠٪ + قهوة مجانية!'],
offerT:['یەکەم جارتە سەردانمان دەکەیت؟','Visiting us for the first time?','أول مرة تزورنا؟'],
offerS:['٪١٠ داشکاندن + قاوەیەکی خۆڕایی','10% off + a free coffee','خصم ١٠٪ + قهوة مجانية'],
offerD:['کۆپۆنەکەت لێرە وەربگرە و کاتی هاتنت بۆ دووکان نیشانی کارمەندەکان بدە.','Get your coupon here and show it to our staff when you visit the store.','احصل على قسيمتك هنا وأظهرها لموظفينا عند زيارة المتجر.'],
getC:['کۆپۆنەکەم وەربگرە','Get my coupon','احصل على قسيمتي'],yourC:['کۆپۆنی تۆ','Your coupon','قسيمتك'],coffee:['قاوەیەک لەسەر ئێمە ☕','A coffee on us ☕','قهوة على حسابنا ☕'],
catsT:['بەپێی جۆر بگەڕێ','Browse by category','تصفح حسب الفئة'],shopT:['بەرهەمەکانمان','Our products','منتجاتنا'],whyT:['بۆچی نایک فامیلی مۆڵ؟','Why Nike Family Mall?','لماذا نايك فاميلي مول؟'],
w1T:['جۆری باش','Quality you can trust','جودة موثوقة'],w1D:['جل و پێڵاوی بە کوالیتی','Well-made clothes and shoes','ملابس وأحذية متقنة الصنع'],
w2T:['نرخی گونجاو','Fair prices','أسعار مناسبة'],w2D:['نرخی باش و داشکاندنی بەردەوام','Great prices and regular discounts','أسعار رائعة وخصومات مستمرة'],
w3T:['بۆ هەموو خێزان','For the whole family','لكل العائلة'],w3D:['پیاو، ژن و منداڵ لە یەک شوێن','Men, women and kids in one place','رجال ونساء وأطفال في مكان واحد'],
w4T:['داواکردنی ئاسان','Easy ordering','طلب سهل'],w4D:['لە ڕێگەی واتساپەوە داوا بکە','Order through WhatsApp','اطلب عبر واتساب'],
locT:['سەردانمان بکە','Visit us','زرنا'],dirs:['ڕێنمایی بۆ دووکان','Get directions','احصل على الاتجاهات'],call:['پەیوەندی','Call us','اتصل بنا'],follow:['شوێنمان بکەوە','Follow us','تابعنا'],
welcome:['بەخێربێیت بۆ نایک فامیلی مۆڵ','Welcome to Nike Family Mall','أهلاً بك في نايك فاميلي مول'],enter:['بچۆ ژوورەوە','Enter','ادخل'],song:['گۆرانی ئەمڕۆ','Song of the day','أغنية اليوم'],
/* admin */
admin:['بەڕێوەبردن','Admin','لوحة الإدارة'],login:['چوونەژوورەوە','Log in','تسجيل الدخول'],email:['ئیمەیڵ','Email','البريد الإلكتروني'],pass:['وشەی نهێنی','Password','كلمة المرور'],
wrong:['زانیارییەکان هەڵەن','Wrong login details','بيانات الدخول خاطئة'],logout:['چوونەدەرەوە','Log out','تسجيل الخروج'],
addP:['زیادکردنی بەرهەم','Add product','إضافة منتج'],editP:['دەستکاریکردنی بەرهەم','Edit product','تعديل المنتج'],
nKu:['ناو بە کوردی','Name in Kurdish','الاسم بالكردية'],nEn:['ناو بە ئینگلیزی','Name in English','الاسم بالإنجليزية'],nAr:['ناو بە عەرەبی','Name in Arabic','الاسم بالعربية'],cat:['جۆر','Category','الفئة'],
price:['نرخ ($)','Price ($)','السعر ($)'],old:['نرخی پێشوو ($) - ئارەزووییە','Old price ($) - optional','السعر السابق ($) - اختياري'],
sizes:['قیاسەکان (بە کۆما جیا بکەرەوە)','Sizes (separate with commas)','المقاسات (افصل بينها بفواصل)'],colors:['ڕەنگەکان','Colors','الألوان'],img:['وێنە','Photo','الصورة'],
save:['پاشەکەوتکردن','Save','حفظ'],cancel:['هەڵوەشاندنەوە','Cancel','إلغاء'],del:['سڕینەوە','Delete','حذف'],edit:['دەستکاری','Edit','تعديل'],sure:['دڵنیای لە سڕینەوە؟','Delete this product?','هل تريد حذف هذا المنتج؟'],
list:['بەرهەمەکان','Products','المنتجات'],set:['ڕێکخستنەکان','Settings','الإعدادات'],wa:['ژمارەی واتساپ (بە کۆدی وڵات، بێ +)','WhatsApp number (with country code, no +)','رقم واتساب (مع رمز الدولة بدون +)'],
ig:['لینکی ئینستاگرام','Instagram link','رابط إنستغرام'],fb:['لینکی فەیسبووک','Facebook link','رابط فيسبوك'],phone:['ژمارەی تەلەفۆن','Phone number','رقم الهاتف'],map:['لینکی گووگڵ ماپ (ئارەزووییە)','Google Maps link (optional)','رابط خرائط جوجل (اختياري)'],
yt:['لینکی یوتووب بۆ گۆرانی ئەمڕۆ','YouTube link for today\'s song','رابط يوتيوب لأغنية اليوم'],saved:['پاشەکەوت کرا','Saved','تم الحفظ'],
exp:['هەڵگرتنی پشتگیری','Download backup','تنزيل نسخة احتياطية'],imp:['هێنانەوەی پشتگیری','Restore backup','استعادة نسخة احتياطية'],newPass:['وشەی نهێنی نوێ (دۆخی تاقیکردنەوە)','New password (demo mode)','كلمة مرور جديدة (وضع تجريبي)'],
back:['گەڕانەوە بۆ دووکان','Back to store','العودة إلى المتجر'],coupons:['کۆپۆنەکان','Coupons','القسائم'],used:['بەکارهات','Used','تم الاستخدام'],
demo:['دۆخی تاقیکردنەوە: داتا تەنها لە ناو ئەم وێبگەڕەدایە. Firebase ڕێکبخە.','Demo mode: data stays in this browser only. Set up Firebase.','وضع تجريبي: البيانات تبقى في هذا المتصفح فقط. قم بإعداد Firebase.'],
fill:['تکایە هەموو خانەکان پڕ بکەرەوە','Please fill in all fields','يرجى ملء جميع الحقول']
};
const D2={
new:['نوێ','New','جديد'],signIn:['چوونەژوورەوە','Sign in','تسجيل الدخول'],
signInTitle:['بچۆ ژوورەوە بۆ ئەوەی داواکاری بکەیت','Sign in to place orders','سجّل الدخول لإتمام الطلبات'],
loginHint:['بە Google، Facebook یان Apple بچۆ ژوورەوە.','Sign in with Google, Facebook or Apple.','سجّل الدخول عبر Google أو Facebook أو Apple.'],
myOrders:['داواکارییەکانم','My orders','طلباتي'],myCoupons:['کۆپۆنەکانم','My coupons','قسائمي'],
noOrders:['هێشتا داواکاریت نییە','No orders yet','لا توجد طلبات بعد'],
noCoupons:['هێشتا کۆپۆنت نییە. دووکان بۆت دروست دەکات.','No coupon yet. The store will add one for you.','لا توجد قسيمة بعد. سيضيفها المتجر لك.'],
place:['ناردنی داواکاری','Place order','إرسال الطلب'],phoneL:['ژمارەی مۆبایل','Mobile number','رقم الهاتف المحمول'],noteL:['ناونیشان / تێبینی','Address / note','العنوان / ملاحظة'],
noneOpt:['بێ کۆپۆن','No coupon','بدون قسيمة'],needPhone:['ژمارەی مۆبایل بنووسە','Enter your mobile number','أدخل رقم هاتفك'],
orderOk:['داواکارییەکەت نێردرا ✓ زوو پەیوەندیت پێوە دەکەین.','Your order was sent ✓ We will contact you soon.','تم إرسال طلبك ✓ سنتواصل معك قريباً.'],
discount:['داشکاندن','Discount','الخصم'],
s_pending:['چاوەڕوانە','Pending','قيد الانتظار'],s_approved:['پەسەندکرا','Approved','تمت الموافقة'],s_completed:['تەواوبوو','Completed','مكتمل'],s_cancelled:['هەڵوەشێنرایەوە','Cancelled','ملغى'],
verifyNeed:['تکایە ئیمەیڵەکەت پشتڕاست بکەرەوە (لینکێکمان بۆ ناردووی). دواتر دووبارە داواکاری بنێرە.','Please verify your email (we sent you a link), then place your order again.','يرجى تأكيد بريدك الإلكتروني (أرسلنا لك رابطاً) ثم أعد إرسال الطلب.'],
verifySent:['لینکی پشتڕاستکردنەوە نێردرا. سەیری ئیمەیڵەکەت بکە (Spam یش).','Verification link sent. Check your email (and spam).','تم إرسال رابط التأكيد. تحقق من بريدك (والرسائل غير المرغوبة).'],
resend:['دووبارە ناردنی لینک','Resend link','إعادة إرسال الرابط'],forgot:['وشەی نهێنیم لەبیرچووە','Forgot password?','نسيت كلمة المرور؟'],
resetSent:['لینکی گۆڕینی وشەی نهێنی نێردرا بۆ ئیمەیڵەکەت.','A password reset link was sent to your email.','تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك.'],enterEmail:['سەرەتا ئیمەیڵەکەت بنووسە','Enter your email first','أدخل بريدك الإلكتروني أولاً'],
catPhotos:['وێنەکانی ماڵپەڕ (سەرەتا، ئۆفەر، جۆرەکان)','Site photos (hero, offers, categories)','صور الموقع (الواجهة، العروض، الفئات)'],
hero:['وێنەی سەرەتا','Hero photo','صورة الواجهة'],p1:['وێنەی بانەری ئۆفەر','Offer banner','صورة بنر العرض'],p2:['وێنەی بانەری نوێ','New arrivals banner','صورة بنر الجديد'],
items:['بەرهەم','items','منتج'],viewAll:['هەمووی ببینە','View all','عرض الكل'],
upTo:['تا {n}٪ داشکاندن','Up to {n}% off','خصم يصل إلى {n}٪'],promoSale:['ئۆفەری تایبەت','Special offer','عرض خاص'],newArr:['تازە گەیشتووە','New arrivals','وصل حديثاً'],discover:['نوێترین بەرهەمەکان ببینە','Discover the latest','اكتشف الجديد'],
signUp:['خۆتۆمارکردن','Sign up','إنشاء حساب'],nameL:['ناو','Name','الاسم'],
errEmail:['ئەم ئیمەیڵە پێشتر بەکارهاتووە','This email is already used','هذا البريد مستخدم بالفعل'],errWeak:['وشەی نهێنی دەبێت ٦ پیت یان زیاتر بێت','Password must be at least 6 characters','يجب أن تكون كلمة المرور 6 أحرف على الأقل'],errCred:['ئیمەیڵ یان وشەی نهێنی هەڵەیە','Wrong email or password','البريد أو كلمة المرور غير صحيحة'],
getC:['بچۆ ژوورەوە بۆ کۆپۆنەکەت','Sign in to see your coupon','سجّل الدخول لرؤية قسيمتك'],
offerD:['بچۆ ژوورەوە و کۆپۆنی تایبەت بە خۆت لە هەژمارەکەتدا دەبینیت. کاتی هاتنت بۆ دووکان نیشانی کارمەندەکان بدە.','Sign in and your personal coupon appears in your account. Show it to our staff when you visit the store.','سجّل الدخول لتظهر قسيمتك الشخصية في حسابك. أظهرها لموظفينا عند زيارة المتجر.'],
orders:['داواکارییەکان','Orders','الطلبات'],noAccess:['ئەم هەژمارە ئادمین نییە. بە ئیمەیڵی ئادمین بچۆ ژوورەوە.','This account is not the admin. Log in with the admin email.','هذا الحساب ليس مشرفاً. سجّل الدخول ببريد المشرف.'],
customer:['کڕیار','Customer','العميل'],percent:['٪ داشکاندن','Discount %','نسبة الخصم %'],noteC:['تێبینی (بۆ نموونە: قاوەی خۆڕایی)','Note (e.g. free coffee)','ملاحظة (مثل قهوة مجانية)'],create:['دروستکردن','Create','إنشاء']
};
Object.assign(D,D2);
const T={ku:{},en:{},ar:{}};for(const k in D){T.ku[k]=D[k][0];T.en[k]=D[k][1];T.ar[k]=D[k][2]}
const COLORS={black:'#111',white:'#fff',red:'#d62828',blue:'#1d6fe0',green:'#2a9d4b',grey:'#8d8d8d',beige:'#d8c3a5',navy:'#14213d'};
const CATS=['men','women','kids','shoes','acc'];

const store={get(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set(k,v){localStorage.setItem(k,JSON.stringify(v))}};
let lang=store.get('nfm_lang','ku');
const t=k=>T[lang][k]||k;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>'$'+(+n).toLocaleString('en-US',{maximumFractionDigits:2});
const pname=p=>p.n[lang]||p.n.en||p.n.ku;

/* ----- our own emblem. Put your official logo file next to index.html as logo.png and it is used automatically ----- */
let LOGO='<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="none" stroke="currentColor" stroke-width="4"/><path d="M14 41L32 14l18 27" fill="none" stroke="var(--accent)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 48h22" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>';
function fillLogos(){document.querySelectorAll('.lg').forEach(e=>{if(!e.firstChild)e.innerHTML=LOGO})}
{const im=new Image();im.onload=()=>{LOGO='<img src="logo.png" alt="">';document.querySelectorAll('.lg').forEach(e=>e.innerHTML=LOGO)};im.src='logo.png'}

/* ----- data layer: Firebase when configured, otherwise demo mode (localStorage) ----- */
const CFG=window.FIREBASE_CONFIG||{},LIVE=!!(CFG.apiKey&&window.firebase);
let fdb=null,fau=null;
if(LIVE){firebase.initializeApp(CFG);fdb=firebase.firestore();if(firebase.auth)fau=firebase.auth()}
const DEF={wa:'9647500000000',addr:'Erbil, Iraq',hours:'10:00 - 22:00',phone:'',ig:'',fb:'',map:'',yt:'',pass:'1234',catImg:{}};
/* default photos (folder img/). Photos uploaded from the admin page replace these. */
const DEFIMG={hero:'img/hero.jpg',p1:'img/p1.jpg',p2:'img/p2.jpg',men:'img/men.jpg',women:'img/women.jpg',kids:'img/kids.jpg',shoes:'img/shoes.jpg',acc:'img/acc.jpg'};
const SEED=[
 {id:'1',ts:3,cat:'men',n:{ku:'تیشێرتی وەرزشی',en:'Sport T-shirt',ar:'تيشيرت رياضي'},price:18,old:25,sizes:['S','M','L','XL'],colors:['black','white'],img:''},
 {id:'2',ts:2,cat:'shoes',n:{ku:'پێڵاوی ڕاکردن',en:'Running shoes',ar:'حذاء جري'},price:65,old:0,sizes:['40','41','42','43','44'],colors:['white','red'],img:''},
 {id:'3',ts:1,cat:'kids',n:{ku:'کراسی منداڵان',en:'Kids hoodie',ar:'هودي أطفال'},price:22,old:0,sizes:['4','6','8','10'],colors:['blue','grey'],img:''}];
const DB={
 live:LIVE,
 /* ---- products + settings (everyone can read, only the admin can write) ---- */
 async products(){
  if(LIVE){const s=await fdb.collection('products').get();return s.docs.map(d=>({...d.data(),id:d.id})).sort((a,b)=>(b.ts||0)-(a.ts||0))}
  let p=store.get('nfm2_products',null);if(!p){p=SEED;store.set('nfm2_products',p)}return p},
 async saveProduct(p){p.id=p.id||String(Date.now());p.ts=p.ts||Date.now();
  if(LIVE){const d={...p};delete d.id;await fdb.collection('products').doc(p.id).set(d);return}
  const L=await this.products(),i=L.findIndex(x=>x.id===p.id);i<0?L.unshift(p):L[i]=p;store.set('nfm2_products',L)},
 async delProduct(id){if(LIVE){await fdb.collection('products').doc(id).delete();return}store.set('nfm2_products',(await this.products()).filter(x=>x.id!==id))},
 async settings(){let s={};if(LIVE){const d=await fdb.collection('settings').doc('main').get();s=d.exists?d.data():{}}else s=store.get('nfm2_settings',{});return{...DEF,...s}},
 async saveSettings(s){s={...s};if(LIVE){delete s.pass;await fdb.collection('settings').doc('main').set(s,{merge:true})}else store.set('nfm2_settings',{...store.get('nfm2_settings',{}),...s})},
 /* ---- customer accounts (Google / Facebook / Apple) ---- */
 onUser(cb){if(!LIVE){cb(null);return}fau.onAuthStateChanged(cb)},
 async signUp(email,pass,x){
  const u=(await fau.createUserWithEmailAndPassword(email,pass)).user;
  if(x.name)await u.updateProfile({displayName:x.name});
  try{await u.sendEmailVerification()}catch(e){}
  await fdb.collection('users').doc(u.uid).set({uid:u.uid,email:u.email,name:x.name||'',phone:x.phone||'',address:x.address||'',role:'customer',ts:Date.now()});
  return u},
 async resendVerify(){await fau.currentUser.sendEmailVerification()},
 async reset(email){await fau.sendPasswordResetEmail(email)},
 async signInEmail(email,pass){return (await fau.signInWithEmailAndPassword(email,pass)).user},
 async profile(uid){const d=await fdb.collection('users').doc(uid).get();return d.exists?d.data():{}},
 signOut(){return fau.signOut()},
 async placeOrder(o){return (await fdb.collection('orders').add(o)).id},
 async myOrders(uid){const s=await fdb.collection('orders').where('userId','==',uid).get();return s.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>b.ts-a.ts)},
 async myCoupons(uid){const s=await fdb.collection('coupons').where('uid','==',uid).get();return s.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>b.ts-a.ts)},
 /* ---- admin only ---- */
 async login(e,p){if(LIVE){try{await fau.signInWithEmailAndPassword(e,p);return true}catch(x){return false}}if(p===(await this.settings()).pass){sessionStorage.setItem('nfm_ok','1');return true}return false},
 async isAdmin(){try{await fdb.collection('users').limit(1).get();return true}catch(e){return false}},
 onAdmin(cb){if(!LIVE){cb(sessionStorage.getItem('nfm_ok')==='1',null);return}fau.onAuthStateChanged(async u=>cb(u?await this.isAdmin():false,u))},
 logout(){if(LIVE)return fau.signOut();sessionStorage.removeItem('nfm_ok')},
 watchOrders(cb){return fdb.collection('orders').orderBy('ts','desc').onSnapshot(s=>cb(s.docs.map(d=>({id:d.id,...d.data()}))),e=>console.error(e))},
 async setStatus(o,st){await fdb.collection('orders').doc(o.id).update({status:st});if(o.coupon)await fdb.collection('coupons').doc(o.coupon).update({used:st==='approved'||st==='completed'}).catch(()=>{})},
 async users(){const s=await fdb.collection('users').get();return s.docs.map(d=>({id:d.id,...d.data()}))},
 async coupons(){const s=await fdb.collection('coupons').get();return s.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>b.ts-a.ts)},
 async createCoupon(c){const code='NFM-'+Math.random().toString(36).slice(2,7).toUpperCase();await fdb.collection('coupons').doc(code).set({...c,used:false,ts:Date.now()})},
 async setCoupon(id,d){await fdb.collection('coupons').doc(id).update(d)},
 async delCoupon(id){await fdb.collection('coupons').doc(id).delete()}
};

function applyLang(){
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==='en'?'ltr':'rtl';
  document.title=t('store');
  document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
  document.querySelectorAll('[data-ph]').forEach(e=>e.placeholder=t(e.dataset.ph));
  document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.l===lang));
  fillLogos();
}
function setLang(l){lang=l;store.set('nfm_lang',l);applyLang();if(window.render)render();}
document.addEventListener('click',e=>{const b=e.target.closest('.lang button');if(b)setLang(b.dataset.l)});

/* ===== sections (sub-categories) ===== */
/* Men / Women / Kids use the clothes sections, Shoes uses the shoe sections. Each product has ONE section (chosen in the admin page). */
const SECS={clothes:['training','running','football','basketball','tennis','sportswear','casual','swimming'],shoes:['running','training','casual','lifestyle','basketball','tennis','football']};
const SECALL=['training','running','football','basketball','tennis','sportswear','casual','swimming','lifestyle'];
const secsFor=cs=>cs.includes('shoes')?SECS.shoes:SECS.clothes;
Object.assign(T.ku,{sec_training:'ڕاهێنان',sec_running:'ڕاکردن',sec_football:'تۆپی پێ',sec_basketball:'باسکێتبۆڵ',sec_tennis:'تێنس',sec_sportswear:'جلی وەرزشی',sec_casual:'ڕۆژانە (کاژواڵ)',sec_swimming:'مەلەکردن',sec_lifestyle:'لایف ستایل',
 secL:'بەش (سێکشن)',secHint:'بۆ نموونە: پیاوان ← ڕۆژانە. بۆ پێڵاو بەشەکانی پێڵاو دەردەکەون.',secNone:'— بەش هەڵبژێرە —',needSec:'تکایە بەشی بەرهەمەکە هەڵبژێرە (سێکشن)',noSec:'بێ بەش',secAll:'هەموو بەشەکان'});
Object.assign(T.en,{sec_training:'Training',sec_running:'Running',sec_football:'Football',sec_basketball:'Basketball',sec_tennis:'Tennis',sec_sportswear:'Sportswear',sec_casual:'Casual',sec_swimming:'Swimming',sec_lifestyle:'Lifestyle',
 secL:'Section',secHint:'Example: Men → Casual. For shoes the shoe sections are shown.',secNone:'— choose a section —',needSec:'Please choose the product section',noSec:'No section yet',secAll:'All sections'});
Object.assign(T.ar,{sec_training:'تدريب',sec_running:'جري',sec_football:'كرة القدم',sec_basketball:'كرة السلة',sec_tennis:'تنس',sec_sportswear:'ملابس رياضية',sec_casual:'كاجوال',sec_swimming:'سباحة',sec_lifestyle:'لايف ستايل',
 secL:'القسم',secHint:'مثال: رجال ← كاجوال. للأحذية تظهر أقسام الأحذية.',secNone:'— اختر القسم —',needSec:'يرجى اختيار قسم المنتج',noSec:'بدون قسم',secAll:'كل الأقسام'});
