import assert from 'node:assert/strict';
import test from 'node:test';
import { bankFilters, batchProgress, bluebookCalendar, calendarSummary, calendarTasks, checkpointRecord, finishCheckpoint,
  nextHardBatch, satTarget } from '../src/official-cadence.mjs';
import { addDays, emptyState, validateState } from '../src/model.mjs';
import { buildDebrief } from '../src/bluebook-debrief.mjs';
import { officialAttempts, parseOfficialLog } from '../src/official-log.mjs';
import { rankDailySkills, buildDailyPlan } from '../src/daily-session.mjs';
import { mergeBackups, syncDifferences } from '../src/sync-tools.mjs';

const march = '2027-03-06';
const may = '2027-05-01';
const today = '2027-01-16';
const finishedAt = Date.parse(today + 'T18:00:00Z');
const checkpoint = { target: march, scheduled: today, actualDate: today, form: '7', finishedAt };
const day = 86_400_000;
const scores = { total: 1400, math: 690, reading: 710 };
const study = testDate => ({ testDate, sessions: 4 });

test('calendar spaces early sittings and reserves a final form about two weeks before test day', () => {
  for (const target of [march, may, '2027-06-05']) {
    const state = { ...emptyState(), study: study(target) };
    assert.equal(satTarget(state), target);
    const schedule = bluebookCalendar(state, target);
    assert.equal(schedule.at(-1).date, addDays(target, -14));
    for (let index = 1; index < schedule.length - 1; index++) {
      assert.equal(schedule[index].date, addDays(schedule[index - 1].date, 21));
    }
  }
  assert.equal(satTarget(emptyState()), march);
  const summary = calendarSummary(emptyState(), today, finishedAt);
  assert.equal(summary.nextTest.date, today);
  assert.equal(summary.remaining, 49);
});

test('official checklist uses per-date registration, a 30-day loan lead, and the Bluebook setup window', () => {
  const deadlines = [[march, '2027-02-19'], [may, '2027-04-16'], ['2027-06-05', '2027-05-21']];
  for (const [target, registration] of deadlines) {
    const list = calendarTasks(target);
    const byId = Object.fromEntries(list.map(task => [task.id, task]));
    assert.equal(byId.registration.due, registration);
    assert.equal(byId['device-loan'].due, addDays(target, -30));
    assert.equal(byId['device-loan'].optional, true);
    assert.equal(byId['device-check'].due, addDays(target, -30));
    assert.equal(byId['exam-setup'].opens, addDays(target, -5));
    assert.equal(byId['exam-setup'].due, addDays(target, -1));
    for (const id of ['ticket', 'photo-id', 'charge', 'calculator']) assert.equal(byId[id].due, target);
  }
  const date = '2027-02-16';
  assert.equal(calendarSummary(emptyState(), date, finishedAt).nextDeadline.id, 'registration');
  assert.equal(calendarSummary({ ...emptyState(), calendarChecks: {
    [march + '/registration']: { checked: true, at: finishedAt },
  } }, date, finishedAt).nextDeadline, undefined);
  assert.ok(!calendarTasks('2027-03-07').some(task => task.id === 'registration'));
});

test('recording actual completion starts a real 24-hour clock and advances the next test', () => {
  const state = emptyState();
  const row = checkpointRecord(state, checkpoint, finishedAt);
  assert.deepEqual(row, checkpoint);
  assert.throws(() => checkpointRecord(state, { ...checkpoint, finishedAt: finishedAt + 1 }, finishedAt));
  assert.throws(() => checkpointRecord(state, { ...checkpoint, scheduled: '2027-01-15' }, finishedAt));
  const saved = { ...state, bluebookCheckpoints: [checkpoint] };
  assert.throws(() => checkpointRecord(saved, { ...checkpoint, scheduled: '2027-02-06', form: 'Test 07' }, finishedAt));
  const due = calendarSummary(saved, today, finishedAt + day);
  assert.equal(due.pendingReview.debriefDue, finishedAt + day);
  assert.equal(due.overdue, false);
  assert.equal(due.nextTest.date, '2027-02-06');
  assert.equal(calendarSummary(saved, today, finishedAt + day + 1).overdue, true);
});

test('saving the matching debrief closes its checkpoint and preserves actual Bluebook scores', () => {
  const state = { ...emptyState(), bluebookCheckpoints: [checkpoint] };
  const result = buildDebrief(state, { date: today, form: 'Test 7', comparable: true, scores, notes: [] }, () => 'score1');
  assert.throws(() => finishCheckpoint(result, checkpoint, '8', today, finishedAt + 1));
  const closed = finishCheckpoint(result, checkpoint, 'Test 7', today, finishedAt + 1);
  assert.equal(calendarSummary(closed, today, finishedAt + 2).pendingReview, undefined);
  assert.equal(closed.scores[0].source, 'bluebook');
  assert.deepEqual(validateState(closed).bluebookCheckpoints, closed.bluebookCheckpoints);
});

test('Hard batches follow recent weak skills, keep an open assignment, and guide exact filters', () => {
  const state = emptyState();
  let id = 0;
  const uid = () => String(++id);
  const afterDebrief = buildDebrief(state, { date: today, form: '8', comparable: true, scores,
    notes: [{ module: 'reading-1', question: '15', skill: 'evidence', outcome: 'guess' }] }, uid);
  const batch = nextHardBatch(afterDebrief, today);
  assert.equal(batch.skill, 'evidence');
  assert.equal(batch.batchSize, 6);
  assert.deepEqual(bankFilters(batch.skill, batch.level), ['SAT', 'Reading and Writing', 'Information and Ideas', 'Command of Evidence', 'Hard']);
  const open = { id: 'assignment', skill: 'equivalent', level: 'Hard', batchSize: 6, date: today };
  assert.equal(nextHardBatch({ ...afterDebrief, officialAssignments: [open] }, today).skill, 'equivalent');
  assert.equal(nextHardBatch({ ...afterDebrief, officialAssignments: [{ ...open, completed: today }] }, today).skill, 'evidence');
  assert.deepEqual(validateState({ ...state, officialAssignments: [open] }).officialAssignments, [open]);
  assert.equal(nextHardBatch(state, today).skill, 'evidence');
});

test('quick results feed Today and repeated or skipped IDs do not count toward the batch', () => {
  const assignment = { id: 'hard-batch', skill: 'models', level: 'Hard' };
  let counter = 0;
  const uid = () => 'attempt-' + ++counter;
  const first = officialAttempts(parseOfficialLog('a,miss\nb,guess\nc,skipped', 'correct'), assignment, [], today, true, uid);
  const next = officialAttempts(parseOfficialLog('a,correct\nd,correct', 'miss'), assignment, first, today, true, uid);
  const attempts = [...first, ...next];
  assert.equal(batchProgress(attempts, assignment.id), 3);
  assert.equal(next[0].fresh, false);
  const ranked = rankDailySkills(attempts, today);
  assert.equal(ranked[0].skill, 'models');
  assert.equal(ranked[0].errors, 2);
  assert.equal(buildDailyPlan(today, [], ranked, () => true, () => true).steps[0].skill, 'models');
});

test('backup merges retain completed debriefs and latest changes to each checklist item', () => {
  const key = march + '/ticket';
  const device = { ...emptyState(), bluebookCheckpoints: [checkpoint],
    calendarChecks: { [key]: { checked: false, at: finishedAt + 5 } } };
  const cloud = { ...emptyState(), bluebookCheckpoints: [{ ...checkpoint, debriefedAt: finishedAt + 1 }],
    calendarChecks: { [key]: { checked: true, at: finishedAt + 3 } } };
  const merged = mergeBackups(device, cloud, 'cloud');
  assert.equal(merged.bluebookCheckpoints[0].debriefedAt, finishedAt + 1);
  assert.equal(merged.calendarChecks[key].checked, false);
  assert.equal(syncDifferences(device, cloud).different, 2);
});
