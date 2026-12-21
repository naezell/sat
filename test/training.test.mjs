import assert from 'node:assert/strict';
import test from 'node:test';
import { emptyState, validateState, skills } from '../src/model.mjs';
import { eliteBank } from '../src/question-bank.mjs';
import { checkingCues, checkingHabit, checkingPanel, endurancePlan, enduranceStats, enduranceReport } from '../src/training.mjs';
import { visualExamples, proofView } from '../src/visual-lessons.mjs';
const date = '2026-12-20';
const row = (n, outcome = 'correct', seconds = 80) => ({
  id:'trial-'+n, ref:'q-'+n, skill:'linear', fresh:true, date, outcome, seconds, sequenceAt:n+1, timed:true,
});

test('answer checks require independent, section-specific repeated evidence and can be untagged',()=>{
  const a = {...row(0,'miss'),checkIssue:'target'};
  const b = {...row(1,'miss'),checkIssue:'target'};
  for (const change of [{trial:true},{guided:true},{fresh:false},{hintsUsed:1},{setupShown:true},{ref:a.ref},{skill:'words'},{checkIssue:'none'}])
    assert.equal(checkingHabit([a,{...b,...change}],'Math'),null);
  const state = validateState({...emptyState(),attempts:[a,b]});
  assert.equal(checkingHabit(state.attempts,'Math').issue,'target');
  assert.equal(checkingCues(state.attempts,['Math','Math','Reading and Writing']).length,1);
  assert.match(checkingPanel(state.attempts),/Reread/);
  assert.equal(checkingPanel([a,b,...Array.from({length:60},(_,i)=>row(i+2))]),'');
  const reversals = [a,b].map(r=>({...r,checkIssue:undefined,pace:{before:'correct'}}));
  assert.equal(checkingHabit(reversals,'Math').issue,'reversal');
});

test('endurance grows independently to a timed module and preserves gains across backup',()=>{
  let state = emptyState();
  const used = new Set();
  for (const section of ['reading','math']) {
    for (const size of [6,12,18,section==='math'?22:27]) {
      const plan = endurancePlan(eliteBank,state,section);
      assert.equal(plan.count,size);
      assert.equal(plan.items.length,size);
      if(size>18) assert.equal(plan.seconds,section==='math'?2100:1920);
      const id = section+'-'+size;
      const attempts=plan.items.map((q,i)=>{
        assert(!used.has(q.family));
        used.add(q.family);
        assert.equal(skills[q.skill].section,section==='math'?'Math':'Reading and Writing');
        return {...row(i), id:id+'-'+q.id,ref:q.id,skill:q.skill};
      });
      state = validateState({...state,attempts:[...state.attempts,...attempts],
        runs:[...state.runs,{id,kind:'elite',endurance:section,title:plan.title,date,total:size,correct:size,flagged:0,flaggedCorrect:0,recovered:0}]});
    }
  }
  assert.equal(endurancePlan(eliteBank,state,'other'),null);
  assert.equal(endurancePlan(eliteBank,{...emptyState(),coachOpened:eliteBank.map(q=>q.id)},'reading').items.length,0);
});

test('endurance separates a possible rush, skips, uncertain answers, and timing gaps',()=>{
  const rows=Array.from({length:12},(_,i)=>row(i));
  assert.ok(enduranceStats(rows,'math').ready);
  rows[11]=row(11,'miss',20);
  rows[10]=row(10,'correct',20);
  rows[9]=row(9,'correct',20);
  assert.ok(enduranceStats(rows,'math').rush);
  assert.ok(!enduranceStats(rows,'math').ready);
  delete rows[9].seconds;
  assert.equal(enduranceStats(rows,'math').rush,false);
  rows[10]=row(10,'skipped',0);
  assert.ok(enduranceStats(rows,'math').decline);
  assert.match(enduranceReport(rows,'math'),/left questions blank/);
  assert.equal(enduranceStats(rows.map(r=>({...r,outcome:'guess'})),'math').ready,false);
  assert.equal(enduranceReport([], 'math'),'');
});

test('walkthroughs provide accessible drawings and evidence is verbatim and escaped',()=>{
  assert.equal(visualExamples().match(/class="worked-steps"/g).length,8);
  assert.match(visualExamples('circles'),/role="img"/);
  assert.match(visualExamples('systems'),/two lines meet/);
  assert.equal(visualExamples('other'),'');
  assert.equal(proofView({passage:'Test',proof:'Absent'}),'');
  assert.match(proofView({passage:'<p>signal & noise',proof:'signal'}),/&lt;p&gt;<mark>signal<\/mark> &amp; noise/);
});

test('fresh Math training modules mix entry and multiple choice while retaining all domains', async () => {
  const { elitePlan, bands } = await import('../src/elite-session.mjs');
  for (const tier of bands) {
    const { items } = elitePlan(eliteBank,emptyState(),{section:'math',mode:'module',tier});
    const choices = items.filter(q => q.choices).length;
    assert.ok(choices >= 15 && choices <= 18, String(tier));
    assert.equal(new Set(items.map(q => skills[q.skill].domain)).size,4);
  }
});
