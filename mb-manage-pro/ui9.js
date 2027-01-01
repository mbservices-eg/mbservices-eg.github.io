'use strict';
/* ============ إدارة المحل — الواجهة ============ */
const IC = {
  home: '<path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  cash: '<rect x="2.5" y="6" width="19" height="13" rx="2.5"/><path d="M2.5 10.5h19M16.5 15h2.5"/><circle cx="7" cy="15" r="1.4"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
  hand: '<path d="M12 3v18M7 8h10M7 16h10"/><rect x="3.5" y="3.5" width="17" height="17" rx="4"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  inn: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  out: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  phone: '<path d="M5 3h4l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2.2 2A17 17 0 0 1 3 5.2A2 2 0 0 1 5 3z"/>',
  wa: '<path d="M20 12a8 8 0 0 1-11.8 7L4 20l1-4.1A8 8 0 1 1 20 12z"/><path d="M9 9c0 3 3 6 6 6"/>',
  edit: '<path d="M4 20h4l10-10-4-4L4 16v4z"/><path d="M14 6l4 4"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  check: '<path d="M4 12l5 5L20 6"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  down: '<path d="M12 4v12M6 10l6 6 6-6M4 20h16"/>',
  up: '<path d="M12 20V8M6 14l6-6 6 6M4 4h16"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>',
  shop: '<path d="M4 9h16l-1-5H5L4 9zM5 9v11h14V9M9 20v-6h6v6"/>',
  left: '<path d="M15 6l-6 6 6 6"/>',
  right: '<path d="M9 6l6 6-6 6"/>',
  sync: '<path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/>',
  lock: '<rect x="4.5" y="10" width="15" height="10" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  moon: '<path d="M20 14a8 8 0 0 1-10-10 8.5 8.5 0 1 0 10 10z"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 4 5.7 4 9s-1.4 6.4-4 9c-2.6-2.6-4-5.7-4-9s1.4-6.4 4-9z"/>',
  id: '<rect x="2.5" y="5" width="19" height="14" rx="3"/><circle cx="8.5" cy="11" r="2.2"/><path d="M5.4 16.2c.5-1.4 1.7-2.2 3.1-2.2s2.6.8 3.1 2.2M14.5 10h4M14.5 13.5h4"/>',
  doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  flag: '<path d="M6 3v18M6 4h10l-1.6 3.5L16 11H6"/>',
  cap: '<path d="M2.5 9L12 5l9.5 4-9.5 4z"/><path d="M6.5 11v4.2c0 1.5 2.5 2.8 5.5 2.8s5.5-1.3 5.5-2.8V11M21 9.5v4.5"/>',
  case: '<rect x="3" y="7.5" width="18" height="12" rx="2.5"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3 12.5h18"/>',
  wifi: '<path d="M2.5 8.5a14 14 0 0 1 19 0M5.5 12a10 10 0 0 1 13 0M8.6 15.5a5.6 5.6 0 0 1 6.8 0"/><circle cx="12" cy="19" r="1.2"/>',
  receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9.5 8h5M9.5 12h5"/>',
  print: '<path d="M7 9V3h10v6M7 18H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"/><rect x="7" y="14" width="10" height="7" rx="1.5"/>',
  send: '<path d="M21 4L3 11l7 2.5L13 21z"/><path d="M10 13.5L21 4"/>',
  shield: '<path d="M12 3l8 3v6c0 4.6-3.3 7.8-8 9-4.7-1.2-8-4.4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  plane: '<path d="M3 13l18-7-5 15-4-6z"/>',
  tag: '<path d="M20.5 13.3l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.5 7.5a2 2 0 0 1 0 2.8z"/><circle cx="7.8" cy="7.8" r="1.6"/>',
  car: '<path d="M3 16v-3l2.2-5.2A2 2 0 0 1 7 6.5h10a2 2 0 0 1 1.8 1.3L21 13v3"/><path d="M3 16h18M6.5 16v2.5M17.5 16v2.5"/><circle cx="7.5" cy="13.5" r="1.1"/><circle cx="16.5" cy="13.5" r="1.1"/>',
  basket: '<path d="M4 9h16l-1.6 9.2A2 2 0 0 1 16.4 20H7.6a2 2 0 0 1-2-1.8L4 9z"/><path d="M8.5 9l2-5M15.5 9l-2-5M9.5 13v3M14.5 13v3"/>',
  bolt: '<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>',
  box: '<path d="M12 3l8 4.2v9.6L12 21l-8-4.2V7.2z"/><path d="M4 7.2l8 4.3 8-4.3M12 21v-9.5"/>',
  eyeoff: '<path d="M3 3l18 18M10.6 6.2A9.7 9.7 0 0 1 12 6c6.4 0 10 6 10 6a17 17 0 0 1-3.4 4M6.2 7.9A16 16 0 0 0 2 12s3.6 6 10 6a9.7 9.7 0 0 0 3.6-.7"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>'
};
const ico = (n, c) => '<svg class="i ' + (c || '') + '" viewBox="0 0 24 24">' + (IC[n] || '') + '</svg>';

const NAV = [
  ['home', 'الرئيسية', 'home'],
  ['cash', 'الخزنة', 'cash'],
  ['tx', 'الحركات', 'list'],
  ['debts', 'الديون', 'hand'],
  ['svc', 'الخدمات', 'tag'],
  ['xl', 'إكسل', 'box'],
  ['rep', 'التقارير', 'chart'],
  ['set', 'الإعدادات', 'gear']
];
const VT = { home: 'الرئيسية', cash: 'الخزنة اليومية', tx: 'الإيراد والمصروف', debts: 'الديون', svc: 'الخدمات والأسعار', xl: 'إكسل — تصدير واستيراد', rep: 'التقارير', set: 'الإعدادات' };

/* ---------- الهيكل ---------- */
function startApp() {
  document.body.classList.remove('boot');
  $('#app').innerHTML = `
  <div class="shell">
    <aside class="side">
      <div class="brand"><img src="${E(logoSrc())}" alt=""><div><b>${E(set().short)}</b><span>${E(set().name)}</span></div></div>
      <button class="side-add" data-act="tx_new" data-dir="in">${ico('plus')} أضف شغل</button>
      <button class="side-svc" data-act="svc_new">${ico('tag')} خدمة جديدة +</button>
      <nav class="sidenav" id="sideNav"></nav>
      <div class="side-foot">
        <div class="sm">${E(set().owner)}</div>
      </div>
    </aside>
    <div class="main">
      <header class="top">
        <img class="logo" src="${E(logoSrc())}" alt="">
        <div class="who"><b id="ttl">الرئيسية</b><span id="sub"></span></div>
        <div class="syncb" id="syncb" data-act="syncnow"></div>
        <button class="iconbtn" data-act="theme" aria-label="الوضع الليلي">${ico('moon')}</button>
      </header>
      <div class="page" id="page"></div>
      <button class="fab" data-act="tx_new" data-dir="in" aria-label="أضف شغل">${ico('plus')}</button>
      <nav class="bnav" id="bnav"></nav>
    </div>
  </div>`;
  render(); paintSync();
  if (localStorage.getItem('mgm_theme') === 'dark') document.body.classList.add('dark');
}

function render() {
  const v = S.view;
  $('#ttl').textContent = v === 'home' ? set().short : (VT[v] || '');
  $('#sub').textContent = v === 'home' ? fmtD(today()).replace(/^\S+ /,'').replace(/ 2026/,'') + ' · ' + set().owner.replace('أ/ ','') : '';
  const side = $('#sideNav'), bn = $('#bnav');
  if (side) side.innerHTML = NAV.map(([k, l, i]) => `<button data-act="nav" data-view="${k}" class="${v === k ? 'on' : ''}">${ico(i)}<span>${l}</span></button>`).join('');
  if (bn) bn.innerHTML = NAV.map(([k, l, i]) => `<button data-act="nav" data-view="${k}" class="${v === k ? 'on' : ''}">${ico(i)}<span>${l}</span></button>`).join('');
  const page = $('#page');
  if (!page) return;
  const html = v === 'cash' ? vCash() : v === 'tx' ? vTx() : v === 'debts' ? vDebts() : v === 'svc' ? vSvc() : v === 'xl' ? vXl() : v === 'rep' ? vRep() : v === 'set' ? vSet() : vHome();
  page.innerHTML = html;
  page.classList.remove('anim'); void page.offsetWidth; page.classList.add('anim');
  if (typeof afterRender === 'function') afterRender();
}

/* ---------- لوحة الأرقام المشتركة ---------- */
function heroBox() {
  const d0 = today();
  const innT = dayIn(d0), outT = dayOut(d0), netT = innT - outT;
  return `
  <section class="hero">
    <div class="hero-glow"></div>
    <div class="hero-top">
      <span class="chip light">${fmtD(d0)}</span>
      <span class="chip light">${dayTx(d0).length} حركة</span>
    </div>
    <div class="hero-lab">صافي اليوم <button class="eyebtn" data-act="net_toggle" aria-label="إظهار أو إخفاء صافي اليوم">${ico(S.hideNet ? 'eye' : 'eyeoff')}</button></div>
    ${S.hideNet
      ? `<div class="hero-val masked" data-act="net_toggle"><span class="dots">••••</span><small>اضغط للإظهار</small></div>`
      : `<div class="hero-val" data-act="net_toggle">${money(netT)}<small>ج.م</small></div>`}
    <div class="hero-row">
      <div><b class="up">${money(innT)}</b><span>إيراد اليوم</span></div>
      <div><b class="dn">${money(outT)}</b><span>مصروف اليوم</span></div>
    </div>
  </section>`;
}
function weekCard() {
  return `<div class="card">
    <div class="card-h"><h3>آخر ٧ أيام</h3><button class="linkbtn" data-act="nav" data-view="rep">التقارير ${ico('left')}</button></div>
    ${weekChart()}
  </div>`;
}
function debtCards() {
  const clients = debtTotal('client'), suppliers = debtTotal('supplier');
  return `<div class="grid2">
    <button class="card debtcard" data-act="debt_go" data-kind="client">
      <span class="dc-head"><span class="d-ico dc-in">${ico('inn')}</span><span class="d-lab">ليا عند العملاء</span></span>
      <b class="dc-val">${money(clients)}<small>ج.م</small></b>
      <span class="dc-sub">${allParties('client').length} عميل</span>
    </button>
    <button class="card debtcard" data-act="debt_go" data-kind="supplier">
      <span class="dc-head"><span class="d-ico dc-out">${ico('out')}</span><span class="d-lab">عليا للموردين</span></span>
      <b class="dc-val">${money(suppliers)}<small>ج.م</small></b>
      <span class="dc-sub">${allParties('supplier').length} مورد</span>
    </button>
  </div>`;
}

const SVC_MAP = [
  [/رقم|قومي|بطاق/, 'id'], [/ميلاد|قيد|وثيق|شهاد|محو|كعب/, 'doc'],
  [/تجنيد|جيش|موقف/, 'flag'], [/مدرس|طالب|جامع|درجات|استمار|تعليم/, 'cap'],
  [/وظيف|cv|سيرة|عمل/, 'case'], [/تموين|بقال|سلة/, 'basket'],
  [/مخالف|مرور|سيار/, 'car'], [/نت|خطوط|باق|إنترنت|انترنت|شحن|وي/, 'wifi'],
  [/فوري|فاتور|دفع/, 'receipt'], [/كهرب|منص|رقمي/, 'bolt'],
  [/طباع|تصميم|دعاي|كارت/, 'print'], [/حوال|تحويل|ارسل|إرسال/, 'send'],
  [/تأمين|معاش|تكافل/, 'shield'], [/سفر|جواز|تأشير/, 'plane']
];
const svcIcon = n => (SVC_MAP.find(([re]) => re.test(String(n))) || [, 'tag'])[1];

function svcGrid() {
  const all = svcList();
  const list = all.slice(0, 15);
  return `<div class="sec-h"><h3>الخدمات</h3><button class="linkbtn" data-act="nav" data-view="svc">الكل (${all.length}) ${ico('left')}</button></div>
  <div class="sgrid">
    ${list.map((n, i) => {
      const pr = svcPrice(n);
      return `<button class="stile c${(i % 10) + 1}" data-act="tx_new" data-dir="in" data-svc="${E(n)}">
        ${ico(svcIcon(n))}<span>${E(n)}</span><em class="sc-pr">${pr != null ? money(pr) + ' ج.م' : 'بدون سعر'}</em>
      </button>`;
    }).join('')}
    <button class="stile c-add" data-act="svc_new">${ico('plus')}<span>خدمة جديدة</span><em class="sc-pr">+</em></button>
  </div>`;
}

/* ---------- الرئيسية ---------- */
function vHome() {
  const d = today();
  const cnt = dayTx(d).length;
  const last = allTx().sort((a, b) => (b.data.date + (b.data.time || '')).localeCompare(a.data.date + (a.data.time || ''))).slice(0, 12);
  const closed = isDayClosed(d);
  return `
  ${heroBox()}

  ${svcGrid()}

  ${closed
    ? `<div class="daybar ok">${ico('lock')}<span>يومك مقفول ومحسوب في الخزنة</span><button class="linkbtn" data-act="nav" data-view="rep">التقارير ${ico('left')}</button></div>`
    : (cnt ? `<div class="daybar">${ico('cash')}<span>${cnt} حركة النهارده — راجع يومك واقفله</span><button class="btn sm gold" data-act="cash_close_home">قفل اليوم</button></div>` : '')}

  <div class="card">
    <div class="card-h"><h3>آخر الحركات</h3><button class="linkbtn" data-act="nav" data-view="tx">الكل ${ico('left')}</button></div>
    ${last.length ? last.map(txRow).join('') : emptyBox('لا توجد عمليات بعد', 'اضغط على أي خدمة فوق وسجّلها في ثانية', 'tx_new')}
  </div>`;
}

/* ---------- الخدمات والأسعار ---------- */
function svcUsage() {
  const m = new Map();
  for (const t of S.txs.values()) if (!t.deleted && t.data.dir === 'in' && t.data.cat) m.set(t.data.cat, (m.get(t.data.cat) || 0) + 1);
  return m;
}
function svcList() {
  const used = svcUsage();
  const names = [...new Set([...set().services])];
  return names.sort((a, b) => (used.get(b) || 0) - (used.get(a) || 0) || String(a).localeCompare(String(b), 'ar'));
}
function vSvc() {
  const used = svcUsage();
  const list = svcList();
  const total = list.length;
  const priced = list.filter(n => svcPrice(n) != null).length;
  return `
  <div class="card">
    <div class="card-h"><h3>الخدمات</h3><button class="btn gold sm" data-act="svc_new">${ico('plus')} خدمة جديدة</button></div>
    <div class="svcbar">
      <input type="text" id="svcSearch" placeholder="ابحث باسم الخدمة" oninput="svcFilter(this.value)" autocomplete="off">
      <span class="svccount">${total} خدمة · ${priced} بسعر</span>
    </div>
    <div class="svclist" id="svcList">
      ${list.map(n => {
        const pr = svcPrice(n), c = used.get(n) || 0;
        return `<div class="svcrow" data-name="${E(n)}" data-act="svc_open" data-v="${E(n)}">
          <span class="svc-ico">${ico('tag')}</span>
          <span class="svc-main"><b>${E(n)}</b><span>${c ? 'اتعملت ' + c + ' مرة' : 'لسه ما اتعملتش'}</span></span>
          <span class="svc-price ${pr != null ? '' : 'none'}">${pr != null ? money(pr) + ' ج.م' : 'بدون سعر'}</span>
          <button class="svc-add" data-act="tx_new" data-dir="in" data-svc="${E(n)}" aria-label="سجّل">${ico('plus')}</button>
        </div>`;
      }).join('')}
    </div>
    ${total ? '' : emptyBox('مفيش خدمات', 'اضغط «خدمة جديدة» واكتب الاسم والسعر', 'svc_new')}
  </div>`;
}
function svcFilter(q) {
  const s = String(q || '').trim();
  document.querySelectorAll('#svcList .svcrow').forEach(r => {
    r.style.display = !s || (r.dataset.name || '').includes(s) ? '' : 'none';
  });
}

function weekChart() {
  const days = [];
  for (let i = 6; i >= 0; i--) days.push(addD(today(), -i));
  const max = Math.max(1, ...days.map(d => Math.max(dayIn(d), dayOut(d))));
  return `<div class="chart">${days.map(d => {
    const i1 = dayIn(d), o1 = dayOut(d);
    return `<div class="cbar" data-act="cash_go" data-date="${d}" title="${fmtD(d)}">
      <div class="cbars"><span class="b-in" style="height:${Math.max(2, Math.round(i1 / max * 100))}%"></span><span class="b-out" style="height:${Math.max(2, Math.round(o1 / max * 100))}%"></span></div>
      <span class="clab">${DAYS[pd(d).getDay()].slice(0, 3)}</span></div>`;
  }).join('')}</div>
  <div class="legend"><span><i class="lg-in"></i>إيراد</span><span><i class="lg-out"></i>مصروف</span></div>`;
}

function emptyBox(t, s, act, extra) {
  return `<div class="empty"><b>${t}</b><span>${s || ''}</span>${act ? `<button class="btn ghost sm" data-act="${act}" ${extra || ''}>إضافة</button>` : ''}</div>`;
}

function methodChip(m) {
  if (!m || m === 'كاش') return '<span class="mchip cash">كاش</span>';
  return `<span class="mchip">${E(m)}</span>`;
}
function txRow(t) {
  const x = t.data, isIn = x.dir === 'in';
  const p = x.partyId ? partyOf(x.partyId) : null;
  const title = isIn ? (x.cat || 'إيراد') : (x.cat || 'مصروف');
  const sub = [p ? (isIn ? 'من ' : 'إلى ') + p.data.name : '', x.note || '', fmtT(x.time)].filter(Boolean).join(' · ');
  return `<div class="trow" data-act="tx_open" data-id="${t.id}">
    <span class="t-ico ${isIn ? 'ti-in' : 'ti-out'}">${ico(isIn ? 'inn' : 'out')}</span>
    <span class="t-main"><b>${E(title)}</b><span>${E(sub)}</span></span>
    <span class="t-amt ${isIn ? 'up' : 'dn'}">${isIn ? '+' : '−'}${money(x.amount)}</span>
    ${isDayClosed(x.date)
      ? `<button class="lockbtn" data-act="tx_locked" aria-label="اليوم مقفول" title="اليوم مقفول — افتحه للمراجعة">${ico('lock')}</button>`
      : `<button class="cancelbtn" data-act="tx_cancel" data-id="${t.id}" aria-label="إلغاء العملية" title="إلغاء العملية">${ico('x')}</button>`}
  </div>`;
}

/* ---------- الخزنة ---------- */
function isDayClosed(date){ const r = dayRec(date); return !!(r && r.data.closed); }
function dayClosing(date){ const r = dayRec(date); if(!r) return null; if(r.data.closing!=null) return num(r.data.closing); if(r.data.counted!=null&&r.data.counted!=='') return num(r.data.counted); return null; }
function safeTotal(){ let t=0; for(const r of S.days.values()) if(r.data.closed){ const c=dayClosing(r.data.date); if(c!=null) t+=c; } return t; }

function vCash() {
  const d = S.cashDate;
  const op = dayOpening(d), ci = dayCashIn(d), co = dayCashOut(d), exp = dayExpected(d);
  const rec = dayRec(d);
  const closed = isDayClosed(d);
  const counted = rec && rec.data.counted != null && rec.data.counted !== '' ? num(rec.data.counted) : null;
  const diff = counted == null ? null : counted - exp;
  const days = [...S.days.values()].filter(r=>r.data.closed).sort((a, b) => b.data.date.localeCompare(a.data.date)).slice(0, 10);
  const txs = dayTx(d).filter(t => isCash(t.data)).sort((a, b) => (b.data.time || '').localeCompare(a.data.time || ''));
  return `
  <div class="datenav">
    <button class="iconbtn" data-act="cash_step" data-n="-1">${ico('right')}</button>
    <div class="dnav-mid"><b>${fmtD(d)}</b><span>${d === today() ? 'اليوم' : ''}${closed ? ' · مقفول' : ''}</span></div>
    <button class="iconbtn" data-act="cash_step" data-n="1" ${d >= today() ? 'disabled' : ''}>${ico('left')}</button>
  </div>

  <div class="grid3">
    <div class="mini"><span>رصيد الخزنة</span><b>${money(cashBalance())}</b></div>
    <div class="mini"><span>إيراد اليوم</span><b class="up">${money(dayIn(d))}</b></div>
    <div class="mini"><span>مصروف اليوم</span><b class="dn">${money(dayOut(d))}</b></div>
  </div>

  ${closed ? `
  <section class="drawer closedcard">
    <div class="dr-top"><span>اليوم مقفول ومحسوب في الخزنة</span><span class="chip ok">${ico('lock')} مقفول</span></div>
    <div class="dr-val">${money(dayClosing(d) == null ? exp : dayClosing(d))}<small>ج.م</small></div>
    <div class="dr-grid">
      <div><span>افتتاحي</span><b>${money(op)}</b></div>
      <div><span>كاش داخل</span><b class="${ci ? 'up' : ''}">${ci ? '+' + money(ci) : '0'}</b></div>
      <div><span>كاش خارج</span><b class="${co ? 'dn' : ''}">${co ? '−' + money(co) : '0'}</b></div>
    </div>
    <div class="dr-foot">${rec && rec.data.closedAt ? 'اتقفل ' + fmtD(rec.data.date) + ' ' + fmtT(new Date(rec.data.closedAt).toTimeString().slice(0,5)) : ''}${diff != null && diff !== 0 ? ' · فرق الجرد ' + money(diff) : ''}</div>
    <button class="btn ghost" style="width:100%;margin-top:12px" data-act="cash_reopen">فتح اليوم للمراجعة</button>
  </section>` : `
  <section class="drawer">
    <div class="dr-top"><span>الرصيد المتوقع في الدرج</span>${counted == null ? '<span class="chip light">لم يُجرد</span>' : (diff === 0 ? '<span class="chip ok">مضبوط</span>' : '<span class="chip bad">فرق ' + money(diff) + '</span>')}</div>
    <div class="dr-val">${money(exp)}<small>ج.م</small></div>
    <div class="dr-grid">
      <div><span>رصيد افتتاحي</span><b>${money(op)}</b></div>
      <div><span>كاش داخل</span><b class="${ci ? 'up' : ''}">${ci ? '+' + money(ci) : '0'}</b></div>
      <div><span>كاش خارج</span><b class="${co ? 'dn' : ''}">${co ? '−' + money(co) : '0'}</b></div>
    </div>
    <div class="dr-count">
      <label class="f"><span>الموجود فعليًا في الدرج (جرد)</span><input type="number" inputmode="decimal" id="cashCount" value="${counted == null ? '' : counted}" placeholder="اكتب المبلغ اللي عدّيته"></label>
      <div class="row gap">
        <button class="btn gold" style="flex:1" data-act="cash_close">قفل اليوم</button>
        <button class="btn ghost" data-act="cash_save">حفظ الجرد</button>
      </div>
      <button class="btn ghost" style="width:100%;margin-top:8px" data-act="cash_open_edit">تعديل الرصيد الافتتاحي</button>
    </div>
  </section>`}

  <div class="card">
    <div class="card-h"><h3>حركات الكاش في هذا اليوم</h3><span class="badge">${txs.length}</span></div>
    ${txs.length ? txs.map(txRow).join('') : '<div class="empty sm">لا توجد حركات كاش في هذا اليوم</div>'}
  </div>

  <div class="card">
    <div class="card-h"><h3>سجل الأيام المقفولة</h3><span class="badge">${days.length}</span></div>
    ${days.length ? days.map(r => {
      const dd = r.data.date, cl = dayClosing(dd), c2 = r.data.counted != null && r.data.counted !== '' ? num(r.data.counted) : null;
      const e2 = dayExpected(dd); const df = c2 == null ? null : c2 - e2;
      return `<div class="trow" data-act="cash_go" data-date="${dd}">
        <span class="t-ico ti-cash">${ico('lock')}</span>
        <span class="t-main"><b>${fmtD(dd)}</b><span>${df ? 'فرق ' + money(df) : 'مضبوط'} · ${money(dayIn(dd))} دخل / ${money(dayOut(dd))} خرج</span></span>
        <span class="t-amt">${money(cl == null ? e2 : cl)}</span>
      </div>`;
    }).join('') : '<div class="empty sm">لسه مفيش أيام مقفولة — اقفل يومك الأول من الزرار الذهبي فوق</div>'}
  </div>`;
}

function sheetCloseDay(date){
  const exp = dayExpected(date), ci = dayCashIn(date), co = dayCashOut(date), op = dayOpening(date);
  const rec = dayRec(date);
  const counted = rec && rec.data.counted != null && rec.data.counted !== '' ? num(rec.data.counted) : exp;
  sheet(`
    <h2>مراجعة وقفل ${date === today() ? 'اليوم' : fmtD(date)}<button class="x" data-act="close">${ico('x')}</button></h2>
    <div class="revbox">
      <div class="revrow"><span>رصيد افتتاحي</span><b>${money(op)}</b></div>
      <div class="revrow"><span>كاش داخل</span><b class="up">+${money(ci)}</b></div>
      <div class="revrow"><span>كاش خارج</span><b class="dn">−${money(co)}</b></div>
      <div class="revrow total"><span>المتوقع في الدرج</span><b>${money(exp)}</b></div>
    </div>
    <label class="f amount"><span>الموجود فعليًا (الجرد)</span><input type="number" inputmode="decimal" id="clCount" value="${counted}"></label>
    <div class="hint" id="clHint">الفرق: ${money(counted - exp)} ج.م</div>
    <p class="sm muted" style="margin:0 0 12px">بعد القفل المبلغ هيتحوّل لرصيد الخزنة، واليوم الجديد يبدأ بالرصيد ده، واليوم المقفول يبقى للعرض بس (تقدر تفتحه للمراجعة في أي وقت).</p>
    <button class="btn gold big" style="width:100%" data-act="cash_close_do" data-date="${date}">قفل اليوم وتحويل المبلغ للخزنة</button>
  `);
}

/* ---------- الحركات ---------- */
function vTx() {
  const list = txInRange(S.txRange).sort((a, b) => (b.data.date + (b.data.time || '')).localeCompare(a.data.date + (a.data.time || '')));
  const filtered = S.txFilter === 'all' ? list : list.filter(t => t.data.dir === S.txFilter);
  const inn = sumDir(list, 'in'), out = sumDir(list, 'out');
  const groups = {};
  for (const t of filtered) (groups[t.data.date] = groups[t.data.date] || []).push(t);
  const dates = Object.keys(groups).sort((a, b) => b.localeCompare(a));
  return `
  <div class="seg">
    ${[['all', 'الكل'], ['in', 'إيراد'], ['out', 'مصروف']].map(([k, l]) => `<button class="${S.txFilter === k ? 'on' : ''}" data-act="tx_filter" data-k="${k}">${l}</button>`).join('')}
  </div>
  <div class="chips">
    ${[['today', 'اليوم'], ['week', '٧ أيام'], ['month', 'الشهر'], ['all', 'الكل']].map(([k, l]) => `<button class="chipbtn ${S.txRange === k ? 'on' : ''}" data-act="tx_range" data-k="${k}">${l}</button>`).join('')}
  </div>
  <div class="grid3">
    <div class="mini"><span>إيراد</span><b class="up">${money(inn)}</b></div>
    <div class="mini"><span>مصروف</span><b class="dn">${money(out)}</b></div>
    <div class="mini"><span>الصافي</span><b>${money(inn - out)}</b></div>
  </div>
  ${dates.length ? dates.map(dt => {
    const rows = groups[dt];
    const di = rows.filter(t => t.data.dir === 'in').reduce((s, t) => s + num(t.data.amount), 0);
    const doo = rows.filter(t => t.data.dir === 'out').reduce((s, t) => s + num(t.data.amount), 0);
    return `<div class="daygrp">
      <div class="daygrp-h"><b>${fmtD(dt)}</b><span><i class="up">+${money(di)}</i> <i class="dn">−${money(doo)}</i></span></div>
      ${rows.map(txRow).join('')}
    </div>`;
  }).join('') : emptyBox('لا توجد حركات في هذه الفترة', 'سجّل إيراد أو مصروف جديد', 'tx_new')}
  `;
}

/* ---------- الديون ---------- */
function vDebts() {
  const kind = S.debtTab;
  const list = allParties(kind).map(p => ({ p, b: partyBal(p.id), last: partyLastDate(p.id) }))
    .filter(x => !S.q || String(x.p.data.name || '').includes(S.q) || String(x.p.data.phone || '').includes(S.q))
    .sort((a, b) => b.b - a.b);
  const total = list.reduce((s, x) => s + Math.max(0, x.b), 0);
  return `
  <div class="seg big">
    <button class="${kind === 'client' ? 'on' : ''}" data-act="debt_tab" data-k="client">عملاء · ليا</button>
    <button class="${kind === 'supplier' ? 'on' : ''}" data-act="debt_tab" data-k="supplier">موردين · عليا</button>
  </div>
  <section class="debt-sum ${kind === 'client' ? 'ds-in' : 'ds-out'}">
    <span>${kind === 'client' ? 'إجمالي اللي ليا عند العملاء' : 'إجمالي اللي عليا للموردين'}</span>
    <b>${money(total)}<small>ج.م</small></b>
    <span class="sm">${list.length} ${kind === 'client' ? 'عميل' : 'مورد'}</span>
  </section>
  <div class="searchbar">${ico('search')}<input type="search" id="debtQ" placeholder="ابحث بالاسم أو الرقم" value="${E(S.q)}"></div>
  ${list.length ? list.map(({ p, b, last }) => `
    <div class="prow" data-act="party_open" data-id="${p.id}">
      <span class="avatar">${E(String(p.data.name || '؟').trim().charAt(0))}</span>
      <span class="t-main"><b>${E(p.data.name)}</b><span>${p.data.phone ? E(p.data.phone) + ' · ' : ''}${last ? 'آخر حركة ' + fmtDs(last) : 'لا حركات'}</span></span>
      <span class="t-amt ${b > 0 ? (kind === 'client' ? 'up' : 'dn') : 'muted'}">${money(Math.abs(b))}</span>
    </div>`).join('') : emptyBox(kind === 'client' ? 'لا يوجد عملاء عليهم ديون' : 'لا يوجد موردين عليهم ديون', 'أضف أول اسم وسجّل عليه', 'party_new', `data-kind="${kind}"`)}
  `;
}

/* ---------- التقارير ---------- */
function vRep() {
  const d0 = today();
  const innT = dayIn(d0), outT = dayOut(d0), netT = innT - outT;
  const clients = debtTotal('client'), suppliers = debtTotal('supplier');
  const ym = S.repYM;
  const list = allTx().filter(t => monthOf(t.data.date) === ym);
  const inn = sumDir(list, 'in'), out = sumDir(list, 'out');
  const byCat = (dir) => {
    const m = {};
    for (const t of list) if (t.data.dir === dir) m[t.data.cat || 'أخرى'] = (m[t.data.cat || 'أخرى'] || 0) + num(t.data.amount);
    return Object.entries(m).sort((a, b) => b[1] - a[1]);
  };
  const byMethod = {};
  for (const t of list) { const m = t.data.method || 'كاش'; byMethod[m] = (byMethod[m] || 0) + (t.data.dir === 'in' ? 1 : -1) * num(t.data.amount); }
  const incCats = byCat('in'), outCats = byCat('out');
  const daysInMonth = new Date(+ym.slice(0, 4), +ym.slice(5, 7), 0).getDate();
  const dayVals = [];
  const lastDay = ym === todayYM() ? +today().slice(8, 10) : daysInMonth;
  for (let i = 1; i <= lastDay; i++) {
    const d = ym + '-' + p2(i);
    dayVals.push({ d, i: sumDir(list.filter(t => t.data.date === d), 'in'), o: sumDir(list.filter(t => t.data.date === d), 'out') });
  }
  const mx = Math.max(1, ...dayVals.map(x => Math.max(x.i, x.o)));
  const bars = (arr, cls) => arr.length ? arr.slice(0, 6).map(([k, v]) => {
    const pct = Math.round(v / (arr[0][1] || 1) * 100);
    return `<div class="brow"><span class="bl">${E(k)}</span><span class="btrack"><i class="${cls}" style="width:${pct}%"></i></span><b>${money(v)}</b></div>`;
  }).join('') : '<div class="empty sm">لا توجد بيانات</div>';
  return `
  ${heroBox()}

  ${weekCard()}

  ${debtCards()}

  <div class="datenav">
    <button class="iconbtn" data-act="rep_step" data-n="-1">${ico('right')}</button>
    <div class="dnav-mid"><b>${monthName(ym)}</b><span>${list.length} حركة</span></div>
    <button class="iconbtn" data-act="rep_step" data-n="1" ${ym >= todayYM() ? 'disabled' : ''}>${ico('left')}</button>
  </div>
  <div class="grid3">
    <div class="mini"><span>إيراد</span><b class="up">${money(inn)}</b></div>
    <div class="mini"><span>مصروف</span><b class="dn">${money(out)}</b></div>
    <div class="mini"><span>الصافي</span><b>${money(inn - out)}</b></div>
  </div>
  <div class="card">
    <div class="card-h"><h3>حركة الشهر يوم بيوم</h3></div>
    <div class="monthchart">${dayVals.map(x => `<div class="mbar" title="${x.d} · إيراد ${money(x.i)} · مصروف ${money(x.o)}"><span class="b-in" style="height:${Math.max(1, Math.round(x.i / mx * 100))}%"></span><span class="b-out" style="height:${Math.max(1, Math.round(x.o / mx * 100))}%"></span></div>`).join('')}</div>
    <div class="legend"><span><i class="lg-in"></i>إيراد</span><span><i class="lg-out"></i>مصروف</span></div>
  </div>
  <div class="card"><div class="card-h"><h3>الإيراد حسب البند</h3></div>${bars(incCats, 'bi')}</div>
  <div class="card"><div class="card-h"><h3>المصروف حسب البند</h3></div>${bars(outCats, 'bo')}</div>
  <div class="card"><div class="card-h"><h3>طرق الدفع (صافي)</h3></div>
    ${Object.keys(byMethod).length ? Object.entries(byMethod).map(([k, v]) => `<div class="mline"><span>${E(k)}</span><b class="${v >= 0 ? 'up' : 'dn'}">${money(v)}</b></div>`).join('') : '<div class="empty sm">لا توجد بيانات</div>'}
  </div>`;
}

/* ---------- إكسل ---------- */
function vXl() {
  const n = allTx().length, np = allParties().length;
  return `
  <div class="card">
    <div class="card-h"><h3>تصدير إلى إكسل</h3><span class="badge">${n} حركة</span></div>
    <p class="sm muted" style="margin:0 0 12px">ملف إكسل واحد فيه ٥ شيتات: الخدمات بالأسعار، الحركات، الخزنة اليومية، العملاء والموردين، والملخص الشهري. يفتح على إكسل وGoogle Sheets.</p>
    <button class="btn" style="width:100%" data-act="xl_export">${ico('down')} تصدير كل البيانات (.xlsx)</button>
    <div class="row gap" style="margin-top:10px">
      <div class="stat"><b>${n}</b><span>حركة</span></div>
      <div class="stat"><b>${np}</b><span>عميل ومورد</span></div>
      <div class="stat"><b>${(set().services || []).length}</b><span>خدمة</span></div>
    </div>
  </div>
  <div class="card">
    <div class="card-h"><h3>استيراد من إكسل</h3></div>
    <p class="sm muted" style="margin:0 0 12px">اختار ملف فيه شيت «الحركات» و/أو شيت «الخدمات». بنقرأه ونعرضلك اللي هيتضاف قبل ما نحفظ، والمكرر مش بيتضاف مرتين.</p>
    <label class="btn ghost" style="width:100%;cursor:pointer;margin:0">${ico('up')} اختيار ملف إكسل<input type="file" id="xlF" accept=".xlsx,.xls,.csv" style="display:none"></label>
    <button class="btn ghost" style="width:100%;margin-top:10px" data-act="xl_tpl">تحميل نموذج فاضي</button>
  </div>
  <div class="card">
    <div class="card-h"><h3>سيرفر المزامنة</h3><span class="badge ${CFG.cloud ? 'b-ok' : ''}">${CFG.cloud ? 'مربوط' : 'على الجهاز'}</span></div>
    <p class="sm muted" style="margin:0 0 10px">${CFG.cloud ? 'البيانات بتتحفظ على سيرفر المحل لحظيًا، وإكسل ده نسخة تقدر تفتحها أو تشاركها بره.' : 'الإكسل شغال على الجهاز. اربط سيرفر المحل فتتزامن الحركات بين الكمبيوتر والموبايل.'}</p>
    <button class="btn ghost" style="width:100%" data-act="db_setup">${CFG.cloud ? 'إعدادات الربط' : 'ربط سيرفر المزامنة'}</button>
  </div>`;
}

/* ---------- الإعدادات ---------- */
function vSet() {
  const st = set();
  return `
  <div class="card">
    <div class="card-h"><h3>هوية المحل</h3></div>
    <div class="idrow"><img src="${E(logoSrc())}" alt=""><div><b>${E(st.name)}</b><span class="sm muted">${E(st.owner)}${st.phone ? ' · ' + E(st.phone) : ''}</span></div></div>
    <button class="btn ghost" style="width:100%;margin-top:10px" data-act="set_identity">تعديل البيانات والشعار</button>
  </div>
  <div class="card">
    <div class="card-h"><h3>بنود الإيراد</h3><button class="btn ghost sm" data-act="list_add" data-list="services">+ إضافة</button></div>
    <div class="taglist">${st.services.map((s, i) => `<span class="tag">${E(s)}<button data-act="list_del" data-list="services" data-i="${i}">${ico('x')}</button></span>`).join('')}</div>
  </div>
  <div class="card">
    <div class="card-h"><h3>بنود المصروف</h3><button class="btn ghost sm" data-act="list_add" data-list="cats">+ إضافة</button></div>
    <div class="taglist">${st.cats.map((s, i) => `<span class="tag">${E(s)}<button data-act="list_del" data-list="cats" data-i="${i}">${ico('x')}</button></span>`).join('')}</div>
  </div>
  <div class="card">
    <div class="card-h"><h3>طرق الدفع</h3><button class="btn ghost sm" data-act="list_add" data-list="methods">+ إضافة</button></div>
    <div class="taglist">${st.methods.map((s, i) => `<span class="tag">${E(s)}<button data-act="list_del" data-list="methods" data-i="${i}">${ico('x')}</button></span>`).join('')}</div>
  </div>
  <div class="card">
    <div class="card-h"><h3>سيرفر المزامنة</h3><span class="badge ${S.mode === 'cloud' ? 'b-ok' : ''}">${S.mode === 'cloud' ? 'مربوط' : 'على الجهاز'}</span></div>
    <p class="sm muted" style="margin:0 0 10px">${S.mode === 'cloud'
      ? 'البيانات محفوظة على سيرفر المحل وبتظهر على أي جهاز تدخل منه بنفس الحساب. ' + `<span class="dbchip">${E((CFG.api || '').replace(/^https?:\/\//, ''))}</span>`
      : 'البيانات دلوقتي على هذا الجهاز بس. اربط سيرفر المحل فتتزامن بين الكمبيوتر والموبايل.'}</p>
    ${S.mode === 'cloud'
      ? `<div class="row gap"><button class="btn ghost" style="flex:1" data-act="db_sync">مزامنة الآن</button><button class="btn ghost" style="flex:1" data-act="db_setup">إعدادات الربط</button></div>`
      : `<button class="btn" style="width:100%" data-act="db_setup">ربط سيرفر المزامنة</button>`}
  </div>
  <div class="card">
    <div class="card-h"><h3>الحسابات والموظفين</h3><button class="btn ghost sm" data-act="staff_add">+ حساب</button></div>
    <p class="sm muted" style="margin:0 0 10px">${S.mode === 'cloud' ? 'الداخل دلوقتي: ' + E(userName() || '') : 'الحسابات بتتفعّل بعد ربط السيرفر.'}</p>
    <div class="row gap">
      <button class="btn ghost" style="flex:1" data-act="staff_add">إضافة حساب موظف</button>
      ${S.mode === 'cloud' ? `<button class="btn ghost" style="flex:1" data-act="logout">خروج</button>` : ''}
    </div>
  </div>
  <div class="card">
    <div class="card-h"><h3>نسخة احتياطية</h3></div>
    <p class="sm muted" style="margin:0 0 10px">صدّر كل بياناتك في ملف واحد، أو استوردها على جهاز آخر.</p>
    <div class="row gap">
      <button class="btn ghost" style="flex:1" data-act="export">${ico('down')} تصدير</button>
      <label class="btn ghost" style="flex:1;margin:0;cursor:pointer">${ico('up')} استيراد<input type="file" accept="application/json" id="impF" style="display:none"></label>
    </div>
  </div>
  <div class="card">
    <div class="card-h"><h3>عن البرنامج</h3></div>
    <p class="sm muted" style="margin:0">${E(st.short)} — إدارة إيراد ومصروف وخزنة وديون لمحل ${E(st.name)}.<br>بياناتك تخصك وحدك، ولا تُقرأ إلا من أجهزتك.</p>
    <div class="sm muted" style="margin-top:8px">إصدار 1.0 · ${E(st.owner)}</div>
  </div>`;
}
