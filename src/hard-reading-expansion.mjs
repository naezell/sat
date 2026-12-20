// Original open-practice items. Each distractor is paired with a reason before rotation.
const grammarPrompt = 'Which choice completes the text so that it conforms to the conventions of Standard English?';
const wordsPrompt = 'Which choice completes the text with the most logical and precise word or phrase?';
const form = [
  ['The extent to which coastal mosses retain rainwater depends on the density of their shoots. What the latest simulations of several moss species ____ less clearly is how much of that water returns to the air between storms.', [
    ['show', 'The subject of the embedded clause is the plural noun simulations. Is belongs to the outer clause.'],
    ['shows', 'Shows would agree with a singular subject, but the embedded subject is simulations.'],
    ['has shown', 'The singular auxiliary has conflicts with simulations.'],
    ['is showing', 'The singular auxiliary is conflicts with simulations and the outer clause already has its own verb.']]],
  ['In the new indexes, references to nonsurviving plays are kept separate from ____ to plays whose texts can still be read. The two groups of citations use different colors, so a reader can see at a glance which citations refer to lost plays.', [
    ['references', 'The comparison places references to one category beside references to another category.'],
    ['the texts', 'The two categories are categories of references. Texts themselves are a different kind of thing.'],
    ['those plays', 'Those plays are the works, while the sentence specifies what the indexes separate. The resulting phrase “plays to plays” is also illogical.'],
    ['that reference', 'The singular phrase would introduce one unspecified reference in a comparison of plural categories.']]],
  ['The photographer’s contract required that every negative made during the survey ____ in a labeled sleeve before shipment. The archivists could then use the sleeves to match the negatives with the list of sites.', [
    ['be placed', 'After required that, the mandated action takes the base form in the passive voice.'],
    ['was placed', 'Was placed reports a past fact, while the clause states the requirement itself.'],
    ['had been placed', 'This would describe an action preceding the requirement.'],
    ['is being placed', 'This describes an action underway rather than the action required by the contract.']]],
  ['To determine which of the two pigments survived longer under wet conditions, ____ for two weeks before comparing their reflectance values. Each swatch had been cut from the same sheet of paper.', [
    ['the conservators exposed the swatches to humid air', 'The conservators performed the experiment and are the logical subject of the introductory purpose phrase.'],
    ['the humid air surrounded the swatches', 'Humid air cannot perform an investigation to determine durability.'],
    ['each swatch remained in humid air', 'The swatches remained in the chamber but could not set out to determine pigment durability.'],
    ['the reflectance meter remained in storage', 'The meter did not plan the investigation or compare the later values.']]],
  ['An early proposal described the salt marsh as a place where floodwater could spread, slow, and ____ before reaching the main road. A later proposal would instead channel the water directly into a reservoir.', [
    ['collect', 'Collect parallels spread and slow. All three share could.'],
    ['collecting', 'The participle collecting is incompatible with the shared modal could.'],
    ['collected', 'The past form collected cannot follow could in this series.'],
    ['its collection', 'The noun phrase breaks the series of actions performed by floodwater.']]],
  ['In an account written at age eighty, the narrator recalled a discovery made decades earlier: the records she had treated as eyewitness accounts ____ actually been assembled decades after the events they describe. Before that discovery, she had trusted the records to give a firsthand view of the town.', [
    ['had', 'The assembly preceded the narrator’s earlier treatment of the records and her later discovery. Had been assembled expresses that completed earlier action.'],
    ['have', 'Present perfect reaches forward to the present, whereas the narration locates assembly before an earlier past act of interpretation.'],
    ['will have', 'Future perfect puts assembly after the discovery.'],
    ['are', 'Are been assembled is not a grammatical construction.']]],
  ['The doctoral candidates presented their findings to a committee whose three ____ questions dealt chiefly with the choice of a comparison group. Each member asked about a different stage of recruitment.', [
    ['members’', 'The questions belong to multiple members. Write the plural noun members and add an apostrophe.'],
    ['member’s', 'The possessive here is singular, but the committee has three members.'],
    ['members', 'The plain plural does not indicate that the questions belong to the members.'],
    ['members’s', 'The plural noun already ends in s, so its possessive takes only an apostrophe.']]],
  ['The archive has letters from the engineer and from her younger sister. Unlike ____ which often explain how measurements were taken, the engineer’s letters mostly report the numerical results of those measurements.', [
    ['her sister’s letters,', 'This compares the engineer’s letters with her sister’s letters and sets off the nonessential which clause.'],
    ['her younger sister,', 'This compares the letters to a person and makes which refer to the sister.'],
    ['her sister’s account,', 'The plural verb explain requires a plural antecedent here.'],
    ['her sister’s letters;', 'A semicolon cannot introduce the modifying clause beginning with which.']]],
  ['The only explanations that the investigators regarded as credible ____ those in which surface moisture altered both readings in the same direction. All other proposals required a change in one reading only.', [
    ['were', 'The main subject is the plural noun explanations. The relative clause intervenes between that subject and its verb.'],
    ['was', 'The singular was does not agree with explanations.'],
    ['has been', 'The auxiliary has is singular.'],
    ['being', 'Being would leave the main clause without a finite verb.']]],
  ['Since the reservoir opened in 2014, water levels ____ enough in just two summers for the old bridge foundations to emerge. Local surveyors expect the foundations to be submerged again this year.', [
    ['have fallen', 'Since 2014 establishes an interval continuing to the present. The plural levels takes have fallen.'],
    ['had fallen', 'Past perfect needs an endpoint in the past, but the interval extends to this year.'],
    ['will fall', 'The sentence reports two summers that have already occurred.'],
    ['was falling', 'The subject is plural, and the sentence counts two completed occurrences.']]],
  ['The historian credits both the village assemblies, which granted the leases, and the clerk, who recorded ____ with making the agreement enforceable. Neither the assemblies nor the clerk could have made the agreement effective alone.', [
    ['them,', 'Them refers to the plural leases. The comma closes who recorded them.'],
    ['their,', 'The possessive determiner their needs a following noun. Here the verb needs the standalone object pronoun them.'],
    ['them', 'A comma is needed to close the nonessential clause before with.'],
    ['they,', 'The verb recorded needs an object, so the object form them is required.']]],
  ['Although the latest system can identify minor changes in oxygen levels, the older instruments proved better at ____ that had occurred before the researchers arrived. Both systems remain in use during the winter season.', [
    ['detecting shifts', 'After the preposition at, the gerund detecting completes the phrase and takes shifts as its object.'],
    ['detect shifts', 'The bare verb detect cannot function as the complement of at here.'],
    ['they detect shifts', 'At cannot take this finite independent clause as its complement.'],
    ['shifts to detect', 'This makes shifts the object of at and loses the action the instruments performed.']]],
].map(([passage, choices]) => [passage, grammarPrompt, choices]);

const synthesis = [
  ['Notes: Lamp A is 1.8 kg and shines for nine hours. Lamp B is 1.1 kg and shines for six hours. Both produce 440 lumens. Both have interchangeable batteries.', 'The student wants to recommend Lamp B for a walk lasting five hours and explain the trade-off. Which choice uses the notes most effectively?', [
    ['Lamp B lasts long enough for the walk and weighs 0.7 kg less than Lamp A, though Lamp A shines three hours longer.', 'The recommendation applies the five-hour requirement and compares weight and runtime.'],
    ['Lamp B offers the same runtime and brightness as Lamp A at a lower weight.', 'Brightness matches, but the runtimes differ by three hours.'],
    ['Lamp A is heavier than Lamp B, but it can also use interchangeable batteries.', 'Both models allow battery replacement. This does not explain why B suits the five-hour walk.'],
    ['Because Lamp B weighs 1.1 kg, it is brighter than Lamp A on longer walks.', 'Both have the same listed brightness. Weight does not establish brightness.']]],
  ['Notes: In 1870, a sawmill’s payroll listed 32 paid workers. Its apprentice rolls named nine unpaid workers. Three names appear in both records because some apprentices changed status during the year.', 'The student wants a count of distinct people named in the two records and an explanation of the method. Which choice is best?', [
    ['The records name 38 distinct people, since adding 32 and nine and subtracting the three duplicate names counts each person once.', 'The three people in both records must each be counted only once.'],
    ['The records identify 41 people, with nine classified as apprentices.', 'The total double-counts three people.'],
    ['The records name 35 people, since all nine unpaid apprentices should be excluded.', 'The goal includes people who appeared in either record, and excluding all apprentices also would not give 35.'],
    ['There were 29 paid workers, since three of the 32 were originally apprentices.', 'Their earlier status does not remove them from the payroll. The goal calls for a combined count.']]],
  ['Notes: Study A measured how quickly clams reopened their shells after noise stopped. Study B measured how long clams kept their shells closed while noise continued. Both used pulses from the same type of engine.', 'The student wants to explain why the two studies’ measurements cannot be treated as interchangeable. Which choice is best?', [
    ['The studies used similar noise but measured different phases of the response: reopening after exposure and remaining closed during exposure.', 'The different observation periods explain why the measurements describe different behaviors.'],
    ['The studies cannot be compared because their noises came from different engine types.', 'Both used the same type of engine.'],
    ['Both measured the speed at which clams reopened their shells after noise.', 'Study B measured closure during the noise.'],
    ['Study A involved noise pulses, whereas Study B measured an interval of shell closure.', 'This contrasts the stimulus of one study with the outcome of the other, omitting the key comparison.']]],
  ['Notes: A 1922 street directory gives house numbers but omits businesses. A 1924 tax ledger lists commercial occupants and house numbers. A 1925 map shows an extension of the street. The student studies shop occupancy in 1924.', 'Which choice best recommends a primary source and explains why it fits the research question?', [
    ['Start with the 1924 tax ledger, which connects commercial occupants to numbered properties in the target year.', 'It supplies both the kind of occupant and the location for 1924.'],
    ['Use the 1922 directory to identify which shops occupied each house number in 1924.', 'The directory omits businesses and predates the target year.'],
    ['Use the 1925 extension map to establish who ran every shop the year before.', 'The map shows street layout without recording occupants.'],
    ['The directory and the ledger both list numbers, so either identifies the same businesses in 1924.', 'Shared house numbers alone do not give both sources commercial information.']]],
  ['Notes: In a trial, a new coating reduced corrosion on iron by 18 points and on zinc by five points. The trial measured neither cost nor corrosion on steel. The student is writing for a team planning a steel bridge.', 'Which choice best reports the trial’s finding and a limit relevant to the team?', [
    ['The coating reduced corrosion more on iron than on zinc, but the trial provides no direct measurement of its effect on steel.', 'It accurately compares the measured effects and identifies what the team still needs to test.'],
    ['The coating is effective on steel because it reduced corrosion on iron by 18 points.', 'The trial did not measure steel.'],
    ['The coating saved 13 points in costs when used on iron instead of zinc.', 'Thirteen is the difference in corrosion reductions. Costs were not measured.'],
    ['The coating performed equally well on both metals, so cost is the only remaining question.', 'The two measured reductions differ, and steel performance remains unknown.']]],
  ['Notes: In June, 120 people used a north entrance and 80 used a south entrance. In July, 150 used north and 50 used south. Counts were taken on one comparable day each month.', 'The student wants to explain how the entrance pattern changed without implying a change in combined use. Which choice is best?', [
    ['North’s share rose from 60% to 75%, while the two entrances together recorded 200 users on each sampled day.', 'The totals are equal, and the north entrance accounted for a greater share.'],
    ['Together the entrances recorded 30 more users in July, all on the north side.', 'North gained 30 while south lost 30.'],
    ['North’s share rose by 30 percentage points even though the total fell.', 'The share rose 15 points, and the total stayed at 200.'],
    ['Most people used the north entrance on both dates, so the distribution stayed the same.', 'The north entrance led both times, but its share changed.']]],
  ['Notes: A photographer used daylight exposures in Series K. Exactly half of Series L was taken at night. Both series show the same neighborhood. Series L began 20 years after K.', 'The student wants to identify a limitation of using these series to isolate changes over time in storefront visibility. Which choice is best?', [
    ['Date and lighting differ across the series, so a comparison should match daytime images before attributing visibility differences to the intervening years.', 'The night images introduce a lighting difference that could be mistaken for change over time.'],
    ['Both series show the same neighborhood, which guarantees that time is the only difference.', 'The notes document a lighting difference as well.'],
    ['The neighborhood moved in the 20 years between K and L, making the comparison impossible.', 'Both series depict the same neighborhood.'],
    ['Series L contains only night photographs, so no daytime comparison can be made.', 'Half of Series L was made during the day.']]],
  ['Notes: Broadleaf species make up 63% of trees along River Street and 47% along Pine Street. River Street has 100 trees, Pine Street has 200. A student wants to distinguish proportion from count.', 'Which statement accomplishes the student’s goal?', [
    ['River has the higher broadleaf proportion, while Pine has more broadleaf trees: 94 compared with 63.', 'Percentages describe shares of different totals. Multiplying gives 94 and 63.'],
    ['River has 16 more broadleaf trees because its broadleaf share is 16 percentage points higher.', 'A share difference is not a count difference.'],
    ['Pine has the higher broadleaf proportion because it has twice as many total trees.', 'The reported proportions are 47% and 63%.'],
    ['Pine has 47 broadleaf trees and River has 63, based on the reported percentages.', 'Pine has 47% of 200, which is 94.']]],
  ['Notes: The 1956 route served East Pier and Central Market. A 1964 detour bypassed the market for three months. A 1965 schedule again lists the market. A 1972 plan proposed eliminating the stop but does not record implementation.', 'The student wants to challenge a claim that market service permanently ended in 1964. Which choice uses the notes most effectively?', [
    ['The 1965 schedule lists Central Market again after the temporary 1964 detour.', 'The 1965 evidence directly contradicts a permanent end in 1964.'],
    ['A 1972 plan proposed removing the market stop, proving that service ended in 1964.', 'A later proposal cannot establish an earlier permanent removal.'],
    ['The route already served the market in 1956, so it could never have been removed.', 'Earlier service says nothing about later changes.'],
    ['The 1964 detour lasted three months, but the 1965 schedule omitted Central Market.', 'The 1965 schedule listed the stop.']]],
  ['Notes: Project M trained volunteers using photos and Project N trained them using live specimens. Both tested with new photos. M scored 84% and N 79%. No live-specimen scores were collected.', 'The student wants to report the advantage observed and avoid extending it to an unmeasured task. Which choice is best?', [
    ['Photo-trained volunteers scored five points higher on the new-photo test. Neither project measured accuracy identifying live specimens.', 'The comparison identifies the outcome actually measured and states its limit.'],
    ['M scored five points higher because the volunteers used live specimens during training.', 'Project M used photos during training.'],
    ['M’s advantage shows that photos improve both photographic and live identification.', 'There are no data on live identification.'],
    ['The two groups took different tests, so M’s higher score cannot be compared.', 'Both were assessed using new photos.']]],
  ['Notes: The first chair weighed 11 kg and held up to 150 kg. The redesign weighed eight kg and held up to 140 kg. The team specifies a minimum capacity of 135 kg.', 'Which choice best explains why the redesign meets the requirement despite changing capacity?', [
    ['Although capacity fell from 150 kg to 140 kg, the redesign still exceeds the 135-kg minimum.', 'It acknowledges the drop and compares the new capacity with the required minimum.'],
    ['The redesign meets the requirement because its capacity rose by 10 kg.', 'Its capacity fell from 150 to 140 kg.'],
    ['The redesign needs to regain 10 kg of capacity to meet the minimum.', 'The revised capacity is already five kg above the minimum.'],
    ['The redesign is eight kg lighter and meets the old 150-kg capacity.', 'Eight kg is the new weight, and the revised capacity is 140 kg.']]],
  ['Notes: In a randomized trial, a text reminder reduced missed appointments from 22% to 15%. The participants were patients at two urban clinics. A separate questionnaire found that some patients in rural clinics lacked mobile service.', 'The student wants to describe the trial’s outcome and explain a reason to test its applicability elsewhere. Which choice is best?', [
    ['Reminders reduced missed appointments in the urban trial. Testing in rural clinics would help assess whether unequal mobile access changes the effect.', 'It reports the measured effect and identifies a concrete reason generalization may fail.'],
    ['The trial proves that all clinics can reduce missed appointments by seven points through texting.', 'The trial estimated an effect in two urban clinics.'],
    ['Only rural clinics participated, so effects in cities remain unknown.', 'The randomized trial took place at urban clinics.'],
    ['The questionnaire established that reminders had no effect in rural clinics.', 'The questionnaire checked access, not treatment effect.']]],
];

const connections = [
  ['Text 1: Carpenters in two towns used matching diagonal cuts, suggesting that apprentices trained in one town moved to the other. Text 2: The cuts in both towns joined timbers of the same unusually narrow type. In workshop trials, carpenters trained in unrelated traditions independently chose that cut when offered those timbers.', 'What qualification would the author of Text 2 most likely add?', [
    ['The cut may reflect a common material constraint, so it cannot by itself establish that apprentices moved between towns.', 'The trial shows the same method can arise independently when timber dimensions match.'],
    ['Apprentices must have moved in the opposite direction from what Text 1 proposes.', 'Text 1 does not state a direction, and the trial does not document migration.'],
    ['The carpenters in the workshop used different types of timber, weakening the comparison.', 'The trial participants were offered the narrow timbers relevant to the original comparison.'],
    ['Apprentice migration is ruled out because all carpenters chose the same cut.', 'An independent explanation is possible, but migration could still have occurred.']]],
  ['Text 1: Printed annotations made early atlases more accessible to people without navigational training. Text 2: Several surviving annotated atlases show repairs concentrated where the margins were folded inward repeatedly. In that position, the annotations disappear while the maps remain visible.', 'Which response to the first text is most consistent with the second?', [
    ['Printed notes could support novice readers, although some users appear to have preferred a view that hid them.', 'The margin folds suggest a way some users worked without visible notes.'],
    ['Early atlases became popular only after publishers stopped printing annotations.', 'The folds reveal a practice among users, not publication chronology or overall popularity.'],
    ['The folded copies are evidence that every user lacked navigational training.', 'Folding does not identify users’ training.'],
    ['The second author considers annotations essential to making any map visible.', 'The maps remain visible when the notes are folded away.']]],
  ['Text 1: A historian counts the number of complaints in each ward to compare dissatisfaction with public lighting. Text 2: In several wards, residents could file complaints only at a central office; in others, each street had a designated collector. The collector system received more reports about unrelated services as well.', 'How does Text 2 bear on the comparison in Text 1?', [
    ['The wards’ filing systems could affect complaint counts even when levels of dissatisfaction were similar.', 'Higher reporting across unrelated services supports accessibility as another explanation.'],
    ['The collector system independently verifies the lighting conditions reported in the complaints.', 'The system affects how residents report. It does not verify the reports.'],
    ['Lighting led to more serious dissatisfaction than any other public service.', 'The second text mentions other services to show a reporting pattern, not to rank grievances.'],
    ['Central offices recorded a larger fraction of complaints about every service.', 'The observed counts were higher in the collector system. The total number of unreported complaints is unknown.']]],
  ['Text 1: Greenhouse trays under continuous light produced the tallest stems. The authors interpret height as evidence that the plants grew more. Text 2: In a later trial with the same variety, continuous light increased stem height without changing dry mass; leaves were proportionally smaller.', 'Which statement best describes how the second text relates to the first?', [
    ['It supports the height observation while questioning whether height captures an increase in overall plant growth.', 'The later trial reproduces greater height but finds no increase in dry mass.'],
    ['It rejects the finding that the stems grew taller under continuous light.', 'The later trial observed the same direction for height.'],
    ['It shows the taller stems had proportionally larger leaves.', 'The leaves were proportionally smaller.'],
    ['It proves that continuous light lowered every measure of plant growth.', 'Height increased, and dry mass did not change.']]],
  ['Text 1: Three theater reviews written in the same week describe a character as evasive. Their agreement suggests the staging emphasized evasiveness. Text 2: Newspaper archives show that all three reviews reproduce an unusual phrase from a press release circulated before opening night.', 'Which point would the author of Text 2 most likely raise?', [
    ['The agreement matters less if reviewers drew on the same press material rather than reaching independent judgments.', 'Shared phrasing is evidence that the observations may not have been independent.'],
    ['The release confirms the reviewers witnessed three different versions of the staging.', 'Reused language does not establish what version anyone saw.'],
    ['The same phrase proves that the character behaved the opposite way onstage.', 'Common sourcing weakens the inference without showing the opposite.'],
    ['The unanimous description is stronger evidence because the press release was published first.', 'Early publication makes shared sourcing possible, reducing the value of apparent agreement.']]],
  ['Text 1: The old footpaths are shown as solid lines on a district map, suggesting they could be used all year. Text 2: The original map legend calls solid lines “surveyed tracks.” The surveyors worked near the end of an unusually dry summer and did not record surface conditions.', 'Which feature of the interpretation in Text 1 would Text 2 most directly challenge?', [
    ['Its assumption that a symbol for surveyed location also indicates year-round usability.', 'The legend identifies survey status, and the survey conditions supply no evidence about other seasons.'],
    ['Its claim that the lines were printed on a district map.', 'The second text confirms that the map has solid lines.'],
    ['Its suggestion that the footpaths had identifiable locations.', 'Surveyed status supports location. The uncertainty concerns accessibility.'],
    ['Its conclusion that surveyors worked late in a dry summer.', 'That fact appears in the second text and is compatible with the map existing.']]],
  ['Text 1: Apartment residents used to negotiate individually with landlords about hallway repairs. A tenants’ committee began combining reports about the same repair and noting how many residents had reported it. Fewer complaints went to the landlord even as more residents submitted reports. Text 2: A parent council first forwarded every family’s note separately. When it started grouping notes about the same pickup delay, the council could still report how many families had raised each issue.', 'Which principle is illustrated by both texts?', [
    ['Consolidating reports about the same issue can reduce the number of items forwarded while preserving information about how many people contributed.', 'Both groups can distinguish the number of concerns forwarded from the number of people who reported them.'],
    ['Combining reports necessarily reduces the number of people willing to participate.', 'Participation rose in the first text, and the second gives no evidence of a decline.'],
    ['Grouping reports can raise participation only when people agree on a single solution.', 'The texts describe grouping descriptions of problems without requiring agreement on remedies.'],
    ['Separate reports give decision makers better estimates of participation than grouped reports can.', 'The second group continued to report a count of the families supporting each entry.']]],
  ['Text 1: Two cores from a lake bottom show darker layers at nearly the same depth. A researcher takes this as evidence of one regional fire. Text 2: At the sampled locations sediment settles at different rates. Our date estimates place the dark layers about a century apart.', 'What would the author of Text 2 most likely argue?', [
    ['Similar depth need not imply similar age, and the dating evidence weakens the single-fire explanation.', 'The layers at comparable depths formed at different times if the dates are accurate.'],
    ['The layers must come from one fire because darker sediment always forms at the same rate.', 'The texts report differing sediment rates, and color alone does not date a layer.'],
    ['The rate difference proves neither layer was ever exposed to smoke.', 'Rate affects depth versus age. It does not establish the source of darkness.'],
    ['The dating agrees with the first researcher because both samples came from one lake.', 'Shared location does not reconcile ages a century apart.']]],
  ['Text 1: An exhibition arranges pottery by vessel size to show the gradual emergence of a storage tradition. Text 2: Chemical residues suggest that many little jars stored dyes for months, whereas several of the biggest basins were used for brief mixing.', 'How does the finding in Text 2 affect the exhibition’s interpretation?', [
    ['It shows that vessel size alone may be an unreliable indicator of the storage function the display aims to trace.', 'The storage and mixing evidence cuts across the size distinction.'],
    ['It verifies that the smallest jars were never used for long-term storage.', 'The small jars with dye residues were stored for months.'],
    ['It shows that mixing traditions appeared centuries before storage traditions.', 'The residue evidence describes use, without giving a chronology for the two practices.'],
    ['It confirms that every vessel of the same size served the same purpose.', 'The reported uses vary, and the study does not establish uniform function by size.']]],
  ['Text 1: In a library survey, adults with digital cards borrowed a wider range of genres. The report credits the interface’s suggestions. Text 2: Digital-card borrowers in the survey had been recruited from a reading club whose members already borrowed an unusually wide range of print books.', 'What challenge would the author of Text 2 make?', [
    ['Differences that existed before the survey could help explain the genre range attributed to the interface.', 'The recruitment selected people who already varied their reading.'],
    ['The reading club proves that the interface narrowed readers’ interests.', 'Selection weakens a causal inference without demonstrating an opposite effect.'],
    ['Digital-card borrowers read fewer genres than print borrowers during the survey.', 'The observed digital-card group read a wider range.'],
    ['The club’s members had never borrowed print books.', 'Their earlier print borrowing is the reason for the concern.']]],
  ['Text 1: A bridge engineer designed a wooden model so townspeople could inspect the planned crossing. The model had removable spans, which allowed visitors to compare routes with different numbers of piers. Text 2: A report of a meeting held months after the bridge opened describes residents moving the model’s spans to show where boats had trouble navigating after a flood.', 'What distinction do the texts draw between the two uses of the model?', [
    ['The first use helped compare possible designs, while the second helped describe conditions observed after construction.', 'The model first illustrated proposals and later represented a reported navigation problem.'],
    ['The model first documented flood damage and later helped establish whether to build a bridge.', 'The post-flood use came after the bridge opened.'],
    ['The engineer used removable spans, while the residents studied an unchanging replica.', 'In both accounts, people move the spans.'],
    ['Residents used the model to approve a plan already rejected by the engineer.', 'The second account concerns navigation after a flood, without recording approval of a proposal.']]],
  ['Text 1: An author’s late essays often avoid first-person pronouns, a shift one scholar interprets as growing distance from readers. Text 2: Drafts of these essays include frequent first-person pronouns crossed out in an editor’s handwriting. Essays published with a different editor kept a first-person voice during the same period.', 'Which response is best supported by Text 2?', [
    ['Editorial practice is a plausible explanation for at least part of the change that Text 1 attributes to the author.', 'Both the marked drafts and the contrast between venues point to editorial influence.'],
    ['The author stopped submitting essays to the editor who crossed out the pronouns.', 'The second text describes editing but does not report any change in submissions.'],
    ['The author’s distance from readers increased uniformly across outlets.', 'Use of first person differed by editor in the same period.'],
    ['The scholar mistook early essays for late essays.', 'The texts agree about the period. They differ in how the change is explained.']]],
];

const central = [
  ['When curators first cataloged a set of metal punches, they treated the most worn pieces as the oldest. A chemical analysis later dated several unworn punches to the earliest period. The curators revised the catalog to distinguish age from intensity of use, noting that some punches used infrequently had survived with nearly perfect edges.', 'Which choice best states the main idea?', [
    ['The curators changed how they classified the punches when they found that wear did not reliably indicate age.', 'Early unworn punches prompted the curators to separate two properties they had treated as linked.'],
    ['The curators concluded that the most heavily used punches had all been made first.', 'The revision rejects wear as a reliable guide to age.'],
    ['Chemical analysis revealed how often each punch had been used.', 'The analysis supplied dating evidence. It did not measure frequency of use.'],
    ['Unworn punch edges were a manufacturing feature limited to the earliest period.', 'Some early punches are unworn, but the passage explains the variation by use.']]],
  ['The planner’s report praises a flood wall for protecting the city’s oldest district. Its final pages, however, describe how the same wall prevents water from reaching a nearby wetland during smaller floods. The report recommends gates that could be opened when river levels threaten neither homes nor businesses.', 'Which choice best captures the report’s overall position?', [
    ['Keep the protective benefit while restoring the wetland’s access to water when the city can do so safely.', 'The proposed gates would reconcile protection with flow during lower-risk floods.'],
    ['Remove the wall because its protection of the district has never been demonstrated.', 'The report recognizes the existing protective benefit.'],
    ['Block small floods because the report identifies them as the most dangerous.', 'The recommendation is to allow water through when the flood is safe.'],
    ['Preserve the wall exactly as it is because wetland flow is irrelevant to city planning.', 'Wetland flow motivates a proposed change.']]],
  ['Mara could recite the names her father had penciled beneath the photographs, but after his death she began removing the frames from the wall each Sunday. On the back of one she discovered a different name, written in a stranger’s hand. She made a list of the two names and brought both to her aunt, leaving space on the page for a third.', 'Which choice best states what the narrative emphasizes?', [
    ['A discovery leads Mara to approach a familiar family record as something she can investigate and revise.', 'Mara records the conflicting names and deliberately leaves room for another possibility.'],
    ['Mara intends to replace every note her father wrote with her aunt’s version.', 'She preserves both names and has yet to hear from her aunt.'],
    ['The unfamiliar handwriting makes Mara decide the photographs should be destroyed.', 'She takes the evidence to someone who may help explain it.'],
    ['Mara discovers that her father took all the photographs himself.', 'The passage says who penciled the names, not who took the photographs.']]],
  ['Using a material outdoors often involves choices a laboratory test cannot settle on its own. One team found that a sealant adhered best to dry wood, but field crews reported that the only weather windows long enough to apply it often followed rain. The team began measuring whether brief drying under a tent could produce enough adhesion in practice.', 'Which choice gives the best summary?', [
    ['An application constraint led researchers to test a workable compromise between laboratory performance and field conditions.', 'The tent test responds to limited weather windows while aiming for adequate adhesion.'],
    ['Field crews established that damp wood supports stronger adhesion than dry wood.', 'The laboratory result favors dry wood, and the passage supplies no contrary adhesion result.'],
    ['The researchers rejected laboratory testing because field crews had already found a perfect substitute.', 'The field reports identify a problem, and the researchers continue to test.'],
    ['The researchers ultimately chose a new sealant that requires rain before it can be applied.', 'The team evaluates how to use the current sealant after rain.']]],
  ['All three translators keep the same formal divisions in an early play. Their editions nevertheless differ widely in pacing: one preserves long sentences, another divides them into short exchanges, and a third uses pauses to keep the syntax while changing its delivery. Reading the editions aloud makes the differences easier to hear than comparing their tables of contents.', 'Which choice best expresses the main idea?', [
    ['Translations can preserve a play’s large-scale structure while substantially changing how its lines sound in performance.', 'The same formal divisions coexist with different sentence lengths and patterns of delivery.'],
    ['The editions differ chiefly in their division of the play into acts.', 'The passage says the formal divisions match.'],
    ['Each translator altered pacing by dividing the original sentences into exchanges.', 'Only one translator uses that method.'],
    ['Readers can determine a translation’s pacing reliably from its table of contents.', 'Reading aloud exposes differences the contents page overlooks.']]],
  ['A survey of small workshop inventories found more specialized tools in shops near a port. At first, the team attributed the pattern to greater wealth. Account books showed, however, that the additional tools were often rented for short jobs, while inland shops mostly listed tools they owned. The team cautioned against using inventory length alone as a measure of what a shop could afford to buy.', 'What is the main idea?', [
    ['Differences in tool access and reporting make the inventories an uncertain guide to differences in purchasing power.', 'Rental and ownership differ in what they reveal about wealth.'],
    ['The account books confirmed that every port workshop could afford to buy all the tools listed.', 'Many of the additional tools were rented.'],
    ['The study determined that inland shops rented more specialized tools than port shops.', 'The rentals explain additional tools found in port shops.'],
    ['The length of a workshop inventory directly measures its annual rental spending.', 'The records do not establish an expenditure from a count of listed items.']]],
];

const purpose = [
  ['Most early descriptions of the ferry emphasize its capacity. The company’s booking ledger, however, shows boats often leaving well below their rated limit when scheduled trains arrived late. An account of the ferry’s usefulness therefore requires a timetable as well as a specification sheet.', 'What is the function of the final sentence?', [
    ['It draws a conclusion about what evidence is necessary to evaluate the ferry’s service.', 'The ledger illustrates why the capacity specification alone leaves out scheduling.'],
    ['It introduces a claim that the company measured passenger weight incorrectly.', 'The issue is missed connections, not how rated capacity was measured.'],
    ['It gives an example of two vehicles with the same timetable.', 'The sentence names types of evidence and does not describe a pair of vehicles.'],
    ['It summarizes a plan to increase the ferry’s passenger limit.', 'The problem described could persist even with higher capacity.']]],
  ['The two caves contain similar painted figures, yet their pigments came from geologically distinct sources. Researchers had proposed that paint supplies traveled with itinerant artists. One archaeologist notes that visiting artists could have learned to prepare pigment after arriving.', 'What is the function of the final sentence?', [
    ['It explains how different pigment sources could coexist with traveling artists.', 'Local pigment preparation reconciles the source difference with artist movement.'],
    ['It proves that artists traveled from the first cave to the second.', 'The sentence describes a possibility and establishes no route.'],
    ['It identifies the particular rock layers that supplied both caves.', 'No geological layer is named.'],
    ['It rejects the observation that the paintings are similar.', 'The observation remains compatible with local preparation.']]],
  ['The new anthology gives a chapter to railway workers’ songs. Its editor places a song about missing home beside one about refusing to retire, though the songs originated decades apart. The juxtaposition emphasizes how the job could pull a worker away from home and still become a place of belonging.', 'What is the purpose of describing the two songs?', [
    ['To illustrate the editorial choice that brings out two different relationships to the same occupation.', 'The two examples make the contrast between separation and belonging concrete.'],
    ['To show that the songs were written in direct response to one another.', 'Different dates are given, but no connection between the authors is established.'],
    ['To establish that the earlier song was more popular among railway workers.', 'The passage gives no evidence of popularity.'],
    ['To explain why railway work became less common over time.', 'The song themes concern workers’ relationships to the job, not its prevalence.']]],
  ['The town preserves a narrow strip of land beside the river because eggs of a threatened fish have been found there. A longer stretch upstream has fewer eggs and fewer monitoring sites. Before ending protection upstream, researchers propose surveying both stretches using the same density of observation points.', 'What does the proposed survey contribute to the argument?', [
    ['It offers a way to test whether unequal sampling accounts for part of the observed difference.', 'Equal observation density addresses an alternative explanation for the lower count.'],
    ['It supplies evidence that eggs thrive only on protected land.', 'The survey has not occurred and is designed to estimate counts, not isolate protection effects.'],
    ['It sets a numerical goal for how many eggs each stretch must contain.', 'Equal observation density governs sampling effort, not the required result.'],
    ['It argues that the downstream land no longer needs protection.', 'The concern is whether the upstream count justifies ending upstream protection.']]],
  ['A critic describes the novel’s narrator as sounding impartial because she keeps a meticulous record of dates. She dates every meal and visit, for example, but reports one crucial conversation without saying when it happened. The omission draws attention precisely because it departs from her usual method.', 'What is the function of the second sentence?', [
    ['It provides a specific contrast that makes the missing date consequential.', 'Routine dates for minor events make the absence around an important event stand out.'],
    ['It establishes the exact date of the crucial conversation.', 'That date is specifically withheld.'],
    ['It shows the narrator avoids dates whenever events matter to her.', 'One significant omission does not establish a general rule.'],
    ['It introduces a secondary narrator whose chronology contradicts the first.', 'The passage describes one narrator’s selection of details.']]],
  ['The city tested two systems for routing snowplows. System A yielded shorter routes in years with light winters, while the trial supplied almost no data from storms that blocked major roads. In a region where the most costly plowing delays occur during severe storms, that gap matters more than the average mileage savings.', 'What does the final sentence do?', [
    ['It explains why an uncertainty in the trial matters for the real decision.', 'Performance under severe conditions has high practical importance even when those conditions were rarely observed.'],
    ['It supplies a measurement of how many minutes System A saved during major closures.', 'The strongest storms are precisely where trial measurements are sparse.'],
    ['It shows that mileage savings always lead to more costly delays.', 'The concerns are compared in importance, without claiming one causes the other.'],
    ['It proposes that the city should stop collecting mileage data.', 'The sentence prioritizes a missing measure without rejecting mileage data altogether.']]],
];

const words = [
  ['The revised map preserves the original street grid but marks on a separate layer the paths that disappeared when the railway was built. This layering helps readers ____ historical change without mistaking earlier routes for roads that still exist.', [
    ['trace', 'Trace means follow the development of change through the mapped evidence.'],
    ['arrest', 'Arrest would mean stop the change, which an archival map cannot do.'],
    ['ratify', 'Ratify means formally approve. The map helps readers study change.'],
    ['improvise', 'The paths are documented rather than invented as readers examine them.']]],
  ['Multiple models reproduce the decline in observed bird calls, but they assign it to different combinations of rain, migration, and microphone conditions. The recordings therefore ____ which mechanism operated in any single week.', [
    ['underdetermine', 'Several explanations fit the same evidence, so the recordings do not determine a unique mechanism.'],
    ['corroborate', 'The recording trend alone confirms no particular mechanism for an individual week.'],
    ['stipulate', 'To stipulate is to impose a condition, which observations by themselves do not do.'],
    ['preclude', 'The evidence leaves several mechanisms open rather than ruling them all out.']]],
  ['The letter’s greeting is markedly ____ when set beside the blunt accusation that follows. The writer addresses the official with several carefully tailored compliments before arguing that the official broke a public promise.', [
    ['deferential', 'The formal compliments show a posture of respect, in contrast with the accusation.'],
    ['acerbic', 'Acerbic describes the biting accusation, not the respectful greeting.'],
    ['evasive', 'The greeting does not conceal or sidestep the accusation that follows.'],
    ['perfunctory', 'The description emphasizes conspicuous respect. It gives no indication that the greeting was merely routine.']]],
  ['The manuscript has no signature, but the editor’s initial endorsement of an attribution to Salgado became more ____ after she discovered that two contemporaries used the same distinctive abbreviations.', [
    ['qualified', 'The observation creates a reason to temper what was initially a stronger attribution.'],
    ['emphatic', 'Evidence that others used the abbreviations weakens rather than strengthens certainty.'],
    ['detached', 'The concern is confidence in attribution, not the editor’s emotional distance.'],
    ['prescient', 'The editor is revising a judgment using new evidence, not anticipating a future event.']]],
  ['Although the housing units were identical on paper, the landlord replaced a series of shared locks with different models over two decades. By the time investigators arrived, the keys associated with the units were anything but ____.', [
    ['uniform', 'Different locks installed over time make it unlikely that the keys share a single standard.'],
    ['obsolete', 'The passage addresses sameness, not whether the keys remain usable.'],
    ['replicable', 'Nothing establishes whether any key can be copied.'],
    ['traceable', 'The history describes replacement, not whether investigators can trace the keys’ provenance.']]],
  ['The scaffold’s upper beam appears level until the carpenter sets it beside a straightedge. The bow is ____ over its full length, though almost impossible to see when examining one short segment at a time.', [
    ['discernible', 'A straightedge makes an otherwise hard-to-see deviation detectable across the length.'],
    ['negligible', 'The passage distinguishes how easily the bow can be observed from how serious it is.'],
    ['rectifiable', 'The straightedge reveals the bow without indicating that it can be fixed.'],
    ['symmetrical', 'The comparison reveals the bow but says nothing about its symmetry.']]],
].map(([passage, choices]) => [passage, wordsPrompt, choices]);

const transitions = [
  ['The town changed its fee schedule to encourage merchants to sell at the public market. Several merchants did expand their hours. ____ the records describe expanded hours at nearby private markets with no fee change, so the public market records alone cannot establish what caused the expansion.', 'Which choice gives the most logical transition?', [
    ['However,', 'The second observation qualifies the inference that the fee change produced the effect.'],
    ['Consequently,', 'Expansion at the private markets is evidence to consider, not a stated consequence of public merchants’ schedules.'],
    ['In other words,', 'The sentence adds outside evidence rather than restating the public market finding.'],
    ['For this purpose,', 'The sentence presents an observation without assigning it a goal.']]],
  ['Some workers remembered the original elevator as unusually quiet. The same interviews describe conversations stopping whenever a lift passed the upper floor. A later acoustic study distinguished low noise inside the cab from loud vibration in the surrounding shaft. ____ the two recollections need not conflict.', 'Which choice gives the most logical transition?', [
    ['Accordingly,', 'The distinction between cab and shaft explains why both experiences are possible.'],
    ['Conversely,', 'The last sentence draws a conclusion from the study rather than reversing it.'],
    ['For example,', 'The conclusion synthesizes the earlier observations. It does not introduce another instance.'],
    ['Beforehand,', 'The final sentence states a logical consequence rather than an event occurring earlier.']]],
  ['It is possible to digitize a handwritten recipe and still leave its quantities ambiguous. ____ a cook’s note calls for “one dish” of berries, but the collection contains no record of how large a dish the cook used.', 'Which choice gives the most logical transition?', [
    ['For instance,', 'The recipe is a concrete example of a quantity that remains unclear despite being readable.'],
    ['As a consequence,', 'The note is an example, not an effect caused by digitization.'],
    ['Even so,', 'The missing dish size supports the first sentence instead of qualifying it.'],
    ['On the contrary,', 'The historical note reinforces the described ambiguity.']]],
  ['The original survey classified each field by how recently it had been planted. Its successor kept those labels but recorded when each field had last been flooded. ____ the two surveys differed partly in the environmental history recorded, even where their planting classifications agreed.', 'Which choice gives the most logical transition?', [
    ['Put another way,', 'The final sentence restates the contrast between shared planting labels and the added flooding measure.'],
    ['By comparison with later surveys,', 'The sentence reexpresses a comparison between the two surveys already described. It introduces no later survey.'],
    ['For a different reason,', 'The final sentence restates the preceding comparison without offering a new reason.'],
    ['Despite this difference,', 'The final sentence states the same difference rather than describing something that held despite it.']]],
  ['The earliest published plans gloss over how guests entered the assembly hall. The architect’s private notebooks repeatedly redraw the entrance steps. ____ those notebooks devote almost no space to the roof, which occupies several pages of the published plans.', 'Which choice gives the most logical transition?', [
    ['By contrast,', 'The notebooks give the entrance more attention and the roof less attention than the published plans.'],
    ['As a result,', 'Repeated drawings of the steps are not said to cause less coverage of the roof.'],
    ['To that end,', 'The second sentence gives no purpose served by leaving the roof out.'],
    ['In the same way,', 'The examples reveal opposite patterns of attention in the two sources.']]],
  ['The researcher expected the smaller drill to use less energy per hole. Its motor did draw less power while running. ____ the motor ran long enough on each hole that total energy use was essentially the same for the two drills.', 'Which choice gives the most logical transition?', [
    ['Nevertheless,', 'Lower power suggested a savings, but the longer runtime offset it.'],
    ['Likewise,', 'The energy result qualifies the implication of the lower power result.'],
    ['For example,', 'Equal energy use is not an example of lower power draw. It changes the conclusion about energy.'],
    ['To achieve this result,', 'The text does not say the runtime was adjusted intentionally to make energy use equal.']]],
];

export const hardReadingExpansion = Object.entries({ form, synthesis, connections, central, purpose, words, transitions })
  .flatMap(([skill, rows], group) => rows.map(([passage, prompt, options], index) => {
    const answer = [2, 0, 3, 1, 1, 3, 0, 2, 0, 2, 1, 3][(index + group * 3) % 12];
    const choices = options.slice(1);
    choices.splice(answer, 0, options[0]);
    return {
      id: 'rw-hard-expansion-' + skill + '-' + (index + 1),
      skill, level: 'Hard', passage, prompt, answer,
      choices: choices.map(([choice]) => choice),
      choiceReasons: choices.map(([, reason]) => reason),
      explanation: options[0][1],
    };
  }));
