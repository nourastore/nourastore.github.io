/* =====================================================
   إعدادات المتجر — غيّري القيم دي
   ===================================================== */
const DEFAULT_LANG = 'ar';              // لغة الموقع أول ما يفتح: 'ar' أو 'en'
const FREE_SHIP = 1500;                 // الشحن مجاني لو الطلب أكتر من المبلغ ده
const SHIP_FEE = 60;                    // سعر الشحن
const UNDERCAP = 120;                   // سعر الطاقية في الطقم
const PINS = 90;                        // سعر الدبابيس في الطقم
const BUNDLE_OFF = 0.15;                // خصم الطقم (0.15 = 15%)

/* =====================================================
   صور المنتجات — ملفات محلية داخل مجلد images
   ===================================================== */
const IMGS = [
  'images/img-0.jpg', 'images/img-1.jpg', 'images/img-2.jpg', 'images/img-3.jpg', 'images/img-4.jpg', 'images/img-5.jpg',
  'images/img-6.jpg', 'images/img-7.jpg', 'images/img-8.jpg', 'images/img-9.jpg', 'images/img-10.jpg', 'images/img-11.jpg',
  'images/img-12.jpg', 'images/img-13.jpg', 'images/img-14.jpg', 'images/img-15.jpg', 'images/img-16.jpg', 'images/img-17.jpg',
  'images/img-18.jpg', 'images/img-19.jpg', 'images/img-20.jpg', 'images/img-21.jpg', 'images/img-22.jpg', 'images/img-23.jpg',
];
// كل الصور بمقاس واحد 3:4 (720×960). لو ضفتي صور جديدة اقصيها بنفس النسبة.

/* الألوان المستخرجة من صور المنتجات */
const C = {
  gelGrey: { n: { en: 'Grey', ar: 'رمادي' }, hex: '#8A8B90' },
  gelBeige: { n: { en: 'Light Beige', ar: 'بيج فاتح' }, hex: '#CBC4B4' },
  gelRust: { n: { en: 'Rust', ar: 'طوبي' }, hex: '#7A2E20' },
  gelCharcoal: { n: { en: 'Charcoal', ar: 'فحمي' }, hex: '#33333B' },
  gelMauve: { n: { en: 'Mauve', ar: 'موف وردي' }, hex: '#8F5A66' },
  gelBurgundy: { n: { en: 'Burgundy', ar: 'نبيتي' }, hex: '#6E1630' },
  crepePlum: { n: { en: 'Plum', ar: 'برقوقي' }, hex: '#562641' },
  crepeBlue: { n: { en: 'Steel Blue', ar: 'أزرق' }, hex: '#314866' },
  crepeSlate: { n: { en: 'Slate', ar: 'رمادي بنفسجي' }, hex: '#5A5160' },
  crepeBrown: { n: { en: 'Dark Brown', ar: 'بني غامق' }, hex: '#3D2B27' },
  crepeNude: { n: { en: 'Nude', ar: 'نود' }, hex: '#D3B39E' },
  crepeRose: { n: { en: 'Dusty Rose', ar: 'وردي ترابي' }, hex: '#A35F64' },
  thaiCharcoal: { n: { en: 'Charcoal', ar: 'فحمي' }, hex: '#5A5D61' },
  thaiBrown: { n: { en: 'Brown', ar: 'بني' }, hex: '#7A5A4C' },
  thaiOlive: { n: { en: 'Olive Grey', ar: 'أخضر رمادي' }, hex: '#666F6A' },
  thaiGrey: { n: { en: 'Grey', ar: 'رمادي' }, hex: '#9A9B9D' },
  thaiTaupe: { n: { en: 'Taupe', ar: 'تاوب' }, hex: '#A29085' },
  thaiWine: { n: { en: 'Wine', ar: 'عنابي' }, hex: '#5C3036' },
  modalTaupe: { n: { en: 'Dark Taupe', ar: 'بني رمادي' }, hex: '#4A423D' },
  modalNavy: { n: { en: 'Navy', ar: 'كحلي' }, hex: '#2B3350' },
  modalAubergine: { n: { en: 'Aubergine', ar: 'باذنجاني' }, hex: '#470F33' },
  modalMocha: { n: { en: 'Mocha', ar: 'موكا' }, hex: '#6B5040' },
  modalChocolate: { n: { en: 'Chocolate', ar: 'شوكولاتة' }, hex: '#30201E' },
  modalSage: { n: { en: 'Sage', ar: 'أخضر مريمية' }, hex: '#A4B49E' },
};

/* الأسعار مستوحاة من منتجات قريبة في النسخة السابقة؛ الأسعار والكميات مؤقتة وتحتاج مراجعة قبل الإطلاق. */
const PRODUCTS = [
  {
    id: 'gel', fabric: 'gel', price: 360,
    name: { en: 'Gel Hijab', ar: 'طرح جل' },
    desc: { en: 'A versatile hijab in polished, easy-to-style shades for everyday looks.', ar: 'طرحة جل بألوان أنيقة سهلة التنسيق لإطلالة يومية مرتبة.' },
    colors: [C.gelGrey, C.gelBeige, C.gelRust, C.gelCharcoal, C.gelMauve, C.gelBurgundy],
    imgs: IMGS.slice(0, 6), stock: 20, best: false, order: 0,
  },
  {
    id: 'crepe', fabric: 'crepe', price: 450,
    name: { en: 'Crepe Hijab', ar: 'طرحة كريب' },
    desc: { en: 'A refined crepe hijab with a softly structured look, available in six colors.', ar: 'طرحة كريب بإطلالة أنيقة وانسدال مرتب، متوفرة بستة ألوان.' },
    colors: [C.crepePlum, C.crepeBlue, C.crepeSlate, C.crepeBrown, C.crepeNude, C.crepeRose],
    imgs: IMGS.slice(6, 12), stock: 20, best: false, order: 1,
  },
  {
    id: 'thai', fabric: 'thai', price: 420,
    name: { en: 'Thai Hijab', ar: 'طرحة تايلاندي' },
    desc: { en: 'A classic Thai-style hijab with a relaxed look, available in a versatile palette.', ar: 'طرحة تايلاندي بإطلالة كلاسيكية، متوفرة بمجموعة ألوان متنوعة.' },
    colors: [C.thaiCharcoal, C.thaiBrown, C.thaiOlive, C.thaiGrey, C.thaiTaupe, C.thaiWine],
    imgs: IMGS.slice(12, 18), stock: 20, best: false, order: 2,
  },
  {
    id: 'modal', fabric: 'modal', price: 400,
    name: { en: 'Modal Hijab', ar: 'طرحة مودال' },
    desc: { en: 'A soft, lightweight modal hijab that drapes smoothly, in six rich shades.', ar: 'طرحة مودال ناعمة وخفيفة بانسدال سلس، متوفرة بستة ألوان غنية.' },
    colors: [C.modalTaupe, C.modalNavy, C.modalAubergine, C.modalMocha, C.modalChocolate, C.modalSage],
    imgs: IMGS.slice(18, 24), stock: 20, best: false, order: 3,
  },
];

/* تصنيفات المنتجات لدليل الأقمشة والفلاتر */
const FABRICS = {
  gel: { name: { en: 'Gel Hijab', ar: 'طرح جل' }, bg: '#D9DDE0' },
  crepe: { name: { en: 'Crepe', ar: 'كريب' }, bg: '#B9A58F' },
  thai: { name: { en: 'Thai Hijab', ar: 'تايلاندي' }, bg: '#A8A196' },
  modal: { name: { en: 'Modal', ar: 'مودال' }, bg: '#B9B0A6' },
};

/* =====================================================
   النصوص [English, عربي]
   ===================================================== */
const T = {
  nav_shop: ['Shop', 'المتجر'], nav_fabrics: ['Types', 'الأنواع'], nav_bundle: ['Sets', 'الأطقم'], nav_reviews: ['Reviews', 'التقييمات'],
  search: ['Search…', 'ابحثي…'], cur: ['EGP', 'ج.م'],
  hero_tag: ['Modest luxury', 'احتشام فاخر'], hero_title: ['Effortless Grace in Every Drape', 'أناقة انسيابية في كل تفصيلة'],
  hero_sub: ['Luxury modest fashion in breathable, softly draped fabrics, made for every day.', 'أزياء محتشمة فاخرة بأقمشة مريحة وانسدال ناعم، صُنعت لتناسب كل يوم.'],
  explore: ['Explore Collection', 'استكشفي المجموعة'], guide: ['Shop by Type', 'تسوقي حسب النوع'],
  fab_title: ['Choose your hijab', 'اختاري طرحتك'], n_colors: ['{n} colors', '{n} ألوان'], opacity: ['Opacity', 'عدم الشفافية'], drape: ['Drape weight', 'وزن الانسدال'],
  breath: ['Breathability', 'التهوية'], cap: ['Undercap', 'الطاقية المناسبة'], shop_fab: ['Shop this fabric', 'تسوقي هذا القماش'],
  shop_title: ['The Collection', 'المجموعة'], all: ['All', 'الكل'], color: ['Color', 'اللون'],
  sort: ['Sort', 'الترتيب'], s_new: ['Newest', 'الأحدث'], s_best: ['Best sellers', 'الأكثر مبيعاً'],
  s_low: ['Price: low to high', 'السعر: الأقل أولاً'], s_high: ['Price: high to low', 'السعر: الأعلى أولاً'],
  max_price: ['Max price', 'أقصى سعر'], none: ['No products match your filters.', 'لا توجد منتجات مطابقة.'],
  best: ['Best Seller', 'الأكثر مبيعاً'], low: ['Low Stock', 'كمية محدودة'], add: ['Add to Cart', 'أضيفي للسلة'],
  sold_out: ['Sold out', 'نفدت الكمية'], only_left: ['Only {n} left', 'متبقي {n} فقط'],
  quick: ['Quick view', 'نظرة سريعة'], dims: ['Dimensions', 'المقاس'], care: ['Care', 'العناية'],
  care_txt: ['Cool hand wash or gentle cycle, low iron, no bleach.', 'غسيل يدوي بارد أو دورة لطيفة، كي على حرارة منخفضة، بدون مبيض.'],
  qty: ['Quantity', 'الكمية'],
  b_title: ['Complete The Look', 'أكملي إطلالتك'], b_sub: ['Hijab + matching undercap + magnetic pins. Save 15%.', 'حجاب + طاقية متناسقة + دبابيس مغناطيسية. وفّري ١٥٪'],
  b_hijab: ['Choose your hijab', 'اختاري حجابك'], b_cap: ['Matching undercap', 'طاقية متناسقة'], b_pins: ['Magnetic pins (set of 3)', 'دبابيس مغناطيسية (٣ قطع)'],
  b_save: ['You save', 'توفّرين'], b_total: ['Set price', 'سعر الطقم'], b_add: ['Add Set to Cart', 'أضيفي الطقم للسلة'], b_name: ['Complete Look', 'الإطلالة الكاملة'],
  rev_title: ['Real Drapes, Real Women', 'إطلالات حقيقية من عميلاتنا'],
  cart: ['Your Cart', 'سلتك'], empty: ['Your cart is empty.', 'سلتك فارغة.'], subtotal: ['Subtotal', 'المجموع الفرعي'],
  shipping: ['Shipping', 'الشحن'], free: ['Free', 'مجاني'], total: ['Total', 'الإجمالي'],
  ship_more: ['Add {n} more for free shipping', 'أضيفي {n} للحصول على شحن مجاني'], ship_ok: ["You've unlocked free shipping!", 'حصلتِ على شحن مجاني!'],
  remove: ['Remove', 'حذف'],
close: ['Close', 'إغلاق'], continue: ['Continue shopping', 'تابعي التسوق'],
  news: ['Join the NOURA letter', 'انضمي لنشرة نورة'], email: ['Your email', 'بريدك الإلكتروني'], subscribe: ['Subscribe', 'اشتركي'],
  subscribed: ['Thank you for subscribing!', 'شكراً لاشتراكك!'], bad_email: ['Enter a valid email', 'أدخلي بريداً صحيحاً'],
  rights: ['© 2026 NOURA. All rights reserved.', '© 2026 نورة. جميع الحقوق محفوظة.'],
};

/* =====================================================
   الأيقونات
   ===================================================== */
const ICONS = {
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  minus: '<path d="M5 12h14"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  msg: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  check: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
};
const ic = (name, size = 20, fill = 'none') =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;

/* =====================================================
   الحالة والأدوات المساعدة
   ===================================================== */
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const load = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
const find = (id) => PRODUCTS.find((p) => p.id === id);

const S = {
  lang: load('noura-lang', DEFAULT_LANG),
  cart: load('noura-cart', []).filter((x) => x && x.pid && find(x.pid)),
  fabric: 'all', color: 'all', query: '', sort: 'new', max: 600,
  bundle: { pid: PRODUCTS[0].id, ci: 0 },
  quick: null, qci: 0, qii: 0, qq: 1,
  form: null, errs: {}, done: null,
};
const cardCi = {}; // اللون المختار في كل كارت

const t = (k) => (T[k] ? T[k][S.lang === 'ar' ? 1 : 0] : k);
const pick = (o) => o[S.lang];
const money = (n) => `${Math.round(n).toLocaleString(S.lang === 'ar' ? 'ar-EG' : 'en-US')} ${t('cur')}`;
const used = (pid) => S.cart.reduce((a, x) => (x.pid === pid ? a + x.qty : a), 0);
const left = (pid) => Math.max(0, (find(pid)?.stock || 0) - used(pid));
const subtotal = () => S.cart.reduce((a, x) => a + x.qty * x.price, 0);
const shippingFor = (sub) => (sub === 0 || sub >= FREE_SHIP ? 0 : SHIP_FEE);
function save() {
  try { localStorage.setItem('noura-cart', JSON.stringify(S.cart)); localStorage.setItem('noura-lang', JSON.stringify(S.lang)); } catch { /* ignore */ }
}

const img = (src, alt, hex, cls = '') =>
  `<div class="ph ${cls}" style="--hex:${hex}"><img src="${src}" alt="${esc(alt)}" loading="lazy" onerror="this.remove()"></div>`;
const meter = (v) => `<div class="meter">${[1, 2, 3, 4, 5].map((i) => `<span class="${i <= v ? 'on' : ''}"></span>`).join('')}</div>`;
const swatch = (c, on, attr, size = '') =>
  `<button class="sw ${on ? 'on' : ''}" style="background:${c.hex};${size}" title="${esc(pick(c.n))}" aria-label="${esc(pick(c.n))}" ${attr}></button>`;

/* =====================================================
   العرض
   ===================================================== */
function applyLang() {
  document.documentElement.lang = S.lang;
  document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
  applyTheme();
  document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = t(el.dataset.t); });
  document.querySelectorAll('[data-tp]').forEach((el) => { el.placeholder = t(el.dataset.tp); });
  save();
  renderAll();
}

const HERO_IMAGE_DATA = 'images/img-24.webp';

function renderAll() {
  $('#heroImg').innerHTML = '<img src="' + HERO_IMAGE_DATA + '" alt="NOURA hijab" class="hero-art">';
  renderTypes(); renderCatalog(); renderBundle(); renderCart();
}

function renderTypes() {
  $('#typesGrid').innerHTML = PRODUCTS.map((p) => `
    <button class="type-card" data-type="${p.fabric}">
      <div class="type-img">${img(p.imgs[0], pick(p.name), p.colors[0].hex, 'fill')}</div>
      <h3>${esc(pick(p.name))}</h3>
      <p class="muted">${t('n_colors').replace('{n}', p.colors.length)}</p>
      <div class="dots">${p.colors.map((c) => `<span class="dot" style="background:${c.hex}"></span>`).join('')}</div>
    </button>`).join('');
}

const ALL_COLORS = [...new Map(PRODUCTS.flatMap((p) => p.colors).map((c) => [c.n.en, c])).values()];

function card(p) {
  const ci = cardCi[p.id] || 0, c = p.colors[ci], out = left(p.id) === 0;
  return `
    <article class="card">
      <div class="card-img">
        ${img(p.imgs[ci % p.imgs.length], pick(p.name), c.hex)}
        <div class="badges">
          ${p.best ? `<span class="badge dark">${t('best')}</span>` : ''}
          ${p.stock <= 5 && !out ? `<span class="badge terra">${t('low')}</span>` : ''}
        </div>
        <button class="quick-btn" data-quick="${p.id}">${ic('eye', 14)} ${t('quick')}</button>
      </div>
      <div class="card-head"><h3>${esc(pick(p.name))}</h3><p>${money(p.price)}</p></div>
      <div class="swatches">${p.colors.map((x, i) => swatch(x, i === ci, `data-card="${p.id}" data-ci="${i}"`)).join('')}</div>
      <button class="btn btn-dark full" data-add="${p.id}" ${out ? 'disabled' : ''}>${out ? t('sold_out') : t('add')}</button>
    </article>`;
}

function renderCatalog() {
  $('#fabChips').innerHTML = `<button class="chip ${S.fabric === 'all' ? 'on' : ''}" data-fab="all">${t('all')}</button>` +
    Object.keys(FABRICS).map((k) => `<button class="chip ${S.fabric === k ? 'on' : ''}" data-fab="${k}">${pick(FABRICS[k].name)}</button>`).join('');
  $('#colorChips').innerHTML = `<button class="mini-chip ${S.color === 'all' ? 'on' : ''}" data-color="all">${t('all')}</button>` +
    ALL_COLORS.map((c) => swatch(c, S.color === c.n.en, `data-color="${c.n.en}"`)).join('');
  $('#maxVal').textContent = S.max;
  const cq = $('#clearQuery');
  cq.hidden = !S.query; cq.textContent = `“${S.query}” ✕`;

  const q = S.query.trim().toLowerCase();
  const list = PRODUCTS.filter((p) =>
    (S.fabric === 'all' || p.fabric === S.fabric) &&
    (S.color === 'all' || p.colors.some((c) => c.n.en === S.color)) &&
    p.price <= S.max &&
    `${p.name.en} ${p.name.ar}`.toLowerCase().includes(q));
  const by = {
    new: (a, b) => a.order - b.order,
    best: (a, b) => b.best - a.best || a.order - b.order,
    low: (a, b) => a.price - b.price,
    high: (a, b) => b.price - a.price,
  };
  list.sort(by[S.sort]);
  $('#grid').innerHTML = list.length ? list.map((p) => card(p, 'catalog')).join('') : `<p class="empty">${t('none')}</p>`;
}

function bundleInfo() {
  const p = find(S.bundle.pid), ci = Math.min(S.bundle.ci, p.colors.length - 1), c = p.colors[ci];
  const sum = p.price + UNDERCAP + PINS, total = Math.round(sum * (1 - BUNDLE_OFF));
  return { p, c, sum, total, image: p.imgs[ci % p.imgs.length] };
}

function renderBundle() {
  $('#bundleBox').innerHTML = `
    <div class="bundle-head"><h2>${t('b_title')}</h2><p class="muted">${t('b_sub')}</p></div>
    <ul class="bundle-items">
      <li><span class="bi-name">${t('b_hijab_item')}</span><span class="bi-val">${t('b_choice')}</span></li>
      <li><span class="bi-name">${t('b_cap')}</span><span class="bi-val">${money(UNDERCAP)}</span></li>
      <li><span class="bi-name">${t('b_pins')}</span><span class="bi-val">${money(PINS)}</span></li>
      <li><span class="bi-name">${t('b_disc')}</span><span class="bi-val">${Math.round(BUNDLE_OFF * 100)}${S.lang === 'ar' ? '٪' : '%'}</span></li>
    </ul>
    <div class="bundle-foot"><button class="btn btn-dark" id="bundleAdd">${t('b_add')}</button></div>`;
}

function renderBundleModal() {
  const { p, c, sum, total } = bundleInfo(), out = left(p.id) === 0;
  $('#bundleModal').innerHTML = `
    <button class="close" data-close aria-label="${t('close')}">${ic('x', 18)}</button>
    <h3 class="bm-title">${t('b_title')}</h3>
    <p class="muted">${t('b_pick')}</p>
    <p class="bm-label">${t('b_hijab')}</p>
    <div class="bm-opts">${PRODUCTS.map((x) => `<button class="bm-opt ${x.id === p.id ? 'on' : ''}" data-bpid="${x.id}"><span>${esc(pick(x.name))}</span><b>${money(x.price)}</b></button>`).join('')}</div>
    <p class="bm-label">${t('color')}: ${pick(c.n)}</p>
    <div class="inline">${p.colors.map((x, i) => swatch(x, x === c, `data-bci="${i}"`, 'width:28px;height:28px')).join('')}</div>
    <ul class="sum">
      <li><span>${pick(p.name)}</span><span>${money(p.price)}</span></li>
      <li><span>${t('b_cap')} (${pick(c.n)})</span><span>${money(UNDERCAP)}</span></li>
      <li><span>${t('b_pins')}</span><span>${money(PINS)}</span></li>
      <li class="save"><span>${t('b_save')}</span><span>${money(sum - total)}</span></li>
      <li class="tot"><span>${t('b_total')}</span><span>${money(total)}</span></li>
    </ul>
    <div class="bm-actions">
      <button class="btn btn-line" data-close>${t('b_cancel')}</button>
      <button class="btn btn-dark" id="bundleConfirm" ${out ? 'disabled' : ''}>${out ? t('sold_out') : t('b_confirm')}</button>
    </div>`;
}

let lastCount = -1;
function renderQuick() {
  const p = S.quick, c = p.colors[S.qci], max = left(p.id);
  S.qq = Math.max(1, Math.min(S.qq, max || 1));
  $('#quickBox').innerHTML = `
    <button class="close" data-close aria-label="${t('close')}">${ic('x', 18)}</button>
    <div class="q-gallery">
      ${img(p.imgs[S.qii], pick(p.name), c.hex, 'q-main')}
      <div class="thumbs">${p.imgs.map((s, i) => `<button class="thumb ${i === S.qii ? 'on' : ''}" data-qii="${i}">${img(s, '', c.hex, 'fill')}</button>`).join('')}</div>
    </div>
    <div class="q-info">
      <p class="small-terra">${pick(FABRICS[p.fabric].name)}</p>
      <h3>${esc(pick(p.name))}</h3>
      <p class="price">${money(p.price)}</p>
      ${max > 0 && max <= 5 ? `<p class="small-terra">${t('only_left').replace('{n}', max)}</p>` : ''}
      <p class="muted">${esc(pick(p.desc))}</p>
      <div class="inline"><span class="label">${t('color')}:</span>${p.colors.map((x, i) => swatch(x, i === S.qci, `data-qci="${i}"`)).join('')}<span>${pick(c.n)}</span></div>
      <p><span class="label">${t('dims')}: </span>200 × 75 cm</p>
      <p><span class="label">${t('care')}: </span>${t('care_txt')}</p>
      <div class="inline"><span class="label">${t('qty')}:</span>
        <div class="stepper">
          <button data-qq="-1" aria-label="-" ${S.qq <= 1 ? 'disabled' : ''}>${ic('minus', 14)}</button>
          <b>${S.qq}</b>
          <button data-qq="1" aria-label="+" ${S.qq >= max ? 'disabled' : ''}>${ic('plus', 14)}</button>
        </div>
      </div>
      <button class="btn btn-dark full" id="quickAdd" ${max === 0 ? 'disabled' : ''}>${max === 0 ? t('sold_out') : t('add')}</button>
    </div>`;
}

/* =====================================================
   السلة المحلية
   ===================================================== */
function afterCart() { save(); renderCart(); renderCatalog(); renderBundle(); }

function addItem(item, q = 1) {
  const add = Math.min(q, left(item.pid));
  if (add <= 0) return;
  const ex = S.cart.find((x) => x.key === item.key);
  if (ex) ex.qty += add; else S.cart.push({ ...item, qty: add });
  afterCart();
  openOv('cartOv');
}
function changeQty(key, d) {
  const it = S.cart.find((x) => x.key === key);
  if (!it || (d > 0 && left(it.pid) === 0)) return;
  it.qty += d;
  if (it.qty <= 0) S.cart = S.cart.filter((x) => x !== it);
  afterCart();
}
function removeItem(key) { S.cart = S.cart.filter((x) => x.key !== key); afterCart(); }


/* =====================================================
   النوافذ
   ===================================================== */
function openOv(id) { $('#' + id).classList.add('open'); document.body.classList.add('lock'); }
function closeOv(ov) {
  if (!ov) return;
  ov.classList.remove('open');
  if (ov.id === 'quickOv') S.quick = null;
  if (!document.querySelector('.overlay.open')) document.body.classList.remove('lock');
}
function openQuick(id) { S.quick = find(id); S.qci = 0; S.qii = 0; S.qq = 1; renderQuick(); openOv('quickOv'); }

/* =====================================================
   الأحداث
   ===================================================== */
document.addEventListener('click', (e) => {
  const on = (sel) => e.target.closest(sel);
  const btn = on('button');
  if (btn && btn.disabled) return;
  if (e.target.classList.contains('overlay')) return closeOv(e.target);
  let b;

  if ((b = on('[data-close]'))) return closeOv(b.closest('.overlay'));
  if ((b = on('[data-quick]'))) return openQuick(b.dataset.quick);
  if ((b = on('[data-card]'))) {
    const cardEl = b.closest('.card'), p = find(cardEl?.dataset.product), ci = +b.dataset.ci;
    if (!cardEl || !p || !p.colors[ci]) return;
    cardCi[b.dataset.card] = ci;
    const photo = cardEl.querySelector('.card-img .ph'), image = photo?.querySelector('img');
    if (photo) photo.style.setProperty('--hex', p.colors[ci].hex);
    if (image) { image.src = p.imgs[ci % p.imgs.length]; image.alt = pick(p.name); }
    cardEl.querySelectorAll('.swatches [data-ci]').forEach((sw) => sw.classList.toggle('on', +sw.dataset.ci === ci));
    return;
  }
  if ((b = on('[data-add]'))) {
    const p = find(b.dataset.add), cardEl = b.closest('.card'), key = `${cardEl?.dataset.cardScope || 'catalog'}:${p.id}`, ci = cardCi[key] || 0, c = p.colors[ci];
    return addItem({ key: `${p.id}-${c.n.en}`, pid: p.id, name: p.name, color: c.n, price: p.price, img: p.imgs[ci % p.imgs.length] });
  }
  if ((b = on('[data-fab]'))) { S.fabric = b.dataset.fab; return renderCatalog(); }
  if ((b = on('[data-color]'))) { S.color = b.dataset.color; return renderCatalog(); }
  if ((b = on('[data-type]'))) { S.fabric = b.dataset.type; renderCatalog(); return $('#collection').scrollIntoView({ behavior: 'smooth' }); }
  if ((b = on('[data-bci]'))) { S.bundle.ci = +b.dataset.bci; return renderBundleModal(); }
  if ((b = on('[data-bpid]'))) { S.bundle = { pid: b.dataset.bpid, ci: 0 }; return renderBundleModal(); }
  if (on('#bundleAdd')) { renderBundleModal(); return openOv('bundleOv'); }
  if (on('#bundleConfirm')) {
    const { p, c, total, image } = bundleInfo();
    closeOv($('#bundleOv'));
    return addItem({
      key: `bundle-${p.id}-${c.n.en}`, pid: p.id, color: c.n, price: total, img: image,
      name: { en: `${T.b_name[0]}: ${p.name.en}`, ar: `${T.b_name[1]}: ${p.name.ar}` },
    });
  }
  if ((b = on('[data-qci]'))) { S.qci = +b.dataset.qci; S.qii = S.qci % S.quick.imgs.length; return renderQuick(); }
  if ((b = on('[data-qii]'))) { S.qii = +b.dataset.qii; return renderQuick(); }
  if ((b = on('[data-qq]'))) { S.qq += +b.dataset.qq; return renderQuick(); }
  if (on('#quickAdd')) {
    const p = S.quick, c = p.colors[S.qci], q = S.qq;
    closeOv($('#quickOv'));
    return addItem({ key: `${p.id}-${c.n.en}`, pid: p.id, name: p.name, color: c.n, price: p.price, img: p.imgs[S.qii] }, q);
  }
  if ((b = on('[data-inc]'))) return changeQty(b.dataset.inc, 1);
  if ((b = on('[data-dec]'))) return changeQty(b.dataset.dec, -1);
  if ((b = on('[data-rm]'))) return removeItem(b.dataset.rm);
  if (on('#cartBtn')) return openOv('cartOv');
  if (on('#langBtn')) { S.lang = S.lang === 'ar' ? 'en' : 'ar'; return applyLang(); }
  if (on('#searchBtn')) { const s = $('#search'); s.classList.toggle('open'); if (s.classList.contains('open')) s.focus(); return; }
  if (on('#clearQuery')) { S.query = ''; $('#search').value = ''; renderCatalog(); }
});

document.addEventListener('input', (e) => {
  if (e.target.id === 'search') {
    S.query = e.target.value;
    renderCatalog();
    const r = $('#collection').getBoundingClientRect();
    if (S.query && (r.top > innerHeight || r.bottom < 0)) $('#collection').scrollIntoView({ behavior: 'smooth' });
  }
  if (e.target.id === 'maxPrice') { S.max = +e.target.value; renderCatalog(); }
});

document.addEventListener('change', (e) => {
  if (e.target.id === 'sort') { S.sort = e.target.value; renderCatalog(); }
  if (e.target.id === 'bundleSel') { S.bundle = { pid: e.target.value, ci: 0 }; renderBundle(); }
});

document.addEventListener('submit', (e) => {
  e.preventDefault();
  if (e.target.id === 'newsForm') {
    const input = $('#newsEmail'), msg = $('#newsMsg'), ok = /^\S+@\S+\.\S+$/.test(input.value.trim());
    msg.textContent = ok ? t('subscribed') : t('bad_email');
    msg.className = 'news-msg ' + (ok ? 'ok' : 'bad');
    if (ok) input.value = '';
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { const open = [...document.querySelectorAll('.overlay.open')].pop(); closeOv(open); }
});


/* =====================================================
   NOURA local enhancements: offers, combined filters, wishlist & viewed history
   All customer state stays in this browser's localStorage.
   ===================================================== */
const SALE_RATE = { gel: 0.15, crepe: 0.10, thai: 0.10, modal: 0.12 };
const PRODUCT_SIZE = '200 × 75 cm';
Object.assign(T, {
  nav_offers: ['Offers', 'العروض'], offers_kicker: ['A little something special', 'اختيارات بسعر ألطف'],
  offers_title: ['The NOURA Edit: Offers', 'عروض نورة'],
  offers_sub: ['Selected pieces, with the original and reduced prices shown clearly.', 'اختيارات محددة بسعرها قبل وبعد الخصم بوضوح.'],
  min_price: ['Min price', 'أقل سعر'], size: ['Size', 'المقاس'],
  save_badge: ['Save {n}%', 'خصم {n}٪'], add: ['Add to Cart', 'أضيفي للسلة'],
  wishlist_title: ['Your Wishlist', 'قائمة المفضلة'], empty_recent: ['Products you view will appear here.', 'المنتجات التي تشاهدينها ستظهر هنا.'],
  empty_wishlist: ['Save a piece you love with the heart button.', 'احفظي ما يعجبكِ بالضغط على رمز القلب.'],
  local_only: ['This cart is saved only in this browser. No order or payment is submitted.', 'السلة محفوظة في هذا المتصفح فقط؛ لا يتم إرسال طلب أو دفع.'],
  continue_shopping: ['Continue shopping', 'تابعي التسوق'], color: ['Color', 'اللون'],
  switch_dark: ['Switch to dark mode', 'التبديل للوضع الداكن'], switch_light: ['Switch to light mode', 'التبديل للوضع الفاتح'],
  b_hijab_item: ['Hijab', 'الحجاب'], b_choice: ['Your choice', 'حسب اختيارك'], b_disc: ['Set discount', 'خصم الطقم'],
  b_pick: ['Choose your hijab and color, then confirm.', 'اختاري الطرحة واللون ثم أكدي الإضافة.'],
  b_confirm: ['Confirm & add to cart', 'تأكيد وإضافة للسلة'], b_cancel: ['Cancel', 'إلغاء']
});
S.minPrice = 250;
S.size = 'all';
S.theme = load('noura-theme', 'light');
S.wishlist = load('noura-wishlist', []).filter((id) => find(id));

function effectivePrice(p) { return Math.round(p.price * (1 - (SALE_RATE[p.id] || 0))); }
function applyTheme() {
  S.theme = S.theme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = S.theme;
  const button = $('#themeBtn');
  if (button) {
    const dark = S.theme === 'dark';
    button.innerHTML = `<span class="knob">${ic(dark ? 'sun' : 'moon', 14)}</span>`;
    button.setAttribute('role', 'switch'); button.setAttribute('aria-checked', dark ? 'true' : 'false');
    button.setAttribute('aria-label', t(dark ? 'switch_light' : 'switch_dark'));
    button.title = t(dark ? 'switch_light' : 'switch_dark');
  }
}

function save() {
  try {
    localStorage.setItem('noura-cart', JSON.stringify(S.cart));
    localStorage.setItem('noura-lang', JSON.stringify(S.lang));
    localStorage.setItem('noura-wishlist', JSON.stringify(S.wishlist));
    localStorage.setItem('noura-theme', JSON.stringify(S.theme));
  } catch (_) { /* Storage may be unavailable in private browsing. */ }
}
function renderAll() { $('#heroImg').innerHTML = '<img src="' + HERO_IMAGE_DATA + '" alt="NOURA hijab" class="hero-art">'; renderTypes(); renderCatalog(); renderBundle(); renderCart(); renderPersonalSections(); }
function renderTypes() {
  $('#typesGrid').innerHTML = PRODUCTS.map((p) => `<button class="type-card" data-type="${p.fabric}"><div class="type-img">${img(p.imgs[0], pick(p.name), p.colors[0].hex, 'fill')}</div><h3>${esc(pick(p.name))}</h3></button>`).join('');
}

function formatPrice(p) {
  const sale = effectivePrice(p);
  return SALE_RATE[p.id] ? `<span class="price-stack"><span class="price-sale">${money(sale)}</span><del class="price-old">${money(p.price)}</del></span>` : `<span>${money(p.price)}</span>`;
}
function card(p, scope = 'catalog') {
  const key = `${scope}:${p.id}`;
  const ci = cardCi[key] || 0, c = p.colors[ci], out = left(p.id) === 0;
  const sale = SALE_RATE[p.id] ? `<span class="badge offer">${t('save_badge').replace('{n}', Math.round(SALE_RATE[p.id] * 100))}</span>` : '';
  const isFav = S.wishlist.includes(p.id);
  return `<article class="card" data-product="${p.id}" data-card-scope="${scope}">
    <div class="card-img">
      ${img(p.imgs[ci % p.imgs.length], pick(p.name), c.hex)}
      <div class="badges">${sale}${p.best ? `<span class="badge dark">${t('best')}</span>` : ''}${p.stock <= 5 && !out ? `<span class="badge terra">${t('low')}</span>` : ''}</div>
      <button class="fav-btn ${isFav ? 'active' : ''}" data-wish="${p.id}" aria-label="${isFav ? (S.lang === 'ar' ? 'إزالة من المفضلة' : 'Remove from wishlist') : (S.lang === 'ar' ? 'أضيفي للمفضلة' : 'Add to wishlist')}" aria-pressed="${isFav}">${ic('star', 19, isFav ? 'currentColor' : 'none')}</button>
      <button class="quick-btn" data-quick="${p.id}">${ic('eye', 14)} ${t('quick')}</button>
    </div>
    <h3 class="card-title">${esc(pick(p.name))}</h3>
    <div class="card-price">${formatPrice(p)}</div>
    <p class="size-note">${esc(PRODUCT_SIZE)}</p>
    <div class="swatches">${p.colors.map((x, i) => swatch(x, i === ci, `data-card="${key}" data-ci="${i}"`)).join('')}</div>
    <button class="btn btn-dark full" data-add="${p.id}" ${out ? 'disabled' : ''}>${out ? t('sold_out') : t('add')}</button>
  </article>`;
}
function renderCatalog() {
  $('#fabChips').innerHTML = `<button class="chip ${S.fabric === 'all' ? 'on' : ''}" data-fab="all">${t('all')}</button>` +
    Object.keys(FABRICS).map((k) => `<button class="chip ${S.fabric === k ? 'on' : ''}" data-fab="${k}">${pick(FABRICS[k].name)}</button>`).join('');
  $('#colorChips').innerHTML = `<button class="mini-chip ${S.color === 'all' ? 'on' : ''}" data-color="all">${t('all')}</button>` +
    ALL_COLORS.map((c) => swatch(c, S.color === c.n.en, `data-color="${c.n.en}"`)).join('');
  const min = $('#minPrice'), max = $('#maxPrice');
  if (min) { min.value = S.minPrice; $('#minVal').textContent = S.minPrice; }
  if (max) { max.value = S.max; $('#maxVal').textContent = S.max; }
  const size = $('#sizeFilter'); if (size) size.value = S.size;
  const clear = $('#clearQuery');
  const active = S.query || S.fabric !== 'all' || S.color !== 'all' || S.minPrice > 250 || S.max < 600 || S.size !== 'all';
  clear.hidden = !active;
  clear.textContent = S.query ? `“${S.query}” ×` : (S.lang === 'ar' ? 'مسح الفلاتر ×' : 'Clear filters ×');
  const q = S.query.trim().toLocaleLowerCase();
  const list = PRODUCTS.filter((p) => {
    const price = effectivePrice(p);
    return (S.fabric === 'all' || p.fabric === S.fabric) &&
      (S.color === 'all' || p.colors.some((c) => c.n.en === S.color)) &&
      price >= S.minPrice && price <= S.max &&
      (S.size === 'all' || S.size === PRODUCT_SIZE) &&
      `${p.name.en} ${p.name.ar} ${FABRICS[p.fabric].name.en} ${FABRICS[p.fabric].name.ar}`.toLocaleLowerCase().includes(q);
  });
  const by = { new: (a,b) => a.order-b.order, best: (a,b) => b.best-a.best || a.order-b.order,
    low: (a,b) => effectivePrice(a)-effectivePrice(b), high: (a,b) => effectivePrice(b)-effectivePrice(a) };
  list.sort(by[S.sort] || by.new);
  $('#grid').innerHTML = list.length ? list.map((p) => card(p, 'catalog')).join('') : `<p class="empty">${t('none')}</p>`;
  $('#offersGrid').innerHTML = PRODUCTS.filter((p) => SALE_RATE[p.id]).map((p) => card(p, 'offer')).join('');
}
function renderCart() {
  const count = S.cart.reduce((a, x) => a + x.qty, 0), sub = subtotal(), ship = shippingFor(sub), need = Math.max(0, FREE_SHIP - sub);
  const badge = $('#count'); badge.textContent = count || '';
  if (lastCount !== -1 && count > lastCount) { badge.classList.remove('pop'); void badge.offsetWidth; badge.classList.add('pop'); }
  lastCount = count;
  const head = `<div class="d-head"><h2>${t('cart')}</h2><button class="icon-btn" data-close aria-label="${t('close')}">${ic('x', 22)}</button></div>`;
  if (!S.cart.length) {
    $('#cartBox').innerHTML = head + `<p class="empty">${t('empty')}</p><div class="d-foot"><p class="note">${t('local_only')}</p><button class="btn btn-dark full" data-close>${t('continue_shopping')}</button></div>`;
    return;
  }
  $('#cartBox').innerHTML = head + `<div class="ship"><p>${need > 0 ? t('ship_more').replace('{n}', money(need)) : t('ship_ok')}</p><div class="bar"><i style="width:${Math.min(100, (sub / FREE_SHIP) * 100)}%"></i></div></div>
    <ul class="items">${S.cart.map((i) => `<li class="item">${img(i.img, '', '#D9C7B0')}<div class="item-body"><p class="name">${esc(pick(i.name))}</p>${i.color ? `<p class="muted">${esc(pick(i.color))}</p>` : ''}<p>${money(i.price)}</p><p class="size-note">${PRODUCT_SIZE}</p><div class="inline" style="margin-top:.5rem"><div class="stepper"><button data-dec="${esc(i.key)}" aria-label="-">${ic('minus',14)}</button><b>${i.qty}</b><button data-inc="${esc(i.key)}" aria-label="+" ${left(i.pid) === 0 ? 'disabled' : ''}>${ic('plus',14)}</button></div><button class="trash" data-rm="${esc(i.key)}" aria-label="${t('remove')}">${ic('trash',16)}</button></div></div></li>`).join('')}</ul>
    <div class="d-foot"><p class="line"><span>${t('subtotal')}</span><span>${money(sub)}</span></p><p class="line"><span>${t('shipping')}</span><span>${ship ? money(ship) : t('free')}</span></p><p class="line tot"><span>${t('total')}</span><span>${money(sub + ship)}</span></p><p class="note">${t('local_only')}</p><button class="btn btn-line full" data-close>${t('continue_shopping')}</button></div>`;
}
function renderQuick() {
  const p = S.quick, c = p.colors[S.qci], max = left(p.id); S.qq = Math.max(1, Math.min(S.qq, max || 1));
  const salePrice = effectivePrice(p);
  $('#quickBox').innerHTML = `<button class="close" data-close aria-label="${t('close')}">${ic('x',18)}</button><div class="q-gallery">${img(p.imgs[S.qii], pick(p.name), c.hex, 'q-main')}<div class="thumbs">${p.imgs.map((s,i) => `<button class="thumb ${i===S.qii?'on':''}" data-qii="${i}">${img(s,'',c.hex,'fill')}</button>`).join('')}</div></div>
  <div class="q-info"><p class="small-terra">${pick(FABRICS[p.fabric].name)}</p><h3>${esc(pick(p.name))}</h3><p class="price">${SALE_RATE[p.id] ? `<span class="price-sale">${money(salePrice)}</span> <del class="price-old">${money(p.price)}</del>` : money(p.price)}</p>${SALE_RATE[p.id] ? `<span class="badge offer">${t('save_badge').replace('{n}', Math.round(SALE_RATE[p.id]*100))}</span>` : ''}${max>0&&max<=5?`<p class="small-terra">${t('only_left').replace('{n}',max)}</p>`:''}<p class="muted">${esc(pick(p.desc))}</p><div class="inline"><span class="label">${t('color')}:</span>${p.colors.map((x,i)=>swatch(x,i===S.qci,`data-qci="${i}"`)).join('')}<span>${pick(c.n)}</span></div><p><span class="label">${t('dims')}: </span>${PRODUCT_SIZE}</p><p><span class="label">${S.lang==='ar'?'المقاسات المتاحة':'Available size'}: </span>${S.lang==='ar'?'مقاس واحد':'One size'}</p><p><span class="label">${t('care')}: </span>${t('care_txt')}</p><div class="inline"><span class="label">${t('qty')}:</span><div class="stepper"><button data-qq="-1" aria-label="-" ${S.qq<=1?'disabled':''}>${ic('minus',14)}</button><b>${S.qq}</b><button data-qq="1" aria-label="+" ${S.qq>=max?'disabled':''}>${ic('plus',14)}</button></div></div><button class="btn btn-dark full" id="quickAdd" ${max===0?'disabled':''}>${max===0?t('sold_out'):t('add')}</button></div>`;
}
function addItem(item, q = 1) {
  const p = item.pid && find(item.pid);
  if (p && item.price === p.price) item = { ...item, price: effectivePrice(p), size: PRODUCT_SIZE };
  const add = Math.min(q, left(item.pid)); if (add <= 0) return;
  const ex = S.cart.find((x) => x.key === item.key);
  if (ex) ex.qty += add; else S.cart.push({ ...item, qty: add, size: PRODUCT_SIZE });
  afterCart(); openOv('cartOv');
}
function openQuick(id) {
  S.quick = find(id); if (!S.quick) return;
  S.qci = 0; S.qii = 0; S.qq = 1; renderQuick(); openOv('quickOv');
}
function renderPersonalSections() {
  $('#wishCount').textContent = S.wishlist.length || '';
  $('#wishlistBtn').classList.toggle('has', S.wishlist.length > 0);
  const wished = S.wishlist.map(find).filter(Boolean);
  $('#wishlist').hidden = !wished.length;
  $('#wishlistGrid').innerHTML = wished.length ? wished.map((p) => card(p, 'wishlist')).join('') : `<p class="empty">${t('empty_wishlist')}</p>`;
}

function toggleWishlist(id) {
  if (!find(id)) return;
  S.wishlist = S.wishlist.includes(id) ? S.wishlist.filter((x) => x !== id) : [id, ...S.wishlist];
  save(); renderCatalog(); renderPersonalSections();
}


document.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'themeBtn') { S.theme = S.theme === 'dark' ? 'light' : 'dark'; applyTheme(); save(); return; }
  if (b.id === 'wishlistBtn') { const section = document.querySelector('#wishlist'); section.hidden = false; section.scrollIntoView({ behavior: 'smooth' }); return; }
  if (b.dataset.wish) { e.preventDefault(); e.stopImmediatePropagation(); toggleWishlist(b.dataset.wish); return; }
  if (b.id === 'clearQuery') {
    e.preventDefault(); e.stopImmediatePropagation(); S.query = ''; S.fabric = 'all'; S.color = 'all'; S.minPrice = 250; S.max = 600; S.size = 'all';
    const search = $('#search'); if (search) search.value = ''; S.sort = $('#sort').value; renderCatalog(); return;
  }
});
document.addEventListener('click', (e) => {
  const menu = $('#colorMenu'); if (menu && menu.open && !menu.contains(e.target)) menu.open = false;
});
document.addEventListener('input', (e) => {
  if (e.target.id === 'minPrice') { S.minPrice = Math.min(+e.target.value, S.max); renderCatalog(); }
  if (e.target.id === 'maxPrice') { S.max = Math.max(+e.target.value, S.minPrice); renderCatalog(); }
});
document.addEventListener('change', (e) => {
  if (e.target.id === 'sizeFilter') { S.size = e.target.value; renderCatalog(); }
});

/* =====================================================
   التشغيل
   ===================================================== */
document.querySelectorAll('[data-ic]').forEach((el) => { el.innerHTML = ic(el.dataset.ic, el.dataset.ic === 'bag' ? 22 : 20); });
applyLang();

const io = new IntersectionObserver((entries) => entries.forEach((en) => {
  if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
}), { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
