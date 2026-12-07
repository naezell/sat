import { secondPacingItems } from './pacing-round-two.mjs';
import { makeReading } from './mock-reading.mjs';

export const checkIssues = {
  target: 'Answered a different quantity or question', sign: 'Lost a sign, unit, or restriction',
  entry: 'Entered the answer incorrectly', boundary: 'Missed a sentence boundary or clause',
  scope: 'Chose wording broader than the evidence', relationship: 'Misread the relationship between ideas',
  none: 'No preventable error identified',
};

const math = [
  [
    ['linear', 'A tank gains 7 liters per minute. After 11 minutes it contains 104 liters. How many liters did it hold initially?', 27, 'Subtract the 77 liters added.'],
    ['nonlinearFn', 'For g(x) = 3(x + 5)² − 8, what is the minimum output value?', -8, 'The minimum occurs at x = −5, and its output is −8.'],
    ['percentages', 'A ticket costs $80 before tax. The city adds 7.5% tax. What is the tax alone, in dollars?', 6, 'Take 0.075 of $80. The question asks for tax, not total price.'],
    ['trig', 'A right triangle has legs 9 and 12 and hypotenuse 15. For the angle opposite the 9-unit leg, what is the cosine?', 4/5, 'Cosine uses the adjacent leg, so 12/15 = 4/5.'],
  ],
  [
    ['linear', 'A shuttle charges a deposit plus $11 per seat. Five seats cost $88 in all. How much is the deposit, in dollars?', 33, 'The seat portion is 5 × $11 = $55. Subtract from $88.'],
    ['nonlinearFn', 'The graph of h(x) = 2(x − 9)² − 11 has a lowest point. Give the y-coordinate of that point.', -11, 'At x = 9 the square is zero. The requested coordinate is y = −11.'],
    ['percentages', 'A store applies a 15% discount to a $46 item. How many dollars does the buyer save?', 6.9, 'The amount saved is 46 × 0.15 = 6.90.'],
    ['trig', 'A 17-unit pole, a 15-unit vertical wall, and level ground form a right triangle. What is the sine of the angle between the pole and the wall?', 8/17, 'The horizontal leg is √(289 − 225) = 8, opposite the angle. Divide by 17.'],
  ],
  [
    ['linear', 'A water delivery has a flat fee of $32 plus $4 per jug. With that fee included, a customer pays $92. How many jugs were delivered?', 15, 'Subtract the $32 fee and divide $60 by $4 per jug.'],
    ['nonlinearFn', 'The height model p(t) = −(t − 8)² + 50 reaches a maximum. At which value of t does it reach that height?', 8, 'The square vanishes at t = 8. The 50 is the output.'],
    ['percentages', 'An $84 membership is renewed with a 25% increase. What is the new price in dollars?', 105, 'Multiply by 1.25. The $21 increase is only part of the price.'],
    ['trig', 'A right triangle has hypotenuse 25 and legs 15 and 20. What is the tangent of the angle opposite the 20-unit leg?', 4/3, 'Opposite divided by adjacent is 20/15 = 4/3.'],
  ],
];

const reading = [
  [
    ['boundaries', 'The botanist pressed flowers from the western ____ her colleague photographed several from the riverbank.', 'Which choice completes the text according to Standard English conventions?', 'slope;', 'slope,', 'slope', 'slope and,', 'Each side can stand alone. A semicolon makes a complete boundary.'],
    ['transitions', 'The pilot class ran out of space for its displays. ____ planners booked a larger room for the next session.', 'Which choice gives the most logical transition?', 'Consequently,', 'Even so,', 'Similarly,', 'In particular,', 'The booking was a result of the space problem.'],
    ['central', 'The public garden used to post paper maps at its south entrance. After adding a phone map, staff kept the paper copies available because several older visitors asked for them.', 'Which choice best states the main idea?', 'The garden added a digital map while retaining paper copies for visitors who wanted them.', 'The south entrance was closed after a phone map became available.', 'Every garden visitor preferred a paper map.', 'Staff replaced all printed information with phone tools.', 'The passage describes adding a new option and keeping an older one.'],
    ['words', 'After six months of weekly readings, the researchers were able to ____ several data gaps by visiting sites where the sensors had stopped transmitting.', 'Which choice most precisely completes the text?', 'fill', 'create', 'ignore', 'predict', 'Visits supplied missing observations, filling the gaps.'],
  ],
  [
    ['boundaries', 'Volunteers had sorted the glass by ____ they had yet to separate the metal by weight.', 'Which choice completes the text according to Standard English conventions?', 'color; however,', 'color, however,', 'color however,', 'color; however', 'A semicolon separates the two independent clauses. A comma follows the transitional however.'],
    ['transitions', 'Both roof materials resisted rain. ____ the clay tiles broke more often during the impact tests.', 'Which choice gives the most logical transition?', 'However,', 'For example,', 'Likewise,', 'Therefore,', 'The second sentence introduces a contrast on a different measure.'],
    ['central', 'A repair shop tested a battery with a longer charge. The battery was heavier, so the shop kept its lighter model for customers who traveled frequently and offered the new one for home use.', 'Which choice best states the main idea?', 'The shop offered two batteries to meet different customer needs.', 'The shop stopped selling the lighter battery.', 'Travelers needed batteries with longer charging times.', 'The new battery became lighter after testing.', 'Weight matters for one use while a longer charge matters for another.'],
    ['words', 'Inspectors used a second test to ____ the first measurement. Both tests returned the same reading.', 'Which choice most precisely completes the text?', 'confirm', 'dispute', 'delay', 'invent', 'Agreement supplies confirmation.'],
  ],
  [
    ['boundaries', 'Although the workshop had already ordered a replacement ____ its oldest machine lasted another season.', 'Which choice completes the text according to Standard English conventions?', 'motor,', 'motor;', 'motor:', 'motor.', 'The although clause is dependent. A comma joins it to the following independent clause.'],
    ['transitions', 'A walkway connects the station to the market. ____ it gives cyclists a direct connection to the riverside trail.', 'Which choice gives the most logical transition?', 'In addition,', 'Instead,', 'Until then,', 'Nevertheless,', 'The second sentence adds another benefit.'],
    ['central', 'Initially the orchestra sold tickets only at the door. It later introduced advance sales, but it kept a small allotment at the door for visitors who could not plan far ahead.', 'Which choice best states the main idea?', 'The orchestra introduced advance sales while preserving an option for spontaneous visitors.', 'The orchestra ended advance sales because attendance fell.', 'Only long-time visitors could get tickets at the door.', 'The orchestra raised last-minute ticket prices.', 'The main idea includes both the new sales channel and the retained one.'],
    ['words', 'The grant was intended to ____ access to the workshop. The library used it to add two evening sessions for people who worked during the day.', 'Which choice most precisely completes the text?', 'expand', 'limit', 'measure', 'prevent', 'More times make the workshop available to more people.'],
  ],
];

export const accuracySections = { math: 'Math', reading: 'Reading and Writing' };
export const accuracyForms = { routine: 'Accuracy routine', usual: 'Usual pacing', flagged: 'Flag and return' };
const firstPacingItems = Object.entries(accuracyForms).flatMap(([form], index) => [
  ...math[index].map(([skill, prompt, answer, explanation], position) => ({
    id: `accuracy-${form}-math-${position + 1}`, skill, prompt, answer, explanation, level: 'Medium',
  })),
  ...makeReading(reading[index], `accuracy-${form}-reading`, 'Medium', index * 2),
]);

export const pacingRounds = [1, 2];
export const accuracyItems = [...firstPacingItems, ...secondPacingItems];

export function completedPacingPairs(runs, section) {
  const trials = runs.filter(row => row.accuracy?.section === section && !row.repeated);
  return pacingRounds.map(round => ['usual', 'flagged'].map(form =>
    trials.find(row => row.accuracy.form === form && (row.accuracy.round ?? 1) === round)))
    .filter(([usual, flagged]) => usual && flagged?.accuracy.reviewed);
}

export function accuracySet(state, form, section, round = 1) {
  if (!pacingRounds.includes(round) || (round === 2 && form === 'routine') || !Object.hasOwn(accuracyForms, form) || !Object.hasOwn(accuracySections, section)) return [];
  // Alternate which matched form gets the coached condition. An account's first choice stays fixed across devices.
  const order = ((state.accuracyOrder?.[section] ?? 0) + (round - 1)) % 2;
  const matchedForm = order === 1 && form !== 'routine' ? (form === 'usual' ? 'flagged' : 'usual') : form;
  const prefix = round === 1 ? 'accuracy-' : 'accuracy-round2-';
  const pool = accuracyItems.filter(item => item.id.startsWith(`${prefix}${matchedForm}-${section}-`));
  const seen = new Set([...(state.labOpened ?? []), ...state.attempts.map(row => row.ref.trim().toLowerCase())]);
  return pool.every(item => !seen.has(item.id)) ? pool : [];
}
