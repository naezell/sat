import { skills } from './model.mjs';

export const conceptCards = {
  linear: {
    prompt: 'If 5(x − 2) = 3x + 8, what is the value of x − 2?',
    hint: 'Distribute the 5 across both terms. Underline the expression the question asks you to find.',
    answer: '7',
    why: 'Expand the left side → 5x − 10 = 3x + 8.\nSubtract 3x and add 10 → 2x = 18, so x = 9.\nEvaluate the requested expression → x − 2 = 7. Stopping at 9 gives the value of x alone.',
    tip: 'In Desmos, graph y=5(x-2) and y=3x+8. Read the x-coordinate of their intersection, then subtract 2.',
  },
  linearTwo: {
    prompt: 'A line passes through (2, 7) and (5, 1). What is the y-intercept of the line?',
    hint: 'Find the slope using the same point order in the numerator and denominator. Then use one point to find b in y = mx + b.',
    answer: '(0, 11)',
    why: 'Compute the slope → (1 − 7)/(5 − 2) = −2.\nSubstitute (2, 7) → 7 = −2(2) + b, so b = 11.\nAt the y-intercept, x = 0. Neither given point is on the y-axis.',
    tip: 'Check the equation in Desmos by graphing y=-2x+11 and entering both points. Both should lie on the line.',
  },
  systems: {
    prompt: 'A studio sold 14 passes. Day passes cost $8 and weekend passes cost $13. The total was $147. How many weekend passes did the studio sell?',
    hint: 'Let x count day passes and y count weekend passes. Write one equation for the number of passes and one for the revenue.',
    answer: '7 weekend passes',
    why: 'Count → x + y = 14. Revenue → 8x + 13y = 147.\nSubtract 8 times the count equation from the revenue equation → 5y = 35.\nSolve → y = 7. Each substitution of a weekend pass for a day pass adds $5, which is why we divide by 5.',
    tip: 'Graph x+y=14 and 8x+13y=147 in Desmos. Read the y-coordinate because y represents weekend passes.',
  },
  inequalities: {
    prompt: 'Solve −3(x − 2) > 12. Is the boundary value part of the solution?',
    hint: 'Divide both sides by −3. Think about what multiplying 2 < 4 by −1 does to their order.',
    answer: 'x < −2, with −2 excluded.',
    why: 'Divide by −3 and reverse the inequality → x − 2 < −4.\nAdd 2 → x < −2. The boundary is open because the original inequality is strict.\nCheck x = −3 → 15 > 12. Check x = −2 → 12 > 12 is false.',
    tip: 'The number line is shaded left of an open dot at −2. Test one point in the shaded region to catch a reversed inequality.',
  },
  linearFunctions: {
    prompt: 'A linear function satisfies f(3) = 19 and f(7) = 35. What is f(9)?',
    hint: 'Find how much the output changes when the input increases by one. Then start from the closer known point.',
    answer: '43',
    why: 'From x = 3 to x = 7, the output rises by 16 over 4 input units → 4 per unit.\nFrom x = 7 to x = 9, the input rises by 2 → the output rises by 8.\nf(9) = 35 + 8 = 43. Adding 16 again would move 4 input units, to x = 11.',
    tip: 'A constant rate lets you step from any known point directly to the target input.',
  },
  equivalent: {
    prompt: 'Simplify (x² − 16)/(x − 4) for x ≠ 4. What happens at x = 4 in the original expression?',
    hint: 'Factor the numerator as a difference of squares. Check the original denominator before canceling.',
    answer: 'x + 4 for x ≠ 4. The original expression is undefined at x = 4.',
    why: 'Factor → (x − 4)(x + 4)/(x − 4).\nCancel the common factor where it is nonzero → x + 4.\nAt x = 4 the original denominator is 0. Substituting 4 into the shortened expression would miss that restriction.',
    tip: 'A common factor can cancel. A single term inside a sum or difference cannot cancel on its own.',
  },
  nonlinearEq: {
    prompt: 'What is the greater solution to (2x − 5)² = 81?',
    hint: 'Two real numbers square to 81. Write an equation for each possibility.',
    answer: '7',
    why: 'Take both square-root cases → 2x − 5 = 9 or 2x − 5 = −9.\nSolve the two equations → x = 7 or x = −2.\nCompare the solutions → 7 is greater. The number 9 is a possible value of 2x − 5.',
    tip: 'Graph y=(2x-5)^2 and y=81 in Desmos. Read the rightmost intersection’s x-coordinate. Zoom out if a crossing is offscreen.',
  },
  nonlinearFn: {
    prompt: 'A quadratic function is given by h(t) = −2(t − 4)² + 18. What is its maximum value?',
    hint: 'The square is never negative. Find where it equals zero and check what the −2 does to every other value.',
    answer: '18',
    why: 'The expression −2(t − 4)² is at most 0.\nIt reaches 0 at t = 4, which gives the vertex (4, 18).\nThe maximum value is the output, 18. The input 4 tells when that maximum occurs.',
    tip: 'Graph y=-2(x-4)^2+18 in Desmos and select the vertex. Its y-coordinate gives the maximum value.',
  },
  rates: {
    prompt: 'A printer prints 54 pages in 9 minutes at a constant rate. How many seconds does it take to print one page?',
    hint: 'Write the unit rate with time on top and pages on the bottom. Convert minutes to seconds.',
    answer: '10 seconds per page',
    why: 'Convert the time → 9 minutes = 540 seconds.\nDivide time by pages → 540 seconds ÷ 54 pages = 10 seconds per page.\n54 ÷ 9 gives 6 pages per minute. That rate has the opposite orientation.',
    tip: 'Keep units in the calculation. The request “seconds for one page” gives the numerator and denominator.',
  },
  percentages: {
    prompt: 'A lamp that originally costs $250 is marked up 20%, then discounted 20% off the marked-up price. What is the final price?',
    hint: 'Multiply the original price by 1.20. Take the discount from the result of that step.',
    answer: '$240',
    why: 'Mark up → $250 × 1.20 = $300.\nDiscount → $300 × 0.80 = $240.\nThe markup is $50 and the discount is $60 because the two percentages have different bases.',
    tip: 'Write separate multipliers for successive changes. Here 1.20 × 0.80 = 0.96, so the final price is 96% of the original price.',
  },
  distributions: {
    prompt: 'A data set contains 2, 4, 4, 6, and 9. The value 9 is replaced with 24. Does the mean or the median change, and by how much?',
    hint: 'Track the middle position in the sorted list, then track the change in the total.',
    answer: 'The mean increases by 3. The median stays 4.',
    why: 'Middle position → the third value is 4 before and after.\nTotal → replacing 9 with 24 adds 15 to the sum.\nMean → the sum is still divided by 5, so the mean increases by 15 ÷ 5 = 3. The higher maximum has no effect on the middle position here.',
    tip: 'In Desmos, enter mean([2,4,4,6,24]) and median([2,4,4,6,24]) to check the updated measures.',
  },
  models: {
    prompt: 'A linear model ŷ = 4.5x + 12 predicts the attendance ŷ at an event from the number of posters x. At x = 8, the actual attendance is 52. Is the model above or below the actual attendance, and by how much?',
    hint: 'Substitute 8 into the model first. Compare its output with the measured value.',
    answer: 'The model is 4 people below the actual attendance.',
    why: 'Predicted attendance → 4.5(8) + 12 = 48.\nActual attendance → 52.\nThe residual is actual minus predicted → 52 − 48 = 4. A positive residual means the actual value is above the prediction.',
    tip: 'Label the two numbers “actual” and “predicted” before subtracting. That keeps the direction of the gap clear.',
  },
  probability: {
    prompt: 'Of 60 students, 24 play chess, 18 play an instrument, and 6 do both. If a randomly selected student plays chess, what is the probability that the student also plays an instrument?',
    hint: 'Restrict the group to students who play chess before counting how many satisfy both conditions.',
    answer: '6/24 = 1/4',
    why: 'Eligible group → the 24 students who play chess.\nFavorable outcomes → the 6 who play chess and an instrument.\nProbability → 6/24. Dividing by 60 would give the probability that an unrestricted choice plays both.',
    tip: 'Read “given” or “if” as an instruction to narrow the denominator.',
  },
  inference: {
    prompt: 'A random sample of students from one school estimates that 54% favor a later start. The reported margin of error is 5 percentage points. What range does this estimate give for all students at that school?',
    hint: 'Subtract and add 5 percentage points to the estimate. Keep the target population aligned with the sampling frame.',
    answer: '49% to 59% for students at that school.',
    why: 'Lower endpoint → 54% − 5 percentage points = 49%.\nUpper endpoint → 54% + 5 percentage points = 59%.\nThe surveyed students were randomly sampled from one school, so the interval estimates that school’s population. Applying it to the district would go beyond the sample.',
    tip: 'A margin in percentage points is added and subtracted directly. A margin of 5 percentage points differs from taking 5% of 54%.',
  },
  statisticalClaims: {
    prompt: 'Researchers randomly selected 300 employees at one company. Employees who chose standing desks reported fewer afternoon energy slumps than employees who chose seated desks. What conclusion does this design support?',
    hint: 'Who was randomly selected? Who decided which type of desk each participant used?',
    answer: 'The study supports an association between desk choice and reported slumps among employees at the company.',
    why: 'Random selection → the sampled group can inform conclusions about the company’s employees.\nSelf-selected desks → other differences between the groups might explain the pattern.\nThe study compares reports across the groups. A claim that standing desks caused fewer slumps would require stronger evidence.',
    tip: 'Random sampling helps you generalize. Random assignment helps you evaluate causation.',
  },
  area: {
    prompt: 'A storage bin is 2 feet long, 18 inches wide, and 1 foot tall. What is its volume in cubic feet?',
    hint: 'Convert the width to feet before multiplying the three dimensions.',
    answer: '3 cubic feet',
    why: 'Convert width → 18 inches ÷ 12 inches per foot = 1.5 feet.\nMultiply length × width × height → 2 × 1.5 × 1 = 3.\nFeet × feet × feet gives cubic feet. Using 18 alongside measurements in feet would mix units.',
    tip: 'Convert the lengths before calculating. Converting a volume afterward requires cubing the linear conversion factor.',
  },
  triangles: {
    prompt: 'Two triangles are similar. The sides of the smaller triangle are 6, 8, and 10. The longest side of the larger triangle is 25. What is the shortest side of the larger triangle?',
    hint: 'Match longest to longest first. Use the same scale factor for the pair of shortest sides.',
    answer: '15',
    why: 'Longest sides → 10 becomes 25, so the scale factor is 25/10 = 2.5.\nShortest sides → 6 becomes 6 × 2.5 = 15.\nAdding 15 to each side would change the side ratios. Similarity scales all lengths by the same factor.',
    tip: 'Make a two-column match before setting up a proportion. Corresponding sides have the same relative position or opposite angle.',
  },
  trig: {
    prompt: 'Triangle ABC has a right angle at C. If AC = 7 and BC = 24, what is sin A?',
    hint: 'From angle A, identify the opposite side. Use the Pythagorean theorem to find the hypotenuse.',
    answer: '24/25',
    why: 'Hypotenuse → AB = √(7² + 24²) = 25.\nFrom A, the opposite leg is BC, which is 24.\nSine is opposite over hypotenuse → 24/25. Using 7/25 would give cos A.',
    tip: 'Mark the reference angle before labeling the legs. The hypotenuse stays fixed, but opposite and adjacent switch when the reference angle switches.',
  },
  circles: {
    prompt: 'The equation (x + 3)² + (y − 2)² = 36 represents a circle. What are its center and radius?',
    hint: 'Find the point that makes both squares zero. The right side is the radius squared.',
    answer: 'Center (−3, 2), radius 6.',
    why: 'Set x + 3 = 0 and y − 2 = 0 to find the center → (−3, 2).\nTake the positive square root of 36 → 6.\nThe +3 appears in the expression x − (−3), which places the center to the left of the y-axis.',
    tip: 'Graph (x+3)^2+(y-2)^2=36 in Desmos. The left and right extremes have x-coordinates −9 and 3, with midpoint x = −3.',
  },
  central: {
    prompt: 'Volunteers on a city tree survey often recorded the same tree twice. The team added unique tags and received fewer duplicate reports the following month. An audit found that volunteers still missed some trees on narrow side streets.\nWhich summary keeps both the main improvement and its limit?',
    hint: 'Separate the problem the tags addressed from the problem the audit still found.',
    answer: 'The tags reduced duplicate reports, but the survey still missed some trees.',
    why: '“Fewer duplicate reports” gives the improvement.\n“Still missed some trees” gives the limit.\nA summary that says the count became complete would go beyond the passage.',
    tip: 'When a passage ends with a qualification, include it if it changes how the main result should be understood.',
  },
  evidence: {
    prompt: 'A botanist claims that pale pots kept soil cooler during the afternoon. At 2 p.m., soil temperatures were 25°C in pale pots and 29°C in dark pots. At 8 a.m., soil in both groups was 19°C. The groups received equal amounts of water.\nWhich finding most directly supports the claim?',
    hint: 'Look for the comparison that matches the time and the outcome in the claim.',
    answer: 'At 2 p.m., the pale pots’ soil measured 25°C while the dark pots’ soil measured 29°C.',
    why: 'Time match → 2 p.m. is in the afternoon.\nOutcome match → the pale pots’ soil was 4°C cooler.\nEqual watering describes the setup. It gives no temperature comparison on its own.',
    tip: 'Match the evidence to the stated comparison, including the groups, outcome, and time window.',
  },
  inferences: {
    prompt: 'Library cards could initially be renewed only at the front desk. The library added an online renewal option. The next month, front-desk renewals fell and total renewals rose.\nWhat can you infer about online renewals compared with the drop in front-desk renewals?',
    hint: 'Draw two groups, front-desk and online. If one fell and the total rose, how large did the new group have to be?',
    answer: 'The number completed online exceeded the drop in the number completed at the front desk.',
    why: 'A lower front-desk count pulls the total down.\nThe appearance of online renewals pulls the total up.\nSince the total rose, the added online renewals more than offset the decline. The passage gives no exact counts.',
    tip: 'Choose the conclusion that must follow from the stated relationship. Leave causes and exact amounts open if the text leaves them open.',
  },
  words: {
    prompt: 'The engineer tempered her enthusiasm for the faster motor after testing revealed that it required twice as much energy. In this sentence, what does “tempered” mean?',
    hint: 'Replace “tempered” with a simpler verb that fits what the energy result would do to her enthusiasm.',
    answer: 'Moderated or reduced in intensity.',
    why: '“Enthusiasm” is the thing she tempered.\nThe high energy demand gives her a reason to be more cautious about the speed gain.\n“Strengthened” can describe some uses of tempering metal, but it would reverse the effect implied here.',
    tip: 'Substitute your meaning back into the sentence and check whether the surrounding cause and effect still make sense.',
  },
  purpose: {
    prompt: 'In one pilot, painting rooftops white lowered indoor temperatures. “That building, however, had an uninsulated roof.” The researchers will next test buildings with insulated roofs.\nWhat does the quoted sentence do in the passage?',
    hint: 'Ask how the detail about the first building connects the observed result to the next test.',
    answer: 'It identifies a condition that may limit how broadly the pilot result applies.',
    why: 'Before → the pilot reports a cooling effect.\nQuoted sentence → the roof lacked insulation.\nAfter → the next test changes that condition. The sentence gives a reason to check whether the result extends to other buildings.',
    tip: 'For a function question, explain what the sentence contributes to the argument around it.',
  },
  connections: {
    prompt: 'Text 1\nInterviews capture workplace habits missing from written records. Historians should use interviews to reconstruct daily routines.\nText 2\nInterviews preserve valuable experiences, but memories can shift over time. Historians should compare interview accounts with other surviving evidence.\nHow would the author of Text 2 most likely respond to the recommendation in Text 1?',
    hint: 'Find what both authors value, then note the check that Text 2 adds.',
    answer: 'Use interviews to reconstruct routines, and corroborate their accounts with other evidence when possible.',
    why: 'Text 1 endorses interviews as a way to fill gaps in the written record.\nText 2 also values interviews and adds a concern about memory.\nSaying Text 2 would rule out interviews would ignore its explicit acknowledgment of their value.',
    tip: 'Write one sentence for each author’s position before describing their overlap or disagreement.',
  },
  synthesis: {
    prompt: 'Spring Grid was painted in 2012 using acrylic on brick. River Map was painted in 2019 using acrylic on concrete.\nWrite a sentence that emphasizes a similarity in the artists’ choice of paint.',
    hint: 'The goal specifies paint. Select the notes about material and leave the dates and surfaces out of your sentence.',
    answer: 'The artists of Spring Grid and River Map both used acrylic paint.',
    why: 'Goal → emphasize a similarity in paint.\nRelevant detail → both notes name acrylic.\nThe different dates and surfaces may be accurate details, but emphasizing them would shift the focus away from the shared paint.',
    tip: 'Read the writer’s goal before sorting the notes. Keep details that answer that goal.',
  },
  transitions: {
    prompt: 'The new ovens bake each tray faster. ___, the bakery still fills the same number of orders per hour because packaging is the slowest step.\nWhich transition fits? Choose “Therefore,” “However,” or “For example.”',
    hint: 'Would you normally expect faster baking to increase orders per hour? Compare that expectation with what actually happens.',
    answer: 'However,',
    why: 'Faster baking creates an expectation of higher output.\n“Still fills the same number” signals that the expectation was not met.\n“However” introduces that contrast. “Therefore” would imply that baking faster caused output to stay the same.',
    tip: 'Name the relationship between the ideas before evaluating individual transition words.',
  },
  boundaries: {
    prompt: 'The team expected the tide to rise ___ it moved the equipment inland. Can a comma or a semicolon fill the blank on its own?',
    hint: 'Check whether the words on each side can stand as a sentence.',
    answer: 'A semicolon.',
    why: '“The team expected the tide to rise” has its own subject and verb.\n“It moved the equipment inland” also has its own subject and verb.\nA semicolon can join these two independent clauses. A comma alone would form a comma splice.',
    tip: 'Test each side as its own sentence before choosing punctuation for a clause boundary.',
  },
  form: {
    prompt: 'The collection of maps and sketches ___ stored in a climate-controlled room. Which form fits the blank, “is” or “are”?',
    hint: 'Temporarily remove “of maps and sketches.” What noun is the verb agreeing with?',
    answer: 'is',
    why: 'Subject → “The collection” is singular.\nModifier → “of maps and sketches” describes the collection.\nRestored sentence → “The collection of maps and sketches is stored in a climate-controlled room.” The nearby plural nouns are inside the modifier.',
    tip: 'Find the head noun of the subject before checking agreement. The closest noun may belong to a modifying phrase.',
  },
};

const escapeText = value => value.replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);

const diagrams = {
  inequalities: ['Open circle at negative two, shaded to the left.', `
    <path d="M15 54 H300" stroke="#64756b"/><path d="M18 54 H150 M30 46 L18 54 L30 62" stroke-width="4"/>
    <circle cx="150" cy="54" r="6" fill="white" stroke-width="3"/>
    <text x="150" y="83">−2</text><text x="76" y="37">x &lt; −2</text>`],
  trig: ['Right triangle ABC. Opposite leg BC is 24 and hypotenuse AB is 25.', `
    <path d="M38 20 V90 H278 Z M38 79 H49 V90" stroke-width="2"/>
    <path d="M38 90 H278" stroke-width="5"/>
    <text x="23" y="18">A</text><text x="291" y="95">B</text><text x="22" y="95">C</text>
    <text x="21" y="58">7</text><text x="158" y="110">24</text><text x="158" y="44">25</text>`],
  circles: ['A circle centered at negative three, two with a horizontal radius of six.', `
    <circle cx="157" cy="58" r="51" stroke-width="2"/>
    <circle cx="157" cy="58" r="3" fill="currentColor"/><path d="M157 58 H208" stroke-width="3"/>
    <text x="182" y="48">6</text><text x="156" y="80">(−3, 2)</text>`],
  percentages: ['Starting at 250, a twenty percent increase gives 300 and a twenty percent decrease leaves 240.', `
    <path stroke-width="15" d="M38 22 H213 M38 56 H248 M38 90 H206"/>
    <text x="240" y="27">$250</text><text x="277" y="61">$300</text><text x="234" y="95">$240</text>`],
};

function visual(skill) {
  if (!Object.hasOwn(diagrams,skill)) return '';
  const [label, drawing] = diagrams[skill];
  return `<svg viewBox="0 0 320 120" role="img" aria-label="${label}" stroke="currentColor"
    fill="none" text-anchor="middle" class="concept-diagram">${drawing}</svg>`;
}

export function conceptView(skill) {
  if (typeof skill !== 'string' || !Object.hasOwn(conceptCards, skill)) return '';
  const { prompt, hint, answer, why, tip } = conceptCards[skill];
  const promptHtml = prompt.split('\n').map(line => `<p>${escapeText(line)}</p>`).join('');
  const stepsHtml = why.split('\n').map(step => {
    const cue = step.match(/^(?:[^→]+(?= → )|“[^”]+”)/)?.[0];
    const body = cue ? `<strong>${escapeText(cue)}</strong>${escapeText(step.slice(cue.length))}` : escapeText(step);
    return `<li>${body}</li>`;
  }).join('');
  return `<article class="concept-card" aria-label="${escapeText(skills[skill].label)} mini-lesson">
    <div class="concept-prompt">${promptHtml}</div>
    <details><summary>Show a hint</summary><p>${escapeText(hint)}</p></details>
    <details><summary>Check the answer</summary>
      <p class="concept-answer"><strong>${escapeText(answer)}</strong></p>
      ${visual(skill)}
      <ol class="concept-work">${stepsHtml}</ol>
      <p class="concept-tip">${escapeText(tip)}</p>
    </details>
  </article>`;
}
