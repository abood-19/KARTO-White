// KARTOO White — shared core for the website and the customer app:
// languages (uz · ru · en · ar), menu, prices, cart and the order API.
export const LANGS = [['uz', 'UZ'], ['ru', 'RU'], ['en', 'EN'], ['ar', 'عربي']];
const T = {
  menu: ['Menyu', 'Меню', 'Menu', 'القائمة'],
  fries: ['Kartoshka fri', 'Картофель фри', 'Fries', 'بطاطا مقلية'],
  juices: ['Sharbatlar', 'Соки', 'Juices', 'العصائر'],
  sauces: ['Souslar', 'Соусы', 'Sauces', 'الصلصات'],
  seasonings: ['Ziravorlar', 'Приправы', 'Seasonings', 'البهارات'],
  jars: ['Ziravor bankalari', 'Баночки специй', 'Seasoning jars', 'علب البهارات'],
  combos: ['Kombolar', 'Комбо', 'Combos', 'الكومبو'],
  all: ['Hammasi', 'Все', 'All', 'الكل'],
  findUs: ['Bizni toping', 'Как нас найти', 'Find us', 'موقعنا'],
  order: ['Buyurtma berish', 'Заказать', 'Order now', 'اطلب الآن'],
  seeMenu: ['Menyuni ko‘rish', 'Смотреть меню', 'See the menu', 'شاهد القائمة'],
  heroKicker: ['Yangi fri · Toshkent', 'Свежий фри · Ташкент', 'Fresh fries · Tashkent', 'بطاطا طازجة · طشقند'],
  heroTitle: ['Tashqarisi tilla.<br>Ichi yumshoq.', 'Золотистый снаружи.<br>Мягкий внутри.', 'Golden outside.<br>Soft inside.', 'ذهبية من الخارج.<br>طرية من الداخل.'],
  heroLead: [
    'O‘lcham, ziravor va sousni tanlang. Kichik porsiyaga 1 ta ziravor bepul, o‘rtaga 2 ta, kattaga 3 ta. Har bir porsiyaga bitta sous sovg‘a.',
    'Выберите размер, приправы и соус. К маленькой порции 1 приправа бесплатно, к средней — 2, к большой — 3. И к каждой порции один соус в подарок.',
    'Pick a size, seasonings and a sauce. Small gets 1 free seasoning, medium 2, large 3 — and every portion comes with one free sauce.',
    'اختر الحجم والبهارات والصلصة. الحجم الصغير معه بهار واحد مجانًا، والوسط بهاران، والكبير 3 بهارات — وصلصة مجانية مع كل حصة.'],
  sizeTitle: ['Uchta o‘lcham', 'Три размера', 'Three sizes', 'ثلاثة أحجام'],
  sizeLead: ['Qadoqni almashtirish uchun S, M yoki L ni bosing.', 'Нажмите S, M или L, чтобы сменить упаковку.', 'Tap S, M or L to switch the box.', 'اضغط S أو M أو L لتغيير العلبة.'],
  grams: ['g', 'г', 'g', 'غ'],
  freeSauce: ['1 ta sous bepul', '1 соус бесплатно', '1 free sauce', 'صلصة واحدة مجانًا'],
  addToCart: ['Savatga qo‘shish', 'В корзину', 'Add to cart', 'أضف إلى السلة'],
  add: ['Qo‘shish', 'Добавить', 'Add', 'أضف'],
  juiceTitle: ['Bizning sharbatlar', 'Наши соки', 'House juices', 'عصائرنا'],
  juiceLead: ['Uchta ta’m — uchta qadoq.', 'Три вкуса — три формата.', 'Three flavours, three ways to drink.', 'ثلاث نكهات بثلاثة أشكال.'],
  bottle: ['Butilka', 'Бутылка', 'Bottle', 'قنينة'],
  can: ['Banka', 'Банка', 'Can', 'علبة'],
  pouch: ['Paket', 'Пакет', 'Pouch', 'كيس'],
  fl_mango: ['Mango', 'Манго', 'Mango', 'مانجو'],
  fl_berry: ['Rezavor', 'Ягоды', 'Berry', 'توت'],
  fl_lemon: ['Limon-yalpiz', 'Лимон-мята', 'Lemon Mint', 'ليمون ونعنع'],
  saucesLead: ['Har porsiyaga bitta sous bepul, qo‘shimchasi — {p}.', 'Один соус к порции бесплатно, каждый дополнительный — {p}.', 'One sauce free with every portion, each extra {p}.', 'صلصة واحدة مجانية مع كل حصة، وكل صلصة إضافية بـ {p}.'],
  seasTitle: ['Yetti xil ziravor', 'Семь приправ', 'Seven seasonings', 'سبعة بهارات'],
  seasLead: ['Kichik — 1, o‘rta — 2, katta — 3 ta bepul. Har bir qo‘shimchasi — {p}.', 'Маленькая — 1, средняя — 2, большая — 3 бесплатно. Каждая дополнительная — {p}.', 'Small 1, medium 2, large 3 free. Each extra {p}.', 'الصغير 1، والوسط 2، والكبير 3 مجانًا. وكل بهار إضافي بـ {p}.'],
  jarsLead: ['Sevimli ziravoringizni uyga olib keting.', 'Заберите любимую приправу домой.', 'Take your favourite seasoning home.', 'خذ بهارك المفضل إلى البيت.'],
  combosTitle: ['Mashhur kombolar', 'Популярные комбо', 'Popular combos', 'الكومبو الأكثر طلبًا'],
  howTitle: ['Qanday ishlaydi', 'Как это работает', 'How it works', 'كيف تطلب'],
  step1: ['O‘lchamni tanlang', 'Выберите размер', 'Choose a size', 'اختر الحجم'],
  step2: ['Ziravor qo‘shing', 'Добавьте приправы', 'Add seasonings', 'أضف البهارات'],
  step3: ['Sousni tanlang', 'Выберите соус', 'Pick a sauce', 'اختر الصلصة'],
  step4: ['Sharbat oling', 'Возьмите сок', 'Grab a juice', 'خذ عصيرًا'],
  address: ['Manzil', 'Адрес', 'Address', 'العنوان'],
  hours: ['Ish vaqti', 'Часы работы', 'Hours', 'ساعات العمل'],
  phone: ['Telefon', 'Телефон', 'Phone', 'الهاتف'],
  social: ['Ijtimoiy tarmoqlar', 'Соцсети', 'Social', 'تواصل معنا'],
  rights: ['Barcha huquqlar himoyalangan.', 'Все права защищены.', 'All rights reserved.', 'جميع الحقوق محفوظة.'],
  appCta: ['Ilovada buyurtma bering', 'Закажите в приложении', 'Order in the app', 'اطلب من التطبيق'],
  appLead: ['Oldindan buyurtma bering, navbatsiz oling va buyurtmani kuzating.', 'Закажите заранее, заберите без очереди и следите за заказом онлайн.', 'Order ahead, skip the line and follow your order live.', 'اطلب مسبقًا بدون انتظار وتابع طلبك مباشرة.'],
  openApp: ['Ilovani ochish', 'Открыть приложение', 'Open the app', 'افتح التطبيق'],
  s1: ['Qarsildoq. Tilla rang. KARTOO.', 'Хрустящий. Золотистый. KARTOO.', 'Crispy. Golden. KARTOO.', 'مقرمشة. ذهبية. KARTOO.'],
  s4: ['To‘rt xil sous', 'Четыре соуса', 'Four sauces', 'أربع صلصات'],
  // app
  hello: ['Salom!', 'Привет!', 'Hello!', 'أهلًا!'],
  hungry: ['Fri yegingiz keldimi?', 'Хочется фри?', 'Craving fries?', 'هل تشتهي البطاطا؟'],
  search: ['Qidiruv: fri, sharbat, sous…', 'Поиск: фри, соки, соусы…', 'Search fries, juices, sauces…', 'ابحث عن بطاطا، عصير، صلصة…'],
  popular: ['Mashhur', 'Популярное', 'Popular', 'الأكثر طلبًا'],
  viewAll: ['Hammasi', 'Все', 'View all', 'عرض الكل'],
  home: ['Asosiy', 'Главная', 'Home', 'الرئيسية'],
  ordersTab: ['Buyurtmalar', 'Заказы', 'Orders', 'الطلبات'],
  offers: ['Aksiyalar', 'Акции', 'Offers', 'العروض'],
  profile: ['Profil', 'Профиль', 'Profile', 'حسابي'],
  cart: ['Savat', 'Корзина', 'Cart', 'السلة'],
  cartEmpty: ['Savat bo‘sh', 'Корзина пуста', 'Your cart is empty', 'السلة فارغة'],
  subtotal: ['Oraliq summa', 'Сумма', 'Subtotal', 'المجموع الفرعي'],
  deliveryFee: ['Yetkazib berish', 'Доставка', 'Delivery', 'التوصيل'],
  free: ['Bepul', 'Бесплатно', 'Free', 'مجانًا'],
  total: ['Jami', 'Итого', 'Total', 'الإجمالي'],
  pickup: ['Olib ketish', 'Самовывоз', 'Pickup', 'استلام من المحل'],
  delivery: ['Yetkazib berish', 'Доставка', 'Delivery', 'توصيل'],
  name: ['Ism', 'Имя', 'Name', 'الاسم'],
  address2: ['Yetkazib berish manzili', 'Адрес доставки', 'Delivery address', 'عنوان التوصيل'],
  note: ['Izoh', 'Комментарий', 'Comment', 'ملاحظة'],
  payment: ['To‘lov', 'Оплата', 'Payment', 'الدفع'],
  cash: ['Naqd', 'Наличные', 'Cash', 'نقدًا'],
  card: ['Karta', 'Карта', 'Card', 'بطاقة'],
  online: ['Click', 'Click', 'Click', 'Click'],
  placeOrder: ['Buyurtma berish', 'Оформить заказ', 'Place order', 'تأكيد الطلب'],
  orderNo: ['Buyurtma №', 'Заказ №', 'Order №', 'الطلب رقم'],
  eta: ['≈ {n} daqiqa', '≈ {n} мин', '≈ {n} min', '≈ {n} دقيقة'],
  st_received: ['Qabul qilindi', 'Принят', 'Received', 'تم الاستلام'],
  st_confirmed: ['Tasdiqlandi', 'Подтверждён', 'Confirmed', 'تم التأكيد'],
  st_preparing: ['Tayyorlanmoqda', 'Готовится', 'Frying now', 'قيد التحضير'],
  st_ready: ['Tayyor — olib keting!', 'Готов — забирайте!', 'Ready — come and get it!', 'جاهز — تفضل باستلامه!'],
  st_out: ['Yo‘lda', 'В пути', 'On the way', 'في الطريق'],
  st_completed: ['Yakunlandi', 'Выполнен', 'Done', 'مكتمل'],
  st_cancelled: ['Bekor qilindi', 'Отменён', 'Cancelled', 'ملغى'],
  needFries: ['Sharbat, qo‘shimcha sous va bankalar fri buyurtmasiga qo‘shiladi — avval fri qo‘shing.', 'Соки, доп. соусы и баночки добавляются к заказу фри — сначала добавьте фри.', 'Juices, extra sauces and jars are added to a fries order — add fries first.', 'تُضاف العصائر والصلصات الإضافية وعلب البهارات إلى طلب البطاطا — أضف البطاطا أولًا.'],
  chooseSeas: ['Ziravorlar · 1 tadan {max} tagacha', 'Приправы · от 1 до {max}', 'Seasonings · choose 1 to {max}', 'البهارات · اختر من 1 إلى {max}'],
  extraEach: ['har qo‘shimchasi +{p}', 'каждая доп. +{p}', 'each extra +{p}', 'كل إضافة +{p}'],
  sauce1free: ['Souslar · 1 tasi bepul', 'Соусы · 1 бесплатно', 'Sauces · 1 free', 'الصلصات · واحدة مجانًا'],
  qty: ['Soni', 'Количество', 'Quantity', 'الكمية'],
  remove: ['O‘chirish', 'Удалить', 'Remove', 'حذف'],
  errName: ['Ism va telefon raqamini kiriting', 'Укажите имя и телефон', 'Enter your name and phone number', 'أدخل الاسم ورقم الهاتف'],
  errAddr: ['Yetkazib berish manzilini kiriting', 'Укажите адрес доставки', 'Enter the delivery address', 'أدخل عنوان التوصيل'],
  errSeas: ['Kamida bitta ziravor tanlang', 'Выберите хотя бы одну приправу', 'Choose at least one seasoning', 'اختر بهارًا واحدًا على الأقل'],
  errMax: ['Ko‘pi bilan {max} ta ziravor', 'Не больше {max} приправ', 'Up to {max} seasonings', 'حتى {max} بهارات كحد أقصى'],
  paused: ['Onlayn buyurtma hozircha to‘xtatilgan', 'Онлайн-заказы временно приостановлены', 'Online ordering is paused right now', 'الطلب عبر الإنترنت متوقف حاليًا'],
  noOrders: ['Hali buyurtmalar yo‘q', 'Заказов пока нет', 'No orders yet', 'لا توجد طلبات بعد'],
  noOffers: ['Hozircha aksiyalar yo‘q', 'Сейчас акций нет', 'No offers right now', 'لا توجد عروض حاليًا'],
  language: ['Til', 'Язык', 'Language', 'اللغة'],
  save: ['Saqlash', 'Сохранить', 'Save', 'حفظ'],
  saved: ['Saqlandi', 'Сохранено', 'Saved', 'تم الحفظ'],
  added: ['Savatga qo‘shildi', 'Добавлено в корзину', 'Added to cart', 'أُضيف إلى السلة'],
  checkout: ['Rasmiylashtirish', 'Оформление', 'Checkout', 'إتمام الطلب'],
  trackTitle: ['Buyurtmangiz', 'Ваш заказ', 'Your order', 'طلبك'],
  backMenu: ['Menyuga qaytish', 'Вернуться в меню', 'Back to the menu', 'العودة إلى القائمة'],
  pack: ['Qadoq', 'Упаковка', 'Packaging', 'العلبة'],
  size: ['O‘lcham', 'Размер', 'Size', 'الحجم'],
  extras: ['Qo‘shimchalar', 'Дополнительно', 'Extras', 'إضافات'],
  newOrder: ['Yangi buyurtma', 'Новый заказ', 'New order', 'طلب جديد'],
  error: ['Xatolik. Qayta urinib ko‘ring.', 'Ошибка. Попробуйте ещё раз.', 'Something went wrong. Please try again.', 'حدث خطأ. حاول مرة أخرى.'],
  install: ['Ilovani o‘rnatish', 'Установить приложение', 'Install the app', 'ثبّت التطبيق'],
  comboOf: ['Kombo', 'Комбо', 'Combo', 'كومبو'],
  sizeS: ['Kichik', 'Маленький', 'Small', 'صغير'],
};
const IDX = { uz: 0, ru: 1, en: 2, ar: 3 };

export function getLang() {
  let l = null;
  try { l = new URLSearchParams(location.search).get('lang') || localStorage.getItem('kw-lang'); } catch {}
  return IDX[l] != null ? l : 'uz';
}
export let lang = getLang();
export function setLang(l) {
  lang = l; try { localStorage.setItem('kw-lang', l); } catch {}
  document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
}
export function t(k, vars) {
  const row = T[k]; let s = row ? row[IDX[lang]] : k;
  if (vars) for (const [a, b] of Object.entries(vars)) s = s.split('{' + a + '}').join(b);
  return s;
}
// "1 free seasoning" with correct plural in every language
export function freeSeas(n) {
  if (lang === 'en') return n === 1 ? '1 free seasoning' : `${n} free seasonings`;
  if (lang === 'ru') return n === 1 ? '1 приправа бесплатно' : `${n} приправы бесплатно`;
  if (lang === 'uz') return `${n} ta ziravor bepul`;
  return n === 1 ? 'بهار واحد مجانًا' : n === 2 ? 'بهاران مجانًا' : `${n} بهارات مجانًا`;
}
export const L = (o) => (o && (o[lang] || o.en || o.uz)) || '';
export function money(n) {
  const v = String(Math.round(n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const cur = { uz: 'so‘m', ru: 'сум', en: 'UZS', ar: 'سوم' }[lang];
  return '⁦' + v + ' ' + cur + '⁩';
}
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// ---- API: the real server when it serves the page, otherwise the in-browser demo ----
let ready = null;
function boot() {
  if (!ready) ready = window.KARTO_SERVER ? Promise.resolve() : import('./mockServer-D44ux4P6.js').then((m) => m.installDemoServer());
  return ready;
}
export async function api(path, opts = {}) {
  await boot();
  const r = await fetch(path, { ...opts, headers: { 'content-type': 'application/json', ...(opts.headers || {}) } });
  let j = null; try { j = await r.json(); } catch {}
  if (!r.ok) { const e = new Error((j && j.error) || r.statusText); e.status = r.status; throw e; }
  return j;
}
export async function live(fn) {
  await boot();
  try { const es = new EventSource('/api/events'); es.onmessage = (e) => { try { fn(JSON.parse(e.data)); } catch {} }; return es; } catch { return null; }
}

// ---- juices: flavour look (colours taken from the user's own juice photos) ----
export const FLAVORS = [
  { id: 'mango', bg: '#FFB52E', bg2: '#FF9A1F', ink: '#4A2300' },
  { id: 'berry', bg: '#E0457B', bg2: '#B8245A', ink: '#FFFFFF' },
  { id: 'lemon', bg: '#D7E86A', bg2: '#B9D13F', ink: '#2E3A0C' },
];
export const FORMATS = ['bottle', 'can', 'pouch'];
export const drinkId = (flavor, fmt) => (fmt === 'bottle' ? flavor : `${flavor}-${fmt}`);
export const packFor = (menu, size) => menu.packaging.find((p) => p.size === size);

// ---- cart (kept on this device) ----
const CK = 'kw-cart-v1';
export const cart = {
  get() { try { const c = JSON.parse(localStorage.getItem(CK)); if (c && Array.isArray(c.items)) return { items: c.items, extras: c.extras || { drinks: {}, sauces: {} } }; } catch {} return { items: [], extras: { drinks: {}, sauces: {} } }; },
  set(c) { try { localStorage.setItem(CK, JSON.stringify(c)); } catch {} window.dispatchEvent(new Event('kw-cart')); },
  clear() { this.set({ items: [], extras: { drinks: {}, sauces: {} } }); },
  count() { const c = this.get(); return c.items.reduce((a, i) => a + (i.qty || 1), 0) + Object.values(c.extras.drinks).reduce((a, b) => a + b, 0) + Object.values(c.extras.sauces).reduce((a, b) => a + b, 0); },
};
// price of one fries portion — the same rule the server uses
export function itemUnit(menu, it) {
  const s = menu.sizes.find((x) => x.id === it.size); if (!s) return 0;
  let u = s.price + Math.max(0, (it.seasonings || []).length - (s.freeSeasonings || 1)) * menu.extraSeasoningPrice;
  let free = s.freeSauces != null ? s.freeSauces : 1;
  for (const [id, q] of Object.entries(it.sauces || {})) { const sc = menu.sauces.find((x) => x.id === id); if (!sc) continue; const pay = Math.max(0, q - free); free = Math.max(0, free - q); u += sc.price * pay; }
  return u;
}
export function extrasTotal(menu, ex) {
  let t = 0;
  for (const [id, q] of Object.entries(ex.drinks || {})) { const d = menu.drinks.find((x) => x.id === id); if (d) t += d.price * q; }
  for (const [id, q] of Object.entries(ex.sauces || {})) { const d = menu.sauces.find((x) => x.id === id); if (d) t += d.price * q; }
  return t;
}
export function cartTotal(menu) {
  // priced exactly as the order that will be sent
  return toOrderItems(menu).reduce((a, it) => a + (itemUnit(menu, it) + extrasTotal(menu, { drinks: it.drinks })) * (it.qty || 1), 0);
}
// extras ride on one portion of fries (the server prices them there)
export function toOrderItems(menu) {
  const c = cart.get(); if (!c.items.length) return [];
  const items = c.items.map((it) => ({ size: it.size, packaging: packFor(menu, it.size).id, seasonings: it.seasonings, sauces: { ...(it.sauces || {}) }, drinks: {}, qty: it.qty || 1 }));
  const ex = c.extras; const hasEx = Object.keys(ex.drinks).length || Object.keys(ex.sauces).length;
  if (hasEx) {
    // put extras on a separate single portion line so per-portion free sauces stay correct
    let host = items.find((i) => i.qty === 1);
    if (!host) { const big = items[0]; big.qty -= 1; host = { ...big, sauces: { ...big.sauces }, drinks: {}, qty: 1 }; items.push(host); }
    host.drinks = { ...ex.drinks };
    // extra sauces are always paid: add them after the portion's own (free) sauces
    for (const [id, q] of Object.entries(ex.sauces)) host.sauces[id] = (host.sauces[id] || 0) + q;
  }
  return items;
}
export const ORDERS_KEY = 'kw-orders';
export function myOrders() { try { return JSON.parse(localStorage.getItem(ORDERS_KEY)) || []; } catch { return []; } }
export function rememberOrder(o) { const a = myOrders().filter((x) => x.ref !== o.ref); a.unshift({ ref: o.ref, k: o.accessKey, number: o.number, at: Date.now() }); try { localStorage.setItem(ORDERS_KEY, JSON.stringify(a.slice(0, 30))); } catch {} }
