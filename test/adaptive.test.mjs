import test from 'node:test';
import assert from 'node:assert/strict';
import { adaptiveItems, adaptiveMode, adaptivePlan, adaptiveRetests } from '../src/adaptive.mjs';
import { emptyState, validateState, getReviews } from '../src/model.mjs';
import { mockItems } from '../src/mock.mjs';
import { lessonItems } from '../src/lessons.mjs';

const today = '2026-11-29';
const entry = (ref, extra = {}) => ({
  id: ref, ref, skill: 'systems', date: today, outcome: 'miss', confidence: 'high', fresh: true, ...extra,
});

test('adaptive routes distinguish setup, concept, execution, pace, and weak confidence', () => {
  for (const [cause, mode] of [['setup','setup'],['concept','concept'],['execution','execution'],['pacing','pacing'],['method','pacing']]) {
    const plan = adaptivePlan([entry('bank-1', {cause})], today, 'systems');
    assert.equal(plan.mode, mode);
    assert.equal(plan.items[0].mode, mode);
    assert.ok(plan.items.every(item => item.mode !== 'reserve'));
  }
  assert.equal(adaptiveMode(entry('guess', { outcome: 'guess', seconds: 155 })), 'variation');
  assert.equal(adaptiveMode(entry('slow', { outcome: 'correct', seconds: 155 })), 'pacing');
});

test('automatic focus uses fresh recent evidence and avoids seen questions and reserve items', () => {
  const records = [entry('A1', { skill: 'equivalent', date: '2026-09-14' }),
    entry('A2', { skill: 'nonlinearEq', cause: 'concept' }),
    entry('A3', { skill: 'nonlinearEq', cause: 'concept' }),
    entry('adapt-nonlinearEq-3', { skill: 'nonlinearEq', outcome: 'correct' }),
    entry('ADAPT-NONLINEAREQ-7', { skill: 'nonlinearEq', fresh: false, outcome: 'correct' })];
  const plan = adaptivePlan(records, today);
  assert.equal(plan.skill, 'nonlinearEq');
  assert.equal(plan.mode, 'concept');
  assert.ok(plan.items.every(item => !['adapt-nonlinearEq-3','adapt-nonlinearEq-7'].includes(item.id)));
  assert.deepEqual(adaptiveRetests(records, 'nonlinearEq').map(item => item.mode), ['reserve','reserve']);
  assert.deepEqual(adaptiveRetests([...records, entry('adapt-nonlinearEq-8', { skill: 'nonlinearEq' })], 'nonlinearEq')
    .map(item => item.id), ['adapt-nonlinearEq-9']);
  assert.equal(adaptivePlan(records, today, 'trig'), null);
  const exhausted = adaptiveItems.filter(item => item.skill === 'systems' && item.mode !== 'reserve')
    .map(item => entry(item.id, {outcome: 'correct'}));
  assert.equal(adaptivePlan(exhausted, today, 'systems'), null);
  assert.equal(adaptiveRetests(exhausted, 'systems').length, 2);
});

test('guided concept practice schedules retests and cannot substitute for them', () => {
  const guided = entry('adapt-systems-3', { guided: true, outcome: 'correct' });
  const review = getReviews([guided])[0];
  assert.equal(review.due, '2026-12-01');
  assert.equal(review.stage, 1);
});

test('original adaptive questions have unique ids and independently verified answer keys', () => {
  const all = [...adaptiveItems, ...mockItems, ...lessonItems];
  assert.equal(new Set(all.map(item => item.id)).size, all.length);
  assert.equal(adaptiveItems.length, 36);
  const expected = [
    (227-26*7)/5, (32*11-272)/5, -2*3, 8+(24-5*4)/3, 3*((11+5)/4)-5, 3*4, 7*4, 4*1.5+30*1.5, 28-(166-28*4)/3,
    4-3**2, (3+Math.sqrt(49))/2, 15, 11-4, 4, 4-3, 7-5**2, 17-4**2, Math.sqrt(4+60),
    28/4, 3+.5-1.5, '(x − 7)(x + 1)', 2, 6, 2*(7/2)-3, 5/2-.5, 35/7, 2*(3+0.5),
    1000*Math.sqrt(1.21), 240*.7**2, (Math.sqrt(1.44)-1)*100, Math.sqrt(.81)*100, (8-2)*(34-13)/(4-1),
    Math.sqrt(4/9), 12*Math.log2(8), (Math.sqrt(1.69)-1)*100, (27-3)*(50-10)/(9-1),
  ];
  assert.equal(expected.length, adaptiveItems.length);
  for (const [index, item] of adaptiveItems.entries()) {
    const actual = item.choices?.[item.answer] ?? item.answer;
    if (typeof expected[index] === 'number') assert.ok(Math.abs(Number(actual)-expected[index]) < 1e-7, item.id);
    else assert.equal(actual, expected[index], item.id);
    assert.ok(item.explanation.length > 20);
  }
});

test('saved adaptive runs retain mode, setup and strategy when loading a backup', () => {
  const data = validateState({ ...emptyState(),
    attempts: [entry('Q', { work: '3x + 4y = 15', strategy:'algebra' })],
    runs: [{id:'r1',date:today,title:'Adaptive Math drill',kind:'adaptive',total:3,correct:1,
      flagged:0,flaggedCorrect:0,recovered:0,adaptive:{skill:'systems',mode:'setup'}}],
  });
  assert.equal(data.attempts[0].work, '3x + 4y = 15');
  assert.equal(data.attempts[0].strategy, 'algebra');
  assert.deepEqual(data.runs[0].adaptive, {skill:'systems',mode:'setup'});
});
