import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { tutorResponse } from '../worker/family-features.mjs';
import { questionById } from '../src/question-bank.mjs';
import { emptyState, skills } from '../src/model.mjs';

function fixture(section = 'Math') {
  const db = new DatabaseSync(':memory:');
  for (const migration of ['0000_private_sync', '0001_tutor_hints', '0004_tutor_turns']) {
    db.exec(readFileSync(new URL('../drizzle/' + migration + '.sql', import.meta.url), 'utf8'));
  }
  const item = Object.values(questionById).find(q => skills[q.skill].section === section && q.choices);
  const row = { id: 'miss-one', ref: item.id, skill: item.skill, date: '2026-11-30',
    response: '0', initialResponse: String((item.answer + 1) % 4), timed: true, confidence: 'high', outcome: 'miss', fresh: true };
  db.prepare('INSERT INTO sat_sync VALUES (?,1,?)').run('firebase:demo:alice', JSON.stringify({ ...emptyState(), attempts: [row] }));
  const calls = [];
  const env = { FIREBASE_PROJECT_ID: 'demo',
    AI: { run: async (_, request) => { calls.push(request); return { response: 'Check your setup.' }; } },
    DB: { prepare: sql => ({ bind: (...args) => ({
      first: () => db.prepare(sql).get(...args), run: () => ({ meta: db.prepare(sql).run(...args) }),
    }) }) } };
  const ask = (input, uid = 'alice') => tutorResponse(new Request('https://test.local/api/tutor', {
    method: 'POST', headers: { origin: 'https://test.local', 'content-type': 'application/json' },
    body: JSON.stringify({ id: row.id, step: 'explain', zone: 'UTC', ...input }),
  }), env, { uid });
  return { db, env, ask, item, calls };
}

for (const section of ['Math', 'Reading and Writing']) {
  test(section + ' feedback uses the saved question and limits replies per account and attempt', async () => {
    const { ask, db, item, calls } = fixture(section);
    const input = { text: 'I guessed from the first line.', solution: 'fake solution' };
    assert.equal((await ask(input)).status, 409);
    await ask({ step: 'hint' });
    assert.equal((await ask(input, 'bob')).status, 409);
    assert.equal((await ask({ text: 'x'.repeat(501) })).status, 400);
    assert.equal((await ask({ text: '  ' })).status, 400);
    const first = await (await ask(input)).json();
    assert.equal(first.left, 2);
    const previous = { text: input.text, reply: first.reply };
    await ask({ text: 'What about this?', previous });
    const context = JSON.parse(calls.at(-1).messages[1].content);
    assert.deepEqual(context.previous, previous);
    assert.equal(context.solution, item.explanation);
    assert.equal(context.section, section);
    assert.doesNotMatch(JSON.stringify(context), /alice|miss-one|fake solution/);
    assert.equal((await (await ask(input)).json()).left, 0);
    assert.equal((await ask(input)).status, 409);
    assert.equal(calls.length, 4);
    assert.doesNotMatch(JSON.stringify(db.prepare('SELECT * FROM sat_tutor_hints').all()), /guessed/);
    db.close();
  });
}

test('model errors or unsafe markup leave the reviewed solution accessible', async () => {
  const { ask, env, item } = fixture();
  await ask({ step: 'hint' });
  for (const run of [async () => { throw Error(); }, async () => ({ response: '<script>alert(1)</script>' })]) {
    env.AI.run = run;
    assert.equal((await (await ask({ text: 'I used a ratio' })).json()).ai, false);
  }
  assert.equal((await (await ask({ step: 'solution' })).json()).explanation, item.explanation);
});
