// Keep room for owner and revision fields under D1's 2 MB row limit.
export const syncBodyLimit = 8_000_000;
export const syncStorageLimit = 1_800_000;
const marker = 'gzip:';
const encoder = new TextEncoder();

export async function packProgress(json) {
  if (encoder.encode(json).length < 750_000) return json;
  const stream = new Blob([json]).stream().pipeThrough(new CompressionStream('gzip'));
  const bytes = new Uint8Array(await new Response(stream).arrayBuffer());
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 16_384) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 16_384));
  }
  return marker + btoa(binary);
}

export async function unpackProgress(data) {
  if (!data.startsWith(marker)) return JSON.parse(data);
  const bytes = Uint8Array.from(atob(data.slice(marker.length)), character => character.charCodeAt(0));
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
  return new Response(stream).json();
}

export async function syncCapacity(state, revision = 1) {
  const json = JSON.stringify(state);
  const bytes = encoder.encode(`{"revision":${revision},"state":${json}}`).length;
  if (bytes > syncBodyLimit) return 'full';
  if (bytes < 700_000) return 'ok';
  const stored = encoder.encode(await packProgress(json)).length;
  if (stored > syncStorageLimit) return 'full';
  return stored >= syncStorageLimit * .8 || bytes >= syncBodyLimit * .8 ? 'near' : 'ok';
}

export const syncCapacityWarning = 'Practice records are nearing the cloud sync limit. Export a backup from Progress.';
