import { reviseMock, trialPositions } from './mock-blueprint.mjs';
import { newMath } from './mock-b-new-math.mjs';
import { newReading } from './mock-b-new-reading.mjs';
import { readingC } from './mock-c-reading.mjs';
import { readingD } from './mock-d-reading.mjs';
import { mathC, mathD } from './mock-cd-math.mjs';
export { mockFormIds } from './model.mjs';
import { grade, skills } from './model.mjs';
import { readingForms, revisedReadingCore } from './mock-reading.mjs';
import { mathForms } from './mock-math.mjs';
import { mathBank } from './mock-b-math.mjs';
import { readingBank } from './mock-b-reading.mjs';

export const mockRevision = 4;
const originalA = { ...readingForms, ...mathForms };
const legacyA = { ...originalA, reading1: revisedReadingCore };
const readingB = { reading1: readingBank('core', 0), reading2Lower: readingBank('lower', 9), reading2Upper: readingBank('upper', 18) };
const formB = revised => ({
  ...readingB, math1: mathBank('core', 1, revised), math2Lower: mathBank('lower', 4, revised), math2Upper: mathBank('upper', 7, revised),
});
const secondForms = formB(true);
const originalB = formB(false);
const rebuiltB = { ...newReading, ...newMath };
export const mockForms = reviseMock(legacyA, 'a');
const revisedB = reviseMock(rebuiltB, 'b');
const currentForms = {
  a: mockForms, b: revisedB,
  c: { ...readingC, ...mathC },
  d: { ...readingD, ...mathD },
};
export function mockBank(form, revision = mockRevision) {
  if (revision >= 4 || form === 'c' || form === 'd') return Object.hasOwn(currentForms, form) ? currentForms[form] : mockForms;
  return form === 'b' ? (revision >= 3 ? rebuiltB : revision === 2 ? secondForms : originalB) :
    (revision >= 2 ? legacyA : originalA);
}
export const mockItems = [...new Map([originalA, originalB, secondForms, legacyA, rebuiltB, ...Object.values(currentForms)]
  .flatMap(form => Object.values(form).flat()).map(item => [item.id, item])).values()];
export const mockExposureKey = form => form + String(mockRevision);
export function openedMockBank(key) {
  return mockBank(key[0], key.endsWith('4') ? 4 : key === 'b3' ? 3 : 2);
}

export function previousMockExposure(state, form) {
  const keys = form === 'b' ? ['b3', 'b4'] : form === 'a' ? ['a', 'a4'] : [mockExposureKey(form)];
  return state.mockOpened?.some(key => keys.includes(key)) ||
    state.runs.some(row => row.mock && (row.mockForm ?? 'a') === form && (form !== 'b' || row.mockRevision >= 3));
}

export const mockById = Object.fromEntries(mockItems.map(item => [item.id, item]));
export const mockStages = [
  { key: 'reading1', title: 'Reading and Writing · Module 1', minutes: 32 },
  { key: 'reading2', title: 'Reading and Writing · Module 2', minutes: 32 },
  { key: 'break', title: 'Break', minutes: 10 },
  { key: 'math1', title: 'Math · Module 1', minutes: 35 },
  { key: 'math2', title: 'Math · Module 2', minutes: 35 },
];

export const isTrial = (key, id, form, revision = mockRevision) => {
  if (revision >= 4) return mockBank(form, revision)[key].some(item => item.id === id && item.mockTrial);
  const positions = trialPositions[key.startsWith('reading') ? 'reading' : 'math'];
  return positions.some(index => mockBank(form, revision)[key][index].id === id);
};

const routeSuffix = route => route === 'upper' ? 'Upper' : 'Lower';

export function validMockRoutes(routes) {
  return routes && ['lower', 'upper'].includes(routes.reading) && ['lower', 'upper'].includes(routes.math);
}

export function mockFormKey(stageIndex, routes) {
  const key = mockStages[stageIndex]?.key;
  if (key === 'reading2' || key === 'math2') {
    const route = routes[key.startsWith('reading') ? 'reading' : 'math'];
    return route ? key + routeSuffix(route) : null;
  }
  return key;
}

export function routeModule(key, answers, form, revision) {
  if (key !== 'reading1' && key !== 'math1') throw new RangeError('Only first modules route the exam.');
  const earned = mockBank(form, revision)[key].filter(item => !isTrial(key, item.id, form, revision) && grade(item, answers[item.id])).length;
  return earned >= (key === 'reading1' ? 18 : 14) ? 'upper' : 'lower';
}

export function mockSections(routes, form, revision) {
  if (!validMockRoutes(routes)) return [];
  return mockStages.flatMap((stage, index) => {
    const key = mockFormKey(index, routes);
    return key === 'break' ? [] : [{ key, title: stage.title, items: mockBank(form, revision)[key] }];
  });
}

export function mockBreakdown(routes, attempts, form, revision) {
  const byQuestion = new Map(attempts.map(entry => [entry.question, entry]));
  const domains = new Map();
  const modules = mockSections(routes, form, revision).map(({ key, title, items }) => {
    const route = key.endsWith('Upper') ? 'Higher-difficulty practice' :
      key.endsWith('Lower') ? 'Lower-difficulty practice' : '';
    let total = 0;
    let correct = 0;
    for (const item of items) {
      if (isTrial(key, item.id, form, revision)) continue;
      const skill = skills[item.skill];
      const domain = domains.get(skill.domain) ?? { label: skill.domainName, section: skill.section, total: 0, correct: 0 };
      const result = byQuestion.get(item.id)?.outcome;
      const earned = Number(result === 'correct' || result === 'guess');
      total++;
      correct += earned;
      domain.total++;
      domain.correct += earned;
      domains.set(skill.domain, domain);
    }
    return { title, route, correct, total };
  });
  return { modules, domains: [...domains.values()] };
}
