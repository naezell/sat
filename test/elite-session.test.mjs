import test from 'node:test';
import assert from 'node:assert/strict';
import { emptyState, skills, validateState } from '../src/model.mjs';
import { eliteBank, questionById } from '../src/question-bank.mjs';
import { bands, challengeView, elitePlan } from '../src/elite-session.mjs';
import { weeklyCoach } from '../src/weekly-coach.mjs';
import { scoreStrategy } from '../src/score-strategy.mjs';

test('every training band offers complete native-timing modules and shorter pressure drills', () => {
  for (const section of ['math','reading']) for (const tier of bands) {
    for (const mode of ['module','pressure','set']) {
      const plan = elitePlan(eliteBank, emptyState(), { section, tier, mode });
      const math = section === 'math';
      assert.equal(plan.count, mode === 'module' ? (math ? 22 : 27) : 6);
      assert.equal(plan.seconds, mode === 'module' ? (math ? 2100 : 1920) :
        mode === 'pressure' ? (math ? 420 : 330) : (math ? 570 : 432));
      assert.equal(plan.items.length, plan.count);
      assert.equal(new Set(plan.items.map(item => item.family)).size, plan.count);
      assert.equal(new Set(plan.items.map(item => skills[item.skill].domain)).size,4);
      assert.equal(plan.familiar.length,0);
      assert(plan.items.every(item => item.tier === tier && skills[item.skill].section === plan.section));
    }
  }
});

test('an opened guided question also protects the entire passage in elite sets', () => {
  const settings = {section:'reading',tier:1550,mode:'set'};
  const first = elitePlan(eliteBank, emptyState(), settings);
  const original = first.items.find(q => eliteBank.some(other => other.family === q.family && other.tier !== q.tier));
  const sibling = eliteBank.find(item => item.family === original.family && item.tier !== original.tier);
  const state = { ...emptyState(),coachOpened:[sibling.id] };
  const next = elitePlan(eliteBank, state, settings);
  assert(!next.items.some(item => item.family === original.family));
  const restricted = elitePlan([...first.items,sibling],state,settings);
  assert.equal(restricted.repeats,0);
  assert.deepEqual(restricted.familiar,[original.id]);
  assert(!elitePlan(first.items,{ ...state,coachOpened:[original.id] },settings).items.includes(original));
});

test('exhausted sets require explicit replay and cannot claim fresh work', () => {
  const settings = {section:'math',tier:1500,mode:'module'};
  const state = validateState({ ...emptyState(),coachOpened:eliteBank.map(item => item.id) });
  assert.equal(state.coachOpened.length,1000);
  assert.equal(elitePlan(eliteBank,state,settings).items.length,0);
  const retry = elitePlan(eliteBank,state,{...settings,replay:true});
  assert.equal(retry.repeats,22);
  assert.equal(retry.familiar.length,22);
  assert.match(challengeView(eliteBank,state,settings,[]),/Rehearse module/);
  assert.equal(elitePlan(eliteBank,state,{...settings,tier:1600}),null);
});

test('answers survive validated storage with stable question references and guided status', () => {
  const date='2026-12-19';
  const state=validateState({...emptyState(),attempts:eliteBank.map(item => ({
    date, id:'a'.repeat(36)+'-'+item.id,ref:item.id,skill:item.skill,outcome:'correct',fresh:false,guided:true,
  })),runs:['elite','reading-coach'].map(kind => ({id:kind,kind,date,title:kind,total:1,correct:1,
    flagged:0,flaggedCorrect:0,recovered:0,repeated:true}))});
  assert.equal(state.runs[0].repeated,true);
  assert.equal(state.runs[1].kind,'reading-coach');
  for (const row of state.attempts) {
    assert.equal(row.id,'a'.repeat(36)+'-'+row.ref);
    assert.equal(questionById[row.ref].id,row.ref);
    assert(row.guided && !row.fresh);
  }
});

test('score plan influences daily focus independently of the challenge band', () => {
  const today='2026-12-19';
  const state={...emptyState(),scores:[{date:today,source:'official',math:780,reading:630}],
    attempts:[{date:today,id:'1',ref:'x',skill:'inferences',fresh:true,timed:true,outcome:'miss',cause:'concept'}]};
  const strategy=scoreStrategy(state,today);
  assert(strategy.mathShare < .5);
  assert(strategy.priorities.includes('inferences'));
  const steps=['linear','form','inferences'].map(skill=>({kind:'focus',skill})).concat({kind:'mixed'});
  const coach=weeklyCoach(state,today,steps,20,{strategy});
  assert.equal(coach.steps[0].kind,'mixed');
  assert.equal(coach.steps[1].skill,'inferences');
});
