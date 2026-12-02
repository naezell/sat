import { makeReading } from './mock-reading.mjs';

const main = 'Which choice best states the main idea?';
const precise = 'Which choice completes the text most logically and precisely?';
const purpose = 'What is the function of the sentence in quotation marks?';

const rows = [
  ['central', 'Gardeners installed rain gauges throughout a park. Some gauges recorded less rain than nearby gauges, but only when tree branches hung directly above them. The gardeners moved those gauges before estimating total rainfall.', main,
    'The team changed its measurement setup after finding that overhanging branches could affect readings.',
    'The team found that some parts of the park received less rain than others.',
    'Tree growth increased after the team installed rain gauges.', 'The team moved every rain gauge to a single location.',
    'The link between nearby gauges and overhead branches points to measurement conditions.',
    'but only when tree branches hung directly above them', 'Gardeners installed rain gauges throughout a park.',
    'The low readings may reflect blocked gauges. They do not establish that less rain fell in those parts of the park.'],
  ['central', 'Tour guides used to distribute a list of building dates. After they added drawings showing additions to the buildings, visitors more accurately described how the street had changed. Visitors were no better at recalling individual dates.', main,
    'Drawings improved understanding of changes to the street without improving recall of dates.',
    'Combining drawings and dates improved recall of the age of each building.',
    'The tours stopped discussing the history of the street.', 'Visitors became better at drawing buildings.',
    'The two measured outcomes changed differently.',
    'Visitors were no better at recalling individual dates.', 'Tour guides used to distribute a list of building dates.',
    'The improvement concerned the sequence of physical changes, while recall of individual dates stayed the same.'],
  ['central', 'A library began publishing summaries of talks for people unable to attend. Downloads were highest for talks that had drawn small crowds. Librarians noted that several of those talks took place on weekday mornings, when many regular patrons worked.', main,
    'The summaries appear to have reached readers who might have been unable to attend some talks.',
    'Low in-person turnout proves that readers preferred the morning topics in written form.',
    'The library was able to predict downloads by counting how many patrons worked.', 'Moving talks to mornings increased in-person turnout.',
    'The contrast between turnout and downloads suggests a possible access benefit.',
    'when many regular patrons worked', 'A library began publishing summaries of talks',
    'The passage identifies a scheduling barrier. It does not measure a preference for written material.'],
  ['purpose', 'Researchers reported more gulls at a harbor after new lights were installed. “The survey also moved from midday to just before sunset.” The team repeated both observation schedules before revising its conclusion.', purpose,
    'It introduces another change that could explain the reported increase.',
    'It describes the result of the team’s follow-up comparison.',
    'It confirms that lights were the only difference between surveys.', 'It explains how the team installed the lights.',
    'The time change is background that gives the team a second explanation to test.',
    'moved from midday to just before sunset', 'after new lights were installed',
    'The sentence describes the original comparison. The follow-up happens afterward.'],
  ['purpose', 'A conservator suspected that an old map’s red ink had been mixed by its maker. “The same color appeared on labels printed by several other workshops in that city.” The conservator tested whether the inks shared a commercial formula.', purpose,
    'It presents evidence that makes a common supplier worth investigating.',
    'It establishes that the other workshops made the map.',
    'It states which commercial formula the conservator identified.', 'It explains how labels were attached to maps.',
    'A shared color invites a new explanation, which the test evaluates.',
    'several other workshops in that city', 'an old map’s red ink',
    'A common color could reflect commercially available ink, without identifying which workshop made the map.'],
  ['purpose', 'An ecologist used acoustic sensors to estimate frog activity. “The sensors pick up calls more clearly from shallow water than from deep pools.” She compared call records with direct counts before deciding whether the frogs favored the shallows.', purpose,
    'It identifies a limitation that motivates a second measurement.',
    'It explains why the second measurement showed a preference for shallow water.',
    'It describes a change in the frogs’ behavior after installation.', 'It specifies the original hypothesis about calls.',
    'Detection varies with depth, so call counts need independent corroboration.',
    'more clearly from shallow water than from deep pools', 'used acoustic sensors',
    'The text gives a reason to make the second measurement. It does not report the result.'],
  ['words', 'The consultant treated the first survey as ____ because its responses came from only one neighborhood. A broader survey would be needed before recommending a citywide policy.', precise,
    'preliminary', 'comprehensive', 'irrelevant', 'definitive',
    'The first survey can inform later work, but its limited scope prevents a final recommendation.',
    'A broader survey would be needed', 'The consultant treated the first survey',
    'Limited evidence may still be relevant. The text calls for more evidence before a final recommendation.'],
  ['words', 'The engineer used a control wheel to ____ the speed of the belt: she could turn it either way to keep the moving material at the required rate.', precise,
    'regulate', 'accelerate', 'record', 'predict',
    'A two-way adjustment controls the speed rather than changing it in only one direction.',
    'turn it either way', 'the moving material',
    'Accelerating would only increase speed, while the wheel allows increases and decreases.'],
  ['words', 'The reviewer called the reconstruction ____: the surviving outline established the doorway’s shape, but the team would reconsider its estimated height if a drawing of the intact building came to light.', precise,
    'provisional', 'arbitrary', 'definitive', 'identical',
    'The reconstruction has evidence behind it and remains open to revision.',
    'would reconsider its estimated height', 'established the doorway’s shape',
    'Arbitrary would imply no basis for the choices. The outline supplies some evidence.'],
];

const remainingReasons = [
  ['The passage does not measure tree growth.', 'Only gauges with low readings under branches were moved.'],
  ['The dates remained part of the materials.', 'Visitors described changes rather than drawing them.'],
  ['No individual data link work schedules to download counts.', 'Several morning talks drew small crowds.'],
  ['The time changed as well as the lighting.', 'The sentence is about observation timing.'],
  ['The formula is still being investigated.', 'No labeling process is described.'],
  ['The statement concerns the sensors rather than any behavioral change.', 'It describes a measurement limitation that applies regardless of the original hypothesis.'],
  ['One neighborhood does not cover the city.', 'The passage explicitly says more data are needed.'],
  ['The wheel changes speed rather than preserving a measurement of it.', 'The operator acts on the current speed.'],
  ['The height could change with new evidence.', 'The text makes no claim of exact equivalence.'],
];

export const reasoningItems = makeReading(rows, 'read-reasoning', 'Medium', 4).map((item, index) => {
  const reasons = [rows[index][10], ...remainingReasons[index]];
  reasons.splice(item.answer, 0, item.explanation);
  return { ...item, reasoningStage: index % 3, choiceReasons: reasons,
    evidence: rows[index].slice(8, 10), closest: rows[index][4], rejection: rows[index][10] };
});
