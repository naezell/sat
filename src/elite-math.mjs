// Each family has two forms per training band. The givens and the quantity to
// recover change across bands, while the underlying skill stays recognizable.
const bands = [1400, 1500, 1550];
const signed = value => value < 0 ? `− ${-value}` : `+ ${value}`;
const number = value => {
  if (typeof value === 'string') return value;
  const sign = value < 0 ? '−' : '';
  for (let denominator = 1; denominator <= 250; denominator += 1) {
    const numerator = Math.round(Math.abs(value) * denominator);
    if (Math.abs(numerator / denominator - Math.abs(value)) < 1e-10) {
      return denominator === 1 ? `${sign}${numerator}` : `${sign}${numerator}/${denominator}`;
    }
  }
  return String(Number(value.toFixed(8))).replace('-', '−');
};

const algebra = [
  ['printing-contracts', 'inequalities', [
    [56, 112, 9, 5, 27], [75, 135, 12, 7, 31],
    [62, 134, 13, 7, 34], [85, 169, 15, 9, 37],
    [96, 191, 16, 9, 32], [103, 216, 19, 11, 35],
  ], ([first, second, a, b, limit], band) => {
    const budget = second + b * limit + b - 1;
    const crossing = (second - first) / (a - b);
    const least = Math.floor(crossing) + 1;
    const count = limit - least + 1;
    const saving = (a - b) * limit - (second - first);
    return [
      `A print shop charges $${first} plus $${a} per copy. Another charges $${second} plus $${b} per copy. A positive whole number of copies will be ordered from the second shop. The order must cost less than it would at the first shop and stay within a $${budget} budget.`,
      [
        ['What is the least allowable number of copies?', least, [least - 1, least + 1, limit]],
        ['How many order sizes are allowable?', count, [count - 1, count + 1, limit]],
        ['What is the greatest possible saving, in dollars, compared with the first shop?', saving, [saving - a + b, saving + a - b, saving + second - first]],
      ][band],
      `Comparing costs gives (${a} − ${b})n > ${second - first}, so n must be at least ${least}. The second shop’s budget inequality gives n ≤ ${limit} for whole-number orders. There are ${count} values from ${least} through ${limit}. Savings increase by $${a - b} per copy and reach $${saving} at ${limit} copies.`,
    ];
  }],
  ['matching-linear-equations', 'linear', [
    [3, 7, 4, 2], [5, 9, 3, 1], [4, 11, 7, 3],
    [6, 13, 5, 2], [7, 17, 4, 3], [5, 14, 9, 4],
  ], ([a, b, c, root], band) => {
    const offset = b * root + c;
    const parameter = offset - a * root;
    const multiplier = b - a;
    const other = a * (root + c) - parameter;
    return [
      `The equations ${b}x + ${c} = ${offset} and ${a}x + k = ${offset} have the same solution.`,
      [
        ['What is the value of k?', parameter, [offset, multiplier, offset - b]],
        [`What is the value of k − ${c}?`, parameter - c, [parameter, a * root, b * root]],
        [`For what value of t does ${a}(x + ${c}) = k + t have that same solution?`, other, [other + parameter, other - a * c, other + a * root]],
      ][band],
      `Subtract ${c} and divide by ${b} in the first equation to find x = ${root}. At that x, the second gives k = ${offset} − ${a}(${root}) = ${parameter}, so k − ${c} = ${parameter - c}. Substituting x = ${root} in the third expression and subtracting k gives ${a}(${root} + ${c}) − ${parameter} = ${other}.`.replace(/ Substituting.*$/, band === 2 ? ` Substituting x = ${root} into the equation involving t gives t = ${a}(${root} + ${c}) − ${parameter} = ${other}.` : ''),
    ];
  }],
  ['midpoint-linear-function', 'linearFunctions', [
    [-5, 3, 4, 12, 3, 5], [-7, 5, 6, 15, 2, 4],
    [-4, 8, 6, 17, 3, 5], [-10, 4, 8, 22, 2, 6],
    [-8, 4, 6, 19, 3, 5], [-9, 7, 8, 28, 4, 7],
  ], ([left, right, d, middle, a, shift], band) => {
    const x0 = (left + right) / 2;
    const m = a / 2;
    const intercept = middle - m * x0;
    const x = x0 + shift;
    const value = middle + m * shift;
    const gIntercept = 2 * (intercept - m * shift);
    const equalInput = (intercept - gIntercept) / m;
    return [
      `For a linear function f, the average of f(${number(left)}) and f(${right}) is ${middle}. Also, f(${d}) − f(0) = ${m * d}.`,
      [
        [`What is f(${x})?`, value, [middle - m * shift, middle + a * shift, intercept + m * shift]],
        [`If g(x) = 2f(x − ${shift}), what is g(0)?`, gIntercept, [2 * value, 2 * intercept, middle - m * shift]],
        [`If g(x) = 2f(x − ${shift}), for what value of x is g(x) = f(x)?`, equalInput, [equalInput / 2, -equalInput, equalInput - shift]],
      ][band],
      `A linear function takes the average output at the midpoint of two inputs, so f(${number(x0)}) = ${middle}. Its slope is ${m * d}/${d} = ${number(m)}. ${[
        `Moving ${shift} units to the right raises the output by ${number(m * shift)}, giving ${number(value)}.`,
        `The input −${shift} is ${number(x0 + shift)} units below ${number(x0)}, so f(−${shift}) = ${number(gIntercept / 2)} and g(0) = ${number(gIntercept)}.`,
        `The intercepts of f and g are ${number(intercept)} and ${number(gIntercept)}. Since their slopes are ${number(m)} and ${a}, setting their outputs equal gives ${number(m)}x = ${number(intercept - gIntercept)} and x = ${number(equalInput)}.`,
      ][band]}`,
    ];
  }],
  ['perpendicular-line', 'linearTwo', [
    [3, 4, 6, 8, 5], [4, 5, 7, 10, 3], [5, 3, 7, 6, 9],
    [2, 7, 8, 14, 13], [4, 3, 12, 9, 20], [5, 4, 10, 12, 21],
  ], ([a, b, c, x, y], band) => {
    const slope = b / a;
    const intercept = y - slope * x;
    const xIntercept = -intercept / slope;
    const intersection = (a * c - b * a * intercept) / (a * a + b * b);
    return [
      `Line ℓ has equation ${a}x + ${b}y = ${c}. Line m is perpendicular to ℓ and passes through (${x}, ${y}).`,
      [
        ['What is the y-coordinate of the y-intercept of line m?', intercept, [y + slope * x, y - a * x / b, y]],
        ['What is the x-coordinate of the x-intercept of line m?', xIntercept, [intercept / slope, -intercept, x - y]],
        ['What is the x-coordinate of the intersection of ℓ and m?', intersection, [xIntercept, c / a, (c - b * intercept) / (a + b)]],
      ][band],
      `The slope of ℓ is −${number(a / b)}, so the slope of m is ${number(slope)}. Using the given point, m has equation y = (${number(slope)})x ${signed(intercept)}. ${[
        `At x = 0 this gives y = ${number(intercept)}.`,
        `At y = 0 this gives x = ${number(xIntercept)}.`,
        `Substitute that expression for y into the equation of ℓ and solve to obtain x = ${number(intersection)}.`,
      ][band]}`,
    ];
  }],
  ['bundle-unit-prices', 'systems', [
    [3, 2, 2, 5, 7, 4], [4, 1, 2, 3, 8, 5], [3, 4, 5, 2, 11, 6],
    [5, 2, 3, 4, 12, 7], [6, 3, 4, 5, 14, 9], [5, 4, 3, 7, 17, 8],
  ], ([a, b, c, d, x, y], band) => {
    const first = a * x + b * y;
    const second = c * x + d * y;
    const special = (a + c) * x + (b + d - 2) * y;
    return [
      `A shop sells candles and holders at fixed unit prices. A bundle of ${a} candles and ${b} holders costs $${first}. A bundle of ${c} candles and ${d} holders costs $${second}.`,
      [
        ['How many dollars more does one candle cost than one holder?', x - y, [x, y + x, y + x - 1]],
        [`What is the cost, in dollars, of ${b} candles and ${a} holders?`, b * x + a * y, [first, a * x + a * y, b * x + b * y]],
        [`How much would both bundles cost together, in dollars, if two holders were removed?`, special, [first + second, first + second - 2 * x, first + second - y]],
      ][band],
      `With candle price C and holder price H, the equations are ${a}C + ${b}H = ${first} and ${c}C + ${d}H = ${second}. Eliminating C gives H = ${y}. Substitution gives C = ${x}. ${[
        `Their difference is ${x} − ${y} = ${x - y} dollars.`,
        `The requested combination costs ${b}(${x}) + ${a}(${y}) = $${b * x + a * y}.`,
        `Taking two holders out of the combined order reduces the price by 2(${y}), giving $${special}.`,
      ][band]}`,
    ];
  }],
  ['elimination-targets', 'systems', [
    [3, 2, 7, 5, 6, -4], [4, 3, 9, 7, 5, 2], [5, 2, 8, 3, 4, -6],
    [5, 4, 7, 6, 8, -5], [7, 3, 11, 5, -4, 12], [8, 5, 14, 9, -3, 11],
  ], ([a, b, c, d, x, y], band) => {
    const u = a * x + b * y;
    const v = c * x + d * y;
    const target = 2 * u - v;
    const third = u + 2 * v;
    return [
      `The numbers x and y satisfy ${a}x + ${b}y = ${number(u)} and ${c}x + ${d}y = ${number(v)}.`,
      [
        [`What is the value of ${a + c}x + ${b + d}y?`, u + v, [v - u, u, v]],
        [`What is the value of ${number(2 * a - c)}x + ${number(2 * b - d)}y?`, target, [v - 2 * u, u - v, 2 * (u - v)]],
        [`For what value of k does ${a + 2 * c}x + ${b + 2 * d}y = 3k − ${a}?`, (third + a) / 3, [third / 3, (third - a) / 3, (2 * u + v + a) / 3]],
      ][band],
      [
        `Adding the two equations gives ${a + c}x + ${b + d}y = ${number(u)} + (${number(v)}) = ${number(u + v)}.`,
        `Double the first equation and subtract the second. The resulting right-hand side is 2(${number(u)}) − (${number(v)}) = ${number(target)}.`,
        `Double the second equation and add the first, giving ${a + 2 * c}x + ${b + 2 * d}y = ${number(third)}. Thus 3k = ${number(third + a)}, so k = ${number((third + a) / 3)}.`,
      ][band],
    ];
  }],
  ['parallel-family', 'systems', [
    [2, 3, 5, 3, 4], [3, 4, 7, 2, 6], [3, 5, 8, 4, 7],
    [5, 2, 9, 3, 8], [7, 3, 14, 2, 9], [4, 7, 11, 3, 5],
  ], ([a, b, c, k, offset], band) => {
    const constant = k * c;
    return [
      `The equations ${a}x − ${b}y = ${c} and ${k * a}x − py = q form a system in x and y.`,
      [
        [`If q = ${constant + offset}, for what value of p does the system have no solution?`, k * b, [b, k * a, k * b + offset]],
        [`If p = ${k * b}, for what value of q does the system have infinitely many solutions?`, constant, [c, k * b, constant + offset]],
        [`If q = ${constant + offset}, for what value of p does the system have a unique solution with x = 0?`, b * (constant + offset) / c, [k * b, b * (constant - offset) / c, c * (constant + offset) / b]],
      ][band],
      [
        `Multiply the first equation by ${k}. Matching its coefficients requires p = ${k * b}. The constants ${constant} and ${constant + offset} then differ, making the lines distinct and parallel.`,
        `With p = ${k * b}, the second equation’s left side is ${k} times the first. For the two equations to represent the same line, q must equal ${k}(${c}) = ${constant}.`,
        `At x = 0, the first equation gives y = −${number(c / b)}. The second therefore requires p = ${constant + offset} ÷ (${number(c / b)}) = ${number(b * (constant + offset) / c)}. This differs from ${k * b}, so the lines have distinct slopes and the solution is unique.`,
      ][band],
    ];
  }],
  ['production-mix', 'inequalities', [
    [36, 3, 8, 12, 17], [45, 4, 10, 15, 22], [42, 5, 12, 13, 21],
    [48, 7, 15, 15, 23], [52, 4, 11, 17, 25], [57, 6, 13, 18, 27],
  ], ([n, slow, fast, min, max], band) => {
    const gap = fast - slow;
    const minutes = slow * n + gap * max + gap - 1;
    const ordinary = n - max;
    const newMax = Math.floor((minutes - slow * n) / (gap + 1));
    return [
      `A workshop must make exactly ${n} units using either standard or custom parts. A standard unit takes ${slow} minutes and a custom unit takes ${fast} minutes. The workshop allows at most ${minutes} minutes and must make at least ${min} custom units.`,
      [
        ['What is the smallest possible number of standard units?', ordinary, [ordinary - 1, ordinary + 1, n - min]],
        ['What is the range, in minutes, from the smallest to the greatest feasible production time?', gap * (max - min), [gap * (max - min + 1), minutes - (slow * n + gap * min), fast * (max - min)]],
        [`If custom production instead takes ${fast + 1} minutes per unit, how many different numbers of custom units are feasible?`, newMax - min + 1, [newMax - min, max - min + 1, newMax]],
      ][band],
      `For c custom units, start with ${n} standard units and add the extra time per custom unit. ${[
        `The time is ${slow * n} + ${gap}c. The time limit gives c ≤ ${max} for whole-number counts, so at least ${n} − ${max} = ${ordinary} units must be standard.`,
        `The time is ${slow * n} + ${gap}c. The feasible endpoints are c = ${min} and c = ${max}. The difference in production time is ${gap}(${max} − ${min}) = ${gap * (max - min)} minutes.`,
        `The new time is ${slow * n} + ${gap + 1}c. The time limit gives c ≤ ${newMax} for whole-number counts. Include every value from ${min} through ${newMax}, for ${newMax - min + 1} choices.`,
      ][band]}`,
    ];
  }],
  ['offset-trends', 'linearFunctions', [
    [2013, 4, 5, 2, 16, 13], [2014, 5, 7, 3, 21, 17],
    [2011, 6, 8, 3, 19, 16], [2010, 7, 9, 5, 24, 25],
    [2012, 4, 11, 6, 27, 29], [2015, 5, 13, 8, 23, 26],
  ], ([year, shift, a, b, first, second], band) => {
    const gap = a - b;
    const target = (second + 2 * a - first) / gap;
    const value = second + b * target;
    return [
      `Two labs measure the length of a sample in millimeters. Lab A models it as ${first} + ${a}t, where t is the number of years after ${year}. Lab B models it as ${second} + ${b}u, where u is the number of years after ${year + shift}. Both models allow fractional years.`,
      [
        [`How many millimeters greater is Lab A’s estimate than Lab B’s in ${year + shift}?`, first + a * shift - second, [first - second, a * shift, first + gap * shift - second]],
        [`How many years before ${year + shift} did the models give equal estimates?`, (first + a * shift - second) / gap, [(first + a * shift - second) / a, (first + a * shift - second) / b, (first - second) / gap]],
        [`For how many millimeters would the two models’ predicted times differ by exactly ${shift + 2} years, with Lab A predicting the earlier time?`, value, [value - b * shift, value + b * shift, value + a * (shift + 2)]],
      ][band],
      [
        `In ${year + shift}, t = ${shift} and u = 0. The difference is ${first} + ${a}(${shift}) − ${second} = ${first + a * shift - second} millimeters.`,
        `Use u for both labs by substituting t = u + ${shift}. The difference between estimates is ${first + a * shift - second} + ${gap}u. Setting this to zero places the equal estimates ${number((first + a * shift - second) / gap)} years before ${year + shift}.`,
        `If Lab B reaches the length at year ${year + shift} + u, Lab A reaches it at year ${year} + u − 2. Then ${first} + ${a}(u − 2) = ${second} + ${b}u. This gives u = ${number(target)} and the length ${number(value)} millimeters.`,
      ][band],
    ];
  }],
  ['intercept-triangle', 'linearTwo', [
    [2, 3, 4, 1], [3, 5, 2, 2], [4, 7, 3, 2],
    [5, 3, 4, 3], [7, 4, 3, 4], [3, 8, 4, 3],
  ], ([a, b, scale, extra], band) => {
    const x = a * scale;
    const y = b * scale;
    const area = x * y / 2;
    const newArea = (x + a * extra) * (y + b * extra) / 2;
    const c = (b * extra) / a;
    const difference = y - c * x;
    return [
      `A line intersects the positive x- and y-axes and forms a triangle of area ${number(area)} with the axes. The slope of the line is −${number(b / a)}.`,
      [
        ['What is the x-coordinate of its x-intercept?', x, [y, 2 * x, x / 2]],
        [`A parallel line has an x-intercept ${a * extra} units farther from the origin. What area does the new line enclose with the axes?`, newArea, [area + a * extra * y / 2, area + x * b * extra / 2, area + a * extra * b * extra / 2]],
        [`The line intersects y = (${number(c)})x on the positive side of both axes. What is the x-coordinate of the intersection?`, x / (extra + 1), [x / extra, y / (extra + 1), difference / (extra + 1)]],
      ][band],
      `If r is the x-intercept, the y-intercept is (${number(b / a)})r, so the area is (${number(b / (2 * a))})r². Using the given area gives r = ${x} and y-intercept ${y}. ${[
        `The positive x-intercept is ${x}.`,
        `The new intercepts are ${x + a * extra} and ${y + b * extra}, since the slope stays fixed. Their product divided by 2 is ${number(newArea)}.`,
        `Set ${y} − (${number(b / a)})x = (${number(c)})x to get x = ${number(x / (extra + 1))}.`,
      ][band]}`,
    ];
  }],
  ['mixture-substitution', 'systems', [
    [15, 40, 12, 8, 4], [20, 45, 16, 9, 3], [18, 42, 15, 10, 5],
    [16, 41, 10, 15, 4], [24, 48, 17, 13, 5], [25, 45, 22, 18, 6],
  ], ([a, b, low, high, shift], band) => {
    const total = low + high;
    const solute = (a * low + b * high) / 100;
    const changed = solute + shift * (b - a) / 100;
    const third = b + 2 * (b - a);
    const swap = shift / 2;
    return [
      `A lab made ${total} liters of a solution by mixing ${a}% and ${b}% solutions. The mixture contains ${number(solute)} liters of the dissolved substance.`,
      [
        [`How many liters of the ${b}% solution were used?`, high, [low, high + low / 2, solute]],
        [`What percent would result if the mixture were made with ${shift} more liters of the ${b}% solution and ${shift} fewer liters of the ${a}% solution?`, changed / total * 100, [solute / total * 100, (2 * solute - changed) / total * 100, (solute + shift * b / 100) / total * 100]],
        [`The lab removes ${shift} liters of the ${b}% solution from the recipe. It replaces them with a blend of the ${a}% solution and a new ${third}% solution to keep the original concentration. How many liters of the new solution does it use?`, shift / 3, [swap, shift * 2 / 3, shift]],
      ][band],
      [
        `Replacing one liter of the ${a}% solution with one liter of the ${b}% solution adds ${number((b - a) / 100)} liter of dissolved substance. Starting with ${total} liters at ${a}% would give ${number(a * total / 100)} liters. The difference of ${number(solute - a * total / 100)} liters requires ${high} liters of the ${b}% solution.`,
        `The exchange adds ${shift} × (${b} − ${a})/100 = ${number(changed - solute)} liter of dissolved substance. Divide ${number(changed)} by the unchanged volume ${total}, then multiply by 100 to get ${number(changed / total * 100)}%.`,
        `The replacement blend must be ${b}% because it replaces the same volume at that concentration. If z liters are from the ${third}% solution, then ${a}(${shift} − z) + ${third}z = ${b}(${shift}). Solving gives z = ${number(shift / 3)} liters.`,
      ][band],
    ];
  }],
  ['staged-spending', 'linear', [
    [4, 5, 20, 48, 2], [5, 6, 18, 70, 3], [5, 7, 16, 65, 4],
    [6, 8, 25, 84, 3], [7, 9, 32, 100, 5], [8, 10, 24, 114, 7],
  ], ([a, b, fee, k, gift], band) => {
    const opening = fee + a * k;
    const middle = (a - 1) * k;
    const remaining = middle * (b - 1) / b;
    const newSpend = (middle + gift) / b;
    return [
      `An organization paid a fixed fee of $${fee} from its opening balance. It then spent 1/${a} of the amount left, followed by 1/${b} of what remained after that purchase. Its final balance was $${number(remaining)}.`,
      [
        ['What was the opening balance, in dollars?', opening, [opening - fee, remaining + fee, fee + middle]],
        ['How many dollars did it spend on the fee and the two purchases together?', opening - remaining, [opening - remaining - fee, opening - middle, opening - remaining + fee]],
        [`If a gift of $${gift} had been added immediately before the second purchase, what fraction of the opening balance would the second purchase have cost?`, newSpend / opening, [newSpend / (opening + gift), middle / (b * opening), (middle + gift) / opening]],
      ][band],
      `Undo the second purchase by dividing ${number(remaining)} by (${b - 1}/${b}), giving $${middle}. Undo the first by dividing by (${a - 1}/${a}), then add the fee. The opening balance is $${opening}. ${[
        '',
        `Subtract the final balance to find total spending of $${number(opening - remaining)}.`,
        `With the gift, the second purchase would cost (${middle} + ${gift})/${b} dollars. Its fraction of the opening balance is ${number(newSpend / opening)}.`,
      ][band]}`.trim(),
    ];
  }],
  ['weighted-stage-lengths', 'linear', [
    [2, 3, 7, 12], [3, 5, 9, 15], [4, 3, 11, 12],
    [5, 4, 12, 17], [5, 6, 16, 18], [7, 5, 15, 21],
  ], ([a, b, delta, start], band) => {
    const second = a * start - delta;
    const third = second + start;
    const total = start + second + b * third;
    return [
      `A field team works one first shift, one second shift and ${b} identical overnight shifts. The second shift is ${delta} minutes shorter than ${a} times the first shift. Each overnight shift is as long as the first two shifts combined. The total work time is ${total} minutes.`,
      [
        ['How many minutes long is the first shift?', start, [second, third, start + delta]],
        ['How much longer, in minutes, is one overnight shift than the first shift?', third - start, [third, third - second, third - delta]],
        [`If one overnight shift were replaced with two shifts of the same length as the second shift, by how many minutes would total work time increase?`, 2 * second - third, [second, second - delta, 2 * second - start]],
      ][band],
      `For first-shift length t, the second lasts ${a}t − ${delta} and each overnight shift lasts (${a} + 1)t − ${delta}. Hence ${b + 1}((${a} + 1)t − ${delta}) = ${total}, giving t = ${start}, a second shift of ${second} minutes and an overnight shift of ${third} minutes. ${[
        '',
        `One overnight shift is ${third} − ${start} = ${third - start} minutes longer than the first.`,
        `The replacement adds 2(${second}) − ${third} = ${2 * second - third} minutes.`,
      ][band]}`.trim(),
    ];
  }],
];

const advanced = [
  ['quadratic-increments', 'nonlinearFn', [
    [2, 3, -4, 2, 4], [3, 2, 1, 3, 5], [2, -5, 6, 4, 7],
    [4, 1, -3, 3, 8], [3, -5, 2, 2, 7], [5, -4, 7, 3, 8],
  ], ([a, b, c, h, x], band) => {
    const f = t => a * t ** 2 + b * t + c;
    const diff = f(h) - f(0);
    const next = f(2 * h) - f(h);
    const increase = f(x + h) - f(x);
    const vertex = -b / (2 * a);
    return [
      `A quadratic function f satisfies f(0) = ${number(c)}, f(${h}) = ${number(f(h))}, and f(${2 * h}) = ${number(f(2 * h))}.`,
      [
        [`What is the coefficient of x² in f(x)?`, a, [next - diff, (next - diff) / h ** 2, diff / h]],
        [`What is f(${x + h}) − f(${x})?`, increase, [next, diff + (next - diff) * x, increase - c]],
        ['What is the minimum value of f(x) over all real x?', f(vertex), [vertex, c, c - b ** 2 / a]],
      ][band],
      `The second difference over steps of ${h} is ${next} − (${number(diff)}) = ${next - diff}. For ax² + bx + c, that difference equals 2a(${h})², giving a = ${a}. ${[
        '',
        `Then f(${h}) − f(0) = ${a}(${h})² + ${h}b gives b = ${number(b)}. Substitute into f(${x + h}) − f(${x}) to get ${increase}.`,
        `Using f(${h}) − f(0) gives b = ${number(b)}. The vertex occurs at x = −b/(2a) = ${number(vertex)}, where f(x) = ${number(f(vertex))}.`,
      ][band]}`.trim(),
    ];
  }],
  ['line-parabola-tangency', 'nonlinearEq', [
    [2, 3, 4, 7], [3, 2, 5, 4], [4, 1, 3, 9],
    [2, 5, 7, 3], [3, 4, 6, 2], [4, 3, 5, 6],
  ], ([a, h, d, k], band) => {
    const b = 2 * a * d;
    const f = x => a * (x - h) ** 2 + k;
    const tangentX = h + d;
    const intercept = f(tangentX) - b * tangentX;
    const rise = a * (d - 1) ** 2;
    return [
      `In the xy-plane, the line y = ${b}x + c meets the parabola y = ${a}(x − ${h})² + ${k}.`,
      [
        ['If there is exactly one intersection, what is its x-coordinate?', tangentX, [h, d, h + 2 * d]],
        ['For what value of c is there exactly one intersection?', intercept, [intercept + k, f(tangentX), k - b * h]],
        [`If c is ${rise} greater than its value at tangency, what is the greater x-coordinate of the two intersections?`, tangentX + d - 1, [tangentX, tangentX - d + 1, tangentX + rise]],
      ][band],
      `Subtract ${b}x from the parabola and complete the square to write the intersection condition as ${a}(x − ${tangentX})² + (${number(intercept)}) = c. ${[
        `The unique intersection occurs where the squared term vanishes, at x = ${tangentX}.`,
        `For exactly one solution the squared term must equal zero, so c = ${number(intercept)}.`,
        `The stated change gives ${a}(x − ${tangentX})² = ${rise}. The greater solution is ${tangentX} + ${d - 1} = ${tangentX + d - 1}.`,
      ][band]}`,
    ];
  }],
  ['mapped-quadratic-roots', 'nonlinearFn', [
    [2, 10, 3, 1, 2], [4, 14, 4, 2, 3], [1, 13, 3, 4, 2],
    [3, 15, 4, 1, 3], [3, 19, 4, 3, 2], [5, 17, 3, 2, 3],
  ], ([r, s, m, t, a], band) => {
    const left = (r - t) / m;
    const right = (s - t) / m;
    const height = a * (s - r) ** 2 / 4;
    const newRight = (s + (s - r) / 2 - t) / m;
    return [
      `The function f is defined by f(x) = ${a}(x − ${r})(x − ${s}). Let g(x) = f(${m}x + ${t}).`,
      [
        ['What is the distance between the two x-intercepts of g?', right - left, [s - r, right, (s - r) * m]],
        ['At what value of x does g attain its minimum?', (left + right) / 2, [(r + s) / 2, (left + right), (r + s + t) / (2 * m)]],
        [`For h(x) = g(x) − ${3 * height}, what is the greater zero of h?`, newRight, [right, newRight - 2 * (s - r) / m, (2 * s - r - t) / m]],
      ][band],
      [
        `Setting ${m}x + ${t} equal to each root of f gives the roots ${number(left)} and ${number(right)} of g. Their distance is (${s} − ${r})/${m} = ${number(right - left)}.`,
        `The zeros of g are ${number(left)} and ${number(right)}. Its leading coefficient is positive, so it attains its minimum midway between the zeros, at x = ${number((left + right) / 2)}.`,
        `The vertex of f is at input ${(r + s) / 2}, where f = −${height}. To obtain f = ${3 * height}, the square of the distance from the vertex must be four times its value at a zero. The greater input is therefore ${s + (s - r) / 2}. Solving ${m}x + ${t} = ${s + (s - r) / 2} gives x = ${number(newRight)}.`,
      ][band],
    ];
  }],
  ['radical-domain', 'nonlinearEq', [
    [5, 2, 3, 2], [6, 2, 4, 3], [7, 3, 5, 2],
    [9, 4, 6, 3], [8, 3, 7, 1], [10, 4, 8, 2],
  ], ([p, n, shift, step], band) => {
    const a = p - n;
    const c = p * n - a * shift;
    const root = p + shift;
    const discard = shift - n;
    const newC = p * n + step * (p + n + step) - a * shift;
    return [
      `Consider the equation √(${a}x ${signed(c)}) = x − ${shift}.`,
      [
        ['What is its real solution?', root, [discard, p, root + n]],
        [`If x = t + ${step}, what is the real solution of the resulting equation in t?`, root - step, [discard - step, root, root + step]],
        [`The equation √(${a}x + k) = x − ${shift} has a solution ${step} greater than the solution of the given equation. What is k?`, newC, [c + step, newC + a * step, newC - a * step]],
      ][band],
      `Set u = x − ${shift}, which must be nonnegative. Squaring gives u² − ${a}u − ${p * n} = 0, or (u − ${p})(u + ${n}) = 0. The valid root yields x = ${root}. ${[
        '',
        `Since x = t + ${step}, the new variable equals ${root} − ${step} = ${root - step}.`,
        `Substitute x = ${root + step} into the squared new equation to get k = (${root + step} − ${shift})² − ${a}(${root + step}) = ${newC}. The right side before squaring is positive, so this value works.`,
      ][band]}`.trim(),
    ];
  }],
  ['cancelled-domain', 'nonlinearEq', [
    [4, 5, 3, 2], [6, 8, 4, 3], [5, 7, 3, 3],
    [7, 12, 4, 2], [8, 11, 3, 4], [9, 13, 5, 2],
  ], ([h, r, k, a], band) => {
    const root = r - k;
    const coefficient = a * h + r;
    const shift = h - root;
    return [
      `The function f is defined by f(x) = ((x − ${h})(x − ${r})) / (x − ${h}) wherever the denominator is nonzero.`,
      [
        [`What is the solution to f(x) = −${k}?`, root, [h, r, r + k]],
        [`If g(x) = f(x + ${r - h}), which input must be excluded from the domain of the simplified linear formula for g?`, 2 * h - r, [h, r - h, r]],
        [`For what value of p does f(x) = p − ${a - 1}x have no real solution?`, a * h - r, [coefficient, -r, a * r - h]],
      ][band],
      `After canceling x − ${h}, f(x) equals x − ${r} for x ≠ ${h}. ${[
        `The linear equation x − ${r} = −${k} gives x = ${root}, an allowed input.`,
        `The excluded input of g satisfies x + ${r - h} = ${h}, giving x = ${number(2 * h - r)}.`,
        `The simplified equation has the sole candidate x = (p + ${r})/${a}. To exclude it, set it to ${h}, which requires p = ${a}(${h}) − ${r} = ${number(a * h - r)}.`,
      ][band]}`,
    ];
  }],
  ['factor-remainder', 'equivalent', [
    [2, 3, 5, 2], [3, 4, 2, 3], [4, 2, 7, 3],
    [5, 3, 4, 2], [4, 7, 3, 2], [6, 5, 4, 3],
  ], ([r, t, d, a], band) => {
    const p = a * r - d;
    const f = x => (x - r) * (a * x ** 2 + p * x + t) + 2 * t;
    const coefficient = p - a * r;
    const rem = f(r + d);
    const q = (f(r + d) - f(r)) / d;
    return [
      `The polynomial P is defined by P(x) = (x − ${r})(${a}x² + kx + ${t}) + ${2 * t}. The coefficient of x² in its expanded form is −${d}.`,
      [
        ['What is k?', p, [a * r + d, -d, a * r]],
        [`What is the remainder when P(x) is divided by x − ${r + d}?`, rem, [f(r), rem - 2 * t, f(d)]],
        [`What is the coefficient of x in P(x) plus the average rate of change of P from x = ${r} to x = ${r + d}?`, t - r * p + q, [t - r * p + q * d, t + q, coefficient + q]],
      ][band],
      `The x² terms give k − ${a * r} = −${d}, so k = ${p}. ${[
        '',
        `The remainder at x − ${r + d} is the value P(${r + d}), which is ${rem}.`,
        `The x coefficient is ${t} − ${r}(${p}) = ${number(t - r * p)}. The average rate of change is [P(${r + d}) − P(${r})]/${d} = ${q}. Add the two values to get ${t - r * p + q}.`,
      ][band]}`.trim(),
    ];
  }],
  ['shifted-cubic-coefficients', 'equivalent', [
    [1, 3, 5, 2, 4], [2, 5, 7, 3, 2], [1, 4, 8, 2, 3],
    [2, 6, 9, 3, 4], [3, 7, 10, 4, 2], [2, 7, 11, 3, 3],
  ], ([r, s, t, a, h], band) => {
    const roots = [r + h, s + h, t + h];
    const [u, v, w] = roots;
    const c2 = -a * (u + v + w);
    const c1 = a * (u * v + u * w + v * w);
    const c0 = -a * u * v * w;
    return [
      `Let f(x) = ${a}(x − ${r})(x − ${s})(x − ${t}), and let g(x) = f(x − ${h}).`,
      [
        ['What is the coefficient of x² in the expanded form of g(x)?', c2, [-c2, -a * (r + s + t), -(u + v + w)]],
        ['What is the coefficient of x in the expanded form of g(x)?', c1, [c1 / a, a * (r * s + r * t + s * t), -c1]],
        ['What is the constant term of g(x) plus its x² coefficient?', c0 + c2, [c0 - c2, c0 + c1, (c0 + c2) / a]],
      ][band],
      `Substitution gives g(x) = ${a}(x − ${u})(x − ${v})(x − ${w}). ${[
        `The x² terms each use one negative constant, yielding −${a}(${u} + ${v} + ${w}) = ${number(c2)}.`,
        `The x terms use two negative constants. Their sum is ${a}(${u * v} + ${u * w} + ${v * w}) = ${c1}.`,
        `The constant is −${a}(${u})(${v})(${w}) = ${number(c0)}. The x² coefficient is −${a}(${u} + ${v} + ${w}) = ${number(c2)}, giving ${number(c0 + c2)} in all.`,
      ][band]}`,
    ];
  }],
  ['reciprocal-roots', 'nonlinearEq', [
    [2, 5, 3], [3, 7, 2], [2, 9, 4], [4, 11, 5], [3, 8, 4], [4, 9, 7],
  ], ([r, s, a], band) => {
    const sum = r + s;
    const product = r * s;
    const inverseSum = sum / product;
    const squared = inverseSum ** 2 - 2 / product;
    return [
      `The equation ${a}x² − ${a * sum}x + ${a * product} = 0 has solutions r and s.`,
      [
        ['What is 1/r + 1/s?', inverseSum, [1 / sum, sum, 1 / product]],
        ['What is 1/r² + 1/s²?', squared, [inverseSum ** 2, 1 / (sum ** 2 - 2 * product), squared + 1 / product]],
        ['The numbers 1/r and 1/s are roots of mx² + nx + 1 = 0. What is m + n?', product - sum, [sum - product, product + sum, a * (product - sum)]],
      ][band],
      `Factoring the quadratic gives r + s = ${sum} and rs = ${product}. ${[
        `The reciprocal sum is (r + s)/(rs) = ${number(inverseSum)}.`,
        `Square the reciprocal sum ${number(inverseSum)} and subtract twice the reciprocal product 1/${product}. This gives ${number(squared)}.`,
        `The reciprocal roots have sum ${number(inverseSum)} and product 1/${product}. The constant term 1 gives m = ${product} from the product, and −n/m = ${number(inverseSum)} gives n = ${number(-sum)}. Their sum is ${product - sum}.`,
      ][band]}`,
    ];
  }],
  ['root-separation', 'nonlinearEq', [
    [2, 7, 3, 2], [3, 8, 4, 3], [2, 11, 5, 3], [4, 9, 6, 4],
    [3, 13, 7, 2], [5, 12, 5, 3],
  ], ([a, h, radius, step], band) => {
    const coefficient = a * (h ** 2 - radius ** 2);
    const newConstant = a * (h ** 2 - (radius + step) ** 2);
    return [
      `The equation ${a}x² − ${2 * a * h}x + c = 0 has two real solutions that differ by ${2 * radius}.`,
      [
        ['What is the greater solution?', h + radius, [h, radius, h + 2 * radius]],
        ['What is the value of c?', coefficient, [coefficient / a, a * h ** 2, a * (h ** 2 + radius ** 2)]],
        [`By how much must c decrease for the two real solutions to differ by ${2 * (radius + step)}?`, coefficient - newConstant, [a * step ** 2, step * a, newConstant]],
      ][band],
      `Completing the square gives ${a}(x − ${h})² = ${a * h ** 2} − c. Thus the original roots lie ${radius} units on either side of ${h}. ${[
        `The greater is ${h} + ${radius} = ${h + radius}.`,
        `Substitute (x − ${h})² = ${radius ** 2} to get c = ${a * h ** 2} − ${a}(${radius ** 2}) = ${coefficient}.`,
        `Increasing that distance from ${radius} to ${radius + step} increases the squared term by ${(radius + step) ** 2 - radius ** 2}. Therefore c decreases by ${a} times this change, or ${coefficient - newConstant}.`,
      ][band]}`,
    ];
  }],
  ['power-of-a-power', 'equivalent', [
    [2, 8, 3, 2], [3, 10, 2, 3], [2, 9, 5, 3], [3, 11, 4, 2],
    [2, 14, 5, 4], [3, 12, 3, 5],
  ], ([b, p, q, r], band) => {
    const e = 3 * p / 2 - q / 4 - r;
    const coefficient = b ** 2;
    return [
      `For x > 0, let E(x) = ((${b ** 4}x^${p})^(3/2)) / ((${b ** 16}x^${q})^(1/4) · x^${r}).`,
      [
        ['If E(x) = cx^k, what is k?', e, [e + 2 * r, e - q / 2, e + q / 4]],
        ['If E(x) = cx^k, what is c + k?', coefficient + e, [b + e, coefficient - e, e]],
        [`If E(x) = (${coefficient}x^m)^2 / ${coefficient}, what is m?`, e / 2, [e, 2 * e, (e - coefficient) / 2]],
      ][band],
      `The numerator contributes ${b}⁶ and exponent 3(${p})/2. The denominator contributes ${b}⁴ and exponent ${q}/4 + ${r}. Therefore E(x) = ${coefficient}x^(${number(e)}).${[
        '',
        ` The requested sum is ${coefficient} + ${number(e)} = ${number(coefficient + e)}.`,
        ` The rewritten expression has coefficient ${coefficient} and exponent 2m. Thus m = ${number(e)} ÷ 2 = ${number(e / 2)}.`,
      ][band]}`,
    ];
  }],
  ['nested-radical-powers', 'equivalent', [
    [2, 3, 5], [3, 2, 7], [2, 5, 8], [3, 4, 5], [2, 7, 9], [3, 4, 7],
  ], ([b, m, n], band) => {
    const c = b ** 2;
    const e = m / 4 + n / 2;
    const k = 4 * e;
    return [
      `For x > 0, let F(x) = √(${b ** 4}x^${n}√(x^${m})).`,
      [
        ['Which expression equals F(x)?', `${c}x^(${number(e)})`, [`${c}x^(${number(n / 2 + m / 2)})`, `${b}x^(${number(e)})`, `${c}x^(${number((m + n) / 4)})`]],
        ['If F(x)^4 = A · x^k, what is k?', k, [k + n, 2 * k, m + n]],
        [`What is x when F(x) = ${b ** (k + 2)}?`, b ** 4, [b ** 2, b ** 3, b ** 5]],
      ][band],
      `The inner square root gives x^(${m}/2). The outer square root contributes coefficient ${c} and exponent (${n} + ${m}/2)/2 = ${number(e)}. ${[
        `So F(x) = ${c}x^(${number(e)}).`,
        `Raising to the fourth power multiplies the exponent by 4, giving k = ${k}.`,
        `Divide by ${c} to get x^(${number(e)}) = ${b}^${k}. Since ${k} = 4(${number(e)}), the positive solution is x = ${b}⁴ = ${b ** 4}.`,
      ][band]}`,
    ];
  }],
  ['exponential-time-base', 'nonlinearFn', [
    [2, 3, 4, 7, 2], [3, 2, 5, 8, 2], [2, 4, 6, 9, 3],
    [3, 3, 4, 5, 2], [2, 5, 7, 11, 3], [3, 4, 5, 7, 2],
  ], ([b, block, lead, a, n], band) => {
    const earliest = a * b ** n;
    const elapsed = block * (n + 1);
    return [
      `An exponentially growing quantity is ${a} units at t = ${lead} hours and ${a * b} units at t = ${lead + block} hours.`,
      [
        [`What is its value at t = ${lead + block * n}?`, earliest, [a * b * n, earliest * b, earliest / b]],
        [`If minutes m are measured from t = 0, which function gives the quantity at time m?`, `${a} · ${b}^((m − ${60 * lead})/${60 * block})`, [`${a} · ${b}^(m/${60 * block})`, `${a} · ${b}^((m − ${lead})/${60 * block})`, `${a * b} · ${b}^((m − ${60 * lead})/${60 * block})`]],
        [`At what value of t, in hours, is the quantity ${a * b ** (n + 1) - a * b ** n} units greater than it was ${block} hours earlier?`, lead + elapsed, [lead + elapsed - block, elapsed, lead + elapsed + block]],
      ][band],
      `Each ${block}-hour interval multiplies the quantity by ${b}. ${[
        `The requested time is ${n} intervals after t = ${lead}, giving ${a}(${b}^${n}) = ${earliest}.`,
        `In minutes, the ${a}-unit reading occurs at ${60 * lead}, and each interval lasts ${60 * block} minutes. The exponent counts the number of these intervals from the ${a}-unit reading.`,
        `The requested increase equals (${b} − 1) × ${earliest}, so the earlier value is ${earliest}. The later value occurs one interval after that, or ${n + 1} intervals after t = ${lead}. This gives t = ${lead + elapsed}.`,
      ][band]}`,
    ];
  }],
  ['exponential-baseline', 'nonlinearFn', [
    [2, 3, 8, 2], [3, 2, 9, 4], [2, 5, 14, 3], [4, 3, 16, 2], [3, 4, 20, 5], [2, 7, 22, 4],
  ], ([b, a, base, dt], band) => {
    const t0 = base + a;
    const t1 = base + a * b;
    const t2 = base + a * b ** 2;
    const t4 = base + a * b ** 4;
    return [
      `A sensor’s reading follows S(t) = L + A · B^(t/${dt}), where A is positive and B is greater than 1. Its readings at t = 0, ${dt}, and ${2 * dt} are ${t0}, ${t1}, and ${t2}, respectively.`,
      [
        ['What is B?', b, [t2 / t1, t1 - t0 + 1, b ** 2]],
        ['What is L?', base, [a, t0, t0 - (t1 - t0)]],
        [`The reading eventually reaches ${t4}. How many time units earlier was the reading ${t2 - t0} units greater than its initial value?`, 2 * dt, [dt, 4 * dt, 2]],
      ][band],
      `Subtract consecutive readings. The increases are ${t1 - t0} and ${t2 - t1}. Their ratio gives B = ${b}, and A(B − 1) = ${t1 - t0} gives A = ${a}. ${[
        '',
        `Since S(0) = L + A = ${t0}, L = ${base}.`,
        `The reading ${t2} occurs at t = ${2 * dt}. The other reading equals ${base} + ${a}(${b}⁴), occurring at t = ${4 * dt}. Subtract to get ${2 * dt} time units.`,
      ][band]}`.trim(),
    ];
  }],
  ['exponential-crossing', 'nonlinearEq', [
    [2, 3, 2, 5], [3, 2, 3, 4], [2, 5, 3, 7], [3, 4, 2, 5], [2, 4, 3, 6], [3, 3, 2, 4],
  ], ([b, n, power, a], band) => {
    const start = a * b ** ((power - 1) * n);
    const extra = b ** (power - 1);
    const earlier = n - 1;
    const compare = b ** (power - 1);
    return [
      `Two populations are modeled by P(t) = ${start} · ${b}^t and Q(t) = ${a} · ${b ** power}^t for real t ≥ 0.`,
      [
        ['At what value of t are their sizes equal?', n, [n - 1, power * n, n / power]],
        [`At what value of t is Q(t) exactly ${extra} times P(t)?`, n + 1, [n, n - 1, n + extra]],
        [`At the time when Q(t) is 1/${compare} as large as P(t), how many times its initial size is P(t)?`, b ** earlier, [b ** n, b ** (power * earlier), b ** (earlier + 2)]],
      ][band],
      `The ratio Q(t)/P(t) is ${b}^((${power} − 1)(t − ${n})). ${[
        `It equals 1 when the exponent is zero, so t = ${n}.`,
        `To get ratio ${extra}, match the exponent to ${power - 1}. This gives t = ${n + 1}.`,
        `The ratio equals 1/${compare} at exponent −${power - 1}, hence t = ${earlier}. At this time P has grown by factor ${b}^${earlier} = ${b ** earlier}.`,
      ][band]}`,
    ];
  }],
  ['sums-and-squares', 'nonlinearEq', [
    [3, 8, 2], [4, 11, 3], [5, 12, 4], [3, 13, 5], [4, 15, 3], [6, 13, 2],
  ], ([x, y, k], band) => {
    const sum = x + y;
    const squares = x ** 2 + y ** 2;
    const product = x * y;
    const cross = (x + k) * (y + k);
    const cubes = x ** 3 + y ** 3;
    return [
      `Positive numbers x and y satisfy x + y = ${sum} and x² + y² = ${squares}.`,
      [
        ['What is xy?', product, [2 * product, squares - sum, sum ** 2]],
        [`What is (x + ${k})(y + ${k})?`, cross, [product + k ** 2, product + k * sum, cross + k * sum]],
        ['What is x³ + y³?', cubes, [sum ** 3, sum * (squares - 2 * product), sum * squares]],
      ][band],
      `Use (x + y)² = x² + 2xy + y² to obtain xy = (${sum}² − ${squares})/2 = ${product}. ${[
        '',
        `Expanding gives xy + ${k}(x + y) + ${k}² = ${cross}.`,
        `Factor x³ + y³ as (x + y)(x² − xy + y²), giving ${sum}(${squares} − ${product}) = ${cubes}.`,
      ][band]}`.trim(),
    ];
  }],
  ['integer-revenue-constraint', 'nonlinearFn', [
    [28, 4, 18, 4], [32, 5, 20, 3], [33, 4, 18, 3],
    [36, 5, 21, 4], [39, 6, 22, 4], [42, 7, 25, 5],
  ], ([base, rate, cap, fee], band) => {
    const revenue = x => x * rate * (base - x);
    const vertex = base / 2;
    const max = Math.floor(vertex);
    const target = revenue(max - fee);
    const maxX = max - fee;
    const under = max - fee - 1;
    return [
      `A venue can sell x group reservations, where x is a nonnegative integer. At that sales volume each reservation yields ${rate}( ${base} − x) dollars, and the venue can sell at most ${cap} reservations.`,
      [
        ['What is the maximum total revenue, in dollars?', revenue(max), [revenue(max - 1), revenue(cap), rate * (base - max)]],
        [`What is the least number of reservations needed to reach total revenue of $${target}?`, maxX, [under, maxX + 1, base - maxX]],
        [`If an additional restriction limits the venue to at most ${under} reservations, by how many dollars does its maximum total revenue fall?`, revenue(max) - revenue(under), [revenue(max), revenue(under), rate * (max - under)]],
      ][band],
      `The total is R(x) = ${rate}x(${base} − x). It is a downward-opening parabola with vertex at x = ${number(vertex)}. ${[
        `That sales volume is allowed and gives R(${max}) = $${revenue(max)}.`,
        `The total increases through the least sales volume at the vertex. The given total occurs at x = ${maxX}, on the increasing side, so all smaller volumes fall short.`,
        `The old maximum is R(${max}) = $${revenue(max)}. The increasing side of the parabola ends earlier under the restriction, giving new maximum R(${under}) = $${revenue(under)}. The decrease is $${revenue(max) - revenue(under)}.`,
      ][band]}`,
    ];
  }],
  ['paired-rational-terms', 'equivalent', [
    [3, 10, 2], [4, 13, 3], [5, 17, 4], [6, 16, 3], [7, 20, 2], [8, 22, 5],
  ], ([h, x, a], band) => {
    const denom = x ** 2 - h ** 2;
    const first = a / (x - h);
    const second = a / (x + h);
    const diff = first - second;
    const total = first + second;
    const reduction = a / h;
    return [
      `For x > ${h}, define P(x) = ${a}/(x − ${h}) and Q(x) = ${a}/(x + ${h}).`,
      [
        ['Which expression equals P(x) − Q(x)?', `${2 * a * h}/(x² − ${h ** 2})`, [`${2 * a}x/(x² − ${h ** 2})`, `${a}/${2*h}`, `${2 * a * h}/(x² + ${h ** 2})`]],
        [`What is (P(${x}) + Q(${x}))/(P(${x}) − Q(${x}))?`, x / h, [h / x, (x + h) / (x - h), total]],
        [`At x = ${x}, what is (P(x) − Q(x))/(P(x)Q(x))?`, 2 / reduction, [reduction, diff, 2 * h / (a * a)]],
      ][band],
      `The common denominator is x² − ${h ** 2}. Subtracting numerators gives ${2 * a * h}, and adding gives ${2 * a}x. ${[
        `The difference is ${2 * a * h}/(x² − ${h ** 2}).`,
        `Their ratio simplifies to x/${h}. At x = ${x}, this is ${number(x / h)}.`,
        `The product P(x)Q(x) is ${a ** 2}/(x² − ${h ** 2}). Dividing the difference by the product cancels the common denominator to give ${2 * a * h}/${a ** 2} = ${number(2 / reduction)}.`,
      ][band]}`,
    ];
  }],
];

// For contextual items each row describes a model, the target and a check.
const applied = [
 ['rates','combined-pumps',n=>{
   const a=n+2,b=n+3,t=a*b;
   return [`One pump fills a tank in ${a} hours and another in ${b} hours. Both run for 1 hour from empty. Then only the faster pump runs until the tank is full. If that last interval is k hours, what is ${b}k?`,t-a-b,`One hour fills 1/${a} + 1/${b}. Divide the remaining fraction by 1/${a}, then multiply by ${b} to get ${t} − ${a} − ${b}.`];
 }],
 ['rates','round-trip',n=>{
   const v=3*n;
   return [`A cyclist rides equal distances uphill at ${v} km/h and downhill at ${2*v} km/h. A rest adds 20% to the riding time. What is the overall average speed in meters per minute, rounded to the nearest integer?`,Math.round(1000*n/18),`Use ${2*v} km each way. Riding takes 3 hours, so total time is 216 minutes. Divide ${4*v*1000} meters by 216 and round.`];
 }],
 ['percentages','reverse-base',n=>{
   const a=n*5;
   return [`A fund gained ${a}% in a year, then lost ${a}% of the new balance. With no deposits or withdrawals, it ended $${a*a*2} below its opening balance. What was the balance in dollars immediately after the gain?`,20000+200*a,`The net loss fraction is (${a}/100)². Divide ${a*a*2} by this fraction to find the opening balance of 20,000. Multiply by ${1+a/100}.`];
 }],
 ['percentages','weighted-discount',n=>{
   const k=n+1;
   if(n>=6) return [`A dealer sold a shipment for $${690*k}, earning an overall profit of 15% of cost. One part of the shipment sold for $${170*k}, a loss of 15% of that part’s cost. What was the dollar profit on the rest of the shipment?`,120*k,`The total cost was ${690*k}/1.15 = ${600*k}. The first part cost ${170*k}/0.85 = ${200*k}. Subtract the remaining cost of ${400*k} from the remaining revenue of ${520*k}.`];
   return [`A dealer paid $${k*600} for a shipment. Items comprising one third of its cost sold at a 15% loss. The remainder sold at a uniform markup on cost. The overall profit was $${k*90}. What was the dollar profit on the remaining items?`,120*k,`The loss was 0.15 × ${200*k} = ${30*k}. Profit on the remaining items must cover the loss and the net profit of ${90*k}.`];
 }],
 ['distributions','overlapping-means',n=>{
   const a=15+n;
   if(n>=6) return [`Before a correction, a list of 15 readings had mean ${a+2}. Only the eighth reading was changed, increasing it by 6. After the correction, the first 8 readings had mean ${a+1} and the last 8 had mean ${a+5.5}. What was the original eighth reading?`,a+10,`The corrected total is 15(${a+2}) + 6. Subtract that from 8(${a+1}) + 8(${a+5.5}) to isolate the corrected reading counted twice. Subtract 6 again to recover the original.`];
   return [`The first 8 entries in a list of 15 numbers have mean ${a}. The last 8 have mean ${a+5}. The mean of all 15 is ${a+2}. What is the eighth entry?`,a+10,`The eighth entry is included twice. Subtract 15(${a+2}) from 8(${a}) + 8(${a+5}).`];
 }],
 ['distributions','median-bound',n=>{
   const a=n+6;
   return [`Seven distinct positive integers have median ${a} and mean ${a+3}. What is the greatest possible value of the largest integer?`,4*a+12,`Minimize the first six numbers using 1, 2, 3, ${a}, ${a+1}, and ${a+2}. Subtract their sum from ${7*(a+3)}.`];
 }],
 ['models','residual-shift',n=>{
   const b=3*n+1;
   return [`The model ŷ = ${n}x + ${b} has residual (observed minus predicted) of −3 at one observation. Replacing it with ŷ = ${n-1}x + ${b+4} gives residual 5 at that same observation. What is the observed y-value?`,12*n+b-3,`The first prediction exceeds the second by 8. Their difference is x − 4, so x = 12. Subtract 3 from the first prediction.`];
 }],
 ['models','rescale-model',n=>{
   const a=20+n;
   if(n>=4) return [`Water drains from a tank at a constant rate. A sensor that reports 10% more than the actual volume reads ${11*a} liters after 10 minutes and ${11*a-33} liters after 25 minutes. The actual volume after h hours is p + qh liters. What is p + q?`,a*10-100,`Divide both readings by 1.10. The tank held ${10*a} liters at minute 10 and lost 30 liters in the next 15 minutes. At h = 1, another 50 minutes have elapsed since the first reading, so subtract 100 liters from ${10*a}.`];
   return [`A linear model predicts ${a*10} liters of water remaining after 10 minutes and ${a*10-30} after 25 minutes. If h is elapsed time in hours, the same model is L = p + qh. What is p + q?`,a*10-100,`p + q is the predicted value after 60 minutes. The loss rate is 30/15 = 2 liters per minute. Subtract 100 from the reading at minute 10.`];
 }],
 ['probability','conditional-union',n=>{
   const a=n+4;
   if(n>=6) return [`At a club, 20% of members neither swim nor cycle. The swimming and cycling rosters have a combined ${13*a-2*n} entries, counting members of both groups twice. Exactly ${5*a-2*n} members appear on both rosters. Half of all club members cycle. If a cyclist is selected at random, what is the probability that this member does not swim?`,2*n/(5*a),`Remove one duplicate per shared member to get ${8*a} members in the union. This is 80% of ${10*a}, so ${5*a} cycle. Of these, ${5*a-2*n} also swim, leaving ${2*n} who do not. Divide by ${5*a}.`];
   return [`In a club of ${10*a}, ${8*a-2*n} people swim, ${5*a} cycle, and ${2*a} do neither. If one person is selected at random from those who cycle, what is the probability that the person does not swim?`,2*n/(5*a),`There are ${8*a} in the union. Removing ${8*a-2*n} swimmers leaves ${2*n} cyclists who do not swim. Divide by ${5*a} cyclists.`];
 }],
 ['inference','survey-endpoints',n=>{
   const a=42+n;
   if(n>=4) return [`In a random sample of 800 residents, ${800-8*a} opposed a proposal and the rest favored it. An interval for the number in favor in the population of ${n*2000} residents is centered on the sample-based estimate and has a lower endpoint of ${(a-4)*n*20}. What is its upper endpoint?`,(a+4)*n*20,`The fraction in favor is ${8*a}/800, so the center is ${a*n*20}. The distance from the lower endpoint to the center is ${4*n*20}. Add the same distance to the center.`];
   return [`In a random sample of 800 residents, ${8*a} favored a proposal. The margin of error is 4 percentage points. For a population of ${n*2000} residents, what is the upper endpoint of the estimated interval for the number who favor the proposal?`,(a+4)*n*20,`The sample proportion is ${a}%. The upper endpoint is ${a+4}% of ${n*2000}. Use percentage points, not a relative increase.`];
 }],
 ['area','similar-solids',n=>{
   const a=n+1;
   return [`Two similar solid prisms have surface areas in the ratio ${a*a} to ${(a+1)**2}. Their volumes differ by ${2*((a+1)**3-a**3)} cubic units. What is the smaller volume?`,2*a**3,`The length ratio is ${a} to ${a+1}. Divide the volume difference by ${(a+1)**3} − ${a**3} to get 2, then multiply by ${a**3}.`];
 }],
 ['area','cylinder-transfer',n=>{
   const a=3*n;
   return [`A cylinder of radius ${a} cm contains water to a height of 20 cm. After 20% of the water evaporates, the rest is poured into an empty cylinder of radius ${4*n} cm. How many cubic centimeters of water, in terms of π, must be added to reach a depth of 12 cm? Enter only the coefficient of π.`,48*n*n,`The desired volume is 12π(${4*n})². Subtract 16π(${a})², the volume remaining after evaporation.`];
 }],
 ['area','frame',n=>{
   const a=2*n,b=a+6;
   return [`A rectangular photo has sides ${a} cm and ${b} cm. A uniform frame around it has area ${(a+2*n)*(b+2*n)-a*b} square centimeters, excluding the photo. What is the outside perimeter in centimeters?`,2*(a+b+4*n),`Solve (${a} + 2w)(${b} + 2w) = ${(a+2*n)*(b+2*n)}. The positive root is ${n}. Add twice the width to each dimension before computing perimeter.`];
 }],
 ['triangles','bisected-side',n=>{
   const a=n+3;
   if(n>=4) return [`In triangle ABC, D lies on AB and E on AC, with DE parallel to BC. The perimeter of triangle ADE is 18 units less than that of ABC. If the perimeter of ABC is 54 units and the area of triangle ADE is ${4*a}, what is the area of DBCE?`,5*a,`Parallel sides give similar triangles. The perimeter ratio is 36/54, so the area ratio is 4/9. Multiply ${4*a} by 9/4 and subtract the original ${4*a}.`];
   return [`In triangle ABC, DE is parallel to BC, with D on AB and E on AC. AD = ${2*a}, DB = ${a}, and the area of triangle ADE is ${4*a}. What is the area of quadrilateral DBCE?`,5*a,`ADE has 2/3 of the side lengths of ABC and 4/9 of its area. Multiply ${4*a} by 9/4, then subtract ${4*a}.`];
 }],
 ['triangles','exterior-system',n=>{
   const a=10+n;
   return [`Two remote interior angles of a triangle measure (3x + ${a})° and (2x − ${n})°. Their corresponding exterior angle is (4x + ${a+15})°. What is the larger remote interior angle in degrees?`,3*(n+15)+a,`Set 5x + 10 equal to 4x + ${a+15}. Then x = ${n+15}. Substitute in the larger expression, 3x + ${a}.`];
 }],
 ['trig','altitude',n=>{
   const a=n+1;
   if(n>=4) return [`A right triangle has perimeter ${12*a}. The sine of its smaller acute angle is 3/5. What is the length of the altitude to the hypotenuse?`,2.4*a,`The sides are in the ratio 3:4:5, so each ratio unit represents ${a}. Equating twice the area using the legs and using the hypotenuse gives h = ${3*a} × ${4*a}/${5*a}.`];
   return [`A right triangle has legs ${3*a} and ${4*a}. What is the perpendicular distance from its right-angle vertex to its hypotenuse?`,2.4*a,`The hypotenuse is ${5*a}. Equating the two area formulas gives h = (${3*a})(${4*a})/${5*a}.`];
 }],
 ['trig','complementary',n=>{
   const a=2*n;
   if(n>=4) return [`Triangle ABC is right at C. The tangent of angle A is ${a}/5. A similar triangle DEF, with D corresponding to A and E to B, has area ${5*n**3}. What is the length of EF multiplied by the tangent of angle E?`,5*n,`Write EF = ${a}k and DF = 5k. Half their product equals ${5*n**3}, so k = ${n}. Since tan E = DF/EF, the requested product equals DF.`];
   return [`The acute angles A and B of a right triangle satisfy tan A = ${a}/5. If the hypotenuse has length √${a*a+25}, what is the product of the side adjacent to B (excluding the hypotenuse) and tan B, multiplied by ${n}?`,5*n,`The two legs are ${a} and 5. Multiplying the adjacent leg by tan B yields the opposite leg, 5. Multiply by ${n}.`];
 }],
 ['circles','chord-distance',n=>{
   const a=n+1;
   return [`A circle has area ${25*a*a}π. A chord has length ${8*a}. What is the distance from the midpoint of the chord to the nearest point on the circle?`,2*a,`Radius ${5*a} and half-chord ${4*a} give a center-to-midpoint distance of ${3*a} by the Pythagorean theorem. Subtract it from the radius.`];
 }],
 ['circles','complete-square',n=>{
   const a=n+2,b=n+5;
   if(n>=6) return [`The graph of x² + y² − ${2*a}x + ${2*b}y + c = 0 is a circle tangent to the line y = −5. The circle is translated left by ${n} units. What is the greatest x-coordinate on the translated circle?`,a,`The center is (${a}, −${b}), so the distance to the tangent line is ${b} − 5 = ${n}. The translated center has x-coordinate ${a-n}. Add the radius.`];
   return [`The circle x² + y² − ${2*a}x + ${2*b}y + ${a*a+b*b-n*n} = 0 is translated left ${n} units. What is the greatest x-coordinate on its image?`,a,`Completing squares gives center (${a}, −${b}) and radius ${n}. The shift left equals the radius, so the new rightmost x-coordinate is ${a}.`];
 }],
 ['circles','arc-sector',n=>{
   const a=n+2;
   return [`A sector has arc length ${a}π and area ${2*a*a}π. What is the length of the rest of the circle’s circumference divided by π?`,7*a,`The sector area is half its arc length times the radius. Thus r = ${4*a}. Subtract ${a}π from 2πr.`];
 }],
];

const variants = [2,3,4,5,6,7];
const generated = [...algebra,...advanced].flatMap(([name,skill,rows,build],familyIndex) =>
  rows.map((row,i) => {
    const [context,[question,key,others],explanation] = build(row,Math.floor(i/2));
    const id = 'elite-m-' + name + '-' + i;
    const base = { id, family:'elite-m-'+name, skill, level:'Hard', tier:bands[Math.floor(i/2)], prompt:context+' '+question, explanation };
    const choices = [...new Set([key,...others].map(number))];
    if (typeof key === 'number' && (choices.length !== 4 || (familyIndex+i)%4 === 0) && number(key).length <= 5) return {...base,answer:key};
    const answer=(familyIndex*3+i)%4;
    choices.splice(answer,0,choices.shift());
    const choiceReasons=choices.map((v,j)=>j===answer ? explanation : `The value ${v} does not satisfy the requested condition. ${explanation}`);
    return {...base,choices,answer,choiceReasons};
  }));

export const eliteMath = [...generated,...applied.flatMap(([skill,name,build]) => variants.map((n,i)=>{
  const [prompt,answer,why]=build(n);
  return {id:'elite-m-'+name+'-'+i,family:'elite-m-'+name,skill,tier:bands[Math.floor(i/2)],level:'Hard',prompt,
    answer:Number(answer.toFixed(8)),explanation:why+' The answer is '+number(answer)+'.'};
}))];
