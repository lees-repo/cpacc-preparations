import { QUESTIONS } from './questions.js';
import { QUESTIONS2 } from './questions2.js';
import { QUESTIONS3 } from './questions3.js';
import { QUESTIONS4 } from './questions4.js';

// Earlier sets also contain situation questions; spot them by how they open.
const SITUATION = /^(A |An |The following statement|After |You |When meeting|When guiding|Kerb|Lift buttons|Scissors|Tactile paving|Touch-sensor|Audible|Replacing|Pairing|Providing|Offering)/;

// Every question gets a stable id (its position). New sets are appended so ids never change.
export const BANK = [...QUESTIONS, ...QUESTIONS2, ...QUESTIONS3, ...QUESTIONS4]
  .map((q, i) => ({ ...q, id: i, s: q.s || (SITUATION.test(q.q) && !/^(A |An )(person|user)? ?(transcript|VPAT|weakness)/.test(q.q) && /\b(a|an|the)\b.*\b(is|are|has|uses|wants|says|gives|buys|lets|needs|offers|decides|keeps|cannot|can’t|shows|plans|presents|focuses|studies|turns|controls|introduces)\b/.test(q.q)) }));
