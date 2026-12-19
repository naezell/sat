import test from 'node:test';
import assert from 'node:assert/strict';
import { emptyState, validateState } from '../src/model.mjs';
import { blindSample, cardSchedule, dailySelection, secondLook } from '../src/review-coach.mjs';
import { reconcileProgress } from '../src/family-client.mjs';
import { mergeBackups, syncDifferences } from '../src/sync-tools.mjs';

const date = '2026-12-19';
const row = { date, id:'a', ref:'q1', skill:'linear', timed:true, outcome:'miss', answer:'0' };
test('blind sampling is independent of grades and keeps flags and uncertainty', () => {
  const rows = Array.from({length:8}, (_,i) => ({...row,id:String(i),slow:i===5,confidence:i===7?'low':'medium',trial:i===3}));
  const picked = data => blindSample(data).map(entry => entry.id);
  assert.deepEqual(picked(rows),picked(rows.map(entry => ({...entry,outcome:'correct'}))));
  assert.deepEqual(picked(rows),['2','5','7']);
  assert.deepEqual(picked([{...row, guided:true},{...row, timed:false},{...row, hintsUsed:1}]),[]);
});
test('second answers survive backup without affecting timed results', () => {
  const saved = validateState({...emptyState(),attempts:[{...row,blindCorrect:true,response:'0'}]});
  assert.equal(saved.attempts[0].outcome,'miss');
  assert.equal(saved.attempts[0].response,'0');
  assert.match(secondLook(saved.attempts[0]), /without the clock/);
  assert.equal(saved.attempts.length,1);
});
test('card reviews merge across devices and do not count as practice answers', () => {
  const base = emptyState();
  const make = skill => validateState({...base,cardReviews:[{skill,date,correct:true},{skill,date,correct:true},{skill:'invalid',date,correct:false}]});
  const a = make('linear'), b = make('systems');
  assert.equal(a.cardReviews.length,1);
  for (const state of [mergeBackups(a,b),reconcileProgress(base,a,b)]) {
    assert.equal(state.cardReviews.length,2);
    assert.equal(state.attempts.length,0);
    assert.equal(syncDifferences(a,state).cloudOnly,1);
  }
});
test('personalized deck responds to missed questions and recalls', () => {
  const state = {...emptyState(),attempts:[row,{...row,skill:'systems',trial:true}]};
  assert.equal(cardSchedule(state,date)[0].skill,'linear');
  state.cardReviews = [{skill:'linear',date,correct:true}];
  assert.equal(cardSchedule(state,date)[0].due,'2026-12-21');
  state.cardReviews.push({skill:'linear',date:'2026-12-21',correct:false});
  assert.equal(cardSchedule(state,'2026-12-21')[0].due,'2026-12-22');
});
test('daily timed mix fits ten minutes and retains special roles', () => {
  const items = Array.from({length:10},(_,i)=>({id:String(i),skill:i%2?'boundaries':'linear'}));
  const limited = dailySelection(items,items.map((item,i)=>({item,role:i===9?'retest':i===8?'stretch':'core'})));
  assert.deepEqual(limited.map(item=>item.id),['0','1','2','3','8','9']);
});
