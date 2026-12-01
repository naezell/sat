// The second mock uses its own parameters and IDs.
const shapes = [
  ['linear', n => [`If ${n+3}x + 11 = ${(n+3)*(n+4)+11}, what is x?`, n+4, 'Subtract 11, then divide by the coefficient of x.']],
  ['equivalent', n => [`For all x, (x + a)(x − ${n+2}) = x² + 3x − ${(n+5)*(n+2)}. What is a?`, n+5, 'Compare the linear coefficients. Their difference must be 3.']],
  ['percentages', n => [`A pass costs $${80+20*n}. A surcharge of 15% is applied, then a coupon removes 20% of the updated price. What percent of the original price is charged?`, 92, 'Multiply the price factors 1.15 × 0.80 to obtain 0.92.']],
  ['triangles', n => [`The interior angles of a triangle are x°, (x + ${3*n})°, and (2x − ${3*n+4})°. What is x?`, 46, 'Their sum is 4x − 4, which equals 180.']],
  ['linearFunctions', n => [`A linear function has f(−2) = ${2*n+3} and f(4) = ${8*n+15}. What is f(1)?`, 5*n+9, 'The input 1 is the midpoint of −2 and 4, so average the two outputs.']],
  ['nonlinearEq', n => [`The solutions of x² − ${2*n+10}x + c = 0 differ by 6. What is c?`, (n+2)*(n+8), 'The roots sum to the opposite of the linear coefficient. Their midpoint is half that sum, and they lie 3 units on each side. Multiply the roots.']],
  ['systems', n => [`A shelf holds ${24+n} boxes. Each holds 4 or 9 jars. Together they hold ${4*(24+n)+5*(n+5)} jars. How many boxes hold 9 jars?`, n+5, 'Begin with four jars per box. Each box of nine contributes five more. Divide the excess by five.']],
  ['rates', n => [`A spool of ${24+3*n} meters of wire weighs ${8+n} grams. What is the mass in grams of a ${54+6*n}-meter piece of the same wire?`, (54+6*n)/3, 'Length divided by mass is 3 meters per gram. Divide the requested length by 3.']],
  ['nonlinearFn', n => [`The function f(x) = ${n+2}(x − ${n+3})² + ${n+7} has a minimum. What is f(${n+5}) minus that minimum?`, 4*(n+2), 'The minimum occurs where the square is zero. At the requested input the square is 2², and the additive constant cancels.']],
  ['circles', n => [`A circle has equation (x − ${n+2})² + (y + 4)² = ${(n+7)**2}. What is the y-coordinate of its highest point?`, n+3, 'Add the radius to the center’s y-coordinate of −4.']],
  ['linearTwo', n => [`A line of slope ${n+2} contains (3, ${5*n+12}). What is its y-intercept?`, 2*n+6, 'Substitute the given point into y = mx + b and subtract three times the slope.']],
  ['equivalent', n => [`For t > 0, t^${2*n+8} divided by (t^${n+3})² equals t raised to what power?`, 2, 'Double the exponent inside the denominator, then subtract that exponent from the numerator exponent.']],
  ['distributions', n => [`A set of 9 measurements has mean ${n+18}. The measurement ${n+12} is removed. What is the mean of the remaining 8 measurements?`, n+18.75, 'Multiply the original mean by 9. Subtract the removed value and divide by 8.']],
  ['inequalities', n => [`A van rental has a fixed cost of $${40+n}. It costs $7 per kilometer in addition. A traveler can spend at most $${40+n+7*(n+18)+5}. What is the greatest whole number of kilometers the traveler can afford?`, n+18, 'Subtract the fixed charge, divide by 7, and round down to a whole number.']],
  ['nonlinearEq', n => [`For what value of k does y = x² − ${2*n+8}x + k touch the x-axis at exactly one point?`, (n+4)**2, 'Complete the square. The constant must equal the square of half the linear coefficient.']],
  ['trig', n => [`A right triangle has legs of lengths ${3*(n+3)} and ${4*(n+3)}. What is the sine of the angle opposite the shorter leg?`, .6, 'The hypotenuse is five times the common scale factor. Divide the shorter leg by the hypotenuse.']],
  ['systems', n => [`The equations ${n+3}x + 4y = 12 and ${3*(n+3)}x + ky = 36 describe the same line. What is k?`, 12, 'The second equation is three times the first, so multiply the coefficient of y by three.']],
  ['nonlinearFn', n => [`A model starts at ${40+10*n} and multiplies by 1.44 every two months. By what percent does it increase per month if the monthly multiplier is constant?`, 20, 'Take the positive square root of 1.44 to get 1.20.']],
  ['probability', n => [`Of ${60+3*n} tagged turtles, ${15+n} were observed in spring. Exactly ${n+5} of those observed in spring were also seen in summer. How many spring sightings were of turtles not seen in summer?`, 10, 'Subtract the number in both groups from the spring group.']],
  ['linearFunctions', n => [`A linear function satisfies g(5) = ${2*n+16} and g(9) = ${6*n+32}. What is g(3)?`, 8, 'Divide the output change by four to find the slope. Then subtract twice that slope from g(5).']],
  ['nonlinearEq', n => [`What positive value solves √(x + ${(n+5)**2-(n+5)}) = x?`, n+5, 'Square both sides and factor. The positive root also satisfies the original radical equation.']],
  ['area', n => [`Two similar solids have corresponding heights ${n+2} cm and ${2*(n+2)} cm. The smaller has volume ${40+n} cm³. What is the larger volume in cubic centimeters?`, 8*(40+n), 'The length multiplier is two. Volume changes by its cube.']],
];

const advanced = {
  0: n => [`The equation (x − ${n})/3 + (x + 2)/5 = (${16*n-5*n+6}/15) is true for what value of x?`, 2*n,
    'Multiply both sides by 15. Collect the eight x terms and solve.'],
  2: n => [`A price is raised by ${n+12}% and then discounted by the same percentage of the increased price. By what percent is the final price below the original?`, (n+12)**2/100,
    'Multiply (1 + r)(1 − r), where r is the decimal rate. The decrease is r² of the original price.'],
  3: n => [`Two similar triangles have corresponding side lengths ${n+3} and ${2*(n+3)}. The larger triangle has an area ${3*(n+15)} greater than the smaller one. What is the smaller area?`, n+15,
    'The larger area is four times the smaller one. Their difference is three times the smaller area.'],
  6: n => [`One mixture contains 20% pigment by volume, and another contains 60%. How many liters of the 60% mixture are needed for ${5*(n+4)} liters of a 44% blend? Assume the volumes add.`, 3*(n+4),
    'The blend is 24 percentage points above 20%. That is 24/40 of the gap, so use 60% of the blend volume from the higher concentration.'],
  9: n => [`A circle has diameter endpoints (−${n}, 2) and (${n+6}, 10). The highest point lies on a horizontal tangent. What is the tangent’s y-intercept, rounded to the nearest tenth?`, Math.round((6+Math.hypot(n+3,4))*10)/10,
    'The midpoint has y-coordinate 6. Half of the diameter length is the hypotenuse found from half the horizontal and vertical differences. Add the radius to 6.'],
  11: n => [`For x > 0, which exponent of x makes (x^k · x^(3/2))² / √x equal x^${2*n+4}.5?`, n+1,
    'The exponent on the left is 2k + 3 − 1/2 = 2k + 2.5. Equate exponents and solve.'],
  14: n => [`The line y = ${2*n}x + c touches y = 2x² + ${n+10} in one point. What is c?`, n+10-n*n/2,
    'Subtract the line from the parabola. At the vertex x = n/2, the difference must be zero.'],
  18: n => [`At a workshop there are ${3*n+45} visitors, of whom ${n+15} have passes. Of those with passes, ${n+7} stayed for the final session. Exactly 12 without passes stayed for it. How many of the visitors without passes left before the final session?`, 2*n+18,
    'Subtract the number with passes from the total. Then subtract the 12 visitors without passes who stayed.'],
  21: n => [`A cone has volume ${n*12} cubic units. A second cone has 1.5 times the first cone’s radius and twice its height. What is the second volume?`, 54*n,
    'The volume factor is the square of the radius factor times the height factor, or 2.25 × 2 = 4.5.'],
};

// One scored data slot and one scored geometry slot become Advanced Math.
const replacements = {
  core: {
    7: ['nonlinearFn', 'A camera records 240 frames on its first cycle and 180 on its second. The count follows a geometric sequence. Which expression gives the count on cycle n, where n ≥ 1?', ['240(3/4)^(n−1)', '180(3/4)^(n−1)', '240(3/4)^n', '240 − 60(n−1)'], 'Multiply by 180/240 = 3/4 after each cycle. At n = 1, the exponent is zero.'],
    9: ['equivalent', 'Which expression equals (6z² − 13z + 6)/(3z − 2) for every z for which the quotient is defined?', ['2z − 3', '2z + 3', '3z − 2', '2z − 2'], 'Factor the numerator as (3z − 2)(2z − 3), then cancel for z ≠ 2/3.'],
  },
  lower: {
    7: ['nonlinearEq', 'For which value of x is √(x + 13) = 5?', ['12', '38', '−8', '25'], 'Square both sides to get x + 13 = 25, then subtract 13 and check.'],
    9: ['nonlinearFn', 'The model h(t) = 5 + 12(1/2)^t gives the temperature in degrees above a reference point, t hours after a cooling system turns on. What temperature does the model approach?', ['5', '0', '12', '17'], 'The exponential term approaches zero, so the constant 5 remains.'],
  },
  upper: {
    7: ['equivalent', 'For x > 0, which expression is equivalent to (x^(3/4) · x^(−1/2))³ divided by x^(1/4)?', ['x^(1/2)', 'x^(3/4)', 'x', 'x^(1/4)'], 'Inside the parentheses the exponents sum to 1/4. Raising to 3 gives 3/4, then division subtracts 1/4.'],
    9: ['nonlinearFn', 'A model of the form f(t) = k + ab^t gives f(0) = 19, f(1) = 13, and f(2) = 10. What is f(3)?', ['8.5', '7', '9', '5.5'], 'Consecutive differences are −6 and −3, so their ratio is b = 1/2. The next difference is −1.5.'],
  },
};

const distractorReasons = {
  core: {
    7: ['This gives 180 at the first cycle.', 'The first cycle would already have been multiplied by 3/4.', 'This subtracts a fixed amount instead of multiplying by a fixed ratio.'],
    9: ['The positive constant would give the wrong middle term.', 'This is the factor that cancels.', 'Multiplying by the denominator would give a constant of 4 instead of 6.'],
  },
  lower: {
    7: ['After squaring, subtract 13 instead of adding it.', 'This solves x + 13 = 5 without squaring the right side.', 'This is the value of x + 13, before subtracting 13.'],
    9: ['The exponential part approaches zero, but the constant remains.', 'This is the initial size of the decay term.', 'This is the initial model value at t = 0.'],
  },
  upper: {
    7: ['This omits subtracting the denominator exponent.', 'This is too large because the net exponent is 3/4 − 1/4.', 'This stops at the exponent inside the parentheses.'],
    9: ['This repeats the last difference of −3 instead of halving it.', 'The next change is −1.5, not −1.', 'This subtracts too much. The differences shrink by half each step.'],
  },
};
export function mathBank(branch, seed, revised = true) {
  return shapes.map(([skill, craft], index) => {
    const id = `mock-b-math-${branch}-${index+1}`;
    const level = branch === 'upper' ? 'Hard' : branch === 'lower' ? 'Easy' : 'Medium';
    const replacement = revised && replacements[branch][index];
    if (replacement) {
      const [skill, prompt, authored, explanation] = replacement;
      const answer = (index + seed) % 4;
      const choices = authored.slice(1);
      choices.splice(answer, 0, authored[0]);
      const choiceReasons = choices.map((choice, at) => at === answer ? explanation : distractorReasons[branch][index][authored.indexOf(choice) - 1]);
      return { id: id + '-revised', level, skill, prompt, explanation, choices, answer, choiceReasons };
    }
    const n = seed + index % 3;
    const [prompt, key, explanation] = (branch === 'upper' && advanced[index] ? advanced[index] : craft)(n);
    const item = { id, level, skill, prompt, explanation, family: 'mock-b-math-' + (branch === 'upper' && advanced[index] ? 'advanced-' : 'base-') + index };
    if ([2, 5, 8, 12, 16, 20].includes(index)) return { ...item, answer: key };
    const offset = Math.abs(key) > 5 ? 2 : .1;
    const answer = (index + seed) % 4;
    const choices = [key - offset, key + offset, key + 2*offset];
    choices.splice(answer, 0, key);
    return { ...item, choices: choices.map(value => String(Number(value.toFixed(5)))), answer };
  });
}
