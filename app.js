// MP Center - public app, data, backend (Supabase free tier, shared project, own keys mp_main / mp_release)
const SB='https://sqxhttkblxkwvxckniev.supabase.co';
const KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNxeGh0dGtibHhrd3Z4Y2tuaWV2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU3MzQ3MDcsImV4cCI6MjExMTMxMDcwN30.mdCY56cK6M_eD9OGzvT7lCJOQj5jFrTyVR5M92DnBUw';
const APP_VC=4;
const $=s=>document.querySelector(s);
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DEF={name:'مركز إم بي للخدمات الإلكترونية',owner:'أ/ باسم وجيه',tag:'كل خدماتك الحكومية والرقمية في مكان واحد',
 phones:['01286500130','01063802209'],wa:'01286500130',banner:'',ticker:[],
 cats:[{id:1,name:'مصر الرقمية',i:'🏛️'},{id:2,name:'التجنيد',i:'🎖️'},{id:3,name:'خدمات الطلاب',i:'🎓'},{id:4,name:'تقديمات الوظائف',i:'💼'}],
 svcs:[{id:1,cat:1,i:'🛒',name:'خدمات التموين',docs:[]},{id:2,cat:1,i:'📄',name:'كعب العمل',docs:[]},{id:3,cat:1,i:'🚦',name:'المخالفات',docs:[]},{id:4,cat:1,i:'💡',name:'خدمات منصة الكهرباء',docs:[]},{id:5,cat:1,i:'✈️',name:'تصريح السفر (داخلية)',docs:[]},{id:6,cat:1,i:'🛂',name:'تصريح السفر (خارجية)',docs:[]},{id:7,cat:4,i:'🏢',name:'الوظائف الحكومية',docs:[]}]};
let D=Object.assign(JSON.parse(JSON.stringify(DEF)),JSON.parse(localStorage.getItem('mp1')||'{}'));
let S=JSON.parse(localStorage.getItem('mpsess')||'null');
let admin=!!(S&&S.admin);
const saveS=()=>S?localStorage.setItem('mpsess',JSON.stringify(S)):localStorage.removeItem('mpsess');
async function api(path,o={}){
 const h={apikey:KEY,'Content-Type':'application/json',Authorization:'Bearer '+((S&&S.at)||KEY),...(o.h||{})};
 const r=await fetch(SB+path,{method:o.m||'GET',headers:h,body:o.b?JSON.stringify(o.b):undefined});
 const t=await r.text();let j=null;try{j=JSON.parse(t)}catch(e){}
 if(!r.ok)throw new Error((j&&(j.msg||j.error_description||j.message))||('خطأ '+r.status));
 return j}
var D2=0;const SEEDS=[{id:101,cat:1,i:'📇',name:'استخراج بطاقة الرقم القومي',docs:[]},{id:102,cat:1,i:'🔄',name:'تجديد بطاقة الرقم القومي',docs:[]},{id:103,cat:1,i:'👶',name:'استخراج شهادة ميلاد',docs:[]},{id:104,cat:1,i:'👨‍👩‍👧',name:'استخراج قيد عائلي',docs:[]},{id:105,cat:1,i:'🛡️',name:'صحيفة الحالة الجنائية (فيش)',docs:[]},{id:106,cat:1,i:'🪪',name:'تجديد رخصة القيادة',docs:[]},{id:107,cat:1,i:'🚗',name:'تجديد رخصة السيارة',docs:[]},{id:108,cat:1,i:'📘',name:'جواز السفر',docs:[]},{id:109,cat:1,i:'🏠',name:'الضرائب العقارية',docs:[]},{id:110,cat:1,i:'🏥',name:'التأمينات الاجتماعية',docs:[]},{id:111,cat:1,i:'💧',name:'فواتير المياه والغاز',docs:[]},{id:112,cat:1,i:'📅',name:'حجز موعد في السجل المدني',docs:[]},{id:113,cat:2,i:'🎖️',name:'موقف التجنيد (استعلام)',docs:[]},{id:114,cat:2,i:'⏳',name:'تأجيل التجنيد',docs:[]},{id:115,cat:2,i:'📜',name:'شهادة أداء الخدمة العسكرية',docs:[]},{id:116,cat:2,i:'✏️',name:'تعديل بيانات التجنيد',docs:[]},{id:117,cat:2,i:'🌍',name:'التجنيد للمقيمين بالخارج',docs:[]},{id:118,cat:3,i:'🏫',name:'التنسيق الجامعي (التقديم)',docs:[]},{id:119,cat:3,i:'📝',name:'تسجيل رغبات التنسيق',docs:[]},{id:120,cat:3,i:'🎓',name:'الجامعات الخاصة والأهلية',docs:[]},{id:121,cat:3,i:'🛠️',name:'الدبلومات الفنية والمعاهد',docs:[]},{id:122,cat:3,i:'🔁',name:'معادلة الشهادات',docs:[]},{id:123,cat:3,i:'📚',name:'الدراسات العليا',docs:[]},{id:124,cat:4,i:'📄',name:'كتابة السيرة الذاتية (CV)',docs:[]},{id:125,cat:4,i:'🧑‍🏫',name:'مسابقات المعلمين',docs:[]},{id:126,cat:4,i:'🏛️',name:'بوابة الوظائف الحكومية',docs:[]},{id:127,cat:4,i:'🏭',name:'وظائف الشركات والمصانع',docs:[]},{id:128,cat:4,i:'📨',name:'التقديم على مسابقة',docs:[]}];
function mergeSeeds(){if(D.seed2)return false;SEEDS.forEach(s=>{if(!D.svcs.some(x=>x.id==s.id||x.name==s.name))D.svcs.push(JSON.parse(JSON.stringify(s)))});D.seed2=1;return true}
const CCOL={1:['#0b3d91','#1a73e8'],2:['#1b5e20','#43a047'],3:['#6a1b9a','#ab47bc'],4:['#e65100','#ffa726']};
const ccol=id=>CCOL[id]||['#0b3d91','#1a73e8'];
const waNum=n=>{n=String(n||'').replace(/\D/g,'');return n.startsWith('0')?'2'+n:n};
const wa=t=>`https://wa.me/${waNum(D.wa)}?text=${encodeURIComponent(t)}`;
const cat=id=>D.cats.find(c=>c.id==id)||{name:'',i:'📌'};
async function refreshS(){if(!S||Date.now()<S.exp)return;try{const j=await api('/auth/v1/token?grant_type=refresh_token',{m:'POST',b:{refresh_token:S.rt}});S.at=j.access_token;S.rt=j.refresh_token;S.exp=Date.now()+(j.expires_in||3600)*1000-60000;saveS()}catch(e){S=null;saveS();admin=false}}
async function pull(){try{const r=await api('/rest/v1/app_data?key=eq.mp_main&select=value');if(r[0]&&r[0].value){D=Object.assign(JSON.parse(JSON.stringify(DEF)),r[0].value);const m=mergeSeeds();localStorage.setItem('mp1',JSON.stringify(D));if(m&&S&&S.admin)push();return true}}catch(e){}return false}
async function push(){if(!S||!S.admin)return;try{await refreshS();await api('/rest/v1/app_data',{m:'POST',h:{Prefer:'resolution=merge-duplicates'},b:{key:'mp_main',value:D,updated_at:new Date().toISOString()}})}catch(e){alert('تعذر رفع التعديل للسيرفر: '+e.message)}}
function save(){localStorage.setItem('mp1',JSON.stringify(D));push()}
const phoneLinks=()=>D.phones.filter(Boolean).map(p=>`<a href="tel:${esc(p)}">${esc(p)}</a>`).join(' / ');
const footer=()=>`<footer><b>${esc(D.name)}</b><br>${esc(D.owner)}<br>📞 ${phoneLinks()}<br><small style="opacity:.8">إدارة: MR Basem Wageih</small><br><a href="#adminlogin" style="opacity:.6;font-size:12px">${admin?'لوحة التحكم':'دخول المدير'}</a></footer><a class="fab" href="${wa('مرحباً، أريد الاستفسار عن خدمة')}">💬 واتساب</a>`;
const svcCard=s=>`<div class="sv"><a class="t" href="#svc/${s.id}"><div class="ic2" style="background:linear-gradient(135deg,${ccol(s.cat)[0]},${ccol(s.cat)[1]})">${esc(s.i||cat(s.cat).i)}</div><h3>${esc(s.name)}</h3></a><a class="btn" href="${wa('أريد طلب خدمة: '+s.name)}">طلب الخدمة</a></div>`;
const docsBox=s=>!(s.docs&&s.docs.length)?`<div class="docs" style="color:#5b6b80">الأوراق المطلوبة هتتحدد قريباً، اسأل علينا على واتساب.</div>`:`<div class="docs"><b>الأوراق المطلوبة:</b><ul>${s.docs.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`;
const list=(l,msg)=>l.length?`<div class="grid">${l.map(svcCard).join('')}</div>`:`<div class="empty">${msg||'الخدمات هتتضاف قريباً. تقدر تتواصل معانا على واتساب.'}</div>`;
const topbar=t=>`<div class="top"><a href="javascript:history.back()">→</a><b>${esc(t)}</b></div>`;
const R={};
R.home=()=>`<div class="w"><header><div class="orb o1"></div><div class="orb o2"></div><img class="logo" src="logo.svg" alt=""><h1>${esc(D.name)}</h1><p>${esc(D.owner)}</p><em>${esc(D.tag)}</em></header><div class="search"><input placeholder="ابحث عن خدمة..." oninput="fl(this.value)"></div>${D.banner?`<div class="bar">${esc(D.banner)}</div>`:''}${D.ticker.length?D.ticker.map(t=>`<div class="tick">${esc(t)}</div>`).join(''):''}<div class="cats">${D.cats.map(c=>`<a class="cat" href="#cat/${c.id}"><i style="background:linear-gradient(135deg,${ccol(c.id)[0]},${ccol(c.id)[1]})">${esc(c.i)}</i><b>${esc(c.name)}</b><span>${D.svcs.filter(s=>s.cat==c.id).length} خدمة</span></a>`).join('')}</div><h2>الخدمات</h2><div id="list">${list(D.svcs)}</div>${footer()}</div>`;
function fl(q){q=q.trim();$('#list').innerHTML=list(D.svcs.filter(s=>(s.name+cat(s.cat).name+(s.docs||[]).join(' ')).includes(q)),q?'مفيش نتائج للبحث ده':'')}
R.cat=id=>`<div class="w">${topbar(cat(id).name)}<div style="height:12px"></div>${list(D.svcs.filter(s=>s.cat==id),'مفيش خدمات في القسم ده لسه')}${footer()}</div>`;
R.svc=id=>{const s=D.svcs.find(x=>x.id==id);if(!s)return R.home();return `<div class="w">${topbar(s.name)}<div style="height:12px"></div><div class="svc" style="display:block"><small>${esc(cat(s.cat).name)}</small><div style="margin-top:6px;display:flex;gap:10px;align-items:center"><div class="ic2" style="width:52px;height:52px;margin:0;font-size:26px;background:linear-gradient(135deg,${ccol(s.cat)[0]},${ccol(s.cat)[1]})">${esc(s.i||cat(s.cat).i)}</div><h3 style="margin:0">${esc(s.name)}</h3></div>${s.note?`<p style="font-size:14px">${esc(s.note)}</p>`:''}${docsBox(s)}<a class="btn" href="${wa('أريد طلب خدمة: '+s.name)}">طلب الخدمة عبر واتساب</a></div>${footer()}</div>`};
function render(){const [r,a]=(location.hash.slice(1)||'home').split('/');const f=R[r]||R.home;$('#app').innerHTML=f(a);window.scrollTo(0,0)}
window.addEventListener('hashchange',render);
async function checkUpdate(){try{const r=await api('/rest/v1/app_data?key=eq.mp_release&select=value');const v=r[0]&&r[0].value;if(v&&v.vc>APP_VC&&v.url){const b=document.createElement('div');b.style.cssText='position:fixed;z-index:99;top:0;left:0;right:0;padding:12px 16px;background:#ffc83d;color:#3a2a00;font:700 14px Tahoma;text-align:center;direction:rtl';b.innerHTML=`فيه تحديث جديد للتطبيق ${esc(v.notes||'')} <a href="${esc(v.url)}" style="color:#0b3d91;margin-right:8px">حمّل التحديث</a> <span onclick="this.parentNode.remove()" style="margin-right:12px">✕</span>`;document.body.appendChild(b)}}catch(e){}}
mergeSeeds();render();
(async()=>{try{await refreshS();if(await pull())render()}catch(e){}checkUpdate()})();
