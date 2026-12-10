import { LAWS } from '../data/laws.js';
import { NUMBERS } from '../data/cheatsheet.js';
import { DOMAINS } from '../data/topics.js';
import { main, esc, crumbs, shuffle } from '../util.js';
import { store } from '../store.js';

export function renderDrills() {
  const missed = store.missed().length;
  main().innerHTML = `<div class="wrap">
    ${crumbs([['Home', '#home'], ['Drills']])}
    <div class="phead"><h1>Drills</h1>
      <p class="tagline">Short, focused practice for the things that need memorising.</p>
      <p class="intro">Domain 3 laws and the Domain 1 statistics are where most learners lose marks. These drills turn them into quick recall games.</p></div>
    <ul class="picks" aria-label="Drills">
      <li><a class="pick pr" href="#laws"><span class="chipc" aria-hidden="true"></span><span class="pick-k">Law matrix</span><span class="pick-t">${LAWS.length} laws, treaties and standards</span><span class="pick-d">Year, place, level and key points in one table, with three recall modes: show all, hide the details, or hide the names.</span></a></li>
      <li><a class="pick py" href="#numbers"><span class="chipc" aria-hidden="true"></span><span class="pick-k">Numbers game</span><span class="pick-t">Statistics from the BoK</span><span class="pick-d">Fill in the missing number from four choices. Every disability statistic and key count, with a running score.</span></a></li>
      <li><a class="pick pl" href="#mistakes"><span class="chipc" aria-hidden="true"></span><span class="pick-k">Mistake review</span><span class="pick-t">${missed} question${missed === 1 ? '' : 's'} waiting</span><span class="pick-d">Every question you miss in a quiz or mock exam lands here until you answer it correctly.</span></a></li>
    </ul>
  </div>`;
  return 'Drills';
}

const MODES = [['all', 'Show everything'], ['names', 'Hide the details'], ['when', 'Hide names and details']];
let mode = 'all';
let levelF = 'All';

export function renderLaws() {
  const levels = ['All', ...new Set(LAWS.map(l => l[3]))];
  const rows = LAWS.filter(l => levelF === 'All' || l[3] === levelF);
  const hidden = (txt, label, i, col, ctx) => `<button type="button" class="reveal" aria-expanded="false" aria-controls="rv-${i}-${col}">Show ${label}<span class="sr"> for ${esc(ctx)}</span></button><span id="rv-${i}-${col}" hidden>${esc(txt)}</span>`;
  main().innerHTML = `<div class="wrap">
    ${crumbs([['Home', '#home'], ['Drills', '#drills'], ['Law matrix']])}
    <div class="phead"><h1>Law matrix</h1>
      <p class="intro">Every law, treaty and standard in these notes, oldest first. For each one, learn the <strong>year, place, level and main point</strong>. Then switch mode and test yourself: try to say the hidden part out loud before you reveal it.</p></div>
    <p class="flabel" id="mfl">Mode</p>
    <div class="chips" role="group" aria-labelledby="mfl">${MODES.map(([k, n]) => `<button type="button" class="chip" data-m="${k}" aria-pressed="${mode === k}">${n}</button>`).join('')}</div>
    <p class="flabel" id="lfl">Level</p>
    <div class="chips" role="group" aria-labelledby="lfl">${levels.map(l => `<button type="button" class="chip" data-l="${esc(l)}" aria-pressed="${levelF === l}">${esc(l)}</button>`).join('')}</div>
    <p class="muted" role="status">${rows.length} entries shown.</p>
    <div class="tablewrap"><table class="stack"><caption class="sr">Laws, treaties and standards, ${MODES.find(m => m[0] === mode)[1].toLowerCase()}</caption>
      <thead><tr><th scope="col">Year</th><th scope="col">Name</th><th scope="col">Where</th><th scope="col">Level</th><th scope="col">Key points</th></tr></thead>
      <tbody>${rows.map((l, i) => `<tr>
        <td data-l="Year" class="nw">${esc(l[0])}</td>
        <th scope="row" data-l="Name">${mode === 'when' ? hidden(l[1], 'name', i, 'n', l[0] + ', ' + l[2]) : esc(l[1])}</th>
        <td data-l="Where">${esc(l[2])}</td>
        <td data-l="Level">${esc(l[3])}</td>
        <td data-l="Key points">${mode === 'all' ? esc(l[4]) : hidden(l[4], 'details', i, 'd', mode === 'when' ? l[0] + ', ' + l[2] : l[1])}</td>
      </tr>`).join('')}</tbody></table></div>
    <p class="srcs">Built from the BoK and <a href="https://chelsea11y.com/cpacc/legislation.html">ChelseA11y’s legislation list</a>, which inspired the recall modes.</p>
  </div>`;
  main().querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => { mode = b.dataset.m; renderLaws(); main().querySelector(`[data-m="${mode}"]`).focus(); }));
  main().querySelectorAll('[data-l]').forEach(b => { if (b.tagName === 'BUTTON') b.addEventListener('click', () => { levelF = b.dataset.l; renderLaws(); main().querySelector(`button[data-l="${CSS.escape(levelF)}"]`).focus(); }); });
  main().querySelectorAll('.reveal').forEach(b => b.addEventListener('click', () => {
    const t = document.getElementById(b.getAttribute('aria-controls'));
    const open = b.getAttribute('aria-expanded') === 'true';
    t.hidden = open; b.setAttribute('aria-expanded', String(!open));
    b.firstChild.textContent = (open ? 'Show ' : 'Hide ') + b.firstChild.textContent.replace(/^(Show|Hide) /, '');
  }));
  return 'Law matrix';
}

export function renderNumbers() {
  const deck = shuffle(NUMBERS);
  const st = { i: 0, right: 0, done: 0, answered: false };
  main().innerHTML = `<div class="wrap qbox">
    ${crumbs([['Home', '#home'], ['Drills', '#drills'], ['Numbers game']])}
    <div class="phead"><h1>Numbers game</h1>
      <p class="intro">Pick the number that fits. ${NUMBERS.length} statistics and counts from the BoK, in random order. Inspired by <a href="https://chelsea11y.com/cpacc/demographics.html">ChelseA11y’s demographics game</a>.</p></div>
    <p class="fcount" id="ng-score"></p>
    <div id="ng"></div>
    <div id="ng-fb" class="fb" role="status" aria-live="polite"></div>
    <div class="btn-row" id="ng-btns"></div>
  </div>`;
  const area = document.getElementById('ng'), fb = document.getElementById('ng-fb'), btns = document.getElementById('ng-btns');
  const score = () => { document.getElementById('ng-score').textContent = `Card ${Math.min(st.i + 1, deck.length)} of ${deck.length} · ${st.right} of ${st.done} right${st.done ? ` (${Math.round(st.right / st.done * 100)}%)` : ''}`; };

  function show(focus) {
    const c = deck[st.i];
    const others = shuffle(NUMBERS.filter(n => n[0] !== c[0] && n[2] === c[2])).slice(0, 3).map(n => n[0]);
    while (others.length < 3) others.push(shuffle(NUMBERS.filter(n => n[0] !== c[0] && !others.includes(n[0])))[0][0]);
    const opts = shuffle([c[0], ...others]);
    st.answered = false; fb.className = 'fb'; fb.innerHTML = '';
    const d = DOMAINS.find(x => x.id === c[2]);
    area.innerHTML = `<fieldset><legend id="ng-q" tabindex="-1"><span class="dtag ${d.cls}" style="font-size:.9rem">${d.short}</span><br>${esc(c[1])}: what is the number?</legend>
      <div class="opts">${opts.map((o, k) => `<button type="button" class="opt" data-v="${esc(o)}" style="width:100%;text-align:left;font:inherit">${esc(o)}</button>`).join('')}</div></fieldset>`;
    area.querySelectorAll('[data-v]').forEach(b => b.addEventListener('click', () => pick(b)));
    btns.innerHTML = '';
    score();
    if (focus) document.getElementById('ng-q').focus();
  }
  function pick(b) {
    if (st.answered) return;
    const c = deck[st.i], ok = b.dataset.v === c[0];
    st.answered = true; st.done++; if (ok) st.right++;
    store.numbersScore(ok);
    area.querySelectorAll('[data-v]').forEach(x => {
      x.setAttribute('aria-disabled', 'true');
      if (x.dataset.v === c[0]) { x.classList.add('right'); x.insertAdjacentHTML('beforeend', '<span class="mark">Correct</span>'); }
      else if (x === b) { x.classList.add('wrong'); x.insertAdjacentHTML('beforeend', '<span class="mark">Your pick</span>'); }
    });
    fb.className = 'fb ' + (ok ? 'ok' : 'no');
    fb.innerHTML = `<strong>${ok ? 'Correct.' : 'Not quite.'}</strong>${esc(c[1])}: <strong>${esc(c[0])}</strong>.`;
    score();
    btns.innerHTML = st.i + 1 < deck.length ? '<button type="button" class="btn" id="ng-next">Next card</button>' : '<button type="button" class="btn" id="ng-again">Play again</button>';
    const n = document.getElementById('ng-next') || document.getElementById('ng-again');
    n.addEventListener('click', () => { if (st.i + 1 < deck.length) { st.i++; show(true); } else renderNumbers(); });
    n.focus();
  }
  show(false);
  return 'Numbers game';
}
