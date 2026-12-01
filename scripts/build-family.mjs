import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';

const directory = 'dist/family';
await rm(directory, { recursive: true, force: true });
await mkdir(directory, { recursive: true });
const html = await readFile('index.html', 'utf8');
await writeFile(directory + '/index.html', html
  .replace('<html lang="en">', '<html lang="en" data-family-login>')
  .replace('<head>', '<head><link rel="manifest" href="/app.webmanifest"><link rel="apple-touch-icon" href="/sat-icon.png">'));
await cp('styles.css', directory + '/styles.css');
await cp('src', directory + '/src', { recursive: true });
const pdf = directory + '/node_modules/pdfjs-dist';
await mkdir(pdf + '/build', { recursive: true });
for (const file of ['LICENSE', 'build/pdf.min.mjs', 'build/pdf.worker.min.mjs']) {
  await cp('node_modules/pdfjs-dist/' + file, pdf + '/' + file);
}

for (const file of ['app.webmanifest', 'sw-reminders.js']) await cp('pwa/' + file, directory + '/' + file);
await writeFile(directory + '/sat-icon.png', Buffer.from(await readFile('pwa/sat-icon.base64', 'utf8'), 'base64'));
