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
