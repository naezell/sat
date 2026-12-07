import assert from 'node:assert/strict';
import test from 'node:test';
import { desmosCoachLessons } from '../src/desmos-coach-bank.mjs';
import { reviewDesmosDrill } from '../src/desmos-coach.mjs';

const lesson = id => desmosCoachLessons.find(entry => entry.id === id);

test('every Desmos technique has a standard and harder drill with a verified answer format', () => {
  assert.equal(desmosCoachLessons.length, 16);
  assert.equal(new Set(desmosCoachLessons.map(entry => entry.id)).size, 16);
  for (const entry of desmosCoachLessons) {
    assert.equal(entry.drills.length, 2);
    for (const [difficulty, drill] of entry.drills.entries()) {
      assert.ok(drill.prompt);
      const correct = drill.choices ? 'ABCD'[drill.answer] : drill.answer;
      assert.ok(drill.solution.includes('**Answer ' + correct) ||
        (entry.id === 'system' && difficulty === 1 && drill.solution.includes('3.236')) ||
        (entry.id === 'fractions' && /\*\*Answer \d+\/\d+/.test(drill.solution)));
      assert.equal(reviewDesmosDrill(entry, difficulty, 'hand', 'worked it out', String(drill.answer)).correct, true);
    }
  }
});

test('coach flags a missing observations list and recognizes the worked setup', () => {
  const item = lesson('list-regression');
  const fit = '4(2x_1-3)+kx_1~11x_1-12';
  const residuals = '(4(2x_1-3)+kx_1)-(11x_1-12)';
  assert.match(reviewDesmosDrill(item, 1, 'desmos', fit, '11').notes[0], /Define x₁/);
  assert.match(reviewDesmosDrill(item, 0, 'desmos', ['x_1=[1...10]', fit, residuals].join('\n'), '2').notes[0], /Matching/);
  assert.match(reviewDesmosDrill(lesson('geometry'), 0, 'desmos', 'distance((-2,7),(4,-1))', '10').notes[0], /match/);
});

test('coach grades fractions and flags setup traps without grading unrecognized work as wrong', () => {
  assert.equal(reviewDesmosDrill(lesson('fractions'), 0, 'hand', '81 remaining out of 126', '81/126').correct, true);
  assert.match(reviewDesmosDrill(lesson('fractions'), 0, 'hand', 'division', '1/0').notes[0], /denominator/);
  assert.match(reviewDesmosDrill(lesson('typing'), 1, 'desmos', 'Degrees\nsin(pi/6)', '3').notes[0], /mix degrees/);
  assert.match(reviewDesmosDrill(lesson('bracket-regression'), 0, 'desmos', 'x_1=[1...10]\n[4a+3b,5a-2b]~[26,21]', '7').notes[0], /scalar/);
  assert.equal(reviewDesmosDrill(lesson('system'), 1, 'hand', 'different approach', '3.236').correct, true);
});

test('worked Desmos entries have balanced delimiters and the radical fit is copyable', () => {
  for (const lesson of desmosCoachLessons) for (const drill of lesson.drills) {
    assert.equal((drill.solution.match(/`/g) ?? []).length % 2, 0, lesson.id);
    for (const [, line] of drill.solution.matchAll(/`([^`]+)`/g)) {
      assert.equal((line.match(/\(/g) ?? []).length, (line.match(/\)/g) ?? []).length, line);
    }
  }
  assert.match(desmosCoachLessons.find(lesson => lesson.id === 'custom-regression').drills[0].solution, /`y_1~a\*sqrt\(x_1\)\+c`/);
});
