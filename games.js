// Games: Match, Azulejos (blocks), Gems, Piñata.
const intro = (el, title, art, how, bestTxt, fn) => { onKey = null; el.onclick = null; el.innerHTML = `<div class="done"><div style="width:120px">${art}</div><h2>${title}</h2><p style="max-width:46ch">${how}</p>${bestTxt ? `<p><strong>${bestTxt}</strong></p>` : ''}<button class="b p" id="gs">Start</button></div>`; $('#gs').onclick = fn; };
const gemSvg = g => `<svg viewBox="0 0 36 36" aria-hidden="true">${GEMS[g]}</svg>`;
const clip = (t, n = 60) => t.length > n ? t.slice(0, n - 1).trim() + '…' : t;

/* ---------- match ---------- */
function gMatch(el, s) {
  const key = 'match:' + s.id, tm = v => (v / 10).toFixed(1) + ' s';
  const begin = () => {
    const used = new Set(), cs = []; for (const c of shuffle(s.cards)) { const a = bare(c.a), b = bare(c.b); if (used.has('a' + a) || used.has('b' + b) || a === b) continue; used.add('a' + a).add('b' + b); cs.push(c); if (cs.length === 6) break; }
    if (cs.length < 2) { el.innerHTML = endScreen('Not enough different cards', '', 'Match needs at least two cards.', ''); return; }
    const tiles = shuffle(cs.flatMap(c => [[c, 'a'], [c, 'b']])); let pick = null, left = cs.length, pen = 0, t0 = Date.now(), over = false;
    el.innerHTML = `<div class="hud"><span id="mt">0.0 s</span><span class="small soft">A wrong pair adds one second</span></div><div class="tiles">${tiles.map(([c, sd], i) => `<button class="tile" data-t="${i}" aria-pressed="false" lang="${langOf(c, sd)}">${esc(clip(txt(c, sd), 70))}</button>`).join('')}</div>`;
    const tick = () => Math.round((Date.now() - t0) / 100) + pen; const iv = every(() => { if (!over) { const e = $('#mt'); e ? e.textContent = tm(tick()) : clearInterval(iv); } }, 100);
    el.onclick = e => {
      const b = e.target.closest('.tile'); if (!b || over || b.classList.contains('ok')) return; const i = +b.dataset.t;
      if (pick === null) { pick = i; b.setAttribute('aria-pressed', 'true'); return; }
      const p = $(`[data-t="${pick}"]`, el); p.setAttribute('aria-pressed', 'false'); if (pick === i) { pick = null; return; }
      const [c, x] = tiles[pick], [d, y] = tiles[i]; pick = null;
      if (c === d && x !== y) {
        [p, b].forEach(z => { z.classList.add('ok'); setTimeout(() => z.classList.add('gone'), 260); }); left--; if (lvl(c.k) < 2) setProg(c.k, Math.max(1, lvl(c.k)));
        if (!left) { over = true; clearInterval(iv); const v = tick(), rec = best(key, v); later(() => { el.onclick = null; el.innerHTML = endScreen(rec ? 'New best time' : 'All matched', tm(v), rec ? 'That is your fastest on this set.' : `Your best on this set is ${tm(store.best[key])}.`, '<button class="b p" id="ag">Play again</button>'); $('#ag').onclick = begin; $('#ag').focus(); }, 420); }
      } else { pen += 10; [p, b].forEach(z => { z.classList.add('no'); setTimeout(() => z.classList.remove('no'), 380); }); }
    };
  };
  intro(el, 'Match', `<svg viewBox="0 0 120 70"><rect x="16" y="6" width="42" height="56" rx="7" fill="var(--gold)" transform="rotate(-8 37 34)"/><rect x="62" y="6" width="42" height="56" rx="7" fill="var(--teal)" transform="rotate(8 83 34)"/></svg>`, 'Pair each word with its meaning as fast as you can. Tap one tile, then its partner.', store.best[key] != null ? 'Your best: ' + tm(store.best[key]) : '', begin);
}

/* ---------- azulejos ---------- */
const TILE = ['#1f56b5', '#d1006c', '#00797d', '#c65a00'].map((c, i) => `<svg viewBox="0 0 28 28"><rect width="28" height="28" fill="${i % 2 ? '#fff3d6' : '#fff'}"/><path d="M14 2l4 8 8 4-8 4-4 8-4-8-8-4 8-4z" fill="${c}"/><path d="M0 0h7a7 7 0 01-7 7zM28 0v7a7 7 0 01-7-7zM0 28v-7a7 7 0 017 7zM28 28h-7a7 7 0 017-7z" fill="#ffb81c"/><circle cx="14" cy="14" r="3" fill="#fff"/></svg>`);
const SHAPES = [[[0, 0]], [[0, 0], [0, 1]], [[0, 0], [1, 0]], [[0, 0], [0, 1], [0, 2]], [[0, 0], [1, 0], [2, 0]], [[0, 0], [0, 1], [1, 0], [1, 1]], [[0, 0], [1, 0], [1, 1]], [[0, 0], [0, 1], [1, 1]], [[0, 0], [0, 1], [0, 2], [1, 1]], [[0, 0], [1, 0], [2, 0], [2, 1]], [[0, 0], [0, 1], [0, 2], [0, 3]], [[0, 0], [1, 0], [2, 0], [3, 0]], [[0, 1], [1, 0], [1, 1]], [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]]];
function gBlocks(el, s) {
  const N = 8, key = 'blocks:' + s.id;
  const begin = () => {
    let g = Array.from({ length: N }, () => Array(N).fill(-1)), tray = [null, null, null], sel = -1, score = 0, lines = 0, q = [], over = false;
    el.classList.add('wide'); cleanup.push(() => el.classList.remove('wide'));
    el.innerHTML = `<div class="hud"><span id="bs">0 points</span><span class="small soft" id="bm" role="status"></span></div><div class="duo"><div><div class="board" style="grid-template-columns:repeat(${N},1fr)">${[...Array(N * N)].map((_, i) => `<button class="cell" data-c="${i}" aria-label="Row ${(i / N | 0) + 1}, column ${i % N + 1}"></button>`).join('')}</div><div class="tray" style="margin-top:12px"></div></div><div id="bq"></div></div>`;
    const cells = $$('.cell', el), msg = t => $('#bm').textContent = t;
    const fits = (sh, r, c) => sh.every(([y, x]) => g[r + y]?.[c + x] === -1), room = sh => g.some((row, r) => row.some((_, c) => fits(sh, r, c)));
    const paint = () => { cells.forEach((b, i) => { const v = g[i / N | 0][i % N]; if (b.dataset.v !== String(v)) { b.dataset.v = v; b.innerHTML = v < 0 ? '' : TILE[v]; } b.classList.remove('gh', 'bad', 'pop'); }); $('#bs').textContent = plural(score, 'point'); };
    const drawTray = () => $('.tray', el).innerHTML = tray.map((p, i) => { if (!p) return `<div class="slot small soft">Empty</div>`; const h = Math.max(...p.sh.map(x => x[0])) + 1, w = Math.max(...p.sh.map(x => x[1])) + 1; return `<button class="slot full" data-p="${i}" aria-pressed="${sel === i}" aria-label="Piece ${i + 1}, ${p.sh.length} tiles" style="grid-template-columns:repeat(${w},20px)">${[...Array(h * w)].map((_, k) => p.sh.some(([y, x]) => y === (k / w | 0) && x === k % w) ? `<i style="overflow:hidden">${TILE[p.t]}</i>` : '<i></i>').join('')}</button>`; }).join('');
    const end = () => { over = true; onKey = null; const rec = best(key, score); el.onclick = el.onpointerover = null; $('#bq').innerHTML = endScreen(rec ? 'New high score' : 'The board is full', score, `${plural(lines, 'line')} cleared. Your best is ${store.best[key]}.`, '<button class="b p" id="ag">Play again</button>'); $('#bq').onclick = null; $('#ag').onclick = begin; };
    const ask = () => {
      if (over) return; const free = tray.indexOf(null);
      if (free < 0) { onKey = null; $('#bq').onclick = null; if (!tray.some(p => room(p.sh))) return end(); $('#bq').innerHTML = `<div class="q"><h3>Your tray is full</h3><p>Pick a piece, then tap the board to place it. Fill a whole row or column to clear it.</p></div>`; return; }
      if (!q.length) q = shuffle(s.cards); const c = q.pop();
      askMC($('#bq'), c, pickSide(), s.cards, ok => { if (over) return; if (ok) { if (!lvl(c.k)) setProg(c.k, 1); const k = tray.indexOf(null); if (k >= 0) { tray[k] = { sh: SHAPES[Math.random() * SHAPES.length | 0], t: Math.random() * TILE.length | 0 }; if (sel < 0) sel = k; } msg('Piece earned'); drawTray(); } else { q.splice(Math.max(0, q.length - 3), 0, c); msg('No piece this time'); } ask(); });
    };
    const ghost = i => { cells.forEach(b => b.classList.remove('gh', 'bad')); if (sel < 0 || !tray[sel] || i == null) return; const r = i / N | 0, c = i % N, ok = fits(tray[sel].sh, r, c); tray[sel].sh.forEach(([y, x]) => { if (r + y < N && c + x < N) cells[(r + y) * N + c + x].classList.add(ok ? 'gh' : 'bad'); }); };
    const place = i => {
      if (sel < 0 || !tray[sel]) return msg(tray.some(Boolean) ? 'Pick a piece first' : 'Answer a question to earn a piece'); const r = i / N | 0, c = i % N, p = tray[sel]; if (!fits(p.sh, r, c)) return msg('It doesn\'t fit there');
      const wasFull = !tray.includes(null); p.sh.forEach(([y, x]) => g[r + y][c + x] = p.t); score += p.sh.length; tray[sel] = null; sel = tray.findIndex(Boolean); paint(); drawTray();
      const rows = g.map((x, k) => x.every(v => v >= 0) ? k : -1).filter(k => k >= 0), cols = [...Array(N).keys()].filter(k => g.every(x => x[k] >= 0)), n = rows.length + cols.length;
      if (n) { lines += n; score += n * n * 10; cells.forEach((b, k) => { if (rows.includes(k / N | 0) || cols.includes(k % N)) { b.classList.add('pop'); g[k / N | 0][k % N] = -1; } }); msg(n > 1 ? `${n} lines at once` : 'Line cleared'); later(paint, 320); } else msg('');
      if (wasFull) ask();
    };
    el.onclick = e => { const p = e.target.closest('[data-p]'), c = e.target.closest('.cell'); if (p) { sel = +p.dataset.p; drawTray(); } if (c) place(+c.dataset.c); };
    el.onpointerover = e => { const c = e.target.closest?.('.cell'); ghost(e.pointerType === 'touch' || !c ? null : +c.dataset.c); };
    paint(); drawTray(); ask(); msg('Answer to earn a piece');
  };
  intro(el, 'Azulejos', `<svg viewBox="0 0 84 84">${[0, 1, 2, 3].map(i => `<svg x="${i % 2 * 42}" y="${(i / 2 | 0) * 42}" width="42" height="42">${TILE[i]}</svg>`).join('')}</svg>`, 'Each right answer earns a painted tile piece. Place pieces on the board. A full row or column clears and scores.', store.best[key] ? 'Your best: ' + store.best[key] : '', begin);
}

/* ---------- gems ---------- */
function gGems(el, s) {
  const N = 7, key = 'gems:' + s.id, MAX = 15;
  const begin = () => {
    let moves = 8, score = 0, asked = 0, busy = false, q = []; const rnd = () => Math.random() * 4 | 0, g = Array.from({ length: N * N }, rnd);
    el.classList.add('wide'); cleanup.push(() => el.classList.remove('wide')); onKey = null;
    el.innerHTML = `<div class="hud"><span id="gp"></span><span id="gm"></span><span id="gq"></span></div><div class="duo"><div class="board" style="grid-template-columns:repeat(${N},1fr)">${g.map((_, i) => `<button class="cell" data-c="${i}"></button>`).join('')}</div><div id="bq"></div></div>`;
    const cells = $$('.cell', el), nm = ['pink diamond', 'gold circle', 'teal square', 'green triangle'];
    const hud = () => { $('#gp').textContent = plural(score, 'point'); $('#gm').textContent = plural(moves, 'move') + ' left'; $('#gq').textContent = `Question ${asked} of ${MAX}`; };
    const paint = () => { cells.forEach((b, i) => { b.className = 'cell'; if (b.dataset.g !== String(g[i])) { b.dataset.g = g[i]; b.innerHTML = gemSvg(g[i]); b.setAttribute('aria-label', nm[g[i]]); } }); hud(); };
    const group = i => { const seen = new Set([i]), st = [i]; while (st.length) { const k = st.pop(), r = k / N | 0, c = k % N; for (const [y, x] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]) { const m = y * N + x; if (y >= 0 && x >= 0 && y < N && x < N && !seen.has(m) && g[m] === g[k]) { seen.add(m); st.push(m); } } } return seen; };
    const idle = t => { onKey = null; $('#bq').onclick = null; $('#bq').innerHTML = `<div class="q"><h3>${t || 'Tap a group of matching gems'}</h3><p>Two or more touching gems of one shape clear together. A group of four or more brings a question, and a right answer gives two extra moves.</p></div>`; };
    const end = why => { busy = true; const rec = best(key, score); el.onclick = null; $('#bq').onclick = null; onKey = null; $('#bq').innerHTML = endScreen(rec ? 'New high score' : why, score, `Your best on this set is ${store.best[key]}.`, '<button class="b p" id="ag">Play again</button>'); $('#ag').onclick = begin; };
    const question = (last) => { busy = true; asked++; hud(); if (!q.length) q = shuffle(s.cards); const c = q.pop(); askMC($('#bq'), c, pickSide(), s.cards, ok => { busy = false; if (ok) { moves += 2; score += 20; if (!lvl(c.k)) setProg(c.k, 1); } hud(); if (asked >= MAX && ok && last !== 'x') { idle('Last question done. Use your remaining moves.'); } else if (moves <= 0) return end('Out of moves'); else idle(ok ? 'Two extra moves' : 'Keep going'); }); };
    el.onclick = e => {
      const b = e.target.closest('.cell'); if (!b || busy || !b.dataset.c) return; const set = group(+b.dataset.c), n = set.size;
      if (n < 2) return toast('Find two or more touching gems of the same shape');
      busy = true; moves--; score += n * n; set.forEach(k => cells[k].classList.add('pop')); hud();
      later(() => {
        for (let c = 0; c < N; c++) { const col = []; for (let r = N - 1; r >= 0; r--) if (!set.has(r * N + c)) col.push(g[r * N + c]); while (col.length < N) col.push(rnd()); for (let r = N - 1, k = 0; r >= 0; r--, k++) g[r * N + c] = col[k]; }
        if (!g.some((_, i) => group(i).size > 1)) g.forEach((_, i) => g[i] = rnd()); paint(); busy = false;
        if (asked < MAX && (n >= 4 || moves <= 0)) question(); else if (moves <= 0) end('Out of moves');
      }, 300);
    };
    paint(); idle();
  };
  intro(el, 'Gems', gemSvg(0), 'Clear groups of matching gems. Big groups bring a question, and right answers buy you more moves.', store.best[key] ? 'Your best: ' + store.best[key] : '', begin);
}

/* ---------- piñata ---------- */
function gPinata(el, s) {
  const key = 'pinata:' + s.id; let typed = false;
  const menu = () => {
    intro(el, 'Piñata', PINATA, 'Read the prompt, then pop the piñata carrying the right answer. Right answers add time, wrong ones cost three seconds.', store.best[key] ? 'Your best: ' + store.best[key] : '', begin);
    $('#gs').insertAdjacentHTML('beforebegin', `<div class="seg"><button data-ty="0" aria-pressed="${!typed}">Tap to pop</button><button data-ty="1" aria-pressed="${typed}">Type to pop</button></div>`);
    el.onclick = e => { const b = e.target.closest('[data-ty]'); if (b) { typed = b.dataset.ty === '1'; $$('[data-ty]', el).forEach(x => x.setAttribute('aria-pressed', x === b)); } };
  };
  function begin() {
    let time = 45, score = 0, streak = 0, q = [], cur = null, side = 'b', pins = [], over = false, last = performance.now(), lock = false;
    el.classList.add('wide'); cleanup.push(() => el.classList.remove('wide')); onKey = null;
    el.innerHTML = `<div class="hud"><span id="ps"></span><span id="pk" class="small"></span><span id="pt"></span></div><div class="sky"><div class="ask"><span id="pp"></span>${typed ? '<form><input type="text" id="pi" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Type the answer"></form>' : ''}</div></div>`;
    const sky = $('.sky', el), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    const hud = () => { $('#ps').textContent = plural(score, 'point'); $('#pt').textContent = Math.ceil(time) + ' s'; $('#pk').textContent = streak > 1 ? `${streak} in a row` : ''; };
    const round = () => {
      if (over) return; lock = false; if (!q.length) q = shuffle(s.cards); cur = q.pop(); side = pickSide(); $$('.pin', sky).forEach(p => p.remove());
      const W = sky.clientWidth, H = sky.clientHeight - $('.ask', sky).offsetHeight - 12, pw = W < 480 ? 116 : 150, n = W < 480 ? 4 : 5, cs = shuffle([cur, ...wrongs(cur, side, s.cards, n - 1)]);
      const cols = W < 480 ? 2 : 3, rows = Math.ceil(cs.length / cols), sp = 14 + Math.min(40, score / 8);
      pins = cs.map((c, i) => { const b = document.createElement('button'); b.className = 'pin'; b.innerHTML = PINATA + `<span lang="${langOf(c, side)}">${esc(clip(txt(c, side), 48))}</span>`; sky.append(b); const a = Math.random() * 6.3, cw = W / cols, ch = H / rows; const o = { c, b, x: (i % cols) * cw + Math.max(0, cw - pw) * Math.random(), y: (i / cols | 0) * ch + Math.random() * 8, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * .5, w: pw, h: b.offsetHeight }; b.onclick = () => shoot(o); return o; });
      pins.forEach(o => { o.x = Math.min(o.x, W - pw); o.y = Math.max(0, Math.min(o.y, H - o.h)); put(o); });
      $('#pp').textContent = txt(cur, other(side)); $('#pp').lang = langOf(cur, other(side)); if (typed) { $('#pi').value = ''; $('#pi').focus({ preventScroll: true }); }
      if (opt.auto) saySide(cur, other(side));
    };
    const put = o => o.b.style.transform = `translate(${o.x}px,${o.y}px)`;
    const shoot = o => {
      if (over || lock) return;
      if (o && bare(txt(o.c, side)) === bare(txt(cur, side))) { lock = true; o.b.classList.add('hit'); streak++; score += 10 + Math.min(10, streak); time = Math.min(60, time + 3); if (!lvl(cur.k)) setProg(cur.k, 1); hud(); later(round, 420); }
      else { streak = 0; time -= 3; hud(); if (o) o.b.classList.add('no'); else { sky.animate?.([{ transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'none' }], 200); } }
    };
    if (typed) $('.ask form', el).onsubmit = e => { e.preventDefault(); const v = $('#pi').value; if (!v.trim()) return; check(v, txt(cur, side), txt(cur, other(side))) ? shoot(pins.find(o => o.c === cur)) : (shoot(null), $('#pi').select()); };
    else onKey = e => { const n = +e.key; if (n >= 1 && n <= pins.length) shoot(pins[n - 1]); };
    const end = () => { over = true; onKey = null; const rec = best(key, score), c = cur; el.onclick = null; el.innerHTML = endScreen(rec ? 'New high score' : 'Time\'s up', score, `The last one was ${esc(c.a)}: ${esc(c.b)}. Your best on this set is ${store.best[key] ?? score}.`, '<button class="b p" id="ag">Play again</button>'); $('#ag').onclick = menu; };
    const frame = t => {
      if (over || !sky.isConnected) return; const dt = Math.min(.1, (t - last) / 1000); last = t; if (!document.hidden) time -= dt; hud(); if (time <= 0) return end();
      if (!calm) { const W = sky.clientWidth, H = sky.clientHeight - $('.ask', sky).offsetHeight - 12; for (const o of pins) { o.x += o.vx * dt; o.y += o.vy * dt; if (o.x < 0) { o.x = 0; o.vx = Math.abs(o.vx); } if (o.x > W - o.w) { o.x = W - o.w; o.vx = -Math.abs(o.vx); } if (o.y < 0) { o.y = 0; o.vy = Math.abs(o.vy); } if (o.y > H - o.h) { o.y = Math.max(0, H - o.h); o.vy = -Math.abs(o.vy); } put(o); }
        for (let i = 0; i < pins.length; i++) for (let j = i + 1; j < pins.length; j++) { const p = pins[i], r = pins[j], dx = (p.x + p.w / 2) - (r.x + r.w / 2), dy = (p.y + p.h / 2) - (r.y + r.h / 2); if (Math.abs(dx) < p.w * .95 && Math.abs(dy) < (p.h + r.h) / 2) { const k = 30 * dt; p.x += Math.sign(dx || 1) * k; r.x -= Math.sign(dx || 1) * k; p.vx = Math.abs(p.vx) * Math.sign(dx || 1); r.vx = -Math.abs(r.vx) * Math.sign(dx || 1); } } }
      requestAnimationFrame(frame);
    };
    round(); hud(); requestAnimationFrame(frame);
  }
  menu();
}
