const rows = [
  ['linear', 'A shuttle ride costs $19 plus $2.25 per mile. The ride costs $46 in total. How many miles was the ride?', 12,
    'Subtract the fixed fee to get $27 in mileage charges. Dividing by $2.25 gives 12 miles.'],
  ['percentages', 'A store raises a price of $125 by 16% and then reduces the new price by 10%. What is the final price, in dollars?', 130.5,
    'The increases and decreases use different bases: 125(1.16)(0.90) = 130.50.'],
  ['circles', 'A circle with center (4, −7) passes through (10, 1). What is its radius?', 10,
    'The horizontal and vertical changes are 6 and 8. The distance is √(6² + 8²) = 10.'],
  ['nonlinearFn', 'An account is modeled by A(t) = 960(0.64)^(t/8), where t is in years. What percent is lost every four years?', 20,
    'Four years adds 1/2 to the exponent. The factor is √0.64 = 0.8, so the account loses 20%.'],
  ['inequalities', 'A field trip can cost at most $520. The bus costs $126 and each student adds $17 in fees. What is the maximum number of students?', 23,
    'There is $394 available for fees. Twenty-three students cost $391, while twenty-four would cost $408.'],
  ['systems', 'A gardener buys 26 seed packets. Herb packets cost $4 and flower packets cost $7. The total cost is $143. How many are flower packets?', 13,
    'Twenty-six herb packets would cost $104. The difference is $39, and each flower packet adds $3, so there are 13.'],
  ['distributions', 'Ten readings were reported with a mean of 32. One reading of 58 should have been recorded as 43. What is the corrected mean?', 30.5,
    'The original sum is 320. Correcting the error lowers the sum by 15 to 305. Divide by 10.'],
  ['trig', 'In a right triangle, sin A = 9/41 for an acute angle A. What is tan A? Enter a fraction.', 9/40,
    'With an opposite leg of 9 and hypotenuse of 41, the adjacent leg is √(41² − 9²) = 40. The tangent is 9/40.'],
  ['equivalent', 'For every x, (3x + p)(x − 7) = 3x² − 17x − 28. What is p?', 4,
    'Match the constant −7p = −28 and verify the middle coefficient p − 21 = −17.'],
  ['nonlinearEq', 'The line y = 8x + k intersects y = x² + 21 at exactly one point. What is k?', 5,
    'Set x² + 21 = 8x + k. Completing the square gives (x − 4)² = k − 5, so one intersection requires k = 5.'],
];

export const pacingItems = rows.map(([skill, prompt, answer, explanation], index) => ({
  id: `pace-${index + 1}`, skill, prompt, answer, explanation, level: index < 5 ? 'Medium' : 'Hard',
}));
