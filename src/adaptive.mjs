import { addDays, attemptFreshness, skills } from './model.mjs';

export const adaptiveModes = {
  setup: { title: 'Set up the equation', detail: 'Write an equation or system in your own words before solving.' },
  concept: { title: 'Rebuild the method', detail: 'Read a short worked example, then use the idea on fresh questions.' },
  execution: { title: 'Check the last step', detail: 'Verify restrictions, signs, and the quantity the question asks for.' },
  pacing: { title: 'Choose a faster method', detail: 'Try a short timed set. Record whether you chose algebra, Desmos, or both.' },
  variation: { title: 'Recognize the method', detail: 'Try a new version of the skill and a different problem type without an upfront hint.' },
};

export const strategyLabels = { algebra: 'Algebra', desmos: 'Desmos', both: 'Both' };

export const adaptiveTopics = {
  systems: {
    title: 'Systems with parameters',
    example: 'If 2x + ky = 8 and 6x + 9y = 24 represent the same line, the second equation must be exactly three times the first. Matching the y coefficients gives k = 3. If only the left sides match after scaling, the lines are parallel and distinct.',
    setup: 'For two equations, write both with the x and y terms in the same order.',
  },
  nonlinearEq: {
    title: 'Quadratic intersections',
    example: 'For y = x² + 1 and y = 4x + k to meet once, set the right sides equal. Rewriting gives (x − 2)² = k + 3. One real x occurs when the right side is zero, so k = −3.',
    setup: 'At an intersection the y-values are equal. Set the right sides equal before solving.',
  },
  equivalent: {
    title: 'Equivalent expressions',
    example: 'To make (x + a)(2x − 3) equal to 2x² + 5x − 12 for every real x, compare constants: −3a = −12 gives a = 4. The x coefficient 2a − 3 then equals 5, confirming the match.',
    setup: 'Write out the terms or exponent rule you will compare.',
  },
  nonlinearFn: {
    title: 'Exponential models',
    example: 'In 600(0.49)^(t/8), an eight-month step multiplies the amount by 0.49. A four-month step adds 1/2 to the exponent, so the multiplier is √0.49 = 0.7 and the loss is 30%.',
    setup: 'Write the multiplier per period and the expression for the number of periods.',
  },
};

const rows = {
  systems: [
    ['setup', 'A shop sells 26 trays. Small trays cost $7 and large trays cost $12. Total revenue is $227. How many large trays were sold?', 9, 'Let s and L be the two counts. Use s + L = 26 and 7s + 12L = 227. Substitution gives 182 + 5L = 227, so L = 9.'],
    ['setup', 'A booth sells 32 tickets using only $6 and $11 tickets. The total is $272. How many $6 tickets were sold?', 16, 'Write a + b = 32 and 6a + 11b = 272. Thirty-two $11 tickets would make $352. The $80 difference represents 16 tickets that each cost $5 less.'],
    ['concept', 'The system 5x − 2y = 14 and 15x + ky = 42 has infinitely many solutions. What is k?', -6, 'The second equation must be exactly three times the first. Its y coefficient must be 3(−2) = −6.'],
    ['execution', 'For 5x + 3y = 24 and 2x − 3y = 4, what is 2x + y?', 28/3, 'Adding gives 7x = 28, so x = 4. Then 3y = 4 and y = 4/3. The requested expression is 8 + 4/3 = 28/3.'],
    ['pacing', 'The graphs y = 3x − 5 and y = −x + 11 intersect once. What is their intersection’s y-coordinate?', 7, 'Equate the expressions: 4x = 16, so x = 4 and y = 7. In Desmos, read the second coordinate of (4, 7).'],
    ['variation', 'The lines kx + 8y = 4 and 3x + 2y = 5 never intersect. What is k?', 12, 'Multiplying the second equation by 4 gives 12x + 8y = 20. Use k = 12 so the left sides match and the different constants make the lines parallel.'],
    ['concept', 'The equations x + 3y = 7 and 4x + 12y = n have no common point. Which value cannot be n?', 28, 'For n = 28 the second equation is exactly four times the first and both lines coincide. Every other n gives distinct parallel lines.', ['12', '21', '28', '35']],
    ['reserve', 'The system 6x + 4y = 30 and 9x + ky = n has infinitely many solutions. What is k + n?', 51, 'Multiply the first equation by 1.5. This gives k = 6 and n = 45, whose sum is 51.'],
    ['reserve', 'A renter bought 28 tokens for $166. Each blue token cost $4 and each green token cost $7. How many blue tokens did the renter buy?', 10, 'An all-blue purchase costs $112. The extra $54 buys 18 green tokens at $3 extra each. The other 10 are blue.'],
  ],
  nonlinearEq: [
    ['setup', 'The curve y = x² + 4 and the line y = 6x + c meet at exactly one point. What is c?', -5, 'Equate x² + 4 = 6x + c. The result is (x − 3)² = c + 5. The right side must be zero, giving c = −5.'],
    ['setup', 'The graphs y = x² − x − 6 and y = 2x + 4 intersect. What is the positive x-coordinate?', 5, 'Set x² − x − 6 = 2x + 4. Then x² − 3x − 10 = (x − 5)(x + 2) = 0. The positive x-coordinate is 5.'],
    ['concept', 'Which of the following values of k makes x² + 8x + k = 0 have two distinct real solutions?', 15, 'Completing the square gives (x + 4)² = 16 − k. Distinct real solutions require k < 16. Among the choices, only 15 qualifies.', ['15', '16', '17', '20']],
    ['execution', 'What is the value of x that satisfies (x² − 16)/(x − 4) = 11?', 7, 'The numerator factors as (x − 4)(x + 4). For x ≠ 4, simplify to x + 4 = 11 and get x = 7. The excluded value 4 is not a solution.'],
    ['pacing', 'The graphs y = x² − x − 6 and y = x + 2 intersect at x = −2 and at another value. What is the other x-coordinate?', 4, 'Equating gives x² − 2x − 8 = 0, or (x + 2)(x − 4) = 0. The other intersection has x = 4.'],
    ['variation', 'The line y = 2x + k passes through the graph of y = x² − 2x + 6 at x = 3. What is the other x-coordinate at which the graphs intersect?', 1, 'At x = 3 the parabola gives 9, so k = 3. Equating the expressions gives x² − 4x + 3 = 0, with roots 3 and 1.'],
    ['concept', 'The parabola y = x² − 10x + 7 meets the horizontal line y = h at exactly one point. What is h?', -18, 'Its vertex form is (x − 5)² − 18. The horizontal line through the vertex is y = −18.'],
    ['reserve', 'The curve y = x² + 17 and the line y = 8x + k meet only once. What is k?', 1, 'Equating and completing the square gives (x − 4)² = k − 1. One solution requires k = 1.'],
    ['reserve', 'The graphs of y = x² + 6 and y = 2x + 21 cross twice. What is the difference between the larger and smaller x-coordinates?', 8, 'Equate to get x² − 2x − 15 = 0. The roots are 5 and −3. Their difference is 8.'],
  ],
  equivalent: [
    ['setup', 'For every real x, (3x + b)(x + 4) = 3x² + 19x + 28. What is b?', 7, 'Write the expanded coefficients as 3, 12 + b, and 4b. Matching constants gives b = 7 and the x coefficient is 19.'],
    ['setup', 'For t > 0, (t³·√t) / tᵖ equals t^(3/2). What is p?', 2, 'Write 3 + 1/2 − p = 3/2 and solve to get p = 2.'],
    ['concept', 'Which expression is identical to (x − 3)² − 16 for all real x?', '(x − 7)(x + 1)', 'Use the difference of squares: ((x − 3) − 4)((x − 3) + 4) = (x − 7)(x + 1).', ['(x − 7)(x + 1)', '(x − 5)(x − 1)', '(x − 3)(x + 1)', '(x − 19)(x + 13)']],
    ['execution', 'For x ≠ 3, the expression (x² − x − 6)/(x − 3) equals x + b. What is b?', 2, 'Factor the numerator as (x − 3)(x + 2). Cancel only for x ≠ 3, so b = 2.'],
    ['pacing', 'For all real x, (ax − 5)(x + 2) = 6x² + 7x − 10. What is a?', 6, 'Read the leading coefficient before expanding. It is a on the left and 6 on the right. The middle coefficient 2(6) − 5 confirms it.'],
    ['variation', 'If (x + c)(2x − d) = 2x² + 3x − 14 for every real x and c = 7/2, what is d?', 4, 'The x coefficient is 2c − d = 7 − d. It equals 3, so d = 4. The constant −cd then equals −14.'],
    ['concept', 'For positive x, √(x⁵) · x^(−1/2) equals xⁿ. What is n?', 2, 'The square root halves the exponent to 5/2. Multiplying adds −1/2, leaving 2.'],
    ['reserve', 'For every x, (2x + c)(x − 7) = 2x² − 9x − 35. What is c?', 5, 'The constant equation is −7c = −35. Then c = 5 and c − 14 = −9.'],
    ['reserve', 'For positive u, (u^(3/2))² · √u = uᵏ. What is 2k?', 7, 'The exponent k is 2(3/2) + 1/2 = 7/2. Thus 2k = 7.'],
  ],
  nonlinearFn: [
    ['setup', 'An account starts with $1,000 and increases by 21% every two years. What is the value after one year if the exponential rate is constant?', 1100, 'Use V(t) = 1000(1.21)^(t/2). At t = 1, the multiplier is √1.21 = 1.1.'],
    ['setup', 'A sample loses 30% of its amount every three days. It contains 240 units at the start. How many units remain after six days?', 117.6, 'The model is 240(0.7)^(d/3). Six days gives two periods, so the result is 240(0.7)² = 117.6.'],
    ['concept', 'A colony is modeled by P(t) = 450(1.44)^(t/6), with t in hours. By what percent does it grow every three hours?', 20, 'Three hours adds 1/2 to the exponent. The multiplier √1.44 equals 1.2, representing 20% growth.'],
    ['execution', 'A population is given by f(t) = 800(0.81)^(t/4). What percent of the initial population remains after two months if t is in months?', 90, 'Two months adds 1/2 to the exponent. A multiplier of 0.9 means 90% remains. The 10% loss is a different quantity.'],
    ['pacing', 'For f(x) = a·2ˣ + b, f(0) = 13 and f(2) = 34. What is f(3) − f(1)?', 42, 'Subtract the conditions to get 3a = 21, hence a = 7. The difference is (8 − 2)a = 42; b cancels.'],
    ['variation', 'A value is modeled by V(t) = 900(4/9)^(t/10), with t in years. What is the ratio V(8)/V(3)?', 2/3, 'The exponent difference is (8 − 3)/10 = 1/2. The ratio is √(4/9) = 2/3.'],
    ['concept', 'A population doubles in 12 hours. Its starting size is 640 and the exponential rate is constant. How many hours does multiplication by 8 take?', 36, 'Eight is 2³. Three doubling periods take 36 hours.'],
    ['reserve', 'An exponential model predicts 700(1.69)^(t/14) visitors after t days. What percentage increase does it predict every 7 days?', 30, 'Seven days contributes an exponent of 1/2. The multiplier is √1.69 = 1.3, a 30% increase.'],
    ['reserve', 'Let f(t) = a·3ᵗ + b. If f(0) = 10 and f(2) = 50, what is f(3) − f(1)?', 120, 'From the first two values, (9 − 1)a = 40, so a = 5. Then the requested difference is (27 − 3)·5 = 120.'],
  ],
};

export const adaptiveItems = Object.entries(rows).flatMap(([skill, group]) => group.map(
  ([mode, prompt, key, explanation, choices], index) => ({
    id: `adapt-${skill}-${index + 1}`, skill, mode, prompt, explanation,
    answer: choices ? choices.indexOf(String(key)) : key,
    ...(choices ? { choices } : {}),
    hint: adaptiveTopics[skill].setup, level: index < 2 ? 'Medium' : 'Hard',
  }),
));

export function seenRefs(attempts) {
  return new Set(attempts.map(entry => entry.ref.trim().toLowerCase()));
}

const mathEvidence = entry => Object.hasOwn(adaptiveTopics, entry.skill) &&
  entry.fresh && !entry.guided && entry.outcome !== 'skipped';
const vulnerable = entry => entry.outcome !== 'correct' || entry.confidence === 'low';

export function adaptiveMode(attempt) {
  if (!attempt) return 'variation';
  if (attempt.cause === 'setup') return 'setup';
  if (attempt.cause === 'concept') return 'concept';
  if (attempt.cause === 'execution') return 'execution';
  if (['method','pacing'].includes(attempt.cause)) return 'pacing';
  if (attempt.outcome === 'guess' || attempt.confidence === 'low') return 'variation';
  return attempt.seconds >= 120 || attempt.slow ? 'pacing' : 'variation';
}

export function adaptivePlan(attempts, today, skill) {
  if (skill && !Object.hasOwn(adaptiveTopics, skill)) return null;
  const recent = attemptFreshness(attempts).filter(entry => mathEvidence(entry) &&
    entry.date >= addDays(today, -21) && entry.date <= today);
  const weak = recent.filter(vulnerable);
  const refs = seenRefs(attempts);
  const fresh = adaptiveItems.filter(item => item.mode !== 'reserve' && !refs.has(item.id.toLowerCase()));
  const available = new Set(fresh.map(item => item.skill));
  const difficulties = new Map();
  for (const row of weak) difficulties.set(row.skill, (difficulties.get(row.skill) ?? 0) + 1);
  const byRecency = [...recent].reverse();
  const automatically = [...available].sort((a, b) => {
    const delta = (difficulties.get(b) ?? 0) - (difficulties.get(a) ?? 0);
    if (delta) return delta;
    return Number(byRecency.some(item => item.skill === b && item.seconds >= 120)) -
      Number(byRecency.some(item => item.skill === a && item.seconds >= 120));
  })[0];
  const target = skill ?? automatically;
  if (!target) return null;
  const items = fresh.filter(item => item.skill === target);
  if (!items.length) return null;
  const observations = byRecency.filter(entry => entry.skill === target);
  const signal = observations.find(entry => vulnerable(entry) && entry.cause) ??
    observations.find(vulnerable) ?? observations.find(entry => entry.seconds >= 120 || entry.slow);
  const mode = adaptiveMode(signal);
  const matching = [...items.filter(item => item.mode === mode), ...items.filter(item => item.mode !== mode)];
  const contrast = fresh.find(item => item.skill !== target && item.mode === mode) ??
    fresh.find(item => item.skill !== target);
  const selected = mode === 'setup' ? matching.slice(0, 3) :
    [...matching.slice(0, mode === 'pacing' ? 3 : 2), ...(contrast ? [contrast] : [])];
  return { skill: target, mode, reason: signal ? explainSignal(signal, skills[target].label) : 'Start with fresh problems on this skill.', items: selected };
}

function explainSignal(signal, label) {
  if (signal.cause) {
    const reasons = {
      setup: 'A recent mistake log identifies equation setup or interpretation.',
      concept: 'A recent mistake log identifies a concept gap.',
      execution: 'A recent mistake log identifies an execution or checking error.',
      method: 'A recent mistake log identifies method or calculator choice.',
      pacing: 'A recent mistake log identifies pacing.',
    };
    if (reasons[signal.cause]) return reasons[signal.cause];
  }
  if (signal.confidence === 'low' || signal.outcome === 'guess') return 'A recent answer on this skill was low-confidence.';
  if (signal.seconds >= 120 || signal.slow) return 'A recent question was flagged as slow or stayed on screen for at least two minutes.';
  return 'Recent practice showed a missed or assisted answer on ' + label.toLowerCase() + '.';
}

export function adaptiveRetests(attempts, skill) {
  const seen = seenRefs(attempts);
  return adaptiveItems.filter(item => item.skill === skill && item.mode === 'reserve' && !seen.has(item.id.toLowerCase()));
}
