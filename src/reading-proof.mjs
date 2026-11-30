import { makeReading } from './mock-reading.mjs';

const guided = [
  ['evidence', 'A city archivist predicts that making a searchable index available online especially helps readers who arrive with a name but no street address. Visitors were randomly assigned to use the index or to search digitized directories without it.',
    'Which result would most directly support the archivist’s prediction?',
    'The index raised the completion rate from 38% to 72% for readers without an address and from 71% to 77% for readers with one.',
    'With the index, readers with an address completed more searches than readers without one.',
    'Without the index, readers who had an address took less time on average than readers who lacked one.',
    'Both groups using the index finished at a higher rate than the corresponding groups without it, with rates rising 16 percentage points in each group.',
    'The claim is about who benefits more. The gains are 34 points without an address and 6 with one.'],
  ['inferences', 'Two painters signed their works with identical initials. Conservators found that one usually used a locally made blue pigment. A recently recovered unsigned work contains that pigment. Shipping records show that the other painter bought the same pigment on at least one occasion.',
    'Which inference is most strongly supported by the text?',
    'The pigment is consistent with an attribution to the first painter but cannot establish it by itself.',
    'The unsigned work was probably produced directly after the shipment documented in the records.',
    'The first painter always signed works containing locally made blue pigment.',
    'The other painter used that pigment more often than the first.',
    'The pigment fits the first painter’s usual practice, but the other painter also had access to it.'],
  ['evidence', 'A librarian suspects that readers return more overdue books after getting a reminder that lists the individual titles, even when the reminder date, stated deadline, and late fee are held constant.',
    'Which finding would most directly support the librarian’s explanation?',
    'In a randomized comparison with otherwise identical messages, patrons whose reminders named the overdue titles returned a larger share of those books within a week.',
    'After the library began sending reminders, patrons returned more books than they had in the previous month.',
    'Patrons receiving title-specific reminders returned more books than a group given a different deadline and no reminders.',
    'Patrons said title-specific reminders looked more useful, but neither version changed the share returned.',
    'The randomized comparison isolates the title list and measures actual returns.'],
  ['inferences', 'At Lake Soren, radio tags on juvenile fish transmitted farther in open water than among reeds. Receivers detected more tagged fish in open water. A one-day net survey, which sampled equal areas in both habitats, caught similar numbers of juveniles in the two habitats.',
    'Which conclusion is most strongly supported by the text?',
    'The receiver counts alone may overstate the juveniles’ preference for open water.',
    'Juvenile fish use the two habitats equally throughout the year.',
    'The fish move from reeds into open water whenever radio tags transmit.',
    'The net survey caught different species from those carrying radio tags.',
    'Tags were easier to detect in open water. The independent survey offers a reason to question the apparent preference, but it spans one day.'],
];

export const proofGuided = makeReading(guided, 'read-proof-guided', 'Hard', 7);
const distractors = [
  ['This is a comparison of final rates rather than gains.', 'This result concerns searching without the index.', 'Equal improvements do not show a larger benefit for either group.'],
  ['The passage does not connect the timing of the painting to the shipment.', 'Usually describes pigment use, and the passage gives no signing rule.', 'A single purchase gives no basis for comparing frequency.'],
  ['A before-and-after comparison leaves other changes possible.', 'The comparison changes the deadline and removes the reminder.', 'Perceived usefulness is a different outcome from returning books.'],
  ['One day of net data cannot establish a year-round pattern.', 'Tag range depends on the habitat, and no movement mechanism is shown.', 'The passage does not distinguish species between the two samples.'],
];
proofGuided.forEach((item, index) => {
  item.choiceReasons = [...distractors[index]];
  item.choiceReasons.splice(item.answer, 0, item.explanation);
});

export const proofRetests = makeReading([
  ['evidence', 'A sound engineer argues that a rehearsal room’s new panels reduce the time a high note remains audible more than they reduce the time a low note remains audible. She measured each tone before and after installing the panels.',
    'Which set of measurements most directly supports the engineer’s claim?',
    'The high tone fell from 2.8 to 1.7 seconds, and the low tone fell from 3.4 to 3.0 seconds.',
    'After installation, the high tone remained audible for 1.7 seconds and the low tone for 3.0 seconds. No earlier values were recorded.',
    'The high tone fell from 2.8 to 2.4 seconds, and the low tone fell from 3.4 to 2.2 seconds.',
    'The previous room’s high tone lasted longer than its low tone.',
    'The high tone decreased by 1.1 seconds, versus 0.4 for the low tone.'],
  ['inferences', 'Researchers found that a seed coating delayed germination in cold soil but made little difference in warm soil. During the following year, coated seeds germinated later than uncoated seeds on several farms. Soil temperatures were not recorded during that year.',
    'Based on the text, which statement is best supported?',
    'The later germination is consistent with the cold-soil finding, but the farm observations do not establish that the soil was cold.',
    'The coated seeds delayed germination at each farm because the soil was cold.',
    'The coating changes germination more in warm soil than in cold soil.',
    'Every farm that planted coated seeds experienced the same delay.',
    'The pattern fits the earlier result, but the farm observations provide no temperature measurement.'],
  ['evidence', 'A historian argues that the original purpose of a dock’s unusually long ramp was to allow deliveries when the river was low. Later records also show pedestrians using the ramp.',
    'Which discovery would most directly support the historian’s account of the ramp’s original purpose?',
    'Construction notes specify a ramp extension so loaded carts can reach barges at the lowest normal water level.',
    'A later photograph shows pedestrians walking down the ramp beside a moored barge.',
    'A maintenance report calls the long ramp the most expensive structure to repaint.',
    'A map printed after the dock opened shows the ramp extending farther than a neighboring ramp.',
    'The construction notes describe the intended users and the water level the ramp was designed to reach.'],
  ['inferences', 'Archaeologists counted almost twice as many carved tokens in one excavated room as in another. The first room’s debris was sifted through a finer screen. In a controlled comparison, fine screens recovered many small fragments that passed through coarser ones, but both recovered complete tokens at similar rates.',
    'Which additional information would best help decide whether the difference reflects how the rooms were used?',
    'Whether the difference remains when the comparison is limited to complete tokens.',
    'Whether the archaeologists used the same brand of screen for both rooms.',
    'Whether the rooms were excavated by teams of equal size.',
    'Whether the fine screen recovered fragments from materials other than the tokens.',
    'Complete tokens were recovered at similar rates in the screen test. A difference among complete tokens would be less readily explained by screen size.'],
], 'read-proof-retest', 'Hard', 5);

export function unseenProofRetests(state, skill) {
  const seen = new Set([...(state.pilotOpened ?? []), ...state.attempts.map(item => item.ref.trim().toLowerCase())]);
  return proofRetests.filter(item => item.skill === skill && !seen.has(item.id));
}
