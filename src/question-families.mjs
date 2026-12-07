// Authored tags capture related reasoning. Normalized wording catches older numerical variants.
export function questionFamilyKeys(item) {
  const text = ((item.passage ?? '') + ' ' + item.prompt).normalize('NFKC').toLowerCase();
  const pattern = text.replace(/[−–]/g, '-').replace(/\d+(?:[.,]\d+)*/g, '#').replace(/\s+/g, ' ').trim();
  return [item.skill + ':' + pattern, ...(item.family ? ['authored:' + item.family] : [])];
}

export function unseenQuestionFamilies(items, references, lookup) {
  const exposed = new Set();
  for (const reference of references) {
    const id = reference.trim().toLowerCase();
    const item = Object.hasOwn(lookup, id) ? lookup[id] : undefined;
    exposed.add('id:' + id);
    for (const key of item ? questionFamilyKeys(item) : []) exposed.add(key);
  }
  return items.filter(item => !exposed.has('id:' + item.id.toLowerCase()) &&
    questionFamilyKeys(item).every(key => !exposed.has(key)));
}

// Apply to chronological attempts so the first exposure owns the evidence.
export function familyFreshAttempts(attempts, lookup = {}) {
  const seen = new Set();
  return attempts.map(row => {
    const item = lookup[row.ref.trim().toLowerCase()];
    if (!item?.prompt) return row;
    const keys = questionFamilyKeys(item);
    const fresh = row.fresh && keys.every(key => !seen.has(key));
    for (const key of keys) seen.add(key);
    return fresh === row.fresh ? row : { ...row, fresh };
  });
}

export function distinctQuestionFamilies(items) {
  const used = new Set();
  return items.filter(item => {
    const keys = questionFamilyKeys(item);
    const distinct = keys.every(key => !used.has(key));
    for (const key of keys) used.add(key);
    return distinct;
  });
}
