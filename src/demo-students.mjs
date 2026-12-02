import { addDays, emptyState } from './model.mjs';
import { conditions } from './test-day-details.mjs';

export const demoProfiles = { reading: 'Reading and Writing focus', math: 'Math focus' };

export function demoStudent(profile, today) {
  const reading = profile === 'reading';
  const skill = reading ? 'central' : 'systems';
  const section = reading ? 'reading' : 'math';
  const date = offset => addDays(today, offset);
  const ref = reading ? ['hard-coverage-central-1', 'hard-coverage-central-2'] : ['teach-systems-1', 'teach-systems-2'];
  return { ...emptyState(),
    attempts: [
      ...ref.map((item, i) => ({ id: 'demo-miss-' + i, date: date(-5 + i), skill, ref: item,
        outcome: 'miss', cause: 'setup', confidence: 'high', timed: true, fresh: true, level: 'Hard' })),
      { id: 'demo-transfer', date: date(-2), skill: reading ? 'linearFunctions' : 'boundaries', ref: 'Demo transfer check',
        outcome: 'correct', confidence: 'high', timed: true, fresh: true, transferCheck: true, level: 'Medium' },
      { id: 'demo-debrief', date: date(-8), skill, ref: 'Bluebook · 7, ' + (reading ? 'Reading and Writing' : 'Math') + ' Module 2, Q4',
        outcome: 'guess', confidence: 'low', timed: true, fresh: true, cause: 'pacing' },
    ],
    scores: [
      { id: 'demo-bluebook', date: date(-8), source: 'bluebook', form: '7', total: 1520, math: reading ? 780 : 740,
        reading: reading ? 740 : 780, comparable: true, testDay: { checks: Object.keys(conditions), issues: ['rushed'], section } },
      { id: 'demo-official', date: date(-3), source: 'official', form: '', total: 1480, math: reading ? 780 : 700,
        reading: reading ? 700 : 780, comparable: false, testDay: { checks: [], issues: ['stuck'], section } },
    ],
  };
}
