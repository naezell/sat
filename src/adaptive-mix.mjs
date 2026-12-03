import { practiceExposure } from './daily-session.mjs';
import { difficulty, expectedAccuracy } from './skill-mastery.mjs';
import { skills } from './model.mjs';
import { questionFamilyKeys, unseenQuestionFamilies } from './question-families.mjs';

export function buildAdaptiveMix(bank, state, mastery, lookup, dueItems = [], priority = [], weakSkill) {
  const exposure = practiceExposure(state);
  const due = unseenQuestionFamilies(dueItems, exposure, lookup);
  const reservedFamilies = new Set(due.flatMap(questionFamilyKeys));
  const pool = unseenQuestionFamilies(bank.filter(item => !item.guided && !item.reserved &&
    (weakSkill || questionFamilyKeys(item).every(key => !reservedFamilies.has(key)))), exposure, lookup);
  const sections = ['Math', 'Reading and Writing'];
  const selected = [];
  const used = new Set();
  const counts = new Map();
  const max = weakSkill ? 4 : 10;
  function choose(items, role, target, preferredSection) {
    const options = items.filter(item => (!weakSkill || item.skill === weakSkill) &&
      (!preferredSection || skills[item.skill]?.section === preferredSection) &&
      Object.hasOwn(difficulty, item.level) && questionFamilyKeys(item).every(key => !used.has(key)))
      .map(item => ({ item, probability: expectedAccuracy(mastery[item.skill]?.theta ?? 0, difficulty[item.level]) }))
      .sort((a, b) => (Math.abs(a.probability - target) + (priority.includes(a.item.skill) ? -.06 : 0)) -
        (Math.abs(b.probability - target) + (priority.includes(b.item.skill) ? -.06 : 0)) || a.item.id.localeCompare(b.item.id));
    const choice = options[0];
    if (!choice) return false;
    for (const key of questionFamilyKeys(choice.item)) used.add(key);
    const section = skills[choice.item.skill].section;
    counts.set(section, (counts.get(section) ?? 0) + 1);
    selected.push({ ...choice, role });
    return true;
  }
  const nextSection = () => weakSkill ? undefined : (counts.get(sections[0]) ?? 0) <= (counts.get(sections[1]) ?? 0) ? sections[0] : sections[1];
  const pick = (items, role, target) => choose(items, role, target, nextSection()) || choose(items, role, target);
  if (weakSkill) {
    for (let index = 0; index < max; index++) if (!pick(pool, 'core', .85)) break;
    return selected;
  }
  for (let index = 0; index < 2; index++) pick(pool, 'warm-up', .93);
  const retests = Math.min(2, new Set(due.map(item => item.skill)).size);
  for (let index = 0; index < 7 - retests; index++) pick(pool, 'core', .85);
  if (selected.length < max) pick(pool, 'stretch', .65);
  for (let index = 0; index < retests && selected.length < max; index++) {
    const usedSkills = new Set(selected.filter(row => row.role === 'retest').map(row => row.item.skill));
    pick(due.filter(item => !usedSkills.has(item.skill)), 'retest', .85);
  }
  while (selected.length < max && pick(pool, 'core', .85)) { /* Fill missing retest slots with core practice. */ }
  return selected;
}
