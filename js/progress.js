import { TOPICS } from './data/topics.js';
import { store, PASS } from './store.js';

export const passed = id => (store.best(id) ?? -1) >= PASS;

// Quiz sets unlock one by one along each domain line, unless "unlock all" is on.
export function unlocked(id) {
  if (store.unlockAll()) return true;
  const tp = TOPICS.find(t => t.id === id);
  const line = TOPICS.filter(t => t.d === tp.d);
  const i = line.indexOf(tp);
  return i === 0 || passed(line[i - 1].id);
}

export function totals() {
  const done = TOPICS.filter(t => passed(t.id)).length;
  return { done, all: TOPICS.length };
}
