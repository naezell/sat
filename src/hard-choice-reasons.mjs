import { practiceReasons } from './practice-choice-reasons.mjs';

// Distractor explanations are listed in displayed order with the answer omitted.
const data = `
hard-math-07|A point estimate is not the exact population value.|The interval goes below 51%.|The interval also includes percentages above 50%.
hard-math-08|−2 satisfies the squared equation but makes the right-hand side negative.|At 2 the right-hand side is 1 and the square root is not 1.|Substitution at 10 gives different values on the two sides.
hard-math-09|An intercept of −7 gives y = −13 at x = 8.|An intercept of −5 gives y = −11 at x = 8.|An intercept of 7 gives y = 1 at x = 8, not −1.
hard-math-10|Two factors of 0.90 represent four time units, not ten.|Five factors of 0.81 represent twenty time units.|Ten factors of 0.90 represent twenty time units.
hard-math-12|At x = 2 this makes g(2) = −3, whereas f(2) = 5.|At x = 2 this makes g(2) = 3, whereas f(2) = 5.|At x = 2 this makes g(2) = 13, whereas f(2) = 5.
hard-math-13|−3 is the value of a. The requested coefficient is 2a − 5.|Substituting a = −3 into 2a − 5 does not give 1.|The coefficient includes both −6 and −5, so it is negative.
hard-math-15|Eight long pipes give only 1,335 cm.|Eighteen long pipes give 1,485 cm, just below the requirement.|Twenty satisfies the bound, but nineteen also satisfies it and is smaller.
hard-math-17|b = 1 is the lower point, not the upper point.|Six is the vertical distance from the center, not b.|b = 18 would put the point 11 units above the center, instead of 6.
hard-math-18|This uses the full student population as the denominator.|The 68 bus riders are outside the conditional group.|The relevant group has 92 students, 28 of whom are in a club.
hard-math-19|This reverses the requested subtraction.|The actual difference is 3 − 2.5, not 3 − 1.5.|This adds x and y instead of subtracting them.
hard-math-20|Three is the midpoint of the two roots.|Four is just the larger root.|Twelve is the constant subtracted in the equation, not the sum of the solutions.
hard-math-21|Four still satisfies the joint bound and is larger.|At five the lower bound on y exceeds the upper bound.|Seven exceeds the upper bound of 14/3.
read-module-a-06|The survey counted recordings without establishing how often individual birds called.|The results concern detection, not a measured population increase.|Neither passage says recorders can identify and exclude repeat speakers.
read-module-a-07|Graphic consistency does not separate the two changes at issue.|Garden construction dates do not isolate either explanation.|The question is about the alternative change identified in Text 2, not nighttime bus preferences.
read-module-a-13|The description compares groups without isolating the checklist as the sole cause.|The findings report a difference in missing items rather than a complete lack of information.|A lower rate of missing items does not mean every toolbox was complete.
read-module-a-14|The two changes occurred together, so the renovation's separate contribution is unmeasured.|The survey does not describe every later attendee.|The evidence cannot determine what would have happened under a delayed renovation.
read-module-a-20|Simple future puts the growing after the past reference point.|Simple present does not express an earlier past action.|Future perfect refers to completion by a future point.
read-module-a-21|The speaker would become the subject and cannot have performed the search.|The shelves did not perform the search.|The room did not perform the search.
read-module-a-26|This introduces a difference in devices, not the shared measurement condition.|Season and frequency do not establish that the recording periods matched.|The objective alone does not specify how measurement duration was held constant.
read-module-a-27|Equal heights do not identify competing advantages.|The first barrier's reduction alone omits the second barrier's advantage.|The second reduction alone omits the competing benefits.
read-module-b-06|Text 2 tests a different feature and does not establish a universal effect of well depth.|The study does not report wells changing depth.|Fewer survivors would not imply none survived.
read-module-b-07|Text 2 accepts that diaries help identify workers.|Text 2 cautions about a limitation, not complete uselessness.|Being named in a diary does not establish payroll status.
read-module-b-13|Other changes between seasons could explain the result.|A smaller gap can occur without a fall on Friday.|A comparison of occupancy says nothing about the identities of the guests.
read-module-b-14|Repeated visits can test detectability, not prove altitude never matters.|A sighting count does not show that every windy-day identification was wrong.|Repeated visits do not guarantee equal counts at both elevations.
read-module-b-20|The passage describes earlier practice, not a future event.|Present tense does not locate the practice before the past change.|Present progressive makes the practice sound current.
read-module-b-21|The results would become the subject, but they did not make the observations.|The notebook did not do what the opening modifier describes.|The measurements did not do what the opening modifier describes.
read-module-b-26|A shared route does not identify one advantage for each cart.|This describes capacity for just one cart and a shared route.|A charging observation alone omits the powered cart's load advantage.
read-module-b-27|This is a result, not a control in the study design.|This reports another outcome instead of what was held constant.|Testing several inks does not itself control other variables.
lesson-boundaries-6|The comma alone splices two complete clauses.|The clauses have no separator.|Although would leave a dependent clause after the semicolon.
lesson-boundaries-7|The following list is not an independent clause.|A period would leave a list fragment.|The conjunction cannot directly join the complete introductory clause to this list.
lesson-evidence-6|This reverses the pattern required by the claim.|Equal intervals are a method detail, not evidence of both results.|Without the older fog result there is no direct comparison in fog.
lesson-evidence-7|A shared room supplies no evidence about the change in the two times.|Retrieval taking longer reverses the claimed improvement.|This improves the wrong measure and leaves retrieval unchanged.
lesson-statisticalClaims-6|The sample comes from one school and one grade.|Random assignment allows a causal comparison for the study.|Random sampling addresses generalization, not causation.
lesson-statisticalClaims-7|Recomputing an association does not assign exposure.|More months do not isolate the travel-time effect.|A larger observational sample still cannot isolate a causal effect.
adapt-systems-7|12 makes the constant terms inconsistent with a factor of four.|21 fails the same constant-term scale test.|35 also makes the two lines distinct rather than coincident.
adapt-nonlinearEq-3|At 16 the square equals zero, giving one root.|At 17 the square equals −1, giving no real roots.|At 20 the square equals −4, giving no real roots.
adapt-equivalent-3|Both factors have negative roots' offsets, yielding the wrong constant term.|The first factor must subtract four from x − 3, giving x − 7.|The difference of squares uses 4, the square root of 16, not 16.
read-proof-retest-01|Without before readings the decreases cannot be compared.|These numbers show a larger decrease for the low tone.|This compares two initial durations without comparing their decreases.
read-proof-retest-02|No soil temperature was measured at the farms, so the cause remains uncertain.|There are no warm-versus-cold farm results to compare.|The pattern does not establish identical delays at every farm.
read-proof-retest-03|Later pedestrian use does not establish the intended users.|Repainting cost does not identify why the ramp was designed that way.|A length comparison alone does not identify access needs or the target water level.
read-proof-retest-04|Screen brand matters less directly than whether the difference persists for equally detectable complete tokens.|Team size does not resolve whether the observed difference is a fragment-detection artifact.|Recovering other materials would not show whether the token difference persists independently of fragment detection.
read-upper-01|Pond time alone does not establish stable overall attendance.|A pre-change entrance measurement provides no comparison with later behavior.|Later attendance alone does not establish changes in where visitors spent time.
read-upper-02|The transcriptions remained the same.|Adding weight for a tag does not make every tagged entry rank equally.|The new method adds metadata without eliminating the underlying transcriptions.
read-upper-03|The recommendation depends on experience, not a proposed training requirement.|The study groups differ in experience, not whether only one received instruction.|The results differed between experience groups.
read-upper-04|This compares Type A across temperatures rather than both types at both endpoints.|A tie at the middle temperature does not establish a reversal.|A within-Type-B increase does not say which type lasts longer at either endpoint.
read-upper-05|The evidence is limited to those who registered.|The sample does not give the proportion of all kiosk visitors who registered.|Prior use among everyone who approached was not measured.
read-upper-06|Both reported changes are large, while the claim requires little storm change.|Installation cost says nothing about spillover.|Similar gains would contradict the requirement for a negligible change during storms.
read-upper-07|The notes reinterpret these sketches, not all the studio's interests.|Shared landmarks support identifying one hill in this case.|The key new interpretation concerns the viewpoints, not more precise dating.
read-upper-08|The team is trying to limit a measurement distortion, not repeat it.|Increasing the distortion would work against the procedure.|The timing helps limit a distortion rather than assign it to a source.
read-upper-09|The sentence limits a conclusion from the letters without declaring the account book superior.|The sentence does not rank apprentices.|The limitation applies to what the letters show, not to the account book’s pricing accuracy.
read-upper-10|The planner accepts the potential benefit of station-level averages.|Large stations are not excluded by the uncertainty concern.|Infrequent departures can produce uncertain estimates without making delays impossible.
read-upper-11|The issue is whether a condition will be met, not repetition.|The condition concerns a future event rather than a past one.|A decision depending on a condition is not unconcerned with it.
read-upper-12|One example cannot establish a universal claim about expression pairs.|Shopping prices illustrate equivalence, not inadequate precision.|The example prepares readers for a general rule rather than replacing one.
read-upper-13|Text 2 discusses how details affect room experience, not just cost.|The second author argues some details should be retained.|Text 2 specifically gives a reason that details can affect perceived space.
read-upper-14|The attribution is subject to revision rather than repeated unnecessarily.|More evidence could change the attribution, so it is not exhaustive.|The issue is uncertainty, not ordering by date.
read-upper-15|Commas around however alone do not separate the two complete clauses.|There is no boundary before however.|The semicolon belongs before however, followed by a comma.
read-upper-16|Future tense puts the test after the completed past reference event.|Present tense does not show an earlier past action.|Present perfect progressive ties the action to the present rather than the later past event.
read-upper-17|And does not connect the introductory clause directly to this list.|The list is not an independent clause after a semicolon.|A period would make the list a fragment.
read-upper-18|A placement cannot consider feedback.|Survey responses were considered but could not themselves consider feedback.|The doorway cannot carry out the action in the modifier.
read-upper-19|The comma should precede but, not follow it.|A comma alone splices the independent clauses.|The extra comma after and improperly separates the conjunction from its clause.
read-upper-20|The verb must agree with singular series.|The plural auxiliary are disagrees with series.|The plural auxiliary have disagrees with series.
read-upper-21|The sentence synthesizes the findings instead of opposing them.|It summarizes rather than introducing one example.|It states a combined conclusion rather than a simultaneous event.
read-upper-22|The notes give differences but do not isolate mailing as a cause.|A single survey description does not compare both surveys.|Different methods warrant care but do not prove no comparison is possible.
read-upper-23|The convenience follows from the organization, so it does not contrast with it.|The last idea is a consequence, not the reverse.|The convenience is explained by the organization rather than preceding it.
read-upper-24|The notes describe distinct sampling plans, not an identical location and instrument setup.|The useful frequency depends on what timescale the question asks about.|Daily readings do not resolve hourly variation more precisely than hourly ones.
read-upper-25|The final sentence restates the change in baseline, so there is no contrast.|The final sentence depends on the preceding account of the revision. It does not set that account aside.|The final sentence describes the same revision and introduces no later event.
read-upper-26|A shared port does not address the mismatch in time coverage.|Absence from an incomplete record does not prove a trader shipped nothing.|Different writers do not account for the limits created by different observation periods.
read-upper-27|The observations support the inference instead of contradicting it.|The last sentence combines the evidence rather than providing a parallel example.|It offers a conclusion after the evidence rather than the first step.
math-core-17|Three large cartons would hold 63 jars in all.|Five large cartons would hold 73 jars.|Six large cartons would hold 78 jars.
math-core-18|At t = 4 the amount has fallen by only 4 liters.|At t = 5 the decrease is only 8 liters.|At t = 7 the decrease from the initial reading is 16 liters.
math-core-21|−2 is extraneous because the original square root is nonnegative.|At x = 2, the squared left side does not equal x².|Substituting 8 does not satisfy the original equality.
math-core-22|288 is the area of the four sides alone.|352 counts the lateral area and only one base.|The two bases total 128 and the sides total 288, not 448.
math-upper-07|Nine is the difference between the roots, but k is their sum.|Twelve is only the larger root.|The roots are 3 and 12, which sum to 15 rather than 18.
math-upper-08|15 does not satisfy the equation at the y-intercept of 7.|18 would require a y-intercept of 6.|27 would require a y-intercept of 9.
math-upper-09|−5 is minus the radius, measured from zero instead of the center.|−4 is the center's y-coordinate.|The upper tangent is y = 1. The lower tangent subtracts the radius.
math-upper-11|This intercept does not put (2, 5) on the line with slope 2/3.|Substituting x = 2 would give 17/3 rather than 5.|With intercept 8 the output at x = 2 would exceed 8.
math-upper-12|Adding 19 makes the new sum 116 instead of 126.|Adding 26 makes the sum 123.|Adding 33 makes the sum 130.
math-upper-14|Six reinforced vials also fit, so five is not the maximum.|Seven cost 273 dollars.|Eight cost 288 dollars.
math-upper-15|9/12 plus 12/15 equals 15/20 + 16/20, not 27/20.|3/2 equals 30/20, which is one twentieth too small.|23/15 is not the sum of 3/4 and 4/5.
math-upper-17|Four maps at $8 each do not satisfy the two purchase equations.|Four maps at $11 each do not satisfy the two purchase equations.|Four maps at $12 each do not satisfy the two purchase equations.
math-upper-18|At P(7), the squared distance from the center is 9, not 6.|58 uses a squared distance of 8 instead of 9.|70 uses a squared distance of 12 instead of 9.
math-upper-20|19 would give slope (19 − 7)/5, not 4.|23 would give slope (23 − 7)/5, not 4.|31 would give slope (31 − 7)/5, not 4.
math-upper-21|−2 makes the numerator zero rather than giving a quotient of 7.|The original denominator is zero at 3.|The equation after cancellation is x + 2 = 7, not x = 7.
math-upper-22|Three does not reduce the original height by the factor of four.|Six reduces the original height by only a factor of two.|Nine does not offset the fourfold base-area increase.
mock-b-reading-upper-01|The trial qualifies the claim rather than confirming it without reservation.|The new constraint narrows the claim without eliminating it.|The trial reports the constraint openly.
mock-b-reading-upper-02|The passage concerns uncertainty between interpretations, not how long they last.|The evidence does not make the explanations identical.|The evidence is relevant but insufficient to select a single explanation.
mock-b-reading-upper-03|A temporary guide is not the final version.|The two documents have the same use rather than unrelated purposes.|The temporary guide was used while the new version was in progress.
mock-b-reading-upper-05|The incident occurred before the rollout and motivates a precaution.|It motivates keeping both versions during the change.|The incident gives no price information.
mock-b-reading-upper-07|The text distinguishes two groups instead of reporting the same effect for everyone.|No change in staffing explains the tested result.|The contrast concerns the useful examples for new users, not a documented speed gain for experienced ones.
mock-b-reading-upper-09|The digital copy was useful under different conditions.|The outage shows why retaining a second format can help.|The passage gives different situations for use rather than claiming more information in print.
mock-b-reading-upper-12|Returning users gain nine more points in this alternative, reversing the requested comparison.|Equal gains do not support an advantage for first-time users.|Number of attempts does not measure improvement in completion.
mock-b-reading-upper-14|The changes overlap in time, so training alone cannot be isolated.|The result does not establish what happened to every individual.|The study did not separately measure identical effectiveness for both materials.
mock-b-reading-upper-15|The detail after the blank needs to be attached as an explanation, not presented as a separate clause.|And cannot connect the complete clause directly to that detail.|The explanatory detail would be left as a fragment.
mock-b-reading-upper-16|A comma alone splices the two independent clauses.|The two independent clauses run together with no boundary.|The comma after the coordinating conjunction improperly splits it from its clause.
mock-b-reading-upper-17|The opening introductory phrase cannot stand before a semicolon as a complete clause.|A colon requires a complete clause before the elaboration here.|A period leaves the opening phrase as a fragment.
mock-b-reading-upper-18|The following detail cannot stand alone after a semicolon.|And does not connect the clause directly to the explanatory detail.|The explanation cannot stand alone after a period.
mock-b-reading-upper-21|Future perfect looks ahead to a future reference point.|Simple present doesn't show precedence over the completed past event.|Present progressive describes current action rather than earlier past work.
mock-b-reading-upper-24|An outcome opposite to the expectation is not parallel to it.|The result contradicts the expectation rather than illustrating it.|The expectation does not cause the opposite result.
mock-b-reading-upper-27|Using the same testers describes the design, not a trade-off.|Version B’s duration alone omits the other advantage.|Version A’s facts alone do not compare both versions.
mock-b-math-upper-1|After clearing denominators, 12 would give 96 for the eight x terms.|At x = 16 those terms total 128 instead of 112.|At x = 18 those terms total 144 instead of 112.
mock-b-math-upper-2|A value of 11 is two below the value giving the required coefficient difference.|A value of 15 makes the coefficient difference two too large.|A value of 17 does not meet the coefficient comparison.
mock-b-math-upper-4|An area of 20 would make the difference 60.|An area of 24 would make the difference 72.|An area of 26 would make the difference 78, not 66.
mock-b-math-upper-5|47 is below the average of the two given outputs.|51 is above the midpoint of the two outputs.|53 is above the midpoint of the two outputs.
mock-b-math-upper-7|31 does not give 60% of the total blend volume.|35 exceeds the 60% share of the blend volume.|37 overstates the amount of the higher-concentration solution.
mock-b-math-upper-8|At three meters per gram, 32 grams would give 96 meters.|36 grams would give 108 meters.|38 grams would give 114 meters.
mock-b-math-upper-10|This would put the top only 8.8 units above the center.|This would put the top 12.8 units above the center rather than 10.8.|This would put the top 14.8 units above the center rather than 10.8.
mock-b-math-upper-11|This subtracts too much from the given output when solving for the intercept.|This does not subtract the full product of slope and input.|The intercept must subtract three slope increments from the given output.
mock-b-math-upper-12|At k = 8, the left exponent is 18.5.|At k = 12, the left exponent is 26.5.|At k = 14, the left exponent is 30.5.
mock-b-math-upper-14|A larger whole-number quantity still fits the budget.|Twenty-eight exceeds the affordable count after the fixed charge.|Thirty would use 210 on the variable charge alone.
mock-b-math-upper-15|At this intercept the vertex of the difference is not on the x-axis.|This intercept is two above the required tangency value.|This intercept is four above the required tangency value.
mock-b-math-upper-16|The shorter leg is three scale units and the hypotenuse is five, not a one-half ratio.|The ratio 3/5 is 0.6, not 0.7.|0.8 uses the longer leg rather than the shorter one.
mock-b-math-upper-18|A multiplier of 1.18 would square to 1.3924.|A multiplier of 1.22 would square to 1.4884.|A multiplier of 1.24 would square to 1.5376.
mock-b-math-upper-19|This subtracts two too many from the visitors without passes.|This leaves two visitors that should have been subtracted as staying.|This leaves four visitors that should have been subtracted as staying.
mock-b-math-upper-20|Subtracting two increments of the actual slope does not reduce the output to 6.|This subtracts too little from g(5).|This subtracts too little from g(5).
mock-b-math-upper-22|376 does not equal the original volume multiplied by 4.5.|380 exceeds the product of the original volume and 4.5.|382 exceeds the product of the original volume and 4.5.
`;

const reasonsById = new Map(data.trim().split('\n').map(line => {
  const [id, ...reasons] = line.split('|');
  return [id, reasons];
}));

// Parallel parameterized mock questions share distractor relations and order.
const parallel = new Map([
  [4, 5], [6, 7], [8, 9], [10, 12], [11, 12], [13, 14],
  [19, 21], [20, 21], [22, 24], [23, 24], [25, 27], [26, 27],
]);

function mockReadingReasonId(id) {
  const match = id.match(/^mock-b-reading-(core|lower)-(\d+)$/);
  if (!match) return id;
  const [, tier, number] = match;
  const n = +number;
  const matchCore = n <= 3 ? n : n >= 19 && n <= 21 ? 19 : n >= 25 ? 25 : null;
  if (matchCore !== null) return `mock-b-reading-core-${String(matchCore).padStart(2, '0')}`;
  if (tier === 'lower' && n >= 22 && n <= 24) return 'mock-b-reading-lower-22';
  return `mock-b-reading-upper-${number}`;
}

function mockMathReasons(item) {
  const match = item.id.match(/^mock-b-math-(?:core|lower)-(\d+)$/);
  if (!match) return;
  const n = +match[1];
  const nums = [...item.prompt.matchAll(/-?\d+(?:\.\d+)?/g)].map(m => Number(m[0]));
  const methods = {
    1: x => `The variable term must equal the right-hand side minus 11. Substituting ${x} does not give that residual.`,
    2: x => `With this value, the linear coefficient would be ${x - nums[0]}, instead of 3.`,
    4: x => `The angle expressions sum to 4x − 4, which gives ${4 * x - 4}°, not 180°.`,
    5: x => `The output at the midpoint must be the average of the given outputs. ${x} is ${x < +item.choices[item.answer] ? 'below' : 'above'} that average.`,
    7: x => `With ${x} nine-jar boxes, the total would be the four-per-box baseline plus ${5 * x} extra jars. That is not the stated total.`,
    8: x => `At three meters per gram, ${x} grams corresponds to ${3 * x} meters, not the requested length.`,
    10: x => `The center has y-coordinate −4. This would put the top ${+(x + 4).toFixed(3)} units above the center, which is not the given radius.`,
    11: x => `The intercept must make the line's value at x = 3 match the given point. Starting at ${x} and adding three slope increments does not reach that value.`,
    12: x => `The power rule doubles the exponent in the denominator before subtraction. An exponent of ${x} does not match the resulting difference.`,
    14: x => x < +item.choices[item.answer] ? `${x} fits, but a larger whole number also stays within budget.` :
      `${x} kilometers alone cost $${7 * x}; adding the fixed fee would exceed the budget.`,
    15: x => `The constant must be the square of half the linear coefficient. Using ${x} does not make the expression a perfect square.`,
    16: x => x === .8 ? '0.8 uses the longer leg instead of the shorter leg.' :
      `The ratio is three scale units over five, which does not equal ${x}.`,
    18: x => `A ${x}% monthly increase gives a two-month multiplier of ${((1 + x / 100) ** 2).toFixed(4)}, not 1.44.`,
    19: x => `For ${x} to be in the spring-only group, adding the overlap would need to give the stated spring total. It does not.`,
    20: x => `The change from input 5 to 3 is two slope increments. Subtracting them from g(5) does not give ${x}.`,
    22: x => `The volume multiplies by eight when the length doubles. ${x} is not eight times the original volume.`,
  };
  const reason = methods[n];
  return reason && item.choices.filter((_, i) => i !== item.answer).map(choice => reason(Number(choice)));
}

export function addHardChoiceReasons(item) {
  if (!item.choices || item.choiceReasons) return item;
  const sourceId = mockReadingReasonId(item.id);
  const mockReading = sourceId.match(/^mock-b-reading-upper-(\d+)$/);
  const counterpart = mockReading && parallel.get(+mockReading[1]);
  const reasons = reasonsById.get(counterpart ? `mock-b-reading-upper-${String(counterpart).padStart(2, '0')}` : sourceId) ?? practiceReasons.get(sourceId) ?? mockMathReasons(item);
  if (reasons && !item.choiceReasons) {
    item.choiceReasons = [...reasons];
    item.choiceReasons.splice(item.answer, 0, item.explanation);
  }
  return item;
}
