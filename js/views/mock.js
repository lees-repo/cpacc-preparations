import { DOMAINS, TOPICS } from '../data/topics.js';
import { BANK } from '../data/bank.js';
import { main, esc, shuffle, prepare, crumbs, seeded } from '../util.js';
import { store } from '../store.js';

const dOf = q => TOPICS.find(t => t.id === q.t).d;
const byDomain = id => BANK.filter(q => dOf(q) === id);

// Four fixed papers that never share a question: each domain pool is shuffled
// once with a fixed seed and split into slices.
function fixed(k) {
  const mix = { 1: 20, 2: 20, 3: 10 };
  return DOMAINS.flatMap(d => seeded(byDomain(d.id), 2027 + d.id).slice(k * mix[d.id], (k + 1) * mix[d.id]));
}
function random(mix, sitOnly) {
  return DOMAINS.flatMap(d => shuffle(byDomain(d.id).filter(q => !sitOnly || q.s)).slice(0, mix[d.id] || 0));
}

export const MOCKS = [
  { id: '1', name: 'Mock exam 1', n: 50, mins: 60, kind: 'Fixed paper', desc: '20 + 20 + 10 questions, the same paper every time so you can measure progress.', pick: () => fixed(0) },
  { id: '2', name: 'Mock exam 2', n: 50, mins: 60, kind: 'Fixed paper', desc: 'A second fixed paper with no questions shared with the others.', pick: () => fixed(1) },
  { id: '3', name: 'Mock exam 3', n: 50, mins: 60, kind: 'Fixed paper', desc: 'A third fixed paper, again with all-new questions.', pick: () => fixed(2) },
  { id: '4', name: 'Mock exam 4', n: 50, mins: 60, kind: 'Fixed paper', desc: 'The fourth fixed paper. Save it for your final week.', pick: () => fixed(3) },
  { id: 'full', name: 'Full exam simulation', n: 100, mins: 120, kind: 'Random, full length', desc: '100 questions in 2 hours, weighted 40 / 40 / 20 exactly like the real exam. Practise your stamina.', pick: () => random({ 1: 40, 2: 40, 3: 20 }) },
  { id: 'situations', name: 'Situation practice', n: 40, mins: 48, kind: 'Random, situations only', desc: 'Only scenario questions: read a real-life situation and choose which model, principle, law or tool it matches. Weighted 16 / 16 / 8.', pick: () => random({ 1: 16, 2: 16, 3: 8 }, true) },
  { id: 'laws', name: 'Domain 3 drill', n: 30, mins: 36, kind: 'Random, one domain', desc: '30 questions on standards, laws and management only, for the area that needs the most memorising.', pick: () => random({ 3: 30 }) },
  { id: 'custom', hidden: true, name: 'Custom mock exam', n: 0, mins: 0, kind: 'Your settings', desc: '', pick: () => customPick() },
  { id: 'quick', name: 'Quick mixed test', n: 20, mins: 24, kind: 'Random, short', desc: '20 random questions from every topic. Good for a bus ride or a hostel evening.', pick: () => random({ 1: 8, 2: 8, 3: 4 }) }
];
let tick = null;
const custom = { n: 40, dom: 0 };
function customPick() {
  if (custom.dom) return random({ [custom.dom]: custom.n });
  const n1 = Math.round(custom.n * .4), n2 = Math.round(custom.n * .4);
  return random({ 1: n1, 2: n2, 3: custom.n - n1 - n2 });
}
function syncCustom() {
  const m = MOCKS.find(x => x.id === 'custom');
  const dname = custom.dom ? DOMAINS.find(d => d.id === custom.dom).short + ' only' : 'weighted 40 / 40 / 20';
  m.n = custom.n; m.mins = Math.round(custom.n * 1.2); m.desc = `${custom.n} questions, ${dname}.`;
}

export function renderMockList() {
  clearInterval(tick);
  const hist = store.mocks();
  main().innerHTML = `<div class="wrap">
    ${crumbs([['Home', '#home'], ['Mock exams']])}
    <div class="phead">
      <h1>Mock exams</h1>
      <p class="tagline">Practise under exam conditions.</p>
      <p class="intro">The real exam gives 120 minutes for 100 questions, about 1.2 minutes each; every mock keeps that pace. Answers stay hidden until you submit, you can flag questions to revisit, and you get a score for each domain. Aim for 80% or more before your exam date.</p>
    </div>
    <h2>Choose a mock exam</h2>
    <ul class="tiles">${MOCKS.filter(m => !m.hidden).map(m => {
      const best = store.best('mock-' + m.id);
      return `<li><div class="tile">
        <h3>${esc(m.name)}</h3>
        <p class="meta"><strong>${m.n} questions · ${m.mins} minutes</strong> · ${esc(m.kind)}</p>
        <p class="meta">${esc(m.desc)}</p>
        <p class="meta">${best == null ? 'Not taken yet' : `Best score ${best}%`}</p>
        <div class="btn-row"><a class="btn" href="#mock-${m.id}">Start<span class="sr"> ${esc(m.name)}</span></a></div>
      </div></li>`;
    }).join('')}</ul>
    <h2 id="cb-h">Build your own</h2>
    <form class="panel" id="cb" aria-labelledby="cb-h">
      <p class="muted" style="margin-top:0">Choose how many questions and which domain. The time limit follows the exam pace of 1.2 minutes a question.</p>
      <div class="btn-row" style="margin-top:0;align-items:end">
        <p style="margin:0"><label for="cb-n" class="flabel" style="display:block;margin:0 0 .3rem">Questions</label>
          <select id="cb-n" class="field" style="min-height:44px;font:inherit;padding:0 .6rem;border:2px solid var(--line);border-radius:10px;background:var(--surface);color:var(--text)">${[10, 20, 30, 40, 50, 60, 80, 100].map(n => `<option${n === custom.n ? ' selected' : ''}>${n}</option>`).join('')}</select></p>
        <p style="margin:0"><label for="cb-d" class="flabel" style="display:block;margin:0 0 .3rem">Domain</label>
          <select id="cb-d" style="min-height:44px;font:inherit;padding:0 .6rem;border:2px solid var(--line);border-radius:10px;background:var(--surface);color:var(--text)"><option value="0">All, weighted like the exam</option>${DOMAINS.map(d => `<option value="${d.id}"${custom.dom === d.id ? ' selected' : ''}>${d.short} only</option>`).join('')}</select></p>
        <button class="btn" type="submit">Set up this exam</button>
      </div>
    </form>
    <p><a href="#history">See every past attempt in your history</a> and review the questions again.</p>
    ${hist.length ? `<h2>Recent attempts</h2><div class="tablewrap"><table class="stack"><thead><tr><th scope="col">Date</th><th scope="col">Exam</th><th scope="col">Score</th></tr></thead><tbody>${hist.map(h => `<tr><td data-l="Date">${esc(h.date)}</td><td data-l="Exam">${esc(h.name || 'Mock exam')}</td><td data-l="Score"><strong>${h.pct}%</strong> (${h.score}/${h.total})</td></tr>`).join('')}</tbody></table></div>` : ''}
  </div>`;
  document.getElementById('cb').addEventListener('submit', e => {
    e.preventDefault();
    custom.n = +document.getElementById('cb-n').value;
    custom.dom = +document.getElementById('cb-d').value;
    const pool = custom.dom ? BANK.filter(q => dOf(q) === custom.dom).length : BANK.length;
    custom.n = Math.min(custom.n, pool);
    syncCustom();
    location.hash = 'mock-custom';
  });
  return 'Mock exams';
}

export function renderMock(id) {
  if (id === 'custom') syncCustom();
  clearInterval(tick);
  const m = MOCKS.find(x => x.id === id);
  main().innerHTML = `<div class="wrap qbox" id="mockroot">
    ${crumbs([['Home', '#home'], ['Mock exams', '#mock'], [m.name]])}
    <div class="phead"><h1>${esc(m.name)}</h1><p class="intro">${m.n} questions · ${esc(m.desc)}</p></div>
    <fieldset class="panel"><legend style="font-size:1.1rem">Time limit</legend>
      <label class="check"><input type="radio" name="tl" value="${m.mins}" checked> ${m.mins} minutes (exam pace)</label>
      <label class="check"><input type="radio" name="tl" value="${Math.round(m.mins * 1.5)}"> ${Math.round(m.mins * 1.5)} minutes (time and a half)</label>
      <label class="check"><input type="radio" name="tl" value="0"> No time limit</label>
    </fieldset>
    <div class="btn-row"><button type="button" class="btn" id="start">Start ${esc(m.name)}</button><a class="btn ghost" href="#mock">Back to mock exams</a></div>
  </div>`;
  document.getElementById('start').addEventListener('click', () => start(m, +main().querySelector('input[name=tl]:checked').value));
  return m.name;
}

function start(m, mins) {
  const qs = shuffle(m.pick()).map(q => ({ ...prepare(q), d: dOf(q) }));
  const st = { i: 0, picks: Array(qs.length).fill(null), flags: Array(qs.length).fill(false), strikes: qs.map(() => []), left: mins * 60 };
  const root = document.getElementById('mockroot');
  const answered = () => st.picks.filter(p => p != null).length;
  root.innerHTML = `
    ${crumbs([['Home', '#home'], ['Mock exams', '#mock'], [m.name]])}
    <h1 tabindex="-1" id="mh" style="margin:1rem 0 .5rem">${esc(m.name)} in progress</h1>
    <div class="mockbar">
      <span id="pos" class="muted"></span>
      ${mins ? `<span class="timer" id="timer" role="timer" aria-label="Time left"></span>` : '<span class="muted">No time limit</span>'}
      <button type="button" class="btn ghost" id="submit">Submit exam</button>
    </div>
    <p class="sr" id="tlive" aria-live="assertive"></p>
    <div id="qarea" style="margin-top:1.25rem"></div>
    <div class="btn-row">
      <button type="button" class="btn ghost" id="prev">Previous</button>
      <button type="button" class="btn ghost" id="flag" aria-pressed="false">Flag for review</button>
      <button type="button" class="btn" id="next">Next</button>
    </div>
    <h2 style="font-size:1.15rem">All questions</h2>
    <p class="muted">Shaded = answered, red dot = flagged.</p>
    <div class="qgrid" id="grid" role="group" aria-label="Go to question"></div>
    <div id="confirm"></div>`;
  document.getElementById('mh').focus();
  const area = document.getElementById('qarea');
  const pos = () => { document.getElementById('pos').textContent = `Question ${st.i + 1} of ${qs.length} · ${answered()} answered`; };

  function draw(focusQ) {
    const q = qs[st.i];
    pos();
    area.innerHTML = `<fieldset><legend id="qlegend" tabindex="-1"><span class="sr">Question ${st.i + 1}. </span>${esc(q.q)}</legend>
      <div class="opts">${q.opts.map((o, k) => { const x = st.strikes[st.i].includes(k); return `<div class="optrow"><label class="opt${x ? ' struck' : ''}"><input type="radio" name="ans" value="${k}" ${st.picks[st.i] === k ? 'checked' : ''}><span>${esc(o)}</span></label><button type="button" class="xbtn" data-x="${k}" aria-pressed="${x}" aria-label="Cross out: ${esc(o)}">${x ? 'Undo' : 'Cross out'}</button></div>`; }).join('')}</div></fieldset>
      <p class="muted" style="font-size:.93rem">“Cross out” works like the strike-out tool in the real exam: it marks options you have ruled out.</p>`;
    area.querySelectorAll('input[name=ans]').forEach(r => r.addEventListener('change', () => { st.picks[st.i] = +r.value; grid(); pos(); }));
    area.querySelectorAll('[data-x]').forEach(b => b.addEventListener('click', () => {
      const k = +b.dataset.x, a = st.strikes[st.i];
      st.strikes[st.i] = a.includes(k) ? a.filter(v => v !== k) : [...a, k];
      draw(); area.querySelector(`[data-x="${k}"]`).focus();
    }));
    const fl = document.getElementById('flag');
    fl.setAttribute('aria-pressed', String(st.flags[st.i]));
    fl.textContent = st.flags[st.i] ? 'Flagged for review' : 'Flag for review';
    document.getElementById('prev').disabled = st.i === 0;
    document.getElementById('next').disabled = st.i === qs.length - 1;
    grid();
    if (focusQ) document.getElementById('qlegend').focus();
  }
  function grid() {
    document.getElementById('grid').innerHTML = qs.map((_, k) => {
      const a = st.picks[k] != null, f = st.flags[k];
      return `<button type="button" data-k="${k}" class="${a ? 'ans' : ''}${f ? ' flag' : ''}${k === st.i ? ' cur' : ''}" aria-label="Question ${k + 1}${a ? ', answered' : ', not answered'}${f ? ', flagged' : ''}"${k === st.i ? ' aria-current="step"' : ''}>${k + 1}</button>`;
    }).join('');
  }
  document.getElementById('grid').addEventListener('click', e => { const b = e.target.closest('button[data-k]'); if (b) { st.i = +b.dataset.k; draw(true); } });
  document.getElementById('prev').addEventListener('click', () => { if (st.i > 0) { st.i--; draw(true); } });
  document.getElementById('next').addEventListener('click', () => { if (st.i < qs.length - 1) { st.i++; draw(true); } });
  document.getElementById('flag').addEventListener('click', () => { st.flags[st.i] = !st.flags[st.i]; draw(); document.getElementById('flag').focus(); });
  document.getElementById('submit').addEventListener('click', ask);

  function ask() {
    const open = qs.length - answered(), flagged = st.flags.filter(Boolean).length;
    const box = document.getElementById('confirm');
    box.innerHTML = `<div class="fb no" role="alertdialog" aria-labelledby="ch" aria-describedby="cd" style="margin-top:1.5rem">
      <h2 id="ch" tabindex="-1" style="margin-top:0;font-size:1.2rem">Submit your exam?</h2>
      <p id="cd">${open ? `You have ${open} unanswered question${open === 1 ? '' : 's'}. ` : 'All questions answered. '}${flagged ? `${flagged} flagged for review.` : ''}</p>
      <div class="btn-row"><button type="button" class="btn" id="yes">Submit now</button><button type="button" class="btn ghost" id="no">Keep working</button></div></div>`;
    document.getElementById('ch').focus();
    document.getElementById('yes').addEventListener('click', () => finish(false));
    document.getElementById('no').addEventListener('click', () => { box.innerHTML = ''; document.getElementById('submit').focus(); });
  }

  const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  if (mins) {
    const t = document.getElementById('timer');
    t.textContent = fmt(st.left);
    tick = setInterval(() => {
      if (!document.getElementById('timer')) { clearInterval(tick); return; }
      st.left--;
      t.textContent = fmt(Math.max(st.left, 0));
      t.classList.toggle('low', st.left <= 300);
      if ([600, 300, 60].includes(st.left)) document.getElementById('tlive').textContent = `${st.left / 60} minute${st.left === 60 ? '' : 's'} left.`;
      if (st.left <= 0) { clearInterval(tick); finish(true); }
    }, 1000);
  }

  function finish(timeUp) {
    clearInterval(tick);
    qs.forEach((q, k) => { if (st.picks[k] != null) store.record(q.id, st.picks[k] === q.right); });
    const score = qs.reduce((n, q, k) => n + (st.picks[k] === q.right ? 1 : 0), 0);
    const pct = Math.round(score / qs.length * 100);
    store.setBest('mock-' + m.id, pct);
    const att = { id: Date.now(), kind: 'Mock exam', name: m.name, when: Date.now(), score, total: qs.length, mins, used: mins ? mins * 60 - Math.max(st.left, 0) : null, items: qs.map((q, k) => [q.id, q.order, st.picks[k], st.flags[k] ? 1 : 0]) };
    store.addAttempt(att);
    store.addMock({ date: new Date().toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }), name: m.name, score, total: qs.length, pct });
    const byD = DOMAINS.map(d => {
      const ks = qs.map((q, k) => k).filter(k => qs[k].d === d.id);
      const s = ks.filter(k => st.picks[k] === qs[k].right).length;
      return { d, s, n: ks.length, p: ks.length ? Math.round(s / ks.length * 100) : null };
    }).filter(x => x.n);
    const weakest = byD.slice().sort((a, b) => a.p - b.p)[0];
    const byT = TOPICS.map(tp => {
      const ks = qs.map((q, k) => k).filter(k => qs[k].t === tp.id);
      return { tp, n: ks.length, wrong: ks.filter(k => st.picks[k] !== qs[k].right).length };
    }).filter(x => x.wrong).sort((a, b) => b.wrong - a.wrong).slice(0, 4);
    const wrong = qs.map((q, k) => ({ q, k })).filter(x => st.picks[x.k] !== x.q.right);
    root.innerHTML = `
      ${crumbs([['Home', '#home'], ['Mock exams', '#mock'], [m.name + ' result']])}
      <h1 tabindex="-1" id="rh" style="margin:1rem 0 .5rem">${esc(m.name)} result</h1>
      ${timeUp ? '<p class="fb no"><strong>Time is up.</strong> Your answers were submitted automatically.</p>' : ''}
      <p class="score">${pct}%</p>
      <p class="muted">Saved to your <a href="#attempt-${att.id}">history</a>, where you can review every question again later.</p>
      <p>${score} of ${qs.length} correct. ${pct >= 80 ? 'You are at the target level.' : 'The target is 80%.'}${byD.length > 1 ? ` Your weakest domain this time: <strong>${weakest.d.short}</strong>.` : ''}</p>
      ${byD.length > 1 ? `<h2>By domain</h2><div class="bars">${byD.map(x => `<div class="bar" style="--c:${x.d.color}"><span><span class="dtag ${x.d.cls}">${x.d.short}</span> (${x.s}/${x.n})</span><span class="tr" aria-hidden="true"><i style="width:${x.p}%"></i></span><b>${x.p}%</b></div>`).join('')}</div>` : ''}
      ${byT.length ? `<h2>Topics to revise first</h2><ul>${byT.map(x => `<li><a href="#learn-${x.tp.id}">${esc(x.tp.title)}</a>: ${x.wrong} wrong of ${x.n}</li>`).join('')}</ul>` : ''}
      <h2>${wrong.length ? `Questions to review (${wrong.length})` : 'No wrong answers'}</h2>
      <ol class="review">${wrong.map(({ q, k }) => {
        const tp = TOPICS.find(t => t.id === q.t);
        return `<li><p class="q">${esc(q.q)}</p>
          <p><span class="bad">${st.picks[k] == null ? 'Not answered' : 'Your answer: ' + esc(q.opts[st.picks[k]])}</span><br>Correct answer: <strong>${esc(q.opts[q.right])}</strong></p>
          <p class="muted">${esc(q.e)} <a href="#learn-${tp.id}">Notes: ${esc(tp.title)}</a></p></li>`;
      }).join('')}</ol>
      <div class="btn-row"><a class="btn" href="#mock">All mock exams</a></div>`;
    document.getElementById('rh').focus();
  }

  draw();
}
