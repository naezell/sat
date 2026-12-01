import test from 'node:test';
import assert from 'node:assert/strict';
import { thinSkillItems, thinSkills } from '../src/thin-skill-practice.mjs';
import { dailyPractice } from '../src/daily-bank.mjs';
import { auditBank } from '../src/content-quality.mjs';
import { questionFigure } from '../src/question-figures.mjs';

test('five thin skills meet the daily inventory goal and all new items pass content QA', () => {
  for (const skill of thinSkills) {
    const pool = dailyPractice.filter(item => item.skill === skill);
    assert.ok(pool.length >= 40, skill);
    assert.ok(pool.filter(item => item.level === 'Hard').length >= pool.length / 2, skill);
  }
  assert.deepEqual(auditBank(thinSkillItems, { requireChoiceReasons: true }).flatMap(row => row.issues), []);
  for (const { figure } of thinSkillItems.filter(item => item.figure)) {
    assert.match(questionFigure(figure), /<th scope="col">/);
    assert.match(questionFigure(figure), /<th scope="row">/);
  }
});

const keys = {
  linear: [
    ([a, b, c, d]) => 2 * (d - b) / (3 * a + 2 - c) - 3,
    ([rate, higher, fee, equal, then]) => higher * equal + fee + rate * (then - equal),
    ([, a, b, , total]) => (total - b * 3) / (3 * a - 2) * a + b,
    ([b, , , result]) => (result + 3 * b) / (3 + 2),
  ],
  rates: [
    ([pages, duration, first, percent, last]) => pages / duration * (first + last * (1 + percent / 100)),
    ([distance, slow, fast]) => 2 / (1 / slow + 1 / fast),
    ([rateA, rateB, timeA, timeB, rateC, timeC]) => rateA * timeA + rateB * timeB - rateC * timeC,
    ([grams, density, seconds]) => grams * seconds / (60 * density),
  ],
  probability: [
    (inputs, figure) => figure.rows[0][1] / figure.rows.reduce((sum, row) => sum + row[1], 0),
    ([red, white]) => (red / (red + white)) * ((red - 1) / (red + white - 1)),
    ([total, reviewed, digitized, overlap]) => (reviewed + digitized - overlap * 2) / total,
    ([orange, gray]) => (orange ** 2 + 2 * orange * gray) / (orange + gray) ** 2,
  ],
  inference: [
    (inputs, figure) => ((figure.rows[1][1] + figure.rows[1][2]) - (figure.rows[0][1] + figure.rows[0][2])) / 2,
    ([estimate, margin, people]) => people * (estimate + margin) / 100,
    ([initial, error, target]) => initial * (error / target) ** 2,
    ([low, high]) => (low + 3 * high) / 4,
  ],
};

test('Math answers agree with independent solutions of the displayed inputs and study design', () => {
  const studyKeys = [/motivation within/, /generalization to that roster/, /higher success rate/, /randomly assign resource/];
  for (const item of thinSkillItems) {
    const pattern = +item.id.split('-').at(-1) - 1;
    if (item.skill === 'statisticalClaims') {
      assert.match(item.choices[item.answer], studyKeys[pattern], item.id);
    } else {
      const values = [...item.prompt.matchAll(/\d+/g)].map(match => +match[0]);
      const inputs = item.skill === 'linear' && pattern === 0 ? [values[0], values[1], values[5], values[6]] : values;
      const expected = keys[item.skill][pattern](inputs, item.figure);
      assert.ok(Math.abs(item.answer - expected) < 1e-7, item.id + ' expected ' + expected);
    }
  }
});
