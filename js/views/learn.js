import { DOMAINS, TOPICS, topicById, domainOf } from '../data/topics.js';
import { EXTRAS } from '../data/extras.js';
import { main, esc, crumbs } from '../util.js';
import { store } from '../store.js';
import { passed } from '../progress.js';

export function renderLearnIndex() {
  main().innerHTML = `<div class="wrap">
    ${crumbs([['Home', '#home'], ['Learn']])}
    <div class="phead">
      <h1>Learn</h1>
      <p class="tagline">Study notes for every Body of Knowledge topic, one station at a time.</p>
      <p class="intro">Each topic explains the BoK in plain language, with memory hooks and exam traps, then a “Go deeper” section built from the resources IAAP recommends on its CPACC page.</p>
      <div class="btn-row"><a class="btn" href="#learn-${TOPICS[0].id}">Start with ${esc(TOPICS[0].title)}</a><a class="btn ghost" href="#plan">See the study plan</a></div>
    </div>
    ${DOMAINS.map(d => `<section aria-labelledby="ld${d.id}">
      <h2 id="ld${d.id}"><span class="dtag ${d.cls}">${d.short} · ${d.weight}% of the exam</span><br>${esc(d.name)}</h2>
      <ul class="tiles">${TOPICS.filter(t => t.d === d.id).map(t => {
        const best = store.best(t.id);
        return `<li><div class="tile" style="--c:${d.color}">
          <h3><a href="#learn-${t.id}">${t.code} ${esc(t.title)}</a></h3>
          <p class="meta">${passed(t.id) ? '<span class="badge ok">Passed</span> ' : ''}${best == null ? 'Quiz not taken yet' : `Best quiz score ${best}/10`}</p>
        </div></li>`;
      }).join('')}</ul>
    </section>`).join('')}
  </div>`;
  return 'Learn';
}

export function renderLearn(id) {
  const tp = topicById(id);
  const d = domainOf(tp);
  const i = TOPICS.indexOf(tp);
  const prev = TOPICS[i - 1], next = TOPICS[i + 1];
  const toc = DOMAINS.map(dm => `
    <h2><span class="dtag ${dm.cls}">${dm.short}</span></h2>
    <ol>${TOPICS.filter(x => x.d === dm.id).map(x => `<li><a href="#learn-${x.id}"${x.id === id ? ' aria-current="page"' : ''}>${x.code} ${esc(x.title)}${passed(x.id) ? ' ✓<span class="sr"> (passed)</span>' : ''}</a></li>`).join('')}</ol>`).join('');
  const extra = EXTRAS[id];

  main().innerHTML = `<div class="wrap">
    ${crumbs([['Home', '#home'], ['Learn', '#learn'], [tp.title]])}
    <div class="learn">
      <nav class="toc" aria-label="Topics">${toc}</nav>
      <article class="notes">
        <div class="phead">
          <p class="dtag ${d.cls}">${d.short}: ${esc(d.name)} · ${tp.code}</p>
          <h1>${esc(tp.title)}</h1>
        </div>
        ${tp.html}
        ${extra ? `<section class="deeper" aria-labelledby="deep-h"><h2 id="deep-h">Go deeper</h2><p class="note">Beyond the BoK text, from the resources IAAP recommends. Exam questions sometimes use these details.</p>${extra}</section>` : ''}
        <div class="pager">
          <a class="btn" href="#quiz-${tp.id}">Quiz me on this topic</a>
          <span class="btn-row" style="margin:0">
            ${prev ? `<a class="btn ghost" href="#learn-${prev.id}"><span aria-hidden="true">←</span> <span class="sr">Previous topic: </span>${esc(prev.title)}</a>` : ''}
            ${next ? `<a class="btn ghost" href="#learn-${next.id}"><span class="sr">Next topic: </span>${esc(next.title)} <span aria-hidden="true">→</span></a>` : ''}
          </span>
        </div>
      </article>
    </div>
  </div>`;
  return tp.title;
}
