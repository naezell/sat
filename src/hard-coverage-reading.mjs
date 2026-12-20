const centralPrompt = 'Which choice best states the main idea of the text?';
const wordsPrompt = 'Which choice completes the text with the most logical and precise word or phrase?';
const purposePrompt = 'Which choice best describes the function of the sentence in quotation marks in the text as a whole?';

const central = [
  ['At two galleries, visitors spent more time with paintings whose labels began with questions than with paintings whose labels began with dates. A later trial kept the opening question constant but varied where it appeared. Time increased only when the question was printed beside the painting, where readers could refer to the image without stepping away. The researchers now suspect that the layout helped visitors act on their curiosity.', [
    ['Question-led labels may sustain attention when their placement lets visitors readily examine what the labels ask about.', 'This combines the benefit of a question with the layout condition identified by the later trial.'],
    ['The location of a label determines how long visitors spend with a painting regardless of what the label says.', 'The later trial held the question constant and cannot establish that content is irrelevant.'],
    ['Question-led labels get visitors to approach paintings that date-led labels lead them to overlook.', 'The studies measure time with paintings, leaving the initial decision to approach untested.'],
    ['The apparent advantage of question-led labels arose because date-led labels were consistently placed farther from the paintings.', 'The later layout experiment suggests a mechanism without establishing where dates appeared in the first trial.'],
  ]],
  ['A historian noticed that printed seed catalogs began to feature nearly identical illustrations soon after two prominent nurseries merged. That sequence initially pointed to shared printing equipment. A closer look revealed that small competitors used the same images even before the merger. The historian traced the images to a commercial supplier that sold printing blocks to nurseries of all sizes.', [
    ['A supplier common to several nurseries offers a better explanation of the repeated illustrations than shared equipment after a merger.', 'The supplier accounts for the timing and for the competitors that the merger alone cannot explain.'],
    ['The merger gave smaller nurseries greater access to an existing market for commercial printing blocks.', 'Smaller nurseries already used the illustrations before the merger.'],
    ['The two largest nurseries standardized their catalogs by investing in equipment unavailable to smaller firms.', 'The text identifies widely sold blocks rather than exclusive machinery.'],
    ['Repeated illustrations show that small nurseries copied the designs of larger competitors directly.', 'The same supplier accounts for the match without requiring copying between firms.'],
  ]],
  ['Sound archives can preserve a performer’s timing while obscuring how the audience responded: microphones aimed at a stage often make quiet exchanges in the room almost inaudible. A project paired such recordings with ushers’ written notes. Some silences previously interpreted as rapt attention turned out to coincide with patrons leaving their seats, although the notes did not explain why they left.', [
    ['Pairing recordings with written observations can change interpretations of an audience’s behavior without fully explaining its motives.', 'The notes identify departures and overturn one reading of the silences, while leaving motives unresolved.'],
    ['The ushers’ notes make it possible to determine which features of a performance prompted listeners to leave.', 'The notes do not explain the departures.'],
    ['Stage-oriented microphones preserve timing so precisely that listeners can reconstruct otherwise inaudible audience reactions.', 'The project needed the notes because the recordings alone obscured reactions.'],
    ['Written observations are better than audio recordings for reconstructing both performers’ timing and audience behavior.', 'The passage assigns complementary roles and explicitly credits recordings with preserving timing.'],
  ]],
  ['Commuters in a small study described a riverside route as shorter than a street route that in fact took the same time. Researchers then repeated the comparison with people who had never used either route. Those participants judged the routes equally long. The researchers proposed that repeated street crossings, familiar to regular commuters, made the street route feel like more separate stages of a journey.', [
    ['The researchers suggest that a route can feel longer to regular travelers because familiar interruptions divide it into more perceived stages.', 'This accounts for equal measured times and the difference between regular commuters and new participants.'],
    ['People unfamiliar with a route consistently underestimate its duration because they cannot identify its stages.', 'The new participants judged the routes equally long, and the passage offers no evidence of systematic underestimation.'],
    ['Crossings measurably lengthen the street trip even when commuters report the two trips taking equal amounts of time.', 'The routes took the same time and regular commuters reported a difference.'],
    ['The results establish that a more pleasant view makes commuters less aware of the passage of time.', 'The proposed explanation concerns perceived stages. The study does not isolate pleasantness.'],
  ]],
  ['In early photographs of a ceramic workshop, finished bowls appear beside rough clay disks. One account described the disks as failed bowls. Later photographs showed disks of the same diameter under bowls inside the kiln. The curator therefore proposed that some disks served as supports during firing, while leaving open whether the workshop ever reused failed pieces for that purpose.', [
    ['Later photographs suggest a function for the disks that an earlier account overlooked, while leaving their origin uncertain.', 'The kiln photographs support use as supports but do not establish how the disks were produced.'],
    ['The curator concluded that the workshop routinely converted every failed bowl into a kiln support.', 'Reuse remains possible, and the text does not identify how often it happened.'],
    ['The later photographs establish that the disks had been manufactured specifically to fit the bowls inside the kiln.', 'The fit helps explain function without establishing original manufacturing intent.'],
    ['Differences in disk diameter led the curator to conclude the two sets of photographs depict unrelated workshop practices.', 'The observed diameters are the same and help connect the photographs.'],
  ]],
  ['A dictionary team planned to remove regional labels whenever a word appeared in publications from several cities. An editor found, however, that many such appearances were syndicated copies of the same column. The team changed the rule to require independently produced uses from several locations. This reduced the number of labels removed without changing the set of publications consulted.', [
    ['Counting independent uses improved the distinction between a word’s regional spread and the spread of a single publication.', 'Syndication explains why geographic appearances alone could mislead, and the revised rule addresses that issue.'],
    ['The team dropped labels only when syndicated columns reached readers in regions where a word was already common.', 'The revised rule counts independently produced uses and does not measure reader adoption.'],
    ['Expanding the number of publications helped the team replace some regional labels with more precise ones.', 'The source set stayed the same and replacement labels are not discussed.'],
    ['The team found regional labeling impractical because even independently written publications used many of the same words.', 'The team retained labeling and adjusted its evidence standard.'],
  ]],
];

const words = [
  ['The fund’s charter leaves the kinds of projects it may support open-ended, but its board has issued rules that ____ this latitude: even eligible proposals must involve two organizations and include a public report.', [
    ['circumscribe', 'The requirements draw boundaries around discretion that the charter otherwise permits.'],
    ['codify', 'The board is restricting the latitude rather than recording that latitude in formal rules.'],
    ['confer', 'The charter already provides the latitude. The board applies limits to its use.'],
    ['reconcile', 'No second principle is identified with which the latitude must be brought into agreement.'],
  ]],
  ['The conservation team could not ____ the painter’s use of a particular varnish from the receipt alone. The receipt showed that the workshop had purchased the varnish, but the same material was also used to finish furniture.', [
    ['infer', 'Purchase is indirect evidence, and its alternate use prevents drawing a conclusion about this painting.'],
    ['mandate', 'The team wants to establish a past fact. Issuing a requirement would have no bearing on what the painter actually did.'],
    ['replicate', 'The team is investigating what happened and is not attempting to reproduce the painting technique.'],
    ['attribute', 'To attribute this use would assign it to a person or cause; the receipt is being evaluated as evidence for whether the use happened at all.'],
  ]],
  ['Each clerk used different codes for damaged shipments, so summing the coded entries produced a tidy count but ____ the distinction between refused deliveries and packages accepted with reservations.', [
    ['effaced', 'Combining unlike records into one total erased an important distinction.'],
    ['reconciled', 'The total hides the categories rather than showing how the codes correspond.'],
    ['qualified', 'The contrast concerns losing a distinction, not limiting or specifying how it applies.'],
    ['corroborated', 'The combined number cannot independently verify the difference between the categories.'],
  ]],
  ['To avoid treating the first supplier’s delays as a general market trend, the analyst sought a ____ series from a second supplier. A similar pattern there would make an explanation unique to the first supplier less convincing.', [
    ['corroborating', 'A matching independent series would strengthen the inference that the pattern is broader.'],
    ['countervailing', 'An opposing series would weaken the market-wide explanation.'],
    ['consecutive', 'The argument depends on an independent comparison, not on joining the records end to end.'],
    ['composite', 'Combining first- and second-supplier data could obscure which supplier individually shows the pattern.'],
  ]],
  ['The essay preserves nearly all the younger critic’s claims, but subtly ____ them by placing the most speculative claim immediately after a long list of established facts.', [
    ['recasts', 'The arrangement changes how the claims are framed while retaining their substance.'],
    ['repudiates', 'Arranging the claims differently does not amount to rejecting them.'],
    ['substantiates', 'Placing a claim near facts makes it appear more credible without supplying actual evidence for it.'],
    ['abridges', 'The described change is in arrangement and framing, with nearly all claims retained.'],
  ]],
  ['The artifact’s provenance remained ____: the label gave a precise year, but an identical year appeared on labels that a later dealer applied to several unrelated objects.', [
    ['indeterminate', 'The apparently precise year cannot settle the origin because it may reflect the dealer’s labeling practice.'],
    ['anomalous', 'The passage shows uncertainty about the origin rather than evidence that the origin was unusual.'],
    ['uniform', 'The labels repeat a date; that repetition gives no basis for assuming a shared origin.'],
    ['provisional', 'A proposed attribution could be provisional, but the passage leaves provenance itself unresolved.'],
  ]],
];

const purpose = [
  ['The most frequently cited record of a mountain flood is a sketch that shows two bridges standing above the water. “The sketch is dated three months after the flood.” Municipal ledgers record repairs to two bridges during those months. The curator therefore treats the sketch as evidence for the rebuilt crossings.', [
    ['It identifies a timing detail that makes a familiar record compatible with the evidence of intervening repairs.', 'Dating the sketch later allows the bridges in the sketch to be repaired structures.'],
    ['It dates a repair episode that municipal sources leave wholly undated.', 'It dates the sketch. The ledgers place repairs in the intervening months.'],
    ['It introduces evidence that both bridges survived the flood and remained unchanged.', 'The later date leaves open the possibility of rebuilding and supports the curator’s interpretation.'],
    ['It illustrates the curator’s concern that drawings are harder to date than municipal accounts.', 'The sketch has a date, and the problem is what that date implies for its interpretation.'],
  ]],
  ['Mail-order seed businesses once listed plants by the month when orders should be placed. A historian interpreted later listings by bloom date as evidence of rising interest in garden design. “Several catalogs switched formats in the same year they began serving customers in two additional climate zones.” The changes may therefore reflect an effort to avoid giving a single ordering timetable to geographically dispersed readers.', [
    ['It supplies an observation that motivates an alternative explanation for the change in catalog organization.', 'Expansion across climate zones suggests a logistical reason for replacing one ordering timetable.'],
    ['It demonstrates that interest in garden design was stronger in the newly served climate zones.', 'The sentence provides no evidence about customer interests.'],
    ['It establishes that the change in format preceded and enabled expansion into additional zones.', 'The two events occurred in the same year, with no stated sequence or causal direction.'],
    ['It explains why the historian initially took bloom dates to be evidence of aesthetic interest.', 'The geographic expansion supports the alternative explanation introduced afterward.'],
  ]],
  ['An economist studying small farms counts the number of sellers at a weekly market. “The count excludes growers who deliver produce to the market’s cooperative stall.” She uses the series to study direct participation by sellers responsible for their own booths. A separate survey adds cooperative members when she estimates how many farms supply the market.', [
    ['It defines a boundary of one measure that explains why a second measure is needed for a broader question.', 'A booth count suits direct participation but misses farms supplying the shared stall.'],
    ['It identifies missing observations that the economist assumes were randomly distributed across all farms.', 'The exclusion is defined by sales arrangement, and no random pattern is asserted.'],
    ['It demonstrates that the cooperative stall attracted more farms than individual stalls did.', 'No relative counts are given.'],
    ['It presents the broader measure that the economist ultimately uses for both parts of the study.', 'The count is the narrower measure used for direct booth participation.'],
  ]],
  ['Researchers argued that small bells on cargo harnesses let drivers identify their own animals by sound. “In one recovered set, the two bells nearest the animal’s ears were wrapped in cloth.” The team built a replica and found that the wrapping muted the bells at the front but left the rear ones audible several meters away. They proposed that drivers may have balanced communication with the comfort of the animals.', [
    ['It presents a physical detail whose effects the replica experiment tests and the revised account explains.', 'The wrapping motivates the experiment and is explained as reducing sound near the animal.'],
    ['It reports a result of the replica experiment that directly establishes how drivers chose among animals.', 'The detail comes from a recovered set, and it does not establish how drivers selected animals.'],
    ['It supplies evidence that all bells on the harness were designed to be silent.', 'Only the bells closest to the animal’s ears were wrapped.'],
    ['It clarifies why the researchers abandoned the idea that bells communicated information to drivers.', 'The rear bells stayed audible, so the revised account preserves a communication role.'],
  ]],
  ['Early reports describe a village bridge as having “iron ties,” a phrase that a researcher initially took to identify horizontal rods connecting the stonework. “In records from nearby villages, the term also refers to metal bands fastening wooden joints.” Rather than code every report using the phrase as evidence of rods, the researcher examined each report for drawings or descriptions of the actual joints.', [
    ['It shows why the researcher needed evidence beyond the recurring term before categorizing a bridge feature.', 'The nearby records establish another meaning, so the term alone does not distinguish the features.'],
    ['It confirms the researcher’s original definition by showing that the term had the same meaning across villages.', 'It supplies a second meaning that prevents that inference.'],
    ['It identifies the category into which the researcher placed every bridge lacking a drawing.', 'The researcher sought further evidence and no default category is specified.'],
    ['It explains how iron ties changed from wooden bands to stone rods over time.', 'The distinction concerns meanings in different records, with no chronology established.'],
  ]],
  ['An instructor thought trainees were interpreting a calibration dial more quickly because a redesigned dial used fewer marks. “The redesigned dial also placed the target value at the top, whereas the previous model put it near the bottom.” The next trial kept the number of marks constant but moved the target. Trainees still responded faster when the value appeared at the top.', [
    ['It identifies a second design change whose effect the next trial isolates.', 'Holding the number of markings constant allows the test to evaluate position.'],
    ['It describes the control condition used to establish that fewer marks were independently beneficial.', 'It describes the initial redesign, where position and mark count changed together.'],
    ['It introduces a result indicating that the original dial improved accuracy more than speed.', 'It describes placement, without reporting accuracy findings.'],
    ['It gives the result that led the instructor to conclude that every upward dial mark speeds a response.', 'The sentence describes the target’s location, and no conclusion is drawn about every mark.'],
  ]],
];

export const hardCoverageReading = [
  ['central', centralPrompt, central], ['words', wordsPrompt, words], ['purpose', purposePrompt, purpose],
].flatMap(([skill, prompt, rows], group) => rows.map(([passage, options], index) => {
  const answer = (index + group) % options.length;
  const rotated = [...options.slice(options.length - answer), ...options.slice(0, options.length - answer)];
  return { id: `hard-coverage-${skill}-${index + 1}`, skill, level: 'Hard', passage, prompt, answer,
    choices: rotated.map(([choice]) => choice), choiceReasons: rotated.map(([, reason]) => reason),
    explanation: options[0][1] };
}));
