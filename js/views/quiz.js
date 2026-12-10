import { DOMAINS, TOPICS, topicById, domainOf } from '../data/topics.js';
import { BANK } from '../data/bank.js';
import { main, esc, shuffle, prepare, crumbs } from '../util.js';
import { store, PASS } from '../store.js';
import { passed, unlocked } from '../progress.js';

const PER = 10;
let domFilter = 0;

export function renderQuizList() {
  const count = id => BANK.filter(q => q.t === id).length;
  const show = DOMAINS.filter(d => !domFilter || d.id === domFilter);
  main().innerHTML = `<div class="wrap">
    ${crumbs([['Home', '#home'], ['Quiz me']])}
    <div class="phead">
      <h1>Quiz me</h1>
      <p class="intro">${BANK.length} multiple-choice questions written in the style of IAAP’s public sample questions: four options, one best answer. Some test facts; others describe a real-life situation and ask which idea it matches, like the questions people find hardest on the real exam. Each topic has ${count(TOPICS[0].id)} questions and every attempt draws ${PER}, always including at least 4 situations. Score ${PASS} or more to pass; along each domain line, passing a station opens the next.</p>
    </div>
    <p class="flabel" id="dfl">Domain</p>
    <div class="chips" role="group" aria-labelledby="dfl">
      <button type="button" class="chip" data-d="0" aria-pressed="${domFilter === 0}">All</button>
      ${DOMAINS.map(d => {
        const sets = TOPICS.filter(t => t.d === d.id);
        return `<button type="button" class="chip" data-d="${d.id}" aria-pressed="${domFilter === d.id}">${d.short} <small>${sets.filter(s => passed(s.id)).length}/${sets.length} passed</small></button>`;
      }).join('')}
    </div>
    <label class="switch"><input type="checkbox" id="unlockall" ${store.unlockAll() ? 'checked' : ''}> Open all quizzes (free practice, skips the unlock order)</label>
    ${show.map(d => {
      const sets = TOPICS.filter(t => t.d === d.id);
      return `<section aria-labelledby="qd${d.id}">
      <h2 id="qd${d.id}"><span class="dtag ${d.cls}">${d.short} · ${d.weight}%</span><br>${esc(d.name)}</h2>
      <ul class="tiles">${sets.map((s, i) => {
        const best = store.best(s.id), ok = passed(s.id), open = unlocked(s.id);
        return `<li><div class="tile" style="--c:${d.color}">
          <h3>${s.code} ${esc(s.title)}</h3>
          <p class="meta">${ok ? `<span class="badge ok">Passed</span> best ${best}/10` : best != null ? `Best ${best}/10 · need ${PASS} to pass` : open ? `Not started · ${count(s.id)} questions in the pool` : `Locked: pass “${esc(sets[i - 1].title)}” first`}</p>
          <div class="btn-row">${open ? `<a class="btn${ok ? ' ghost' : ''}" href="#quiz-${s.id}">${best == null ? 'Start' : 'Retake'}<span class="sr">: ${esc(s.title)} quiz</span></a>` : ''}<a class="btn ghost" href="#learn-${s.id}">Notes<span class="sr">: ${esc(s.title)}</span></a></div>
        </div></li>`;
      }).join('')}</ul></section>`;
    }).join('')}
  </div>`;
  main().querySelectorAll('[data-d]').forEach(b => b.addEventListener('click', () => {
    domFilter = +b.dataset.d; renderQuizList();
    main().querySelector(`[data-d="${domFilter}"]`).focus();
  }));
  document.getElementById('unlockall').addEventListener('change', e => {
    store.setUnlockAll(e.target.checked); renderQuizList(); document.getElementById('unlockall').focus();
  });
  return 'Quiz me';
}

export function renderQuiz(id) {
  const tp = topicById(id);
  const d = domainOf(tp);
  const head = `${crumbs([['Home', '#home'], ['Quiz me', '#quiz'], [tp.title]])}`;
  if (!unlocked(id)) {
    main().innerHTML = `<div class="wrap qbox">${head}<div class="phead"><h1>This quiz is locked</h1>
      <p class="intro">Pass the previous quiz on the ${d.short} line first, or turn on “Open all quizzes” on the Quiz me page.</p>
      <div class="btn-row"><a class="btn" href="#quiz">Back to Quiz me</a><a class="btn ghost" href="#learn-${tp.id}">Read the notes</a></div></div></div>`;
    return tp.title + ' quiz';
  }
  // Each attempt mixes at least 4 situation questions with recall questions.
  const pool = BANK.filter(q => q.t === id);
  const sit = shuffle(pool.filter(q => q.s)).slice(0, 4);
  const qs = shuffle([...sit, ...shuffle(pool.filter(q => !sit.includes(q))).slice(0, PER - sit.length)]).map(prepare);
  main().innerHTML = `<div class="wrap qbox">${head}
    <div class="phead"><p class="dtag ${d.cls}">${d.short} · ${tp.code}</p><h1>${esc(tp.title)} quiz</h1></div>
    <div id="qarea"></div>
    <div id="fb" class="fb" role="status" aria-live="polite"></div>
    <div class="btn-row" id="qbtns"></div>
  </div>`;
  run(qs, { id, tp, again: () => renderQuiz(id) });
  return tp.title + ' quiz';
}

// Review questions answered wrongly anywhere on the site.
export function renderMistakes() {
  const ids = store.missed();
  const head = crumbs([['Home', '#home'], ['Drills', '#drills'], ['Mistake review']]);
  if (!ids.length) {
    main().innerHTML = `<div class="wrap qbox">${head}<div class="phead"><h1>Mistake review</h1>
      <p class="intro">No mistakes saved yet. Every question you get wrong in a quiz or mock exam lands here, and leaves once you answer it correctly.</p>
      <div class="btn-row"><a class="btn" href="#quiz">Take a quiz</a><a class="btn ghost" href="#mock">Take a mock exam</a></div></div></div>`;
    return 'Mistake review';
  }
  const qs = shuffle(BANK.filter(q => ids.includes(q.id))).slice(0, 20).map(prepare);
  main().innerHTML = `<div class="wrap qbox">${head}
    <div class="phead"><h1>Mistake review</h1><p class="intro">${ids.length} question${ids.length === 1 ? '' : 's'} you got wrong before. This round has ${qs.length}. Answer one correctly and it leaves the queue.</p></div>
    <div id="qarea"></div>
    <div id="fb" class="fb" role="status" aria-live="polite"></div>
    <div class="btn-row" id="qbtns"></div>
  </div>`;
  run(qs, { again: () => renderMistakes() });
  return 'Mistake review';
}

function run(qs, opt) {
  const st = { i: 0, picks: [], checked: false };
  const area = document.getElementById('qarea'), fb = document.getElementById('fb'), btns = document.getElementById('qbtns');

  function show() {
    const q = qs[st.i];
    st.checked = false; fb.className = 'fb'; fb.innerHTML = '';
    area.innerHTML = `
      <div class="qhead"><p class="muted" id="qn" style="margin:0">Question ${st.i + 1} of ${qs.length}</p></div>
      <div class="meter" aria-hidden="true"><i style="width:${(st.i / qs.length) * 100}%"></i></div>
      <fieldset aria-describedby="qn"><legend id="qlegend" tabindex="-1">${esc(q.q)}</legend>
        <div class="opts">${q.opts.map((o, k) => `<label class="opt" id="o${k}"><input type="radio" name="ans" value="${k}"><span>${esc(o)}</span><span class="mark"></span></label>`).join('')}</div>
      </fieldset>`;
    btns.innerHTML = `<button class="btn" id="go" type="button">Check answer</button>`;
    document.getElementById('go').addEventListener('click', act);
  }

  function act() {
    const go = document.getElementById('go');
    if (!st.checked) {
      const sel = area.querySelector('input[name=ans]:checked');
      if (!sel) { fb.className = 'fb no'; fb.innerHTML = '<strong>Choose an answer first.</strong>'; return; }
      const q = qs[st.i], pick = +sel.value, ok = pick === q.right;
      st.picks[st.i] = pick; st.checked = true;
      store.record(q.id, ok);
      area.querySelectorAll('input[name=ans]').forEach(r => { r.disabled = true; });
      const rl = document.getElementById('o' + q.right);
      rl.classList.add('right'); rl.querySelector('.mark').textContent = 'Correct answer';
      if (!ok) { const wl = document.getElementById('o' + pick); wl.classList.add('wrong'); wl.querySelector('.mark').textContent = 'Your answer'; }
      fb.className = 'fb ' + (ok ? 'ok' : 'no');
      fb.innerHTML = `<strong>${ok ? 'Correct.' : 'Not quite. The answer is: ' + esc(q.opts[q.right])}</strong>${esc(q.e)}`;
      go.textContent = st.i + 1 < qs.length ? 'Next question' : 'See my score';
    } else if (st.i + 1 < qs.length) {
      st.i++; show(); document.getElementById('qlegend').focus();
    } else results();
  }

  function results() {
    const score = qs.reduce((n, q, k) => n + (st.picks[k] === q.right ? 1 : 0), 0);
    const tp = opt.tp;
    if (tp) store.setBest(opt.id, score);
    const att = { id: Date.now(), kind: tp ? 'Quiz' : 'Mistake review', name: tp ? tp.title : 'Mistake review', when: Date.now(), score, total: qs.length, items: qs.map((q, k) => [q.id, q.order, st.picks[k] ?? null]) };
    store.addAttempt(att);
    const ok = score >= Math.ceil(qs.length * PASS / 10);
    const line = tp ? TOPICS.filter(t => t.d === tp.d) : [];
    const nextT = tp ? line[line.indexOf(tp) + 1] : null;
    fb.className = 'fb'; fb.innerHTML = '';
    area.innerHTML = `
      <h2 id="res" tabindex="-1" style="margin-top:0">Your score</h2>
      <p class="score">${score}/${qs.length}</p>
      <p>${!tp ? `${store.missed().length} question${store.missed().length === 1 ? '' : 's'} left in your mistakes queue.` : ok ? `<strong>Passed.</strong> ${nextT ? `“${esc(nextT.title)}” is now open.` : 'You have finished this domain line.'}` : `You need ${PASS} to pass. Re-read the notes for the questions you missed, then try again; you will get a new mix of questions.`}</p>
      <p class="muted">Saved to your <a href="#attempt-${att.id}">history</a>, so you can review this attempt again later.</p>
      <h3>Review</h3>
      <ol class="review">${qs.map((q, k) => {
        const good = st.picks[k] === q.right;
        const qt = TOPICS.find(t => t.id === q.t);
        return `<li><p class="q">${esc(q.q)}</p>
          ${tp ? '' : `<p class="muted">Topic: <a href="#learn-${qt.id}">${esc(qt.title)}</a></p>`}
          <p><span class="${good ? 'good' : 'bad'}">${good ? 'Correct' : 'Wrong'}</span> · Your answer: ${esc(q.opts[st.picks[k]])}${good ? '' : `<br>Correct answer: <strong>${esc(q.opts[q.right])}</strong>`}</p>
          <p class="muted">${esc(q.e)}</p></li>`;
      }).join('')}</ol>`;
    btns.innerHTML = `<button class="btn" type="button" id="again">Try again</button>
      ${!tp ? '' : ok && nextT ? `<a class="btn ghost" href="#learn-${nextT.id}">Next topic: ${esc(nextT.title)}</a>` : `<a class="btn ghost" href="#learn-${tp.id}">Re-read the notes</a>`}
      <a class="btn ghost" href="${tp ? '#quiz' : '#drills'}">${tp ? 'All quizzes' : 'All drills'}</a>`;
    document.getElementById('again').addEventListener('click', () => {
      opt.again(); const h = main().querySelector('h1'); h.setAttribute('tabindex', '-1'); h.focus();
    });
    document.getElementById('res').focus();
  }

  show();
}
