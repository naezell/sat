export const extraLessons = {
  inequalities: {
    title: 'Turn a budget into an inequality',
    intro: 'Translate the limit, solve it, then test the allowed whole number and its neighbor.',
    problem: 'A trip costs $67 plus $14 per passenger. The budget is $190. What is the maximum number of passengers?',
    steps: ['“At most” gives 67 + 14p ≤ 190.', 'Isolate the variable to get p ≤ 123/14.', 'Eight is allowed and nine is not. The answer is 8 passengers.'],
    cue: 'Test the whole numbers on both sides of the cutoff.',
  },
  equivalent: {
    title: 'Match coefficients and simplify powers',
    intro: 'Choose a rewrite that exposes the part you need. Use coefficient matching when two expressions agree for every allowed input.',
    problem: 'The expression (x + a)(2x − 3) is equivalent to 2x² + 7x − 15. Find a.',
    steps: ['Expand to 2x² + (2a − 3)x − 3a.', 'Match the constant terms: −3a = −15, so a = 5.', 'Check the remaining coefficient, 2(5) − 3 = 7.'],
    cue: 'Check both expressions over their stated domain.',
  },
  nonlinearFn: {
    title: 'Read quadratics and exponential functions',
    intro: 'Identify which part of the function encodes the requested quantity. Look for a vertex or a growth multiplier before expanding.',
    problem: 'A ball’s height is h(t) = −4(t − 3)² + 40 meters. When is the height greatest, and how high is it?',
    steps: ['The square is at least zero. Multiplying by −4 makes the term nonpositive.', 'The term is zero at t = 3, so the maximum occurs after 3 seconds.', 'At that time the height is 40 meters. The input 3 and output 40 answer different questions.'],
    cue: 'Mark whether the question asks for an input, an output, or a multiplier.',
  },
  percentages: {
    title: 'Use multipliers for percent change',
    intro: 'Write each change as a multiplier. Reverse a change by dividing by its multiplier.',
    problem: 'A $160 item is discounted by 25%, then the sale price rises by 20%. Find the final price.',
    steps: ['A 25% reduction leaves a multiplier of 0.75.', 'A 20% increase adds a multiplier of 1.20 on the new base.', '160 × 0.75 × 1.20 = 144, so the final price is $144.'],
    cue: 'Use the current amount as the base for each successive percentage.',
  },
  distributions: {
    title: 'Use sums to answer questions about means',
    intro: 'Convert means into totals before combining groups or replacing a value.',
    problem: 'The mean of 8 scores is 17. The mean of a separate group of 12 is 23. Find the mean of all 20.',
    steps: ['The first sum is 8 × 17 = 136.', 'The second is 12 × 23 = 276.', 'The combined sum is 412. Divide by 20 to get 20.6.'],
    cue: 'Multiply each mean by its group size before combining.',
  },
  trig: {
    title: 'Label the sides before using trig ratios',
    intro: 'Relative to the named angle, label opposite, adjacent, and hypotenuse before choosing the ratio.',
    problem: 'In a right triangle, sin A = 8/17 for an acute angle A. Find tan A.',
    steps: ['A representative triangle has opposite side 8 and hypotenuse 17.', 'The adjacent leg is √(17² − 8²) = 15.', 'Tangent is opposite over adjacent, so tan A = 8/15.'],
    cue: 'Write O, A, and H relative to the specific angle named.',
  },
  boundaries: {
    title: 'Find the sentence boundary',
    intro: 'Read on both sides of the blank. Identify complete clauses before choosing punctuation.',
    problem: 'The crew finished the roof repairs ____ the inspector scheduled a walkthrough.',
    steps: ['“The crew finished the roof repairs” can stand alone.', '“The inspector scheduled a walkthrough” can also stand alone.', 'A period or semicolon can join the ideas. A comma alone creates a splice.'],
    cue: 'Check whether each side can stand alone before picking punctuation.',
  },
  evidence: {
    title: 'Choose evidence that answers the exact claim',
    intro: 'Identify the outcome, comparison, and conditions in the claim. Prefer the finding that directly supplies those details.',
    problem: 'A new filter removed 64% of particles, while the old filter removed 41% under the same conditions. Which finding supports the claim that the new version removed more?',
    steps: ['Underline the outcome: percentage of particles removed.', 'Identify the needed comparison: new and old under the same conditions.', 'The results 64% versus 41% directly support the claim. A description of how the filters were installed would describe the setup.'],
    cue: 'Match the choice to the claim’s outcome and comparison.',
  },
};

const mathRows = {
  inequalities: [
    ['A tour charges $55 plus $12 per ticket, and a club has $202. What is the maximum number of tickets?', 12, 'Solve 55 + 12t ≤ 202. Twelve tickets cost $199, and thirteen cost $211.'],
    ['A box weighs 7 kg empty. Each sample adds 2.5 kg. If the loaded box can weigh at most 29 kg, what is the largest number of samples?', 8, 'There are 22 kg available. Eight samples add 20 kg and nine add 22.5 kg.'],
    ['A club needs at least $300 and already has $72. Each sale adds $19. How many sales are required at minimum?', 12, 'The gap is 228 dollars, and 228/19 is exactly 12.'],
    ['A van carries at most 625 kg. Existing cargo is 154 kg. Each additional crate weighs 38 kg. How many crates can be added?', 12, 'The remaining 471 kg covers 12 crates weighing 456 kg, but not 13 weighing 494 kg.'],
    ['A team must collect at least 150 items. It has 29 and collects 14 more per day. What is the minimum number of additional days?', 9, 'The gap is 121. Eight days yield 112, while nine yield 126.'],
    ['A password service charges $24 monthly plus $3.50 per seat. The monthly limit is $83. What is the maximum whole number of seats?', 16, 'The variable budget is $59. Sixteen seats cost $56, while seventeen cost $59.50.'],
    ['A bike earns points that start at 86 and decrease by 7 after each fault. What is the greatest number of faults that leaves at least 51 points?', 5, 'Solve 86 − 7f ≥ 51. The allowed decrease is at most 35 points, or 5 faults.'],
  ],
  equivalent: [
    ['For every x, (x + a)(3x + 2) = 3x² + 20x + 12. What is a?', 6, 'The constant is 2a = 12. The linear term then has coefficient 3(6) + 2 = 20.'],
    ['For positive x, x⁷(x³)² / x⁴ = xⁿ. What is n?', 9, 'Compute 7 + 3(2) − 4 = 9.'],
    ['For every x, (2x + c)(x − 5) = 2x² − 7x − 15. What is c?', 3, 'The constant gives −5c = −15. The linear coefficient c − 10 is then −7.'],
    ['For every x, (ax − 4)(x + 3) = 5x² + 11x − 12. What is a?', 5, 'The leading coefficient is a, which equals 5. The linear coefficient 3a − 4 is 11.'],
    ['For positive x, (x⁴)³/(x²·x⁵) equals xⁿ. Find n.', 5, 'Divide powers by subtracting exponents: 12 − 2 − 5 = 5.'],
    ['The expressions (x + a)(x − 4) and x² + 5x − 36 agree for every real x. Find a.', 9, 'Match −4a = −36 and verify the coefficient a − 4 = 5.'],
    ['For positive t, (t^(5/2)·√t)/tⁿ equals t. Find n.', 2, 'The numerator exponent is 5/2 + 1/2 = 3. To leave exponent 1, subtract 2.'],
  ],
  nonlinearFn: [
    ['The function f(x) = 3(x − 4)² − 11 has a minimum. What is the minimum output?', -11, 'At x = 4 the square is zero, giving the smallest possible output of −11.'],
    ['A quantity is modeled by 500(1.3)ᵗ, with t in years. By what percent does it increase per year?', 30, 'A multiplier of 1.3 adds 0.30 of the current value, or 30%.'],
    ['For f(x) = −(x + 6)² + 13, at what value of x does f reach its maximum?', -6, 'The square becomes zero at x = −6, which gives the largest output.'],
    ['The function f(x) = 2(x + 3)² + 8 has a minimum. What is the input at its minimum?', -3, 'The positive square term is minimized by setting x + 3 = 0.'],
    ['A company’s expected remaining inventory is modeled by 640(0.75)ᵗ, with t in weeks. What percent is lost each week?', 25, 'The coefficient 0.75 keeps 75% each week. The other 25% is lost.'],
    ['For f(x) = −2(x − 5)² + 26, what is f(8)?', 8, 'Substitute x = 8 to get −2(3²) + 26 = 8.'],
    ['A population is 810(1/9)^(t/4), where t is in months. By what factor does it change every two months? Enter a fraction.', 1/3, 'A two-month increment adds 1/2 to the exponent. The factor is the square root of 1/9.'],
  ],
  percentages: [
    ['An $84 ticket is discounted by 25%. What is the sale price in dollars?', 63, 'The buyer pays 75% of the price. Multiply 84 by 0.75.'],
    ['A workshop spends $96 after a 20% discount. What was the original price in dollars?', 120, 'If P is the original price, 0.80P = 96, so divide by 0.80.'],
    ['A $200 price rises by 10% and then falls by 20%. What is the final price in dollars?', 176, 'Use two successive multipliers, 1.10 and 0.80. Their product times 200 is 176.'],
    ['An item costs $96 before a 25% discount. A 5% sales tax applies to the sale price. What is the final price in dollars?', 75.6, 'The sale price is $72. The tax multiplier gives 72(1.05) = $75.60.'],
    ['An account rose to $138 after a 15% increase. What was its value before the increase, in dollars?', 120, 'The new amount is 1.15 times the old one. Then 138/1.15 = 120.'],
    ['A budget shrinks by 10% and then grows by 30% of its reduced value. If it began at $400, what is the final budget?', 468, 'The first step leaves $360 and the second gives 360(1.30) = 468.'],
    ['A price fell from $250 to $185. By what percentage did it decrease? Enter the percent as a number.', 26, 'The decrease is $65. Relative to $250, it is 65/250 = 0.26, or 26%.'],
  ],
  distributions: [
    ['Five values have mean 18. Four of them are 8, 13, 20, and 24. What is the fifth?', 25, 'The total is 90. The known values sum to 65, leaving 25.'],
    ['Three measurements have mean 14 and seven others have mean 24. What is the overall mean?', 21, 'The combined total is 3(14) + 7(24) = 210 over ten observations.'],
    ['A data set of 6 values has mean 11. A seventh value of 24 is added. What is the new mean? Enter a fraction.', 90/7, 'The total increases from 66 to 90. The new number of values is 7.'],
    ['A set of 12 values averages 15. Two values, 14 and 22, are removed. What is the mean of the 10 remaining values?', 14.4, 'Subtract 36 from the original total of 180. The remaining 144 divided by 10 is 14.4.'],
    ['A seven-value data set has mean 16. After replacing the value 8, the mean is 19. What value replaced it?', 29, 'The total rises by 7(19 − 16) = 21. Add 21 to the removed value of 8.'],
    ['Four readings average 23 and six readings average 33. What is the overall average?', 29, 'The sum is 4(23) + 6(33) = 290. Divide by ten readings.'],
    ['A set of five scores has mean 26. The lowest score is 14. If it is removed, what is the mean of the remaining four?', 29, 'The total drops from 130 to 116. Dividing 116 by 4 gives 29.'],
  ],
  trig: [
    ['In a right triangle, angle A is opposite the 9-unit leg and the hypotenuse is 15. What is sin A?', .6, 'The ratio opposite over hypotenuse is 9/15, or 3/5.'],
    ['In a right triangle, cos B = 5/13 for acute B. What is sin B? Enter a fraction.', 12/13, 'The opposite side is √(13² − 5²) = 12, so the sine is 12/13.'],
    ['In a right triangle, the side opposite angle C has length 7 and the adjacent leg has length 24. What is tan C? Enter a fraction.', 7/24, 'Tangent is opposite divided by adjacent, or 7/24.'],
    ['In a right triangle, sin A = 20/29 for acute A. What is tan A? Enter a fraction.', 20/21, 'The adjacent side is √(29² − 20²) = 21. Tangent is 20/21.'],
    ['The legs of a right triangle are 6 and 8. Angle A is opposite the shorter leg. What is cos A?', .8, 'The hypotenuse is 10, and the adjacent leg is 8, giving 8/10.'],
    ['In a right triangle, tan A = 3/4 and the adjacent leg measures 16 centimeters. What is the hypotenuse, in centimeters?', 20, 'The opposite leg is (3/4)(16) = 12. The legs 12 and 16 give a hypotenuse of 20.'],
    ['An acute angle A in a right triangle satisfies cos A = 12/37. What is sin A? Enter a fraction.', 35/37, 'The opposite leg is √(37² − 12²) = 35. Sine equals 35/37.'],
  ],
};

const boundaries = [
  ['The loading dock closes at ____ team moved its last delivery to the east gate, where a second employee could receive and label the boxes after the main office closed.', ['five; the', 'five, the', 'five the', 'five and, the'], 'A semicolon joins the two independent clauses.'],
  ['The workshop includes three basic ____ measuring fabric, cutting straight seams, and checking the fit. Participants can then repeat any of the techniques on materials they brought from home.', ['lessons:', 'lessons;', 'lessons.', 'lessons and'], 'A colon introduces the list after a complete clause.'],
  ['The greenhouse experiment, which began in ____ compares the growth of two varieties planted in nearby beds. Staff water the beds equally and measure the plants at the end of each week.', ['March,', 'March', 'March;', 'March:'], 'The comma closes the nonessential clause begun by the comma before “which.”'],
  ['The walking route was ready for the ____ the printed guide still needed a final revision to include the detour near the town’s old rail bridge, which was closed for resurfacing.', ['festival, but', 'festival,', 'festival but,', 'festival, but,'], 'Two complete clauses can be joined by a comma followed by “but.”'],
  ['Measurements were logged every ____ the report shows results at four-hour intervals. The researchers made the summary table shorter so that readers could compare the two sites on a single page.', ['hour; however,', 'hour, however,', 'hour however,', 'hour however;'], 'A semicolon separates the independent clauses. A comma follows “however.”'],
  ['The list of new exhibit dates was ____ staff forwarded it to the volunteer coordinator, who used the revised schedule to update the sign at the entrance and the online calendar.', ['complete; the', 'complete, the', 'complete the', 'complete; although the'], 'The semicolon joins two independent clauses. Adding “although” turns the second clause into a dependent clause.'],
  ['The archive selected two items for the opening ____ an illustrated map and a handwritten letter. The curator placed both near the entrance so visitors could learn why the town had moved its ferry landing.', ['display:', 'display;', 'display.', 'display and'], 'The colon correctly introduces a list after a complete clause.'],
];

const evidence = [
  ['A school tested whether a class reminder improved the return of library books. Without the reminder, 18 of 30 books came back on time. With it, 24 of 30 came back on time.', ['More books came back on time when a reminder was sent.', 'Each condition involved 30 books.', 'The reminder was sent by the school.', 'Some books were returned in both conditions.'], 'The counts compare on-time returns with and without a reminder.'],
  ['Two kinds of mulch were tested in equally sunny beds over three dry days. Soil beneath straw retained 67% of its initial moisture. Soil beneath wood chips retained 54%.', ['The straw-covered soil retained a greater percentage of its starting moisture.', 'The beds were exposed to similar sunlight.', 'The trial took place over three dry days.', 'Both treatments retained over half their initial moisture.'], 'The comparative retention percentage addresses which mulch retained more moisture.'],
  ['A coach argues that an earlier warm-up helps beginners more than returning players. In a trial, first-year players improved by 12 seconds on a timed drill, while returning players improved by 3 seconds.', ['First-year players improved by 12 seconds compared with 3 seconds for returning players.', 'Players took part in a timed drill.', 'Returning players improved by three seconds.', 'The coach selected an earlier warm-up.'], 'The strongest evidence directly compares improvement in the two groups.'],
  ['A town suspects slower cars help pedestrians cross more often. At the same crossing, cars yielded to 12 people in a 20-minute period before a lower speed limit and to 18 people during a comparable period after it.', ['Drivers yielded to six more pedestrians during the same-length observation after the change.', 'Both observations took place at the same crossing.', 'The crossing was observed for twenty minutes at a time.', 'The first period had twelve yields.'], 'The difference in the outcome under comparable observation periods addresses the claim.'],
  ['A pottery studio expected rapid drying to increase cracking. Of 24 bowls left in moving air, 10 cracked. Of 24 bowls covered to dry slowly, 3 cracked. All bowls were made from one batch of clay.', ['More bowls cracked under rapid drying than under slow drying.', 'The project used one batch of clay.', 'Each group contained 24 bowls.', 'A few bowls cracked after slow drying.'], 'The comparison between the groups directly tests the prediction.'],
  ['An equipment supplier claims an updated sensor recorded more usable samples in fog but no extra samples in clear weather. A technician compared the two versions over equal sampling intervals.', ['In fog, usable results rose from 20 to 31; in clear weather, both versions produced 35.', 'In clear weather, usable results rose from 20 to 31; under fog, both versions produced 35.', 'The two sensor tests used equal sampling intervals.', 'The updated sensor produced 31 usable results in fog but the older unit was not tested in fog.'], 'Only the first choice supports both parts of the claim, including the stable result in clear weather.'],
  ['Designers predicted low shelves would speed up book retrieval without affecting check-out time. They timed both tasks in the same room before and after lowering the shelves.', ['Retrieval averaged eight seconds less afterward, while check-out time stayed at 21 seconds.', 'Both tasks were timed in the same room.', 'Retrieval averaged eight seconds more after the shelves were lowered.', 'Check-out time dropped a few seconds, while retrieval was unchanged.'], 'The evidence needs to show faster retrieval alongside stable check-out time.'],
];

const checkingHint = {
  inequalities: 'Write the inequality and test a whole number on either side of the cutoff.',
  equivalent: 'Rewrite the expressions and match the relevant terms or powers.',
  nonlinearFn: 'Read the vertex or multiplier, then check whether the question asks for an input or output.',
  percentages: 'Write a multiplier for each change and identify its base.',
  distributions: 'Turn each mean into a total before adding or removing values.',
  trig: 'Label the sides relative to the named angle, then choose the ratio.',
  boundaries: extraLessons.boundaries.cue,
  evidence: extraLessons.evidence.cue,
};

const buildItem = (skill, index, details) => ({
  id: `lesson-${skill}-${index + 1}`, skill, guided: index < 3,
  level: index >= 5 ? 'Hard' : 'Medium', hint: checkingHint[skill], ...details,
});

function readingItems(skill, rows) {
  const prompt = skill === 'boundaries'
    ? 'Which choice completes the text according to Standard English conventions?'
    : 'Which choice most directly supports the claim or expectation in the passage?';
  return rows.map(([passage, keys, explanation], index) => {
    const choices = [...keys];
    const [correct] = choices.splice(0, 1);
    const answer = (index + 1) % 4;
    choices.splice(answer, 0, correct);
    return buildItem(skill, index, { passage, prompt, choices, answer, explanation });
  });
}

export const extraLessonItems = [
  ...Object.entries(mathRows).flatMap(([skill, rows]) => rows.map(([prompt, answer, explanation], index) =>
    buildItem(skill, index, { prompt, answer, explanation }))),
  ...readingItems('boundaries', boundaries),
  ...readingItems('evidence', evidence),
];
