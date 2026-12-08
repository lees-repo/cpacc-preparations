import { main, esc, crumbs } from '../util.js';
import { store } from '../store.js';

const SESSIONS = [
  ['January/February 2027', '20 Jan – 17 Feb', '6 Jan', '20 Jan, 5 pm ET', '27 Jan', '11 Jan – 8 Feb', '17–31 Mar'],
  ['March/April 2027', '17 Mar – 14 Apr', '3 Mar', '17 Mar, 5 pm ET', '24 Mar', '8 Mar – 5 Apr', '19 May – 2 Jun'],
  ['May/June 2027', '19 May – 16 Jun', '5 May', '19 May, 5 pm ET', '26 May', '10 May – 7 Jun', '14–28 Jul'],
  ['July/August 2027', '14 Jul – 11 Aug', '30 Jun', '14 Jul, 5 pm ET', '21 Jul', '5 Jul – 2 Aug', '8–22 Sep'],
  ['September/October 2027', '8 Sep – 6 Oct', '25 Aug', '8 Sep, 5 pm ET', '15 Sep', '30 Aug – 27 Sep', '3–17 Nov'],
  ['November/December 2027', '10 Nov – 8 Dec', '27 Oct', '10 Nov, 5 pm ET', '17 Nov', '1–29 Nov', '5–19 Jan 2028']
];

const WEEKS = [
  ['1', '8–14 Dec', 'Models of disability. Try the 10 official IAAP sample questions before studying.', 'Create your IAAP login'],
  ['2', '15–21 Dec', 'Visual, auditory, deaf-blind; speech, language and mobility.', ''],
  ['3', '22–28 Dec', 'Cognitive, seizure, psychological, multiple; statistics and etiquette.', ''],
  ['4', '29 Dec – 4 Jan', 'Domain 2: UD vs accommodation, WCAG and buildings, 7 UD principles, UDL and UX.', ''],
  ['5', '5–11 Jan', 'Domain 3: international, regional and national laws.', 'Apply from 6 Jan'],
  ['6', '12–18 Jan', 'Domain 3: sector, procurement and ICT laws; accessibility in the organisation.', 'Check the EDE fee list'],
  ['7', '19–25 Jan', 'Mock exam 1. Review every wrong answer.', 'Pay by 27 Jan; book your date'],
  ['8', '26 Jan – 1 Feb', 'Re-study weak topics only. Cheat sheet daily.', ''],
  ['9', '2–8 Feb', 'Mock exam 2. Aim for 80% or more. Light revision.', 'Run the online exam system check'],
  ['Exam', 'about 9–12 Feb', 'Sleep well. Read each question twice. Answer every question.', '']
];

export function renderPlan() {
  main().innerHTML = `
  <div class="wrap">
    ${crumbs([['Home', '#home'], ['Study plan']])}
    <div class="phead"><h1>Study plan</h1>
    <p class="intro">Nine weeks from 8 December to an exam in mid-February, at 5–10 hours a week. Tick each week as you finish it; ticks are saved in this browser.</p></div>
    <ul class="weeks">
      ${WEEKS.map((w, i) => {
        const k = 'w' + i, done = store.planDone(k);
        return `<li class="week${done ? ' done' : ''}" id="wk-${i}">
          <span class="wk" aria-hidden="true">${esc(w[0])}</span>
          <label class="check"><input type="checkbox" data-k="${k}" ${done ? 'checked' : ''}><span><span class="dt" style="font-weight:700">${w[0] === 'Exam' ? 'Exam' : 'Week ' + esc(w[0])}, ${esc(w[1])}:</span> ${esc(w[2])}${w[3] ? ` <span class="ad">${esc(w[3])}.</span>` : ''}</span></label>
        </li>`;
      }).join('')}
    </ul>
    <h2>2027 exam sessions</h2>
    <p class="muted">From IAAP’s exam dates page, checked 8 December 2026. Confirm on the <a href="https://www.accessibilityassociation.org/exam-session-dates">official exam session dates page</a> before you apply.</p>
    <div class="tablewrap"><table class="stack">
      <thead><tr><th scope="col">Session</th><th scope="col">Exam dates</th><th scope="col">Applications open</th><th scope="col">Applications close</th><th scope="col">Payment due</th><th scope="col">Scheduling</th><th scope="col">Results</th></tr></thead>
      <tbody>${SESSIONS.map(s => `<tr>${s.map((c, i) => i === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>
    <h2>Exam facts</h2>
    <ul>
      <li>100 multiple-choice questions, 2 hours, closed book, computer-based. Extra time can be requested as an accommodation.</li>
      <li>Domain 1: 40% · Domain 2: 40% · Domain 3: 20%. Pass mark 600 on a 200–800 scale.</li>
      <li>Fees (USD): standard $510, IAAP members $410, Emerging and Developing Economy countries $170. Retake: $315 / $255 / $100. Check the official EDE country list.</li>
      <li>Needs 1 year of accessibility experience, or a new role with some accessibility responsibility.</li>
      <li>Keep it valid with 45 education credits over 3 years. CPACC + WAS = CPWA.</li>
    </ul>
  </div>`;
  main().querySelectorAll('input[data-k]').forEach(cb => cb.addEventListener('change', () => {
    store.setPlan(cb.dataset.k, cb.checked);
    cb.closest('.week').classList.toggle('done', cb.checked);
  }));
  return 'Study plan';
}
