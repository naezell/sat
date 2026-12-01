import { coachItems } from './coach-items.mjs';
import { expandedPractice } from './hard-skill-practice.mjs';
import { readingPractice } from './mock-reading.mjs';
import { questions } from './questions.mjs';

// These banks already serve open practice. Fixed forms, guided lessons, and
// dedicated retests are intentionally excluded from the daily rotation.
export const dailyPractice = [...coachItems, ...expandedPractice, ...questions, ...readingPractice];
