export const desmosCourse = {
  intersections: {
    title: 'Intersections and roots',
    goal: 'Graph both sides, locate the right point, and read the requested coordinate.',
    example: 'Find the y-coordinate of the rightmost intersection of y = x² − 3x − 5 and y = 2x + 9.',
    entries: ['y=x^2-3x-5', 'y=2x+9'],
    steps: ['Enter each expression on its own line. Select a curve and tap or click the intersection point.', 'Find the point on the right, (7, 23). Take the second coordinate because the question asks for y.', 'Check with 2(7) + 9 = 23. For a root, graph the expression and select where the graph meets the x-axis. A graph can touch the axis without crossing it.'],
    cue: 'Check which point and which coordinate the question asks for.',
    graph: 'roots',
  },
  systems: {
    title: 'Systems and unknown constants',
    goal: 'Find a solution graphically, then use coefficients to verify exact matching or parallel lines.',
    example: 'The lines y = 2x + 3 and y = kx − 2 never meet. Find k.',
    entries: ['y=2x+3', 'y=kx-2'],
    steps: ['Add a slider for k. Move it until the slopes appear to match.', 'Verify k = 2 by comparing the coefficients of x. The intercepts are 3 and −2, so the lines are distinct.', 'An intersection can be outside the current window. Use the slopes and intercepts to verify that the lines never meet.'],
    cue: 'Equal slopes and different intercepts mean parallel lines. Equal slopes and equal intercepts mean the same line.',
    graph: 'parameter',
  },
  tables: {
    title: 'Tables and functions',
    goal: 'Evaluate models and compare predictions without retyping the whole expression.',
    example: 'A model is f(t) = 120(1.5)ᵗ. Find the predicted value at t = 3.',
    entries: ['f(t)=120(1.5)^t', 'f(3)'],
    steps: ['Define the function once, then enter f(3) on the next line. The result is 405.', 'For multiple inputs, add a table. Enter inputs in the first column, such as x₁. Enter f(x₁) as the second column heading.', 'For an exponential pattern with equal input steps, compare ratios of neighboring outputs. For a linear pattern, compare their differences.'],
    cue: 'Match the input units and the requested output before entering the numbers.',
  },
  regression: {
    title: 'Fit and verify a linear model',
    goal: 'Use a data table to find the coefficients of a specified model, then check the requested prediction.',
    example: 'A line goes through (1, 9), (3, 17), and (5, 25). Predict the output at x = 7.',
    entries: ['x_1: 1, 3, 5 · y_1: 9, 17, 25', 'y_1 ~ m x_1 + b'],
    steps: ['Enter the points into a two-column Desmos table. Add the regression on a separate line.', 'Read m = 4 and b = 5. In a new line, evaluate 4(7) + 5.', 'The outputs change by 8 when the input changes by 2. Confirm that slope and substitute a given point before reporting 33.'],
    cue: 'Use the model specified by the question. Check whether it asks for a coefficient or a prediction.',
  },
  identity: {
    title: 'Use test values to screen equivalent expressions',
    goal: 'Rule out plausible choices quickly and verify the candidate as an exact identity.',
    example: 'For all x, (x + a)(2x − 5) = 2x² + 3x − 20. Find a.',
    entries: ['f(x)=(x+4)(2x-5)', 'g(x)=2x^2+3x-20'],
    steps: ['Set x = 0. The constant terms give −5a = −20 and a = 4.', 'Compare values of the two expressions on the calculator. A mismatch disproves a candidate.', 'Verify the candidate by expanding. The middle coefficient is 8 − 5 = 3 and the constant is −20.'],
    cue: 'Matching a few inputs is a check. Show that the coefficients match to prove equivalence.',
  },
  choice: {
    title: 'Choose the fastest reliable method',
    goal: 'Make a quick decision between algebra, Desmos, and checking with both.',
    example: 'Solve 5x − 12 = 23. Then decide how you would approach x² − 2x − 3 = 2.',
    entries: ['y=x^2-2x-3', 'y=2'],
    steps: ['For the first equation, add 12 and divide by 5. Two short arithmetic steps give x = 7.', 'For the second equation, the graph shows two intersections. Read their x-values or use algebra if you need exact radical forms.', 'During a mixed set, mark the method you actually used and check time and accuracy afterward.'],
    cue: 'Use the shortest reliable method and substitute to confirm the answer when a graph gives an approximation.',
  },
};

const rows = {
  intersections: [
    ['Medium','nonlinearEq','The graphs of y = x² − 4x − 4 and y = x + 10 intersect twice. What is the y-coordinate of the rightmost intersection?',17,'Equate the expressions to obtain (x − 7)(x + 2) = 0. At the rightmost intersection x = 7, so y = 17.','Graph both expressions. The rightmost point is (7, 17).'],
    ['Medium','nonlinearEq','What is the smaller zero of f(x) = x² + 4x − 21?',-7,'Factoring gives (x + 7)(x − 3), so the zeros are −7 and 3.','Graph y = x² + 4x − 21 and read the left intercept.'],
    ['Medium','nonlinearEq','The graphs y = x² + 2 and y = 18 cross twice. What is the distance between their intersection points?',8,'Solving x² = 16 gives x = −4 and 4. The points share a y-coordinate, so their distance is 8.','Read both x-values and subtract the smaller from the larger.'],
    ['Hard','nonlinearEq','What value of x satisfies √(x + 6) = x?',3,'Squaring gives x² − x − 6 = 0. The candidates are 3 and −2, but only 3 has the nonnegative right side required by the original equation.','Graph both original sides. This avoids treating a root of the squared equation as a valid answer.'],
  ],
  systems: [
    ['Easy','systems','If 2x + y = 13 and y = x + 1, what is y?',5,'Substitute to obtain 3x = 12, so x = 4 and y = 5.','Graph both equations and read the y-coordinate of (4, 5).'],
    ['Medium','systems','For which k do 4x − 3y = 12 and kx − 9y = 36 cover exactly the same line?',12,'Multiply the first equation by 3. The y coefficient and constant match the second equation, so k must be 12.','Use algebra for the exact coefficient match. A graph can confirm that the resulting lines overlap.'],
    ['Medium','systems','The lines y = kx − 6 and y = 3x + 2 have no intersection. Find k.',3,'The slopes must be equal and the intercepts are already different, so k = 3.','Compare slopes directly. A screen with no visible crossing does not by itself establish parallelism.'],
    ['Easy','linearTwo','The line y = mx − 3 passes through (2, 5). What is m?',4,'Substitute the point: 5 = 2m − 3, giving m = 4.','One substitution is quick. You can check it by plotting (2, 5) on y = 4x − 3.'],
  ],
  tables: [
    ['Easy','nonlinearFn','If f(x) = 3x² − 4x + 7, what is f(−2)?',27,'Substitute −2 to get 3(4) + 8 + 7 = 27.','Enter f(x)=3x²−4x+7, then f(−2). Keep the input negative.'],
    ['Medium','nonlinearFn','Let g(t) = 100(1.2)ᵗ. What is g(3) divided by g(1)?',1.44,'The exponent difference is 2, so the ratio is (1.2)² = 1.44.','Enter g(3)/g(1) after defining g. The exponent rule gives the same result.'],
    ['Medium','models','An exponential function has outputs 12, 18, and 27 at inputs 0, 1, and 2. What is the output at input 3?',40.5,'The ratio of neighboring outputs is 1.5. Then 27(1.5) = 40.5.','Define f(x)=12(1.5)^x and evaluate f(3). Equal input steps have equal output ratios.'],
    ['Medium','nonlinearFn','For h(x) = 2(x − 4)² + 9, how much greater is h(7) than h(4)?',18,'The values are 27 and 9, so the difference is 18.','Enter h(7)-h(4) after defining h. The requested value is the change in output.'],
  ],
  choice: [
    ['Easy','linear','What value of x solves 7x − 18 = 38?',8,'Add 18 to both sides and divide 56 by 7.','Algebra needs only two operations here.'],
    ['Medium','nonlinearEq','The graphs y = x² + x − 2 and y = 4 intersect twice. How much greater is the larger x-coordinate than the smaller one?',5,'Setting the expressions equal gives (x + 3)(x − 2) = 0. Then 2 − (−3) = 5.','Either factor or read the two x-values on the graph, then subtract.'],
    ['Easy','percentages','A $65 price rises by 16%. What is the new price in dollars?',75.4,'Multiply 65 by 1.16 to get 75.40.','A single multiplication is enough. Use the scientific or graphing calculator for the arithmetic if helpful.'],
    ['Hard','nonlinearEq','For what value of c does y = 8x + c meet y = x² + 14 in exactly one point?',-2,'Equate and complete the square: (x − 4)² = c + 2. Set c + 2 = 0 to get one real solution.','A slider can help visualize tangency. Completing the square gives an exact check.'],
  ],
  regression: [
    ['Medium','models','A linear model passes through (2, 9), (4, 15), and (6, 21). What does it predict at x = 10?',33,'The slope is 3 and the intercept is 3, so evaluate 3(10) + 3.','Put the points in a Desmos table and use y₁ ~ mx₁ + b. Verify the slope from any two points.'],
    ['Medium','models','A linear model passes through (0, 38), (4, 30), and (8, 22). What value of x gives a predicted output of 8?',15,'The model is y = 38 − 2x. Set the output to 8 and divide the difference of 30 by 2.','Fit the line, then graph y = 8 or solve for the input with algebra.'],
    ['Hard','models','The points (0, 20), (2, 45), and (4, 101.25) fit the model y = a·bˣ exactly with b > 0. What is b?',1.5,'At x = 0, a is 20. Then b² = 45/20 = 2.25, so b = 1.5.','Fit the stated model using y₁ ~ a b^(x₁) with b > 0. Check the positive square root.'],
    ['Medium','models','The points (−2, 5), (0, 11), and (2, 17) are on a line. By how much does its output change when the input rises by 5?',15,'The slope is 6/2 = 3. Multiply by the input change, 5.','A table regression returns slope 3. Multiply the slope by the given change in input.'],
  ],
  identity: [
    ['Medium','equivalent','If (x + c)(3x − 7) = 3x² + 8x − 35 for all x, what is c?',5,'Compare constants: −7c = −35. Verify the x coefficient is 3(5) − 7 = 8.','Use x = 0 to isolate c, then expand to verify.'],
    ['Hard','equivalent','For every x, (2x + p)(x + 4) = 2x² + 5x − 12. What is p?',-3,'Compare constants: 4p = −12. The middle coefficient 8 + p is 5.','Check the sign by evaluating at zero before expanding.'],
    ['Medium','equivalent','For all x, x² + kx + 49 = (x + 7)². What is k?',14,'Expanding gives x² + 14x + 49.','Zero cannot distinguish k here because the middle term disappears. Use x = 1 to find k, then expand.'],
    ['Medium','equivalent','For all x, (x − 3)(x + c) = x² + 4x − 21. What is c?',7,'Compare constants: −3c = −21. The x coefficient is c − 3 = 4.','Find c by substituting zero and verify the full expression by expansion.'],
  ],
  mixed: [
    ['Easy','systems','The lines y = 4x − 7 and y = −2x + 11 intersect. What is the y-coordinate of the intersection?',5,'Equate the expressions to get 6x = 18 and x = 3. Then y = 5.','Use the second coordinate of (3, 5). Equate the two expressions for y or graph both lines.'],
    ['Medium','nonlinearEq','The graphs y = x² − 7x + 6 and y = 6 intersect at x = 0 and at one other x-value. What is that other x-value?',7,'Equating gives x² − 7x = x(x − 7) = 0, so the second root is 7.','Factoring out x is quick. Graphing both sides verifies the other intersection.'],
    ['Easy','nonlinearFn','If f(x) = 25(1.4)ˣ, what is f(2)?',49,'Multiply 25 by (1.4)² = 1.96 to obtain 49.','Define f and enter f(2), or use direct calculator arithmetic.'],
    ['Easy','linear','What is the solution of 6x + 9 = 45?',6,'Subtract 9 and divide by 6.','Use two direct algebra steps.'],
    ['Medium','equivalent','For every x, (x + a)(3x − 4) = 3x² + 8x − 16. What is a?',4,'The constant term −4a equals −16. With a = 4, the coefficient 3a − 4 matches 8.','Compare coefficients for an exact identity. A few matching sample values are only a check.'],
    ['Hard','nonlinearEq','For what value of k does the line y = 6x + k intersect the parabola y = x² + 20 at a single point?',11,'Equating gives (x − 3)² = k − 11. One intersection requires k = 11.','Use the slider to visualize the condition and check the exact value by completing the square.'],
    ['Medium','systems','The equations x + 2y = 14 and 3x − 2y = 10 have one solution. What is x + y?',10,'Add to get 4x = 24, so x = 6. Then y = 4 and the requested sum is 10.','Elimination is short here. If you graph, add both coordinates after reading them.'],
    ['Medium','nonlinearEq','The curve y = x² − 4x + 8 intersects y = 13 twice. What is the difference between the larger and smaller x-coordinates?',6,'Rearrange to (x − 2)² = 9. The roots are 5 and −1, giving a difference of 6.','Graph both curves, then subtract the x-coordinates.'],
    ['Easy','models','A model h(x) = 18(1.5)ˣ has x-values 0, 1, and 2 in a table. What is the output for x = 2?',40.5,'Evaluate 18(1.5)² = 40.5.','Define h and enter h(2), or use h(x₁) for the output table column.'],
    ['Easy','linearTwo','A line has equation y = 3x + b and passes through (4, 3). What is b?',-9,'Substitute (4, 3) to get 3 = 12 + b, giving b = −9.','One substitution is direct. Graph y = 3x − 9 and the point to check.'],
    ['Medium','percentages','A $180 price is reduced by 15% and then by 10% of the reduced price. What is the final price in dollars?',137.7,'Apply separate multipliers: 180(0.85)(0.9) = 137.70.','Use one expression in the calculator and keep the separate multipliers visible.'],
    ['Hard','nonlinearEq','What positive value of x satisfies √(2x + 15) = x?',5,'Squaring gives (x − 5)(x + 3) = 0. Only 5 satisfies the original equation.','Graph the original square root and y = x, then check that the positive intersection is (5, 5).'],
  ],
};

export const calculatorItems = Object.entries(rows).flatMap(([topic, items]) => items.map(
  ([level, skill, prompt, answer, explanation, methodTip], index) => ({
    id: `calc-${topic}-${index + 1}`, topic, skill, prompt, answer, explanation, methodTip, level,
    hint: 'Identify exactly what the question asks for, then choose the shortest method that will give it.',
  }),
));

export function freshCalculatorItems(topic, attempts) {
  const seen = new Set(attempts.map(entry => entry.ref.trim().toLowerCase()));
  return calculatorItems.filter(item => item.topic === topic && !seen.has(item.id)).slice(0, topic === 'mixed' ? 6 : 4);
}

export function calculatorMethodStats(attempts) {
  return ['algebra', 'desmos', 'both'].flatMap(strategy => {
    const answered = attempts.filter(item => item.strategy === strategy && item.outcome !== 'skipped');
    if (!answered.length) return [];
    const timed = answered.filter(item => Number.isFinite(item.seconds) && item.seconds >= 0);
    return [{
      strategy,
      answered: answered.length,
      correct: answered.filter(item => item.outcome === 'correct' || item.outcome === 'guess').length,
      seconds: timed.length ? Math.round(timed.reduce((sum, item) => sum + item.seconds, 0) / timed.length) : null,
    }];
  });
}
