import { familyFreshAttempts } from './question-families.mjs';
import { addDays, attemptFreshness, skills } from './model.mjs';

const outcomes = ['correct', 'guess', 'miss', 'skipped'];
const independent = row => row.fresh && !row.guided && !row.trial && !row.hintsUsed && !row.setupShown;
const accuracy = rows => rows.filter(row => ['correct', 'guess'].includes(row.outcome)).length / rows.length;

// Keep the official sample intact, including blanks. An assignment with an incomplete,
// repeated or out-of-mode result cannot be compared with a fresh timed app sample.
export function calibrationBatchRows(attempts, assignment) {
  const rows = attemptFreshness(attempts).filter(row => row.assignmentId === assignment.id);
  const refs = new Set(rows.map(row => row.ref.toLowerCase()));
  if (rows.length !== assignment.batchSize || refs.size !== rows.length || rows.some(row =>
    !independent(row) || !row.timed || row.skill !== assignment.skill || row.level !== assignment.level ||
    !row.ref.startsWith('Official bank · ') || !outcomes.includes(row.outcome))) return [];
  return rows;
}

export function officialCalibration(state, today, byId) {
  const since = addDays(today, -41);
  const attempts = state.attempts.filter(row => row.date <= today);
  const app = new Map();
  for (const row of familyFreshAttempts(attemptFreshness(attempts), byId).reverse()) {
    const item = byId[row.ref];
    if (!independent(row) || row.assignmentId || !row.timed || !item?.choices || item.skill !== row.skill ||
        item.level !== 'Hard' || row.level !== 'Hard' || row.date < since || !outcomes.includes(row.outcome)) continue;
    const rows = app.get(row.skill) ?? [];
    if (rows.length < 20) rows.push(row);
    app.set(row.skill, rows);
  }
  const official = new Map();
  const batches = (state.officialAssignments ?? []).filter(row => row.calibration &&
    row.level === 'Hard' && row.completed >= since && row.completed <= today)
    .sort((a, b) => b.completed.localeCompare(a.completed) || b.date.localeCompare(a.date));
  for (const batch of batches) {
    const rows = calibrationBatchRows(attempts, batch);
    if (!rows.length || rows.some(row => row.date < since || row.date < batch.date || row.date > batch.completed)) continue;
    const tally = official.get(batch.skill) ?? { rows: [], completeBatches: 0 };
    if (tally.rows.length + rows.length > 20) continue;
    tally.rows.push(...rows);
    tally.completeBatches++;
    official.set(batch.skill, tally);
  }
  return Object.keys(skills).filter(skill => app.has(skill) || official.has(skill)).map(skill => {
    const appRows = app.get(skill) ?? [];
    const officialSample = official.get(skill) ?? { rows: [], completeBatches: 0 };
    const officialRows = officialSample.rows;
    const appAccuracy = appRows.length ? accuracy(appRows) : null;
    const officialAccuracy = officialRows.length ? accuracy(officialRows) : null;
    const comparable = appRows.length >= 12 && officialRows.length >= 12 && officialSample.completeBatches >= 2;
    const delta = comparable ? appAccuracy - officialAccuracy : null;
    return { skill, appCount: appRows.length, officialCount: officialRows.length,
      appAccuracy, officialAccuracy, delta, drift: comparable && delta >= .2 - Number.EPSILON && officialAccuracy < .8 };
  }).sort((a, b) => Number(b.drift) - Number(a.drift) || (b.delta ?? -1) - (a.delta ?? -1) || b.appCount - a.appCount);
}

export function officialTransferSkill(state, today, canTransfer) {
  const recent = (state.officialAssignments ?? []).filter(row => row.calibration && row.completed &&
    row.completed <= today && row.completed >= addDays(today, -14))
    .sort((a, b) => b.completed.localeCompare(a.completed) || b.date.localeCompare(a.date));
  return recent.find(batch => canTransfer(batch.skill) &&
    calibrationBatchRows(state.attempts, batch).some(row => ['miss', 'skipped'].includes(row.outcome)) &&
    !state.attempts.some(row => row.skill === batch.skill && row.transferCheck && row.timed &&
      independent(row) && row.date >= batch.completed && row.date <= today))?.skill;
}
