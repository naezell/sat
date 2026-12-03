import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import { emptyState } from '../src/model.mjs';
import { masteryProjection, refreshMasteryAfterSave } from '../worker/mastery.mjs';

test('D1 mastery SQL stores only the accepted owner revision and clears on reset', async () => {
  const sqlite = new DatabaseSync(':memory:');
  const load = name => sqlite.exec(readFileSync(new URL('../drizzle/' + name, import.meta.url), 'utf8'));
  load('0000_private_sync.sql');
  load('0003_skill_mastery_state.sql');
  const db = {
    prepare: sql => ({ bind: (...args) => ({
      all: async () => ({ results: sqlite.prepare(sql).all(...args) }),
      run: async () => sqlite.prepare(sql).run(...args),
    }) }),
    batch: async statements => Promise.all(statements.map(statement => statement.run())),
  };
  const owner = 'firebase:demo:student';
  const state = { ...emptyState(), masteryEnabled: true };
  sqlite.prepare('INSERT INTO sat_sync VALUES (?, ?, ?)').run(owner, 2, JSON.stringify(state));
  const today = '2026-12-03';
  await masteryProjection(db, owner, { state, revision: 1 }, today);
  assert.equal(sqlite.prepare('SELECT COUNT(*) AS n FROM skill_mastery_state').get().n, 0);
  const actual = await masteryProjection(db, owner, { state, revision: 2 }, today);
  assert.equal(sqlite.prepare('SELECT COUNT(*) AS n FROM skill_mastery_state').get().n, 29);
  assert.deepEqual(await masteryProjection(db, owner, { state, revision: 2 }, today), actual);
  sqlite.prepare('UPDATE sat_sync SET revision = 3, data = ? WHERE owner_id = ?').run('null', owner);
  await refreshMasteryAfterSave(db, owner, { state: null, revision: 3 });
  assert.equal(sqlite.prepare('SELECT COUNT(*) AS n FROM skill_mastery_state').get().n, 0);
  sqlite.close();
});
