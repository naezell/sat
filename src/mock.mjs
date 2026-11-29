import { grade, skills } from './model.mjs';
import { readingForms } from './mock-reading.mjs';
import { mathForms } from './mock-math.mjs';

export const mockForms = { ...readingForms, ...mathForms };
export const mockItems = Object.values(mockForms).flat();
export const mockById = Object.fromEntries(mockItems.map(item => [item.id, item]));
export const mockStages = [
  { key: 'reading1', title: 'Reading and Writing · Module 1', minutes: 32 },
  { key: 'reading2', title: 'Reading and Writing · Module 2', minutes: 32 },
  { key: 'break', title: 'Break', minutes: 10 },
  { key: 'math1', title: 'Math · Module 1', minutes: 35 },
  { key: 'math2', title: 'Math · Module 2', minutes: 35 },
];

const trialPositions = { reading: [18, 25], math: [11, 14] };
export const isTrial = (key, id) => {
  const positions = trialPositions[key.startsWith('reading') ? 'reading' : 'math'];
  return positions.some(index => mockForms[key][index].id === id);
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

export function routeModule(key, answers) {
  if (key !== 'reading1' && key !== 'math1') throw new RangeError('Only first modules route the exam.');
  const earned = mockForms[key].filter(item => !isTrial(key, item.id) && grade(item, answers[item.id])).length;
  return earned >= (key === 'reading1' ? 18 : 14) ? 'upper' : 'lower';
}

export function mockSections(routes) {
  if (!validMockRoutes(routes)) return [];
  return mockStages.flatMap((stage, index) => {
    const key = mockFormKey(index, routes);
    return key === 'break' ? [] : [{ key, title: stage.title, items: mockForms[key] }];
  });
}

export function mockBreakdown(routes, attempts) {
  const byQuestion = new Map(attempts.map(entry => [entry.question, entry]));
  const domains = new Map();
  const modules = mockSections(routes).map(({ key, title, items }) => {
    const route = key.endsWith('Upper') ? 'Higher-difficulty practice' :
      key.endsWith('Lower') ? 'Lower-difficulty practice' : '';
    let total = 0;
    let correct = 0;
    for (const item of items) {
      if (isTrial(key, item.id)) continue;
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
