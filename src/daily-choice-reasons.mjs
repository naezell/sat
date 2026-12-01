// Each triplet is in the item's existing distractor order, with the keyed answer omitted.
const groups = {
  'coach-reading': [
    ['The passage describes fewer adjustments, not a longer lifespan.', 'Combining the controls does not change how precisely they operate.', 'Faster response to input was not measured.'],
    ['The preference for choosing without a menu was not reported.', 'Changes posted on site are compatible with retaining the printed schedule.', 'No separate menu for each family is described.'],
    ['Reduced light and better insulation are contrasting effects.', 'The point is a trade-off, not that reduced light is caused by the preceding statement.', 'Less light is a downside, not an illustration of better insulation.'],
    ['However does not mark the boundary between the clauses here.', 'The comma after and improperly splits the conjunction from its clause.', 'The independent clauses need a boundary.'],
    ['Text 2 discusses when longer labels can help, not whether short labels exist.', 'Scanning speed is not presented as preventing arrival.', 'The second writer makes usefulness depend on the situation.'],
    ['Indoor versus outdoor scores do not show the effect of changing screens.', 'Charging is unrelated to the measured scores.', 'The claim requires different gains in the two settings.'],
    ['Equal prices do not quantify the difference in travel time.', 'The ferry time alone leaves out the shuttle time.', 'Route geography does not answer how much faster the shuttle is.'],
    ['This is future perfect, but the reference event is past.', 'Present tense puts the operation in the wrong time frame.', 'Future tense puts the operation after the reference event.'],
    ['The comparison is limited to parks inside a defined area.', 'The garden measurement is not challenged.', 'The sentence explains the existing boundary without proposing a new one.'],
    ['The combined total does not isolate how many lamps the new store sold.', 'A changed combined total cannot establish a decline at every existing store.', 'This reverses the reported change in the combined total.'],
    ['The changed route is a consequence of the obstruction rather than an example of it.', 'The two events are causally connected rather than parallel.', 'The second sentence is not comparing two routes on a shared measure.'],
    ['The introductory phrase cannot stand before a semicolon as a sentence.', 'The beginning is not an independent clause that can introduce an explanation.', 'A period would leave the introduction as a fragment.'],
    ['Reflect is plural here, but color is singular.', 'The plural auxiliary are disagrees with color.', 'The plural auxiliary have disagrees with color.'],
    ['The gains are 7 versus 25 points, reversing the requested comparison.', 'Equal increases would not support a larger gain for one group.', 'This compares registration methods, not changes by resident group.'],
    ['A restricted sample does not make the conclusion final.', 'The passage describes limits on generalization, not a surprise.', 'The conclusion is restricted rather than needlessly repeated.'],
    ['A feature the covers share gives no distinct advantage.', 'This identifies a fact about only cover B.', 'This identifies a fact about only cover A.'],
  ],
  'p3-evidence': [
    ['East versus West leaves out the requested comparison with South.', 'Raw counts for South and West do not compare East’s share with South’s.', 'The combined plant count omits each site’s native share.'],
    ['Two daily increases were ten, not five.', 'A two-day change cannot identify the largest single interval.', 'The day 2 to day 3 count rose by five.'],
    ['Individual counts vary across the plots.', 'Adding two plot counts does not identify every plot meeting the threshold.', 'Plot D reaches the threshold even though B exceeds it.'],
    ['42 out of 240 is 17.5%, not 25%.', '30 kWh is less than 42 kWh.', 'A final value alone gives neither the amount nor the percentage saved.'],
    ['The one- and two-hour counts were below 40.', 'The five-hour figure is 40, not 57.', 'Hours without page counts cannot establish reading totals.'],
    ['The total hides the split and each group’s denominator.', 'Forty out of 80 is 50%.', 'The data show how many visited, not visits per person who visited.'],
    ['The equal readings are at hours 2 and 3, and the recovery is 5 cm.', 'The last count is lower than the initial level.', 'There is a flat interval followed by a rise.'],
    ['32 and 24 are numerators, not percentages.', 'The two percentages have been assigned to the wrong groups.', 'All sites used a denominator of 50. Coast and Valley used a denominator of 40.'],
  ],
  'daily-hard-reading': [
    ['The newer paper challenges the first classification rather than resulting from it.', 'The paper date provides conflicting evidence, not a parallel example.', 'The paper date changes the conclusion rather than merely specifying it.'],
    ['The conservators acted on the observed process rather than comparing it with another.', 'The action follows the finding. There is no concession to an opposing fact.', 'Reducing evaporation is a response to the finding, not a paraphrase.'],
    ['No measurements have been stated yet to support despite.', 'The measurements implement the goal instead of opposing it.', 'The measurements are more specific than the research question.'],
    ['Inventory problems are a separate effect, not a restatement of convenience.', 'Inventory complications do not follow from convenience alone.', 'The complications do not illustrate how returns became easier.'],
    ['The two lines need not be a result of the omitted stanza.', 'The second detail offsets a likely inference instead of narrowing the omission itself.', 'Keeping the image and omitting its stanza point in different directions.'],
    ['The added comparison is essential, not incidental.', 'No opposing result is stated.', 'The outcome is what the procedure enables, not an example of repeating it.'],
    ['The passage draws a conclusion from what did happen, not an alternative consequence.', 'The second sentence draws an inference rather than supplying a simultaneous event.', 'The repair result supports the conclusion rather than creating an obstacle to it.'],
    ['Editors expanded the range of sources. The text does not say they replaced printed sources.', 'No hierarchy of importance is established.', 'The particular fishers’ expression is an illustration, not a recap.'],
    ['The comparison does not track loans by individual recipe.', 'The study compares display conditions, not ordinary borrowing by genre.', 'The proposal addresses borrowing rates, not returns.'],
    ['The experiment compared panel orientation, not hole diameter.', 'Reflections are the reason for the chosen placement.', 'The experiment found a favored angle, not equal performance.'],
    ['The curator wants to compare weaves for attribution, not trace the production of dye.', 'A widely used compound cannot establish an exact shared year.', 'The evidence leaves a single workshop possible.'],
    ['Spring counts barely changed and nesting success was not measured.', 'The surveys counted birds without following individuals.', 'The counts do not establish equal changes among species.'],
    ['The text explicitly says fatigue was not directly measured.', 'Equal accuracy held at five minutes but not after an hour.', 'Ease of use was not measured by the short task.'],
    ['Itemized rent entries barely changed.', 'The change records storage fees without measuring whether merchants paid less.', 'The ledger comparison does not establish which shops disappeared.'],
    ['Uncertainty concerns the evidence, not a decision taken on purpose.', 'Part of the inscription is missing, so the interpretation is not exhaustive.', 'Whether the symmetry is incidental cannot be determined from the remaining inscription.'],
    ['Breaking one category into species and measurements adds variety to the descriptions.', 'Greater detail alone does not establish a final answer.', 'The change concerns detail, not brevity.'],
    ['The additional range does not repeat the published number.', 'The range shows uncertainty rather than certifying exact accuracy.', 'Printing the range exposes uncertainty instead of concealing it.'],
    ['The catalog shows that an earlier chair existed. It does not discuss its costs.', 'The catalog is about an earlier model, not later sales.', 'The catalog shows another firm’s chair and does not credit the later designer.'],
    ['The difficulty concerns knowing when braces were replaced, not whether replacement is needed.', 'The sentence says the surface can look unchanged.', 'It describes appearances, not prices or schedules.'],
    ['Ruiz gives a limitation on interpretation, not a rejection of trade evidence.', 'Repair evidence does not identify a common seller.', 'The brass may come from a later patch.'],
    ['Even the second designer sometimes retains actual recordings.', 'The second designer explicitly makes room for clear narration.', 'The first designer says site acoustics are hard to recreate.'],
    ['Shows is present tense and singular, but the context is past and the nearer subject is plural.', 'Will show moves the comparison to the future.', 'The singular has disagrees with field notes and puts the action in the wrong tense.'],
    ['After of, the activity needs the gerund editing.', 'The uninflected verb cannot fill the noun role after of.', 'A future clause cannot finish this prepositional phrase.'],
    ['The second sensor registered no increase.', 'The sensors were swapped. The passage does not say the cloth was moved.', 'The reading followed the instrument, undermining the shade-cloth explanation.'],
  ],
  'p3-hard-evidence': [
    ['Annual volume does not measure cracking under matched conditions.', 'Time of year leaves firing or environmental differences unresolved.', 'Ease of shaping is a different outcome from cracking.'],
    ['Guild fees do not reveal how individual apprentices chose.', 'Working with relatives does not document independent choices to leave their trades.', 'Evaluation procedures do not reveal why apprentices applied.'],
    ['The end-of-summer observation does not establish that the signal preceded symptoms.', 'Recovery does not establish when signaling began.', 'The condition occurs after visible symptoms rather than before them.'],
  ],
  'p3-hard-inferences': [
    ['Changing detectability prevents a conclusion about population decline.', 'Some calls could already have been present outside the older recorders’ range.', 'The locations stayed the same.'],
    ['Reduced ultraviolet exposure does not guarantee that fading is impossible.', 'Drying time is one consideration, not a decisive rule.', 'Fade speed and reversibility are different properties.'],
    ['Cooling varied according to canopy coverage.', 'The panels did not measurably cool shaded stops. Increased heating was not shown.', 'Lower measured temperatures do not imply that all radiant heat was blocked.'],
  ],
  'p3-hard-synthesis': [
    ['Later naming changes do not identify the relationship between these two names.', 'The receipt by itself has no evidence about Finch.', 'The dates alone do not show that the lamps were identical.'],
    ['The unrelated study cannot compare these two groups.', 'The notes give 60 participants in each group. The question asks about recall.', 'This leaves out how many more details the caption group recalled.'],
    ['Public access is unrelated to which foundation is older.', 'The fact about North Pier must be compared to South Pier’s foundation.', 'The fact about South Pier must be compared to North Pier’s opening and replacement.'],
  ],
  'p3-hard-boundaries': [
    ['The two independent clauses joined by but need a comma before it.', 'The comma belongs before but, not between but and its clause.', 'The form uses an unnecessary semicolon immediately before the coordinating conjunction.'],
    ['A comma alone splices two independent clauses.', 'Which cannot introduce the following independent clause in this construction.', 'The comma after and improperly separates it from its clause.'],
    ['The elaboration is not a complete clause after a semicolon.', 'The fragment after the period lacks a finite verb.', 'The subject is plural copies. Adding is also fails to introduce the examples grammatically.'],
  ],
  alg: {
    1: ['A $10 fee would make the three-hour total $46.', '$12 is the hourly rate.', '$36 is the three-hour charge before the fee.'],
    2: ['Six large posters would give $86.', 'Seven large posters would give $89.', 'Nine large posters would give $95.'],
    4: ['A larger feasible count is 18.', 'Nineteen lights would cost $507.', 'Twenty lights would cost $525.'],
    5: ['Scaling the first equation to a y-coefficient of −6 gives a coefficient of 9, not 3.', 'With coefficient 6, the ratios of the two coefficients differ.', 'Coefficient 12 also gives a different slope.'],
    7: ['With x = 1 and y = 3 the sum is 1 + 6, not 5.', 'Six is 2y alone.', 'Nine is 3y, not x + 2y.'],
    8: ['This has the slope but gives −4 rather than 6 at x = 2.', 'A 10-unit decrease occurs over four units of x, not one.', 'The function decreases, so its slope must be negative.'],
  },
  adv: {
    1: ['Substitution does not give zero at −6.', '−3 is the smaller root.', 'Substitution does not give zero at 3.'],
    2: ['−2 is the input at the maximum, not the output.', '3 is the magnitude of the quadratic coefficient.', 'At the maximum the squared term is zero, so subtracting 3 is incorrect.'],
    3: ['This is only the first factor after applying the power rule.', 'This is the numerator before division by x⁴.', 'Dividing by x⁴ subtracts four from the numerator’s exponent.'],
    5: ['An eighth does not square to the six-year factor of one quarter.', '25% corresponds to six years, not three.', 'Subtracting 25% is not the same as finding the square root of one quarter.'],
    7: ['A negative input of −2 cannot satisfy the original equality.', 'At 1, the right-hand side is 0 but the radicand is nonzero.', 'At 4, squaring the two sides does not produce an equality.'],
    8: ['This is neither the product 4 × 8 nor that product plus 3.', 'At x = 3 the exponential part alone equals 32.', 'Adding the constant 3 to 32 gives 35.'],
  },
  data: {
    2: ['The denominator is the 30 eligible riders, not all riders.', 'The 18 downtown riders make up 60% of the eligible group.', '72% of 30 is not 18.'],
    3: ['A combined mean of 23 would require a total of 460.', 'A combined mean of 24 would require a total of 480.', 'A combined mean of 26 would require a total of 520.'],
    4: ['Thirty liters would correspond to 12.5 minutes.', 'The scaling factor 3.5 must multiply the starting 12 liters.', 'Forty-eight liters would correspond to 20 minutes.'],
  },
  geo: {
    1: ['This applies a scale factor of 1.5, not 14/8.', 'A side of 20 does not use the required scale ratio.', 'Doubling the side would double the other corresponding side to 16, not 14.'],
    2: ['Seven is the radius.', 'Halving the squared radius does not give the diameter.', '49 is the squared radius.'],
    4: ['5/13 is the sine.', '12/13 is the cosine.', '12/5 divides adjacent by opposite, the inverse of the tangent.'],
  },
  'read-practice': [
    ['A comma alone splices independent clauses.', 'The two independent clauses need a separator.', 'The comma belongs before but, not after it.'],
    ['The list that follows is not an independent clause.', 'The conjunction does not correctly join the introductory clause to the list.', 'A period leaves the list as a fragment.'],
    ['The singular subject collection takes illustrates.', 'The plural auxiliary have does not agree with collection.', 'The auxiliary are does not agree with collection.'],
    ['The starting time is not the difference in warming.', 'An equal starting temperature alone says nothing about warming.', 'A folding feature is unrelated to the measured temperature increases.'],
    ['The drawing was added for identification, not to alter flower color.', 'Available space is unrelated to the problem the image solves.', 'The merchant’s stock is not identified by the added drawing.'],
    ['The example applies the policy despite normal hours rather than changing them.', 'The example shows how borrowing works rather than discouraging it.', 'The lock is used as intended.'],
    ['The patterns add to the revision rather than overcoming an obstacle.', 'Distinct patterns are an additional improvement, not a result of distinct colors.', 'The patterns accompany the colors rather than replacing them.'],
    ['Shared heating is unrelated to seating capacity.', 'A window count does not measure seating.', 'The purpose of the buildings is not a capacity comparison.'],
    ['Low attendance and limited discussion are evidence of diminished interest.', 'The passage does not say everyone agreed.', 'The evidence concerns the degree of interest, not its formality.'],
  ],
};

export function addDailyChoiceReasons(item) {
  if (!item.choices || item.choiceReasons) return item;
  const index = item.id.lastIndexOf('-');
  const group = groups[item.id.slice(0, index)];
  if (!group) return item;
  const n = Number(item.id.slice(index + 1));
  const reasons = Array.isArray(group) ? group[n - 1] : group[n];
  if (!reasons) return item;
  item.choiceReasons = [...reasons];
  item.choiceReasons.splice(item.answer, 0, item.explanation);
  return item;
}
