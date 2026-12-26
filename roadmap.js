// The beginner roadmap: overview, lecture library, lesson pages, exercises, light/dark switch.
let lessonBusy = false; const ANS = {};
Object.assign(P, { road: 'M6 21c0-5 12-4 12-9S6 8 6 3M6 3l-2.500 3M6 3l2.500 3', book: 'M4 5c3-1.500 6-1 8 1 2-2 5-2.500 8-1v14c-3-1.500-6-1-8 1-2-2-5-2.500-8-1zM12 6v14', sun: 'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.700 1.700M17.300 17.300L19 19M19 5l-1.700 1.700M6.700 17.300L5 19', moon: 'M20 14.500A8.500 8.500 0 119.500 4a7 7 0 0010.500 10.500z' });
for (const s of STEPS) for (const w of [...s.words, ...s.extra]) if (w.startsWith('l-')) (s.lec ||= []).push(w);
const stepOf = id => STEPS.find(s => s.words.includes(id)), stageOf = n => STAGES.find(s => s.steps.includes(n));
const srcText = src => { if (!src) return ''; const a = Array.isArray(src[0]) ? src : [src]; return a.map(([d, p]) => `${DOCS[d]}, page${/[,-]/.test(p) ? 's' : ''} ${p}`).join('. '); };

/* ---------- light and dark ---------- */
const MODE = 'cuaderno-mode', isDark = () => { const r = document.documentElement, m = r.dataset.mode || r.dataset.theme; return m ? m === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches; };
const paintMode = () => $$('.mode-sw').forEach(b => { b.setAttribute('aria-checked', !isDark()); b.title = isDark() ? 'Switch to the light theme' : 'Switch to the dark theme'; });
const setMode = m => { document.documentElement.dataset.mode = m; try { localStorage.setItem(MODE, m); } catch { } paintMode(); };
const modeSwitch = () => `<button class="mode-sw" role="switch" aria-checked="${!isDark()}" aria-label="Light theme"><i>${I('moon')}</i><i>${I('sun')}</i></button>`;
$('#modeSlot').innerHTML = modeSwitch();
document.addEventListener('click', e => { if (e.target.closest?.('.mode-sw')) setMode(isDark() ? 'light' : 'dark'); });
try { matchMedia('(prefers-color-scheme:dark)').addEventListener('change', paintMode); } catch { } new MutationObserver(paintMode).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

for (const s of STEPS) for (const x of s.ex) { const e = EN[s.key + x.id]; if (e) x.enl = e.split('|'); }
/* ---------- progress ---------- */
const keyOf = n => STEPS[n - 1]?.key ?? n, tk = (n, k) => 'T:' + keyOf(n) + (k ? ':' + k : ''), did = (n, k) => lvl(tk(n, k)) === 3, mark = (n, k, on = true) => setProg(tk(n, k), on ? 3 : 0);
const stepCards = s => s.words.flatMap(w => SETS[w].cards);
const wordsPct = s => { const c = stepCards(s); return c.length ? c.filter(x => lvl(x.k) >= 2).length / c.length : 1; };
function tasks(s) {
  const t = [{ k: 'g', to: 'learn', name: 'Learn the rule', done: did(s.n, 'g') }];
  if (s.words.length) { const p = wordsPct(s); t.push({ k: 'w', to: 'words', name: `Know the words (${Math.round(p * 100)}%)`, done: did(s.n, 'w') || p >= .8 }); }
  (s.read || []).forEach(r => t.push({ k: 'r' + r.id, to: 'r-' + r.id, name: 'Read: ' + r.title, done: did(s.n, 'r' + r.id) }));
  s.ex.forEach(x => { const b = store.best[`ex:${s.key}:${x.id}`]; t.push({ k: 'x' + x.id, to: 'x-' + x.id, name: x.title + (b != null ? ` (best ${b}%)` : ''), done: did(s.n, 'x' + x.id) }); });
  return t;
}
const stepDone = s => did(s.n) || tasks(s).every(t => t.done);
const nextStep = () => STEPS.find(s => !stepDone(s));
const doneCount = () => STEPS.filter(stepDone).length;

/* ---------- overview ---------- */
const TICK = '<path d="M-7 0l5 5 9-10" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
function trail() {
  const cur = nextStep(), pt = i => [52 + i * 66, 118 + Math.sin(i * .95) * 44]; let d = '';
  STEPS.forEach((_, i) => { const [x, y] = pt(i); if (!i) d = `M${x} ${y}`; else { const [a, b] = pt(i - 1); d += `C${a + 33} ${b} ${x - 33} ${y} ${x} ${y}`; } });
  const hills = STAGES.map(s => { const a = pt(s.steps[0] - 1)[0] - 40, b = pt(s.steps.at(-1) - 1)[0] + 40; return `<path d="M${a - 20} 230C${a + 10} 178 ${b - 10} 178 ${b + 20} 230z" fill="${s.color}" opacity=".9"/><text x="${(a + b) / 2}" y="220" text-anchor="middle" class="ht">${s.short}</text>`; }).join('');
  return `<svg viewBox="0 0 ${38 + STEPS.length * 66} 230" class="trail" role="img" aria-label="Trail of ${STEPS.length} steps, ${doneCount()} finished">${hills}<path d="${d}" class="rd" fill="none" stroke-width="9" stroke-linecap="round"/><path d="${d}" class="ds" fill="none" stroke-width="2.500" stroke-dasharray="2 9" stroke-linecap="round"/>${STEPS.map((s, i) => { const [x, y] = pt(i), dn = stepDone(s), c = cur === s; return `<a href="#step-${s.n}" aria-label="Step ${s.n}: ${esc(s.t)}"><g transform="translate(${x} ${y})">${c ? '<path class="pt" d="M0 -24l-9 -13h18z"/><text y="-44" text-anchor="middle" class="yh">You are here</text>' : ''}<circle r="${c ? 23 : 19}" fill="${dn ? '#d1006c' : c ? '#ffb81c' : '#fff'}" stroke="#2b0f2e" stroke-width="2.500"/>${dn ? TICK : `<text y="7" text-anchor="middle" class="nn">${s.n}</text>`}</g></a>`; }).join('')}</svg>`;
}
const stepCard = s => { const t = tasks(s), d = t.filter(x => x.done).length, dn = stepDone(s), cur = nextStep() === s; return `<a class="stop ${dn ? 'fin' : ''} ${cur ? 'cur' : ''}" href="#step-${s.n}"><b>${dn ? I('check') : s.n}</b><div><h3>${esc(s.t)}</h3><p>You will be able to ${esc(s.can)}.</p><p class="small soft">${dn ? 'Finished' : d ? `${d} of ${t.length} parts done` : `${plural(t.length, 'part')}, ${plural(s.ex.length, 'exercise')}`}${s.need.length ? `. Builds on step${s.need.length > 1 ? 's' : ''} ${s.need.join(', ').replace(/, (\d+)$/, ' and $1')}` : ''}</p></div>${cur ? '<span class="b p">Go</span>' : ''}</a>`; };
function vRoad() {
  const c = nextStep(), n = doneCount();
  view.innerHTML = `<section class="hero road"><div class="in"><h1>Beginner roadmap</h1><p>${STEPS.length} steps in the order of the course plan, from the alphabet to verbs that change shape. Each one uses what came before, and every Spanish line has its English beside it.</p><div class="row">${c ? `<a class="b p" href="#step-${c.n}">${n ? 'Continue' : 'Start'} with step ${c.n}: ${esc(c.t)}</a>` : '<a class="b p" href="#test-course">You finished. Take the final test</a>'}<a class="b" href="#plan">See the course plan</a></div></div><div class="tscroll">${trail()}</div></section>
  <div class="wrap"><div class="how"><div><h3>1. Learn the rule</h3><p>Short tables and examples you can play aloud.</p></div><div><h3>2. Learn the words</h3><p>Flashcards, Learn, Listen and four games.</p></div><div><h3>3. Read and practise</h3><p>Every exercise is checked as you go. 80% passes.</p></div></div>
  ${STAGES.map((g, i) => `<section class="stg" style="--c:${g.color}"><h2><span>Stage ${i + 1}</span>${g.name}</h2><div class="stops">${g.steps.map(k => stepCard(STEPS[k - 1])).join('')}</div></section>`).join('')}
  <section class="empty"><h2>Final check</h2><p>Mix every word from the roadmap into one test, then try the four exam skills.</p><div class="row"><a class="b p" href="#test-course">Take the final test</a><a class="b g" href="#learn-course">Review all roadmap words</a></div></section></div>`;
  const sc = $('.tscroll'); if (c && sc.scrollWidth > sc.clientWidth) sc.scrollLeft = (c.n - 1) / STEPS.length * sc.scrollWidth - sc.clientWidth / 2 + 40;
}
function vLectures() {
  const all = getSet('lectures');
  view.innerHTML = `<div class="wrap"><div><h1>Lectures</h1><p class="soft">The 10 lecture PDFs behind this course, broken into ${plural(Object.keys(RAW).filter(k => k.startsWith('l-')).length, 'word set')} and ${STEPS.reduce((a, s) => a + s.ex.filter(x => !x.own).length, 0)} exercises. For the best order, follow the <a href="#roadmap">roadmap</a>.</p></div>
  <section class="unit"><h2>Study all ${all.cards.length} lecture words</h2>${modeRow('lectures')}</section>
  ${Object.entries(DOCS).map(([d, name]) => { const has = src => src && src.length && (Array.isArray(src[0]) ? src : [src]).some(x => x[0] === d), st = STEPS.filter(s => has(s.src)), ex = STEPS.flatMap(s => s.ex.filter(x => has(x.src)).map(x => [s, x])), rd = STEPS.flatMap(s => (s.read || []).filter(x => has(x.src)).map(x => [s, x])); return `<section class="ncard lec"><h2>${name}</h2><p class="small soft">${(p => `Page${/[,-]/.test(p) ? 's' : ''} ${p}`)(st.flatMap(s => s.src.find(x => x[0] === d)[1].split(', ')).sort((a, b) => parseInt(a) - parseInt(b)).join(', '))}, used in ${plural(st.length, 'step')}</p><div class="row">${st.map(s => `<a class="chip" href="#step-${s.n}"><b>${s.n}</b>${esc(s.t)}</a>`).join('')}</div>${ex.length || rd.length ? `<p>${[ex.length && plural(ex.length, 'exercise'), rd.length && plural(rd.length, 'reading')].filter(Boolean).join(' and ')}: ${[...rd, ...ex].map(([s, x]) => `<a href="#step-${s.n}">${esc(x.title)}</a>`).join(', ')}</p>` : ''}</section>`; }).join('')}
  ${gameRow('lectures')}<section class="unit"><h2>Every lecture word set</h2><div class="sets">${Object.values(SETS).filter(s => s.id.startsWith('l-')).map(setTile).join('')}</div></section></div>`;
}

/* ---------- lesson page ---------- */
const hear = (t, l = 'es') => `<button class="ic hear" data-sayt="${esc(t)}" data-l="${l}" aria-label="Hear ${esc(t)}">${I('sound')}</button>`;
const block = b => `<article class="rule"><h3>${esc(b.h)}</h3>${b.p ? `<p>${esc(b.p)}</p>` : ''}${b.t ? `<div class="scroll"><table><thead><tr>${b.t.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${b.t.rows.map(r => `<tr>${r.map((c, i) => [].concat(b.t.es).includes(i) ? `<td lang="es"><span class="cell2"><span><strong>${esc(c)}</strong>${TR[c] && !b.t.head.includes('English') ? `<br><span class="soft small" lang="en">${esc(TR[c])}</span>` : ''}</span>${c ? hear(c) : ''}</span></td>` : `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}${b.ex ? `<ul class="exs">${b.ex.map(([a, e]) => `<li>${hear(a)}<span><strong lang="es">${esc(a)}</strong><br><span class="soft">${esc(e)}</span></span></li>`).join('')}</ul>` : ''}${b.tip ? `<p class="tip">${I('bulb')}<span>${esc(b.tip)}</span></p>` : ''}</article>`;
const okBtn = (n, k, t) => `<button class="b ${did(n, k) ? 'g' : 't'} okb2" data-task="${n}|${k}" aria-pressed="${did(n, k)}">${I('check')}<span>${did(n, k) ? 'Done' : t}</span></button>`;
const pic = x => x.img ? `<img class="pic2" src="img/${x.img}.jpg" alt="${esc(x.alt || '')}" loading="lazy">` : '';
function vStep(n) {
  const s = STEPS[n - 1], g = stageOf(n), prev = STEPS[n - 2], nx = STEPS[n]; let no = 0;
  const head = (id, t) => `<div class="sh" id="s-${id}"><b>${++no}</b><h2>${t}</h2></div>`;
  view.innerHTML = `<div class="wrap lesson" style="--c:${g.color}"><div><p class="crumb soft"><a href="#roadmap">Roadmap</a> / Stage ${STAGES.indexOf(g) + 1}: ${g.name}</p><h1>Step ${n}: ${esc(s.t)}</h1><p class="goal">By the end you can <strong>${esc(s.can)}</strong>.</p>${s.need.length ? `<p class="small soft">First do ${s.need.map(k => `<a href="#step-${k}">step ${k}${stepDone(STEPS[k - 1]) ? ' (done)' : ''}</a>`).join(', ')}.</p>` : ''}<p class="small soft">${s.src ? 'From: ' + esc(srcText(s.src)) + '. ' : ''}${s.ses ? `Covers session${s.ses.length > 1 ? 's' : ''} ${s.ses.join(' and ')} of the <a href="#plan">course plan</a>.` : 'An extra step beyond the <a href="#plan">course plan</a>.'}${s.src ? '' : ' Written for this site, because there was no lecture PDF for it.'}</p></div>
  <div id="tasks"></div>
  <section class="unit">${head('learn', 'Learn the rule')}${s.learn.map(block).join('')}${s.clock ? '<div class="rule" id="clock"></div>' : ''}${s.scale ? scale() : ''}<div>${okBtn(n, 'g', "I've got this")}</div></section>
  ${s.words.length ? `<section class="unit">${head('words', 'Learn the words')}<p>Aim for 80% at "Nearly there" or better. Learn mode gets you there fastest.</p><div class="sets">${s.words.map(w => setTile(SETS[w])).join('')}</div><div class="row"><a class="b p" href="#learn-step-${n}">Learn these words</a><a class="b g" href="#flashcards-step-${n}">Flashcards</a><a class="b g" href="#match-step-${n}">Match</a><a class="b g" href="#listen-step-${n}">Listen</a>${okBtn(n, 'w', 'I know these already')}</div></section>` : ''}
  ${(s.read || []).length ? `<section class="unit">${head('read', 'Read and listen')}${s.read.map(r => `<article class="rule read show" id="s-r-${r.id}" data-r="${r.id}"><div class="row sp"><h3>${esc(r.title)}</h3><span class="row"><button class="b g" data-rplay>${I('play')}<span>Play</span></button><button class="b g" data-ren aria-pressed="true">Hide English</button></span></div>${pic(r)}<div class="lines">${r.lines.map(([w, a, e], i) => `<div class="ln" data-i="${i}">${hear(a)}<div>${w ? `<span class="who">${esc(w)}</span> ` : ''}<span lang="es">${esc(a)}</span><p class="en soft">${esc(e)}</p></div></div>`).join('')}</div><div class="row sp"><span class="small soft">${r.own ? 'Written for this site' : esc(srcText(r.src))}</span>${okBtn(n, 'r' + r.id, "I've read it")}</div></article>`).join('')}</section>` : ''}
  <section class="unit">${head('practise', 'Practise')}<p class="small soft">Answers were worked out for this site, not taken from the lectures. If you think yours is also right, count it.</p>${s.ex.map(x => exHtml(s, x)).join('')}</section>
  ${s.write ? `<section class="unit">${head('write', 'Use it yourself')}<article class="rule"><h3>${esc(s.write.title)}</h3><p>${esc(s.write.p)}</p><div class="row bank">${s.write.bank.map(b => `<button class="chip" data-bank="${esc(b)}">${esc(b)}</button>`).join('')}</div><textarea id="wr" rows="6" aria-label="Your sentences" placeholder="Tap a line to add it, or type your own">${esc(ANS['w' + n] || '')}</textarea><div class="row sp"><button class="b t" id="wsave">Save to my notes</button>${s.write.model ? '<button class="b g" id="wmodel" aria-expanded="false">Show sample answers</button>' : ''}</div>${s.write.model ? `<ul class="exs" id="wm" hidden>${s.write.model.map(m => `<li>${hear(m)}<strong lang="es">${esc(m)}</strong></li>`).join('')}</ul>` : ''}</article></section>` : ''}
  ${s.extra.length ? `<section class="unit">${head('more', 'More word sets for this step')}<p>Optional, but this is the right moment for them.</p><div class="sets">${s.extra.map(w => setTile(SETS[w])).join('')}</div></section>` : ''}
  ${s.links ? `<p>More practice from the lecture: ${s.links.map(([u, t]) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join(', ')}</p>` : ''}
  ${s.fix ? `<details class="small soft"><summary>Changes from the PDF</summary><ul>${s.fix.map(f => `<li>${esc(f)}</li>`).join('')}</ul></details>` : ''}
  ${memStrip('step-' + s.key)}<div class="dock row sp">${prev ? `<a class="b g" href="#step-${n - 1}">${I('left')}Step ${n - 1}</a>` : '<span></span>'}<button class="b g" id="skip"></button>${nx ? `<a class="b p" href="#step-${n + 1}">Step ${n + 1}: ${esc(nx.t)}${I('right')}</a>` : '<a class="b p" href="#test-course">Final test</a>'}</div></div>`;
  const drawTasks = () => { const t = tasks(s), d = t.filter(x => x.done).length; $('#tasks').innerHTML = `<div class="tk"><div class="row sp"><strong>${stepDone(s) ? 'Step finished' : `${d} of ${t.length} parts done`}</strong><span class="meter" style="flex:1;max-width:240px"><i style="width:${(stepDone(s) ? 1 : d / t.length) * 100}%"></i></span></div><div class="tkl">${t.map(x => `<button data-goto="${x.to}" class="${x.done ? 'dn' : ''}">${x.done ? I('check') : '<i></i>'}<span>${esc(x.name)}</span></button>`).join('')}</div></div>`; $('#skip').textContent = did(n) ? 'Marked as finished. Undo' : 'I already know this step'; $('#skip').hidden = stepDone(s) && !did(n); };
  drawTasks(); s.ex.forEach(x => exBind(s, x, drawTasks)); if (s.clock) clock($('#clock'));
  let run = 0; const stopRead = () => { run++; $$('.ln.on', view).forEach(l => l.classList.remove('on')); $$('[data-rplay]', view).forEach(b => b.innerHTML = I('play') + '<span>Play</span>'); }; cleanup.push(stopRead);
  view.onclick = async e => {
    const q = s2 => e.target.closest(s2); let b;
    if ((b = q('[data-goto]'))) return $('#s-' + b.dataset.goto)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    if ((b = q('[data-task]'))) { const k = b.dataset.task.split('|')[1], on = !did(n, k); mark(n, k, on); b.setAttribute('aria-pressed', on); b.classList.toggle('g', on); b.classList.toggle('t', !on); $('span', b).textContent = on ? 'Done' : { g: "I've got this", w: 'I know these already' }[k] || "I've read it"; return drawTasks(); }
    if (q('#skip')) { mark(n, '', !did(n)); return drawTasks(); }
    if ((b = q('[data-ren]'))) { const on = b.closest('.read').classList.toggle('show'); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Hide English' : 'Show English'; return; }
    if ((b = q('[data-rplay]'))) {
      const card = b.closest('.read'), was = $('span', b).textContent === 'Stop'; stopRead(); hush(); if (was) return; const me = run; b.innerHTML = I('pause') + '<span>Stop</span>';
      for (const l of $$('.ln', card)) { l.classList.add('on'); await say($('[lang=es]', l).textContent, 'es'); l.classList.remove('on'); if (me !== run) return; await wait(350); if (me !== run) return; } return stopRead();
    }
    if ((b = q('[data-bank]'))) { const t = $('#wr'); t.value += (t.value && !t.value.endsWith('\n') ? '\n' : '') + b.dataset.bank; ANS['w' + n] = t.value; lessonBusy = true; return; }
    if (q('#wsave')) { const t = $('#wr').value.trim(); if (!t) return toast('Write something first'); putDoc('n-step-' + s.key, { type: 'note', title: `Step ${n}: ${s.write.title}`, text: t, unit: '' }); return toast('Saved in My content'); }
    if (q('#wmodel')) { const m = $('#wm'); m.hidden = !m.hidden; $('#wmodel').textContent = m.hidden ? 'Show sample answers' : 'Hide sample answers'; }
  };
  if (s.write) { const saved = store.docs['n-step-' + s.key]; if (!ANS['w' + n] && saved && !saved.del) $('#wr').value = saved.text; $('#wr').oninput = e => { ANS['w' + n] = e.target.value; lessonBusy = true; }; }
}

/* ---------- exercises ---------- */
// "{a/b}" is a choice and "[x]" is optional
function expand(p) {
  let out = [p];
  for (let go = true; go && out.length < 3000;) { go = false; out = out.flatMap(t => { const m = /\{([^{}]*)\}|\[([^\[\]{}]*)\]/.exec(t); if (!m) return [t]; go = true; const alt = m[1] != null ? m[1].split('/') : [m[2], '']; return alt.map(a => t.slice(0, m.index) + a + t.slice(m.index + m[0].length)); }); }
  return [...new Set(out.map(t => t.replace(/\s+/g, ' ').trim()))];
}
const line = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/\b(i)'m\b/g, '$1 am').replace(/\b(he|she|it|who|that)'s\b/g, '$1 is').replace(/\b(you|we|they)'re\b/g, '$1 are').replace(/\b(\w+)n't\b/g, '$1 not').replace(/([ap])\.\s?m\.?/g, '$1m').replace(/(\d)\s*([ap]m)\b/g, '$1 $2').replace(/(\d)[.h](\d\d)\b/g, '$1:$2').replace(/[^\p{L}\p{N}\p{M}\s:]/gu, ' ').replace(/\s+/g, ' ').trim();
const judge = (v, pat) => { const m = line(v), w = expand(pat).map(line); if (!m) return 0; return w.includes(m) ? 2 : w.map(flat).includes(flat(m)) ? 1 : 0; };
const best1 = (pat, q = '') => { let t = expand(pat)[0]; t = t.charAt(0).toUpperCase() + t.slice(1); return q.trim().endsWith('?') && !t.includes('?') ? `¿${t}?` : t; };
const items = x => x._i ||= x.items.trim().split('\n').map((l, i) => { const p = l.split(' | '); if (x.type === 'gap') return { q: p[0], a: p[1].split(' ; '), en: p[2] || x.enl?.[i] }; if (x.type === 'tr') return { q: p[0], a: [p[1]] }; if (x.type === 'mc') { const o = p.slice(1), r = o.find(t => t[0] === '*').slice(1); return { q: p[0], r, o: o.length === 2 && /^\*?(verdadero|falso)$/.test(o[0]) ? ['verdadero', 'falso'] : shuffle(o.map(t => t.replace(/^\*/, ''))) }; } return { q: p[0], r: p[1] }; });
function exHtml(s, x) {
  const key = `${s.n}${x.id}`, it = items(x), done = did(s.n, 'x' + x.id), b = store.best[`ex:${s.key}:${x.id}`], first = s.ex.find(y => !did(s.n, 'x' + y.id)) === x, v = ANS[key] || {};
  const inp = (i, j, extra = '') => `<input type="text" id="e${key}_${i}_${j}" data-r="${i}" data-j="${j}" value="${esc(v[i + '_' + j] || '')}" autocomplete="off" autocapitalize="off" spellcheck="false" ${extra}>`;
  if (x.type === 'match') x._o ||= shuffle(it.map(t => t.r));
  const row = (t, i) => {
    let body;
    if (x.type === 'gap') { let j = 0; body = `<p class="gp" lang="es">${esc(t.q).split('___').map((c, k, a) => c + (k < a.length - 1 ? inp(i, j, `aria-label="Blank ${j++ + 1} in question ${i + 1}" style="width:${Math.max(6, Math.min(17, expand(t.a[k])[0].length + 4))}ch"`) : '')).join('')}</p>${t.en ? `<p class="small soft">${esc(t.en)}</p>` : ''}`; }
    else if (x.type === 'tr') body = `${x.dict ? `<p class="row"><button class="b t" data-sayt="${esc(expand(t.a[0])[0])}">${I('sound')}Play ${i + 1}</button><button class="b g" data-slow="${esc(expand(t.a[0])[0])}">Slower</button></p>` : `<p class="tq" lang="${x.to === 'en' || x.qes ? 'es' : 'en'}">${esc(t.q)}${x.to === 'en' || x.qes ? hear(t.q) : ''}</p>${TR[t.q] ? `<p class="small soft">${esc(TR[t.q])}</p>` : ''}`}${inp(i, 0, `aria-label="Answer to question ${i + 1}" lang="${x.to || 'es'}"`)}`;
    else if (x.type === 'mc') body = `<p class="tq">${esc(t.q)}${/^[¿A-ZÁÉÍÓÚa-z].*/.test(t.q) && TR[t.q] ? ` <span class="soft small">${esc(TR[t.q])}</span>` : ''}</p><div class="mco">${t.o.map(o => `<button class="opt" data-pick="${i}" data-v="${esc(o)}" aria-pressed="${v[i + '_0'] === o}">${esc(o)}</button>`).join('')}</div>`;
    else body = `<div class="mrow"><span><strong lang="es">${esc(t.q)}</strong>${TR[t.q] ? ` <span class="soft small">${esc(TR[t.q])}</span>` : ''}</span><select id="e${key}_${i}_0" data-r="${i}" data-j="0" aria-label="Match for ${esc(t.q)}"><option value="">Choose…</option>${x._o.map(o => `<option ${v[i + '_0'] === o ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select></div>`;
    return `<li data-row="${i}"><div>${body}<div class="rs" role="status"></div></div></li>`;
  };
  return `<details class="rule exr" id="s-x-${x.id}" data-x="${x.id}" ${first ? 'open' : ''}><summary><span class="st ${done ? 'dn' : ''}">${done ? I('check') : ''}</span><span class="tt"><h3>${esc(x.title)}</h3><span class="small soft">${plural(it.length, 'question')}. ${x.own ? 'Extra practice, not from the PDFs' : esc(srcText(x.src))}</span></span><span class="bst small">${b != null ? `Best ${b}%` : ''}</span></summary>${pic(x)}${x.hint ? `<p class="small soft">${esc(x.hint)}</p>` : ''}<ol>${it.map(row).join('')}</ol>${['gap', 'tr'].includes(x.type) && x.to !== 'en' ? accentKeys(`e${key}_0_0`) : ''}<div class="row sp"><span class="row"><button class="b p" data-chk>Check answers</button><button class="b g" data-again hidden>Try the wrong ones again</button></span><strong class="sc" role="status"></strong></div></details>`;
}
function exBind(s, x, after) {
  const el = $(`[data-x="${x.id}"]`, view), key = `${s.n}${x.id}`, it = items(x), v = ANS[key] ||= {}, bkey = `ex:${s.key}:${x.id}`; let res = [];
  el.addEventListener('input', e => { const d = e.target.dataset; if (d.r != null) { v[d.r + '_' + d.j] = e.target.value; lessonBusy = true; } });
  el.addEventListener('focusin', e => { if (e.target.matches('input')) { const k = $('.keys', el); if (k) k.dataset.for = e.target.id; } });
  el.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) { e.preventDefault(); const a = $$('input:not(:disabled)', el), n = a[a.indexOf(e.target) + 1]; n ? n.focus() : $('[data-chk]', el).focus(); } });
  const total = () => {
    const ok = res.filter(Boolean).length, pc = Math.round(ok / it.length * 100), pass = pc >= 80; $('.sc', el).textContent = `${ok} of ${it.length} right`; $('.sc', el).className = 'sc fb ' + (pass ? 'ok' : 'no');
    best(bkey, pc); $('.bst', el).textContent = `Best ${store.best[bkey]}%`; if (pass && !did(s.n, 'x' + x.id)) { mark(s.n, 'x' + x.id); $('.st', el).classList.add('dn'); $('.st', el).innerHTML = I('check'); toast(stepDone(s) ? `Step ${s.n} finished` : 'Exercise passed'); }
    $('[data-again]', el).hidden = ok === it.length; after();
  };
  const show = (i, r, html) => { res[i] = r > 0; const li = $(`[data-row="${i}"]`, el); li.className = r > 0 ? 'good' : 'bad'; $('.rs', li).innerHTML = html; };
  el.addEventListener('click', e => {
    const p = e.target.closest('[data-pick]');
    if (p) { v[p.dataset.pick + '_0'] = p.dataset.v; lessonBusy = true; $$('.opt', p.parentNode).forEach(o => o.setAttribute('aria-pressed', o === p)); return; }
    const c = e.target.closest('[data-count]'); if (c) { show(+c.dataset.count, 2, '<p class="fb ok">Counted as right</p>'); return total(); }
    if (e.target.closest('[data-chk]')) {
      if (!Object.values(v).some(Boolean)) return toast('Answer at least one question first');
      it.forEach((t, i) => {
        const li = $(`[data-row="${i}"]`, el);
        if (x.type === 'gap' || x.type === 'tr') {
          const g = t.a.map((a, j) => judge(v[i + '_' + j] || '', a)), r = Math.min(...g), full = x.type === 'gap' ? (k => t.q.replace(/\s*\([a-záéíóúñ]+\)(?=[^(]*$)/, m => /\((M|F)\)/.test(m) ? m : '').replace(/___/g, () => expand(t.a[k++])[0]))(0) : best1(t.a[0], x.to === 'en' ? '' : t.q), say = x.to === 'en' ? '' : hear(full);
          const cap = full.charAt(0).toUpperCase() + full.slice(1); g.forEach((q, j) => { const f = $(`#e${key}_${i}_${j}`); f.classList.toggle('okb', q > 0); f.classList.toggle('nob', !q); });
          show(i, r, r === 2 ? `<p class="fb ok">${x.dict ? 'Right: ' + esc(cap) : 'Right'}${say}</p>${x.dict ? `<p class="soft small">${esc(t.q)}</p>` : ''}` : r === 1 ? `<p class="fb ok">Right, but watch the accents: ${esc(cap)}${say}</p>` : `<p><strong>${esc(cap)}</strong>${say}${x.type === 'tr' && v[i + '_0'] ? `<button class="lnk" data-count="${i}">Mine is right too</button>` : ''}</p>${x.dict ? `<p class="soft small">${esc(t.q)}</p>` : ''}`);
        } else { const r = v[i + '_0'] === t.r; if (x.type === 'mc') $$('.opt', li).forEach(o => { o.classList.toggle('ok', o.dataset.v === t.r); o.classList.toggle('no', o.dataset.v === v[i + '_0'] && !r); }); else { const f = $('select', li); f.classList.toggle('okb', r); f.classList.toggle('nob', !r); } show(i, r ? 2 : 0, r ? '' : x.type === 'mc' ? '' : `<p><strong>${esc(t.r)}</strong></p>`); }
      }); total();
    }
    if (e.target.closest('[data-again]')) { it.forEach((t, i) => { if (res[i]) return; const li = $(`[data-row="${i}"]`, el); li.className = ''; $('.rs', li).innerHTML = ''; Object.keys(v).filter(k => k.startsWith(i + '_')).forEach(k => delete v[k]); $$('input,select', li).forEach(f => { f.value = ''; f.classList.remove('okb', 'nob'); }); $$('.opt', li).forEach(o => { o.classList.remove('ok', 'no'); o.setAttribute('aria-pressed', false); }); }); $('.sc', el).textContent = ''; $('[data-again]', el).hidden = true; $('.bad input, li:not(.good) input', el)?.focus(); }
  });
}

/* ---------- small pictures that teach ---------- */
const NUM = RAW['l-num1'][2].trim().split('\n').map(l => l.split(' | ')[0]);
function timeEs(h, m) {
  if (!m && !h) return 'Es medianoche'; if (!m && h === 12) return 'Es mediodía';
  const part = h < 6 ? 'madrugada' : h < 12 ? 'mañana' : h < 18 ? 'tarde' : 'noche', past = m <= 30, k = ((past ? h : h + 1) + 11) % 12 + 1, mm = past ? m : 60 - m;
  const w = mm === 15 ? 'cuarto' : mm === 30 ? 'media' : mm === 1 ? 'uno' : NUM[mm]; return `${k === 1 ? 'Es la una' : 'Son las ' + NUM[k]}${mm ? (past ? ' y ' : ' menos ') + w : ''} de la ${part}`;
}
function clock(el) {
  let t = 14 * 60 + 40;
  el.innerHTML = `<h3>Try the clock</h3><div class="clk"><svg viewBox="0 0 200 200" role="img" aria-label="Clock face"><circle cx="100" cy="100" r="94" fill="#fff" stroke="#d1006c" stroke-width="9"/><path d="M100 100L100 10A90 90 0 0 1 100 190z" fill="#ffb81c" opacity=".35"/><path d="M100 100L100 190A90 90 0 0 1 100 10z" fill="#3fc1c9" opacity=".35"/><text x="128" y="150" text-anchor="middle" class="hf">y</text><text x="74" y="150" text-anchor="middle" class="hf">menos</text>${[...Array(12)].map((_, i) => { const a = (i + 1) * Math.PI / 6; return `<text x="${100 + Math.sin(a) * 74}" y="${106 - Math.cos(a) * 74}" text-anchor="middle" class="ck">${i + 1}</text>`; }).join('')}<path id="hh" d="M100 108V58" stroke="#2b0f2e" stroke-width="8" stroke-linecap="round"/><path id="mh" d="M100 112V32" stroke="#d1006c" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="100" r="6" fill="#2b0f2e"/></svg><div class="cr"><p class="soft" id="cd"></p><p class="cs" id="cs" lang="es" aria-live="polite"></p><label class="f">Slide to change the time<input type="range" id="crange" min="0" max="1435" step="5" value="${t}"></label><div class="row"><button class="b t" id="csay">${I('sound')}Hear it</button><button class="b g" id="crnd">Random time</button></div></div></div>`;
  const draw = () => { const h = t / 60 | 0, m = t % 60; $('#hh').setAttribute('transform', `rotate(${(h % 12) * 30 + m / 2} 100 100)`); $('#mh').setAttribute('transform', `rotate(${m * 6} 100 100)`); $('#cd').textContent = `${(h + 11) % 12 + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`; $('#cs').textContent = timeEs(h, m) + '.'; };
  $('#crange').oninput = e => { t = +e.target.value; draw(); }; $('#csay').onclick = () => say(timeEs(t / 60 | 0, t % 60), 'es'); $('#crnd').onclick = () => { t = (Math.random() * 288 | 0) * 5; $('#crange').value = t; draw(); }; draw();
}
const scale = () => `<article class="rule"><h3>From always to never</h3><div class="fq">${[['siempre', 'always', 100], ['casi siempre', 'almost always', 88], ['a menudo', 'often', 70], ['a veces', 'sometimes', 50], ['de vez en cuando', 'from time to time', 34], ['rara vez', 'hardly ever', 16], ['casi nunca', 'almost never', 8], ['nunca', 'never', 1]].map(([a, e, w]) => `<div>${hear(a)}<span><strong lang="es">${a}</strong> <span class="soft">${e}</span></span><i><b style="width:${w}%"></b></i></div>`).join('')}</div></article>`;
document.addEventListener('click', e => { const b = e.target.closest?.('[data-sayt]'); if (b) { b.classList.add('speaking'); say(b.dataset.sayt, b.dataset.l || 'es').then(() => b.classList.remove('speaking')); } });
document.addEventListener('click', e => { const b = e.target.closest?.('[data-slow]'); if (b) say(b.dataset.slow, 'es', .65); });
