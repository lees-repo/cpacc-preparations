import { main, crumbs } from '../util.js';

const R = [
  ['Official from IAAP', [
    ['CPACC Body of Knowledge (2023, PDF)', 'https://www.accessibilityassociation.org/sfsites/c/resource/CPACCBoK', 'The source for every exam question. Skim it once in your final weeks.'],
    ['CPACC Body of Knowledge audio playlist', 'https://www.youtube.com/playlist?list=PL8nIY-v0zG72NYdCzIeGzC0R8nj8rV84G', 'The BoK read aloud; good for travel time.'],
    ['CPACC sample questions', 'https://www.accessibilityassociation.org/cpacc-sample-exam-questions', 'Ten official questions showing the real style.'],
    ['CPACC Content Outline', 'https://www.accessibilityassociation.org/cpacc-certification-content-outline', 'What each domain covers and how it is weighted.'],
    ['Exam session dates', 'https://www.accessibilityassociation.org/exam-session-dates', 'Application, payment, scheduling and results dates.']
  ]],
  ['W3C Web Accessibility Initiative', [
    ['How People with Disabilities Use the Web', 'https://www.w3.org/WAI/people-use-web/', 'User stories, abilities and barriers, and the tools people use. Read all of it.'],
    ['Introduction to Web Accessibility', 'https://www.w3.org/WAI/fundamentals/accessibility-intro/', 'Definition, why it matters, the business case, evaluation.'],
    ['Essential Components of Web Accessibility', 'https://www.w3.org/WAI/fundamentals/components/', 'The 7 components and how WCAG, ATAG and UAAG fit together.'],
    ['Web Accessibility and Older People', 'https://www.w3.org/WAI/older-users/', 'How ageing overlaps with disability needs.'],
    ['Web Accessibility Perspectives videos', 'https://www.w3.org/WAI/perspective-videos/', 'Short videos showing who benefits from each feature.'],
    ['Shared experiences: disabilities and mobile', 'https://www.w3.org/WAI/standards-guidelines/shared-experiences/', 'Barriers that mobile users and people with disabilities have in common.']
  ]],
  ['Study guides and practice', [
    ['Full CPACC Study Guide video (Derek Mei, about 1 hour 35 minutes)', 'https://www.youtube.com/watch?v=a01vcZMTJqU', 'Walks through all three domains with chapters; watch it once as a review.'],
    ['100 Days of A11y: CPACC study blog', 'https://100daysofa11y.com/cpacc/', 'Amy Carney’s 19 posts, especially the two laws posts and organisational management.'],
    ['CPACC Quizlet flashcards', 'https://quizlet.com/492496278/cpacc-exam-flash-cards/', 'A second set of flashcards from another learner.'],
    ['CPACC Jeopardy review game', 'https://jeopardylabs.com/play/cpacc-final-review-3', 'A fun final review across laws, UD, AT, ICT and UDL.'],
    ['WAG handouts and recordings (Georgia Tech)', 'https://www.amacusg.gatech.edu/wag/Handouts_and_Recordings', 'Web accessibility group handouts on development topics.']
  ]]
];

export function renderResources() {
  main().innerHTML = `<div class="wrap">
    ${crumbs([['Home', '#home'], ['Resources']])}
    <div class="phead"><h1>Resources</h1>
    <p class="intro">The free materials IAAP lists on its CPACC page, with a note on how to use each. This site’s “Go deeper” notes are built from them.</p></div>
    ${R.map(([h, items]) => `<h2>${h}</h2><ul class="results">${items.map(([n, u, d]) => `<li><a href="${u}">${n}</a><p>${d}</p></li>`).join('')}</ul>`).join('')}
    <h2>Tips from people who passed</h2>
    <ul>
      <li>Give yourself enough time: one learner who studied for 45 days later felt 70 to 100 days would have been better.</li>
      <li>Learn the ideas, not just the words; the exam rewords things. A matrix of laws (name, year, region, purpose) helps.</li>
      <li>Universal design, UDL, laws, statistics and organisational management are the areas people most often find hard.</li>
      <li>Review all your answers before submitting, but don’t keep changing answers on a hunch.</li>
    </ul>
  </div>`;
  return 'Resources';
}
