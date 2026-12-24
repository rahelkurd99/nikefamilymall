/* app.js - shared by store + admin: texts (3 languages), data layer (Firebase or demo), helpers */
const D={ // key:[Kurdish, English, Arabic]
store:['نایک فامیلی مۆڵ','Nike Family Mall','نايك فاميلي مول'],
all:['هەموو','All','الكل'],men:['پیاوان','Men','رجال'],women:['ژنان','Women','نساء'],kids:['منداڵان','Kids','أطفال'],shoes:['پێڵاو','Shoes','أحذية'],acc:['ئەکسسوار','Accessories','إكسسوارات'],sale:['داشکاندن','Sale','تخفيضات'],
search:['گەڕان بۆ بەرهەم یان ڕێژەی داشکاندن (20%)...','Search products or discount (20%)...','ابحث عن منتج أو نسبة خصم (20%)...'],
heroT:['جلوبەرگی نوێ، بۆ هەموو خێزانەکەت','New styles for the whole family','أحدث الأزياء لكل العائلة'],
heroS:['باشترین جۆر و نرخ بۆ پیاو، ژن و منداڵ','Quality clothing and shoes for men, women and kids','ملابس وأحذية عالية الجودة للرجال والنساء والأطفال'],
shop:['بڕۆ بۆ بەرهەمەکان','Shop now','تسوق الآن'],
nHome:['سەرەتا','Home','الرئيسية'],nShop:['بەرهەمەکان','Shop','المنتجات'],nOffer:['ئۆفەر','Offer','العرض'],nWhy:['بۆچی ئێمە','Why us','لماذا نحن'],nLoc:['ناونیشان','Location','الموقع'],
add:['زیادکردن بۆ سەبەتە','Add to cart','أضف إلى السلة'],cart:['سەبەتە','Cart','السلة'],empty:['سەبەتەکەت بەتاڵە','Your cart is empty','سلتك فارغة'],total:['کۆی گشتی','Total','المجموع'],
order:['داواکردن بە واتساپ','Order on WhatsApp','اطلب عبر واتساب'],qty:['ژمارە','Quantity','الكمية'],size:['قیاس','Size','المقاس'],color:['ڕەنگ','Color','اللون'],
pick:['تکایە قیاس و ڕەنگ هەڵبژێرە','Please choose a size and a color','يرجى اختيار المقاس واللون'],none:['هیچ بەرهەمێک نەدۆزرایەوە','No products found','لا توجد منتجات'],
contact:['پەیوەندی','Contact','تواصل معنا'],addr:['ناونیشان','Address','العنوان'],hours:['کاتی کارکردن','Opening hours','ساعات العمل'],
floor:['فامیلی مۆڵ، نهۆمی دووەم','Family Mall, 2nd Floor','فاميلي مول، الطابق الثاني'],
black:['ڕەش','Black','أسود'],white:['سپی','White','أبيض'],red:['سوور','Red','أحمر'],blue:['شین','Blue','أزرق'],green:['سەوز','Green','أخضر'],grey:['خۆڵەمێشی','Grey','رمادي'],beige:['کرێمی','Beige','بيج'],navy:['شینی تۆخ','Navy','كحلي'],
ann:['🎁 یەکەم سەردان: ٪١٠ داشکاندن!','🎁 First visit: 10% off!','🎁 أول زيارة: خصم ١٠٪!'],
offerT:['یەکەم جارتە سەردانمان دەکەیت؟','Visiting us for the first time?','أول مرة تزورنا؟'],
offerS:['٪١٠ داشکاندن','10% off','خصم ١٠٪'],
offerD:['کۆپۆنەکەت لێرە وەربگرە و کاتی هاتنت بۆ دووکان نیشانی کارمەندەکان بدە.','Get your coupon here and show it to our staff when you visit the store.','احصل على قسيمتك هنا وأظهرها لموظفينا عند زيارة المتجر.'],
getC:['کۆپۆنەکەم وەربگرە','Get my coupon','احصل على قسيمتي'],yourC:['کۆپۆنی تۆ','Your coupon','قسيمتك'],
catsT:['بەپێی جۆر بگەڕێ','Browse by category','تصفح حسب الفئة'],shopT:['بەرهەمەکانمان','Our products','منتجاتنا'],whyT:['بۆچی نایک فامیلی مۆڵ؟','Why Nike Family Mall?','لماذا نايك فاميلي مول؟'],
w1T:['جۆری باش','Quality you can trust','جودة موثوقة'],w1D:['جل و پێڵاوی بە کوالیتی','Well-made clothes and shoes','ملابس وأحذية متقنة الصنع'],
w2T:['نرخی گونجاو','Fair prices','أسعار مناسبة'],w2D:['نرخی باش و داشکاندنی بەردەوام','Great prices and regular discounts','أسعار رائعة وخصومات مستمرة'],
w3T:['بۆ هەموو خێزان','For the whole family','لكل العائلة'],w3D:['پیاو، ژن و منداڵ لە یەک شوێن','Men, women and kids in one place','رجال ونساء وأطفال في مكان واحد'],
w4T:['داواکردنی ئاسان','Easy ordering','طلب سهل'],w4D:['لە ڕێگەی واتساپەوە داوا بکە','Order through WhatsApp','اطلب عبر واتساب'],
locT:['سەردانمان بکە','Visit us','زرنا'],dirs:['ڕێنمایی بۆ دووکان','Get directions','احصل على الاتجاهات'],call:['پەیوەندی','Call us','اتصل بنا'],follow:['شوێنمان بکەوە','Follow us','تابعنا'],
welcome:['بەخێربێیت بۆ نایک فامیلی مۆڵ','Welcome to Nike Family Mall','أهلاً بك في نايك فاميلي مول'],enter:['بچۆ ژوورەوە','Enter','ادخل'],song:['گۆرانی ئەمڕۆ','Song of the day','أغنية اليوم'],
admin:['بەڕێوەبردن','Admin','لوحة الإدارة'],login:['چوونەژوورەوە','Log in','تسجيل الدخول'],email:['ئیمەیڵ','Email','البريد الإلكتروني'],pass:['وشەی نهێنی','Password','كلمة المرور'],
wrong:['زانیارییەکان هەڵەن','Wrong login details','بيانات الدخول خاطئة'],logout:['چوونەدەرەوە','Log out','تسجيل الخروج'],
addP:['زیادکردنی بەرهەم','Add product','إضافة منتج'],editP:['دەستکاریکردنی بەرهەم','Edit product','تعديل المنتج'],
nKu:['ناو بە کوردی','Name in Kurdish','الاسم بالكردية'],nEn:['ناو بە ئینگلیزی','Name in English','الاسم بالإنجليزية'],nAr:['ناو بە عەرەبی','Name in Arabic','الاسم بالعربية'],cat:['جۆر','Category','الفئة'],
price:['نرخ ($)','Price ($)','السعر ($)'],old:['نرخی پێشوو ($) - ئارەزووییە','Old price ($) - optional','السعر السابق ($) - اختياري'],
sizes:['قیاسەکان','Sizes','المقاسات'],colors:['ڕەنگەکان','Colors','الألوان'],img:['وێنە','Photo','الصورة'],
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
customer:['کڕیار','Customer','العميل'],percent:['٪ داشکاندن','Discount %','نسبة الخصم %'],noteC:['تێبینی (ئارەزووییە)','Note (optional)','ملاحظة (اختياري)'],create:['دروستکردن','Create','إنشاء'],
discFilter:['ڕێژەی داشکاندن','Discount %','نسبة الخصم'],discAll:['هەموو داشکاندنەکان','All discounts','كل الخصومات'],
addedToast:['✓ زیادکرا بۆ سەبەتە','✓ Added to cart','✓ تمت الإضافة للسلة'],
favs:['دڵخوازەکان','Favorites','المفضلة'],favAdded:['♥ زیادکرا بۆ دڵخوازەکان','♥ Saved to favorites','♥ تمت الإضافة للمفضلة'],favRm:['♡ لابرا لە دڵخوازەکان','♡ Removed from favorites','♡ تمت الإزالة من المفضلة'],
vToday:['سەردانکەرانی ئەمڕۆ','Today\'s visitors','زوار اليوم'],vTotal:['کۆی سەردانکەران','Total visitors','إجمالي الزوار'],
themeL:['ثیمی ماڵپەڕ (بۆنەکان)','Store theme (seasons)','مظهر الموقع (المواسم)'],th_def:['ئاسایی (نایک)','Default (Nike)','افتراضي'],th_xmas:['کریسمس 🎄','Christmas 🎄','كريسماس 🎄'],th_bf:['بلاک فڕایدەی 🖤','Black Friday 🖤','الجمعة السوداء 🖤'],th_ny:['سەری ساڵ 🎆','New Year 🎆','رأس السنة 🎆'],
navDiscounts:['داشکاندنەکان','Discounts','الخصومات'],
discTitle:['بەڕێوەبردنی داشکاندنەکان','Discount Management','إدارة الخصومات'],
gsTitle:['جۆری ١: داشکاندنی گشتی (هەموو بەرهەمەکان جگە لە بەدەرکراوەکان)','Type 1: Storewide Sale (all except excluded)','النوع 1: خصم عام (الكل باستثناء المستثناة)'],
gsHint:['بە یەک کلیکی سادە داشکاندن بخەرە سەر هەموو دووکان (بۆ نموونە ٪٢٥) و تەنها ئەو بەرهەمانەی ناتەوێت لێیان بەدەر بکە.','Apply a percentage (e.g. 25%) to the entire store, excluding only the products you pick below.','طبّق نسبة خصم (مثل 25%) على المتجر كله باستثناء المنتجات التي تختارها أدناه.'],
gsActive:['چالاککردنی داشکاندنی گشتی','Enable storewide sale','تفعيل الخصم العام'],
gsPct:['ڕێژەی داشکاندنی گشتی (%)','Storewide discount (%)','نسبة الخصم العام (%)'],
gsTitlePh:['ناونیشانی ئۆفەر (ئارەزووییە، بۆ نموونە: داشکاندنی ٪٢٥)','Banner text (optional, e.g. 25% OFF Sale)','عنوان العرض (اختياري، مثل: خصم 25%)'],
gsOverride:['بەسەر داشکاندنی تایبەتیشدا جێبەجێ ببێت (تێبینی: ئەگەر چالاک نەبێت، ئەوانەی ٪١٥ یان ٪٢٠ ی تایبەتیان هەیە وەک خۆیان دەمێننەوە)','Override individual discounts too (if off, items with 15% / 20% keep their own discount)','تطبيق فوق الخصومات الفردية أيضاً (إذا كان مغلقاً تحتفظ المنتجات بخصمها الخاص)'],
gsStats:['{on} بەرهەم داشکاندنی ٪{p} یان لەسەرە · {ex} بەرهەم بەدەرکراون','{on} products have {p}% off · {ex} excluded','{on} منتج عليها خصم {p}% · {ex} مستثناة'],
gsClrExcl:['لابردنی هەموو بەدەرکردنەکان','Clear all exclusions','مسح كل الاستثناءات'],
indTitle:['جۆری ٢: داشکاندنی تایبەت و گەڕان بەپێی ڕێژە','Type 2: Individual Discounts & Search by %','النوع 2: خصومات فردية والبحث بالنسبة'],
indHint:['سێرچ بکە بە ناو، کۆد یان ڕێژەی داشکاندن (بۆ نموونە 20% یان 15%)، یان چەند بەرهەمێک هەڵبژێرە و بە یەکجار داشکاندن یان بەدەرکردنیان بۆ دابنێ.','Search by name, code or discount % (e.g. 20% or 15%), or select multiple products to apply a discount or exclude them at once.','ابحث بالاسم أو الرمز أو نسبة الخصم (مثل 20% أو 15%)، أو حدّد عدة منتجات لتطبيق خصم أو استثنائها دفعة واحدة.'],
dSearchPh:['گەڕان بە ناو، کۆد، یان ڕێژە (وەک 20% یان 15)...','Search by name, code, or % (e.g. 20% or 15)...','ابحث بالاسم أو الرمز أو النسبة (مثل 20% أو 15)...'],
dfAll:['هەموو','All','الكل'],dfOn:['داشکاندنی هەیە','Discounted','عليها خصم'],dfOff:['بێ داشکاندن','No discount','بدون خصم'],dfExcl:['بەدەرکراو لە گشتی','Excluded from global','مستثناة من العام'],
dSelAll:['هەڵبژاردنی هەموو پیشاندراوەکان','Select all shown','تحديد كل الظاهر'],dClrSel:['لابردنی هەڵبژاردن','Clear selection','إلغاء التحديد'],
dSelCnt:['دیاریکراو','selected','محدد'],
dApply:['دانانی داشکاندن','Apply %','تطبيق %'],dRemove:['لابردنی داشکاندن','Remove discount','إزالة الخصم'],
dExclBtn:['بەدەرکردن','Exclude','استثناء'],dInclBtn:['لادانی بەدەرکردن','Include','إلغاء الاستثناء'],
dSrcInd:['تایبەت','Custom','خاص'],dSrcGlob:['گشتی','Global','عام'],dSrcExcl:['بەدەرکراو','Excluded','مستثنى'],
dOrig:['نرخی ئەسڵی','Original','الأصلي'],dNow:['نرخی ئێستا','Current','الحالي'],
dNoPrice:['بێ نرخ','No price','بلا سعر'],
dSaved:['✓ داشکاندنەکان نوێ کرانەوە','✓ Discounts updated','✓ تم تحديث الخصومات'],
navAddSet:['زیادکردنی سێت (٢ پارچە)','Add 2-Piece Set','إضافة طقم (قطعتان)'],
setTitle:['زیادکردنی سێتی دوو پارچە (سەر و بن)','Add Two-Piece Set (Top & Bottom)','إضافة طقم من قطعتين'],
editSetTitle:['دەستکاریکردنی سێتی دوو پارچە','Edit Two-Piece Set','تعديل طقم من قطعتين'],
setHintPage:['ئەم پەڕەیە تایبەتە بە سێتەکان. هەر پارچەیەک ناو، نرخ، قیاس، ستۆک، ڕەنگ و وێنەی تایبەتی خۆی هەیە و کڕیار دەتوانێت بە تەنیا یان پێکەوە بیان کڕێت.','Dedicated page for two-piece sets. Each piece has its own price, sizes, stock, colors & photos, and customers can buy either alone or both together.','صفحة مخصصة للأطقم. لكل قطعة سعرها ومقاساتها وألوانها وصورها، ويمكن شراؤها منفردة أو معاً.'],
setBadge:['٢ پارچە','2-Piece Set','قطعتان'],
fSet:['سێت (٢ پارچە)','2-Piece Sets','أطقم (قطعتان)'],
part1T:['پارچەی یەکەم (سەرەوە)','Piece 1 (Top)','القطعة الأولى (العلوية)'],
part2T:['پارچەی دووەم (خوارەوە)','Piece 2 (Bottom)','القطعة الثانية (السفلية)'],
partPrice:['نرخی ئەم پارچەیە ($)','Price ($)','السعر ($)'],
partQtyL:['ستۆکی ئەم پارچەیە (ئارەزووییە)','Stock (optional)','المخزون (اختياري)'],
partSz:['قیاسەکان (بۆ نموونە: S, M, L, XL)','Sizes (e.g. S, M, L, XL)','المقاسات (مثل: S, M, L, XL)'],
bothSum:['کۆی نرخی هەردووکیان پێکەوە','Combined price','مجموع السعرين معاً'],
bundlePrice:['نرخی تایبەت ئەگەر هەردووکیان پێکەوە بکڕدرێت (ئارەزووییە)','Special bundle price when bought together (optional)','سعر خاص عند الشراء معاً (اختياري)'],
buyOpt:['هەڵبژاردنی کڕین','Choose option','اختر طريقة الشراء'],
buyBoth:['هەردووکی پێکەوە','Both pieces (Set)','القطعتان معاً'],
stQuick:['⚡ هەڵبژاردنی خێرا لە لیستی دووکان (ئارەزووییە)','⚡ Quick pick from shop stock (optional)','⚡ اختيار سريع من مخزون المحل (اختياري)'],
stBasic:['١. ناو و جۆری بەرهەم','1. Name & category','1. الاسم والفئة'],
stPrice:['٢. نرخ، کۆد و ستۆک','2. Price, code & stock','2. السعر والرمز والمخزون'],
stPieces:['٢. پارچەکان، ڕەنگ و وێنەکانیان (سەرەوە و خوارەوە)','2. Pieces, colors & photos (Top & Bottom)','2. القطع والألوان والصور (علوي وسفلي)'],
stSizes:['٣. قیاسەکان','3. Sizes','3. المقاسات'],
stMedia:['٤. ڕەنگ و وێنەکان','4. Colors & photos','4. الألوان والصور'],
stMediaSet:['٤. وێنە هاوبەشەکانی هەردوو پارچەکە پێکەوە (ئارەزووییە)','4. Shared outfit photos (optional)','4. صور مشتركة للقطعتين معاً (اختياري)'],
stDesc:['٥. وەسفی بەرهەم (ئارەزووییە)','5. Description (optional)','5. الوصف (اختياري)'],
advColors:['ڕەنگی دەستی یان تێکەڵاو (ئارەزووییە)','Custom or mixed colors (optional)','ألوان مخصصة أو مختلطة (اختياري)'],
partColorsL:['ڕەنگ و وێنەکانی ئەم پارچەیە','Colors & photos of this piece','ألوان وصور هذه القطعة']
};
Object.assign(D,D2);
const T={ku:{},en:{},ar:{}};for(const k in D){T.ku[k]=D[k][0];T.en[k]=D[k][1];T.ar[k]=D[k][2]}
const COLORS={black:'#111',white:'#fff',red:'#d62828',blue:'#1d6fe0',green:'#2a9d4b',grey:'#8d8d8d',beige:'#d8c3a5',navy:'#14213d'};
Object.assign(COLORS,{lightgrey:'#d4d4d4',charcoal:'#36454f',brown:'#7b4a2d',tan:'#c19a6b',cream:'#f5efe0',khaki:'#a89f6b',olive:'#6b7a2d',darkgreen:'#0f5132',lime:'#9be22b',mint:'#98e0c0',teal:'#0e8c8c',turquoise:'#2ec4c4',sky:'#7cc4f5',royal:'#2447c9',purple:'#7b3fa0',lavender:'#b9a2e0',pink:'#f48fb1',hotpink:'#e91e8c',lightpink:'#f9d0dc',coral:'#ff7f6b',peach:'#ffcba4',orange:'#f77f00',yellow:'#f6d000',gold:'#d4af37',silver:'#c0c0c0',maroon:'#800020',darkred:'#8b1a1a',multi:'conic-gradient(#e63946,#f6d000,#2a9d4b,#1d6fe0,#9b5de5,#e63946)'});
{const N={lightgrey:['خۆڵەمێشی کاڵ','Light Grey','رمادي فاتح'],charcoal:['خۆڵەمێشی تۆخ','Charcoal','فحمي'],brown:['قاوەیی','Brown','بني'],tan:['قاوەیی کاڵ','Tan','رملي'],cream:['کرێم','Cream','كريمي'],khaki:['خاکی','Khaki','كاكي'],olive:['زەیتوونی','Olive','زيتي'],darkgreen:['سەوزی تۆخ','Dark Green','أخضر غامق'],lime:['سەوزی کاڵ','Lime','ليموني'],mint:['نەعنایی','Mint','نعناعي'],teal:['شینی دەریایی','Teal','تيل'],turquoise:['فیرۆزەیی','Turquoise','فيروزي'],sky:['شینی ئاسمانی','Sky Blue','سماوي'],royal:['شینی ڕۆیاڵ','Royal Blue','أزرق ملكي'],purple:['مۆر','Purple','بنفسجي'],lavender:['لاڤەندەر','Lavender','لافندر'],pink:['پەمەیی','Pink','وردي'],hotpink:['پەمەیی تۆخ','Hot Pink','فوشي'],lightpink:['پەمەیی کاڵ','Light Pink','وردي فاتح'],coral:['مەرجانی','Coral','مرجاني'],peach:['شەفتالووی','Peach','خوخي'],orange:['پرتەقاڵی','Orange','برتقالي'],yellow:['زەرد','Yellow','أصفر'],gold:['زێڕی','Gold','ذهبي'],silver:['زیوی','Silver','فضي'],maroon:['عەنابی','Maroon','عنابي'],darkred:['سووری تۆخ','Dark Red','أحمر غامق'],multi:['ڕەنگاوڕەنگ','Multicolor','متعدد الألوان']};
 for(const k in N){T.ku[k]=N[k][0];T.en[k]=N[k][1];T.ar[k]=N[k][2]}}

const CATS=['men','women','kids','shoes','acc'];

const store={get(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set(k,v){localStorage.setItem(k,JSON.stringify(v))}};
let lang=store.get('nfm_lang','ku');
const t=k=>T[lang][k]||k;

const basePrice=p=>(p&&+p.old>+p.price&&+p.price>0)?+p.old:(+(p&&p.price)||0);
const indPct=p=>(p&&+p.old>+p.price&&+p.price>0)?Math.round((1-+p.price/+p.old)*100):0;
function effPriceInfo(p,s){
  if(!p)return{price:0,old:0,pct:0,src:'none',excl:false,orig:0};
  const orig=basePrice(p);
  if(orig<=0)return{price:0,old:0,pct:0,src:'none',excl:false,orig:0};
  const ip=indPct(p),gs=(s&&s.globalSale)||{},excl=Array.isArray(gs.exclude)&&gs.exclude.includes(p.id);
  const gPct=(gs.active&&+gs.pct>0&&+gs.pct<100&&!excl)?Math.round(+gs.pct):0;
  if(gPct>0&&(ip===0||gs.override)){
    return{price:+(orig*(1-gPct/100)).toFixed(2),old:orig,pct:gPct,src:'global',excl,orig};
  }
  if(ip>0)return{price:+p.price,old:+p.old,pct:ip,src:'ind',excl,orig};
  return{price:+p.price,old:0,pct:0,src:'none',excl,orig};
}
const effPrice=(p,s)=>effPriceInfo(p,s).price;
const effOld=(p,s)=>effPriceInfo(p,s).old;
const effPct=(p,s)=>effPriceInfo(p,s).pct;

function hasParts(p){return !!(p&&Array.isArray(p.parts)&&p.parts.length>=2&&(+p.parts[0].price>0||+p.parts[1].price>0))}
const pnamePart=pt=>(pt&&pt.n&&(pt.n[lang]||pt.n.en||pt.n.ku))||'';
const pVars=(p,idx)=>{const pt=p&&p.parts&&p.parts[idx];return(pt&&Array.isArray(pt.variants)&&pt.variants.length)?pt.variants:(p&&p.variants||[])};
const partQty=(p,idx)=>{const s=(p&&p.qty!==undefined&&p.qty!==null&&p.qty!=='')?Math.max(0,+p.qty||0):Infinity;const pt=p&&p.parts&&p.parts[idx];const pq=(pt&&pt.qty!==undefined&&pt.qty!==null&&pt.qty!=='')?Math.max(0,+pt.qty||0):Infinity;const vs=(pt&&Array.isArray(pt.variants)&&pt.variants.length)?pt.variants:[];const vq=(vs.length&&vs.every(v=>v.qty!==undefined&&v.qty!==null&&v.qty!==''))?vs.reduce((a,v)=>a+Math.max(0,+v.qty||0),0):Infinity;return Math.min(s,pq,vq)};
const partSold=(p,mode)=>mode==='p0'?partQty(p,0)<=0:(mode==='p1'?partQty(p,1)<=0:(partQty(p,0)<=0||partQty(p,1)<=0));
function partPriceInfo(p,s,mode){
  if(!hasParts(p))return effPriceInfo(p,s);
  const p0=+p.parts[0].price||0,p1=+p.parts[1].price||0,sum=+(p0+p1).toFixed(2);
  const bnd=+p.bundlePrice>0?+p.bundlePrice:sum;
  const base=mode==='p0'?p0:(mode==='p1'?p1:bnd);
  if(base<=0)return{price:0,old:0,pct:0,src:'none',excl:false,orig:0};
  const inf=effPriceInfo(p,s),pc=inf.pct;
  if(pc>0)return{price:+(base*(1-pc/100)).toFixed(2),old:(mode==='both'&&sum>bnd?sum:base),pct:pc,src:inf.src,excl:inf.excl,orig:base};
  return{price:base,old:(mode==='both'&&sum>bnd?sum:0),pct:0,src:'none',excl:inf.excl,orig:base};
}

{const N={freshT:['نوێترین بەرهەمەکان','Newest arrivals','وصل حديثاً'],blockedMsg:['ئەم هەژمارە بلۆک کراوە. تکایە پەیوەندیمان پێوە بکە.','This account has been blocked. Please contact us.','تم حظر هذا الحساب. يرجى التواصل معنا.']};
 for(const k in N){T.ku[k]=N[k][0];T.en[k]=N[k][1];T.ar[k]=N[k][2]}}
{const N={addedAt:['زیادکراوە لە','Added','أضيف في'],updAt:['دوایین دەستکاری','Last edited','آخر تعديل'],agoNow:['ئێستا','Just now','الآن'],agoM:['{n} خولەک لەمەوپێش','{n} min ago','قبل {n} دقيقة'],agoH:['{n} کاتژمێر لەمەوپێش','{n} h ago','قبل {n} ساعة'],agoD:['{n} ڕۆژ لەمەوپێش','{n} days ago','قبل {n} يوم'],tzNote:['کاتی عێراق','Iraq time','توقيت العراق']};
 for(const k in N){T.ku[k]=N[k][0];T.en[k]=N[k][1];T.ar[k]=N[k][2]}}
const TZ='Asia/Baghdad';
const _loc=()=>{let w={ku:'ckb',ar:'ar',en:'en-GB'}[lang]||'en-GB';try{if(!Intl.DateTimeFormat.supportedLocalesOf([w]).length)w=lang==='ku'?'ar':'en-GB'}catch(e){w='en-GB'}return w+'-u-nu-latn'};
const _dt=(ts,o)=>{try{return new Intl.DateTimeFormat(_loc(),Object.assign({timeZone:TZ},o)).format(ts)}catch(e){return new Date(ts).toLocaleString()}};
const KM=['کانوونی دووەم','شوبات','ئازار','نیسان','ئایار','حوزەیران','تەممووز','ئاب','ئەیلوول','تشرینی یەکەم','تشرینی دووەم','کانوونی یەکەم'];
const _parts=ts=>{const p={};try{new Intl.DateTimeFormat('en-US',{timeZone:TZ,year:'numeric',month:'numeric',day:'numeric',weekday:'short'}).formatToParts(ts).forEach(x=>p[x.type]=x.value)}catch(e){const d=new Date(ts);p.year=d.getFullYear();p.month=d.getMonth()+1;p.day=d.getDate()}return p};
const fdate=ts=>{if(lang==='ku'){const p=_parts(ts);return p.day+' '+KM[p.month-1]+' '+p.year}return _dt(ts,{day:'numeric',month:'short',year:'numeric'})};
const fshort=ts=>{if(lang==='ku'){const p=_parts(ts);return p.day+' '+KM[p.month-1]}return _dt(ts,{weekday:'short',day:'numeric',month:'short'})};
const ftime=ts=>{try{return new Intl.DateTimeFormat('en-GB',{timeZone:TZ,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(ts)}catch(e){return new Date(ts).toTimeString().slice(0,5)}};
const fdt=ts=>ts?fdate(ts)+' · '+ftime(ts):'';
function ago(ts){if(!ts)return'';const s=Math.max(0,(Date.now()-ts)/1000),f=(k,n)=>t(k).replace('{n}',n);return s<60?t('agoNow'):s<3600?f('agoM',Math.floor(s/60)):s<86400?f('agoH',Math.floor(s/3600)):s<2592000?f('agoD',Math.floor(s/86400)):fdate(ts)}
function startClock(){const el=document.getElementById('nclock');if(!el)return;const tt=el.querySelector('.t'),dd=el.querySelector('.d');el.title=t('tzNote');
  let fm;try{fm=new Intl.DateTimeFormat('en-GB',{timeZone:TZ,hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'})}catch(e){fm=null}
  const tick=()=>{const n=Date.now();let h,m,s;if(fm){const p={};fm.formatToParts(n).forEach(x=>p[x.type]=x.value);h=p.hour;m=p.minute;s=+p.second}else{const d=new Date(n);h=String(d.getHours()).padStart(2,'0');m=String(d.getMinutes()).padStart(2,'0');s=d.getSeconds()}
    tt.innerHTML=h+'<i>:</i>'+m;el.style.setProperty('--s',(s/60*100).toFixed(1)+'%');dd.textContent=fshort(n);el.title=t('tzNote')};
  tick();setInterval(tick,1000)}
{const N={training:['ڕاهێنان','Training','تدريب'],running:['ڕاکردن','Running','جري'],football:['تۆپی پێ','Football','كرة القدم'],basketball:['باسکێتبۆڵ','Basketball','كرة السلة'],tennis:['تێنیس','Tennis','تنس'],sportswear:['جلی وەرزشی','Sportswear','ملابس رياضية'],casual:['ڕۆژانە','Casual','كاجوال'],swimming:['مەلە','Swimming','سباحة'],lifestyle:['لایف ستایل','Lifestyle','لايف ستايل'],alltypes:['هەموو جۆرەکان','All types','كل الأنواع'],typeBy:['بەپێی جۆر','By type','حسب النوع'],genBy:['بۆ کێ؟','For','لمن؟'],uni:['یونیسێکس','Unisex','للجنسين'],other:['جۆرەکانی تر','Other','أخرى']};
 for(const k in N){T.ku[k]=N[k][0];T.en[k]=N[k][1];T.ar[k]=N[k][2]}}
const csolid=k=>k[0]==='#'?k:(COLORS[k]||'#ccc');
function cbg(c){const p=String(c||'').split('+').filter(Boolean);if(!p.length)return'#ccc';if(p.length===1)return csolid(p[0]);const n=p.length;return'linear-gradient(90deg,'+p.map((k,i)=>csolid(k)+' '+(i*100/n)+'% '+((i+1)*100/n)+'%').join(',')+')'}
function nearestColor(h){const rgb=x=>{x=x.replace('#','');if(x.length===3)x=x.split('').map(c=>c+c).join('');const n=parseInt(x,16);return[n>>16&255,n>>8&255,n&255]};if(!/^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(h))return'';const a=rgb(h);let best='',bd=1e9;for(const k in COLORS){const v=COLORS[k];if(v[0]!=='#')continue;const b=rgb(v),d=(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2;if(d<bd){bd=d;best=k}}return best}
const cname1=k=>k[0]==='#'?t(nearestColor(k)):t(k);
const cname=c=>c?String(c).split('+').filter(Boolean).map(cname1).join(lang==='en'?' & ':' و '):'';

const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>'$'+(+n).toLocaleString('en-US',{maximumFractionDigits:2});
const pname=p=>(p&&p.n&&(p.n[lang]||p.n.en||p.n.ku))||'';

function toast(msg){let el=document.getElementById('toast');if(!el){el=document.createElement('div');el.id='toast';document.body.appendChild(el)}el.textContent=msg;el.classList.add('show');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('show'),2600)}

let LOGO='<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="none" stroke="currentColor" stroke-width="4"/><path d="M14 41L32 14l18 27" fill="none" stroke="var(--accent)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 48h22" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>';
function fillLogos(){document.querySelectorAll('.lg').forEach(e=>{if(!e.firstChild)e.innerHTML=LOGO})}
{const im=new Image();im.onload=()=>{LOGO='<img src="logo.png" alt="">';document.querySelectorAll('.lg').forEach(e=>e.innerHTML=LOGO)};im.src='logo.png'}

const CFG=window.FIREBASE_CONFIG||{},LIVE=!!(CFG.apiKey&&window.firebase);
let fdb=null,fau=null;
if(LIVE){firebase.initializeApp(CFG);fdb=firebase.firestore();try{fdb.enablePersistence({synchronizeTabs:true}).catch(()=>{})}catch(e){}if(firebase.auth)fau=firebase.auth()}
const DEF={wa:'9647500000000',addr:'Erbil, Iraq',hours:'10:00 - 22:00',phone:'',ig:'',fb:'',map:'',yt:'',pass:'1234',catImg:{},theme:'',globalSale:{active:false,pct:25,exclude:[],override:false,title:''}};
const DEFIMG={hero:'img/hero.jpg',p1:'img/p1.jpg',p2:'img/p2.jpg',men:'img/men.jpg',women:'img/women.jpg',kids:'img/kids.jpg',shoes:'img/shoes.jpg',acc:'img/acc.jpg'};
const SEED=[
 {id:'1',ts:3,cat:'men',n:{ku:'تیشێرتی وەرزشی',en:'Sport T-shirt',ar:'تيشيرت رياضي'},price:18,old:25,sizes:['S','M','L','XL'],colors:['black','white'],img:''},
 {id:'2',ts:2,cat:'shoes',n:{ku:'پێڵاوی ڕاکردن',en:'Running shoes',ar:'حذاء جري'},price:65,old:0,sizes:['40','41','42','43','44'],colors:['white','red'],img:''},
 {id:'3',ts:1,cat:'kids',n:{ku:'کراسی منداڵان',en:'Kids hoodie',ar:'هودي أطفال'},price:22,old:0,sizes:['4','6','8','10'],colors:['blue','grey'],img:''}];
const DB={
 live:LIVE,
 watchProducts(cb){const sort=L=>L.sort((x,y)=>(y.ts||0)-(x.ts||0));
  if(LIVE)return fdb.collection('products').onSnapshot(s=>cb(sort(s.docs.map(d=>({...d.data(),id:d.id})))),e=>{console.error(e);this.products().then(cb).catch(()=>cb([]))});
  this.products().then(cb);return()=>{}},
 async products(){
  if(LIVE){const s=await fdb.collection('products').get();return s.docs.map(d=>({...d.data(),id:d.id})).sort((a,b)=>(b.ts||0)-(a.ts||0))}
  let p=store.get('nfm2_products',null);if(!p){p=SEED;store.set('nfm2_products',p)}return p},
 async saveProduct(p,keep){p.id=p.id||String(Date.now());p.ts=p.ts||Date.now();if(!keep)p.upd=Date.now();
  if(LIVE){const d={...p};delete d.id;await fdb.collection('products').doc(p.id).set(d);return}
  const L=await this.products(),i=L.findIndex(x=>x.id===p.id);i<0?L.unshift(p):L[i]=p;store.set('nfm2_products',L)},
 async photos(id){if(LIVE){const s=await fdb.collection('products').doc(id).collection('photos').get(),o={};s.docs.forEach(d=>o[d.id]=(d.data().imgs||[]));return o}return store.get('nfm2_ph_'+id,{})},
 async savePhotos(id,map){if(LIVE){const col=fdb.collection('products').doc(id).collection('photos'),old=await col.get(),jobs=[];
   old.docs.forEach(d=>{if(!(map[d.id]&&map[d.id].length))jobs.push(col.doc(d.id).delete())});Object.keys(map).forEach(k=>{if(map[k]&&map[k].length)jobs.push(col.doc(k).set({imgs:map[k]}))});await Promise.all(jobs);return}
  store.set('nfm2_ph_'+id,map)},
 async delProduct(id){if(LIVE){try{const s=await fdb.collection('products').doc(id).collection('photos').get();await Promise.all(s.docs.map(d=>d.ref.delete()))}catch(e){}await fdb.collection('products').doc(id).delete();return}try{localStorage.removeItem('nfm2_ph_'+id)}catch(e){}store.set('nfm2_products',(await this.products()).filter(x=>x.id!==id))},
 async settings(){let s={};if(LIVE){const d=await fdb.collection('settings').doc('main').get();s=d.exists?d.data():{}}else s=store.get('nfm2_settings',{});return{...DEF,...s,globalSale:{...DEF.globalSale,...((s&&s.globalSale)||{})}}},
 async saveSettings(s){s={...s};if(LIVE){delete s.pass;await fdb.collection('settings').doc('main').set(s,{merge:true})}else store.set('nfm2_settings',{...store.get('nfm2_settings',{}),...s})},
 onUser(cb){if(!LIVE){cb(null);return}fau.onAuthStateChanged(async u=>{if(u&&!u.isAnonymous){let ok=true;try{ok=await this.touchUser(u)}catch(e){}if(ok===false){cb(null);return}}cb(u)})},
 async touchUser(u){const ref=fdb.collection('users').doc(u.uid),prov=((u.providerData||[])[0]||{}).providerId||'password';let d;
  try{d=await ref.get()}catch(e){return true}
  if(!d.exists){if(prov==='google.com')await ref.set({uid:u.uid,email:u.email||'',name:u.displayName||'',phone:'',address:'',photo:u.photoURL||'',role:'customer',ts:Date.now(),lastLogin:Date.now(),loginCount:1,provider:prov}).catch(()=>{});return true}
  if(d.data().status==='blocked'){try{await fau.signOut()}catch(e){}alert(t('blockedMsg'));return false}
  const k='nfm_seen_'+u.uid;if(!sessionStorage.getItem(k)){sessionStorage.setItem(k,'1');await ref.update({lastLogin:Date.now(),loginCount:firebase.firestore.FieldValue.increment(1),provider:prov}).catch(()=>{})}
  return true},
 role:'none',
 async myRole(){if(!LIVE)return'owner';const u=fau.currentUser;if(!u){this.role='none';return'none'}
  try{await fdb.collection('owner').doc('me').get();this.role='owner';await this.syncOwner(u);return'owner'}catch(e){}
  try{const d=await fdb.collection('users').doc(u.uid).get(),x=d.exists?d.data():{};this.role=x.status==='blocked'?'blocked':(['admin','staff'].includes(x.role)?x.role:'customer')}catch(e){this.role='customer'}
  return this.role},
 async syncOwner(u){try{const ref=fdb.collection('users').doc(u.uid),d=await ref.get(),x=d.exists?d.data():null,b={uid:u.uid,email:u.email||'',name:(x&&x.name)||u.displayName||'',photo:(x&&x.photo)||u.photoURL||'',role:'owner',lastLogin:Date.now(),provider:((u.providerData||[])[0]||{}).providerId||'password'};
  if(!x)b.ts=Date.now();const k='nfm_own_'+u.uid;if(!sessionStorage.getItem(k)){sessionStorage.setItem(k,'1');b.loginCount=firebase.firestore.FieldValue.increment(1)}
  await ref.set(b,{merge:true})}catch(e){}},
 async setUser(uid,patch){await fdb.collection('users').doc(uid).update(patch)},
 async delUser(uid){await fdb.collection('users').doc(uid).delete()},
 async signUp(email,pass,x){
  const u=(await fau.createUserWithEmailAndPassword(email,pass)).user;
  if(x.name)await u.updateProfile({displayName:x.name});
  try{await u.sendEmailVerification()}catch(e){}
  sessionStorage.setItem('nfm_seen_'+u.uid,'1');
  await fdb.collection('users').doc(u.uid).set({uid:u.uid,email:u.email,name:x.name||'',phone:x.phone||'',address:x.address||'',role:'customer',ts:Date.now(),lastLogin:Date.now(),loginCount:1,provider:'password'});
  return u},
 async ensureUser(u){const ref=fdb.collection('users').doc(u.uid),d=await ref.get();if(!d.exists)await ref.set({uid:u.uid,email:u.email||'',name:u.displayName||'',phone:'',address:'',photo:u.photoURL||'',role:'customer',ts:Date.now()})},
 async signIn(n,ensure){const prov=new firebase.auth.GoogleAuthProvider();prov.setCustomParameters({prompt:'select_account'});let r;
  try{r=await fau.signInWithPopup(prov)}catch(e){if(e.code==='auth/popup-blocked'||e.code==='auth/operation-not-supported-in-this-environment'){await fau.signInWithRedirect(prov);return null}throw e}
  if(ensure!==false)await this.ensureUser(r.user);return r.user},
 async resendVerify(){await fau.currentUser.sendEmailVerification()},
 async reset(email){await fau.sendPasswordResetEmail(email)},
 async signInEmail(email,pass){return (await fau.signInWithEmailAndPassword(email,pass)).user},
 async profile(uid){const d=await fdb.collection('users').doc(uid).get();return d.exists?d.data():{}},
 signOut(){return fau.signOut()},
 async placeOrder(o){return (await fdb.collection('orders').add(o)).id},
 async myOrders(uid){const s=await fdb.collection('orders').where('userId','==',uid).get();return s.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>b.ts-a.ts)},
 async myCoupons(uid){const s=await fdb.collection('coupons').where('uid','==',uid).get();return s.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>b.ts-a.ts)},
 async login(e,p){if(LIVE){try{await fau.signInWithEmailAndPassword(e,p);return true}catch(x){return false}}if(p===(await this.settings()).pass){sessionStorage.setItem('nfm_ok','1');return true}return false},
 async isAdmin(){const r=await this.myRole();return['owner','admin','staff'].includes(r)},
 onAdmin(cb){if(!LIVE){cb(sessionStorage.getItem('nfm_ok')==='1',null);return}fau.onAuthStateChanged(async u=>cb(u?await this.isAdmin():false,u))},
 logout(){if(LIVE)return fau.signOut();sessionStorage.removeItem('nfm_ok')},
 watchOrders(cb){return fdb.collection('orders').orderBy('ts','desc').onSnapshot(s=>cb(s.docs.map(d=>({id:d.id,...d.data()}))),e=>console.error(e))},
 async setStatus(o,st){await fdb.collection('orders').doc(o.id).update({status:st});if(o.coupon)await fdb.collection('coupons').doc(o.coupon).update({used:st==='approved'||st==='completed'}).catch(()=>{})},
 async users(){const s=await fdb.collection('users').get();return s.docs.map(d=>({id:d.id,...d.data()}))},
 async coupons(){const s=await fdb.collection('coupons').get();return s.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>b.ts-a.ts)},
 async createCoupon(c){const code='NFM-'+Math.random().toString(36).slice(2,7).toUpperCase();await fdb.collection('coupons').doc(code).set({...c,used:false,ts:Date.now()})},
 async setCoupon(id,d){await fdb.collection('coupons').doc(id).update(d)},
 async delCoupon(id){await fdb.collection('coupons').doc(id).delete()},
 todayKey(){const p=_parts(Date.now());return p.year+'-'+String(p.month).padStart(2,'0')+'-'+String(p.day).padStart(2,'0')},
 async hitVisit(){const k=this.todayKey();try{if(sessionStorage.getItem('nfm_v_'+k))return;sessionStorage.setItem('nfm_v_'+k,'1')}catch(e){}
  if(!LIVE){const v=store.get('nfm_visits',{});v[k]=(v[k]||0)+1;store.set('nfm_visits',v);return}
  try{await fdb.collection('stats').doc(k).set({n:firebase.firestore.FieldValue.increment(1),ts:Date.now()},{merge:true})}catch(e){}},
 async visits(){const k=this.todayKey();
  if(!LIVE){const v=store.get('nfm_visits',{});return{today:v[k]||0,total:Object.values(v).reduce((a,b)=>a+(+b||0),0)}}
  try{const s=await fdb.collection('stats').get();let today=0,total=0;s.docs.forEach(d=>{const n=+d.data().n||0;total+=n;if(d.id===k)today=n});return{today,total}}catch(e){return{today:0,total:0}}}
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
/* END OF app.js */
