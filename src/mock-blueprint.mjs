import { advancedMockReading, mockContextReading } from './advanced-reading.mjs';
import { skills } from './model.mjs';

export const trialPositions = { reading: [18, 25], math: [11, 14] };
export const readingDomainOrder = ['craft', 'info', 'conventions', 'expression'];
export const difficultyRank = { Easy: 0, Medium: 1, Hard: 2 };
const readingSkillOrder = ['words', 'purpose', 'connections', 'central', 'evidence', 'inferences', 'transitions', 'synthesis'];
const rank = (item, order) => order.indexOf(skills[item.skill].domain);

function compareReading(first, second) {
  const domain = rank(first, readingDomainOrder) - rank(second, readingDomainOrder);
  if (domain) return domain;
  if (skills[first.skill].domain !== 'conventions') {
    const skill = readingSkillOrder.indexOf(first.skill) - readingSkillOrder.indexOf(second.skill);
    if (skill) return skill;
  }
  return difficultyRank[first.level] - difficultyRank[second.level];
}

function moveBetween(first, second, firstLevel, secondLevel, count, moved) {
  for (let i = 0; i < first.length && count > 0; i++) {
    const a = first[i];
    if (a.mockTrial || a.level !== firstLevel || moved.has(a.id)) continue;
    const fits = b => !b.mockTrial && b.level === secondLevel && !moved.has(b.id) &&
      Boolean(a.choices) === Boolean(b.choices) && skills[a.skill].domain === skills[b.skill].domain;
    let j = second.findIndex(b => fits(b) && a.skill === b.skill);
    if (j < 0) j = second.findIndex(fits);
    if (j < 0) continue;
    const b = second[j];
    [first[i], second[j]] = [b, a];
    moved.add(a.id);
    moved.add(b.id);
    count--;
  }
}

export function reviseMock(bank, form) {
  const revised = Object.fromEntries(Object.entries(bank).map(([key, items]) => {
    const positions = trialPositions[key.startsWith('reading') ? 'reading' : 'math'];
    return [key, items.map((item, index) => ({ ...item, mockTrial: positions.includes(index) }))];
  }));
  const newItems = form === 'a' ? [0, 2, 4] : [1, 3, 5];
  for (const index of newItems) {
    const item = advancedMockReading[index];
    const list = revised.reading2Upper;
    const available = row => !row.mockTrial && row.level === 'Hard' && !row.id.startsWith('advanced-reading-');
    let replaced = list.findIndex(row => available(row) && row.skill === item.skill);
    if (replaced < 0) replaced = list.findIndex(row => available(row) && skills[row.skill].domain === skills[item.skill].domain);
    if (replaced < 0) throw new Error('Missing mock blueprint slot for ' + item.id);
    list[replaced] = { ...item, mockTrial: false };
  }
  const core = revised.reading1;
  const context = mockContextReading[form === 'a' ? 0 : 1];
  const wordSlot = core.findIndex(row => !row.mockTrial && row.skill === 'words' && row.level === 'Medium');
  if (wordSlot < 0) throw new Error('Missing routing-module vocabulary slot');
  core[wordSlot] = { ...context, mockTrial: false };
  for (const section of ['reading', 'math']) {
    const core = revised[section + '1'];
    const lower = revised[section + '2Lower'];
    const upper = revised[section + '2Upper'];
    const moved = new Set([context.id, ...newItems.map(index => advancedMockReading[index].id)]);
    moveBetween(core, lower, 'Medium', 'Easy', section === 'reading' ? 5 : form === 'a' ? 2 : 4, moved);
    moveBetween(core, upper, 'Medium', 'Hard', section === 'reading' ? 5 : form === 'a' ? 2 : 4, moved);
    moveBetween(lower, upper, 'Easy', 'Hard', 2, moved);
    const compare = section === 'reading' ? compareReading : (a, b) => difficultyRank[a.level] - difficultyRank[b.level];
    for (const items of [core, lower, upper]) items.sort(compare);
  }
  return revised;
}
