const table = (title, headers, rows) => ({ type: 'table', title, headers, rows,
  description: 'The table lists the observations described in the passage.' });
const chart = (type, title, headers, rows) => ({ type, title, headers, rows,
  description: 'The chart plots the measurements described in the passage.' });

const evidence = [
  ['A transit analyst thinks a late bus improved attendance at two schools, with a larger improvement at the school that previously had no direct service. The table shows the percentage of evening students attending every session.', 'Which comparison supports that claim?', [
    ['Attendance rose 19 percentage points at the school without direct service and six points at the school with it.', 'The changes are 73 − 54 and 81 − 75.'],
    ['Attendance ended eight points higher at the school with direct service.', 'Final levels alone do not tell which group improved more.'],
    ['Attendance rose 27 percentage points at the school without direct service.', 'Twenty-seven compares one group’s starting rate with the other group’s ending rate.'],
    ['Both groups improved by the same amount because both ended above 70%.', 'Crossing a threshold gives no information about the size of the improvement.']],
    table('Evening attendance by prior service', ['Prior service', 'Before (%)', 'After (%)'], [['No direct service', 54, 73], ['Direct service', 75, 81]])],
  ['In a collection of mineral samples, technicians measured the signal from a sensor before and after removing a clear coating. A researcher claims the coating made readings higher on rough surfaces but lower on smooth surfaces.', 'Which result supports the claim?', [
    ['Removing the coating lowered the reading for rough samples and raised it for smooth samples.', 'Rough falls from 71 to 59. Smooth rises from 48 to 55. Those changes imply opposite effects of the coating.'],
    ['The uncoated rough samples had higher readings than the uncoated smooth samples.', 'This compares surface types after removal rather than the effect of removal within each type.'],
    ['Removing the coating changed the rough reading by more than the smooth reading.', 'The relative magnitudes do not show that the directions were opposite.'],
    ['The rough reading rose by 12 units after removal.', 'The rough reading fell by 12 units.']],
    table('Sensor readings by surface', ['Surface', 'Coated', 'After removal'], [['Rough', 71, 59], ['Smooth', 48, 55]])],
  ['An archivist claims that a collection became more concentrated in building plans even as its number of plans dropped. She considers two inventories listing all documents present on their respective dates.', 'Which statement uses the data to support her claim?', [
    ['Plans fell from 140 to 120, but their share grew from 35% to 40%.', 'The respective shares are 140/400 and 120/300.'],
    ['The later inventory has 20 fewer plans, so its share is lower.', 'The total collection shrank more rapidly than the plan count.'],
    ['The plans’ share rose from 35% to 45%.', 'The later share is 120/300, or 40%.'],
    ['The overall collection lost 20 documents, all of which were plans.', 'The overall decline is 100, while the plan decline is 20.']],
    table('Archive inventory', ['Inventory', 'Building plans', 'All documents'], [['Earlier', 140, 400], ['Later', 120, 300]])],
  ['An engineer proposes that increasing a fan’s speed greatly improves the initial rate of drying, but that at high speed, further increases produce little additional gain. Measurements were taken at four settings.', 'Which comparison best supports both parts of the proposal?', [
    ['The first 200-rpm increase gains 7 grams per minute, while the last 200-rpm increase gains only 1.', 'The equal speed increments gain 18 − 11 and 23 − 22, demonstrating diminishing gains.'],
    ['The rate at 800 rpm is above the rate at 200 rpm.', 'Different endpoints show an overall increase, but not how the gains change.'],
    ['The rate falls after 600 rpm.', 'The rate rises from 22 to 23.'],
    ['The rate gains 12 grams per minute over each successive increase.', 'Twelve is the total gain from the first to last observation.']],
    chart('line', 'Drying rate by fan speed', ['Fan speed (rpm)', 'Rate (g/min)'], [[200, 11], [400, 18], [600, 22], [800, 23]])],
  ['An orchestra tried four ways of printing rehearsal notes. The director predicted that a diagram would help players identify entries. She predicted a larger diagram benefit when the instructions were brief than when they were detailed. Each score measures correctly identified entries out of 20. In the chart, +D identifies versions with a diagram.', 'Which result supports both predictions?', [
    ['The diagram improves the brief version by six correct entries and the detailed version by two.', 'Compare diagram versus no diagram at each instruction length. Both gains are positive and the brief gain is greater.'],
    ['The detailed version without a diagram outperforms the brief version without one.', 'This comparison concerns instruction length when no diagram is present.'],
    ['The detailed version with a diagram gets the highest score.', 'The highest final score does not show the larger gain.'],
    ['Adding a diagram to the brief version yields an eight-entry gain.', 'The gain is 15 − 9, or six.']],
    chart('bar', 'Correctly identified entries', ['Version', 'Correct entries'], [['Brief', 9], ['Brief +D', 15], ['Detail', 14], ['Detail +D', 16]])],
  ['Gardeners report that compost attracts more visits from native bees. A researcher wants to know whether the extra morning visits account for most of the increase over a full day. The same garden beds were observed for equal periods.', 'Which statement supports the researcher’s explanation?', [
    ['Morning visits accounted for 16 of the 20 extra visits recorded in compost beds.', 'Morning increased by 16 and afternoon by four, making the morning share 16/20.'],
    ['Compost beds got 30 afternoon visits, more than untreated beds got in the morning.', 'Comparing across both time and condition cannot attribute the daily increase.'],
    ['Afternoon visits about doubled in compost beds.', 'Afternoon visits increased from 26 to 30, far less than twice as many.'],
    ['Compost beds got more daytime visits than untreated beds.', 'The total comparison leaves the distribution of the increase unspecified.']],
    table('Native bee visits by observation period', ['Beds', 'Morning', 'Afternoon'], [['Untreated', 18, 26], ['Compost', 34, 30]])],
  ['A historian argues that a new ticket system shifted the distribution of visitor counts toward two smaller rooms, but that the gains were uneven. Counts include all visitors present at one of the sampled rooms at comparable hours.', 'Which statement best supports that interpretation?', [
    ['The Print Room gained 24 visitors and the Coin Room gained six as the main gallery lost 30, leaving the combined count unchanged.', 'The changes sum to zero, and the rooms receiving more visitors gained different amounts.'],
    ['The main gallery’s decline is evidence that the three rooms together lost 30 visitors.', 'The smaller rooms’ gains offset the decline.'],
    ['Both smaller rooms gained exactly 15 visitors.', 'Their actual gains are 24 and six.'],
    ['The Coin Room became the most visited room.', 'Its later count of 46 is below both other rooms’ later counts.']],
    table('Visitor counts by room', ['Room', 'Old system', 'New system'], [['Main gallery', 102, 72], ['Print Room', 26, 50], ['Coin Room', 40, 46]])],
  ['A researcher suspects that a new recording instrument improved detection at sites with weak signals, while the old and new instruments performed similarly at sites with strong signals. The table reports the number of known calls detected from the same recordings.', 'Which choice uses the table to support the prediction?', [
    ['At weak-signal sites, the new instrument detected 14 more calls; at strong-signal sites, it detected one more.', 'The paired differences are 27 − 13 and 49 − 48.'],
    ['Strong-signal sites produced more detections with the new instrument.', 'This compares signal groups rather than the gain attributable to the new instrument.'],
    ['The old instrument detected one fewer call at weak-signal sites.', 'The one-call difference occurs in the strong-signal group.'],
    ['Weak-signal sites outperformed strong-signal sites when both used the new instrument.', 'Weak sites recorded 27 detections, compared with 49 at strong sites.']],
    table('Detection by instrument and signal strength', ['Signal', 'Old instrument', 'New instrument'], [['Weak', 13, 27], ['Strong', 48, 49]])],
];

const inferences = [
  ['Two soil records show fewer pollen grains after a hillside was cleared. The second record also contains a higher proportion of intact grains; damaged grains previously included many that could not be identified. The authors report grain totals separately from identified species.', 'Which conclusion follows most directly?', [
    ['A drop in grain count does not determine whether fewer species could be identified.', 'Count and identifiability changed in opposite directions. Neither fact specifies how many distinct species were identified.'],
    ['Clearing made fewer grains intact.', 'The proportion intact was higher after clearing.'],
    ['The first record necessarily contained fewer identifiable species.', 'A lower intact proportion does not settle species richness.'],
    ['The same species contributed equal amounts of pollen to both records.', 'The passage supplies no species-level amounts.']]],
  ['A theater changed the order in which customers choose seats and dates on its website. Abandonment declined among visitors who had already chosen a date before arriving. Among visitors who entered through a page devoted to browsing dates, abandonment did not change. The theater did not survey visitors about why they left.', 'What is best supported?', [
    ['The observed change varied by how visitors arrived, although the observations do not establish their reasons for leaving.', 'The two entry groups had different outcomes, and reasons were not collected.'],
    ['All users found a seat more easily after the change.', 'Abandonment did not change for one group, and ease of finding a seat was not measured.'],
    ['The unchanged group consisted of people who never planned to buy seats.', 'No motives were collected.'],
    ['Date selection was the only obstacle for visitors who left the old site.', 'The results do not isolate one cause.']]],
  ['An editor described a set of unsigned columns as the work of one writer because their sentence lengths were similar. An assistant then found a style sheet distributed to every columnist that fixed the length of both paragraphs and most sentences.', 'Which inference follows most directly?', [
    ['The similarity is weaker evidence of common authorship once a shared length rule is known.', 'A shared editorial rule could produce the same similarity across different writers.'],
    ['The assistant established the names of the columns’ authors.', 'The style sheet supplies no authorship attributions.'],
    ['Every column must have been written by a different author.', 'The rule weakens one indicator. It does not establish multiple writers.'],
    ['The length constraint is evidence that writers ignored the style sheet.', 'The reported similarities are consistent with following it.']]],
  ['Visitors rated a gallery more comfortable during winter than summer. In winter the gallery also reduced occupancy limits and changed the ventilation schedule. Sensors logged lower humidity in winter, but the study did not independently vary occupancy and ventilation.', 'Which interpretation is warranted?', [
    ['The seasonal comparison alone cannot isolate the contribution of either operating change.', 'Occupancy, ventilation, and season all changed together.'],
    ['Reduced occupancy clearly caused the entire improvement.', 'The comparison does not isolate occupancy.'],
    ['Ventilation had no effect on humidity.', 'The study does not separately estimate ventilation’s effect.'],
    ['Visitors rated the gallery equally comfortable once humidity was considered.', 'There is no adjusted rating reported.']]],
  ['A notebook gives dimensions for a machine that appears in two photographs. The earlier photograph was taken head-on and the second from an angle. The second appears to show a wider base, though objects at comparable depths are also stretched horizontally in the image.', 'Which inference is best supported?', [
    ['The apparent width difference is insufficient evidence that the machine’s base was altered.', 'The surrounding distortion offers an alternate explanation for the measured image width.'],
    ['The machine was photographed at the exact distance used in the first photograph.', 'The shooting distance is not given.'],
    ['The notebook describes a different machine from the one in the photographs.', 'The passage identifies the photographs as depicting the machine described.'],
    ['The second photograph proves that all the machine’s dimensions grew.', 'Its perspective prevents that conclusion.']]],
  ['A researcher estimated the depth of a crater from the length of its shadow. A colleague obtained a different estimate using the same image and an updated estimate of the sun’s angle. Later radar observations were unavailable for part of the crater floor.', 'Which conclusion is supported?', [
    ['Revising an assumption can change the depth estimate even when the photographed shadow stays the same.', 'The image is shared, and the input about the sun’s angle differs.'],
    ['Radar confirmed the second estimate at every point on the crater floor.', 'The radar coverage was incomplete.'],
    ['Changes in shadow length between images account for the disagreement.', 'Both estimates use the same image.'],
    ['The two methods disagree because the crater physically deepened.', 'Changing the estimated angle can explain the disagreement.']]],
  ['A factory studied two packaging methods. When workers chose which method to use, the newer one looked faster; experienced workers disproportionately chose it. In a later comparison in which every worker used both methods, times were very similar.', 'What can be inferred?', [
    ['The first comparison may have credited the method for part of a difference associated with worker experience.', 'The newer method was used disproportionately by experienced workers, and comparing methods within workers narrowed the gap.'],
    ['The newer method was definitively slower for every experienced worker.', 'The second comparison does not establish that individual pattern.'],
    ['Workers used both methods equally often in the first comparison.', 'Choices differed by experience.'],
    ['The later comparison used only inexperienced workers.', 'The passage states that every worker tested both methods.']]],
  ['A museum attached estimates of object age to a group of unmarked coins. The estimates agree with dates reported in a trader’s ledger. A researcher learns that the original cataloger used that same ledger to assign ages where direct dates were unavailable.', 'Which inference follows?', [
    ['The agreement is weaker confirmation than agreement between two independent sources would be.', 'The catalog partly derives from the ledger, so agreement can come from sharing the same evidence.'],
    ['The ledger shows the age estimates are necessarily wrong.', 'Dependence limits confirmation without proving error.'],
    ['The cataloger assigned all ages without consulting the ledger.', 'The passage says the ledger informed some ages.'],
    ['The coins’ metal composition was independently measured.', 'No composition measurements are reported.']]],
];

const boundaryPrompt = 'Which choice completes the text so that it conforms to the conventions of Standard English?';
const boundaries = [
  ['In the later edition, the ethnographer explained why the winter record was ____ several pages had been removed to use as fuel when the research party ran out of dry wood. The new preface identifies those pages by date.',
    [['incomplete:', 'The complete clause after the colon explains the complete clause before it.'], ['incomplete,', 'A comma alone would splice two independent clauses.'], ['incomplete and,', 'The coordinating conjunction and cannot be separated from the clause it introduces by this comma.'], ['incomplete because:', 'Because needs a clause immediately after it. A colon cannot separate it from that clause.']]],
  ['The two dens closest to the ____ one in an abandoned mine, the other beneath a shed, remained occupied throughout the winter. Researchers checked both from a distance to avoid disturbing the animals.',
    [['river,', 'The comma opens the nonessential phrase describing the two dens, which closes after shed.'], ['river;', 'A semicolon would interrupt the main subject before its verb.'], ['river:', 'The preceding words lack the finite verb of the main clause.'], ['river', 'The explanatory phrase requires an opening boundary matching its closing comma.']]],
  ['A copper sheet bends readily when worked at room ____ the engineers cooled the next sheet below freezing to test how it responded. Both sheets came from the same roll.',
    [['temperature; however,', 'A semicolon separates the complete clauses, and the comma sets off however in the second clause.'], ['temperature, however,', 'The commas around however do not supply a valid boundary between independent clauses.'], ['temperature; however;', 'However belongs with the clause that follows it and should not be left between two semicolons.'], ['temperature however,', 'There is no valid independent-clause boundary before however.']]],
  ['To determine whether each plant had received the intended dose, researchers labeled the trays before ____ the labels remained attached when the trays were moved to the greenhouse later that week.',
    [['watering, and', 'A comma and coordinating conjunction join the complete clause about labeling to the complete clause about the labels.'], ['watering,', 'A bare comma would splice the two independent clauses.'], ['watering and,', 'The comma incorrectly separates and from the second clause.'], ['watering; because', 'The dependent clause beginning with because cannot stand alone after the semicolon.']]],
  ['Although the revised catalog lists a source for every ____ two of the sources refer readers to the same undated drawing. The authors state that these entries will need additional confirmation.',
    [['entry,', 'The comma closes the introductory dependent clause beginning with although.'], ['entry;', 'An although clause cannot stand alone before a semicolon.'], ['entry:', 'The material preceding a colon must be able to stand as a complete clause here.'], ['entry.', 'The period leaves an introductory dependent-clause fragment.']]],
  ['Some versions of the poem preserve the original spelling, which reflects the pronunciation of the ____ which use current spelling, make it easier for beginning readers to identify the words.',
    [['period; others,', 'A semicolon joins the independent clauses. The comma after others opens the nonessential which clause.'], ['period, others,', 'The first comma cannot join the two independent clauses.'], ['period; others', 'The closing comma after spelling needs a matching opening comma before which.'], ['period, others;', 'The first comma splices complete clauses, and the semicolon before which splits an aside from its antecedent.']]],
  ['The project’s budget lists the cost of fencing, which includes ____ gravel, which includes hauling; and labor, which makes up just under half the total. The categories let residents see which estimates are most uncertain.',
    [['installation;', 'A semicolon separates list entries that already contain internal commas.'], ['installation,', 'This comma makes gravel appear to continue the explanation of what fencing includes. The entries need matching separators.'], ['installation:', 'A colon within the first entry does not mark the boundary between parallel items.'], ['installation.', 'A period leaves the list incomplete and the remaining material a fragment.']]],
  ['The revised procedure specifies two checks before a sample can be ____ an inspection for loose particles and a measurement of surface temperature. The technician records the results on separate lines.',
    [['sealed:', 'The complete clause is followed by a list specifying the two checks.'], ['sealed;', 'The list after the blank contains no independent clause.'], ['sealed.', 'A period would leave an incomplete sentence. The list has no finite verb.'], ['sealed and', 'And would link unlike grammatical units rather than mark the introduction of a list.']]],
].map(([passage, options]) => [passage, boundaryPrompt, options]);

const connections = [
  ['Text 1: A study treated the average depth of seeds in soil as a measure of how uniformly a machine planted them. Text 2: In a field trial, two machines achieved the same average depth. One placed nearly all seeds close to that depth, while the other left many at the surface and many much deeper.', 'How does Text 2 bear on the method in Text 1?', [
    ['The same average can hide substantially different levels of uniformity.', 'Equal means coexist with very different spreads in Text 2.'],
    ['A machine’s average depth must fall when its seeds occupy more positions.', 'The example has the same mean despite a difference in spread.'],
    ['Uniformity depends on how many seeds were counted rather than where they landed.', 'The field trial distinguishes distributions of depths.'],
    ['The trial shows that depth cannot be measured at all.', 'The trial measures depth and questions one use of the mean.']]],
  ['Text 1: An urban historian puts shop signs into broad categories to track whether their letterforms changed across decades. Text 2: An art conservator studies one surviving sign, tracing shallow layers of paint to separate an original letterform from several later revisions.', 'What distinction between the approaches is supported?', [
    ['One compares designs across many signs, while the other reconstructs changes within a single sign.', 'The historian uses a collection and the conservator orders layers on an object.'],
    ['Both order paint layers on the same sign to infer its original age.', 'Only the conservator studies paint layers.'],
    ['The historian assigns individual brush marks to painters, while the conservator classifies whole streets.', 'Neither text describes this reversal of scale or these methods.'],
    ['The conservator’s revisions establish that the historian’s time categories are mistaken.', 'The texts describe different analytic tasks without a disagreement about categories.']]],
  ['Text 1: On a penguin colony census, images taken at sunrise showed fewer adults at nests than images from noon. The authors inferred that more adults leave their nests early in the day. Text 2: When we revisited those images, nests with deep shadows were much more common at sunrise. In later observations of such nests, ground observers often counted adults that the aerial images missed.', 'What qualification does Text 2 supply?', [
    ['Some of the difference could arise from a change in visibility rather than a change in where adults were.', 'The observation method can miss adults in shaded nests, a condition more common at sunrise.'],
    ['The authors counted more shaded nests at noon than at sunrise.', 'The opposite is stated.'],
    ['The noon images must have captured every adult in the colony.', 'The follow-up identifies one source of missed counts, without certifying completeness.'],
    ['The authors used ground counts to estimate nest attendance at both times in the original study.', 'The original study used aerial images. Ground observations were collected later.']]],
  ['Text 1: Researchers who favor matching earlier restoration methods use old varnish recipes to approximate the appearance paintings had when they were first shown. Text 2: Our museum uses removable coatings whose chemistry differs from that of early varnish. We want viewers to see the restored picture now and later researchers to be able to undo our treatment.', 'Which difference does the pair present?', [
    ['The first approach prioritizes recreating an earlier appearance. The second includes a priority of reversibility.', 'Each passage describes a different criterion for choosing a coating.'],
    ['The first approach treats paintings only if coatings can be removed, and the second seeks historically exact ingredients.', 'Those priorities are reversed.'],
    ['The newer coating is known to replicate the original varnish precisely.', 'Its chemistry differs, and precise appearance is not established.'],
    ['The two groups agree that coatings should be permanent.', 'The museum explicitly seeks removability.']]],
  ['Text 1: One argument for combining many small scientific datasets is that rare events may appear more often in the pooled records. Text 2: Our analysis pooled three survey series. All three used the same term for a rare event, but one series required two observations and the others required only one.', 'Which condition for using the argument in Text 1 does Text 2 illustrate?', [
    ['Researchers should check whether events were counted according to compatible definitions before drawing a pooled conclusion.', 'The same term masks differences in the required number of observations.'],
    ['Rare events must occur equally often in each dataset.', 'The problem is different definitions, not a requirement for identical frequencies.'],
    ['Researchers should exclude every dataset containing events that were observed twice.', 'Repeated observation is not intrinsically a reason to exclude data. Integration requires knowing how items were counted.'],
    ['Only large datasets can report how an event was defined.', 'The second text documents the rules in the component series.']]],
  ['Text 1: To record which messages stayed with visitors, a museum asked them to name the exhibits they remembered as they left. Text 2: A week later we gave visitors several unnamed objects and asked them to match each with an idea from the exhibit. Some visitors remembered the idea even when they could not name the exhibit.', 'What does the method in Text 2 add to the approach in Text 1?', [
    ['It checks whether an idea is retained after a delay even when its exhibit name is hard to retrieve.', 'The follow-up changes both the timing and what visitors must retrieve.'],
    ['It verifies that participants who could not name exhibits remembered nothing from their visit.', 'Some of those visitors matched objects to an exhibit’s idea.'],
    ['It measures how accurately people remember the labels while passing through the exhibits.', 'The assessment happened a week later and focused on associated ideas.'],
    ['It establishes which exhibit names were easier to say immediately after a visit.', 'That question concerns immediate recall of names, the task in Text 1.']]],
  ['Text 1: A town built three outdoor chess tables to encourage residents to use a park longer. Visitors stayed longer on days when players brought pieces. Text 2: Our park added permanent pieces but also painted the boards differently after the first season. Later visitors often stopped because they recognized the distinctive patterns from the road.', 'Which question would help distinguish the contributions described in the two texts?', [
    ['How often do visitors stop when pieces are equally available but board visibility differs?', 'Holding piece availability constant helps isolate visibility.'],
    ['How many players own pieces anywhere in the town?', 'Private ownership would not isolate the effect of visibility on visits.'],
    ['How long does the paint take to dry after application?', 'Drying time does not address use or visibility after installation.'],
    ['What rules do the visitors use when playing a full game?', 'Playing rules cannot isolate why people stop or stay.']]],
  ['Text 1: Geologists found the same fossil in two strata and suggested that those strata formed in similar environments. Text 2: Our survey found the fossil in deposits with both gravel and mud, but only in areas where spring floods carried material from a common upstream source.', 'Which statement most precisely captures the relationship?', [
    ['The second text presents a process that could distribute the same fossil into different environments.', 'Flood transport from a shared source explains the common fossil despite different deposits.'],
    ['The second text establishes that the two strata are the same age.', 'The survey reports distribution and transport, without dating strata.'],
    ['The two texts agree the fossil could survive only in gravel deposits.', 'The second finds it in mud as well as gravel.'],
    ['The two texts disagree about whether geologists found the same type of fossil.', 'Both premises depend on the same fossil appearing in more than one place.']]],
];

export const hardReadingDepth = Object.entries({ evidence, inferences, boundaries, connections })
  .flatMap(([skill, rows], group) => rows.map(([passage, prompt, options, figure], index) => {
    const answer = [1, 3, 0, 2, 3, 0, 2, 1][(index + group * 3) % 8];
    const ordered = options.slice(1);
    ordered.splice(answer, 0, options[0]);
    return { id: 'rw-hard-depth-' + skill + '-' + (index + 1), skill, passage, prompt, level: 'Hard',
      answer, choices: ordered.map(([choice]) => choice), choiceReasons: ordered.map(([, reason]) => reason),
      explanation: options[0][1], ...(figure ? { figure } : {}) };
  }));
