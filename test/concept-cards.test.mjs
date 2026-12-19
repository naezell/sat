import test from 'node:test';
import assert from 'node:assert/strict';
import { conceptCards, conceptView } from '../src/concept-cards.mjs';
import { skills } from '../src/model.mjs';

test('every tracked skill has a complete mini-lesson with worked steps', () => {
  assert.deepEqual(Object.keys(conceptCards).sort(), Object.keys(skills).sort());
  for (const [skill, card] of Object.entries(conceptCards)) {
    for (const field of ['prompt', 'hint', 'answer', 'why', 'tip']) {
      assert.equal(typeof card[field], 'string', `${skill}.${field}`);
      assert.ok(card[field].trim(), `${skill}.${field} is empty`);
    }
    assert.ok(card.why.split('\n').length >= 2, `${skill} needs worked steps`);
  }
});

test('the mini-lesson presents its prompt before closed hint and answer disclosures', () => {
  for (const [skill, card] of Object.entries(conceptCards)) {
    const html = conceptView(skill);
    assert.match(html, /^<article class="concept-card" aria-label="[^<>]+ mini-lesson">/);
    assert.match(html, /<div class="concept-prompt">(?:<p>[^<>]+<\/p>)+<\/div>\s*<details><summary>Show a hint<\/summary>/);
    assert.match(html, /<\/details>\s*<details><summary>Check the answer<\/summary>\s*<p class="concept-answer"><strong>[^<>]+<\/strong><\/p>/);
    assert.equal(html.match(/<li>/g).length, card.why.split('\n').length);
    assert.doesNotMatch(html, /<details\b[^>]*\bopen\b/);
  }
});

test('the view escapes mathematical operators and ignores invalid skill keys', () => {
  const html = conceptView('inequalities');
  assert.match(html, /−3\(x − 2\) &gt; 12/);
  assert.match(html, /x &lt; −2/);
  assert.match(html, /<strong>Add 2<\/strong> → x &lt; −2/);
  assert.match(conceptView('central'), /<strong>“Fewer duplicate reports”<\/strong>/);
  for (const invalid of ['unknown', '__proto__', 'constructor', '<script>', null, ['linear']]) {
    assert.equal(conceptView(invalid), '');
  }
});
