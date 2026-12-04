import { unseenQuestionFamilies } from './question-families.mjs';
import { practiceExposure } from './daily-session.mjs';
import { mistakePatterns } from './mistake-patterns.mjs';
import { readingFollowups } from './reading-followups.mjs';
import { transferVariants } from './transfer-variants.mjs';
import { mathExpansion, readingDiagnosticsExpansion, readingTransfersExpansion } from './skill-lab-expansion.mjs';
import { addDays, attemptFreshness, grade, skills } from './model.mjs';

const math = (id, skill, prompt, answer, setup, explanation, alternate) =>
  ({ id: 'lab-diagnose-' + id, skill, prompt, answer, setup, explanation, alternate, level: 'Medium' });
const reading = (id, skill, passage, prompt, choices, answer, setup, explanation, alternate) =>
  ({ ...math(id, skill, prompt, answer, setup, explanation, alternate), passage, choices });

const lookupSkill = id => Object.keys(skills).find(skill => skill.toLowerCase() === id);

export const diagnosisItems = [
  math('systems-1', 'systems', 'A workshop ships 17 parcels. Small parcels contain 4 parts each; large parcels contain 9. There are 108 parts in all. How many large parcels are there?', 8,
    'Let s and l be the small and large parcel counts. Write s + l = 17 and 4s + 9l = 108. Find l.',
    'Substitute s = 17 − l into the second equation. Then 68 + 5l = 108, so l = 8.',
    'Start with a table of possible shipments. Zero large parcels gives 68 parts; one gives 73; two gives 78. Each swap adds 5 parts. To add 40, make 8 swaps.'),
  math('systems-2', 'systems', 'A jar has 15 coins, all nickels and quarters, worth 235 cents. How many nickels are in the jar?', 7,
    'Let n and q be the nickel and quarter counts. Use n + q = 15 and 5n + 25q = 235. Find n.',
    'Substitute q = 15 − n. Then 375 − 20n = 235, so n = 7.',
    'Imagine 15 quarters worth 375 cents. Swapping a quarter for a nickel lowers the total by 20 cents. A drop of 140 cents takes 7 swaps.'),
  math('nonlinear-1', 'nonlinearEq', 'A rectangle has area 70 square units. Its length is 3 units greater than its width. What is its perimeter?', 34,
    'If w is the width, use w(w + 3) = 70. Reject nonpositive dimensions and report the perimeter.',
    'The factors of w² + 3w − 70 are (w + 10)(w − 7). The width is 7 and the length is 10, so the perimeter is 34.',
    'Draw the rectangle or list factor pairs of 70. The pair with a difference of 3 is 7 and 10. Add 7 + 10 + 7 + 10.'),
  math('nonlinear-2', 'nonlinearEq', 'An enclosure has area 88 square meters and is 3 meters longer than it is wide. How many meters of fencing go around it?', 38,
    'Use x(x + 3) = 88 for a positive width x. The question asks for the entire boundary.',
    'Factor x² + 3x − 88 as (x + 11)(x − 8). The sides are 8 and 11, so the boundary is 38.',
    'Plot y = x(x + 3) and y = 88. The positive intersection gives width 8. Read the input and use it to calculate 2(8 + 11).'),
  reading('evidence-1', 'evidence',
    'A museum educator predicts that an audio description helps first-time visitors identify a sculpture’s material more than it helps repeat visitors. Visitors in each group either heard the description or viewed the sculpture without it.',
    'Which result most directly supports the prediction?',
    ['With audio, first-time visitors reached 74% and repeat visitors reached 80%. No results without audio were published.',
      'Accuracy rose from 46% to 74% for first-time visitors and from 73% to 80% for repeat visitors.',
      'Accuracy increased by 10 percentage points in both groups.',
      'First-time visitors spent longer listening to the description than repeat visitors did.'], 1,
    'Find the prediction’s comparison. Measure the change with audio within each group, then compare those changes.',
    'The gains are 28 percentage points and 7 percentage points. The first group benefited more.',
    'Compare the two plausible results. A gives final scores only. B gives a with-and-without comparison for both groups. The phrase “helps … more” requires changes, not final levels.'),
  reading('evidence-2', 'evidence',
    'A restoration team says a shade fabric reduces water loss more in small planters than in large ones. Over a week, they measured loss from covered and uncovered planters of both sizes.',
    'Which result most directly supports the claim?',
    ['Without fabric, both sizes lost about the same proportion of water.',
      'Fabric reduced loss from 20% to 15% for small planters and from 25% to 15% for large ones.',
      'Fabric reduced loss from 21% to 9% for small planters and from 23% to 17% for large ones.',
      'Covered small planters and covered large planters lost the same amount of water.'], 2,
    'Compare the reduction separately for each size. The team predicts a larger drop for small planters.',
    'The fabric reduced water loss by 12 percentage points in small planters and 6 in large planters, supporting the claim.',
    'Both B and C have all four measurements. B gives drops of 5 and 10, which reverse the predicted direction. C preserves the direction.'),
  reading('inferences-1', 'inferences',
    'In a survey, a library branch with evening tutoring reported more student visitors than another branch of similar size. The first branch also stayed open two hours later. The survey did not record whether students attended tutoring.',
    'Which inference is best supported?',
    ['Evening tutoring accounted for all of the difference in visitor counts.',
      'Later hours had no effect on the number of visitors.',
      'Some visitors must have attended tutoring at both branches.',
      'The visitor counts do not establish how much of the difference is attributable to tutoring.'], 3,
    'Find the other way the two branches differed and the data the survey did not collect.',
    'Hours differed and tutoring attendance was unrecorded, so the counts cannot isolate tutoring’s effect.',
    'A needs a causal link and would also have to rule out hours. D only describes the limit of the observed comparison. The missing attendance data directly supports D.'),
  reading('inferences-2', 'inferences',
    'Researchers found similar clay signatures in two sets of jars. They also found that workshops in three nearby towns used clay from the same deposit. The jars bore no workshop marks.',
    'What does the passage most strongly suggest?',
    ['The shared clay signature alone cannot identify which workshop made the jars.',
      'The jars were made at the same time because the clay signatures match.',
      'Each town used a different method to prepare this clay.',
      'The deposit supplied clay only to workshops in those three towns.'], 0,
    'Separate what the signature can show about material from what it can show about makers.',
    'Several workshops used the same clay, so the clay signature does not uniquely identify a workshop.',
    'A leaves several workshops possible. B adds an unsupported timing claim and D adds exclusivity beyond the towns described.'),
  reading('statisticalclaims-1', 'statisticalClaims', '',
    'A food truck compares sales on days its owner independently chose whether to display a menu board. Sales were higher with the board, which was used mostly on festival days. Which limitation most affects a causal claim?',
    ['Sales cannot be measured on festival days.', 'Festival traffic may increase sales and also coincide with displaying the board.',
      'A comparison cannot be made unless every day has the same sales.', 'Displaying a board at a festival is equivalent to random assignment.'], 1,
    'Name another factor associated with both the menu board and sales.',
    'Festival traffic could explain some or all of the sales difference. The owner did not randomly assign the sign.',
    'Sort the days into festival and nonfestival. Comparing board versus no board within either category reduces the festival difference. Randomly assigning the board would strengthen the design.'),
  ...mathExpansion.map(([id, prompt, answer, setup, explanation, alternate]) =>
    math(id + '-1', lookupSkill(id), prompt, answer, setup, explanation, alternate)),
  ...readingDiagnosticsExpansion.map(([skill, passage, prompt, choices, answer, setup, explanation, alternate]) =>
    reading(skill + '-3', skill, passage, prompt, choices, answer, setup, explanation, alternate)),

  ...Object.values(mistakePatterns).map(row => row.practice),
];

const check = (id, skill, prompt, answer, explanation, passage, choices) =>
  ({ id: 'lab-transfer-' + id, skill, prompt, answer, explanation, passage, choices, level: 'Medium' });

export const mixedTransferItems = [
  check('systems-1', 'systems', 'Line p passes through (0, 12) and (6, 0). Line q has equation y = x + 3. What is the sum of the coordinates of their intersection?', 9, 'Line p is y = 12 − 2x. Equating gives x = 3 and y = 6. Their sum is 9.'),
  check('systems-2', 'systems', 'At a theater, 2 balcony seats and 3 floor seats cost $102. Three balcony seats and 2 floor seats cost $98. What is the price, in dollars, of one floor seat?', 22, 'Adding yields 5b + 5f = 200, so b + f = 40. Then 2(b + f) + f = 102, giving f = 22.'),
  check('nonlinear-1', 'nonlinearEq', 'The graph of y = x² − 2x meets the horizontal line y = 15 twice. What is the distance between the two intersection points?', 8, 'x² − 2x − 15 factors as (x − 5)(x + 3). The x-values are 5 and −3 at the same height, so the distance is 8.'),
  check('nonlinear-2', 'nonlinearEq', 'A ball modeled by h(t) = −t² + 9t is 14 meters high at two times. How many seconds pass between those times?', 5, 'Set −t² + 9t = 14. Then (t − 2)(t − 7) = 0, and 7 − 2 = 5.'),
  check('evidence-1', 'evidence', 'Which observation would most directly support the conservator’s explanation?', 2, 'This comparison holds lighting constant, changes moisture, and measures fading.',
    'A conservator thinks the dye on a set of old posters faded primarily because its display cases admitted moist air, rather than because their lamps were too bright.',
    ['Posters near the case entrances had the brightest lamps.', 'Posters in dim galleries were frequently sealed.', 'Under identical lighting, a fresh dye sample faded much faster in a moist case than in an otherwise identical dry case.', 'Dry cases were placed farther from the entrance.']),
  check('evidence-2', 'evidence', 'Which finding most directly supports the historian’s claim?', 0, 'The original minutes link the feature to the stated goal.',
    'A historian argues that residents originally added a night gate to a market so bakers could get ovens ready before morning crowds arrived.',
    ['Original council minutes authorize the gate so bakers can enter before the public opening.', 'A recent photo shows daylight crowds leaving through the gate.', 'A carpenter repaired the hinges a decade after construction.', 'The gate appears on an undated map.']),
  check('inferences-1', 'inferences', 'Which conclusion does the text best support?', 1, 'The tests show reliability differs with a condition the researchers did not measure in the field.',
    'A rock sample’s magnetic reading fell during heating in the lab. Rainwater also altered readings when it pooled around the field sensor. The field team recorded a drop but had no temperature or rainfall measurements.',
    ['The sample warmed in the field.', 'The field reading alone cannot identify what drove the drop.', 'Rain fell soon after the team started the test.', 'Only heating can change magnetic readings.']),
  check('inferences-2', 'inferences', 'What does the text most strongly suggest?', 3, 'The record documents one use but supplies no direct evidence about the makers’ original purpose.',
    'A hillside stair appears in early records as a route used by postal workers. The stair was already several decades old when those records were made. No construction records survive.',
    ['Postal workers helped design the stairs.', 'The stair was built exclusively for mail delivery.', 'Postal workers were its earliest users.', 'The documented use does not establish why the stair was originally built.']),
  ...mathExpansion.map(([id, , , , , , prompt, answer, explanation]) =>
    check(id + '-1', lookupSkill(id), prompt, answer, explanation)),
  ...readingTransfersExpansion.map(([skill, passage, prompt, choices, answer, explanation]) =>
    check(skill + '-3', skill, prompt, answer, explanation, passage, choices)),

  check('statisticalclaims-1', 'statisticalClaims',
    'All participants in a trial came from one volunteer coding club. A lottery assigned them to work with or without a timer. The timer group submitted more correct programs. Which conclusion is supported?', 2,
    'The lottery supports a causal comparison in the trial. One volunteer club does not represent all people who learn coding.', undefined,
    ['The timer boosts performance for every learner.', 'No causal claim is possible because participants volunteered.',
      'The timer can explain the difference in this trial, with broader generalization limited by recruitment.', 'Volunteers were randomly selected from all coding students.']),
  ...transferVariants,
  ...readingFollowups,
];

export function labAvailable(items, state, skill) {
  const seen = new Set([...(state.labOpened ?? []), ...state.attempts.map(row => row.ref.trim().toLowerCase())]);
  return items.filter(item => item.skill === skill && !seen.has(item.id));
}

export function diagnosisResult(item, first, assisted, usedSetup) {
  if (grade(item, first)) return 'independent';
  if (!usedSetup) return 'unresolved';
  if (!String(assisted ?? '').trim()) return 'unresolved';
  return grade(item, assisted) ? 'setup-helped' : 'needs-followup';
}

export function alternateCandidate(state, skill) {
  const records = state.attempts.filter(row => row.skill === skill && row.diagnosis);
  if (records.some(row => row.alternate || row.alternateReviewedOn)) return undefined;
  return records.findLast(row => diagnosisItems.some(item => item.id === row.ref));
}

export function diagnosisPriority(state, today, preferred) {
  const recent = attemptFreshness(state.attempts).filter(row => row.date >= addDays(today, -21) && row.date <= today);
  const candidates = [preferred, ...new Set(recent.map(row => row.skill))];
  return candidates.find(skill => {
    const rows = recent.filter(row => row.skill === skill);
    // A previously offered approach must be tried on new questions before another is recommended.
    const last = rows.findLastIndex(row => row.diagnosis);
    const evidence = rows.slice(last + 1).filter(row => row.fresh && !row.guided && !row.trial && ['miss', 'guess'].includes(row.outcome));
    return (evidence.length >= 2 || evidence.some(row => row.outcome === 'miss' && [2, 3].includes(row.masteryReviewDays))) && (labAvailable(diagnosisItems, state, skill).length || alternateCandidate(state, skill));
  });
}

export function transferSet(state, distractors, skill, lookup = {}) {
  if (!skills[skill]) return [];
  const exposure = practiceExposure(state);
  const [target] = unseenQuestionFamilies(labAvailable(mixedTransferItems, state, skill), exposure, lookup);
  const domain = skills[skill].domain;
  const other = unseenQuestionFamilies(distractors.filter(item => skills[item.skill].section === skills[skill].section &&
    skills[item.skill].domain !== domain), exposure, lookup);
  const first = other[0];
  const second = first && other.find(item => skills[item.skill].domain !== skills[first.skill].domain);
  return target && first && second ? [first, target, second] : [];
}

export function pendingTransfer(state, today, canStart) {
  const timeline = attemptFreshness(state.attempts.filter(row => row.date <= today));
  const handled = new Set();
  for (const row of [...timeline].reverse()) {
    if (!row.fresh || row.guided || row.trial || handled.has(row.skill)) continue;
    const passed = row.outcome === 'correct' && row.confidence !== 'low' && row.timed;
    if (row.transferCheck) {
      handled.add(row.skill);
      if (passed && row.date <= addDays(today, -7) && canStart(row.skill)) return row.skill;
    } else if (row.reviewPass === 2 && passed && row.date >= addDays(today, -21)) {
      handled.add(row.skill);
      if (canStart(row.skill)) return row.skill;
    } else if (['miss', 'guess', 'help'].includes(row.outcome)) {
      handled.add(row.skill);
    }
  }
  return undefined;
}
