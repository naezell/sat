// Original Hard items for daily rotation. Choices carry reasons in the same order.
function hardChoice(id, skill, prompt, options, position, figure, passage) {
  const ordered = [...options.slice(position), ...options.slice(0, position)];
  return { id, skill, prompt, level: 'Hard', choices: ordered.map(([value]) => String(value)),
    answer: (4 - position) % 4, explanation: options[0][1], choiceReasons: ordered.map(([, reason]) => reason),
    ...(figure ? { figure } : {}), ...(passage ? { passage } : {}) };
}

export const hardMathInputs = [
  ...[[3, 4, 12], [5, 12, 8], [8, 15, 10], [7, 24, 6]].map(data => ['triangles', data]),
  ...[[3, 4, 18], [5, 12, 28], [8, 15, 34], [7, 24, 50]].map(data => ['circles', data]),
  ...[[8, 12, 5], [13, 7, 8], [20, 9, 6], [16, 11, 9]].map(data => ['area', data]),
  ...[[3, 2, 7], [5, 3, 11], [4, 5, 9], [7, 4, 13]].map(data => ['nonlinearEq', data]),
  ...[[72, 4, 16], [51, 6, 9], [40, 8, 16], [67, 3, 4]].map(data => ['inference', data]),
  ...[[9, 4, 16], [16, 3, 25], [25, 3, 4], [4, 7, 9]].map(data => ['distributions', data]),
];

const mathStyles = {
  triangles(a, b, height) {
    const c = Math.hypot(a, b);
    return [`In right triangle ABC, angle C is a right angle, AC = ${2*a}, and BC = ${2*b}. A line parallel to BC meets AB and AC. The smaller right triangle shares vertex A, and its area is one-quarter the area of ABC. Its hypotenuse is one side of a rectangle whose other side is ${height}. What is the rectangle’s area?`,
      [[c*height, `Area scales with the square of corresponding side lengths. The smaller hypotenuse is half of ${2*c}, or ${c}. Multiply by ${height}.`],
        [2*c*height, 'This uses the original hypotenuse.'], [a*height, 'This uses a leg of the smaller triangle.'],
        [c*height/4, 'One-quarter describes area. The side length scales by one-half.']]];
  },
  circles(a, b, scale) {
    const c = Math.hypot(a, b);
    return [`A circle of radius ${c} has a chord at perpendicular distance ${a} from its center. The circle and chord are enlarged by the same scale factor. The corresponding chord in the larger circle measures ${2*b*scale}. What is the distance from the larger circle’s center to that chord?`,
      [[a*scale, `The original half-chord is √(${c}² − ${a}²) = ${b}, so the original chord is ${2*b}. The chord lengths give a scale factor of ${scale}. Multiply the distance by that factor.`],
        [b*scale, 'This is half the enlarged chord.'], [c*scale, 'This is the enlarged radius.'], [2*a*scale, 'The perpendicular distance scales once. It does not measure both halves of the chord.']]];
  },
  area(a, b, c) {
    return [`A closed rectangular container measures ${a} by ${b} by ${c} centimeters. A second container is similar, with 8 times the internal volume. Assume both containers have negligible wall thickness. How many additional square centimeters of surface area does the second container have?`,
      [[6*(a*b+a*c+b*c), 'An eightfold volume gives a twofold linear scale and a fourfold area. The increase is three times 2(ab + ac + bc).'],
        [8*(a*b+a*c+b*c), 'This is the entire new area.'], [2*(a*b+a*c+b*c), 'This is the original area.'],
        [14*(a*b+a*c+b*c), 'This incorrectly scales surface area by the volume factor.']]];
  },
  nonlinearEq(a, b, c) {
    const point = b+c;
    return [`For a constant k, the equation x² − 2(${point})x + k = −${a} has exactly one real solution. What is k − ${a}?`,
      [[point**2-2*a, `Completing the square yields (x − ${point})² = ${point**2} − k − ${a}. Exactly one root requires a zero right side. Subtract ${a} again from k.`],
        [point**2-a, 'This is k itself. The question asks for a difference.'],
        [point**2, 'This omits the constant on the right side and the final subtraction.'],
        [2*point-2*a, 'Complete the square with the square of half the x coefficient.']]];
  },
  inference(a, b, c) {
    const width = b*Math.sqrt(c);
    return [`A random survey estimated that ${a}% of members favor a proposal, with a margin of error of ${width} percentage points. A follow-up uses the same method and confidence level and has a sample size ${c} times as large. Its estimate is ${a-2}%. If margin of error is inversely proportional to the square root of sample size, what is the lower endpoint of the follow-up interval, as a percent?`,
      [[a-2-b, `Divide the old margin by √${c} to get ${b}, then subtract from the new estimate.`],
        [a-b, 'This centers the new interval at the old estimate.'], [a-2+b, 'Adding the margin yields the upper endpoint.'],
        [a-2-width, 'The larger sample changes the margin of error.']]];
  },
  distributions(a, b, c) {
    return [`A data set has mean ${a} and standard deviation ${b}. Each entry x is replaced by y = ${Math.sqrt(c)}(x − ${a-3}) + 4. What is the sum of the new mean and the new standard deviation?`,
      [[3*Math.sqrt(c)+4+b*Math.sqrt(c), 'Transform the mean with the full rule. A shift does not change spread, so multiply the standard deviation only by the positive scale factor.'],
        [3*Math.sqrt(c)+8+b*Math.sqrt(c), 'The added 4 shifts the mean only.'], [3*Math.sqrt(c)+4+b, 'Multiplication changes the spread as well as the center.'],
        [3*Math.sqrt(c)+4+b*c, 'Square the scale factor for variance, but use the scale factor itself for standard deviation.']]];
  },
};

export const calibrationMath = hardMathInputs.map(([skill, input], index) => {
  const [prompt, options] = mathStyles[skill](...input);
  return hardChoice('cal-m-' + (index + 1), skill, prompt, options, index % 4);
});

const reading = [
  ['inferences', 'A conservator thought a book’s pale endpapers were always pale. Beneath an unlifted label, however, their color matched the dark endpapers of a second copy. The second copy had been stored shut inside a box for a century.',
    'Which inference is best supported?', ['Exposure after binding likely lightened the visible endpapers.', 'The protected patch and the boxed copy preserve a shared darker color.'],
    ['The label was attached after the paper faded.', 'This timing cannot explain why the protected patch is darker.'], ['The boxes originally contained the same book.', 'Color similarity gives no evidence of shared storage.'], ['The boxed copy was printed on naturally paler paper.', 'The boxed paper is the darker comparison.']],
  ['purpose', 'Weather records list the snow depth at noon. To infer whether the morning train ran, a historian examines ticket stubs for trips in the opposite direction. Passengers who rode those trains would have needed the same stretch of track to be cleared.',
    'What is the function of the final sentence?', ['It explains why evidence from the opposite direction bears on the historian’s question.', 'The track shared by both trips links the stubs to the morning train.'],
    ['It disproves the snow depth record.', 'A cleared track and an accurate depth record can coexist.'], ['It establishes the precise time of the morning departure.', 'No departure time is established.'], ['It supplies an independent measurement of snowfall.', 'The evidence concerns train operations.']],
  ['connections', 'Text 1: In one study, highlighting directions on a form reduced completion time. The designers attributed the gain to making difficult sections easier to find.\n\nText 2: A trial with an equally visible border found faster completion when the border enclosed examples rather than directions. Both versions marked the same locations.',
    'How would the second author most likely evaluate the first explanation?', ['Highlighting may help, but location alone may be an incomplete explanation.', 'Different content at the same locations changed completion time.'],
    ['The first result is impossible to replicate.', 'Both trials observed a speed gain.'], ['The first trial proves that examples are unnecessary.', 'The second study found that examples made a difference.'], ['A border speeds work by hiding the examples.', 'The examples were highlighted, not concealed.']],
  ['central', 'The archivist was pleased to find that a cluster of complaints about a town clock began three months before its recorded repairs. She was less pleased to discover that the clerk had collected every year’s undated complaints on the same sheet, then dated the stack upon filing.',
    'Which choice best states the central idea?', ['A filing practice undermines an initially promising chronology.', 'The archive date reflected filing, leaving the actual sequence uncertain.'],
    ['The complaints demonstrate that repairs failed repeatedly.', 'Undated complaints cannot establish recurrence after repair.'], ['The clerk’s dates show that townspeople protested late repairs.', 'The timing of the protest is the uncertain point.'], ['The clock was repaired in response to an unusually long complaint.', 'Length and causal influence are not given.']],
  ['words', 'Marine crews wrote down what they could see of the wreck on each dive. Since no diver ever had sight of the entire hull, the artist had to ____ a view of it from the crew’s partial sketches.',
    'Which choice most logically completes the text?', ['synthesize', 'The artist combines partial depictions into one composite view.'], ['corroborate', 'No existing full view is mentioned for the sketches to confirm.'], ['disentangle', 'The goal is to join the pieces, rather than to separate them.'], ['attenuate', 'The gathered sketches allow the artist to build up a view, not to weaken it.']],
  ['inferences', 'The city counted riders before and after installing signs at twelve stations. Usage increased at eight. Several months earlier, the city had selected all twelve because a scheduled event nearby was expected to attract riders after installation.',
    'Which inference is most defensible?', ['The increase alone cannot isolate the effect of the signs.', 'The planned events provide an alternative explanation for the increase.'], ['The signs reduced ridership at the eight stations.', 'The stated direction of change was an increase.'], ['The four other stations were unaffected by the events.', 'No station-level event effects were isolated.'], ['A sign’s effect depends on how long an event lasts.', 'The passage contains no comparisons by event length.']],
  ['inferences', 'Salt crystals in sample A formed above an ink line. In sample B, ink was present only on the exposed surface of the crystals. The laboratory found no evidence that the ink passed through a solid crystal.',
    'Which conclusion about the order of events is best supported?', ['The crystals formed after the ink in A and before the ink in B.', 'In A ink is below the crystals. In B it is only on their exposed surface.'], ['The ink was applied before the crystals in both samples.', 'In B surface-only ink supports application after the crystals formed.'], ['The samples were inked at the same time.', 'The layers give separate local sequences, with no common dates.'], ['Crystals dissolved the ink in both samples.', 'Ink occurs in both samples and no dissolution was reported.']],
  ['connections', 'Text 1: Libraries should remove fine notices because the notices discourage people from borrowing.\n\nText 2: One library removed fines and left the old notices up for a month. Borrowing rose only after the notices were covered.',
    'What does Text 2 contribute to the claim in Text 1?', ['Evidence consistent with the notices having an influence apart from actual fines.', 'The change followed the removal of the visible notices, after fines had already ended.'], ['Evidence that old fines were collected after the change.', 'Collection was never described.'], ['Proof that every borrower knew the fines had ended.', 'Borrowers may have inferred policy from the old notices.'], ['Evidence that notices encouraged borrowing.', 'Observed borrowing rose after the notices were covered.']],
  ['words', 'The first editor thought the pilot interviews ____ the proposal: although several callers liked it, they repeatedly named conditions under which they would oppose it.',
    'Which choice most logically completes the text?', ['qualified', 'The conditions limit how broadly the apparent support can be understood.'], ['vindicated', 'The reservations weaken a reading of outright vindication.'], ['ratified', 'Interview responses do not enact or formally approve the proposal.'], ['repudiated', 'Conditional approval is not outright rejection.']],
  ['central', 'A survey of popular fountains seemed to favor large plazas. Yet the same survey showed that, among fountains with places to sit, popularity hardly varied by plaza size. The observer revised her report to stress a feature of the fountain surroundings that the first summary had concealed.',
    'What is the central idea?', ['Comparing fountains with seating complicates an apparent link between popularity and plaza size.', 'Among fountains with seating, the apparent size pattern largely disappears.'], ['The report establishes that smaller plazas are universally preferred.', 'No universal preference was observed.'], ['Almost all fountains in the survey had seats.', 'The proportion with seating is unspecified.'], ['The observer stopped collecting data about fountain popularity.', 'The observer revised the interpretation of the data already collected.']],
  ['purpose', 'Tree-ring evidence suggested a dry decade. The museum label also noted that the trees had been transplanted midway through that interval. It left open whether the move increased the stress already indicated by the regional records.',
    'Why does the text mention the transplant?', ['To identify a possible additional cause of the local signal.', 'Regional records support drought, and transplanting may add stress.'], ['To show that the region had an unusually wet decade.', 'The contrast does not reverse the regional drought record.'], ['To establish the exact year the dry decade ended.', 'The move took place midway through the interval.'], ['To establish that transplanted trees are always unreliable.', 'One possible complication does not support a universal conclusion.']],
  ['transitions', 'The curator could trace the sketch to the engraver’s studio. The paper supplier did business with several artists in that studio. ____, the place of production was better documented than the hand that made the sketch.',
    'Which choice completes the text with the most logical transition?', ['Thus', 'The final sentence draws an inference from the two observations.'], ['Nevertheless', 'The final sentence follows from, rather than contradicts, the observations.'], ['Previously', 'The relationship is evidentiary, not chronological.'], ['For instance', 'The sentence draws a conclusion about what the evidence establishes about the sketch.']],
];

export const calibrationReading = reading.map(([skill, passage, question, ...options], index) =>
  hardChoice('cal-r-' + (index + 1), skill, question, options, index % 4, undefined, passage));

// Each table poses a different reasoning task. Alternatives can be true
// statements about a row while failing to substantiate the requested claim.
const evidenceTables = [
  ['Dune cover by distance from trail', ['Distance (m)', 'Fenced (%)', 'Open (%)'], [[5,23,12],[20,42,39],[40,56,55]],
    'An ecologist argues that the difference in plant cover between fenced and open dunes is concentrated close to a trail.',
    'At 5 m the cover differs by 11 points, compared with 3 at 20 m and 1 at 40 m.', 'Compare the cover gap at all three distances.',
    'Fenced dunes at 40 m have the greatest cover.', 'The maximum fenced cover does not compare the fenced and open gaps.',
    'Open dunes have 39% cover at 20 m.', 'This supplies one reading without a comparison.',
    'The fenced dune has higher cover at all three distances.', 'The direction alone does not show where the magnitude is largest.'],
  ['Trays accepted by orchard inspectors', ['Orchard', 'Submitted', 'Accepted'], [['East',80,60],['West',45,36],['North',100,68]],
    'An editor claims that the orchard with the largest number of accepted trays did not have the highest acceptance rate.',
    'North had the most trays accepted, but West’s acceptance rate was 80%, compared with North’s 68%.', 'The comparison uses counts and within-orchard rates.',
    'East and West submitted 125 trays combined.', 'A combined submission count gives neither a rate nor a maximum acceptance count.',
    'West had 36 trays accepted, fewer than either orchard.', 'This supplies the count without showing West’s higher rate.',
    'North submitted more trays than East.', 'Submission totals alone do not establish the claim about acceptances.'],
  ['Pump energy during irrigation tests', ['Hose', 'Water (L)', 'Energy (Wh)'], [['A',40,60],['B',60,72],['C',100,130]],
    'An engineer claims that hose B transferred water with the lowest energy cost per liter even though it used more total energy than hose A.',
    'B used 1.2 Wh per liter, below A’s 1.5 and C’s 1.3, while using 12 Wh more than A.', 'Both parts of the claim are explicit.',
    'B used 72 Wh, more than A and less than C.', 'Those totals do not compare energy per liter.',
    'C moved more water than A and B individually.', 'Total water does not establish efficiency.',
    'A moved 40 liters using 60 Wh.', 'A’s data alone say nothing about B’s rank.'],
  ['Antique maps digitized during a trial', ['Week', 'Target', 'Completed'], [[1,22,18],[2,29,28],[3,40,36]],
    'A librarian claims that the number completed climbed each week, but the shortfall shrank only once.',
    'Completions rose from 18 to 28 to 36, and the gaps from target were 4, 1, and 4.', 'The gap fell from week 1 to 2 and then rose.',
    'The target increased from 22 to 40 by week 3.', 'A target trend does not show completion or shortfall.',
    'Week 3 had the most completions.', 'This omits week 2 and the sequence of shortfalls.',
    'Week 2 had 28 completions and a target of 29.', 'This gives one gap without its direction over time.'],
  ['Samples from three kiln tests', ['Treatment', 'Uncracked (%)', 'Warped (%)'], [['Untreated',68,6],['Cool',81,14],['Warm',79,5]],
    'A technician argues that the treatment that performed best on cracking came with a disadvantage on warping.',
    'The cool treatment had the highest percentage of uncracked samples and also the highest percentage of warped samples.', 'The same row tops both columns, showing the trade-off.',
    'The warm treatment had the fewest warped samples.', 'The point concerns which treatment led on cracking and its trade-off.',
    'The untreated samples were 68% uncracked.', 'A single baseline does not establish both outcomes.',
    'The cool and warm treatments differed by two points in uncracked samples.', 'This does not show the cost on the second measure.'],
  ['Passenger wait times at two stops', ['Period', 'A (minutes)', 'B (minutes)'], [['Early',14,11],['Midday',8,9],['Evening',15,10]],
    'A rider claims that the stop with the shorter wait depended on the time of day.',
    'B had a shorter wait early and in the evening, but A had a shorter wait at midday.', 'The ordering of the stops reverses across periods.',
    'A had its longest wait in the evening.', 'Within-stop time variation alone does not show a reversal.',
    'B had an early wait of 11 minutes.', 'One reading makes no comparison.',
    'The midday waits differed by one minute.', 'The small difference alone does not show reversals.'],
  ['Changes in roof temperature', ['Roof', 'Before (°C)', 'After (°C)'], [['Tile',40,34],['Metal',46,38],['Gravel',43,36]],
    'A report claims that the roof that cooled the most did not end up at the lowest temperature.',
    'Metal cooled by 8°C, more than either other roof, but tile finished at 34°C compared with metal’s 38°C.', 'The largest drop and the lowest final reading belong to different roofs.',
    'Metal started warmer than the other roofs.', 'A starting rank alone does not give a change or final rank.',
    'Gravel cooled by 7°C.', 'This does not identify either of the two claimed extremes.',
    'Tile had both the lowest starting and lowest final reading.', 'This demonstrates the final ranking only.'],
  ['Museum attendance by exhibit', ['Exhibit', 'Prior day', 'Open night'], [['Jewelry',120,150],['Coins',60,84],['Textiles',80,100]],
    'A researcher claims that two exhibits shared the same proportional increase even though their increases in number differed.',
    'Jewelry gained 30 on 120 and textiles gained 20 on 80, so both rose by one-quarter.', 'The gains differ but the ratios match.',
    'Coins gained 24 visitors and finished with 84.', 'The claim asks for equal proportional growth across two exhibits.',
    'Jewelry ended with the highest attendance.', 'Final rank does not show change relative to baseline.',
    'Textiles ended with 20 more visitors than on the prior day.', 'One absolute difference cannot establish the paired proportional change.'],
  ['Backup operation tests', ['Mode', 'Files restored', 'Minutes'], [['A',240,20],['B',180,12],['C',300,25]],
    'An operations lead claims that the mode with the fewest restored files restored them at the fastest rate.',
    'B restored 180 files at 15 per minute. A and C restored more files but each averaged 12 per minute.', 'Counts and rates locate the two different rankings.',
    'C restored more files than A in five more minutes.', 'The comparison omits B, the mode central to the claim.',
    'B took 12 minutes, the least time of any mode.', 'Time alone does not establish a rate.',
    'A restored 240 files in 20 minutes.', 'One row cannot identify the lowest count or fastest rate.'],
  ['Page legibility by lighting', ['Paper', 'Warm (%)', 'Cool (%)'], [['Ivory',64,80],['White',72,83],['Blue',78,81]],
    'The authors claim that changing the lighting improved legibility for all papers but helped the initially least legible paper most.',
    'Ivory rose 16 points from 64%, the lowest warm-light result, while white rose 11 points and blue rose 3.', 'The table supports both a common direction and an especially large improvement.',
    'White had the highest cool-light result.', 'A final maximum gives neither the direction of all changes nor the largest improvement.',
    'Blue outperformed ivory in warm light.', 'This only gives the two starting positions.',
    'Ivory and blue were close in cool light.', 'The final difference does not show the improvements.'],
  ['Algae patch counts', ['Site', 'Near cliff', 'Away from cliff'], [['North',12,25],['South',22,17],['East',15,15]],
    'A field report cautions against claiming that distance from a cliff has the same directional association with patch counts at all sites.',
    'Moving away from the cliff corresponded to an increase at North, a decrease at South, and no change at East.', 'The changes go in opposite directions or remain level.',
    'The North away-from-cliff count was 25.', 'A single cell cannot show how direction differs.',
    'The South near-cliff count exceeded the East near-cliff count.', 'This keeps distance fixed and compares sites instead.',
    'The East near-cliff count and away count were both recorded.', 'The presence of measurements does not establish their values or the three directions.'],
  ['Bicycle repairs logged by task', ['Task', 'Scheduled', 'Completed'], [['Brake',20,16],['Tire',50,42],['Chain',30,27]],
    'A coordinator claims that tire repairs had the largest absolute shortfall and chain repairs the smallest proportional shortfall.',
    'Tire repairs were 8 short, the largest gap, and chain repairs were 3 of 30 short, a smaller fraction than either other task.', 'Counts and fractions answer the two different comparisons.',
    'Tire repairs had 42 completions, the largest completed total.', 'A high count does not show the gap from scheduled repairs.',
    'Chain repairs exceeded brake repairs in completions.', 'This compares totals rather than shortfall rates.',
    'Brakes were 4 short of 20 scheduled repairs.', 'The brake row alone does not identify either claimed extreme.'],
];

export const evidencePractice = evidenceTables.map(([title, headers, rows, passage, ...alternatives], index) =>
  hardChoice('cal-evidence-' + (index + 1), 'evidence', 'Which choice most effectively uses data from the table to support the claim?',
    Array.from({ length: 4 }, (_, position) => alternatives.slice(2 * position, 2 * position + 2)), (index + 2) % 4,
    { type: 'table', title, description: 'The table lists the measurements for each group.', headers, rows },
    title + '. ' + passage));

const syntaxRows = [
  ['inferences', 'Although the receiver, which oscillated even when the transmitter was disabled, appeared to amplify the distant signal, the engineer attributed only the oscillations that began upon reconnecting the transmitter to the transmission.',
    'What does the engineer’s conclusion imply?', ['Some oscillations had a cause other than the transmission.', 'Oscillations were present with the transmitter disabled.'], ['Reconnecting eliminated the oscillations.', 'Some began at reconnection.'], ['All oscillations represented the distant signal.', 'The engineer attributed only a subset to the transmission.'], ['The transmitter had failed permanently.', 'The hardware was reconnected, and a permanent fault is unstated.']],
  ['central', 'The proprietor, who scarcely objected to the expense of replacing the windows when it was represented to him as an expense to be borne by the town, found upon reading the account that his zeal for the repairs had been less considerable than he supposed.',
    'Which choice best paraphrases the main idea?', ['The proprietor’s support for repairs weakened when he read the bill.', 'The aside says he was comfortable when the town seemed responsible; the main clause reveals his changed enthusiasm.'], ['The proprietor refused to consider the repairs from the start.', 'His first reaction was acceptance.'], ['The town’s enthusiasm faltered after the windows were replaced.', 'The change described belongs to the proprietor.'], ['The proprietor objected because the bill priced the wrong windows.', 'The price or type of window is unspecified.']],
  ['inferences', 'Only after the observers, whose first encounters with the birds took place exclusively along the coast, recorded the same call inland did the researchers abandon the claim that the call was peculiar to nesting birds at the shore.',
    'Which inference is best supported?', ['Before the inland observation, the researchers still accepted the shore-specific claim.', 'The main sentence says the claim was abandoned only after inland recording.'], ['The birds nest exclusively inland.', 'Finding a call inland does not establish nesting locations.'], ['The inland call was distinct from the coastal call.', 'The text calls it the same call.'], ['The coastal records were withdrawn.', 'The claim was revised; the observations remain.']],
  ['purpose', 'It was not that the ledger, much discussed since its discovery, contained an amount the council had failed to record elsewhere. Its interest lay in the fact that the treasurer, who kept the council’s formal accounts, had entered a date that preceded those on every published receipt.',
    'How does the first sentence develop the passage?', ['It rules out one explanation for the ledger’s significance before the passage offers another.', 'An unrecorded amount is denied; earlier dating is the actual significance.'], ['It establishes that all receipts contained incorrect amounts.', 'The passage distinguishes receipt dates from amounts.'], ['It presents one of two competing dates.', 'The dating comparison starts in the second sentence.'], ['It concedes that the treasurer did not keep official accounts.', 'The treasurer did keep them.']],
  ['inferences', 'Unless the glaze, which cracked in a handful of pieces after firing, cooled at the same rate as the underlying clay, the curvature of the vessel alone would not allow the technician to identify the process responsible for the damage.',
    'Which statement about the technician’s conclusion follows?', ['If the cooling rates differed, curvature by itself could not identify the cause.', 'The unchanged core is that without matching rates, curvature alone is insufficient.'], ['A matching cooling rate would guarantee a crack-free piece.', 'No condition is given for avoiding damage.'], ['The technician found the same rate in all pieces.', 'The text poses a condition, without reporting that it held.'], ['The curvature always identifies the underlying process.', 'This disregards the condition on cooling rates.']],
  ['central', 'So little consequence did the keeper attach to the mislaid key, which he believed had never left the office, that he searched the desk only after the courier, on finding it in a returned envelope, asked what lock it fitted.',
    'Which choice most accurately restates the account?', ['The keeper delayed searching until the courier found and asked about the key.', 'The construction “so little ... that” introduces the delay as a consequence of his indifference.'], ['The keeper found the key while showing the courier the desk.', 'The courier found it in an envelope.'], ['The courier assumed the key was still in the office.', 'That belief belonged to the keeper.'], ['After the key was found, the keeper searched for an envelope.', 'His search was of the desk and concerned the key.']],
  ['purpose', 'The first archive supplied dates precise enough to distinguish weekly meetings. The second, though lacking dates for individual meetings, supplied one record that fixed a boundary: all the sheets had been bound together before the building moved in 1902.',
    'What function does the clause about the move serve?', ['It establishes the latest possible date for the assembled sheets.', 'If the sheets were already bound before the move, the move sets an upper bound.'], ['It places each meeting in the correct week.', 'The second archive lacks dates for the individual meetings.'], ['It establishes where the meetings took place after 1902.', 'The move is used as a time marker only.'], ['It proves that the first archive is more recent.', 'The dates of the two archives are not compared.']],
  ['inferences', 'Whereas the metal clips, which the survey team had counted as part of the case, came from a later repair, the wood that enclosed them on three sides bore a tool mark documented before the case left the original workshop.',
    'Which inference is most strongly supported?', ['The clips’ date should not be used to date the wood.', 'Two components have different histories, and surviving evidence dates the wood earlier.'], ['The wood was added after the clips.', 'The mark on the wood was already documented at the workshop.'], ['The clips were fabricated at the original workshop.', 'The clips are identified with a later repair.'], ['The team discovered a second case.', 'The comparison concerns parts of a single case.']],
  ['central', 'The reform, unpopular chiefly among traders who had outgrown the market stalls they continued to rent, allowed them to surrender those stalls without paying for the remainder of the season. What irked them was a second provision that prohibited the same traders from leasing larger stalls that year.',
    'Which choice best states the traders’ objection?', ['They could leave their stalls early, but the rules blocked larger replacements that year.', 'The initial provision was favorable. The second provision is called the source of their frustration.'], ['They objected to having to pay the rest of the season after leaving.', 'The reform removed that payment requirement.'], ['They complained that small stalls were unavailable.', 'The stalls they had outgrown were too small.'], ['They wanted leasing banned for the rest of the year.', 'They sought access to larger stalls.']],
  ['purpose', 'Of those trials in which the capsule opened before sunrise, two, which the team repeated on the same balcony, used a different closure. The balcony detail matters because a change of site would have made wind exposure another potential cause of any difference.',
    'What does the final sentence explain?', ['Why repeating the trials at one location helps interpret the results.', 'Keeping the site fixed removes a proposed source of variation.'], ['Why the capsules predict sunrise at different sites.', 'Prediction accuracy is not discussed.'], ['Why the closure was chosen for a windier site.', 'The site was held constant.'], ['How wind was measured in all trials.', 'The condition is a possible confound; a wind measurement is not provided.']],
  ['inferences', 'The maps, whose labels were long taken to describe permanent settlements, were issued each spring. When the editor found that the names of seasonal gathering places changed with the spring route, she inferred that the labels reflected planning decisions for that year.',
    'What would be most consistent with the editor’s interpretation?', ['A gathering place label could disappear from the following year’s map if the planned route changed.', 'Under the interpretation, labels can depend on the annual route.'], ['The same labels must recur regardless of the planned route.', 'This contradicts the association with route changes.'], ['All mapped gathering places remained occupied year-round.', 'The passages distinguish gatherings from permanent settlements.'], ['The maps were revised only after a settlement closed permanently.', 'Maps were issued each spring and varied with the route.']],
  ['words', 'The reviewer’s praise was ____ by an observation, inconspicuous at the end of the paragraph, that no improvement appeared when the new switch was installed on the very models for which it had been presented as most promising.',
    'Which choice most logically completes the sentence?', ['tempered', 'The negative observation restrains how strongly the praise can be read.'], ['occasioned', 'The observation is contrary to the apparent praise and does not establish its cause.'], ['supplanted', 'The praise remains, albeit qualified by a limitation.'], ['rehearsed', 'The reviewer did not practice or repeat the praise in the observation.']],
];

const conventions = [
  ['The first panel describes how a weaver sets the warp, the second shows how a dyer prepares the ____ the final panel depicts two workers inspecting the finished cloth.',
    'bath, and', 'Three parallel independent clauses form a series whose final clause starts with “and.”', 'bath,', 'This leaves only a comma between independent clauses.', 'bath and,', 'The comma does not belong after “and.”', 'bath: and', 'The final clause is a third parallel item, so a colon before “and” would interrupt the series.'],
  ['The engineer had predicted that rough flooring would slow the cart, but the field trials, which began during a particularly humid ____ a different condition: the wheels absorbed moisture.',
    'week, revealed', 'Close the “which” aside before the main verb “revealed.”', 'week revealed', 'The opening comma before “which” leaves its aside unclosed.', 'week; revealed', 'A semicolon cannot stand between this subject and its verb.', 'week: revealed', 'The material before the colon leaves “the field trials” without its verb.'],
  ['The hall never had a public ____ route through the loading bay, used only during repairs, was the nearest equivalent.',
    'entrance. A', 'The statements each have a subject and verb and can stand as separate sentences.', 'entrance, a', 'The comma alone produces a splice.', 'entrance a', 'The statements would run together without a boundary.', 'entrance and, a', 'A comma does not follow “and” in this position.'],
  ['Four people sketched the façade from different positions. Records show that two of ____ Helena Ortiz and Ina Webb, compared sketches before submitting their drawings.',
    'the artists,', 'The comma after “artists” opens the aside that is closed after “Webb.”', 'the artists', 'This leaves a stray closing comma after “Webb.”', 'the artists;', 'The subject is cut off before the main verb.', 'the artists:', 'The text before a colon is incomplete inside “that two of the artists ...”.'],
  ['By noon, the makers had completed the main housing ____ attaching the small brackets, which required a finer tool, would wait until evening.',
    'itself;', '“Attaching the small brackets ... would wait” is an independent clause with a gerund subject.', 'itself,', 'A comma alone cannot join the two clauses.', 'itself', 'The clause starting with “attaching” needs a boundary.', 'itself and,', 'The coordinating conjunction cannot be followed immediately by a comma here.'],
  ['The curator cataloged every piece by composition, a task that took all ____ prepared individual labels only after the conservators had reviewed the list.',
    'spring. She', 'The first sentence ends the descriptive aside; the next begins with its own subject.', 'spring she', 'Two clauses are joined without a boundary.', 'spring, she', 'A comma cannot join these independent clauses.', 'spring; and, she', 'The punctuation after “and” inappropriately separates the subject from the conjunction.'],
  ['Some viewers attributed the color shift to the lamp, ____ explained the result poorly: a second lamp of the same type produced no shift at all.',
    'an account that', 'The noun phrase is an appositive followed by a relative clause modifying “account.”', 'an account, that', 'The “that” clause restricts the appositive and should stay attached.', 'an account it', 'Adding “it” gives a second subject without a valid clause boundary.', 'an account: that', 'The relative clause cannot stand alone after the colon.'],
  ['The museum featured only two notebooks in the ____ gardener Enid Lau’s winter planting log and forester Tom Vélez’s field inventory.',
    'case:', 'A colon follows a complete clause and introduces the two notebooks named in the list.', 'case;', 'The two notebook names form a list rather than an independent clause.', 'case.', 'The text following the period would be a fragment.', 'case, and', 'The names identify the contents of the case; “and” would incorrectly add the named books as separate entries.'],
  ['The print, although often described as an original ____ survives only in reproductions made several decades later.',
    'proof,', 'The comma closes the concessive modifier before the main verb “survives.”', 'proof;', 'The subject cannot be separated from its verb by a semicolon.', 'proof', 'The modifier opened after “print” requires a matching boundary.', 'proof:', 'The introductory material lacks the main verb required before a colon.'],
  ['The river maps depict separate ____ one shows channels near the coast, while the other shows streams above the dam.',
    'networks;', 'The clauses on either side have complete subjects and verbs.', 'networks,', 'A comma alone cannot join the first clause to the one beginning with “one.”', 'networks and,', 'A comma cannot follow “and” in this construction.', 'networks', 'A boundary is missing between separate clauses.'],
  ['Among the findings were five unusual fragments ____ one retained its original paint, only the unpainted fragments were large enough to measure.',
    'of tile. Although', 'A period ends the sentence about the tile fragments. The dependent “although” clause opens a sentence about which fragments could be measured.', 'of tile, although', 'This incorrectly strands the final independent clause after the dependent phrase.', 'of tile although', 'This leaves two independent statements without a valid boundary.', 'of tile. And although,', 'The comma after “although” separates it from its subject.'],
  ['The two guides agree on the location of the bridge ____ they disagree on its date, a distinction the new catalog explains in a footnote.',
    'itself, but', 'A comma and “but” join the two contrastive independent clauses.', 'itself,', 'A comma alone creates a splice.', 'itself but,', 'The comma belongs before the conjunction in this construction.', 'itself: but,', 'The clause introduced by “but” is the contrasting half of a coordination, and the comma cannot follow “but.”'],
];

export const syntaxPractice = [
  ...syntaxRows.map(([skill, passage, prompt, ...options], index) =>
    hardChoice(`cal-syntax-${index + 1}`, skill, prompt, options, index % 4, undefined, passage)),
  ...conventions.map(([passage, ...options], index) =>
    hardChoice(`cal-conventions-${index + 1}`, 'boundaries',
      'Which choice completes the text according to Standard English conventions?',
      Array.from({ length: 4 }, (_, i) => options.slice(2*i, 2*i + 2)), (index + 1) % 4, undefined, passage)),
];
