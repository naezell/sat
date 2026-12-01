const week = 7 * 24 * 60 * 60 * 1000;

export function backupReminder(meta, now, signedIn) {
  if (!signedIn) return now - Math.max(meta.started ?? now, meta.exported ?? 0) >= week;
  return Boolean(meta.unsyncedSince && now - Math.max(meta.unsyncedSince, meta.exported ?? 0) >= week);
}
