const escape = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const nonempty = value => typeof value === 'string' && value.trim().length > 0;
const coord = value => Number.isFinite(value) && value >= 0 && value <= 360;
const geometryShapes = {
  segment: 4, circle: 3, arc: 6, label: 2,
};

export function figureIssues(figure) {
  if (!figure || !nonempty(figure.title) || !nonempty(figure.description)) return ['Figure needs a title and text description'];
  if (figure.type === 'geometry') {
    const valid = Array.isArray(figure.shapes) && figure.shapes.length && figure.shapes.every(shape =>
      Array.isArray(shape) && typeof shape[0] === 'string' && Object.hasOwn(geometryShapes, shape[0]) &&
      shape.length === geometryShapes[shape[0]] + (shape[0] === 'label' ? 2 : 1) &&
      shape.slice(1, geometryShapes[shape[0]] + 1).every(coord) &&
      (shape[0] !== 'label' || nonempty(shape.at(-1))));
    return valid ? [] : ['Invalid geometry figure'];
  }
  if (!Array.isArray(figure.headers) || figure.headers.length < 2 || !figure.headers.every(nonempty) ||
      !Array.isArray(figure.rows) || !figure.rows.length ||
      !figure.rows.every(row => Array.isArray(row) && row.length === figure.headers.length)) return ['Invalid figure data'];
  if (figure.type === 'table') return figure.rows.every(row => row.every(cell => nonempty(cell) || Number.isFinite(cell))) ?
    [] : ['Invalid table cell'];
  if (!['scatter', 'line', 'bar'].includes(figure.type) || figure.headers.length !== 2 ||
      figure.rows.some(([x, y]) => (figure.type === 'bar' ? !nonempty(x) : !Number.isFinite(x)) || !Number.isFinite(y) || y < 0)) {
    return ['Invalid chart data'];
  }
  return [];
}

function dataTable(figure) {
  return `<div class="figure-table" tabindex="0" role="region" aria-label="Data for ${escape(figure.title)}"><table>
    <caption>${escape(figure.title)}</caption><thead><tr>${figure.headers.map(header => `<th scope="col">${escape(header)}</th>`).join('')}</tr></thead>
    <tbody>${figure.rows.map(([first, ...cells]) => `<tr><th scope="row">${escape(first)}</th>${cells.map(cell => `<td>${escape(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>`;
}

function chart(figure) {
  const bars = figure.type === 'bar';
  const sorted = bars ? figure.rows : figure.rows.toSorted(([a], [b]) => a - b);
  const xMin = bars ? 0 : sorted[0][0];
  const xMax = bars ? sorted.length - 1 : sorted.at(-1)[0];
  const maxValue = Math.max(1, ...sorted.map(([, y]) => y));
  const magnitude = 10 ** Math.floor(Math.log10(maxValue / 4));
  const interval = Math.ceil(maxValue / (4 * magnitude)) * magnitude;
  const maxY = interval * 4;
  const plotX = (x, index) => bars ? 63 + (index + .5) * 275 / sorted.length :
    63 + (x - xMin) / (xMax - xMin || 1) * 275;
  const plotY = y => 170 - 137 * y / maxY;
  const ticks = bars ? sorted.map(([x], i) => [x, plotX(x, i)]) :
    [...new Set(sorted.map(([x]) => x))].map(x => [x, plotX(x)]);
  const marks = sorted.map(([x, y], index) => {
    const pixelX = plotX(x, index);
    const pixelY = plotY(y);
    const width = Math.min(42, 180 / sorted.length);
    return bars ? `<rect class="figure-mark" x="${pixelX - width / 2}" y="${pixelY}" width="${width}" height="${170 - pixelY}"/>` :
      `<circle class="figure-mark" cx="${pixelX}" cy="${pixelY}" r="4"/>`;
  });
  return `<g class="figure-grid">${Array.from({ length: 5 }, (_, index) => {
    const y = plotY(interval * index);
    return `<path d="M 58 ${y} H 343"/><text x="51" y="${y + 4}" text-anchor="end">${+(interval * index).toPrecision(5)}</text>`;
  }).join('')}</g><path class="figure-outline" d="M 58 30 V 170 H 345"/>
  ${ticks.map(([x, px]) => `<text x="${px}" y="187" text-anchor="middle">${escape(x)}</text>`).join('')}
  <text x="201" y="209" text-anchor="middle">${escape(figure.headers[0])}</text>
  <text transform="translate(13 99) rotate(-90)" text-anchor="middle">${escape(figure.headers[1])}</text>
  ${figure.type === 'line' ? `<polyline class="figure-outline" points="${sorted.map(([x, y]) => plotX(x) + ',' + plotY(y)).join(' ')}"/>` : ''}
  ${marks.join('')}`;
}

function geometry(figure) {
  return figure.shapes.map(([kind, a, b, c, d, e, f]) => {
    if (kind === 'label') return `<text x="${a}" y="${b}">${escape(c)}</text>`;
    if (kind === 'circle') return `<circle class="figure-outline" cx="${a}" cy="${b}" r="${c}"/>`;
    if (kind === 'arc') return `<path class="figure-outline" d="M ${a} ${b} Q ${c} ${d} ${e} ${f}"/>`;
    return `<line class="figure-outline" x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>`;
  }).join('');
}

export function questionFigure(figure) {
  if (!figure || figureIssues(figure).length) return '';
  const title = escape(figure.title);
  const description = escape(figure.description);
  const caption = figure.type === 'geometry' ? title + ' · Diagram not to scale' : title;
  if (figure.type === 'table') return `<figure class="question-figure"><p>${description}</p>${dataTable(figure)}</figure>`;
  const svg = `<svg viewBox="0 0 360 218" role="img" aria-label="${title}. ${description}">
    <title>${title}</title><desc>${description}</desc>
    ${figure.type === 'geometry' ? geometry(figure) : chart(figure)}</svg>`;
  return `<figure class="question-figure"><figcaption>${caption}</figcaption>${svg}
    <details><summary>${figure.type === 'geometry' ? 'Read diagram description' : 'Read exact chart values'}</summary>
      <p>${description}</p>${figure.type === 'geometry' ? '' : dataTable(figure)}
    </details></figure>`;
}
