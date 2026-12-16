import { qualifies, testDayDetails } from './test-day-details.mjs';
export const resources = {
  bluebook: 'https://satsuite.collegeboard.org/practice/practice-tests/bluebook',
  myPractice: 'https://mypractice.collegeboard.org/',
  questionBank: 'https://satsuite.collegeboard.org/practice/student-question-bank',
  questionBankSearch: 'https://mypractice.collegeboard.org/questionbank/search',
  satDates: 'https://satsuite.collegeboard.org/sat/dates-deadlines',
  devicePrep: 'https://bluebook.collegeboard.org/students/prepare-your-device',
  deviceLoan: 'https://satsuite.collegeboard.org/sat/device-lending',
  testDay: 'https://satsuite.collegeboard.org/sat/what-to-bring-do/what-to-bring',
  calculatorPolicy: 'https://satsuite.collegeboard.org/sat/what-to-bring-do/calculator-policy',
  khan: 'https://www.khanacademy.org/test-prep/digital-sat',
  desmos: 'https://www.desmos.com/testing',
  satDesmos: 'https://www.desmos.com/testing/collegeboard/graphing',
};

export const domains = {
  algebra: { name: 'Algebra', section: 'Math', skills: {
    linear: 'Linear equations in one variable',
    linearTwo: 'Linear equations in two variables',
    systems: 'Systems of two linear equations',
    inequalities: 'Linear inequalities',
    linearFunctions: 'Linear functions',
  }},
  advanced: { name: 'Advanced Math', section: 'Math', skills: {
    equivalent: 'Equivalent expressions',
    nonlinearEq: 'Nonlinear equations and systems',
    nonlinearFn: 'Nonlinear functions',
  }},
  data: { name: 'Problem-Solving and Data Analysis', section: 'Math', skills: {
    rates: 'Ratios, rates, and proportional relationships',
    percentages: 'Percentages',
    distributions: 'One-variable data and distributions',
    models: 'Two-variable data and models',
    probability: 'Probability and conditional probability',
    inference: 'Inference and margin of error',
    statisticalClaims: 'Evaluating statistical claims: observational studies and experiments',
  }},
  geometry: { name: 'Geometry and Trigonometry', section: 'Math', skills: {
    area: 'Area and volume',
    triangles: 'Lines, angles, and triangles',
    trig: 'Right triangles and trigonometry',
    circles: 'Circles',
  }},
  info: { name: 'Information and Ideas', section: 'Reading and Writing', skills: {
    central: 'Central ideas and details',
    evidence: 'Command of evidence',
    inferences: 'Inferences',
  }},
  craft: { name: 'Craft and Structure', section: 'Reading and Writing', skills: {
    words: 'Words in context',
    purpose: 'Text structure and purpose',
    connections: 'Cross-text connections',
  }},
  expression: { name: 'Expression of Ideas', section: 'Reading and Writing', skills: {
    synthesis: 'Rhetorical synthesis',
    transitions: 'Transitions',
  }},
  conventions: { name: 'Standard English Conventions', section: 'Reading and Writing', skills: {
    boundaries: 'Boundaries',
    form: 'Form, structure, and sense',
  }},
};

export const skills = Object.fromEntries(Object.entries(domains).flatMap(
  ([domain, entry]) => Object.entries(entry.skills).map(([id, label]) => [
    id, { label, domain, domainName: entry.name, section: entry.section },
  ]),
));

export const causes = {
  concept: 'Concept gap',
  setup: 'Setup or interpretation',
  execution: 'Execution or checking',
  method: 'Method or calculator choice',
  pacing: 'Pacing',
};

export const confidence = { low: 'Low', medium: 'Medium', high: 'High', unknown: 'Unrecorded' };
export const outcomes = { correct: 'Correct', miss: 'Missed', guess: 'Correct but unsure', help: 'Needed help', skipped: 'Unanswered' };
export const levels = ['Easy', 'Medium', 'Hard', 'Unknown'];
export const scoreSources = { bluebook: 'Bluebook', official: 'Official SAT', other: 'Other practice' };

export const feedbackCategories = {
  explanation: 'Unclear explanation',
  answer: 'Possible answer key error',
  app: 'App issue',
};

export const emptyState = () => ({ version: 1, goal: 1510, attempts: [], scores: [], runs: [] });
export const uid = () => globalThis.crypto?.randomUUID?.() ??
  Array.from(globalThis.crypto.getRandomValues(new Uint32Array(4)), n => n.toString(16)).join('-');

export function localDate(date = new Date()) {
  const part = n => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${part(date.getMonth() + 1)}-${part(date.getDate())}`;
}

export function addDays(day, days) {
  const date = new Date(`${day}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T12:00:00Z`);
  return Number.isFinite(+parsed) && parsed.toISOString().slice(0, 10) === value;
}

const enumHas = (obj, key) => Object.hasOwn(obj, key);
const cleanText = (value, max) => typeof value === 'string' ? value.trim().slice(0, max) : '';
const inRange = (value, from, to) => Number.isInteger(value) && value >= from && value <= to;
const scaled = (value, from, to) => inRange(value, from, to) && value % 10 === 0;
const nullableSection = value => value === null || scaled(value, 200, 800);
const bool = (value, fallback = false) => typeof value === 'boolean' ? value : fallback;

export function validateState(data) {
  if (!data || data.version !== 1 || !scaled(data.goal, 400, 1600) ||
      !Array.isArray(data.attempts) || !Array.isArray(data.scores) || !Array.isArray(data.runs)) {
    throw new Error('Choose a valid SAT Practice Coach backup.');
  }
  if (data.attempts.length > 20000 || data.scores.length > 2000 || data.runs.length > 2000) {
    throw new Error('This backup has too many records.');
  }
  const attempts = data.attempts.map(record => {
    if (!record || !validDate(record.date) || !enumHas(skills, record.skill) ||
        !enumHas(outcomes, record.outcome) || !cleanText(record.id, 80) || !cleanText(record.ref, 120)) {
      throw new Error('The backup contains an invalid practice record.');
    }
    const pace = record.pace;
    const hasPace = pace && typeof pace.visited === 'boolean' &&
      inRange(pace.first, 0, 2100) && inRange(pace.last, 0, 2100 - pace.first) &&
      ['blank', 'miss', 'correct'].includes(pace.before);
    return {
      id: cleanText(record.id, 80), date: record.date, skill: record.skill, ref: cleanText(record.ref, 120),
      outcome: record.outcome, confidence: enumHas(confidence, record.confidence) ? record.confidence : 'unknown',
      cause: enumHas(causes, record.cause) ? record.cause : '',
      step: cleanText(record.step, 250), cue: cleanText(record.cue, 250),
      level: levels.includes(record.level) ? record.level : 'Unknown',
      ...(record.setupShown === true ? { setupShown: true } : {}),
      ...(Number.isSafeInteger(record.sequenceAt) && record.sequenceAt > 0 ? { sequenceAt: record.sequenceAt } : {}),
      ...(record.masteryRetest === true ? { masteryRetest: true } : {}),
      ...([1, 2, 3].includes(record.masteryReviewDays) ? { masteryReviewDays: record.masteryReviewDays } : {}),
      timed: bool(record.timed), slow: bool(record.slow), fresh: bool(record.fresh, true),
      ...(record.guided === true ? { guided: true } : {}),
      ...(['independent', 'setup-helped', 'needs-followup', 'unresolved'].includes(record.diagnosis) ?
        { diagnosis: record.diagnosis, setupShown: record.setupShown === true, alternate: record.alternate === true } : {}),
      ...(validDate(record.alternateReviewedOn) && record.alternateReviewedOn >= record.date && record.diagnosis ?
        { alternateReviewedOn: record.alternateReviewedOn } : {}),
      ...(inRange(record.reviewPass, 1, 2) ? { reviewPass: record.reviewPass } : {}),
      ...(record.reviewTarget === true ? { reviewTarget: true } : {}),
      ...(['target', 'sign', 'entry', 'boundary', 'scope', 'relationship', 'none'].includes(record.checkIssue) ?
        { checkIssue: record.checkIssue } : {}),
      ...(['desmos', 'entry', 'distractor'].includes(record.precision) ? { precision: record.precision } : {}),
      ...(cleanText(record.assignmentId, 80) ? { assignmentId: cleanText(record.assignmentId, 80) } : {}),
      ...(record.transferCheck === true ? { transferCheck: true } : {}),
      ...(record.focusedCheck === true ? { focusedCheck: true } : {}),
      ...(record.trial === true ? { trial: true } : {}),
      ...(inRange(record.hintsUsed, 1, 2) ? { hintsUsed: record.hintsUsed } : {}),
      ...(validDate(record.repairedOn) && record.repairedOn >= record.date ? { repairedOn: record.repairedOn } : {}),
      ...(cleanText(record.work, 250) ? { work: cleanText(record.work, 250) } : {}),
      ...(['algebra', 'desmos', 'both'].includes(record.strategy) ? { strategy: record.strategy } : {}),
      ...(inRange(record.seconds, 0, 2100) ? { seconds: record.seconds } : {}),
      ...(hasPace ? { pace: { visited: pace.visited, first: pace.first, last: pace.last, before: pace.before } } : {}),
      ...(['setup', 'method', 'calculator', 'evidence', 'checking', 'pacing'].includes(record.paceNote) ? { paceNote: record.paceNote } : {}),
      ...(typeof record.response === 'string' ? { response: cleanText(record.response, 30) } : {}),
      ...(typeof record.initialResponse === 'string' ? { initialResponse: cleanText(record.initialResponse, 30) } : {}),
    };
  });
  const scores = data.scores.map(record => {
    if (!record || !validDate(record.date) || !enumHas(scoreSources, record.source) ||
        !cleanText(record.id, 80) || !(record.total === null || scaled(record.total, 400, 1600)) ||
        !nullableSection(record.math) || !nullableSection(record.reading) ||
        (record.total === null ? (record.math === null) === (record.reading === null) :
          (record.math !== null && record.reading !== null && record.math + record.reading !== record.total) ||
          [record.math, record.reading].some(value => value !== null && !scaled(record.total - value, 200, 800)))) {
      throw new Error('The backup contains an invalid score.');
    }
    return {
      id: cleanText(record.id, 80), date: record.date, source: record.source, total: record.total,
      math: record.math, reading: record.reading, form: cleanText(record.form, 80),
      comparable: record.testDay && record.source === 'bluebook' ? qualifies(testDayDetails(record.testDay)) : bool(record.comparable),
      ...(record.testDay && record.source !== 'other' ? { testDay: testDayDetails(record.testDay) } : {}),
      ...(record.domainSignals && typeof record.domainSignals === 'object' ? {
        domainSignals: Object.fromEntries(Object.entries(record.domainSignals).filter(([key, signal]) =>
          enumHas(domains, key) && ['focus', 'watch', 'strength'].includes(signal))),
      } : {}),
    };
  });
  const validStep = step => step?.kind === 'mixed' ||
    (['retest', 'focus'].includes(step?.kind) && typeof step.skill === 'string' && enumHas(skills, step.skill));
  const plan = data.dailyPlan;
  const dailyPlan = validDate(plan?.date) && Array.isArray(plan.steps) && plan.steps.length > 0 &&
    plan.steps.length <= 6 && plan.steps.every(validStep) && plan.steps.at(-1).kind === 'mixed' &&
    plan.steps.slice(0, -1).every(step => step.kind !== 'mixed') &&
    new Set(plan.steps.map(step => step.kind + ':' + step.skill)).size === plan.steps.length ?
    { date: plan.date, steps: plan.steps.map(({ kind, skill }) => kind === 'mixed' ? { kind } : { kind, skill }) } : undefined;
  const runs = data.runs.map(record => {
    const adaptive = ['systems', 'nonlinearEq', 'equivalent', 'nonlinearFn'].includes(record?.adaptive?.skill) &&
      ['setup', 'concept', 'execution', 'pacing', 'variation'].includes(record.adaptive.mode);
    const mock = ['lower', 'upper'].includes(record?.mock?.reading) && ['lower', 'upper'].includes(record?.mock?.math);
    if (!record || !validDate(record.date) || !cleanText(record.id, 80) ||
        (record.mock !== undefined && !mock) ||
        (mock ? record.total !== 90 : !inRange(record.total, 1, 50)) ||
        !inRange(record.correct, 0, record.total) ||
        !inRange(record.flagged, 0, record.total) ||
        !inRange(record.flaggedCorrect, 0, Math.min(record.correct, record.flagged)) ||
        !inRange(record.recovered, 0, record.flaggedCorrect)) {
      throw new Error('The backup contains an invalid drill result.');
    }
    const [dailyKind, dailySkill, extra] = typeof record.dailyStep === 'string' ? record.dailyStep.split(':') : [];
    const dailyStep = (record.dailyStep === 'mixed' && ['daily-mix', 'mastery-mix'].includes(record.kind)) ||
      (!extra && ((record.kind === 'lesson' && dailyKind === 'focus') || (record.kind === 'retest' && dailyKind === 'retest')) &&
        validStep({ kind: dailyKind, skill: dailySkill }));
    return {
      id: cleanText(record.id, 80), date: record.date, title: cleanText(record.title, 80),
      total: record.total, correct: record.correct, flagged: record.flagged,
      flaggedCorrect: record.flaggedCorrect, recovered: record.recovered,
      ...(inRange(record.studySeconds, 0, 14400) ? { studySeconds: record.studySeconds } : {}),
      ...(dailyStep ? { dailyStep: record.dailyStep } : {}),
      ...(['diagnostic', 'module', 'hard-math', 'review', 'lesson', 'reading', 'reading-module', 'retest', 'mock', 'pacing', 'adaptive', 'calc-lesson', 'calc-mix', 'calc-compare', 'coach-check', 'hard-skill', 'reading-diagnostic', 'balanced-diagnostic', 'progress-baseline', 'progress-followup', 'recovery-sprint', 'clinic', 'transfer', 'coach-mix', 'daily-mix', 'mastery-mix', 'mastery-sprint', 'mastery-desmos', 'mixed-transfer', 'accuracy-trial', 'warm-up', 'method-lab', 'short-check', 'short-study', 'comeback'].includes(record.kind) ? { kind: record.kind } : {}),
      ...(record.kind === 'reading-module' && !record.repeated && ['linear', 'grammar'].includes(record.readingOrder) &&
        inRange(record.orderBlank, 0, record.total) ? { readingOrder: record.readingOrder, orderBlank: record.orderBlank } : {}),
      ...(record.kind === 'reading-module' && ['a', 'b', 'hard'].includes(record.readingForm) ?
        { readingForm: record.readingForm, repeated: bool(record.repeated) } : {}),
      ...(['hard-math', 'reading-diagnostic', 'balanced-diagnostic', 'progress-baseline', 'progress-followup', 'recovery-sprint', 'daily-mix', 'short-check', 'short-study'].includes(record.kind) ? { repeated: bool(record.repeated) } : {}),
      ...(record.accuracy && ['routine', 'usual', 'flagged', 'recovery'].includes(record.accuracy.form) &&
        ['math', 'reading'].includes(record.accuracy.section) && ['blank', 'recovered', 'reversed'].every(k =>
          inRange(record.accuracy[k], 0, record.total)) ? { accuracy: {
        ...(record.accuracy.round === 2 && record.accuracy.form !== 'routine' ? { round: 2 } : {}),
        form: record.accuracy.form, section: record.accuracy.section, blank: record.accuracy.blank,
        recovered: record.accuracy.recovered, reversed: record.accuracy.reversed, reviewed: record.accuracy.reviewed === true,
      } } : {}),
      ...(record.reviewLeft && typeof record.reviewLeft === 'object' ? {
        reviewLeft: Object.fromEntries(Object.entries(record.reviewLeft).filter(([key, seconds]) =>
          ['session', 'reading1', 'reading2Lower', 'reading2Upper', 'math1', 'math2Lower', 'math2Upper'].includes(key) &&
          inRange(seconds, 0, 2100))),
      } : {}),
      ...(['diagnostic', 'repair', 'retest'].includes(record.walkStage) ? { walkStage: record.walkStage } : {}),
      ...(['intersections', 'systems', 'tables', 'choice', 'mixed', 'regression', 'identity'].includes(record.calculatorTopic) ? { calculatorTopic: record.calculatorTopic } : {}),
      ...(mock ? { mock: { reading: record.mock.reading, math: record.mock.math },
        ...(record.mockForm === 'a' || record.mockForm === 'b' ? { mockForm: record.mockForm } : {}),
        ...([2, 3, 4].includes(record.mockRevision) ? { mockRevision: record.mockRevision } : {}),
        ...(record.repeated === true ? { repeated: true } : {}) } : {}),
      ...(record.kind === 'adaptive' && adaptive ? { adaptive: { skill: record.adaptive.skill, mode: record.adaptive.mode } } : {}),
    };
  });
  const reports = data.questionFeedback;
  if (reports !== undefined && (!Array.isArray(reports) || reports.length > 2000)) {
    throw new Error('The backup contains invalid question feedback.');
  }
  const questionFeedback = reports?.map(record => {
    if (!record || !validDate(record.date) || !enumHas(feedbackCategories, record.category) ||
        !cleanText(record.id, 80) || !cleanText(record.question, 120)) {
      throw new Error('The backup contains invalid question feedback.');
    }
    return {
      id: cleanText(record.id, 80), date: record.date, question: cleanText(record.question, 120),
      category: record.category, context: cleanText(record.context, 80), note: cleanText(record.note, 500),
      ...(record.shareWithParent === true ? { shareWithParent: true } : {}),
    };
  });
  for (const records of [attempts, scores, runs, questionFeedback ?? []]) {
    if (new Set(records.map(record => record.id)).size !== records.length) {
      throw new Error('The backup contains duplicate records.');
    }
  }
  const study = data.study;
  if (study !== undefined && (!study || !inRange(study.sessions, 3, 5) ||
      !(study.testDate === '' || validDate(study.testDate)))) {
    throw new Error('The backup contains invalid study settings.');
  }
  const walk = data.walkthrough;
  let walkthrough;
  if (walk !== undefined) {
    const optionalDate = date => date === '' || validDate(date);
    if (!walk || !validDate(walk.started) || !optionalDate(walk.due) || !optionalDate(walk.completed) ||
        typeof walk.diagnosticId !== 'string' || typeof walk.repairId !== 'string' ||
        typeof walk.lastRetestId !== 'string' || (walk.skill !== '' && !enumHas(skills, walk.skill)) ||
        (walk.diagnosticId && !walk.skill) || (walk.repairId && (!walk.due || !walk.diagnosticId)) ||
        (walk.completed && (!walk.lastRetestId || !walk.repairId)) ||
        (walk.openedRetests !== undefined && (!Array.isArray(walk.openedRetests) || walk.openedRetests.length > 100 ||
          walk.openedRetests.some(ref => !cleanText(ref, 120))))) {
      throw new Error('The backup contains invalid first-session progress.');
    }
    walkthrough = {
      started: walk.started, skipBaseline: bool(walk.skipBaseline),
      diagnosticId: cleanText(walk.diagnosticId, 80), skill: walk.skill,
      repairId: cleanText(walk.repairId, 80), due: walk.due,
      lastRetestId: cleanText(walk.lastRetestId, 80), completed: walk.completed,
      openedRetests: [...new Set((walk.openedRetests ?? []).map(ref => cleanText(ref, 120)))],
    };
  }
  const calculatorSeen = data.calculatorSeen;
  if (calculatorSeen !== undefined && (!Array.isArray(calculatorSeen) || calculatorSeen.length > 100 ||
      calculatorSeen.some(ref => typeof ref !== 'string' || !/^calc-(?:mixed-[1-9][0-9]*|repair-(?:equivalent|nonlineareq|nonlinearfn|systems)-[1-4])$/.test(ref)))) {
    throw new Error('The backup contains invalid calculator practice history.');
  }
  const opened = data.readingModuleOpened;
  const overrides = data.retestDates;
  if (overrides !== undefined && (!Array.isArray(overrides) || overrides.length > 300 ||
      overrides.some(row => !row || !enumHas(skills, row.skill) || ![1, 2].includes(row.stage) ||
        !validDate(row.original) || !validDate(row.date)))) throw new Error('The backup contains invalid retest dates.');
  const officialForms = Array.isArray(data.officialForms) ? data.officialForms.filter(row => row &&
    cleanText(row.form, 70) && ['fresh', 'opened', 'completed'].includes(row.status) && validDate(row.date))
    .slice(-300).map(row => ({ form: cleanText(row.form, 70), status: row.status, date: row.date })) : undefined;
  const officialAssignments = Array.isArray(data.officialAssignments) ? data.officialAssignments.filter(row => row &&
    cleanText(row.id, 80) && enumHas(skills, row.skill) && ['Easy', 'Medium', 'Hard'].includes(row.level) && validDate(row.date))
    .slice(-300).map(row => ({ id: cleanText(row.id, 80), skill: row.skill, level: row.level, date: row.date,
      ...(row.level === 'Hard' && inRange(row.batchSize, 1, 30) ? { batchSize: row.batchSize,
        ...(row.calibration === true ? { calibration: true } : {}) } : {}),
      ...(validDate(row.completed) && row.completed >= row.date ? { completed: row.completed } : {}) })) : undefined;
  const bluebookCheckpoints = Array.isArray(data.bluebookCheckpoints) ? data.bluebookCheckpoints.filter(row =>
    validDate(row?.target) && validDate(row.scheduled) && validDate(row.actualDate) && row.actualDate <= row.target &&
    [91, 70, 49, 28, 14, 7].some(offset => addDays(row.target, -offset) === row.scheduled) &&
    cleanText(row.form, 70) && inRange(row.finishedAt, 1, 253402300799999)).slice(-100).map(row => ({
      target: row.target, scheduled: row.scheduled, actualDate: row.actualDate, form: cleanText(row.form, 70), finishedAt: row.finishedAt,
      ...(inRange(row.debriefedAt, row.finishedAt, 253402300799999) ? { debriefedAt: row.debriefedAt } : {}),
    })) : undefined;
  const calendarChecks = data.calendarChecks && typeof data.calendarChecks === 'object' ? Object.fromEntries(
    Object.entries(data.calendarChecks).filter(([key, row]) => {
      const [date, id, extra] = key.split('/');
      return extra === undefined && validDate(date) &&
        ['device-check', 'device-loan', 'registration', 'exam-setup', 'ticket', 'photo-id', 'charge', 'calculator'].includes(id) &&
        typeof row?.checked === 'boolean' && inRange(row.at, 1, 253402300799999);
    }).slice(-200).map(([key, row]) => [key, { checked: row.checked, at: row.at }])) : undefined;
  const vocabReviews = Array.isArray(data.vocabReviews) ? data.vocabReviews.filter(row =>
    row && typeof row.word === 'string' && /^[a-z]{1,32}$/.test(row.word) &&
    validDate(row.date) && typeof row.correct === 'boolean' && inRange(row.seconds, 0, 60))
    .slice(-2500).map(row => ({ id: row.word + '/' + row.date, word: row.word, date: row.date,
      correct: row.correct, seconds: row.seconds })) : undefined;
  const activity = Array.isArray(data.activity) ? data.activity.filter(row => row &&
    typeof row.id === 'string' && /^[a-z0-9-]{1,80}$/i.test(row.id) &&
    ['practice', 'comeback', 'lesson', 'rehearsal', 'retest'].includes(row.kind) &&
    ['incomplete', 'finished', 'ended'].includes(row.status) &&
    inRange(row.at, 1, 253402300799999) && inRange(row.total, 1, 50) && inRange(row.position, 1, row.total))
    .sort((a, b) => b.at - a.at).slice(0, 30).map(({ id, kind, status, at, total, position, skill, stage, answered }) =>
      ({ id, kind, status, at, total, position, ...(inRange(answered, 0, total) ? { answered } : {}), ...(enumHas(skills, skill) ? { skill } : {}),
        ...(['example', 'contrast', 'application', 'complete', 'break', 'reading1', 'reading2Lower', 'reading2Upper',
          'math1', 'math2Lower', 'math2Upper'].includes(stage) ? { stage } : {}) })) : undefined;
  return { version: 1, goal: data.goal, attempts, scores, runs,
    ...(activity ? { activity } : {}),
    ...(data.mathGoal === null || scaled(data.mathGoal, 200, 800) && scaled(data.goal - data.mathGoal, 200, 800) ?
      { mathGoal: data.mathGoal } : {}),
    ...(vocabReviews ? { vocabReviews: [...new Map(vocabReviews.map(row => [row.id, row])).values()] } : {}),
    ...(bluebookCheckpoints ? { bluebookCheckpoints: [...new Map(bluebookCheckpoints.map(row =>
      [row.target + '/' + row.scheduled, row])).values()] } : {}),
    ...(calendarChecks ? { calendarChecks } : {}),
    ...(dailyPlan ? { dailyPlan } : {}),
    ...(data.restDays && typeof data.restDays === 'object' ? { restDays: Object.fromEntries(
      Object.entries(data.restDays).filter(([date, row]) => validDate(date) &&
        typeof row?.resting === 'boolean' && inRange(row.at, 1, 253402300799999)).sort().slice(-400)
      .map(([date, { resting, at }]) => [date, { resting, at }])) } : {}),
    ...(Array.isArray(data.retestOpened) ? { retestOpened: [...new Set(data.retestOpened.filter(id =>
      typeof id === 'string' && /^[a-z][a-z0-9-]{1,79}$/.test(id)))].slice(0, 1500) } : {}),
    ...(inRange(data.weeklyGoal, 30, 1200) ? { weeklyGoal: data.weeklyGoal } : {}),
    ...(officialForms ? { officialForms } : {}),
    ...(officialAssignments ? { officialAssignments } : {}),
    ...(Array.isArray(data.labOpened) ? { labOpened: [...new Set(data.labOpened.filter(id =>
      typeof id === 'string' && /^(?:pattern-guide-[a-z-]+|recovery-(?:read|math)(?:-second)?-[0-9]+)$/.test(id) ||
        typeof id === 'string' && /^(?:lab-(?:diagnose|transfer)-[a-z]+|accuracy-(?:round2-)?(?:routine|usual|flagged)-(?:math|reading))-[0-9]+$/.test(id)))].slice(0, 500) } : {}),
    ...(data.accuracyOrder && typeof data.accuracyOrder === 'object' ? { accuracyOrder: Object.fromEntries(
      Object.entries(data.accuracyOrder).filter(([key, val]) => ['math', 'reading'].includes(key) && [0, 1].includes(val))) } : {}),
    ...(Array.isArray(data.pilotOpened) ? { pilotOpened: [...new Set(data.pilotOpened.filter(id =>
      typeof id === 'string' && /^(read-(?:diagnostic|clinic|transfer|proof-guided|proof-retest|reasoning)-[0-9]{2}|teach-[a-z]+-[1-6])$/.test(id)))] } : {}),
    ...(overrides ? { retestDates: overrides.map(({ skill, stage, original, date }) => ({ skill, stage, original, date })) } : {}),
    ...(Array.isArray(data.mockOpened) ? { mockOpened: [...new Set(data.mockOpened.filter(form => ['a', 'a4', 'b', 'b3', 'b4', 'hard'].includes(form)))] } : {}),
    ...(questionFeedback ? { questionFeedback } : {}),
    ...(data.hardMathOpened === true ? { hardMathOpened: true } : {}),
    ...(typeof data.masteryEnabled === 'boolean' ? { masteryEnabled: data.masteryEnabled } : {}),
    ...(Array.isArray(data.coachOpened) ? { coachOpened: [...new Set(data.coachOpened.filter(id =>
      typeof id === 'string' && /^[a-z][a-z0-9-]{1,79}$/i.test(id)))].slice(0, 1500) } : {}),
    ...(Array.isArray(opened) ? { readingModuleOpened: [...new Set(opened.filter(form => ['a', 'b', 'hard'].includes(form)))] } : {}),
    ...(calculatorSeen ? { calculatorSeen: [...new Set(calculatorSeen)] } : {}),
    ...(study ? { study: { testDate: study.testDate, sessions: study.sessions,
      ...([10, 20, 40].includes(study.minutes) ? { minutes: study.minutes } : {}),
      ...(validDate(study.deferredUntil) ? { deferredUntil: study.deferredUntil } : {}) } } : {}),
    ...(walkthrough ? { walkthrough } : {}) };

}

const itemKey = (skill, ref) => `${skill}:${ref.trim().toLowerCase()}`;

export function attemptFreshness(attempts) {
  const seen = new Set();
  return [...attempts].sort((a, b) => a.date.localeCompare(b.date)).map(attempt => {
    const key = itemKey(attempt.skill, attempt.ref);
    const fresh = attempt.fresh && !seen.has(key);
    seen.add(key);
    return { ...attempt, fresh };
  });
}

export function passedRetest(attempt) {
  return attempt.fresh && attempt.timed && attempt.outcome === 'correct' && attempt.confidence !== 'low' &&
    !attempt.guided && !attempt.trial && !attempt.hintsUsed && !attempt.setupShown;
}

export function getReviews(attempts, dates = []) {
  const moved = new Map(dates.map(row => [`${row.skill}/${row.stage}/${row.original}`, row.date]));
  const scheduled = (skill, due, stage) => {
    const date = moved.get(`${skill}/${stage}/${due}`);
    return date ? { skill, due: date, stage, originalDue: due } : { skill, due, stage };
  };
  const bySkill = new Map();
  const timeline = attemptFreshness(attempts).filter(attempt => attempt.fresh && !attempt.trial).flatMap(attempt =>
    attempt.repairedOn ? [attempt, { skill: attempt.skill, date: attempt.repairedOn, repairEvent: true }] : [attempt]);
  timeline.sort((a, b) => a.date.localeCompare(b.date) || Number(Boolean(a.repairEvent)) - Number(Boolean(b.repairEvent)));
  for (const attempt of timeline) {
    const previous = bySkill.get(attempt.skill) ?? { evidence: [], review: null, cleared: false };
    const review = previous.review;
    const earlier = (date, stage = 1) => {
      const proposed = scheduled(attempt.skill, date, stage);
      if (!review || (!review.originalDue && proposed.due < review.due)) previous.review = proposed;
    };
    if (attempt.repairEvent) {
      earlier(addDays(attempt.date, 2));
    } else if (review && attempt.date >= review.due && attempt.reviewPass === review.stage && passedRetest(attempt)) {
      previous.review = review.stage === 1 ? scheduled(attempt.skill, addDays(attempt.date, 5), 2) : null;
      if (!previous.review) {
        previous.evidence = [];
        previous.cleared = true;
      }
    } else if (review && attempt.reviewTarget && attempt.date >= review.due && !attempt.reviewPass) {
      previous.review = scheduled(attempt.skill, addDays(attempt.date, attempt.masteryReviewDays ?? 2), 1);
    } else {
      if (attempt.guided) earlier(addDays(attempt.date, 2));
      const needsWork = ['miss', 'guess', 'help'].includes(attempt.outcome) || attempt.confidence === 'low' ||
        (attempt.outcome === 'skipped' && attempt.transferCheck);
      if (needsWork && !attempt.guided && !attempt.hintsUsed && !attempt.setupShown) {
        previous.evidence = previous.evidence.filter(day => day >= addDays(attempt.date, -21));
        previous.evidence.push(attempt.date);
        if (previous.evidence.length >= 2 || previous.cleared || attempt.transferCheck ||
            (!review && (attempt.outcome === 'guess' || attempt.confidence === 'low'))) {
          earlier(addDays(attempt.date, attempt.masteryReviewDays ?? 2));
        }
      }
      if (attempt.masteryReviewDays) earlier(addDays(attempt.date, attempt.masteryReviewDays));
    }
    bySkill.set(attempt.skill, previous);
  }
  return [...bySkill.values()].map(item => item.review).filter(Boolean).sort(
    (a, b) => a.due.localeCompare(b.due) || skills[a.skill].label.localeCompare(skills[b.skill].label),
  );
}

export function bluebookTrend(scores) {
  const seenForms = new Set();
  return [...scores].filter(record => record.source === 'bluebook').sort(
    (a, b) => a.date.localeCompare(b.date),
  ).filter(record => {
    const form = record.form.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
    const match = form.match(/(?:practice|test|form)*(\d+)$/);
    const key = match ? String(Number(match[1])) : form;
    const include = record.total !== null && record.comparable && key && !seenForms.has(key);
    if (key) seenForms.add(key);
    return include;
  });
}

function parseResponse(response) {
  const parts = response.split('/');
  const numeric = part => /^-?(?:\d+(?:\.\d*)?|\.\d+)$/.test(part);
  if (parts.length === 1 && numeric(parts[0])) return Number(parts[0]);
  if (parts.length === 2 && parts.every(numeric) && Number(parts[1]) !== 0) {
    return Number(parts[0]) / Number(parts[1]);
  }
  return NaN;
}

export function grade(item, response) {
  if (item.choices) return String(response).trim() === String(item.answer);
  const text = String(response).trim().replaceAll('−', '-');
  const actual = parseResponse(text);
  if (!Number.isFinite(actual)) return false;
  if (Math.abs(actual - item.answer) <= 1e-7) return true;

  // The SAT accepts rounded or truncated decimals that fill the answer field.
  const decimals = text.match(/^-?\d*\.(\d+)$/)?.[1];
  const negative = text.startsWith('-');
  if (!decimals || text.length !== (negative ? 6 : 5) || negative !== (item.answer < 0)) return false;
  const scale = 10 ** decimals.length;
  const scaled = Math.abs(item.answer) * scale;
  const tolerance = scaled * Number.EPSILON;
  const truncated = Math.floor(scaled + tolerance) / scale;
  const rounded = Math.floor(scaled + 0.5 + tolerance) / scale;
  return Math.abs(actual) === truncated || Math.abs(actual) === rounded;
}

export function selectItems(bank, kind, attempts, skill) {
  const seen = new Set(attempts.map(attempt => itemKey(attempt.skill, attempt.ref)));
  const pool = bank.map(item => ({ item, seen: seen.has(itemKey(item.skill, item.id)) }));
  const freshFirst = options => [...options].sort((a,b) => Number(a.seen) - Number(b.seen)).map(({item}) => item);
  if (kind === 'review') {
    return freshFirst(pool.filter(entry => entry.item.skill === skill && !entry.seen)).slice(0, 3);
  }
  const limits = kind === 'module'
    ? { algebra: 8, advanced: 7, data: 3, geometry: 4 }
    : { algebra: 4, advanced: 4, data: 2, geometry: 2 };
  const groups = Object.entries(limits).map(([domain, count]) => {
    const choices = pool.filter(entry => skills[entry.item.skill].domain === domain);
    const items = freshFirst(choices);
    const chosen = items.slice(0, count);
    const entries = kind === 'module' ? { algebra: 2, advanced: 2, data: 1, geometry: 1 }
      : { algebra: 1, advanced: 1, data: 1, geometry: 0 };
    const desired = entries[domain];
    for (const item of items.slice(count)) {
      const entryCount = chosen.filter(question => !question.choices).length;
      if (entryCount === desired || Boolean(item.choices) === (entryCount < desired)) continue;
      const replace = chosen.findLastIndex(question => Boolean(question.choices) !== Boolean(item.choices));
      if (replace >= 0) chosen[replace] = item;
    }
    return chosen;
  });
  const ordered = [];
  for (let index = 0; groups.some(group => index < group.length); index++) {
    for (const group of groups) if (group[index]) ordered.push(group[index]);
  }
  return ordered.sort((a, b) => levels.indexOf(a.level) - levels.indexOf(b.level));
}
