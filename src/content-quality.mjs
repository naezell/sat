import { skills, grade } from './model.mjs';

export function auditBank(items) {
  const ids = new Map();
  const stems = new Map();
  for (const item of items) {
    const key = (item.passage ?? '') + ' ' + item.prompt;
    const stem = key.toLowerCase().replace(/\s+/g, ' ').trim();
    stems.set(stem, (stems.get(stem) ?? 0) + 1);
    ids.set(item.id, (ids.get(item.id) ?? 0) + 1);
  }
  return items.map(item => {
    const stem = ((item.passage ?? '') + ' ' + item.prompt).toLowerCase().replace(/\s+/g, ' ').trim();
    const issues = [];
    if (ids.get(item.id) > 1) issues.push('Duplicate ID');
    if (stems.get(stem) > 1) issues.push('Duplicate question text');
    if (!Object.hasOwn(skills, item.skill)) issues.push('Missing or invalid skill');
    if (!item.prompt?.trim() || !item.explanation?.trim()) issues.push('Missing prompt or explanation');
    if (item.choices ? item.choices.length !== 4 || new Set(item.choices.map(choice => choice.trim().toLowerCase())).size !== 4 ||
      !Number.isInteger(item.answer) || item.answer < 0 || item.answer > 3 : !Number.isFinite(item.answer)) {
      issues.push('Invalid answer or choices');
    }
    return { item, issues };
  });
}

export function itemStats(attempts, item) {
  const rows = attempts.filter(row => row.ref === item.id && row.fresh && !row.trial && !row.guided && row.response);
  return { count: rows.length, correct: rows.filter(row => grade(item, row.response)).length };
}
