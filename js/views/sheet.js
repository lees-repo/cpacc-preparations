import { DOMAINS } from '../data/topics.js';
import { YEARS, NUMBERS, TERMS, MORE_TERMS } from '../data/cheatsheet.js';
import { main, esc, crumbs } from '../util.js';

const tag = d => { const x = DOMAINS.find(y => y.id === d); return `<span class="dtag ${x.cls}">${x.short}</span>`; };

export function renderSheet() {
  main().innerHTML = `
  <div class="wrap">
    ${crumbs([['Home', '#home'], ['Cheat sheet']])}
    <div class="phead"><h1>Cheat sheet</h1>
    <p class="intro">Every year, number and key term in one place. Read it daily in the last two weeks before the exam.</p></div>
    <label for="sq" class="flabel" style="display:block">Filter the tables (for example “EU”, “1999” or “model”)</label>
    <input type="search" class="field" id="sq" autocomplete="off">
    <p id="sqcount" class="muted" role="status" aria-live="polite"></p>
    <h2 id="yh">Years in order</h2>
    <div class="tablewrap"><table class="stack" aria-labelledby="yh"><thead><tr><th scope="col">Year</th><th scope="col">What happened</th><th scope="col">Domain</th></tr></thead>
      <tbody>${YEARS.map(r => `<tr><th scope="row" data-l="Year" class="nw">${esc(r[0])}</th><td data-l="What happened">${esc(r[1])}</td><td data-l="Domain">${tag(r[2])}</td></tr>`).join('')}</tbody></table></div>
    <h2 id="nh">Numbers</h2>
    <div class="tablewrap"><table class="stack" aria-labelledby="nh"><thead><tr><th scope="col">Number</th><th scope="col">Meaning</th><th scope="col">Domain</th></tr></thead>
      <tbody>${NUMBERS.map(r => `<tr><th scope="row" data-l="Number">${esc(r[0])}</th><td data-l="Meaning">${esc(r[1])}</td><td data-l="Domain">${tag(r[2])}</td></tr>`).join('')}</tbody></table></div>
    <h2 id="th">Key terms</h2>
    <div class="tablewrap"><table class="stack" aria-labelledby="th"><thead><tr><th scope="col">Term</th><th scope="col">Meaning</th><th scope="col">Domain</th></tr></thead>
      <tbody>${[...TERMS, ...MORE_TERMS].map(r => `<tr><th scope="row" data-l="Term">${esc(r[0])}</th><td data-l="Meaning">${esc(r[1])}</td><td data-l="Domain">${tag(r[2])}</td></tr>`).join('')}</tbody></table></div>
  </div>`;

  const q = document.getElementById('sq');
  const count = document.getElementById('sqcount');
  const rows = [...main().querySelectorAll('tbody tr')];
  q.addEventListener('input', () => {
    const v = q.value.trim().toLowerCase();
    let n = 0;
    rows.forEach(r => { const hit = !v || r.textContent.toLowerCase().includes(v); r.hidden = !hit; if (hit) n++; });
    count.textContent = v ? `${n} matching row${n === 1 ? '' : 's'}` : '';
  });
  return 'Cheat sheet';
}
