// Original standalone form. Keep these items out of the full mock and retest pools.
const questions = [
  ['linear', 'What value of x satisfies (3/5)(x − 5) + 2 = (1/4)(x + 8) + 4?', 20,
    'Distribute to get (3/5)x − 1 = (1/4)x + 6. Subtract (1/4)x and add 1 to both sides. Then (7/20)x = 7, so x = 20.', 12, 16, 28],
  ['nonlinearFn', 'A quadratic function f has zeros at x = −2 and x = 6. If f(0) = −24, what is the minimum value of f?', -32,
    'Write f(x) = a(x + 2)(x − 6). Since −12a = −24, a = 2. The axis of symmetry is halfway between the roots, at x = 2, and f(2) = −32.'],
  ['rates', 'A solid rectangular block is 8 cm long, 5 cm wide, and 3 cm tall. Its material has a density of 1.25 grams per cubic centimeter. What is the total mass, in kilograms, of 12 identical blocks?', 1.8,
    'Each block has volume 120 cm³ and mass 150 g. Twelve blocks have mass 1,800 g, or 1.8 kg.', 0.15, 1.44, 18],
  ['triangles', 'In triangle ABC, D is on side AB and E is on side AC. Segment DE is parallel to BC, and AD:DB = 2:3. The area of quadrilateral DBCE is 84 square units. What is the area of triangle ADE, in square units?', 16,
    'The triangles are similar with side ratio 2/5, so the smaller triangle is 4/25 of the total area. The quadrilateral is the remaining 21/25. Dividing 84 by 21/25 gives a total area of 100, and 4/25 of that is 16.', 14, 24, 56],
  ['equivalent', 'For x > 0, which expression is equivalent to (16x⁸)^(3/4) divided by 2x^(5/2)?', '4x^(7/2)',
    'The numerator is 8x⁶. Divide coefficients and subtract exponents to get 4x^(6 − 5/2) = 4x^(7/2).', '4x^(11/2)', '8x^(7/2)', '6x^(7/2)'],
  ['systems', 'A print shop mixes a 30% dye solution and a 55% dye solution to obtain 40 liters of a 45% dye solution. All concentrations are by volume, and the volumes add. How many liters of the 55% solution are in the mixture?', 24,
    'If h is the volume of the 55% solution, the dye balance is 0.55h + 0.30(40 − h) = 0.45(40). Thus 0.25h = 6 and h = 24.'],
  ['inference', 'In a random sample of residents of a town, 51% supported a trail proposal. The estimate has a margin of error of 4 percentage points. Which statement about the percentage of all town residents who support the proposal is best supported?', 'The estimate alone does not establish that more than half support the proposal.',
    'The interval from 47% to 55% includes percentages on both sides of 50%, so the estimate does not establish majority support.', 'The percentage is exactly 51%.', 'At least 51% support the proposal.', 'Fewer than half support the proposal.'],
  ['nonlinearEq', 'Which value of x satisfies √(x + 11) = x − 1?', 5,
    'The right side requires x ≥ 1. Squaring gives x² − 3x − 10 = 0, whose roots are 5 and −2. Only 5 meets the sign condition, and substituting gives 4 = 4.', -2, 2, 10],
  ['linearTwo', 'Line k is perpendicular to 4x − 3y = 18 and passes through (8, −1). What is the y-intercept of line k?', 5,
    'The given line has slope 4/3, so line k has slope −3/4. Substituting (8, −1) gives −1 = −6 + b, so b = 5.', -7, -5, 7],
  ['nonlinearFn', 'An exponential model gives a quantity Q(t) = 420(0.81)^(t/4), where t is measured in months. Which expression gives the factor by which the quantity changes over any 10-month interval?', '(0.90)⁵',
    'The ratio Q(t + 10)/Q(t) is (0.81)^(10/4). Since 0.81 = (0.90)², this equals (0.90)⁵.', '(0.90)²', '(0.81)⁵', '(0.90)¹⁰'],
  ['trig', 'In a right triangle, B is an acute angle and tan B = 8/15. If the area of the triangle is 540 square units, what is the length of its hypotenuse, in units?', 51,
    'The legs have lengths 8k and 15k, so the area is 60k². It follows that k = 3. The hypotenuse is 17k, or 51.'],
  ['linearFunctions', 'A linear function f satisfies f(−2) = 17 and f(6) = −7. The graph of f intersects the graph of g(x) = 2x + k at a point whose y-coordinate is 5. What is k?', 1,
    'The slope of f is −24/8 = −3. A drop of 12 from f(−2) gives f(2) = 5. At the intersection, g(2) = 4 + k = 5, so k = 1.', -7, -1, 9],
  ['equivalent', 'The product (2x − 5)(x² + ax + 3) is written in standard polynomial form. Its x coefficient is 21. What is its x² coefficient?', -11,
    'The x coefficient is 6 − 5a, so 6 − 5a = 21 gives a = −3. The x² coefficient is 2a − 5 = −11.', -3, 1, 11],
  ['distributions', 'One group of 18 students has a mean score of 64. A second group has a mean score of 79. The mean for all students in both groups is 70. How many students are in the second group?', 12,
    'The first group is 6 points per student below 70. The second group is 9 points per student above 70. The total differences balance, so 18 × 6 = 9n and n = 12.'],
  ['inequalities', 'A contractor orders exactly 27 pipes, each either 45 cm or 60 cm long. The combined length must be at least 1,490 cm. What is the least possible number of 60 cm pipes?', 19,
    'If n pipes are 60 cm, the total is 45(27) + 15n. The lower bound requires 15n ≥ 275. Eighteen is too few and 19 meets the requirement.', 8, 18, 20],
  ['nonlinearEq', 'For a constant a > 4, the larger solution of x² − (a + 4)x + 4a = 0, squared, exceeds the smaller solution squared by 65. What is a?', 9,
    'Factor as (x − a)(x − 4). Since a > 4, the squared difference specified is a² − 4² = 65. Then a² = 81 and a = 9.'],
  ['circles', 'The endpoints of a diameter of a circle in the xy-plane are (−4, 2) and (8, 12). The point (7, b) lies on the circle and b > 7. What is b?', 13,
    'The midpoint is (2, 7) and the radius squared is 6² + 5² = 61. Substitute (7, b) into the circle equation to get 25 + (b − 7)² = 61. The upper point has b = 13.', 1, 6, 18],
  ['probability', 'Of 160 students, 68 ride the bus and 55 take part in an after-school club. There are 64 students who do neither. If a student is selected at random from those who do not ride the bus, what is the probability that the selected student takes part in an after-school club?', '7/23',
    'There are 160 − 68 = 92 students who do not ride the bus. Of these, 64 are in neither group, so 28 take part in a club. The conditional probability is 28/92 = 7/23.', '7/40', '27/68', '11/32'],
  ['systems', 'The ordered pair (x, y) satisfies 3x + 4y = 19 and 5x − 2y = 10. What is the value of x − y?', '1/2',
    'Add the first equation to twice the second to get 13x = 39. Substituting x = 3 gives y = 5/2, so x − y = 1/2.', '-1/2', '3/2', '11/2'],
  ['nonlinearFn', 'Let f(t) = 3(t − 5)² − 1 and g(x) = f(2x − 1) − 11. What is the sum of the x-coordinates of the two x-intercepts of the graph of g?', 6,
    'Solving 3(2x − 6)² − 12 = 0 gives 2x − 6 = ±2, so x = 2 or x = 4. The sum is 6.', 3, 4, 12],
  ['inequalities', 'For an integer x, there is a real number y that satisfies both y ≥ 2x − 3 and y ≤ 11 − x. What is the greatest possible value of x?', 4,
    'A value of y exists when 2x − 3 ≤ 11 − x, or x ≤ 14/3. The greatest integer in that range is 4.', 3, 5, 7],
  ['nonlinearFn', 'A quadratic function p satisfies p(−1) = p(7) = 36 and p(5) = −9. What is p(9)?', 111,
    'The symmetry axis is x = 3. Comparing p(7) and p(5) gives a(16 − 4) = 45, so a = 15/4. From x = 7 to x = 9, the squared distance from the axis increases from 16 to 36. The output increases by (15/4)(20) = 75, giving 111.'],
];

const answerOrder = [1, null, 3, 0, 2, null, 3, 1, 2, 0, null, 2, 0, null, 3, null, 1, 0, 2, 1, 3, null];
export const hardMathItems = questions.map(([skill, prompt, key, explanation, ...distractors], index) => {
  const id = 'hard-math-' + String(index + 1).padStart(2, '0');
  const item = { id, skill, prompt, explanation, level: index < 5 ? 'Medium' : 'Hard' };
  if (!distractors.length) return { ...item, answer: key };
  const answer = answerOrder[index];
  distractors.splice(answer, 0, key);
  return { ...item, answer, choices: distractors.map(String) };
});
