import { mergeActivity } from './student-flow.mjs';
import { validateState } from './model.mjs';

export function mergeBackups(device, cloud, preferred = 'device') {
  const [older, newer] = preferred === 'cloud' ? [device, cloud] : [cloud, device];
  const merged = { ...older, ...newer };
  if (older.activity || newer.activity) merged.activity = mergeActivity(older.activity, newer.activity);
  if (older.dailyPlan && older.dailyPlan.date > (newer.dailyPlan?.date ?? '')) merged.dailyPlan = older.dailyPlan;
  for (const field of ['attempts', 'scores', 'runs', 'questionFeedback', 'officialAssignments', 'vocabReviews']) {
    const records = [...(older[field] ?? []), ...(newer[field] ?? [])];
    if (records.length || older[field] || newer[field]) merged[field] = [...new Map(records.map(row => [row.id, row])).values()];
  }
  for (const field of ['retestOpened', 'coachOpened', 'labOpened', 'pilotOpened', 'calculatorSeen', 'readingModuleOpened', 'mockOpened']) {
    if (older[field] || newer[field]) merged[field] = [...new Set([...(older[field] ?? []), ...(newer[field] ?? [])])];
  }
  if (older.officialForms || newer.officialForms) {
    const all = [...(older.officialForms ?? []), ...(newer.officialForms ?? [])];
    merged.officialForms = [...new Map(all.map(row => [JSON.stringify(row), row])).values()];
  }
  if (older.officialAssignments || newer.officialAssignments) {
    const finished = new Map([...(older.officialAssignments ?? []), ...(newer.officialAssignments ?? [])]
      .filter(row => row.completed).map(row => [row.id, row.completed]));
    merged.officialAssignments = merged.officialAssignments.map(row =>
      finished.has(row.id) ? { ...row, completed: finished.get(row.id) } : row);
  }
  if (older.bluebookCheckpoints || newer.bluebookCheckpoints) {
    const checkpoints = new Map();
    for (const row of [...(older.bluebookCheckpoints ?? []), ...(newer.bluebookCheckpoints ?? [])]) {
      const key = row.target + '/' + row.scheduled;
      const previous = checkpoints.get(key);
      if (!previous?.debriefedAt || row.debriefedAt) checkpoints.set(key, row);
    }
    merged.bluebookCheckpoints = [...checkpoints.values()];
  }
  if (older.calendarChecks || newer.calendarChecks) {
    merged.calendarChecks = { ...older.calendarChecks };
    for (const [key, row] of Object.entries(newer.calendarChecks ?? {})) {
      if (row.at >= (merged.calendarChecks[key]?.at ?? 0)) merged.calendarChecks[key] = row;
    }
  }
  if (older.restDays || newer.restDays) {
    merged.restDays = { ...older.restDays };
    for (const [date, row] of Object.entries(newer.restDays ?? {})) {
      if (row.at >= (merged.restDays[date]?.at ?? 0)) merged.restDays[date] = row;
    }
  }
  if (older.accuracyOrder || newer.accuracyOrder) merged.accuracyOrder = { ...older.accuracyOrder, ...newer.accuracyOrder };
  if (older.retestDates || newer.retestDates) {
    const records = [...(older.retestDates ?? []), ...(newer.retestDates ?? [])];
    merged.retestDates = [...new Map(records.map(row => [[row.skill, row.stage, row.original].join('/'), row])).values()];
  }
  return validateState(merged);
}

export function syncDifferences(device, cloud) {
  const differences = { deviceOnly: 0, cloudOnly: 0, different: 0 };
  for (const field of ['attempts', 'scores', 'runs', 'questionFeedback', 'officialAssignments', 'vocabReviews']) {
    const deviceRows = new Map((device[field] ?? []).map(row => [row.id, row]));
    const cloudRows = new Map((cloud[field] ?? []).map(row => [row.id, row]));
    for (const [id, record] of deviceRows) {
      if (!cloudRows.has(id)) differences.deviceOnly++;
      else if (JSON.stringify(record) !== JSON.stringify(cloudRows.get(id))) differences.different++;
    }
    for (const id of cloudRows.keys()) if (!deviceRows.has(id)) differences.cloudOnly++;
  }
  for (const field of ['bluebookCheckpoints', 'calendarChecks', 'restDays', 'goal', 'mathGoal']) {
    if (JSON.stringify(device[field] ?? null) !== JSON.stringify(cloud[field] ?? null)) differences.different++;
  }
  return differences;
}

export function parseScoreSummary(text) {
  const values = {};
  const patterns = {
    total: /^(?:total(?: score)?|sat score)\s*[:=]?\s*(\d{3,4})\s*$/im,
    math: /^math(?: score)?\s*[:=]?\s*(\d{3})\s*$/im,
    reading: /^(?:reading (?:and|&) writing|r&w)(?: score)?\s*[:=]?\s*(\d{3})\s*$/im,
    form: /^(?:bluebook )?(?:sat )?(?:practice )?(?:test|form)\s*[:=#]?\s*(\d{1,3})\s*$/im,
    date: /^(?:test date|date)\s*[:=]?\s*(\d{4}-\d{2}-\d{2})\s*$/im,
  };
  for (const [key, expression] of Object.entries(patterns)) {
    const match = text.match(expression);
    if (match) values[key] = match[1];
  }
  return values;
}

export async function syncRequest(method, payload, accountId) {
  const response = await fetch('/api/sat-sync', {
    method, cache: 'no-store',
    headers: { ...(payload ? { 'content-type': 'application/json' } : {}), ...(accountId ? { 'x-sat-account': accountId } : {}) },
    ...(payload ? { body: JSON.stringify(payload) } : {}),
  });
  if (!response.headers.get('content-type')?.includes('application/json')) {
    throw new Error('Cloud sync is available from the signed-in preview.');
  }
  const data = await response.json();
  if (!response.ok) {
    const error = new Error(data.error ?? 'Cloud sync could not complete.');
    error.status = response.status;
    throw error;
  }
  return data;
}
