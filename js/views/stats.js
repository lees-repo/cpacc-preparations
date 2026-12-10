import { DOMAINS, TOPICS } from '../data/topics.js';
import { BANK } from '../data/bank.js';
import { main, esc, crumbs } from '../util.js';
import { store } from '../store.js';
import { passed } from '../progress.js';
import { CARD_COUNT } from './cards.js';

const pct = (a, b) => b ? Math.round(a / b * 100) : null;

export function renderStats() {
  const S = store.stats();
  const tally = qs => qs.reduce((t, q) => { const r = S[q.id]; if (r) { t.seen++; t.right += r[0]; t.tries += r[1]; t.lastWrong += store.missed().includes(q.id) ? 1 : 0; } return t; }, { seen: 0, right: 0, tries: 0, lastWrong: 0 });
  const doms = DOMAINS.map(d => {
    const qs = BANK.filter(q => TOPICS.find(t => t.id === q.t).d === d.id);
    const t = tally(qs);
    return { d, pool: qs.length, ...t, acc: pct(t.right, t.tries) };
  });
  const topics = TOPICS.map(tp => {
    const qs = BANK.filter(q => q.t === tp.id), t = tally(qs);
    return { tp, pool: qs.length, ...t, acc: pct(t.right, t.tries) };
  });
  const have = doms.filter(x => x.acc != null);
  const wsum = have.reduce((s, x) => s + x.d.weight, 0);
  const ready = have.length ? Math.round(have.reduce((s, x) => s + x.acc * x.d.weight, 0) / wsum) : null;
  const weak = topics.filter(x => x.acc != null).sort((a, b) => a.acc - b.acc).slice(0, 3);
  const mocks = store.mocks(), nums = store.numbers();
  const known = store.get().known.length;
  const band = a => a == null ? 'Not started' : a >= 80 ? 'Strong' : a >= 65 ? 'Getting there' : 'Needs work';

  main().innerHTML = `<div class="wrap">
    ${crumbs([['Home', '#home'], ['Progress']])}
    <div class="phead"><h1>Progress</h1>
      <p class="intro">Built from every answer you give in quizzes and mock exams in this browser. Aim for 80% or more in every domain.</p></div>
    <div class="panel">
      <p class="score" style="margin:0">${ready == null ? '–' : ready + '%'}</p>
      <p style="margin:.3rem 0 0"><strong>Readiness estimate</strong>: your accuracy in each domain, weighted 40 / 40 / 20 like the exam. ${ready == null ? 'Answer some questions to see it.' : ready >= 80 ? 'You are at the target level.' : 'The target is 80%.'} This is a practice guide, not a prediction of your real score.</p>
    </div>
    <h2>By domain</h2>
    <div class="bars">${doms.map(x => `<div class="bar" style="--c:${x.d.color}"><span><span class="dtag ${x.d.cls}">${x.d.short}</span> (${x.seen} of ${x.pool} seen)</span><span class="tr" aria-hidden="true"><i style="width:${x.acc ?? 0}%"></i></span><b>${x.acc == null ? '–' : x.acc + '%'}</b></div>`).join('')}</div>
    ${weak.length ? `<h2>Revise these first</h2><ul>${weak.map(x => `<li><a href="#learn-${x.tp.id}">${esc(x.tp.title)}</a>: ${x.acc}% right</li>`).join('')}</ul>` : ''}
    <h2>By topic</h2>
    <div class="tablewrap"><table class="stack"><thead><tr><th scope="col">Topic</th><th scope="col">Accuracy</th><th scope="col">Questions seen</th><th scope="col">Quiz</th><th scope="col">Status</th></tr></thead>
      <tbody>${topics.map(x => `<tr>
        <th scope="row" data-l="Topic"><a href="#learn-${x.tp.id}">${x.tp.code} ${esc(x.tp.title)}</a></th>
        <td data-l="Accuracy"><span class="heat h${x.acc == null ? 'n' : x.acc >= 80 ? 3 : x.acc >= 65 ? 2 : 1}">${x.acc == null ? '–' : x.acc + '%'}</span></td>
        <td data-l="Questions seen">${x.seen} of ${x.pool}</td>
        <td data-l="Quiz">${passed(x.tp.id) ? '<span class="badge ok">Passed</span>' : store.best(x.tp.id) == null ? 'Not taken' : `Best ${store.best(x.tp.id)}/10`}</td>
        <td data-l="Status">${band(x.acc)}</td>
      </tr>`).join('')}</tbody></table></div>
    <h2>Other practice</h2>
    <ul>
      <li>Mistakes waiting for review: <strong>${store.missed().length}</strong> · <a href="#mistakes">Review them</a></li>
      <li>Flashcards marked as known: <strong>${known} of ${CARD_COUNT}</strong></li>
      <li>Numbers game: <strong>${nums.right} of ${nums.total}</strong> right${nums.total ? ` (${pct(nums.right, nums.total)}%)` : ''}</li>
      <li>Saved attempts you can review: <strong>${store.attempts().length}</strong> · <a href="#history">Open your history</a></li>
      <li>Mock exams taken: <strong>${mocks.length}</strong>${mocks.length ? `, latest ${mocks[0].pct}% on ${esc(mocks[0].name || 'a mock exam')}` : ''}</li>
    </ul>
    <h2>Start over</h2>
    <p>Clears quiz scores, answers, saved attempts, mistakes, mock history, flashcard marks and plan ticks in this browser.</p>
    <div id="reset-area"><button type="button" class="btn ghost" id="reset">Reset all progress</button></div>
  </div>`;
  document.getElementById('reset').addEventListener('click', () => {
    const a = document.getElementById('reset-area');
    a.innerHTML = `<div class="fb no" role="alertdialog" aria-labelledby="rs-h" aria-describedby="rs-d"><h3 id="rs-h" tabindex="-1" style="margin-top:0">Reset all progress?</h3><p id="rs-d">This can’t be undone.</p><div class="btn-row"><button type="button" class="btn" id="rs-yes">Yes, reset everything</button><button type="button" class="btn ghost" id="rs-no">Cancel</button></div></div>`;
    document.getElementById('rs-h').focus();
    document.getElementById('rs-yes').addEventListener('click', () => { store.reset(); renderStats(); main().querySelector('h1').focus(); });
    document.getElementById('rs-no').addEventListener('click', () => { renderStats(); document.getElementById('reset').focus(); });
  });
  return 'Progress';
}
