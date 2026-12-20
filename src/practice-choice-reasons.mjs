// Wrong-choice reasons follow the displayed order with the correct index skipped.
const notes = `
march-math-inference-3|No statewide sampling was done.|The population sampled was the school, not one bus route.|Students from the rest of the city were outside the sampling frame.
march-math-inference-5|People chose whether to join, so the result does not show causation for everyone.|Choosing to participate is not random assignment.|The design does not control differences in prior knowledge.
math-core-01|The left side becomes 1 instead of 21.|The left side becomes 11 instead of 21.|30 equals 5x, not x.
math-core-02|This would be a reduction of 12 dollars, not 12 percent.|This subtracts only 8 dollars instead of 9.|This adds the 9-dollar change rather than subtracting it.
math-core-04|The constant is −15 − 8, not −7.|The x terms are 6x and −2x, so they do not add to 8x.|Both the x coefficient and the constant need the minus sign distributed.
math-core-05|3 is the given input, not the intercept.|A 5-unit intercept would give −7 when x = 3.|The 12-unit change accounts for the slope term, not the full intercept.
math-core-06|One fourth corresponds to the five pencils outside the two named colors.|Two fifths counts eight pencils rather than fifteen.|Seven twentieths counts seven pencils rather than both color groups.
math-core-07|The squared term can be zero, but the extra 3 remains.|A nonnegative square added to 3 cannot produce 2.|5 is the input at the minimum, not the requested output.
math-core-08|Eight adult tickets give only $122.|Nine adult tickets give $126.|Eleven adult tickets give $134.
math-core-09|13 is the radius, which must be squared in the area formula.|26π is the circumference, not the area.|676π squares the diameter instead of the radius.
math-core-11|At x = 2 this gives 2 rather than −4.|This line falls as x increases, while the given points require a positive slope.|This uses rise and run in reverse order.
math-core-13|A factor of 0.5 models decay, not 50% growth.|Two hours must count as one period, not four.|Adding a fixed amount per hour describes linear rather than exponential growth.
math-core-14|Thirteen fares still fit the budget.|Fourteen fares exceed the passenger budget by one dollar.|Fifteen fares cost $210, above the passenger budget.
math-core-15|Opposite divided by adjacent gives tangent.|24/25 divides the adjacent leg by the hypotenuse.|25/7 is the reciprocal of sine.
math-lower-01|At 4, the left side is 32 rather than 39.|At 6, the left side is 46.|At 7, the left side is 53.
math-lower-02|56 containers would take 56/6 minutes, less than 13.|72 containers account for 12 minutes, one short.|84 containers account for 14 minutes, one too many.
math-lower-03|The multiplier 4 also applies to the constant 3.|The constant is a product, 4 × 3, rather than a sum or coefficient.|The variable terms add to 7a and the constant is 12.
math-lower-05|At x = −6, −3x is positive.|This treats the product of two negative numbers as negative.|The magnitude of the slope contribution is 18 before adding 4.
math-lower-06|This subtracts the 15% change.|The increase is 24, not 15 dollars.|This adds 30 dollars, which is more than 15% of 160.
math-lower-07|8² is 64, not 81.|18² is 324, not 81.|Halving 81 does not undo squaring.
math-lower-08|At x = 6, twice x is 12 rather than the two equations' total of 16.|At x = 7, twice x is 14.|At x = 9, twice x is 18.
math-lower-09|72 subtracts 12 instead of the covered area of 6.|80 subtracts only 4 from 84.|The visible area cannot exceed the full area of 84.
math-lower-11|This gives a rise of only 6 over the 3-unit run.|This gives a rise of 12 over the 3-unit run.|9 is the rise without dividing by the run.
math-lower-13|Division uses the difference of the displayed powers, not their quotient.|13 is the sum, which would apply to multiplication.|36 is the product of the two exponents, which does not simplify this quotient.
math-lower-14|Dividing by positive 3 does not reverse the inequality.|Add 11 before dividing. The boundary is 7.|This uses the wrong boundary and reverses the comparison.
math-lower-15|A radius of 5 corresponds to a diameter of 10.|A radius of 15 corresponds to a diameter of 30.|This doubles the diameter rather than halving it.
math-lower-18|The denominator must include all 16 cards.|5/8 would correspond to ten of sixteen cards.|One sixth is not six divided by sixteen.
math-lower-19|The factor must represent the 80% that remains, not the 20% lost.|1.2 is a growth multiplier.|Subtracting a fixed 20 each year models a constant loss rather than a percentage loss.
math-lower-20|At input 7 the product is 35 and only 2 is subtracted.|This omits subtracting the constant 2.|This adds 2 rather than subtracting it.
math-lower-21|Both cross products contribute a term linear in n.|The constant is 4 × 6, not 4 + 6.|The cross terms add to 10n, and 24 is the constant.
math-lower-22|8/15 compares the two legs, leaving out the hypotenuse.|15/17 uses the opposite leg for the specified angle.|17/8 reverses adjacent and hypotenuse.
math-upper-01|Moving the constant terms across the equality gives a positive solution.|Substitute 2 into the cleared equation: the sides are 2 and 10.|Substitute 14 into the cleared equation: the sides are 38 and 34.
math-upper-02|In eight minutes the net flow fills only 8/30 of the tank.|In sixteen minutes the net flow fills only 16/30 of the tank.|The net flow completes one tank after 30 minutes, before 32.
math-upper-03|The other numerator factor contributes an exponent of 3/2 before division.|7/2 is the combined numerator exponent before division.|Division removes 1/2 from 7/2 rather than adding it.
math-upper-05|At 4/3 the difference f(x) − g(x) is −6.|At 3 the difference is −1.|At 11/3 the difference is 1.
hard-math-01|12 gives (7/20)x = 4.2 instead of 7.|16 gives (7/20)x = 5.6 instead of 7.|28 gives (7/20)x = 9.8 instead of 7.
hard-math-03|0.15 kg is the mass of a single block.|Twelve blocks of 0.15 kg total 1.8 kg, not 1.44 kg.|This is ten times the mass after converting grams to kilograms.
hard-math-04|The smaller area and 84 must be in ratio 4:21, so 14 is too small.|24 would make the smaller share of the full triangle 24/(24+84), not 4/25.|56 is much larger than four twenty-fifths of the full region.
hard-math-05|The denominator exponent of 5/2 is subtracted from 6, producing 7/2.|The denominator coefficient 2 must divide the 8.|Coefficients are divided, not subtracted.
precision-distractor-1|This stays within the three reports and the one observed week, so it does not exceed the stated scope.
precision-distractor-2|This describes a relationship without claiming that one factor caused the other.
precision-distractor-3|The five-liter difference directly compares the two capacities, which is the requested goal.
precision-distractor-4|The observation describes visible appearance only. Interior damage was not yet examined.
reading-lesson-central-01|The store changed opening days; the market stayed nearby.|The new day attracted, rather than lost, shoppers.|The change concerns which day the store opens early.
reading-lesson-central-02|The artist reuses the sand instead of selling it.|Photographs are how the artist preserves the designs.|The originals are swept away after photographing.
reading-lesson-central-03|Preferences change with weather rather than always favoring cover.|The passage compares rack use rather than reporting removal.|The weather affects rack choice, not when most people ride.
reading-lesson-central-04|The benches were relocated, not all removed.|The route was extended; destroying ramps would contradict the accessibility change.|Relocated benches were placed where they would not narrow paths.
reading-lesson-central-05|The low-temperature glaze has the temperature advantage, not the scratch advantage.|The glazes have different strengths.|The differences explain continued use of both.
reading-lesson-central-06|Print remained available for students who needed it.|Overall borrowing increased.|Print remained part of the collection.
reading-lesson-central-07|The new counts leave the main entrance busiest.|The counters measured paths rather than forcing people to change routes.|The added counts do not show side paths exceeded all entrances combined.
reading-lesson-inferences-01|The effect of the signs was not isolated from traffic or other changes.|Visitor numbers were not measured.|The evidence concerns sales of the featured plants, not the entire stock.
reading-lesson-inferences-02|Aggregate damage cannot establish every borrower's behavior.|The volume of loans also changed, so the asserted causal link is unsupported.|The information gives totals, not a fixed damage threshold.
reading-lesson-inferences-03|The report covers course participants rather than all city riders.|It did not survey nonparticipants' preferences.|The survey did not measure a change in riding frequency caused by the course.
reading-lesson-inferences-04|The comparison does not isolate fees as the reason.|One comparison cannot rule out success for every morning class.|Advertising could contribute because it differed between groups.
reading-lesson-inferences-05|Equal totals do not imply the same count of fruit.|Revenue depends on prices or how the fruit is sold, which is unstated.|Nothing specifies whether fruit was sold individually.
reading-lesson-inferences-06|The observation period also changed.|Hours increased, but the excerpt does not establish a lower hourly rate.|The added and earlier hours were not separately compared for usefulness.
reading-lesson-inferences-07|A group result does not establish a benefit for every individual.|Participants selected maps, which leaves prior familiarity uncontrolled.|Starting location was held constant.
reading-lesson-words-01|Several choices of time describe flexibility, not a short duration.|The passage is about scheduling availability, not official procedure.|Offering specified alternatives is not random assignment.
reading-lesson-words-02|Concealing the marks would make them harder to see.|The details did not move.|Making existing details visible does not substitute other details.
reading-lesson-words-03|The text describes protecting the surface, not praising it.|Filling cracks changes the risk of damage, not its estimated size.|The action preserves material rather than listing it.
reading-lesson-words-04|A short notice does not imply conflicting statements.|Leaving out minor details makes the notice less than exhaustive.|The clue is brevity, not the scale of the goal.
reading-lesson-words-05|The one-use rule is a restriction.|Optional use says nothing about how many uses the pass permits.|Transferability concerns who may use it, rather than how often.
reading-lesson-words-06|The reports agree on some details and disagree on layout.|Disagreement about details does not make them unnecessary.|The contrast establishes disagreement rather than measurement precision.
reading-lesson-words-07|The useful parts were intentionally retained.|The changes improved specific parts, rather than hiding them.|A targeted change is more than simply making an identical copy.
reading-lesson-purpose-01|The final detail explains differing use of the ferry without reporting a second road closure.|Pedestrian access is part of the explanation, not something the sentence proposes eliminating.|The text distinguishes kinds of use rather than defining vehicle.
reading-lesson-purpose-02|Freezing conditions were outside the test.|The experiment did not measure a strengthening effect under freezing.|The sentence names potential conditions without reporting a completed second study.
reading-lesson-purpose-03|The demonstration concerns how a process works, not brochure costs.|It illustrates another way of explaining a process without proving brochures cannot work.|It belongs to the same process explanation rather than a separate exhibition.
reading-lesson-purpose-04|A discrepancy does not show that the letter was never sent.|The photograph supplies conflicting evidence about the workshop rather than an inventory.|The result is what the photograph shows, not how it was printed.
reading-lesson-purpose-05|The passage describes the result of revision, not a rejection.|Every finding remained in the revised article.|The example demonstrates that background could be shortened successfully.
reading-lesson-purpose-06|The last sentence introduces another explanation; it does not verify staff-wide behavior.|Fewer shifts could lower consumption rather than raise it.|The sentence cites a competing operational change, not missing records.
reading-lesson-purpose-07|The sentence explains difficulty rather than recommending construction.|It focuses on where the climb occurs, not identical endpoints.|It gives what distance measurements leave out rather than describing measurement procedures.
reading-lesson-connections-01|Both want comfortable seating at noon.|One of the proposed solutions is a roof.|They discuss approaches to the same park.
reading-lesson-connections-02|One author specifically values the map's coverage.|Neither author accuses the other of skipping the visit.|Each identifies a benefit of keeping the map.
reading-lesson-connections-03|Text 2 offers another explanation without disputing the longer hours.|The texts emphasize different possible causes.|Text 1 does not rule out school use.
reading-lesson-connections-04|The visitor acknowledges that the labels help identify parts.|The visitor says identification is different from explaining operation.|Both texts describe labels already present on the model.
reading-lesson-connections-05|The disagreement turns on where recharging is practical.|Different devices motivate different preferences.|Remote devices are the reason Text 2 discusses battery priorities.
reading-lesson-connections-06|Missing entries do not show the listed letters are inaccurate.|Evening meetings are precisely what the additional notices suggest.|The notices add a source that Text 1 does not consider.
reading-lesson-connections-07|Text 2 acknowledges the benefits of fixed trials for comparison.|Text 2 favors realism for a different research purpose.|Text 1 advocates a standard comparison rather than saying realism is impossible.
reading-lesson-synthesis-01|Shared food service is irrelevant to seating capacity.|East Hall's count alone gives no comparison.|North Hall's count alone gives no comparison.
reading-lesson-synthesis-02|The shore location does not identify which route is shorter.|One distance alone does not establish the comparison.|One distance and a route description omit the shorter route's length.
reading-lesson-synthesis-03|Color retention is an outcome, not a shared control.|Different performance is the result being compared.|One observed example of fading does not identify what was held constant.
reading-lesson-synthesis-04|A similarity does not identify advantages that differ.|This gives details about the metal lid alone.|This gives details about the plastic lid alone.
reading-lesson-synthesis-05|The paper choice does not compare dates.|One date alone cannot establish the interval.|The month alone does not establish either order or difference in days.
reading-lesson-synthesis-06|Identical starting temperatures give no comparison of increases.|The elapsed time is not the requested change in degrees.|The shaded result alone omits the other increase.
reading-lesson-synthesis-07|This emphasizes an infeasible plan's service rather than the eligible plan.|The shared stops do not identify which plan fits the budget.|A cost difference is given without establishing what the feasible plan delivers.
reading-lesson-transitions-01|The installation adds a feature rather than contradicting the first change.|No earlier time is identified.|The installation does not replace the other change.
reading-lesson-transitions-02|The final action differs from the plan rather than matching it.|The final action is a reversal, not an instance of the plan.|The initial plan does not cause the opposite action.
reading-lesson-transitions-03|The conversion addresses the difference instead of presenting the reverse comparison.|The conversion directly follows from the unit mismatch and is not incidental.|There is no obstacle the later action succeeds despite.
reading-lesson-transitions-04|The particular example is not a summary of the whole trial.|It illustrates the first sentence rather than contradicting it.|No earlier sequence is needed to introduce the example.
reading-lesson-transitions-05|The benefit and drawback point in opposite directions.|The benefit does not itself establish the drawback as a result.|The drawback does not illustrate the benefit.
reading-lesson-transitions-06|Paper forms serve a purpose rather than marking an earlier time.|The later action implements the goal rather than opposing it.|The concrete means of achieving the goal is not a side remark.
reading-lesson-transitions-07|The scale bar adds information rather than overcoming an obstacle.|It does not replace the preceding feature.|It is an additional current feature, not an older one.
reading-lesson-form-01|Simple present sit is plural here, while stack is singular.|The auxiliary are does not agree with stack.|The plural auxiliary have does not agree with stack.
reading-lesson-form-02|A participle would break the series of simple-past verbs.|An infinitive would break the parallel series.|Present tense does not match wrapped and recorded.
reading-lesson-form-03|The owls would be the walkers under that construction.|The bridge cannot do the walking.|The notes cannot do the walking.
reading-lesson-form-04|This projects the cutting into the future.|Future perfect refers to a future reference point.|Present progressive does not place the cutting before a completed past event.
reading-lesson-form-05|With a singular nearest subject, the simple present needs shows.|Have does not agree with diagram.|Were does not agree with diagram.
reading-lesson-form-06|The other goals use an infinitive, not a gerund.|Published changes the grammatical form of the list.|A finite present-tense verb does not match the other infinitives.
reading-lesson-form-07|A shadow cannot review photographs.|Directions cannot perform the review.|The photographs are reviewed rather than doing the reviewing.
mock-b-reading-core-01|A sealed copy would be closed off instead of available to share.|The clue is that fewer copies are needed, not that delivery took longer.|Sharing a copy gives no evidence about how easily it breaks.
mock-b-reading-core-02|Omitting minor details saves space and need not create uncertainty.|The passage describes reading time, not expense.|A short label can still be current.
mock-b-reading-core-03|The revisions keep the log useful and give no indication that it is hidden.|Responding to changes is different from predicting them.|Repeated revisions mean the log need not stay identical.
mock-b-reading-core-19|The plural sit does not agree with singular set.|The auxiliary are is plural and cannot agree with set.|The auxiliary have is plural and cannot agree with set.
mock-b-reading-core-25|The same testers are a shared condition, not a comparison of preparation times.|The duration of use does not say how long preparation took.|This gives only one preparation time and an unrelated duration.
mock-b-reading-lower-22|Closure dates supplement the hours rather than contradicting them.|The list is expanded without reference to an earlier time.|Closure dates are added to the hours rather than replacing them.
lesson-boundaries-1|A comma alone splices the two clauses.|The independent clauses run together without a boundary.|The comma after and separates the conjunction from its clause.
lesson-boundaries-2|The items after the blank are a list, not an independent clause.|A period would leave a fragment.|And does not introduce this list after the complete clause.
lesson-boundaries-3|The nonessential clause needs a closing comma.|The aside must close before the main clause resumes, rather than ending an independent clause.|The blank closes the aside; it does not introduce a list or example.
lesson-boundaries-4|A comma by itself cannot join both complete clauses.|The comma belongs before but, not after it.|The second comma unnecessarily separates but from its clause.
lesson-boundaries-5|The commas around however leave the two clauses spliced.|The boundary is missing before the transition.|The semicolon belongs before however, not after it.
lesson-evidence-1|This gives group sizes but no return outcomes.|The sender is a setup detail rather than a comparison.|Some returns in each condition do not establish which condition did better.
lesson-evidence-2|Comparable sunlight is a control, not the result.|Weather and duration do not measure retention.|Both exceeding half does not determine which retained more.
lesson-evidence-3|Using a timed drill does not say which group improved more.|The returning players' gain alone omits the other group's gain.|The warm-up choice does not report an outcome.
lesson-evidence-4|The shared location helps comparability but gives no count difference.|Equal observation periods do not establish a change in yielding.|The first count alone cannot establish a difference between periods.
lesson-evidence-5|Using the same clay clarifies the setup rather than the result.|Equal group sizes do not show which group cracked less.|Cracks in one group do not compare that group with the other.
lesson-statisticalClaims-1|Recruitment from one team does not support a universal claim.|Random assignment within one team differs from sampling all athletes.|Assignment is the feature that supports a causal comparison.
lesson-statisticalClaims-2|Commuting choices were observed rather than assigned.|Limiting the claim to a company does not turn the comparison into a causal study.|The directory is the sampling frame, not all companies.
lesson-statisticalClaims-3|A unit applies to both sets without explaining who elected tutoring.|Sheet color does not provide a reason for a difference in performance.|Averaging changes reporting; it does not identify a prior difference between groups.
lesson-statisticalClaims-4|Regional random sampling is not the feature establishing cause here.|Measurement units do not balance differences between groups.|Providing fertilizer to both groups does not ensure comparable groups without random assignment.
lesson-statisticalClaims-5|Representative samples can estimate a population proportion.|The issue is volunteer selection rather than whether an experiment is possible.|A majority among volunteers does not remove selection bias.
read-core-01|A shared location makes a fairer comparison but does not identify which tray collected more droplets.|Placement gives no information about the number of droplets.|Clear weather describes conditions rather than which tray caught more droplets.
read-core-02|The change concerned perceptions of neighbor donations, not requests for more commercial seeds.|The library changed labels rather than replacing commercial stock.|The labels were introduced after the initial pattern of few returns.
read-core-03|The passage explicitly keeps the instruments the same.|The request for softer percussion does not establish a preference for the old room.|The request concerns sound balance rather than physical capacity.
read-core-04|Photos were used to identify fixtures, not compare street brightness.|Only some repairs required fewer trips; wholesale replacement is not reported.|The photos helped crews prepare and reduced trips for some repairs.
read-core-05|The initial central count alone does not show changes or compare routes.|The extra transit day is a possible explanation, not a measured damage difference.|A single final coastal count leaves out its starting count and the other routes.
read-core-06|The two thicknesses are deliberate conditions for a prediction, not errors to eliminate.|The trial invites revision in response to evidence rather than recall of the usual demonstration.|Students examine observations to test an expectation, not judge finished work solely by appearance.
read-core-07|The museum kept object dates on the walls.|The longer notes became optional reading.|Written explanations stayed available both on the wall and in the booklet.
read-core-08|Most of the map was preserved rather than overhauled.|The proposed changes address navigation rather than a ceremony.|A trial before further changes does not make the revision irreversible.
read-core-09|A single weak joint cannot prove a claim about all repaired chairs.|Paint is not part of the test.|The demonstration uses a load rather than comparing repair costs.
read-core-10|The discovery makes the explanation less defensible rather than harder to translate.|The text does not discuss getting attention for the explanation.|The claim is already known; the result challenges it.
read-core-11|The coordinator preserves choice where it works.|Neither author says interests must be the same.|The coordinator adds structure for unpopular jobs rather than rejecting choice outright.
read-core-12|The parking-lot directions are retained without a claim that they are inaccurate.|The train directions were added rather than removed.|The change explicitly addresses the problem of planning without a car.
read-core-13|One item per shelf creates open space instead of crowding.|The description is about visual density, not duration.|The text does not describe ease of moving displays.
read-core-14|The librarian proposes a shorter guide than the full archive.|Both authors support preserving more than one version.|The archive can record variation rather than treating it as impossible to catalog.
read-core-15|Commas around however do not separate the independent clauses.|There is no proper boundary before however.|The separator belongs before however, with a comma following it.
read-core-16|The singular series needs shows.|The auxiliary have does not agree with series.|Were is plural and changes the time from the present.
read-core-17|The list identifies the lessons already mentioned. Inserting and between commas breaks that link.|The list is not a complete clause after a semicolon.|A period would leave a list fragment.
read-core-18|Designs is present tense, unlike organized.|Has designed does not match the simple-past series already underway.|Will design places a completed past activity in the future.
read-core-19|The aside beginning with which needs a closing comma.|The text up to the blank is not a complete clause that can end with a semicolon.|The sentence needs to close the aside, not introduce an elaboration.
read-core-20|This compares baskets with the act of weaving rather than a second set of baskets.|Which does not supply a parallel noun for the second set.|That is woven is singular while the comparison is between plural sets of baskets.
read-core-21|The second result opposes the first expectation.|The result is contrary to the expectation rather than an instance of it.|The team's expectation does not cause the opposite result.
read-core-22|A plot summary does not compare the illustrations.|A shared route is a similarity rather than the requested change in medium.|This names an illustrator but leaves out the first edition's photographs.
read-core-23|The comparison is enabled by the setup rather than succeeding despite it.|The second sentence is a result rather than a contrast.|The consequence of matching sensors is not an example of placing them.
read-core-24|Later display does not explain the bell's original purpose.|The date the bell remained in place is not how it was used.|Moving the ferry service does not identify the signal used in fog.
read-core-25|The result follows from setting aside the room rather than occurring despite it.|The sentence explains a benefit rather than presenting a contrast.|The room is set aside before the consequence described.
read-core-26|The first count's start date does not establish compatible records.|Different counting days say nothing about the shared data format.|A single volunteer group's uploading practice does not compare the two formats.
read-core-27|The final sentence clarifies the first rather than reversing it.|It paraphrases the same idea instead of introducing a separate case.|The relationship is explanation rather than sequence.
read-lower-01|The supply helps repair garments and does not involve selling damaged ones.|Visitors are among the people who may use the tray.|The take-and-leave arrangement avoids a required purchase.
read-lower-02|Matching wording is a control rather than a measure of success.|The trial size does not show which sign worked better.|Arrows describe the design, not the number reaching the destination.
read-lower-03|The labels help people locate a known size rather than try more sizes.|Putting labels on lids affects visibility, not handling difficulty.|The labels do not change bin capacity.
read-lower-04|The lessons add skills instead of replacing rides.|The lessons teach repair rather than advertise sales.|The progression starts with the simpler tasks.
read-lower-05|The same variety keeps a factor constant without reporting growth.|Watering is controlled and does not identify the more favorable outcome.|Duration does not compare the covered and uncovered beds.
read-lower-06|Attendance stayed about the same.|The revised location changes where the line forms, not whether people can queue.|The arrangement made entry easier rather than narrowing access.
read-lower-07|The change is about self-directed visits rather than removing previously visited exhibits.|Families gained control of the order, rather than receiving a required one.|The account does not report demand for longer evening tours.
read-lower-08|The observed resistance to cracking contradicts fragility.|Color is unrelated to how long the object lasts.|The result shows durability, not an appearance of bendability.
read-lower-09|Entering information repeatedly is the inefficiency, not a tested benefit.|The redesign changes entry steps rather than the number of addresses collected.|The workflow describes effort, not invoice length.
read-lower-10|A shift of a few inches is small rather than drastic.|The description tells how extensive the change was, not whether it was required.|Its scale does not establish its permanence.
read-lower-11|The employee adds a practical constraint without opposing the start time outright.|The comment concerns coordination rather than canceling games.|The issue is the crew's schedule, not a proposed evening mowing time.
read-lower-12|The example shows a useful reminder card rather than its cancelation.|The map is a location aid, not a supply purchase.|It illustrates where to go rather than comparing transportation and postage.
read-lower-13|Moving the vote later does not hold it again.|The change is when the vote happens, not when it is publicized.|No previous decision was overturned.
read-lower-14|Both gardeners discuss how to harvest outdoor berries.|Both weigh quality, but they balance ripening and rain differently.|Avoiding damage can mean harvesting before a storm.
read-lower-15|A single comma cannot join the two independent clauses.|The clauses would have no separator.|The comma after and improperly separates the conjunction from its clause.
read-lower-16|Plural list does not agree with each.|The plural auxiliary are does not agree with each.|The plural auxiliary have does not agree with each.
read-lower-17|The comma belongs before but.|A comma alone creates a splice.|A comma should not separate and from its clause.
read-lower-18|Present tense breaks the parallel with mapped.|Present perfect changes the form from the simple past.|Future tense does not fit the completed series.
read-lower-19|The panel is the feature itself. Adding and between commas fails to introduce that explanation.|A semicolon would require a complete clause on each side.|A period would make the phrase a fragment.
read-lower-20|It is singular, while seedlings is plural.|That does not provide the needed plural stand-in.|Which does not make the second term of the comparison parallel.
read-lower-21|The ability to attend is a result rather than a contrast.|The sentences describe cause and effect, rather than similar independent events.|Attendance is a consequence of changing days, not another example of a change.
read-lower-22|Payment methods do not compare when the stores open.|Opening daily and selling pastries do not state both weekday hours.|The question asks about differences between locations on weekdays, not one location across the week.
read-lower-23|A wider entrance substitutes for the narrow gate rather than mirroring it.|The change is an alternative, not an earlier event.|The wider entrance is not a specific example of the narrow gate.
read-lower-24|Original shades do not compare weights.|The production dates do not compare metal and ceramic.|The base count omits the contrast in weights.
read-lower-25|The preparations enabled the outcome and do not conflict with it.|The outcome is the consequence rather than a particular preparation.|There is no parallel case to compare.
read-lower-26|Shared organizers do not quantify the attendance change.|Maximum venue capacity is different from actual attendance.|The first location alone cannot show the increase in attendance.
read-lower-27|The last sentence illustrates rather than draws a conclusion from the first.|The poster examples do not overcome a problem in the first sentence.|The examples show the same general work rather than a contrast.
read-diagnostic-01|Only the outdoor option was free; covered parking remained a separate option.|Shelter still mattered to some commuters.|The new option used the outdoor racks rather than removing them.
read-diagnostic-02|The summary could change when remaining data arrived.|The clue concerns timing rather than restricted access.|Some data were still missing, so the summary was not comprehensive.
read-diagnostic-03|Equal gains would contradict the claim of a stronger effect at night.|Boarding counts do not measure correct readings.|Color preferences are independent of the measured reading accuracy.
read-diagnostic-04|The earlier closure illustrates inconvenience rather than diagnosing the bridge.|It is an earlier event, not a report of the current repair duration.|A required detour does not show that pedestrians preferred it.
read-diagnostic-05|A comma alone splices two complete clauses.|A boundary is required before the next independent clause.|The comma belongs before the conjunction instead of after it.
read-diagnostic-06|Outline is singular and takes remains.|The auxiliary have disagrees with outline.|The plural auxiliary are does not agree with the head noun.
read-diagnostic-07|The app and the hours changed together, so neither effect was isolated.|The records lack the required purchase breakdown.|The comparison cannot rule out an effect from extended hours.
read-diagnostic-08|The second author adds a reason printed copies are helpful.|Printed maps address dead batteries rather than causing them.|The second author gives a case where printed maps stay useful.
read-diagnostic-09|Keeping the old gauge conflicts with the expectation of replacement.|The final sentence adds a contrasting choice rather than moving back in time.|Replacing the gauge does not by itself explain retaining it.
read-diagnostic-10|A difference in lanes does not compare dates.|Oak Bridge's year alone leaves out Elm Bridge's.|A shared use does not compare opening years.
read-diagnostic-11|The opening purpose phrase is not an independent clause.|The opening phrase does not form a complete clause before a colon.|A period would leave a fragment.
read-diagnostic-12|This gives returning students the larger gain, reversing the requested result.|A final comparison does not show which group improved more.|Sharing a room says nothing about the difference in gains.
read-transfer-01|Equal reductions would not support a larger reduction in cloudy samples.|Starting values alone do not show how much was removed.|Container size is a design detail rather than a measured sediment decrease.
read-transfer-02|There is no comparison that changes reservations while keeping timing fixed.|The increase does not establish a doubling at every event.|The observations do not track repeat attendance per visitor.
read-transfer-03|The initial because-clause is dependent.|The clause before a colon would need to stand alone here.|A period turns the initial dependent clause into a fragment.
read-transfer-04|Texture is singular and takes feels.|Are agrees with tiles rather than the head noun texture.|The plural auxiliary have does not agree with texture.
read-transfer-05|Conditions improved in the center but the issue persisted elsewhere.|The outside problem does not illustrate the center's improvement.|The first improvement does not cause the other problem.
read-transfer-06|This reports a difference in runtime rather than a shared feature.|This reports a difference in weight.|Both figures describe only Pump B.
lab-diagnose-evidence-1|After scores alone cannot establish how much each group gained.|Equal ten-point gains would not show a first-time advantage.|Listening duration is not the accuracy outcome.
lab-diagnose-evidence-2|Uncovered planters alone do not measure the fabric's effect.|The gains are 5 points for small and 10 for large, the reverse of the claim.|Comparing covered planters omits their starting losses without fabric.
lab-diagnose-inferences-1|Later hours are another unisolated factor.|The design cannot rule out an effect of the hours.|Visitor counts do not identify anyone attending at both branches.
lab-diagnose-inferences-2|A clay signature does not establish production dates.|The evidence identifies a source, not differing preparation methods.|Workshops in three towns are examples rather than an exhaustive customer list.
lab-diagnose-statisticalclaims-1|Festival-day sales can be counted; the issue is how to interpret them.|Comparable designs do not require identical sales outcomes.|The placement was tied to a festival rather than randomized.
lab-diagnose-central-3|The passage describes learning and repeat visits, not a measured profit change.|Fewer repeat visits do not show clocks usually broke.|Teaching basic maintenance does not mean the shop abandoned repairs.
lab-diagnose-words-3|The shift is observed rather than put off.|Observing a change does not undo it.|The shift is present in the work, not made up by the observer.
lab-diagnose-purpose-3|The sentence identifies a storage constraint, not a price.|There is no comparison between battery types in that sentence.|Running out of storage capacity by noon does not establish winter performance.
lab-diagnose-connections-3|The result identifies conditions favoring sun.|A seasonal qualification is not a rejection of shade in all cases.|The explanation concerns warmth, not installation costs.
lab-diagnose-synthesis-3|Common resistance does not distinguish their advantages.|Weight for one valve omits the comparison and opening time.|Facts about K alone omit M's advantage.
lab-diagnose-transitions-3|A favorable description does not cause the closing.|Continuing to close the path is not an example of favorable conditions.|The outcome contrasts with the description.
lab-diagnose-boundaries-3|A comma alone cannot separate the independent clauses.|The independent clauses need a boundary.|A causal relationship is not supported by the two clauses as written.
lab-diagnose-form-3|The head noun series is singular.|The plural auxiliary have agrees with the intervening plural noun, not series.|The plural auxiliary are does not agree with series.
lab-transfer-evidence-1|This varies lamp brightness rather than isolating humidity.|The conditions vary in several ways without measuring their separate effects.|Position is reported rather than controlled, and no fading comparison is given.
lab-transfer-evidence-2|A recent photograph shows later use rather than the original purpose.|Hinge repairs do not identify why the gate was built.|The map establishes location without giving the original intention.
lab-transfer-evidence-4|Morning temperatures do not compare afternoon decreases.|Identical decreases would contradict the proposed difference.|The highest final temperature does not determine which material cooled more.
lab-transfer-inferences-1|The field temperature was not measured.|No rain event was established by the field record.|The tests examine one possible influence without excluding all others.
lab-transfer-inferences-2|Records of use do not identify the designers.|One reported use is not proof of exclusive purpose.|The record does not establish who used it first.
lab-transfer-inferences-4|Combined counts can include users who never wrote posts.|The combined total does not separate the groups' contributions.|Nothing identifies which individual authors opened any thread.
lab-transfer-central-3|The log classifies missing observations rather than preventing them.|The text does not attribute cloud cover to volunteers.|Equipment outages remained a separate recorded category.
lab-transfer-words-3|The writer changes the account rather than reciting it.|Repeating the account would leave it unchanged despite the new source.|The source challenged the existing account rather than simply confirming it.
lab-transfer-purpose-3|The trip illustrates why obtaining information was difficult, not a timetable.|The point is access to price information, not a measured increase.|The need for a trip says nothing about whether prices were fair.
lab-transfer-connections-3|The replica example undercuts a universal dating rule.|The passage addresses the method rather than the identity of a collector.|The nails are discussed as dating evidence, not as a unit of measurement.
lab-transfer-synthesis-3|The sequence of openings does not quantify lengths.|Terrain describes only the east trail.|Different environments do not establish the length difference.
lab-transfer-transitions-3|Long survival contrasts with repeated replacement.|Replacement of the case is not offered as the cause of gear survival.|The second idea contrasts with the first instead of restating it.
lab-transfer-transitions-4|The example illustrates the shelving issue rather than occurring despite it.|The later case demonstrates the same difficulty, not an opposing result.|The later sentence gives a particular case of the general problem.
lab-transfer-boundaries-3|The introductory phrase is not an independent clause.|A colon cannot follow that incomplete opening phrase in this construction.|A comma is needed to mark where the introductory phrase ends.
lab-transfer-boundaries-4|The remaining coordinating conjunction is not correctly paired with a semicolon here.|The next clause contrasts with the first rather than explaining it.|The coordinating conjunction needs a comma before it to mark the independent-clause boundary.
lab-transfer-form-3|The singular pronoun one takes is.|Were is plural here and changes the time reference.|The plural auxiliary have disagrees with one.
lab-transfer-statisticalclaims-1|A local volunteer group does not establish a benefit for every learner.|Volunteering limits generalization, while random assignment within the group supports comparison.|The sample came from a particular club rather than a random draw of all learners.
accuracy-routine-reading-01|A comma by itself splices the independent clauses.|Without punctuation the independent clauses run together.|The extra comma incorrectly splits the conjunction from its clause.
accuracy-routine-reading-02|The booking follows from the lack of space rather than happening despite it.|The relationship is a response to a problem rather than parallel events.|The booking is an action taken as a result, not an example of the space problem.
accuracy-routine-reading-03|The passage reports an additional map format, not closing an entrance.|Providing both formats does not establish a unanimous preference.|The paper option stayed available.
accuracy-routine-reading-04|The visits fill gaps in the observations rather than create gaps.|Collecting new observations addresses the gaps rather than setting them aside.|The researchers gathered actual values instead of forecasting them.
accuracy-usual-reading-01|Commas around however leave the independent clauses spliced.|There is no valid separator before however.|The conjunctive adverb needs a comma after it.
accuracy-usual-reading-02|The statement contrasts performance on a second measure rather than illustrating the first measure.|The pattern differs between measures.|The first result does not cause the contrast on the second measure.
accuracy-usual-reading-03|The passage explains why there is demand for both types.|A longer charge is useful, not a longer period spent charging.|The two models have trade-offs; there is no reported weight change after testing.
accuracy-usual-reading-04|Agreement supports the original statement rather than challenging it.|Confirming a result does not make it occur later.|The supporting observation already exists and is not invented.
accuracy-flagged-reading-01|The although clause is dependent and cannot stand before a semicolon.|The dependent opening cannot introduce the rest with a colon.|A period leaves the although clause incomplete.
accuracy-flagged-reading-02|The additional advantage does not replace the first.|The sentence is not about a period ending at a past event.|The second benefit is consistent with the first, not contrary to it.
accuracy-flagged-reading-03|Advance sales continued.|The new option is not restricted to longtime visitors.|The passage reports where tickets could be bought rather than a higher price.
accuracy-flagged-reading-04|More times make access easier, not narrower.|The action changes availability rather than measuring it.|The addition helps people participate rather than preventing them.
accuracy-round2-usual-reading-01|Rest is plural here, while bundle is singular.|The auxiliary are does not agree with bundle.|The auxiliary have does not agree with bundle.
accuracy-round2-usual-reading-02|A shared battery provides no comparative advantage.|Weight for Gauge A alone leaves out Gauge B.|Gauge A's speed alone does not present a trade-off.
accuracy-round2-usual-reading-03|The later trial does not state the window condition.|The omitted condition says nothing about identical cooling rates.|The trial cannot isolate what happens when windows are closed.
accuracy-round2-usual-reading-04|Lighting is a reason for the schedule rather than the result of inspecting.|It does not provide a construction date.|The sentence explains scheduling, not materials.
accuracy-round2-flagged-reading-01|The head noun schedule is singular, so hang does not agree.|Are does not agree with singular schedule.|Have does not agree with singular schedule.
accuracy-round2-flagged-reading-02|A shared set of particles does not show a trade-off.|One filter's weight alone does not identify the other advantage.|One filter's rate alone leaves out the competing weight advantage.
accuracy-round2-flagged-reading-03|The timing of the new study was left unspecified.|No difference in difficulty is established by the omitted time interval.|The text does not conclude that long delays make recall impossible.
accuracy-round2-flagged-reading-04|The blocked view precedes the new count and explains why it was moved.|The sentence concerns visibility rather than a boat category.|The change of site is explained without a calculation of tides.
read-module-a-01|Easy access is unrelated to how easily a recording could break.|The change makes distribution easier rather than making the recordings uniform.|Teachers can now obtain the material more easily, not with greater difficulty.
read-module-a-02|Prominence would describe how noticeable the crack was, not whether it changed.|The observed feature is its lack of change under pressure.|There is no stated time limit on the crack.
read-module-a-03|Averaging loses detail about a gust rather than forecasting it.|Averaging cannot make the actual gust stronger.|The duration of the gust is not changed by the way it is measured.
read-module-a-04|No operating-cost comparison follows from the list.|The shopkeeper illustrates the problem rather than inventing the solution.|The list describes problems that occur without cooling.
read-module-a-05|The sentence specifies a recurring location relationship instead of doubting the locations.|It gives an observation used to interpret placement, not another explanation for publicity.|The recurring fact concerns location rather than the subjects depicted.
read-module-a-08|The account compares periods of flowering without giving species counts.|The two plots flowered at different times despite equal water.|There is no reported replacement. The account compares outcomes in the existing plots.
read-module-a-09|The printed map was unnecessary, but the directions were not shown to be wrong.|The passage focuses on Lena's changing view of the map, not a disagreement about the train.|The handwritten route gives her a reason to keep it.
read-module-a-10|Using the same conditions gives a comparison setup, not its outcome.|This compares conditions for one handle rather than comparing both handles under each condition.|This compares different handles tested in different conditions rather than comparing within each condition.
read-module-a-11|Sealing and dispatch times measure shipping workflow rather than weight or customer assembly.|Neither replacement requests nor label cost measures either claimed outcome.|Ratings and sales do not measure weight or assembly time.
read-module-a-12|The gain for officials is 19 points, greater than the 9-point gain for lesser-known people.|Equal gains do not show the relative improvement in the claim.|Final counts alone do not show gains.
read-module-a-15|A comma alone splices the independent clauses.|The clauses need a boundary.|Then does not turn the commas into a proper boundary between the independent clauses.
read-module-a-16|The list is not an independent clause following a semicolon.|And does not connect a complete clause to this list.|A period would leave the list as a fragment.
read-module-a-17|The opening phrase does not form a complete clause.|A colon does not fit at the end of this incomplete introduction.|A period would leave the introduction as a fragment.
read-module-a-18|Commas around however do not separate the independent clauses.|The clause boundary is missing before however.|The semicolon before however works, but the punctuation after it should be a comma.
read-module-a-19|Show is plural here, while collection is singular.|The auxiliary have does not agree with collection.|The auxiliary are does not agree with the head noun.
read-module-a-22|The other study covers a different time window rather than illustrating the first.|The contrasting coverage is the relationship to signal.|The second study is not presented as caused by the first.
read-module-a-23|The display helps achieve the stated goal rather than succeeding despite it.|The next idea is the method, not an opposing view.|Timing alone does not convey why the display was created.
read-module-a-24|Choosing the entrance is a response to the constraints rather than an example of them.|The entrance choice follows from the conditions rather than reversing them.|The crew's decision is not a parallel case.
read-module-a-25|The River Room count alone does not compare the two capacities.|The equipment comparison omits the capacities.|Equipment in the Hill Room does not answer the seating question.
read-module-b-01|Separating things is not the purpose stated for the shields.|The shields keep the underlying parts safe rather than remove them.|Shielding is a preventive step, not a measurement.
read-module-b-02|Data can be detailed and still cover too little time.|Consistency would not make the time span long enough.|The problem is the length of the period, not the complexity of the observations.
read-module-b-03|An early estimate may be revised and is not exhaustive.|The estimate addresses the subject under study.|The clue is that it is not final rather than that an event must happen.
read-module-b-04|The case illustrates a search problem and makes no claim of historical priority.|The effect depends on directory structure rather than a claim that directories were absent.|The example explains how addresses can be difficult to find, not how often addresses appeared.
read-module-b-05|The trip takes twelve minutes; the issue is the given window, not a change in walking speed.|The arrival time is given as a constraint rather than reported as late.|Nine minutes describes the available transfer window, not the duration of the shift.
read-module-b-08|The account does not say nearly everyone rejected the digital version.|No increase in staffing is stated.|Visitors could still get a printed program at the entrance.
read-module-b-09|He evaluates the changed seating rather than proposing a new distance between sections.|The improvement concerns the entrance rather than a general change in volume.|His reaction does not depend on learning that no rehearsal occurred.
read-module-b-10|An ordering by time of day does not compare the gains under the new schedule.|A combined initial total hides both changes.|A final count alone does not measure the evening increase.
read-module-b-11|Equal gains do not support a stronger effect on one skill.|Enjoyment does not measure the second skill and lower identification contradicts the needed result.|Skill rankings within each group are not a comparison of diagram effects.
read-module-b-12|Headphone ownership does not quantify time spent near either object type.|The entrance average does not compare both object types before and after.|The number of objects added does not measure time spent.
read-module-b-15|A comma alone creates a splice.|The two independent clauses would have no separator.|The comma after and wrongly separates the conjunction from its clause.
read-module-b-16|The list is a phrase rather than an independent clause.|And does not introduce the list after the complete setup.|A period leaves the list as a fragment.
read-module-b-17|Once introduces a dependent clause that cannot precede a semicolon on its own.|A colon requires a complete clause before it here.|The introductory clause cannot stand alone as a sentence.
read-module-b-18|The comma after although improperly separates it from the clause it introduces.|However cannot join two independent clauses with commas alone.|A comma is needed before but, not between but and its clause.
read-module-b-19|Reduce is plural here, but series is singular.|The auxiliary have does not agree with series.|Were is plural and changes the time reference.
read-module-b-22|An unexpected result does not parallel the expectation.|The outcome reverses the expectation rather than illustrating it.|The expectation does not cause the opposite result.
read-module-b-23|The second response adds to the first rather than contradicting it.|Both actions address the request; the first is not said to cause the second.|The second step is relevant and compatible with the first.
read-module-b-24|The scale issue explains the conversion rather than making it surprising.|Conversion is a response to the problem rather than an example of incompatible scales.|The action follows the stated reason rather than occurring despite it.
read-module-b-25|A seating comparison does not identify which venue opened earlier.|These features only describe Cedar Hall and omit its opening date.|One opening date is insufficient to compare both venues.
`;

export const practiceReasons = new Map(notes.trim().split('\n').map(line => {
  const [id, ...reasons] = line.split('|');
  return [id, reasons];
}));
