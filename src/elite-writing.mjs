const conventions = 'Which choice completes the text so that it conforms to the conventions of Standard English?';
const logicalTransition = 'Which choice completes the text with the most logical transition?';

const tiers = [1400, 1400, 1500, 1500, 1550, 1550];
const answerPositions = [1, 3, 0, 2, 0, 1, 3, 2];

function family(skill, name, rows, buildChoices, prompt = conventions) {
  return rows.map(([contextId, passage, proof, ...data], index) => {
    const [correct, ...alternatives] = buildChoices(...data);
    const offset = [...name].reduce((total, letter) => total + letter.codePointAt(0), 0);
    const answer = answerPositions[(offset + index) % answerPositions.length];
    const ordered = [...alternatives.slice(index % 3), ...alternatives.slice(0, index % 3)];
    ordered.splice(answer, 0, correct);
    return {
      id: `elite-w-${name}-${index}`,
      skill, level: 'Hard', tier: tiers[index], family: `elite-w-${name}`, passage,
      prompt: typeof prompt === 'function' ? prompt(...data) : prompt,
      choices: ordered.map(([choice]) => choice), answer, explanation: correct[1],
      choiceReasons: ordered.map(([, reason]) => reason), proof,
    };
  });
}

// In punctuation choices, the final word of the first unit travels with its punctuation.
const clauseBoundary = family('boundaries', 'independent-clauses', [
  ['maps', 'To reconstruct a shoreline erased by landfill, archivists consulted two sets of fire insurance ____ the earlier set shows wharves that were already gone by the time the later one was printed.', 'the earlier set shows wharves', 'maps', 'archivists consulted', 'the earlier set shows'],
  ['toys', 'The balance of a traditional weighted toy depends on the distribution of mass around its rounded ____ a small weight below the pivot keeps the toy upright after it is pushed.', 'a small weight below the pivot keeps the toy upright', 'base', 'The balance depends', 'a small weight keeps'],
  ['recorders', 'In the years before inexpensive digital equipment was available, members of the language project borrowed bulky reel-to-reel machines from local ____ the people whose stories they hoped to document often lived hours from the nearest electrical outlet.', 'the people whose stories they hoped to document often lived hours', 'broadcasters', 'members borrowed', 'the people often lived'],
  ['predictions', 'The score the model assigns to an image reflects the frequency of similar shapes in its training ____ that frequency can change substantially when the archive is supplemented with photographs from another period.', 'that frequency can change substantially', 'images', 'The score reflects', 'that frequency can change'],
  ['ledgers', 'Rather than consolidating expenditures made by different departments, the clerk preserved a separate record for each of the offices established under the town’s revised ____ several of the payments that appear to be duplicates in fact funded unrelated projects.', 'several of the payments that appear to be duplicates in fact funded unrelated projects', 'charter', 'the clerk preserved', 'several of the payments funded'],
  ['rain', 'Although the rims of the shallow basins appear identical in photographs that were taken before the spring ____ fine cracks in one rim allow water to escape much faster than it can escape from the other.', 'Although the rims of the shallow basins appear identical', 'rains', 'Although the rims appear identical', 'fine cracks allow', true],
], (end, left, right, subordinate) => subordinate ? [
  [`${end},`, `“${left}” is subordinate, and “${right}” begins the main clause. The comma separates those two units.`],
  [`${end};`, 'A semicolon here would require an independent clause on each side. Although makes the first unit dependent.'],
  [`${end}`, 'A comma marks the end of the introductory although clause.'],
  [`${end}:`, 'The introductory although clause cannot stand alone before a colon.'],
] : [
  [`${end};`, `“${left}” and “${right}” are the cores of two independent clauses. A semicolon can join them without a conjunction.`],
  [`${end},`, 'A comma alone creates a comma splice between two independent clauses.'],
  [`${end}`, 'Without punctuation or a conjunction, the independent clauses run together.'],
  [`${end} and,`, 'A coordinating conjunction can join independent clauses, but its separating comma belongs before and.'],
]);

const colonElaboration = family('boundaries', 'colon-elaboration', [
  ['manual', 'The restoration manual lists three substances safe to use on the housing’s original ____ distilled water, unscented soap, and a dilute solution of ethanol.', 'lists three substances safe to use', 'finish', 'three substances'],
  ['carvings', 'The long marks in each carving were made with a tool that left a distinctive ____ two shallow grooves running side by side.', 'left a distinctive', 'trace', 'a distinctive trace'],
  ['interviews', 'The oral historian separated the testimony into two kinds of material that require different approaches to ____ recollections of the strike and descriptions of its later commemoration.', 'two kinds of material', 'verification', 'two kinds of material'],
  ['rail', 'After analyzing why the trial routes had failed during repairs, the transit agency identified one constraint that any temporary service would have to ____ uninterrupted access to the hospital from both ends of the line.', 'identified one constraint', 'satisfy', 'one constraint'],
  ['ceramics', 'Although the glaze seems uniformly dark under the gallery lights, the reconstructed kiln atmosphere helps explain a feature that becomes noticeable in daylight and is easiest to see near the ____ a narrow band of red where the glaze was thinnest.', 'helps explain a feature that becomes noticeable in daylight', 'rim', 'a feature'],
  ['codes', 'The assistant, who had assumed the symbols stood for separate settlements, eventually found confirmation of a possibility suggested by the differences in the ink used in the ____ the use of two names for a single settlement.', 'found confirmation of a possibility', 'register', 'a possibility'],
], (end, cue) => [
  [`${end}:`, `The clause before the colon is complete, and the words that follow identify what the passage means by “${cue}.”`],
  [`${end}`, 'With no punctuation, the explanatory material runs into the previous clause.'],
  [`${end}, and`, 'And presents the next material as an additional parallel element, although it specifies an element already introduced.'],
  [`${end}: such as`, 'The colon already introduces the specification. Adding such as here leaves an incomplete construction and misrepresents the specification as merely illustrative.'],
]);

const pairedDashes = family('boundaries', 'paired-dashes', [
  ['names', 'The two nameplates—one written in Welsh and one in ____ hung next to each other above the entrance.', 'nameplates—one written in Welsh and one in', 'English', 'one written in Welsh and one in English'],
  ['frames', 'The frames of the earliest windows—shallow squares with hinged wooden ____ survive in only one part of the building.', 'windows—shallow squares with hinged wooden', 'shutters', 'shallow squares with hinged wooden shutters'],
  ['scores', 'A count of archival concert programs—many of them unsigned and some annotated by different ____ establishes when the quartet began including the piece in public performances.', 'programs—many of them unsigned and some annotated by different', 'hands', 'many of them unsigned and some annotated by different hands'],
  ['bricks', 'The irregular bricks—discarded by the manufacturer after firing, then salvaged by nearby ____ provide a textured outer surface without bearing any of the roof’s weight.', 'bricks—discarded by the manufacturer after firing, then salvaged by nearby', 'builders', 'discarded by the manufacturer after firing, then salvaged by nearby builders'],
  ['records', 'The most legible sets of station readings—the ones that technicians copied onto heavy paper at the end of each month, even when storms temporarily interrupted ____ proved insufficient for reconstructing the timing of the coldest nights.', 'readings—the ones that technicians copied onto heavy paper', 'transmission', 'the ones that technicians copied onto heavy paper …'],
  ['engravings', 'Several copies of the engraving—the printer evidently used the worn copper plate after a colleague restored its border but before the central figures were ____ contain faint shadows in areas that were originally unmarked.', 'engraving—the printer evidently used the worn copper plate', 'reworked', 'the printer evidently used the worn copper plate …'],
], (end, aside) => [
  [`${end}—`, `The second dash closes the interruption beginning “${aside}.” The main sentence continues immediately after that dash.`],
  [`${end},`, 'A comma cannot close an interruption opened by a dash within this continuing sentence.'],
  [`${end}`, 'Without the closing dash, the inserted material and the main clause are left undivided.'],
  [`${end});`, 'No opening parenthesis precedes the interruption, and a semicolon would divide the main sentence before its verb.'],
]);

const restrictiveModifier = family('boundaries', 'restrictive-relative', [
  ['labels', 'Some labels still bear their original ink; others were rewritten when the collection moved. For the display, place only the ____ can be traced to the first inventory beside the opening panel.', 'place only the ____ can be traced to the first inventory', 'labels', 'labels with a traceable inventory entry'],
  ['photographs', 'Of the station’s two hundred photographs, only six depict its canopy. The exhibition will use only those ____ show the original canopy above the platforms.', 'will use only those ____ show the original canopy', 'photographs', 'photographs showing the canopy'],
  ['valves', 'The contractor stocked several kinds of valves, but the ones rated for lower temperatures are incompatible with the kiln. An instruction issued just before the trial specifies that only ____ can tolerate repeated exposures above 400°C should be installed.', 'only ____ can tolerate repeated exposures above 400°C', 'valves', 'valves able to tolerate repeated high temperatures'],
  ['algorithms', 'Different teams had published several algorithms for estimating the loss. To see whether rounding was driving the disagreement, the analyst compared only the ____ preserve intermediate values to at least four decimal places.', 'compared only the ____ preserve intermediate values', 'algorithms', 'algorithms retaining intermediate precision'],
  ['walkways', 'Contractors resurfaced some routes within the public park decades ago, and maps from that period omit the material used on several paths. To estimate how quickly the first paving material breaks down, inspectors examined only those ____ still retain a continuous layer of that original surface.', 'only those ____ still retain a continuous layer', 'walkways', 'walkways retaining the original pavement'],
  ['editions', 'Annotations identifying the performers are present in a few early editions of the songbook. To avoid attributing a late revision to the original editor, the scholars relied only on the ____ can be shown independently to predate the editor’s departure from the press.', 'relied only on the ____ can be shown independently to predate', 'editions', 'editions that predate the editor’s departure'],
], (noun, subset) => [
  [`${noun} that`, `The clause identifies ${subset}, so that introduces it without a separating comma.`],
  [`${noun}, that`, 'The clause defines the subset under consideration. The comma incorrectly separates this essential clause.'],
  [`${noun}, which,`, 'The comma after which separates the relative pronoun from its verb. The defining clause should also begin without a comma.'],
  [`${noun}; which`, 'A semicolon cannot separate the noun from its attached relative clause.'],
]);

const coordinatingComma = family('boundaries', 'coordinating-comma', [
  ['dye', 'Dyed yarn acquires its final color only after it ____ the shade can be predicted from a sample dried under the same conditions.', 'the shade can be predicted', 'dries', 'the shade can be predicted'],
  ['guides', 'The trail guides give distances between successive ____ they provide no information about elevation.', 'they provide no information about elevation', 'markers', 'they provide'],
  ['buffers', 'The closed captions were originally stored separately from the video to keep early playback software from loading too much data at ____ the archive now bundles both files to make them easier to preserve together.', 'the archive now bundles both files', 'once', 'the archive bundles'],
  ['seeds', 'The seeds harvested from the shaded plot germinated sooner than the seeds from the exposed ____ their stems grew more slowly during the first week.', 'their stems grew more slowly', 'plot', 'their stems grew'],
  ['brochures', 'The map’s author had access to surveys that accurately documented the lower valley as far as the older wooden ____ he chose to leave that part of the valley unmarked on the edition intended for visitors.', 'he chose to leave that part of the valley unmarked', 'bridge', 'he chose'],
  ['receipts', 'Most of the receipts filed under the property owner’s name in surviving tenant records concern improvements to the northern ____ a handful document unexpected expenses related to repairs on the southern side.', 'a handful document unexpected expenses', 'wing', 'a handful document'],
], (end, right) => [
  [`${end}, but`, `But links complete clauses here, since “${right}” has its own subject and verb. The comma comes before the conjunction.`],
  [`${end},`, 'A comma alone would splice two complete clauses.'],
  [`${end} but,`, 'The comma belongs before the coordinating conjunction and cannot follow it here.'],
  [`${end}; but,`, 'The semicolon plus but and a trailing comma incorrectly punctuates the simple coordination.'],
]);

const conjunctiveAdverb = family('boundaries', 'conjunctive-adverb', [
  ['vault', 'Elevating the records above floor level protected them during a plumbing ____ dust continued to accumulate on exposed folders.', 'dust continued to accumulate', 'leak', 'however', 'dust continued'],
  ['landings', 'The team found visible damage on just one of the stair ____ it reinforced all four before reopening the building.', 'it reinforced all four', 'landings', 'nevertheless', 'it reinforced'],
  ['engines', 'A maintenance log dated the first failure to the beginning of the year in which the manufacturers revised the ____ the person who wrote the log marked several earlier repairs in the margin.', 'the person who wrote the log marked', 'engines', 'however', 'the person marked'],
  ['polishing', 'Polishing can remove the scratches that accumulate in the upper layer of the ____ it often leaves the underlying stresses unchanged.', 'it often leaves the underlying stresses unchanged', 'glass', 'however', 'it often leaves'],
  ['pressings', 'The pressing machines that produced the first copies of the recording usually left a small raised circle around the ____ the archive eventually found two authenticated early copies whose labels had no such circle.', 'the archive eventually found two authenticated early copies', 'label', 'nevertheless', 'the archive eventually found'],
  ['thermal', 'The survey team programmed each sensor to wait for two successive increases before reporting any rise greater than the threshold established during ____ several sensors reported abrupt spikes that did not appear in independently logged temperature readings.', 'several sensors reported abrupt spikes', 'calibration', 'however', 'several sensors reported'],
], (end, connector, right) => [
  [`${end}; ${connector},`, `“${right}” starts an independent clause. The semicolon separates it from the preceding clause, and the comma sets off ${connector} at its start.`],
  [`${end}, ${connector},`, 'The commas around the transition still leave two independent clauses joined by a comma alone.'],
  [`${end}; ${connector};`, 'The first semicolon separates the clauses. The second cannot separate the introductory transition from its clause.'],
  [`${end} ${connector},`, 'A comma after the transition does not supply the missing boundary between the independent clauses.'],
]);

const seriesPunctuation = family('boundaries', 'complex-series', [
  ['tour', 'The tour included stops in Newark, New ____ Albany, New York; and Providence, Rhode Island.', 'Albany, New York; and Providence, Rhode Island', 'Jersey'],
  ['tests', 'The workshop tested an ash board, which bowed after two ____ a maple board, which barely moved; and a birch board, which split along the grain.', 'a maple board, which barely moved; and a birch board, which split', 'hours'],
  ['canals', 'The survey assigned a different purpose to each channel: the northern cut, where runoff from the hills ____ the central cut, where barges could turn; and the southern cut, where excess water entered the marsh.', 'the central cut, where barges could turn; and the southern cut', 'collected'],
  ['buildings', 'The restoration plan names three buildings eligible for the new grant: the depot, in use until ____ the signal house, which still contains its original wiring; and the warehouse, which was moved in 1974.', 'the signal house, which still contains its original wiring; and the warehouse', '1981'],
  ['excerpts', 'According to the curator’s inventory, the folder contains a letter from the bookseller, whose purchase of the first edition was announced in the ____ a notice from the publisher, which lists the bookseller’s remaining stock; and a clipping from the local paper, which records the closure of the shop.', 'a notice from the publisher, which lists the bookseller’s remaining stock; and a clipping', 'spring'],
  ['climate', 'The baseline recordings for the analysis came from a station on the plateau, where winds above the tree line disrupted the initial ____ a station on the coast, whose readings were duplicated by a nearby observatory; and a station in the valley, where several instruments shared the same enclosure.', 'a station on the coast, whose readings were duplicated by a nearby observatory; and a station', 'installation'],
], end => [
  [`${end};`, 'The semicolon marks a boundary between list entries that contain commas and matches the semicolon before the final entry.'],
  [`${end},`, 'A comma here would fail to distinguish the end of the first list entry from the internal comma in that entry.'],
  [`${end}:`, 'The colon would introduce an elaboration of the wording just before it instead of separating list entries.'],
  [`${end}—and`, 'Inserting and after a dash interrupts the established list before its middle entry.'],
]);

const sentenceTerminal = family('boundaries', 'indirect-question', [
  ['sound', 'The conservator wanted to know why the dial stopped making a ticking ____ Instead of opening the case, she recorded the mechanism from several angles.', 'The conservator wanted to know why', 'sound'],
  ['marks', 'The catalog asks whether the carvings on the left pillar were made after the ____ It leaves the answer open.', 'The catalog asks whether', 'renovation'],
  ['carriers', 'The experimental design should make it possible to determine how many of the lightweight carriers survived repeated ____ That information will help identify designs for field use.', 'determine how many of the lightweight carriers survived', 'impacts'],
  ['press', 'The notes from an inspection that preceded the final report reveal how long the replacement press could operate without a change in ____ The report gives the manufacturer’s estimate instead.', 'reveal how long the replacement press could operate', 'pressure'],
  ['survey', 'After an error was found in the coordinates printed in the original report, the planning board commissioned a second analysis to establish where the first team had placed the line that marked the survey’s western ____ The surviving field ledger supplied a crucial reference point.', 'to establish where the first team had placed the line', 'boundary'],
  ['record', 'The population register in the provincial collection does not show whether, at the time the local clerk entered the household’s details, the child had already appeared on another ____ Research into a second collection may settle the question.', 'does not show whether', 'register'],
], (end) => [
  [`${end}.`, 'The embedded question serves as part of a declarative sentence, so a period ends the sentence.'],
  [`${end}?`, 'The sentence states something about a question. Its main clause does not directly ask one.'],
  [`${end},`, 'The next capitalized word starts a new independent sentence. A comma would create a splice.'],
  [`${end};`, 'A semicolon could link two lowercase-connected independent clauses, but the fixed capitalized beginning of the next sentence requires terminal punctuation.'],
]);

const agreement = family('form', 'verb-agreement', [
  ['barges', 'The schedule of barge arrivals ____ inspections at each lock. Staff at the docks use it when estimating how long deliveries will take.', 'The schedule of barge arrivals', 'schedule', 'arrivals', 'includes', 'include', 'have included'],
  ['pavilions', 'Shadows from the temporary pavilion ____ which areas of the plaza are usable at midday in summer. The planning team photographs the plaza from the same angle each day.', 'Shadows from the temporary pavilion', 'Shadows', 'pavilion', 'determine', 'determines', 'has determined'],
  ['treaties', 'The sequence in which the clauses of the treaties appear ____ a shift in the negotiators’ priorities. Provisions guaranteeing shared access move from the end of the earliest agreement to the opening of the last one.', 'The sequence in which the clauses of the treaties appear', 'sequence', 'clauses and treaties', 'suggests', 'suggest', 'have suggested'],
  ['camera', 'The images that the camera mounted beneath the platform transmits ____ even small fractures in the supporting beams. Engineers use them to decide where to send inspection crews.', 'The images that the camera mounted beneath the platform transmits', 'images', 'camera and platform', 'reveal', 'reveals', 'has revealed'],
  ['portraits', 'The range of tones that the portraits on loan from the studio’s two surviving workshops display ____ the difficulty of describing the painter’s palette from a single example. The smallest portrait alone includes four distinct greens.', 'The range of tones that the portraits on loan from the studio’s two surviving workshops display', 'range', 'tones, portraits, and workshops', 'illustrates', 'illustrate', 'have illustrated'],
  ['audits', 'The checklists compiled by the manager whose reports the two accounting divisions routinely circulate ____ employees what evidence to attach at each stage of an audit. Several of the checklists are available in translation.', 'The checklists compiled by the manager whose reports the two accounting divisions routinely circulate', 'checklists', 'manager', 'tell', 'tells', 'has told'],
], (subject, intervening, correct, wrong, perfect) => [
  [correct, `The subject of the main verb is “${subject}.” A noun inside an intervening phrase or clause does not control that verb.`],
  [wrong, `The form agrees with a different grammatical number. The nearby wording involving “${intervening}” does not change the number of “${subject}.”`],
  [perfect, `The auxiliary in this perfect-tense form does not agree in number with “${subject}.”`],
  [`to ${correct.replace(/(?:es|s)$/, '') === 'include' ? 'include' : ({
    includes: 'include', determine: 'determine', suggests: 'suggest',
    reveal: 'reveal', illustrates: 'illustrate', tell: 'tell',
  })[correct]}`, 'The infinitive cannot function as the main clause’s finite verb.'],
]);

const sequenceTense = family('form', 'earlier-past-action', [
  ['ferry', 'When the new ferry began operating in October, the city had already removed the temporary landing: crews ____ it that summer to clear the site.', 'had already removed the temporary landing', 'removed', 'that summer', 'will remove', 'have removed'],
  ['studio', 'At the time of the sale, the studio’s winter inventory was already incomplete. An apprentice ____ five sketches during a move the previous year.', 'At the time of the sale', 'lost', 'during a move the previous year', 'will lose', 'has lost'],
  ['film', 'By the time the editor found the unmarked film canister, the earlier distributor no longer owned any equipment capable of playing it. The distributor ____ its last compatible projector several years before she made the discovery.', 'several years before she made the discovery', 'sold', 'several years before she made the discovery', 'will have sold', 'has sold'],
  ['weir', 'After concluding that the gravel had been deposited during routine maintenance, the engineers revised their assessment of the weir. The council’s crews ____ the gravel before, rather than after, the flood that had initially been credited with moving it.', 'before, rather than after, the flood', 'moved', 'before the flood', 'will have moved', 'are moving'],
  ['charter', 'The committee first learned in 1938 that its rules were still subject to a charter printed nearly a century earlier. The town’s founders ____ that charter before the committee’s predecessor had even been established.', 'before the committee’s predecessor had even been established', 'adopted', 'before the predecessor was established', 'will have adopted', 'have adopted'],
  ['reels', 'The engineers realized, long after the company replaced its tape machines, that the records they had been using gave an incomplete picture. Before the company disposed of the machines, technicians ____ several reels without logging the change in the transfer records.', 'Before the company disposed of the machines', 'copied', 'before the company disposed of the machines', 'will have copied', 'are copying'],
], (past, time, future, present) => [
  [`had ${past}`, `The past perfect places the completed action earlier than the past reference point indicated by “${time}.”`],
  [future, 'The future construction would place completion relative to a future point, but the account is set entirely in the past.'],
  [present, 'This construction places the action in a present or present-connected time frame, although the passage locates it before an already past event.'],
  [`had been ${past}`, 'This passive form incorrectly makes the subject undergo the action. Here the subject performs the action on the object that follows.'],
]);

const parallelism = family('form', 'shared-gerund-series', [
  ['stars', 'The guide proposes a way to learn the brighter constellations by choosing a fixed observation spot, recording the time at which each pattern appears, and ____ the resulting sketches with a seasonal chart.', 'by choosing a fixed observation spot, recording the time', 'comparing', 'compare', 'compared', 'the comparison of'],
  ['livestock', 'The program protects cattle during dry months by keeping clean water near shaded areas, rotating the herd among available pastures, and ____ delivery dates with neighboring farms.', 'by keeping clean water near shaded areas, rotating the herd', 'coordinating', 'coordinate', 'coordinated', 'the coordination of'],
  ['threads', 'The weaver corrected the slight bend in the border by releasing tension at the edge, rerouting two strands through a slot usually left vacant on the loom, and ____ the order in which she raised the outer threads.', 'by releasing tension at the edge, rerouting two strands', 'reversing', 'reverse', 'reversed', 'the reversal of'],
  ['footage', 'A film archivist may establish the likely origin of an unlabeled clip by identifying buildings on screen, matching the lettering in a storefront with advertisements in dated publications, and ____ the resulting estimate against the history of the camera stock.', 'by identifying buildings on screen, matching the lettering', 'checking', 'check', 'checked', 'the verification of'],
  ['soundings', 'The pilot reduced uncertainty about the depth of the channel by rejecting any readings taken before the gauges had reached a stable temperature, repeating the soundings after each significant change in the tide, and ____ the readings according to the position of the vessel at the time they were taken.', 'by rejecting any readings', 'grouping', 'group', 'grouped', 'the grouping of'],
  ['letters', 'Rather than accepting a late copy as definitive, the editors assigned dates by studying forms of address that gradually fell out of use, tracing the appearances of the same messengers in unrelated inventories, and ____ those pieces of evidence with dates from the few letters whose envelopes survived.', 'by studying forms of address that gradually fell out of use, tracing the appearances', 'reconciling', 'reconcile', 'reconciled', 'the reconciliation of'],
], (gerund, base, past, nominal) => [
  [gerund, `“${gerund}” takes the same -ing form as the first two activities, which all depend on by.`],
  [base, 'The bare verb breaks the series of gerund phrases that follow by.'],
  [past, 'The past-tense verb cannot share by with the preceding activities.'],
  [nominal, 'The abstract noun phrase shifts away from the matching verb forms used for the first two activities.'],
]);

const possessive = family('form', 'irregular-plural-possessive', [
  ['school', 'The students in the primary school interviewed several local builders. Afterward, all twelve ____ questions were printed beside the builders’ replies.', 'The students in the primary school interviewed', 'children', 'child', 'questions'],
  ['wildlife', 'The sanctuary holds both adult and juvenile geese from the same flock. Volunteers recorded all twenty ____ flight patterns before choosing which birds to release.', 'adult and juvenile geese from the same flock', 'geese', 'goose', 'flight patterns'],
  ['roles', 'In the surviving records of the procession, the women appear together as a committee of five with responsibilities across several neighborhoods. The five ____ instructions to each neighborhood were transmitted separately.', 'the women appear together as a committee', 'women', 'woman', 'instructions'],
  ['mice', 'Technicians exposed six mice to the same sequence of lights. All six ____ movements were recorded simultaneously by cameras positioned outside the enclosures.', 'Technicians exposed six mice', 'mice', 'mouse', 'movements'],
  ['workers', 'The historian compared payroll slips sent to each of the eight men who maintained the municipal heating system with a register kept by the city clerk. The dates on all eight ____ slips frequently differ from the dates in the register, which was updated only after the work was approved.', 'each of the eight men who maintained the municipal heating system', 'men', 'man', 'slips'],
  ['repairs', 'Both oxen used to tow the museum’s reconstructed timber cart wore yokes with replaceable pins. The surviving drawings of both ____ yokes distinguish pins installed before a pull from any inserted during repairs at a stop.', 'Both oxen used to tow the museum’s reconstructed timber cart', 'oxen', 'ox', 'yokes'],
], (plural, singular, possessed) => [
  [`${plural}’s`, `“${possessed}” belong to more than one member of the group. The irregular plural ${plural} ends in a letter other than s and takes ’s.`],
  [`${plural}’`, 'An apostrophe alone forms the possessive of a plural already ending in s. This irregular plural needs ’s.'],
  [`${singular}’s`, 'The passage identifies multiple owners. This form names only one.'],
  [plural, 'This is merely the plural form and does not mark the possessive relationship.'],
]);

const comparison = family('form', 'like-for-like-comparison', [
  ['notes', 'Unlike ____, which are mostly requests for materials, Omi’s letters to her first publisher discuss artwork and production schedules.', 'Omi’s letters to her first publisher discuss artwork', 'her letters to the printer', 'her printer', 'the printer’s workload', 'the stock she bought from her printer', 'letters'],
  ['sketches', 'Unlike ____, which seldom use shading, the preparatory drawings for the mural use dark hatching to show the shape of each figure.', 'the preparatory drawings for the mural use dark hatching', 'the artist’s travel sketches', 'the artist on her travels', 'her travel supplies', 'the figures she saw while traveling', 'drawings'],
  ['ledgers', 'Unlike ____, which preserve the date of each purchase even if its price is missing, the catering ledgers list the prices of all purchases but group the entries by season.', 'the catering ledgers list the prices of all purchases', 'the accounts kept by the grocers', 'the grocers who kept the accounts', 'the grocers’ habits', 'the purchases the grocers recorded', 'ledgers'],
  ['pond', 'Unlike ____, which vary only slightly between the dry and rainy seasons, the oxygen readings from the center of the pond fluctuate sharply whenever storm water reaches the basin.', 'the oxygen readings from the center of the pond', 'the readings collected near the shore', 'the scientists collecting readings near the shore', 'the depth of the water near the shore', 'the instrument used near the shore', 'oxygen readings'],
  ['files', 'Unlike ____, which follow the original sequence of inspections and omit events that were reported after a site had been closed, the director’s lists group incidents by category and include late reports.', 'the director’s lists group incidents by category', 'the inspectors’ lists', 'the inspectors who filed the earliest reports', 'the inspection schedule', 'the incidents at sites inspected earliest', 'lists'],
  ['rivets', 'Unlike ____, which expand most in the direction parallel to the grain when the surrounding air warms, the laboratory’s newer strips expand slightly more across their grain.', 'the laboratory’s newer strips expand slightly more across their grain', 'the strips tested at the outset of the project', 'the researchers working at the outset of the project', 'the length of the earlier strips', 'the tool used to cut the earlier strips', 'strips'],
], (correct, person, differentThing, anotherThing, target) => [
  [correct, `The introductory comparison must be between two sets of ${target}. “${correct}” supplies the matching set.`],
  [person, `This compares ${target} with people instead of with the same kind of object.`],
  [differentThing, `This choice introduces a related subject but loses the direct comparison between two sets of ${target}.`],
  [anotherThing, `The relative clause would describe the wrong group, and the main comparison would no longer be between comparable kinds of ${target}.`],
]);

const modifierAgent = family('form', 'modifier-agent', [
  ['pigments', 'After examining a sample under a microscope, ____ the small gray specks were grains of sand trapped between coats of paint.', 'After examining a sample under a microscope', 'the conservator concluded that', 'the small gray specks indicated that', 'the sample gave proof that', 'the microscope revealed that', 'the conservator'],
  ['ticket', 'To establish whether the ink on the ticket belonged to the eighteenth century, ____ a fragment from its printed margin.', 'To establish whether the ink on the ticket belonged to the eighteenth century', 'the analyst collected', 'the ticket yielded', 'the sharp blade removed', 'the printed margin supplied', 'the analyst'],
  ['pilot', 'Having compared the placement of railings in three photographs taken before the terminal was enlarged, ____ that the pier was built later than the passenger hall.', 'Having compared the placement of railings in three photographs', 'the author inferred', 'the photographs showed', 'the order of construction suggested', 'the terminal’s enlargement indicated', 'the author'],
  ['levels', 'To check whether the readings changed after accounting for the height of the mounting brackets, ____ the original hydrophone recordings from both banks.', 'To check whether the readings changed after accounting for the height of the mounting brackets', 'the technicians reexamined', 'the project archive supplied', 'the duplicate hard drives held', 'the storage system retrieved', 'the technicians'],
  ['dictionary', 'Having traced the term through journals whose publication dates had been incorrectly transcribed in the original bibliography, ____ that its apparent first appearance was actually a reprint.', 'Having traced the term through journals whose publication dates had been incorrectly transcribed', 'the lexicographer realized', 'the corrected dates made it clear', 'the bibliography established', 'the reprinted journal confirmed', 'the lexicographer'],
  ['tapestry', 'After ruling out wear from display because the backing had remained intact where the threads were palest, ____ the fading to a difference in how the yarn had been prepared.', 'After ruling out wear from display because the backing had remained intact', 'the textile specialist attributed', 'the manufacturing records linked', 'the sample of intact backing connected', 'the location of the pale threads tied', 'the textile specialist'],
], (correct, first, second, third, agent) => [
  [correct, `The introductory phrase describes an action by ${agent}, who must be the next clause’s subject.`],
  [first, 'This makes the evidence or object of study carry out the introductory investigation.'],
  [second, 'This puts an inanimate source or instrument in the grammatical position of the person doing the investigation.'],
  [third, 'The subject could provide evidence or perform an assigned function, but it did not set out to answer the research question stated in the opener.'],
]);

const subjunctive = family('form', 'mandative-subjunctive', [
  ['codes', 'The laboratory supervisor required that each label on a calibrated instrument ____ its date of calibration, even when the date appeared elsewhere in the database.', 'required that each label on a calibrated instrument', 'display', 'displays', 'displayed', 'has displayed'],
  ['credits', 'The commission recommends that the opening credits of every recording ____ the name of the community where the recording was made.', 'recommends that the opening credits', 'include', 'includes', 'included', 'will include'],
  ['report', 'The group that proposed the stricter standards for air filters also requested that each inspection report ____ readings from both sides of the filter.', 'requested that each inspection report', 'contain', 'contains', 'contained', 'had contained'],
  ['servicing', 'The technicians insisted as a safety requirement that the newer compressor, whose vibration sensor could no longer be read from the control panel, ____ out of service until the sensor was replaced.', 'insisted as a safety requirement that the newer compressor', 'be taken', 'was taken', 'is taken', 'had been taken'],
  ['signatures', 'Although most of the copies already bore the director’s printed name, the trust’s revised procedures specified a requirement that any record to be used as proof of ownership ____ an original handwritten signature.', 'specified a requirement that any record to be used as proof of ownership', 'carry', 'carries', 'carried', 'has carried'],
  ['ores', 'After identifying particles that could be displaced by the stream of air used to clean the platform, the review panel insisted as a condition of approval that every sample considered suitable for further analysis ____ in a sealed tray.', 'insisted as a condition of approval that every sample considered suitable for further analysis', 'be stored', 'is stored', 'was stored', 'had been stored'],
], (base, first, second, third) => [
  [base, `The that clause states a request or requirement, so Standard English uses the base form “${base}” to express the mandated action.`],
  [first, 'This finite construction reads as a report or prediction about what occurs. The clause instead specifies what is called for.'],
  [second, 'This form describes what occurs or occurred, while the governing wording calls for an action.'],
  [third, 'This construction places the action in time as a fact or prediction instead of expressing the required action itself.'],
]);

const concession = family('transitions', 'despite-obstacle', [
  ['trucks', 'The temporary bridge could not support the heavy trucks the crew normally used to deliver beams. ____ construction stayed on schedule after the crew divided each shipment into lighter loads.', 'construction stayed on schedule after the crew divided each shipment into lighter loads', 'an on-time project despite the weight restriction'],
  ['exhibit', 'The catalog for the exhibition was delayed until several weeks after the opening. ____ attendance in the first week exceeded the museum’s forecast.', 'attendance in the first week exceeded the museum’s forecast', 'high initial attendance despite the catalog’s delay'],
  ['ring', 'When the university renovated its track, a property boundary prevented engineers from widening a curve that race officials had flagged as unusually tight. ____ race officials approved the track after it met the remaining requirements for regional events.', 'race officials approved the track after it met the remaining requirements', 'approval despite the remaining design constraint'],
  ['choir', 'No scores by the village choir’s first director survived in the congregation’s records. ____ researchers were able to reconstruct several of his arrangements using marked copies kept in the singers’ homes.', 'marked copies kept in the singers’ homes', 'a reconstruction despite the gap in the church archive'],
  ['flute', 'The deepest marks on the instrument are concentrated where a musician’s fingers would normally rest, a pattern that initially seemed consistent with wear from decades of performance. ____ tests showed that the marks were made by tools while the instrument was still being assembled.', 'the marks were made by tools while the instrument was still being assembled', 'a manufacturing explanation despite the wear-like pattern'],
  ['plankton', 'The difference between the two plankton counts falls below the threshold that the laboratory uses to flag errors from different technicians. ____ the team discarded the second count after discovering that part of the sample had been exposed to light for several hours before it was examined.', 'the team discarded the second count after discovering', 'rejection of a count that initially looked acceptable'],
], cue => [
  ['Nevertheless,', `The second sentence reports ${cue}. Nevertheless indicates that the outcome defies the expectation raised by the preceding sentence.`],
  ['Consequently,', 'This signals that the earlier detail led to the outcome. The outcome holds despite the earlier detail.'],
  ['For example,', 'The second sentence does not illustrate the preceding one. It introduces an outcome that cuts against the expectation it sets.'],
  ['In other words,', 'The second sentence adds a new and contrasting observation instead of restating the first.'],
], logicalTransition);

const illustration = family('transitions', 'illustrating-example', [
  ['slopes', 'A field guide can teach hikers how to spot places where water collects after rain. ____ it can show photographs of grasses that grow only where rainwater pools.', 'photographs of grasses that grow only where rainwater pools', 'using plants as a clue to wet ground'],
  ['metals', 'An artist can use everyday metalworking techniques to give a sculpture a range of surface textures. ____ she might tap a hammer repeatedly against a copper panel to leave an even surface of shallow depressions.', 'tap a hammer repeatedly against a copper panel', 'hammering shallow depressions into copper'],
  ['archive', 'An archivist can sometimes infer whether a box of undated negatives was used for a newspaper assignment from clues outside the images themselves. ____ matching file numbers on the envelopes and published caption slips can link a box to a specific issue.', 'matching file numbers on the envelopes and published caption slips', 'matching numbers from envelopes and caption slips'],
  ['timber', 'Surviving timber buildings occasionally retain physical evidence of design decisions made after construction had already begun. ____ empty sockets cut for beams in the end wall of a meeting house indicate that builders planned a floor above the hall before deciding to leave the ceiling open.', 'empty sockets cut for beams in the end wall of a meeting house', 'beam sockets from an abandoned plan for an upper floor'],
  ['caricature', 'A caricaturist can alter the perceived rank of a figure without changing the features by which viewers recognize that figure. ____ when a cartoonist shifts the mayor’s chair below the line of faces in the audience, the unchanged profile is still recognizable, but the mayor appears less commanding.', 'shifts the mayor’s chair below the line of faces in the audience', 'lowering a recognizable figure’s chair'],
  ['routes', 'In accounts that describe early efforts to standardize routes, an apparent improvement in scheduling may reflect a shift in what workers were expected to record. ____ once a courier office stopped counting time spent waiting for a relay rider, deliveries on one route appeared faster even though neither departure nor arrival times changed.', 'stopped counting time spent waiting for a relay rider', 'one route whose reported performance improved after a recordkeeping change'],
], cue => [
  ['For example,', `The second sentence gives a specific case of the general idea: ${cue}.`],
  ['Conversely,', 'The specific case illustrates the general idea. It does not state a reversed relationship.'],
  ['Therefore,', 'The example illustrates the prior claim rather than identifying a conclusion or consequence derived from it.'],
  ['In summary,', 'The second sentence introduces a new case. It does not recap the information already presented.'],
], logicalTransition);

const consequence = family('transitions', 'practical-consequence', [
  ['kiln', 'The studio’s new kiln holds only half as many bowls as the old one. ____ to fire the same number of bowls, the studio now runs two full loads where it previously ran one.', 'the studio now runs two full loads where it previously ran one', 'two full loads are needed because each load holds half as many bowls'],
  ['underpass', 'The engineers found the retaining walls could support the planned underpass without additional reinforcement. ____ they removed the reinforcement work from the construction schedule.', 'they removed the reinforcement work from the construction schedule', 'the engineers could omit reinforcement because the existing walls supplied enough support'],
  ['tracker', 'The tracking tags report their locations only when a receiver is within range, and the reserve has no receivers along its western edge. ____ a period without readings cannot establish that an animal stopped moving.', 'a period without readings cannot establish that an animal stopped moving', 'missing readings are inconclusive given the coverage gap'],
  ['score', 'The rental company sent university orchestras a package containing two movements under the same catalog number, even when they were requested separately. ____ a billing record listing that number does not establish which movement an orchestra intended to perform.', 'does not establish which movement an orchestra intended to perform', 'a shared catalog number cannot identify an individual movement'],
  ['vines', 'The field team classified a vine as newly established only if its stem could be distinguished from all stems mapped in earlier years. In areas where adjacent vines became intertwined after storms, it was usually impossible to track a particular stem from one survey to the next. ____ the totals are likely to omit some vines that actually became established in those areas.', 'the totals are likely to omit some vines that actually became established', 'some real additions may be omitted because they cannot meet the identification rule'],
  ['census', 'The historian’s conversion table estimates how many families lived on a parcel whenever records identify its acreage. Several of the most densely settled parcels changed hands so frequently that the surviving contracts identify only street boundaries. ____ an estimate made solely from records that can be processed by the table may underrepresent families in densely settled areas.', 'may underrepresent families in densely settled areas', 'the valid inputs disproportionately exclude densely settled parcels'],
], cue => [
  ['Therefore,', `The second sentence draws an inference from the preceding information: ${cue}.`],
  ['Even so,', 'The result follows from the earlier information instead of holding in spite of it.'],
  ['By comparison,', 'The second sentence works out an implication instead of switching to a separate case for comparison.'],
  ['In particular,', 'The next sentence advances the reasoning by stating a consequence, rather than naming a specific part or instance of the preceding information.'],
], logicalTransition);

const replacement = family('transitions', 'correcting-assumption', [
  ['path', 'The sandstone path was assumed to follow the route of an abandoned canal. A newly digitized map shows no canal anywhere along the path. ____ surveyors built it to connect two elevated measurement stations.', 'surveyors built it to connect two elevated measurement stations', 'a route connecting measurement stations in place of the supposed canal route'],
  ['envelopes', 'At first the cataloger took the dates stamped at the top of the envelopes to be mailing dates. A comparison with dated postmarks ruled out that interpretation. ____ the stamps recorded when the recipient’s staff added the letters to its files.', 'the stamps recorded when the recipient’s staff added the letters to its files', 'filing dates in place of mailing dates'],
  ['birdcall', 'The first listeners mistook a low sound on the recording for a call from a large bird. By tracing the sound in quieter passages, the technician ruled out an animal source. ____ the sound came from the fan that cooled the recorder.', 'the sound came from the fan that cooled the recorder', 'an equipment source in place of the assumed animal source'],
  ['weights', 'Early labels described the objects as standardized weights once used to check scales. A residue analysis found no metal transfer and identified a coating applied to many objects sold for decoration. Researchers now reject the scale-weight interpretation. ____ they describe the objects as decorative replicas of tools.', 'they describe the objects as decorative replicas of tools', 'decorative replicas in place of scale weights'],
  ['quarry', 'A narrow shelf above the quarry road was long described as a natural ledge that workers had widened. Maps compiled before the quarry opened show that the hillside had no shelf at that height, and later payment records list wages for digging there. ____ the workers appear to have made the ledge by cutting into an unbroken slope.', 'the workers appear to have made the ledge by cutting into an unbroken slope', 'creation of a ledge in place of widening a natural one'],
  ['dates', 'The registry’s two entries for each object once led archivists to assume that each object entered the collection twice. The collection had no withdrawal system at the time, and accounting records indicate that the price was entered only once. ____ staff now understand that one entry documented payment and the other recorded delivery.', 'one entry documented payment and the other recorded delivery', 'payment and delivery records in place of two separate acquisitions'],
], cue => [
  ['Rather,', `The final sentence supplies the alternative interpretation: ${cue}.`],
  ['Likewise,', 'The final sentence replaces the earlier interpretation, so a transition signaling a parallel case misrepresents the relation.'],
  ['For instance,', 'The new interpretation does not exemplify the rejected one.'],
  ['Admittedly,', 'The sentence supplies the revised account directly rather than acknowledging a point that might qualify it.'],
], logicalTransition);

const parallelTransition = family('transitions', 'analogous-case', [
  ['repairs', 'The bicycle workshop gives volunteers practice diagnosing problems before letting them repair donated equipment. ____ the clock workshop asks volunteers to identify the reason a clock loses time before giving them permission to replace any parts.', 'identify the reason a clock loses time before giving them permission to replace any parts', 'both workshops teach diagnosis before repair'],
  ['corridors', 'The community center marked its old hallway in blue to indicate that it led to rooms used by the public. ____ the town hall put blue signs on public routes and left staff corridors unmarked.', 'the town hall put blue signs on public routes', 'both buildings mark public routes in blue'],
  ['beetles', 'The researchers who measured the walking speed of prairie beetles used flooring from each test area, preserving differences in the roughness of the ground. ____ the team studying desert lizards used sand sampled at each site, preserving differences in the grain size of the surface.', 'the team studying desert lizards used sand sampled at each site', 'both teams retain relevant variation in the surfaces from each study site'],
  ['cameras', 'To avoid mistaking heat from the camera for heat emitted by the specimen, one group placed a mirror between its sensor and the imaging chamber. ____ a separate team inserted a reflective barrier that stopped the camera from warming its own samples during extended runs.', 'a separate team inserted a reflective barrier', 'both groups used a reflective barrier to keep the camera from interfering'],
  ['ledger', 'The museum’s archivist retained blank pages in the digitized register because their position helped locate entries made out of order in the original volume. ____ the historian preparing an edition of a printer’s notebook included apparently unused pages whose placement documented how separate sets of notes had later been bound together.', 'included apparently unused pages whose placement documented', 'both editors preserve unmarked pages because their position carries evidence'],
  ['plays', 'The director who adapted the correspondence for the stage divided one letter among three speakers to make its competing points of view audible. ____ a later editor typeset the letter in three columns so that readers could follow the changing point of view without losing the chronology of the original.', 'three columns so that readers could follow the changing point of view', 'both adaptations use segmentation to help an audience track different perspectives'],
], cue => [
  ['Similarly,', `The second sentence introduces a parallel case: ${cue}.`],
  ['Nonetheless,', 'The second case does not occur despite the first. The cases share a relevant approach.'],
  ['Consequently,', 'The passage does not say that the first case caused the second.'],
  ['More precisely,', 'The second sentence introduces a separate case. It does not refine the description of the first.'],
], logicalTransition);

function synthesis(name, rows) {
  return family('synthesis', name, rows.map(([id, notes, clue, target, ...choices]) => [
    id, notes.map(note => `• ${note}`).join('\n'), clue, target, choices,
  ]), (_target, choices) => choices, (target) =>
    `Using the research notes, a student wants to ${target}. Which choice most effectively accomplishes this goal?`);
}

const specificComparison = synthesis('qualified-comparison', [
  ['benches', ['The Riva bench weighs 12 kg and uses untreated cedar.', 'The Tern bench weighs 16 kg and uses untreated cedar.', 'The Riva has a backrest. The Tern has none.'],
    'The Riva has a backrest. The Tern has none.', 'compare the benches’ weight and design while acknowledging the material they share',
    ['Both benches use untreated cedar, but the 12 kg Riva has a backrest and the 16 kg Tern does not.', 'This identifies the material they share and distinguishes both their weights and their designs.'],
    ['The Riva’s backrest and cedar construction distinguish it from the 16 kg Tern.', 'Cedar construction is a shared feature. This also omits the Riva’s weight.'],
    ['The cedar Riva weighs 12 kg, while the cedar Tern weighs 16 kg.', 'This gives the material and weight comparison but leaves out the backrest distinction.'],
    ['The Riva has a backrest, and its untreated cedar makes it lighter than the Tern.', 'Both models use the same material. The notes do not attribute the weight difference to the wood.']],
  ['radio', ['Station W broadcasts local news at 8:00 a.m. on weekdays.', 'Station Z broadcasts local news at noon every day.', 'Both stations repeat the same hour-long arts program on Sundays.'],
    'Station Z broadcasts local news at noon every day.', 'contrast the stations’ local-news schedules while identifying one thing listeners can hear on either station',
    ['W airs local news weekday mornings and Z airs it daily at noon, while both broadcast the same arts program on Sundays.', 'The contrast preserves time and frequency and identifies the program they share.'],
    ['Both stations broadcast local news and a Sunday arts program, which lasts one hour.', 'This correctly describes overlap but omits the requested scheduling differences.'],
    ['W airs local news at 8:00 a.m., and Z airs its news at noon every weekday.', 'Z airs news daily, and the choice leaves out the shared program.'],
    ['W’s weekday morning news contrasts with Z’s Sunday arts coverage.', 'It compares different programs and implies the arts broadcast is unique to Z.']],
  ['vases', ['A scan identified the same base clay in vases A and B.', 'Only vase A has mineral particles in its glaze that were used after 1810.', 'Only vase B has a maker’s mark, which is poorly preserved.', 'Both vessels were donated by the same family in 2001.'],
    'Only vase A has mineral particles in its glaze that were used after 1810.', 'identify the shared material finding and distinguish the evidence potentially useful for dating each vase',
    ['The vases use the same base clay, but the post-1810 glaze particles in A and the damaged maker’s mark on B offer different clues to their dates.', 'The answer distinguishes the two possible dating clues and keeps the same-clay result separate from them.'],
    ['The vases’ matching clay and shared donor establish that both were made after 1810.', 'The glaze evidence applies to A alone, and shared clay or donor does not establish the same date.'],
    ['The glaze particles in A show that its clay differs from B’s, whose maker’s mark is damaged.', 'The change is in the glaze, while the assays show the same clay.'],
    ['Vase B has a maker’s mark, while vase A and B came to the museum from the same donor.', 'The choice omits the clay result and A’s potential dating evidence.']],
  ['libraries', ['The Elm Library’s reading-room count rose from 80 to 110 on a typical Monday.', 'The Grove Library’s reading-room count rose from 120 to 140 on a typical Monday.', 'Both extended Monday hours.', 'Neither branch changed its hours on other weekdays.'],
    'The Grove Library’s reading-room count rose from 120 to 140 on a typical Monday.',     'show which library gained more Monday reading-room users and which had the higher final count, without claiming the schedule caused the gains',
    ['Elm gained more Monday users than Grove did, 30 versus 20, while Grove retained the higher final count, 140 versus 110.', 'The choice separates gain from final level and makes no claim about what caused either gain.'],
    ['Grove gained more Monday users because its extended hours brought the count to 140.', 'Elm had the greater gain, and the notes do not establish a cause.'],
    ['Both libraries extended their Monday hours, and both reading-room counts increased.', 'This leaves unanswered both questions about their relative performance.'],
    ['The new hours gave Elm a 30-user gain and Grove a 20-user gain, leaving Grove ahead.', 'The count comparison is right, but attributing the gains to the hours overstates the evidence.']],
  ['marsh', ['Survey A counted 42 marked nests before a flood and 21 afterward.', 'Survey B counted 60 marked nests before the same flood and 36 afterward.', 'Survey A and Survey B used the same definition of an intact nest.', 'No unmarked nests were counted.'],
    'Survey A counted 42 marked nests before a flood and 21 afterward.',     'compare the surveys using the proportion of marked nests that remained, keeping the common definition separate from the finding',
    ['Using the same definition of an intact nest, survey A found that half of its marked nests remained, while survey B found that three-fifths remained.', 'The comparison uses a proportion for each survey and recognizes the shared definition as a feature of the method.'],
    ['Survey A retained more of its nests because it lost 21, compared with the 24 that survey B lost.', 'The loss counts use different denominators. A lost half, while B lost two-fifths.'],
    ['Both surveys found that three-fifths of all nests were intact, using the same definition.', 'A retained one-half, and neither survey counted unmarked nests.'],
    ['Survey B retained 15 more marked nests than A, according to the same definition of intact.', 'This is a difference in counts, while the student needs a proportional comparison.']],
  ['cables', ['Cable A failed in 6 of 30 saltwater trials and 2 of 20 freshwater trials.', 'Cable B failed in 8 of 40 saltwater trials and 2 of 10 freshwater trials.', 'The cables were tested under identical procedures within each condition.', 'Cable A had a protective polymer jacket.'],
    'Cable B failed in 8 of 40 saltwater trials and 2 of 10 freshwater trials.',     'identify where the failure rates are equal and where one cable did better without assigning a cause',
    ['The cables had equal failure rates of 20% in saltwater, but cable A’s 10% failure rate in freshwater was half of cable B’s.', 'The denominators differ. Calculating the failure rates gives 20% versus 20% in saltwater and 10% versus 20% in freshwater.'],
    ['Cable A beat cable B in saltwater because it had two fewer failures, while they tied in freshwater.', 'Raw failure counts conceal the different numbers of trials in each condition.'],
    ['The polymer jacket halved cable A’s freshwater failure rate relative to cable B and kept their saltwater rates the same.', 'The data support the rates but do not isolate the effect of the jacket.'],
    ['Each cable’s failure rate fell between the saltwater and freshwater trials, although A’s fell farther.', 'B’s failure rate was 20% in both kinds of water.']],
]);

const evidenceLimit = synthesis('evidence-limitation', [
  ['roof', ['A school measured temperatures on two roofs at noon in July.', 'The white roof was 5°C cooler than the black roof.', 'No readings were taken at night.'],
    'No readings were taken at night.', 'report the observed difference and explain why the study does not show a difference at night',
    ['At noon the white roof was 5°C cooler, but without nighttime readings the study cannot say whether that difference continued after dark.', 'This reports the measured difference and identifies the missing observations that matter.'],
    ['The two roofs probably reached the same temperature at night because neither was exposed to the sun.', 'The study provides no nighttime readings to support the prediction.'],
    ['The white roof was 5°C cooler at all times in July.', 'The observations were limited to noon.'],
    ['The roofs were measured at noon in July, which made one roof 5°C cooler.', 'The notes provide a difference under the observed conditions. They do not show that the testing time caused it.']],
  ['sign', ['A new sign was installed on the museum’s quieter entrance.', 'Use of that entrance rose 18% the following month.', 'A concert venue opened across from that entrance in the same month.'],
    'A concert venue opened across from that entrance in the same month.', 'report the change while explaining why it cannot be attributed solely to the sign',
    ['Use of the entrance rose 18% after the sign was installed, but the simultaneous opening of a nearby concert venue makes it hard to isolate the sign’s effect.', 'The choice reports the measured change and identifies the other change that could influence it.'],
    ['The 18% rise shows the sign increased attendance, since the concert venue opened at the same time.', 'The venue opening is a reason for caution about attributing the rise to the sign.'],
    ['The concert venue generated exactly 18% more entrances.', 'The 18% change was measured at the museum, and no cause was isolated.'],
    ['By the following month, the new sign was installed and the concert venue had opened across from the museum.', 'The statement omits the 18% change in entrance use and the limitation on attribution.']],
  ['mixing', ['A trial compared hand- and machine-mixed batches in one workshop.', 'Each machine batch had less variation in color than any hand-mixed batch.', 'The same technician prepared all batches.', 'No batches from other workshops were included.'],
    'No batches from other workshops were included.', 'summarize the observed result without generalizing to other workplaces',
    ['Machine-mixed batches varied less in color in this trial, which examined production in a single workshop.', 'This accurately reports the batch result and limits it to the setting actually studied.'],
    ['A single technician showed that machine mixing always produces more even colors than hand mixing.', 'The observed result is limited to the trial. The notes do not justify always.'],
    ['Because the same technician prepared every batch, the study cannot identify any difference between batches.', 'The standardized technician does not erase observed differences in color variation.'],
    ['The trial suggests that all workshops employ the same machine-mixing technique.', 'The study observed one workshop and supplies no evidence about the practices of others.']],
  ['surveyors', ['Participants tested two apps for logging where refuse was picked up.', 'Surveyors using the new app logged 40 pickups per day, compared with 32 using the old app.', 'The trial did not check whether logged locations were accurate.', 'The routes had the same number of pickup sites.'],
    'The trial did not check whether logged locations were accurate.', 'describe the productivity result and identify what the trial leaves open about data quality',
    ['Surveyors logged eight more pickups per day with the new app, but the trial did not establish whether either app produced accurate location records.', 'The observation concerns output. Accuracy requires the separate check the notes say was absent.'],
    ['Accuracy was unchanged even though the new app increased output by eight pickups per day.', 'Location accuracy was not measured, so it cannot be declared unchanged.'],
    ['The new app was eight pickups per day more accurate than the old one.', 'Pickups per day measures output, not accuracy.'],
    ['The apps achieved the same output because the routes contained the same number of pickup sites.', 'Equal numbers of sites do not eliminate the observed difference in completed logs.']],
  ['correspondence', ['The collection includes letters sent by three organizers between 1920 and 1924.', 'The researchers found references to rising rents in 26% of surviving letters.', 'The organizers collected letters addressing rent disputes more systematically than letters on other topics.', 'There is no complete record of how many letters they originally sent.'],
    'The organizers collected letters addressing rent disputes more systematically than letters on other topics.', 'report the rate in the surviving letters and explain why it may overstate the rate in all letters originally sent',
    ['Rising rents appear in 26% of surviving letters, a share that could exceed the original rate because the organizers collected rent-related correspondence more systematically.', 'The 26% applies to survivors, and selective preservation could increase their share of rent references.'],
    ['Exactly 26% of the organizers’ original letters discussed rising rents, although some letters were lost.', 'The denominator covers surviving letters, not all letters originally sent.'],
    ['Rent discussions were probably rarer among surviving letters than in the original correspondence because rent letters were collected more systematically.', 'Preferential collection of rent letters points toward overrepresentation in the surviving set.'],
    ['Letters on rent were retained more systematically, so the archivists determined the precise original rate by subtracting 26%.', 'There is no basis for that arithmetic or an exact original rate.']],
  ['detection', ['A receiver detected 28 calls during a six-hour interval.', 'The equipment was reliably able to detect the target species at up to 30 m in calm conditions.', 'Wind increased after the first hour, reducing detection range by an unknown amount.', 'The observers did not see the birds or reliably distinguish individual callers.'],
    'The observers did not see the birds or reliably distinguish individual callers.', 'report the valid count while explaining why it yields neither an exact number of birds nor a reliable complete count of calls',
    ['The receiver detected 28 calls, but the team could not assign those detections to individual birds or estimate how many calls fell outside the reduced detection range.', 'The statement separates recorded calls from distinct birds and from calls the receiver may not have picked up.'],
    ['The study counted 28 birds, and wind may have kept other birds outside the original 30 m radius.', 'The count is of detected calls, and the observers could not distinguish individuals.'],
    ['The equipment could reliably detect calls within 30 m throughout the full interval, though it did not identify individual birds.', 'The 30 m range applies in calm conditions and changed after the first hour.'],
    ['The team counted exactly 28 calls from birds within range during six hours of observation.', 'The wording implies a complete total. The receiver registered a subset without establishing the number of undetected calls.']],
]);

const chronology = synthesis('staged-chronology', [
  ['mosaic', ['The city commissioned the mosaic in 1988.', 'The artist installed the first panels in 1992.', 'The city expanded the plaza in 1995.', 'The final panels were installed in 1996.'],
    'The city expanded the plaza in 1995.', 'explain how the plaza expansion fit within the mosaic project’s installation',
    ['The city expanded the plaza in 1995, between the installation of the first mosaic panels in 1992 and the last panels in 1996.', 'The three dates place the plaza expansion between the start and end of installation.'],
    ['The mosaic was commissioned in 1988 and first installed after the plaza expanded in 1995.', 'The first panels went up in 1992, before the expansion.'],
    ['The plaza expansion occurred in 1995, before the city commissioned the mosaic.', 'The commission was in 1988.'],
    ['The mosaic project took eight years from commission to completion.', 'The calculation is valid, but it does not place the expansion within the sequence.']],
  ['theatre', ['The Avenue Theatre closed in 1971.', 'A nonprofit bought the building in 1976.', 'The nonprofit staged its first outdoor performance there in 1977.', 'The restored indoor theater reopened in 1980.'],
    'The nonprofit staged its first outdoor performance there in 1977.', 'explain how the nonprofit resumed performances before the indoor theater was ready',
    ['After buying the building in 1976, the nonprofit staged an outdoor show in 1977, three years before the restored indoor theater reopened.', 'The sequence identifies what the nonprofit did before indoor performances could resume.'],
    ['The nonprofit reopened the indoor theater in 1977 and staged its first outdoor show in 1980.', 'The dates for the outdoor show and indoor reopening are reversed.'],
    ['The theater closed in 1971, and the nonprofit bought it five years later.', 'The statement stops before either the outdoor show or the indoor reopening.'],
    ['The nonprofit bought the theater in 1976 because its outdoor show in 1977 had drawn a large audience.', 'The show came after the purchase, and the notes give no attendance figures or reason for the purchase.']],
  ['spectra', ['The observatory took the plates in 1936.', 'A 1943 inventory listed the plates under their original reference numbers.', 'The plates were cataloged under new numbers in 1960.', 'A search based only on the new numbers in 1984 failed to locate the old inventory entries.'],
    'A 1943 inventory listed the plates under their original reference numbers.', 'explain why the later search missed inventory entries for plates that were known to have been recorded',
    ['The 1943 inventory used the plates’ original numbers, so a search restricted to the numbers assigned in 1960 missed those entries in 1984.', 'The answer uses the order of inventory, renumbering, and search to explain the mismatch.'],
    ['The 1984 search could not find entries for the plates because the plates had not yet been listed in any inventory.', 'The plates were already listed in 1943.'],
    ['The plates, taken in 1936, received their original reference numbers when they were recataloged in 1960.', 'Recataloging assigned new numbers. The original numbers appeared at least by 1943.'],
    ['The observatory took the plates in 1936 and cataloged them again in 1960.', 'This chronology omits the earlier inventory and the difference between sets of numbers.']],
  ['canopies', ['The city selected a pilot canopy design in April.', 'A test structure went up in May.', 'The July heat survey included the pilot site and three ordinary stops.', 'A more weather-resistant design replaced the pilot in September.'],
    'A more weather-resistant design replaced the pilot in September.', 'clarify which canopy design the July survey measured and why it provides no direct measurement of the replacement',
    ['The July survey measured the pilot canopy installed in May because the weather-resistant replacement did not go up until September.', 'The measurement date falls between pilot installation and replacement.'],
    ['The July survey measured the replacement design because the survey took place after the April design selection.', 'The April selection was the pilot, and replacement happened in September.'],
    ['The weather-resistant design was installed in September and lowered the July temperatures relative to ordinary stops.', 'A September installation could not affect July temperatures, and no temperature outcomes are given.'],
    ['The July survey compared four stops, including the canopy site and three regular stops.', 'This describes the sample but leaves the reader uncertain which canopy was present.']],
  ['engine', ['A factory tested a revised engine in February with the old belt and housing.', 'The housing was changed in April.', 'The belt was replaced in May.', 'The company measured the engine again in June.', 'The February and June results varied by 9%.'],
    'The housing was changed in April.', 'use the sequence of changes to explain why the February-to-June result cannot isolate the belt’s effect',
    ['Both the housing and the belt changed after the February test and before the June measurement, so the 9% difference cannot be attributed to the belt alone.', 'Two modifications occurred between measurements. The notes do not provide an intermediate test that could separate their effects.'],
    ['The belt was replaced in May, so the 9% difference measures what the belt changed after the housing was held constant.', 'The housing was also different at the June measurement compared with February.'],
    ['The housing was changed before the February test and the belt was replaced after June, leaving neither change between measurements.', 'Both alterations occurred inside the measurement interval.'],
    ['The belt and housing both changed, with the April belt replacement preceding the May housing replacement.', 'The correct order is April housing and May belt. The choice also omits the implication for interpreting the measured difference.']],
  ['edition', ['A manuscript recorded a performance in 1812.', 'The composer reordered two scenes in a working copy in 1819.', 'The first published edition, released in 1821, follows the working copy’s sequence.', 'A program from a revival in 1824 cites the 1821 edition but gives no scene list.'],
    'The composer reordered two scenes in a working copy in 1819.', 'explain why the first published edition cannot establish the sequence used in 1812 and avoid inferring the sequence of the 1824 revival',
    ['The 1821 edition reflects a reordering made in 1819, seven years after the documented 1812 performance, so it cannot by itself establish the earlier scene order.', 'The edition follows the post-performance revision. The statement draws no conclusion about the revival.'],
    ['The 1821 edition must preserve the 1812 scene order because the program for the 1824 revival cites that edition.', 'The edition follows the 1819 reordering, and the later program supplies no list of scenes.'],
    ['The published edition preceded the 1819 working copy, so neither reflects the scene order in 1812.', 'Their order is reversed. The edition followed the working copy.'],
    ['The composer reordered the scenes after the 1812 performance, so the 1824 revival definitely used the original order.', 'The reordering provides no evidence about the scene order actually used in 1824.']],
]);

const sampling = synthesis('sample-and-rate',[
  ['tree','seedlings','survived the winter',80,60,120,84],
  ['sensor','sensors','passed inspection',120,90,200,140],
  ['route','trains','arrived on time',40,32,100,75],
  ['light','lamps','remained lit',150,120,200,150],
  ['books','manuscripts','received funding',160,104,250,150],
  ['stage','applicants','advanced to the next round',180,81,300,120],
].map(([id,noun,verb,a,x,b,y],samplingIndex)=>{
  const p=x*100/a,q=y*100/b;
  const clue=`In group B, ${y} of ${b} ${noun} ${verb}.`;
  const gap = p - q;
  const rates = `The success rates were ${p}% for A and ${q}% for B.`;
  if (tiers[samplingIndex] === 1550) return [id,[
    `In the initial review, ${x} of ${a} ${noun} in A ${verb}.`, clue, rates,
    'Group B was reviewed during the same period as A, but under a different set of criteria.',
    'A later review applied a common set of criteria to both groups. Its results have yet to be released.',
  ], rates, 'report the initial difference in success rates and identify why it may be misleading',
    [`The initial success rate was lower in B (${q}%) than in A (${p}%), but reviewers used different criteria for the two groups.`,'The sentence states the size and direction of the gap and explains why the assessments may be hard to compare.'],
    [`Using common criteria, reviewers found that A’s success rate exceeded B’s by ${gap} percentage points.`,'The common criteria belong to the later review, whose results are unavailable.'],
    [`Although the groups faced different criteria, more ${noun} in B (${y}) than in A (${x}) ${verb}.`,'The caveat is relevant, but the comparison is between counts. It omits the rates.'],
    [`The use of different criteria reduced B’s success rate to ${q}%, ${gap} percentage points below A’s.`,'The review establishes a gap. It cannot attribute the gap to the criteria.']];
  return [id,[`In group A, ${x} of ${a} ${noun} ${verb}.`,clue,rates,'The groups were observed over the same period.'],clue,
    'explain why the group with more successes had a lower success rate',
    [`B had ${y} successes to A’s ${x}, yet because B was so much larger, the rate was lower in B (${q}%) than in A (${p}%).`,'The sentence connects the larger count in B to its larger denominator, explaining the lower share.'],
    [`Despite A’s higher success rate (${p}% versus ${q}%), both groups were observed over the same period.`,'The period is shared. It does not explain the reversal between counts and rates.'],
    [`B had ${y} successes compared with A’s ${x}, a difference that reflects the higher likelihood of success in B.`,'The higher count belongs to B, but the higher rate belongs to A.'],
    [`Of the ${a+b} ${noun} observed over the same period, ${x+y} ${verb}, including ${y} in B and ${x} in A.`,'Combining the groups removes the separate denominators needed to explain the contrast.']];
}));

const overlap = synthesis('two-collections',[
  ['archive','letters','dated','signed',60,41,32,20],
  ['tiles','tiles','glazed','painted',90,47,52,23],
  ['songs','songs','recorded','transcribed',120,68,74,39],
  ['garden','plants','flowering','fruiting',100,52,64,27],
  ['stars','objects','cataloged','photographed',160,88,102,51],
  ['books','volumes','indexed','illustrated',240,169,134,90],
].map(([id,noun,a,b,total,x,y,both],index)=>{
  const clue=`Of these, ${both} were both ${a} and ${b}.`;
  const either = x+y-both, neither = total-either;
  const notes = [`The sample comprised ${total} ${noun}.`,`${x} were ${a} and ${y} were ${b}.`,clue,
    `The researchers found ${either} ${noun} with at least one attribute and ${neither} with neither.`];
  if (tiers[index] === 1550) return [id,[...notes,
    `An earlier report listed ${x+y} observations, one per attribute present on each item.`],clue,
    'reconcile the earlier observation count with the number of distinct items exhibiting either or both attributes',
    [`Removing one duplicate per shared item from the ${x+y} observations gives ${either} with at least one attribute, leaving ${neither} with neither.`,'Each shared item contributed two observations. Removing the extra one for each such item reconciles the counts.'],
    [`The earlier report omitted the ${neither} ${noun} with neither attribute, so its ${x+y} observations represent only part of the sample.`,'This explains which items were observed but leaves the difference between observations and distinct items unexplained.'],
    [`Of the ${either} ${noun} with at least one attribute, ${both} had both, while ${neither} other ${noun} in the sample had neither.`,'The sample breakdown is accurate, but it makes no connection to the earlier count.'],
    [`The increase from ${either} individual ${noun} to ${x+y} observations resulted from adding ${both} previously unexamined ${noun}.`,'The additional observations come from counting two attributes on the same items. No expansion of the sample is documented.']];
  return [id,notes,clue,'explain how the researchers avoided double counting when determining how many items had neither attribute',
    [`Counting the ${both} shared ${noun} just once gives ${either} with at least one attribute, leaving ${neither} with neither.`,'The two category counts include the shared group twice. Deduplicating it permits the researchers to find the complement.'],
    [`The researchers excluded the ${both} shared ${noun} from both categories to obtain the ${either} with at least one attribute.`,'The shared items belong in the total once. Excluding them from both categories removes them entirely.'],
    [`The researchers classified ${neither} of the ${total} ${noun} as having neither attribute and ${both} as having both.`,'The two counts are accurate, but the sentence omits the procedure used to account for overlap.'],
    [`The ${x} ${a} ${noun} included ${both} that were also ${b}, leaving ${x-both} that were only ${a}.`,'This identifies one exclusive subset without addressing the group with neither attribute.']];
}));
export const eliteWriting = [clauseBoundary, colonElaboration, pairedDashes, restrictiveModifier, coordinatingComma, conjunctiveAdverb, seriesPunctuation, sentenceTerminal, agreement, sequenceTense, parallelism, possessive, comparison, modifierAgent, subjunctive, concession, illustration, consequence, replacement, parallelTransition, specificComparison, evidenceLimit, chronology, sampling, overlap].flat();
