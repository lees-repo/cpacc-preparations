import { DOMAINS, TOPICS } from '../data/topics.js';
import { main, esc, daysUntil } from '../util.js';
import { store } from '../store.js';
import { passed, totals } from '../progress.js';
import { BANK } from '../data/bank.js';
import { CARD_COUNT } from './cards.js';
import { MOCKS } from './mock.js';

export function renderHome() {
  const days = Math.max(daysUntil(2027, 2, 17), 0);
  const tt = totals();
  const lines = DOMAINS.map(d => {
    const stops = TOPICS.filter(x => x.d === d.id);
    return `<div class="line" style="--c:${d.color}">
      <h3><span class="dtag ${d.cls}">${d.short} · ${d.weight}%</span><small>${esc(d.name)}</small></h3>
      <ol class="stops" aria-label="${d.short} stations">
        ${stops.map((s, i) => {
          const best = store.best(s.id), done = passed(s.id);
          return `<li class="stop${done ? ' done' : ''}"><a href="#learn-${s.id}">
            <span class="dot" aria-hidden="true">${done ? '✓' : i + 1}</span>
            <span class="nm">${esc(s.title)}</span>
            <span class="sc">${s.code}${best == null ? '' : ` · best ${best}/10`}${done ? ' · passed' : ''}</span>
          </a></li>`;
        }).join('')}
      </ol>
    </div>`;
  }).join('');

  main().innerHTML = `<div class="wrap">
  <section class="land" aria-labelledby="home-h1">
    <h1 id="home-h1">CPACC Prep</h1>
    <p class="tagline">Pocket-sized study cards for the IAAP CPACC exam. Pick what you want to learn today.</p>
    <p class="count"><b>${days}</b> days left in the January–February 2027 exam window · ${tt.done} of ${tt.all} stations passed</p>
    <ul class="picks" aria-label="Sections">
      <li><a class="pick py" href="#learn"><span class="chipc" aria-hidden="true"></span><span class="pick-k">Learn</span><span class="pick-t">Plain-language study notes</span><span class="pick-d">All 13 Body of Knowledge topics with memory hooks, exam traps and “go deeper” notes from W3C and other IAAP-recommended resources.</span></a></li>
      <li><a class="pick pr" href="#quiz"><span class="chipc" aria-hidden="true"></span><span class="pick-k">Quiz me</span><span class="pick-t">Ten questions at a time</span><span class="pick-d">${BANK.length} original questions in the style of the official samples, including ${BANK.filter(q => q.s).length} real-life situations. Score 8 of 10 to fill a station and open the next.</span></a></li>
      <li><a class="pick pl" href="#mock"><span class="chipc" aria-hidden="true"></span><span class="pick-k">Mock exams</span><span class="pick-t">Timed, weighted like the real thing</span><span class="pick-d">${MOCKS.filter(m => !m.hidden).length} ready-made mock exams plus your own custom one, including fixed 50-question papers and a full 100-question, 2-hour simulation with a domain breakdown.</span></a></li>
      <li><a class="pick pg" href="#flashcards"><span class="chipc" aria-hidden="true"></span><span class="pick-k">Flashcards</span><span class="pick-t">Terms, laws, years, numbers</span><span class="pick-d">${CARD_COUNT} cards you can filter by domain and type. Mark what you know and drill the rest.</span></a></li>
      <li><a class="pick pb" href="#cheatsheet"><span class="chipc" aria-hidden="true"></span><span class="pick-k">Cheat sheet</span><span class="pick-t">Everything to memorise</span><span class="pick-d">Every year, number and key term on one searchable page. Read it daily in the final two weeks.</span></a></li>
      <li><a class="pick pr" href="#drills"><span class="chipc" aria-hidden="true"></span><span class="pick-k">Drills</span><span class="pick-t">Laws, numbers, mistakes</span><span class="pick-d">A law matrix with hide-and-recall modes, a statistics game, and a queue of every question you have missed.</span></a></li>
      <li><a class="pick pg" href="#progress"><span class="chipc" aria-hidden="true"></span><span class="pick-k">Progress</span><span class="pick-t">Know your weak spots</span><span class="pick-d">Accuracy by domain and topic, a readiness estimate weighted like the exam, and what to revise first.</span></a></li>
      <li><a class="pick pl" href="#examday"><span class="chipc" aria-hidden="true"></span><span class="pick-k">Exam day</span><span class="pick-t">Logistics and strategy</span><span class="pick-d">Registration, check-in, the exam screen’s tools, the two-pass time plan and how to read tricky questions.</span></a></li>
      <li><a class="pick ps" href="#plan"><span class="chipc" aria-hidden="true"></span><span class="pick-k">Study plan</span><span class="pick-t">Nine weeks to February</span><span class="pick-d">A week-by-week checklist, the 2027 exam session dates, fees and the exam format.</span></a></li>
    </ul>
  </section>
  <section class="routes" aria-labelledby="map-h">
    <h2 id="map-h">Your route map</h2>
    <p>Each domain is a line and each topic a station. Read the notes, then pass the station’s quiz to fill it in.</p>
    ${lines}
    <p class="term"><span aria-hidden="true">EXAM</span><span>Terminus: 100 questions, 2 hours, pass mark 600 on a 200–800 scale.</span></p>
  </section>
  <section class="routes" aria-labelledby="how-h">
    <h2 id="how-h">How to study each topic</h2>
    <ol>
      <li><strong>Read</strong> the topic notes once, slowly, including “Go deeper”.</li>
      <li><strong>Close them and recall</strong>: say or write everything you remember.</li>
      <li><strong>Check</strong> what you missed and re-read only that part.</li>
      <li><strong>Take the quiz.</strong> Each attempt draws 10 of the topic’s 20 questions.</li>
      <li><strong>Revise</strong> the next day, after three days and after a week, with flashcards.</li>
    </ol>
  </section>
  </div>`;
  return null;
}
