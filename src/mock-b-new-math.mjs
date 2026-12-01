// Each module uses different question families. A numeric key indicates student entry.
const core = [
  ['linear', 'A bread recipe makes 30 rolls with 540 grams of flour. A baker already weighed 360 grams. How many more grams are needed for 25 rolls?', [90, 180, 450, 108], 'Each roll uses 18 grams. The baker needs 450 grams, so add 90.'],
  ['systems', 'In a 72-minute concert, 12 pieces lasted either 5 or 8 minutes. With no gaps, how many lasted 8 minutes?', [4, 6, 8, 9], 'Twelve five-minute pieces would take 60 minutes. Each eight-minute piece adds three minutes, so 12 extra minutes requires four pieces.'],
  ['linearTwo', 'A delivery van leaves mile marker 82 at 9:00 and reaches marker 146 at 10:20 at a constant rate. How far from marker 146 was it at 9:35?', [36, 28, 64, 48], 'The van moves 0.8 mile per minute and has 45 minutes left, for 36 miles.'],
  ['inequalities', 'An indoor event needs at least 186 seats. It already has 43 chairs and can rent identical rows of 16. What is the smallest number of rows it must rent?', 9, 'The uncovered demand is 143 chairs. Eight rows supply 128, and nine supply 144.'],
  ['linearFunctions', 'A linear model gives 430 grams of water in a tray at minute 12 and 310 grams at minute 20. What is the amount at minute 15?', [385, 400, 355, 370], 'The change is −15 grams per minute. After three minutes the mass is 430 − 45.'],
  ['systems', 'The lines 5x + 3y = 27 and 5x − 2y = 12 meet at (x, y). What is y?', 3, 'Subtract the second equation from the first to get 5y = 15.'],
  ['linear', 'Four consecutive even integers sum to 172. What is the largest?', [46, 44, 48, 40], 'Their average is 43. The integers are 40, 42, 44, and 46.'],
  ['equivalent', 'Which expression is equivalent to 3(2x − 5)² − 12x²?', ['75 − 60x', '75 − 30x', '−75 − 60x', '75 − 120x'], 'Expanding gives 12x² − 60x + 75. The quadratic terms cancel.'],
  ['nonlinearEq', 'For x > 0, 1/x + 1/6 = 1/4. What is x?', 12, 'Subtract 1/6 to get 1/x = 1/12.'],
  ['nonlinearFn', 'A cubic polynomial has exactly three distinct real zeros. Its factored form includes (x − 9) and (x + 4). Which could be the remaining linear factor?', ['x', 'x − 9', 'x + 4', '2x − 18'], 'The third factor must add a zero distinct from 9 and −4. The factor x adds zero.'],
  ['equivalent', 'For positive a, which expression equals a raised to the −3/2 power?', ['1/(a√a)', '√a/a', 'a√a', '1/(3√a)'], 'The negative exponent gives a reciprocal. Exponent 3/2 means a times √a.'],
  ['nonlinearFn', 'A function f satisfies f(x)= (x−2)²+3. For which x does f(x) equal f(9), with x different from 9?', [-5, -9, -7, 5], 'The axis is x=2. Reflect 9 across it to get −5.'],
  ['nonlinearEq', 'A rectangle’s length is 5 more than its width. Its area is 84. What is the width?', [7, 12, 6, 9], 'w(w+5)=84, and 7×12=84. The positive width is 7.'],
  ['nonlinearFn', 'The function b(t)=300(0.8)^t models remaining material. How much material remains after two units of time?', 192, 'After two time units, multiply 300 by 0.8 twice to get 192.'],
  ['rates', 'A 3.6-liter sample is divided evenly into 24 bottles. How many milliliters are in one bottle?', [150, 15, 1500, 864], 'Convert 3.6 liters to 3,600 mL and divide by 24.'],
  ['distributions', 'A list contains 3, 7, 8, 9, and 25. The 25 is replaced by 30. What is the new median?', [8, 9, 11.4, 30], 'The third ordered value remains 8.'],
  ['probability', 'A box has 3 red, 5 black, and 4 white discs. One disc is chosen at random and is known to be red or white. What is the probability it is red?', ['3/7', '1/4', '4/7', '3/5'], 'Restrict the sample to the seven red or white discs. Three are red.'],
  ['area', 'A prism has a triangular base with base length 9 and perpendicular height 6. Its length is 11. What is its volume?', 297, 'The triangular area is 27. Multiply by the prism length of 11.'],
  ['circles', 'Two circular ponds have diameters of 18 and 10 meters. What is the difference between their areas?', ['56π', '224π', '16π', '106π'], 'Their radii are 9 and 5. Subtract 25π from 81π.'],
  ['triangles', 'Two parallel lines are crossed by a transversal. A pair of same-side interior angles are (3x+8)° and (2x−3)°. What is x?', [35, 36, 11, 37], 'Same-side interior angles are supplementary. Solve 5x+5=180.'],
  ['linearFunctions', 'A linear function increases from −8 to 7 in five equal input steps. What is the increase per step?', 3, 'The slope is 15/5.'],
  ['equivalent', 'Which expression equals (p²−36)/(p+6) wherever defined?', ['p−6', 'p+6', 'p−36', 'p²−6'], 'Factor the numerator as (p−6)(p+6).'],
];

const lower = [
  ['linear', 'A pot contained 38 liters before 11 liters were poured out. How many liters remain?', [27,49,11,38], 'Subtract 11 from 38.'],
  ['linearTwo', 'Which ordered pair satisfies y=2x+7?', ['(2,11)','(2,9)','(7,2)','(11,2)'], 'When x=2, y=4+7=11.'],
  ['linearFunctions', 'A phone plan costs $13 plus $4 for each add-on. What is the cost with six add-ons?', 37, 'The six add-ons cost $24. Add the $13 base fee.'],
  ['inequalities', 'Which value of x satisfies x−7≥12?', [19,18,12,5], 'Add 7 to both sides to get x≥19.'],
  ['linear', 'A seller made $54 from identical notebooks priced at $6 each. How many notebooks were sold?', [9,8,48,12], 'Divide revenue by the price per notebook.'],
  ['systems', 'If x+y=19 and y=3, what is x?', 16, 'Subtract 3 from 19.'],
  ['linearFunctions', 'A line crosses the y-axis at (0,−4) and rises 2 units for every unit to the right. Which is its equation?', ['y=2x−4','y=−4x+2','y=2x+4','y=−2x−4'], 'The slope is 2 and the y-intercept is −4.'],
  ['nonlinearEq', 'If x²=49 and x is negative, what is x?', [-7,7,-49,-24.5], 'The negative square root of 49 is −7.'],
  ['equivalent', 'Which expression equals 5m²+2m−3m²?', ['2m²+2m','4m²','2m³','8m²+2m'], 'Combine only the terms in m².'],
  ['nonlinearFn', 'For h(x)=x³−2, what is h(3)?', 25, 'Cube 3 before subtracting 2.'],
  ['equivalent', 'Which expression is a factored form of 4x²+12x?', ['4x(x+3)','4x(x+12)','4(x+3)','x(4x+3)'], 'Distributing 4x produces both original terms.'],
  ['nonlinearEq', 'One zero of (x−2)(x+7) is 2. What is the other?', [-7,7,-2,0], 'The other factor is zero when x+7=0.'],
  ['nonlinearFn', 'The value of a(t)=50(2)^t is 50 at t=0. What is the value at t=3?', [400,300,150,800], '2³=8, and 50×8=400.'],
  ['equivalent', 'For nonzero n, simplify n⁸/n³.', ['n⁵','n¹¹','n²⁴','n⁴'], 'For division of powers with the same base, subtract 3 from 8.'],
  ['percentages', 'What is 35% of 80?', 28, 'Multiply 80 by 0.35.'],
  ['distributions', 'Four quiz scores were 6, 7, 9, and 10. What is their mean?', [8,9,7,32], 'The sum is 32. Divide by four.'],
  ['models', 'A line of best fit predicts 12 grams when its input is 3. The actual value there is 15 grams. What is actual minus predicted?', [3,-3,12,27], 'Subtract 12 from 15.'],
  ['trig', 'In a right triangle, the side opposite angle A has length 5 and the hypotenuse has length 13. What is sin A?', 5/13, 'Sine is opposite divided by hypotenuse.'],
  ['triangles', 'A triangle has two interior angles measuring 45° and 68°. What is the third angle?', [67,68,113,77], 'Subtract 113 from 180.'],
  ['area', 'A square garden has perimeter 36 meters. What is its area in square meters?', [81,36,18,324], 'Each side is 9 meters. Multiply 9 by 9.'],
  ['linear', 'Solve 2w=34 for w.', 17, 'Dividing both sides by 2 gives w=17.'],
  ['area', 'A rectangle has length 13 and width 4. What is its perimeter?', [34,52,17,26], 'Double the sum of the length and width.'],
];

const upper = [
  ['linearFunctions', 'A linear function f satisfies f(4)=3f(1) and f(7)=30. What is f(0)?', [2,6,0,4], 'The inputs are equally spaced. If f(1)=a, the outputs are a, 3a, and 5a, so a=6. The slope is 4.'],
  ['systems', 'The system y=(h−3)x+7 and 6x−2y=9 has no solution. What is h?', 6, 'Parallel lines must share slope 3. The two intercepts differ, so h−3=3.'],
  ['linearTwo', 'For the line 3x+5y=30, the x-intercept is multiplied by 2 and the y-intercept is decreased by 2. What is the slope of the line through the new intercepts?', ['−1/5','−5','−2/5','−1/2'], 'The new intercepts are (20,0) and (0,4). Their slope is −4/20.'],
  ['inequalities', 'A system requires 2x+y≤14 and y≥x+2. What is the greatest possible x?', [4,6,8,12], 'Then 2x+(x+2)≤14. Equality is possible at x=4, y=6.'],
  ['linear', 'A distributor charges the same flat fee on every shipment and a constant rate per kilogram. For masses of 18 and 42 kg, the totals were $77 and $137. What is the fee as a percentage of the 18-kg shipment total, rounded to the nearest whole percent?', [42,32,58,55], 'The rate is 60/24=$2.50 per kg. The flat fee is $32, or about 42% of $77.'],
  ['systems', 'For constants a and b, the equations ax+by=14 and 10x−6y=35 have infinitely many solutions. What is a+b?', 1.6, 'The first equation is 2/5 times the second, so a=4 and b=−2.4.'],
  ['inequalities', 'The solution to |2x−9|≤7 is a closed interval. How long is the interval?', [7,14,8,6], 'The endpoints satisfy 2x−9=−7 or 7, so x ranges from 1 to 8.'],
  ['nonlinearEq', 'Two positive solutions to x²−bx+48=0 have ratio 3:1. What is b?', 16, 'If the roots are r and 3r, then 3r²=48. The roots are 4 and 12, whose sum is b.'],
  ['equivalent', 'For x>0, simplify (√(x³) / x²) raised to the fourth power.', ['1/x²','1/x','x²','1/x⁸'], 'The inner exponent is 3/2−2=−1/2. Multiplying by 4 gives −2.'],
  ['nonlinearFn', 'The graph of y=f(x) has maximum 18 at x=−5. What is the x-coordinate of the maximum of y=3f(2x+1)−4?', [-3,-2,-5,50], 'The vertical transformation preserves the location in terms of the input to f. Solve 2x+1=−5.'],
  ['nonlinearEq', 'For positive x, x+√x=42. What is x?', 36, 'Set u=√x. Then u²+u−42=0, so u=6 and x=36.'],
  ['nonlinearFn', 'An exponential function g obeys g(2)=81 and g(5)=24. If g(x)=Ab^x, what is b?', ['2/3','8/27','3/2','1/3'], 'The three-input ratio is 24/81=8/27. Its cube root is 2/3.'],
  ['equivalent', 'For x≠3 and x≠−3, simplify (x³−27)/(x²−9).', ['(x²+3x+9)/(x+3)','(x²+9)/(x+3)','(x²+3x+9)/(x−3)','x−3'], 'Factor the difference of cubes and the difference of squares, then cancel x−3.'],
  ['nonlinearEq', 'The polynomial x³−4x²−x+4 factors as (x−4)(x²−1). What is the distance between its smallest and largest real roots?', [5,3,4,6], 'The roots are −1, 1, and 4. The largest minus the smallest is 5.'],
  ['probability', 'A report lists 40 first-year students, of whom 18 take art. It also lists 60 returning students, of whom 24 take art. For a student chosen at random from the art group, what is the probability of being first-year?', ['3/7','9/20','9/50','2/5'], 'There are 42 art students, of whom 18 are first-year. Reduce 18/42.'],
  ['distributions', 'A group has mean 61. Each observation is tripled and then decreased by 8. What is the new mean?', 175, 'The mean undergoes the same affine transformation: 3×61−8.'],
  ['inference', 'A survey estimates that 48% support a plan, with margin of error 4 percentage points. A second survey estimates 53%, with margin of error 3 points. What is the overlap of the reported intervals?', ['50% through 52%','49% through 57%','44% through 56%','No overlap'], 'The intervals are 44–52% and 50–56%. Their intersection is 50–52%.'],
  ['triangles', 'Two similar triangles have perimeters 45 and 75. The larger has an area of 200. What is the smaller area?', [72,120,125,80], 'The side-length ratio is 3/5. Multiply 200 by (3/5)².'],
  ['circles', 'The circle x²+y²−10x+6y=15 has center (h,k). What is its radius?', 7, 'Complete the squares: (x−5)²+(y+3)²=49.'],
  ['trig', 'In a right triangle, tan θ=5/12 for an acute angle θ. What is cos θ?', ['12/13','5/13','5/12','12/5'], 'The side ratio is 5-12-13; cosine is adjacent over hypotenuse.'],
  ['rates', 'A printer produces 42 pages in 70 seconds. At that rate, how many pages does it produce in 5 minutes?', [180,126,210,150], 'Use rate 3/5 pages per second and multiply by 300 seconds.'],
  ['equivalent', 'If p+q=14 and pq=33, what is p²+q²?', [130,163,196,262], 'Subtract 2pq from (p+q)², giving 196−66.'],
];

function makeModule(rows, key, difficulty) {
  const scored = rows.slice(0, 20);
  scored.splice(11, 0, rows[20]);
  scored.splice(14, 0, rows[21]);
  return scored.map(([skill, prompt, keyOrChoices, explanation], index) => {
    const item = { id: 'mock-b3-math-' + key + '-' + (index + 1), skill, prompt, explanation,
      level: difficulty === 'Hard' && index < 3 ? 'Medium' : difficulty };
    if (!Array.isArray(keyOrChoices)) return { ...item, answer: keyOrChoices };
    const choices = keyOrChoices.map(String);
    const answer = (index * 3 + key.length) % 4;
    choices.splice(answer, 0, choices.shift());
    const choiceReasons = choices.map((choice, at) => at === answer ? explanation :
      `${choice} does not satisfy the calculation. ${explanation}`);
    return { ...item, choices, answer, choiceReasons };
  });
}

export const newMath = { math1: makeModule(core, 'core', 'Medium'), math2Lower: makeModule(lower, 'lower', 'Easy'),
  math2Upper: makeModule(upper, 'upper', 'Hard') };

const modelItem = newMath.math2Lower.find(item => item.skill === 'models');
modelItem.prompt = 'For an input of 3, what is the observed mass minus the predicted mass, in grams?';
modelItem.figure = {
  type: 'table', title: 'Observed and predicted mass',
  description: 'The rows show observed and predicted mass at three inputs.',
  headers: ['Input', 'Observed mass (grams)', 'Predicted mass (grams)'],
  rows: [[1, 8, 8], [2, 11, 10], [3, 15, 12]],
};
