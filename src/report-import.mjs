import { parseScoreSummary } from './sync-tools.mjs';

const pdfEntry = '../node_modules/pdfjs-dist/build/pdf.min.mjs';
const pdfWorker = '../node_modules/pdfjs-dist/build/pdf.worker.min.mjs';

export function readBluebookSummary(text) {
  const normalized = String(text).replace(/\r/g, '').replace(/\u2013|\u2014/g, '-');
  // Spring 2027 reports can include a separate 65–95 science score. Keep the
  // auxiliary label/value out of the three SAT score fields.
  const satText = normalized.replace(/^[ \t]*(?:\d{2}[ \t]+)?Science Practices and Foundations(?:[ \t]+score)?(?:[ \t]*[:=]?[ \t]*(?:\n[ \t]*)?\d{2})?[ \t]*$/gim, '');
  const reported = parseScoreSummary(satText);
  const scoreLabels = {
    total: 'total(?: SAT)? score|SAT total|total',
    math: 'math(?: section)?(?: score)?',
    reading: 'reading (?:and|&) writing(?: section)?(?: score)?|r&w',
  };
  for (const [key, label] of Object.entries(scoreLabels)) {
    const number = key === 'total' ? '\\d{3,4}' : '\\d{3}';
    const after = new RegExp(`^(?:${label})[ \\t]*[:=-]?[ \\t]*(?:\\n[ \\t]*)?(${number})[ \\t]*$`, 'gim');
    const before = new RegExp(`^[ \\t]*(${number})[ \\t]+(?:${label})[ \\t]*$`, 'gim');
    const range = key === 'total' ? [400, 1600] : [200, 800];
    const candidates = [...satText.matchAll(after), ...satText.matchAll(before)].map(match => Number(match[1]))
      .filter(value => value >= range[0] && value <= range[1] && value % 10 === 0);
    const distinct = [...new Set(candidates)];
    if (distinct.length === 1) reported[key] = String(distinct[0]);
    else delete reported[key];
  }
  return reported;
}

export async function readReportFile(file) {
  if (!file || !file.size || file.size > 8_000_000) throw new Error('Choose a PDF or text report under 8 MB.');
  if (/\.txt$/i.test(file.name) || file.type === 'text/plain') return (await file.text()).slice(0, 80_000);
  if (!/\.pdf$/i.test(file.name) && file.type !== 'application/pdf') throw new Error('Choose a PDF or text report.');
  const pdf = await import(pdfEntry);
  pdf.GlobalWorkerOptions.workerSrc = new URL(pdfWorker, import.meta.url).href;
  const task = pdf.getDocument({
    data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false, useWasm: false, useWorkerFetch: false,
    disableFontFace: true, verbosity: 0,
  });
  try {
    const doc = await task.promise;
    const pages = [];
    for (let n = 1; n <= Math.min(doc.numPages, 4); n++) {
      const content = await (await doc.getPage(n)).getTextContent();
      pages.push(content.items.map(item => 'str' in item ? item.str + (item.hasEOL ? '\n' : ' ') : '').join(''));
    }
    return pages.join('\n').slice(0, 80_000);
  } finally {
    await task.destroy();
  }
}
