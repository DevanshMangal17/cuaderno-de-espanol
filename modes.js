// Study modes: flashcards, learn, test, listen. Questions here are reused by the games.
const every = (f, ms) => { const t = setInterval(f, ms); cleanup.push(() => clearInterval(t)); return t; };
const later = (f, ms) => { const t = setTimeout(f, ms); cleanup.push(() => clearTimeout(t)); return t; };
const typing = e => /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && e.target.type !== 'checkbox';
const other = s => s === 'a' ? 'b' : 'a';
const txt = (c, s) => s === 'a' ? c.a : c.b;
function endScreen(title, big, text, buttons) { return `<div class="done">${big ? `<div class="big">${big}</div>` : ''}<h2>${title}</h2><p>${text}</p><div class="row" style="justify-content:center">${buttons}</div></div>`; }

/* ---------- frame around every full-screen mode ---------- */
function vStudy(mode, id) {
  const s = getSet(id); if (!s || !s.cards.length) return vSet(id);
  document.body.classList.add('study');
  const back = s.mix ? id : 'set-' + id;
  view.innerHTML = `<div class="sbar"><select id="modeSel" aria-label="Study mode">${Object.entries(MODES).map(([m, [n]]) => `<option value="${m}" ${m === mode ? 'selected' : ''}>${n}</option>`).join('')}</select><strong>${esc(s.title)}</strong><span>${modeSwitch()}<button class="ic" id="optBtn" aria-label="Options">${I('gear')}</button><a class="ic" href="#${back}" aria-label="Close">${I('x')}</a></span></div><div class="stage" id="stage"></div>`;
  $('#modeSel').onchange = e => location.hash = e.target.value + '-' + id;
  const st = $('#stage'); $('#optBtn').onclick = soundDialog;
  ({ flashcards: () => mountCards(st, s, true), learn: () => mLearn(st, s), test: () => mTest(st, s), listen: () => mListen(st, s), match: () => gMatch(st, s), blocks: () => gBlocks(st, s), gems: () => gGems(st, s), pinata: () => gPinata(st, s) })[mode]();
}

/* ---------- flashcards ---------- */
function mountCards(el, s, big) {
  let pool = s.cards, order = [], i = 0, flipped = false, know = [], still = [], hist = [], starOnly = false, mixed = false, playing = false, run = 0;
  const reset = (cards) => { order = mixed ? shuffle(cards) : [...cards]; i = 0; flipped = false; know = []; still = []; hist = []; };
  const src = () => starOnly && pool.some(c => starred(c.k)) ? pool.filter(c => starred(c.k)) : pool;
  reset(src());
  const face = (c, sd, cls) => { const t = txt(c, sd); return `<div class="face ${cls}"><div class="row sp"><span class="small soft">${esc(sideName(c, sd))}</span><span class="row" style="gap:0">${sayBtn(c, sd)}${starBtn(c)}</span></div><div class="mid">${sd === 'b' && c.e ? `<div class="pic" aria-hidden="true">${esc(c.e)}</div>` : ''}<div class="w ${t.length > 34 ? 'lng' : ''}" lang="${langOf(c, sd)}">${esc(t)}</div></div><span class="small soft" style="text-align:center">${cls ? '' : 'Tap the card or press space to flip'}</span></div>`; };
  const draw = () => {
    const c = order[i], f = opt.front;
    if (!c) { playing = false; run++; const n = order.length; el.innerHTML = opt.track ? endScreen(still.length ? 'Good round' : 'You knew them all', Math.round(know.length / n * 100) + '%', `${know.length} known, ${still.length} still learning.`, `${still.length ? '<button class="b p" data-f="still">Review the ones still learning</button>' : ''}<button class="b g" data-f="again">Start again</button><a class="b g" href="#test-${s.id}">Take a test</a>`) : endScreen('That was the last card', '', `You went through ${plural(n, 'card')}.`, `<button class="b p" data-f="again">Start again</button><a class="b g" href="#learn-${s.id}">Go to Learn</a>`); return; }
    const fresh = !$('.card', el);
    if (fresh) el.innerHTML = `<div class="fc"><div class="bar"><i></i></div><div class="card" data-f="flip" tabindex="0" role="button" aria-label="Flashcard, press space to flip"><div class="flip now"></div></div><div class="fcnav"></div></div>`;
    const fl = $('.flip', el); fl.classList.add('now'); fl.classList.toggle('on', flipped); fl.innerHTML = face(c, f, '') + face(c, other(f), 'bk'); sides(); void fl.offsetWidth; fl.classList.remove('now');
    $('.bar i', el).style.width = (i + 1) / order.length * 100 + '%';
    $('.fcnav', el).innerHTML = `<label class="row small" style="cursor:pointer"><span class="tog" style="gap:8px"><input type="checkbox" id="trk" ${opt.track ? 'checked' : ''}>Sort cards</span></label>
    <div class="row mids"><button class="ic round ${opt.track ? 'no' : ''}" data-f="prev" aria-label="${opt.track ? 'Still learning' : 'Previous card'}" ${!opt.track && !i ? 'disabled style="opacity:.4"' : ''}>${I(opt.track ? 'x' : 'left')}</button><span class="count">${i + 1} / ${order.length}</span><button class="ic round ${opt.track ? 'yes' : ''}" data-f="next" aria-label="${opt.track ? 'I know this' : 'Next card'}">${I(opt.track ? 'check' : 'right')}</button></div>
    <div class="row" style="gap:0">${opt.track ? `<button class="ic" data-f="undo" aria-label="Undo last sort" ${hist.length ? '' : 'disabled style="opacity:.4"'}>${I('undo')}</button>` : ''}<button class="ic" data-f="play" aria-pressed="${playing}" aria-label="Play cards automatically">${I(playing ? 'pause' : 'play')}</button><button class="ic" data-f="mix" aria-pressed="${mixed}" aria-label="Shuffle">${I('mix')}</button><button class="ic" data-f="opts" aria-label="Flashcard options">${I('gear')}</button>${big ? `<button class="ic" data-f="fs" aria-label="Full screen">${I('full')}</button>` : `<a class="ic" href="#flashcards-${s.id}" aria-label="Open large flashcards">${I('full')}</a>`}</div>`;
    if (opt.auto && fcBusy && !playing) saySide(c, f);
  };
  const sides = () => { const [x, y] = $$('.face', el); if (x) { x.inert = flipped; y.inert = !flipped; } };
  const flip = () => { if (!order[i]) return; flipped = !flipped; $('.flip', el).classList.toggle('on', flipped); sides(); if (opt.auto && !playing) saySide(order[i], flipped ? other(opt.front) : opt.front); };
  const step = d => {
    if (!order[i]) return;
    if (opt.track) { const c = order[i]; hist.push([c.k, store.prog[c.k]]); (d > 0 ? know : still).push(c); setProg(c.k, d > 0 ? Math.min(3, Math.max(2, lvl(c.k) + 1)) : 1); i++; }
    else i = Math.max(0, i + d);
    flipped = false; draw();
  };
  const undo = () => { const h = hist.pop(); if (!h) return; i--; know = know.filter(c => c.k !== h[0]); still = still.filter(c => c.k !== h[0]); setProg(h[0], h[1]?.[0] || 0); flipped = false; draw(); };
  async function play() {
    playing = !playing; const me = ++run; draw(); if (!playing) return hush();
    while (playing && me === run && order[i]) {
      const c = order[i]; flipped = false; $('.flip', el).classList.remove('on'); await saySide(c, opt.front); if (me !== run) return; await wait(700); if (me !== run || !el.isConnected) return;
      flip(); await saySide(c, other(opt.front)); if (me !== run) return; await wait(1100); if (me !== run || !el.isConnected) return;
      if (i === order.length - 1) { playing = false; draw(); return; } i++; flipped = false; draw();
    }
  }
  el.onclick = e => {
    if (e.target.closest('[data-star],[data-say]')) return; const b = e.target.closest('[data-f]'); if (!b) return; fcBusy = true; const f = b.dataset.f;
    if (playing && !['play', 'fs'].includes(f)) { playing = false; run++; hush(); if (f !== 'opts') draw(); }
    ({ flip, prev: () => step(-1), next: () => step(1), undo, play, mix: () => { mixed = !mixed; reset(src()); draw(); }, again: () => { reset(src()); draw(); }, still: () => { reset(still); draw(); }, fs: () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => toast('Full screen isn\'t available here')), opts })[f]();
  };
  el.onchange = e => { if (e.target.id === 'trk') { opt.track = e.target.checked; save(); reset(src()); draw(); } };
  function opts() {
    const c = s.cards[0], n = pool.filter(c => starred(c.k)).length;
    dialog(`<h2>Flashcard options</h2><label class="tog">Front of card<select id="of"><option value="a">${sideName(c, 'a')}</option><option value="b">${sideName(c, 'b')}</option></select></label><label class="tog">Only starred cards (${n})<input type="checkbox" id="os" ${starOnly ? 'checked' : ''} ${n ? '' : 'disabled'}></label><label class="tog">Read each side aloud<input type="checkbox" id="oa" ${opt.auto ? 'checked' : ''}></label><hr><p class="small soft">Keys: space flips, left and right arrows move, S stars, A plays the sound.</p><div class="row"><button type="button" class="b p" data-close>Done</button><button type="button" class="b g" data-sound>Voice and speed</button></div>`);
    $('#of').value = opt.front; $('#of').onchange = e => { opt.front = e.target.value; save(); flipped = false; draw(); }; $('#os').onchange = e => { starOnly = e.target.checked; reset(src()); draw(); }; $('#oa').onchange = e => { opt.auto = e.target.checked; save(); };
  }
  if (big) $('#optBtn').onclick = opts;
  onKey = e => { if (typing(e) || e.ctrlKey || e.metaKey || e.altKey) return; const act = { ' ': flip, ArrowRight: () => step(1), ArrowLeft: () => step(-1), s: () => order[i] && $(`[data-star]`, el).click(), a: () => order[i] && saySide(order[i], flipped ? other(opt.front) : opt.front) }[e.key]; if (act && !(e.key === ' ' && e.target.closest('button,a,input') )) { e.preventDefault(); fcBusy = true; if (playing) { playing = false; run++; hush(); } act(); } };
  cleanup.push(() => { run++; playing = false; });
  draw();
}
const wait = ms => new Promise(r => setTimeout(r, ms));

/* ---------- one question ---------- */
function wrongs(c, side, pool, n = 3) {
  const seen = new Set([bare(txt(c, side))]), p = bare(txt(c, other(side))), out = [], lang = langOf(c, side);
  for (const src of [pool, SETS[c.set]?.cards || [], allCards()]) for (const x of shuffle(src)) { if (out.length >= n) return out; const t = bare(txt(x, side)); if (!t || seen.has(t) || langOf(x, side) !== lang || bare(txt(x, other(side))) === p) continue; seen.add(t); out.push(x); }
  return out;
}
const pickSide = () => opt.ans === 'both' ? (Math.random() < .5 ? 'a' : 'b') : opt.ans;
const promptHtml = (c, side) => { const p = other(side); return `<div class="row sp"><span class="small soft">${esc(sideName(c, p))}</span><span>${starBtn(c)}${sayBtn(c, p)}</span></div><div class="p" lang="${langOf(c, p)}">${p === 'b' && c.e ? `<span aria-hidden="true">${esc(c.e)}</span>` : ''}<span>${esc(txt(c, p))}</span></div>`; };
function askMC(el, c, side, pool, done) {
  const o = shuffle([c, ...wrongs(c, side, pool)]); let over = false, go = null;
  el.innerHTML = `<div class="q">${promptHtml(c, side)}<div class="fb soft" role="status">Choose the ${esc(sideName(c, side))}</div><div class="opts">${o.map((x, i) => `<button class="opt" data-o="${i}" lang="${langOf(c, side)}"><b>${i + 1}</b><span>${esc(txt(x, side))}</span></button>`).join('')}</div><div class="row" style="justify-content:flex-end"><button class="b g" data-dk>Don't know?</button></div></div>`;
  if (opt.auto) saySide(c, other(side));
  const ans = i => {
    if (over) return; over = true; const ok = o[i] === c, bs = $$('.opt', el), fb = $('.fb', el); bs.forEach((b, j) => { b.disabled = true; if (o[j] === c) b.classList.add('ok'); }); if (i >= 0 && !ok) bs[i].classList.add('no');
    fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.textContent = ok ? 'Correct' : i < 0 ? 'Here is the answer. You\'ll see it again.' : 'Not quite. The right answer is marked.';
    if (ok) { later(() => done(true), 750); go = null; } else { const d = $('[data-dk]', el); d.textContent = 'Continue'; d.className = 'b p'; d.focus(); go = () => done(false); }
  };
  el.onclick = e => { const b = e.target.closest('.opt'); if (b) return ans(+b.dataset.o); if (e.target.closest('[data-dk]')) go ? go() : ans(-1); };
  onKey = e => { if (typing(e)) return; const n = +e.key; if (n >= 1 && n <= o.length && !over) { e.preventDefault(); ans(n - 1); } else if (e.key === 'Enter' && go && !e.target.closest('button')) go(); };
}
const accentKeys = id => `<div class="keys" data-for="${id}" aria-label="Spanish letters">${[...'áéíóúñü¿¡'].map(k => `<button type="button" data-ac="${k}" aria-label="Insert ${k}">${k}</button>`).join('')}</div>`;
function askWritten(el, c, side, done) {
  const es = langOf(c, side) === 'es';
  el.innerHTML = `<form class="q">${promptHtml(c, side)}<label class="f"><span class="soft" style="font-weight:700">Type the ${esc(sideName(c, side))}</span><input type="text" id="wa" autocomplete="off" autocapitalize="off" spellcheck="false" lang="${langOf(c, side)}"></label>${es ? accentKeys('wa') : ''}<div class="res" role="status"></div><div class="row sp"><button type="button" class="b g" data-dk>Don't know?</button><button class="b p">Answer</button></div></form>`;
  const inp = $('#wa', el), f = $('form', el); inp.focus({ preventScroll: true }); if (opt.auto) saySide(c, other(side));
  let state = 0, res = false;
  const show = (r, skip) => {
    state = 1; res = r > 0; inp.disabled = true; $('.keys', el)?.remove();
    $('.res', el).innerHTML = `<div class="ans ${res ? 'okb' : 'nob'}"><strong>${res ? r === 1 ? 'Correct, but watch the accents' : 'Correct' : skip ? 'Here is the answer' : 'Not quite'}</strong><br><span style="font-size:20px" lang="${langOf(c, side)}">${esc(txt(c, side))}</span></div>`;
    const [d, g] = $$('.row:last-child .b', f); g.textContent = 'Continue'; g.focus(); if (res || skip) d.remove(); else { d.textContent = 'I was right'; d.onclick = () => done(true); }
    if (r === 2) later(() => state === 1 && (state = 2, done(true)), 900);
  };
  f.onsubmit = e => { e.preventDefault(); if (state === 1) { state = 2; done(res); } else if (!state && inp.value.trim()) show(check(inp.value, txt(c, side), txt(c, other(side)))); };
  el.onclick = e => { if (e.target.closest('[data-dk]') && !state) show(0, true); };
  onKey = null;
}

/* ---------- learn: multiple choice first, then typing, seven at a time ---------- */
function mLearn(el, s) {
  let starOnly = false, round = [], seen = [], right = 0;
  const top = () => opt.mc && opt.wr ? 2 : 1, stage = c => { const l = lvl(c.k); return l === 3 ? top() : opt.mc && opt.wr ? (l === 2 ? 1 : 0) : 0; };
  const pool = () => { const x = s.cards.filter(c => starred(c.k)); return starOnly && x.length ? x : s.cards; };
  el.innerHTML = '<div class="segs"></div><div id="qa"></div>'; const qa = $('#qa', el);
  const bar = () => { const p = pool(), t = p.length * top(), d = p.reduce((a, c) => a + stage(c), 0), n = Math.min(7, Math.max(1, Math.ceil(p.length / 5))); $('.segs', el).innerHTML = `<b class="count" style="min-width:0">${d}</b>${[...Array(n)].map((_, i) => `<i style="--w:${Math.max(0, Math.min(1, d / t * n - i)) * 100}%"></i>`).join('')}<b class="count" style="min-width:0">${t}</b>`; $('.segs', el).style.gridAutoColumns = ''; $('.segs', el).style.gridTemplateColumns = `auto repeat(${n},1fr) auto`; return d === t; };
  const start = () => {
    seen = []; right = 0; const open = pool().filter(c => stage(c) < top());
    if (!open.length) { bar(); qa.innerHTML = endScreen('You\'ve mastered this set', '100%', 'Every card is answered from memory. Take a test to check, or start over.', `<a class="b p" href="#test-${s.id}">Take a test</a><button class="b g" id="over">Learn it again</button>`); onKey = null; qa.onclick = null; $('#over').onclick = () => { pool().forEach(c => setProg(c.k, 0)); start(); }; return; }
    const act = open.filter(c => lvl(c.k)), fresh = open.filter(c => !lvl(c.k)); round = shuffle([...shuffle(act).slice(0, 4), ...fresh, ...shuffle(act).slice(4)].filter((c, i, a) => a.indexOf(c) === i).slice(0, 7)); next();
  };
  const next = () => {
    if (bar()) return start(); const c = round.shift(); if (!c) return summary();
    const side = pickSide(), typed = opt.wr && (!opt.mc || lvl(c.k) === 2);
    const done = ok => { if (!seen.includes(c)) seen.push(c); if (ok) { right++; setProg(c.k, opt.mc && opt.wr ? (typed ? 3 : 2) : 3); } else { setProg(c.k, Math.max(1, lvl(c.k))); round.splice(Math.min(2, round.length), 0, c); } next(); };
    typed ? askWritten(qa, c, side, done) : askMC(qa, c, side, s.cards, done);
  };
  const summary = () => { qa.onclick = null; qa.innerHTML = `<div class="done"><h2>Round finished</h2><p>${plural(seen.length, 'word')} practised. ${mastered(pool())} of ${pool().length} mastered.</p><button class="b p" id="nx">Next round</button></div><div class="terms" style="margin-top:16px">${seen.map(c => termRow(c)).join('')}</div>`; $('#nx').onclick = start; $('#nx').focus(); onKey = null; };
  $('#optBtn').onclick = () => {
    const c = s.cards[0], n = s.cards.filter(c => starred(c.k)).length;
    dialog(`<h2>Learn options</h2><label class="tog">Answer in<select id="oan"><option value="b">${sideName(c, 'b')}</option><option value="a">${sideName(c, 'a')}</option><option value="both">Both</option></select></label><label class="tog">Multiple choice<input type="checkbox" id="omc" ${opt.mc ? 'checked' : ''}></label><label class="tog">Typed answers<input type="checkbox" id="owr" ${opt.wr ? 'checked' : ''}></label><label class="tog">Only starred cards (${n})<input type="checkbox" id="os" ${starOnly ? 'checked' : ''} ${n ? '' : 'disabled'}></label><label class="tog">Read questions aloud<input type="checkbox" id="oa" ${opt.auto ? 'checked' : ''}></label><hr><div class="row"><button type="button" class="b p" id="ok">Apply</button><button type="button" class="b g" id="rs">Reset progress for this set</button></div>`);
    $('#oan').value = opt.ans; $('#ok').onclick = () => { opt.ans = $('#oan').value; opt.mc = $('#omc').checked; opt.wr = $('#owr').checked; if (!opt.mc && !opt.wr) opt.mc = true; starOnly = $('#os').checked; opt.auto = $('#oa').checked; save(); dlg.close(); start(); };
    $('#rs').onclick = () => { s.cards.forEach(c => lvl(c.k) && setProg(c.k, 0)); dlg.close(); start(); };
  };
  start();
}

/* ---------- test ---------- */
function mTest(el, s) {
  const setup = () => {
    onKey = null; el.onclick = el.onchange = null; const c = s.cards[0], max = s.cards.length, n = s.cards.filter(c => starred(c.k)).length;
    el.innerHTML = `<form class="panel"><h2>Set up your test</h2><label class="tog">Questions (up to ${max})<input type="number" id="tn" min="1" max="${max}" value="${Math.min(max, opt.tn)}" style="width:92px"></label><label class="tog">Answer in<select id="ta"><option value="both">Both</option><option value="b">${sideName(c, 'b')}</option><option value="a">${sideName(c, 'a')}</option></select></label><label class="tog">Only starred cards (${n})<input type="checkbox" id="ts" ${n ? '' : 'disabled'}></label><hr>${[['ttf', 'True or false'], ['tmc', 'Multiple choice'], ['tma', 'Matching'], ['twr', 'Written']].map(([k, t]) => `<label class="tog">${t}<input type="checkbox" id="${k}" ${opt[k] ? 'checked' : ''}></label>`).join('')}<button class="b p">Start test</button></form>`;
    $('#ta').value = opt.ans;
    $('form', el).onsubmit = e => { e.preventDefault(); const t = ['ttf', 'tmc', 'tma', 'twr']; if (!t.some(k => $('#' + k).checked)) return toast('Turn on at least one question type'); t.forEach(k => opt[k] = $('#' + k).checked); opt.ans = $('#ta').value; opt.tn = Math.max(1, Math.min(max, +$('#tn').value || 20)); const st = $('#ts').checked; save(); make(shuffle(st ? s.cards.filter(c => starred(c.k)) : s.cards).slice(0, opt.tn)); };
  };
  const make = cards => {
    const types = ['ttf', 'tmc', 'tma', 'twr'].filter(k => opt[k]), qs = [], per = Math.ceil(cards.length / types.length), t0 = Date.now();
    types.forEach((t, i) => {
      const cs = cards.slice(i * per, (i + 1) * per); if (!cs.length) return;
      if (t === 'tma') { for (let j = 0; j < cs.length; j += 5) { const g = cs.slice(j, j + 5), side = pickSide(); qs.push({ t, g, side, o: shuffle(g) }); } }
      else cs.forEach(c => { const side = pickSide(); if (t === 'ttf') { const w = Math.random() < .5 ? wrongs(c, side, s.cards, 1)[0] : null; qs.push({ t, c, side, shown: w || c, truth: !w }); } else if (t === 'tmc') qs.push({ t, c, side, o: shuffle([c, ...wrongs(c, side, s.cards)]) }); else qs.push({ t, c, side }); });
    });
    let no = 0; const total = cards.length, ansd = {};
    const head = (c, side, label) => `<div class="row sp small soft"><span>${label}</span><span>${++no} of ${total}</span></div><div class="p" style="min-height:0" lang="${langOf(c, other(side))}">${esc(txt(c, other(side)))}</div>`;
    el.innerHTML = `<div class="hud"><span id="tp">0 / ${total} answered</span></div>` + qs.map((q, i) => {
      if (q.t === 'tma') { const a = no + 1; no += q.g.length; return `<section class="q" data-q="${i}"><div class="row sp small soft"><span>Match each one</span><span>${a} to ${no} of ${total}</span></div>${q.g.map((c, j) => `<div class="mrow"><strong>${esc(txt(c, other(q.side)))}</strong><select id="m${i}_${j}" data-m="${j}" aria-label="Match for ${esc(txt(c, other(q.side)))}"><option value="">Choose…</option>${q.o.map((x, n) => `<option value="${n}">${esc(txt(x, q.side))}</option>`).join('')}</select></div>`).join('')}</section>`; }
      if (q.t === 'ttf') return `<section class="q" data-q="${i}">${head(q.c, q.side, 'True or false')}<p style="font-size:20px"><span class="soft">means</span> <strong>${esc(txt(q.shown, q.side))}</strong></p><div class="opts"><button class="opt" data-v="1" aria-pressed="false">True</button><button class="opt" data-v="0" aria-pressed="false">False</button></div><div class="fix"></div></section>`;
      if (q.t === 'tmc') return `<section class="q" data-q="${i}">${head(q.c, q.side, 'Choose the ' + sideName(q.c, q.side))}<div class="opts">${q.o.map((x, n) => `<button class="opt" data-v="${n}" aria-pressed="false">${esc(txt(x, q.side))}</button>`).join('')}</div><div class="fix"></div></section>`;
      return `<section class="q" data-q="${i}">${head(q.c, q.side, 'Type the ' + sideName(q.c, q.side))}<input type="text" id="w${i}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer">${langOf(q.c, q.side) === 'es' ? accentKeys('w' + i) : ''}<div class="fix"></div></section>`;
    }).join('') + `<div class="row" style="justify-content:center"><button class="b p" id="sub">Check answers</button></div>`;
    const count = () => { let n = 0; qs.forEach((q, i) => { if (q.t === 'tma') n += q.g.filter((_, j) => ansd[i + '_' + j]).length; else if (ansd[i] != null && ansd[i] !== '') n++; }); $('#tp').textContent = `${n} / ${total} answered`; return n; };
    el.onclick = e => { const b = e.target.closest('.opt'); if (!b || b.disabled) return; const q = b.closest('[data-q]'); $$('.opt', q).forEach(x => x.setAttribute('aria-pressed', x === b)); ansd[q.dataset.q] = b.dataset.v; count(); };
    el.oninput = e => { const q = e.target.closest('[data-q]'); if (!q) return; if (e.target.dataset.m) ansd[q.dataset.q + '_' + e.target.dataset.m] = e.target.value; else ansd[q.dataset.q] = e.target.value.trim(); count(); };
    const grade = () => {
      let ok = 0; const miss = []; el.onclick = el.oninput = null; const secs = Math.round((Date.now() - t0) / 1000);
      const mark = (c, r) => { r ? ok++ : miss.push(c); setProg(c.k, r ? Math.max(2, lvl(c.k)) : 1); };
      qs.forEach((q, i) => {
        const box = $(`[data-q="${i}"]`, el); $$('.keys', box).forEach(k => k.remove());
        if (q.t === 'tma') return q.g.forEach((c, j) => { const sl = $(`[data-m="${j}"]`, box), pick = q.o[+sl.value], r = sl.value !== '' && bare(txt(pick, q.side)) === bare(txt(c, q.side)); sl.disabled = true; sl.classList.add(r ? 'okb' : 'nob'); if (!r) sl.insertAdjacentHTML('afterend', `<p class="fb ok" style="grid-column:2">${esc(txt(c, q.side))}</p>`); mark(c, r); });
        const a = ansd[i], bs = $$('.opt', box); let r;
        if (q.t === 'twr') { r = check(a || '', txt(q.c, q.side), txt(q.c, other(q.side))) > 0; const x = $('input', box); x.disabled = true; x.classList.add(r ? 'okb' : 'nob'); }
        else { const right = q.t === 'ttf' ? (q.truth ? '1' : '0') : String(q.o.indexOf(q.c)); r = a === right; bs.forEach(b => { b.disabled = true; if (b.dataset.v === right) b.classList.add('ok'); else if (b.dataset.v === a) b.classList.add('no'); }); }
        if (q.t !== 'tmc') $('.fix', box).innerHTML = r && q.t === 'ttf' && q.truth ? '' : `<p class="fb ${r ? 'ok' : 'no'}">${r ? 'Correct: ' : 'Answer: '}${esc(txt(q.c, q.side))}</p>`; else if (a == null) $('.fix', box).innerHTML = '<p class="fb no">Skipped</p>'; mark(q.c, r);
      });
      const pc = Math.round(ok / total * 100); $('#sub').parentNode.remove(); el.firstChild.outerHTML = `<div class="done"><div class="donut" style="--v:${pc}%">${pc}%</div><h2>${ok} right, ${total - ok} wrong</h2><p>Finished in ${secs < 60 ? plural(secs, 'second') : Math.floor(secs / 60) + ' min ' + secs % 60 + ' s'}. ${miss.length ? 'The words you missed are back in Learn.' : 'Nothing missed.'}</p><div class="row" style="justify-content:center">${miss.length ? '<button class="b p" id="re">Retest the ones I missed</button>' : ''}<button class="b g" id="nt">New test</button></div></div>`;
      if (miss.length) $('#re').onclick = () => { scrollTo(0, 0); make(shuffle(miss)); }; $('#nt').onclick = () => { scrollTo(0, 0); setup(); }; scrollTo(0, 0);
    };
    $('#sub').onclick = () => { const n = total - count(); n ? confirmBox(`${plural(n, 'question')} left blank`, 'Blank answers count as wrong.', 'Check anyway', grade) : grade(); };
  };
  $('#optBtn').onclick = setup; setup();
}

/* ---------- listen: the set as a spoken playlist ---------- */
function mListen(el, s) {
  let i = 0, on = false, run = 0, loop = false, q = [...s.cards];
  el.innerHTML = `<div class="now"></div><div class="panel" style="width:100%;gap:4px"><label class="tog">Say the first side twice<input type="checkbox" id="l2" ${opt.twice ? 'checked' : ''}></label><label class="tog">Pause before the answer<select id="lg"><option value="0.4">Short</option><option value="1">1 second</option><option value="2.5">Long, so I can say it first</option></select></label><label class="tog">Order<select id="lo"><option value="a">${sideName(s.cards[0], 'a')} first</option><option value="b">${sideName(s.cards[0], 'b')} first</option></select></label><label class="tog">Shuffle<input type="checkbox" id="lm"></label><label class="tog">Repeat when finished<input type="checkbox" id="ll"></label></div><div id="ln"></div>`;
  $('#lg').value = String(opt.gap); $('#lo').value = opt.front;
  const lines = () => $('#ln').innerHTML = q.map((c, j) => `<button class="line" data-j="${j}"><span>${esc(c.a)}</span><span class="soft">${esc(c.b)}</span></button>`).join('');
  const draw = () => {
    const c = q[i]; $('.now', el).innerHTML = `${c.e ? `<div style="font-size:46px;line-height:1" aria-hidden="true">${esc(c.e)}</div>` : ''}<div class="w" lang="${c.al}">${esc(c.a)}</div><div class="v" lang="${c.bl}">${esc(c.b)}</div><div class="row"><button class="ic" data-l="prev" aria-label="Previous word">${I('left')}</button><button class="ic play" data-l="play" aria-label="${on ? 'Pause' : 'Play'}">${I(on ? 'pause' : 'play')}</button><button class="ic" data-l="next" aria-label="Next word">${I('right')}</button></div><span class="small">${i + 1} of ${q.length}</span>`;
    $('.line[aria-current]', el)?.removeAttribute('aria-current'); $(`[data-j="${i}"]`, el)?.setAttribute('aria-current', 'true');
  };
  async function go() {
    const me = ++run; on = true; draw(); const ok = () => me === run && el.isConnected;
    while (ok()) {
      const c = q[i], f = opt.front; await saySide(c, f); if (!ok()) return;
      if (opt.twice) { await wait(450); if (!ok()) return; await saySide(c, f); if (!ok()) return; }
      await wait(opt.gap * 1000); if (!ok()) return; await saySide(c, other(f)); if (!ok()) return; await wait(900); if (!ok()) return;
      if (i === q.length - 1 && !loop) { on = false; i = 0; draw(); return; } i = (i + 1) % q.length; draw();
    }
  }
  const stop = () => { run++; on = false; hush(); draw(); }, jump = j => { i = (j + q.length) % q.length; on ? go() : draw(); };
  el.onclick = e => { const b = e.target.closest('[data-l]'), l = e.target.closest('[data-j]'); if (l) { i = +l.dataset.j; go(); } if (b) ({ play: () => on ? stop() : go(), prev: () => jump(i - 1), next: () => jump(i + 1) })[b.dataset.l](); };
  $('#l2').onchange = e => { opt.twice = e.target.checked; save(); }; $('#lg').onchange = e => { opt.gap = +e.target.value; save(); }; $('#lo').onchange = e => { opt.front = e.target.value; save(); }; $('#ll').onchange = e => loop = e.target.checked;
  $('#lm').onchange = e => { q = e.target.checked ? shuffle(s.cards) : [...s.cards]; i = 0; lines(); on ? go() : draw(); };
  onKey = e => { if (typing(e) || e.target.closest('button')) return; if (e.key === ' ') { e.preventDefault(); on ? stop() : go(); } };
  cleanup.push(() => run++); lines(); draw();
}
