export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Turn a question into a shuffled form with the index of the right answer.
export function prepare(q) {
  const order = shuffle(q.o.map((_, i) => i));
  return { ...q, order, opts: order.map(i => q.o[i]), right: order.indexOf(0) };
}

export const main = () => document.getElementById('main');

// Local date at midnight, never UTC.
export function daysUntil(y, m, d) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((new Date(y, m - 1, d) - today) / 86400000);
}

// Breadcrumbs: [['Home', '#home'], ['Quiz me', '#quiz'], ['This page']]
export const crumbs = items => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items.map((it, i) => i === items.length - 1 ? `<li><span aria-current="page">${esc(it[0])}</span></li>` : `<li><a href="${it[1]}">${esc(it[0])}</a></li>`).join('')}</ol></nav>`;

// Seeded shuffle so fixed mock exams always hold the same questions.
export function seeded(arr, seed) {
  let s = seed % 2147483647; if (s <= 0) s += 2147483646;
  const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
