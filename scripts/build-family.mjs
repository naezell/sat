import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';

const commercial = process.argv.includes('--commercial');
const directory = commercial ? 'dist/commercial' : 'dist/family';
await rm(directory, { recursive: true, force: true });
await mkdir(directory, { recursive: true });
let html = await readFile('index.html', 'utf8');
if (commercial) html = html.replace('./src/app.mjs', './src/commercial-entry.mjs').replace('<nav ', '<nav hidden ');
await writeFile(directory + '/index.html', html
  .replace('<html lang="en">', '<html lang="en" data-family-login>')
  .replace('<head>', '<head>' + (commercial ? '' : '<link rel="manifest" href="/app.webmanifest">') +
    '<link rel="apple-touch-icon" href="/sat-icon.png">'));
await cp('styles.css', directory + '/styles.css');
await cp('src', directory + '/src', { recursive: true });
const pdf = directory + '/node_modules/pdfjs-dist';
await mkdir(pdf + '/build', { recursive: true });
for (const file of ['LICENSE', 'build/pdf.min.mjs', 'build/pdf.worker.min.mjs']) {
  await cp('node_modules/pdfjs-dist/' + file, pdf + '/' + file);
}

for (const file of commercial ? [] : ['app.webmanifest', 'sw-reminders.js']) await cp('pwa/' + file, directory + '/' + file);
await writeFile(directory + '/sat-icon.png', Buffer.from(await readFile('pwa/sat-icon.base64', 'utf8'), 'base64'));
