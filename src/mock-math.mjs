// Each row contains a skill, a prompt, an independently checkable key, and a solution.
// Four-choice items supply three distractors. Numeric-entry items omit them.
const core = [
  ['linear', 'What value of x satisfies 5x − 9 = 21?', 6, 'Add 9 to get 5x = 30, then divide by 5.', 2, 4, 30],
  ['percentages', 'A store reduced a $75 price by 12%. What is the reduced price in dollars?', 66, 'The reduced price is 75(1 − 0.12) = 66.', 63, 67, 84],
  ['triangles', 'Two interior angles of a triangle measure 43° and 68°. What is the measure of the third angle, in degrees?', 69, 'The three measures sum to 180°, so subtract 43° and 68°.'],
  ['equivalent', 'Which expression is equivalent to 3(2x − 5) − 2(x + 4)?', '4x − 23', 'Distribute to get 6x − 15 − 2x − 8, then combine like terms.', '4x − 7', '8x − 23', '8x − 7'],
  ['linearFunctions', 'A line has slope −4 and contains (3, 9). What is its y-intercept?', 21, 'Use y = −4x + b. At x = 3, 9 = −12 + b, so b = 21.', 3, 5, 12],
  ['probability', 'A drawer holds 8 green, 5 red, and 7 blue pencils. One pencil is drawn at random. What is the probability that it is not red?', '3/4', 'Fifteen of the twenty pencils are green or blue, so 15/20 = 3/4.', '1/4', '2/5', '7/20'],
  ['nonlinearFn', 'The function f(x) = 2(x − 5)² + 3 is defined for all real x. What is its minimum output?', 3, 'The square is nonnegative and equals 0 at x = 5. The output there is 3.', 0, 2, 5],
  ['systems', 'Tickets for a play cost $9 for adults and $5 for children. A group buys 18 tickets for $130. How many adult tickets did it buy?', 10, 'If all 18 were child tickets, the total would be $90. The $40 difference is $4 per adult ticket, so there are 10.', 8, 9, 11],
  ['circles', 'A circle has circumference 26π. What is its area?', '169π', 'The radius is 26π/(2π) = 13, so the area is π(13²).', '13π', '26π', '676π'],
  ['nonlinearEq', 'What is the negative solution of x² + 2x = 35?', -7, 'Rearrange to x² + 2x − 35 = (x + 7)(x − 5) = 0. The negative solution is −7.'],
  ['linearTwo', 'A line through (2, −4) is parallel to y = 3x + 5. Which equation describes the line?', 'y = 3x − 10', 'The slope is 3. Substitution gives −4 = 6 + b, so b = −10.', 'y = 3x − 4', 'y = −3x + 2', 'y = (1/3)x − 14/3'],
  ['distributions', 'A set contains the values 4, 11, 15, 18, and k. If the mean is 14, what is k?', 22, 'The five values sum to 70. The four given values sum to 48, leaving 22.'],
  ['nonlinearFn', 'A culture initially contains 240 cells and grows exponentially. Its size increases by 50% every 2 hours. Which expression models its size after h hours?', '240(1.5)^(h/2)', 'The time in two-hour growth periods is h/2. Each full period multiplies the size by 1.5.', '240(0.5)^(h/2)', '240(1.5)^(2h)', '240 + 120h'],
  ['inequalities', 'A shuttle company charges $38 plus $14 per passenger. A club has at most $233 for the shuttle. What is the greatest number of passengers the club can pay for?', 13, 'The passenger budget is $195. Thirteen fares cost $182 and fourteen cost $196.', 12, 14, 15],
  ['trig', 'In a right triangle, tan A = 7/24 for one acute angle A. What is sin A?', '7/25', 'A representative triangle has legs 7 and 24 and hypotenuse 25. Sine is opposite divided by hypotenuse.', '7/24', '24/25', '25/7'],
  ['equivalent', 'The expression 3x(x − 2) − (x − 2)(x + 1) can be written as (x − 2)(2x − b) + 4(x − 2). What is b?', 5, 'Factor out x − 2 on the left to obtain (x − 2)(2x − 1). The right side is (x − 2)(2x − b + 4), so −b + 4 = −1.'],
  ['systems', 'A workshop fills 16 cartons with a total of 68 jars. Each carton holds either 3 or 8 jars, and all cartons are full. How many cartons hold 8 jars?', 4, 'If every carton held 3 jars, the total would be 48. Each 8-jar carton adds 5 jars, so the extra 20 jars require 4 such cartons.', 3, 5, 6],
  ['models', 'A linear model predicts 44 liters at t = 3 and 20 liters at t = 9. At what value of t does it predict 32 liters?', 6, 'The rate is −4 liters per unit. Falling 12 liters below the first value takes 3 units, so t = 6.', 4, 5, 7],
  ['nonlinearEq', 'For what value of k does the line y = 4x + k meet the parabola y = x² + 8 in exactly one point?', 4, 'Equate both expressions and complete the square: (x − 2)² = k − 4. There is exactly one real solution when k = 4.'],
  ['linearFunctions', 'For a linear function g, g(2) = 13 and g(6) = 27. What is g(−2)?', -1, 'An increase of 4 in input increases output by 14. Moving backward from 2 to −2 reduces 13 by 14.'],
  ['nonlinearEq', 'Which value of x satisfies √(2x + 8) = x?', 4, 'Since x ≥ 0, square both sides to obtain x² − 2x − 8 = 0. Its solutions are 4 and −2; only 4 satisfies the original equation.', -2, 2, 8],
  ['area', 'A box with a square base has height 9 cm and volume 576 cm³. What is the total surface area, in cm², of the closed box?', 416, 'The base area is 576/9 = 64, so the side is 8. The two bases and four sides give 2(64) + 4(8)(9) = 416.', 288, 352, 448],
];

const lower = [
  ['linear', 'What value of x satisfies 7x + 4 = 39?', 5, 'Subtract 4, then divide 35 by 7.', 4, 6, 7],
  ['rates', 'A machine fills 42 containers in 7 minutes at a constant rate. How many does it fill in 13 minutes?', 78, 'The rate is 42/7 = 6 containers per minute. Multiply by 13.', 56, 72, 84],
  ['equivalent', 'Which expression is equivalent to 4(a + 3) + 3a?', '7a + 12', 'Distribute and add the a terms: 4a + 12 + 3a = 7a + 12.', '7a + 3', '7a + 7', '12a + 3'],
  ['triangles', 'The angles of a triangle measure x°, 52°, and 76°. What is x?', 52, 'Angle measures in a triangle sum to 180°. Subtract 52 and 76.'],
  ['linearFunctions', 'If h(x) = 4 − 3x, what is h(−6)?', 22, 'Substitute −6: 4 − 3(−6) = 4 + 18 = 22.', -22, -14, 10],
  ['percentages', 'An order of 160 notebooks increased by 15%. How many notebooks are in the new order?', 184, 'The increase is 0.15(160) = 24. Add that to 160.', 136, 175, 190],
  ['nonlinearEq', 'Which is the positive solution of x² = 81?', 9, 'The solutions are 9 and −9; the positive one is 9.', 8, 18, 40.5],
  ['systems', 'If x + y = 14 and x − y = 2, what is x?', 8, 'Add the equations to get 2x = 16, giving x = 8.', 6, 7, 9],
  ['area', 'A rectangular mural is 12 feet wide and 7 feet tall. A solid rectangular panel 3 feet wide and 2 feet tall covers an area entirely within the mural. What area of the mural remains visible, in square feet?', 78, 'The full area is 84 and the covered area is 6, so 78 remains.', 72, 80, 90],
  ['nonlinearFn', 'For f(x) = (x + 3)² − 4, what is f(−1)?', 0, 'At x = −1, the square is 2² = 4. Subtracting 4 gives 0.'],
  ['linearTwo', 'A line contains (1, 6) and (4, 15). What is its slope?', 3, 'The slope is (15 − 6)/(4 − 1) = 9/3 = 3.', 2, 4, 9],
  ['distributions', 'What is the median of the numbers 18, 12, 21, 7, and 9?', 12, 'Order the data as 7, 9, 12, 18, 21. The middle value is 12.'],
  ['equivalent', 'For x ≠ 0, what is x⁹ / x⁴?', 'x⁵', 'Subtract the denominator exponent from the numerator exponent.', 'x²', 'x¹³', 'x³⁶'],
  ['inequalities', 'Which inequality gives every solution of 3x − 11 < 10?', 'x < 7', 'Add 11 to both sides, then divide by positive 3 to obtain x < 7.', 'x > 7', 'x < −1/3', 'x > −1/3'],
  ['circles', 'The diameter of a circle is 20 meters. What is its radius, in meters?', 10, 'The radius is half the diameter.', 5, 15, 40],
  ['nonlinearEq', 'The solutions to (x − 2)(x + 9) = 0 are 2 and what other number?', -9, 'Set x + 9 = 0 to obtain −9.'],
  ['systems', 'A shop sells small bags for $3 and large bags for $8. It sells 20 bags for $95 total. How many large bags did it sell?', 7, 'If all were small, revenue would be $60. Each large bag contributes $5 more. The difference is $35, so there are 7.'],
  ['probability', 'There are 10 blank cards and 6 stamped cards in a box. One card is chosen at random. What is the probability that it is stamped?', '3/8', 'Six of sixteen cards are stamped, and 6/16 simplifies to 3/8.', '3/5', '5/8', '1/6'],
  ['nonlinearFn', 'A bicycle bought for $500 loses 20% of its value each year. Which expression gives its value after t years?', '500(0.8)ᵗ', 'The retained fraction each year is 0.8, so multiply by 0.8 once per year.', '500(0.2)ᵗ', '500(1.2)ᵗ', '500 − 20t'],
  ['linearFunctions', 'A linear function increases its output by 5 whenever its input increases by 1. Its output at x = 0 is −2. What is its output at x = 7?', 33, 'The function is 5x − 2. For x = 7 the output is 35 − 2 = 33.', 31, 35, 37],
  ['equivalent', 'Which expression is equivalent to (n + 4)(n + 6)?', 'n² + 10n + 24', 'Distribute: n² + 6n + 4n + 24 = n² + 10n + 24.', 'n² + 24', 'n² + 10n + 10', 'n² + 24n + 10'],
  ['trig', 'In a right triangle with hypotenuse 17 and a leg of length 8 adjacent to angle A, what is cos A?', '8/17', 'Cosine equals the length of the adjacent leg divided by the hypotenuse.', '8/15', '15/17', '17/8'],
];

const upper = [
  ['linear', 'If (3/4)(x − 8) + 5 = (1/2)(x + 3), what is x?', 10, 'Multiply by 4: 3x − 24 + 20 = 2x + 6. Subtract 2x and add 4 to get 10.', -10, 2, 14],
  ['rates', 'A pump working alone fills an empty tank in 12 minutes. A drain working alone empties the full tank in 20 minutes. Both operate at constant rates. How many minutes does it take to fill the empty tank with the pump and drain operating together?', 30, 'The net rate is 1/12 − 1/20 = 1/30 of the tank per minute.', 8, 16, 32],
  ['equivalent', 'For t > 0, which expression is equivalent to (t^(3/2) · t²) / √t?', 't³', 'Add the exponents in the numerator and subtract 1/2: 3/2 + 2 − 1/2 = 3.', 't²', 't^(7/2)', 't⁴'],
  ['triangles', 'The parallel bases of a trapezoid measure 12 and 20 units. Its two legs are extended past the shorter base until they meet. The perpendicular distance from that point to the shorter base is 9 units. What is the height of the trapezoid, in units?', 6, 'The two triangles with the same apex are similar, with base ratio 20/12. The longer base is 9(20/12) = 15 units from the apex. The trapezoid’s height is 15 − 9 = 6.'],
  ['linearFunctions', 'Let f and g be linear, with f(2) = 7, f(5) = 19, g(2) = 11, and g(5) = 14. At what value of x is f(x) = g(x)?', '10/3', 'The slopes are 4 and 1, so f(x) = 4x − 1 and g(x) = x + 9. Equating them gives 3x = 10.', '4/3', '3', '11/3'],
  ['percentages', 'A budget first increases by p% and then decreases by the same p%, with p > 0. The final budget is 91% of the original. What is p?', 30, 'Let r = p/100. The combined multiplier is (1 + r)(1 − r) = 1 − r² = 0.91. Thus r = 0.30.'],
  ['nonlinearEq', 'For which positive k does x² − kx + 36 = 0 have two real solutions with the larger equal to four times the smaller?', 15, 'Write the roots as r and 4r. Their product gives 4r² = 36. Since the larger is four times the smaller, both are positive, giving 3 and 12. Their sum is k = 15.', 9, 12, 18],
  ['systems', 'A line passes through (3, 0) and (0, 7). The first equation of a system represents this line. The second equation has the form ax + 3y = c. If every point on the line solves both equations, what is c?', 21, 'The point (0, 7) satisfies the second equation, so c = 3(7) = 21. The other intercept then gives 3a = 21, consistent with the same line.', 15, 18, 27],
  ['circles', 'The circle x² + y² − 6x + 8y = 0 is tangent to a horizontal line below its center. What is the y-intercept of that line?', -9, 'Completing the square gives (x − 3)² + (y + 4)² = 25. The center’s y-coordinate is −4 and the radius is 5, making the lower tangent y = −9.', -5, -4, 1],
  ['nonlinearFn', 'A quadratic function has zeros −1 and 7, and f(1) = −36. What is the minimum value of f?', -48, 'Use f(x) = a(x + 1)(x − 7). At x = 1, −12a = −36 so a = 3. The axis is x = 3 and f(3) = 3(4)(−4) = −48.'],
  ['linearTwo', 'A line with positive slope passes through (2, 5) and is perpendicular to the line that passes through (−3, 8) and (1, 2). What is its y-intercept?', '11/3', 'The other slope is −6/4 = −3/2. The perpendicular slope is 2/3. Then b = 5 − (2/3)·2 = 11/3.', '7/3', '13/3', '8'],
  ['distributions', 'A data set of 8 numbers has mean 16. Two values, 10 and 21, are removed. One new number is added. The resulting seven values have mean 18. What number was added?', 29, 'The original sum is 128. After the removals it is 97. The new sum must be 126, so the added value is 29.', 19, 26, 33],
  ['equivalent', 'For every real x, (ax + b)(x − 3) = 4x² − 7x − 15. What is a + b?', 9, 'Match coefficients: a = 4 and −3b = −15 gives b = 5. The linear coefficient b − 3a = −7 confirms the result.'],
  ['inequalities', 'A laboratory has a budget of $270 for exactly 14 vials. Standard vials cost $12 each and reinforced vials cost $27 each. What is the greatest number of reinforced vials it can buy?', 6, 'With r reinforced vials, the cost is 12(14 − r) + 27r = 168 + 15r. Then 15r ≤ 102, so the largest whole number is 6.', 5, 7, 8],
  ['trig', 'In a right triangle, the legs are 9 and 12 units. Let A be the angle opposite the 9-unit leg. What is the value of tan A + cos A?', '31/20', 'The hypotenuse is 15. Compute 9/12 + 12/15 = 3/4 + 4/5 = 31/20.', '27/20', '3/2', '23/15'],
  ['nonlinearEq', 'A graph of y = x² − 4x + 10 intersects y = 2x + c at x = 1 and x = 5. What is c?', 5, 'At x = 1, the parabola gives 7, so 2 + c = 7 and c = 5. At x = 5 both sides give 15.'],
  ['systems', 'One order includes 2 maps and 3 guidebooks for $98. A second order includes 5 maps and 2 guidebooks for $102. Prices are constant. What is the cost of 4 maps, in dollars?', 40, 'Let m be the map price and g the guidebook price. Triple 5m + 2g = 102 and subtract twice 2m + 3g = 98. Then 11m = 110, so four maps cost $40.', 32, 44, 48],
  ['models', 'A quadratic model has the form P(t) = a(t − 4)² + b. Its predictions are P(0) = 82 and P(2) = 46. What is P(7)?', 61, 'Subtract the two equations 16a + b = 82 and 4a + b = 46 to get a = 3 and b = 34. Then P(7) = 9(3) + 34 = 61.', 52, 58, 70],
  ['nonlinearFn', 'A monitoring unit records a background signal of 8 counts plus a signal from a sample. The sample signal doubles every 2 hours. The unit records a total of 32 counts at hour 4 and 56 at hour 6. How many total counts does it record at hour 8?', 104, 'At hour 6, the sample contributes 56 − 8 = 48 counts. Two hours later that contribution doubles to 96, so the total is 104.'],
  ['linearFunctions', 'A linear function L satisfies L(3t + 2) − L(t − 4) = 8t + 24 for all real t. If L(0) = 7, what is L(5)?', 27, 'Writing L(x) = mx + 7 gives a difference of m(2t + 6). Matching the t coefficient gives m = 4, so L(5) = 27.', 19, 23, 31],
  ['nonlinearEq', 'Which value of x satisfies (x² − x − 6)/(x − 3) = 7?', 5, 'The numerator factors as (x − 3)(x + 2). For x ≠ 3, the equation reduces to x + 2 = 7, so x = 5.', -2, 3, 7],
  ['area', 'A cylindrical water tank has height 18 inches. A second cylinder has twice the radius and the same volume. What is the height of the second tank in inches?', '9/2', 'Doubling the radius quadruples the base area. To keep volume unchanged, divide the height by 4.', '3', '6', '9'],
];

function makeMath(items, prefix, difficulty) {
  return items.map(([skill, prompt, correct, explanation, ...choices], index) => {
    const answer = choices.length ? [2, 0, 3, 1, 3, 0, 2, 1][index % 8] : correct;
    if (choices.length) choices.splice(answer, 0, correct);
    return {
      id: `${prefix}-${String(index + 1).padStart(2, '0')}`, skill, prompt, answer, explanation,
      ...(choices.length ? { choices: choices.map(String) } : {}),
      level: difficulty(index),
      hint: 'Write down what the question asks for and check which quantities or equations you already know.',
    };
  });
}

export const mathForms = {
  math1: makeMath(core, 'math-core', index => index < 5 ? 'Easy' : index < 15 ? 'Medium' : 'Hard'),
  math2Lower: makeMath(lower, 'math-lower', index => index < 12 ? 'Easy' : 'Medium'),
  math2Upper: makeMath(upper, 'math-upper', index => index < 5 ? 'Medium' : 'Hard'),
};
