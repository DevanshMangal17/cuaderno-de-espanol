// Routing and page-wide events. Runs last.
function route() {
  cleanup.forEach(f => f()); cleanup = []; onKey = null; hush(); fcBusy = false; lessonBusy = false; list.filter = 'all'; drawTerms = () => { };
  document.body.classList.remove('study'); if (dlg.open) dlg.close(); view.onclick = null;
  const h = decodeURIComponent(location.hash.slice(1)) || 'home', m = /^([a-z]+)-(.+)$/.exec(h);
  $('#side').classList.remove('open'); $('#menuBtn').setAttribute('aria-expanded', 'false');
  let cur = h;
  if (m && MODES[m[1]]) vStudy(m[1], m[2]);
  else if (h === 'home') vHome();
  else if (/^unit-[1-7]$/.test(h)) vUnit(+m[2]);
  else if (h === 'mine') vMine();
  else if (h === 'roadmap') vRoad();
  else if (h === 'lectures') vLectures();
  else if (h === 'plan') vPlan();
  else if (h === 'exam') vExam();
  else if (h === 'memories') vMem();
  else if (/^step-\d+$/.test(h) && STEPS[m[2] - 1]) { vStep(+m[2]); cur = 'roadmap'; }
  else if (h === 'starred' || h === 'all') vSet(h);
  else if (m?.[1] === 'set') { vSet(m[2]); const u = UNITS.find(u => u.sets.includes(m[2]) || u.n === SETS[m[2]]?.unit); cur = u ? 'unit-' + u.n : m[2].startsWith('l-') ? 'lectures' : m[2].startsWith('p-') ? 'roadmap' : 'mine'; }
  else if (m?.[1] === 'edit') { vEdit(m[2]); cur = 'mine'; }
  else if (m?.[1] === 'note') { vNote(m[2]); cur = 'mine'; }
  else { vHome(); cur = 'home'; }
  if (!document.body.classList.contains('study')) view.insertAdjacentHTML('beforeend', '<footer class="credit"><p>Based on the notes and teachings of <strong>Kunjan Modi</strong></p><p>Web app created by <strong>Devansh Mangal</strong>, with the help of AI</p></footer>');
  sidebar(cur);
}
addEventListener('hashchange', () => { $('#q').value = ''; route(); newUnit = ''; scrollTo(0, 0); });
document.addEventListener('keydown', e => { if (!dlg.open) onKey?.(e); });
document.addEventListener('click', e => {
  const t = e.target, get = s => t.closest?.(s); let b;
  if ((b = get('[data-star]'))) { const k = b.dataset.star, on = !starred(k); setProg(k, null, on ? 1 : 0); $$('[data-star]').filter(x => x.dataset.star === k).forEach(x => { x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); }); return; }
  if ((b = get('[data-say]'))) { const c = CARD[b.dataset.say]; if (c) { b.classList.add('speaking'); saySide(c, b.dataset.side).then(() => b.classList.remove('speaking')); } return; }
  if ((b = get('.veil'))) return b.classList.remove('veil');
  if ((b = get('[data-list]'))) { const [k, v] = b.dataset.list.split(':'); list[k] = v; return drawTerms(); }
  if ((b = get('[data-newset]'))) { newUnit = b.dataset.newset; location.hash = 'edit-new'; return; }
  if ((b = get('[data-newnote]'))) { newUnit = b.dataset.newnote; location.hash = 'note-new'; return; }
  if ((b = get('[data-copy]'))) { const s = SETS[b.dataset.copy], id = 'my-' + uid(), u = UNITS.find(u => u.sets.includes(s.id)); putDoc(id, { type: 'set', title: s.title + ' (my copy)', sub: s.en, unit: u?.n || '', la: s.cards[0].al, lb: s.cards[0].bl, cards: s.cards.map(c => ({ i: uid(), a: c.a, b: c.b, e: c.e })) }); toast('Copied. Edit it however you like.'); location.hash = 'edit-' + id; return; }
  if ((b = get('[data-readnote]'))) { const n = store.docs[b.dataset.readnote]; return void say(n.text, 'es'); }
  if ((b = get('[data-ac]'))) { const i = $('#' + b.parentNode.dataset.for), p = i.selectionStart ?? i.value.length; i.setRangeText(b.dataset.ac, p, i.selectionEnd ?? p, 'end'); i.dispatchEvent(new Event('input', { bubbles: true })); return i.focus(); }
  if (get('[data-sound]')) { e.preventDefault(); return soundDialog(); }
  if (get('[data-close]')) return dlg.close();
  if (!get('#side') && !get('#menuBtn')) $('#side').classList.remove('open');
});
document.addEventListener('change', e => { if (e.target.id === 'lsort') { list.sort = e.target.value; drawTerms(); } });
$('#menuBtn').innerHTML = I('menu'); $('#sIcon').innerHTML = I('search'); $('#addBtn').insertAdjacentHTML('afterbegin', I('plus')); $('#addBtn').setAttribute('aria-label', 'Add your own set');
$('#menuBtn').onclick = () => { const o = $('#side').classList.toggle('open'); $('#menuBtn').setAttribute('aria-expanded', o); };
let sT; $('#q').oninput = e => { clearTimeout(sT); sT = setTimeout(() => { const v = e.target.value; if (v.trim().length > 1) { if (!/^#(edit|note)-/.test(location.hash)) { cleanup.forEach(f => f()); cleanup = []; onKey = null; hush(); drawTerms = () => { }; vSearch(v); } } else if (!v.trim()) route(); }, 160); };
$('#searchForm').onsubmit = e => e.preventDefault();
build();
const boot = () => { route(); connect(); (async () => { try { tts = await window.claude?.use?.('tts') || null; } catch { } })(); };
boot();
memConnect();
