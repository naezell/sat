// Original student-produced responses. Each problem uses a distinct setup within its skill.
const problems = {
  inequalities: [
    ['A venue charges $180 plus $14 per attendee. A second venue charges $300 plus $9 per attendee. A club has a $690 budget and needs the second venue to be strictly cheaper than the first. How many positive whole-number attendance counts satisfy both requirements?', 19, 'The second costs less when 300 + 9n < 180 + 14n, so n > 24. Its cost fits the budget when n ≤ 43. The integers 25 through 43 give 19 counts.'],
    ['For how many integer values of x is (3x − 2)/4 less than (2x + 9)/5 and (x − 1)/3 greater than or equal to −2?', 12, 'Multiplying the first inequality by 20 gives 15x − 10 < 8x + 36, or x < 46/7. The other gives x ≥ −5. There are 12 integers from −5 to 6.'],
    ['A student buys 28 tickets, some for $7 and the rest for $11. At least twice as many $7 tickets as $11 tickets are bought, and at least $224 is spent. What is the greatest possible amount spent, in dollars?', 232, 'With x expensive tickets the count rule is 28 − x ≥ 2x, so x ≤ 9. Cost is 196 + 4x, which increases with x. At x = 9 the cost is $232, meeting the minimum.'],
    ['A scale reads 4.8 kilograms when a package is placed on it. The scale always reads 0.3 kilogram above the true weight. Identical inserts weighing 0.17 kilogram each are added. The true weight must be less than 7 kilograms. What is the greatest number of inserts?', 14, 'The initial true weight is 4.5. Solve 4.5 + 0.17n < 7 to get n < 250/17. The largest integer is 14.'],
  ],
  percentages: [
    ['A jacket is marked up 25% from cost and then discounted by 12% from its marked price. The sale price is $16 above cost. What was the cost in dollars?', 160, 'The sale multiplier is 1.25 × 0.88 = 1.10. Ten percent of cost is $16, so cost is $160.'],
    ['At a school, 40% of the students are juniors. A total of 35% of all students attended a meeting, including 20% of the juniors. What percent of the students who are not juniors attended?', 45, 'Junior attendees account for 0.40 × 0.20 = 0.08 of the school. The remaining attendees account for 0.35 − 0.08 = 0.27. Divide by the nonjunior share 0.60 to get 45%.'],
    ['From January to February a quantity increased by p percent. From February to March it decreased by 20%. The March quantity was 6% below January. What is p?', 17.5, 'The two multipliers give (1 + p/100)(0.8) = 0.94. Divide by 0.8 to get 1.175, so p = 17.5.'],
    ['A tank holds 60 liters of a solution that is 30% salt by volume. After some uniformly mixed solution is removed, the tank is filled back to 60 liters with pure water. The new solution is 21% salt. How many liters were removed?', 18, 'The tank now has 0.21 × 60 = 12.6 liters of salt, down from 18. The removed solution contained 5.4 liters of salt, so its volume was 5.4/0.30 = 18 liters.'],
  ],
  linearTwo: [
    ['A line passes through (−3, 8) and (5, −4). It intersects the x-axis at (a, 0). What is a?', 7 / 3, 'The slope is −12/8 = −3/2. The equation is y = −3x/2 + 7/2. Setting y to zero gives x = 7/3.'],
    ['The line 4x + 3y = 24 and the line kx − 8y = 40 are perpendicular. What is k?', 6, 'The first slope is −4/3. The second slope is k/8. Perpendicular slopes multiply to −1, so k/8 = 3/4 and k = 6.'],
    ['A line intersects the positive x-axis and positive y-axis. Its y-intercept is twice its x-intercept, and the triangle formed by the line and the two axes has area 81. What is the y-intercept?', 18, 'If the intercepts are a and 2a, the triangle area is a². Thus a = 9 and the y-intercept is 18.'],
    ['The line y = mx + b passes through (2, 9). Reflecting the line across the x-axis gives a line through (8, 3). What is b?', 13, 'The original line passes through (8, −3). Its slope is (−3 − 9)/(8 − 2) = −2, giving b = 9 + 4 = 13.'],
  ],
  linearFunctions: [
    ['For a linear function f, f(2x + 1) = 12x − 5 for every real x. What is f(4)?', 13, 'Set 2x + 1 = 4, so x = 1.5. Then f(4) = 12(1.5) − 5 = 13.'],
    ['Linear functions f and g satisfy f(0) = 12, f(8) = 32, g(0) = 30, and g(8) = 34. For what input x does f(x) equal g(x)?', 9, 'The slopes are 20/8 and 4/8. The equations agree when 12 + 2.5x = 30 + 0.5x, or x = 9.'],
    ['The linear function f has f(−2) = 13 and f(6) = −7. A new function g is defined by g(x) = 2f(x − 3) + 4. What is g(0)?', 35, 'The slope of f is −20/8 = −2.5. Moving from −2 to −3 raises the output to 15.5, so g(0) = 2(15.5) + 4 = 35.'],
    ['The average of f(−4) and f(10) is 18 for a linear function f. Also, f(8) exceeds f(2) by 15. What is f(−1)?', 8, 'The average equals the value at the midpoint, so f(3) = 18. The slope is 15/6 = 2.5, and moving four units left gives 18 − 10 = 8.'],
  ],
};

export const hardCoverageMath = Object.entries(problems).flatMap(([skill, rows]) =>
  rows.map(([prompt, answer, explanation], index) => ({
    id: `hard-coverage-${skill}-${index + 1}`, skill, level: 'Hard', prompt, answer, explanation,
  })));
