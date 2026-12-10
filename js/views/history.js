import { TOPICS, DOMAINS } from '../data/topics.js';
import { BANK } from '../data/bank.js';
import { main, esc, crumbs } from '../util.js';
import { store } from '../store.js';

const byId = new Map(BANK.map(q => [q.id, q]));
const fmtDate = t => new Date(t).toLocaleString(undefined, { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });
const fmtDur = s => `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, '0')} s`;
let kindF = 'All';

export function renderHistory() {
  const all = store.attempts();
  const kinds = ['All', 'Quiz', 'Mock exam', 'Mistake review'];
  const list = all.filter(a => kindF === 'All' || a.kind === kindF);
  main().innerHTML = `<div class="wrap">
    ${crumbs([['Home', '#home'], ['History']])}
    <div class="phead"><h1>History</h1>
      <p class="intro">Every quiz, mock exam and mistake review you finish is saved here with its questions, your answers and the explanations, so you can come back and review it any time. The newest 200 attempts are kept, in this browser only.</p></div>
    ${all.length ? `
    <p class="flabel" id="hfl">Show</p>
    <div class="chips" role="group" aria-labelledby="hfl">${kinds.map(k => `<button type="button" class="chip" data-k="${k}" aria-pressed="${kindF === k}">${k === 'All' ? 'All' : k === 'Quiz' ? 'Quizzes' : k === 'Mock exam' ? 'Mock exams' : 'Mistake reviews'} <small>${k === 'All' ? all.length : all.filter(a => a.kind === k).length}</small></button>`).join('')}</div>
    <div class="tablewrap"><table class="stack"><caption class="sr">Past attempts, newest first</caption>
      <thead><tr><th scope="col">Date</th><th scope="col">Type</th><th scope="col">Name</th><th scope="col">Score</th><th scope="col"><span class="sr">Action</span></th></tr></thead>
      <tbody>${list.map(a => `<tr>
        <td data-l="Date" class="nw">${esc(fmtDate(a.when))}</td>
        <td data-l="Type">${esc(a.kind)}</td>
        <th scope="row" data-l="Name">${esc(a.name)}</th>
        <td data-l="Score"><strong>${Math.round(a.score / a.total * 100)}%</strong> (${a.score}/${a.total})</td>
        <td data-l=""><a href="#attempt-${a.id}">Review<span class="sr"> ${esc(a.name)}, ${esc(fmtDate(a.when))}</span></a></td>
      </tr>`).join('')}</tbody></table></div>` : `
    <p>Nothing saved yet. Finish a <a href="#quiz">quiz</a> or a <a href="#mock">mock exam</a> and it will appear here.</p>`}
    <div class="panel" style="margin-top:1.5rem">
      <h2 style="margin-top:0;font-size:1.15rem">Where your history is kept</h2>
      <p style="margin:0">It is stored in this browser on this device. It won’t appear on another device or browser, and clearing your browsing data deletes it. The copy of this site on claude.ai and a copy on GitHub Pages keep separate histories.</p>
    </div>
  </div>`;
  main().querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => {
    kindF = b.dataset.k; renderHistory(); main().querySelector(`[data-k="${kindF}"]`).focus();
  }));
  return 'History';
}

export function renderAttempt(id, wrongOnly = false) {
  const a = store.attempt(id);
  const head = crumbs([['Home', '#home'], ['History', '#history'], [a ? a.name : 'Attempt']]);
  if (!a) {
    main().innerHTML = `<div class="wrap qbox">${head}<div class="phead"><h1>Attempt not found</h1>
      <p class="intro">It may have been cleared from this browser, or saved on another device.</p>
      <div class="btn-row"><a class="btn" href="#history">Back to history</a></div></div></div>`;
    return 'Attempt not found';
  }
  // Rebuild each question exactly as it was shown, skipping any no longer in the bank.
  const items = a.items.map(([qid, order, pick, flag]) => {
    const q = byId.get(qid);
    if (!q || !order) return null;
    const opts = order.map(i => q.o[i]);
    return { q, opts, right: order.indexOf(0), pick, flag: !!flag };
  }).filter(Boolean);
  const wrong = items.filter(x => x.pick !== x.right);
  const shown = wrongOnly ? wrong : items;
  const byD = DOMAINS.map(d => {
    const xs = items.filter(x => TOPICS.find(t => t.id === x.q.t).d === d.id);
    const s = xs.filter(x => x.pick === x.right).length;
    return { d, s, n: xs.length, p: xs.length ? Math.round(s / xs.length * 100) : 0 };
  }).filter(x => x.n);

  main().innerHTML = `<div class="wrap qbox">${head}
    <div class="phead"><p class="muted" style="margin:0">${esc(a.kind)} · ${esc(fmtDate(a.when))}</p><h1>${esc(a.name)}</h1></div>
    <p class="score">${Math.round(a.score / a.total * 100)}%</p>
    <p>${a.score} of ${a.total} correct${a.used != null ? ` · time used ${fmtDur(a.used)} of ${a.mins} min` : ''}.</p>
    ${byD.length > 1 ? `<div class="bars">${byD.map(x => `<div class="bar" style="--c:${x.d.color}"><span><span class="dtag ${x.d.cls}">${x.d.short}</span> (${x.s}/${x.n})</span><span class="tr" aria-hidden="true"><i style="width:${x.p}%"></i></span><b>${x.p}%</b></div>`).join('')}</div>` : ''}
    <p class="flabel" id="afl">Show</p>
    <div class="chips" role="group" aria-labelledby="afl">
      <button type="button" class="chip" data-w="0" aria-pressed="${!wrongOnly}">All questions <small>${items.length}</small></button>
      <button type="button" class="chip" data-w="1" aria-pressed="${wrongOnly}">Wrong or skipped only <small>${wrong.length}</small></button>
    </div>
    ${shown.length ? `<ol class="review">${shown.map(x => {
      const good = x.pick === x.right;
      const tp = TOPICS.find(t => t.id === x.q.t);
      return `<li><p class="q">${esc(x.q.q)}${x.flag ? ' <span class="badge">Flagged</span>' : ''}</p>
        <ul class="ropts">${x.opts.map((o, k) => `<li class="${k === x.right ? 'is-right' : k === x.pick ? 'is-wrong' : ''}">${esc(o)}${k === x.right ? ' <strong class="good">Correct answer</strong>' : ''}${k === x.pick && !good ? ' <strong class="bad">Your answer</strong>' : ''}${k === x.pick && good ? ' <strong class="good">(your answer)</strong>' : ''}</li>`).join('')}</ul>
        ${x.pick == null ? '<p class="bad">Not answered</p>' : ''}
        <p class="muted">${esc(x.q.e)} <a href="#learn-${tp.id}">Notes: ${esc(tp.title)}</a></p></li>`;
    }).join('')}</ol>` : '<p>No wrong answers in this attempt.</p>'}
    <div class="btn-row"><a class="btn ghost" href="#history">Back to history</a><a class="btn ghost" href="#mistakes">Practise my mistakes</a></div>
  </div>`;
  main().querySelectorAll('[data-w]').forEach(b => b.addEventListener('click', () => {
    renderAttempt(id, b.dataset.w === '1'); main().querySelector(`[data-w="${b.dataset.w}"]`).focus();
  }));
  return `${a.name} review`;
}
