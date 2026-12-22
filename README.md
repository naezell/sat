# SAT Practice Coach

A study companion for Math and Reading and Writing for the digital SAT. Study with original drills, mistake analysis, spaced retests, and a full-length rehearsal. Use Bluebook for official adaptive practice and scaled scores.

## Run locally

Requires Python 3 for the local server and Node.js 22 or later for the tests. Install the dependencies pinned in the lockfile with `npm ci`.

```sh
npm ci
npm start
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000) while the server runs. Run `npm test` in another terminal. The app uses browser storage. Progress is specific to the browser and URL. Use Export backup and Restore backup under Progress when moving devices.

## Study reminders

In Safari, open the family app and use **Share → Add to Home Screen** with **Open as Web App** on. Launch from the new icon and sign in. Under **Progress → Study reminders**, choose a time and reminder types, tap **Turn on reminders**, and allow notifications. Use **Send a test alert** to check the setup.

Chrome and Firefox desktop users can sign in and enable reminders under Progress in their browser.

Reminders use synced practice records and send at most one scheduled alert per day, near the chosen time, when a fresh retest or a logged Bluebook debrief is ready. Lock-screen text leaves out scores, answers, and names. Each signed-in device can change or turn off its own reminders. Signing out turns them off for that device.

## Personal review

- **Blind review** offers up to four untimed retries before results on eligible timed sets. Selection uses flags, blanks, confidence and comparison questions. Skip directly to results at any time. The original timed result is already saved. Only the second answer’s correctness is stored separately.
- **Mistake notebook** on Today searches past questions and notes. It suggests foundations to check when recurring difficulties occur in both skills. A fresh independent timed answer at the same difficulty or higher after at least two days can demonstrate retention.
- **Skill cards** offer a worked mini-lesson for every tracked skill. Review tomorrow resets the interval. Successful recalls space reviews by 2, 4, 7, 14 and 30 days. A rating schedules review without awarding mastery. Ratings and second-try outcomes travel with progress backups and family sync.

## Study workflow

- **Words in Context** has more than 300 words. Each card asks which meaning fits an original sentence. Other choices are alternate meanings of the same word.

- **Today’s timed mixed set** pulls from open practice in both sections, including new Hard questions. It uses unseen questions first, shortens the set if fresh supply is low, and labels repeat sets as rehearsal. Today shows the remaining fresh count for each section. The daily mix uses recent independent results in each section to balance Medium and Hard questions. With at least 17 correct answers in the last 20 Medium attempts, it aims for three Hard questions per four when available and skips Easy questions in that section. Mocks and dedicated retest questions have their own banks.

- **First-session walkthrough** on Today offers an optional baseline, a 17-minute diagnostic with six questions per section, one recommended drill, and a delayed independent retest. The retest unlocks two local calendar days after the drill. A miss or a low-confidence answer schedules another fresh check. Walkthrough progress stays with the browser's records and is included in backups.

- **Learn** covers linear systems, quadratic roots, and translating word problems into equations. Eight more lessons cover inequalities, equivalent expressions, nonlinear functions, percentage changes, mean and totals, right-triangle trig, sentence boundaries, and choosing evidence. Each of the 11 lessons has an example, three guided questions, and four separately reserved skill checks. Guided work starts the review cycle. The next check comes due after two days, and the second comes due five days after the first successful check.
- **Guided hints** are available on selected Math and Reading and Writing lesson questions. The first answer and confidence are saved before hints unlock. A retry leaves the first-attempt result intact.
- **Desmos speed course** includes four lessons on intersections and roots, systems and unknown constants, tables and functions, and method choice. The course links directly to the [College Board configuration of the Desmos graphing calculator](https://www.desmos.com/testing/collegeboard/graphing). Practice with 16 original lesson items and two separate six-question timed sets. Each timed set lasts 10 minutes; method tags produce accuracy and time comparisons. Three interactive graphs remain available for exploration.
- **Practice** has a 12-question Math diagnostic, a 22-question timed Math module, and a 9-question Reading and Writing set. The 10-question pacing sprint rehearses flagging and returning during a 16-minute timer. Original mock questions are reserved for the full-length session.
- **Harder Math Module 2** is a standalone 35-minute form with 22 original items, including six student-produced responses. It reports raw accuracy by domain and skill, time on each question, and how flags or answer changes affected the result. Opening the form marks it as seen so retakes are recorded as rehearsal. The full mock and delayed retests use their own questions.
- **Bluebook debrief** offers a quick review of up to three questions and a full debrief. Quick review selects one correction and schedules a fresh check two days later. Start it from Today, Progress, or the March plan. The debrief’s question notes inform the daily skill priorities. Only complete, comparable Bluebook totals enter the trend.
- **March SAT plan** accepts an official or Bluebook baseline and optional relative domain results. It turns manually logged Bluebook misses, guesses, or slow answers and recent practice into skill priorities. Delayed retests use unseen items in a short timed set. Skill progress separates first-time independent and timed results.
- **Standalone Reading and Writing** has two original 27-question, 32-minute standard forms and a separate harder Module 2 form. The harder form has 23 Hard and four Medium items with explanations for every choice. Both forms include test tools, an optional pacing coach, a skill report, and pacing replay. Form exposure is tracked separately from the full mock. The lesson library covers all ten Reading and Writing skills and all nineteen Math skills tracked by the app, with three guided items and four reserved checks per lesson.
- **Practice coach** prioritizes due retests and lets a student retry a missed, guessed, slow, or skipped question before seeing the explanation. Recording a concrete change schedules a new timed check. Mixed skills checks use a separate pool with one or two focus skills and questions from other domains.
- **Speed Coach** offers separate first-move drills and coached or unprompted timed sprints for Math and Reading and Writing. A review cue is also available in the Math module and all four modules of the full-length mock. Pacing replay shows first-pass and review time, recovered answers, changes from right to wrong, blanks, and the three slowest questions. The calculator lab uses the SAT Desmos configuration. The paired comparison reports median time only for pairs solved correctly without guesses.
- **Test tools** are available from the question screen. Cross out or restore answers, highlight passages, write per-question notes, move the line reader, adjust text size, and filter the navigator. The Math calculator dock includes local graphing and scientific calculators, a reference sheet in the question tools, and a link to the official SAT Desmos calculator. A licensed Desmos API key can connect its graphing or scientific calculator in the dock. The key is stored in the configuring browser. Timed sets keep their existing clocks, with a hide option and a five-minute notice.
- **Adaptive Math** selects fresh questions for systems with parameters, quadratic intersections, equivalent expressions, and exponential models. Log a cause to route the next set to setup, concept, checking, or timed method-choice practice. Low-confidence answers cue a fresh variation. The new bank adds 36 items, including eight reserved for delayed checks. Timed method-choice reports summarize recorded accuracy and time for algebra, Desmos, and combined approaches.
- **Mistake log** tracks a first wrong step, a prevention cue, confidence, and timing. Two recent misses or guesses on distinct questions in a skill start a review cycle outside guided practice. A delayed check advances on a fresh, independently answered timed retest. Guesses and ordinary practice can help choose what to work on. An overdue review stays visible until the student takes the assigned check.
- **Today** offers 10-, 20-, and 40-minute budgets and gives one next action with a reason and an estimated time. It resumes open practice first. The rolling seven-day outlook balances timed mixed sets, guided lessons and due checks using recent work and section goals. Ten-minute sessions rotate activities. Normal 20- and 40-minute days prioritize mixed practice alongside targeted work. The daily mixed set includes up to three questions per section. Timing estimates exclude optional review. Start without section scores. The score card uses the saved goal and keeps official SAT scores and verified Bluebook sittings visible side by side. Set an optional Math target in Progress to choose an asymmetric split. Today shows recent mistakes, the next timed check, and the next official practice assignment for the focus skill. The weekly tracker shows completed in-app study time against a 180-minute default goal, a study-day streak, and earlier misses matched to later fresh retest passes. Open **More tools** to adjust the goal, find official practice, or open the existing tools.
- **Targeted Hard practice** under Practice → More tools offers fresh timed sets by skill from the open practice bank, with charts, tables, and geometry diagrams throughout the expanded practice bank. Chart values and diagram descriptions can also be read as text. The statistical claims lesson teaches when evidence supports an association, a causal claim, or a conclusion about the sampled population. Its four delayed checks are reserved.
- **Words in Context** follows the daily practice stages on review days. Each five-minute review uses original sentences and accessible multiple-choice cards. Missed words return the next day, while correct answers are spaced farther apart. Card history stays with the student account.
- **SAT calendar** starts with the March 6, 2027 target and offers May 1 and June 5 as backups. It schedules the early Bluebook practices three weeks apart and reserves a final form about two weeks before test day and keeps the registration, device, exam setup, and test-day checklist for each date. Record when you finish a practice to start its 24-hour debrief deadline. The Today page surfaces the next practice or pending debrief.
- **Official practice** recommends a six-question Hard batch. Follow the SAT, section, domain, skill, and Hard filters in the Student Question Bank and enable **Exclude Active Questions**. Log item IDs and results in the app to inform future skill priorities.
- **Official calibration** compares recent fresh, timed Hard multiple-choice work by skill. Use the assigned Student Question Bank batches and log every outcome, including skipped items. A sufficiently sampled gap prioritizes another official batch. Complete batches with misses can also unlock a fresh in-app mixed follow-up. Bluebook remains the source of scaled practice scores.
- **Flexible focus** uses recent independent timed results to weight guided practice slots each week. The timed mixed set still includes both sections and aims for three multiple-choice questions per four Math questions when fresh content, difficulty, and skill coverage allow. Optional rest days preserve study streaks without adding minutes. A saved test date enables a short untimed warm-up on the two days before the test.
- **Strategy practice** includes a Speed Coach Math method lab, a Reading and Writing order trial in Accuracy and pacing, and a final verification checklist in coached timed sets. The order trial uses two fresh standalone forms. Timed practice can reopen in the same browser with its original deadline, answers, flags, and notes.
- **Progress** stores baseline and official scores, completed practice reports, and exportable local records. New timed reports show time spent on each question while it was selected in the practice view. Enter a total or a known section score.
- **Flag a problem** opens a report from any study screen. During practice, the report includes the current question ID and offers a reason picker. Saved issues can be exported under **Progress → Problem reports**.

## Diagnostics and flexible practice

- The Reading and Writing lab has a 12-question diagnostic, practice by skill and cause, explanations for each choice on targeted drills, and independent follow-up questions.
- The Practice coach can combine fresh Math and Reading and Writing questions around recent trouble spots.
- Selected Math and Reading and Writing lessons collect a first written step and gradually remove prompts. Compare your written reasoning with a worked answer. Fresh variants come from a separate bank.
- Choose 10, 20, or 40 minutes per week-plan session. Move the plan a day when life interrupts, change individual retest dates, and use the dated mistake timeline to see what you reviewed.

## Full-length original rehearsal

Each of four full-length forms (A–D) contains six module banks and presents four modules per sitting. It uses the public SAT format of two 27-question Reading and Writing modules at 32 minutes each, two 22-question Math modules at 35 minutes each, and a 10-minute break between sections. The timer continues across reloads in the same browser tab. Submitting or timing out locks the current module.

The app chooses a lower- or higher-difficulty second module independently for each section. The practice thresholds are 18 of 25 in Reading and Writing and 14 of 20 in Math. Two trial questions per module are included in the experience and excluded from routing and raw accuracy. Results report 90 scored questions by section and domain and offer worked solutions for all 98 presented questions.

The two second-module paths and their thresholds are app-authored practice rules without psychometric calibration. Use Bluebook for official scaled scores and test readiness. See [SAT structure](https://satsuite.collegeboard.org/sat/whats-on-the-test/structure) and [College Board scoring](https://satsuite.collegeboard.org/scores/what-scores-mean/how-scores-calculated).

The revised forms group Reading and Writing by the published sequence and order Math by editorial difficulty. Each module includes Easy, Medium, and Hard questions. Forms A and B reuse some previously released questions. Forms C and D have separate banks. Earlier Form B runs remain available as rehearsals. Retakes of any form are also rehearsal. Content review compares the domain blueprint, item formats, difficulty labels, shared families, and available timing evidence for each route. Progress compares two 14-day periods for fresh independent accuracy and timed pace, with question counts. The Desmos course includes regression and equivalent-expression drills. Timed question lists and answer reviews can be filtered by guesses and other answer statuses.

## Private sync and content review

Progress offers opt-in sync on the hosted, signed-in preview. Each account owns one cloud copy. A revision check prevents another device’s update from being overwritten while you merge. Use the device or cloud preference for conflicting edits. Parent and tutor summaries are downloads you choose to share. Score sharing is optional.

Bluebook debrief can fill labeled score fields from a pasted summary. Review the scores before saving. The pasted text stays in the current browser form.

Content review checks item structure, exact duplicate text, and answer formatting. It shows basic local item statistics, saves draft revisions separately from published items, and tracks which feedback reports have been reviewed. Export drafts for repository review.

The hosted Worker is built with `node scripts/build-worker.mjs`. The private-sync table is declared in `drizzle/0000_private_sync.sql`. The local static server still supports device-local practice without a backend.

## Coaching upgrades

Today offers first-step diagnosis and a timed mixed follow-up when recent evidence qualifies. The first-step and mixed-transfer banks cover all 28 tracked skills. It records reasoning and the independent answer before showing a setup. Recurring independent errors can trigger an alternate worked approach. A completed check also offers a second representation, which the student can mark as tried. A supported skill that clears its second timed delayed retest can enter a separately reserved three-question transfer set. Missing, guessing, or leaving the focus question blank schedules another check.

**Accuracy and pacing** offers four-question Module 1-style routines and two matched pacing comparisons for each section. Earlier saved results appear under pair one. The comparison uses raw outcomes and first-visit answer changes. **Precision drills** cover calculator setup, written versus submitted Math answers, and Reading distractors. **Official practice** tracks exposure, links directly to College Board’s question search, and logs up to 30 item IDs and results together. Select the saved filters in College Board. **Weekly review** shows confidence patterns, recent transfer, scores, and a local tutor handoff when repeated errors follow different approaches. **Content review** shows unseen counts by skill, difficulty, and bank purpose.

**Test-day readiness** shows the last two verified Bluebook sittings and compares the most recent official SAT with verified sittings from its preceding six weeks. Each section reports its comparable sitting count, observed score differences, and pacing, guesses, and focus skills from linked Bluebook debrief notes. A verified sitting is a first exposure completed in one uninterrupted, independent session under test-day timing and accommodations. Use the rehearsal checklist and save a short debrief on what got in the way. Separate Math and Reading and Writing recovery sprints report blanks answered on return, recovered answers, and changes from correct to wrong. The dashboard reports observed results as evidence of readiness. The debrief can fill labeled scores from a text-based PDF or plain text on the device. It asks the student to confirm the imported values and testing conditions before saving. The timed transfer bank spans every tracked skill. Additional Reading and Writing variants cover central ideas, words in context, text purpose, cross-text connections, rhetorical synthesis, and form and structure.

## Private Cloudflare family deployment

The Cloudflare build uses Firebase email/password sign-in and keeps completed practice in a separate cloud record for each approved account. Use Progress to retry sync or import an existing backup into the signed-in account. The Sites preview keeps its existing sign-in and storage.

1. Create or select a Firebase project. Enable Authentication → Sign-in method → Email/Password. Add the two student accounts in the Firebase console and record their user UIDs. The app has no public sign-up screen, and the Worker grants access only to the configured UIDs with verified email addresses.
2. Copy `wrangler.family.example.toml` to `wrangler.family.toml`. Set the Firebase project ID and the Cloudflare D1 database ID. Create a dedicated D1 database if needed. For a new or previously provisioned copy, make sure the schema in `drizzle/0000_private_sync.sql` is present before launching.
3. Build the Cloudflare assets with `npm ci` and `node scripts/build-family.mjs`. Configure the Worker settings `FIREBASE_API_KEY` (the Firebase project's Web API key) and `SAT_ALLOWED_UIDS` (comma-separated Firebase UIDs) as secrets using `npx wrangler secret put NAME --config wrangler.family.toml`. Deploy with `npx wrangler deploy --config wrangler.family.toml`. Keep the config with real project settings out of version control.
4. Each student can use **Send password reset** to choose their own password. The first sign-in with an unverified email sends a verification link. After verification, sign in again and wait for **Synced**. Test one account on two devices, then sign out and switch accounts on a shared device to check separation.

The **Parent dashboard** opens from the configured parent's account. It shows the students’ saved study minutes, streaks, skill priorities, section accuracy trends, comparable Bluebook scores, and upcoming calendar dates. New reports sent by a linked student appear under **Problem reports** after the student's next successful cloud save. The parent can mark them reviewed in that browser. The **Automatic sync** panel shows the last successful cloud save. The app prompts for a local backup after a week of unsynced changes, or weekly when using the device-only build.

In results, **Why was my answer wrong?** is available on supported original questions with a saved first wrong answer. Record confidence and wait for sync. The tutor uses the selected answer to choose a reviewed Socratic hint. The worked solution appears after **Reveal worked answer**. From there, **Explain it back** lets students describe their reasoning or ask a follow-up. The family Worker sends the question, selected answer, reviewed solution, confidence, student message and up to one preceding exchange to Workers AI. Avoid personal information. Conversation text stays in tab memory on the client and is never written to D1 by the app. AI feedback can be wrong and never affects grades or mastery. Each saved miss allows three requests per local day, including failed inference attempts. If unavailable, a self-check replaces the AI feedback.

For a new Cloudflare deployment, apply all numbered SQL migrations in order (existing deployments need 0004_tutor_turns.sql for reasoning feedback) and configure `SAT_PARENT_UID`, `SAT_STUDENT_UIDS`, and optional `SAT_STUDENT_LABELS` in addition to the login allowlist. The example configuration binds Cloudflare Workers AI. The tutor can still deliver reviewed hints when the model is unavailable.

If the preview already has study history, export a backup there and import it from the matching student's Cloudflare account. Unfinished practice stays in its original browser tab.

Practice → **Practice recurring mistakes** adds six worked examples and guided exercises across both sections. A completed exercise schedules a fresh timed check. Test-day readiness highlights issues repeated in the same section and module across independent sittings, and shows results from two fresh recovery forms per section when completed.

## Progress checks and demo profiles

Under **Practice → Two-section quick checks**, take the baseline, then complete the follow-up after one or two weeks. Each form uses four Reading and Writing questions and four Math questions with a shared 12-minute timer. The questions stay outside ordinary practice. The comparison shows raw accuracy, unanswered items, and time spent on questions from the first completed fresh sitting. Opening a form uses its fresh exposure. Resume the saved draft to complete that sitting.

**Learn** includes evidence and distractor exercises for Central ideas and details, Text structure and purpose, and Words in context. Each sequence moves from selecting evidence and rejecting a near miss to answering a fresh question independently of prompts.

The parent dashboard shows a next action, recent successful timed transfer checks, and the last dated cloud save. Older records acquire a date on the next successful write. The **Reading and Writing demo** and **Math demo** links open separate browser profiles with synthetic records. Reset affects the current demo profile.

Delayed mastery checks filter known question families, including numeric variants, while ordinary practice can still use those variants. The readiness report links a possible cause for the score gap to one fresh check. Score imports keep the spring 2027 Science Practices and Foundations reporting value separate from the SAT total and section scores.

## Short sets and Desmos

Open **Practice → Build a short set**. Pick one or two skills and 5, 10, or 20 minutes. A focused set stays on the chosen skills. A timed check mixes in other skills so students choose their own approach. The preview counts fresh question families and response formats. When the chosen families run out, use a labelled rehearsal or the official bank.

**Desmos Coach** has 16 techniques, each with a standard and a harder drill. Work through the setup before opening the explanation. Copy individual calculator entries and open the SAT version of Desmos to try them. Math mistake reviews link to relevant techniques. The fresh timed follow-up mixes problems suited to graphing with quick hand methods, then reports clean accuracy and median correct-solve time for the methods the student records.

## Adaptive mastery pilot

Open **Today → Mastery Map** and enable the pilot. Adaptive Mix selects up to ten fresh questions across Math and Reading and Writing. A Weak-Spot Sprint focuses on one skill. The five-minute Desmos and vocabulary options use the existing banks. The daily mixed step uses Adaptive Mix while the pilot is on.

Mastery tiers describe independent practice evidence. Bluebook and official SAT results are the scaled benchmarks. The rating uses authored difficulty labels and ranks available items around a soft expected-accuracy target. Due checks share the existing retest queue. Turning off the pilot restores the standard daily mix. Checks already earned stay scheduled.

Family sync continues to save attempts and revision history. The optional `GET /api/skill-mastery` projection is scoped to the signed-in account. Apply `drizzle/0003_skill_mastery_state.sql` to create the D1 cache before deploying. Parent summaries show mastery for students who enable the pilot.

## Targeted lessons and test-day playbook

Open **Learn → Step-by-step lessons** for percentages, conditional probability, inference scope, and comparisons in evidence. **Start lesson** checks the first move and offers help when you get stuck. Draft lessons can be resumed from Learn or Today in the same browser. After the full practice problem, **Change one thing** asks you to solve two cases before showing how one detail changes the reasoning.

Solving the full practice problem opens a correction check in **Today** after two days. The first clean timed pass schedules a different check five days later. Both checks use reserved questions about the same reasoning step and appear in a mix. **Correction checks** shows the evidence from each pass.

Open **Test-day readiness → Test-day playbook** to compare pacing routines in each section and algebra versus Desmos on linear systems and nonlinear equations. Completed paired trials show accuracy, blanks, and time. Consistent results add a rule to the printable playbook.

## Score planning and advanced practice

- From Today or Progress, open **My score plan**. It uses the latest available official or qualifying Bluebook section benchmarks, recent independent attempts and reported skill gaps. The suggested split and skill priorities feed the rolling daily plan. Practice accuracy is compared across matched skills and difficulty where there is enough evidence.
- From Practice or Learn, open **Reading and Writing coach**. Predict the answer, highlight evidence, compare two options and review the reasons for all four. The grammar drills use a 35-second training goal. Guided answers are recorded separately from independent mastery. The prediction and highlights last only during the exercise.
- From Practice, open **Elite challenge** for a six-question set, a faster flag-and-return drill or a standalone Module 2 rehearsal. Math uses 22 questions in 35 minutes and Reading and Writing uses 27 in 32 minutes. These standalone challenges do not route or estimate scaled scores.
- The initial 600 Elite items cover 50 Math families and 50 Reading and Writing families, each with six related questions. Bands describe training difficulty and have no measured score equivalence. Some variations use the same method with changed values or the same text with a new task. Each set takes at most one per family. Opening a question reserves its family from future independent credit, even across levels. Previously opened questions require rehearsal confirmation when a fresh set cannot be filled.

## Advanced training

The Elite bank now includes 400 additional standalone questions across the 1500 and 1550 bands. There are 100 each for algebra and advanced math, applied math, reading, and writing. The 1,000 questions in the combined bank represent 500 authored families. See [the difficulty review](docs/difficulty-review.md) for the editorial comparison with College Board examples, including limitations.

- **Practice → Endurance training** offers separate progressions for Math and Reading and Writing. The student starts at six questions and advances to 12, 18 and a full module. Advancement requires at least 75% correct without guesses, no blanks, and no late decline or rushing signal. Each set excludes opened families. Use the first and last groups to check pace. The report cannot determine why performance changed.
- **Review answers** lets a student tag a preventable mistake after a miss. Two independent misses with the same issue among the last 60 eligible answers in one section activate a reminder. A right-to-wrong answer change can also trigger a check. A student can clear or change a tag. Full mock submissions omit these reminders.
- **Learn → Visual walkthroughs** offers eight worked examples. Related examples appear after missed or uncertain answers. Where an author marked supporting evidence, answer review can highlight it in the actual passage.

Run `node scripts/audit-stretch.mjs` for the expansion inventory and `npm test` for the regression suite. The training features use the existing sync format and require no new service, account or database migration.
