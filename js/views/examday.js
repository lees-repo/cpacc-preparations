import { main, crumbs } from '../util.js';

export function renderExamDay() {
  main().innerHTML = `<div class="wrap">
    ${crumbs([['Home', '#home'], ['Exam day']])}
    <div class="phead"><h1>Exam day</h1>
      <p class="tagline">What happens from registration to results, and how to use your two hours.</p>
      <p class="intro">Collected from learners who passed, especially ChelseA11y’s detailed account of a Pearson VUE test centre. Policies change, so confirm anything important with IAAP.</p></div>

    <h2>Registering</h2>
    <ol>
      <li>Create a login on the IAAP site and open the Certification Portal.</li>
      <li>When applications open (about two weeks before the exam window), submit your job title and experience. With more than a year of experience, no extra explanation is needed.</li>
      <li>Choose a test centre or online proctoring, request any accommodations, and enter your <strong>legal name</strong> exactly as on your ID.</li>
      <li>Wait for approval (about a week), then pay by card or ask for an invoice.</li>
      <li>Book your slot with <strong>Pearson VUE</strong> as soon as you can: one learner found only about 12 usable slots before the deadline.</li>
    </ol>

    <h2>At a test centre</h2>
    <ul>
      <li>Arrive early with a government-issued photo ID. Expect a digital signature, a photo (glasses off) and a <strong>palm scan</strong>, repeated before you enter the room.</li>
      <li>Staff check your pockets, sleeves and glasses. You get <strong>one</strong> small erasable board and a marker for the whole exam; earplugs or headphones are offered.</li>
      <li>When you finish, raise your hand, return the board, and do a final palm scan.</li>
    </ul>
    <h3>Online proctoring</h3>
    <ul>
      <li>Run the Pearson system test on the same computer and network days before.</li>
      <li>Clear your desk and room, close other apps, and have your ID ready.</li>
    </ul>

    <h2>The exam screen</h2>
    <div class="tablewrap"><table class="stack"><thead><tr><th scope="col">Tool</th><th scope="col">Use it to</th></tr></thead><tbody>
      <tr><th scope="row" data-l="Tool">Tutorial</th><td data-l="Use it to">Learn the keyboard shortcuts, zoom and colour themes (light and dark) before the timer matters</td></tr>
      <tr><th scope="row" data-l="Tool">Flag for review</th><td data-l="Use it to">Mark questions to come back to. Practise this in the mock exams here.</td></tr>
      <tr><th scope="row" data-l="Tool">Highlight</th><td data-l="Use it to">Mark key words such as BEST, FIRST, NOT. Highlights stay when you move around.</td></tr>
      <tr><th scope="row" data-l="Tool">Strike out</th><td data-l="Use it to">Cross out options you have ruled out. The mock exams here have a “Cross out” button for practice.</td></tr>
      <tr><th scope="row" data-l="Tool">Navigator and review screen</th><td data-l="Use it to">Jump to any question and step through all, unanswered or flagged ones. It shows status only, not the question text.</td></tr>
      <tr><th scope="row" data-l="Tool">Comment</th><td data-l="Use it to">Send IAAP a note about a confusing question</td></tr>
    </tbody></table></div>

    <h2>Using your time: the two-pass method</h2>
    <ol>
      <li><strong>First pass, about 60–70 minutes:</strong> answer everything you are sure of. Give each question at most about 90 seconds; flag the rest.</li>
      <li><strong>Second pass, about 40 minutes:</strong> return to flagged questions. Cross out wrong options and choose the best of what remains.</li>
      <li><strong>Final check, about 10 minutes:</strong> make sure nothing is blank. There is <strong>no penalty for guessing</strong>.</li>
    </ol>
    <p>Average pace: <strong>1.2 minutes per question</strong>. Don’t change a confident answer without a clear reason.</p>

    <h2>Reading the questions</h2>
    <ul>
      <li>Most questions are <strong>scenarios</strong>: “which UD principle does this show?”, “which model is this?”, “which law applies?”. Match the situation to the idea.</li>
      <li>Watch the qualifiers: <strong>BEST, MOST, PRIMARY, FIRST, NOT</strong>. Several options may be partly true; pick the best fit.</li>
      <li>People who passed describe some questions as ambiguous rather than tricky. When two answers seem right, choose the one that matches the <strong>BoK’s wording</strong>.</li>
      <li>Unfamiliar names (a medical condition, an old law) often appear as wrong options. Decide by what the option does, not whether you recognise it.</li>
      <li>It is an international exam: don’t assume the answer is the US law.</li>
    </ul>

    <h2>The final week</h2>
    <ul>
      <li>Take two or three timed mock exams and review every wrong answer.</li>
      <li>Read the cheat sheet daily; don’t start new material.</li>
      <li>Space your reviews: revisit a topic 1, 3, 7 and 14 days after first learning it.</li>
      <li>Sleep well the night before, eat a proper breakfast, and log in or arrive early.</li>
    </ul>

    <h2>After the exam</h2>
    <ul>
      <li>Results arrive by email within the window IAAP publishes; your score report on the portal shows a scaled score out of 800 and whether you were above or below average in each domain.</li>
      <li>If you don’t pass, use that domain report to focus your retake. Check IAAP for current retake rules and fees.</li>
      <li>The credential lasts 3 years; keep it with 45 education credits. CPACC plus WAS gives you CPWA.</li>
    </ul>
    <p class="srcs"><strong>Sources:</strong> <a href="https://chelsea11y.com/cpacc/logistical.html">ChelseA11y: Logistical details</a> · <a href="https://chelsea11y.com/cpacc/reflection.html">ChelseA11y: Final reflection</a> · <a href="https://cpaccexam.com/blog/how-to-pass-cpacc-exam-2026">CPACC Exam Prep: How to pass</a> · <a href="https://100daysofa11y.com/2019/12/20/a-reflection-on-my-cpacc-journey/">100 Days of A11y: Reflection</a></p>
  </div>`;
  return 'Exam day';
}
