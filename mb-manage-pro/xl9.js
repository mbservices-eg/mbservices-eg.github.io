'use strict';
/* ============ إكسل: تصدير واستيراد ============ */
function XLS() { if (typeof XLSX === 'undefined') throw new Error('مكتبة إكسل لم تُحمّل'); return XLSX; }
function pname(id) { const p = id ? S.parties.get(id) : null; return p ? (p.data.name || '') : ''; }

/* ---------- التصدير ---------- */
function xlSheets() {
  const svc = set().services || [], prices = set().prices || {};
  const stats = {};
  for (const t of allTx()) { if (t.data.dir !== 'in') continue; const k = t.data.cat || ''; stats[k] = stats[k] || { n: 0, sum: 0 }; stats[k].n++; stats[k].sum += num(t.data.amount); }
  const svcRows = [['الخدمة', 'السعر', 'عدد المرات', 'إجمالي الإيراد']];
  for (const s of svc) svcRows.push([s, (prices[s] != null && prices[s] !== '') ? num(prices[s]) : '', (stats[s] || {}).n || 0, (stats[s] || {}).sum || 0]);

  const txRows = [['التاريخ', 'الوقت', 'النوع', 'البند / الخدمة', 'المبلغ', 'طريقة الدفع', 'العميل / المورد', 'ملاحظات']];
  const list = allTx().slice().sort((a, b) => ((a.data.date || '') + (a.data.time || '')).localeCompare((b.data.date || '') + (b.data.time || '')));
  for (const t of list) { const d = t.data; txRows.push([d.date || '', d.time || '', d.dir === 'in' ? 'إيراد' : 'مصروف', d.cat || '', num(d.amount), d.method || 'كاش', pname(d.partyId), d.note || '']); }

  const cashRows = [['التاريخ', 'أول اليوم', 'كاش داخل', 'كاش خارج', 'المتوقع', 'الجرد', 'الفرق', 'الحالة', 'ملاحظات']];
  const dates = [...new Set([...S.days.values()].map(r => r.data.date).concat(allTx().map(t => t.data.date)))].filter(Boolean).sort();
  for (const d of dates) {
    const rec = dayRec(d), op = dayOpening(d), ci = dayCashIn(d), co = dayCashOut(d), ex = op + ci - co;
    const counted = (rec && rec.data.counted != null && rec.data.counted !== '') ? num(rec.data.counted) : '';
    cashRows.push([d, op, ci, co, ex, counted, counted === '' ? '' : num(counted) - ex, (rec && rec.data.closed) ? 'مقفول' : 'مفتوح', rec ? (rec.data.note || '') : '']);
  }

  const pRows = [['النوع', 'الاسم', 'الهاتف', 'الرصيد', 'آخر حركة']];
  for (const p of [...allParties('client'), ...allParties('supplier')]) pRows.push([p.data.kind === 'client' ? 'عميل' : 'مورد', p.data.name || '', p.data.phone || '', partyBal(p.id), partyLastDate(p.id)]);

  const mm = {};
  for (const t of allTx()) { const m = monthOf(t.data.date); if (!m) continue; mm[m] = mm[m] || { i: 0, o: 0 }; if (t.data.dir === 'in') mm[m].i += num(t.data.amount); else mm[m].o += num(t.data.amount); }
  const mRows = [['الشهر', 'إيراد', 'مصروف', 'الصافي']];
  for (const m of Object.keys(mm).sort()) mRows.push([monthName(m), mm[m].i, mm[m].o, mm[m].i - mm[m].o]);

  return [
    ['الخدمات', svcRows, [34, 14, 14, 18]],
    ['الحركات', txRows, [13, 9, 10, 26, 12, 14, 20, 30]],
    ['الخزنة اليومية', cashRows, [13, 12, 12, 12, 12, 12, 12, 10, 24]],
    ['العملاء والموردين', pRows, [9, 26, 15, 12, 13]],
    ['الملخص الشهري', mRows, [16, 14, 14, 14]]
  ];
}
function xlBook() {
  const X = XLS(); const wb = X.utils.book_new(); wb.Workbook = { Views: [{ RTL: true }] };
  for (const [name, rows, widths] of xlSheets()) {
    const ws = X.utils.aoa_to_sheet(rows);
    ws['!cols'] = widths.map(w => ({ wch: w }));
    X.utils.book_append_sheet(wb, ws, name);
  }
  return wb;
}
function xlExport() { XLS().writeFile(xlBook(), 'ادارة-المحل-' + today() + '.xlsx'); toast('تم تصدير ملف إكسل — ٥ شيتات'); }

function xlTemplate() {
  const X = XLS(); const wb = X.utils.book_new(); wb.Workbook = { Views: [{ RTL: true }] };
  const tx = [['التاريخ', 'الوقت', 'النوع', 'البند / الخدمة', 'المبلغ', 'طريقة الدفع', 'العميل / المورد', 'ملاحظات'],
    [today(), '10:30', 'إيراد', 'مصر الرقمية', 150, 'كاش', 'محمد عبد الله', ''],
    [today(), '12:00', 'مصروف', 'إيجار', 500, 'كاش', '', 'إيجار الشهر']];
  const sv = [['الخدمة', 'السعر'], ['مصر الرقمية', 150], ['تصميم وطباعة', 100]];
  const w1 = X.utils.aoa_to_sheet(tx); w1['!cols'] = [{ wch: 13 }, { wch: 9 }, { wch: 10 }, { wch: 26 }, { wch: 12 }, { wch: 14 }, { wch: 20 }, { wch: 26 }];
  const w2 = X.utils.aoa_to_sheet(sv); w2['!cols'] = [{ wch: 34 }, { wch: 14 }];
  X.utils.book_append_sheet(wb, w1, 'الحركات');
  X.utils.book_append_sheet(wb, w2, 'الخدمات');
  X.writeFile(wb, 'نموذج-اكسل-ادارة-المحل.xlsx');
  toast('تم تحميل النموذج');
}

/* ---------- الاستيراد ---------- */
function xlNorm(s) { return String(s == null ? '' : s).replace(/[\u0623\u0625\u0622]/g, 'ا').replace(/\u0629/g, 'ه').replace(/\u0649/g, 'ي').replace(/\s+/g, ' ').trim(); }
function xlDate(v) {
  if (v instanceof Date) return dstr(v);
  if (typeof v === 'number' && v > 1000) { const d = new Date(Date.UTC(1899, 11, 30) + Math.round(v) * 86400000); return d.getUTCFullYear() + '-' + p2(d.getUTCMonth() + 1) + '-' + p2(d.getUTCDate()); }
  const s = String(v == null ? '' : v).trim();
  let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/); if (m) return m[1] + '-' + p2(m[2]) + '-' + p2(m[3]);
  m = s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})/);
  if (m) { let y = +m[3]; if (y < 100) y += 2000; return y + '-' + p2(m[2]) + '-' + p2(m[1]); }
  return '';
}
function xlTime(v) {
  if (v instanceof Date) return p2(v.getHours()) + ':' + p2(v.getMinutes());
  if (typeof v === 'number' && v >= 0 && v < 1) { const mins = Math.round(v * 1440); return p2(Math.floor(mins / 60)) + ':' + p2(mins % 60); }
  const m = String(v == null ? '' : v).trim().match(/^(\d{1,2}):(\d{2})/);
  return m ? p2(m[1]) + ':' + m[2] : nowT();
}

async function xlRead(file) {
  const X = XLS();
  const isCsv = /\.csv$/i.test(file.name);
  const wb = isCsv ? X.read(await file.text(), { type: 'string' }) : X.read(await file.arrayBuffer(), { type: 'array', cellDates: true });
  const want = (...keys) => wb.SheetNames.find(n => keys.some(k => xlNorm(n).includes(k)));
  const out = { txs: [], svcs: [], warn: [], sheet: wb.SheetNames.slice() };

  const txName = want('الحركات', 'حركات', 'transactions', 'movements');
  if (txName) {
    const rows = X.utils.sheet_to_json(wb.Sheets[txName], { header: 1, raw: true, defval: '' });
    if (rows.length > 1) {
      const head = rows[0].map(xlNorm);
      const col = (...ks) => { for (let i = 0; i < head.length; i++) if (ks.some(k => head[i].includes(k))) return i; return -1; };
      const iD = col('تاريخ', 'date'), iT = col('وقت', 'ساعه', 'time'), iTy = col('النوع', 'type'), iC = col('بند', 'خدمه', 'cat', 'item'),
        iA = col('مبلغ', 'amount', 'سعر'), iM = col('طريقه', 'method'), iP = col('عميل', 'مورد', 'party'), iN = col('ملاحظ', 'note');
      if (iD < 0 || iA < 0) out.warn.push('شيت الحركات: لازم يكون فيه عمود «التاريخ» وعمود «المبلغ»');
      else for (let r = 1; r < rows.length; r++) {
        const row = rows[r] || [];
        const date = xlDate(row[iD]), amount = num(row[iA]);
        if (!date || !amount) continue;
        const ty = xlNorm(row[iTy]);
        const dir = /مصروف|صرف|out|expense|مصروفات/.test(ty) ? 'out' : 'in';
        out.txs.push({
          date, time: iT >= 0 ? xlTime(row[iT]) : nowT(), dir,
          cat: String(row[iC] || '').trim() || (dir === 'in' ? 'خدمة أخرى' : 'أخرى'),
          amount, method: String(iM >= 0 ? row[iM] : '').trim() || 'كاش',
          party: String(iP >= 0 ? row[iP] : '').trim(), note: String(iN >= 0 ? row[iN] : '').trim()
        });
      }
    }
  } else out.warn.push('مفيش شيت اسمه «الحركات» في الملف');

  const svName = want('الخدمات', 'خدمات', 'services');
  if (svName) {
    const rows = X.utils.sheet_to_json(wb.Sheets[svName], { header: 1, raw: true, defval: '' });
    const head = (rows[0] || []).map(xlNorm);
    const iP = head.findIndex(h => h.includes('سعر') || h.includes('price'));
    const iN = head.findIndex(h => h.includes('خدمه') || h.includes('بند') || h.includes('service') || h.includes('name'));
    for (let r = 1; r < rows.length; r++) {
      const row = rows[r] || [];
      const name = String(row[iN >= 0 ? iN : 0] || '').trim();
      if (!name || ['الخدمه','خدمه','الخدمات','خدمات','الاسم'].includes(xlNorm(name)) || xlNorm(name).includes('سعر')) continue;
      out.svcs.push({ name, price: iP >= 0 && row[iP] !== '' ? num(row[iP]) : null });
    }
  }
  return out;
}

async function xlPick(file) {
  try {
    const res = await xlRead(file);
    if (!res.txs.length && !res.svcs.length) { toast(res.warn[0] || 'مفيش صفوف تتقرأ في الملف'); return; }
    window.__xl = res;
    const ex = res.txs.slice(0, 6);
    sheet(`
      <h2>مراجعة الاستيراد<button class="x" data-act="close">${ico('x')}</button></h2>
      <p class="sm muted" style="margin:0 0 10px">الشيتات: ${E(res.sheet.join(' · '))}</p>
      <div class="row gap" style="margin-bottom:12px">
        <div class="stat"><b>${res.txs.length}</b><span>حركة</span></div>
        <div class="stat"><b>${res.svcs.length}</b><span>خدمة</span></div>
      </div>
      ${res.warn.length ? `<div class="sm" style="color:#b4632a;margin-bottom:8px">${res.warn.map(E).join('<br>')}</div>` : ''}
      ${ex.length ? `<div class="sm muted" style="margin-bottom:6px">أول ${ex.length} حركة:</div>
      <div class="minilist">${ex.map(t => `<div class="ml"><span>${E(t.date)} · ${E(t.cat)}</span><b class="${t.dir === 'in' ? 'up' : 'dn'}">${money(t.amount)}</b></div>`).join('')}</div>` : ''}
      <p class="sm muted" style="margin:12px 0">الصفوف المكررة (نفس التاريخ والمبلغ والبند) مش هتتضاف تاني.</p>
      <button class="btn" style="width:100%" data-act="xl_do">استورد ${res.txs.length + res.svcs.length} صف</button>
    `);
  } catch (e) { toast('تعذر قراءة الملف: ' + e.message); }
}

async function xlApply() {
  const res = window.__xl; if (!res) return;
  let added = 0, dup = 0, svcNew = 0;
  const st = set();
  if (res.svcs.length) {
    st.services = st.services.slice(); st.prices = { ...(st.prices || {}) };
    for (const s of res.svcs) {
      if (!st.services.some(x => xlNorm(x) === xlNorm(s.name))) { st.services.push(s.name); svcNew++; }
      if (s.price != null) st.prices[s.name] = s.price;
    }
    await saveRec('setting', 'appset', st);
  }
  const keys = new Set(allTx().map(t => [t.data.date, t.data.dir, num(t.data.amount), t.data.cat].join('|')));
  for (const t of res.txs) {
    const k = [t.date, t.dir, num(t.amount), t.cat].join('|');
    if (keys.has(k)) { dup++; continue; }
    keys.add(k);
    let pid = '';
    if (t.party) {
      const kind = t.dir === 'in' ? 'client' : 'supplier';
      const found = allParties(kind).find(p => xlNorm(p.data.name) === xlNorm(t.party));
      if (found) pid = found.id;
      else { pid = uid('pt_'); await saveParty(pid, { kind, name: t.party, phone: '', note: 'من إكسل' }); }
    }
    await saveTx(uid('tx_'), { dir: t.dir, amount: t.amount, cat: t.cat, date: t.date, time: t.time, method: t.method, partyId: pid, note: t.note });
    added++;
  }
  window.__xl = null;
  await loadAll(); closeSheet(); render();
  toast('تم استيراد ' + added + ' حركة و' + svcNew + ' خدمة جديدة' + (dup ? ' · تجاهلنا ' + dup + ' مكرر' : ''));
}
