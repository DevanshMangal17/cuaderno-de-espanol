// Course plan tracker, exam practice, and class memories.
P.camera = 'M4 8h4l2-3h4l2 3h4v11H4zM12 10a3.500 3.500 0 100 7 3.500 3.500 0 000-7z'; P.up = 'M12 16V4M7 9l5-5 5 5M4 16v4h16v-4';

/* ---------- course plan ---------- */
const sk = i => 'S:' + (i + 1), sesDone = i => lvl(sk(i)) === 3;
const evalBars = () => `<div class="ev">${EVAL.map(([t, w]) => `<div><span>${t}</span><i><b style="width:${w / 30 * 100}%"></b></i><strong>${w}%</strong></div>`).join('')}</div>`;
function vPlan() {
  const n = PLAN.filter((_, i) => sesDone(i)).length;
  view.innerHTML = `<div class="wrap"><div><h1>Course plan</h1><p class="goal">A beginner course at level A1, in ${PLAN.length} sessions.</p><p class="soft">Tick a session when you have covered it. Each one links to the matching step here.</p></div>
  <div class="tk" id="pp"></div>
  <ol class="plan">${PLAN.map(([t, st, ex], i) => `<li><button class="ses" role="checkbox" aria-checked="${sesDone(i)}" data-ses="${i}" aria-label="Session ${i + 1} covered">${sesDone(i) ? I('check') : i + 1}</button><div><h3>${esc(t)}</h3><div class="row">${st.map(k => byKey[k]).map(s => `<a class="chip ${stepDone(s) ? 'cd' : ''}" href="#step-${s.n}"><b>${stepDone(s) ? '✓' : s.n}</b>${esc(s.t)}</a>`).join('')}${ex ? `<a class="chip" href="#exam">Exam practice</a>` : ''}</div></div></li>`).join('')}</ol>
  <section class="unit"><h2>How the skills are weighted</h2>${evalBars()}<a class="b p" href="#exam" style="justify-self:start">Practise the four skills</a></section>
  <section class="unit"><h2>What you should be able to do by the end</h2><ul class="exs">${[['Introduce yourself and others', 'Name, age, nationality and job', 3], ['Hold a basic conversation', 'Routines, hobbies and interests', 'gus'], ['Use basic grammar', 'Present tense, agreement and word order', 13], ['Describe family, home and city', 'People, rooms and places', 11], ['Handle travel situations', 'Hotels, restaurants, time and directions', 18], ['Speak and listen with confidence', 'Short, everyday exchanges', 'exam']].map(([a, b, k]) => `<li><span><a href="#${k === 'exam' ? 'exam' : 'step-' + byKey[k].n}"><strong>${a}</strong></a><br><span class="soft">${b}</span></span></li>`).join('')}</ul></section></div>`;
  const bar = () => { const d = PLAN.filter((_, i) => sesDone(i)).length; $('#pp').innerHTML = `<div class="row sp"><strong>${d} of ${PLAN.length} sessions covered</strong><span class="meter" style="flex:1;max-width:320px"><i style="width:${d / PLAN.length * 100}%"></i></span><button class="b g" data-allses>${d === PLAN.length ? 'Clear all' : 'Tick all'}</button></div>`; }; bar();
  const paint = i => { const b = $(`[data-ses="${i}"]`), on = sesDone(i); b.setAttribute('aria-checked', on); b.innerHTML = on ? I('check') : i + 1; };
  view.onclick = e => { const b = e.target.closest('[data-ses]'); if (b) { const i = +b.dataset.ses; setProg(sk(i), sesDone(i) ? 0 : 3); paint(i); bar(); } if (e.target.closest('[data-allses]')) { const on = PLAN.some((_, i) => !sesDone(i)); PLAN.forEach((_, i) => { setProg(sk(i), on ? 3 : 0); paint(i); }); bar(); } };
}

/* ---------- exam practice ---------- */
function vExam() {
  const reads = STEPS.flatMap(s => (s.read || []).map(r => [s, r])), wr = STEPS.filter(s => s.write);
  view.innerHTML = `<div class="wrap lesson" style="--c:#cdbbff"><div><h1>Exam practice</h1><p class="goal">The four skills in the final evaluation, with something to practise for each.</p></div>${evalBars()}
  <section class="unit"><div class="sh"><b>1</b><h2>Reading, 30%</h2></div><p>Reread a text, then answer the questions without looking back.</p><div class="row">${reads.map(([s, r]) => `<a class="chip" href="#step-${s.n}">${esc(r.title)}</a>`).join('')}</div>${exHtml(EXAM, EXAM.ex[0])}</section>
  <section class="unit"><div class="sh"><b>2</b><h2>Listening, 20%</h2></div><p>Play each sentence and write it in Spanish. The English appears once you check.</p>${exHtml(EXAM, EXAM.ex[1])}<a class="b g" href="#listen-course" style="justify-self:start">Listen to every roadmap word</a></section>
  <section class="unit"><div class="sh"><b>3</b><h2>Speaking, 20%</h2></div><p>Read the prompt, answer aloud, then compare with the sample.</p>${SPEAK.map(([q, qe, a, ae]) => `<details class="rule exr"><summary><span class="tt"><h3 lang="es">${esc(q)}</h3><span class="small soft">${esc(qe)}</span></span></summary><p style="display:flex;gap:6px;font-size:18px">${hear(a)}<span><strong lang="es">${esc(a)}</strong><br><span class="soft">${esc(ae)}</span></span></p></details>`).join('')}<a class="b g" href="#flashcards-preguntas" style="justify-self:start">Practise the common questions</a></section>
  <section class="unit"><div class="sh"><b>4</b><h2>Writing, 20%</h2></div><p>Aim for 8 to 10 sentences. Each prompt opens in its step, and you can save what you write.</p><div class="row">${wr.map(s => `<a class="chip" href="#step-${s.n}"><b>${s.n}</b>${esc(s.write.title)}</a>`).join('')}</div></section></div>`;
  $$('.exr', view).forEach((d, i) => d.open = i < 2); EXAM.ex.forEach(x => exBind(EXAM, x, () => { }));
}

/* ---------- class memories: photos and videos ---------- */
let shared = [], assets = null, mdb = null;
const places = () => [['', 'Class memories only'], ...UNITS.map(u => ['unit-' + u.n, `Unit ${u.n}: ${u.name}`]), ...STEPS.map(s => ['step-' + s.key, `Step ${s.n}: ${s.t}`])];
const okId = s => /^[\w-]{8,64}$/.test(s || '');
const memAll = () => [...MEMORIES.map((m, i) => ({ ...m, id: 'b' + i })), ...shared].filter(m => m.src);
const memTile = m => `<figure class="mem">${m.kind === 'video' ? `<video controls preload="metadata" src="${esc(m.src)}"></video>` : m.kind === 'link' ? `<a class="vlink" href="${esc(m.src)}" target="_blank" rel="noopener">${I('play')}<span>Watch the video</span></a>` : `<button data-zoom="${esc(m.id)}" aria-label="Open photo: ${esc(m.cap)}"><img src="${esc(m.src)}" alt="${esc(m.alt || m.cap)}" loading="lazy"></button>`}<figcaption><strong>${esc(m.cap || 'Class memory')}</strong>${m.es ? `<span class="soft" lang="es">${esc(m.es)}</span>` : ''}${m.when ? `<span class="soft small">${esc(m.when)}</span>` : ''}${m.db && assets ? `<button class="lnk" data-memdel="${esc(m.id)}">Delete</button>` : ''}</figcaption></figure>`;
const memStrip = on => `<section class="unit memstrip" data-on="${on}" ${memAll().some(m => m.on === on) || assets ? '' : 'hidden'}>${memStripIn(on)}</section>`;
const memStripIn = on => { const l = memAll().filter(m => m.on === on); return `<div class="row sp"><h2>Photos and videos</h2>${assets ? `<button class="b g" data-memadd="${on}">${I('up')}Add one here</button>` : ''}</div>${l.length ? `<div class="mems">${l.map(memTile).join('')}</div>` : ''}`; };
function vMem() {
  view.innerHTML = `<div class="wrap"><div class="row sp"><div><h1>Class memories</h1><p class="goal">Recuerdos de la clase: photos and videos from our time learning Spanish.</p></div><span id="memadd"></span></div><div class="mems all" id="mems"></div></div>`; drawMem();
}
function drawMem() {
  const g = $('#mems'); if (g) { g.innerHTML = memAll().map(memTile).join(''); $('#memadd').innerHTML = assets ? `<button class="b p" data-memadd="">${I('up')}Add photo or video</button>` : ''; }
  $$('.memstrip').forEach(s => { s.innerHTML = memStripIn(s.dataset.on); s.hidden = !assets && !memAll().some(m => m.on === s.dataset.on); });
}
async function shrink(f) {
  if (f.type === 'image/gif') return f; let bm; try { bm = await createImageBitmap(f, { imageOrientation: 'from-image' }); } catch { throw { message: 'This photo type can\'t be read here. Save it as JPG or PNG and try again.' }; }
  const k = Math.min(1, 2000 / Math.max(bm.width, bm.height)), c = document.createElement('canvas'); c.width = Math.round(bm.width * k); c.height = Math.round(bm.height * k); c.getContext('2d').drawImage(bm, 0, 0, c.width, c.height);
  return new Promise((r, j) => c.toBlob(b => b ? r(b) : j({ message: 'This photo could not be prepared.' }), 'image/jpeg', .85));
}
function memForm(on) {
  dialog(`<h2>Add a photo or video</h2><label class="f">Choose a file<input type="file" id="mf" accept="image/*,video/mp4,video/webm"></label><p class="small soft">Photos are resized for you. Videos can be MP4 or WebM, up to 32 MB. For a longer video, paste a link instead.</p><label class="f">Or paste a video link<input type="text" id="mu" placeholder="https://youtu.be/..." inputmode="url"></label><label class="f">Caption<input type="text" id="mc" maxlength="140" placeholder="Our last class"></label><label class="f">When (optional)<input type="text" id="mw" maxlength="40" placeholder="December 2026"></label><label class="f">Show it in<select id="mo">${places().map(([v, t]) => `<option value="${v}" ${v === on ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label><p class="small"><strong>This site is public.</strong> Add only pictures that everyone in them is happy to share.</p><p class="fb no" id="me" role="alert"></p><div class="row"><button type="button" class="b p" id="mgo">Add</button><button type="button" class="b g" data-close>Cancel</button></div>`);
  $('#mgo').onclick = async () => {
    const f = $('#mf').files[0], u = $('#mu').value.trim(), er = t => $('#me').textContent = t, go = $('#mgo'); er('');
    if (!f && !u) return er('Choose a file or paste a link.'); if (!f && !/^https:\/\/[^\s"'<>]+$/.test(u)) return er('The link must start with https://');
    const row = { cap: $('#mc').value.trim(), when: $('#mw').value.trim(), on: $('#mo').value, at: Date.now() }; if (!row.cap) return er('Add a short caption.');
    go.disabled = true; go.textContent = 'Uploading…'; let up = null;
    try {
      if (f) { const vid = f.type.startsWith('video/'); if (vid && !/mp4|webm/.test(f.type)) throw { message: 'That video type isn\'t supported. iPhone videos are often MOV: export as MP4, or upload to YouTube and paste the link.' }; if (vid && f.size > 32 * 1048576) throw { message: 'That video is over 32 MB. Upload it to YouTube or Drive and paste the link.' }; if (!vid && !f.type.startsWith('image/')) throw { message: 'Choose a photo or a video.' }; up = await assets.upload(vid ? f : await shrink(f)); Object.assign(row, { kind: vid ? 'video' : 'photo', asset: up.id }); }
      else Object.assign(row, { kind: 'link', url: u });
      await mdb.doc('m-' + uid()).set(row); dlg.close(); toast('Added to Class memories');
    } catch (e) { if (up) assets.delete(up.id).catch(() => { }); er(e?.message || 'The upload didn\'t work. Try again.'); go.disabled = false; go.textContent = 'Add'; }
  };
}
document.addEventListener('click', e => {
  const q = s => e.target.closest?.(s); let b;
  if ((b = q('[data-memadd]'))) return memForm(b.dataset.memadd);
  if ((b = q('[data-zoom]'))) { const m = memAll().find(x => x.id === b.dataset.zoom); if (m) { dialog(`<img class="zoom" src="${esc(m.src)}" alt="${esc(m.alt || m.cap)}"><p><strong>${esc(m.cap)}</strong></p><button type="button" class="b g" data-close>Close</button>`); dlg.classList.add('wide'); dlg.addEventListener('close', () => dlg.classList.remove('wide'), { once: true }); } return; }
  if ((b = q('[data-memdel]'))) { const m = shared.find(x => x.id === b.dataset.memdel); if (m) confirmBox('Delete this from the site?', 'It disappears for everyone and can\'t be undone.', 'Delete', async () => { try { await mdb.doc(m.id).delete(); if (m.asset) await assets.delete(m.asset); toast('Deleted'); } catch { toast('It could not be deleted just now'); } }); }
});
async function memConnect() {
  try {
    if (!window.claude?.use) return; const [db, as] = await Promise.all([claude.use('db'), claude.use('assets')]); if (!db) return; mdb = db.collection('memories'); assets = as || null; if (assets) drawMem();
    mdb.onSnapshot(s => { shared = s.docs.map(d => { const v = d.data() || {}; const src = v.kind === 'link' ? (/^https:\/\/[^\s"'<>]+$/.test(v.url || '') ? v.url : '') : okId(v.asset) ? '/_blob/' + v.asset : ''; return { id: d.id, db: true, kind: ['video', 'link'].includes(v.kind) ? v.kind : 'photo', src, asset: v.asset, cap: String(v.cap || ''), when: String(v.when || ''), on: String(v.on || ''), at: +v.at || 0 }; }).sort((a, b) => b.at - a.at); drawMem(); }, () => { });
  } catch { }
}
