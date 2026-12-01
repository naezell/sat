import { makeReading } from './mock-reading.mjs';

const definitions = [
  ['claim-scope', 'inferences', 'Keep the conclusion within the evidence', 'Replace broad words such as “all” or “caused” with the group and relationship the evidence actually supports.', 'If one volunteer club reports more exercise after a schedule change, say what those volunteers reported. The observation alone cannot show what caused it.',
    ['A volunteer group read more after the library extended its hours. A book club also started in the same month.', 'What can be concluded?', 'Reading increased in the group, but either change could have contributed.', 'Longer hours caused every increase.', 'The club had no effect.', 'All library visitors read more.', 'The changes occurred together, and observations cover only the volunteer group.'],
    ['An editor found that 14 of 20 recovered letters mentioned rent. The collection includes only letters sent to one housing committee.', 'What is supported?', 'Rent is mentioned in many letters in that collection.', 'Most residents wrote about rent.', 'Rent was the only reason people wrote.', 'The finding proves rent rose.', 'The sample describes recovered letters to one committee.']],
  ['table-quantity', 'evidence', 'Compare the quantity the claim asks for', 'Identify the groups and compare the same columns. For gains, subtract the starting value before comparing.', 'If scores move from 25 to 45 and from 60 to 65, compare changes of 20 and five even though the second group ends higher.',
    ['At dawn, new volunteers improve from 40% to 58% and returning volunteers from 67% to 74%. A coordinator predicts a larger increase among new volunteers.', 'What supports the prediction?', 'The gains were 18 and seven points, respectively.', 'Returning volunteers ended at 74%.', 'New volunteers began at 40%.', 'The groups tested at dawn.', 'Compare changes, 58 − 40 and 74 − 67.'],
    ['A seed coating is expected to help in dry soil without helping much in moist soil. Dry survival is 19% untreated and 44% coated. Moist survival is 69% untreated and 73% coated.', 'What supports the claim?', 'Coating raised dry survival by 25 points and moist survival by four points.', 'Coated survival is higher in moist than in dry soil.', 'Untreated seed grows most often in moist soil.', 'The coated groups differ by 29 points.', 'Compare treated minus untreated within each soil.']],
  ['clause-boundary', 'boundaries', 'Check which clauses can stand alone', 'Find the subject and verb on both sides. A bare comma does not join complete sentences.', '“The boat arrived; the crew unloaded it” needs a semicolon, period, or a comma with a coordinating conjunction.',
    ['The first printer lacked a ____ the backup printer produced all 40 copies.', 'Which choice completes the text?', 'cartridge;', 'cartridge,', 'cartridge', 'cartridge but,', 'Each side can stand alone. A semicolon makes a complete boundary.'],
    ['Although the pipes had been ____ inspectors still checked them for leaks.', 'Which choice completes the text?', 'replaced,', 'replaced;', 'replaced:', 'replaced.', 'Although makes the opening clause dependent. A comma separates it from the following independent clause.']],
  ['requested-value', 'linearFunctions', 'Find the requested quantity', 'Write the requested quantity before solving. After solving, check whether your answer is the input, output, or change.', 'If a model gives a minimum cost of $28 at four orders, the number of orders is four and the cost is $28.',
    ['A copier’s balance is B(n)=63−0.75n dollars after n pages. How many pages have been printed when the balance is $45?', 24, 'The answer is the input n. Solve 0.75n=18.'],
    ['A cold room is modeled by T(t)=17−2.5t. What is the temperature difference between t=2 and t=6, in degrees?', 10, 'The elapsed time is four. The magnitude of the temperature change is 2.5×4.']],
  ['domain-restriction', 'equivalent', 'Carry restrictions through simplification', 'Write excluded values before canceling a factor, then check any solution against the original expression.', 'For (x²−9)/(x−3), cancellation gives x+3 only when x is different from 3.',
    ['On the graph of y=(x²−25)/(x−5), one point of the line y=x+5 is missing. What is the y-coordinate of the missing point?', 10, 'The original denominator excludes x=5. The missing point on the line has y=10.'],
    ['A function is given by f(t)=(t²+2t−8)/(t+4). At what input is the formula undefined?', -4, 'The original denominator is zero at −4. Factoring does not restore that input.']],
  ['slope-and-start', 'linearTwo', 'Read the slope and intercept separately', 'Read the axis labels. The intercept is the output at zero. The slope is change in output per unit of input.', 'A line through (0,8) and (4,20) starts at 8 and rises 3 per input unit.',
    ['A graph of total tank volume against minutes passes through (0,56) and (8,24). At what rate is the volume changing, in liters per minute?', -4, 'The slope is (24−56)/8=−4.'],
    ['A graph of total revenue against tickets passes through (3,42) and (7,90). What is the revenue at zero tickets in the model?', 6, 'The slope is 12. Subtract 3×12 from 42 to find the intercept.']],
];

function patternItem(id, skill, row, phase, setup) {
  if (row.length === 3) {
    const [prompt, answer, explanation] = row;
    return { id, skill, prompt, answer, explanation, setup, level: 'Medium' };
  }
  const [item] = makeReading([[skill, ...row]], id, 'Medium', phase);
  return { ...item, id, setup, choiceReasons: item.choices.map((choice, index) => index === item.answer ?
    item.explanation : `${item.explanation} “${choice}” does not follow that check.`) };
}

export const mistakePatterns = Object.fromEntries(definitions.map(([id, skill, label, cue, example, guided, check]) => {
  const practice = patternItem('pattern-guide-' + id, skill, guided, 1, cue);
  practice.alternate = example;
  return [id, { id, skill, label, cue, example, practice,
    check: patternItem('pattern-check-' + id, skill, check, 2, '') }];
}));
