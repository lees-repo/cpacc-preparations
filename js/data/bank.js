import { QUESTIONS } from './questions.js';
import { QUESTIONS2 } from './questions2.js';
import { QUESTIONS3 } from './questions3.js';

// Every question gets a stable id (its position). New sets are appended so ids never change.
export const BANK = [...QUESTIONS, ...QUESTIONS2, ...QUESTIONS3].map((q, i) => ({ ...q, id: i }));
