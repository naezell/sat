import { accuracySections, completedPacingPairs } from './accuracy-practice.mjs';
import { attemptFreshness } from './model.mjs';
import { practiceExposure } from './daily-session.mjs';

const forms = {
  systems: [
    [
      ['The solution to 3x + 2y = 26 and 2x − y = 1 is (x, y). What is the value of 2x + y?', 15,
        'Substitute y = 2x − 1 to get 7x = 28. Then x = 4 and y = 7, so 2x + y = 15.'],
      ['The solution to 4x + 3y = 33 and x − 2y = −11 is (x, y). What is the value of 2x + y?', 13,
        'Substitute x = 2y − 11 into the first equation. It gives 11y = 77, so y = 7 and x = 3. Then 2x + y = 13.'],
    ],
    [
      ['Two lines, x + 2y = 14 and 5x − 2y = 22, intersect at (x, y). What is 3x − y?', 14,
        'Add the equations to get 6x = 36. Substituting x = 6 gives y = 4. The requested value is 18 − 4 = 14.'],
      ['Two lines, 2x + 3y = 23 and 2x − y = 11, intersect at (x, y). What is 3x − y?', 18,
        'Subtract the second equation from the first to get 4y = 12. Then y = 3 and x = 7, giving 21 − 3 = 18.'],
    ],
  ],
  nonlinearEq: [
    [
      ['What is the real solution to √(5x + 19) = x + 1?', 6,
        'Squaring gives x² − 3x − 18 = 0, with candidates 6 and −3. Only 6 makes x + 1 nonnegative and satisfies the original equation.'],
      ['What is the real solution to √(6x + 22) = x + 1?', 7,
        'Squaring gives x² − 4x − 21 = 0, with candidates 7 and −3. Only 7 makes x + 1 nonnegative and satisfies the original equation.'],
    ],
    [
      ['The graphs y = x² − 4x + 5 and y = 2x intersect twice. What is the sum of the x-coordinates of their intersections?', 6,
        'Setting the expressions equal gives x² − 6x + 5 = 0. The roots are 1 and 5, so the sum is 6.'],
      ['The graphs y = x² − 5x + 11 and y = 2x + 1 intersect twice. What is the sum of the x-coordinates of their intersections?', 7,
        'Setting the expressions equal gives x² − 7x + 10 = 0. The roots are 2 and 5, so the sum is 7.'],
    ],
  ],
};

export const playbookMethodSkills = Object.keys(forms);
const methodForms = Object.entries(forms).flatMap(([skill, pairs]) =>
  pairs.map((pair, index) => pair.map(([prompt, answer, explanation], side) => ({
    id: 'calc-playbook-' + skill.toLowerCase() + '-' + (index + 1) + '-' + (side + 1),
    skill, level: 'Hard', prompt, answer, explanation, reserved: true,
  }))));
export const playbookMethodItems = methodForms.flat();
export const playbookMethodPairs = methodForms.map(pair => pair.map(item => item.id));

export function freshPlaybookPairs(state, skill) {
  const seen = practiceExposure(state);
  return methodForms.filter(pair => pair[0].skill === skill && pair.every(item => !seen.has(item.id)))
    .map(pair => pair.map(item => item.id));
}

// An observed strategy needs at least two paired trials without a tradeoff
// in accuracy or blanks. A timing-only result requires clean answers on both sides.
function preferred(pairs, wins, improves) {
  if (pairs.length < 2) return null;
  return [0, 1].find(side =>
    pairs.every(pair => wins(pair[side], pair[1 - side])) &&
    pairs.some(pair => improves(pair[side], pair[1 - side]))) ?? null;
}

const safeOutcomes = (a, b) => a.correct >= b.correct && a.blank <= b.blank;
const betterOutcomes = (a, b) => a.correct > b.correct || a.blank < b.blank;

const summarize = (pairs, side) => {
  const rows = pairs.map(pair => pair[side]);
  return {
    correct: rows.reduce((sum, row) => sum + row.correct, 0),
    total: rows.reduce((sum, row) => sum + row.total, 0),
    blank: rows.reduce((sum, row) => sum + row.blank, 0),
    ...(rows.every(row => Number.isFinite(row.seconds)) ? { seconds: rows.reduce((sum, row) => sum + row.seconds, 0) } : {}),
  };
};

function playbookPacing(state, section) {
  const pairs = completedPacingPairs(state.runs, section).filter(([usual, flagged]) => usual.total === flagged.total)
    .map(pair => pair.map(row => ({
      correct: row.correct, total: row.total, blank: row.accuracy.blank, reversed: row.accuracy.reversed, seconds: row.studySeconds,
    })));
  const winner = preferred(pairs, (a, b) => safeOutcomes(a, b) && a.reversed <= b.reversed,
    (a, b) => betterOutcomes(a, b) || a.reversed < b.reversed);
  const rule = winner === 1 ?
    'When I run out of productive moves, I’ll make my best provisional choice and flag it. On return, I’ll answer blanks first, then check flags where I can name a specific verification.' :
    winner === 0 ? 'I’ll keep my usual pace. I’ll leave time to fill blanks and return to questions where I can name a specific verification.' : null;
  return {
    section, label: accuracySections[section], paired: pairs.length, rule,
    outcomes: pairs.length ? ['Usual pacing', 'Flag and return'].map((label, side) => ({ label, ...summarize(pairs, side) })) : [],
  };
}

const methods = ['algebra', 'desmos'];
const methodLabels = ['Algebra', 'Desmos'];
const methodRules = {
  systems: ['Start with elimination or substitution when the coefficients make it quick. Check the requested expression using both values.',
    'Graph both equations, then use both intersection coordinates in the requested expression.'],
  nonlinearEq: ['Start with algebra on familiar radical equations and intersections. Verify each candidate in the original equations.',
    'Graph the original sides or equations and read the intersections. Substitute candidates to check domain restrictions.'],
};

function playbookMethod(state, skill) {
  const attempts = new Map(attemptFreshness(state.attempts).filter(row => row.fresh && row.timed && !row.guided &&
    !row.hintsUsed && !row.setupShown && methods.includes(row.strategy)).map(row => [row.id, row]));
  const pairs = methodForms.filter(pair => pair[0].skill === skill).flatMap(pair => {
    for (const run of state.runs) {
      if (run.kind !== 'calc-compare') continue;
      const rows = pair.map(item => attempts.get(run.id + '-' + item.id));
      const match = methods.map(method => rows.find(row => row?.strategy === method));
      if (match.every(Boolean)) return [match.map(row => ({
        correct: Number(row.outcome === 'correct' && row.confidence !== 'low'), total: 1,
        blank: Number(row.outcome === 'skipped'), seconds: row.seconds,
      }))];
    }
    return [];
  });
  const resultWinner = preferred(pairs, safeOutcomes, betterOutcomes);
  const timingWinner = pairs.every(pair => pair.every(row => row.correct && row.seconds > 0)) ?
    preferred(pairs, (a, b) => b.seconds - a.seconds >= 5, (a, b) => b.seconds - a.seconds >= 5) : null;
  const winner = resultWinner ?? timingWinner;
  return {
    skill, paired: pairs.length, rule: winner === null ? null : methodRules[skill][winner],
    outcomes: pairs.length ? methodLabels.map((label, side) => ({ label, ...summarize(pairs, side) })) : [],
  };
}

export function testDayPlaybook(state) {
  return {
    pacing: Object.keys(accuracySections).map(section => playbookPacing(state, section)),
    methods: playbookMethodSkills.map(skill => playbookMethod(state, skill)),
  };
}
