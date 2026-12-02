import { makeReading } from './mock-reading.mjs';
import { skills } from './model.mjs';

const reading = [
  [
    ['central', 'A town replaced some printed timetables with digital displays. Riders reported less uncertainty at stops with displays, but only when the screens showed live delays as well as scheduled times.',
      'Which choice best states the main idea?', 'The displays reduced uncertainty when they gave riders timely information about delays.', 'Riders preferred printed schedules at every stop.', 'The displays reduced the number of delays.', 'Riders became more certain solely because schedules were easier to read.', 'The improvement depended on the availability of live delay information.'],
    ['words', 'Two records give the same total harvest but classify fruit by different standards. The archivist could compare the totals, but had to ____ any claim about the share judged suitable for sale.',
      'Which choice completes the text most logically and precisely?', 'qualify', 'verify', 'amplify', 'illustrate', 'Different classification rules warrant a caveat about saleable shares.'],
    ['transitions', 'A museum’s new lights used less electricity. ____ their lower heat output let staff display fragile works for longer periods.',
      'Which choice gives the most logical transition?', 'In addition,', 'Instead,', 'Nevertheless,', 'Earlier,', 'Longer display times are another benefit, in addition to energy savings.'],
    ['boundaries', 'The entrance was restored last ____ the stairs, which require specially cut stone, will be repaired next year.',
      'Which choice conforms to Standard English?', 'summer;', 'summer,', 'summer', 'summer and,', 'The semicolon separates two independent clauses.'],
  ],
  [
    ['central', 'An orchard began posting harvest maps for seasonal workers. Teams spent less time searching for ripe trees, but only in fields where maps used visible landmarks to mark the boundaries between rows.',
      'Which choice best states the main idea?', 'The maps improved efficiency when they connected their directions to features workers could recognize.', 'Maps made workers faster by identifying which trees produced more fruit.', 'Workers used the maps mainly to learn the names of landmarks.', 'Field signs were more useful than maps in every field.', 'The reduction in search time depended on maps that referred to recognizable landmarks.'],
    ['words', 'One source records the number of boats licensed in a port; another records far fewer boats seen at its docks over the same season. A historian used both records to ____ the claim that all licensed boats docked there regularly.',
      'Which choice completes the text most logically and precisely?', 'question', 'restate', 'document', 'popularize', 'The distinct measures invite scrutiny of the claim that licensing implies regular use.'],
    ['transitions', 'The new intake pump requires less floor space than the previous model. ____ its filter can be changed without shutting off the pump.',
      'Which choice gives the most logical transition?', 'Moreover,', 'Conversely,', 'Previously,', 'Even so,', 'The filter adds a second advantage to the smaller footprint.'],
    ['boundaries', 'Samples from the shallow basin dried within ____ the deep-basin samples remained wet for nearly an hour.',
      'Which choice conforms to Standard English?', 'minutes;', 'minutes,', 'minutes', 'minutes but,', 'The clauses stand independently, so a semicolon can join them.'],
  ],
];
const math = [
  [
    ['linearFunctions', 'A linear function f satisfies f(2) = 11 and f(8) = 35. What is f(0)?', 3, 'The slope is 4, so subtract 8 from f(2).', [7, 8, 11]],
    ['nonlinearEq', 'The equation x² − 10x + 21 = 0 has two solutions. What is the greater solution?', 7, 'Factor as (x − 3)(x − 7).'],
    ['percentages', 'The price of a chair is reduced by 20% to $108. What was its original price, in dollars?', 135, 'Divide 108 by 0.80.', [86.4, 128, 129.6]],
    ['area', 'A rectangular garden has width x and length x + 6. Its perimeter is 44 meters. What is its area in square meters?', 112, 'Solve 2x + 2(x + 6) = 44 for x = 8. The area is 8 × 14.', [88, 121, 160]],
  ],
  [
    ['linearFunctions', 'A linear function g satisfies g(3) = 20 and g(9) = 50. What is g(0)?', 5, 'The slope is 5, so subtract 15 from g(3).', [10, 15, 20]],
    ['nonlinearEq', 'The equation x² − 12x + 32 = 0 has two solutions. What is the greater solution?', 8, 'Factor as (x − 4)(x − 8).'],
    ['percentages', 'The price of a lamp is reduced by 25% to $114. What was its original price, in dollars?', 152, 'Divide 114 by 0.75.', [85.5, 139, 142.5]],
    ['area', 'A rectangular porch has width y and length y + 4. Its perimeter is 48 meters. What is its area in square meters?', 140, 'Solve 2y + 2(y + 4) = 48 for y = 10. The area is 10 × 14.', [96, 120, 144]],
  ],
];

const readingReasons = [
  [
    ['The text identifies a condition where screens helped.', 'The benefit was less uncertainty about delays.', 'Live updates distinguish the helpful displays.'],
    ['The categories are not comparable as recorded.', 'The archivist needs a caveat rather than a stronger claim.', 'The issue is comparability rather than finding an example.'],
    ['Both benefits apply together.', 'The display benefit does not contrast with the energy savings.', 'The text gives no earlier event.'],
    ['A comma alone would create a comma splice.', 'Without punctuation the clauses would run together.', 'A conjunction joining these clauses needs the comma before it.'],
  ],
  [
    ['The maps used landmarks rather than yields to mark boundaries.', 'The measured benefit was less search time.', 'No comparison against field signs was reported.'],
    ['The smaller observed count gives a reason to test the claim.', 'A license does not document repeated visits.', 'The task is evaluating the claim rather than distributing it.'],
    ['The filter is another advantage rather than an opposite result.', 'The second sentence gives another feature of the new model.', 'The servicing feature does not qualify the space savings.'],
    ['A comma alone would splice two independent clauses.', 'Without a separator the two clauses run together.', 'The comma would belong before the conjunction.'],
  ],
];
const mathReasons = [
  [
    ['Subtract the slope twice from the output at input 2.', 'Eight is the decrease in output from input 2 to 0.', 'Eleven is the output at input 2.'],
    [],
    ['Multiplying the sale price by 0.80 applies another discount.', 'The discount is measured from the original price.', 'Adding 20% to the sale price uses the wrong base.'],
    ['An area of 88 is inconsistent with width 8 and length 14.', 'Eleven is half the semiperimeter, not both side lengths.', 'Use a difference of 6 with the side lengths summing to 22.'],
  ],
  [
    ['The output changes by 5 per input step, and three steps are needed.', 'Fifteen is the decrease in output from input 3 to 0.', 'Twenty is the output at input 3.'],
    [],
    ['Multiplying by 0.75 applies a second discount.', 'The $114 sale price is 75% of the original price.', 'Adding 25% to the sale price uses the wrong base.'],
    ['The side lengths are 10 and 14.', 'The area multiplies both unequal side lengths.', 'The side lengths are unequal, so do not square 12.'],
  ],
];

export const progressForms = Object.fromEntries(['progress-baseline', 'progress-followup'].map((kind, form) => [
  kind, [
    ...makeReading(reading[form], kind + '-rw', 'Medium', form + 1).map((item, index) => {
      const choiceReasons = [...readingReasons[form][index]];
      choiceReasons.splice(item.answer, 0, item.explanation);
      return { ...item, choiceReasons };
    }),
    ...math[form].map(([skill, prompt, answer, explanation, distractors], index) => {
      const choices = distractors?.map(String);
      const position = (index + form) % 4;
      const choiceReasons = [...mathReasons[form][index]];
      choices?.splice(position, 0, String(answer));
      choiceReasons.splice(position, 0, explanation);
      return { id: kind + '-math-' + (index + 1), skill, prompt, explanation, level: 'Medium',
        ...(choices ? { choices, answer: position, choiceReasons } : { answer }) };
    }),
  ].map(item => ({ ...item, reserved: true })),
]));

export function progressCheckReport(state) {
  return Object.entries(progressForms).map(([kind, items]) => {
    const run = state.runs.find(row => row.kind === kind && !row.repeated);
    const attempts = run ? state.attempts.filter(row => row.id.startsWith(run.id + '-') && row.fresh && row.timed) : [];
    const sections = ['Reading and Writing', 'Math'].map(section => {
      const selected = attempts.filter(row => skills[row.skill]?.section === section);
      const recorded = selected.filter(row => Number.isInteger(row.seconds));
      return { section, count: selected.length, correct: selected.filter(row => ['correct', 'guess'].includes(row.outcome)).length,
        blank: selected.filter(row => row.outcome === 'skipped').length,
        seconds: recorded.length ? recorded.reduce((sum, row) => sum + row.seconds, 0) : null };
    });
    return { kind, run, sections, opened: items.some(item => state.coachOpened?.includes(item.id)) };
  });
}
