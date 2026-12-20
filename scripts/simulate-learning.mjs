import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { buildAdaptiveMix } from '../src/adaptive-mix.mjs';
import { adaptiveItems } from '../src/adaptive.mjs';
import { dailyPractice } from '../src/daily-bank.mjs';
import { fitDailySession, minutesByStep } from '../src/daily-coaching.mjs';
import { buildDailyPlan, dailyDue, dailyMix, dailyStepKey, practiceExposure, rankDailySkills } from '../src/daily-session.mjs';
import { hardMathDepth } from '../src/hard-math-depth.mjs';
import { expandedPractice } from '../src/hard-skill-practice.mjs';
import { lessonItems, lessons } from '../src/lessons.mjs';
import { isTrial, mockBank } from '../src/mock.mjs';
import { readingPractice } from '../src/mock-reading.mjs';
import { addDays, emptyState, getReviews, grade, passedRetest, skills } from '../src/model.mjs';
import { distinctQuestionFamilies, questionFamilyKeys, unseenQuestionFamilies } from '../src/question-families.mjs';
import { questions } from '../src/questions.mjs';
import { dailySelection } from '../src/review-coach.mjs';
import { scoreStrategy } from '../src/score-strategy.mjs';
import { classifyAttempt, deriveSkillMastery } from '../src/skill-mastery.mjs';
import { weeklyCoach } from '../src/weekly-coach.mjs';

const beginning = '2026-07-06';
const days = 60;
const math = 'Math';
const reading = 'Reading and Writing';
const sections = [math, reading];
const pace = item => skills[item.skill].section === math ? 95 : 72;
const weights = { Easy: .10, Medium: 0, Hard: -.19 };
const right = outcome => outcome === 'correct' || outcome === 'guess';
const todayMinutes = 20;
const studyDays = 5;
const student = (id, scores, medium, weak, extra) => ({ id, scores, medium, weak, ...extra });
export const profiles = [
  student('1350-stronger-english', [630, 720], [.82, .94], ['systems', 'nonlinearEq', 'equivalent']),
  student('1350-stronger-math', [720, 630], [.94, .82], ['evidence', 'inferences', 'purpose']),
  student('1200-balanced', [600, 600], [.76, .76], ['linearFunctions', 'percentages', 'boundaries', 'transitions']),
  student('1450-stalled', [730, 720], [.94, .93], ['nonlinearFn', 'inferences'], { gain: .15 }),
  student('careless-mistakes', [690, 680], [.94, .94], ['systems', 'boundaries'], { slip: .16 }),
  student('runs-out-of-time', [670, 680], [.91, .92], ['nonlinearEq', 'evidence'], { speed: 1.58 }),
  student('misses-several-days', [650, 670], [.83, .85], ['linearTwo', 'words', 'form'],
    { absences: [7, 8, 9, 10, 11, 21, 22, 43, 44] }),
];

const reviewPractice = [...hardMathDepth.filter(item => !item.reserved), ...questions, ...readingPractice, ...expandedPractice];
const distractorIds = new Set(reviewPractice.map(item => item.id));
const reviewBank = [
  ...hardMathDepth.filter(item => item.reserved),
  ...lessonItems.filter(item => !item.guided),
  ...adaptiveItems.filter(item => item.mode === 'reserve'),
  ...reviewPractice,
];
const lookup = Object.fromEntries([...reviewBank, ...lessonItems, ...dailyPractice].map(item => [item.id, item]));
const lessonSkill = skill => Object.hasOwn(lessons, skill);
const trainingFamilies = new Set(Object.values(lookup).flatMap(questionFamilyKeys));
const sampleMock = form => Object.entries(mockBank(form)).flatMap(([key, items]) =>
  /1$|Upper$/.test(key) ? items.filter(item => !isTrial(key, item.id, form) &&
    questionFamilyKeys(item).every(family => !trainingFamilies.has(family))) : []);

function heldOutPairs() {
  const pairs = [];
  const used = new Set();
  const candidateB = sampleMock('b');
  for (const a of distinctQuestionFamilies(sampleMock('a'))) {
    const familiesA = questionFamilyKeys(a);
    if (familiesA.some(family => used.has(family))) continue;
    const b = candidateB.find(item => item.skill === a.skill && item.level === a.level &&
      Boolean(item.choices) === Boolean(a.choices) &&
      questionFamilyKeys(item).every(family => !used.has(family) && !familiesA.includes(family)));
    if (!b) continue;
    pairs.push([a, b]);
    for (const family of [...familiesA, ...questionFamilyKeys(b)]) used.add(family);
  }
  return pairs;
}

const holdout = heldOutPairs();

function roll(...parts) {
  return createHash('sha256').update(parts.join('/')).digest().readUInt32LE() / 2 ** 32;
}

function responseFor(item, correct) {
  return item.choices ? String(correct ? item.answer : (item.answer + 1) % item.choices.length) :
    String(correct ? item.answer : item.answer + 1);
}

function timedAnswers(items, profile, learning, seed, key, timed) {
  let left = timed ? items.reduce((seconds, item) => seconds + pace(item), 0) : Infinity;
  return items.map((item, index) => {
    const draw = slot => roll(seed, profile.id, key, index, slot);
    const section = sections.indexOf(skills[item.skill].section);
    const knowledge = learning.skills.get(item.skill) ?? 0;
    const p = Math.min(.985, profile.medium[section] + weights[item.level] +
      (profile.weak.includes(item.skill) ? -.19 : 0) + knowledge + (timed ? 0 : .16));
    const slip = Math.max(.02, (profile.slip ?? .045) - learning.routine);
    const ideal = pace(item) * (.56 + .51 * draw('time') + (item.level === 'Hard' ? .14 : 0));
    const seconds = Math.ceil(ideal * Math.max(1, (profile.speed ?? 1) - learning.speed));
    const blank = left < seconds;
    left = Math.max(0, left - seconds);
    const knew = draw('knowledge') < p;
    const careless = timed && knew && draw('execution') < slip;
    const answer = blank ? '' : responseFor(item, knew && !careless);
    const confidence = blank ? 'unknown' : draw('uncertainty') < (knew ? .035 : .30) ? 'low' : 'high';
    const outcome = !answer ? 'skipped' : !grade(item, answer) ? 'miss' : confidence === 'low' ? 'guess' : 'correct';
    return { answer, confidence, outcome, timed, seconds: blank ? 0 : seconds, slow: timed && seconds > pace(item),
      cause: blank ? 'pacing' : careless ? 'execution' : outcome === 'miss' ? 'concept' : '',
      ...(careless ? { blindCorrect: true } : {}) };
  });
}

const learningState = () => ({ skills: new Map(), routine: 0, speed: 0 });

function learn(profile, learning, rows) {
  const gain = profile.gain ?? 1;
  for (const row of rows) {
    if (!row.fresh) continue;
    const before = learning.skills.get(row.skill) ?? 0;
    const change = row.guided ? .029 : row.cause === 'concept' ? .014 : row.outcome === 'correct' ? .005 : 0;
    learning.skills.set(row.skill, Math.min(.24, before + gain * change));
    if (row.cause === 'execution') learning.routine = Math.min(.10, learning.routine + gain * .006);
    if (row.timed && (row.slow || row.cause === 'pacing')) learning.speed = Math.min(.4, learning.speed + gain * .009);
  }
}

function retestOptions(state, mastery, reviews) {
  const exposure = practiceExposure(state);
  const fresh = unseenQuestionFamilies(reviewBank, exposure, lookup);
  const bySkill = Object.groupBy(fresh, item => item.skill);
  const stage = new Map(reviews.map(row => [row.skill, row.stage]));
  const optionsBySkill = new Map();
  return skill => {
    if (optionsBySkill.has(skill)) return optionsBySkill.get(skill);
    const targets = bySkill[skill];
    if (!targets?.length) return [];
    const latest = state.attempts.findLast(row => row.skill === skill && row.masteryReviewDays === 1);
    const preferred = mastery?.[skill].tier === 'exam_ready' ? 'Hard' : latest?.level;
    const target = targets.find(item => item.level === preferred) ?? targets[0];
    const others = new Set();
    const items = [];
    for (const item of fresh) {
      if (!distractorIds.has(item.id) || item.skill === skill || others.has(item.skill) ||
          skills[item.skill].section !== skills[skill].section) continue;
      others.add(item.skill);
      items.push(item);
      if (items.length === 2) break;
    }
    items.splice(stage.get(skill) === 2 ? items.length : Math.min(1, items.length), 0, target);
    optionsBySkill.set(skill, items);
    return items;
  };
}

function nextStep(state, date, adaptive) {
  const due = dailyDue(state, date);
  const ranked = rankDailySkills(state.attempts, date);
  const mastery = adaptive ? deriveSkillMastery(state, date, lookup) : undefined;
  const retest = retestOptions(state, mastery, due);
  const canRetest = skill => retest(skill).length > 0;
  state.dailyPlan = state.dailyPlan?.date === date ? state.dailyPlan :
    buildDailyPlan(date, due, ranked, canRetest, lessonSkill, state);
  const done = new Set(state.runs.filter(row => row.date === date).map(row => row.dailyStep));
  const available = state.dailyPlan.steps.filter(step => done.has(dailyStepKey(step)) ||
    step.kind !== 'retest' || due.some(row => row.skill === step.skill) && canRetest(step.skill));
  const dueSteps = due.filter(row => canRetest(row.skill) && !available.some(step =>
    step.kind === 'retest' && step.skill === row.skill)).map(row => ({ kind: 'retest', skill: row.skill }));
  const strategy = scoreStrategy(state, date);
  for (const section of sections) {
    if (available.some(step => step.kind === 'focus' && skills[step.skill].section === section)) continue;
    const extra = ranked.find(row => skills[row.skill].section === section && lessonSkill(row.skill));
    if (extra) available.push({ kind: 'focus', skill: extra.skill });
  }
  for (const skill of strategy.priorities) {
    if (lessonSkill(skill) && !available.some(step => step.kind === 'focus' && step.skill === skill)) {
      available.push({ kind: 'focus', skill });
    }
  }
  const coach = weeklyCoach(state, date, [...dueSteps, ...available], todayMinutes, { canRetest, strategy });
  const [step] = fitDailySession(coach.steps, state.runs, date, todayMinutes, state);
  return { step, due, mastery, ranked, retest, strategy };
}

function practiceSet(state, date, { step, due, mastery, ranked, retest }) {
  if (step.kind === 'focus') return { items: lessonItems.filter(item => item.skill === step.skill && item.guided) };
  if (step.kind === 'retest') return { items: retest(step.skill) };
  if (mastery) {
    const dueItems = due.flatMap(row => retest(row.skill).filter(item => item.skill === row.skill).slice(0, 1));
    const plan = buildAdaptiveMix(dailyPractice, state, mastery, lookup, dueItems, ranked.slice(0, 6).map(row => row.skill),
      undefined, date);
    return { items: dailySelection(plan.map(row => row.item), plan), plan };
  }
  const mix = dailyMix(dailyPractice, state, state.dailyPlan.steps.filter(row => row.kind === 'focus').map(row => row.skill),
    date, lookup);
  return { ...mix, items: dailySelection(mix.items) };
}

function resultRows(profile, learning, state, date, seed, selection, metrics) {
  const { step, due, mastery } = selection;
  const { items, plan, repeated } = practiceSet(state, date, selection);
  const key = dailyStepKey(step);
  const id = date + '/' + key;
  if (!items.length) return [];
  const roles = new Map(plan?.map(row => [row.item.id, row.role]));
  const guided = step.kind === 'focus';
  const exposure = practiceExposure(state);
  const oldFamilies = unseenQuestionFamilies(items, exposure, lookup);
  const viable = new Set(distinctQuestionFamilies(oldFamilies).map(item => item.id));
  const results = timedAnswers(items, profile, learning, seed, id, !guided);
  return items.map((item, index) => {
    const answer = results[index];
    const fresh = !repeated && !exposure.has(item.id.toLowerCase());
    const independent = fresh && viable.has(item.id) && !guided;
    const row = { ...answer, id: id + '-' + item.id, ref: item.id, skill: item.skill, level: item.level,
      date, fresh, ...(guided ? { guided } : {}), sequenceAt: state.attempts.length + index };
    const dueReview = roles.get(item.id) === 'retest' || step.kind === 'retest' && step.skill === item.skill ?
      due.find(entry => entry.skill === item.skill) : undefined;
    if (dueReview && independent) {
      row.reviewTarget = true;
      if (passedRetest(row)) row.reviewPass = dueReview.stage;
      metrics.retests.push({ date, ...dueReview, passed: Boolean(row.reviewPass) });
    }
    if (mastery && (roles.has(item.id) || dueReview)) {
      const quality = classifyAttempt(row);
      if (row.reviewPass && quality?.kind === 'clean') row.masteryRetest = true;
      else if (quality) {
        const delay = { fragile: 1, miss: 3, high_miss: 2 }[quality.kind];
        if (delay) row.masteryReviewDays = delay;
        else if (item.level === 'Hard' && mastery[item.skill].tier !== 'verified_hard') row.masteryReviewDays = 3;
      }
    }
    if (!guided && !fresh) metrics.repeated++;
    if (!guided && fresh && !viable.has(item.id)) metrics.related++;
    if (step.kind === 'mixed') {
      const tally = metrics.mix[skills[item.skill].section][date < addDays(beginning, 14) ? 0 :
        date >= addDays(beginning, 46) ? 1 : 2];
      tally.total++;
      tally.hard += Number(item.level === 'Hard');
    }
    if (independent) metrics.independent.push(row);
    return row;
  });
}

function assessments(profile, learning, seed, form) {
  return Object.fromEntries(sections.map(section => {
    const items = holdout.filter(([item]) => skills[item.skill].section === section).map(pair => pair[form]);
    const entries = timedAnswers(items, profile, learning, seed, 'holdout/' + section, true);
    return [section, { correct: entries.filter(row => right(row.outcome)).length, total: items.length,
      blanks: entries.filter(row => row.outcome === 'skipped').length }];
  }));
}

function periodAccuracy(entries) {
  return Object.fromEntries(sections.map(section => [section,
    [entries.filter(row => row.date < addDays(beginning, 14)), entries.filter(row => row.date >= addDays(beginning, 46))]
      .map(rows => rows.filter(row => skills[row.skill].section === section))
      .map(rows => ({ correct: rows.filter(row => right(row.outcome)).length, total: rows.length,
        blanks: rows.filter(row => row.outcome === 'skipped').length }))]));
}

export function simulate(profile, adaptive, seed = 'sat-60-day-v1') {
  const [mathScore, readingScore] = profile.scores;
  const state = { ...emptyState(), ...(adaptive ? { masteryEnabled: true } : {}),
    scores: [{ id: 'starting-bluebook', date: beginning, source: 'bluebook', comparable: true,
      form: '1', math: mathScore, reading: readingScore, total: mathScore + readingScore }],
    study: { sessions: studyDays, minutes: todayMinutes } };
  const learning = learningState();
  const start = assessments(profile, learning, seed, 0);
  const untrainedEnd = assessments(profile, learning, seed, 1);
  const metrics = {
    retests: [], independent: [], repeated: 0, related: 0,
    mix: Object.fromEntries(sections.map(section => [section, Array.from({ length: 3 }, () => ({ hard: 0, total: 0 }))])),
  };
  const journal = [];
  for (let day = 0; day < days; day++) {
    const date = addDays(beginning, day);
    if (day % 7 >= studyDays || profile.absences?.includes(day)) continue;
    const activities = [];
    let minutes = 0;
    const dueOnArrival = dailyDue(state, date);
    for (;;) {
      const selection = nextStep(state, date, adaptive);
      const { step } = selection;
      if (!step) break;
      const rows = resultRows(profile, learning, state, date, seed, selection, metrics);
      if (!rows.length) break;
      const key = dailyStepKey(step);
      const kind = { mixed: adaptive ? 'mastery-mix' : 'daily-mix', focus: 'lesson', retest: 'retest' }[step.kind];
      const duration = minutesByStep[step.kind];
      activities.push(key);
      minutes += duration;
      state.attempts.push(...rows);
      state.runs.push({ id: date + '/' + key, date, kind, dailyStep: key, total: rows.length,
        correct: rows.filter(row => right(row.outcome)).length, studySeconds: duration * 60 });
      learn(profile, learning, rows);
    }
    const strategy = scoreStrategy(state, date);
    journal.push({ date, activities, minutes, mathShare: strategy.mathShare, priorities: strategy.priorities, dueOnArrival,
      strategyPatterns: [
        ['checking', 'Practice a checking routine'], ['pacing', 'Practice flag and return'],
      ].filter(([, action]) => strategy.html.includes(action)).map(([pattern]) => pattern) });
  }
  const endDate = addDays(beginning, days - 1);
  const latestMastery = deriveSkillMastery(state, endDate, lookup);
  return { profile: profile.id, scores: profile.scores, adaptive, seed,
    journal, retests: metrics.retests, repeated: metrics.repeated, related: metrics.related,
    mix: metrics.mix, independent: periodAccuracy(metrics.independent), independentItems: metrics.independent.length,
    untouchedSkills: Object.keys(skills).filter(skill => !metrics.independent.some(row => row.skill === skill)),
    endingReviews: getReviews(state.attempts, state.retestDates),
    masteryTiers: Object.fromEntries(Object.entries(Object.groupBy(Object.values(latestMastery), row => row.tier))
      .map(([tier, rows]) => [tier, rows.length])),
    assessment: { start, end: assessments(profile, learning, seed, 1), untrainedEnd },
    loss: { execution: metrics.independent.filter(row => row.cause === 'execution').length,
      pacing: metrics.independent.filter(row => row.cause === 'pacing').length },
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const seed = process.argv[2];
  const results = profiles.flatMap(profile => [false, true].map(adaptive => simulate(profile, adaptive, seed)));
  console.log(JSON.stringify({ days, startDate: beginning, results }, null, 2));
}
