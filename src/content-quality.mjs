import { figureIssues } from './question-figures.mjs';
import { skills, grade } from './model.mjs';

export function auditBank(items, { requireChoiceReasons = false } = {}) {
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
    const issues = item.figure !== undefined ? figureIssues(item.figure) : [];
    if (ids.get(item.id) > 1) issues.push('Duplicate ID');
    if (stems.get(stem) > 1) issues.push('Duplicate question text');
    if (!Object.hasOwn(skills, item.skill)) issues.push('Missing or invalid skill');
    if (!item.prompt?.trim() || !item.explanation?.trim()) issues.push('Missing prompt or explanation');
    const choiceCount = item.mode === 'distractor' ? 2 : 4;
    if (item.choices ? item.choices.length !== choiceCount || new Set(item.choices.map(choice => choice.trim().toLowerCase())).size !== choiceCount ||
      !Number.isInteger(item.answer) || item.answer < 0 || item.answer >= choiceCount : !Number.isFinite(item.answer)) {
      issues.push('Invalid answer or choices');
    }
    if (requireChoiceReasons && item.choices &&
        (item.choiceReasons?.length !== item.choices.length || item.choices.some((_, index) =>
          typeof item.choiceReasons[index] !== 'string' || !item.choiceReasons[index].trim()))) {
      issues.push('Missing choice explanation');
    }
    return { item, issues };
  });
}

export function itemStats(attempts, item) {
  const rows = attempts.filter(row => row.ref === item.id && row.fresh && !row.trial && !row.guided && row.response);
  return { count: rows.length, correct: rows.filter(row => grade(item, row.response)).length };
}

function templateTokens(item) {
  const source = ((item.passage ?? '') + ' ' + item.prompt).normalize('NFKC').toLowerCase();
  return source.replace(/\d+(?:[.,]\d+)*/g, ' # ').match(/\p{L}+|#|[=+−^]/gu) ?? [];
}

export function reservedOverlap(groups, { includeAuthoredFamilies = false } = {}) {
  const rows = Object.entries(groups).flatMap(([group, items]) => items.map(item => ({
    group, item, tokens: templateTokens(item),
  })));
  const findings = [];
  const bigrams = tokens => new Set(tokens.slice(1).map((token, i) => tokens[i] + ' ' + token));
  for (const row of rows) {
    row.template = row.tokens.join(' ');
    row.bigrams = bigrams(row.tokens);
  }
  for (const [index, left] of rows.entries()) {
    for (const right of rows.slice(index + 1)) {
      if (left.item.id === right.item.id) continue;
      const sameFamily = left.item.family && left.item.family === right.item.family;
      if (includeAuthoredFamilies && sameFamily) {
        findings.push({ left: left.item.id, right: right.item.id, groups: [left.group, right.group],
          kind: 'Shared authored question family', similarity: null });
        continue;
      }
      if (left.group === right.group || left.item.skill !== right.item.skill ||
          Math.min(left.tokens.length, right.tokens.length) < 8) continue;
      const shared = [...left.bigrams].filter(token => right.bigrams.has(token)).length;
      const similarity = shared / (left.bigrams.size + right.bigrams.size - shared);
      if (left.template === right.template || similarity >= 0.8) {
        findings.push({ left: left.item.id, right: right.item.id, groups: [left.group, right.group],
          kind: left.template === right.template ? 'Same normalized template' : 'Similar wording',
          similarity: Math.round(similarity * 100) });
      }
    }
  }
  return findings.sort((a, b) => (b.similarity ?? 101) - (a.similarity ?? 101));
}

export function bankCoverage(groups, seenItems) {
  const counts = new Map();
  for (const [purpose, items] of Object.entries(groups)) {
    for (const item of items) {
      const key = [item.skill, item.level, purpose].join('/');
      const row = counts.get(key) ?? { skill: item.skill, level: item.level, purpose, total: 0, fresh: 0 };
      row.total++;
      row.fresh += Number(!seenItems.has(item.id));
      counts.set(key, row);
    }
  }
  return [...counts.values()].sort((a, b) => a.purpose.localeCompare(b.purpose) ||
    skills[a.skill].label.localeCompare(skills[b.skill].label) || a.level.localeCompare(b.level));
}
