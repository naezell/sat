import { expressionValue, graphEquations, graphPoints } from './practice-calculator.mjs';

const keyName = 'sat-practice-coach-desmos-key';
const desmosOptions = { images: false, folders: false, notes: false, links: false, pasteGraphLink: false };
const palette = ['#176747', '#9d4534', '#364b9b', '#74417c'];
const readable = n => String(Number(n.toPrecision(8)));

function drawGraph(canvas, equations, points, range) {
  const ctx = canvas.getContext('2d');
  const size = canvas.width;
  const center = size / 2;
  const toX = x => center + x * center / range;
  const toY = y => center - y * center / range;
  const line = (x1, y1, x2, y2) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  };
  ctx.clearRect(0, 0, size, size);
  ctx.lineWidth = 1;
  for (let i = -5; i <= 5; i++) {
    const tick = i * range / 5;
    ctx.strokeStyle = i === 0 ? '#476159' : '#e0e9e3';
    line(toX(tick), 0, toX(tick), size);
    line(0, toY(tick), size, toY(tick));
  }
  ctx.lineWidth = 2.7;
  for (const [i, equation] of equations.entries()) {
    ctx.strokeStyle = palette[i];
    if (equation.vertical !== undefined) {
      const x = toX(equation.vertical);
      line(x, 0, x, size);
      continue;
    }
    ctx.beginPath();
    let previous;
    for (let pixel = 0; pixel <= size; pixel++) {
      const y = toY(equation.evaluate((pixel - center) * range / center));
      if (Number.isFinite(y) && Math.abs(y - center) < size * 3) {
        if (previous === undefined || Math.abs(y - previous) > size) ctx.moveTo(pixel, y);
        else ctx.lineTo(pixel, y);
        previous = y;
      } else previous = undefined;
    }
    ctx.stroke();
  }
  ctx.fillStyle = '#142a24';
  for (const { x, y } of points) {
    ctx.beginPath();
    ctx.arc(toX(x), toY(y), 5, 0, 2 * Math.PI);
    ctx.fill();
  }
}

export function createCalculatorDock(dock, workspace, onClose) {
  dock.innerHTML = `
    <div class="row wrap"><h2 id="calculator-title">Calculator</h2><div class="row dock-actions">
      <button type="button" class="btn quiet" data-size aria-pressed="false">Expand</button>
      <button type="button" class="btn quiet" data-close>Close calculator</button>
    </div></div>
    <div class="actions calc-mode" aria-label="Calculator mode">
      <button type="button" class="btn" data-mode="graphing">Graphing</button>
      <button type="button" class="btn" data-mode="scientific">Scientific</button>
    </div>
    <p id="calculator-status" class="muted small" role="status"></p>
    <div class="desmos-mount" data-embed="graphing" hidden></div>
    <div class="desmos-mount" data-embed="scientific" hidden></div>
    <form data-native="graphing">
      <label class="field">Equations<textarea name="equations" maxlength="360" placeholder="y=x^2&#10;y=4"></textarea></label>
      <p class="muted small">One equation per line. Use y = an expression in x, or x = a number. Add y = 0 to find roots.</p>
      <div class="actions"><button type="submit" class="btn primary">Plot</button>
        <button type="button" class="btn" data-zoom="in">Zoom in</button>
        <button type="button" class="btn" data-zoom="out">Zoom out</button>
      </div>
      <canvas class="local-graph" width="440" height="440" role="img" aria-label="Graph of the entered equations"></canvas>
      <p data-graph-results class="small" aria-live="polite"></p>
    </form>
    <form data-native="scientific" hidden>
      <label class="field">Expression<input name="expression" type="text" maxlength="180" placeholder="sqrt(81) + 2^3"></label>
      <label class="field calc-degrees"><input type="checkbox" name="degrees"> Use degrees for trig</label>
      <div class="actions"><button type="submit" class="btn primary">Calculate</button></div>
      <output data-scientific-results aria-live="polite"></output>
    </form>
    <div class="actions"><a data-official class="btn" target="_blank" rel="noopener noreferrer">Open official SAT Desmos</a></div>
    <details class="calc-setup"><summary>Connect an official Desmos integration</summary>
      <form data-desmos-key>
        <label class="field">Desmos API key<input name="key" type="password" maxlength="200" autocomplete="off"></label>
        <div class="actions"><button type="submit" class="btn">Save key</button><button type="button" class="btn quiet" data-remove-key>Remove key</button></div>
        <p class="muted small">Saved in this browser. Use a key licensed for this site.</p>
      </form>
      <a href="https://www.desmos.com/my-api" target="_blank" rel="noopener noreferrer">Get a Desmos API key</a>
    </details>`;

  const find = selector => dock.querySelector(selector);
  const graphForm = find('[data-native=graphing]');
  const scienceForm = find('[data-native=scientific]');
  const canvas = find('canvas');
  const status = find('#calculator-status');
  let range = 10;
  let context;
  let mode = 'graphing';
  let key = '';
  let loading;
  let script;
  let instances = {};
  let disabledKey = false;
  let opened = false;
  try { key = localStorage.getItem(keyName) ?? ''; } catch { /* Use local calculators. */ }

  function plot() {
    try {
      const equations = graphForm.elements.equations.value.trim() ? graphEquations(graphForm.elements.equations.value) : [];
      const points = graphPoints(equations, range);
      drawGraph(canvas, equations, points, range);
      const result = points.map(({ x, y }) => '(' + readable(Math.abs(x) < 1e-8 ? 0 : x) + ', ' + readable(Math.abs(y) < 1e-8 ? 0 : y) + ')');
      find('[data-graph-results]').textContent = 'Axes ±' + readable(range) + (result.length ? ' · Approximate intersections ' + result.join(', ') : '');
    } catch (error) {
      drawGraph(canvas, [], [], range);
      find('[data-graph-results]').textContent = error.message;
    }
  }

  function showMode() {
    for (const button of dock.querySelectorAll('[data-mode]')) button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
    find('[data-official]').href = 'https://www.desmos.com/testing/collegeboard/' + mode;
    for (const name of ['graphing', 'scientific']) {
      find('[data-native=' + name + ']').hidden = mode !== name || Boolean(instances[name]);
      find('[data-embed=' + name + ']').hidden = mode !== name || !instances[name];
    }
    status.textContent = instances[mode] ? 'Desmos ' + mode + ' calculator' : loading ? 'Connecting to Desmos. The practice calculator is available meanwhile.' :
      key && (disabledKey || window.Desmos) ? 'Desmos could not open this mode. The practice calculator is available.' : 'Built-in practice calculator';
  }

  function disconnect() {
    for (const instance of Object.values(instances)) instance.destroy();
    instances = {};
    script?.remove();
    script = undefined;
    loading = undefined;
    disabledKey = false;
  }

  function connect() {
    if (!key || script || !opened) return;
    const scriptKey = key;
    const url = new URL('https://www.desmos.com/api/v1.12/calculator.js');
    url.searchParams.set('apiKey', key);
    const requested = document.createElement('script');
    requested.src = url.href;
    script = requested;
    loading = requested;
    requested.addEventListener('load', () => {
      if (requested !== script || scriptKey !== key) return;
      loading = undefined;
      for (const [name, constructor] of [['graphing', 'GraphingCalculator'], ['scientific', 'ScientificCalculator']]) {
        try {
          if (window.Desmos?.enabledFeatures?.[constructor] === false) continue;
          const mount = find('[data-embed=' + name + ']');
          mount.hidden = false;
          instances[name] = window.Desmos[constructor](mount, name === 'graphing' ? desmosOptions : { links: false });
        } catch { disabledKey = true; }
      }
      showMode();
    }, { once: true });
    requested.addEventListener('error', () => {
      if (requested !== script) return;
      disabledKey = true;
      loading = undefined;
      showMode();
    }, { once: true });
    document.head.append(requested);
  }

  graphForm.addEventListener('submit', event => {
    event.preventDefault();
    plot();
  });
  scienceForm.addEventListener('submit', event => {
    event.preventDefault();
    try {
      find('[data-scientific-results]').textContent = '= ' + readable(expressionValue(scienceForm.elements.expression.value, scienceForm.elements.degrees.checked));
    } catch (error) { find('[data-scientific-results]').textContent = error.message; }
  });
  dock.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-close')) onClose();
    if (button.hasAttribute('data-size')) {
      const expanded = workspace.classList.toggle('calculator-expanded');
      button.setAttribute('aria-pressed', String(expanded));
      button.textContent = expanded ? 'Compact' : 'Expand';
    }
    if (button.dataset.mode) {
      mode = button.dataset.mode;
      showMode();
    }
    if (button.dataset.zoom) {
      range = Math.max(1, Math.min(1000, range * (button.dataset.zoom === 'in' ? 0.5 : 2)));
      plot();
    }
    if (button.hasAttribute('data-remove-key')) {
      try { localStorage.removeItem(keyName); } catch { /* Still disconnect now. */ }
      key = '';
      disconnect();
      showMode();
    }
  });
  find('[data-desmos-key]').addEventListener('submit', event => {
    event.preventDefault();
    const input = event.target.elements.key;
    const next = input.value.trim();
    if (!/^[A-Za-z0-9_-]{8,200}$/.test(next)) {
      status.textContent = 'Enter the API key from Desmos.';
      return;
    }
    input.value = '';
    key = next;
    try { localStorage.setItem(keyName, key); } catch { /* Key is available until reload. */ }
    disconnect();
    connect();
    showMode();
  });

  return {
    sync(open, nextContext) {
      if (nextContext !== context) {
        context = nextContext;
        graphForm.reset();
        scienceForm.reset();
        range = 10;
        mode = 'graphing';
        find('[data-scientific-results]').textContent = '';
        find('[data-graph-results]').textContent = '';
        for (const instance of Object.values(instances)) instance.setBlank?.();
        if (open) plot();
      }
      opened = open;
      workspace.classList.toggle('calculator-open', open);
      dock.hidden = !open;
      if (open) {
        if (!find('[data-graph-results]').textContent) plot();
        connect();
        showMode();
      }
    },
    focus() { find('[data-mode=' + mode + ']').focus(); },
  };
}
