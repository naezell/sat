import { makeReading } from './mock-reading.mjs';

const math = {
  usual: [
    ['systems','A fundraiser sold 28 bracelets. Some cost $5 and the others $9, for a total of $188. How many cost $9?',12,'An all-$5 sale would bring in $140. Each $9 bracelet adds $4, so $48 requires 12.'],
    ['equivalent','The expression (2x − 3)(x + 2) − 2x² is equivalent to x + k. What is k?',-6,'Expanding gives 2x² + x − 6 before subtracting 2x².'],
    ['probability','A collection has 40 slips. Eighteen list rivers. Of the river slips, 7 are printed in blue. What is the probability a randomly chosen river slip is not blue?',11/18,'Eleven of the 18 river slips are not blue.'],
    ['area','A rectangular garden measures 18 feet by 11 feet. A 6-by-4-foot section is paved. What is the unpaved area, in square feet?',174,'Subtract 6 × 4 from 18 × 11.'],
  ],
  flagged: [
    ['systems','A vendor packed 23 boxes. Some contain 4 jars and the rest contain 10, for a total of 146 jars. How many contain 10 jars?',9,'Twenty-three boxes of 4 would hold 92 jars. The additional 54 jars take 9 boxes with 6 extra jars each.'],
    ['equivalent','The expression (3x − 4)(x + 2) − 3x² is equivalent to 2x + c. What is c?',-8,'The constant is −4 × 2. Expansion verifies the x coefficient is 6 − 4 = 2.'],
    ['probability','A drawer has 16 postcards from lakes and 22 from mountains. Of the lake postcards, 5 have a stamp. What is the probability a randomly chosen lake postcard has no stamp?',11/16,'The eligible group is the 16 lake cards. Eleven lack a stamp.'],
    ['area','A rectangular stage is 21 feet by 12 feet. An 8-by-5-foot region holds equipment. How much stage area in square feet is free of equipment?',212,'Subtract 8 × 5 from 21 × 12.'],
  ],
};

const reading = {
  usual: [
    ['form','The bundle of sample labels for the three jars ____ on the cart beside the sink.','Which choice completes the text according to Standard English conventions?','rests','rest','are resting','have rested','Bundle is singular and controls agreement.'],
    ['synthesis','Notes: Gauge A checks pressure in 2 seconds and weighs 80 g. Gauge B checks pressure in 5 seconds and weighs 60 g. Both use the same battery.','Which choice best emphasizes a trade-off?','Gauge A gives readings faster, while Gauge B weighs less.','Both gauges use the same battery.','Gauge A weighs 80 g.','Gauge A checks pressure in 2 seconds.','A trade-off gives one advantage for each model.'],
    ['inferences','One test found that a draft shield slowed cooling when a window was open. A later trial showed little difference between cups with and without shields, but did not report whether windows were open.','Which conclusion is best supported?','The later trial does not establish whether the earlier condition was present.','The later trial shows the windows were shut.','All cups in the later trial cooled at identical rates.','The draft shield increases cooling when windows are closed.','The later trial omitted the window condition, so it cannot establish whether that condition applied.'],
    ['purpose','A bridge inspector usually examines cables in the morning. During winter, sunlight does not reach the underside until noon. On winter workdays the inspector begins later to make small surface defects easier to see.','What is the function of the second sentence?','It explains the condition that led to a change in schedule.','It states the inspection outcome.','It dates the original construction.','It contrasts cable materials.','The available light explains the later schedule.'],
  ],
  flagged: [
    ['form','The schedule of evening rehearsals for the four school bands ____ next to the office door.','Which choice completes the text according to Standard English conventions?','hangs','hang','are hanging','have hung','Schedule is singular and controls agreement.'],
    ['synthesis','Notes: Filter A cleans 6 liters per minute and weighs 4 kg. Filter B cleans 4 liters per minute and weighs 3 kg. Both remove the same particles.','Which choice best emphasizes a trade-off?','Filter A processes water faster, while Filter B is lighter.','Both filters remove the same particles.','Filter B weighs 3 kg.','Filter A cleans 6 liters per minute.','The first filter has a rate advantage and the second has a weight advantage.'],
    ['inferences','A pilot study found higher recall when readers received a second exposure a day later. A school later reported little difference in recall between groups, but its report omitted how long students waited between readings.','Which conclusion is best supported?','The school report cannot establish whether its timing matched the pilot study.','The school repeated the exact timing of the pilot study.','The school used more challenging material.','A day-long wait prevents recall.','Without the interval, the two timings cannot be compared.'],
    ['purpose','A survey team usually counts boats from a low dock. During high tides, large boats tied there block its view. The team moved to an elevated platform on high-tide mornings.','What is the function of the second sentence?','It explains the obstacle that motivated a change in location.','It reports the final count.','It identifies a new kind of boat.','It explains how tides are calculated.','Blocked sight lines explain the change of location.'],
  ],
};

export const secondPacingItems = Object.keys(math).flatMap((form, index) => [
  ...math[form].map(([skill, prompt, answer, explanation], pos) => ({
    id: `accuracy-round2-${form}-math-${pos + 1}`, skill, prompt, answer, explanation, level: 'Medium',
  })),
  ...makeReading(reading[form], `accuracy-round2-${form}-reading`, 'Medium', 3 + index * 4),
]);
