'use strict';
/* ============ إدارة المحل — التشغيل والأفعال ============ */

async function boot() {
  document.body.classList.add('boot');
  const step=t=>{document.body.setAttribute('data-step',t)};step('start');
  
  step('sess');
  const qsA = new URLSearchParams(location.search);
  const forceLocal = qsA.get('local') === '1';
  const sess = CFG.cloud ? getSession() : null;
  if (!forceLocal && !sess && (CFG.cloud || qsA.get('auth') === '1')) { loginPage(); return; }
  if (sess) {
    S.mode = 'cloud';
    S.user = sess.user;
    DB = await openDB('mgp-' + (sess.user.username || sess.user.id || 'user'));
    await loadAll();
    await migrateLocal(sess.user.id);
    startApp();
    sync();
  } else {
    S.mode = 'local';
    S.user = { id: 'local' };
    step('db');DB = await openDB('mgp-local');step('dbok');
    await loadAll();step('loaded');
    if (/[?&]demo=1/.test(location.search) && !allTx().length && !allParties().length) await seedDemo();
    step('seeded');startApp();step('app');
  }
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  const qs0 = new URLSearchParams(location.search);
  document.body.dataset.theme = 'a';
  const qs = new URLSearchParams(location.search);
  if (qs.get('view')) { S.view = qs.get('view'); render(); }
  if (qs.get('debt')) { S.debtTab = qs.get('debt'); S.view = 'debts'; render(); }
  if (qs.get('sheet') === 'tx') setTimeout(() => { sheetQuick(qs.get('dir') || 'in'); if (qs.get('sug')) setTimeout(() => qFilter(true), 300); if (qs.get('debt')) setTimeout(() => qMode('debt'), 300); }, 200);
  if (qs.get('sheet') === 'party') setTimeout(() => { const p = allParties()[0]; if (p) sheetParty(p.id); }, 200);
}

/* ---------- شاشة الدخول ---------- */
function loginPage(err) {
  document.body.classList.remove('boot');
  document.body.dataset.theme = 'a';
  document.body.innerHTML = `
  <div class="authwrap"><div class="authcard">
    <img src="${E(logoSrc())}" alt="">
    <h1>${E(set().short || 'إدارة المحل')}</h1>
    <p class="authsub">ادخل بحسابك — البيانات على سيرفر المحل وبتظهر على الكمبيوتر والموبايل.</p>
    <label class="f"><span>اسم المستخدم</span><input type="text" id="auUser" dir="ltr" autocomplete="username" placeholder="basem"></label>
    <label class="f"><span>الرقم السري</span><input type="password" id="auPin" dir="ltr" inputmode="numeric" autocomplete="current-password" placeholder="••••"></label>
    <div class="autherr" id="auErr">${E(err || '')}</div>
    <button class="btn" style="width:100%" data-act="auth_go">دخول</button>
    <button class="authlink" data-act="auth_setup">أول مرة؟ إعداد حساب المدير</button>
    <button class="authlink" data-act="auth_local">افتح على هذا الجهاز بس (بدون حساب)</button>
    <div class="authfoot">${E(set().name || '')}</div>
  </div></div>`;
  setTimeout(() => { const e = $('#auUser'); if (e) e.focus(); }, 150);
}

function sheetSetup() {
  sheet(`
    <h2>إعداد حساب المدير<button class="x" data-act="close">${ico('x')}</button></h2>
    <p class="sm muted" style="margin:0 0 12px">أول مرة بس: اعمل حسابك على سيرفر المحل. بعد كده أي جهاز تدخل منه بنفس الاسم والرقم السري هيشوف نفس البيانات.</p>
    <label class="f"><span>اسمك</span><input type="text" id="suName" placeholder="باسم"></label>
    <label class="f"><span>اسم المستخدم</span><input type="text" id="suUser" dir="ltr" placeholder="basem"></label>
    <label class="f"><span>الرقم السري</span><input type="password" id="suPin" dir="ltr" inputmode="numeric" placeholder="٤ أرقام على الأقل"></label>
    <div class="err" id="suErr"></div>
    <button class="btn" style="width:100%" data-act="setup_go">إنشاء الحساب</button>
  `);
}

/* ---------- ربط سيرفر المزامنة ---------- */
function sheetDb() {
  const cur = CFG.cloud ? CFG : { api: '' };
  sheet(`
    <h2>سيرفر المزامنة<button class="x" data-act="close">${ico('x')}</button></h2>
    <p class="sm muted" style="margin:0 0 12px">الصق رابط سيرفر المحل (بيبدأ بـ https://). البيانات بتتخزن عليه وبتظهر على أي جهاز تدخل منه.</p>
    <label class="f"><span>رابط السيرفر</span><input type="text" id="dbUrl" dir="ltr" placeholder="https://mb-manage-sync.xxxx.workers.dev" value="${E(cur.api || '')}"></label>
    <div class="err" id="dbErr"></div>
    <div class="row gap" style="margin-top:8px">
      <button class="btn ghost" style="flex:1" data-act="db_test">اختبار</button>
      <button class="btn" style="flex:1" data-act="db_save">حفظ وربط</button>
    </div>
  `);
}

async function sheetStaff() {
  sheet(`
    <h2>الحسابات والموظفين<button class="x" data-act="close">${ico('x')}</button></h2>
    <div id="staffList" class="sm muted">جارٍ التحميل…</div>
    <label class="f" style="margin-top:14px"><span>اسم الموظف</span><input type="text" id="stName2" placeholder="زاد"></label>
    <label class="f"><span>اسم المستخدم</span><input type="text" id="stUser" dir="ltr" placeholder="zad"></label>
    <label class="f"><span>الرقم السري</span><input type="password" id="stPass" dir="ltr" inputmode="numeric" placeholder="٤ أرقام على الأقل"></label>
    <label class="f"><span>الصلاحية</span><select id="stRole"><option value="staff">موظف</option><option value="manager">مدير</option></select></label>
    <div class="err" id="stErr"></div>
    <button class="btn" style="width:100%" data-act="staff_go">إضافة الحساب</button>
  `);
  try {
    const j = await listUsers();
    const el = $('#staffList');
    if (el) el.innerHTML = (j.users || []).map(u => `<div class="mline"><span>${E(u.name || u.username)} <span class="sm muted" dir="ltr">@${E(u.username)}</span></span><b>${u.role === 'manager' ? 'مدير' : 'موظف'}</b></div>`).join('') || 'مفيش حسابات';
  } catch (e) { const el = $('#staffList'); if (el) el.textContent = 'تعذر تحميل الحسابات'; }
}

async function migrateLocal(uidNew) {
  try {
    if (!indexedDB.databases) return 0;
    const list = await indexedDB.databases();
    if (!list.some(d => d.name === 'mgm-local' || d.name === 'mgp-local')) return 0;
    const src = await openDB('mgp-local');
    const all = await new Promise((res, rej) => { const r = src.transaction('recs').objectStore('recs').getAll(); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    let n = 0;
    for (const r of all) {
      const exists = await dbGet(r.id);
      if (exists) continue;
      r.owner = uidNew; r.dirty = 1; r.updated_at = Math.max(r.updated_at || 0, Date.now());
      await dbPut(r); n++;
    }
    src.close();
    if (n) await loadAll();
    return n;
  } catch (e) { return 0; }
}

/* ---------- الحركة ---------- */
function sheetTx(id, presetDir, presetParty) {
  const rec = id ? S.txs.get(id) : null;
  const d = rec ? rec.data : { dir: presetDir || 'in', date: today(), time: nowT(), method: 'كاش', partyId: presetParty || '', amount: '', cat: '', note: '' };
  S.txDir = d.dir;
  const kind = d.dir === 'out' ? 'supplier' : 'client';
  const cats = d.dir === 'out' ? set().cats : set().services;
  const parties = allParties();
  sheet(`
    <h2>${rec ? 'تعديل حركة' : 'تعديل حركة'}<button class="x" data-act="close">${ico('x')}</button></h2>
    <div class="seg big">
      <button class="${d.dir === 'in' ? 'on in' : ''}" data-act="tx_dir" data-dir="in">إيراد</button>
      <button class="${d.dir === 'out' ? 'on out' : ''}" data-act="tx_dir" data-dir="out">مصروف</button>
    </div>
    <label class="f amount"><span>المبلغ (ج.م)</span><input type="number" inputmode="decimal" id="txAmt" value="${d.amount === '' ? '' : d.amount}" placeholder="0" autocomplete="off"></label>
    <label class="f"><span>البند</span><select id="txCat">${cats.map(c => `<option ${d.cat === c ? 'selected' : ''}>${E(c)}</option>`).join('')}<option value="__other" ${d.cat && !cats.includes(d.cat) ? 'selected' : ''}>أخرى…</option></select></label>
    <div class="fg">
      <label class="f"><span>التاريخ</span><input type="date" id="txDate" value="${d.date}"></label>
      <label class="f"><span>الوقت</span><input type="time" id="txTime" value="${d.time || nowT()}"></label>
    </div>
    <label class="f"><span>طريقة الدفع</span><select id="txMethod">${set().methods.map(m => `<option ${d.method === m ? 'selected' : ''}>${E(m)}</option>`).join('')}</select></label>
    <label class="f"><span>مرتبط بـ (سداد من رصيد عميل/مورد) — اختياري</span>
      <select id="txParty"><option value="">بدون</option>${parties.map(p => `<option value="${p.id}" ${d.partyId === p.id ? 'selected' : ''}>${p.data.kind === 'client' ? 'عميل' : 'مورد'} · ${E(p.data.name)}</option>`).join('')}</select>
    </label>
    <label class="f"><span>ملاحظة</span><input type="text" id="txNote" value="${E(d.note || '')}" placeholder="تفاصيل إضافية"></label>
    <div class="row gap" style="margin-top:6px">
      <button class="btn" style="flex:1" data-act="tx_save" data-id="${id || ''}">حفظ</button>
      ${rec ? `<button class="btn ghost danger" data-act="tx_del" data-id="${id}">${ico('trash')}</button>` : ''}
    </div>
  `);
  setTimeout(() => { const a = $('#txAmt'); if (a) a.focus(); }, 120);
}

async function txSave(id) {
  const amt = num($('#txAmt').value);
  if (!(amt > 0)) return toast('اكتب مبلغ صحيح');
  let cat = $('#txCat').value;
  if (cat === '__other') cat = prompt('اسم البند') || 'أخرى';
  const data = {
    dir: id ? S.txs.get(id).data.dir : (S.txDir || 'in'),
    amount: amt,
    cat,
    date: $('#txDate').value || today(),
    time: $('#txTime').value || nowT(),
    method: $('#txMethod').value,
    partyId: $('#txParty').value || '',
    note: $('#txNote').value.trim()
  };

  await saveTx(id || uid('tx_'), data);
  closeSheet(); render(); toast(id ? 'تم تعديل الحركة' : 'تم حفظ الحركة');
}

/* ---------- إدخال سريع: خدمة + سعر + كاش/دين ---------- */
function serviceSuggestions() {
  const m = new Map();
  for (const t of S.txs.values()) if (!t.deleted && t.data.dir === 'in' && t.data.cat) m.set(t.data.cat, (m.get(t.data.cat) || 0) + 1);
  for (const s of set().services) if (!m.has(s)) m.set(s, 0);
  return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8).map(x => x[0]);
}
function expenseSuggestions() {
  const m = new Map();
  for (const t of S.txs.values()) if (!t.deleted && t.data.dir === 'out' && t.data.cat) m.set(t.data.cat, (m.get(t.data.cat) || 0) + 1);
  for (const s of set().cats) if (!m.has(s)) m.set(s, 0);
  return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8).map(x => x[0]);
}
function findParty(name, phone, kind) {
  const np = String(phone || '').replace(/[^\d]/g, '').replace(/^20/, '').replace(/^0/, '');
  for (const p of S.parties.values()) {
    if (p.deleted || p.data.kind !== kind) continue;
    if (np && String(p.data.phone || '').replace(/[^\d]/g, '').replace(/^20/, '').replace(/^0/, '') === np) return p;
    if (!np && String(p.data.name || '').trim() === String(name || '').trim()) return p;
  }
  return null;
}

function sheetQuick(dir, preset) {
  S.qDir = dir || S.qDir || 'in';
  S.qMode = 'cash';
  const isIn = S.qDir === 'in';
  const sugg = isIn ? serviceSuggestions() : expenseSuggestions();
  const clients = allParties(isIn ? 'client' : 'supplier').slice(0, 80);
  sheet(`
    <h2>أضف شغل<button class="x" data-act="close">${ico('x')}</button></h2>
    <div class="seg big">
      <button class="${isIn ? 'on in' : ''}" data-act="q_dir" data-dir="in">إيراد</button>
      <button class="${isIn ? '' : 'on out'}" data-act="q_dir" data-dir="out">مصروف</button>
    </div>
    <label class="f"><span>${isIn ? 'الخدمة' : 'بند المصروف'}</span>
      <div class="svcwrap">
        <input type="text" id="qSvc" value="${preset ? E(preset) : ''}" placeholder="${isIn ? 'اكتب أول حرف من اسم الخدمة' : 'اكتب بند المصروف'}" autocomplete="off">
        <button class="svcall" data-act="q_all" aria-label="كل الخدمات">${ico('list')}</button>
      </div>
    </label>
    <div class="sugbox" id="qSug"></div>
    <div class="qchips">${sugg.slice(0, 8).map(s => `<button class="qchip" data-act="q_pick" data-v="${E(s)}">${E(s)}</button>`).join('')}<button class="qchip qchip-add" data-act="q_newsvc">${ico('plus')} خدمة جديدة</button></div>
    <div class="newsvc" id="qNewBox" style="display:none">
      <input type="text" id="qNewName" placeholder="اسم الخدمة الجديدة" autocomplete="off">
      <button class="btn gold sm" data-act="q_newsvc_save">إضافة</button>
    </div>
    <label class="f amount"><span>السعر (ج.م)</span><input type="number" inputmode="decimal" id="qAmt" placeholder="0" autocomplete="off"></label>
    <div class="seg big payseg">
      <button class="on" data-act="q_mode" data-mode="cash">كاش</button>
      <button data-act="q_mode" data-mode="debt">دين</button>
    </div>
    <div id="qDebtBox" style="display:none">
      <label class="f"><span>اسم ${isIn ? 'العميل' : 'المورد'}</span>
        <input type="text" id="qClient" list="qClientList" placeholder="اكتب الاسم — لو موجود هيتحسب على حسابه" autocomplete="off">
        <datalist id="qClientList">${clients.map(p => `<option value="${E(p.data.name)}"></option>`).join('')}</datalist>
      </label>
      <label class="f"><span>الموبايل (اختياري — للتذكير)</span><input type="tel" id="qPhone" dir="ltr" placeholder="01xxxxxxxxx"></label>
      <div class="hint" id="qHint"></div>
    </div>
    <details class="more"><summary>تفاصيل أكتر</summary>
      <div class="fg">
        <label class="f"><span>التاريخ</span><input type="date" id="qDate" value="${today()}"></label>
        <label class="f"><span>طريقة الدفع</span><select id="qMethod">${set().methods.map(m => `<option>${E(m)}</option>`).join('')}</select></label>
      </div>
      <label class="f"><span>ملاحظة</span><input type="text" id="qNote" placeholder="اختياري"></label>
    </details>
    <button class="btn gold big" style="width:100%;margin-top:10px" data-act="q_save">حفظ</button>
  `);
  setTimeout(() => { const a = $('#qSvc'); if (a) { a.focus(); if (preset) { a.setSelectionRange(a.value.length, a.value.length); const am = $('#qAmt'); if (am) am.focus(); } } }, 150);
}

function sheetSvc(name) {
  S.svcEdit = name || '';
  const pr = name ? svcPrice(name) : null;
  const used = name ? allTx().filter(t => t.data.dir === 'in' && t.data.cat === name).length : 0;
  sheet(`
    <h2>${name ? 'تعديل خدمة' : 'خدمة جديدة'}<button class="x" data-act="close">${ico('x')}</button></h2>
    <label class="f"><span>اسم الخدمة</span><input type="text" id="svcName" value="${name ? E(name) : ''}" placeholder="مثال: طباعة ورق" autocomplete="off"></label>
    <label class="f amount"><span>السعر (ج.م)</span><input type="number" inputmode="decimal" id="svcPriceIn" value="${pr != null ? pr : ''}" placeholder="0"></label>
    ${name ? `<div class="hint">اتعملت ${used} مرة${pr != null ? ' · آخر سعر ' + money(pr) + ' ج.م' : ''}</div>` : ''}
    <button class="btn gold big" style="width:100%;margin-top:12px" data-act="svc_save">حفظ</button>
    ${name ? `<button class="btn ghost" style="width:100%;margin-top:8px" data-act="svc_del">إزالة من القائمة</button>` : ''}
  `);
  setTimeout(() => { const a = $('#svcName'); if (a) a.focus(); }, 150);
}

async function qSave() {
  const isIn = S.qDir === 'in';
  const amt = num($('#qAmt').value);
  const name = ($('#qSvc').value || '').trim() || (isIn ? 'خدمة' : 'مصروف');
  if (!(amt > 0)) { toast('اكتب السعر'); return; }
  const date = ($('#qDate') && $('#qDate').value) || today();
  const method = ($('#qMethod') && $('#qMethod').value) || 'كاش';
  const note = ($('#qNote') && $('#qNote').value.trim()) || '';
  if (isIn && name) {
    const st = set();
    const svcs = st.services.includes(name) ? st.services : [...st.services, name];
    const prices = { ...(st.prices || {}) };
    if (prices[name] !== amt) prices[name] = amt;
    if (svcs !== st.services || prices[name] !== (st.prices || {})[name]) await saveRec('setting', 'appset', { ...st, services: svcs, prices });
  }
  if (!isIn && name && !set().cats.includes(name)) {
    await saveRec('setting', 'appset', { ...set(), cats: [...set().cats, name] });
  }
  if (S.qMode === 'cash') {
    await saveTx(uid('tx_'), { dir: isIn ? 'in' : 'out', amount: amt, cat: name, date, time: nowT(), method, partyId: '', note });
    closeSheet(); render();
    toast(isIn ? 'تم · إيراد اليوم ' + money(dayIn(today())) + ' ج.م' : 'تم · مصروف اليوم ' + money(dayOut(today())) + ' ج.م');
  } else {
    const cname = ($('#qClient').value || '').trim();
    if (!cname) { toast('اكتب اسم ' + (isIn ? 'العميل' : 'المورد')); return; }
    const phone = ($('#qPhone').value || '').trim();
    const kind = isIn ? 'client' : 'supplier';
    let p = findParty(cname, phone, kind);
    let pid = p ? p.id : uid('pt_');
    if (!p) await saveParty(pid, { kind, name: cname, phone, note: '' });
    await saveCharge(uid('ch_'), { partyId: pid, amount: amt, date, time: nowT(), note: name });
    closeSheet(); render();
    toast('تم · دين ' + (isIn ? 'على ' : 'لـ ') + cname + ' ' + money(Math.abs(partyBal(pid))) + ' ج.م');
  }
}

function qFilter(showAll) {
  const box = $('#qSug'); if (!box) return;
  const q = ($('#qSvc').value || '').trim();
  const isIn = S.qDir === 'in';
  const pool = isIn ? set().services : set().cats;
  const used = isIn ? serviceSuggestions() : expenseSuggestions();
  const all = [...new Set([...used, ...pool])];
  const list = showAll ? all.slice(0, 40) : (!q ? all.slice(0, 8) : all.filter(s => String(s).includes(q)));
  if (!list.length) { box.innerHTML = q ? `<div class="sugnew" data-act="q_keep">+ إضافة «${E(q)}» كخدمة جديدة</div>` : ''; box.classList.toggle('on', !!q); return; }
  box.innerHTML = list.slice(0, 40).map(s => `<button class="sugitem" data-act="q_pick" data-v="${E(s)}">${E(s)}</button>`).join('');
  box.classList.add('on');
}

function qMode(mode) {
  S.qMode = mode;
  const sb0 = $('#qSug'); if (sb0) { sb0.classList.remove('on'); sb0.innerHTML = ''; }
  $$('[data-act="q_mode"]').forEach(b => b.classList.toggle('on', b.dataset.mode === mode));
  const box = $('#qDebtBox'); if (box) box.style.display = mode === 'debt' ? '' : 'none';
  if (mode === 'debt') { const c = $('#qClient'); if (c) c.focus(); }
}

/* ---------- العميل / المورد ---------- */
function sheetPartyForm(id, kind) {
  const rec = id ? S.parties.get(id) : null;
  const d = rec ? rec.data : { kind: kind || 'client', name: '', phone: '', note: '' };
  sheet(`
    <h2>${rec ? 'تعديل' : 'إضافة'} ${d.kind === 'client' ? 'عميل' : 'مورد'}<button class="x" data-act="close">${ico('x')}</button></h2>
    <label class="f"><span>الاسم</span><input type="text" id="pName" value="${E(d.name)}" placeholder="اسم العميل أو المورد"></label>
    <label class="f"><span>الموبايل (للتواصل والتذكير)</span><input type="tel" id="pPhone" value="${E(d.phone || '')}" dir="ltr" placeholder="01xxxxxxxxx"></label>
    <label class="f"><span>ملاحظة</span><input type="text" id="pNote" value="${E(d.note || '')}"></label>
    <button class="btn" style="width:100%" data-act="party_save" data-id="${id || ''}" data-kind="${d.kind}">حفظ</button>
  `);
  setTimeout(() => { const n = $('#pName'); if (n) n.focus(); }, 120);
}

async function partySave(id, kind) {
  const name = $('#pName').value.trim();
  if (!name) return toast('اكتب الاسم');
  const data = { kind, name, phone: $('#pPhone').value.trim(), note: $('#pNote').value.trim() };
  const pid = id || uid('pt_');
  await saveParty(pid, data);
  closeSheet(); render(); toast('تم الحفظ');
  if (!id) setTimeout(() => sheetParty(pid), 150);
}

function sheetParty(pid) {
  const p = partyOf(pid); if (!p) return;
  const b = partyBal(pid), isC = p.data.kind === 'client';
  const led = partyLedger(pid);
  sheet(`
    <h2>${E(p.data.name)}<button class="x" data-act="close">${ico('x')}</button></h2>
    <div class="pbal ${isC ? 'pb-in' : 'pb-out'}">
      <span>${b > 0 ? (isC ? 'باقي عليه ليك' : 'باقي ليه عندك') : b < 0 ? (isC ? 'دفع زيادة' : 'دفعت زيادة') : 'الحساب مسدد'}</span>
      <b>${money(Math.abs(b))}<small>ج.م</small></b>
    </div>
    <div class="row gap wrap" style="margin:10px 0">
      <button class="btn" style="flex:1" data-act="charge_new" data-id="${pid}">+ دين جديد</button>
      <button class="btn gold" style="flex:1" data-act="pay_new" data-id="${pid}">تسجيل سداد</button>
    </div>
    <div class="row gap wrap" style="margin-bottom:10px">
      ${p.data.phone ? `<a class="btn ghost sm" href="tel:${E(p.data.phone)}">${ico('phone')} اتصال</a>
      <a class="btn ghost sm" href="${waLink(p)}" target="_blank" rel="noopener">${ico('wa')} واتساب</a>` : ''}
      <button class="btn ghost sm" data-act="party_edit" data-id="${pid}">${ico('edit')} تعديل</button>
      <button class="btn ghost sm danger" data-act="party_del" data-id="${pid}">${ico('trash')}</button>
    </div>
    <div class="card-h" style="margin-top:4px"><h3>كشف الحساب</h3><span class="badge">${led.length}</span></div>
    ${led.length ? led.map(r => `
      <div class="trow" data-act="led_edit" data-kind="${r.kind}" data-id="${r.id}">
        <span class="t-ico ${r.kind === 'charge' ? 'ti-cash' : 'ti-in'}">${ico(r.kind === 'charge' ? 'list' : 'check')}</span>
        <span class="t-main"><b>${r.kind === 'charge' ? 'دين جديد' : 'سداد'} ${r.method ? '· ' + E(r.method) : ''}</b><span>${fmtD(r.date)}${r.note ? ' · ' + E(r.note) : ''}</span></span>
        <span class="t-amt ${r.kind === 'charge' ? 'dn' : 'up'}">${money(r.amount)}</span>
        <button class="cancelbtn" data-act="led_cancel" data-kind="${r.kind}" data-id="${r.id}" aria-label="إلغاء العملية" title="إلغاء العملية">${ico('x')}</button>
      </div>`).join('') : '<div class="empty sm">لا توجد حركات على هذا الحساب</div>'}
  `);
}

function waLink(p) {
  const ph = String(p.data.phone || '').replace(/[^\d]/g, '').replace(/^0+/, '');
  const b = partyBal(p.id);
  const isC = p.data.kind === 'client';
  const msg = isC
    ? `أهلاً ${p.data.name}، تذكير بسيط من ${set().name}: باقي ${money(Math.abs(b))} ج.م. شكرًا لتعاملك معانا 🌹`
    : `أهلاً ${p.data.name}، من ${set().name}: باقي ليك عندنا ${money(Math.abs(b))} ج.م. تحت أمرك في أي وقت.`;
  return 'https://wa.me/2' + ph + '?text=' + encodeURIComponent(msg);
}

function sheetCharge(pid) {
  const p = partyOf(pid);
  sheet(`
    <h2>دين جديد — ${E(p.data.name)}<button class="x" data-act="close">${ico('x')}</button></h2>
    <label class="f amount"><span>المبلغ (ج.م)</span><input type="number" inputmode="decimal" id="chAmt" placeholder="0"></label>
    <div class="fg">
      <label class="f"><span>التاريخ</span><input type="date" id="chDate" value="${today()}"></label>
      <label class="f"><span>الوقت</span><input type="time" id="chTime" value="${nowT()}"></label>
    </div>
    <label class="f"><span>البيان</span><input type="text" id="chNote" placeholder="مثال: خدمات إلكترونية / بضاعة"></label>
    <button class="btn" style="width:100%" data-act="charge_save" data-id="${pid}">حفظ</button>
  `);
  setTimeout(() => { const a = $('#chAmt'); if (a) a.focus(); }, 120);
}

/* ---------- الإعدادات ---------- */
function sheetIdentity() {
  const st = set();
  sheet(`
    <h2>بيانات المحل<button class="x" data-act="close">${ico('x')}</button></h2>
    <label class="f"><span>اسم المحل</span><input type="text" id="stName" value="${E(st.name)}"></label>
    <label class="f"><span>الاسم المختصر (أعلى الشاشة)</span><input type="text" id="stShort" value="${E(st.short)}"></label>
    <label class="f"><span>صاحب المحل</span><input type="text" id="stOwner" value="${E(st.owner)}"></label>
    <label class="f"><span>رقم التواصل</span><input type="tel" id="stPhone" value="${E(st.phone)}" dir="ltr"></label>
    <div class="idrow" style="margin:6px 0 10px"><img src="${E(logoSrc())}" alt=""><div><b>الشعار</b><span class="sm muted">صورة مربعة PNG أو SVG</span></div></div>
    <label class="btn ghost" style="width:100%;cursor:pointer;margin-bottom:10px">اختيار شعار<input type="file" id="logoF" accept="image/png,image/jpeg,image/svg+xml" style="display:none"></label>
    <button class="btn" style="width:100%" data-act="set_save">حفظ</button>
  `);
}

function sheetListAdd(list) {
  const label = list === 'services' ? 'بند إيراد' : list === 'cats' ? 'بند مصروف' : 'طريقة دفع';
  sheet(`
    <h2>إضافة ${label}<button class="x" data-act="close">${ico('x')}</button></h2>
    <label class="f"><span>الاسم</span><input type="text" id="liName" placeholder="${label} جديد"></label>
    <button class="btn" style="width:100%" data-act="list_save" data-list="${list}">إضافة</button>
  `);
  setTimeout(() => { const n = $('#liName'); if (n) n.focus(); }, 120);
}

/* ---------- تصدير / استيراد ---------- */
async function exportData() {
  const all = await prom(tx0('recs').getAll());
  const payload = { app: 'mb-manage', version: 1, at: Date.now(), set: S.set, recs: all.map(r => ({ id: r.id, kind: r.kind, data: r.data, updated_at: r.updated_at, deleted: !!r.deleted })) };
  const blob = new Blob([JSON.stringify(payload, null, 1)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'mb-manage-' + today() + '.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  toast('تم تصدير نسخة احتياطية');
}

async function importData(file) {
  try {
    const txt = await file.text();
    const j = JSON.parse(txt);
    if (!j || !Array.isArray(j.recs)) throw new Error('ملف غير صالح');
    let n = 0;
    for (const r of j.recs) {
      const cur = await dbGet(r.id);
      if (cur && cur.updated_at > (r.updated_at || 0)) continue;
      await dbPut({ id: r.id, kind: r.kind, owner: S.user ? S.user.id : 'local', data: r.data, updated_at: Math.max(Date.now(), r.updated_at || 0), deleted: !!r.deleted, dirty: 1 });
      n++;
    }
    if (j.set) await saveRec('setting', 'appset', j.set);
    await loadAll(); render(); toast('تم استيراد ' + n + ' سجل');
  } catch (e) { toast('تعذر الاستيراد: ' + e.message); }
}

/* ---------- بيانات تجريبية للمعاينة ---------- */
async function seedDemo() {
  const now = Date.now();
  const put = async (kind, id, data, i) => dbPut({ id, kind, owner: 'local', data, updated_at: now + (i || 0), deleted: false, dirty: 0 });
  const st = { ...DEFSET };
  await put('setting', 'appset', st);
  const clients = [
    ['محمد عبد الله', '01001234567', 1], ['سارة إبراهيم', '01122334455', 1], ['أحمد فتحي', '01233445566', 1],
    ['هالة محمود', '01098765432', 1], ['مصطفى كامل', '01555667788', 1], ['شركة النور', '01011112222', 1]
  ];
  const suppliers = [['مكتبة الأمل', '01099887766', 2], ['شركة الورق', '01277889900', 3], ['مطبعة السلام', '01144556677', 4]];
  let i = 10;
  const cids = [], sids = [];
  for (const [name, phone] of clients) { const id = 'pt_c' + i; cids.push(id); await put('party', id, { kind: 'client', name, phone, note: '' }, i++); }
  for (const [name, phone] of suppliers) { const id = 'pt_s' + i; sids.push(id); await put('party', id, { kind: 'supplier', name, phone, note: '' }, i++); }
  const svc = st.services, cat = st.cats;
  const txs = [];
  for (let k = 0; k < 46; k++) {
    const day = addD(today(), -Math.floor(k / 4));
    const isIn = k % 3 !== 2;
    const method = k % 7 === 0 ? 'إنستاباي' : k % 11 === 0 ? 'فوري' : 'كاش';
    txs.push({
      dir: isIn ? 'in' : 'out',
      amount: isIn ? [80, 120, 150, 200, 250, 300, 450][k % 7] : [50, 90, 120, 180, 250, 400][k % 6],
      cat: isIn ? svc[k % 6] : cat[k % 7],
      date: day, time: p2(9 + (k % 9)) + ':' + p2((k * 7) % 60), method,
      partyId: '', note: ''
    });
  }
  txs.sort((a, b) => a.date.localeCompare(b.date));
  let n = 100;
  for (const t of txs) await put('tx', 'tx_d' + (n++), t, n);
  // ديون
  const charges = [[cids[0], 450, 'مصر الرقمية'], [cids[1], 260, 'تصميم وطباعة'], [cids[2], 700, 'خطوط نت'], [cids[3], 180, 'كعب العمل'], [cids[4], 950, 'مخالفات المرور']];
  for (const [pid, amt, note] of charges) await put('charge', 'ch_' + (n++), { partyId: pid, amount: amt, date: addD(today(), -12), time: '11:20', note }, n);
  await put('charge', 'ch_s1', { partyId: sids[0], amount: 1200, date: addD(today(), -20), time: '10:00', note: 'مستلزمات' }, n++);
  await put('charge', 'ch_s2', { partyId: sids[1], amount: 2400, date: addD(today(), -9), time: '12:30', note: 'ورق طباعة' }, n++);
  await put('tx', 'tx_pay1', { dir: 'in', amount: 200, cat: 'مصر الرقمية', date: addD(today(), -4), time: '13:10', method: 'كاش', partyId: cids[0], note: 'دفعة من الحساب' }, n++);
  await put('tx', 'tx_pay2', { dir: 'out', amount: 700, cat: 'مستلزمات ومطبوعات', date: addD(today(), -3), time: '16:40', method: 'كاش', partyId: sids[0], note: 'دفعة للمورد' }, n++);
  // جرد أمس
  await put('day', 'day_' + addD(today(), -1), { date: addD(today(), -1), opening: 1500, counted: 1830, closed: true }, n++);
  await loadAll();
}

/* ---------- الأفعال ---------- */
const ACT = {
  close: () => closeSheet(),
  nav: el => { S.view = el.dataset.view; closeSheet(); render(); window.scrollTo(0, 0); },
  net_toggle: () => { S.hideNet = !S.hideNet; localStorage.setItem('mgm_hideNet', S.hideNet ? '1' : '0'); render(); },
  theme: () => { document.body.classList.toggle('dark'); localStorage.setItem('mgm_theme', document.body.classList.contains('dark') ? 'dark' : 'light'); },
  tx_new: el => sheetQuick(el.dataset.dir || 'in', el.dataset.svc || ''),
  q_dir: el => sheetQuick(el.dataset.dir),
  q_mode: el => qMode(el.dataset.mode),
  q_pick: el => { const i = $('#qSvc'); if (i) i.value = el.dataset.v; const b = $('#qSug'); if (b) { b.classList.remove('on'); b.innerHTML = ''; } const a = $('#qAmt'); if (a) { const pr = S.qDir === 'in' ? svcPrice(el.dataset.v) : null; if (pr != null && !num(a.value)) a.value = pr; a.focus(); } },
  q_all: () => qFilter(true),
  svc_new: () => sheetSvc(''),
  svc_open: el => sheetSvc(el.dataset.v),
  svc_save: async () => {
    const nm = ($('#svcName').value || '').trim();
    const pr = num($('#svcPriceIn').value);
    if (!nm) { toast('اكتب اسم الخدمة'); return; }
    const st = set();
    const svcs = st.services.includes(nm) ? st.services : [...st.services, nm];
    const prices = { ...(st.prices || {}) };
    if (pr > 0) prices[nm] = pr;
    await saveRec('setting', 'appset', { ...st, services: svcs, prices });
    closeSheet(); render(); toast('تم حفظ الخدمة');
  },
  svc_del: async () => {
    const nm = S.svcEdit || '';
    if (!nm) return;
    if (!confirm('أشيل «' + nm + '» من قائمة الخدمات؟ الحركات القديمة هتفضل زي ما هي.')) return;
    const st = set();
    const prices = { ...(st.prices || {}) }; delete prices[nm];
    await saveRec('setting', 'appset', { ...st, services: st.services.filter(x => x !== nm), prices });
    closeSheet(); render(); toast('اتشالت');
  },
  q_newsvc: () => { const b = $('#qNewBox'); if (!b) return; b.style.display = 'flex'; const i = $('#qNewName'); if (i) i.focus(); },
  q_newsvc_save: async () => {
    const nm = ($('#qNewName').value || '').trim();
    if (!nm) { toast('اكتب اسم الخدمة'); return; }
    const isIn = S.qDir === 'in';
    const key = isIn ? 'services' : 'cats';
    if (!set()[key].includes(nm)) await saveRec('setting', 'appset', { ...set(), [key]: [...set()[key], nm] });
    const i = $('#qSvc'); if (i) i.value = nm;
    const b = $('#qNewBox'); if (b) { b.style.display = 'none'; $('#qNewName').value = ''; }
    const a = $('#qAmt'); if (a) a.focus();
    toast('اتضافت «' + nm + '» للخدمات');
  },
  q_keep: () => { const b = $('#qSug'); if (b) { b.classList.remove('on'); b.innerHTML = ''; } const a = $('#qAmt'); if (a) a.focus(); },
  q_save: () => qSave(),
  tx_open: el => sheetTx(el.dataset.id),
  tx_dir: el => { S.txDir = el.dataset.dir; const id = $('[data-act="tx_save"]').dataset.id; sheetTx(id || null, el.dataset.dir); },
  tx_save: el => txSave(el.dataset.id || null),
  tx_cancel: async el => {
    const t = S.txs.get(el.dataset.id);
    const amt = t ? money(t.data.amount) + ' ج.م' : '';
    const nm = t ? (t.data.cat || '') : '';
    if (!confirm('إلغاء العملية: ' + nm + ' — ' + amt + '؟\nهتتشال من إيراد اليوم والخزنة.')) return;
    await delRec('tx', el.dataset.id); render(); toast('تم إلغاء العملية');
  },
  led_cancel: async el => {
    const id = el.dataset.id, kind = el.dataset.kind;
    const rec = kind === 'charge' ? S.charges.get(id) : S.txs.get(id);
    if (!rec) return;
    if (!confirm('إلغاء العملية: ' + money(rec.data.amount) + ' ج.م؟')) return;
    await delRec(kind, id); closeSheet(); render(); toast('تم إلغاء العملية');
  },
  tx_del: async el => { if (!confirm('حذف هذه الحركة؟')) return; await delRec('tx', el.dataset.id); closeSheet(); render(); toast('تم الحذف'); },
  tx_filter: el => { S.txFilter = el.dataset.k; render(); },
  tx_range: el => { S.txRange = el.dataset.k; render(); },
  cash_step: el => { const n = +el.dataset.n; const d = addD(S.cashDate, n); if (d > today()) return; S.cashDate = d; render(); },
  cash_go: el => { S.cashDate = el.dataset.date; S.view = 'cash'; render(); window.scrollTo(0, 0); },
  cash_save: async () => {
    const v = $('#cashCount').value;
    const d = S.cashDate;
    const cur = dayRec(d);
    const data = { ...(cur ? cur.data : { date: d }), date: d, counted: v === '' ? '' : num(v), closed: true };
    if (data.opening == null) data.opening = dayOpening(d);
    await saveDay('day_' + d, data);
    render(); toast('تم حفظ الجرد');
  },
  cash_close: () => sheetCloseDay(S.cashDate),
  cash_close_home: () => { S.cashDate = today(); sheetCloseDay(today()); },
  cash_close_do: async el => {
    const date = el.dataset.date || S.cashDate;
    const v = $('#clCount') ? $('#clCount').value : '';
    const counted = v === '' ? dayExpected(date) : num(v);
    const cur = dayRec(date);
    const data = { ...(cur ? cur.data : {}), date, opening: dayOpening(date), counted, closing: counted, closed: true, closedAt: Date.now() };
    await saveDay('day_' + date, data);
    closeSheet(); S.cashDate = date; render();
    toast('اتقفل اليوم — ' + money(counted) + ' ج.م في الخزنة');
  },
  cash_reopen: async () => {
    const d = S.cashDate;
    if (!confirm('فتح اليوم للمراجعة؟ هيتشال من الخزنة لحد ما تقفله تاني.')) return;
    const cur = dayRec(d); if (!cur) return;
    await saveDay('day_' + d, { ...cur.data, closed: false, closedAt: null, closing: null });
    render(); toast('اليوم مفتوح للمراجعة');
  },
  tx_locked: () => toast('اليوم ده مقفول — افتحه للمراجعة من شاشة الخزنة'),
  cash_open_edit: () => {
    const d = S.cashDate;
    sheet(`<h2>الرصيد الافتتاحي — ${fmtD(d)}<button class="x" data-act="close">${ico('x')}</button></h2>
      <p class="sm muted" style="margin:0 0 10px">المبلغ اللي بدأت بيه الدرج في أول اليوم.</p>
      <label class="f amount"><span>الرصيد الافتتاحي</span><input type="number" inputmode="decimal" id="opVal" value="${dayOpening(d)}"></label>
      <button class="btn" style="width:100%" data-act="cash_open_save">حفظ</button>`);
  },
  cash_open_save: async () => {
    const d = S.cashDate; const cur = dayRec(d);
    const data = { ...(cur ? cur.data : {}), date: d, opening: num($('#opVal').value) };
    await saveDay('day_' + d, data); closeSheet(); render(); toast('تم الحفظ');
  },
  debt_tab: el => { S.debtTab = el.dataset.k; S.q = ''; render(); },
  debt_go: el => { S.debtTab = el.dataset.kind; S.view = 'debts'; render(); window.scrollTo(0, 0); },
  party_new: el => sheetPartyForm(null, el.dataset.kind || 'client'),
  party_save: el => partySave(el.dataset.id || null, el.dataset.kind),
  party_open: el => sheetParty(el.dataset.id),
  party_edit: el => { closeSheet(); sheetPartyForm(el.dataset.id, S.parties.get(el.dataset.id).data.kind); },
  party_del: async el => {
    if (!confirm('حذف الاسم وكل حركاته؟')) return;
    const pid = el.dataset.id;
    for (const c of [...S.charges.values()]) if (c.data.partyId === pid) await delRec('charge', c.id);
    for (const t of [...S.txs.values()]) if (t.data.partyId === pid) await delRec('tx', t.id);
    await delRec('party', pid); closeSheet(); render(); toast('تم الحذف');
  },
  charge_new: el => { closeSheet(); sheetCharge(el.dataset.id); },
  charge_save: async el => {
    const amt = num($('#chAmt').value);
    if (!(amt > 0)) return toast('اكتب مبلغ صحيح');
    await saveCharge(uid('ch_'), { partyId: el.dataset.id, amount: amt, date: $('#chDate').value || today(), time: $('#chTime').value || nowT(), note: $('#chNote').value.trim() });
    closeSheet(); render(); toast('تم تسجيل الدين'); setTimeout(() => sheetParty(el.dataset.id), 120);
  },
  pay_new: el => {
    const p = partyOf(el.dataset.id);
    closeSheet();
    sheetTx(null, p.data.kind === 'client' ? 'in' : 'out', el.dataset.id);
    const sel = $('#txParty'); if (sel) sel.value = el.dataset.id;
  },
  led_edit: el => {
    if (el.dataset.kind === 'charge') { const c = S.charges.get(el.dataset.id); if (c) { closeSheet(); sheetCharge(c.data.partyId); } }
    else { closeSheet(); sheetTx(el.dataset.id); }
  },
  rep_step: el => {
    const n = +el.dataset.n; const [y, m] = S.repYM.split('-').map(Number);
    const d = new Date(y, m - 1 + n, 1);
    const ym = d.getFullYear() + '-' + p2(d.getMonth() + 1);
    if (ym > todayYM()) return;
    S.repYM = ym; render();
  },
  set_identity: () => sheetIdentity(),
  set_save: async () => {
    const patch = { name: $('#stName').value.trim(), short: $('#stShort').value.trim(), owner: $('#stOwner').value.trim(), phone: $('#stPhone').value.trim() };
    await saveRec('setting', 'appset', { ...set(), ...patch });
    closeSheet(); render(); toast('تم الحفظ');
  },
  list_add: el => sheetListAdd(el.dataset.list),
  list_save: async el => {
    const v = $('#liName').value.trim(); if (!v) return;
    const list = el.dataset.list; const st = set();
    st[list] = [...st[list], v];
    await saveRec('setting', 'appset', st);
    closeSheet(); render(); toast('تمت الإضافة');
  },
  list_del: async el => {
    const list = el.dataset.list, i = +el.dataset.i; const st = set();
    st[list] = st[list].filter((_, k) => k !== i);
    await saveRec('setting', 'appset', st); render();
  },
  export: () => exportData(),
  auth_go: async () => {
    const u = $('#auUser').value.trim().toLowerCase(), pin = $('#auPin').value, err = $('#auErr');
    err.textContent = '';
    if (!u || !pin) { err.textContent = 'اكتب الاسم والرقم السري'; return; }
    try { await loginUser(u, pin); location.reload(); }
    catch (e) { err.textContent = e.code === 'bad_login' ? 'الاسم أو الرقم السري غلط' : e.message; }
  },
  auth_setup: () => sheetSetup(),
  setup_go: async () => {
    const nm = $('#suName').value.trim(), u = $('#suUser').value.trim().toLowerCase(), pin = $('#suPin').value, err = $('#suErr');
    err.textContent = '';
    if (!u || String(pin).length < 4) { err.textContent = 'اكتب اسم مستخدم ورقم سري ٤ أرقام على الأقل'; return; }
    try { await setupUser(u, pin, nm || u); location.reload(); }
    catch (e) { err.textContent = e.code === 'already_setup' ? 'فيه حساب مدير متعمل بالفعل — ادخل بيه' : e.message; }
  },
  auth_local: () => { location.href = location.pathname + '?local=1'; },
  db_setup: () => sheetDb(),
  db_test: async () => {
    const err = $('#dbErr'); err.style.color = 'var(--mu)'; err.textContent = 'جارٍ الاختبار…';
    try { await cfgTest($('#dbUrl').value); err.style.color = 'var(--green)'; err.textContent = 'السيرفر شغال ✓'; }
    catch (e) { err.style.color = 'var(--red)'; err.textContent = e.message; }
  },
  db_save: () => {
    try { cfgSave($('#dbUrl').value); toast('تم ربط السيرفر'); setTimeout(() => location.reload(), 700); }
    catch (e) { const err = $('#dbErr'); err.style.color = 'var(--red)'; err.textContent = e.message; }
  },
  db_unlink: () => {
    if (!confirm('فك الربط؟ البيانات على الجهاز هتفضل، لكن مش هتتزامن.')) return;
    cfgClear(); setSession(null); location.reload();
  },
  db_sync: () => { if (S.mode === 'cloud') { sync(); toast('جارٍ المزامنة…'); } else toast('السيرفر مش مربوط'); },
  staff_add: () => sheetStaff(),
  staff_go: async () => {
    const nm = $('#stName2').value.trim(), u = $('#stUser').value.trim().toLowerCase(), pin = $('#stPass').value, role = $('#stRole').value, err = $('#stErr');
    err.textContent = '';
    if (!u || String(pin).length < 4) { err.textContent = 'اكتب اسم مستخدم ورقم سري ٤ أرقام على الأقل'; return; }
    try { await addUser(u, pin, nm || u, role); toast('اتعمل حساب ' + (nm || u)); sheetStaff(); }
    catch (e) { err.textContent = e.code === 'not_allowed' ? 'الحساب ده مش مدير' : e.message; }
  },
  xl_export: () => xlExport(),
  xl_tpl: () => xlTemplate(),
  xl_do: () => xlApply(),
  login: () => sheetDb(),
  logout: async () => {
    if (!confirm('تسجيل الخروج؟ البيانات تفضل على الجهاز.')) return;
    setSession(null); location.reload();
  },
  syncnow: () => { if (S.mode === 'cloud') sync(); else toast('البيانات محفوظة على هذا الجهاز'); }
};

document.addEventListener('click', e => {
  const sb = $('#qSug');
  if (sb && sb.classList.contains('on') && !e.target.closest('.svcwrap') && !e.target.closest('#qSug')) { sb.classList.remove('on'); sb.innerHTML = ''; }
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const fn = ACT[el.dataset.act];
  if (!fn) return;
  e.preventDefault();
  fn(el, e);
});

document.addEventListener('input', e => {
  if (e.target.id === 'clCount') {
    const d = S.cashDate, h = $('#clHint');
    if (h) { const df = num(e.target.value) - dayExpected(d); h.textContent = 'الفرق: ' + money(df) + ' ج.م' + (df === 0 ? ' — مضبوط' : ''); }
    return;
  }
  if (e.target.id === 'qSvc') { qFilter(false); return; }
  if (e.target.id === 'debtQ') {
    S.q = e.target.value.trim();
    const page = $('#page');
    const pos = e.target.selectionStart;
    page.innerHTML = vDebts();
    const inp = $('#debtQ'); if (inp) { inp.focus(); try { inp.setSelectionRange(pos, pos); } catch (x) { } }
  }
});

document.addEventListener('change', e => {
  if (e.target.id === 'impF' && e.target.files && e.target.files[0]) importData(e.target.files[0]);
  if (e.target.id === 'xlF' && e.target.files && e.target.files[0]) xlPick(e.target.files[0]);
  if (e.target.id === 'logoF' && e.target.files && e.target.files[0]) {
    const f = e.target.files[0];
    const rd = new FileReader();
    rd.onload = async () => {
      const img = new Image();
      img.onload = async () => {
        const m = 256; const sc = Math.min(1, m / Math.max(img.width, img.height));
        const cv = document.createElement('canvas'); cv.width = Math.round(img.width * sc); cv.height = Math.round(img.height * sc);
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        await saveRec('setting', 'appset', { ...set(), logo: cv.toDataURL('image/png') });
        render(); toast('تم تحديث الشعار');
      };
      img.onerror = () => toast('تعذر قراءة الصورة');
      img.src = rd.result;
    };
    rd.readAsDataURL(f);
  }
});

document.addEventListener('focusin', e => {
  if (e.target.id === 'qSvc') qFilter(true);
  if (e.target.id === 'qClient') { /* keep datalist */ }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && hasSheet()) closeSheet();
  if (e.key === 'Enter' && hasSheet()) {
    const b = $('.sh .btn:not(.ghost):not(.x)');
    if (b && document.activeElement && /INPUT/.test(document.activeElement.tagName)) { b.click(); }
  }
});

function afterRender() {
  if (S.view === 'debts') { const q = $('#debtQ'); if (q && !q.value) q.value = S.q; }
}
