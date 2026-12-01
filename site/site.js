import { LANGS, t, setLang, lang, L, money, esc, api, live, freeSeas, FLAVORS, FORMATS, drinkId, packFor } from './assets/kw-core.js';

const $ = (s) => document.querySelector(s);
const APP = '../app/';
let menu = null, branch = null, promos = [];
let sizeIdx = 1, jIdx = 0, jFmt = 'bottle', bIdx = 0, bTimer = null;

function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2200); }

function texts() {
  document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = t(el.dataset.t); });
  document.querySelectorAll('[data-th]').forEach((el) => { el.innerHTML = t(el.dataset.th); });
  $('#orderTop').textContent = t('order');
  $('#nav').innerHTML = [['#fries', 'fries'], ['#juices', 'juices'], ['#sauces', 'sauces'], ['#seasonings', 'seasonings'], ['#combos', 'combos'], ['#find', 'findUs']].map(([h, k]) => `<a href="${h}">${t(k)}</a>`).join('');
  $('#langs').innerHTML = LANGS.map(([id, lab]) => `<button class="${id === lang ? 'on' : ''}" data-l="${id}">${lab}</button>`).join('');
  $('#copy').textContent = `© ${new Date().getFullYear()} KARTOO. ${t('rights')}`;
  document.title = 'KARTOO · ' + t('fries');
}

// ---------- banner (owner offers first, then our product photos) ----------
function slides() {
  const own = promos.map((p) => ({ media: p.media, video: p.mediaType === 'video', title: p.title, text: p.text, price: p.price }));
  const base = [
    { media: './img/family.webp', title: t('s1'), text: t('heroKicker') },
    { media: './img/drinks.webp', title: t('juiceTitle'), text: t('juiceLead') },
    { media: './img/jars.webp', title: t('seasTitle'), text: t('jarsLead') },
    { media: './img/sauces.webp', title: t('s4'), text: t('saucesLead', { p: money(menu.sauces[0].price) }) },
  ];
  return [...own.filter((s) => s.media), ...base];
}
function banner() {
  const s = slides(); bIdx %= s.length;
  $('#banner').innerHTML = s.map((x, i) => `<div class="banner__s ${i === bIdx ? 'on' : ''}">
      <div class="banner__t"><div><b>${esc(x.title)}</b>${x.text ? `<span>${esc(x.text)}</span>` : ''}</div>${x.price ? `<span class="pill price">${money(x.price)}</span>` : ''}</div>
      ${x.video ? `<video src="${esc(x.media)}" muted loop playsinline autoplay></video>` : `<img src="${esc(x.media)}" alt="">`}
    </div>`).join('') + `<div class="banner__dots">${s.map((_, i) => `<button class="${i === bIdx ? 'on' : ''}" data-b="${i}" aria-label="${i + 1}"></button>`).join('')}</div>`;
  clearInterval(bTimer); bTimer = setInterval(() => goBanner(bIdx + 1), 5000);
}
function goBanner(i) {
  const all = [...document.querySelectorAll('.banner__s')]; if (!all.length) return;
  bIdx = (i + all.length) % all.length;
  all.forEach((el, k) => el.classList.toggle('on', k === bIdx));
  document.querySelectorAll('.banner__dots button').forEach((el, k) => el.classList.toggle('on', k === bIdx));
}

// ---------- categories ----------
function cats() {
  const c = [['#fries', 'fries', './img/bowl.webp'], ['#juices', 'juices', './img/can-mango.webp'], ['#sauces', 'sauces', './img/sauce-cheese.webp'], ['#seasonings', 'seasonings', './img/jar-classic.webp'], ['#combos', 'combos', './img/box.webp']];
  $('#cats').innerHTML = c.map(([h, k, img]) => `<a class="cat" href="${h}"><i><img src="${img}" alt=""></i>${t(k)}</a>`).join('');
}

// ---------- fries: S · M · L switcher ----------
function sizes() {
  $('#sizes').innerHTML = menu.sizes.map((s, i) => `<button class="${i === sizeIdx ? 'on' : ''}" data-s="${i}" aria-label="${esc(L(s.name))}">${s.id.toUpperCase()}</button>`).join('');
  const s = menu.sizes[sizeIdx], p = packFor(menu, s.id);
  const st = $('#stageImg');
  if (!st.children.length) st.innerHTML = menu.sizes.map((x) => `<img src="${packFor(menu, x.id).img}" alt="${esc(L(packFor(menu, x.id).name))}">`).join('');
  [...st.children].forEach((img, i) => {
    img.className = i < sizeIdx ? 'out-l' : i > sizeIdx ? 'out-r' : '';
    img.style.transform = i === sizeIdx ? `scale(${0.8 + i * 0.1})` : '';
  });
  $('#sizeInfo').innerHTML = `
    <div class="big"><b>${esc(L(s.name))}</b><span class="price count">${money(s.price)}</span></div>
    <div class="pills"><span class="pill">${s.grams} ${t('grams')}</span><span class="pill">${freeSeas(s.freeSeasonings)}</span><span class="pill">${t('freeSauce')}</span></div>
    <div class="pack"><img src="${p.img}" alt="" width="64" height="64" style="width:64px;height:64px;object-fit:contain;background:#fff;border-radius:14px"><div><b>${esc(L(p.name))}</b><span>${esc(L(p.desc))}</span></div></div>
    <div><a class="btn btn--ink" href="${APP}?go=fries&size=${s.id}">${t('order')} · <span class="price">${money(s.price)}</span></a></div>`;
}
function setSize(i) {
  sizeIdx = Math.max(0, Math.min(menu.sizes.length - 1, i)); sizes();
  const c = document.querySelector('#sizeInfo .count'); c && c.classList.add('bump');
}
function swipe(el, onLeft, onRight) {
  let x0 = null;
  el.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
  el.addEventListener('pointerup', (e) => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) < 40) return; const rtl = lang === 'ar'; ((dx < 0) !== rtl ? onLeft : onRight)(); });
}

// ---------- combos ----------
function comboPrice(c) {
  const s = menu.sizes.find((x) => x.id === c.size);
  let p = s.price + Math.max(0, c.seasonings.length - s.freeSeasonings) * menu.extraSeasoningPrice;
  const paidSauces = Math.max(0, c.sauces.length - (s.freeSauces ?? 1));
  return p + paidSauces * menu.sauces[0].price;
}
function combos() {
  $('#comboGrid').innerHTML = menu.combos.map((c) => {
    const s = menu.sizes.find((x) => x.id === c.size);
    const sea = c.seasonings.map((id) => L(menu.seasonings.find((x) => x.id === id)?.name)).join(', ');
    const sau = c.sauces.map((id) => L(menu.sauces.find((x) => x.id === id)?.name)).join(', ');
    return `<article class="card reveal"><span class="tag">${t('comboOf')}</span>
      <a class="card__pic" href="${APP}?go=combo&id=${c.id}"><img src="${c.img}" alt="${esc(L(c.name))}"></a>
      <h3>${esc(L(c.name))}</h3><p>${esc(L(s.name))} · ${esc(sea)} · ${esc(sau)}</p>
      <div class="card__foot"><span class="price">${money(comboPrice(c))}</span><a class="plus" href="${APP}?go=combo&id=${c.id}" aria-label="${t('add')}">+</a></div></article>`;
  }).join('');
}

// ---------- juices: colour field + giant word ----------
function juiceDrink() { return menu.drinks.find((d) => d.id === drinkId(FLAVORS[jIdx].id, jFmt)); }
function juices(anim) {
  const f = FLAVORS[jIdx], d = juiceDrink(), box = $('#jshow');
  box.style.background = `linear-gradient(160deg, ${f.bg}, ${f.bg2})`; box.style.color = f.ink;
  $('#jwave').setAttribute('fill', '#fff');
  const w = $('#jword'); w.textContent = t('fl_' + f.id); w.style.color = f.ink; if (anim) { w.classList.remove('in'); void w.offsetWidth; w.classList.add('in'); }
  $('#jfmt').innerHTML = FORMATS.map((m) => `<button class="${m === jFmt ? 'on' : ''}" data-f="${m}">${t(m)}</button>`).join('');
  $('#jdots').innerHTML = FLAVORS.map((x, i) => `<button class="${i === jIdx ? 'on' : ''}" data-j="${i}" aria-label="${t('fl_' + x.id)}"></button>`).join('');
  const pic = $('#jpic'); const old = pic.querySelector('img');
  const put = () => { pic.innerHTML = d ? `<img src="${d.img.replace("/img/", "/img/t-")}" alt="${esc(L(d.name))}" class="swap">` : ''; requestAnimationFrame(() => requestAnimationFrame(() => pic.querySelector('img')?.classList.remove('swap'))); };
  if (old && anim) { old.classList.add('swap'); setTimeout(put, 260); } else put();
  $('#jname').textContent = d ? L(d.name) : ''; $('#jprice').innerHTML = d ? money(d.price) : '';
  $('#jadd').href = d ? `${APP}?go=drink&id=${d.id}` : APP;
  const ab = $('#jadd'); ab.style.background = f.ink; ab.style.color = f.ink === '#FFFFFF' ? f.bg2 : '#fff';
}

// ---------- sauces & seasonings ----------
function sauces() {
  $('#saucesLead').textContent = t('saucesLead', { p: money(menu.sauces[0].price).replace(/[⁦⁩]/g, '') });
  $('#sauceGrid').innerHTML = menu.sauces.map((s) => `<article class="card reveal">
    <a class="card__pic" href="${APP}?go=sauce&id=${s.id}"><img src="${s.img}" alt="${esc(L(s.name))}"></a>
    <h3>${esc(L(s.name))}</h3><div class="card__foot"><span class="price">${money(s.price)}</span><a class="plus" href="${APP}?go=sauce&id=${s.id}" aria-label="${t('add')}">+</a></div></article>`).join('');
}
function seasonings() {
  $('#seasLead').textContent = t('seasLead', { p: money(menu.extraSeasoningPrice).replace(/[⁦⁩]/g, '') });
  $('#seasGrid').innerHTML = menu.seasonings.map((s) => {
    const jar = menu.drinks.find((d) => d.id === 'shaker-' + s.id);
    return `<article class="card reveal">
      <a class="card__pic" href="${APP}?go=drink&id=shaker-${s.id}"><img src="${s.img}" alt="${esc(L(s.name))}"></a>
      <h3>${esc(L(s.name))}</h3>${jar ? `<div class="card__foot"><span class="price">${money(jar.price)}</span><a class="plus" href="${APP}?go=drink&id=${jar.id}" aria-label="${t('add')}">+</a></div>` : ''}</article>`;
  }).join('');
}
function steps() {
  const st = [['step1', './img/pack.webp'], ['step2', './img/jar-cheddar.webp'], ['step3', './img/sauce-ketchup.webp'], ['step4', './img/pouch-mango.webp']];
  $('#steps').innerHTML = st.map(([k, img]) => `<li class="reveal"><img src="${img}" alt=""><b>${t(k)}</b></li>`).join('');
}
function find() {
  const b = branch || {};
  const social = [b.instagram, b.telegram].filter(Boolean).map(esc).join('<br>');
  $('#findBox').innerHTML = `<div><small>${t('address')}</small><b>${esc(L(b.address) || '—')}</b></div>
    <div><small>${t('hours')}</small><b class="price">${esc(b.hours || '—')}</b></div>
    <div><small>${t('phone')}</small><b class="price">${esc(b.phone || '—')}</b></div>
    <div><small>${t('social')}</small><b>${social || '—'}</b></div>`;
}

function reveal() {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
  document.querySelectorAll('.reveal:not(.in)').forEach((el) => io.observe(el));
}
function render() { texts(); cats(); banner(); sizes(); combos(); juices(false); sauces(); seasonings(); steps(); find(); reveal(); }

document.addEventListener('click', (e) => {
  const b = e.target.closest('button,a'); if (!b) return;
  if (b.dataset.l) { setLang(b.dataset.l); render(); }
  else if (b.dataset.b) { goBanner(+b.dataset.b); }
  else if (b.dataset.s) { setSize(+b.dataset.s); }
  else if (b.dataset.f) { jFmt = b.dataset.f; juices(true); }
  else if (b.dataset.j) { jIdx = +b.dataset.j; juices(true); }
  else if (b.id === 'jprev') { jIdx = (jIdx + FLAVORS.length - 1) % FLAVORS.length; juices(true); }
  else if (b.id === 'jnext') { jIdx = (jIdx + 1) % FLAVORS.length; juices(true); }
  else if (b.id === 'burger') { $('#nav').classList.toggle('on'); }
  else if (b.closest('#nav')) { $('#nav').classList.remove('on'); }
});

setLang(lang);
(async () => {
  try {
    [menu, { branch } = {}] = await Promise.all([api('/api/menu'), api('/api/status').catch(() => ({}))]);
    promos = await api('/api/promos?for=site').catch(() => []);
  } catch (e) { toast(t('error')); return; }
  render();
  swipe($('#stage'), () => setSize(sizeIdx + 1), () => setSize(sizeIdx - 1));
  swipe($('#jpic'), () => { jIdx = (jIdx + 1) % 3; juices(true); }, () => { jIdx = (jIdx + 2) % 3; juices(true); });
  live((m) => { if (m && m.type === 'promo') api('/api/promos?for=site').then((p) => { promos = p; banner(); }).catch(() => {}); });
})();
