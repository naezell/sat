# Elite practice and upper-module difficulty review

The bands describe training goals. They have no measured correspondence to a scaled SAT score. This is an editorial comparison of reasoning demands, with a structural count of all 196 upper-module positions and a qualitative sample of items. The review used the current A–D forms returned by `mockBank` (revision 4).

## Official comparison points

The College Board [sample questions and explanations](https://satsuite.collegeboard.org/media/pdf/digital-sat-sample-questions.pdf) illustrate several distinct demands. The question numbers refer to the section in that PDF. These are public examples, without assumed difficulty labels.

| Sample | What the student must do | Application here |
| --- | --- | --- |
| Math 8 and 12 | Infer unknown parameters from observations or a single intersection. | Look for a hidden constraint. In Elite complete-square 4–5 a tangent now gives the missing radius. |
| Math 15 and 18 | Translate quantities before solving for a length, or use a direct arc proportion. | Distinguish a direct proportion from a chain of conversions. Elite rescale-model 2–5 now requires correcting a sensor reading and interpreting the model’s time unit. |
| Reading and Writing 11 | Compare a predicted outcome with experimental evidence across texts. | In the owl study, testing identical recorded sounds isolates detection bias. It cannot establish what live owls did. |
| Reading and Writing 12 | Select facts that serve the stated comparison. Even accurate facts can miss the goal. | Sample-and-rate 4–5 now separates an accurate count comparison from a qualified rate comparison. The notes supply the rates. |
| Reading and Writing 15 | Connect an introductory modifier to the intended subject across alternative sentence structures. | The modifier-agent family already tests attachment. Some other convention families still rely on recognizing one punctuation mark. |

The [official structure overview](https://satsuite.collegeboard.org/sat/whats-on-the-test/structure) describes routing by first-module performance. The [assessment framework](https://satsuite.collegeboard.org/media/pdf/assessment-framework-for-digital-sat-suite.pdf) describes higher or lower **average** second-module difficulty. Neither source establishes target counts for these local labels.

## Upper mocks

Counts are local Easy / Medium / Hard tags including trial positions. Examples sample the final Math position and a cross-text Reading and Writing item per form.

| Form | Math | Reading and Writing | Sample finding |
| --- | --- | --- | --- |
| A | 2 / 7 / 13 | 2 / 5 / 20 | Doubling a cylinder’s radius at fixed volume needs one scale factor. The seed exchange question asks whether delivery confounds a label change. |
| B | 2 / 7 / 13 | 2 / 9 / 16 | A familiar 5–12–13 triangle gives the cosine. The rehearsal item asks whether a timing rule can explain shorter breaks. |
| C | 2 / 6 / 14 | 3 / 7 / 17 | Factoring a parameterized quadratic and ordering reciprocal roots requires multiple constraints. The weir item asks how the purpose of a map affects coverage. |
| D | 2 / 6 / 14 | 2 / 9 / 16 | The triangle problem requires expressing two sides in terms of the third. The quarry item separates evidence for natural steps from evidence of later human activity. |

The last Math positions on A and B are comparatively light. In the A and B cross-text samples, several alternatives concern facts neither author disputes. D requires attributing two observations separately. The local Hard count alone conceals this variation. These observations do not establish an overall ranking of the forms. No mock item, route or scoring rule changed in this review.

## Changes and checks

- 28 Math questions across nine applied families now include additional constraints such as recovering a pre-correction observation counted twice, separating duplicate memberships from a conditional denominator, or finding a scale from area before applying a trig ratio.
- 30 Reading questions across ten studies now use study-specific purpose, response and experimental-design alternatives. The study structure and some phrasing recur, so exposure to related passages can still make repeats easier.
- 12 Writing synthesis questions now provide calculated summaries and ask students to reconcile counts, explain denominators or qualify comparisons.
- Across all 600 items, a before-and-after comparison preserved IDs, family and skill references, tiers and keyed positions or numeric responses. A historical attempt on an edited item reflects the earlier wording.
- Run `node --test test/elite*.test.mjs test/verbal-audit.test.mjs test/mock-fidelity.test.mjs`. These checks cover fixed keys, answer entry, proof and explanation coverage, session selection and mock structure. They cannot measure how students experience difficulty.

To calibrate further, compare first-attempt accuracy and response time by family and band, excluding guided or previously seen passages. Check which distractors students actually choose. Compare against recent official timed practice independently before interpreting training performance.
