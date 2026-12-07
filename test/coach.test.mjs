import test from 'node:test';
import assert from 'node:assert/strict';
import { emptyState, getReviews, grade, skills, validateState } from '../src/model.mjs';
import { coachQueue, nextCoachAction, repairCandidates, selectCoachCheck } from '../src/coach.mjs';
import { coachItems } from '../src/coach-items.mjs';
import { lessons, lessonItems } from '../src/lessons.mjs';
import { mockItems } from '../src/mock.mjs';
import { readingModules } from '../src/reading-modules.mjs';

const on = '2026-12-14';
const attempt = (id, options = {}) => ({
  id, ref: id, date: '2026-12-10', skill: 'linearTwo', outcome: 'miss', confidence: 'high', fresh: true, ...options,
});

test('coach queues only independent recent evidence and knows which mistakes were reviewed', () => {
  const candidates = [
    attempt('recent-miss'),
    attempt('guess', { outcome: 'guess' }),
    attempt('slow-correct', { outcome: 'correct', seconds: 155 }),
    attempt('left-unseen', { outcome: 'skipped' }),
    attempt('guided', { guided: true }),
    attempt('trial', { trial: true }),
    attempt('past', { date: '2026-10-01' }),
    attempt('repaired', { repairedOn: '2026-12-13' }),
  ];
  assert.deepEqual(repairCandidates(candidates, on).map(item => item.id), ['recent-miss', 'guess', 'slow-correct']);
  assert.equal(coachQueue({ ...emptyState(), attempts: candidates }, on).repairs.length, 3);
});

test('repair schedules from the review date and fresh later checks advance both stages', () => {
  const answer = attempt('original', { repairedOn: '2026-12-13', cue: 'Set the other coordinate to zero.' });
  const early = attempt('early', { date: '2026-12-14', outcome: 'correct' });
  const ready = attempt('fresh1', { date: '2026-12-15', outcome: 'correct', timed: true, reviewPass: 1 });
  const second = attempt('fresh2', { date: '2026-12-20', outcome: 'correct', timed: true, reviewPass: 2 });
  const exported = validateState({ ...emptyState(), attempts: [answer, early] });
  assert.equal(exported.attempts[0].outcome, 'miss');
  assert.equal(exported.attempts[0].repairedOn, answer.repairedOn);
  assert.deepEqual(getReviews(exported.attempts), [{ skill: 'linearTwo', due: '2026-12-15', stage: 1 }]);
  assert.deepEqual(getReviews([...exported.attempts, ready]), [{ skill: 'linearTwo', due: '2026-12-20', stage: 2 }]);
  assert.deepEqual(getReviews([...exported.attempts, ready, second]), []);
});

test('mixed checks select focus and domain variation, preserving both module banks and previously opened questions', () => {
  const newIds = new Set(coachItems.map(item => item.id));
  for (const item of [...lessonItems, ...mockItems, ...Object.values(readingModules).flat()]) assert(!newIds.has(item.id));
  const first = selectCoachCheck(coachItems, 'math', [], ['systems', 'nonlinearEq']);
  assert.equal(first.length, 6);
  assert(first.some(item => item.skill === 'systems'));
  assert(first.some(item => item.skill === 'nonlinearEq'));
  assert.equal(new Set(first.map(item => skills[item.skill].domain)).size, 4);
  const second = selectCoachCheck(coachItems, 'math', [attempt(first[0].id)], [], first.map(item => item.id));
  assert(!second.some(item => first.some(previous => previous.id === item.id)));
  const reading = selectCoachCheck(coachItems, 'reading', [], ['transitions']);
  assert(reading.some(item => item.skill === 'transitions'));
  assert.equal(new Set(reading.map(item => skills[item.skill].domain)).size, 4);
  assert.equal(Object.keys(lessons).length, Object.keys(skills).length);
});

test('Coach Math questions match independent calculations and both sections keep eligible backups', () => {
  const expected = [24/4+24/3,18*120/48,(14/2)**2,(6+8+10)*25/10,(390-27*12)/(18-12),640*Math.sqrt(.25),
    62-4,6**2+8**2,Math.floor((182-32)/4.75),48/6,9*21-8*20,Math.sqrt(13**2-12**2)/12,
    18+3*(-24/8),2*Math.sqrt(4),(28-9)/28,54*3**2,(44+6-4)/3,100*(1.25*.84-1),2-35/5,
    16-7,20*(10/4)-15/(10/4),(40-8)/(9-1)*(27-3)];
  const math = coachItems.filter(item => !item.choices);
  assert.equal(math.length, expected.length);
  math.forEach((item,index) => assert(grade(item, String(expected[index])), item.id));
  const saved = validateState({ ...emptyState(), coachOpened: [coachItems[0].id, coachItems.at(-1).id] });
  assert.deepEqual(saved.coachOpened, [coachItems[0].id, coachItems.at(-1).id]);
});

test('Today resumes practice, then chooses a playable due retest before repair or drills', () => {
  const state = { ...emptyState(), attempts: [
    attempt('reviewed', { repairedOn: '2026-12-11' }),
    attempt('other-reviewed', { skill: 'systems', repairedOn: '2026-12-11' }),
    attempt('unreviewed', { skill: 'trig' }),
  ] };
  const actions = { canRetest: skill => skill === 'systems', freshCount: () => 6 };
  assert.deepEqual(nextCoachAction(state, on, { ...actions, active: true }), { kind: 'resume' });
  assert.deepEqual(nextCoachAction(state, on, actions), { kind: 'retest', skill: 'systems', inApp: true });
  assert.equal(nextCoachAction(state, on, { ...actions, canRetest: () => false }).inApp, false);
  const tomorrow = { ...state, attempts: [attempt('due-later', { repairedOn: on }), state.attempts[2]] };
  assert.equal(nextCoachAction(tomorrow, on, actions).entry.id, 'unreviewed');
});

test('Today starts without scores and finds fresh questions in either section', () => {
  const state = emptyState();
  const actions = { canRetest: () => false, freshCount: section => section === 'math' ? 0 : 4 };
  assert.deepEqual(nextCoachAction(state, on, actions), { kind: 'fresh', section: 'reading', count: 4 });
  assert.deepEqual(nextCoachAction(state, on, { ...actions, freshCount: () => 0 }), { kind: 'official', section: 'reading' });
});
