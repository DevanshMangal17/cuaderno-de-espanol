// Shared helpers: icons, storage and sync, the list of sets, speech, answer checking.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const view = $('#view'), dlg = $('#dlg');
const P = {
  menu: 'M4 7h16M4 12h16M4 17h16', search: 'M11 4a7 7 0 100 14 7 7 0 000-14zM16.500 16.500L21 21', plus: 'M12 5v14M5 12h14', star: 'M12 3l2.700 5.800 6.300.800-4.600 4.300 1.200 6.200L12 17l-5.600 3.100 1.200-6.200L3 9.600l6.300-.800z',
  sound: 'M4 9.500v5h3.500L12 18V6L7.500 9.500zM15.500 9a4 4 0 010 6M18 6.500a8 8 0 010 11', left: 'M19 12H5M11 6l-6 6 6 6', right: 'M5 12h14M13 6l6 6-6 6', play: 'M7 4.500v15l12-7.500z', pause: 'M8 5v14M16 5v14',
  mix: 'M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3', gear: 'M12 9a3 3 0 100 6 3 3 0 000-6zM12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M18.400 5.600l-2.100 2.100M7.700 16.300l-2.100 2.100',
  full: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', x: 'M6 6l12 12M18 6L6 18', check: 'M5 12.500l4.500 4.500L19 7', home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z', pen: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3', bin: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13',
  cards: 'M7 4h12v12H7zM4 8v12h12', learn: 'M12 4a8 8 0 108 8M12 8v4l3 2M16 4.500l4 3', test: 'M6 3h9l4 4v14H6zM9 11h7M9 15h5', ear: 'M4 14v-2a8 8 0 0116 0v2M4 14h3v6H5a1 1 0 01-1-1zM20 14h-3v6h2a1 1 0 001-1z', undo: 'M9 14L4 9l5-5M4 9h10a6 6 0 010 12h-3', bulb: 'M9 18h6M10 21h4M12 3a6 6 0 00-3.500 10.900V15h7v-1.100A6 6 0 0012 3z', copy: 'M9 9h11v11H9zM5 15H4V4h11v1', note: 'M5 3h14v18H5zM9 8h6M9 12h6M9 16h3',
};
const I = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
let toastT; const toast = m => { $('#toast').textContent = m; clearTimeout(toastT); toastT = setTimeout(() => $('#toast').textContent = '', 3200); };

/* ---------- storage: this browser first, then the person's private space in the page's database ---------- */
const LS = 'cuaderno-v1';
const store = Object.assign({ docs: {}, prog: {}, best: {}, opts: {}, last: '' }, (() => { try { return JSON.parse(localStorage.getItem(LS)) || {}; } catch { return {}; } })());
const opt = Object.assign({ front: 'a', ans: 'b', auto: false, rate: 1, accent: 'auto', mc: true, wr: true, tn: 20, ttf: true, tmc: true, tma: false, twr: false, track: false, twice: true, gap: 1 }, store.opts);
let sync = { state: 'wait', col: null, seen: {}, progDirty: false };
const saveLocal = () => { store.opts = opt; try { localStorage.setItem(LS, JSON.stringify(store)); } catch { } };
let pushT; const queue = () => { clearTimeout(pushT); pushT = setTimeout(push, 1200); };
const save = () => { saveLocal(); if (sync.col) queue(); };
let pushing = false;
async function push() {
  if (!sync.col || pushing) return; pushing = true;
  try {
    for (const [id, d] of Object.entries(store.docs)) if (d.at > (sync.seen[id] || 0)) { const at = d.at; await sync.col.doc('d-' + id).set(JSON.parse(JSON.stringify(d))); sync.seen[id] = at; }
    if (sync.progDirty) { sync.progDirty = false; try { await sync.col.doc('progress').set(JSON.parse(JSON.stringify({ p: store.prog, best: store.best }))); } catch (e) { sync.progDirty = true; throw e; } }
    setSync('on');
  } catch (e) { setSync('fail'); if (e?.code === 'resource_exhausted' || e?.code === 'unavailable') setTimeout(queue, 15000); }
  pushing = false;
  if (sync.state === 'on' && (sync.progDirty || Object.entries(store.docs).some(([i, d]) => d.at > (sync.seen[i] || 0)))) queue();
}
const SYNC = { wait: 'Connecting to your account…', on: 'Saved to your account, so it follows you to other devices.', local: 'Saved in this browser. Clearing your browsing data will remove it.', fail: 'Saved in this browser. It could not reach your account just now.' };
function setSync(s) { sync.state = s; const e = $('#sync'); if (e) e.textContent = SYNC[s]; }
const betterBest = (k, a, b) => k.startsWith('match:') ? a < b : a > b;
async function connect() {
  const slow = setTimeout(() => sync.state === 'wait' && setSync('local'), 10000);
  try {
    if (!window.claude?.use) return setSync('local');
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); const id = await user?.id?.();
    if (!db || !id) return setSync('local');
    const col = db.collection('data/users/' + id);
    col.onSnapshot(s => {
      let changed = false;
      for (const d of s.docs) {
        const v = d.data(); if (!v) continue;
        if (d.id === 'progress') {
          for (const k in v.p || {}) { const m = store.prog[k], r = v.p[k]; if (!m || r[2] > m[2]) { store.prog[k] = [...r]; changed = true; } }
          for (const k in v.best || {}) if (store.best[k] == null || betterBest(k, v.best[k], store.best[k])) { store.best[k] = v.best[k]; changed = true; }
          if (!s.metadata.fromCache && !sync.col) sync.progDirty = Object.keys(store.prog).some(k => !v.p?.[k] || v.p[k][2] < store.prog[k][2]);
        } else if (d.id.startsWith('d-')) {
          const id = d.id.slice(2); if (!s.metadata.fromCache && !d.metadata.hasPendingWrites) sync.seen[id] = Math.max(sync.seen[id] || 0, v.at);
          if (!store.docs[id] || v.at > store.docs[id].at) { store.docs[id] = JSON.parse(JSON.stringify(v)); changed = true; }
        }
      }
      if (!s.metadata.fromCache && !sync.col) { clearTimeout(slow); if (!s.docs.some(d => d.id === 'progress')) sync.progDirty = Object.keys(store.prog).length > 0; sync.col = col; setSync('on'); push(); }
      if (changed) { saveLocal(); build(); if (quiet()) route(); }
    }, () => { clearTimeout(slow); sync.col = null; setSync('local'); });
  } catch { setSync('local'); }
}
// A background update may only redraw plain pages, never a game, an editor or an open search.
const quiet = () => !document.body.classList.contains('study') && !/^#(edit|note)-/.test(location.hash) && !dlg.open && !$('#q').value && !fcBusy && !lessonBusy;
let fcBusy = false;
const now = () => Date.now();
const lvl = k => store.prog[k]?.[0] || 0, starred = k => !!store.prog[k]?.[1];
const setProg = (k, l, s) => { store.prog[k] = [l ?? lvl(k), s ?? (starred(k) ? 1 : 0), now()]; sync.progDirty = true; save(); };
const best = (k, v) => { if (store.best[k] == null || betterBest(k, v, store.best[k])) { store.best[k] = v; sync.progDirty = true; save(); return true; } return false; };
const putDoc = (id, d) => { store.docs[id] = { ...d, at: now() }; save(); build(); };
const dropDoc = id => putDoc(id, { type: store.docs[id].type, del: true });

/* ---------- sets ---------- */
let SETS = {}, CARD = {};
const LANG = { es: 'Spanish', en: 'English', hi: 'Hindi', fr: 'French', pt: 'Portuguese', de: 'German', it: 'Italian' };
const own = t => Object.entries(store.docs).filter(([, d]) => !d.del && d.type === t).map(([id, d]) => ({ id, ...d }));
function build() {
  SETS = {}; CARD = {};
  for (const id in RAW) {
    const [title, en, txt, bl = 'en'] = RAW[id];
    SETS[id] = { id, title, en, cards: txt.trim().split('\n').map((l, i) => { const [a, b, e = '', n = ''] = l.split('|').map(s => s.trim()); return { k: id + ':' + i, a, b, e, n, al: 'es', bl, set: id }; }) };
    const x = store.docs['x-' + id];
    if (x && !x.del) SETS[id].cards.push(...x.cards.map(c => ({ k: 'x-' + id + ':' + c.i, a: c.a, b: c.b, e: c.e || '', n: '', al: 'es', bl, set: id, mine: true })));
  }
  for (const d of own('set')) SETS[d.id] = { id: d.id, title: d.title, en: d.sub || '', unit: d.unit, mine: true, cards: d.cards.map(c => ({ k: d.id + ':' + c.i, a: c.a, b: c.b, e: c.e || '', n: '', al: d.la, bl: d.lb, set: d.id, mine: true })) };
  for (const s of Object.values(SETS)) for (const c of s.cards) CARD[c.k] = c;
}
const unitSets = n => [...(UNITS[n - 1]?.sets || []).map(i => SETS[i]), ...Object.values(SETS).filter(s => s.mine && s.unit === n)];
const allCards = () => Object.values(SETS).flatMap(s => s.cards);
function getSet(id) {
  if (id === 'starred') return { id, title: 'Starred words', en: 'Everything you starred', cards: allCards().filter(c => starred(c.k)), mix: true };
  if (id === 'all') return { id, title: 'The whole course', en: 'Every card in every unit', cards: allCards(), mix: true };
  if (id === 'course') return { id, title: 'All roadmap words', en: 'Every word set in the roadmap', cards: [...new Set(STEPS.flatMap(s => s.words))].flatMap(w => SETS[w].cards), mix: true };
  if (id === 'lectures') return { id, title: 'All lecture words', en: 'Every word set from the lecture PDFs', cards: Object.values(SETS).filter(s => s.id.startsWith('l-')).flatMap(s => s.cards), mix: true };
  const st = /^step-(\d+)$/.exec(id); if (st && STEPS[st[1] - 1]) return { id, title: `Step ${st[1]}: ${STEPS[st[1] - 1].t}`, en: 'Words for this step', cards: STEPS[st[1] - 1].words.flatMap(w => SETS[w].cards), mix: true };
  const m = /^unit-(\d)$/.exec(id); if (m && UNITS[m[1] - 1]) return { id, title: `Unit ${m[1]}: ${UNITS[m[1] - 1].name}`, en: 'All sets in this unit', cards: unitSets(+m[1]).flatMap(s => s.cards), mix: true };
  return SETS[id];
}
const sideName = (c, s) => c.al === c.bl ? (s === 'a' ? 'Question' : 'Answer') : LANG[s === 'a' ? c.al : c.bl] || (s === 'a' ? 'Front' : 'Back');
const langOf = (c, s) => s === 'a' ? c.al : c.bl;
const mastered = cs => cs.filter(c => lvl(c.k) === 3).length;
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

/* ---------- speech ---------- */
let voices = [], tts = null, speakN = 0;
const synth = window.speechSynthesis;
const loadVoices = () => { try { voices = synth?.getVoices() || []; } catch { } }; loadVoices(); try { synth?.addEventListener('voiceschanged', loadVoices); } catch { }
function pickVoice(lang) {
  let v = voices.filter(v => v.lang.toLowerCase().startsWith(lang)); if (!v.length) return null;
  if (lang === 'es' && opt.accent !== 'auto') { const w = v.filter(x => opt.accent === 'es' ? /es[-_]ES/i.test(x.lang) : !/es[-_]ES/i.test(x.lang)); if (w.length) v = w; }
  return v.find(x => /natural|google/i.test(x.name)) || v[0];
}
function speakable(t, lang) {
  t = t.replace(/\([^)]*\)/g, ' ').replace(/_+/g, '…').replace(/\p{Extended_Pictographic}/gu, '');
  if (lang === 'es') t = t.replace(/(\p{L}+)o\/a\b/gu, '$1o, $1a').replace(/(\p{L}+)\/a\b/gu, '$1, $1a');
  return t.replace(/\s*\/\s*/g, lang === 'en' ? ' or ' : ', ').replace(/\s+/g, ' ').trim();
}
const hush = () => { speakN++; try { synth?.cancel(); } catch { } try { tts?.stop(); } catch { } };
function say(text, lang, rate = 1) {
  hush(); const me = speakN, t = speakable(text, lang), v = pickVoice(lang), r = rate * opt.rate;
  if (!t) return Promise.resolve();
  if (!v && tts) return tts.speak(t.slice(0, 1900), { language: lang, rate: Math.min(1.5, Math.max(.7, r)) }).catch(() => { });
  if (!synth) { toast('This browser has no speech voice'); return Promise.resolve(); }
  return new Promise(res => {
    const u = new SpeechSynthesisUtterance(t); u.lang = v?.lang || (lang === 'es' ? 'es-ES' : lang); if (v) u.voice = v; u.rate = r;
    const end = () => { clearTimeout(g); res(); }, g = setTimeout(end, 2500 + t.length * 130 / r); u.onend = u.onerror = end;
    if (me === speakN) try { synth.speak(u); } catch { end(); }
  });
}
const saySide = (c, s) => say(s === 'a' ? c.a : c.b, langOf(c, s));

/* ---------- checking typed answers ---------- */
const flat = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const tidy = s => s.toLowerCase().replace(/\([^)]*\)/g, ' ').replace(/\p{Extended_Pictographic}|\uFE0F/gu, '').replace(/[^\p{L}\p{N}\s/,]/gu, m => m === "'" || m === '’' ? '' : ' ').replace(/\s+/g, ' ').trim();
const bare = s => tidy(s).replace(/[/,]/g, ' ').replace(/\s+/g, ' ').trim().replace(/^(el|la|los|las|un|una|unos|unas|the|a|an|to) (?=.)/, '');
function parts(s) {
  const out = []; let prev = '';
  for (let p of tidy(s).split(/[/,]/).map(x => x.trim()).filter(Boolean)) {
    if (p === 'a' && prev) p = /[oe]$/.test(prev) ? prev.slice(0, -1) + 'a' : prev + 'a'; else prev = p;
    out.push(p);
  }
  return [...new Set(out.map(bare).filter(Boolean))];
}
// 2 = right, 1 = right apart from accents, 0 = wrong
function check(input, answer, prompt) {
  const mine = bare(input); if (!mine) return 0;
  const want = parts(answer), whole = bare(answer), comma = s => new Set(tidy(s).split(',').map(bare).filter(Boolean)).size;
  const ok = f => {
    if (f(mine) === f(whole)) return true;
    if (comma(answer) > 1 && comma(answer) === comma(prompt)) { const got = parts(input).map(f).sort().join('|'); return got === want.map(f).sort().join('|'); }
    const m = parts(input).map(f), w = want.map(f); return m.length > 0 && m.every(x => w.includes(x));
  };
  return ok(x => x) ? 2 : ok(flat) ? 1 : 0;
}
