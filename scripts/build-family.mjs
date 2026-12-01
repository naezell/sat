import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';

const directory = 'dist/family';
await rm(directory, { recursive: true, force: true });
await mkdir(directory, { recursive: true });
const html = await readFile('index.html', 'utf8');
await writeFile(directory + '/index.html', html.replace('<html lang="en">', '<html lang="en" data-family-login>'));
await cp('styles.css', directory + '/styles.css');
await cp('src', directory + '/src', { recursive: true });
const pdf = directory + '/node_modules/pdfjs-dist';
await mkdir(pdf + '/build', { recursive: true });
for (const file of ['LICENSE', 'build/pdf.min.mjs', 'build/pdf.worker.min.mjs']) {
  await cp('node_modules/pdfjs-dist/' + file, pdf + '/' + file);
}
