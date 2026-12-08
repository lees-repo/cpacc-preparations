import { DOMAINS } from '../data/topics.js';
import { YEARS, NUMBERS, TERMS, MORE_TERMS } from '../data/cheatsheet.js';
import { main, esc, shuffle, crumbs } from '../util.js';
import { store } from '../store.js';

// Every card has a stable id so "known" marks survive reloads.
const ALL = [
  ...TERMS.map((r, i) => ({ id: 't' + i, front: r[0], back: r[1], d: r[2], kind: 'Term' })),
  ...MORE_TERMS.map((r, i) => ({ id: 'm' + i, front: r[0], back: r[1], d: r[2], kind: 'Term' })),
  ...YEARS.map((r, i) => ({ id: 'r' + i, front: r[1], back: `Year: ${r[0]}`, d: r[2], kind: 'Year' })),
  ...YEARS.map((r, i) => ({ id: 'y' + i, front: `What happened in ${r[0]}?`, back: r[1], d: r[2], kind: 'Year' })),
  ...NUMBERS.map((r, i) => ({ id: 'n' + i, front: r[1], back: r[0], d: r[2], kind: 'Number' }))
];
export const CARD_COUNT = ALL.length;

export function renderCards() {
  const st = { dom: 0, kind: 'All', hideKnown: false, deck: [], i: 0, open: false };

  main().innerHTML = `
  <div class="wrap flash">
    ${crumbs([['Home', '#home'], ['Flashcards']])}
    <div class="phead"><h1>Flashcards</h1>
    <p class="intro">${ALL.length} cards: models, conditions, assistive technology, principles, laws, years and numbers. Year cards work both ways. Say the answer out loud before you reveal it, and mark the cards you know so you can focus on the rest.</p></div>
    <div class="chips" role="group" aria-label="Domain">
      <button type="button" class="chip" data-dom="0">All domains</button>
      ${DOMAINS.map(d => `<button type="button" class="chip" data-dom="${d.id}">${d.short}</button>`).join('')}
    </div>
    <div class="chips" role="group" aria-label="Card type">
      ${['All', 'Term', 'Year', 'Number'].map(k => `<button type="button" class="chip" data-kind="${k}">${k === 'All' ? 'All types' : k + 's'}</button>`).join('')}
    </div>
    <label class="switch"><input type="checkbox" id="hideknown"> Hide cards I know</label>
    <div id="deck"></div>
  </div>`;

  const deckEl = document.getElementById('deck');

  function build() {
    st.deck = shuffle(ALL.filter(c => (!st.dom || c.d === st.dom) && (st.kind === 'All' || c.kind === st.kind) && (!st.hideKnown || !store.isKnown(c.id))));
    st.i = 0; st.open = false;
    main().querySelectorAll('[data-dom]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.dom === st.dom)));
    main().querySelectorAll('[data-kind]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.kind === st.kind)));
    draw();
  }

  function draw(focusId) {
    if (!st.deck.length) {
      deckEl.innerHTML = `<p class="fb">No cards here. ${st.hideKnown ? 'You know them all: turn off “Hide cards I know” to review again.' : ''}</p>`;
      return;
    }
    const c = st.deck[st.i];
    const d = DOMAINS.find(x => x.id === c.d);
    const known = store.isKnown(c.id);
    deckEl.innerHTML = `
      <p class="fcount" aria-live="polite">Card ${st.i + 1} of ${st.deck.length}</p>
      <div class="fcard ${d.pick}">
        <p class="kind">${d.short} · ${c.kind}</p>
        <p class="front">${esc(c.front)}</p>
        <div class="back" id="back" ${st.open ? '' : 'hidden'}>${esc(c.back)}</div>
      </div>
      <div class="btn-row">
        <button type="button" class="btn" id="reveal" aria-expanded="${st.open}" aria-controls="back">${st.open ? 'Hide answer' : 'Show answer'}</button>
        <button type="button" class="btn ghost" id="know" aria-pressed="${known}">${known ? 'Marked as known' : 'I know this'}</button>
      </div>
      <div class="btn-row" style="margin-top:.6rem">
        <button type="button" class="btn ghost" id="prev" ${st.i === 0 ? 'disabled' : ''}>Previous card</button>
        <button type="button" class="btn ghost" id="next" ${st.i === st.deck.length - 1 ? 'disabled' : ''}>Next card</button>
      </div>
      <p class="muted">Tip: left and right arrow keys move between cards; Space or Enter on “Show answer” reveals it.</p>`;
    document.getElementById('reveal').addEventListener('click', () => { st.open = !st.open; draw('reveal'); });
    document.getElementById('know').addEventListener('click', () => { store.setKnown(c.id, !store.isKnown(c.id)); draw('know'); });
    document.getElementById('prev').addEventListener('click', () => move(-1, 'prev'));
    document.getElementById('next').addEventListener('click', () => move(1, 'next'));
    if (focusId) { const el = document.getElementById(focusId); if (el && !el.disabled) el.focus(); else document.getElementById('reveal').focus(); }
  }

  function move(n, fid) {
    const j = st.i + n;
    if (j < 0 || j >= st.deck.length) return;
    st.i = j; st.open = false; draw(fid);
  }

  main().querySelectorAll('[data-dom]').forEach(b => b.addEventListener('click', () => { st.dom = +b.dataset.dom; build(); }));
  main().querySelectorAll('[data-kind]').forEach(b => b.addEventListener('click', () => { st.kind = b.dataset.kind; build(); }));
  document.getElementById('hideknown').addEventListener('change', e => { st.hideKnown = e.target.checked; build(); });
  deckEl.addEventListener('keydown', e => {
    if (e.target.matches('input')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); move(1, 'next'); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1, 'prev'); }
  });
  build();
  return 'Flashcards';
}
