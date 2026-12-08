import { QUESTIONS } from './questions.js';
import { QUESTIONS2 } from './questions2.js';

// Every question gets a stable id (topic + position) for seeded mock exams.
export const BANK = [...QUESTIONS, ...QUESTIONS2].map((q, i) => ({ ...q, id: i }));
