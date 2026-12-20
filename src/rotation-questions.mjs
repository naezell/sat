import { makeReading } from './mock-reading.mjs';

// Fictional projects. Each record supplies distinct source material for the
// question patterns below. IDs are stable: append contexts after publication.
const projects = [
  ['Alder Museum', 'marionettes', 'stage programs', 'repair dates'],
  ['Birch Archive', 'sewing patterns', 'fabric swatches', 'donor names'],
  ['Cedar Library', 'railway maps', 'station photographs', 'route numbers'],
  ['Dune Gallery', 'woodcuts', 'printing blocks', 'edition dates'],
  ['Elm Center', 'seed packets', 'garden journals', 'collection sites'],
  ['Fern House', 'glass beads', 'kiln sketches', 'firing temperatures'],
  ['Grove Workshop', 'woven baskets', 'reed samples', 'maker initials'],
  ['Harbor Museum', 'fishing lures', 'boat logs', 'manufacturing dates'],
  ['Iris Archive', 'concert posters', 'ticket stubs', 'performance dates'],
  ['Juniper Hall', 'ceramic bowls', 'glaze samples', 'clay sources'],
  ['Kestrel Center', 'feather casts', 'field recordings', 'species names'],
  ['Linden Library', 'cookbooks', 'recipe cards', 'publication years'],
  ['Maple Gallery', 'embroidered cuffs', 'dressmakers’ notebooks', 'stitch counts'],
  ['Needle Archive', 'star charts', 'observing logs', 'observation dates'],
  ['Oak Museum', 'brass compasses', 'survey notes', 'calibration dates'],
  ['Pine Studio', 'paper lanterns', 'design sketches', 'paper weights'],
  ['Quarry Center', 'stone tools', 'excavation plans', 'recovery locations'],
  ['Reed House', 'toy trains', 'assembly guides', 'model numbers'],
  ['Spruce Archive', 'travel diaries', 'postcards', 'place names'],
  ['Thistle Gallery', 'ink drawings', 'pen samples', 'ink formulas'],
  ['Umber Library', 'puppet scripts', 'rehearsal notes', 'scene numbers'],
  ['Vale Museum', 'wall tiles', 'plaster molds', 'installation dates'],
  ['Willow Center', 'handbells', 'musical scores', 'casting marks'],
  ['Yarrow Studio', 'quilt panels', 'dye charts', 'thread counts'],
  ['Zephyr Archive', 'radio manuals', 'broadcast schedules', 'equipment names'],
  ['Hollow Museum', 'copper plates', 'engraving proofs', 'catalog numbers'],
  ['Meadow Library', 'field guides', 'trail maps', 'revision dates'],
  ['Brook Gallery', 'miniature boats', 'shipyard drawings', 'scale ratios'],
];

const vocabulary = [
  ["clearly identify the object and distinguish it from nearly identical examples. In other words, the label needed to be ____", "specific", "provisional", "ornate", "incidental", "A specific description gives the precise details needed to distinguish the object."],
  ["use very few words while keeping all essential details. The curator asked for something ____", "concise", "exhaustive", "ambiguous", "redundant", "Concise writing conveys the necessary content in few words."],
  ["show two reasonable interpretations because the source records were incomplete. The curator called the interpretation ____", "tentative", "inevitable", "uniform", "conclusive", "A tentative interpretation remains open to revision."],
  ["give the same name to every example of the same design. The naming scheme would then be ____", "consistent", "erratic", "obscure", "arbitrary", "Using a stable name across records makes the scheme consistent."],
  ["avoid favoring either of the two competing accounts. The account had to be ____", "impartial", "partial", "dismissive", "strident", "An impartial account does not favor either side."],
  ["add a source that independently confirmed the date. The new source would ____ the original claim", "corroborate", "supplant", "contradict", "obscure", "An independent confirmation corroborates a claim."],
  ["draw attention away from an insignificant detail. The revision would ____ that detail", "downplay", "magnify", "formalize", "duplicate", "To downplay something is to reduce how important it appears."],
  ["combine evidence from documents that used altogether different measurement systems. Staff hoped to ____ the two accounts", "reconcile", "isolate", "abolish", "replicate", "Reconciling accounts makes apparently conflicting descriptions compatible."],
  ["replace an older, inaccurate classification. The new classification would ____ the old one", "supersede", "preserve", "endorse", "imitate", "A classification that replaces another supersedes it."],
  ["credit the maker whose handwritten initials had been verified. Staff could now ____ the work to that maker", "attribute", "defer", "relinquish", "revoke", "To attribute a work to someone is to identify that person as its creator."],
  ["clarify that the conclusion applied only to the examples examined. This restriction would ____ the claim", "qualify", "invalidate", "perpetuate", "disseminate", "The restriction qualifies the claim by narrowing its scope."],
  ["describe a difference detectable only under very close inspection. The difference was ____", "subtle", "ostentatious", "abrupt", "uniform", "A subtle difference is difficult to detect."],
  ["introduce an unfamiliar term by giving several representative examples. The examples would ____ the term", "illustrate", "suppress", "discard", "obscure", "Examples illustrate a concept by showing how it applies."],
  ["preserve the exact meaning of the original after translation. The translation had to be ____", "faithful", "novel", "cryptic", "exaggerated", "A faithful translation preserves the meaning of its source."],
  ["reduce the appearance of certainty without discarding the estimate. A note about the error range would ____ the claim", "temper", "amplify", "repudiate", "replicate", "To temper a claim is to moderate its force."],
  ["compare results on the same scale. The curator converted the figures to a ____ unit", "common", "proprietary", "variable", "temporary", "A common unit gives the figures a shared scale."],
  ["use only plain wording so readers could grasp the idea on a first visit. The explanation would be ____", "accessible", "esoteric", "ornamental", "fragmentary", "An accessible explanation is easy for its audience to understand."],
  ["recognize an unexpected result that did not fit any of the observed patterns. Staff described it as ____", "anomalous", "typical", "predictable", "uniform", "An anomalous result departs from the established pattern."],
  ["identify an observation that had nothing to do with the question the label answered. The observation was ____", "irrelevant", "indispensable", "conclusive", "ambivalent", "An irrelevant observation has no bearing on the question."],
  ["explain the difference between two superficially similar examples. Its aim was to ____ them", "differentiate", "conflate", "duplicate", "exchange", "To differentiate examples is to distinguish them from each other."],
  ["describe an effect that faded within seconds after the lights came on. The effect was ____", "transient", "permanent", "cumulative", "immutable", "A transient effect lasts a short time."],
  ["support a suggestion with an item the audience could see directly. The visible item would ____ the suggestion", "substantiate", "refute", "complicate", "nullify", "Evidence that substantiates a suggestion gives it factual support."],
  ["explain a procedure that another museum could carry out with the same result. The procedure was designed to be ____", "reproducible", "unprecedented", "secret", "haphazard", "A reproducible procedure can be repeated with the same result."],
  ["reflect a disagreement by acknowledging two competing possibilities without favoring either. The text would remain ____", "noncommittal", "decisive", "accusatory", "triumphant", "A noncommittal statement avoids taking a definite position."],
  ["note that a new discovery made the old account harder to defend. The discovery would ____ confidence in that account", "undermine", "reinforce", "restore", "preserve", "To undermine confidence is to weaken it."],
  ["give readers just enough background to locate the objects in their historical setting. The timeline would ____ the objects", "contextualize", "conceal", "replicate", "authenticate", "Placing objects in their historical setting contextualizes them."],
  ["identify a measurement unusually high compared with all the rest. The label would call that point an ____", "outlier", "average", "interval", "baseline", "An outlier is a data point unusually far from the other values."],
  ["be precise enough that readers would not have to choose between two possible meanings. The curator wanted an ____ description", "unambiguous", "equivocal", "imprecise", "approximate", "Unambiguous wording has one clear interpretation."],
];

function readingRows([place, objects, records, labels], index) {
  const wordUse = vocabulary[index];
  const before = 26 + index;
  const increase = 6 + (index % 10);
  const later = before + increase;
  return [
    ['synthesis', `A student has gathered these notes: The ${place} inventoried ${before} ${objects} in May and ${later} in June. The same counting method was used both months. The project also indexed ${records}.`,
      'The student wants to quantify the change in the number of objects inventoried. Which choice uses relevant information from the notes?',
      `The ${place} inventoried ${increase} more ${objects} in June than in May.`,
      'The team counted objects using the same method in May and June.',
      `The project indexed ${records} alongside the inventory.`,
      `The May count of ${objects} was ${before}.`,
      `The relevant comparison is ${later} minus ${before}, which gives ${increase}.`],
    ['synthesis', `A student has gathered these notes: The ${place} has two finding aids. The object list indexes ${objects} using ${labels}. The document guide indexes ${records} by the first letter of the contributor’s surname. Both aids were published in March.`,
      'Which choice uses the notes to explain how the two finding aids organize material differently?',
      `The object list uses ${labels}, whereas the document guide uses contributors’ surnames.`,
      `The ${place} published both finding aids in March.`,
      'The document guide uses the first letters of contributors’ surnames.',
      `The finding aids cover ${objects} and ${records}.`,
      'The two organizing principles are the requested contrast. Material and publication month are different facts.'],
    ['evidence', `The ${place} began publishing ${labels} alongside images of its ${objects}. A project leader argues that this metadata made it easier for visitors to identify the objects, even without consulting ${records}.`,
      'Which result would most directly support the project leader’s claim?',
      `Visitors who saw images with ${labels} identified more objects correctly than visitors who saw the same images alone. Neither group could consult ${records}.`,
      `More ${records} were digitized after the images were posted.`,
      'Visitors spent more time on the page after its background color changed.',
      `The staff entered ${labels} in the catalog before posting the images.`,
      'Only the controlled comparison measures identification accuracy with and without the metadata.'],
    ['central', `At the ${place}, the ${records} were originally listed by shelf. When staff moved them, every finding aid needed to be revised. The new guide identifies records by permanent numbers; a separate table maps those numbers to shelves. A future move will require updating just that table.`,
      'Which choice best states the main idea?',
      'Permanent identifiers let the guide stay useful even when storage locations change.',
      'The new guide means staff no longer need to record where materials are stored.',
      `The staff decided to keep all ${records} on the same shelf.`,
      'The move reduced the need for permanent identifiers.',
      'The passage explains how separating identity from location simplifies later moves.'],
    ['inferences', `At the ${place}, an intern found that the list of ${objects} doubled in length after a software update. The director noted that the update exposed previously hidden entries. The building had accepted no deliveries between the two counts.`,
      'Which conclusion is best supported?',
      'The longer list need not reflect an increase in the number of physical objects.',
      'The update created duplicate physical objects.',
      'The staff must have received a large delivery of new objects.',
      'All entries visible before the update were inaccurate.',
      'Visibility of existing records can change the list without changing the collection.'],
    ['connections', `Text 1: A curator at the ${place} wants each display of ${objects} to present ${labels} first because those details let visitors identify what they see. Text 2: An educator at the same institution begins with excerpts from ${records} to prompt questions, then supplies the identification details before visitors leave.`,
      'What would both authors most likely agree about?',
      'Visitors should have access to the identification details at some point.',
      'Identification details should always come before a narrative excerpt.',
      `Excerpts from ${records} should replace all object descriptions.`,
      'Visitors can identify all objects without additional information.',
      'The authors differ on sequence. Both give visitors the identification details.'],
    ['purpose', `The ${place} advertised its database of ${objects} as searchable by ${labels} and by the wording on printed labels. A search using the place name on an item’s printed label initially returned no match because its catalog entry used a different spelling for that name. The database now links alternative spellings to the same record.`,
      'What is the function of the second sentence?',
      'It gives a concrete example of the search problem that the later change addresses.',
      'It defines a term that appears in the advertisement.',
      'It reports a benefit of keeping the spelling conventions unchanged.',
      'It explains why the database was permanently removed.',
      'The failed search illustrates the mismatch that alternative spelling links address.'],
    ['words', `For a display about ${objects}, the ${place} asked its staff to ${wordUse[0]}.`,
      'Which choice completes the text with the most logical and precise word?',
      ...wordUse.slice(1)],
    ['transitions', `The ${place} hoped to identify its ${objects} by matching ${labels} to details in ${records}. Several records turned out to be undated copies with no identifying marks. ____ the team postponed publication until it could verify the matches independently.`,
      'Which choice completes the text with the most logical transition?',
      'Consequently,', 'Nonetheless,', 'In contrast,', 'For example,',
      'Weak identifying evidence prompted a delay. The final sentence gives a consequence of the preceding finding.'],
    ['transitions', `Cataloging the ${objects} took the ${place} less staff time than expected. ____ obtaining permission to reproduce the ${records} delayed the public launch for several months.`,
      'Which choice completes the text with the most logical transition?',
      'However,', 'For that reason,', 'Similarly,', 'In other words,',
      'The project saved time on one task but lost time on a separate task. The transition signals a contrast.'],
    ['boundaries', `The ${place} changed its approach to displaying ${objects} ____ it placed ${labels} at the top of each display card.`,
      'Which choice completes the text according to Standard English conventions?',
      'in one way:', 'in one way,', 'in one way', 'in one way and,',
      'A complete clause precedes the colon, and the following complete clause specifies the change. The comma alone creates a splice.'],
    ['form', `The box of ${records}, together with two folders about the ${objects}, ____ currently in a locked cabinet at the ${place}.`,
      'Which choice completes the text according to Standard English conventions?',
      'is', 'are', 'have been', 'were',
      'The subject is the singular noun “box.” The phrase beginning with “together with” does not change its number.'],
  ];
}

function mathRows([place, objects, records], index) {
  const n = index + 1;
  const a = 2 + n % 7;
  const b = n + 6;
  const counted = 4 + n % 5;
  const rate = 3 + n % 4;
  const oldMean = 22 + n;
  const groups = 4 + n % 6;
  const y = 25 + n;
  return [
    ['linear', `The ${place} pays a setup fee of $${b} and $${a} per box to store its ${objects}. The invoice totals $${b + a * counted}. How many boxes are on the invoice?`, counted,
      `Subtract the setup fee from the total, then divide the remainder by ${a}.`],
    ['linearFunctions', `At the ${place}, the expected count of indexed ${records} after t hours is a linear function of t. The count is ${y} at t = 2 and ${y + 3 * rate} at t = 5. What is the count at t = 8?`, y + 6 * rate,
      `The two intervals both last three hours. Add the previous increase of ${3 * rate} to the count at t = 5.`],
    ['systems', `From a total of ${b + counted} folders, the ${place} scanned some folders about ${objects} and others about ${records}. Each folder in the first group required ${a} minutes and each in the second required ${a + 3} minutes. The groups took ${a * b + (a + 3) * counted} minutes in all. How many folders were in the second group?`, counted,
      `At ${a} minutes per folder the work would take ${a * (b + counted)} minutes. The extra ${3 * counted} minutes come in increments of three, one for each folder in the second group.`],
    ['nonlinearEq', `A display opening at the ${place} is rectangular. Its length is ${a} centimeters longer than its width. Its area is ${b * (b + a)} square centimeters. What is its width in centimeters?`, b,
      `Set w(w + ${a}) equal to the given area. The positive factor pair with difference ${a} is ${b} and ${b + a}.`],
    ['distributions', `The ${place} calculated a mean of ${oldMean} minutes for ${groups} inventory tasks. One duration was entered ${groups * rate} minutes too low. What is the corrected mean, in minutes?`, oldMean + rate,
      `Correcting the total adds ${groups * rate} minutes. Dividing that increase among ${groups} tasks raises the mean by ${rate} minutes.`],
    ['models', `The ${place} models the number of views of its catalog of ${objects} using V(t) = ${b} · 2^(t/${rate}), where t is measured in weeks after launch. According to the model, how many more views are expected at week ${3 * rate} than at week ${rate}?`, 6 * b,
      `The multipliers at the two weeks are 8 and 2. Their difference is 6, so subtracting the modeled counts gives 6 × ${b}.`],
    ['area', `An upright display case at the ${place} has a rectangular base measuring ${b} by ${b + a} inches. A replacement case has the same base and holds ${b * (b + a) * rate} more cubic inches. By how many inches did its interior height increase?`, rate,
      `The volume increase equals the unchanged base area times the increase in height. Divide the additional volume by ${b} × ${b + a}.`],
    ['circles', `A round window at the ${place} has a radius of ${5 * a} centimeters. A straight bar runs from edge to edge and passes ${3 * a} centimeters from the center at its nearest point. How long is the bar, in centimeters?`, 8 * a,
      `A radius to one end of the bar and the perpendicular segment from the center form two sides of a right triangle. The half-bar measures √((${5 * a})² − (${3 * a})²), so double that length.`],
    ['inequalities', `The ${place} has $${b + counted * a + a - 1} for scanning. The scanner rental costs $${b}, and each folder scanned costs $${a}. What is the greatest whole number of folders the budget covers?`, counted,
      `Subtract the rental cost, divide the remainder by ${a}, and round down because the next folder would exceed the budget.`],
  ].map(([skill, prompt, answer, explanation], pattern) => ({
    id: `rotate-m-${index + 1}-${pattern + 1}`, skill, level: 'Medium', prompt, answer, explanation,
  }));
}

// Additional open items give every official skill enough unseen forms for repeated coverage checks.
function coverageRows([place, objects, records], index) {
  const n = index + 1;
  const a = 3 + n;
  const b = 8 + n % 10;
  const p = 12 + n;
  const rows = [
    ['triangles', `A triangular bracket at the ${place} has interior angles measuring (x + ${b})°, x°, and 2x°. What is the value of 4x?`, 180 - b,
      `The three interior angles add to 180°. Collecting the x terms gives 4x + ${b} = 180.`],
    ['trig', `A wheelchair access ramp at the ${place} has horizontal run ${12 * a} inches, rise ${5 * a} inches, and sloped length ${13 * a} inches. What is the sine of the angle the ramp makes with the horizontal?`, 5 / 13,
      'Divide the rise, the side opposite the angle, by the sloped length, the hypotenuse.'],
    ['nonlinearFn', `The ${place} tracks daily scans with the model S(t) = ${a}t² + ${b}. What is S(4) − S(2)?`, 12 * a,
      `The constant cancels from the difference. Subtract the squared inputs to get (16 − 4) × ${a}.`],
    ['equivalent', `The expression (x + ${a})(x + ${b}) is equivalent to x² + kx + m. What is k + m?`, a + b + a * b,
      `The coefficient of x is ${a} + ${b} and the constant is ${a} × ${b}. Add them.`],
    ['linearTwo', `The line ${b}x + 4y = ${b * a + 20} passes through (x, 5). What is the value of x?`, a,
      `Substitute y = 5, subtract 20, then divide by ${b}.`],
    ['rates', `At the ${place}, a camera photographs ${3 * a} ${objects} in 3 minutes. At this constant rate, how many will it photograph in ${b} minutes?`, a * b,
      `The rate is ${a} per minute. Multiply by ${b}.`],
    ['percentages', `The ${place} completed its scan of ${records} with ${5 * p} pages. A second scan produces 20% more pages. What is the number of pages in the second scan?`, 6 * p,
      `Twenty percent of ${5 * p} is ${p}. Add this increase to the original page count.`],
    ['probability', `A collection contains ${a} metal items and ${b} wooden items. Among the metal items, exactly 2 are tagged. An item is selected uniformly at random. Given that it is metal, what is the probability it is tagged?`, 2 / a,
      `Only the ${a} metal items are in the conditional sample space. The probability is 2/${a}.`],
    ['inference', `A poll at the ${place} estimates a population proportion of ${60 + n}% with a margin of error of ${n % 7 + 2} percentage points. What is the lower endpoint, as a percent?`, 60 + n - (n % 7 + 2),
      'Subtract the margin of error in percentage points from the estimate.'],
  ];
  const math = rows.map(([skill, prompt, answer, explanation], pattern) => ({
    id: `coverage-m-${n}-${pattern + 1}`, skill, level: 'Medium', prompt, answer, explanation,
  }));
  const study = {
    id: `coverage-study-${n}`, skill: 'statisticalClaims', level: 'Medium',
    prompt: `At the ${place}, visitors chose freely whether to see a short guide before viewing ${objects}. Visitors who chose the guide identified more objects afterward. Which conclusion follows from the design?`,
    choices: [
      'The association could reflect differences between visitors who chose the guide and those who did not.',
      'The assessment proves that the guide caused the higher identification scores.',
      'The assessment proves there is no association between guide use and identification scores.',
      'Letting visitors choose whether to view the guide is equivalent to randomly assigning them.',
    ],
    answer: 0, explanation: 'Visitors selected their own groups. The measured association does not isolate the guide from possible preexisting differences.',
  };
  study.choiceReasons = [study.explanation, 'The groups were self-selected, so the observed comparison cannot prove causation.',
    'The groups had different scores, which is an observed association.',
    'Random assignment would place visitors in groups by chance instead of letting them decide.'];
  const shift = index % study.choices.length;
  study.choices = [...study.choices.slice(shift), ...study.choices.slice(0, shift)];
  study.choiceReasons = [...study.choiceReasons.slice(shift), ...study.choiceReasons.slice(0, shift)];
  study.answer = (study.choices.length - shift) % study.choices.length;
  return [...math, study];
}

function readingWithReasons(project, index) {
  const [, objects, records, labels] = project;
  const reasons = [
    ['The shared procedure does not say how many more items were counted.', `Indexing ${records} is a different task.`, 'The May count alone cannot show a change from May to June.'],
    ['The shared publication date does not compare the organizing methods.', `This leaves out the object list’s use of ${labels}.`, 'Materials alone do not explain how the guides organize the entries.'],
    [`Digitizing ${records} is not a measure of visitor identification accuracy.`, 'Time spent on a redesigned page does not test the effect of the added metadata.', 'The order of staff tasks gives no result for visitor identification.'],
    ['The separate table still records storage locations.', 'The system maps identifiers to shelves without saying that everything is on one shelf.', 'The move exposed the problem that permanent identifiers solve.'],
    [`The update revealed database entries rather than creating any ${objects}.`, 'The passage states no deliveries were accepted between counts.', 'The change in visibility does not imply that previously visible entries were wrong.'],
    ['The educator gives the excerpts first.', `Both authors still provide details such as ${labels}.`, 'Both descriptions treat the identification details as useful.'],
    ['The sentence describes a failed search rather than defining a term.', 'The differing spellings prevented a match.', 'The database was updated, not removed.'],
    vocabulary[index].slice(2, 5).map(choice => `“${choice}” does not fit the clue. ${vocabulary[index][5]}`),
    ['The lack of identifying marks explains the delay instead of making it unexpected.', 'The last sentence responds to the lack of evidence instead of comparing two results.', 'The decision to delay follows the finding rather than being an example of an undated copy.'],
    ['Getting the catalog done early did not cause the delay in permission.', 'One task took less time than expected and the other delayed the launch.', 'A separate delay does not restate the time saved on cataloging.'],
    ['A comma alone cannot join the complete clauses.', 'There is no punctuation to separate the complete clauses.', 'The comma after and improperly separates the conjunction from its clause.'],
    ['Are disagrees with the singular subject box.', 'The plural have disagrees with box.', 'Were is plural here and conflicts with the present-time context.'],
  ];
  return makeReading(readingRows(project, index), `rotate-r-${index + 1}`, 'Medium', index)
    .map((item, i) => {
      item.choiceReasons = [...reasons[i]];
      item.choiceReasons.splice(item.answer, 0, item.explanation);
      return item;
    });
}

export const rotationQuestions = projects.flatMap((project, index) => [
  ...mathRows(project, index),
  ...coverageRows(project, index),
  ...readingWithReasons(project, index),
]);
