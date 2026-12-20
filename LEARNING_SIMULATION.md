# 60-day learning simulation

Run from the project directory with Node.js 22 or later.

```sh
node scripts/simulate-learning.mjs > learning-simulation.json
node scripts/simulate-learning.mjs another-seed > learning-simulation-another-seed.json
```

The default seed is `sat-60-day-v1`. Each profile runs through the standard and adaptive versions of Today. The exercise starts on July 6, 2026, uses a 20-minute budget and five weekday sessions, and leaves weekends free. The missed-days profile loses nine weekdays, including one five-day block. The JSON records daily recommendations and activities, early and late accuracy and Hard item counts, due dates and outcomes, and the results on held-out items.

## Method

- The runner calls the production score strategy, daily and weekly planners, daily and adaptive selectors, six-question Today selector, grader, delayed-review queue, and mastery model. It supplies synthetic answers and records first answers, timing, confidence, guidance, and skill exposure. The test harness assembles Today’s normal candidates and uses the ordinary lesson and retest banks. It does not exercise browser interactions, specialist routes, vocabulary, family assignments, or imported reports.
- Each profile’s initial score split drives recommendations. Separate parameters model section knowledge, narrower skill gaps, slips, time consumption, and learning. Fresh practice can change those parameters via a documented rule in the runner. The stalled profile’s learning increments are 15% of the typical rate.
- The held-out sections use trial-excluded items from Forms A and B. Each pair matches skill, difficulty and answer format; any question family in the study banks or another assessment pair is excluded. The runner uses matched random draws for both forms and again on B with the learner’s starting parameters. The two forms are not psychometrically equated.
- The simulation deliberately makes modeled gains possible. Differences are checks of the planner with these inputs, not evidence of real learning gains, SAT points, or how a real learner will respond. The benchmark scores are synthetic inputs and never increase during the run.

## Verification run

The default seed produced 14 runs. Standard uses the default daily planner. Adaptive uses the optional Mastery Map. The accuracy and Hard columns compare the first and last 14 calendar days. Accuracy covers independent answers across both sections. Hard counts cover the mixed portion only.

| Profile | Planner | Study days | Skills missed | Repeated / related | Retests passed / taken | Accuracy | Hard items |
|---|---|---:|---:|---:|---:|---:|---:|
| 1350-stronger-english | Standard | 44 | 0 | 0 / 0 | 32/40 | 54/78 → 71/90 | 31/60 → 40/60 |
| 1350-stronger-english | Adaptive | 44 | 0 | 0 / 0 | 97/125 | 65/84 → 71/90 | 2/60 → 19/60 |
| 1350-stronger-math | Standard | 44 | 0 | 0 / 0 | 33/41 | 55/81 → 72/90 | 28/60 → 41/60 |
| 1350-stronger-math | Adaptive | 44 | 0 | 0 / 0 | 90/126 | 62/78 → 77/90 | 5/60 → 15/60 |
| 1200-balanced | Standard | 44 | 0 | 0 / 0 | 34/42 | 59/84 → 68/90 | 27/60 → 42/60 |
| 1200-balanced | Adaptive | 44 | 0 | 0 / 0 | 84/126 | 59/84 → 64/90 | 2/60 → 15/60 |
| 1450-stalled | Standard | 44 | 0 | 0 / 0 | 31/41 | 67/81 → 71/90 | 30/60 → 34/60 |
| 1450-stalled | Adaptive | 44 | 0 | 0 / 0 | 96/121 | 69/81 → 74/90 | 6/60 → 13/60 |
| careless-mistakes | Standard | 44 | 0 | 0 / 0 | 35/41 | 52/81 → 68/90 | 28/60 → 34/60 |
| careless-mistakes | Adaptive | 44 | 0 | 0 / 0 | 100/125 | 64/81 → 72/90 | 2/60 → 20/60 |
| runs-out-of-time | Standard | 44 | 0 | 0 / 0 | 30/40 | 49/78 → 64/90 | 29/60 → 39/60 |
| runs-out-of-time | Adaptive | 44 | 0 | 0 / 0 | 84/130 | 65/90 → 67/90 | 1/60 → 16/60 |
| misses-several-days | Standard | 35 | 0 | 0 / 0 | 27/32 | 27/36 → 73/90 | 12/30 → 44/60 |
| misses-several-days | Adaptive | 35 | 0 | 0 / 0 | 69/96 | 23/30 → 78/90 | 1/30 → 8/60 |

Across all profiles the runner recorded 5250 independent attempts, 0 related variants and 0 exact repeats in unguided work. 0 retests occurred before their scheduled date. The missed-days profile had fewer opportunities. Adaptive sets included more retests, so their raw accuracy is not directly comparable with standard sets.

The stalled profile continued to receive harder work even as its independent accuracy slipped. In the timing profile, inspect blanks and time alongside accuracy. For a real readiness decision, use a fresh Bluebook result. The simulation checks scheduling, coverage and challenge selection with a fixed seed. It cannot validate the practice cutoffs or establish that one planner teaches better.

## Academic and exam review

The shared lookup includes legacy questions retained for reviewing earlier work. It contains 3,663 distinct IDs, including 2,082 Math and 1,581 Reading and Writing. Of these, 2,184 are multiple choice. The vocabulary deck has a separate 369 cards.

- Math verification uses calculations from printed data, separately derived expected values, and tests of numeric entry limits. See test/math-independent.test.mjs, test/elite-independent.test.mjs and test/full-bank.test.mjs. Solutions for related variants share verification logic. A rate problem with an overlong positive answer was corrected, and film length replaced indivisible units for fractional answers.
- Of the 1,419 earlier verbal questions, 981 were reviewed individually and 438 through common templates. The review corrected ambiguous choices, claims about quantities versus percentages, and vocabulary senses. See test/verbal-audit.test.mjs and its answer fixture.
- C and D add 132 Math and 162 verbal items across all routes. A second pass checked the answers separately from the authors. Some answers or explanations were visible during file inspection, so the review was only partially blind. The checks cover answer integrity and structure. They do not certify every explanation as error-free.
- All four exams follow the [published structure](https://satsuite.collegeboard.org/sat/whats-on-the-test/structure) and [assessment framework](https://satsuite.collegeboard.org/media/pdf/assessment-framework-for-digital-sat-suite.pdf). Each section has two routes, both within domain ranges. Across the Math routes, 29–31 of 40 scored items are multiple choice. Each verbal passage or passage pair has 25–150 whitespace-separated words. The practice thresholds and difficulty labels are editorial. Matching the format cannot establish equivalence with [College Board scoring](https://satsuite.collegeboard.org/scores/what-scores-mean/how-scores-calculated).
- Local Chromium walkthroughs at 375 and 1366 pixels covered the diagnostic entry, mock selection, flagging, reload, simulated timeouts, break, blind review and results. The family build and backup merge were tested locally. Physical iPhone testing, production synchronization and observations with actual students remain outside this review.
