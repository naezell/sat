import { practiceExposure } from './daily-session.mjs';
import { difficulty, expectedAccuracy } from './skill-mastery.mjs';
import { scoreBenchmarks } from './score-benchmarks.mjs';
import { skills } from './model.mjs';
import { questionFamilyKeys, unseenQuestionFamilies } from './question-families.mjs';

export function buildAdaptiveMix(bank, state, mastery, lookup, dueItems = [], priority = [], weakSkill, today) {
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
  const skillUse = new Map();
  const domainUse = new Map();
  const evidence = Object.entries(mastery).filter(([, row]) => row.attemptCount > 0 || row.theta !== 0);
  const cold = section => !evidence.some(([skill]) => skills[skill]?.section === section);
  const benchmarks = today ? scoreBenchmarks(state.scores, today) : {};
  const scoreFor = section => {
    const field = section === 'Math' ? 'math' : 'reading';
    return benchmarks.official?.[field] ?? benchmarks.bluebook?.[field] ?? (benchmarks.official?.total ?? benchmarks.bluebook?.total) / 2;
  };
  const preferredLevel = (section, role) => {
    if (role === 'warm-up') return cold(section) ? 'Medium' : undefined;
    if (!cold(section)) return undefined;
    const score = scoreFor(section);
    if (role === 'stretch' || score >= 700 || ((counts.get(section) ?? 0) === 2 && !score)) return 'Hard';
    return score && score < 470 && (counts.get(section) ?? 0) === 1 ? 'Easy' : 'Medium';
  };
  function choose(items, role, target, preferredSection) {
    const level = role === 'retest' || weakSkill ? undefined : preferredLevel(preferredSection, role);
    const options = items.filter(item => (!weakSkill || item.skill === weakSkill) &&
      (!preferredSection || skills[item.skill]?.section === preferredSection) &&
      Object.hasOwn(difficulty, item.level) && (role === 'warm-up' || item.level !== 'Easy' || level === 'Easy' || weakSkill) &&
      questionFamilyKeys(item).every(key => !used.has(key)))
      .map(item => ({ item, probability: expectedAccuracy(mastery[item.skill]?.theta ?? 0, difficulty[item.level]) }));
    const cost = row => Math.abs(row.probability - target) +
      (level && row.item.level !== level ? 1 : 0) +
      (priority.includes(row.item.skill) ? -.06 : 0) +
      (skillUse.get(row.item.skill) ?? 0) * .12 + (domainUse.get(skills[row.item.skill].domain) ?? 0) * .045;
    options.sort((a, b) => cost(a) - cost(b) || a.item.id.localeCompare(b.item.id));
    const choice = options[0];
    if (!choice) return false;
    for (const key of questionFamilyKeys(choice.item)) used.add(key);
    const section = skills[choice.item.skill].section;
    counts.set(section, (counts.get(section) ?? 0) + 1);
    const { domain } = skills[choice.item.skill];
    skillUse.set(choice.item.skill, (skillUse.get(choice.item.skill) ?? 0) + 1);
    domainUse.set(domain, (domainUse.get(domain) ?? 0) + 1);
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
