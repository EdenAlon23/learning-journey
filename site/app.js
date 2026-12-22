// UI layer: renders topics, progress and the study log. Knows nothing about how data is stored.
import { load, persist, exportBackup, sanitizeBackup } from './store.js';

const PHASE_TITLES = ['שלב 0: ספרינט לפני התפקיד', 'שלב 1: חודשים 1–3', 'שלב 2: חודשים 4–6', 'שלב 3: חודשים 7–12'];
const PHASE_SHORT = ['שלב 0', 'שלב 1', 'שלב 2', 'שלב 3'];
const TRACKS = { dfir: 'DFIR', crypto: 'קריפטו ו־AML', osint: 'OSINT', net: 'רשתות', sys: 'Linux / Windows', appsec: 'AppSec', det: 'Detection', cloud: 'Cloud / DevOps', dev: 'פיתוח' };
const STATUS_NAME = ['לא התחלתי', 'בתהליך', 'הושלם'];
const STATUS_ICON = ['', '◐', '✓'];
const STATUS_CLASS = ['', 'prog', 'done'];
const DAYS = ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'];

const $ = (id) => document.getElementById(id);

// Everything that reaches innerHTML goes through esc(): user notes are data, never markup (XSS).
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const safeUrl = (u) => (/^https:\/\//i.test(u || '') ? u : '');
const dayKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const round1 = (x) => Math.round(x * 10) / 10;

let TOPICS = [];
let PHASE_GUIDES = [];
let { progress, log } = load();
const ui = { track: '', open: new Set(), closedPhases: new Set(), logTopicTouched: false };

// ---------- state helpers ----------
const prog = (id) => progress[id] || { s: 0, h: 0, n: '', u: '' };
const loggedHours = (id) => Object.values(log).filter((x) => x.t === id).reduce((a, x) => a + x.m / 60, 0);
const hours = (id) => prog(id).h + loggedHours(id);

function setProgress(id, key, value) {
  progress[id] = { ...prog(id), [key]: value };
  save();
}

function save() {
  $('sync').textContent = persist(progress, log) ? 'נשמר בדפדפן ✓' : 'לא ניתן לשמור בדפדפן הזה';
}

function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove('on'), 1800);
}

// ---------- header: totals, streak, phase bars ----------
function renderHeader() {
  const total = TOPICS.reduce((a, t) => a + t.h, 0);
  // A topic counts fully only when marked done; logged hours alone cap at 90% of its plan.
  const credit = TOPICS.reduce((a, t) => a + (prog(t.id).s === 2 ? t.h : Math.min(hours(t.id), t.h * 0.9)), 0);
  $('pct').innerHTML = `${Math.round((credit / total) * 100)}%<small>הושלם</small>`;
  $('sDone').textContent = `${TOPICS.filter((t) => prog(t.id).s === 2).length}/${TOPICS.length}`;
  $('sHrs').textContent = round1(TOPICS.reduce((a, t) => a + hours(t.id), 0));
  $('sTotal').textContent = total;

  const days = new Set(Object.values(log).map((x) => x.d));
  const d = new Date();
  if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1); // today not logged yet doesn't break the streak
  let streak = 0;
  while (days.has(dayKey(d))) { streak++; d.setDate(d.getDate() - 1); }
  $('sStreak').textContent = streak;

  const weekStart = new Date();
  weekStart.setDate(weekStart.getDate() - weekStart.getDay());
  const ws = dayKey(weekStart);
  $('sWeek').textContent = round1(Object.values(log).filter((x) => x.d >= ws).reduce((a, x) => a + x.m, 0) / 60);

  $('phases').innerHTML = PHASE_SHORT.map((name, i) => {
    const ts = TOPICS.filter((t) => t.phase === i);
    const h = ts.reduce((a, t) => a + t.h, 0);
    const done = ts.filter((t) => prog(t.id).s === 2).reduce((a, t) => a + t.h, 0);
    const inProg = ts.filter((t) => prog(t.id).s === 1).reduce((a, t) => a + t.h, 0);
    return `<div class="ph"><span>${name} · ${h} ש׳</span><div class="bar"><i class="p" style="width:${((done + inProg) / h) * 100}%"></i><i style="width:${(done / h) * 100}%"></i></div><span>${Math.round((done / h) * 100)}%</span></div>`;
  }).join('');

  const next = TOPICS.find((t) => prog(t.id).s === 1) || TOPICS.find((t) => prog(t.id).s === 0);
  $('next').innerHTML = next
    ? `הבא בתור: <b dir="ltr">${esc(next.topic)}</b> · ${PHASE_SHORT[next.phase]}${next.wk ? ' · שבוע ' + esc(next.wk) : ''} · ${esc(next.main.split('(')[0].trim())}`
    : 'סיימת את כל המסלול. כל הכבוד.';
}

// ---------- roadmap ----------
const links = (arr) => arr.map((l) => (safeUrl(l.u) ? `<a href="${esc(l.u)}" target="_blank" rel="noopener">${esc(l.t)} ↗</a>` : '')).join('');

// Renders the typed pieces that build_topics.py made from GUIDE.md.
const rich = (parts) => parts.map((p) => {
  const text = esc(p.t);
  if (p.u) return safeUrl(p.u) ? `<a href="${esc(p.u)}" target="_blank" rel="noopener"><bdi>${text}</bdi></a>` : text;
  if (p.k === 'c') return `<code>${text}</code>`;
  return p.k === 'b' ? `<b>${text}</b>` : text;
}).join('');

const phaseGuide = (i) => (PHASE_GUIDES[i]?.length
  ? `<details class="pg" data-phase="${i}" ${ui.closedPhases.has(i) ? '' : 'open'}><summary>הסבר על השלב</summary>${PHASE_GUIDES[i].map((p) => `<p>${rich(p)}</p>`).join('')}</details>`
  : '');

const topicGuide = (g) => (g
  ? `<div class="guide"><p><b>המטרה:</b> ${rich(g.goal)}</p>
    <h4>מה ללמוד, לפי הסדר</h4>
    <ol>${g.steps.map((s) => `<li><b>${esc(s.n)}</b> <span class="sh">${s.h} ש׳</span><br>${rich(s.x)}</li>`).join('')}</ol>
    <p class="chk"><b>סיימת כש:</b> ${rich(g.check)}</p></div>`
  : '');

function topicRow(t) {
  const p = prog(t.id);
  const isOpen = ui.open.has(t.id);
  return `<div class="t ${STATUS_CLASS[p.s]}" id="r-${t.id}">
  <button class="st ${STATUS_CLASS[p.s]}" data-st="${t.id}" aria-label="סטטוס: ${STATUS_NAME[p.s]}. לחץ לשינוי" title="${STATUS_NAME[p.s]}">${STATUS_ICON[p.s]}</button>
  <div><div class="tt">${esc(t.topic)}</div>
   <div class="meta">${t.wk ? 'שבוע ' + esc(t.wk) + ' · ' : ''}${esc(TRACKS[t.tr])} · <em>${STATUS_NAME[p.s]}</em>${p.n ? ' · יש סיכום' : ''}${p.u ? ' · יש write-up' : ''}</div>
   <button class="open" data-op="${t.id}" aria-expanded="${isOpen}">${isOpen ? 'סגור' : 'מה ללמוד ומאיפה'}</button></div>
  <div class="hrs">${round1(hours(t.id))}/${t.h} ש׳</div>
  <div class="det" ${isOpen ? '' : 'hidden'}>
   ${topicGuide(t.guide)}
   <div class="why">${esc(t.why)}</div>
   <div class="res">
    <div><h4>קורס / חומר ראשי</h4>${links(t.mainL) || '<p>' + esc(t.main) + '</p>'}</div>
    <div><h4>מקורות עזר</h4>${links(t.refL) || '<p>' + esc(t.ref) + '</p>'}</div>
    <div><h4>מעבדה</h4><p>${esc(t.lab)}</p>${links(t.labL)}</div>
    <div><h4>תוצר ← מודול ב־Suite</h4><p>${esc(t.deliv)}</p>${links(t.delivL)}</div>
   </div>
   <div class="f">
    <label>שעות שלמדתי (מעבר ליומן)<input type="number" min="0" step="0.5" id="h-${t.id}" value="${p.h}" data-f="h" data-id="${t.id}"></label>
    <label>קישור ל־write-up / PR<input type="url" id="u-${t.id}" placeholder="https://github.com/…" value="${esc(p.u)}" data-f="u" data-id="${t.id}"></label>
   </div>
   <label class="saved">סיכום אישי: מה למדתי, פקודות, טעויות
    <textarea id="n-${t.id}" data-f="n" data-id="${t.id}">${esc(p.n)}</textarea></label>
  </div></div>`;
}

const matchesQuery = (t, q) => !q || JSON.stringify(t).toLowerCase().includes(q) || prog(t.id).n.toLowerCase().includes(q);

function renderRoadmap() {
  const q = $('q').value.trim().toLowerCase();
  const fs = $('fs').value;
  const visible = (t) => (!ui.track || t.tr === ui.track) && (fs === '' || prog(t.id).s === +fs) && matchesQuery(t, q);
  const html = PHASE_TITLES.map((title, i) => {
    const ts = TOPICS.filter((t) => t.phase === i && visible(t));
    if (!ts.length) return '';
    return `<h2>${title}</h2><p class="sub">${ts.filter((t) => prog(t.id).s === 2).length} מתוך ${ts.length} הושלמו · ${ts.reduce((a, t) => a + t.h, 0)} שעות מתוכננות</p>${phaseGuide(i)}<div class="list">${ts.map(topicRow).join('')}</div>`;
  }).join('');
  $('road').innerHTML = html || '<div class="empty" style="margin-top:20px">אין נושאים שמתאימים לסינון.</div>';
}

function renderChips() {
  $('chips').innerHTML = [['', 'הכל'], ...Object.entries(TRACKS)]
    .map(([k, v]) => `<button class="chip" data-tr="${k}" aria-pressed="${ui.track === k}">${esc(v)}</button>`).join('');
}

// ---------- library: what I studied ----------
function renderLibrary() {
  const q = $('lq').value.trim().toLowerCase();
  const ts = TOPICS.filter((t) => prog(t.id).s > 0 || prog(t.id).n).filter((t) => matchesQuery(t, q))
    .sort((a, b) => prog(b.id).s - prog(a.id).s);
  $('lib').innerHTML = ts.length
    ? ts.map((t) => {
        const p = prog(t.id);
        const u = safeUrl(p.u);
        return `<div class="card"><span class="tag">${STATUS_NAME[p.s]} · ${esc(TRACKS[t.tr])} · ${round1(hours(t.id))} ש׳</span><div class="tt">${esc(t.topic)}</div>
        ${p.n ? `<div class="note">${esc(p.n)}</div>` : '<div class="meta">עוד אין סיכום. פתח את הנושא במסלול כדי לכתוב.</div>'}
        ${u ? `<a href="${esc(u)}" target="_blank" rel="noopener">ה־write-up שלי ↗</a>` : ''}
        ${links([...t.mainL, ...t.refL, ...t.labL])}</div>`;
      }).join('')
    : '<div class="empty">כאן יופיעו החומרים של כל נושא שתסמן "בתהליך" או "הושלם", יחד עם הסיכומים שלך.</div>';
}

// ---------- study log ----------
function renderLog() {
  const sel = $('lt');
  const prev = sel.value;
  sel.innerHTML = TOPICS.map((t) => `<option value="${t.id}">${PHASE_SHORT[t.phase]} · ${esc(t.topic)}</option>`).join('');
  const current = TOPICS.find((t) => prog(t.id).s === 1) || TOPICS.find((t) => prog(t.id).s === 0) || TOPICS[0];
  sel.value = ui.logTopicTouched && prev ? prev : current.id;
  if (!$('ld').value) $('ld').value = dayKey(new Date());

  const name = (id) => TOPICS.find((t) => t.id === id)?.topic || id;
  const rows = Object.entries(log).sort((a, b) => b[1].d.localeCompare(a[1].d) || b[1].at - a[1].at);
  $('lb').innerHTML = rows.length
    ? rows.map(([k, x]) => `<tr><td>${esc(x.d)}</td><td><span dir="ltr">${esc(name(x.t))}</span></td><td>${esc(x.m)}</td><td>${esc(x.n)}</td><td><button class="x" data-del="${esc(k)}" aria-label="מחק">מחק</button></td></tr>`).join('')
    : '<tr><td colspan="5">עוד אין סשנים. הוסף את הראשון למעלה.</td></tr>';

  const start = new Date();
  start.setDate(start.getDate() - 6);
  let html = '';
  for (let i = 0; i < 7; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const m = Object.values(log).filter((x) => x.d === dayKey(d)).reduce((a, x) => a + x.m, 0);
    html += `<div class="${m ? 'on' : ''}">${DAYS[d.getDay()]}<b>${m ? round1(m / 60) : '–'}</b>${m ? 'שעות' : ''}</div>`;
  }
  $('week').innerHTML = html;
}

function renderAll() { renderHeader(); renderRoadmap(); renderLibrary(); renderLog(); }

function showView() {
  const views = ['roadmap', 'library', 'log'];
  const v = views.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'roadmap';
  for (const n of views) { $('v-' + n).hidden = n !== v; $('tab-' + n).setAttribute('aria-selected', n === v); }
}

// ---------- events (one delegated listener instead of one per button) ----------
function bindEvents() {
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.st) {
      const id = b.dataset.st;
      setProgress(id, 's', (prog(id).s + 1) % 3);
      if (prog(id).s === 1) ui.open.add(id);
      renderAll();
      toast(STATUS_NAME[prog(id).s]);
    } else if (b.dataset.op) {
      const id = b.dataset.op;
      ui.open.has(id) ? ui.open.delete(id) : ui.open.add(id);
      renderRoadmap();
    } else if (b.dataset.tr !== undefined) {
      ui.track = b.dataset.tr;
      renderChips();
      renderRoadmap();
    } else if (b.dataset.v) {
      location.hash = b.dataset.v;
    } else if (b.dataset.del) {
      delete log[b.dataset.del];
      save();
      renderAll();
    }
  });

  // Remember which phase explanations are folded, because every render rebuilds the list ("toggle" does not bubble).
  $('road').addEventListener('toggle', (e) => {
    if (!e.target.isConnected || !e.target.matches('.pg')) return;
    const i = Number(e.target.dataset.phase);
    e.target.open ? ui.closedPhases.delete(i) : ui.closedPhases.add(i);
  }, true);

  // Typing saves instantly but does not re-render the row, so the cursor never jumps.
  document.addEventListener('input', (e) => {
    const el = e.target;
    if (!el.dataset.f) return;
    const value = el.dataset.f === 'h' ? Math.max(0, Number(el.value) || 0) : el.value;
    setProgress(el.dataset.id, el.dataset.f, value);
    if (el.dataset.f === 'h') renderHeader();
  });
  document.addEventListener('change', (e) => {
    const el = e.target;
    if (!el.dataset.f) return;
    const row = $('r-' + el.dataset.id);
    const tmp = document.createElement('div');
    tmp.innerHTML = topicRow(TOPICS.find((t) => t.id === el.dataset.id));
    row.querySelector('.meta').innerHTML = tmp.querySelector('.meta').innerHTML;
    row.querySelector('.hrs').innerHTML = tmp.querySelector('.hrs').innerHTML;
    renderLibrary();
  });

  $('q').addEventListener('input', renderRoadmap);
  $('fs').addEventListener('change', renderRoadmap);
  $('lq').addEventListener('input', renderLibrary);
  $('lt').addEventListener('change', () => { ui.logTopicTouched = true; });
  addEventListener('hashchange', showView);

  $('lf').addEventListener('submit', (e) => {
    e.preventDefault();
    const key = 's' + Date.now().toString(36);
    const entry = { d: $('ld').value, t: $('lt').value, m: Math.max(5, Number($('lm').value) || 0), n: $('ln').value.trim(), at: Date.now() };
    log[key] = entry;
    if (prog(entry.t).s === 0) progress[entry.t] = { ...prog(entry.t), s: 1 };
    save();
    $('ln').value = '';
    renderAll();
    toast('נרשם');
  });

  const dlg = $('dlg');
  $('exp').addEventListener('click', () => {
    $('dlgT').textContent = 'זה הגיבוי שלך. העתק ושמור אותו במקום פרטי (לא ב־repo הציבורי).';
    $('dlgX').value = exportBackup(progress, log);
    $('dlgOk').textContent = 'העתק';
    dlg.dataset.mode = 'export';
    dlg.showModal();
  });
  $('imp').addEventListener('click', () => {
    $('dlgT').textContent = 'הדבק כאן גיבוי JSON (גם מהגרסה ב־Claude). נושאים וסשנים מהגיבוי יחליפו את הקיימים.';
    $('dlgX').value = '';
    $('dlgOk').textContent = 'שחזר';
    dlg.dataset.mode = 'import';
    dlg.showModal();
  });
  dlg.addEventListener('close', async () => {
    if (dlg.returnValue !== 'ok') return;
    if (dlg.dataset.mode === 'export') {
      try { await navigator.clipboard.writeText($('dlgX').value); toast('הועתק'); } catch { toast('סמן והעתק ידנית'); }
      return;
    }
    try {
      const parsed = sanitizeBackup(remap(JSON.parse($('dlgX').value), ALIASES), new Set(TOPICS.map((t) => t.id)));
      Object.assign(progress, parsed.progress);
      Object.assign(log, parsed.log);
      save();
      renderAll();
      toast('שוחזר');
    } catch {
      toast('הגיבוי לא תקין');
    }
  });
}

// Maps ids from older versions (renamed topics, or the first Claude-artifact version's p0-0 ids) to current ids.
function idAliases(renamed) {
  const map = new Map(Object.entries(renamed));
  for (const t of TOPICS) map.set(t.legacy, t.id);
  return map;
}
function remap(obj, aliases) {
  for (const [id, v] of Object.entries(obj.P || {})) {
    const to = aliases.get(id);
    if (to && !(to in obj.P)) { obj.P[to] = v; delete obj.P[id]; }
  }
  for (const v of Object.values(obj.L || {})) if (aliases.has(v?.t)) v.t = aliases.get(v.t);
  return obj;
}
let ALIASES = new Map();
function migrateIds(renamed) {
  ALIASES = idAliases(renamed);
  const fixed = remap({ P: { ...progress }, L: log }, ALIASES);
  progress = fixed.P;
}

// ---------- boot ----------
async function main() {
  try {
    const res = await fetch('topics.json', { cache: 'no-cache' });
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    TOPICS = data.topics;
    PHASE_GUIDES = data.phases || [];
    migrateIds(data.renamed || {});
  } catch {
    $('road').innerHTML = '<div class="empty">לא הצלחתי לטעון את topics.json. הרץ <code>python3 scripts/build_topics.py</code>.</div>';
    return;
  }
  bindEvents();
  renderChips();
  showView();
  renderAll();
  $('sync').textContent = 'נשמר בדפדפן הזה';
}

main();
