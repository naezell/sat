import { grade } from './model.mjs';

export const precisionLabels = {
  desmos: 'Desmos setup', entry: 'Math answer entry', distractor: 'Reading distractors',
};

const item = (mode, n, skill, prompt, answer, explanation, rest = {}) =>
  ({ id: `precision-${mode}-${n}`, mode, skill, prompt, answer, explanation, level: 'Medium', ...rest });

export const precisionItems = [
  item('desmos', 1, 'systems', 'An event company printed 24 passes. Standard passes cost $6 each and premium passes cost $11 each. Total revenue was $194. How many premium passes were sold?', 10,
    'Use x for standard passes and y for premium. At the intersection, x = 14 and y = 10. Check 6(14) + 11(10) = 194 and report the number of premium passes.',
    { setups: ['x+y=24 and 6x+11y=194', 'x+y=194 and 6x+11y=24', 'x+y=24 and 11x+6y=194'], setupKey: '0',
      setupPrompt: 'Let x be standard passes and y be premium passes. Which two expressions would you enter?' }),
  item('desmos', 2, 'nonlinearEq', 'A model for a fountain jet is h(t) = −t² + 8t + 1. When does it reach a height of 13 on the way down?', 6,
    'Graph the height and y = 13. The x-coordinates are 2 and 6. The later one is the descending time. Substitute 6 to verify 13.',
    { setups: ['y=−x²+8x+1 and x=13', 'y=−x²+8x+1 and y=13', 'y=x²+8x+1 and y=13'], setupKey: '1',
      setupPrompt: 'Which graph entries compare the height model with the requested height?' }),
  item('desmos', 3, 'nonlinearFn', 'A freezer sensor is modeled by T(t) = 20(1/2)^(t/3) − 6. After how many hours will the temperature reach −1?', 6,
    'At t = 6 the exponent is 2, so T(6) = 20(1/4) − 6 = −1. The x-coordinate of the intersection is the time.',
    { setups: ['y=20(1/2)^(3x)−6 and y=−1', 'y=20(1/2)^(x/3)−6 and x=−1', 'y=20(1/2)^(x/3)−6 and y=−1'], setupKey: '2',
      setupPrompt: 'Which entries compare the function with the target temperature?' }),
  item('entry', 1, 'rates', 'Three identical films weigh 11 grams in all. How many grams does one film weigh?', 11/3,
    'The exact fraction is 11/3. A full-length decimal may be rounded to 3.667 or truncated to 3.666.'),
  item('entry', 2, 'linear', 'What is x if 7x + 4 = 0?', -4/7,
    'The exact answer is −4/7. In six characters including the minus sign, −.5714 is a valid decimal.'),
  item('entry', 3, 'equivalent', 'If x = 14/5, what is the value of 2x?', 28/5,
    'Double the numerator to get 28/5, which equals 5.6. The requested quantity is 2x.'),
  item('entry', 4, 'percentages', 'A planted area is 17.5% of a 40-acre field. How many acres are planted?', 7,
    'Multiply 40 by 0.175 to get 7 acres. The answer field asks for the number, without units.'),
  item('distractor', 1, 'inferences', 'Which of these two answers goes beyond the scope of the report?', 1,
    'The claim about all students every week goes beyond the three students and single week in the report.',
    { passage: 'During one week, three students who received a later bus pass described getting to rehearsal more often.',
      choices: ['Some students reported improved rehearsal access that week.', 'The pass improved rehearsal access for all students every week.'] }),
  item('distractor', 2, 'inferences', 'Which of these two answers treats an association as a proven cause?', 0,
    'The claim that joining the club caused people to cycle goes beyond what the survey establishes. The survey shows only an association.',
    { passage: 'Survey respondents who belonged to a cycling club were more likely to ride to work. The survey did not ask which came first.',
      choices: ['Joining the club caused people to start cycling to work.', 'Club membership and riding to work were associated in the survey.'] }),
  item('distractor', 3, 'synthesis', 'The goal is to compare capacity. Which choice is true but irrelevant to that goal?', 1,
    'The release year is true, but it cannot answer a question about differences in capacity.',
    { passage: 'Pack X holds 19 liters. Pack Y holds 24 liters. Both were released in 2021.',
      choices: ['Pack Y holds five more liters than Pack X.', 'Both packs were released in 2021.'] }),
  item('distractor', 4, 'evidence', 'Which choice is supported by the exact wording?', 0,
    '“Appeared intact” describes visual appearance. The report did not examine what could be hidden.',
    { passage: 'The frame appeared intact under a handheld light. The conservator deferred X-ray imaging until April.',
      choices: ['A visual inspection found no visible damage.', 'The conservator ruled out damage deep within the frame.'] }),
];

export function precisionResult(item, first, response) {
  if (item.mode === 'desmos') return {
    correct: first === item.setupKey && grade(item, response),
    issue: first !== item.setupKey ? 'target' : undefined,
  };
  if (item.mode === 'entry') {
    const allowed = /^[−-]?(?:\d+(?:\.\d*)?|\.\d+)(?:\/\d+)?$/.test(response) &&
      response.replace(/^[−-]/, '').length <= 5;
    const correct = allowed && grade(item, response);
    return { correct, issue: !correct && grade(item, first) ? 'entry' : undefined };
  }
  return { correct: grade(item, response) };
}
