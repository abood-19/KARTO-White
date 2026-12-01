import { LANGS, t, setLang, lang, L, money, esc, api, live, freeSeas, FLAVORS, FORMATS, drinkId, packFor, cart, itemUnit, extrasTotal, cartTotal, toOrderItems, myOrders, rememberOrder } from './assets/kw-core.js';

const $ = (s, r = document) => r.querySelector(s);
const view = $('#view'), sheet = $('#sheet'), veil = $('#veil');
let menu = null, status = {}, promos = [];
let tab = 'home', cat = 'all', q = '', bIdx = 0, bTimer = null, track = null, trackTimer = null;
const ICON = {
  home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',
  menu: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
  bag: '<path d="M6 8h12l-1 12H7zM9 8V7a3 3 0 0 1 6 0v1"/>',
  tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
};
const svg = (k) => `<svg viewBox="0 0 24 24">${ICON[k]}</svg>`;
const plain = (s) => String(s).replace(/[⁦⁩]/g, '');

function toast(m) { const el = $('#toast'); el.textContent = m; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2300); }
const profile = { get() { try { return JSON.parse(localStorage.getItem('kw-profile')) || {}; } catch { return {}; } }, set(p) { try { localStorage.setItem('kw-profile', JSON.stringify(p)); } catch {} } };

// ---------------- catalogue ----------------
function products() {
  const P = [];
  for (const c of menu.combos) {
    const s = menu.sizes.find((x) => x.id === c.size);
    const it = { size: c.size, seasonings: c.seasonings, sauces: Object.fromEntries(c.sauces.map((x) => [x, 1])) };
    P.push({ key: 'combo:' + c.id, cat: 'combos', img: c.img, name: L(c.name), sub: `${L(s.name)} · ${c.seasonings.map((id) => L(menu.seasonings.find((x) => x.id === id)?.name)).join(', ')}`, price: itemUnit(menu, it), tag: t('comboOf'), open: () => openFries(c.size, c) });
  }
  for (const s of menu.sizes) { const p = packFor(menu, s.id); P.push({ key: 'fries:' + s.id, cat: 'fries', img: p.img, name: `${t('fries')} · ${L(s.name)}`, sub: `${s.grams} ${t('grams')} · ${freeSeas(s.freeSeasonings)}`, price: s.price, open: () => openFries(s.id) }); }
  for (const f of FLAVORS) for (const m of FORMATS) { const d = menu.drinks.find((x) => x.id === drinkId(f.id, m)); if (d && d.available !== false) P.push({ key: 'drink:' + d.id, cat: 'juices', img: d.img, name: L(d.name), sub: '', price: d.price, open: () => openJuice(d.id) }); }
  for (const s of menu.sauces) P.push({ key: 'sauce:' + s.id, cat: 'sauces', img: s.img, name: L(s.name), sub: '', price: s.price, open: () => openSimple('sauce', s.id) });
  for (const s of menu.seasonings) { const d = menu.drinks.find((x) => x.id === 'shaker-' + s.id); if (d) P.push({ key: 'drink:' + d.id, cat: 'seasonings', img: d.img, name: L(d.name), sub: '', price: d.price, open: () => openSimple('drink', d.id) }); }
  return P;
}
const cardHTML = (p) => `<article class="card"><${p.tag ? 'span class="tag"' : 'span hidden'}>${p.tag || ''}</span>
  <button class="card__pic" data-open="${p.key}"><img src="${p.img}" alt="${esc(p.name)}" ></button>
  <h3>${esc(p.name)}</h3><p>${esc(p.sub || '')}</p>
  <div class="card__foot"><span class="price">${money(p.price)}</span><button class="plus" data-open="${p.key}" aria-label="${t('add')}">+</button></div></article>`;

// ---------------- screens ----------------
function header() {
  $('#hi').textContent = t('hello') + ' 👋'; $('#hungry').textContent = t('hungry');
  const n = cart.count(); for (const id of ['#cartN']) { const e = $(id); e.textContent = n; e.classList.toggle('on', n > 0); }
  const b = $('#bellN'); b.textContent = promos.length; b.classList.toggle('on', promos.length > 0);
  $('#bn').innerHTML = [['home', 'home', 'home'], ['menu', 'menu', 'menu'], ['orders', 'bag', 'ordersTab'], ['offers', 'tag', 'offers'], ['profile', 'user', 'profile']].map(([id, ic, k]) => id === 'orders'
    ? `<button class="mid ${tab === id ? 'on' : ''}" data-tab="${id}"><span>${svg(ic)}</span>${t(k)}<em class="${myOrders().length ? 'on' : ''}">${myOrders().length}</em></button>`
    : `<button class="${tab === id ? 'on' : ''}" data-tab="${id}">${svg(ic)}${t(k)}</button>`).join('');
}
function bannerSlides() {
  const own = promos.filter((p) => p.media).map((p) => ({ media: p.media, video: p.mediaType === 'video', title: p.title, text: p.text, price: p.price }));
  return [...own,
    { media: './img/family.webp', title: t('s1'), text: t('heroKicker'), go: 'fries:m' },
    { media: './img/drinks.webp', title: t('juiceTitle'), text: t('juiceLead'), go: 'drink:mango' },
    { media: './img/sauces.webp', title: t('s4'), text: t('saucesLead', { p: plain(money(menu.sauces[0].price)) }), go: 'sauce:cheese' }];
}
function home() {
  const P = products(), qq = q.trim().toLowerCase();
  const list = P.filter((p) => (cat === 'all' || p.cat === cat) && (!qq || (p.name + ' ' + p.sub).toLowerCase().includes(qq)));
  const S = bannerSlides(); bIdx %= S.length;
  const cats = [['all', './img/family.webp'], ['fries', './img/bowl.webp'], ['juices', './img/can-berry.webp'], ['sauces', './img/sauce-ketchup.webp'], ['seasonings', './img/jar-bbq.webp'], ['combos', './img/box.webp']];
  const SEC = ['combos', 'fries', 'juices', 'sauces', 'seasonings'];
  const block = (c, items) => items.length ? `<section class="msec" id="sec-${c}"><div class="h2row"><h2>${t(c === 'combos' ? 'combosTitle' : c)}</h2>${c === 'combos' ? '' : `<span class="cnt">${items.length}</span>`}</div>${c === 'combos' ? `<div class="rail">${items.map(cardHTML).join('')}</div>` : `<div class="grid">${items.map(cardHTML).join('')}</div>`}</section>` : '';
  const body = qq ? `<div class="grid">${list.map(cardHTML).join('') || `<p class="empty">—</p>`}</div>`
    : SEC.filter((c) => cat === 'all' || cat === c).map((c) => block(c, P.filter((p) => p.cat === c))).join('');
  view.innerHTML = `
    <label class="search">${svg('search')}<input id="q" type="search" value="${esc(q)}" placeholder="${esc(t('search'))}" autocomplete="off"></label>
    ${qq ? '' : `<div class="ban" id="ban">${S.map((s, i) => `<div class="ban__s ${i === bIdx ? 'on' : ''}"><div class="ban__txt"><b>${esc(s.title)}</b>${s.text ? `<span>${esc(s.text)}</span>` : ''}${s.go ? `<button class="btn btn--ink" data-open="${s.go}">${t('order')}</button>` : s.price ? `<span class="pill price">${money(s.price)}</span>` : ''}</div><div class="ban__pic">${s.video ? `<video src="${esc(s.media)}" muted loop playsinline autoplay></video>` : `<img src="${esc(s.media)}" alt="">`}</div></div>`).join('')}<div class="ban__dots">${S.map((_, i) => `<i class="${i === bIdx ? 'on' : ''}"></i>`).join('')}</div></div>`}
    <div class="cats">${cats.map(([id, img]) => `<button class="cat ${cat === id ? 'on' : ''}" data-cat="${id}"><i><img src="${img}" alt=""></i>${t(id)}</button>`).join('')}</div>
    ${body}`;
  const inp = $('#q'); inp.oninput = () => { q = inp.value; const pos = inp.selectionStart; home(); const n = $('#q'); n.focus(); n.setSelectionRange(pos, pos); };
  clearInterval(bTimer); if ($('#ban')) bTimer = setInterval(() => { const s = [...document.querySelectorAll('.ban__s')]; if (!s.length) return; bIdx = (bIdx + 1) % s.length; s.forEach((e, i) => e.classList.toggle('on', i === bIdx)); document.querySelectorAll('.ban__dots i').forEach((e, i) => e.classList.toggle('on', i === bIdx)); }, 4500);
}
function menuTab() { cat = 'all'; home(); setTimeout(() => document.getElementById('sec-fries')?.scrollIntoView({ behavior: 'smooth' }), 60); }
function ordersTab() {
  const O = myOrders();
  view.innerHTML = `<div class="h2row"><h2>${t('ordersTab')}</h2></div>` + (O.length ? `<div class="olist">${O.map((o) => `<button data-track="${o.ref}"><span><b>№ ${o.number}</b><br><small>${new Date(o.at).toLocaleString(lang === 'ar' ? 'ar' : lang === 'uz' ? 'uz-Latn' : lang)}</small></span><span class="pill" data-st="${o.ref}">…</span></button>`).join('')}</div>`
    : `<div class="empty"><img src="./img/pack.webp" alt=""><b>${t('noOrders')}</b><button class="btn btn--ink" data-tab="home">${t('backMenu')}</button></div>`);
  O.slice(0, 10).forEach(async (o) => { try { const r = await api(`/api/orders/${o.ref}?k=${o.k}`); const el = document.querySelector(`[data-st="${o.ref}"]`); if (el) el.textContent = t('st_' + r.status); } catch {} });
}
function offersTab() {
  view.innerHTML = `<div class="h2row"><h2>${t('offers')}</h2></div>` + (promos.length ? `<div class="grid">${promos.map((p) => `<article class="card">${p.media ? `<div class="card__pic">${p.mediaType === 'video' ? `<video src="${esc(p.media)}" muted loop playsinline autoplay style="width:100%;height:100%;object-fit:cover"></video>` : `<img src="${esc(p.media)}" alt="">`}</div>` : ''}<h3>${esc(p.title)}</h3><p>${esc(p.text || '')}</p>${p.price ? `<div class="card__foot"><span class="price">${money(p.price)}</span></div>` : ''}</article>`).join('')}</div>`
    : `<div class="empty"><img src="./img/drinks.webp" alt=""><b>${t('noOffers')}</b><button class="btn btn--ink" data-tab="home">${t('backMenu')}</button></div>`);
}
function profileTab() {
  const p = profile.get();
  view.innerHTML = `<div class="h2row"><h2>${t('profile')}</h2></div><div class="prof">
    <label class="field">${t('name')}<input id="pn" value="${esc(p.name || '')}" autocomplete="name"></label>
    <label class="field">${t('phone')}<input id="pp" value="${esc(p.phone || '')}" inputmode="tel" placeholder="+998 __ ___ __ __" autocomplete="tel"></label>
    <label class="field">${t('address2')}<input id="pa" value="${esc(p.address || '')}" autocomplete="street-address"></label>
    <button class="btn btn--ink" id="psave">${t('save')}</button>
    <div class="field">${t('language')}<div class="langs" style="width:max-content">${LANGS.map(([id, lab]) => `<button class="${id === lang ? 'on' : ''}" data-l="${id}">${lab}</button>`).join('')}</div></div></div>`;
  $('#psave').onclick = () => { profile.set({ name: $('#pn').value.trim(), phone: $('#pp').value.trim(), address: $('#pa').value.trim() }); toast(t('saved')); };
}
function render() {
  header(); window.scrollTo({ top: 0 });
  ({ home, menu: menuTab, orders: ordersTab, offers: offersTab, profile: profileTab })[tab]();
}

// ---------------- sheets ----------------
function openSheet(html, cls = '') { sheet.className = 'sheet ' + cls; sheet.innerHTML = `<button class="sheet__x" data-close aria-label="close">×</button>` + html; requestAnimationFrame(() => { sheet.classList.add('on'); veil.classList.add('on'); }); sheet.scrollTop = 0; }
function closeSheet() { sheet.classList.remove('on'); veil.classList.remove('on'); clearInterval(trackTimer); track = null; }

// fries builder: size spin (S · M · L), seasonings, sauces
let B = null;
function openFries(size = 'm', combo = null) {
  B = { size, seasonings: combo ? [...combo.seasonings] : [], sauces: combo ? Object.fromEntries(combo.sauces.map((x) => [x, 1])) : {}, qty: 1, title: combo ? L(combo.name) : null };
  openSheet(`<div class="bld"><div class="bld__stage"><h2 id="bT"></h2><div class="stage" id="bStage"><div class="stage__disc"></div><div class="stage__img" id="bImg">${menu.sizes.map((s) => `<img src="${packFor(menu, s.id).img}" alt="">`).join('')}</div></div><div class="sizes" id="bSizes"></div><div class="bld__price price" id="bP"></div><div class="pills" style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center" id="bPills"></div></div>
    <div class="bld__right" style="display:flex;flex-direction:column;gap:18px"><div class="bld__sec"><h3><span id="bSeaT"></span><small id="bSeaS"></small></h3><div class="chips" id="bSea"></div></div>
    <div class="bld__sec"><h3><span>${t('sauce1free')}</span><small>${t('extraEach', { p: plain(money(menu.sauces[0].price)) })}</small></h3><div class="chips" id="bSau"></div></div>
    <div class="bld__foot"><div class="qty"><button data-bq="-1">−</button><b id="bQ">1</b><button data-bq="1">+</button></div><button class="btn btn--ink" id="bAdd"></button></div></div></div>`);
  swipe($('#bStage'), () => bSize(+1), () => bSize(-1));
  drawFries();
}
function bSize(d) { const i = menu.sizes.findIndex((s) => s.id === B.size) + d; if (i < 0 || i >= menu.sizes.length) return; B.size = menu.sizes[i].id; drawFries(); }
function drawFries() {
  const si = menu.sizes.findIndex((s) => s.id === B.size), s = menu.sizes[si], p = packFor(menu, s.id);
  $('#bT').textContent = B.title || `${t('fries')} · ${L(s.name)}`;
  [...$('#bImg').children].forEach((img, i) => { img.className = i < si ? 'out-l' : i > si ? 'out-r' : ''; img.style.transform = i === si ? `scale(${0.8 + i * 0.1})` : ''; img.alt = L(p.name); });
  $('#bSizes').innerHTML = menu.sizes.map((x) => `<button class="${x.id === B.size ? 'on' : ''}" data-bs="${x.id}" aria-label="${esc(L(x.name))}">${x.id.toUpperCase()}</button>`).join('');
  $('#bPills').innerHTML = `<span class="pill">${s.grams} ${t('grams')}</span><span class="pill">${esc(L(p.name))}</span><span class="pill">${freeSeas(s.freeSeasonings)}</span>`;
  $('#bSeaT').textContent = t('chooseSeas', { max: menu.maxSeasonings });
  $('#bSeaS').textContent = `${freeSeas(s.freeSeasonings)} · ${t('extraEach', { p: plain(money(menu.extraSeasoningPrice)) })}`;
  $('#bSea').innerHTML = menu.seasonings.filter((x) => x.available !== false).map((x) => `<button class="chip ${B.seasonings.includes(x.id) ? 'on' : ''}" data-bsea="${x.id}"><img src="${x.img}" alt="">${esc(L(x.name))}</button>`).join('');
  $('#bSau').innerHTML = menu.sauces.filter((x) => x.available !== false).map((x) => { const n = B.sauces[x.id] || 0; return `<span class="sq ${n ? 'on' : ''}"><img src="${x.img}" alt=""><span>${esc(L(x.name))}</span><span class="qty"><button data-bsau="${x.id}" data-d="-1">−</button><b>${n}</b><button data-bsau="${x.id}" data-d="1">+</button></span></span>`; }).join('');
  $('#bQ').textContent = B.qty;
  const unit = itemUnit(menu, B);
  $('#bP').innerHTML = money(unit);
  $('#bAdd').innerHTML = `${t('addToCart')} · <span class="price">${money(unit * B.qty)}</span>`;
}

// juices: colour field, giant word, flavour swipe, bottle / can / pouch
let J = null;
function openJuice(id) {
  const d = menu.drinks.find((x) => x.id === id) || menu.drinks[0];
  const [fl, fm] = d.id.includes('-') ? d.id.split('-') : [d.id, 'bottle'];
  J = { f: Math.max(0, FLAVORS.findIndex((x) => x.id === fl)), fmt: fm, qty: 1 };
  openSheet(`<div class="jx" id="jx"><div class="jshow__word" id="jW"></div>
    <div class="jx__nav"><button class="arrow" data-jf="-1">‹</button><div class="dots" id="jD"></div><button class="arrow" data-jf="1">›</button></div>
    <div class="jshow__pic" id="jP"></div><div class="jx__name"><b id="jN"></b></div><div class="fmt" id="jF"></div>
    <svg class="jshow__wave" viewBox="0 0 1200 70" preserveAspectRatio="none"><path d="M0 40 C 200 0 400 70 600 36 S 1000 10 1200 40 L1200 70 L0 70Z"/></svg></div>
    <div class="bld__foot"><div class="qty"><button data-jq="-1">−</button><b id="jQ">1</b><button data-jq="1">+</button></div><button class="btn btn--ink" id="jAdd"></button></div>`, 'sheet--juice');
  swipe($('#jP'), () => jFlav(1), () => jFlav(-1));
  drawJuice(false);
}
function jFlav(d) { J.f = (J.f + d + FLAVORS.length) % FLAVORS.length; drawJuice(true); }
function drawJuice(anim) {
  const f = FLAVORS[J.f], d = menu.drinks.find((x) => x.id === drinkId(f.id, J.fmt)); const box = $('#jx');
  box.style.background = `linear-gradient(160deg, ${f.bg}, ${f.bg2})`; box.style.color = f.ink;
  const w = $('#jW'); w.textContent = t('fl_' + f.id); if (anim) { w.classList.remove('in'); void w.offsetWidth; w.classList.add('in'); }
  $('#jD').innerHTML = FLAVORS.map((x, i) => `<button class="${i === J.f ? 'on' : ''}" data-jd="${i}" aria-label="${t('fl_' + x.id)}"></button>`).join('');
  $('#jF').innerHTML = FORMATS.map((m) => `<button class="${m === J.fmt ? 'on' : ''}" data-jm="${m}">${t(m)}</button>`).join('');
  const pic = $('#jP'), old = pic.querySelector('img');
  const put = () => { pic.innerHTML = d ? `<img src="${d.img}" alt="${esc(L(d.name))}" class="swap">` : ''; requestAnimationFrame(() => requestAnimationFrame(() => pic.querySelector('img')?.classList.remove('swap'))); };
  if (old && anim) { old.classList.add('swap'); setTimeout(put, 240); } else put();
  $('#jN').textContent = d ? L(d.name) : '';
  $('#jQ').textContent = J.qty;
  $('#jAdd').innerHTML = `${t('addToCart')} · <span class="price">${money((d ? d.price : 0) * J.qty)}</span>`;
}

// sauces (extra) and seasoning jars
let S = null;
function openSimple(kind, id) {
  const it = kind === 'sauce' ? menu.sauces.find((x) => x.id === id) : menu.drinks.find((x) => x.id === id); if (!it) return;
  S = { kind, id, qty: 1, price: it.price };
  openSheet(`<div class="bld"><div class="bld__stage"><h2>${esc(L(it.name))}</h2><img src="${it.img}" alt="" style="width:min(320px,76vw);aspect-ratio:1/1;object-fit:contain"><div class="bld__price price">${money(it.price)}</div></div>
    <div class="bld__right" style="display:flex;flex-direction:column;gap:14px;justify-content:center">${kind === 'sauce' ? `<p class="warn">${t('saucesLead', { p: plain(money(it.price)) })}</p>` : `<p class="warn">${t('jarsLead')}</p>`}
    ${cart.get().items.length ? '' : `<p class="warn">${t('needFries')}</p>`}
    <div class="bld__foot"><div class="qty"><button data-sq="-1">−</button><b id="sQ">1</b><button data-sq="1">+</button></div><button class="btn btn--ink" id="sAdd">${t('addToCart')} · <span class="price">${money(it.price)}</span></button></div></div></div>`);
}

// cart + checkout
function openCart() {
  const c = cart.get(), p = profile.get();
  if (!c.items.length && !Object.keys(c.extras.drinks).length && !Object.keys(c.extras.sauces).length) {
    return openSheet(`<div class="empty"><img src="./img/bowl.webp" alt=""><b>${t('cartEmpty')}</b><button class="btn btn--ink" data-close data-goto="fries:m">${t('order')}</button></div>`);
  }
  const mode = c.mode || 'pickup', pay = c.pay || 'cash';
  const rows = c.items.map((it, i) => {
    const s = menu.sizes.find((x) => x.id === it.size), pk = packFor(menu, it.size);
    const sea = (it.seasonings || []).map((id) => L(menu.seasonings.find((x) => x.id === id)?.name)).join(', ');
    const sau = Object.entries(it.sauces || {}).map(([id, n]) => `${L(menu.sauces.find((x) => x.id === id)?.name)}${n > 1 ? ' ×' + n : ''}`).join(', ');
    return `<div class="ci"><img src="${pk.img}" alt=""><div><b>${t('fries')} · ${esc(L(s.name))}</b><small>${esc(sea)}</small>${sau ? `<small>${esc(sau)}</small>` : ''}</div><div class="r"><span class="price">${money(itemUnit(menu, it) * it.qty)}</span><div class="qty"><button data-ci="${i}" data-d="-1">−</button><b>${it.qty}</b><button data-ci="${i}" data-d="1">+</button></div></div></div>`;
  });
  for (const [kind, list] of [['drinks', menu.drinks], ['sauces', menu.sauces]]) for (const [id, n] of Object.entries(c.extras[kind])) {
    const x = list.find((y) => y.id === id); if (!x) continue;
    rows.push(`<div class="ci"><img src="${x.img}" alt=""><div><b>${esc(L(x.name))}</b><small>${t('extras')}</small></div><div class="r"><span class="price">${money(x.price * n)}</span><div class="qty"><button data-ce="${kind}:${id}" data-d="-1">−</button><b>${n}</b><button data-ce="${kind}:${id}" data-d="1">+</button></div></div></div>`);
  }
  const sub = cartTotal(menu), fee = mode === 'delivery' ? menu.deliveryFee || 0 : 0;
  const paused = status.maintenance && (status.maintenance.enabled || status.maintenance.ordering === false);
  openSheet(`<h2 style="font-size:30px;text-transform:uppercase;margin-bottom:8px">${t('cart')}</h2>${rows.join('')}
    ${c.items.length ? '' : `<p class="warn" style="margin-top:12px">${t('needFries')}</p>`}
    <div class="tot"><div><span>${t('subtotal')}</span><span class="price">${money(sub)}</span></div>${mode === 'delivery' ? `<div><span>${t('deliveryFee')}</span><span class="price">${fee ? money(fee) : t('free')}</span></div>` : ''}<div class="big"><span>${t('total')}</span><span class="price">${money(sub + fee)}</span></div></div>
    <h3 style="font:800 16px/1 var(--body);margin:6px 0 10px">${t('checkout')}</h3>
    <div class="seg"><button class="${mode === 'pickup' ? 'on' : ''}" data-mode="pickup">${t('pickup')}</button>${status.maintenance && status.maintenance.delivery === false ? '' : `<button class="${mode === 'delivery' ? 'on' : ''}" data-mode="delivery">${t('delivery')}</button>`}</div>
    <div class="form"><label class="field">${t('name')}<input id="cn" value="${esc(p.name || '')}" autocomplete="name"></label>
    <label class="field">${t('phone')}<input id="cp" value="${esc(p.phone || '')}" inputmode="tel" placeholder="+998 __ ___ __ __" autocomplete="tel"></label>
    ${mode === 'delivery' ? `<label class="field">${t('address2')}<input id="ca" value="${esc(p.address || '')}" autocomplete="street-address"></label>` : ''}
    <label class="field">${t('note')}<textarea id="cnote"></textarea></label>
    <div class="field">${t('payment')}<div class="seg">${['cash', 'card', 'online'].map((m) => `<button class="${pay === m ? 'on' : ''}" data-pay="${m}">${t(m)}</button>`).join('')}</div></div>
    ${paused ? `<p class="warn">${t('paused')}</p>` : ''}
    <button class="btn btn--ink btn--block" id="place" ${!c.items.length || paused ? 'disabled style="opacity:.45"' : ''}>${t('placeOrder')} · <span class="price">${money(sub + fee)}</span></button></div>`);
}
async function placeOrder() {
  const c = cart.get(), mode = c.mode || 'pickup';
  const cust = { name: $('#cn').value.trim(), phone: $('#cp').value.trim(), address: mode === 'delivery' ? ($('#ca')?.value || '').trim() : '', note: $('#cnote').value.trim() };
  if (!cust.name || !/^[+\d][\d\s-]{7,}$/.test(cust.phone)) return toast(t('errName'));
  if (mode === 'delivery' && !cust.address) return toast(t('errAddr'));
  profile.set({ ...profile.get(), name: cust.name, phone: cust.phone, ...(cust.address ? { address: cust.address } : {}) });
  const btn = $('#place'); btn.disabled = true;
  try {
    const o = await api('/api/orders', { method: 'POST', body: JSON.stringify({ mode, payment: c.pay || 'cash', customer: cust, items: toOrderItems(menu) }) });
    rememberOrder(o); cart.clear(); header(); openTrack(o.ref, o.accessKey);
  } catch (e) { btn.disabled = false; toast(/paused/i.test(e.message) ? t('paused') : t('error')); }
}
const FLOW = ['received', 'confirmed', 'preparing', 'ready', 'completed'];
async function openTrack(ref, k) {
  track = { ref, k }; openSheet(`<div class="trk" id="trk"><p>…</p></div>`);
  const draw = async () => {
    if (!track || track.ref !== ref) return;
    try {
      const o = await api(`/api/orders/${ref}?k=${k}`);
      const flow = o.mode === 'delivery' ? ['received', 'confirmed', 'preparing', 'ready', 'out', 'completed'] : FLOW;
      const cur = flow.indexOf(o.status);
      $('#trk').innerHTML = `<span class="kicker">${t('trackTitle')}</span><div class="trk__no">№ ${o.number}</div><b style="font-size:20px">${t('st_' + o.status)}</b>
        ${['completed', 'cancelled', 'ready'].includes(o.status) ? '' : `<span class="pill">${t('eta', { n: o.etaMin })}</span>`}
        <div class="trk__st">${o.status === 'cancelled' ? `<div class="done"><i>×</i>${t('st_cancelled')}</div>` : flow.map((s, i) => `<div class="${i <= cur ? 'done' : ''} ${i === cur ? 'cur' : ''}"><i>${i <= cur ? '✓' : ''}</i>${t('st_' + s)}</div>`).join('')}</div>
        <div class="tot" style="width:100%;max-width:420px"><div class="big"><span>${t('total')}</span><span class="price">${money(o.total)}</span></div></div>
        <button class="btn btn--ink" data-close data-tab="home">${t('newOrder')}</button>`;
    } catch { $('#trk').innerHTML = `<p>${t('error')}</p>`; }
  };
  await draw(); clearInterval(trackTimer); trackTimer = setInterval(draw, 8000); track.draw = draw;
}

function swipe(el, onLeft, onRight) {
  if (!el) return; let x0 = null;
  el.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
  el.addEventListener('pointerup', (e) => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) < 40) return; ((dx < 0) !== (lang === 'ar') ? onLeft : onRight)(); });
}
function openKey(key) {
  const [k, id] = key.split(':');
  if (k === 'fries') return openFries(id);
  if (k === 'combo') { const c = menu.combos.find((x) => x.id === id); return c && openFries(c.size, c); }
  if (k === 'drink') return id.startsWith('shaker-') ? openSimple('drink', id) : openJuice(id);
  if (k === 'sauce') return openSimple('sauce', id);
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('button,[data-open]'); if (!b) return;
  const d = b.dataset;
  if (d.close !== undefined) { closeSheet(); if (d.goto) setTimeout(() => openKey(d.goto), 350); if (d.tab) { tab = d.tab; render(); } return; }
  if (d.tab) { tab = d.tab; if (d.tab === 'home') cat = 'all'; render(); return; }
  if (d.open) return openKey(d.open);
  if (d.cat) { cat = d.cat; home(); return; }
  if (d.l) { setLang(d.l); render(); return; }
  if (d.track) { const o = myOrders().find((x) => x.ref === d.track); return o && openTrack(o.ref, o.k); }
  // fries builder
  if (d.bs) { B.size = d.bs; return drawFries(); }
  if (d.bsea) { const i = B.seasonings.indexOf(d.bsea); if (i >= 0) B.seasonings.splice(i, 1); else if (B.seasonings.length >= menu.maxSeasonings) return toast(t('errMax', { max: menu.maxSeasonings })); else B.seasonings.push(d.bsea); return drawFries(); }
  if (d.bsau) { const n = Math.max(0, Math.min(5, (B.sauces[d.bsau] || 0) + +d.d)); if (n) B.sauces[d.bsau] = n; else delete B.sauces[d.bsau]; return drawFries(); }
  if (d.bq) { B.qty = Math.max(1, Math.min(20, B.qty + +d.bq)); return drawFries(); }
  if (b.id === 'bAdd') { if (!B.seasonings.length) return toast(t('errSeas')); const c = cart.get(); c.items.push({ size: B.size, seasonings: [...B.seasonings], sauces: { ...B.sauces }, qty: B.qty }); cart.set(c); closeSheet(); toast(t('added')); return header(); }
  // juices
  if (d.jf) return jFlav(+d.jf);
  if (d.jd) { J.f = +d.jd; return drawJuice(true); }
  if (d.jm) { J.fmt = d.jm; return drawJuice(true); }
  if (d.jq) { J.qty = Math.max(1, Math.min(20, J.qty + +d.jq)); return drawJuice(false); }
  if (b.id === 'jAdd') { const id = drinkId(FLAVORS[J.f].id, J.fmt); const c = cart.get(); c.extras.drinks[id] = (c.extras.drinks[id] || 0) + J.qty; cart.set(c); closeSheet(); toast(t('added')); return header(); }
  // simple
  if (d.sq) { S.qty = Math.max(1, Math.min(20, S.qty + +d.sq)); $('#sQ').textContent = S.qty; $('#sAdd').innerHTML = `${t('addToCart')} · <span class="price">${money(S.price * S.qty)}</span>`; return; }
  if (b.id === 'sAdd') { const c = cart.get(), k = S.kind === 'sauce' ? 'sauces' : 'drinks'; c.extras[k][S.id] = (c.extras[k][S.id] || 0) + S.qty; cart.set(c); closeSheet(); toast(t('added')); return header(); }
  // cart
  if (b.id === 'cartBtn') return openCart();
  if (b.id === 'bell') { tab = 'offers'; return render(); }
  if (d.ci) { const c = cart.get(), it = c.items[+d.ci]; it.qty += +d.d; if (it.qty < 1) c.items.splice(+d.ci, 1); cart.set(c); header(); return openCart(); }
  if (d.ce) { const [k, id] = d.ce.split(':'); const c = cart.get(); c.extras[k][id] = (c.extras[k][id] || 0) + +d.d; if (c.extras[k][id] < 1) delete c.extras[k][id]; cart.set(c); header(); return openCart(); }
  if (d.mode) { const c = cart.get(); c.mode = d.mode; cart.set(c); return openCart(); }
  if (d.pay) { const c = cart.get(); c.pay = d.pay; cart.set(c); document.querySelectorAll('[data-pay]').forEach((x) => x.classList.toggle('on', x === b)); return; }
  if (b.id === 'place') return placeOrder();
});
veil.addEventListener('click', closeSheet);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSheet(); });

setLang(lang);
(async () => {
  try { [menu, status] = await Promise.all([api('/api/menu'), api('/api/status').catch(() => ({}))]); promos = await api('/api/promos?for=app').catch(() => []); }
  catch { view.innerHTML = `<div class="empty"><b>${t('error')}</b></div>`; return; }
  render();
  // links from the website: ?go=fries&size=m · ?go=drink&id=mango-can · ?go=combo&id=c1 · ?go=sauce&id=bbq
  const u = new URLSearchParams(location.search), go = u.get('go');
  if (go) { history.replaceState(null, '', location.pathname); openKey(go === 'fries' ? 'fries:' + (u.get('size') || 'm') : `${go}:${u.get('id')}`); }
  live((m) => {
    if (!m) return;
    if (m.type === 'order' && track && m.ref === track.ref) track.draw();
    if (m.type === 'promo') api('/api/promos?for=app').then((p) => { promos = p; header(); if (tab === 'offers' || tab === 'home') render(); }).catch(() => {});
  });
})();
