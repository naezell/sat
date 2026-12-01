// Timed drafts are local to this browser and account. The absolute clock is
// restored verbatim so closing the tab cannot extend a module.
export function restoreRun(values, specs, byId, finished, stages) {
  for (const value of values) {
    let active;
    try { active = JSON.parse(value); } catch { continue; }
    if (!active || typeof active.id !== 'string' || finished.has(active.id) ||
        !Object.hasOwn(specs, active.kind) || !Array.isArray(active.items) ||
        !active.items.every(item => Object.hasOwn(byId, item)) ||
        (active.endsAt !== null && !Number.isFinite(active.endsAt))) continue;
    const stage = active.kind === 'mock' ? stages[active.stage] : undefined;
    if (active.kind === 'mock' && !stage) continue;
    if (stage?.key === 'break' ? active.items.length !== 0 :
      !Number.isInteger(active.index) || active.index < 0 || active.index >= active.items.length) continue;
    if (['answers', 'certainty', 'firstAttempts', 'feedback', 'flagsAt', 'flagged', 'firstPass', 'elapsed']
      .some(field => !active[field] || typeof active[field] !== 'object' || Array.isArray(active[field]))) continue;
    delete active.studySince;
    delete active.visitAt;
    return active;
  }
  return undefined;
}
