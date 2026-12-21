import test from 'node:test';
import assert from 'node:assert/strict';
import { questionBank, stretchBank, eliteBank } from '../src/question-bank.mjs';
import { dailyPractice } from '../src/daily-bank.mjs';
import { questionFamilyKeys } from '../src/question-families.mjs';
import { skills } from '../src/model.mjs';

test('the 400 new problems have distinct families, exact evidence and independent choice feedback',()=>{
  const base = new Set(questionBank.filter(q=>!q.id.startsWith('stretch-')).flatMap(questionFamilyKeys));
  const daily = new Set(dailyPractice.map(q=>q.id));
  assert.equal(stretchBank.length,400);
  assert.equal(eliteBank.length,1000);
  assert.equal(stretchBank.filter(q=>skills[q.skill].section==='Math').length,200);
  assert.equal(new Set(stretchBank.map(q=>q.family)).size,400);
  for (const q of stretchBank) {
    assert.match(q.id,/^stretch-[aprw]-[a-z0-9-]{1,32}$/);
    assert.ok(q.family && !daily.has(q.id));
    assert.ok(q.level==='Hard' && [1500,1550].includes(q.tier));
    for (const k of questionFamilyKeys(q)) {
      assert.ok(!base.has(k),'Matching family or normalized wording for '+q.id);
      base.add(k);
    }
    if (skills[q.skill].section==='Reading and Writing') {
      assert.ok(q.passage && q.proof?.trim() && q.passage.includes(q.proof),q.id);
      const words = q.passage.trim().split(/\s+/).length;
      assert.ok(words>=25 && words<=150, q.id+' '+words+' words');
      assert.equal(q.choices.length,4);
    }
    if(q.choices) assert.equal(new Set(q.choiceReasons).size,4,q.id);
  }
});

test('new verbal sets do not reveal the key by consistently using the longest answer',()=>{
  const verbal = stretchBank.filter(q=>q.passage && skills[q.skill].section==='Reading and Writing');
  for (const [skill, group] of Object.entries(Object.groupBy(verbal,q=>q.skill))) {
    const longest = group.filter(q=>q.choices[q.answer].length === Math.max(...q.choices.map(c=>c.length)));
    assert.ok(longest.length / group.length < .7,skill);
  }
});
