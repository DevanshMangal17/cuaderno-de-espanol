// Pages: home, unit, set, starred, my content, editors, search.
let onKey = null, cleanup = [];
const COL = ['#ffb81c', '#3fc1c9', '#ff7ab8', '#ff8a3c', '#b9e06a', '#ffb81c', '#8fd3f4'];
// What is cut out of the middle of each unit's paper banner
const CUT = [
  '<path d="M34 46h52a8 8 0 018 8v24a8 8 0 01-8 8H62L48 98V86H34a8 8 0 01-8-8V54a8 8 0 018-8z"/>',
  '<path d="M96 52c5 5 2 9-2 13L80 78l6 22-6 5-13-19-12 11 1 9-5 4-6-13-13-6 4-5 9 1 11-12-19-13 5-6 22 6 13-14c5-4 13-5 19 4z"/>',
  '<path d="M38 42h4v17h5V42h4v17h5V42h4v22c0 6-3 9-7 10v28h-8V74c-4-1-7-4-7-10zM74 42c10 4 12 20 9 34h-3v26h-8z"/>',
  '<path fill-rule="evenodd" d="M44 48a22 22 0 1021 28h11v10h11V76h11V64H65a22 22 0 00-21-16zm0 13a9 9 0 110 18 9 9 0 010-18z"/>',
  '<path d="M60 102C20 78 26 46 44 46c9 0 14 6 16 12 2-6 7-12 16-12 18 0 24 32-16 56z"/>',
  '<path d="M46 44l-24 14 8 16 9-4v32h42V70l9 4 8-16-24-14c-4 9-24 9-28 0z"/>',
  '<path d="M60 56a18 18 0 100 36 18 18 0 000-36zM57 40h6v12h-6zM57 96h6v12h-6zM26 71h12v6H26zM82 71h12v6H82zM34 52l4-4 9 9-4 4zM86 52l-4-4-9 9 4 4zM34 96l4 4 9-9-4-4zM86 96l-4 4-9-9 4-4z"/>'];
const flagSvg = (i) => {
  const dots = [14, 34, 86, 106].map(x => `<path d="M${x} 10l5 7-5 7-5-7z"/>`).join('');
  const low = [18, 32, 46, 60, 74, 88, 102].map((x, j) => j % 2 ? `<circle cx="${x}" cy="184" r="4.500"/>` : `<path d="M${x} 176l5 8-5 8-5-8z"/>`).join('');
  return `<svg viewBox="0 0 120 210" aria-hidden="true"><mask id="m${i}"><path fill="#fff" d="M4 0h112v196${[...Array(7)].map((_, j) => `a8 8 0 01-16 0`).join('')}z"/><g fill="#000">${CUT[i].replace(/<path/g, '<path transform="translate(0 -4)"')}${dots}${low}</g></mask><rect width="120" height="210" fill="${COL[i]}" mask="url(#m${i})"/></svg>`;
};
function sidebar(cur) {
  const a = (h, icon, t, en) => `<a href="#${h}" ${cur === h ? 'aria-current="page"' : ''}>${icon}<span>${esc(t)}${en ? `<small>${esc(en)}</small>` : ''}</span></a>`;
  $('#side').innerHTML = a('home', I('home'), 'Home') + `<a href="#roadmap" ${cur === 'roadmap' ? 'aria-current="page"' : ''}>${I('road')}Roadmap<span class="cnt">${doneCount()}/${STEPS.length}</span></a>` + a('plan', I('test'), 'Course plan') + a('lectures', I('book'), 'Lectures') + a('exam', I('check'), 'Exam practice') + a('memories', I('camera'), 'Class memories') + a('starred', I('star'), 'Starred words') + a('mine', I('pen'), 'My content') + '<hr>' +
    UNITS.map((u, i) => a('unit-' + u.n, `<b style="background:${COL[i]}">${u.n}</b>`, u.name, u.en)).join('') + '<hr>' + a('all', I('cards'), 'The whole course') + `<a href="#home" data-sound>${I('sound')}Sound settings</a>`;
}
const setTile = s => { const m = mastered(s.cards), n = s.cards.length; return `<a class="set ${s.mine ? 'own' : ''}" href="#set-${s.id}"><span class="n">${n}</span><h3>${esc(s.title)}</h3><span class="soft small">${esc(s.en || (s.mine ? 'Your set' : ''))}${m ? `, ${m} mastered` : ''}</span><span class="bar"><i style="width:${n ? m / n * 100 : 0}%"></i></span></a>`; };
const noteCard = n => `<article class="ncard"><div class="row sp"><h3>${esc(n.title)}</h3><span class="row"><button class="ic" data-readnote="${n.id}" aria-label="Read this note aloud in Spanish">${I('sound')}</button><a class="ic" href="#note-${n.id}" aria-label="Edit note">${I('pen')}</a></span></div><div class="note">${esc(n.text)}</div></article>`;

function vHome() {
  const all = allCards(), nx = nextStep(), dc = doneCount(), m = mastered(all), g = all.filter(c => [1, 2].includes(lvl(c.k))).length, last = getSet(store.last);
  const drop = [0, 16, 27, 31, 27, 16, 0];
  view.innerHTML = `<section class="hero"><div class="bunt">${UNITS.map((u, i) => `<a class="flag" href="#unit-${u.n}" style="margin-top:${drop[i]}px" aria-label="Unit ${u.n}: ${esc(u.name)}">${flagSvg(i)}<strong>${u.n}</strong><span>${esc(u.name.replace('/', '/\u200b'))}</span></a>`).join('')}</div>
  <div class="in"><h1>Cuaderno de español</h1><p>A complete beginner Spanish course in one place. Pick a banner for a unit, or follow the roadmap step by step.</p>
  <div class="meter" role="img" aria-label="${m} of ${all.length} cards mastered"><i style="width:${m / all.length * 100}%"></i><i style="width:${g / all.length * 100}%"></i></div>
  <p class="small">${m} of ${all.length} cards mastered${g ? `, ${g} in progress` : ''}</p>
  <div class="row"><a class="b p" href="#${nx ? 'step-' + nx.n : 'roadmap'}">${nx ? `Roadmap step ${nx.n}: ${esc(nx.t)}` : 'Roadmap finished'}</a>${last && last.cards.length ? `<a class="b" href="#${last.mix ? last.id : 'set-' + last.id}">Back to ${esc(last.title)}</a>` : ''}</div></div></section>
  <div class="wrap"><section class="next"><div><h2>Beginner roadmap</h2><p>${STEPS.length} steps in the order of the course plan, each one using the last. ${dc} finished.</p><div class="meter"><i style="width:${dc / STEPS.length * 100}%"></i></div></div><a class="b" href="#roadmap">Open the roadmap</a></section>${UNITS.map(u => { const s = unitSets(u.n); return `<section class="unit"><div class="row sp"><h2><a href="#unit-${u.n}">Unit ${u.n}: ${esc(u.name)}</a><span class="uen">${esc(u.en)}</span></h2>${s.length ? `<a class="b g" href="#unit-${u.n}">Open unit</a>` : ''}</div>${s.length ? `<div class="sets">${s.map(setTile).join('')}</div>` : emptyUnit(u.n)}</section>`; }).join('')}
  <footer>Word lists come from shared Quizlet sets and 10 lecture PDFs. Topics with no PDF were written for this site and say so. This site isn't connected to Quizlet. Spelling fixes are noted under the cards they affect.</footer></div>`;
}
const emptyUnit = n => `<div class="empty"><h3>No sets here yet</h3><p>Unit ${n} has no words of its own yet. Add your own words or notes here.</p>${n === 7 ? `<p>In the meantime, <a href="#set-p-cuerpo">parts of the body</a>, <a href="#set-p-emoc">emotions</a> and <a href="#set-estaciones">the seasons</a> fit this unit well.</p>` : ''}<div class="row"><button class="b p" data-newset="${n}">${I('plus')}Add a set</button><button class="b g" data-newnote="${n}">${I('note')}Add a note</button></div></div>`;
function vUnit(n) {
  const u = UNITS[n - 1], s = unitSets(n), id = 'unit-' + n, cs = getSet(id).cards, notes = own('note').filter(x => x.unit === n);
  view.innerHTML = `<div class="wrap"><div><p class="crumb soft"><a href="#home">Home</a></p><h1>Unit ${n}: ${esc(u.name)}</h1><p class="goal">${esc(u.en)}</p>${cs.length ? `<p class="soft">${plural(s.length, 'set')}, ${plural(cs.length, 'card')}, ${mastered(cs)} mastered</p>` : ''}</div>
  ${cs.length ? `<section class="unit"><h2>Study the whole unit</h2>${modeRow(id)}</section><section class="unit"><h2>Sets</h2><div class="sets">${s.map(setTile).join('')}</div></section>${gameRow(id)}` : emptyUnit(n)}
  <section class="unit"><div class="row sp"><h2>Your notes for this unit</h2>${cs.length ? `<span class="row"><button class="b g" data-newset="${n}">${I('plus')}Add a set</button><button class="b g" data-newnote="${n}">${I('note')}Add a note</button></span>` : ''}</div>${notes.map(noteCard).join('') || '<p class="soft">Nothing written yet. Notes are a good home for grammar rules, class reminders or a reading passage.</p>'}</section>${memStrip('unit-' + n)}</div>`;
}
const MODES = { flashcards: ['Flashcards', 'cards'], learn: ['Learn', 'learn'], test: ['Test', 'test'], listen: ['Listen', 'ear'], match: ['Match', 'x'], blocks: ['Azulejos', 'x'], gems: ['Gems', 'x'], pinata: ['Piñata', 'x'] };
const modeRow = id => `<div class="modes">${['flashcards', 'learn', 'test', 'listen'].map(m => `<a class="mode" href="#${m}-${id}">${I(MODES[m][1])}${MODES[m][0]}</a>`).join('')}</div>`;
const GAMES = [
  ['match', 'Pair every word against the clock', `<rect width="240" height="120" fill="#ffb81c"/><g stroke="#2b0f2e" stroke-width="3"><rect x="34" y="22" width="62" height="78" rx="9" fill="#fff" transform="rotate(-10 65 60)"/><rect x="92" y="18" width="62" height="78" rx="9" fill="#00797d" transform="rotate(5 122 57)"/><rect x="150" y="26" width="62" height="78" rx="9" fill="#d1006c" transform="rotate(14 180 64)"/></g><path d="M48 56h34M52 70h26" stroke="#2b0f2e" stroke-width="5" stroke-linecap="round" transform="rotate(-10 65 60)"/><path d="M108 58l10 11 20-23" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`],
  ['blocks', 'Earn tiles with answers, then fill lines', `<rect width="240" height="120" fill="#00797d"/>${[...Array(18)].map((_, i) => { const x = 30 + (i % 6) * 31, y = 14 + (i / 6 | 0) * 31; return [4, 5, 9, 13].includes(i) ? `<rect x="${x}" y="${y}" width="28" height="28" rx="4" fill="#ffffff33"/>` : `<g transform="translate(${x} ${y})"><rect width="28" height="28" rx="4" fill="${i % 3 ? '#fff' : '#ffb81c'}"/><path d="M14 3l4 7 7 4-7 4-4 7-4-7-7-4 7-4z" fill="${i % 2 ? '#1f56b5' : '#d1006c'}"/></g>`; }).join('')}`],
  ['gems', 'Clear matching groups, answer to keep going', `<rect width="240" height="120" fill="#5b1466"/><g transform="translate(18 14)">${[...Array(15)].map((_, i) => `<g transform="translate(${(i % 5) * 42} ${(i / 5 | 0) * 32}) scale(.8)">${'GEM' + [0, 1, 1, 2, 3, 0, 0, 1, 3, 3, 2, 0, 1, 2, 3][i]}</g>`).join('')}</g>`],
  ['pinata', 'Pop the right answer before time runs out', `<defs><linearGradient id="pg" x2="0" y2="1"><stop stop-color="#5b1466"/><stop offset="1" stop-color="#ff5c8a"/></linearGradient></defs><rect width="240" height="120" fill="url(#pg)"/><path d="M120 0v22" stroke="#fff" stroke-width="2"/><g transform="translate(70 12) scale(1)">PINATA</g><g transform="translate(6 40) scale(.55)">PINATA</g><g transform="translate(180 34) scale(.55)">PINATA</g>`]];
const GEMS = ['<path d="M18 2l15 14-15 18L3 16z" fill="#ff5ca8"/><path d="M18 2l7 14-7 18-7-18z" fill="#ff9bcb"/>', '<circle cx="18" cy="18" r="15" fill="#ffb81c"/><circle cx="14" cy="13" r="6" fill="#ffdc85"/>', '<rect x="4" y="4" width="28" height="28" rx="6" fill="#35c4c6"/><rect x="10" y="10" width="16" height="16" rx="3" fill="#a5ecec"/>', '<path d="M18 3l15 28H3z" fill="#b9e06a"/><path d="M18 12l7 14H11z" fill="#e2f6b8"/>'];
const PINATA = `<svg viewBox="0 0 100 100"><path d="M50 2l9 26 24-14-10 26 25 10-25 10 10 26-24-14-9 26-9-26-24 14 10-26L2 50l25-10-10-26 24 14z" fill="#ffb81c"/><path d="M50 2l9 26H41zM98 50L73 60V40zM50 98l-9-26h18zM2 50l25-10v20z" fill="#3fc1c9"/><circle cx="50" cy="50" r="23" fill="#fff"/><circle cx="50" cy="50" r="16" fill="#d1006c"/><circle cx="50" cy="50" r="8" fill="#ffb81c"/></svg>`;
const gameRow = id => `<section class="unit"><h2>Games</h2><div class="games">${GAMES.map(([m, d, art]) => `<a class="game" href="#${m}-${id}"><svg viewBox="0 0 240 120" aria-hidden="true">${art.replace(/GEM(\d)/g, (_, i) => GEMS[i]).replace(/PINATA/g, PINATA.replace('<svg viewBox="0 0 100 100">', '').replace('</svg>', ''))}</svg><div><h3>${MODES[m][0]}</h3><p>${d}</p></div></a>`).join('')}</div></section>`;

/* term list, shared by set, starred, whole course and search */
let list = { hide: '', filter: 'all', sort: 'orig' };
const starBtn = c => `<button class="ic star ${starred(c.k) ? 'on' : ''}" data-star="${c.k}" aria-pressed="${starred(c.k)}" aria-label="Star ${esc(c.a)}">${I('star')}</button>`;
const sayBtn = (c, s = 'a') => `<button class="ic" data-say="${c.k}" data-side="${s}" aria-label="Hear ${esc(s === 'a' ? c.a : c.b)}">${I('sound')}</button>`;
const LV = ['Not studied', 'Still learning', 'Nearly there', 'Mastered'];
const termRow = (c, where) => `<div class="term"><div class="a" lang="${c.al}"><i class="lv lv${lvl(c.k)}" title="${LV[lvl(c.k)]}"></i><span class="${list.hide === 'a' ? 'veil' : ''}">${esc(c.a)}</span>${c.mine ? '<span class="tag">Yours</span>' : ''}</div><div class="bb" lang="${c.bl}"><span class="${list.hide === 'b' ? 'veil' : ''}">${c.e ? `<span class="e" aria-hidden="true">${esc(c.e)}</span>` : ''}${esc(c.b)}</span>${where ? `<br><a class="small soft" href="#set-${c.set}">${esc(SETS[c.set]?.title || '')}</a>` : ''}</div><div class="bt row" style="gap:0;flex-wrap:nowrap">${starBtn(c)}${sayBtn(c)}</div>${c.n ? `<div class="note">${c.n.startsWith('was:') ? 'Spelling fixed. The original says: ' + esc(c.n.slice(4).trim()) : esc(c.n.replace(/^tip:\s*/, ''))}</div>` : ''}</div>`;
function termList(cards, where) {
  const f = { all: () => 1, star: c => starred(c.k), new: c => !lvl(c.k), learn: c => [1, 2].includes(lvl(c.k)), done: c => lvl(c.k) === 3 };
  const n = k => cards.filter(f[k]).length; let l = cards.filter(f[list.filter]);
  if (list.sort === 'az') l = [...l].sort((x, y) => bare(x.a).localeCompare(bare(y.a), 'es')); if (list.sort === 'lv') l = [...l].sort((x, y) => lvl(x.k) - lvl(y.k));
  const b = (k, v, t) => `<button data-list="${k}:${v}" aria-pressed="${list[k] === v}">${t}</button>`, c = cards[0];
  return `<div class="row sp"><div class="seg">${b('filter', 'all', `All ${n('all')}`)}${b('filter', 'star', `Starred ${n('star')}`)}${b('filter', 'new', `Not studied ${n('new')}`)}${b('filter', 'learn', `Learning ${n('learn')}`)}${b('filter', 'done', `Mastered ${n('done')}`)}</div>
  <label class="row small">Order <select id="lsort"><option value="orig">Original</option><option value="az" ${list.sort === 'az' ? 'selected' : ''}>A to Z</option><option value="lv" ${list.sort === 'lv' ? 'selected' : ''}>Least known first</option></select></label></div>
  <div class="row sp"><div class="seg">${b('hide', '', 'Show both')}${b('hide', 'a', `Hide ${c ? sideName(c, 'a') : 'Spanish'}`)}${b('hide', 'b', `Hide ${c ? sideName(c, 'b') : 'English'}`)}</div>${list.hide ? '<span class="small soft">Tap a blurred word to reveal it</span>' : ''}</div>
  <div class="terms">${l.map(c => termRow(c, where)).join('') || '<p class="soft">No cards match this filter.</p>'}</div>`;
}
function vSet(id) {
  const s = getSet(id); if (!s) { view.innerHTML = `<div class="wrap"><h1>That set isn't here</h1><p>It may have been deleted. <a href="#home">Go to all units</a></p></div>`; return; }
  const units = s.mix ? [] : UNITS.filter(u => u.sets.includes(id) || s.unit === u.n);
  if (!s.mix || s.id === 'all') { store.last = id; saveLocal(); }
  view.innerHTML = `<div class="wrap"><div class="row sp"><div><p class="crumb soft"><a href="#home">Home</a>${units.map(u => ` / <a href="#unit-${u.n}">Unit ${u.n}</a>`).join('')}${stepOf(id) ? ` / <a href="#step-${stepOf(id).n}">Roadmap step ${stepOf(id).n}</a>` : ''}</p><h1>${esc(s.title)}</h1><p class="soft">${esc(s.en)}${s.en ? ', ' : ''}${plural(s.cards.length, 'card')}</p></div>
  ${s.mix ? '' : s.mine ? `<span class="row"><a class="b g" href="#edit-${id}">${I('pen')}Edit set</a></span>` : `<span class="row"><a class="b g" href="#edit-x-${id}">${I('plus')}Add your cards</a><button class="b g" data-copy="${id}">${I('copy')}Copy to edit</button></span>`}</div>
  ${s.cards.length ? `${modeRow(id)}<div id="fc"></div>${gameRow(id)}<section class="unit"><h2>Words in this set</h2><div id="terms" class="unit"></div></section>` : `<div class="empty"><h3>${id === 'starred' ? 'No starred words yet' : 'This set has no cards yet'}</h3><p>${id === 'starred' ? 'Tap the star beside any word and it will collect here, ready to study as one set.' : 'Add a few words to start studying.'}</p></div>`}</div>`;
  if (s.cards.length) { mountCards($('#fc'), s, false); drawTerms = () => $('#terms').innerHTML = termList(getSet(id)?.cards || [], s.mix); drawTerms(); }
}
let drawTerms = () => { };

function vMine() {
  const s = own('set'), n = own('note'), x = own('extra').filter(e => e.cards.length);
  view.innerHTML = `<div class="wrap"><div class="row sp"><div><h1>My content</h1><p class="soft small" id="sync">${SYNC[sync.state]}</p></div><span class="row"><button class="b p" data-newset="">${I('plus')}New set</button><button class="b g" data-newnote="">${I('note')}New note</button></span></div>
  <section class="unit"><h2>Your sets</h2>${s.length ? `<div class="sets">${s.map(d => setTile(SETS[d.id])).join('')}</div>` : `<div class="empty"><h3>Make your first set</h3><p>Type cards one by one, or paste a whole list from Excel, Word or your notes. Your set gets every study mode and game.</p><button class="b p" data-newset="">${I('plus')}New set</button></div>`}</section>
  ${x.length ? `<section class="unit"><h2>Cards you added to other sets</h2><div class="sets">${x.map(e => { const b = SETS[e.id.slice(2)]; return b ? `<a class="set own" href="#edit-${e.id}"><span class="n">${e.cards.length}</span><h3>${esc(b.title)}</h3><span class="soft small">Edit your added cards</span></a>` : ''; }).join('')}</div></section>` : ''}
  <section class="unit"><h2>Your notes</h2>${n.map(noteCard).join('') || '<p class="soft">Notes hold anything that isn\'t a flashcard: grammar rules, class reminders, a passage to read. Attach one to a unit and it shows on that unit\'s page.</p>'}</section></div>`;
}

/* ---------- editors ---------- */
let newUnit = '';
const DR = 'cuaderno-draft', draft = v => { try { if (v === undefined) return JSON.parse(localStorage.getItem(DR)); v ? localStorage.setItem(DR, JSON.stringify(v)) : localStorage.removeItem(DR); } catch { } };
const unitPick = u => `<label class="f">Show in<select id="eunit"><option value="">My content only</option>${UNITS.map(x => `<option value="${x.n}" ${x.n === u ? 'selected' : ''}>Unit ${x.n}: ${esc(x.name)}</option>`).join('')}</select></label>`;
function vEdit(id) {
  const isX = id.startsWith('x-'), base = isX ? SETS[id.slice(2)] : null, saved = store.docs[id];
  if (isX && !base || !isX && id !== 'new' && (!saved || saved.del)) return vSet('?');
  const blank = () => ({ i: uid(), a: '', b: '', e: '' });
  let d = draft(); if (d?.for !== id) d = null;
  d = d || { for: id, title: saved?.title || '', sub: saved?.sub || '', unit: saved?.unit ?? (id === 'new' ? +newUnit || '' : ''), la: saved?.la || 'es', lb: saved?.lb || 'en', cards: saved && !saved.del ? saved.cards.map(c => ({ ...c })) : [] };
  while (d.cards.length < (saved && !saved.del ? 1 : 4)) d.cards.push(blank());
  const langs = v => Object.entries(LANG).map(([k, n]) => `<option value="${k}" ${k === v ? 'selected' : ''}>${n}</option>`).join('');
  view.innerHTML = `<div class="wrap"><div><p class="crumb soft"><a href="#${isX ? 'set-' + base.id : 'mine'}">${isX ? esc(base.title) : 'My content'}</a></p><h1>${isX ? 'Add your cards' : id === 'new' ? 'New set' : 'Edit set'}</h1>${isX ? `<p class="soft">These join "${esc(base.title)}" in every study mode. The original cards stay as they are.</p>` : ''}</div>
  ${isX ? '' : `<div class="g2"><label class="f">Title<input type="text" id="etitle" value="${esc(d.title)}" placeholder="Partes del cuerpo" maxlength="120"></label><label class="f">Short description<input type="text" id="esub" value="${esc(d.sub)}" placeholder="Parts of the body" maxlength="160"></label>${unitPick(d.unit)}<div class="g2" style="grid-template-columns:1fr 1fr"><label class="f">Front<select id="ela">${langs(d.la)}</select></label><label class="f">Back<select id="elb">${langs(d.lb)}</select></label></div></div>`}
  <section class="unit"><h2>Cards</h2><div class="ed" id="rows"></div><div class="row"><button class="b g" id="addRow">${I('plus')}Add a card</button><button class="b g" id="pasteBtn">${I('copy')}Paste a list</button></div></section>
  <div class="dock row sp"><span class="row"><button class="b p" id="saveSet">Save ${isX ? 'cards' : 'set'}</button><button class="b g" id="cancelEd">Cancel</button></span>${saved && !saved.del ? `<button class="b g" id="delSet">${I('bin')}${isX ? 'Remove all my cards' : 'Delete set'}</button>` : ''}</div></div>`;
  const rows = $('#rows'), keep = () => draft(d);
  const draw = () => rows.innerHTML = d.cards.map((c, i) => `<div class="er" data-i="${i}"><span class="soft no">${i + 1}</span><input type="text" data-f="a" id="ea${i}" value="${esc(c.a)}" placeholder="Front" aria-label="Front of card ${i + 1}"><input type="text" data-f="b" id="eb${i}" value="${esc(c.b)}" placeholder="Back" aria-label="Back of card ${i + 1}"><input type="text" class="em" data-f="e" id="ee${i}" value="${esc(c.e)}" placeholder="🙂" aria-label="Emoji picture for card ${i + 1}, optional" maxlength="12"><button class="ic" data-rm="${i}" aria-label="Remove card ${i + 1}">${I('bin')}</button></div>`).join('');
  draw();
  rows.oninput = e => { const i = e.target.closest('.er').dataset.i; d.cards[i][e.target.dataset.f] = e.target.value; keep(); };
  rows.onclick = e => { const b = e.target.closest('[data-rm]'); if (b) { d.cards.splice(+b.dataset.rm, 1); if (!d.cards.length) d.cards.push(blank()); keep(); draw(); } };
  const add = () => { d.cards.push(blank()); keep(); draw(); $(`#ea${d.cards.length - 1}`).focus(); };
  rows.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); const i = +e.target.closest('.er').dataset.i; e.target.dataset.f === 'a' ? $('#eb' + i).focus() : i === d.cards.length - 1 ? add() : $('#ea' + (i + 1)).focus(); } };
  $('#addRow').onclick = add;
  if (!isX) [['etitle', 'title'], ['esub', 'sub'], ['ela', 'la'], ['elb', 'lb']].forEach(([q, k]) => $('#' + q).oninput = e => { d[k] = e.target.value; keep(); });
  if (!isX) $('#eunit').oninput = e => { d.unit = +e.target.value || ''; keep(); };
  $('#pasteBtn').onclick = () => {
    dialog(`<h2>Paste a list</h2><p class="small soft">One card per line. Put a tab, comma, equals sign, bar or spaced dash between front and back. Columns copied from Excel work as they are.</p><textarea id="ptxt" rows="9" placeholder="la cabeza - head&#10;el brazo - arm" aria-label="List of cards"></textarea><p id="pn" class="small soft">0 cards found</p><div class="row"><button class="b p" id="pok" disabled>Add cards</button><button class="b g" data-close>Cancel</button></div>`);
    let got = [];
    $('#ptxt').oninput = e => { got = parseList(e.target.value); $('#pn').textContent = plural(got.length, 'card') + ' found' + (got[0] ? `. First: ${got[0].a} = ${got[0].b}` : ''); $('#pok').disabled = !got.length; };
    $('#pok').onclick = () => { d.cards = [...d.cards.filter(c => c.a.trim() || c.b.trim()), ...got]; keep(); draw(); dlg.close(); toast(plural(got.length, 'card') + ' added'); };
    $('#ptxt').focus();
  };
  $('#cancelEd').onclick = () => { draft(null); location.hash = isX ? 'set-' + base.id : id === 'new' ? 'mine' : 'set-' + id; };
  $('#saveSet').onclick = () => {
    const cards = d.cards.map(c => ({ ...c, a: c.a.trim(), b: c.b.trim(), e: c.e.trim() })).filter(c => c.a || c.b), half = cards.findIndex(c => !c.a || !c.b);
    if (half >= 0) return toast(`"${cards[half].a || cards[half].b}" needs both a front and a back`);
    if (!cards.length) return toast('Add at least one card first'); if (cards.length > 1500) return toast('Keep a set to 1,500 cards or fewer');
    if (!isX && !d.title.trim()) { $('#etitle').focus(); return toast('Give your set a title'); }
    const nid = id === 'new' ? 'my-' + uid() : id;
    putDoc(nid, isX ? { type: 'extra', cards } : { type: 'set', title: d.title.trim(), sub: d.sub.trim(), unit: d.unit, la: d.la, lb: d.lb, cards });
    draft(null); toast('Saved'); location.hash = 'set-' + (isX ? base.id : nid);
  };
  const del = $('#delSet'); if (del) del.onclick = () => confirmBox(isX ? 'Remove the cards you added to this set?' : `Delete "${saved.title}"?`, 'This removes it from all your devices and can\'t be undone.', isX ? 'Remove' : 'Delete', () => { dropDoc(id); draft(null); toast('Deleted'); location.hash = isX ? 'set-' + base.id : 'mine'; });
}
function parseList(t) {
  return t.split(/\r?\n/).map(l => l.trim()).filter(Boolean).map(l => {
    const m = l.includes('\t') ? l.split('\t') : l.includes('|') ? l.split('|') : l.includes('=') ? l.split('=') : / [-–—:] /.test(l) ? l.split(/ [-–—:] /) : /[;]/.test(l) ? l.split(';') : l.split(',');
    const a = m.shift().trim(), e = m.length > 1 && /^\p{Extended_Pictographic}/u.test(m[m.length - 1].trim()) ? m.pop().trim() : '', b = m.join(', ').replace(/\s+/g, ' ').trim(); return a && b ? { i: uid(), a, b, e } : null;
  }).filter(Boolean);
}
function vNote(id) {
  const saved = store.docs[id]; if (id !== 'new' && (!saved || saved.del)) return vMine();
  let d = draft(); if (d?.for !== 'n' + id) d = { for: 'n' + id, title: saved?.title || '', text: saved?.text || '', unit: saved?.unit ?? (+newUnit || '') };
  view.innerHTML = `<div class="wrap"><div><p class="crumb soft"><a href="#mine">My content</a></p><h1>${id === 'new' ? 'New note' : 'Edit note'}</h1></div><div class="g2"><label class="f">Title<input type="text" id="etitle" value="${esc(d.title)}" placeholder="Ser or estar?" maxlength="160"></label>${unitPick(d.unit)}</div><label class="f">Note<textarea id="etext" rows="14" maxlength="100000" placeholder="Write or paste anything you want to keep">${esc(d.text)}</textarea></label>
  <div class="dock row sp"><span class="row"><button class="b p" id="saveSet">Save note</button><button class="b g" id="cancelEd">Cancel</button></span>${saved ? `<button class="b g" id="delSet">${I('bin')}Delete note</button>` : ''}</div></div>`;
  view.firstChild.oninput = () => { d.title = $('#etitle').value; d.text = $('#etext').value; d.unit = +$('#eunit').value || ''; draft(d); };
  const back = () => location.hash = d.unit ? 'unit-' + d.unit : 'mine';
  $('#cancelEd').onclick = () => { draft(null); back(); };
  $('#saveSet').onclick = () => { if (!d.title.trim() && !d.text.trim()) return toast('Write something first'); putDoc(id === 'new' ? 'n-' + uid() : id, { type: 'note', title: d.title.trim() || 'Untitled note', text: d.text, unit: d.unit }); draft(null); toast('Saved'); back(); };
  if (saved) $('#delSet').onclick = () => confirmBox(`Delete "${saved.title}"?`, 'This can\'t be undone.', 'Delete', () => { dropDoc(id); draft(null); toast('Deleted'); back(); });
}
function dialog(html) { dlg.innerHTML = `<form onsubmit="return false">${html}</form>`; if (!dlg.open) dlg.showModal(); }
function confirmBox(t, p, yes, fn) { dialog(`<h2>${esc(t)}</h2><p>${esc(p)}</p><div class="row"><button type="button" class="b p" id="yes">${yes}</button><button type="button" class="b g" data-close>Cancel</button></div>`); $('#yes').onclick = () => { dlg.close(); fn(); }; }
function soundDialog() {
  dialog(`<h2>Sound</h2><label class="tog">Spanish accent<select id="oacc"><option value="auto">Best available</option><option value="es">Spain</option><option value="la">Latin America</option></select></label><label class="tog">Speed<select id="orate"><option value="0.7">Slow</option><option value="1">Normal</option><option value="1.2">Fast</option></select></label><div class="row"><button type="button" class="b g" id="otry">${I('sound')}Try it</button><button type="button" class="b p" data-close>Done</button></div>`);
  $('#oacc').value = opt.accent; $('#orate').value = String(opt.rate); $('#oacc').onchange = e => { opt.accent = e.target.value; save(); }; $('#orate').onchange = e => { opt.rate = +e.target.value; save(); }; $('#otry').onclick = () => say('Hola, ¿cómo estás? Me llamo Ana.', 'es');
}
function vSearch(t) {
  const q = flat(t.toLowerCase().trim()), hit = allCards().filter(c => flat((c.a + ' ' + c.b).toLowerCase()).includes(q)), sets = Object.values(SETS).filter(s => flat((s.title + ' ' + s.en).toLowerCase()).includes(q)), notes = own('note').filter(n => flat((n.title + ' ' + n.text).toLowerCase()).includes(q));
  view.innerHTML = `<div class="wrap"><h1>Results for "${esc(t.trim())}"</h1>${(l => l.length ? `<section class="unit"><h2>Roadmap steps</h2><div class="row">${l.map(s => `<a class="chip" href="#step-${s.n}"><b>${s.n}</b>${esc(s.t)}</a>`).join('')}</div></section>` : '')(STEPS.filter(s => flat((s.t + ' ' + s.es + ' ' + s.learn.map(b => b.h).join(' ')).toLowerCase()).includes(q)))}${sets.length ? `<section class="unit"><h2>Sets</h2><div class="sets">${sets.map(setTile).join('')}</div></section>` : ''}${notes.length ? `<section class="unit"><h2>Notes</h2>${notes.map(noteCard).join('')}</section>` : ''}<section class="unit"><h2>${hit.length ? plural(hit.length, 'word') : 'No words found'}</h2>${hit.length ? `<div class="terms">${hit.slice(0, 120).map(c => termRow(c, true)).join('')}</div>${hit.length > 120 ? '<p class="soft">Showing the first 120. Type a little more to narrow it down.</p>' : ''}` : '<p>Try a shorter spelling, or add the word yourself.</p>'}</section></div>`;
}
