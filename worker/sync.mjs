import { packProgress, unpackProgress, syncBodyLimit, syncStorageLimit } from '../src/sync-storage.mjs';
import { validateState } from '../src/model.mjs';

const headers = { 'cache-control': 'no-store', 'content-type': 'application/json' };
const reply = (body, status = 200) => new Response(JSON.stringify(body), { status, headers });

export async function handleSync(request, db, owner = request.headers.get('oai-authenticated-user-id'), onSave) {
  if (!owner) return reply({ error: 'Sign in to your private SAT preview to sync.' }, 401);
  if (!db) return reply({ error: 'Private storage is unavailable.' }, 503);
  if (request.method === 'GET') {
    const saved = await db.prepare('SELECT revision, data FROM sat_sync WHERE owner_id = ?').bind(owner).first();
    const raw = saved ? await unpackProgress(saved.data) : null;
    const state = raw ? validateState(raw) : null;
    return reply({ revision: saved?.revision ?? 0, state });
  }
  if (request.method !== 'PUT') return reply({ error: 'Method unavailable.' }, 405);
  if (request.headers.get('origin') !== new URL(request.url).origin ||
      !request.headers.get('content-type')?.startsWith('application/json')) return reply({ error: 'Use the SAT preview to sync.' }, 403);
  let payload;
  try {
    const reader = request.body?.getReader();
    const decoder = new TextDecoder();
    let text = '';
    let bytes = 0;
    if (!reader) return reply({ error: 'Missing practice records.' }, 400);
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > syncBodyLimit) {
        await reader.cancel();
        return reply({ error: 'Your records exceed the sync size limit. Export a local backup.' }, 413);
      }
      text += decoder.decode(value, { stream: true });
    }
    payload = JSON.parse(text + decoder.decode());
  } catch { return reply({ error: 'Invalid sync data.' }, 400); }
  const { revision, state } = payload ?? {};
  if (!Number.isSafeInteger(revision) || revision < 0) return reply({ error: 'Invalid revision.' }, 400);
  let snapshot;
  try { snapshot = state === null && revision > 0 ? null : validateState(state); }
  catch { return reply({ error: 'Invalid practice records.' }, 400); }

  if (revision > 0 && snapshot?.questionFeedback?.some(report => !report.shareWithParent)) {
    // A tab running the previous client can sync saved reports without the sharing field.
    const previous = await db.prepare('SELECT data FROM sat_sync WHERE owner_id = ? AND revision = ?').bind(owner, revision).first();
    const reports = previous ? (await unpackProgress(previous.data))?.questionFeedback ?? [] : [];
    const shared = new Set(reports.filter(report => report.shareWithParent === true).map(report => report.id));
    for (const report of snapshot.questionFeedback) {
      if (shared.has(report.id)) report.shareWithParent = true;
    }
  }

  const data = await packProgress(JSON.stringify(snapshot ? { ...snapshot, syncSavedAt: new Date().toISOString() } : null));
  if (new TextEncoder().encode(data).length > syncStorageLimit) {
    return reply({ error: 'Your records exceed the sync size limit. Export a local backup.' }, 413);
  }
  const result = revision === 0 ?
    await db.prepare('INSERT INTO sat_sync (owner_id, revision, data) VALUES (?, 1, ?) ON CONFLICT(owner_id) DO NOTHING')
      .bind(owner, data).run() :
    await db.prepare('UPDATE sat_sync SET data = ?, revision = revision + 1 WHERE owner_id = ? AND revision = ?')
      .bind(data, owner, revision).run();
  if (result.meta.changes !== 1) return reply({ error: 'Another device updated these records. Load its version or merge your changes and retry.' }, 409);
  await onSave?.({ revision: revision + 1, state: snapshot });
  return reply({ revision: revision + 1 });
}
