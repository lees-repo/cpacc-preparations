import { TOPICS } from '../data/topics.js';
import { EXTRAS } from '../data/extras.js';
import { YEARS, NUMBERS, TERMS, MORE_TERMS } from '../data/cheatsheet.js';
import { BANK } from '../data/bank.js';
import { main, esc, crumbs } from '../util.js';

const strip = html => html.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();

// Build the index once: topic notes split by heading, cheat sheet rows and questions.
let INDEX = null;
function build() {
  INDEX = [];
  TOPICS.forEach(tp => {
    const text = strip(tp.html + ' ' + (EXTRAS[tp.id] || ''));
    INDEX.push({ kind: 'Notes', title: tp.title, href: '#learn-' + tp.id, text });
  });
  [...TERMS, ...MORE_TERMS].forEach(r => INDEX.push({ kind: 'Term', title: r[0], href: '#cheatsheet', text: r[1] }));
  YEARS.forEach(r => INDEX.push({ kind: 'Year', title: r[0], href: '#cheatsheet', text: r[1] }));
  NUMBERS.forEach(r => INDEX.push({ kind: 'Number', title: r[0], href: '#cheatsheet', text: r[1] }));
  BANK.forEach(q => { const tp = TOPICS.find(t => t.id === q.t); INDEX.push({ kind: 'Quiz question', title: tp.title, href: '#quiz-' + tp.id, text: q.q }); });
}

function snippet(text, q) {
  const i = text.toLowerCase().indexOf(q.toLowerCase());
  if (i < 0) return esc(text.slice(0, 160)) + (text.length > 160 ? '…' : '');
  const a = Math.max(0, i - 70), b = Math.min(text.length, i + q.length + 90);
  return (a ? '…' : '') + esc(text.slice(a, i)) + '<mark>' + esc(text.slice(i, i + q.length)) + '</mark>' + esc(text.slice(i + q.length, b)) + (b < text.length ? '…' : '');
}

export function renderSearch(query) {
  if (!INDEX) build();
  const q = (query || '').trim();
  const hits = q ? INDEX.filter(x => (x.title + ' ' + x.text).toLowerCase().includes(q.toLowerCase())) : [];
  const order = ['Notes', 'Term', 'Year', 'Number', 'Quiz question'];
  hits.sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind));
  const shown = hits.slice(0, 60);
  main().innerHTML = `<div class="wrap">
    ${crumbs([['Home', '#home'], ['Search']])}
    <div class="phead"><h1>Search</h1>
    <p class="intro" role="status">${q ? `${hits.length} result${hits.length === 1 ? '' : 's'} for “${esc(q)}”${hits.length > 60 ? ', showing the first 60' : ''}.` : 'Type in the search box at the top of the page and press Enter. Try “Marrakesh”, “sip-and-puff” or “2010”.'}</p></div>
    ${shown.length ? `<ul class="results">${shown.map(h => `<li><span class="badge">${h.kind}</span> <a href="${h.href}">${esc(h.title)}</a><p>${snippet(h.text, q)}</p></li>`).join('')}</ul>` : q ? '<p>No matches. Try a shorter word or a different spelling.</p>' : ''}
  </div>`;
  const input = document.getElementById('hs-input');
  if (input && input.value !== q) input.value = q;
  return q ? `Search: ${q}` : 'Search';
}
