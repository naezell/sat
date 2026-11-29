# SAT Practice Coach

A Math-first study companion for the digital SAT. Use the coach for original drills, mistake analysis, and spaced retests. Use Bluebook for official full-length practice and scaled scores.

## Run locally

Requires Python 3 for the local server and Node.js 22 or later for the tests. There are no dependencies to install.

```sh
npm start
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000) while the server runs. Run `npm test` in another terminal. The app is a static site and uses browser storage. Progress is specific to the browser and URL. Use Export backup and Restore backup under Progress when moving devices.

## First release

- Log a baseline total with or without section scores and adjust the 1510 goal.
- Record a first wrong step, confidence, and prevention cue. Two recent misses or guesses on distinct questions in a skill start a review cycle. Use fresh independent answers for the two review checks.
- Run a 12-question diagnostic or a 22-question, 35-minute original Math rehearsal. Questions cover all four SAT Math domains and include multiple-choice and student-produced responses. The rehearsal supports skipping, revisiting and flagging questions. Results are raw practice counts.
- Use official links in Practice, and record scores from fresh, timed, unpaused, and unassisted Bluebook practice tests to compare them over time.
- Export, restore, and clear local study data.

## Official materials and future full-length rehearsal

Public paper practice tests and the sign-in-based Student Question Bank are available through [College Board](https://satsuite.collegeboard.org/practice). The app links to official resources. Its bank contains original questions, hints, and explanations.

A full-length rehearsal can use the public blueprint of two 27-question Reading and Writing modules at 32 minutes each, two 22-question Math modules at 35 minutes each, and a 10-minute break between sections. An original exam needs reviewed items, alternate second modules, and pilot data to calibrate item difficulty and routing. Keep a custom mock's raw accuracy distinct from Bluebook benchmarks. See [SAT structure](https://satsuite.collegeboard.org/sat/whats-on-the-test/structure) and [College Board scoring](https://satsuite.collegeboard.org/scores/what-scores-mean/how-scores-calculated).
