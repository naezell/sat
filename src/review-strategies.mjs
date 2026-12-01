import { readingModules } from './reading-modules.mjs';

export const readingOrders = { linear: 'Linear order', grammar: 'Grammar first' };
const grammarSkills = new Set(['boundaries', 'form', 'transitions', 'synthesis']);

export function readingSequence(items, order) {
  const indices = items.map((_, index) => index);
  if (order !== 'grammar') return indices;
  return [...indices.filter(index => grammarSkills.has(items[index].skill)),
    ...indices.filter(index => !grammarSkills.has(items[index].skill))];
}

export function nextReadingTrial(state, initial = 'linear') {
  const results = state.runs.filter(row => row.readingOrder && row.readingForm && !row.repeated);
  const remaining = Object.keys(readingModules).filter(form => !state.readingModuleOpened?.includes(form) &&
    !state.runs.some(row => row.readingForm === form));
  if (results.length >= 2 || remaining.length < 2 - results.length) return undefined;
  // First completion fixes the second condition.
  return { order: results.length ? (results[0].readingOrder === 'linear' ? 'grammar' : 'linear') : initial,
    form: remaining[0] };
}

export function reviewChecks(section) {
  return section === 'Math' ?
    ['Check blanks and flags first.', 'Reread the requested quantity and any restrictions.', 'Check signs, units, and answer entry.', 'Verify one uncertain answer by substitution or a second method.'] :
    ['Check blanks and flags first.', 'Reread what the question asks for, including NOT or EXCEPT.', 'Find the exact words that support your answer and check its scope.', 'For grammar, reread the complete sentence with your choice inserted.'];
}
