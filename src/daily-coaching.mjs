import { addDays } from './model.mjs';
import { dailyStepKey } from './daily-session.mjs';

export const sessionMinutes = [10, 20, 40];
export const minutesByStep = { retest: 5, focus: 8, mixed: 10, 'warm-up': 5, vocab: 5 };

export function fitDailySession(steps, runs, date, budget, state) {
  const completed = new Set(runs.filter(row => row.date === date && (row.dailyStep || row.kind === 'warm-up'))
    .map(row => row.dailyStep ?? dailyStepKey({ kind: 'warm-up' })));
  if (state?.vocabReviews?.some(row => row.date === date)) completed.add(dailyStepKey({ kind: 'vocab' }));
  let remaining = budget - [...completed].reduce((total, key) => total + (minutesByStep[key.split(':')[0]] ?? 0), 0);
  return steps.filter(step => {
    const minutes = minutesByStep[step.kind];
    if (completed.has(dailyStepKey(step))) return false;
    if (remaining < minutes) return false;
    remaining -= minutes;
    return true;
  });
}

export function dailyReason(step, ranked) {
  if (!step) return '';
  if (step.kind === 'retest') return 'Check whether the correction holds on a new question without help.';
  if (step.kind === 'focus') {
    const errors = ranked.find(row => row.skill === step.skill)?.errors ?? 0;
    return errors ? errors + (errors === 1 ? ' recent independent answer on this skill needs review.' :
      ' recent independent answers on this skill need review.') : 'Sample a skill that needs newer evidence.';
  }
  if (step.kind === 'mixed') return 'Check both sections under time and practice choosing your own approach.';
  return step.kind === 'vocab' ? 'Recall words that are due for review.' : 'Keep the routine familiar before test day.';
}

const cues = {
  setup: 'Before choosing a method, write the requested quantity or the precise claim you need to support.',
  execution: 'Reread the requested answer and verify it against the original question before submitting.',
  pacing: 'When you cannot name a next step, flag the question and return after the first pass.',
  method: 'Try the shortest approach you can verify and check what its result represents.',
  concept: 'Name the rule and explain why it applies before choosing an answer.',
};

export function quickDebriefNotes(notes, date) {
  if (!notes.length || notes.length > 3) throw new Error('Log one to three questions in the quick debrief.');
  const priority = { miss: 0, slow: 1, guess: 2 };
  const target = [...notes].sort((a, b) => priority[a.outcome] - priority[b.outcome])[0];
  const cue = cues[target.cause] ?? (target.outcome === 'slow' ? cues.pacing : cues.setup);
  return { target, cue, due: addDays(date, 2) };
}

