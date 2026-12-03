import { addDays, emptyState, localDate, skills, validateState } from '../src/model.mjs';
import { questionById } from '../src/question-bank.mjs';
import { deriveSkillMastery, masteryModelVersion } from '../src/skill-mastery.mjs';
import { unpackProgress } from '../src/sync-storage.mjs';
import { privateJson } from './family-auth.mjs';

const read = `SELECT skill_id AS skill, elo_theta AS theta, attempt_count AS attemptCount,
  mastery_tier AS tier, clean_hard_streak AS cleanHardStreak, next_retest_due_at AS nextRetestDueAt,
  high_misses AS highMisses FROM skill_mastery_state
  WHERE user_id = ? AND source_revision = ? AND model_version = ? AND as_of_day = ?`;
const save = `INSERT INTO skill_mastery_state
  (user_id, skill_id, elo_theta, attempt_count, mastery_tier, clean_hard_streak, next_retest_due_at, high_misses,
    source_revision, model_version, as_of_day)
  SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
  FROM sat_sync WHERE owner_id = ? AND revision = ? AND data != 'null'
  ON CONFLICT(user_id, skill_id) DO UPDATE SET elo_theta = excluded.elo_theta, attempt_count = excluded.attempt_count,
    mastery_tier = excluded.mastery_tier, clean_hard_streak = excluded.clean_hard_streak,
    next_retest_due_at = excluded.next_retest_due_at, high_misses = excluded.high_misses,
    source_revision = excluded.source_revision, model_version = excluded.model_version, as_of_day = excluded.as_of_day`;

export async function masteryProjection(db, owner, snapshot, today) {
  const { state, revision } = snapshot;
  if (!revision || !state.masteryEnabled) return deriveSkillMastery(state, today, questionById);
  try {
    const { results } = await db.prepare(read).bind(owner, revision, masteryModelVersion, today).all();
    if (results.length === Object.keys(skills).length && results.every(row => Object.hasOwn(skills, row.skill))) {
      return Object.fromEntries(results.map(({ skill, ...row }) => [skill, row]));
    }
  } catch {
    // Existing installs can serve the projection while the additive cache migration is pending.
    return deriveSkillMastery(state, today, questionById);
  }
  const projection = deriveSkillMastery(state, today, questionById);
  try {
    await db.batch(Object.entries(projection).map(([skill, row]) => db.prepare(save).bind(owner, skill, row.theta,
      row.attemptCount, row.tier, row.cleanHardStreak, row.nextRetestDueAt, row.highMisses, revision,
      masteryModelVersion, today, owner, revision)));
  } catch {
    // The accepted sync snapshot is authoritative and remains usable if the cache write fails.
  }
  return projection;
}

export async function masteryResponse(request, db, owner) {
  if (request.method !== 'GET') return privateJson({ error: 'Method unavailable.' }, 405);
  const date = localDate();
  const supplied = new URL(request.url).searchParams.get('date');
  const today = [addDays(date, -1), date, addDays(date, 1)].includes(supplied) ? supplied : date;
  const saved = await db.prepare('SELECT revision, data FROM sat_sync WHERE owner_id = ?').bind(owner).first();
  const raw = saved?.data ? await unpackProgress(saved.data) : null;
  const state = raw ? validateState(raw) : emptyState();
  const revision = saved?.revision ?? 0;
  const projection = await masteryProjection(db, owner, { state, revision }, today);
  return privateJson({ revision, enabled: state.masteryEnabled === true, date: today, skills: projection });
}

export async function refreshMasteryAfterSave(db, owner, snapshot) {
  if (snapshot.state?.masteryEnabled) {
    await masteryProjection(db, owner, snapshot, localDate());
  } else {
    try {
      await db.prepare(`DELETE FROM skill_mastery_state WHERE user_id = ? AND EXISTS
        (SELECT 1 FROM sat_sync WHERE owner_id = ? AND revision = ?)`)
        .bind(owner, owner, snapshot.revision).run();
    } catch {
      // Sync remains available before the optional cache table is provisioned.
    }
  }
}
