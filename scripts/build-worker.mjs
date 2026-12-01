import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
const pdf = ['build/pdf.min.mjs', 'build/pdf.worker.min.mjs', 'LICENSE'].map(file => 'node_modules/pdfjs-dist/' + file);
const entries = ['index.html', 'styles.css', ...pdf, ...(await readdir('src')).filter(name => name.endsWith('.mjs')).map(name => 'src/' + name)];
const assets = Object.fromEntries(await Promise.all(entries.map(async file => ['/' + file, await readFile(file, 'utf8')])));
await mkdir('dist/server', { recursive: true });
const syncSources = ['src/test-day-details.mjs', 'src/model.mjs', 'src/sync-storage.mjs', 'worker/sync.mjs'];
const syncCode = (await Promise.all(syncSources.map(file => readFile(file, 'utf8'))))
  .map(source => source.replace(/^import[^\n]+\n/gm, '')).join('\n');
await writeFile('dist/server/index.js', syncCode + `\n
const assets = ${JSON.stringify(assets)};
export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (path === '/api/sat-sync') return handleSync(request, env.DB);
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Method unavailable', { status: 405 });
    const file = path === '/' ? '/index.html' : path;
    if (!Object.hasOwn(assets, file)) return new Response('Not found', { status: 404 });
    const type = file.endsWith('.mjs') ? 'text/javascript' : file.endsWith('.css') ? 'text/css' : file.endsWith('/LICENSE') ? 'text/plain' : 'text/html';
    return new Response(request.method === 'HEAD' ? null : assets[file], {
      headers: { 'content-type': type + '; charset=utf-8', 'cache-control': 'no-cache' },
    });
  },
};
`);
