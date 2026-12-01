const families = {
  nonlinearEq: [
    ['If √(3x + 40) = x, what is x?', 8, 'Squaring gives x² − 3x − 40 = (x − 8)(x + 5) = 0. The radical is nonnegative, so check x = 8 in the original equation.', 'Graph y = sqrt(3x + 40) and y = x. Read the x-coordinate and substitute.'],
    ['What real number x satisfies √(4x + 45) = x?', 9, 'After squaring, (x − 9)(x + 5) = 0. Only x = 9 has a nonnegative right side and satisfies the original equation.', 'Plot both original expressions. Read the x-coordinate and substitute.'],
    ['The curve y = x² − 10x + 14 and the line y = 3x − 8 intersect at two points. What is the sum of their x-coordinates?', 13, 'The intersection equation is x² − 13x + 22 = (x − 2)(x − 11) = 0. The x-values sum to 13.', 'Add the x-coordinates, not the y-coordinates.'],
    ['The equation √(5x + 30) = x − 4 has one real solution. What is its value?', 14, 'Squaring gives x² − 13x − 14 = (x − 14)(x + 1) = 0. The right side requires x ≥ 4, so only x = 14 works.', 'Graph the original sides to avoid retaining an extraneous root.'],
  ],
  equivalent: [
    ['For every x, (2x + 3)(x + a) − (x − 1)² = x² + 15x + 14. What is a?', 5, 'The constant term 3a − 1 equals 14. Substituting a = 5 also gives the required x coefficient, 2a + 5 = 15.', 'Evaluate both expressions at x = 0 to find a. Expand to verify the identity.'],
    ['For every x, (3x + 2)(x + b) − (x − 2)² = 2x² + 18x + 4. What is b?', 4, 'The constants give 2b − 4 = 4. With b = 4, the x coefficient 3b + 6 equals 18.', 'At x = 0 the equality is 2b − 4 = 4. Check all coefficients after solving for b.'],
    ['A student subtracts (x − 4)² from x² + bx + 13. After simplification, the remaining expression has the form 14x + k. What is b?', 6, 'Subtract x² − 8x + 16 to obtain (b + 8)x − 3. Therefore b + 8 = 14 and b = 6.', 'Expand the square or compare the difference at two different inputs to isolate the linear coefficient.'],
    ['For every x, (2x − 1)(x + b) + 2(x + 5) = 2x² + 15x + 3. What is b?', 7, 'The constant term 10 − b equals 3, so b = 7. The x coefficient 2b + 1 is 15.', 'Compare constant terms first.'],
  ],
  systems: [
    ['The lines 4x + 3y = 43 and 3x − 2y = 11 intersect at (x, y). What is 2x − y?', 9, 'Multiply the first equation by 2 and the second by 3, then add to get 17x = 119. Thus x = 7 and y = 5, so 2x − y = 9.', 'Graph both lines. Use both coordinates of (7, 5) in the requested expression.'],
    ['The solution to 5x + 2y = 46 and 2x − 3y = −12 is (x, y). What is 3x − y?', 10, 'Multiply the first equation by 3 and the second by 2, then add to get 19x = 114. Thus x = 6 and y = 8, so 3x − y = 10.', 'Graph the equations, read (6, 8), and evaluate the expression.'],
    ['Point (x, y) lies on both 5x − 2y = 9 and 4x + 3y = 21. What is x + 2y?', 9, 'Multiplying by 3 and 2 respectively and adding gives 23x = 69, so x = 3 and y = 3. Then x + 2y = 9.', 'Confirm which linear combination is requested before reporting an answer.'],
    ['A point satisfies 2x + 5y = 29 and 3x − 2y = −4. What is 4y − x?', 18, 'Multiply by 2 and 5 respectively and add to get 19x = 38. Then x = 2 and y = 5, so 4y − x = 18.', 'Use the intersection coordinates in the stated order.'],
  ],
  nonlinearFn: [
    ['A greenhouse model is G(t) = 18(2)^(t/3) + 12 for t ≥ 0. At what value of t does the model predict G(t) = 156?', 9,
      'Subtract 12 and divide by 18 to get 2^(t/3) = 8 = 2³. Thus t/3 = 3 and t = 9.',
      'Graph y = 18(2)^(x/3) + 12 and y = 156. Read the x-coordinate of the intersection.'],
    ['A detector’s output is D(t) = 7(3)^(t/2) − 5 for t ≥ 0. At what value of t is D(t) = 184?', 6,
      'Add 5 and divide by 7 to get 3^(t/2) = 27 = 3³. Thus t/2 = 3 and t = 6.',
      'Graph the function and a horizontal line at y = 184. Read the input at the intersection.'],
    ['A model F(x) = a(2)^x + b gives F(2) = 35 and F(4) = 107. What is F(5)?', 203,
      'The difference 107 − 35 equals a(16 − 4), so a = 6. The first point gives b = 11, and F(5) = 6(32) + 11 = 203.',
      'Account for the vertical offset before applying the growth factor.'],
    ['The function H(t) = 243(1/3)^(t/2) + 4 gives the modeled reading t hours after an experiment began. How many hours does it take the modeled reading to reach 5?', 10,
      'After subtracting 4, the signal must equal 1. Since 243 = 3⁵, the exponent t/2 must be 5, so t = 10.',
      'Graph y = H(x) and y = 5. Check the intersection using the power of three.'],
  ],
};

const id = (skill, index) => 'calc-repair-' + skill.toLowerCase() + '-' + (index + 1);
export const methodSkills = Object.keys(families);
export const methodPairs = methodSkills.map(skill => [id(skill, 0), id(skill, 1)]);
export const methodRepairItems = Object.entries(families).flatMap(([skill, rows], familyIndex) =>
  rows.map(([prompt, answer, explanation, methodTip], index) => ({
    id: id(skill, index), skill, level: 'Hard', prompt, answer, explanation, methodTip,
    topic: index < 2 ? 'repair' : 'repair-retest',
    ...(index < 2 ? { pair: methodPairs[familyIndex] } : {}),
  })));
