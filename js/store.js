// Progress kept in this browser only. Every read and write is guarded:
// storage can be missing or throw (private mode, sandboxed frames).
const KEY = 'cpacc-prep-v1';
const blank = () => ({ best: {}, plan: {}, known: [], unlockAll: false, mocks: [], attempts: [], stats: {}, missed: [], numbers: { right: 0, total: 0 } });
let state = blank();

try {
  const raw = localStorage.getItem(KEY);
  if (raw) state = Object.assign(blank(), JSON.parse(raw));
} catch (e) { /* keep defaults */ }

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
}

export const store = {
  get: () => state,
  best: id => state.best[id] ?? null,
  setBest(id, score) {
    if (state.best[id] == null || score > state.best[id]) { state.best[id] = score; save(); }
  },
  planDone: k => !!state.plan[k],
  setPlan(k, v) { state.plan[k] = v; save(); },
  isKnown: id => state.known.includes(id),
  setKnown(id, v) {
    state.known = state.known.filter(x => x !== id);
    if (v) state.known.push(id);
    save();
  },
  unlockAll: () => state.unlockAll,
  setUnlockAll(v) { state.unlockAll = v; save(); },
  addMock(r) { state.mocks.unshift(r); state.mocks = state.mocks.slice(0, 10); save(); },
  mocks: () => state.mocks,
  // Full record of each quiz or mock: [question id, option order, pick] per question.
  addAttempt(a) {
    state.attempts.unshift(a);
    state.attempts = state.attempts.slice(0, 200);
    save();
  },
  attempts: () => state.attempts,
  attempt: id => state.attempts.find(a => String(a.id) === String(id)),
  // Per-question results feed the progress page and the mistakes queue.
  record(id, ok) {
    const r = state.stats[id] || [0, 0];
    r[1]++; if (ok) r[0]++;
    state.stats[id] = r;
    state.missed = state.missed.filter(x => x !== id);
    if (!ok) state.missed.push(id);
    save();
  },
  stats: () => state.stats,
  missed: () => state.missed.slice(),
  numbersScore(ok) { state.numbers.total++; if (ok) state.numbers.right++; save(); },
  numbers: () => state.numbers,
  reset() { state = blank(); save(); }
};

export const PASS = 8; // out of 10 to pass a quiz set
