import test from 'node:test';
import assert from 'node:assert/strict';
import { addDays, emptyState, grade } from '../src/model.mjs';
import { readinessReport } from '../src/readiness.mjs';
import { readBluebookSummary, readReportFile } from '../src/report-import.mjs';
import { buildDebrief } from '../src/bluebook-debrief.mjs';
import { pendingTransfer, transferSet } from '../src/skill-lab.mjs';
import { transferVariants } from '../src/transfer-variants.mjs';
import { coachItems } from '../src/coach-items.mjs';
import { auditBank } from '../src/content-quality.mjs';

const today = '2026-11-30';
const score = (form, date, total, math, reading, extra = {}) =>
  ({ source: 'bluebook', comparable: true, form, date, total, math, reading, ...extra });
const attempt = (id, date, fields = {}) =>
  ({ id, ref: id, date, skill: 'systems', outcome: 'miss', fresh: true, timed: true, ...fields });

test('goal evidence excludes repeat, future, unavailable and unofficial practice scores', () => {
  const state = { ...emptyState(), goal: 1500, scores: [
    score('Test 2', '2026-11-15', 1430, 720, 710),
    score('Test 02', '2026-11-24', 1560, 780, 780),
    score('Test 3', '2026-11-26', 1450, 760, 690),
    score('Test 4', '2026-11-30', 1580, 800, 780, { comparable:false }),
    score('Test 5', '2026-12-02', 1600, 800, 800),
    score('', '2026-11-30', 1500, 740, 760, { source:'official' }),
  ], attempts: [
    attempt('a', today, { checkIssue:'target' }),
    attempt('b', today, { cause:'execution' }),
    attempt('c', today, { skill:'inferences', outcome:'guess' }),
    attempt('dup', today, { ref:'b', cause:'execution' }),
    attempt('d', today, { guided:true }),
  ] };
  const report = readinessReport(state, today);
  assert.equal(report.latest.total,1450);
  assert.equal(report.best.total,1450);
  assert.equal(report.gap,50);
  assert.deepEqual(report.split.map(row=>[row.section,row.gain,row.needsBoth]),
    [['Math',40,true],['Reading and Writing',50,false]]);
  assert.deepEqual(report.priorities.map(p=>[p.cause,p.records.length]),[['execution',2],['unsure',1]]);
  assert.equal(readinessReport(emptyState(),today).gap,null);
});

test('report parser accepts scores on same and next lines and rejects conflicting or impossible values', async () => {
  const text = 'SAT Practice Test 12\nDate: 2026-11-28\nTotal Score\n1420\nMath Section Score: 710\n710 Reading and Writing';
  assert.deepEqual(readBluebookSummary(text),{form:'12',date:'2026-11-28',total:'1420',math:'710',reading:'710'});
  assert.deepEqual(readBluebookSummary('Math 740\nMath score: 750\nTotal 805\nReading and Writing 780'),{reading:'780'});
  const file = new File([text],'report.txt',{type:'text/plain'});
  assert.equal(await readReportFile(file),text);
  await assert.rejects(readReportFile(new File(['text'],'report.jpg')),/PDF or text/);
});

test('compact debrief saves a student-authored note with the item metadata', () => {
  const state = buildDebrief(emptyState(),{date:today,form:'9',comparable:false,scores:{total:null,math:null,reading:null},
    domainResults:{},notes:[{module:'math-1',question:'5',skill:'systems',outcome:'miss',cause:'execution',step:'  I answered x.  '}]},()=> 'qa');
  assert.equal(state.attempts[0].step,'I answered x.');
});

test('later transfer waits seven days, uses a fresh representation and yields to new misses', () => {
  const old = attempt('lab-transfer-percentages-1', addDays(today,-7), {transferCheck:true, outcome:'correct', skill:'percentages'});
  const state = { ...emptyState(), attempts:[old] };
  const availability = skill => transferSet(state,coachItems,skill).length;
  assert.equal(pendingTransfer(state,addDays(today,-1),availability),undefined);
  assert.equal(pendingTransfer(state,today,availability),'percentages');
  assert.equal(transferSet(state,coachItems,'percentages')[1].id,'lab-transfer-percentages-2');
  assert.equal(pendingTransfer({...state,attempts:[old,attempt('recent',today,{skill:'percentages'})]},today,availability),undefined);
});

test('new Math keys and selected Reading wording match independent review', () => {
  assert.deepEqual(auditBank(transferVariants).filter(row=>row.issues.length),[]);
  const values = [(18-3)/((7-3)/2+(18-14)/2), 2*Math.sqrt(5**2-3**2),
    ((7**2-3**2)-(6**2-2**2)), 100*(150/300-120/300)];
  transferVariants.slice(0,4).forEach((item,i)=>assert.ok(grade(item,values[i]),item.id));
  const anchors = ['Afternoon metal was 7°C','The reported number','sculpture,','For instance,'];
  transferVariants.slice(4).forEach((item,i)=>assert.ok(item.choices[item.answer].startsWith(anchors[i]),item.id));
});
