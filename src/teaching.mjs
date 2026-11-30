import { proofGuided } from './reading-proof.mjs';
import { readingClinicItems, readingMoves, readingTransfer } from './reading-clinic.mjs';

export const mathMoves = {
  systems: 'Name both unknowns. Write an equation for the total count and another for the total weight.',
  nonlinearEq: 'Put the equation in a form that shows the square. Check which root the question asks for.',
  nonlinearFn: 'Find the input at the vertex, then check whether the question asks for an input or an output.',
  percentages: 'Write a multiplier for each change and apply the second one to the updated value.',
};

const systems = [[6, 9, 4, 7], [5, 8, 9, 4], [4, 11, 5, 6], [7, 12, 8, 3], [3, 10, 6, 8], [8, 13, 7, 6]]
  .map(([small, large, light, heavy]) => {
    const total = light + heavy;
    const weight = small * light + large * heavy;
    return [`A lab packs ${total} samples. Small containers weigh ${small} grams each and large containers weigh ${large} grams each. Their combined weight is ${weight} grams. How many are in large containers?`, heavy,
      `If all ${total} containers were small, they would weigh ${total * small} g. Each large one contributes ${large - small} extra g. Divide the difference of ${weight - total * small} g by ${large - small}.`];
  });

const nonlinearEq = [[2, 5], [7, 4], [5, 3], [8, 7], [12, 4], [3, 6]]
  .map(([h, r]) => [`What is the greater solution of (x − ${h})² = ${r * r}?`, h + r,
    `The two cases are x − ${h} = ${r} and x − ${h} = −${r}. The greater solution is ${h + r}.`]);
const nonlinearFn = [[2, 4, 9], [3, 2, 7], [4, 5, 12], [2, 6, 11], [5, 3, 4], [3, 7, 14]]
  .map(([a, h, k], index) => {
    const input = index % 2 === 1;
    const target = input ? 'At what input does f attain its minimum?' : 'What is the minimum output of f?';
    return [`The function f(x) = ${a}(x − ${h})² − ${k} has a minimum. ${target}`, input ? h : -k,
      `The square is smallest when x = ${h}. The output there is −${k}. The question asks for the ${input ? 'input' : 'output'}.`];
  });
const percentages = [[200, 20, 10], [160, 25, 15], [150, 20, 5], [240, 25, 10], [400, 25, 20], [120, 50, 20]]
  .map(([price, up, down]) => {
    const higher = price * (100 + up) / 100;
    const answer = higher * (100 - down) / 100;
    return [`A pass originally costs $${price}. Its price increases by ${up}% and then decreases by ${down}% of the new price. What is its final cost in dollars?`, answer,
      `Multiply ${price} by ${(100 + up) / 100} to get ${higher}, then multiply that amount by ${(100 - down) / 100} to get ${answer}.`];
  });

export const teachingItems = Object.entries({ systems, nonlinearEq, nonlinearFn, percentages }).flatMap(([skill, rows]) =>
  rows.map(([prompt, answer, explanation], i) => ({ id: `teach-${skill.toLowerCase()}-${i + 1}`, skill,
    prompt, answer, explanation, level: 'Medium' })));
export const teachingMoves = { ...mathMoves, ...readingMoves };

export function freshTeachingItems(state, skill, independent = false) {
  const seen = new Set([...(state.pilotOpened ?? []), ...state.attempts.map(entry => entry.ref.trim().toLowerCase())]);
  const math = teachingItems.filter(item => (Number(item.id.at(-1)) > 3) === independent);
  return [...(independent ? readingTransfer : [...proofGuided, ...readingClinicItems]), ...math]
    .filter(item => item.skill === skill && !seen.has(item.id));
}

const causePrompts = {
  setup: 'Put the question’s task into your own words.',
  execution: 'Before you answer, check one detail that could change your choice.',
  concept: 'Write the rule you would apply and why it fits.',
  method: 'Name the fastest reliable way to check the choices.',
  pacing: 'Name your first move quickly, then practice setting the question aside if you get stuck.',
};

export function scaffoldFor(index, total, skill, cause) {
  if (index === total - 1 && index > 0) return '';
  if (index > 0) return 'State your first move from memory before calculating or choosing an answer.';
  return [causePrompts[cause], teachingMoves[skill]].filter(Boolean).join(' ');
}
