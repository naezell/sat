import { makeReading } from './mock-reading.mjs';

const reading = makeReading([
  ['connections', 'Text 1: Because depictions of bowls appear earlier than inventories of those bowls, the depictions are the best evidence for when the craft reached the coast. Text 2: Some coastal images depict objects that arrived only as gifts, while repaired fragments from workshops establish that craftspeople made the objects locally.', 'Which distinction would the author of Text 2 make about the argument in Text 1?', 'Depictions can establish familiarity before they establish local production.', 'Inventories reliably establish that all listed objects were made locally.', 'Gift exchange rules out the possibility of local bowl production.', 'The depicted bowls would have been repaired before they reached the coast.', 'The evidence in Text 2 separates knowing an object from producing it.'],
  ['boundaries', 'The early samples were ____ later samples were stored under nitrogen.', 'Which choice completes the text according to Standard English conventions?', 'open to the air;', 'open to the air,', 'open to the air', 'open to the air but,', 'Both clauses can stand alone. A semicolon marks the boundary.'],
  ['transitions', 'The radio could still receive speech during the storm. ____, much of the background music was lost in the interference.', 'Which choice gives the most logical transition?', 'However', 'Similarly', 'In particular', 'As a result', 'The loss of the music contrasts with the reception of speech.'],
  ['synthesis', 'Notes: Daisy A opens at sunrise and is visited by flies. Daisy B opens after dusk and is visited by moths. Both grow at the same altitude.', 'The student wants to emphasize how flower-opening times differ. Which choice best uses the notes?', 'Daisy A opens at sunrise, whereas Daisy B opens after dusk.', 'Both flowers grow at the same altitude.', 'Daisy B is visited by moths after it opens.', 'The two flowers attract different pollinators.', 'Only the correct choice directly compares both opening times.'],
  ['inferences', 'Later collections include fewer songs credited to anonymous performers. Most of those collections drew from a new archive that required an author field, and some librarians entered the collector’s name when a performer’s name was unknown.', 'Which inference is best supported?', 'The change in credits may partly reflect a change in how missing names were recorded.', 'Anonymous performers stopped contributing songs when the new archive opened.', 'The new archive refused to include any works without an identified performer.', 'Librarians had identified every singer in the later collections.', 'Substituting a collector’s name provides another explanation for the decline in anonymous credits.'],
], 'recovery-read', 'Medium', 10);
reading[0].level = 'Hard';

const math = [
  ['nonlinearEq', 'The graphs y = x² − 6x + k and y = 2x + 1 are tangent. What is k?', 17, 'Set the equations equal and complete the square: (x − 4)² + k − 17 = 0. A single solution requires k = 17.', 'Hard'],
  ['percentages', 'A sample contains 240 grams, 15% of which is salt. How many grams of salt does it contain?', 36, 'Multiply 240 by 0.15.', 'Easy'],
  ['systems', 'Two bags and three boxes cost $28. Two bags and one box cost $16. What is the price of one box in dollars?', 6, 'Subtract the second total from the first to find two boxes cost $12.', 'Medium'],
  ['trig', 'The legs of a right triangle measure 7 and 24. What is the cosine of the angle adjacent to the 24-unit leg?', 24/25, 'The hypotenuse is 25. Cosine is adjacent over hypotenuse.', 'Medium'],
  ['linearFunctions', 'A line through (−1, 8) and (5, −4) crosses the y-axis at what y-coordinate?', 6, 'The slope is −2. At x = 0, the value is 8 − 2 = 6.', 'Medium'],
].map(([skill, prompt, answer, explanation, level], i) => ({ id: 'recovery-math-' + (i + 1), skill, prompt, answer, explanation, level }));

export function recoverySet(state, section) {
  const forms = section === 'math' ? [math, secondMath] : section === 'reading' ? [reading, secondReading] : [[]];
  const exposed = new Set([...(state.labOpened ?? []), ...state.attempts.map(row => row.ref.toLowerCase())]);
  const fresh = forms.find(items => items.every(item => !exposed.has(item.id)));
  return { items: fresh ?? forms[0], repeated: !fresh };
}

const recoveryReasons = [
  ['The source suggests inventories identify ownership, without identifying where all the objects were made.', 'A gift may come from somewhere else, but other objects could still be made locally.', 'The finding describes repairs that prove local craftsmanship and does not place all repairs before arrival.'],
  ['A comma alone cannot join the two independent clauses.', 'Two independent clauses need a boundary.', 'The comma wrongly separates but from the second clause.'],
  ['Receiving speech and losing music are contrasting outcomes.', 'The lost music is a contrast, not a specific example of speech that came through.', 'The storm may cause interference, but receiving speech does not cause the loss of music.'],
  ['A shared altitude does not address when the flowers open.', 'Only one flower’s time is implied, so there is no comparison.', 'This compares visitors, without specifying opening times.'],
  ['A difference in crediting rules can change the recorded totals even if performers keep contributing.', 'The archive required a populated field, and librarians sometimes substituted a collector’s name.', 'Collector names in some fields show that actual singers were sometimes unidentified.'],
];
for (const [index, item] of reading.entries()) {
  item.choiceReasons = [...recoveryReasons[index]];
  item.choiceReasons.splice(item.answer, 0, item.explanation);
}

const secondMath = [
  ['nonlinearEq', 'For c>0, the equation x²−cx+81=0 has exactly one real solution. What is c?', 18, 'Its discriminant is c²−324. The positive value that makes it zero is 18.', 'Hard'],
  ['percentages', 'A jacket marked $160 is reduced by 25%. What is the sale price?', 120, 'Pay 75% of $160.', 'Easy'],
  ['systems', 'A booth sells 28 hats and scarves for $164. Hats cost $7 and scarves $5. How many hats were sold?', 12, 'If all 28 were scarves, the total is $140. Replacing one scarf with a hat raises the total by $2, so 24/2=12.', 'Medium'],
  ['trig', 'A ramp rises 9 units over a horizontal run of 40. What is the sine of the angle the ramp makes with the horizontal?', 9/41, 'The ramp is the hypotenuse, of length 41. Sine is rise over hypotenuse.', 'Medium'],
  ['linearFunctions', 'A linear cost function gives C(2)=17 and C(6)=37. What is C(0)?', 7, 'Cost increases by 5 per unit. Subtract 10 from C(2).', 'Medium'],
].map(([skill, prompt, answer, explanation, level], i) => ({
  id: 'recovery-math-second-' + (i + 1), skill, prompt, answer, explanation, level,
}));
const secondReading = makeReading([
  ['connections','Text 1: Early clay markers in the central district show that the district introduced the city’s boundary system. Text 2: Almost all excavations in outlying districts have stopped above the layer in which the earliest markers would be found.','What qualification would the author of Text 2 add?','Unequal excavation depth could affect which district appears to have the earliest markers.','Excavations reveal that markers were made only downtown.','The boundary system originated outside the city.','Markers were never used to identify boundaries.','Exploration depth can account for the apparent pattern without locating the origin.'],
  ['boundaries','The divers documented two organisms in the ____ neither was listed in the previous survey.','Which choice completes the text?','cavern;','cavern,','cavern','cavern but,','A semicolon joins two complete clauses.'],
  ['transitions','The team expected the dark material to warm more slowly. ____ it reached the target temperature first.','Which transition fits?','Instead,','Therefore,','Similarly,','For example,','The outcome contradicts the expectation.'],
  ['synthesis','Notes: Gear A turns 40 times per minute and has 24 teeth. Gear B turns 30 times per minute and has 32 teeth. Goal: compare rotation rates.','Which choice uses the notes to meet the goal?','Gear A turns 10 more times per minute than Gear B.','Gear A has 24 teeth.','Gear B turns 30 times per minute and has 32 teeth.','Both gears have an even number of teeth.','The goal calls for comparing turns per minute.'],
  ['inferences','Patients who returned their paper forms had more recorded appointments than patients whose forms were missing. The database cannot show whether the missing forms belonged to patients whose appointments were recorded elsewhere.','What conclusion is supported?','The records alone may overstate the difference in appointments between the groups.','Patients with missing forms did not attend appointments.','The paper forms caused patients to book more appointments.','The database captures every appointment precisely.','Incomplete records can conceal appointments and inflate the apparent gap.'],
], 'recovery-read-second', 'Medium', 3).map((item, index) => ({ ...item, level: index === 0 ? 'Hard' : 'Medium',
  choiceReasons: item.choices.map((choice, at) => at === item.answer ? item.explanation : `${item.explanation} This choice does not follow.`) }));
export const recoveryItems = [...math, ...reading, ...secondMath, ...secondReading];
