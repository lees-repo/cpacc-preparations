// Hash router: each page has a plain #name so it can be bookmarked and shared.
import { main } from './util.js';
import { renderHome } from './views/home.js';
import { renderPlan } from './views/plan.js';
import { renderLearn, renderLearnIndex } from './views/learn.js';
import { renderQuizList, renderQuiz, renderMistakes } from './views/quiz.js';
import { renderDrills, renderLaws, renderNumbers } from './views/drills.js';
import { renderExamDay } from './views/examday.js';
import { renderStats } from './views/stats.js';
import { renderHistory, renderAttempt } from './views/history.js';
import { renderCards } from './views/cards.js';
import { renderSheet } from './views/sheet.js';
import { renderMockList, renderMock, MOCKS } from './views/mock.js';
import { renderSearch } from './views/search.js';
import { renderResources } from './views/resources.js';
import { TOPICS } from './data/topics.js';

const SITE = 'CPACC Prep';
let lastQuery = '';

function resolve(hash) {
  const h = hash.replace(/^#/, '') || 'home';
  const has = id => TOPICS.some(t => t.id === id);
  if (h === 'home') return { nav: '', run: renderHome };
  if (h === 'plan') return { nav: 'plan', run: renderPlan };
  if (h === 'learn') return { nav: 'learn', run: renderLearnIndex };
  if (h.startsWith('learn-') && has(h.slice(6))) return { nav: 'learn', run: () => renderLearn(h.slice(6)) };
  if (h === 'quiz') return { nav: 'quiz', run: renderQuizList };
  if (h.startsWith('quiz-') && has(h.slice(5))) return { nav: 'quiz', run: () => renderQuiz(h.slice(5)) };
  if (h === 'mock') return { nav: 'mock', run: renderMockList };
  if (h.startsWith('mock-') && MOCKS.some(m => m.id === h.slice(5))) return { nav: 'mock', run: () => renderMock(h.slice(5)) };
  if (h === 'flashcards') return { nav: 'flashcards', run: renderCards };
  if (h === 'cheatsheet') return { nav: 'cheatsheet', run: renderSheet };
  if (h === 'resources') return { nav: 'resources', run: renderResources };
  if (h === 'drills') return { nav: 'drills', run: renderDrills };
  if (h === 'laws') return { nav: 'drills', run: renderLaws };
  if (h === 'numbers') return { nav: 'drills', run: renderNumbers };
  if (h === 'mistakes') return { nav: 'drills', run: renderMistakes };
  if (h === 'examday') return { nav: 'examday', run: renderExamDay };
  if (h === 'progress') return { nav: 'progress', run: renderStats };
  if (h === 'history') return { nav: 'history', run: renderHistory };
  if (/^attempt-\d+$/.test(h)) return { nav: 'history', run: () => renderAttempt(h.slice(8)) };
  if (h === 'search') return { nav: '', run: () => renderSearch(lastQuery) };
  return null;
}

let first = true;
function route() {
  const r = resolve(location.hash) || resolve('#home');
  document.querySelectorAll('[data-nav]').forEach(a => {
    if (a.dataset.nav === r.nav) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  const title = r.run();
  document.title = title ? `${title} | ${SITE}` : SITE;
  window.scrollTo(0, 0);
  // Move focus to the new page heading so keyboard and screen reader users start on the new content.
  if (!first) {
    const h1 = main().querySelector('h1');
    if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
  }
  first = false;
}

document.querySelector('.skip').addEventListener('click', e => { e.preventDefault(); main().focus(); });

// Search: submit goes to the results page.
const sInput = document.getElementById('hs-input');
document.getElementById('hs-form').addEventListener('submit', e => {
  e.preventDefault();
  lastQuery = sInput.value.trim();
  if (location.hash === '#search') route(); else location.hash = 'search';
});
document.addEventListener('keydown', e => {
  if (e.key === '/' && !e.target.closest('input, textarea, select, [contenteditable]')) { e.preventDefault(); sInput.focus(); }
});

// Theme toggle, remembered in this browser.
const themeBtn = document.getElementById('theme');
function isDark() {
  const t = document.documentElement.dataset.theme;
  return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
}
function syncTheme() { themeBtn.setAttribute('aria-pressed', String(isDark())); }
themeBtn.addEventListener('click', () => {
  const next = isDark() ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('cpacc-theme', next); } catch (e) { /* ignore */ }
  syncTheme();
});
new MutationObserver(syncTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
syncTheme();

window.addEventListener('hashchange', route);
route();
