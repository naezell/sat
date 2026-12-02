import { hardReadingDepth } from './hard-reading-depth.mjs';
import { hardReadingExpansion } from './hard-reading-expansion.mjs';
import { thinSkillItems } from './thin-skill-practice.mjs';
import { dailyVariants } from './daily-variants.mjs';
import { figureItems } from './figure-practice.mjs';

const math = {
  nonlinearFn: [
    ['A quadratic has vertex (−4, 9) and passes through (2, −63). What is its value at x = −1?', -9, 'Write f(x) = a(x + 4)² + 9. At x = 2, 36a = −72, so a = −2. Then f(−1) = 9 − 2(9) = −9.'],
    ['The value of a sensor calibration function grows exponentially with x. Its value at x = 2 is 48, and its value at x = 5 is 162. What is its value at x = 6?', 243, 'Three increments multiply the reading by 162/48 = 27/8. The factor per increment is 3/2, so the next reading is 243.'],
    ['The quadratic p(x) = ax² + bx + c satisfies p(−3) = p(7) = 18 and p(2) = −7. What is p(12)?', 93, 'The axis of symmetry is x = 2. Thus p(x) = a(x − 2)² − 7. At x = 7, a = 1, so p(12) = 100 − 7.'],
  ],
  nonlinearEq: [
    ['For what value of k is y = 4x + k tangent to y = 2x² − 8x + 1?', -17, 'Equating and completing the square gives 2(x − 3)² = k + 17. Tangency requires a single root, so k = −17.'],
    ['A positive number t is four greater than the square root of 5t + 4. What is t?', 12, 'Since t − 4 must be nonnegative, square to obtain t² − 13t + 12 = 0. The roots are 1 and 12, and only 12 is above 4.'],
    ['The equation x + 18/x = 9 has two positive solutions. What is the sum of their squares?', 45, 'Multiply through by x to get x² − 9x + 18 = 0. The roots are 3 and 6, so their squares sum to 45.'],
  ],
  systems: [
    ['The equations 5x − 3y = 11 and 7x + 3y = 25 define x and y. What is the value of 3x − 6y?', 1, 'Add the equations to find x = 3. Then y = 4/3. The requested expression is 9 − 8 = 1.'],
    ['The line through (−2, 11) and (4, −1) intersects the line 3x + 4y = 18. What is the y-coordinate of the intersection?', 3, 'The first line is y = −2x + 7. Substitute into the second to find x = 2, so y = 3.'],
    ['For what value of k do 8x + ky = 14 and 12x − 9y = 21 have infinitely many solutions?', -6, 'The second left side and right side must both be 1.5 times the first. Thus 1.5k = −9.'],
  ],
  equivalent: [
    ['For x ≠ 4, (3x² − 5x − 28)/(x − 4) is equivalent to 3x + k. What is k?', 7, 'Factor the numerator as (x − 4)(3x + 7). Cancelling yields k = 7.'],
    ['For every positive x, (x³√x)²/√x is equal to x raised to the power n/2. What is n?', 13, 'Squaring yields x⁶ times x, or x⁷. Dividing by x^(1/2) gives x^(13/2).'],
    ['The expression (2x − a)(x + 5) is identical to 2x² + 3x + b. What is b?', -35, 'The x coefficient is 10 − a, so a = 7. The constant is −5a = −35.'],
  ],
};

const reading = {
  evidence: [
    ['Sculptures made with a particular clay mixture cracked less often at one studio than sculptures made with its usual mixture. The studio attributes this improvement to the clay itself.',
      'Which finding most directly supports the studio’s explanation?',
      ['When pieces of identical shape were randomly assigned a mixture and fired together, the new mixture cracked less often.', 'A second studio using the usual mixture makes more sculptures annually.', 'Most cracked sculptures were made earlier in the year.', 'Artists reported that the new clay was easier to shape.'], 0,
      'Random assignment and matching firing conditions isolate the clay mixture. The other findings either concern a different outcome or leave plausible alternative causes.'],
    ['A historian argues that some medieval apprentices independently chose their trades rather than entering the trades of relatives.',
      'Which record would most directly substantiate the historian’s argument?',
      ['A record of a guild changing fees for members.', 'Letters in which several apprentices explain why they applied to occupations that their relatives did not practice.', 'A count of relatives who worked at the same workshop.', 'Rules for how guilds evaluated completed work.'], 1,
      'The letters document both independent reasons for choosing a trade and a departure from relatives’ occupations.'],
    ['Ecologist Jo Serrano proposes that a tree’s chemical signal increases at the beginning of a fungal infection, before there is visible leaf damage.',
      'Which observation most directly supports the timing in Serrano’s proposal?',
      ['The chemical signal is detected near diseased trees at the end of summer.', 'Most trees with damaged leaves eventually recover.', 'Repeated measurements show an increase in the signal after fungal exposure while leaves still appear intact.', 'The signal sometimes declines after visibly infected leaves detach.'], 2,
      'Only the repeated measurements establish that the increase comes before visible symptoms.'],
  ],
  inferences: [
    ['To measure bat activity, biologists originally used recording devices that captured one narrow frequency band. In a second season they installed broader-band recorders at the same locations, then found additional species in the recordings. Because the first devices could not detect several species’ calls, the team did not describe the result as an increase in biodiversity.',
      'Which inference about the two seasons is best supported?',
      ['The bat population declined between seasons.', 'More species were documented in the second season, but some could already have been present in the first.', 'Every bat species present in the second season was absent in the first.', 'Changing sites allowed the team to record species it had previously missed.'], 1,
      'The wider recorder can reveal species the old recorder could not detect. Better documentation does not establish a change in actual biodiversity.'],
    ['The printer used two archival inks that look equally dark under ordinary light. Both faded under prolonged ultraviolet exposure, but ink F faded more rapidly. In choosing an ink for a dim reading room whose lights emit very little ultraviolet radiation, the conservator also considered drying time and reversibility.',
      'What can reasonably be inferred about the conservator’s ink choice?',
      ['The room’s lighting guarantees that neither ink will fade.', 'The ink that dries first will necessarily be chosen.', 'The ultraviolet test alone does not settle which ink is the better choice for that room.', 'Ink F must be more reversible because it fades faster.'], 2,
      'The test addresses one type of exposure, and the room has little of it. The conservator is also considering other properties.'],
    ['City planners installed reflective panels at several bus stops. They found that the panels lowered afternoon surface temperatures only at stops lacking a canopy. Stops with a canopy already had substantially lower surface temperatures than those without one.',
      'What would be most reasonable to infer about installing the panels at new stops?',
      ['Every stop would receive the same cooling benefit.', 'The panels make shaded stops hotter.', 'A canopy blocks all radiant heat.', 'Based on the observed results, unshaded stops would be better candidates for the panels.'], 3,
      'The only measured reductions occurred at unshaded stops. This supports prioritizing those stops without generalizing to all canopies.'],
  ],
  synthesis: [
    ['A student has gathered these notes: A 1930 catalog called a lamp the Finch model. A 1931 receipt called a visually identical lamp the Reed model. The catalog and receipt list the same model number. The company later consolidated its naming system.',
      'The student wants to explain why historians believe Finch and Reed were two names for one product. Which choice uses the most relevant notes?',
      ['The 1930 Finch listing and the 1931 Reed receipt give the same model number for visually identical lamps.', 'The company later consolidated its naming system.', 'A receipt from 1931 identifies a lamp called the Reed model.', 'Both the catalog and the receipt predate the consolidated naming system.'], 0,
      'The shared model number and matching appearance are the direct evidence linking the two names.'],
    ['A student has gathered these notes: In a study, 60 learners who saw captions recalled an average of 13 details. In the same study, 60 learners who saw no captions recalled an average of 10. The participants all watched the same video. Another study used a different video.',
      'The student wants to compare the two groups’ outcomes while emphasizing a constant shared by both groups. Which choice best meets the goal?',
      ['A second study used different material.', 'Although both groups watched the same video, the caption group recalled an average of three more details than the no-caption group.', 'Either 60 or 120 learners participated in the two caption groups.', 'Both groups watched the same video and the caption group recalled details.'], 1,
      'The answer names the controlled material and quantifies the 13 − 10 difference.'],
    ['A student has gathered these notes: North Pier opened in 1898. Its original foundation was replaced in 1972. South Pier opened in 1911 and retains its original foundation. Both piers are open to visitors.',
      'Which choice best challenges the idea that the older public pier always has older surviving infrastructure?',
      ['North Pier and South Pier are both open to visitors.', 'North Pier, which opened in 1898, received a new foundation in 1972.', 'Although North Pier opened first, its foundation dates to 1972, whereas South Pier still uses its original 1911 foundation.', 'South Pier retains its original foundation and was built in 1911.'], 2,
      'The answer supplies the two different orderings: North is the older pier, yet South has the older foundation.'],
  ],
  boundaries: [
    ['The potter tested two kinds of clay under identical conditions. The grogged clay kept its shape in the kiln____ turned noticeably darker after firing.',
      'Which choice completes the second sentence according to Standard English conventions?',
      [' but it', ' but, it', '; but it', ', but it'], 3,
      'Both “The grogged clay kept its shape in the kiln” and “it turned noticeably darker after firing” are independent clauses. A comma before “but” correctly joins them.'],
    ['The survey had one finding that surprised the researchers____ the areas with the most foot traffic were the quietest at dawn.',
      'Which choice correctly introduces the finding after a complete clause?',
      [':', ',', ' which', '; and,'], 0,
      'The part before the blank forms a complete clause. The colon introduces the specific finding. A comma alone creates a splice.'],
    ['The archive contains two copies of the score____ one annotated by the conductor and one annotated by the composer. The differences between the markings reveal several changes in interpretation.',
      'Which choice uses punctuation that correctly sets off the elaboration?',
      [';', '—', '. The', ' is'], 1,
      'The em dash introduces an elaboration. The text after it has no finite verb and cannot stand after a semicolon as an independent clause.'],
  ],
};

export const hardSkillItems = [
  ...dailyVariants,
  ...hardReadingExpansion,
  ...hardReadingDepth,
  ...Object.entries(math).flatMap(([skill, rows]) => rows.map(([prompt, answer, explanation], index) => ({
    id: 'p3-hard-' + skill + '-' + (index + 1), skill, level: 'Hard', prompt, answer, explanation,
  }))),
  ...Object.entries(reading).flatMap(([skill, rows]) =>
    rows.map(([passage, prompt, choices, answer, explanation], index) => ({
      id: 'p3-hard-' + skill + '-' + (index + 1), skill, level: 'Hard', passage, prompt, choices, answer, explanation,
    }))),
];

export const expandedPractice = [...figureItems, ...hardSkillItems, ...thinSkillItems];

export function freshHardPractice(state, skill) {
  const seen = new Set([...(state.coachOpened ?? []), ...(state.retestOpened ?? []),
    ...state.attempts.map(row => row.ref.trim().toLowerCase())]);
  return expandedPractice.filter(item => item.level === 'Hard' && item.skill === skill && !seen.has(item.id)).slice(0, 4);
}
