import test from 'node:test';
import assert from 'node:assert/strict';
import { emptyState, validateState } from '../src/model.mjs';
import { firstSession, walkthroughPhase, advanceWalkthrough, diagnosticFocus, walkthroughReason, pickWalkRetest } from '../src/walkthrough.mjs';

const day = '2026-11-29';
const skills = new Set(['systems','nonlinearEq','percentages']);
const attempt = (id, extra={}) => ({ id, skill: 'systems', outcome: 'miss', confidence: 'high', fresh: true, ...extra });
const stage = (state, step, id, attempts, date) => ({
  ...state, walkthrough: advanceWalkthrough(state, step, id, attempts, date, skills),
});

test('new students can save or defer a baseline, with no effect on existing practice records', () => {
  const original = emptyState();
  assert.equal(walkthroughPhase(original, day), 'intro');
  const state = { ...original, walkthrough: firstSession(day) };
  assert.equal(walkthroughPhase(state, day), 'baseline');
  assert.equal(walkthroughPhase({ ...state, walkthrough: { ...state.walkthrough, skipBaseline:true } }, day), 'diagnostic');
  const scores = [{id:'baseline', date:day, source:'official', total:1350, math:null, reading:null, form:'', comparable:false}];
  assert.equal(walkthroughPhase({ ...state, scores }, day), 'diagnostic');
  assert.deepEqual(validateState(original), original);
});

test('diagnostic focus uses observed evidence and only chooses supported topics', () => {
  const attempts = [
    attempt('skip', { outcome:'skipped', seconds:900 }),
    attempt('missing', { skill:'area', outcome:'miss' }),
    attempt('g', { skill:'percentages', outcome:'guess' }),
    attempt('s', { skill:'percentages', outcome:'correct', seconds:120 }),
    attempt('m', { skill:'systems', confidence:'high' }),
  ];
  assert.equal(diagnosticFocus(attempts, skills).skill,'systems');
  assert.equal(walkthroughReason(attempts,'systems'),'Your diagnostic showed 1 miss on this skill.');
  assert.equal(walkthroughReason(attempts,'percentages'),'Your diagnostic showed 1 low-confidence answer and 1 slow correct answer on this skill.');
  assert.match(walkthroughReason(attempts,'nonlinearEq'),/stretch check/);
});

test('walkthrough enforces order, dates, confidence, and independence', () => {
  let state = { ...emptyState(), walkthrough: { ...firstSession(day), skipBaseline:true } };
  state = stage(state,'diagnostic','empty',[attempt('blank',{outcome:'skipped'})],day);
  assert.equal(walkthroughPhase(state,day),'diagnostic');
  state = stage(state,'diagnostic','diagnostic',[attempt('miss')],day);
  assert.equal(walkthroughPhase(state,day),'repair');
  assert.equal(state.walkthrough.skill,'systems');
  state = stage(state,'repair','repair',[attempt('guide',{guided:true})],day);
  assert.equal(state.walkthrough.due,'2026-12-01');
  const waiting = state;
  const correct = attempt('new',{outcome:'correct',confidence:'high'});
  assert.deepEqual(stage(state,'retest','too-early',[correct],'2026-11-30'), waiting);
  assert.equal(walkthroughPhase(state,'2026-12-01'),'retest');
  assert.deepEqual(stage(state,'retest','assisted',[{...correct,guided:true}],'2026-12-01'), waiting);
  assert.deepEqual(stage(state,'retest','repeat',[{...correct,fresh:false}],'2026-12-01'), waiting);
  state = stage(state,'retest','guess',[{...correct,id:'g',confidence:'low'}],'2026-12-01');
  assert.equal(state.walkthrough.due,'2026-12-03');
  assert.equal(state.walkthrough.lastRetestId,'g');
  assert.equal(state.walkthrough.completed,'');
  state = stage(state,'retest','success',[correct],'2026-12-03');
  assert.equal(walkthroughPhase(state,'2026-12-03'),'complete');
  assert.deepEqual(validateState(state).walkthrough,state.walkthrough);
});

test('fresh retests ignore case, exclude previously seen items, and keep the focus skill', () => {
  const items = [{id:'lesson-nonlinearEq-4',skill:'nonlinearEq'}, {id:'alt',skill:'systems'}, {id:'lesson-nonlinearEq-5',skill:'nonlinearEq'}];
  const history = [{ref:' LESSON-NONLINEAREQ-4 '}];
  assert.equal(pickWalkRetest(items,history,'nonlinearEq').id,'lesson-nonlinearEq-5');
  assert.equal(pickWalkRetest(items,history,'nonlinearEq',['LESSON-NONLINEAREQ-5']),undefined);
});
