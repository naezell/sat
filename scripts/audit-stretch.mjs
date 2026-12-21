#!/usr/bin/env node

// Audit the four stretch banks and report missing modules as failures.
// Run from any directory: node sat/scripts/audit-stretch.mjs
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const specs = [
  ['algebra', 'stretchAlgebra'], ['applied', 'stretchApplied'],
  ['reading', 'stretchReading'], ['writing', 'stretchWriting'],
];
const issues = [];
const rowsBySection = new Map();
const say = (kind, section, message) => {
  const line = `${kind.padEnd(7)} ${section}: ${message}`;
  console.log(line);
  if (kind === 'ERROR' || kind === 'WARN') issues.push(line);
};
const text = value => typeof value === 'string' && value.trim().length > 0;
const normalize = value => String(value ?? '').toLowerCase()
  .replace(/[’‘]/g, "'").replace(/[^a-z0-9]+/g, ' ').trim()
  .replace(/\b\d+(?:\.\d+)?\b/g, '#').replace(/\s+/g, ' ');
const duplicateCheck = (rows, section, against = []) => {
  const seen = new Map();
  for (const q of rows) {
    const key = normalize(`${q.passage ?? ''} ${q.prompt ?? ''}`);
    if (!key) continue;
    const prior = seen.get(key);
    if (prior) say('ERROR', section, `duplicate prompt/template: ${prior} and ${q.id ?? '(no id)'}`);
    else seen.set(key, q.id ?? '(no id)');
    for (const [otherName, otherKey] of against) if (otherKey === key)
      say('WARN', section, `prompt template overlaps ${otherName}: ${q.id ?? '(no id)'}`);
  }
};

let oldRows = [];
for (const file of ['elite-math.mjs', 'elite-reading.mjs', 'elite-writing.mjs']) {
  try {
    const mod = await import(pathToFileURL(path.join(root, 'src', file)));
    oldRows.push(...Object.values(mod).flatMap(v => Array.isArray(v) ? v : []));
  } catch (error) { say('WARN', 'existing', `could not load ${file}: ${error.message}`); }
}
const oldKeys = oldRows.map(q => [q.id ?? 'existing', normalize(`${q.passage ?? ''} ${q.prompt ?? ''}`)]);
console.log(`Existing comparison bank: ${oldRows.length} questions.`);

for (const [name, exportName] of specs) {
  let rows;
  try {
    const mod = await import(pathToFileURL(path.join(root, 'src', `stretch-${name}.mjs`)));
    rows = mod[exportName];
    if (!Array.isArray(rows)) {
      say('ERROR', name, `missing named array export ${exportName}`);
      continue;
    }
  } catch (error) {
    say('ERROR', name, `module unavailable or incomplete: ${error.message}`);
    continue;
  }
  rowsBySection.set(name, rows);
  console.log(`\n${name}: ${rows.length} items (expected 100)`);
  if (rows.length !== 100) say('ERROR', name, `expected exactly 100 entries; found ${rows.length}`);
  const ids = new Set();
  const perTier = new Map();
  const skillCounts = new Map();
  for (const [i, q] of rows.entries()) {
    const tag = q?.id ?? `index ${i}`;
    if (!q || typeof q !== 'object' || Array.isArray(q)) { say('ERROR', name, `${tag}: entry is not an object`); continue; }
    if (!text(q.id)) say('ERROR', name, `${tag}: missing id`);
    else if (ids.has(q.id)) say('ERROR', name, `${tag}: repeated id ${q.id}`);
    else ids.add(q.id);
    if (!text(q.prompt)) say('ERROR', name, `${tag}: prompt must be nonempty text`);
    if (!text(q.passage) && ['reading', 'writing'].includes(name)) say('ERROR', name, `${tag}: passage must be nonempty text`);
    if (!text(q.explanation) && !text(q.proof)) say('ERROR', name, `${tag}: needs nonempty proof or explanation text`);
    if (q.proof !== undefined && !text(q.proof)) say('ERROR', name, `${tag}: proof must be nonempty text`);
    if (![1500, 1550].includes(q.tier)) say('ERROR', name, `${tag}: tier must be 1500 or 1550 (got ${q.tier})`);
    else perTier.set(q.tier, (perTier.get(q.tier) ?? 0) + 1);
    if (text(q.skill)) skillCounts.set(q.skill, (skillCounts.get(q.skill) ?? 0) + 1);
    else say('ERROR', name, `${tag}: missing skill label`);
    if (Array.isArray(q.choices)) {
      if (q.choices.length !== 4 || q.choices.some(x => !text(x))) say('ERROR', name, `${tag}: choices must contain four nonempty strings`);
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) say('ERROR', name, `${tag}: choice answer must be an index from 0 to 3`);
      if (q.choiceReasons !== undefined && (!Array.isArray(q.choiceReasons) || q.choiceReasons.length !== 4 || q.choiceReasons.some(x => !text(x)))) say('ERROR', name, `${tag}: choiceReasons must contain four nonempty strings`);
    } else if (typeof q.answer !== 'number' || !Number.isFinite(q.answer)) {
      say('ERROR', name, `${tag}: numeric item needs a finite numeric answer or four choices with an answer index`);
    }
    if (typeof q.answer === 'number' && !Number.isFinite(q.answer)) say('ERROR', name, `${tag}: answer is non-finite`);
  }
  for (const tier of [1500, 1550]) if (!perTier.has(tier)) say('ERROR', name, `no questions at tier ${tier}`);
  console.log(`  tiers: ${[1500, 1550].map(t => `${t}=${perTier.get(t) ?? 0}`).join(', ')}`);
  console.log(`  skills: ${[...skillCounts].map(([k,v]) => `${k}=${v}`).join(', ') || '(none)'}`);
  const existingSkills = new Set(oldRows.map(q => q.skill).filter(text));
  const sharedSkills = [...skillCounts.keys()].filter(skill => existingSkills.has(skill));
  console.log(`  skill coverage vs existing elite banks: ${sharedSkills.length ? `overlap ${sharedSkills.join(', ')}` : 'no exact skill-label overlap'}`);
  duplicateCheck(rows, name, oldKeys);
}

const sections = [...rowsBySection];
for (let i = 0; i < sections.length; i++) for (let j = i + 1; j < sections.length; j++) {
  const [a, ar] = sections[i], [b, br] = sections[j];
  duplicateCheck(ar, `${a}/${b}`, br.map(q => [q.id ?? b, normalize(`${q.passage ?? ''} ${q.prompt ?? ''}`)]));
}
console.log(`\nAudit complete: ${issues.filter(x => x.startsWith('ERROR')).length} errors, ${issues.filter(x => x.startsWith('WARN')).length} warnings.`);
if (issues.some(x => x.startsWith('ERROR'))) process.exitCode = 1;
