export const methodNames = {
  backsolve: 'Backsolve from choices', numbers: 'Pick a legal number',
  estimate: 'Estimate and check bounds', desmos: 'Graph the two sides in Desmos',
};

// Same four method prompts across two unused forms, with separately worked keys.
const forms = [
  [
    ['backsolve', 'systems', 'A stand sells adult tickets for $14 and student tickets for $9. It sells 31 tickets and collects $364. How many are adult tickets?', ['15', '17', '19', '21'], 1, 'Start with 17 adults and 14 students. The total is 238 + 126 = 364. Each switch from student to adult adds $5.'],
    ['numbers', 'equivalent', 'For all nonzero x, which expression is equivalent to ((3x)² − x²)/(2x)?', ['4x', '4x²', '8x', 'x'], 0, 'Set x = 2. The original is (36 − 4)/4 = 8, and only 4x gives 8. Algebra confirms (9x² − x²)/(2x) = 4x.'],
    ['estimate', 'percentages', 'A fee of $492 increases by 9.8%. Which is closest to the new fee?', ['$500', '$525', '$540', '$575'], 2, 'Ten percent of 492 is just under $50. The precise estimate is 492 × 1.098 = $540.216.'],
    ['desmos', 'nonlinearEq', 'Which is the larger real solution to (x − 3)² = 2x + 7?', ['−7.74', '0.26', '4', '7.74'], 3, 'Graph y = (x − 3)² and y = 2x + 7. The larger intersection has x = 4 + √14 ≈ 7.74.'],
  ],
  [
    ['backsolve', 'systems', 'A rental shop rented 28 items. Skates cost $18 and helmets cost $7. The total was $328. How many pairs of skates were rented?', ['14', '11', '13', '12'], 3, 'Twelve pairs and 16 helmets cost 216 + 112 = 328. Each extra pair in place of a helmet changes the total by $11.'],
    ['numbers', 'equivalent', 'For all nonzero t, which expression is equivalent to ((5t)² + 2t²)/(3t)?', ['27t', '9t²', '9t', '3t'], 2, 'At t = 2 the expression gives (100 + 8)/6 = 18. Only 9t gives 18. Simplifying 27t²/(3t) confirms the identity.'],
    ['estimate', 'percentages', 'A model estimates the new count as 805 increased by 4.9%. Which is closest to this estimate?', ['845', '810', '865', '895'], 0, 'Five percent of 805 is about 40, so the estimate is near 845. The exact product is 844.445.'],
    ['desmos', 'nonlinearEq', 'Which is the smaller real solution to (x + 2)² = 4x + 15?', ['−7', '−3.32', '0', '3.32'], 1, 'Graph y = (x + 2)² and y = 4x + 15. The left intersection has x = −√11 ≈ −3.32.'],
  ],
];

const distractorReasons = [
  [
    "Fifteen adult tickets and 16 student tickets total $354.",
    "Nineteen adult tickets and 12 student tickets total $374.",
    "Twenty-one adult tickets and ten student tickets total $384."
  ],
  [
    "This gives 16 at x = 2, where the original gives 8.",
    "This gives 16 at x = 2, where the original gives 8.",
    "This gives 2 at x = 2, where the original gives 8."
  ],
  [
    "$500 adds only $8. The increase is about $48.",
    "$525 adds $33. The increase is about $48.",
    "$575 adds $83, well over ten percent."
  ],
  [
    "The left intersection is positive, near 0.26.",
    "This is the smaller intersection.",
    "The midpoint between roots is 4, but it is not an intersection."
  ],
  [
    "Fourteen pairs and 14 helmets yield $350.",
    "Eleven pairs and 17 helmets yield $317.",
    "Thirteen pairs and 15 helmets yield $339."
  ],
  [
    "This still needs to be divided by 3.",
    "Dividing by t reduces the power of t by one.",
    "At t = 2 this gives 6 instead of 18."
  ],
  [
    "This adds only 5, which is much less than five percent of 805.",
    "This adds 60. The increase is just under 40.",
    "This adds 90. The increase is just under 40."
  ],
  [
    "At x = −7 the square is 25 but the right side is −13.",
    "At x = 0 the left side is 4 and the right side is 15.",
    "This is the right intersection, the larger solution."
  ]
];

export const methodLabItems = forms.flatMap((rows, form) => rows.map(([method, skill, prompt, choices, answer, explanation], index) =>
  ({ id: `method-lab-${form + 1}-${index + 1}`, method, skill, prompt, choices, answer, explanation, level: 'Medium',
    choiceReasons: choices.map((_, option) => option === answer ? explanation :
      distractorReasons[form * 4 + index][option < answer ? option : option - 1]) })));

export function nextMethodLab(state) {
  const seen = new Set([...(state.labOpened ?? []), ...state.attempts.map(row => row.ref.trim().toLowerCase())]);
  return [1, 2].map(id => methodLabItems.filter(item => item.id.startsWith(`method-lab-${id}-`)))
    .find(items => items.every(item => !seen.has(item.id))) ?? [];
}
