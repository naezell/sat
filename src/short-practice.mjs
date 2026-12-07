import { skills } from './model.mjs';
import { practiceExposure } from './daily-session.mjs';
import { distinctQuestionFamilies, questionFamilyKeys, unseenQuestionFamilies } from './question-families.mjs';

export const shortSetMinutes = [5, 10, 20];

export function shortPractice(bank, state, lookup, settings) {
  const { section, focus, minutes, mode, rehearse = false, methodPractice = false } = settings;
  const isMath = section === 'Math';
  if ((!isMath && section !== 'Reading and Writing') || !shortSetMinutes.includes(minutes) ||
      !['short-study', 'short-check'].includes(mode) || !focus.length || focus.length > 2 ||
      focus.some(skill => skills[skill]?.section !== section)) return { items: [], fresh: 0, choices: 0, available: 0 };
  const eligible = bank.filter(item => !item.guided && !item.reserved && skills[item.skill].section === section &&
    (mode === 'short-check' || focus.includes(item.skill)));
  const fresh = unseenQuestionFamilies(eligible, practiceExposure(state), lookup);
  const focusItems = items => items.filter(item => focus.includes(item.skill));
  const known = distinctQuestionFamilies(focusItems(fresh));
  const pool = rehearse ? eligible : fresh;
  const limit = Math.floor(minutes * 60 / (isMath ? 95 : 72));
  const items = [];
  const used = new Set();
  const take = (group, preferChoices = false) => {
    const available = group.filter(item => questionFamilyKeys(item).every(key => !used.has(key)));
    const item = (preferChoices && available.find(row => row.choices)) || available[0];
    if (!item) return;
    items.push(item);
    for (const key of questionFamilyKeys(item)) used.add(key);
  };
  if (methodPractice) {
    take(pool.filter(item => focus.includes(item.skill) && item.level === 'Hard'), true);
    take(pool.filter(item => item.skill === 'linear' && item.level !== 'Hard'));
    take(pool.filter(item => ['systems', 'nonlinearEq', 'models'].includes(item.skill) && item.level === 'Hard'), true);
    take(pool.filter(item => item.skill === 'equivalent' && item.level !== 'Hard'));
    if (items.length >= 2) return { items, fresh: known.length, choices: known.filter(item => item.choices).length,
      available: distinctQuestionFamilies(focusItems(eligible)).length };
  }
  if (mode === 'short-check') {
    // Keep both focus skills in a small mixed check while varying the method or domain around them.
    for (let i = 0; i < limit && items.length < limit; i++) {
      const key = focus[Math.floor(i / 2) % focus.length];
      const primary = i % 2 ? pool.filter(item => !focus.includes(item.skill)) : pool.filter(item => item.skill === key);
      const preferChoices = isMath && i % 4 !== 3;
      const before = items.length;
      take(primary.filter(item => item.level !== 'Easy'), preferChoices);
      if (items.length === before) take(pool.filter(item => item.level !== 'Easy'), preferChoices);
      if (items.length === before) take(pool, preferChoices);
    }
  } else {
    for (const key of focus) take(pool.filter(item => item.skill === key));
    while (items.length < limit) {
      const before = items.length;
      take(pool);
      if (items.length === before) break;
    }
  }
  return { items, fresh: known.length, choices: known.filter(item => item.choices).length,
    available: distinctQuestionFamilies(focusItems(eligible)).length };
}
