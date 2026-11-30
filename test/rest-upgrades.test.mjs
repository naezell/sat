import { test } from 'node:test';
import assert from 'node:assert/strict';
import { emptyState, grade, skills, validateState } from '../src/model.mjs';
import { diagnosisItems, mixedTransferItems, diagnosisPriority, alternateCandidate, transferSet } from '../src/skill-lab.mjs';
import { accuracySet } from '../src/accuracy-practice.mjs';
import { auditBank, reservedOverlap } from '../src/content-quality.mjs';
import { mockBank } from '../src/mock.mjs';
import { coachItems } from '../src/coach-items.mjs';
import { parseOfficialLog, officialAttempts } from '../src/official-log.mjs';

test('every SAT skill has original diagnosis, alternate explanation, and reserved transfer', () => {
  const expected = Object.keys(skills).sort();
  const diagnoseSkills = [...new Set(diagnosisItems.map(item => item.skill))].sort();
  const transferSkills = [...new Set(mixedTransferItems.map(item => item.skill))].sort();
  assert.deepEqual(diagnoseSkills, expected);
  assert.deepEqual(transferSkills, expected);
  assert.ok(diagnosisItems.every(item => item.setup && item.alternate && item.alternate !== item.explanation));
  assert.deepEqual(auditBank([...diagnosisItems, ...mixedTransferItems]).filter(row => row.issues.length), []);
  for (const skill of expected) {
    const [before,target,after] = transferSet(emptyState(), coachItems, skill);
    assert.equal(target.skill, skill);
    assert.equal(new Set([before, target, after].map(item => skills[item.skill].domain)).size, 3);
  }
  const overlap = reservedOverlap({ diagnose: diagnosisItems, transfer: mixedTransferItems,
    mockA: Object.values(mockBank('a')).flat(), mockB: Object.values(mockBank('b')).flat() });
  assert.deepEqual(overlap, []);
});

test('independently recalculate all new Math diagnosis and transfer keys', () => {
  const cases = {
    linear: [(112 - 28) / 12, (14 - 10) / (8 - 6)],
    lineartwo: [11 - 2 * (23 - 11) / (6 - 2), 10 + 6 * (10 / 4)],
    inequalities: [(40 - 16) / 3, Math.floor(9 - 4 / 2) + 1],
    linearfunctions: [18 + (1 - 3) * (10 - 18) / (7 - 3), 10 + (8 - 2) / ((26 - 8) / (10 - 4))],
    equivalent: [2 * 8 - 4, (6 ** 2 - 25) / (6 - 5) - 6],
    nonlinearfn: [8 * (2 ** 3 - 2), 2 * Math.sqrt((29 - 11) / 2)],
    rates: [17 * 42 / 7, 12 * 8 / 1.5],
    percentages: [240 * (1 - 0.30) * (1 - 0.25), 102 / (1 - 0.15)],
    distributions: [(5 * 24 + 36) / 6, (5 + 11 + 14 + 20 + 28) / 5],
    models: [54 - (7 - 5) * (54 - 18) / (7 - 1), 91 - (68 + 104) / 2],
    probability: [6 / 24, (6 - 4) / 6],
    inference: [54 - 6, (39 - 27) / 2],
    area: [4 * 6 * 7 * 2, 210 / 14],
    triangles: [36 * 15 / 9, Math.round(2 * (180 - 46) / 3)],
    trig: [7 / Math.hypot(7,24), 20 / Math.sqrt(29 ** 2 - 20 ** 2)],
    circles: [Math.hypot(4 + 2,11 - 3) ** 2, (18 / 2) ** 2],
  };
  for (const [id, [initial,later]] of Object.entries(cases)) {
    assert.ok(grade(diagnosisItems.find(item => item.id === `lab-diagnose-${id}-1`), initial), id);
    assert.ok(grade(mixedTransferItems.find(item => item.id === `lab-transfer-${id}-1`), later), id);
  }
});

test('verify new Reading choices against the passages and goals', () => {
  const answers = {
    central:['Teaching maintenance helped','Separating reasons for'], words:['perceive','revise'],
    purpose:['It explains why a second','It illustrates the burden'], connections:['It describes a condition','It identifies why'],
    synthesis:['Valve K is lighter','The west trail is 1.3'], transitions:['Nevertheless,','Even so,'],
    boundaries:['noon;','platform,'], form:['marks','is'],
  };
  for (const [id, [initial,later]] of Object.entries(answers)) {
    const first = diagnosisItems.find(item => item.id === `lab-diagnose-${id}-3`);
    const next = mixedTransferItems.find(item => item.id === `lab-transfer-${id}-3`);
    assert.ok(first.choices[first.answer].startsWith(initial), id);
    assert.ok(next.choices[next.answer].startsWith(later), id);
  }
});

test('an exhausted diagnostic can route recurrence to another explanation once', () => {
  const day = '2026-11-30';
  const state = { ...emptyState(), labOpened: ['lab-diagnose-linear-1'], attempts: [
    { id:'lesson', ref:'lab-diagnose-linear-1', skill:'linear', date:'2026-11-27', outcome:'help', diagnosis:'setup-helped', guided:true, fresh:true },
    { id:'one', ref:'miss-one', skill:'linear', date:'2026-11-29', outcome:'miss', fresh:true },
    { id:'two', ref:'miss-two', skill:'linear', date:day, outcome:'miss', fresh:true },
  ] };
  assert.equal(diagnosisPriority(state,day,'linear'), 'linear');
  assert.equal(alternateCandidate(state,'linear').id,'lesson');
  state.attempts[0].alternateReviewedOn = day;
  assert.equal(diagnosisPriority(validateState(state),day,'linear'), undefined);
});

test('two matched pacing rounds use separate banks and preserve legacy exposures', () => {
  for (const section of ['math', 'reading']) {
    const one = accuracySet(emptyState(),'usual',section);
    const seen = validateState({...emptyState(),labOpened:one.map(i=>i.id)});
    assert.deepEqual(accuracySet(seen,'usual',section),[]);
    const two = accuracySet(seen,'usual',section,2);
    const other = accuracySet(seen,'flagged',section,2);
    assert.deepEqual(two.map(i=>i.skill),other.map(i=>i.skill));
    assert.ok(two.every(i=>!one.some(j=>j.id===i.id)));
    assert.ok(two.every(i=>i.id.includes('round2-flagged')));
    assert.equal(accuracySet(validateState({...seen,labOpened:[...seen.labOpened,...two.map(i=>i.id)]}),'usual',section,2).length,0);
  }
  const originalOrder = {...emptyState(),accuracyOrder:{math:1,reading:1}};
  const mathKeys = { usual:[(188-28*5)/4, -3*2, (18-7)/18, 18*11-6*4],
    flagged:[(146-23*4)/6, -4*2, (16-5)/16, 21*12-8*5] };
  for (const [form,values] of Object.entries(mathKeys)) accuracySet(originalOrder,form,'math',2)
    .forEach((item,i)=>assert.ok(grade(item,values[i]),item.id));
  const readingKeys = { usual:['rests','Gauge A gives','The later trial does not','It explains the condition'],
    flagged:['hangs','Filter A processes','The school report cannot','It explains the obstacle'] };
  for (const [form,keys] of Object.entries(readingKeys)) accuracySet(originalOrder,form,'reading',2)
    .forEach((item,i)=>assert.ok(item.choices[item.answer].startsWith(keys[i]),item.id));
});

test('official batch import validates before writing and keeps reattempts ineligible for fresh evidence', () => {
  const parsed = parseOfficialLog('qa123,correct\nqa456,guess\nqa789','miss');
  assert.deepEqual(parsed.map(row=>row.outcome),['correct','guess','miss']);
  let id=0;
  const attempts=officialAttempts(parsed,{ skill:'linear',level:'Medium',id:'assignment' },[
    {ref:'Official bank · QA123'}
  ],'2026-11-30',true,()=>String(++id));
  assert.deepEqual(attempts.map(row=>row.fresh),[false,true,true]);
  assert.equal(attempts[1].confidence,'low');
  assert.ok(attempts.every(row=>row.assignmentId==='assignment' && row.timed));
  assert.throws(()=>parseOfficialLog('qa1,correct\nQA1,guess','miss'),/repeats/);
  assert.throws(()=>parseOfficialLog('qa1,correct\nqa2,unknown','miss'),/Line 2/);
});
