// Progress kept in this browser only. Every read and write is guarded:
// storage can be missing or throw (private mode, sandboxed frames).
const KEY = 'cpacc-prep-v1';
const blank = () => ({ best: {}, plan: {}, known: [], unlockAll: false, mocks: [] });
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
  reset() { state = blank(); save(); }
};

export const PASS = 8; // out of 10 to pass a quiz set
