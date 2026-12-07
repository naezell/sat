import { methodPairs, methodRepairItems } from './math-method-repair.mjs';
import { playbookMethodPairs } from './test-playbook.mjs';
import { grade } from './model.mjs';
import { endVisit } from './study-plan.mjs';

export const speedSections = {
  math: { label: 'Math', sprint: 'pacing', sprintTime: '10 questions · 16 minutes' },
  reading: { label: 'Reading and Writing', sprint: 'reading', sprintTime: '9 questions · 11 minutes' },
};

export const paceCauses = {
  setup: { label: 'Reading or setup', cue: 'Name what the question asks for before choosing a method.' },
  method: { label: 'Choosing a method', cue: 'Do a first-move drill and try the shorter approach on a comparable problem.' },
  calculator: { label: 'Calculator entry', cue: 'Repeat the exact Desmos entry once, then try it from memory.' },
  evidence: { label: 'Finding the evidence', cue: 'Name the claim or relationship first, then look for the sentence that establishes it.' },
  checking: { label: 'Checking or second-guessing', cue: 'Check the one thing most likely to change your answer, then move on.' },
  pacing: { label: 'Stayed stuck too long', cue: 'If you cannot name your next step, flag the question and return after a first pass.' },
};

export const paceCauseKeys = {
  math: ['setup', 'method', 'calculator', 'checking', 'pacing'],
  reading: ['setup', 'method', 'evidence', 'checking', 'pacing'],
};

export function leavePaceQuestion(run, at) {
  endVisit(run, at);
  const id = run.items[run.index];
  if (!id || !run.endsAt || run.elapsed?.[id] === undefined || Object.hasOwn(run.firstPass, id)) return;
  run.firstPass[id] = run.answers[id] ?? '';
  (run.firstTimes ??= {})[id] = run.elapsed[id];
}

export function startReviewPass(run, key, at) {
  if (!run.coach || at >= run.endsAt || run.passes?.[key]) return false;
  leavePaceQuestion(run, at);
  (run.passes ??= {})[key] = {
    secondsLeft: Math.ceil((run.endsAt - at) / 1000),
    answers: Object.fromEntries(run.items.map(id => [id, run.answers[id] ?? ''])),
    elapsed: { ...run.elapsed },
  };
  return true;
}

export function replayForItem(run, item, key, firstVisitOnly = false) {
  const id = item.id;
  const pass = firstVisitOnly ? undefined : run.passes?.[key];
  const elapsed = run.elapsed?.[id];
  if (elapsed === undefined) return { visited: false, first: 0, last: 0, before: 'blank' };
  if (!pass && run.firstTimes?.[id] === undefined) return undefined; // A session started before pacing replay.
  const first = Math.min(elapsed, (pass ? pass.elapsed[id] : run.firstTimes[id]) ?? 0);
  const answer = (pass ? pass.answers[id] : run.firstPass[id])?.trim();
  return {
    visited: true,
    first: Math.floor(first / 1000),
    last: Math.floor(elapsed / 1000) - Math.floor(first / 1000),
    before: !answer ? 'blank' : grade(item, answer) ? 'correct' : 'miss',
  };
}

export function summarizeReplay(items) {
  const scored = items.filter(entry => !entry.trial);
  const measured = scored.filter(entry => entry.pace);
  const correct = entry => entry.outcome === 'correct' || entry.outcome === 'guess';
  return {
    measured: measured.length,
    first: measured.reduce((sum, entry) => sum + entry.pace.first, 0),
    last: measured.reduce((sum, entry) => sum + entry.pace.last, 0),
    recovered: measured.filter(entry => entry.pace.before !== 'correct' && correct(entry)).length,
    reversed: measured.filter(entry => entry.pace.before === 'correct' && !correct(entry)).length,
    blank: scored.filter(entry => entry.outcome === 'skipped').length,
    slowest: measured.filter(entry => entry.pace.visited && entry.pace.first + entry.pace.last > 0)
      .sort((a, b) => b.pace.first + b.pace.last - a.pace.first - a.pace.last).slice(0, 3),
  };
}

const comparisonPairs = [
  ['calc-choice-2', 'calc-mixed-8'],
  ['calc-mixed-6', 'calc-choice-4'],
  ['calc-systems-1', 'calc-mixed-1'],
  ['calc-mixed-9', 'calc-mixed-3'],
];

export function availableComparisons(attempts, seen, skill) {
  const exposed = new Set([...attempts.map(entry => entry.ref.trim().toLowerCase()), ...seen]);
  const pairs = skill ? methodPairs.filter(pair => methodRepairItems.find(item => item.id === pair[0]).skill === skill) : comparisonPairs;
  return pairs.filter(pair => pair.every(id => !exposed.has(id)));
}

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : Math.round((sorted[middle - 1] + sorted[middle]) / 2);
}

export function comparisonResults(items) {
  const byId = new Map(items.map(entry => [entry.question ?? entry.ref, entry]));
  const pairs = [...comparisonPairs, ...methodPairs, ...playbookMethodPairs].flatMap(ids => {
    const pair = ids.map(id => byId.get(id));
    if (!pair.every(Boolean)) return [];
    return [pair[0].strategy === 'desmos' ? pair.reverse() : pair];
  });
  const valid = pairs.filter(pair => pair.every(entry => entry.outcome === 'correct' && Number.isFinite(entry.seconds)));
  return {
    completed: pairs.length,
    valid: valid.length,
    algebra: valid.length ? median(valid.map(pair => pair[0].seconds)) : null,
    desmos: valid.length ? median(valid.map(pair => pair[1].seconds)) : null,
  };
}
