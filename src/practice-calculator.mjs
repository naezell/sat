const factors = {
  sqrt: Math.sqrt, abs: Math.abs, ln: Math.log, log: Math.log10,
  exp: Math.exp, floor: Math.floor, ceil: Math.ceil,
};
const radians = Math.PI / 180;

export function compileExpression(raw, degrees = false) {
  const source = raw.toLowerCase().replaceAll('−', '-').replaceAll('×', '*').replaceAll('÷', '/')
    .replaceAll('π', 'pi').replaceAll('√', 'sqrt');
  const pieces = source.match(/(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?|[a-z]+|[^\s]/g) ?? [];
  if (!pieces.length || pieces.length > 120) throw new Error('Enter a short expression.');
  let index = 0;
  const take = token => pieces[index] === token && Boolean(++index);
  const functions = {
    ...factors,
    sin: n => Math.sin(degrees ? n * radians : n),
    cos: n => Math.cos(degrees ? n * radians : n),
    tan: n => Math.tan(degrees ? n * radians : n),
    asin: n => Math.asin(n) / (degrees ? radians : 1),
    acos: n => Math.acos(n) / (degrees ? radians : 1),
    atan: n => Math.atan(n) / (degrees ? radians : 1),
  };

  function atom() {
    if (take('(')) {
      const group = sum();
      if (!take(')')) throw new Error('Close the parenthesis.');
      return group;
    }
    const token = pieces[index++];
    if (token === 'x') return x => x;
    if (token === 'pi') return () => Math.PI;
    if (token === 'e') return () => Math.E;
    if (Object.hasOwn(functions, token) && take('(')) {
      const argument = sum();
      if (!take(')')) throw new Error('Close the function’s parenthesis.');
      return x => functions[token](argument(x));
    }
    if (token && /^\d|^\.\d/.test(token)) return () => Number(token);
    throw new Error('Use numbers, parentheses, or functions such as sqrt(4) and sin(π/2).');
  }

  function signedPower() {
    if (take('-')) {
      const right = signedPower();
      return x => -right(x);
    }
    if (take('+')) return signedPower();
    const base = atom();
    if (!take('^')) return base;
    const exponent = signedPower();
    return x => base(x) ** exponent(x);
  }

  function product() {
    let term = signedPower();
    while (index < pieces.length) {
      const divide = take('/');
      const multiply = !divide && (take('*') || /^[\da-z.(]/.test(pieces[index] ?? ''));
      if (!divide && !multiply) break;
      const left = term;
      const right = signedPower();
      term = divide ? x => left(x) / right(x) : x => left(x) * right(x);
    }
    return term;
  }

  function sum() {
    let expression = product();
    while (pieces[index] === '+' || pieces[index] === '-') {
      const subtract = take('-');
      if (!subtract) take('+');
      const left = expression;
      const right = product();
      expression = subtract ? x => left(x) - right(x) : x => left(x) + right(x);
    }
    return expression;
  }

  const expression = sum();
  if (index !== pieces.length) throw new Error('Check your expression.');
  return expression;
}

export function expressionValue(raw, degrees = false) {
  const result = compileExpression(raw, degrees)();
  if (!Number.isFinite(result)) throw new Error('That expression has no finite value.');
  return result;
}

export function graphEquations(raw) {
  const lines = raw.split('\n').map(line => line.trim()).filter(Boolean);
  if (!lines.length || lines.length > 4) throw new Error('Enter one to four equations, one per line.');
  return lines.map(source => {
    if (/^x\s*=/i.test(source)) return { source, vertical: expressionValue(source.replace(/^x\s*=\s*/i, '')) };
    const rule = source.replace(/^y\s*=\s*/i, '');
    return { source, evaluate: compileExpression(rule) };
  });
}

export function graphPoints(equations, range) {
  const points = [];
  const fits = ({ x, y }) => Number.isFinite(x) && Number.isFinite(y) && Math.abs(x) <= range && Math.abs(y) <= range;
  for (const [index, left] of equations.entries()) {
    for (const right of equations.slice(index + 1)) {
      if (left.vertical !== undefined && right.vertical !== undefined) continue;
      if (left.vertical !== undefined || right.vertical !== undefined) {
        const x = left.vertical ?? right.vertical;
        const y = (left.evaluate ?? right.evaluate)(x);
        if (fits({ x, y })) points.push({ x, y });
        continue;
      }
      const difference = x => left.evaluate(x) - right.evaluate(x);
      const step = range / 256;
      const checks = Array.from({ length: 513 }, (_, i) => -range + i * step);
      if (checks.every(x => Math.abs(difference(x)) < 1e-8)) continue;
      for (let i = 1; i < checks.length && points.length < 15; i++) {
        let low = checks[i - 1];
        let high = checks[i];
        let a = difference(low);
        const b = difference(high);
        if (!Number.isFinite(a) || !Number.isFinite(b) || (a !== 0 && b !== 0 && Math.sign(a) === Math.sign(b))) continue;
        for (let j = 0; j < 32 && a !== 0; j++) {
          const middle = (low + high) / 2;
          const value = difference(middle);
          if (Math.sign(value) === Math.sign(a)) {
            low = middle;
            a = value;
          } else high = middle;
        }
        const x = a === 0 ? low : (low + high) / 2;
        const y = left.evaluate(x);
        if (Math.abs(difference(x)) < 1e-6 && fits({ x, y }) &&
            !points.some(point => Math.hypot(point.x - x, point.y - y) < 1e-5)) points.push({ x, y });
      }
    }
  }
  return points;
}
