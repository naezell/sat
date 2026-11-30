import test from 'node:test';
import assert from 'node:assert/strict';
import { calculatorItems, desmosCourse, freshCalculatorItems, calculatorMethodStats } from '../src/desmos-course.mjs';
import { emptyState, resources, skills, validateState } from '../src/model.mjs';
import { questions } from '../src/questions.mjs';
import { adaptiveItems } from '../src/adaptive.mjs';
import { lessonItems } from '../src/lessons.mjs';
import { mockItems } from '../src/mock.mjs';

test('all six Desmos lessons include examples and independent questions', () => {
  const entries = Object.entries(desmosCourse);
  assert.equal(entries.length,6);
  for (const [topic,lesson] of entries) {
    assert.equal(lesson.entries.length,2);
    assert.ok(lesson.steps.length >= 3);
    assert.equal(freshCalculatorItems(topic,[]).length,4);
  }
  assert.equal(resources.satDesmos,'https://www.desmos.com/testing/collegeboard/graphing');
  const all = [...calculatorItems,...questions,...adaptiveItems,...lessonItems,...mockItems];
  assert.equal(new Set(all.map(item=>item.id)).size,all.length);
  assert.ok(calculatorItems.every(item=>skills[item.skill].section==='Math' && item.methodTip));
});

test('independent arithmetic agrees with all 36 course and timed-set answers', () => {
  const expected = [
    7+10, (-4-Math.sqrt(16+84))/2, Math.sqrt(18-2)*2, (1+Math.sqrt(1+24))/2,
    (13-1)/3+1, 3*4,3,(5+3)/2,
    3*(-2)**2-4*(-2)+7, 1.2**(3-1),27*(27/18),2*(7-4)**2,
    (38+18)/7,Math.sqrt(1+24),65*1.16,14-(8/2)**2,
    (15-9)/(4-2)*8+9, (38-8)/2, Math.sqrt(45/20), (17-5)/4*5, 35/7, -12/4, 2*7, 21/3,
    4*((11+7)/(4+2))-7,7,25*(1.4**2),(45-9)/6,16/4,20-(6/2)**2,
    6+(14-6)/2,2*Math.sqrt(13-8+4),18*1.5**2,3-3*4,180*.85*.9,(2+Math.sqrt(4+60))/2,
  ];
  assert.equal(calculatorItems.length,expected.length);
  for (const [i,item] of calculatorItems.entries()) assert.ok(Math.abs(item.answer-expected[i])<1e-7,item.id);
});

test('two timed sets are disjoint and previously opened items are excluded', () => {
  const first = freshCalculatorItems('mixed',[]);
  const visible = first.map(item=>({ref:item.id.toUpperCase()}));
  const second = freshCalculatorItems('mixed',visible);
  assert.equal(first.length,6);
  assert.equal(second.length,6);
  assert.equal(new Set([...first,...second].map(item=>item.id)).size,12);
  assert.deepEqual(freshCalculatorItems('mixed',[...visible,...second.map(item=>({ref:item.id}))]),[]);
});

test('method comparisons distinguish accuracy from elapsed time and exclude blanks', () => {
  assert.deepEqual(calculatorMethodStats([
    {strategy:'algebra',outcome:'correct',seconds:8},
    {strategy:'algebra',outcome:'miss',seconds:14},
    {strategy:'desmos',outcome:'correct',seconds:20},
    {strategy:'desmos',outcome:'skipped',seconds:300},
    {strategy:'both',outcome:'guess'},
    {strategy:'other',outcome:'correct',seconds:2},
  ]), [
    {strategy:'algebra',answered:2,correct:1,seconds:11},
    {strategy:'desmos',answered:1,correct:1,seconds:20},
    {strategy:'both',answered:1,correct:1,seconds:null},
  ]);
});

test('backup preserves calculator progress, seen items, and method tags', () => {
  const day='2026-11-29';
  const report={id:'course-run', date:day,title:'Desmos timed mixed set',kind:'calc-mix',calculatorTopic:'mixed',
    total:6,correct:1,flagged:0,flaggedCorrect:0,recovered:0};
  const saved=validateState({...emptyState(),runs:[report],calculatorSeen:['calc-mixed-1','calc-mixed-1'],
    attempts:[{id:'question',ref:'calc-mixed-1',date:day,skill:'systems',outcome:'correct',strategy:'desmos',seconds:15}]});
  assert.deepEqual(saved.runs[0],report);
  assert.deepEqual(saved.calculatorSeen,['calc-mixed-1']);
  assert.equal(saved.attempts[0].strategy,'desmos');
  assert.equal(saved.attempts[0].seconds,15);
  assert.deepEqual(validateState(emptyState()),emptyState());
});
