import {classroom} from './course-board.mjs';
import { advanceVisual, visualExamples, proofView } from './visual-lessons.mjs';
import { checkingPanel, checkingCues, endurancePicker, endurancePlan, enduranceReport } from './training.mjs';
import { createReadingCoach } from './advanced-reading-coach.mjs';
import { scoreStrategy } from './score-strategy.mjs';
import { elitePlan, challengeView } from './elite-session.mjs';
import { eliteBank } from './question-bank.mjs';
import { weeklyCoach } from './weekly-coach.mjs';
import { notebookView } from './mistake-notebook.mjs';
import { conceptCards, conceptView } from './concept-cards.mjs';
import { blindSample, cardSchedule, dailySelection, secondLook } from './review-coach.mjs';
import { buildAdaptiveMix } from './adaptive-mix.mjs';
import { classifyAttempt, deriveSkillMastery, masteryLabels } from './skill-mastery.mjs';
import { hardMathDepth } from './hard-math-depth.mjs';
import { marchPriorities } from './march-priorities.mjs';
import { scoreBenchmarks, sectionGoals } from './score-benchmarks.mjs';
import { focusedLessons } from './focused-lessons.mjs';
import { answerFocusedQuestion, focusedApplicationAttempt, focusedProgress, focusedQuestion, nextFocusedQuestion, restoreFocusedLesson, startFocusedLesson } from './focused-learning.mjs';
import { testDayPlaybook, freshPlaybookPairs, playbookMethodItems } from './test-playbook.mjs';
import { shortPractice, shortSetMinutes } from './short-practice.mjs';
import { distinctQuestionFamilies, unseenQuestionFamilies } from './question-families.mjs';
import { demoProfiles, demoStudent } from './demo-students.mjs';
import { parentSummary } from './parent-summary.mjs';
import { progressCheckReport, progressForms } from './progress-checks.mjs';
import { reasoningItems } from './reading-reasoning.mjs';
import { mistakePatterns } from './mistake-patterns.mjs';
import { dailyReason, fitDailySession, minutesByStep, quickDebriefNotes, sessionMinutes } from './daily-coaching.mjs';
import { freshMockComparison, mockAudit, mockBlueprintUrl } from './mock-audit.mjs';
import { testDayReport, repeatedTestDayIssues, recoveryTrend } from './test-day.mjs';
import { conditions, debriefSections, obstacles, qualifies, testDayDetails } from './test-day-details.mjs';
import { recoveryItems, recoverySet } from './recovery-sprint.mjs';
import { restoreRun } from './active-run.mjs';
import { methodNames, nextMethodLab } from './math-method-lab.mjs';
import { questionBank as qualityBanks, questionById as quizById, wrongChoiceReason } from './question-bank.mjs';
import { syncCapacity, syncCapacityWarning } from './sync-storage.mjs';
import { dailyPractice, freshHardPractice, hardPracticeSkills } from './daily-bank.mjs';
import { mountPushSettings } from './push-settings.mjs';
import { wordQueue } from './word-review.mjs';
import { backupReminder } from './backup-status.mjs';
import { createFamilySync, setupFamilyAccount, familyRequest } from './family-client.mjs';
import { figureItems } from './figure-practice.mjs';
import { expandedPractice, hardSkillItems } from './hard-skill-practice.mjs';
import { questionFigure } from './question-figures.mjs';
import { bankFilters, batchProgress, bluebookCalendar, calendarSummary, calendarTasks, checkpointRecord,
  finishCheckpoint, nextHardBatch, satDates, satTarget } from './official-cadence.mjs';
import { buildDailyPlan, dailyDue, dailyFreshCounts, dailyMix, dailyStepKey, defaultWeeklyGoal, practiceExposure,
  pauseStudy, rankDailySkills, studySeconds, studySnapshot } from './daily-session.mjs';
import { setRestDay } from './study-allocation.mjs';
import { readinessReport } from './readiness.mjs';
import { readBluebookSummary, readReportFile } from './report-import.mjs';
import { calibrationBatchRows, officialCalibration, officialTransferSkill } from './official-calibration.mjs';
import { officialOutcomes, parseOfficialLog, officialAttempts } from './official-log.mjs';
import { precisionItems, precisionLabels, precisionResult } from './precision-drills.mjs';
import { confidencePatterns, weeklyReview, plateauReport, formInventory } from './coach-reports.mjs';
import { accuracyItems, accuracySet, accuracyForms, accuracySections, pacingRounds, completedPacingPairs, checkIssues } from './accuracy-practice.mjs';
import { diagnosisItems, mixedTransferItems, labAvailable, diagnosisResult, diagnosisPriority, alternateCandidate, transferSet, pendingTransfer } from './skill-lab.mjs';
import { proofRetests, unseenProofRetests } from './reading-proof.mjs';
import { patternLabels, pointLossPatterns, markMethodPractice, markProofPractice } from './march-coaching.mjs';
import { methodRepairItems, methodSkills } from './math-method-repair.mjs';
import { mergeBackups, syncRequest, syncDifferences } from './sync-tools.mjs';
import { auditBank, itemStats, reservedOverlap, bankCoverage } from './content-quality.mjs';
import { practiceProgress } from './practice-progress.mjs';
import {
  resources, domains, skills, causes, confidence, outcomes, levels, scoreSources,
  feedbackCategories, emptyState, uid, localDate, addDays, validateState, attemptFreshness, getReviews, bluebookTrend, grade, passedRetest, selectItems,
} from './model.mjs';
import { questions } from './questions.mjs';
import { lessons, lessonItems, nextLessonChecks, graphDemos, plotGraph } from './lessons.mjs';
import { readingPractice } from './mock-reading.mjs';
import { pacingItems } from './pacing.mjs';
import { desmosCoachLessons } from './desmos-coach-bank.mjs';
import { reviewDesmosDrill } from './desmos-coach.mjs';
import { desmosCourse, calculatorItems, freshCalculatorItems, calculatorMethodStats } from './desmos-course.mjs';
import { firstSession, walkthroughPhase, walkthroughReason, advanceWalkthrough, pickWalkRetest } from './walkthrough.mjs';
import { adaptiveItems, adaptiveModes, adaptiveTopics, adaptivePlan, adaptiveRetests, strategyLabels } from './adaptive.mjs';
import { defaults as studyDefaults, weekPlan, sessionInsights, endVisit } from './study-plan.mjs';
import { mockFormIds, mockBank, mockExposureKey, openedMockBank, previousMockExposure, mockRevision, mockStages, mockFormKey, routeModule, mockSections, isTrial, mockBreakdown } from './mock.mjs';
import {
  speedSections, paceCauses, paceCauseKeys, leavePaceQuestion, startReviewPass, replayForItem, summarizeReplay,
  availableComparisons, comparisonResults,
} from './speed-coach.mjs';
import { firstMoves, calculatorMoves } from './speed-exercises.mjs';
import {
  testDirections, formulaGroups, navigatorItems, toggleChoice, testQuestion,
  limitAnswerEntry, remainingSeconds, timerStatus, addHighlight, highlightParts,
} from './exam-tools.mjs';
import { createCalculatorDock } from './calculator-dock.mjs';
import { marchTest, domainSignals, marchFocus, hadPacingIssue } from './march-plan.mjs';
import { nextReadingTrial, readingOrders, readingSequence, reviewChecks } from './review-strategies.mjs';
import { allReadingModules as readingModules } from './reading-modules.mjs';
import { buildDebrief, debriefModules, debriefResults, scoreValues, bluebookFormKey } from './bluebook-debrief.mjs';
import { readingDiagnostic, readingMoves, readingFocus } from './reading-clinic.mjs';
import { teachingMoves, freshTeachingItems, scaffoldFor } from './teaching.mjs';
import { hardMathItems } from './hard-math-module.mjs';
import { coachSections, repairCues, repairCandidates, coachQueue, selectCoachCheck, selectCrossSection, nextCoachAction } from './coach.mjs';
import { coachItems } from './coach-items.mjs';
import { usesLessonHints, lessonHints, revealLessonHint } from './guided-hints.mjs';

const requestedDemo = new URLSearchParams(location.search).get('demo');
const demo = Object.hasOwn(demoProfiles, requestedDemo) ? requestedDemo : null;
const familyAccount = demo ? null : await setupFamilyAccount();
const demoSuffix = demo ? ':demo:' + demo : '';
const accountKey = key => demo ? key + demoSuffix : familyAccount ? key + ':' + encodeURIComponent(familyAccount.uid) : key;
const dataKey = accountKey('sat-practice-coach-v1');
const runKey = accountKey('sat-practice-coach-active-v1');
const lessonDraftKey = accountKey('sat-practice-coach-lesson-drafts-v1');
const reviewItems = [...hardMathDepth.filter(item => !item.reserved), ...questions, ...readingPractice, ...expandedPractice];
const lessonSkills = new Set(Object.keys(lessons));
const supportedWalkSkills = new Set(Object.keys(lessons));
const walkRetests = [...lessonItems.filter(item => !item.guided), ...adaptiveItems.filter(item => item.mode === 'reserve'), ...questions];
const specs = {
  elite: { title: 'Elite challenge', timed: true },
  'short-check': { title: 'Timed short set', timed: true },
  'short-study': { title: 'Focused short set', seconds: 0 },
  'mastery-mix': { title: 'Adaptive Mix', timed: true },
  'mastery-sprint': { title: 'Weak-Spot Sprint', timed: true },
  'mastery-desmos': { title: 'Five-minute Desmos practice', seconds: 300 },
  'progress-baseline': { title: 'Quick check · Baseline', seconds: 12 * 60 },
  'progress-followup': { title: 'Quick check · Follow-up', seconds: 12 * 60 },
  'balanced-diagnostic': { title: 'Two-section diagnostic', seconds: 17 * 60 },
  'recovery-sprint': { title: 'Flag-and-return recovery sprint', timed: true },
  diagnostic: { title: 'Math diagnostic', seconds: 19 * 60 },
  'reading-diagnostic': { title: 'Reading and Writing diagnostic', seconds: 15 * 60 },
  clinic: { title: 'Practice a misconception', seconds: 0 },
  transfer: { title: 'Independent skill check', timed: true },
  'accuracy-trial': { title: 'Module 1 accuracy practice', timed: true },
  'mixed-transfer': { title: 'Timed mixed follow-up', timed: true },
  'method-lab': { title: 'Math method lab', timed: true },
  'warm-up': { title: 'Test-day warm-up', seconds: 0 },
  'daily-mix': { title: 'Timed mixed practice', timed: true },
  'coach-mix': { title: 'Math and Reading mixed check', timed: true },
  module: { title: 'Math module rehearsal', seconds: 35 * 60 },
  'hard-skill': { title: 'Targeted Hard practice', timed: true },
  'hard-math': { title: 'Harder Math Module 2', seconds: 35 * 60 },
  review: { title: 'Skill review', seconds: 0 },
  lesson: { title: 'Guided practice', seconds: 0 },
  reading: { title: 'Reading and Writing practice', seconds: 11 * 60 },
  'reading-module': { title: 'Reading and Writing module', seconds: 32 * 60 },
  retest: { title: 'Fresh timed retest', timed: true },
  'coach-check': { title: 'Mixed skills check', timed: true },
  mock: { title: 'Full-length mock', seconds: 32 * 60 },
  pacing: { title: 'Math pacing sprint', seconds: 16 * 60 },
  adaptive: { title: 'Adaptive Math drill', seconds: 0 },
  'calc-lesson': { title: 'Desmos skills drill', seconds: 0 },
  'calc-mix': { title: 'Desmos timed mixed set', seconds: 10 * 60 },
  'calc-compare': { title: 'Algebra and Desmos comparison', seconds: 10 * 60 },
};
const root = document.querySelector('#app');
const notice = document.querySelector('#notice');
const feedbackDialog = document.querySelector('#question-feedback');
const feedbackForm = document.querySelector('#question-feedback-form');
const calculatorDock = createCalculatorDock(document.querySelector('#calculator-dock'), document.querySelector('#workspace'), () => {
  if (!run?.tools) return;
  run.tools.calculator = false;
  storeRun();
  syncCalculator();
  root.querySelector('[data-action=test-calculator]')?.focus();
});
let state = demo ? validateState(demoStudent(demo, localDate())) : emptyState();
let run;
let result;
let editing;
let prefillSkill;
let activeLesson;
let focusedSession;
const lessonDrafts = new Map();
try {
  const saved = JSON.parse(localStorage.getItem(lessonDraftKey));
  if (Array.isArray(saved)) for (const entry of saved) {
    const draft = restoreFocusedLesson(entry);
    if (draft) lessonDrafts.set(draft.skill, draft);
  }
} catch { /* An invalid draft does not affect saved practice. */ }

function saveLessonDraft(session, skill = session?.skill) {
  lessonDrafts.delete(skill);
  if (session) lessonDrafts.set(skill, session);
  try { localStorage.setItem(lessonDraftKey, JSON.stringify([...lessonDrafts.values()])); }
  catch { /* Keep the active lesson usable in this tab. */ }
}
let activeGraph;
let calculatorTopic;
let desmosDrill;
let adaptiveFocus;
let showAdaptive = false;
let speedExercise;
let precisionRun;
let assignedSkill;
let shortSettings = { section: 'Math', focus: ['systems'], minutes: 5, mode: 'short-check' };
let coveragePurpose = "Standalone practice";
const diagnosisKey = accountKey('sat-active-first-move-v1');
let diagnosis;
try {
  const saved = JSON.parse(sessionStorage.getItem(diagnosisKey));
  if (saved && diagnosisItems.some(item => item.id === saved.item) &&
      ['move', 'answer', 'rescue', 'done', 'alternate'].includes(saved.phase)) diagnosis = saved;
} catch { /* Start a new first-step check. */ }
function setDiagnosis(next) {
  if (next) sessionStorage.setItem(diagnosisKey, JSON.stringify(next));
  else sessionStorage.removeItem(diagnosisKey);
  diagnosis = next;
}

let pendingHighlight;
let noticeTimer;
let scoreEditing;
let activeRepair;
let resultsFilter = 'all';
let cloud;
let syncBusy = false;
let scheduleFamilySync;
const backupKey = accountKey('sat-backup-status-v1');
const vocabSessionKey = accountKey('sat-word-session-v1');
let backupMeta = { started: Date.now() };
let vocabSession;
let vocabFeedback;
let vocabTimer;
let parentReport;
let parentError;
let parentLoading = false;
const tutorState = new Map();
try { backupMeta = { ...backupMeta, ...JSON.parse(localStorage.getItem(backupKey)) }; } catch {}
try { vocabSession = JSON.parse(sessionStorage.getItem(vocabSessionKey)); } catch {}
function saveBackupMeta() {
  try { localStorage.setItem(backupKey, JSON.stringify(backupMeta)); } catch {}
}
saveBackupMeta();

let qualityOpen = false;
let qualitySearch = '';
let qualityItem = '';
const pilotKey = accountKey('sat-device-pilot-v1');
const pilotSteps = {
  phone: 'Open the private preview on the phone and confirm access with the intended account.',
  practice: 'Complete the activity recommended on Today. Reload and confirm the completed activity is in Progress.',
  save: 'In Progress, check the cloud copy and save or merge the completed practice.',
  laptop: 'Open the private preview on the laptop with the same account. Check the cloud copy and merge it.',
  today: 'Confirm the completed activity appears in Progress, then return to Today and check the next action.',
};
let pilotChecks = [];
try {
  const saved = JSON.parse(localStorage.getItem(pilotKey));
  if (Array.isArray(saved)) pilotChecks = saved.filter(id => Object.hasOwn(pilotSteps, id));
} catch { /* Start with an empty checklist. */ }
const qualityKey = accountKey('sat-quality-work-v1');
let qualityWork = { versions: {}, feedback: {} };
try { qualityWork = JSON.parse(localStorage.getItem(qualityKey)) ?? qualityWork; } catch { /* Use a new local review log. */ }
let lastDebrief;
let debriefCheckpoint;
try {
  const saved = localStorage.getItem(dataKey);
  if (saved) state = validateState(JSON.parse(saved));
} catch {
  flash('Saved records could not be loaded. You can restore a backup from Progress.');
}
let localDraft;
function readRunDraft(storage) {
  try { return storage.getItem(runKey); } catch { return null; }
}
localDraft = readRunDraft(localStorage);
run = restoreRun([localDraft, readRunDraft(sessionStorage)], specs, quizById,
  new Set(state.runs.map(row => row.id)), mockStages);
let draftMoved = false;
window.addEventListener('storage', event => {
  if (event.key !== runKey || event.storageArea !== localStorage || event.newValue === localDraft) return;
  // A different tab has this account's newer timed draft. Freeze this tab
  // until it reloads and reads the saved answers and original deadline.
  if (run) {
    draftMoved = true;
    flash('Timed practice was updated in another tab. Reload this tab to safely resume.');
  } else if (event.newValue) {
    draftMoved = true;
    flash('Timed practice is open in another tab. Reload here to resume it.');
  }
});

function flash(message) {
  notice.textContent = message;
  notice.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { notice.hidden = true; }, 4400);
}

function write(next, fromCloud = false) {
  const validated = validateState(next);
  try {
    localStorage.setItem(dataKey, JSON.stringify(validated));
  } catch {
    throw new Error('This browser could not save your records. Export a backup from Progress and free some space.');
  }
  state = validated;
  if (!fromCloud && familyAccount) {
    backupMeta.unsyncedSince ??= Date.now();
    saveBackupMeta();
    scheduleFamilySync?.();
  }
}

function storeRun() {
  if (draftMoved) return;
  const data = run ? JSON.stringify(run) : null;
  try {
    if (run && runIsTimed(run)) {
      localStorage.setItem(runKey, data);
      localDraft = data;
      sessionStorage.removeItem(runKey);
      return;
    }
    if (localDraft !== null && readRunDraft(localStorage) === localDraft) {
      localStorage.removeItem(runKey);
      localDraft = null;
    }
  } catch { /* Fall back to the current tab when browser storage is full. */ }
  try {
    if (data) sessionStorage.setItem(runKey, data);
    else sessionStorage.removeItem(runKey);
  } catch { /* The open tab can still run the drill. */ }
}

function esc(value = '') {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

const pageNames = ['today', 'practice', 'learn', 'log', 'progress', 'start', 'desmos', 'speed', 'plan', 'coach', 'debrief', 'clinic', 'quality', 'pilot', 'lab', 'accuracy', 'precision', 'weekly', 'official', 'readiness', 'playbook', 'calendar', 'vocabulary', 'family', 'mastery', 'cards', 'notebook', 'strategy', 'reading-coach', 'elite'];
const page = () => pageNames.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'today';
const dateLabel = value => new Intl.DateTimeFormat(undefined, {
  month: 'short', day: 'numeric', year: 'numeric',
}).format(new Date(value + 'T12:00:00'));
const dateTimeLabel = timestamp => new Intl.DateTimeFormat(undefined, {
  month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit',
}).format(new Date(timestamp));
const dayHeader = () => new Intl.DateTimeFormat(undefined, {
  weekday: 'long', month: 'long', day: 'numeric',
}).format(new Date());
const descending = items => [...items].reverse().sort((a, b) => b.date.localeCompare(a.date));
const tagged = (value, className = '') => `<span class="tag ${className}">${esc(value)}</span>`;
const action = (name, label, style = '', data = '') => `<button type="button" class="btn ${style}" data-action="${name}" ${data}>${label}</button>`;
const externalArrow = '<span aria-hidden="true" class="external-arrow"></span>';
const officialLink = (name, label) => `<a href="${resources[name]}" target="_blank" rel="noopener noreferrer">${label} ${externalArrow}</a>`;
const officialButton = (name, label) => `<a class="btn" href="${resources[name]}" target="_blank" rel="noopener noreferrer">${label} ${externalArrow}</a>`;
const reportButton = (id, context) => action('question-feedback', 'Report a question issue', 'quiet',
  `data-id="${esc(id)}" data-context="${esc(context)}"`);
const options = (values, value) => Object.entries(values).map(([id, label]) =>
  `<option value="${esc(id)}"${id === value ? ' selected' : ''}>${esc(label)}</option>`).join('');
const heading = (title, subtitle) => `<div class="intro"><h1>${title}</h1><p class="lead">${subtitle}</p></div>`;

function problemReportList(reports, review = false) {
  return `<ul class="line-list">${reports.map(report => {
    const location = report.question.startsWith('page:') ? report.context || report.question.slice(5) :
      [report.context, report.question].filter(Boolean).join(' · ');
    const reviewed = review && qualityWork.feedback?.[report.id] === true;
    return `<li class="feedback-report"><strong>${esc(feedbackCategories[report.category])}</strong>
      <p class="muted small">${dateLabel(report.date)} · ${esc(location)}${reviewed ? ' · Reviewed' : ''}</p>
      ${report.note ? `<p>${esc(report.note)}</p>` : ''}
      ${review ? action('triage-feedback', reviewed ? 'Reopen report' : 'Mark reviewed', 'quiet', `data-id="${esc(report.id)}"`) : ''}</li>`;
  }).join('')}</ul>`;
}

let focusedSnapshot;
function exactChecks(today = localDate()) {
  if (focusedSnapshot?.state !== state || focusedSnapshot.today !== today) {
    const rows = Object.fromEntries(Object.entries(focusedLessons).map(([skill, lesson]) =>
      [skill, focusedProgress(lesson, state, today, quizById)]));
    focusedSnapshot = { state, today, rows };
  }
  return focusedSnapshot.rows;
}

function reviewSet(skill, includeFocused = true) {
  const exposure = practiceExposure(state);
  for (const form of state.mockOpened ?? []) {
    if (form !== 'hard') for (const item of Object.values(openedMockBank(form)).flat()) exposure.add(item.id);
  }
  for (const form of state.readingModuleOpened ?? []) {
    for (const item of readingModules[form] ?? []) exposure.add(item.id);
  }
  if (state.hardMathOpened) for (const item of hardMathItems) exposure.add(item.id);
  const prior = [...state.attempts, ...[...exposure].map(ref => ({ ref, skill }))];
  const patternCheck = Object.values(mistakePatterns).find(pattern => pattern.skill === skill &&
    state.attempts.some(row => row.ref === pattern.practice.id && row.repairedOn) &&
    !prior.some(row => row.ref === pattern.check.id))?.check;
  const reserved = nextLessonChecks(lessonItems.filter(item => !item.guided), prior, skill);
  const extraReserved = adaptiveRetests(prior, skill);
  const exposed = new Set([...(state.calculatorSeen ?? []), ...prior.map(entry => entry.ref.trim().toLowerCase())]);
  const methodReserve = methodRepairItems.filter(item => item.topic === 'repair-retest' &&
    item.skill === skill && !exposed.has(item.id));
  const hasMethodPractice = state.attempts.some(entry => entry.skill === skill && entry.strategy &&
    methodRepairItems.some(item => item.id === entry.ref && item.topic === 'repair'));
  const readingReserve = state.attempts.some(entry => entry.guided && entry.skill === skill &&
    entry.ref.startsWith('read-proof-guided-')) ? unseenProofRetests({ ...state, attempts: prior }, skill) : [];
  const targets = unseenQuestionFamilies([
    ...(patternCheck ? [patternCheck] : []), ...readingReserve,
    ...(hasMethodPractice ? methodReserve : []), ...hardMathDepth.filter(item => item.reserved && item.skill === skill),
    ...reserved, ...extraReserved,
    ...reviewItems.filter(item => item.skill === skill),
  ], prior.map(row => row.ref), quizById);
  const exact = includeFocused ? exactChecks()[skill] : null;
  const focusedTarget = exact?.due <= localDate() ? exact.target : null;
  if (!focusedTarget && !targets.length) return [];
  if (state.masteryEnabled) {
    const mastery = currentMastery()[skill];
    const latest = state.attempts.findLast(row => row.skill === skill && row.masteryReviewDays === 1);
    const preferred = mastery?.tier === 'exam_ready' ? 'Hard' : latest?.level;
    const match = targets.findIndex(item => item.level === preferred);
    if (match > 0) targets.unshift(...targets.splice(match, 1));
  }
  // One new target per visit preserves a different target for the second delayed check.
  const otherSkills = new Set();
  const seen = new Set(prior.map(entry => entry.ref.trim().toLowerCase()));
  const distractors = unseenQuestionFamilies(reviewItems, exposure, quizById).filter(item => {
    if (item.skill === skill || seen.has(item.id) || otherSkills.has(item.skill) ||
        skills[item.skill].section !== skills[skill].section) return false;
    otherSkills.add(item.skill);
    return true;
  }).slice(0, 2);
  if (focusedTarget) {
    const mix = [...distractors];
    mix.splice(exact.passes.length ? mix.length : Math.min(1, mix.length), 0, focusedTarget);
    return mix;
  }
  if (getReviews(state.attempts, state.retestDates).some(review => review.skill === skill && review.stage === 2)) {
    return [...distractors, targets[0]];
  }
  return distractors.length ? [distractors[0], targets[0], ...distractors.slice(1)] : [targets[0]];
}

function moveRetest(review) {
  return `<details class="retime"><summary>Change retest date</summary>
    <form class="retest-date" data-skill="${review.skill}" data-stage="${review.stage}" data-original="${review.originalDue ?? review.due}">
      <div class="actions"><label class="field">Retest date<input required name="date" type="date" min="${localDate()}"
        value="${review.due < localDate() ? localDate() : review.due}"></label><button class="btn" type="submit">Save retest date</button></div>
      <p class="form-error" role="alert" hidden></p>
    </form></details>`;
}

function queueList(reviews) {
  if (!reviews.length) return '<p class="muted">Recurring mistakes will appear here as skills to retest.</p>';
  return `<ul class="line-list">${reviews.map(review => {
    const skill = skills[review.skill];
    const due = review.due <= localDate();
    const fresh = reviewSet(review.skill).length;
    return `<li><div class="row wrap">
      <div><strong>${esc(skill.label)}</strong><div class="muted small">${esc(skill.domainName)} · Check ${review.stage} of 2</div></div>
      ${tagged(due ? 'Ready to retest' : dateLabel(review.due), due ? 'warm' : '')}
    </div><div class="actions">${lessons[review.skill] ? action('show-lesson', 'Learn the method', '', `data-skill="${review.skill}"`) : ''}
    ${due ? `${fresh ? action('retest', 'Start fresh timed retest', 'primary', `data-skill="${review.skill}"`) : ''}
      ${officialButton('questionBank', 'Find a fresh official question')}
      <a class="btn quiet" href="#log" data-review="${review.skill}">Log a retest</a>` : ''}</div>${moveRetest(review)}</li>`;
  }).join('')}</ul>`;
}

function comparisonChoices(skill) {
  if (skill?.startsWith('playbook:')) return freshPlaybookPairs(state, skill.slice('playbook:'.length));
  return availableComparisons(state.attempts, state.calculatorSeen ?? [], skill);
}

function recommendation(style) {
  if (!run && diagnosis && !['done', 'alternate'].includes(diagnosis.phase)) return {
    title: 'Resume your first-step check',
    detail: 'Your first-step check is open in this tab.',
    button: `<a class="btn ${style}" href="#lab">Resume first-step check</a>`,
  };
  const next = nextCoachAction(state, localDate(), {
    active: run,
    canRetest: skill => reviewSet(skill).length > 0,
    diagnosis: preferred => diagnosisPriority(state, localDate(), preferred),
    transfer: () => pendingTransfer(state, localDate(), skill => transferSet(state, coachItems, skill, quizById).length),
    canCompare: skill => comparisonChoices(skill).length > 0,
    canPracticeProof: skill => freshTeachingItems(state, skill).some(item => item.id.startsWith('read-proof-guided-')),
    freshCount: (section, focus) => coachCheck(section, focus).length,
  });
  if (next.kind === 'resume') return {
    title: run.kind === 'mock' ? 'Resume your full-length mock' : 'Resume your practice',
    detail: 'Your practice is open in this tab.',
    button: `<a class="btn ${style}" href="#practice">Resume practice</a>`,
  };
  if (next.kind === 'retest') {
    const cue = descending(state.attempts).find(item => item.skill === next.skill && item.cue)?.cue;
    return {
      title: 'Retest ' + skills[next.skill].label.toLowerCase(),
      detail: next.inApp ? (cue ? 'Try a fresh question using your prevention cue. ' + cue :
        'Try unfamiliar questions on this skill under a timer.') :
        'Filter for this skill in the official question bank. Log the fresh attempt in Mistake Log afterward.',
      button: next.inApp ? action('retest', 'Start timed retest', style, `data-skill="${next.skill}"`) :
        `<a class="btn ${style}" href="${resources.questionBank}" target="_blank" rel="noopener noreferrer">Find a fresh official question ${externalArrow}</a>`,
    };
  }
  if (next.kind === 'mixed-transfer') return {
    title: 'Try a mixed follow-up',
    detail: 'You passed the delayed checks. See whether you can spot the right approach on a different-looking question in a timed mix.',
    button: action('mixed-transfer', 'Start timed mixed follow-up', style, `data-skill="${next.skill}"`),
  };
  if (next.kind === 'first-step') {
    const fresh = labAvailable(diagnosisItems, state, next.skill).length;
    return fresh ? {
      title: 'Find where your first step goes off track',
      detail: 'Recent answers suggest ' + skills[next.skill].label.toLowerCase() + ' is worth checking. Record your first move, then try the question independently.',
      button: action('start-first-step', 'Start first-step check', style, `data-skill="${next.skill}"`),
    } : {
      title: 'Try a different explanation',
      detail: 'Recent answers suggest ' + skills[next.skill].label.toLowerCase() + ' is still causing trouble. Review another way to approach it.',
      button: action('review-alternate', 'Open alternate explanation', style, `data-skill="${next.skill}"`),
    };
  }
  if (next.kind === 'proof-repair') return {
    title: 'Practice ' + skills[next.skill].label.toLowerCase() + ' from Bluebook',
    detail: next.count + ' Bluebook questions exposed the same pattern. Practice identifying the evidence a choice needs and why tempting choices fall short.',
    button: action('clinic', 'Start guided Reading and Writing repair', style,
      `data-skill="${next.skill}" data-cause="${esc(next.cause)}" data-proof="true"`),
  };
  if (next.kind === 'method-repair') return {
    title: 'Compare two ways to solve ' + skills[next.skill].label.toLowerCase(),
    detail: next.count + ' Bluebook notes flagged the method on this skill. Try one problem with algebra and a matched problem with Desmos.',
    button: action('calc-compare', 'Start matched Math practice', style, `data-skill="${next.skill}"`),
  };
  if (next.kind === 'debrief-lesson') return {
    title: 'Work on a skill from Bluebook',
    detail: next.count + ' missed or guessed questions on ' + skills[next.skill].label.toLowerCase() +
      '. Review the method, then try the guided questions.',
    button: action('show-lesson', 'Open the lesson', style, `data-skill="${next.skill}"`),
  };
  if (next.kind === 'debrief-pacing') return {
    title: 'Practice pacing for ' + coachSections[next.section],
    detail: next.count === 1 ? 'You logged a question that took too long. Practice flagging it and coming back.' :
      'You logged ' + next.count + ' questions that took too long. Practice flagging them and coming back.',
    button: action(next.section === 'math' ? 'pacing' : 'reading', 'Start pacing practice', style, 'data-coach="true"'),
  };
  if (next.kind === 'repair') return {
    title: 'Review a recent question',
    detail: skills[next.entry.skill].label + '. Try it again, then write one thing to do differently next time.',
    button: action('repair-question', 'Review this question', style, `data-id="${esc(next.entry.id)}"`),
  };
  if (next.kind === 'fresh') {
    const firstUse = !(state.attempts.length || state.runs.length || state.coachOpened?.length || state.walkthrough);
    const section = coachSections[next.section];
    return {
      title: firstUse ? 'Start your SAT prep' : 'Try a fresh ' + section + ' check',
      detail: (firstUse ? 'You can start without SAT scores. ' : '') +
        `Answer ${next.count} ${section} questions, then review the answers to see what to practice next.`,
      button: action('coach-check', 'Start ' + next.count + '-question check', style, `data-skill="${next.section}"`),
    };
  }
  return {
    title: 'Try fresh official questions',
    detail: 'Use the official bank to find unfamiliar ' + coachSections[next.section] + ' questions.',
    button: action('assign-official', 'Plan official question practice', style, `data-skill="${next.section === 'reading' ? 'evidence' : 'systems'}"`),
  };
}

function planAction(item) {
  const skill = item.skill;
  if (item.kind === 'review') {
    if (item.date > localDate()) return '';
    if (reviewSet(skill).length) return action('retest', 'Start timed retest', 'primary', `data-skill="${skill}"`);
    return officialButton('questionBank', 'Find a fresh question');
  }
  if (item.kind === 'short-check' && item.section === 'both') return action('coach-mix', 'Start mixed check');
  if (item.kind === 'short-check') return coachCheck(item.section, coachQueue(state, localDate()).focus).length ?
    action('coach-check', 'Start short check', 'primary', `data-skill="${item.section}"`) :
    officialButton('questionBank', 'Open question bank');
  if (item.kind === 'lesson') return action('show-lesson', 'Open lesson', '', `data-skill="${skill}"`);
  if (item.kind === 'official') return action('assign-official', 'Assign official practice', '', `data-skill="${skill ?? ''}"`);
  if (item.kind === 'reading-module') return action('reading-module', 'Start module', '',
    `data-skill="${state.readingModuleOpened?.includes('a') ? 'b' : 'a'}"`);
  return action(item.kind, 'Start practice');
}

function studyPlanView() {
  const setup = state.study ?? studyDefaults;
  const today = localDate();
  const upcoming = weekPlan(state, today, lessonSkills);
  const titles = { 'balanced-diagnostic': 'Two-section diagnostic', 'short-check': 'Short skills check', diagnostic: 'Math diagnostic and review', module: 'Timed Math module and review',
    reading: 'Reading and Writing practice', 'reading-module': 'Timed Reading and Writing module',
    official: 'Official question bank practice', pacing: 'Math pacing sprint and review' };
  return `<h2 class="section-heading">Study settings and extra practice</h2>
    <section class="card">
      <p class="muted">${setup.testDate && setup.testDate >= today ? 'Test date · ' + dateLabel(setup.testDate) : 'The schedule rolls forward each day. Due retests stay in your review queue.'}</p>
      <details><summary>Optional practice outside your daily plan</summary>${upcoming.length ? `<ul class="line-list study-sessions">${upcoming.map(item => `<li>
        <div class="row wrap"><div><strong>${esc(item.kind === 'review' ? 'Fresh retest' : item.kind === 'lesson' ?
          lessons[item.skill].title : titles[item.kind])}</strong>
        <p class="muted small">${item.date === today ? 'Today' : dateLabel(item.date)} · About ${item.minutes} min
          ${item.skill && item.kind !== 'lesson' ? ' · ' + esc(skills[item.skill].label) : ''}</p></div>
        <div class="actions">${planAction(item)}</div></div></li>`).join('')}</ul>` :
        '<p class="muted">Your test date is today. Your review queue and Practice are still available.</p>'}
      </details><details class="plan-settings"><summary>Adjust your schedule</summary>
      <form id="study-form"><div class="fields">
        <label class="field">Next test date<input name="test-date" type="date" min="${today}" value="${setup.testDate >= today ? setup.testDate : ''}"></label>
        <label class="field">Sessions per week<select name="sessions">${options({ 3: '3', 4: '4', 5: '5' }, String(setup.sessions))}</select></label>
        <label class="field">Time per session<select name="minutes">${options({ 0: 'Use suggested lengths', 10: '10 minutes', 20: '20 minutes', 40: '40 minutes' }, String(setup.minutes ?? 0))}</select></label>
        </div><div class="actions"><button class="btn" type="submit">Save study settings</button>
        ${setup.deferredUntil > today ? action('resume-schedule', 'Resume schedule today', 'quiet') :
          action('defer-schedule', 'Move today’s session to tomorrow', 'quiet')}</div>
        <p class="form-error" role="alert" hidden></p></form></details>
    </section>`;
}

function bluebookEvidence(reviews) {
  const patterns = pointLossPatterns(state.attempts, localDate()).slice(0, 2);
  const future = reviews.find(review => review.due > localDate());
  if (!patterns.length && !future) return '';
  return `<section class="card speed-panel"><h2>Practice evidence</h2>
    ${patterns.length ? '<p class="muted small">Patterns from your Bluebook notes over the last 21 days.</p>' : ''}
    ${patterns.length ? `<ul class="line-list">${patterns.map(row => {
      const counts = [[row.misses, 'missed'], [row.guesses, 'guessed'], [row.slow, 'correct but slow']]
        .filter(([count]) => count).map(([count, label]) => count + ' ' + label).join(' · ');
      const date = row.entries.at(-1).date;
      return `<li><strong>${esc(skills[row.skill].label)} · ${esc(patternLabels[row.category])}</strong>
        <p class="muted small">${counts} · Latest ${dateLabel(date)}</p>
        <details><summary>Bluebook questions</summary><ul>${row.entries.map(entry =>
          `<li>${esc(entry.ref)}${entry.repairedOn ? ' · Reviewed' : ''}</li>`).join('')}</ul></details></li>`;
    }).join('')}</ul>` : ''}
    ${future ? `<p><strong>Next delayed check</strong> · ${esc(skills[future.skill].label)} · ${dateLabel(future.due)}</p>
      <p class="muted small">${future.stage === 1 ? 'Try a fresh question independently after the delay.' :
        'The first delayed check passed. A second fresh question will check that the skill held.'}</p>` : ''}
    </section>`;
}

function notebookRetest(skill, level) {
  const levels = ['Easy','Medium','Hard'];
  return reviewSet(skill).some(item => item.skill === skill && levels.indexOf(item.level) >= levels.indexOf(level));
}

function canDailyRetest(skill) {
  return reviewSet(skill).length > 0;
}

function vocabDue(today = localDate()) {
  if (vocabSession?.date === today && Date.now() >= vocabSession.until) return [];
  return wordQueue(state.vocabReviews ?? [], today);
}

function startVocabulary() {
  const today = localDate();
  if (!vocabDue(today).length) return navigate('today');
  if (vocabSession?.date !== today) {
    const now = Date.now();
    vocabSession = { date: today, until: now + 300000, opened: now };
    try { sessionStorage.setItem(vocabSessionKey, JSON.stringify(vocabSession)); } catch {}
  }
  navigate('vocabulary');
  window.scrollTo(0, 0);
}

function vocabularyView() {
  const next = vocabDue()[0];
  const intro = heading('Words in Context', 'Choose the meaning that fits the sentence. This review takes up to five minutes.');
  if (vocabFeedback) return intro + `<section class="card form-card"><h2>${vocabFeedback.correct ? 'Correct' : 'Review this word'}</h2>
    <p><strong>${esc(vocabFeedback.card.word)}</strong> means ${esc(vocabFeedback.card.meaning)} here.</p>
    <p>${esc(vocabFeedback.card.clue)}</p>
    ${next ? action('vocab-next', 'Next word', 'primary') : '<a class="btn primary" href="#today">Back to Today</a>'}</section>`;
  if (!next) return intro + '<section class="card"><p>Your word review is complete for today.</p><a href="#today">Back to Today</a></section>';
  if (vocabSession?.date !== localDate()) return intro + `<section class="card">${action('start-vocabulary', 'Start word review', 'primary')}</section>`;
  const { card, count } = next;
  const choices = [card.meaning, ...card.distractors];
  const rotate = (card.word.length + count) % choices.length;
  const sentence = esc(card.sentences[count % card.sentences.length]).replace(/\{([a-z]+)\}/, '<strong>$1</strong>');
  return intro + `<section class="card form-card"><p class="prompt">${sentence}</p>
    <form id="word-review-form" data-word="${card.word}"><fieldset><legend>What does ${card.word} mean here?</legend>
      ${choices.slice(rotate).concat(choices.slice(0, rotate)).map(choice =>
        `<label class="choice"><input type="radio" name="meaning" value="${esc(choice)}" required> ${esc(choice)}</label>`).join('')}
    </fieldset><div class="actions"><button class="btn primary">Check answer</button><a href="#today">Pause review</a></div></form></section>`;
}

function backupNotice() {
  return backupReminder(backupMeta, Date.now(), Boolean(familyAccount)) ?
    `<section class="card speed-panel"><h2>Time for a backup</h2><p>Export your practice to keep a copy of the records on this device.</p>
    ${action('export', 'Export backup')}</section>` : '';
}

async function loadParentReport() {
  if (!familyAccount?.parent || parentLoading) return;
  parentLoading = true;
  parentError = undefined;
  try { ({ students: parentReport } = await familyRequest('family-report?date=' + localDate(), familyAccount.uid)); }
  catch (error) { parentError = error.message; }
  finally { parentLoading = false; if (page() === 'family') render(); }
}

function parentView() {
  const intro = heading('Parent dashboard', 'Read-only summaries from each student’s last cloud save.');
  if (!demo && !familyAccount?.parent) return intro + '<p>Parent access is required.</p>';
  if (!demo && !parentReport && !parentLoading && !parentError) queueMicrotask(loadParentReport);
  const students = demo ? Object.entries(demoProfiles).map(([profile, name]) => {
    const preview = profile === demo ? state : demoStudent(profile, localDate());
    return { name, ...parentSummary(preview, localDate(),
      new Date(Date.now() - (profile === 'math' ? 9 : 1) * 86400000).toISOString(),
      preview.masteryEnabled ? currentMastery() : undefined) };
  }) : parentReport;
  const accuracy = record => record.total ? `${record.correct}/${record.total} (${Math.round(100 * record.correct / record.total)}%)` : 'No data';
  return intro + `<div class="actions">${demo ? '' : action('refresh-family-report','Refresh summaries')}
      <a href="?demo=reading#today">Reading and Writing demo</a><a href="?demo=math#today">Math demo</a></div>
    ${parentError ? `<p role="alert">${esc(parentError)}</p>` : !students ? '<p role="status">Loading student summaries…</p>' : ''}
    <div class="grid">${(students ?? []).map(student => `<section class="card"><h2>${esc(student.name)}</h2>
      <p><strong>${student.study.minutes}/${student.study.goal} minutes</strong> this week · ${student.study.streak}-day streak</p>
      <p><strong>Next action</strong> · ${esc(student.next)}</p>
      <p class="muted small">${student.savedAt ? 'Last cloud save · ' + dateTimeLabel(student.savedAt) : 'Waiting for a dated cloud save.'}
        ${student.stale ? ' · Over 7 days ago.' : ''}</p>
      <h3>Skills that held up on a fresh timed check</h3>
      <p>${student.held?.length ? student.held.map(esc).join(' · ') : 'No successful transfer checks recorded this week.'}</p>
      <h3>Problem reports</h3>
      ${student.problemReports?.length ? problemReportList(descending(student.problemReports), true) : '<p>No submitted reports yet.</p>'}
      <h3>Independent practice accuracy</h3>
      ${student.sections.map(row => `<p>${esc(row.section)} · ${accuracy(row.current)} last 14 days · ${accuracy(row.previous)} prior 14 days</p>`).join('')}
      <h3>Bluebook practice scores</h3>
      ${student.bluebook.length ? `<ul>${student.bluebook.map(score =>
        `<li>${dateLabel(score.date)} · ${score.total} total · Math ${score.math ?? '—'} · Reading and Writing ${score.reading ?? '—'}</li>`).join('')}</ul>` : '<p>No comparable Bluebook scores yet.</p>'}
      ${student.official ? `<p><strong>Official SAT · ${dateLabel(student.official.date)}</strong> ·
        Total ${student.official.total ?? '—'} · Math ${student.official.math ?? '—'} · Reading and Writing ${student.official.reading ?? '—'}</p>` : ''}
      <h3>This week’s focus</h3>
      ${student.focus?.length ? `<ul>${student.focus.map(row => `<li><strong>${esc(row.skill ? skills[row.skill].label : domains[row.domain].name)}</strong>
        ${row.skill ? ` · ${row.misses} missed · ${row.guesses} guessed · ${row.blanks} blank${row.due ? ' · check due ' + dateLabel(row.due) : ''}` : ' · Section diagnostic suggested'}</li>`).join('')}</ul>` :
        '<p>More practice will establish a focus for the week.</p>'}
      <h3>Top skills to work on</h3>
      ${student.skills.length ? `<ol>${student.skills.map(skill => `<li>${esc(skill)}</li>`).join('')}</ol>` : '<p>More independent practice will establish priorities.</p>'}
      ${student.mastery ? `<h3>Mastery Map</h3><ul>${Object.entries(student.mastery.counts).map(([tier, count]) =>
        `<li>${esc(masteryLabels[tier])} · ${count}</li>`).join('')}</ul>
        ${student.mastery.traps.length ? `<p>Recurring high-confidence misses · ${student.mastery.traps.map(row =>
          esc(row.label) + ' (' + row.count + ')').join(' · ')}</p>` : ''}
        ${student.mastery.upcoming.length ? `<ul>${student.mastery.upcoming.map(row =>
          `<li>${esc(row.label)} · ${dateLabel(row.due)}</li>`).join('')}</ul>` : ''}` : ''}
      <h3>Upcoming dates</h3><p>Target SAT · ${dateLabel(student.sat)}</p>
      ${student.practice ? `<p>Next Bluebook practice · ${dateLabel(student.practice)}</p>` : ''}
      ${student.debrief ? `<p>Bluebook debrief due · ${dateTimeLabel(student.debrief)}</p>` : ''}
      <ul>${student.deadlines.map(row => `<li>${esc(row.title)} · ${dateLabel(row.due)}</li>`).join('')}</ul>
    </section>`).join('')}</div>`;
}

function tutorConversation(report, id, item) {
  const math = skills[item.skill].section === 'Math';
  const turns = report.turns ?? [];
  const left = report.left ?? 3;
  return `<section class="teach-back">
    <h3>Explain it back</h3>
    <p>${math ? 'Which step did you try first, and why?' : 'Which words or rule made your choice seem right?'}</p>
    <div aria-live="polite">${turns.map(turn => `<p><strong>You</strong> · ${esc(turn.text)}</p>
      <p class="coach-reply" tabindex="-1"><strong>${turn.ai ? 'AI coach' : 'Self-check · AI unavailable'}</strong> · ${esc(turn.reply)}</p>`).join('')}</div>
    ${left ? `<form class="explain-answer" data-id="${id}">
      <label class="field">${turns.length ? 'Try again or ask a follow-up' : 'Your reasoning or question'}
      <textarea name="reasoning" rows="3" maxlength="500" required ${report.busy ? 'disabled' : ''}>${esc(report.draft ?? '')}</textarea></label>
      <p class="small muted">Your message and the previous exchange go to Cloudflare AI. Leave out personal details. Check AI feedback against the worked answer.</p>
      <button class="btn" ${report.busy ? 'disabled' : ''}>${report.busy ? 'Checking…' : 'Check my reasoning'}</button>
      <span class="small muted">${left} of 3 replies left today for this answer</span>
    </form>` : '<p>Review the worked answer, then try the same check on your next question.</p>'}
  </section>`;
}

function tutorPanel(entry) {
  const item = quizById[entry.question];
  if (!familyAccount || entry.outcome !== 'miss' || entry.trial || !entry.answer) return '';
  const saved = state.attempts.find(row => row.id === entry.id);
  const firstResponse = saved?.initialResponse ?? (saved?.guided && !saved?.timed ? saved.response : '');
  if (!firstResponse || grade(quizById[entry.question], firstResponse)) return '';
  const id = esc(entry.id);
  const report = tutorState.get(entry.id);
  return `<details class="tutor-panel" data-id="${id}"><summary>Why was my answer wrong?</summary>
    ${passageView(item)}<p class="prompt">${esc(item.prompt)}</p>
    ${saved.confidence === 'unknown' ? `<form class="tutor-confidence" data-id="${id}">
      <label class="field">How confident were you?<select name="confidence" required>
        <option value="">Choose confidence</option><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
      </select></label><button class="btn">Save confidence</button></form>` :
      report?.hint ? '' : action('ask-tutor-hint', report?.busy ? 'Loading hint…' : 'Get a hint', '', `data-id="${id}" ${report?.busy ? 'disabled' : ''}`)}
    ${report?.error ? `<p tabindex="-1" role="alert">${esc(report.error)}</p>` : ''}
    ${report?.hint ? `<p><strong>Your answer</strong> · ${esc(report.choice)}</p>
      <p><strong>${report.ai ? 'AI-selected hint' : 'Reviewed hint'}</strong> · ${esc(report.hint)}</p>
      ${report.explanation ? '' : action('ask-tutor-solution', 'Reveal worked answer', '', `data-id="${id}" ${report.busy ? 'disabled' : ''}`)}` : ''}
    ${report?.explanation ? `<p><strong>Answer</strong> · ${esc(report.answer)}</p><p>${esc(report.explanation)}</p>
      ${report.reason ? `<p>${esc(report.reason)}</p>` : ''}
      ${tutorConversation(report, id, item)}` : ''}
  </details>`;
}

function refreshTutor(id) {
  const entry = result?.items.find(row => row.id === id);
  const panel = [...root.querySelectorAll('.tutor-panel')].find(node => node.dataset.id === id);
  if (!entry || !panel) return;
  const template = document.createElement('template');
  template.innerHTML = tutorPanel(entry);
  const next = template.content.firstElementChild;
  if (!next) return;
  next.open = true;
  panel.replaceWith(next);
  const target = next.querySelector('[role=alert]') ?? [...next.querySelectorAll('.coach-reply')].at(-1)
    ?? next.querySelector('textarea, button:not(:disabled)') ?? next.querySelector('summary');
  if (!tutorState.get(id)?.busy) target?.focus();
}

async function askTutor(id, step, text) {
  const prior = tutorState.get(id) ?? {};
  if (prior.busy || !familyAccount) return;
  const previous = prior.turns?.at(-1);
  const extra = text ? { text, previous: previous && { text: previous.text, reply: previous.reply } } : {};
  tutorState.set(id, { ...prior, draft: text, error: undefined, busy: true });
  refreshTutor(id);
  try {
    const next = await familyRequest('tutor', familyAccount.uid, { id, step, ...extra, zone: Intl.DateTimeFormat().resolvedOptions().timeZone });
    const update = text ? { turns: [...(prior.turns ?? []), { text, reply: next.reply, ai: next.ai }],
      left: next.left ?? 0, draft: undefined } : next;
    tutorState.set(id, { ...prior, ...update, error: undefined, busy: false });
  } catch (error) { tutorState.set(id, { ...prior, draft: text, error: error.message, busy: false, left: text && error.status === 409 ? 0 : prior.left }); }
  if (page() === 'practice' && result) refreshTutor(id);
}

let strategyCache;
function currentStrategy(today = localDate()) {
  if (strategyCache?.state !== state || strategyCache.today !== today) {
    strategyCache = { state, today, plan: scoreStrategy(state, today) };
  }
  return strategyCache.plan;
}

function strategyView() {
  return `${heading('My score plan', 'Use official results to choose your next practice. Your daily plan follows these priorities.')}
    <div class="actions"><a class="btn primary" href="#today">Today’s practice</a>
      <a href="#reading-coach">Reading and Writing coach</a><a href="#elite">Elite challenge</a></div>
    ${currentStrategy().html}`;
}

let eliteSettings = {section:'math', tier:1500};
const eliteVerbal = eliteBank.filter(item => skills[item.skill].section === 'Reading and Writing');
const readingCoach = createReadingCoach({
  items: eliteVerbal,
  getState: () => state,
  onOpen(item) {
    write({ ...state, coachOpened: [...(state.coachOpened ?? []), item.id] });
  },
  saveAttempt(item, answerIndex, seconds) {
    const date = localDate(), id = uid();
    const correct = grade(item, String(answerIndex));
    const duration = Math.min(2100, Math.max(0, Math.round(seconds || 0)));
    const attempt = { id: id + '-' + item.id, ref: item.id, skill: item.skill, level: item.level,
      date, sequenceAt: Date.now(), outcome: correct ? 'correct' : 'miss', response: String(answerIndex),
      confidence: 'unknown', timed: false, guided: true, fresh: false, seconds: duration };
    const summary = { id, date, title: 'Guided reading · ' + skills[item.skill].label, kind: 'reading-coach',
      total: 1, correct: Number(correct), flagged: 0, flaggedCorrect: 0, recovered: 0, studySeconds: duration };
    write({ ...state, attempts: [...state.attempts, attempt], runs: [...state.runs, summary] });
  },
  render(selector) {
    render();
    if (selector) root.querySelector(selector)?.focus();
  },
});

function readingCoachView() {
  if (run) return '<section class="card"><h1>Practice in progress</h1><a class="btn" href="#practice">Return to your active session</a></section>';
  const view = readingCoach.view();
  const current = readingCoach.currentItem();
  return '<h1>Reading and Writing coach</h1>' + view + `<div class="actions">${current ? reportButton(current.id, 'Reading and Writing coach') : ''}
    <a href="#strategy">My score plan</a><a href="#practice">Practice</a></div>`;
}

function eliteDebrief(items, summary) {
  if (!items.length) return '<p>Individual answers are unavailable for this challenge.</p>';
  const independent = items.filter(row => row.fresh);
  const blanks = items.filter(row => row.outcome === 'skipped').length;
  const reversed = items.filter(row => row.pace?.before === 'correct' && row.outcome === 'miss').length;
  const next = blanks ? 'Next time, mark a difficult item and move on sooner. Leave time to answer every question.' :
    reversed ? 'Before changing an answer, name the evidence or calculation that rules it out.' :
    'Review your least certain answer and identify one step to check next time.';
  return `<section class="card"><h2>First pass and return</h2>
    <p>${summary.flagged} flagged · ${summary.recovered} recovered · ${reversed} changed from right to wrong · ${blanks} blank</p>
    <p>${next}</p>
    <p class="muted small">${independent.length} new families · ${items.length - independent.length} related or repeated items. Rehearsal items stay out of independent mastery.</p>
    <div class="actions"><a href="#elite">Another challenge</a><a href="#strategy">My score plan</a></div></section>
    ${sectionSkillReport(skills[items[0].skill].section, items, false)}`;
}


function dailyStatus(today = localDate()) {
  const due = dailyDue(state, today);
  const ranked = rankDailySkills(state.attempts, today);
  const resting = Boolean(state.restDays?.[today]?.resting);
  const saved = state.dailyPlan?.date === today;
  const plan = saved ? state.dailyPlan : buildDailyPlan(today, due, ranked, canDailyRetest, skill => lessonSkills.has(skill), state);
  const alreadyDone = new Set(state.runs.filter(row => row.date === today).map(row => row.dailyStep));
  const available = plan.steps.filter(step => alreadyDone.has(dailyStepKey(step)) ||
    step.kind !== 'retest' || due.some(row => row.skill === step.skill) && canDailyRetest(step.skill));
  const budget = state.study?.minutes ?? 20;
  const vocab = vocabDue(today).length && !state.vocabReviews?.some(row => row.date === today) ? [{ kind: 'vocab' }] : [];
  const newDueSteps = due.filter(row => canDailyRetest(row.skill) && !available.some(step =>
    step.kind === 'retest' && step.skill === row.skill)).map(row => ({ kind: 'retest', skill: row.skill }));
  for (const section of ['Math', 'Reading and Writing']) {
    if (available.some(step => step.kind === 'focus' && skills[step.skill].section === section)) continue;
    const extra = ranked.find(row => skills[row.skill].section === section && lessonSkills.has(row.skill));
    if (extra) available.push({ kind: 'focus', skill: extra.skill });
  }
  const strategy = currentStrategy(today);
  for (const skill of strategy.priorities) {
    if (lessonSkills.has(skill) && !available.some(step => step.kind === 'focus' && step.skill === skill)) {
      available.push({ kind: 'focus', skill });
    }
  }
  const coach = weeklyCoach(state, today, [...newDueSteps, ...available, ...vocab], budget, { canRetest: canDailyRetest, strategy });
  const taper = coach.mode === 'taper';
  const step = fitDailySession(coach.steps, state.runs, today, budget, state)[0];
  const diagnosisOpen = diagnosis && ['move', 'answer', 'rescue'].includes(diagnosis.phase);
  return { due, ranked, saved, plan, step, diagnosisOpen, resting, taper, budget, coach };
}

let masterySnapshot;
function currentMastery(today = localDate()) {
  if (!masterySnapshot || masterySnapshot.state !== state || masterySnapshot.today !== today) {
    masterySnapshot = { state, today, rows: deriveSkillMastery(state, today, quizById) };
  }
  return masterySnapshot.rows;
}

function masteryView() {
  const rows = currentMastery();
  const intro = heading('Mastery Map', 'See which skills you can solve independently and which are ready for a fresh check.');
  return intro + `<div class="actions"><a href="#today">Back to Today</a>
    ${action('mastery-toggle', state.masteryEnabled ? 'Turn off adaptive pilot' : 'Enable adaptive pilot')}</div>
    ${state.masteryEnabled ? `<section class="card"><h2>Choose a practice session</h2>
      <div class="actions">${action('mastery-mix', 'Adaptive Mix · Up to 10 questions', 'primary')}
      ${action('mastery-desmos', 'Five-minute Desmos practice')} ${action('start-vocabulary', 'Five-minute Vocabulary review')}</div>
      <form id="mastery-sprint"><label class="field">Weak-Spot Sprint
      <select name="skill">${options(Object.fromEntries(Object.entries(skills).map(([key, row]) => [key, row.label])),
        rankDailySkills(state.attempts, localDate()).find(row => row.errors)?.skill)}</select></label>
      <button class="btn" type="submit">Start up to four fresh questions</button></form></section>` : ''}
    ${['Reading and Writing', 'Math'].map(section => `<section class="card"><h2>${section}</h2>
      <div class="table-wrap"><table><thead><tr><th scope="col">Skill</th><th scope="col">Practice evidence</th>
      <th scope="col">Independent attempts</th><th scope="col">Next check</th></tr></thead>
      <tbody>${Object.entries(rows).filter(([key]) => skills[key].section === section).map(([key, row]) =>
        `<tr><th scope="row">${esc(skills[key].label)}</th><td>${esc(masteryLabels[row.tier])}</td>
        <td>${row.attemptCount}</td><td>${row.nextRetestDueAt ? dateLabel(row.nextRetestDueAt) : '—'}</td></tr>`).join('')}</tbody></table></div></section>`).join('')}`;
}

function startDailySession() {
  if (run) {
    run.dailyResume = true;
    storeRun();
    return navigate('practice');
  }
  const { saved, plan, step, diagnosisOpen } = dailyStatus();
  if (diagnosisOpen) return navigate('lab');
  if (!step) return navigate('today');
  if (step.kind === 'warm-up') return start('warm-up');
  try {
    if (!saved) write({ ...state, dailyPlan: plan });
  } catch (error) { return flash(error.message); }
  if (step.kind === 'vocab') return startVocabulary();
  const kind = { retest: 'retest', focus: 'lesson', mixed: state.masteryEnabled ? 'mastery-mix' : 'daily-mix' }[step.kind];
  start(kind, step.skill, undefined, false, '', false, step);
  window.scrollTo(0, 0);
  if (page() === 'practice' && run) root.querySelector('#prompt')?.focus({ preventScroll: true });
}

function dailyGap(today) {
  const { official, bluebook, practice } = scoreBenchmarks(state.scores, today);
  const goals = sectionGoals(state);
  const benchmark = (row, title) => row ? `<li><strong>${title} · ${dateLabel(row.date)}${row.math == null || row.reading == null ? ' · Partial record' : ''}</strong>
    <p>${row.total == null ? '' : row.total + ' total · '}Math ${row.math ?? '—'} · Reading and Writing ${row.reading ?? '—'}</p></li>` : '';
  const basis = official?.total != null ? official : bluebook;
  const gap = basis ? Math.max(0, state.goal - basis.total) : null;
  return `<section class="card daily-gap"><h2>Goal · ${state.goal}</h2>
    <p>Math ${goals.math} · Reading and Writing ${goals.reading}</p>
    ${gap == null ? '' : `<p><strong>${gap ? gap + ' points to goal' : 'Goal met'}</strong> · ${basis.source === 'official' ? 'Official SAT' : 'Verified Bluebook'}</p>`}
    <ul class="line-list">${benchmark(official, 'Official SAT')}${benchmark(bluebook, 'Verified Bluebook')}${benchmark(practice, practice?.comparable ? 'Bluebook' : 'Bluebook · conditions unverified')}</ul>
    <div class="actions"><a href="#progress">Record a score or edit your goal</a></div></section>`;
}

function weeklyFocusCard(today, budget, primarySkill) {
  const { focus, correction } = marchPriorities(state, today, quizById);
  const selected = focus.slice(0, budget === 10 ? 1 : 2);
  if (!correction && !selected.length) return '';
  const summary = row => [
    row.misses && row.misses + (row.misses === 1 ? ' miss' : ' misses'),
    row.guesses && row.guesses + (row.guesses === 1 ? ' guess' : ' guesses'),
    row.blanks && row.blanks + (row.blanks === 1 ? ' blank' : ' blanks'),
  ].filter(Boolean).join(' · ');
  let repair = '';
  if (correction) {
    const { entry, review, status } = correction;
    const cue = entry.cue || repairCues[entry.cause] || repairCues[entry.outcome === 'skipped' || entry.slow ? 'pacing' : 'setup'];
    const next = status === 'repair' ? action('repair-question', 'Review and choose a correction', 'primary', `data-id="${esc(entry.id)}"`) :
      status === 'check' && entry.skill !== primarySkill && review?.due <= today && canDailyRetest(entry.skill) ?
        action('retest', 'Start timed check', 'primary', `data-skill="${entry.skill}"`) :
        status === 'held' || status === 'check' && review && !canDailyRetest(entry.skill) ?
          action('start-hard-batch', 'Open official check for this skill', '', `data-skill="${entry.skill}"`) : '';
    const focused = status === 'repair' && entry.cause !== 'pacing' ? focusedLessons[entry.skill] : null;
    repair = `<p><strong>${esc(skills[entry.skill].label)}</strong> · ${{
      repair: 'Review this mistake', check: 'Needs a timed check', held: 'Passed on a new question', official: 'Passed an official skill batch',
    }[status]}</p><p>${esc(cue)}</p>${review ? `<p class="muted small">Next check · ${dateLabel(review.due)}</p>` : ''}
      ${next || focused ? `<div class="actions">${next}${focused ? action('show-lesson', 'Explore the specific step', '', `data-skill="${focused.skill}"`) : ''}</div>` : ''}`;
  }
  return `<section class="card speed-panel"><h2>${correction ? 'Your next correction' : 'This week’s focus'}</h2>${repair}
    ${selected.length ? `<ul class="line-list">${selected.map(row => row.skill ?
      `<li><strong>${esc(row.section)} · ${esc(skills[row.skill].label)}</strong>${summary(row) ? `<p class="muted small">${esc(summary(row))} on fresh questions</p>` : ''}
        ${row.skill === primarySkill ? '' : row.due && canDailyRetest(row.skill) ? action('retest', 'Start timed check', 'quiet', `data-skill="${row.skill}"`) :
          action('focus-short-set', 'Choose a short set', 'quiet', `data-skill="${row.skill}"`)}</li>` :
      `<li><strong>${esc(domains[row.domain].name)}</strong><p class="muted small">The score report flags this domain. Sample the section to find the skill to work on.</p>
        ${action(row.section === 'Math' ? 'diagnostic' : 'reading-diagnostic', 'Start section diagnostic', 'quiet')}</li>`).join('')}</ul>` : ''}
    <div class="actions">${officialLink('myPractice', 'My Practice')}${officialLink('questionBank', 'Student Question Bank')}${officialLink('khan', 'Khan Academy lessons')}</div>
    </section>`;
}

function todayView() {
  const today = localDate();
  const { due, ranked, step, diagnosisOpen, resting, taper, budget, coach } = dailyStatus(today);
  const reviews = getReviews(state.attempts, state.retestDates);
  const progress = studySnapshot(state, today);
  const fresh = dailyFreshCounts(dailyPractice, state, today, quizById);
  const active = run || diagnosisOpen;
  const firstVisit = !active && !state.runs.length && !state.attempts.length && !state.walkthrough;
  const walkReady = !active && state.walkthrough && ['baseline', 'diagnostic', 'repair', 'retest'].includes(walkthroughPhase(state, today));
  const deferred = coach.mode === 'practice' && state.study?.deferredUntil > today && !active;
  const complete = !step && !active;
  const paused = (deferred || resting || coach.mode === 'test') && !active;
  const mathAllocation = Math.round(currentStrategy(today).mathShare * 100);
  const draft = [...lessonDrafts.values()].at(-1);
  const dailyLabel = active ? 'Resume practice' : step?.kind === 'retest' ?
    'Start ' + skills[step.skill].label.toLowerCase() + ' check' : 'Start recommended practice';
  const nextDescription = active ? 'Resume the practice you left open.' :
    step?.kind === 'retest' ? 'Up first · A fresh retest on ' + skills[step.skill].label :
    step?.kind === 'focus' ? 'Up first · Guided practice on ' + skills[step.skill].label :
    step?.kind === 'warm-up' ? 'Up next · Five untimed warm-up questions' :
    step?.kind === 'vocab' ? 'Up next · Five-minute Words in Context review' :
    'Up next · Timed mixed Math and Reading and Writing';
  const unavailable = due.find(row => !canDailyRetest(row.skill));
  const lastMistake = descending(state.attempts).find(item => item.outcome !== 'correct' || item.confidence === 'low');
  return `<div class="intro"><p class="date">${dayHeader()}</p><h1>Today</h1></div>
    <div class="actions course-nav"><a href="#strategy">My score plan</a><a href="#mastery">Mastery Map</a></div>
    <div class="hero">
      <section class="hero-main"><h2>${deferred ? 'Session moved' : paused ? (resting ? 'Planned rest day' : 'Test day') : complete ? 'Today’s session is complete' : 'Your daily session'}</h2>
      <p class="muted">${deferred ? 'Your next session is scheduled for ' + dateLabel(state.study.deferredUntil) + '.' : paused && !resting ? 'Good luck today. Check your test-day playbook and supplies.' : paused ? 'Your study streak is protected. Any due reviews stay in your queue.' : complete ? 'Come back tomorrow for a new session.' : firstVisit ? 'Start with 12 questions across both sections.' : walkReady ? 'Pick up where you left off in your first practice cycle.' : esc(nextDescription)}</p>
      ${paused || complete ? '' : `<p class="muted small">${taper ?
        'Keep prep light before test day. Save time for sleep and check your test-day supplies.' :
        active ? 'Your current activity keeps its original timer.' : firstVisit ? 'Allow 17 minutes for the diagnostic. You can skip the score entry.' : walkReady ? 'Your walkthrough progress is saved.' : esc(dailyReason(step, ranked)) + (step ? ' · About ' + minutesByStep[step.kind] + ' min' : '')}</p>
      <div class="actions">${firstVisit || walkReady ? `<a class="btn accent" href="#start">${firstVisit ? 'Start with a diagnostic' : 'Continue walkthrough'}</a>` : ''}
        ${action('daily-start', firstVisit || walkReady ? 'Go straight to practice' : esc(dailyLabel), firstVisit || walkReady ? 'quiet' : 'accent')}</div>`}
      ${!paused ? `<div class="actions" role="group" aria-label="Time available today">
        ${sessionMinutes.map(minutes => action('daily-minutes', minutes + ' min', 'quiet',
          `data-id="${minutes}" aria-pressed="${budget === minutes}"`)).join('')}</div>` : ''}
      ${deferred ? action('resume-schedule','Resume schedule today','quiet') : ''}
      ${paused && resting ? `<div class="actions">${action('rest-today', 'Undo rest day', 'quiet')}</div>` : ''}
      <p class="muted small">Fresh question families · ${fresh.Math} Math · ${fresh['Reading and Writing']} Reading and Writing</p>
      ${unavailable ? `<p class="muted small">A fresh in-app retest is unavailable for ${esc(skills[unavailable.skill].label)}.
        See the official practice option under More tools.</p>` : ''}</section>
      ${dailyGap(today)}
    </div>
    ${draft && !run ? `<div class="actions speed-panel">${action('resume-focused', 'Resume lesson', '', `data-skill="${draft.skill}"`)}
      <span>${esc(focusedLessons[draft.skill].title)}</span></div>` : ''}
    <section class="card daily-progress" aria-label="Study progress">
      <div><strong>${progress.minutes} / ${progress.goal} min</strong><span>Study this week</span>
        <progress value="${Math.min(progress.minutes, progress.goal)}" max="${progress.goal}" aria-label="Weekly study goal"></progress></div>
      <div><strong>${progress.streak} ${progress.streak === 1 ? 'day' : 'days'}</strong><span>Study streak</span></div>
      <div><strong>${progress.recovered}</strong><span>Questions recovered</span><small>Earlier misses matched to fresh retest passes</small></div>
    </section>
    ${coach.html}
    <div class="actions"><a class="btn" href="#notebook">Mistake notebook</a>
      <a class="btn" href="#cards">Skill cards · ${cardSchedule(state,today).filter(row => row.due && row.due <= today).length} due</a></div>
    ${weeklyFocusCard(today, budget, step?.kind === 'retest' ? step.skill : undefined)}
    ${focusedEvidenceCard(today, undefined, step?.kind === 'retest' ? step.skill : undefined)}
    ${todayOfficialPlan(today)}
    <div class="actions"><a class="btn" href="#readiness">Test-day readiness</a></div>
    ${backupNotice()}
    <details class="card today-details"><summary>More tools</summary>
    <div class="actions course-nav"><a href="#coach">Practice coach</a><a href="#plan">SAT study plan</a>
      <a href="#readiness">Test-day readiness</a><a href="#debrief">Bluebook debrief</a><a href="#lab">First-step checks</a><a href="#accuracy">Accuracy and pacing</a><a href="#precision">Precision drills</a><a href="#clinic">Reading and Writing lab</a><a href="#start">First-session walkthrough</a></div>
    ${bluebookEvidence(reviews)}
    <div class="grid"><section class="card"><h2>Review queue</h2>${queueList(reviews.slice(0, 3))}
    ${unavailable ? `<p class="small">Use a fresh official question for ${esc(skills[unavailable.skill].label)}.</p>
      ${action('assign-official', 'Open official practice', '', `data-skill="${unavailable.skill}"`)}` : ''}</section>
    <section class="card"><h2>${lastMistake?.cue ? 'Latest prevention cue' : 'Mistake log'}</h2>
    ${lastMistake?.cue ? `<p>${esc(lastMistake.cue)}</p><p class="muted small">${esc(skills[lastMistake.skill].label)}</p>` : '<p class="muted">Record where you got stuck or guessed, then write one thing to do differently on the next problem.</p>'}
    <div class="actions"><a class="btn" href="#log">Log practice</a>
    ${action('show-adaptive', 'Adaptive Math drill')} <a class="btn" href="#desmos">Desmos speed course</a>
    <a class="btn" href="#speed">Speed Coach</a></div></section></div>
    ${studyPlanView()}
    <p class="muted small">This week’s flexible practice target · ${mathAllocation}% Math · ${100 - mathAllocation}% Reading and Writing</p>
    ${!resting && !active && !complete ? action('rest-today', 'Plan a rest day today', 'quiet') : ''}
    <form id="weekly-goal-form" class="card daily-settings">
      <label class="field">Weekly study goal in minutes<input name="goal" type="number" min="30" max="1200" inputmode="numeric" required value="${state.weeklyGoal ?? defaultWeeklyGoal}"></label>
      <button class="btn" type="submit">Save weekly goal</button><p class="form-error" role="alert" hidden></p>
    </form></details>`;
}

const walkthroughStepLabels = ['Baseline', 'Two-section diagnostic', 'Targeted drill', 'Fresh retest'];
const walkthroughStepIndex = { intro: 0, baseline: 0, diagnostic: 1, repair: 2, waiting: 3, retest: 3, complete: 4 };

function walkRepair() {
  const skill = state.walkthrough.skill;
  const adaptive = adaptivePlan(state.attempts, localDate(), skill);
  return adaptive ? { kind: 'adaptive', example: adaptive.mode === 'concept' ?
    adaptiveTopics[skill].example : '', title: adaptiveModes[adaptive.mode].title, detail: adaptiveModes[adaptive.mode].detail } :
    { kind: 'lesson', example: lessons[skill].steps.join(' '), title: lessons[skill].title, detail: lessons[skill].intro };
}

function walkthroughBody(phase) {
  const walk = state.walkthrough;
  if (run?.walkStage && phase !== 'complete') return `<h2>Continue your current activity</h2>
    <p class="muted">Your current practice is open in this tab.</p>
    <div class="actions"><a class="btn primary" href="#practice">Resume practice</a></div>`;
  if (phase === 'intro') return `<h2>Your first SAT practice cycle</h2>
    <p class="muted">Plan for a 17-minute diagnostic across both sections and a short drill. Come back two days after the drill to check what stuck.</p>
    <div class="actions">${action('walk-begin', 'Begin walkthrough', 'primary')}</div>`;
  if (phase === 'baseline') return `<h2>Save a baseline score</h2>
    <p class="muted">The total is enough to start. Add section scores later in Progress.</p>
    <form id="walk-baseline-form"><div class="fields">
      <label class="field">SAT total<input name="total" type="number" min="400" max="1600" step="10" inputmode="numeric" required></label>
      <label class="field">Source<select name="source">${options({ ...scoreSources, other: 'Other practice or unsure' }, 'other')}</select></label>
      <label class="field">Score date<input name="date" type="date" max="${localDate()}" value="${localDate()}" required></label>
      </div><div class="actions"><button class="btn primary" type="submit">Save baseline and continue</button>
      ${action('walk-skip', 'Skip for now', 'quiet')}</div><p class="form-error" role="alert" hidden></p></form>`;
  if (phase === 'diagnostic') {
    const recent = descending(state.scores)[0];
    return `<h2>Take the two-section diagnostic</h2>
      <p class="muted">${recent ? 'Saved baseline · ' + scoreLine(recent) + '. ' : ''}You’ll have 17 minutes for 12 questions, six in each section. Mark guesses and flag anything you want to return to.</p>
      <div class="actions">${action('walk-diagnostic', 'Start two-section diagnostic', 'primary')}</div>`;
  }
  if (phase === 'repair') {
    const diagnostic = state.attempts.filter(entry => entry.id.startsWith(walk.diagnosticId + '-'));
    const plan = walkRepair();
    return `<h2>Work on one skill</h2><p><strong>${esc(skills[walk.skill].label)}</strong></p>
      <p class="muted">${esc(walkthroughReason(diagnostic, walk.skill))}</p>
      <div class="feedback"><strong>${esc(plan.title)}</strong><p>${esc(plan.detail)}</p>
      ${plan.example ? `<p><strong>Worked example</strong> · ${esc(plan.example)}</p>` : ''}</div>
      <div class="actions">${action('walk-repair', 'Start recommended drill', 'primary')}</div>`;
  }
  if (phase === 'waiting') return `<h2>Come back for a fresh retest</h2>
    <p>${walk.lastRetestId ? 'Try another new question on ' : 'Your next question will check '}
    <strong>${esc(skills[walk.skill].label)}</strong>.</p>
    <p class="muted">Available ${dateLabel(walk.due)}. The wait helps you check what you can still do after a break.</p>
    <div class="actions"><a class="btn" href="#today">Back to Today</a></div>`;
  if (phase === 'retest') {
    const item = pickWalkRetest(walkRetests, state.attempts, walk.skill, walk.openedRetests);
    return `<h2>Try one fresh question</h2><p><strong>${esc(skills[walk.skill].label)}</strong></p>
      <p class="muted">Answer on your own and record how confident you are. You’ll see the solution after your first attempt.</p>
      ${item ? `<div class="actions">${action('walk-retest', 'Start fresh retest', 'primary')}</div>` : `
       <p class="muted">Choose an unseen question for this skill in the official bank, then log your first attempt here.</p>
       <div class="actions">${officialButton('questionBank', 'Open official question bank')}</div>
       <form id="walk-external-form"><div class="fields">
         <label class="field">Question reference<input name="ref" required maxlength="120"></label>
         <label class="field">First result<select name="outcome">${options({ correct: 'Correct without hints', miss: 'Missed', guess: 'Correct but unsure' }, 'miss')}</select></label>
         <label class="field">Confidence<select name="confidence">${options({ low: 'Low', medium: 'Medium', high: 'High' }, 'medium')}</select></label></div>
         <label class="field"><input name="fresh-independent" type="checkbox" required> First time seeing this question, completed independently</label>
         <div class="actions"><button class="btn primary" type="submit">Save official retest</button></div><p class="form-error" role="alert" hidden></p></form>`}`;
  }
  return `<h2>First practice cycle complete</h2>
    <p>You answered a fresh question on <strong>${esc(skills[walk.skill].label)}</strong> correctly without help.</p>
    <p class="muted">Use Today for your next practice and keep recording scores in Progress.</p>
    <div class="actions"><a class="btn primary" href="#today">Open Today</a></div>`;
}

function walkthroughView() {
  const phase = walkthroughPhase(state, localDate());
  const index = walkthroughStepIndex[phase];
  return `${heading('First-session walkthrough', 'Sample both sections, then follow one skill from diagnosis through a delayed retest.')}
    <ol class="walk-steps">${walkthroughStepLabels.map((label, n) => `<li ${n === index ? 'aria-current="step"' : ''}>
      <span class="walk-step-number" aria-hidden="true">${n + 1}</span><span>${label}</span>
      ${n < index ? '<span class="sr-only">completed</span>' : ''}</li>`).join('')}</ol>
    <section class="card form-card walk-panel">${walkthroughBody(phase)}</section>`;
}

function adaptiveView() {
  const plan = adaptivePlan(state.attempts, localDate(), adaptiveFocus);
  const mode = plan && adaptiveModes[plan.mode];
  return `${heading('Adaptive Math drill', 'Practice the skill and the kind of mistake highlighted by your recent work.')}
    <div class="actions">${action('close-adaptive', 'Back to practice', 'quiet')}</div>
    <section class="card form-card"><label class="field">Focus skill<select name="adaptive-focus">
      <option value="">Choose from recent practice</option>
      ${options(Object.fromEntries(Object.entries(adaptiveTopics).map(([key, topic]) => [key, topic.title])), adaptiveFocus)}
    </select></label>
    ${plan ? `<h2 class="section-heading">${esc(adaptiveTopics[plan.skill].title)}</h2>
      <p><strong>${esc(mode.title)}</strong> · ${esc(mode.detail)}</p><p class="muted">${esc(plan.reason)}</p>
      ${plan.mode === 'concept' ? `<div class="feedback"><strong>Worked example</strong><p>${esc(adaptiveTopics[plan.skill].example)}</p></div>` : ''}
      <p class="muted small">${plan.items.length} new questions${plan.mode === 'pacing' ? ' · ' + plan.items.length * 2 + ' minutes' : ''}</p>
      <div class="actions">${action('adaptive', 'Start adaptive drill', 'primary')}${plan.mode === 'pacing' ? officialButton('desmos', 'Open Desmos Test Mode') : ''}</div>` :
      `<p class="muted">You’ve used the new adaptive questions for this selection. Choose another skill or open the official question bank.</p>
      <div class="actions">${officialButton('questionBank', 'Open question bank')}</div>`}
    </section>`;
}

function progressChecksCard() {
  const rows = progressCheckReport(state);
  const started = state.runs.some(row => row.kind === 'progress-baseline');
  return `<section class="card"><h2>Two-section quick checks</h2>
    <p>Each form has four Reading and Writing and four Math questions with a shared 12-minute timer.
      Start with the baseline and take the follow-up after one or two weeks of practice.</p>
    <div class="actions">${rows.map(({ kind, opened }) => kind === 'progress-followup' && !started ? '' :
      action(kind, opened ? 'Rehearse ' + (kind === 'progress-baseline' ? 'baseline' : 'follow-up') : specs[kind].title)).join('')}</div>
    ${rows.some(row => row.run) ? `<div class="table-wrap"><table>
      <thead><tr><th scope="col">First sitting</th><th scope="col">Section</th><th scope="col">Correct</th><th scope="col">Blank</th><th scope="col">Question time</th></tr></thead>
      <tbody>${rows.flatMap(({kind, run: finished, sections}) => finished ? sections.map(row => `<tr>
        <th scope="row">${specs[kind].title} · ${dateLabel(finished.date)}</th><td>${row.section}</td>
        <td>${row.correct}/${row.count}</td><td>${row.blank}</td><td>${row.seconds === null ? '—' : row.seconds + ' s'}</td></tr>`) : []).join('')}</tbody></table></div>
      <p class="muted small">Each section has four questions. A one-question change moves section accuracy by 25 percentage points. Use Bluebook for scaled scores.</p>` : ''}
    </section>`;
}

function mockComparisonCard() {
  const rows = freshMockComparison(state);
  if (!rows.length) return '';
  return `<details><summary>Compare fresh mock sittings</summary>
    <p>Use the module and final-quarter blanks to see where time ran short. Question time covers time spent with questions open.</p>
    <div class="table-wrap"><table><thead><tr><th scope="col">Form and module</th><th scope="col">Blank</th>
      <th scope="col">Final-quarter blanks</th><th scope="col">Question time</th></tr></thead>
      <tbody>${rows.map(row => `<tr><th scope="row">${row.form.toUpperCase()} · ${dateLabel(row.date)} · ${esc(row.title)}</th>
        <td>${row.blank}</td><td>${row.lateBlank}</td><td>${row.seconds === null ? '—' : Math.floor(row.seconds / 60) + 'm ' + row.seconds % 60 + 's'}</td></tr>`).join('')}</tbody></table></div></details>`;
}

function practiceView() {
  if (run?.kind === 'mock' && mockStages[run.stage].key === 'break') return breakView();
  if (run) return quizView();
  if (showAdaptive) return adaptiveView();
  if (result) return resultsView();
  return `${heading('Practice', 'Rehearse test timing, revisit weak skills, and track official benchmarks in Bluebook.')}
  <div class="actions course-nav"><a href="#elite" class="btn primary">Elite challenge</a>
    <a href="#reading-coach" class="btn">Reading and Writing coach</a></div>
  ${endurancePicker(eliteBank,state)}
  <details class="card full-mock">
    <summary>Full-length mock exams · 2 h 24 min</summary>
    <p>98 questions in four timed modules with a 10-minute break. Each section adapts separately. You’ll see raw accuracy and worked solutions.</p>
    <div class="actions">${mockFormIds.map(form => {
      const seen = previousMockExposure(state, form);
      return action('mock', (seen ? 'Retake' : 'Start') + ' Form ' + form.toUpperCase(),
        seen ? '' : 'primary', `data-skill="${form}"`);
    }).join('')}</div>
    <p class="muted small">Choose an unopened form for a fresh check. Retakes count as rehearsal. Use Bluebook for a scaled score.</p>
    ${mockComparisonCard()}
  </details>
  ${checkingPanel(state.attempts)}
  <details class="card"><summary>Practice recurring mistakes</summary>
    <ul class="line-list">${Object.values(mistakePatterns).map(pattern => {
      const available = labAvailable(diagnosisItems, state, pattern.skill).some(row => row.id === pattern.practice.id);
      return `<li><strong>${esc(pattern.label)}</strong><p>${esc(pattern.cue)}</p>
        ${available ? action('practice-mistake-pattern', 'Work through this pattern', '', `data-id="${pattern.id}"`) :
          '<a href="#today">See your review queue</a>'}</li>`;
    }).join('')}</ul></details>
  ${shortSetCard()}
  ${progressChecksCard()}
  <h2 class="section-heading">Skills to revisit</h2>
  <section class="card">${queueList(getReviews(state.attempts, state.retestDates))}</section>
  <div class="grid speed-panel">
    <section class="card"><h2>Math</h2><p>Diagnose skills, rehearse a harder second module, or compare solving methods.</p>
      <div class="actions">${action('diagnostic', 'Math diagnostic')} ${action('hard-math', 'Harder Math Module 2')} <a href="#desmos">Desmos speed course</a></div></section>
    <section class="card"><h2>Reading and Writing</h2><p>Diagnose skills, rehearse a harder second module, or work on evidence and conventions.</p>
      <div class="actions">${action('reading-diagnostic', 'Reading and Writing diagnostic')} ${action('reading-module', 'Harder Reading and Writing Module 2', '', 'data-skill="hard"')} <a href="#clinic">Reading and Writing lab</a></div></section>
  </div>
  <details class="card practice-tools"><summary>More tools</summary>
  <div class="actions walk-practice-link"><a href="#start">First-session walkthrough</a>
  <a href="#desmos">Desmos speed course</a><a href="#clinic">Reading and Writing lab</a></div>
  <section class="card course-highlight"><h2>Speed Coach</h2><p>Practice a quick first move or run a two-pass session in Math or Reading and Writing.</p>
    <div class="actions"><a class="btn primary" href="#speed">Open Speed Coach</a></div></section>
  <div class="grid"><section class="card"><h2>Adaptive Math drill</h2><p class="muted">Get a fresh set matched to a recent setup, concept, checking, timing, or confidence pattern.</p>
    <div class="actions">${action('show-adaptive', 'Choose adaptive drill', 'primary')}</div></section>
    <section class="card"><h2>Math diagnostic</h2><p class="muted">12 original questions in 19 minutes across the four Math domains.</p>
    <div class="actions">${action('diagnostic', 'Start diagnostic', 'primary')}</div></section>
    <section class="card"><h2>Math module rehearsal</h2><p class="muted">22 original questions in 35 minutes. Flag problems, return to them, and review your raw results afterward.</p>
    <div class="actions">${action('module', 'Start module', 'primary')} ${officialButton('desmos', 'Open Desmos Test Mode')}</div></section>
    <section class="card"><h2>Harder Math Module 2</h2><p class="muted">22 original questions in 35 minutes. Practice the harder second module without taking a full mock. After submitting, see which skills cost you time or points.</p>
    ${state.hardMathOpened ? '<p class="muted small">You’ve opened this form before. Use it for rehearsal.</p>' : ''}
    <div class="actions">${action('hard-math', 'Start harder Math module', 'primary')}</div></section>
    <section class="card"><h2>Math pacing sprint</h2><p class="muted">10 original problems in 16 minutes. Make a first pass, flag problems that need more time, then return.</p>
    <div class="actions">${action('pacing', 'Start pacing sprint', 'primary')}</div></section>
    <section class="card"><h2>Reading and Writing maintenance</h2><p class="muted">9 original questions in 11 minutes, covering grammar, evidence, and transitions.</p>
    <div class="actions">${action('reading', 'Start Reading and Writing', 'primary')}</div></section></div>
  ${hardSkillCard()}
  ${readingModuleCard()}
  <h2 class="section-heading">Official practice</h2>
  <section class="card"><p class="muted">Take full adaptive practice tests in Bluebook, review the results in My Practice, and use the question bank to drill by skill and difficulty.</p>
    <div class="official-links">${officialLink('bluebook', 'Bluebook practice tests')}${officialLink('myPractice', 'My Practice')}${officialLink('questionBank', 'Student Question Bank')}${officialLink('khan', 'Khan Academy')}</div></section></details>`;
}

function shortSetCard() {
  const { section, focus, minutes, mode } = shortSettings;
  const choices = Object.fromEntries(Object.entries(skills).filter(([, row]) => row.section === section)
    .map(([id, row]) => [id, row.label]));
  const { items, available, fresh, choices: multiple } = shortPractice(dailyPractice, state, quizById, shortSettings);
  return `<section class="card" id="short-set"><h2>Build a short set</h2>
    <form id="short-set-form">
      <div class="fields"><label class="field">Section<select name="section">${options({ Math: 'Math', 'Reading and Writing': 'Reading and Writing' }, section)}</select></label>
        <label class="field">Skill<select name="primary">${options(choices, focus[0])}</select></label>
        <label class="field">Second skill<select name="secondary">${options({ '': 'None', ...choices }, focus[1] ?? '')}</select></label>
        <label class="field">Time available<select name="minutes">${options(Object.fromEntries(shortSetMinutes.map(value => [value, value + ' minutes'])), String(minutes))}</select></label>
        <label class="field">Practice type<select name="mode">${options({ 'short-check': 'Timed mixed check', 'short-study': 'Focused learning' }, mode)}</select></label></div>
      <p role="status">${fresh} fresh question families in the selected skills · ${multiple} multiple-choice · ${fresh - multiple} student-produced</p>
      <div class="actions">${fresh && items.length ? `<button class="btn primary" type="submit">Start ${items.length} questions</button>` :
        available ? action('short-rehearse', 'Start rehearsal with previously available questions') : ''}
        ${officialLink('questionBankSearch', 'Open official question filters')}</div>
    </form></section>`;
}

function hardSkillCard() {
  const supported = hardPracticeSkills;
  const counts = Object.fromEntries(supported.map(skill => [skill, freshHardPractice(state, skill, quizById).length]));
  const choices = Object.fromEntries(supported.filter(skill => counts[skill]).map(skill => [skill, skills[skill].label]));
  return `<section class="card speed-panel"><h2>Targeted Hard practice</h2>
    <p>Choose a skill for a timed set of up to four fresh questions. Several skills use graphs, tables, or diagrams.</p>
    ${Object.keys(choices).length ? `<form id="hard-skill-form" class="actions">
      <label class="field">Skill<select name="skill">${options(choices)}</select></label>
      <button class="btn primary" type="submit">Start targeted practice</button></form>` :
      '<p>These sets have been seen. <a href="#official">Find more Hard practice in the official question bank</a>.</p>'}
    </section>`;
}

function readingModuleCard() {
  return `<section class="card speed-panel"><h2>Standalone Reading and Writing</h2>
    <p>Each form has 27 original questions in 32 minutes. See accuracy and pacing by skill afterward.</p>
    <div class="reading-forms">${Object.keys(readingModules).map(form => {
      const opened = state.readingModuleOpened?.includes(form);
      const label = form === 'hard' ? 'Harder Module 2' : 'Form ' + form.toUpperCase();
      return `<div><h3>${label}${opened ? ' · Previously opened' : ''}</h3>
        <div class="actions">${action('reading-module', 'Start ' + label, 'primary', `data-skill="${form}"`)}
        ${action('reading-module', 'Coach me · ' + label, '', `data-skill="${form}" data-coach="true"`)}</div></div>`;
    }).join('')}</div></section>`;
}

function remainingCalculatorQuestions(topic) {
  const exposed = topic === 'mixed' ? (state.calculatorSeen ?? []).map(ref => ({ ref })) : [];
  return freshCalculatorItems(topic, [...state.attempts, ...exposed]);
}

function desmosInstruction(text) {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).map(part => {
    if (part.startsWith('`') && part.endsWith('`')) return `<code>${esc(part.slice(1, -1))}</code>`;
    if (part.startsWith('**') && part.endsWith('**')) return `<strong>${esc(part.slice(2, -2))}</strong>`;
    return esc(part);
  }).join('');
}

function desmosCopyLines(solution) {
  const lines = [...new Set([...solution.matchAll(/`([^`]+)`/g)].map(match => match[1]))].filter(line =>
    /[=~()+^|/<>]|^[a-z]+\(/i.test(line));
  return lines.length ? `<details><summary>Copy calculator entries</summary><ul class="line-list">
    ${lines.map(line => `<li class="row wrap"><code>${esc(line)}</code>
      ${action('copy-desmos-line', 'Copy', 'quiet', `data-id="${esc(line)}" aria-label="Copy ${esc(line)}"`)}</li>`).join('')}
    </ul></details>` : '';
}

const desmosTechnique = {
  linear: 'equation', linearTwo: 'system', systems: 'system', inequalities: 'inequalities', linearFunctions: 'functions',
  equivalent: 'equivalent', nonlinearEq: 'sliders', nonlinearFn: 'functions',
  distributions: 'statistics', models: 'table-regression', triangles: 'geometry', circles: 'geometry',
};

function mathTechniqueButton(skill) {
  const index = desmosCoachLessons.findIndex(row => row.id === desmosTechnique[skill]);
  if (index < 0) return '';
  return action('desmos-coach-start', 'Practice with Desmos · ' + desmosCoachLessons[index].title,
    'quiet', `data-index="${index}" data-skill="${skill}"`);
}

function desmosDrillView() {
  const { lessonIndex, difficulty, result: feedback } = desmosDrill;
  const lesson = desmosCoachLessons[lessonIndex];
  const drill = lesson.drills[difficulty];
  const responseField = drill.choices
    ? `<fieldset><legend>Final answer</legend><div class="line-list">${drill.choices.map((choice, index) =>
      `<label class="choice"><input type="radio" name="response" value="${index}" required> <span>${'ABCD'[index]}. ${esc(choice)}</span></label>`).join('')}</div></fieldset>`
    : '<label class="field">Final answer<input name="response" maxlength="20" autocomplete="off" required></label>';
  return `${heading('Desmos Coach', difficulty ? 'Harder Module 2 drill' : 'Standard Module 1 drill')}
    <div class="actions course-nav">${action('calculator-home', 'Back to Desmos course', 'quiet')}
    ${officialButton('satDesmos', 'Open SAT Desmos')}</div>
    <section class="card"><p class="prompt">${esc(drill.prompt)}</p>
    ${feedback ? `<div class="feedback"><h2 id="desmos-drill-feedback" tabindex="-1">${feedback.correct ? 'Correct' : 'Check your answer'}</h2>
      <p><strong>Your answer</strong> · ${esc(drill.choices ? `${'ABCD'[Number(feedback.response)]}. ${drill.choices[Number(feedback.response)]}` : feedback.response)}</p>
      <details><summary>Your ${feedback.method === 'hand' ? 'hand shortcut' : 'Desmos lines'}</summary><pre class="desmos-submitted-work">${esc(feedback.setup)}</pre></details>
      ${feedback.notes.map(note => `<p>${esc(note)}</p>`).join('')}
      <h3>${esc(lesson.title)}</h3><p>${desmosInstruction(drill.solution)}</p>
      ${feedback.method === 'desmos' ? desmosCopyLines(drill.solution) : ''}
      <p class="muted small">For a fresh setup, use New Blank Graph in SAT Desmos or remove the previous expressions before entering the new ones.</p>
      <p><strong>Quick check</strong> · ${desmosInstruction(lesson.trap)}</p>
      <div class="actions">
      ${difficulty === 0 ? action('desmos-coach-start', 'Try a harder variation', 'primary', `data-index="${lessonIndex}" data-id="hard"`) : ''}
      ${lessonIndex + 1 < desmosCoachLessons.length
        ? action('desmos-coach-start', 'Next skill', '', `data-index="${lessonIndex + 1}"`)
        : action('calculator-home', 'Finish and return to the course', 'primary')}
      ${action('desmos-apply', 'Try a fresh timed method check', 'quiet', `data-skill="${desmosDrill.focus ?? Object.keys(desmosTechnique).find(key => desmosTechnique[key] === lesson.id) ?? 'systems'}"`)}
      ${officialLink('bluebook', 'Verify the method in Bluebook')}
      </div></div>` : `<form id="desmos-coach-form">
      <label class="field">Method<select name="method" required><option value="">Choose your method</option>
        <option value="desmos">Desmos</option><option value="hand">Mental math or hand algebra</option></select></label>
      <label class="field">Exact Desmos lines or hand shortcut
        <textarea name="setup" rows="4" maxlength="1500" required></textarea></label>
      ${responseField}
      <div class="actions"><button class="btn primary" type="submit">Check answer and setup</button></div></form>`}
    </section>`;
}

function desmosCoachCourseView() {
  return `<section class="card course-highlight"><h2>Desmos Coach</h2>
    <p>Try one problem at a time. Enter your calculator lines or hand shortcut and your final answer to see the worked setup.</p>
    <div class="actions">${action('desmos-coach-start', 'Start Desmos Coach', 'primary', 'data-index="0"')}
      ${officialButton('satDesmos', 'Open SAT Desmos')}</div></section>
    <section class="card"><details><summary>Browse all 16 techniques</summary>
      <p>Practice in the College Board version of Desmos. Keep Graphing mode open to reuse its definitions.
      Check Degrees or Radians under the wrench. Applicable regressions use automatic Log mode.</p>
      ${desmosCoachLessons.map((lesson, index) => `<details>
        <summary>${esc(lesson.title)}</summary>
        <p><strong>When to use it</strong> · ${desmosInstruction(lesson.trigger)}</p>
        <p><strong>Calculator input</strong> · ${desmosInstruction(lesson.input)}</p>
        <p><strong>Quick check</strong> · ${desmosInstruction(lesson.trap)}</p>
        <p><strong>When to skip Desmos</strong> · ${desmosInstruction(lesson.skip)}</p>
        <div class="actions">${action('desmos-coach-start', 'Try standard drill', '', `data-index="${index}"`)}
          ${action('desmos-coach-start', 'Try harder drill', '', `data-index="${index}" data-id="hard"`)}</div>
      </details>`).join('')}</details></section>`;
}

function calculatorView() {
  if (desmosDrill) return desmosDrillView();
  const lesson = calculatorTopic && desmosCourse[calculatorTopic];
  if (lesson) {
    const count = remainingCalculatorQuestions(calculatorTopic).length;
    return `${heading(esc(lesson.title), esc(lesson.goal))}
      <div class="actions course-nav">${action('calculator-home', 'Back to Desmos course', 'quiet')}</div>
      <div class="practice-layout"><section class="card"><h2>Worked example</h2><p class="prompt">${esc(lesson.example)}</p>
      <ol class="steps">${lesson.steps.map(step => `<li>${esc(step)}</li>`).join('')}</ol>
      <p><strong>Quick check</strong> · ${esc(lesson.cue)}</p>
      <div class="actions">${count ? action('calc-lesson', 'Start skills drill', 'primary', `data-skill="${calculatorTopic}"`) :
        officialButton('questionBank', 'Find fresh official questions')}
        ${lesson.graph ? action('show-graph', 'Open interactive graph', '', `data-id="${lesson.graph}"`) : ''}</div>
      <p class="muted small">${count ? count + ' fresh questions' : 'Your in-app questions for this lesson have been used.'}</p>
      </section><aside class="card"><h2>Try it in the SAT calculator</h2>
      <p class="muted">Enter these on separate lines.</p>
      <ol class="steps"><li><code>${esc(lesson.entries[0])}</code></li><li><code>${esc(lesson.entries[1])}</code></li></ol>
      ${officialButton('satDesmos', 'Open SAT Desmos')}</aside></div>`;
  }
  const mixed = remainingCalculatorQuestions('mixed');
  const done = state.runs.filter(entry => entry.kind === 'calc-mix').length;
  return `${heading('Desmos speed course', 'Learn the calculator moves, practice them, and decide when algebra is quicker.')}
    <div class="actions course-nav"><a class="btn quiet" href="#speed">Speed Coach</a></div>
    ${desmosCoachCourseView()}
    <section class="card course-highlight"><h2>Timed mixed practice</h2>
      <p class="muted">Six original questions in 10 minutes. Record the method you used for each question. The report shows your accuracy and average time by method.</p>
      ${done ? `<p class="muted small">Completed timed sets · ${done}</p>` : ''}
      <div class="actions">${mixed.length ? action('calc-mix', 'Start timed Desmos set', 'primary') : officialButton('bluebook', 'Practice in Bluebook')}
      ${officialButton('satDesmos', 'Open SAT Desmos')}</div>
      ${!mixed.length ? '<p class="muted small">Both fresh in-app sets have been opened. Use official practice for another fresh comparison.</p>' : ''}</section>
    <section class="card speed-panel"><h2>Math method lab</h2>
      <p>Try answer-choice backsolving, picking numbers, estimation, and Desmos under the same clock. Review which method fit each problem.</p>
      ${nextMethodLab(state).length ? action('method-lab', 'Start a fresh method set', 'primary') :
        '<p class="muted small">Both method sets have been opened. Review their results in Progress.</p>'}</section>
    <section class="card speed-panel"><h2>Calculator fluency</h2><p>Practice three operations in SAT Desmos or compare it with algebra on matched skills.</p>
      <div class="actions">${action('speed-exercise', 'Start calculator lab', '', 'data-id="calculator"')}${comparisonButton()}</div></section>
    <section class="card speed-panel"><h2>Hard Math method practice</h2>
      <p>Try one question with each method. Review accuracy and time side by side. Different variants are held for delayed retests.</p>
      <ul class="line-list">${methodSkills.map(skill =>
        `<li><strong>${esc(skills[skill].label)}</strong><div class="actions">${comparisonButton(skill)}</div></li>`).join('')}</ul></section>
    <h2 class="section-heading">Calculator lessons</h2><div class="grid">${Object.entries(desmosCourse).map(([id, item]) => {
      const done = state.runs.some(run => run.kind === 'calc-lesson' && run.calculatorTopic === id);
      return `<section class="card"><h3>${esc(item.title)}</h3><p class="muted">${esc(item.goal)}</p>
      ${done ? '<p class="muted small">Skills drill completed</p>' : ''}
      <div class="actions">${action('calculator-topic', 'Open lesson', '', `data-id="${id}"`)}</div></section>`;
    }).join('')}</div>`;
}

function comparisonButton(skill) {
  const count = comparisonChoices(skill).length;
  return count ? action('calc-compare', 'Compare algebra and Desmos', '', skill ? `data-skill="${skill}"` : '') +
    `<span class="muted small">${count} fresh ${count === 1 ? 'pair' : 'pairs'} available</span>` :
    '<span class="muted small">You’ve opened all of these comparison pairs.</span>';
}

function speedView() {
  if (speedExercise) return speedExerciseView();
  const recent = descending(state.runs).filter(entry => ['module', 'reading', 'pacing', 'calc-compare'].includes(entry.kind) ||
    (entry.mock && Object.keys(entry.reviewLeft ?? {}).length)).slice(0, 5);
  return `${heading('Speed Coach', 'Make a good first move, practice a review pass, and see where your time went.')}
    <div class="actions"><a class="btn" href="#playbook">Test-day playbook</a></div>
    <div class="grid">${Object.entries(speedSections).map(([id, section]) => `<section class="card course-highlight">
      <h2>${section.label}</h2><p class="muted">${section.sprintTime}</p>
      ${state.runs.some(entry => entry.kind === section.sprint) ? '<p class="muted small">This sprint reuses its questions. Use it to rehearse the workflow.</p>' : ''}
      <div class="actions">${action('speed-exercise', `First moves · ${section.label}`, 'primary', `data-id="${id}"`)}
      ${action(section.sprint, 'Start coached sprint', '', 'data-coach="true"')}
      ${action(section.sprint, 'Rehearsal', 'quiet')}</div>
      ${id === 'math' ? `<div class="actions">${action('module', 'Start coached Math module', '', 'data-coach="true"')}</div>` : ''}
    </section>`).join('')}</div>
    <section class="card speed-panel"><h2>Full-length practice</h2>
      <p>Use a review-pass cue in all four timed modules. Afterward, see a pacing replay for each module.</p>
      <div class="actions">${action('mock', 'Start coached full mock', '', 'data-coach="true"')}${action('mock', 'Start full mock rehearsal', 'quiet')}</div></section>
    <section class="card speed-panel"><h2>Math method lab</h2>
      <p>Try answer-choice backsolving, picking numbers, estimation, and Desmos under the same clock. Review which method fit each problem.</p>
      ${nextMethodLab(state).length ? action('method-lab', 'Start a fresh method set', 'primary') :
        '<p class="muted small">Both method sets have been opened. Review their results in Progress.</p>'}</section>
    <section class="card speed-panel"><h2>Calculator fluency</h2>
      <p>Rehearse calculator entries and compare the time and accuracy of algebra and Desmos.</p>
      <div class="actions">${action('speed-exercise', 'Start calculator lab', '', 'data-id="calculator"')}${comparisonButton()}</div></section>
    ${recent.length ? `<section class="card speed-panel"><h2>Recent sessions</h2><ul class="line-list">${recent.map(entry =>
      `<li class="row wrap"><span><strong>${esc(entry.title)}</strong><br><span class="muted small">${dateLabel(entry.date)} ·
        ${entry.correct}/${entry.total} correct</span></span>
        ${action('open-report', 'Open report', 'quiet', `data-id="${esc(entry.id)}"`)}</li>`).join('')}</ul></section>` : ''}`;
}

function speedExerciseView() {
  const exercise = speedExercise;
  const calculator = exercise.kind === 'calculator';
  const cards = calculator ? calculatorMoves : firstMoves[exercise.kind];
  const label = calculator ? 'Calculator lab' : speedSections[exercise.kind].label + ' first moves';
  const back = action('speed-home', 'Back to Speed Coach', 'quiet');
  const item = cards[exercise.index];
  if (!item) return `${heading(label, 'Practice complete.')}
    <section class="card"><p>${exercise.correct} of ${cards.length} correct on the first try.</p>
      <div class="actions">${back}</div></section>`;
  const feedback = exercise.feedback;
  return `${heading(label, calculator ? 'Carry out the steps in the SAT calculator, then check the result.' : 'Choose the first move you would use.')}
    <div class="actions course-nav">${back}</div>
    <section class="card speed-task"><p class="muted small">${exercise.index + 1} of ${cards.length}</p>
      ${calculator ? `<h2>${esc(item.title)}</h2>` : ''}<p class="prompt">${esc(item.prompt)}</p>
      ${calculator ? `<ol class="steps">${item.entries.map(entry => `<li><code>${esc(entry)}</code></li>`).join('')}</ol>
        <div class="actions">${officialButton('satDesmos', 'Open SAT Desmos')}</div>
        <form id="calculator-move-form">
          <label class="field">Your answer<input name="answer" type="text" required maxlength="30"
            value="${esc(exercise.response)}"${feedback?.solved ? ' disabled' : ''}></label>
          ${feedback?.solved ? '' : '<div class="actions"><button class="btn primary" type="submit">Check answer</button></div>'}
        </form>` :
        `<div class="speed-choices">${item.options.map((option, index) =>
          action('first-move-choice', esc(option), feedback && index === item.answer ? 'speed-correct' : '',
            `data-index="${index}"${feedback ? ' disabled' : ''}`)).join('')}</div>`}
      ${feedback ? `<div class="feedback" role="status"><strong>${feedback.message}</strong>
        ${feedback.solved || !calculator ? `<p>${esc(calculator ? item.check : item.explanation)}</p>` : ''}</div>` : ''}
      ${feedback?.solved ? `<div class="actions">${action('next-speed-exercise', exercise.index + 1 === cards.length ? 'Finish drill' : 'Next exercise', 'primary')}</div>` : ''}
    </section>`;
}

function teachingActions(skill) {
  if (!teachingMoves[skill]) return '';
  const guided = freshTeachingItems(state, skill).length;
  const fresh = freshTeachingItems(state, skill, true).length;
  return `${guided ? action('clinic', 'Practice this misconception', '', `data-skill="${skill}"`) : ''}
    ${fresh ? action('transfer', 'Try a fresh variant', '', `data-skill="${skill}"`) : ''}`;
}

function selectedChoiceFeedback(item, response) {
  const reason = wrongChoiceReason(item, response);
  return reason ? `<p><strong>Why your choice falls short</strong> · ${esc(reason)}</p>` : '';
}

function precisionView() {
  const item = precisionItems.find(entry => entry.id === precisionRun?.item);
  if (!item) return `${heading('Precision drills', 'Practice the small steps that can cost an otherwise solvable question.')}
    <p><a href="#today">Back to Today</a></p><div class="grid">
    ${Object.entries(precisionLabels).map(([mode, label]) => {
      const items = precisionItems.filter(entry => entry.mode === mode);
      const done = items.filter(entry => state.attempts.some(row => row.ref === entry.id)).length;
      const entryErrors = mode === 'entry' ? state.attempts.filter(row => row.precision === 'entry' && row.checkIssue === 'entry').length : 0;
      return `<section class="card"><h2>${label}</h2><p>${done}/${items.length} drills attempted</p>
        ${entryErrors ? `<p>${entryErrors} ${entryErrors === 1 ? 'entry error' : 'entry errors'} after correct working</p>` : ''}
        ${action('start-precision', done === items.length ? 'Practice again' : 'Start drill', 'primary', `data-id="${mode}"`)}</section>`;
    }).join('')}</div>`;
  const choose = (values, name) => values.map((value, pos) =>
    `<label class="choice"><input type="radio" name="${name}" value="${pos}" required> ${esc(value)}</label>`).join('');
  const result = precisionRun.result;
  return `${heading(precisionLabels[item.mode], 'Work the question before checking the result.')}
    <section class="card speed-task">${passageView(item)}<p class="prompt">${esc(item.prompt)}</p>
    ${result ? `<div class="feedback" role="status"><strong>${result.correct ? 'Correct.' : 'Review this step.'}</strong>
      ${result.issue === 'entry' ? '<p>Your working value was right. The submitted answer needs a valid form or the correct value.</p>' : ''}
      ${item.mode === 'desmos' ? `<p><strong>Correct entries</strong> · ${esc(item.setups[Number(item.setupKey)])}</p>` : ''}
      <p>${esc(item.explanation)}</p>${selectedChoiceFeedback(item, precisionRun.response)}</div>
      <div class="actions">${action('next-precision', 'Next drill', 'primary', `data-id="${item.mode}"`)}
        ${action('close-precision', 'All precision drills')}</div>` : `<form id="precision-drill">
      ${item.mode === 'desmos' ? `<fieldset><legend>${esc(item.setupPrompt)}</legend>${choose(item.setups, 'first')}</fieldset>
        <div class="actions">${officialButton('satDesmos', 'Open SAT Desmos')}</div>` :
        item.mode === 'entry' ? '<label class="field">Exact result from your work<input name="first" maxlength="30" required></label>' :
          '<label class="field">Words or facts you are checking<input name="first" maxlength="250" required></label>'}
      ${item.choices ? `<fieldset><legend>Choose an answer</legend>${choose(item.choices, 'response')}</fieldset>` :
        `<label class="field">${item.mode === 'entry' ? 'Enter the answer as you would on the SAT' : 'Requested value'}
          <input name="response" maxlength="${item.mode === 'entry' ? 6 : 30}" required></label>
          ${item.mode === 'entry' ? '<p class="muted small">Up to five characters, plus one for a minus sign.</p>' : ''}`}
      <div class="actions"><button class="btn primary">Check answer</button>${action('close-precision', 'All precision drills')}</div></form>`}
    </section>`;
}

function todayOfficialPlan(today) {
  const { target, remaining, pendingReview, overdue, nextTest, nextDeadline } = calendarSummary(state, today, Date.now());
  const calibration = calibrationRows(today);
  const batch = nextHardBatch(state, today, calibration);
  return `<section class="card speed-panel"><h2>SAT countdown</h2>
    <p>${remaining > 0 ? remaining + ' days until ' + dateLabel(target) :
      remaining === 0 ? 'SAT test day' : 'Target date passed · ' + dateLabel(target)}</p>
    ${pendingReview ? `<p><a href="#debrief">Debrief Bluebook ${esc(pendingReview.record.form)}</a> ·
      ${overdue ? 'Overdue since' : 'Due'} ${dateTimeLabel(pendingReview.debriefDue)}</p>` :
      nextTest ? `<p>Next full Bluebook practice · ${dateLabel(nextTest.date)}</p>` : ''}
    ${nextDeadline ? `<p>${esc(nextDeadline.title)} · ${dateLabel(nextDeadline.due)}</p>` : ''}
    <div class="actions"><a href="#calendar">Open SAT calendar</a>
      <a href="#official">${batch.existing ? 'Resume' : 'See'} Hard practice · ${esc(skills[batch.skill].label)}</a></div></section>`;
}

function calendarView() {
  const now = new Date();
  const today = localDate(now);
  const target = satTarget(state);
  const localTime = today + 'T' + now.toTimeString().slice(0, 5);
  const dates = Object.fromEntries(Object.keys(satDates).map(date => [date,
    dateLabel(date) + (date === marchTest ? ' · March target' : ' · Backup')]));
  if (!Object.hasOwn(dates, target)) dates[target] = dateLabel(target) + ' · Custom';
  const slots = bluebookCalendar(state, target);
  const checks = state.calendarChecks ?? {};
  const practiceSlot = slot => `<li><strong>${dateLabel(slot.date)}</strong>
    ${slot.record ? `<p>Bluebook ${esc(slot.record.form)} · finished ${dateTimeLabel(slot.record.finishedAt)}</p>
      <p>${slot.record.debriefedAt ?
        (slot.record.debriefedAt <= slot.debriefDue ? 'Debrief saved within 24 hours' : 'Debrief saved after 24 hours') :
        `${action('open-checkpoint-debrief', 'Open Bluebook debrief', 'quiet', `data-id="${slot.date}"`)} · ${now.getTime() > slot.debriefDue ? 'Overdue since' : 'Due'} ${dateTimeLabel(slot.debriefDue)}`}</p>` :
      `<p class="muted small">Debrief due within 24 hours of finishing.</p>
      <details><summary>Record completed practice</summary>
        <form class="checkpoint-form" data-date="${slot.date}"><div class="fields">
          <label class="field">Bluebook test number<input name="form" maxlength="70" required placeholder="Example: 7"></label>
          <label class="field">When you finished<input type="datetime-local" name="finished" required max="${localTime}" value="${localTime}"></label></div>
          <button class="btn" type="submit">Save and open debrief</button>
        </form></details>`}</li>`;
  const previous = slots.filter(slot => !slot.record && slot.date < today);
  return `${heading('SAT calendar', 'Save an unused Bluebook form for about two weeks before the SAT.')}
    <p><a href="#today">Back to Today</a></p>
    <section class="card speed-panel">
    <form id="calendar-target" class="actions"><label class="field">SAT test date
      <select name="target">${options(dates, target)}</select></label><button class="btn" type="submit">Save test date</button></form></section>
    <div class="grid speed-panel"><section class="card"><h2>Bluebook practice schedule</h2>
      <p>Choose a fresh form in Bluebook. On your final practice, use your test-day timing and any approved accommodations. Record when you finish to start the 24-hour debrief clock.</p>
      <div class="actions">${officialButton('bluebook', 'Open Bluebook practice')} <a href="#official">Check form history</a></div>
      <ul class="line-list">${slots.filter(slot => slot.record || slot.date >= today).map(practiceSlot).join('')}</ul>
      ${previous.length ? `<details><summary>Past practice dates</summary><ul class="line-list">${previous.map(practiceSlot).join('')}</ul></details>` : ''}
    </section><section class="card"><h2>Registration and test-day checklist</h2>
      ${Object.hasOwn(satDates, target) ? '' : `<p>Check College Board for the registration deadline for this date. ${officialLink('satDates', 'See official dates')}</p>`}
      <ul class="line-list">${calendarTasks(target).map(task => `<li>
        <label class="choice"><input type="checkbox" data-calendar-check="${task.id}" ${checks[target + '/' + task.id]?.checked ? 'checked' : ''}>
        <strong>${esc(task.title)}</strong></label>
        <p class="muted small">${task.opens ? dateLabel(task.opens) + ' through ' + dateLabel(task.due) : dateLabel(task.due)}
        ${task.detail ? ' · ' + esc(task.detail) : ''} · ${officialLink(task.resource, 'College Board instructions')}</p>
      </li>`).join('')}</ul></section></div>`;
}

const calibrationRows = today => officialCalibration(state, today, quizById);
const availableOfficialTransfer = today => officialTransferSkill(state, today, skill =>
  transferSet(state, coachItems, skill, quizById).length > 0);

function officialPracticeView() {
  const today = localDate();
  const inventory = formInventory(state, today);
  const calibration = calibrationRows(today);
  const batch = nextHardBatch(state, today, calibration);
  const transferSkill = availableOfficialTransfer(today);
  const pct = value => value === null ? "—" : Math.round(value * 100) + "%";
  const assignments = descending(state.officialAssignments ?? []);
  const open = assignments.filter(row => !row.completed);
  const choices = Object.fromEntries(Object.entries(skills).map(([id, row]) => [id, row.label]));
  return `${heading('Official practice', 'Keep track of Bluebook forms and use the official question bank for fresh practice.')}
    <div class="actions"><a href="#today">Back to Today</a> <a href="#debrief">Open Bluebook debrief</a></div>
    <section class="card speed-panel" id="hard-batch"><h2>Next Hard batch</h2>
      <p><strong>${batch.batchSize} questions · ${esc(skills[batch.skill].label)}</strong></p>
      ${batch.drift ? `<p>Official accuracy is lower on comparable fresh questions for this skill. Use this batch to check where the gap persists.</p>` : ''}
      ${batch.evidence ? `<p>${batch.evidence.errors} of ${batch.evidence.total} recent independent answers were missed or uncertain.</p>` : ''}
      <p>${bankFilters(batch.skill, 'Hard').map(esc).join(' → ')}. Turn on <strong>Exclude Active Questions</strong> to protect future Bluebook forms.</p>
      <div class="actions">${batch.existing ? `<a href="#batch-${esc(batch.id)}" data-action="jump-official-batch" data-id="${esc(batch.id)}">Jump to quick log</a>` :
        action('start-hard-batch', 'Start this Hard batch', 'primary')}
        ${officialButton('questionBankSearch', 'Open Student Question Bank')}</div></section>
    <section class="card speed-panel"><h2>Official calibration</h2>
    <p class="muted small">Compare fresh, timed Hard multiple-choice questions by skill. A gap is flagged only after at least 12 results from each source and two complete official batches.</p>
    ${calibration.length ? `<details ${calibration.some(row => row.drift) ? 'open' : ''}><summary>Raw accuracy and sample sizes</summary><ul class="line-list">
      ${calibration.map(row => `<li><strong>${esc(skills[row.skill].label)}</strong> · App ${pct(row.appAccuracy)} (${row.appCount}) · Official bank ${pct(row.officialAccuracy)} (${row.officialCount})
        · ${row.delta === null ? 'More evidence needed' : row.drift ? 'Official follow-up recommended' : 'No gap flagged'}</li>`).join('')}</ul></details>` : '<p class="muted small">Timed Hard multiple-choice results will appear here.</p>'}
    ${transferSkill ? `<div class="actions">${action('official-transfer', 'Start a fresh timed follow-up', 'primary', `data-skill="${transferSkill}"`)}</div>` : ''}
    </section>
    <div class="grid speed-panel"><section class="card"><h2>Bluebook forms</h2>
      <p>Record the forms you see in Bluebook. Once a form has been opened, it stays in your exposure history.</p>
      <form id="official-form-status"><div class="fields">
        <label class="field">Test number or name<input name="form" maxlength="70" required></label>
        <label class="field">Status<select name="status">${options({ fresh: 'Fresh', opened: 'Opened', completed: 'Completed' })}</select></label>
      </div><div class="actions"><button class="btn">Save form status</button>${officialButton('bluebook','Open Bluebook')}</div></form>
      ${inventory.length ? `<ul class="line-list">${inventory.map(row =>
        `<li><strong>${esc(row.form)}</strong> · ${esc(row.status)} · ${dateLabel(row.date)}</li>`).join('')}</ul>` : ''}
      </section><section class="card"><h2>Assign official questions</h2>
      <form id="official-assignment"><div class="fields">
        <label class="field">Skill<select name="skill">${options(choices, assignedSkill)}</select></label>
        <label class="field">Difficulty<select name="level">${options({ Easy: 'Easy', Medium: 'Medium', Hard: 'Hard' }, 'Medium')}</select></label>
      </div><div class="actions"><button class="btn primary">Save assignment</button></div></form>
      ${open.map(row => `<div class="speed-panel" id="batch-${esc(row.id)}"><h3>${esc(skills[row.skill].label)} · ${esc(row.level)}</h3>
        <p>Select ${bankFilters(row.skill, row.level).map(esc).join(' → ')}.
        Turn on <strong>Exclude Active Questions</strong> to keep Bluebook benchmarks fresh.</p>${officialButton('questionBankSearch','Open official question search')}
        <form class="official-quick-log" data-id="${esc(row.id)}">
          ${row.calibration ? `<p class="muted small">Choose ${row.batchSize} unseen multiple-choice questions before starting. Work independently under a timer. Log an explicit result for every item, including skips.</p>` : ''}
          <div class="fields"><label class="field wide">Item IDs or short labels<textarea name="ref" rows="3" maxlength="2400" required
            placeholder="Q101, correct&#10;Q102, guess"></textarea></label>
          ${row.calibration ? '<label class="field"><input type="checkbox" name="timed" required> Fresh, timed multiple-choice work, with no help</label>' :
            `<label class="field">Default result<select name="outcome">${options(officialOutcomes)}</select></label>
            <label class="field"><input type="checkbox" name="timed"> Timed</label>`}</div>
          <p class="muted small">Log up to 30 IDs, one per line. Add a comma and correct, guess, miss, or skipped to override the default. Keep question text in the official bank.</p>
          <div class="actions"><button class="btn" type="submit">Log results</button>
          ${action('complete-official', 'Finish assignment', 'quiet', `data-id="${esc(row.id)}"`)}
          ${row.calibration && !calibrationBatchRows(state.attempts, row).length ?
            action('close-incomplete-official', 'Close incomplete batch', 'quiet', `data-id="${esc(row.id)}"`) : ''}</div></form>
          ${row.batchSize ? '<p class="muted small">Fresh results help choose the focus skills for your next daily session.</p>' : ''}
          <p class="muted small">${row.batchSize ? (row.calibration ? state.attempts.filter(entry => entry.assignmentId === row.id).length : batchProgress(state.attempts, row.id)) +
            ' / ' + row.batchSize + (row.calibration ? ' outcomes logged' : ' new questions answered') :
            state.attempts.filter(entry => entry.assignmentId === row.id).length + ' logged'}</p>
        </div>`).join('')}
      ${assignments.some(row => row.completed) ? `<details><summary>Completed assignments</summary><ul class="line-list">
        ${assignments.filter(row => row.completed).slice(0, 12).map(row =>
          `<li>${esc(skills[row.skill].label)} · ${esc(row.level)} · ${dateLabel(row.completed)}</li>`).join('')}</ul></details>` : ''}
      </section></div>`;
}

function weeklyReviewView() {
  const today = localDate();
  const report = weeklyReview(state, today);
  const calibration = confidencePatterns(state.attempts, today);
  const plateau = plateauReport(state, today);
  const next = recommendation('primary');
  return `${heading('Weekly review', dateLabel(report.since) + ' through ' + dateLabel(today))}
    <p><a href="#progress">Back to Progress</a></p>
    <div class="grid">
      <section class="card"><h2>Recurring errors</h2>
      ${report.patterns.length ? `<ul class="line-list">${report.patterns.slice(0, 8).map(row =>
        `<li><strong>${esc(skills[row.skill].label)}</strong>${row.cause ? ' · ' + esc(causes[row.cause]) : ''}
          <p>${row.thisWeek} this week · ${row.lastWeek} prior week</p></li>`).join('')}</ul>` :
          '<p>Repeated errors will appear after enough fresh practice.</p>'}</section>
      <section class="card"><h2>Independent timed transfer</h2>
      ${report.transfer.length ? `<ul class="line-list">${report.transfer.map(row =>
        `<li>${esc(skills[row.skill].label)} · ${row.held ? 'Held up in the mix' : 'Needs another check'} · ${dateLabel(row.date)}</li>`).join('')}</ul>` :
        '<p>Pass a delayed check and complete a timed mixed follow-up to add evidence here.</p>'}
      <p><strong>Official SAT</strong> · ${report.official ? scoreLine(report.official) : 'No score saved'}</p>
      <p><strong>Fresh comparable Bluebook</strong> · ${report.bluebook ? scoreLine(report.bluebook) : 'No comparable score saved'}</p></section>
      <section class="card"><h2>Confidence patterns</h2>
      ${calibration.length ? `<ul class="line-list">${calibration.slice(0, 8).map(row =>
        `<li><strong>${esc(skills[row.skill].label)}</strong><p>${row.highMiss}/${row.high} high-confidence answers missed ·
          ${row.lowCorrect}/${row.low} low-confidence answers correct</p>
          ${row.highMiss && labAvailable(diagnosisItems, state, row.skill).length ?
            action('start-first-step', 'Check the first step', '', `data-skill="${row.skill}"`) : ''}
          ${row.lowCorrect ? '<p>Explain the rule from memory, then check it on a fresh item.</p>' : ''}</li>`).join('')}</ul>` :
        '<p>Mark guesses or high confidence while you practice, then review where confidence and accuracy differ.</p>'}</section>
      <section class="card"><h2>Next assignment</h2><h3>${esc(next.title)}</h3><p>${esc(next.detail)}</p>
      <div class="actions">${next.button} <a href="#plan">See the March plan</a></div>
      ${report.reviews.length ? queueList(report.reviews.slice(0, 3)) : ''}</section>
    </div>
    <section class="card speed-panel"><h2>Skills to discuss with a tutor</h2>
    ${plateau.length ? `<ul class="line-list">${plateau.map(row =>
      `<li><strong>${esc(row.skillLabel)}</strong><p>${esc(row.approaches.map(entry => entry.name).join(' · '))} ·
      ${row.remaining.length} later questions still caused trouble</p></li>`).join('')}</ul>
      ${action('export-tutor', 'Export tutor handoff')}` :
      '<p>A skill appears here when difficulty persists on different days after two documented approaches.</p>'}
    </section>`;
}

function accuracyView() {
  const trial = nextReadingTrial(state);
  const comparison = state.runs.filter(row => row.readingOrder && !row.repeated);
  return `${heading('Accuracy and pacing', 'Use short Module 1-style sets to test your checking and flag-and-return routines.')}
    <div class="actions"><a href="#today">Back to Today</a><a href="#playbook">Test-day playbook</a></div>
    <section class="card"><h2>Flag-and-return recovery sprint</h2>
      <p>If a question stalls you, make your best provisional choice or flag it and move on. Once you’ve visited the remaining questions, start the review pass and return to blanks and flags.</p>
      <div class="actions">${Object.entries(accuracySections).map(([key, label]) =>
        action('recovery-sprint', label + (recoverySet(state, key).repeated ? ' rehearsal' : ' sprint'), 'primary', `data-skill="${key}"`)).join('')}</div></section>
    <div class="grid speed-panel">
    ${Object.entries(accuracySections).map(([section, label]) => {
      const runs = state.runs.filter(row => row.accuracy?.section === section);
      const completePairs = completedPacingPairs(state.runs, section);
      const summaryLine = form => {
        const attempts = completePairs.map(pair => pair[form === 'usual' ? 0 : 1]);
        return `<li>${accuracyForms[form]} · ${attempts.reduce((n,row) => n + row.correct,0)}/${attempts.reduce((n,row) => n + row.total,0)}
          correct · ${attempts.reduce((n,row) => n + row.accuracy.blank,0)} blank · ${attempts.reduce((n,row) => n + row.accuracy.recovered,0)}
          recovered · ${attempts.reduce((n,row) => n + row.accuracy.reversed,0)} reversed</li>`;
      };
      const routine = runs.find(row => row.accuracy.form === 'routine');
      const records = routine ? state.attempts.filter(row => row.id.startsWith(routine.id + '-')) : [];
      const routineText = section === 'math' ? 'Before submitting, check signs, units, restrictions, and the quantity asked for.' :
        'Before submitting, check the clause boundary, the relationship between ideas, and whether the wording stays within the evidence.';
      return `<section class="card"><h2>${label}</h2><h3>Module 1 accuracy routine</h3><p>${routineText}</p>
        ${routine ? `<p>${routine.correct}/${routine.total} correct · ${records.filter(row => row.checkIssue && row.checkIssue !== 'none').length} preventable errors tagged</p>` :
          accuracySet(state, 'routine', section).length ? action('accuracy-trial', 'Start accuracy set', 'primary', `data-skill="${section}:routine"`) :
            '<p class="muted small">This form was opened. Use a fresh official set for an additional check.</p>'}
        <h3 class="section-heading">Compare pacing strategies</h3>
        <p>Try the two skill-matched forms on different days if possible. Both have the same clock. Changes are measured against each answer on first leaving the question. For flag and return, flag time sinks and select “Start review pass” after your first pass.</p>
        ${completePairs.length ? `<details><summary>Compare completed pairs · ${completePairs.length}</summary>
          <ul class="line-list">${summaryLine('usual')}${summaryLine('flagged')}</ul></details>` : ''}
        ${pacingRounds.map(round => `<h4>Matched pair ${round}</h4>
        <ul class="line-list">${['usual', 'flagged'].map(form => {
          const saved = runs.find(row => row.accuracy.form === form && (row.accuracy.round ?? 1) === round);
          if (saved) return `<li><strong>${accuracyForms[form]}</strong><p>${saved.correct}/${saved.total} correct ·
            ${saved.accuracy.blank} blank · ${saved.accuracy.recovered} recovered · ${saved.accuracy.reversed} changed from right to wrong</p>
            ${form === 'flagged' && !saved.accuracy.reviewed ? '<p class="muted small">No review pass recorded. Treat this attempt as a rehearsal.</p>' : ''}</li>`;
          return `<li>${accuracySet(state, form, section, round).length ?
            action('accuracy-trial', 'Start ' + accuracyForms[form].toLowerCase(), '', `data-skill="${section}:${form}:${round}"`) :
            'Form already opened'}</li>`;
        }).join('')}</ul>`).join('')}
      </section>`;
    }).join('')}</div>
    <section class="card speed-panel"><h2>Reading and Writing order trial</h2>
    <p>Try linear order and grammar first on two unused standalone 32-minute forms. Compare raw correct answers and blanks. One pair is a trial of a routine, and difficulty can vary across forms.</p>
    ${comparison.length ? `<ul class="line-list">${comparison.map(row =>
      `<li>${readingOrders[row.readingOrder]} · Form ${row.readingForm.toUpperCase()} · ${row.correct}/${row.total} correct · ${row.orderBlank} blank</li>`).join('')}</ul>` : ''}
    ${trial ? action('reading-order', comparison.length ? 'Try ' + readingOrders[trial.order].toLowerCase() : 'Start order trial', 'primary') :
      comparison.length === 2 ? '' : '<p class="muted small">A comparison needs unused standalone forms.</p>'}</section>`;
}

function skillLabView() {
  const item = diagnosis && quizById[diagnosis.item];
  if (!item) {
    return `${heading('First-step checks', 'Find out whether the setup, the finish, or the evidence selection is getting in the way.')}
      <p><a href="#today">Back to Today</a></p><section class="card form-card">
        <form id="choose-diagnosis"><label class="field">Skill<select name="skill" required>
        <option value="">Choose a skill</option>${Object.values(domains).map(domain =>
          `<optgroup label="${esc(domain.name)}">${Object.keys(domain.skills).map(skill => {
            const fresh = labAvailable(diagnosisItems, state, skill).length;
            const prior = state.attempts.some(row => row.skill === skill && row.diagnosis && diagnosisItems.some(item => item.id === row.ref));
            return `<option value="${skill}"${fresh || prior ? '' : ' disabled'}>${esc(skills[skill].label)}
              ${fresh ? ' · fresh check' : prior ? ' · alternate explanation' : ' · all items opened'}</option>`;
          }).join('')}</optgroup>`).join('')}</select></label>
          <div class="actions"><button class="btn primary">Open first-step check</button></div>
        </form></section>`;
  }
  const { phase, move, alternate } = diagnosis;
  const alternateLogged = state.attempts.some(row => row.id === diagnosis.id && (row.alternate || row.alternateReviewedOn));
  if (phase === 'alternate') return `${heading('Alternate explanation', skills[item.skill].label)}
    <section class="card speed-task">${passageView(item)}<p class="prompt">${esc(item.prompt)}</p>
    <div class="feedback"><p>${esc(item.alternate)}</p></div>
    <div class="actions">${alternateLogged ? '<span class="muted">Alternate approach logged</span>' :
      action('mark-alternate', 'I tried this approach', 'primary')}
      ${action('close-first-step', 'Back to first-step checks')}<a class="btn" href="#today">Back to Today</a></div></section>`;
  const reading = skills[item.skill].section === 'Reading and Writing';
  const answerInput = item.choices ? item.choices.map((choice, index) =>
    `<label class="choice"><input type="radio" name="response" value="${index}"> ${esc(choice)}</label>`).join('') :
    '<label class="field">Answer<input name="response" maxlength="30" inputmode="text"></label>';
  const findings = {
    independent: 'You solved this independently.',
    'setup-helped': 'The setup helped you finish. Practice making that first move yourself.',
    'needs-followup': 'The supplied setup was not enough on this question. Review the steps that follow it.',
    unresolved: 'There is not enough evidence to tell which step caused the difficulty.',
  };
  const rescueButton = phase === 'rescue' && !diagnosis.setupShown ? action('first-step-rescue', 'Show only the setup', 'primary') : '';
  const pattern = Object.values(mistakePatterns).find(row => row.practice.id === item.id);
  return `${heading('First-step check', pattern?.label ?? skills[item.skill].label)}
    <section class="card speed-task">${pattern && phase === 'move' ? `<details><summary>Worked example</summary>
      <p>${esc(pattern.example)}</p></details>` : ''}${passageView(item)}<p class="prompt">${esc(item.prompt)}</p>
      ${move ? `<p><strong>Your first move</strong> · ${esc(move)}</p>` : ''}
      ${phase === 'move' ? `<form id="diagnosis-move">
        <label class="field">${reading ? 'Which words or facts should your answer have to account for?' :
          'Write your first equation, diagram labels, or starting move.'}
          <textarea name="move" required maxlength="250"></textarea></label>
        <div class="actions"><button class="btn primary">Save first move</button></div></form>` :
        phase === 'done' ? `<div class="feedback" role="status"><strong>${esc(findings[diagnosis.finding])}</strong>
          <p>${esc(alternate ? item.alternate : item.explanation)}</p>
          ${selectedChoiceFeedback(item, diagnosis.first)}
          ${alternate ? '<p class="muted small">This explanation uses a different approach because the error has recurred.</p>' : ''}
          </div><div class="actions">${!alternate ? action('review-alternate', 'See another approach', '', `data-skill="${item.skill}"`) : ''}
            ${action('close-first-step', 'More first-step checks')}<a class="btn primary" href="#today">Back to Today</a></div>` :
        phase === 'rescue' && !diagnosis.setupShown ?
          `<p>Your independent answer is saved. Try again with the setup, or finish and review.</p>
          <div class="actions">${rescueButton}${action('finish-first-step', 'Finish without setup')}</div>` :
          `${diagnosis.setupShown ? `<p class="speed-guidance">${esc(item.setup)}</p>` : ''}
          <form id="diagnosis-answer"><fieldset><legend>${diagnosis.setupShown ? 'Try using the setup' : 'Answer independently'}</legend>
          ${answerInput}</fieldset><div class="actions"><button class="btn primary">${diagnosis.setupShown ? 'Check and save' : 'Save independent answer'}</button></div></form>`}
      ${phase === 'done' ? '' : `<div class="actions">${action('close-first-step', 'Leave check', 'quiet')}</div>`}
    </section>`;
}

function openDiagnosis(skill, review = false, patternId) {
  if (run) return flash('Finish or resume the current practice first.');
  if (diagnosis && !['done', 'alternate'].includes(diagnosis.phase)) return navigate('lab');
  if (!Object.hasOwn(skills, skill)) return;
  const available = labAvailable(diagnosisItems, state, skill);
  const pattern = mistakePatterns[patternId];
  const item = pattern ? available.find(row => row.id === pattern.practice.id) :
    available.find(row => !row.id.startsWith('pattern-guide-'));
  if (pattern && !item) return flash('This guided example has already been opened. Check your review queue.');
  const prior = state.attempts.filter(row => row.skill === skill);
  const previous = prior.findLastIndex(row => row.diagnosis);
  try {
    if (review || !item) {
      const entry = prior.findLast(row => row.diagnosis && diagnosisItems.some(candidate => candidate.id === row.ref));
      if (!entry) return flash('Complete a first-step check on this skill to review the explanation here.');
      setDiagnosis({ item: entry.ref, id: entry.id, phase: 'alternate' });
    } else {
      const alternate = previous >= 0 && prior.slice(previous + 1).some(row =>
        row.fresh && !row.guided && ['miss', 'guess'].includes(row.outcome));
      write({ ...state, labOpened: [...(state.labOpened ?? []), item.id] });
      setDiagnosis({ item: item.id, id: uid(), phase: 'move', alternate });
    }
    navigate('lab');
  } catch (error) { flash(error.message); }
}

function finishDiagnosis(assisted = '') {
  const item = quizById[diagnosis.item];
  const finding = diagnosisResult(item, diagnosis.first, assisted, diagnosis.setupShown);
  const pattern = Object.values(mistakePatterns).find(row => row.practice.id === item.id);
  const entry = { id: diagnosis.id, date: localDate(), ref: item.id, skill: item.skill, level: item.level, fresh: true,
    outcome: finding === 'independent' ? 'correct' : finding === 'setup-helped' ? 'help' :
      diagnosis.first || assisted ? 'miss' : 'skipped',
    work: diagnosis.move, response: diagnosis.first, diagnosis: finding, setupShown: diagnosis.setupShown,
    alternate: diagnosis.alternate, ...(diagnosis.setupShown ? { guided: true } : {}),
    ...(finding === 'setup-helped' ? { cause: 'setup' } : {}),
    ...(pattern ? { guided: true, cue: pattern.cue, ...(diagnosis.first ? { repairedOn: localDate() } : {}) } : {}) };
  try {
    if (!state.attempts.some(row => row.id === entry.id)) write({ ...state, attempts: [...state.attempts, entry] });
    setDiagnosis({ ...diagnosis, phase: 'done', finding });
    render();
  } catch (error) { flash(error.message); }
}

function clinicView() {
  const focus = readingFocus(state.attempts, localDate());
  const choices = Object.fromEntries(Object.keys(readingMoves).map(skill => [skill, skills[skill].label]));
  const opened = (state.pilotOpened ?? []).some(id => id.startsWith('read-diagnostic-'));
  const assessed = state.runs.some(run => run.kind === 'reading-diagnostic');
  return `${heading('Reading and Writing lab', 'Find the skills that cost you questions, practice the method, then try a fresh check.')}
    <section class="card course-highlight"><h2>Reading and Writing diagnostic</h2>
      <p>12 original questions in 15 minutes. The report shows the questions you missed, guessed on, or left blank by skill.</p>
      ${opened ? '<p class="muted small">This form has been opened. A repeat is for rehearsal.</p>' : ''}
      <div class="actions">${action('reading-diagnostic', 'Start Reading and Writing diagnostic', 'primary')}
        ${assessed ? '<a href="#progress">Open a saved report</a>' : ''}</div></section>
    ${focus.length ? `<h2 class="section-heading">Skills to revisit</h2><section class="card"><ul class="line-list">${focus.slice(0, 3).map(row =>
      `<li><strong>${esc(skills[row.skill].label)}</strong><p class="muted small">${row.misses} missed · ${row.guesses} unsure correct · ${row.blanks} blank · ${row.seen} recent questions</p>
        <div class="actions">${action('show-lesson', 'Open related lesson', '', `data-skill="${row.skill}"`)}${teachingActions(row.skill)}</div></li>`).join('')}</ul></section>` : ''}
    <h2 class="section-heading">Practice by error type</h2>
    <section class="card"><form id="reading-error-practice"><div class="fields">
      <label class="field">Skill<select name="skill">${options(choices, focus.find(row => readingMoves[row.skill])?.skill)}</select></label>
      <label class="field">What got in the way?<select name="cause">${options(causes, 'setup')}</select></label>
      </div><div class="actions"><button class="btn primary" type="submit">Practice this error</button></div></form></section>
    <div class="grid-three speed-panel">${Object.entries(readingMoves).map(([skill, move]) =>
      `<section class="card"><h3>${esc(skills[skill].label)}</h3><p>${esc(move)}</p>
      <div class="actions">${teachingActions(skill)}${action('show-lesson', 'Open lesson', 'quiet', `data-skill="${skill}"`)}</div></section>`).join('')}</div>`;
}

function focusedEvidenceCard(today, skill, primarySkill) {
  const preview = exactChecks(today);
  const rows = (skill ? [preview[skill]] : Object.values(preview)).filter(row => row?.applied);
  if (!rows.length) return '';
  return `<section class="card speed-panel"><h2>Correction checks</h2>
    <ul class="line-list">${rows.map(({ lesson, due, target, passes }) => `
      <li><strong>${esc(lesson.title)}</strong>
        <p>${passes.length === 2 ? 'Held on two fresh timed questions.' :
          passes.length === 1 ? 'One of two fresh timed checks passed.' : 'Practice completed. A fresh check will test this step.'}</p>
        ${passes.length ? `<ul class="steps">${passes.map(({ item, date }) =>
          `<li>${esc(item.checkEvidence)} · ${dateLabel(date)}</li>`).join('')}</ul>` : ''}
        ${due && target && lesson.skill !== primarySkill ? due <= today ?
          `<div class="actions">${action('retest', 'Start a fresh timed check', 'primary', `data-skill="${lesson.skill}"`)}</div>` :
          `<p class="muted small">Next check · ${dateLabel(due)}</p>` : ''}
        ${due && !target ? '<p class="muted small">All dedicated check questions have been opened.</p>' : ''}
      </li>`).join('')}</ul></section>`;
}

function focusedLessonView() {
  const session = focusedSession;
  const lesson = focusedLessons[session.skill];
  const item = focusedQuestion(session);
  const header = `<div class="focused-header row wrap"><h1>${esc(lesson.title)}</h1>
    ${action('close-focused', 'Back to lesson', 'quiet')}</div>`;
  if (!item) {
    return header + `<section class="card speed-task"><h2 tabindex="-1" id="focused-feedback">What changed?</h2>
      <ol class="steps">${lesson.contrast.map((question, index) => {
        const response = session.answers[index];
        return `<li>${passageView(question)}<p>${esc(question.prompt)}</p>
          <p><strong>Your answer</strong> · ${esc(question.choices[response])}</p>
          <p><strong>${grade(question, response) ? 'Correct' : 'Correct answer'}</strong> ·
            ${grade(question, response) ? esc(question.explanation) : esc(question.choices[question.answer])}</p>
          ${grade(question, response) ? '' : `<p>${esc(question.explanation)}</p>`}</li>`;
      }).join('')}</ol>
      <div class="actions">${session.followUp ? action('finish-focused', 'Back to Today', 'primary') : action('focused-apply', 'Try a full problem', 'primary')}</div></section>`;
  }

  const contrast = session.phase === 'contrast';
  const guided = ['step', 'retry'].includes(session.phase);
  const first = session.phase === 'probe';
  const applied = session.phase === 'application';
  const submitted = session.answer !== undefined;
  const correct = submitted && grade(item, session.answer);
  const label = contrast ? ['Case 1 of 2', 'Case 2 of 2', 'What made the difference?'][session.answers.length] :
    first ? 'Choose your first move' : guided ? 'Practice one move' : 'Solve a full problem';
  const earlier = contrast && session.answers.length ? lesson.contrast.slice(0, Math.min(2, session.answers.length)) : [];
  const correction = applied && correct ? exactChecks()[session.skill] : null;
  const due = correction?.target ? correction.due : null;
  return header + `<section class="card speed-task focused-task">
    <h2 tabindex="-1" id="focused-prompt">${label}</h2>
    ${guided ? `<p>${esc(lesson.cue)}</p><ol class="steps">${lesson.example.map(line => `<li>${esc(line)}</li>`).join('')}</ol>` : ''}
    ${earlier.length ? `<div class="focused-compare">${earlier.map((question, index) => `<div>
      <strong>Case ${index + 1}</strong>
      ${question.passage && question.passage !== item.passage && (index === 0 || question.passage !== earlier[0].passage) ?
        passageView({ passage: question.passage }) : ''}
      ${question.figure && question.figure !== item.figure && (index === 0 || question.figure !== earlier[0].figure) ?
        questionFigure(question.figure) : ''}
      ${question.prompt !== item.prompt && (index === 0 || question.prompt !== earlier[0].prompt) ? `<p>${esc(question.prompt)}</p>` : ''}
    </div>`).join('')}</div>` : ''}
    ${passageView(item)}<p class="prompt">${esc(item.prompt)}</p>
    ${submitted ? `<div class="feedback" id="focused-feedback" role="status" tabindex="-1">
      <p><strong>${correct ? 'Correct.' : 'Here’s the move to use.'}</strong> ${esc(item.explanation)}</p>
      ${!correct ? `<p>Correct answer · ${esc(item.choices[item.answer])}</p>` : ''}
      </div>
      ${applied && correct ? `<p><strong>Practice complete.</strong> ${due ? `Your next timed check is due ${dateLabel(due)}.` : 'See Today for your correction checks.'}</p>` : ''}
      <div class="actions">${applied ?
        correct ? action('finish-focused', 'Back to Today', 'primary') +
          action('start-focused', 'Try Change one thing', 'quiet', `data-skill="${session.skill}" data-id="contrast-followup"`) :
          action('start-focused', 'Practice the step again', 'primary', `data-skill="${session.skill}" data-id="step"`) :
        action('focused-next', correct || session.phase === 'retry' ? 'Try a full problem' :
          first ? 'Walk me through it' : 'Try a fresh step', 'primary')}</div>
      ` :
      `<form id="focused-lesson-form"><fieldset><legend>Your answer</legend>${item.choices.map((choice, index) =>
        `<label class="choice"><input type="radio" name="answer" value="${index}" required><span>${esc(choice)}</span></label>`).join('')}</fieldset>
        <div class="actions focused-controls"><button type="submit" class="btn primary">${contrast ? 'Continue' : 'Check answer'}</button>
          ${first ? action('start-focused', 'I’m stuck', 'quiet', `data-skill="${session.skill}" data-id="step"`) : ''}</div></form>`}
  </section>`;
}

const classroomUI = classroom(accountKey('sat-classroom-v1'),familyAccount?(id,text)=>familyRequest('tutor',familyAccount.uid,{id,step:'board',text}):null);
root.addEventListener('click', e=>classroomUI.click(e,localDate()));
window.addEventListener('hashchange',classroomUI.reset);
function learnView() {
  if (focusedSession) return focusedLessonView();
  const lesson = activeLesson && lessons[activeLesson];
  const graph = activeGraph && graphDemos[activeGraph];
  if (graph) return `${heading(graph.title, 'Move the slider, read the graph, then check your answer against the equations.')}
    <div class="actions course-nav"><button class="btn quiet" data-action="learn-home">Back to Learn</button>
    <a class="btn quiet" href="#desmos">Desmos speed course</a></div>
    <div class="practice-layout"><section class="card">
      <p class="prompt">${esc(graph.prompt)}</p>
      <div class="graph-legend"><span>${esc(graph.first)}</span><span>${esc(graph.second)}</span></div>
      <canvas class="demo-graph" id="demo-graph" width="620" height="415" role="img" aria-label="Coordinate graph of the two equations. Intersection coordinates are listed below."></canvas>
      <label class="field">${esc(graph.parameter)} <output id="graph-parameter-value">${graph.start}</output>
        <input id="graph-parameter" type="range" min="${graph.min}" max="${graph.max}" step="0.5" value="${graph.start}"></label>
      <p class="muted small" id="graph-points"></p>
      <form id="graph-form"><label class="field">Your answer<input name="graph-answer" required type="text" maxlength="25" placeholder="Enter a number or fraction"></label>
      <div class="actions"><button class="btn primary" type="submit">Check graph answer</button></div>
      <div class="feedback" role="status" id="graph-feedback" hidden></div></form></section>
      <aside class="card"><h2>Try it in Desmos</h2><p class="muted">Enter these expressions in the SAT calculator.</p>
      <ol class="steps">${graph.desmos.map(step => `<li>${esc(step)}</li>`).join('')}</ol>
      ${officialButton('desmos', 'Open Desmos Test Mode')}</aside></div>`;
  if (lesson) {
    const reviews = getReviews(state.attempts, state.retestDates);
    const focused = focusedLessons[activeLesson];
    return `${heading(lesson.title, lesson.intro)}
      <button class="btn quiet" data-action="learn-home">Back to Learn</button>
      ${classroomUI.view(activeLesson)}
      ${focused ? `<section class="card speed-panel"><h2>${esc(focused.title)}</h2>
        <div class="actions">${lessonDrafts.has(focused.skill) ?
          action('resume-focused', 'Resume lesson', 'primary', `data-skill="${focused.skill}"`) :
          action('start-focused', 'Start lesson', 'primary', `data-skill="${focused.skill}" data-id="probe"`)}</div></section>
        ${focusedEvidenceCard(localDate(), focused.skill)}` : ''}
      ${focused ? '<details class="speed-panel"><summary>Review the method</summary>' : ''}
      <section class="card"><h2>Worked example</h2><p class="prompt">${esc(lesson.problem)}</p>
      <ol class="steps">${lesson.steps.map(step => `<li>${esc(step)}</li>`).join('')}</ol>
      <p><strong>Prevention cue</strong> · ${esc(lesson.cue)}</p><div class="actions">
      ${action('lesson', focused ? 'Try more practice questions' : 'Start guided practice', focused ? '' : 'primary', `data-skill="${activeLesson}"`)}
      ${teachingActions(activeLesson)}
      ${reasoningItems.some(item => item.skill === activeLesson) ?
        action('reasoning-lesson', 'Practice evidence and distractors', '', `data-skill="${activeLesson}"`) : ''}
      ${lesson.graph ? action('show-graph', 'Try the interactive graph', '', `data-id="${lesson.graph}"`) : ''}</div></section>
      ${focused ? '</details>' : ''}
      <h2 class="section-heading">Delayed retest</h2><section class="card">${queueList(reviews.filter(review => review.skill === activeLesson))}</section>`;
  }
  const cards = section => Object.entries(lessons).filter(([id]) => skills[id].section === section)
    .map(([id, item]) => `<section class="card"><h3>${esc(item.title)}</h3><p class="muted">${esc(item.intro)}</p>
      <div class="actions">${action('show-lesson', 'Open lesson', 'primary', `data-skill="${id}"`)}</div></section>`).join('');
  return `${heading('Learn', 'Study a worked example, practice the method, and return for a fresh mixed retest.')}<div class="actions"><a href="#cards">Review skill cards</a><a href="#reading-coach">Reading and Writing coach</a></div>
    <div class="grid-three"><a class="btn" href="#learn" data-action="learn-section" data-id="math-lessons">Math lessons</a>
    <a class="btn" href="#learn" data-action="learn-section" data-id="reading-lessons">Reading and Writing</a>
    <a class="btn" href="#desmos">Desmos speed course</a></div>
    ${lessonDrafts.size ? `<div class="actions speed-panel">${action('resume-focused', 'Resume lesson', 'primary',
      `data-skill="${[...lessonDrafts.values()].at(-1).skill}"`)}</div>` : ''}
    ${classroomUI.paths(state,localDate())}
    <details class="card training-note"><summary>Visual walkthroughs</summary>
      <p>Reveal one step at a time. Try to predict the next move before you open it.</p>
      ${visualExamples()}</details>
    <section class="card speed-panel"><h2>Step-by-step lessons</h2><div class="actions">
      ${Object.values(focusedLessons).map(lesson => action('show-lesson', esc(lesson.title), '', `data-skill="${lesson.skill}"`)).join('')}
    </div></section>
    <h2 class="section-heading" id="math-lessons">Math lessons</h2><div class="grid-three">${cards('Math')}</div>
    <h2 class="section-heading" id="reading-lessons">Reading and Writing lessons</h2><div class="grid-three">${cards('Reading and Writing')}</div>
    <h2 class="section-heading" id="graph-lessons">Desmos practice</h2><div class="grid-three">
    ${Object.entries(graphDemos).map(([id, item]) => `<section class="card"><h3>${esc(item.title)}</h3>
      <div class="actions">${action('show-graph', 'Explore graph', '', `data-id="${id}"`)}</div></section>`).join('')}</div>`;
}

function updateGraph() {
  const slider = root.querySelector('#graph-parameter');
  if (!slider) return;
  const demo = graphDemos[activeGraph];
  const value = Number(slider.value);
  root.querySelector('#graph-parameter-value').value = value;
  plotGraph(root.querySelector('#demo-graph'), demo, value);
  const shown = demo.points(value).filter(([x, y]) => Math.abs(x) <= 6 && Math.abs(y) <= 9);
  root.querySelector('#graph-points').textContent = shown.length ?
    'Visible intersections: ' + shown.map(([x, y]) => `(${Number(x.toFixed(2))}, ${Number(y.toFixed(2))})`).join(', ') :
    'No intersection in the current graph window.';
}

function logView() {
  const item = state.attempts.find(entry => entry.id === editing);
  const skill = item?.skill ?? prefillSkill ?? '';
  const allSkills = Object.values(domains).map(domain => `<optgroup label="${esc(domain.name)}">
    ${options(domain.skills, skill)}</optgroup>`).join('');
  const allEntries = descending(attemptFreshness(state.attempts));
  const entries = allEntries.filter(entry =>
    !entry.trial && (['miss', 'guess', 'help'].includes(entry.outcome) || entry.slow || entry.confidence === 'low'));
  return `${heading('Mistake log', 'Capture the first wrong step and one cue to try next time. Log a fresh correct answer here when you finish an official retest.')}
    <section class="card form-card"><h2>${item ? 'Edit practice record' : 'Log a practice item'}</h2>
    <form id="log-form"><div class="fields">
      <label class="field mobile-wide">Skill<select name="skill" required><option value="">Choose a skill</option>${allSkills}</select></label>
      <label class="field mobile-wide">Question reference<input required name="ref" maxlength="120" placeholder="Example: Bluebook 7 M1 Q12" value="${esc(item?.ref)}"></label>
      <label class="field">Date<input name="date" type="date" max="${localDate()}" required value="${item?.date ?? localDate()}"></label>
      <label class="field">Difficulty<select name="level">${options(Object.fromEntries(levels.map(x => [x, x])), item?.level ?? 'Unknown')}</select></label>
      <label class="field">First result<select name="outcome">${options(outcomes, item?.outcome ?? 'miss')}</select></label>
      <label class="field">Confidence when answering<select name="confidence">${options(confidence, item?.confidence ?? 'unknown')}</select></label>
      <label class="field wide">What caused the miss?<select name="cause"><option value="">Choose if known</option>${options(causes, item?.cause)}</select></label>
      <label class="field wide">First wrong step<textarea name="step" maxlength="250" placeholder="I set the discount and tax as one percentage.">${esc(item?.step)}</textarea></label>
      <label class="field wide">Prevention cue<input name="cue" maxlength="250" placeholder="Apply discount and tax as two multipliers." value="${esc(item?.cue)}"></label>
      <label class="field"><input type="checkbox" name="timed" ${item?.timed ? 'checked' : ''}> Timed</label>
      <label class="field"><input type="checkbox" name="slow" ${item?.slow ? 'checked' : ''}> Took too long</label>
      <label class="field wide"><input type="checkbox" name="fresh" ${item?.fresh !== false ? 'checked' : ''}> First time seeing this question</label>
    </div><div class="actions"><button class="btn primary" type="submit">Save practice record</button>
      ${item ? action('cancel-edit', 'Cancel', 'quiet') : ''}</div><p class="form-error" role="alert" hidden></p></form></section>
    <h2 class="section-heading">Mistake timeline</h2>
    <section class="card">${entries.length ? `<ul class="line-list">${entries.slice(0, 30).map((entry, index) =>
      `<li>${entries[index - 1]?.date === entry.date ? '' : `<h3 class="timeline-day">${dateLabel(entry.date)}</h3>`}<div class="row wrap"><div><strong>${esc(skills[entry.skill].label)}</strong><p class="muted small">${esc(entry.ref)} · ${dateLabel(entry.date)}${entry.fresh ? '' : ' · Repeat'}</p></div>
      ${tagged(outcomes[entry.outcome], entry.outcome === 'correct' ? 'good' : 'warm')}</div>
      <p class="muted small">${esc(causes[entry.cause] ?? 'Cause unrecorded')} · ${esc(confidence[entry.confidence])} confidence
        ${entry.repairedOn ? ' · Reviewed ' + dateLabel(entry.repairedOn) : ''}</p>
      ${entry.cue ? `<p class="small">${esc(entry.cue)}</p>` : ''}
      <div class="actions">${action('edit', 'Edit', 'quiet', `data-id="${esc(entry.id)}"`)}
      ${lessons[entry.skill] ? action('show-lesson', 'Open related lesson', 'quiet', `data-skill="${entry.skill}"`) : ''}
      ${adaptiveTopics[entry.skill] ? action('show-adaptive', 'Practice this error pattern', 'quiet', `data-skill="${entry.skill}"`) : ''}
      ${teachingMoves[entry.skill] ? teachingActions(entry.skill) : ''}</div></li>`).join('')}</ul>` :
      '<p class="muted">Missed, guessed, and slow questions will appear here.</p>'}
    <details class="plan-settings"><summary>All recent practice records</summary><ul class="line-list">${allEntries.slice(0, 30).map(entry =>
      `<li class="row wrap"><span>${esc(entry.ref)} · ${esc(outcomes[entry.outcome])}</span>
        ${action('edit', 'Edit record', 'quiet', `data-id="${esc(entry.id)}"`)}</li>`).join('')}</ul></details></section>`;
}

function scoreLine(score) {
  return [
    score.total === null ? '' : String(score.total),
    score.math === null ? '' : 'Math ' + score.math,
    score.reading === null ? '' : 'Reading and Writing ' + score.reading,
  ].filter(Boolean).join(' · ');
}

function scoreFields(score) {
  return `
    <label class="field wide">Total<input name="total" type="number" min="400" max="1600" step="10" placeholder="400–1600" value="${score?.total ?? ''}"></label>
    <label class="field">Math<input name="math" type="number" min="200" max="800" step="10" placeholder="If known" value="${score?.math ?? ''}"></label>
    <label class="field">Reading and Writing<input name="reading" type="number" min="200" max="800" step="10" placeholder="If known" value="${score?.reading ?? ''}"></label>`;
}

function scoreDomains(score) {
  return `<details class="plan-settings" ${Object.keys(score?.domainSignals ?? {}).length ? 'open' : ''}><summary>Domain results from the report</summary>
    <p class="muted small">Use the bars to mark lower, middle, or higher areas on this report. Leave any unknown areas blank.</p>
    <div class="fields">${Object.entries(domains).map(([id, domain]) => `<label class="field">${esc(domain.name)}
      <select name="domain-${id}"><option value="">Not entered</option>${options(domainSignals, score?.domainSignals?.[id])}</select></label>`).join('')}</div>
    </details>`;
}

function readScoreDomains(read) {
  const selected = Object.fromEntries(Object.keys(domains).map(domain => [domain, read('domain-' + domain)])
    .filter(([, value]) => Object.hasOwn(domainSignals, value)));
  return Object.keys(selected).length ? { domainSignals: selected } : {};
}

function testDayFields(record, includeConditions) {
  return `${includeConditions ? `<fieldset class="plan-settings" data-bluebook${record && record.source !== 'bluebook' ? ' hidden' : ''}>
    <legend>Bluebook practice conditions</legend>
    ${Object.entries(conditions).map(([key, label]) =>
      `<label class="field"><input type="checkbox" name="test-condition" value="${key}" ${record?.testDay?.checks.includes(key) ? 'checked' : ''}> ${esc(label)}</label>`).join('')}
  </fieldset>` : ''}
  <fieldset class="plan-settings"><legend>What happened during the test?</legend>
    <div class="fields">${Object.entries(obstacles).map(([key, label]) =>
      `<label class="field"><input type="checkbox" name="test-obstacle" value="${key}" ${record?.testDay?.issues.includes(key) ? 'checked' : ''}> ${esc(label)}</label>`).join('')}
    <label class="field">Which section was affected?<select name="test-section"><option value="">Choose a section</option>
      ${options(debriefSections, record?.testDay?.section)}</select></label>
    <label class="field">Module affected<select name="test-module"><option value="">Both or unsure</option>
      ${options({ 1: 'Module 1', 2: 'Module 2' }, record?.testDay?.module)}</select></label></div>
  </fieldset>`;
}

function readTestDay(data) {
  return testDayDetails({ checks: data.getAll('test-condition'), issues: data.getAll('test-obstacle'), section: data.get('test-section'), module: data.get('test-module') });
}

function scoreGapFollowUp(plan) {
  const controls = {
    'hard-math': () => action('hard-math', 'Start a fresh timed Math module', 'primary'),
    'reading-module': () => action('reading-module', 'Start a fresh timed Reading and Writing module', 'primary', 'data-skill="hard"'),
    lesson: () => action('show-lesson', 'Open the focus lesson', 'primary', `data-skill="${esc(plan.skill)}"`),
    bluebook: () => officialButton('bluebook', 'Open Bluebook'),
    device: () => officialButton('devicePrep', 'Prepare your device'),
  };
  return `<h3>Check what may have caused the gap</h3><p>${esc(plan.hypothesis)}</p>
    <p><strong>What to look for</strong> · ${esc(plan.measure)}</p>
    ${plan.observed ? `<p>Latest fresh module · ${dateLabel(plan.observed.date)} · ${plan.observed.blank} unanswered out of ${plan.observed.total}, including ${plan.observed.lateBlank} in the final quarter.</p>` : ''}
    <div class="actions">${controls[plan.activity]()}</div>`;
}

function testDayPanel(today) {
  const benchmark = testDayReport(state, today);
  const recurring = repeatedTestDayIssues(state, today);
  const points = value => value === null ? '—' : (value > 0 ? '+' : '') + value;
  const scoreCells = row => `<td>${row.total ?? '—'}</td><td>${row.math ?? '—'}</td><td>${row.reading ?? '—'}</td>`;
  const current = benchmark.recent.map(row => `<tr><th scope="row">Bluebook ${esc(row.form)} · ${dateLabel(row.date)}</th>${scoreCells(row)}</tr>`);
  return `<div class="grid speed-panel"><section class="card"><h2>Recent verified benchmarks</h2>
    ${benchmark.atGoal ? `<p><strong>You reached ${state.goal} on both recent verified forms.</strong></p>` :
      '<p>Log two fresh Bluebook forms under test-day conditions to see how consistently you reach your target.</p>'}
    ${current.length || benchmark.official ? `<div class="table-wrap"><table>
      <thead><tr><th scope="col">Sitting</th><th scope="col">Total</th><th scope="col">Math</th><th scope="col">Reading and Writing</th></tr></thead>
      <tbody>${current.join('')}${benchmark.official ? `<tr><th scope="row">Official SAT · ${dateLabel(benchmark.official.date)}</th>${scoreCells(benchmark.official)}</tr>` : ''}</tbody></table></div>` : ''}
    ${benchmark.matched.length ? `<h3>Official SAT minus prior Bluebook</h3><div class="table-wrap"><table>
      <thead><tr><th scope="col">Practice form</th><th scope="col">Total</th><th scope="col">Math</th><th scope="col">Reading and Writing</th></tr></thead>
      <tbody>${benchmark.matched.map(({ row, differences }) => `<tr><th scope="row">${esc(row.form)} · ${dateLabel(row.date)}</th>
      <td>${points(differences.total)}</td><td>${points(differences.math)}</td><td>${points(differences.reading)}</td></tr>`).join('')}</tbody></table></div>
      <p class="muted small">${benchmark.matched.length} verified Bluebook ${benchmark.matched.length === 1 ? 'sitting' : 'sittings'} in the six weeks before ${dateLabel(benchmark.official.date)}. Scores can vary across sittings. App rehearsals report raw results and timing.</p>
      <ul class="line-list">${benchmark.sections.map(row => `<li><strong>${row.section}</strong>
        <p>${row.count ? `${row.low === row.high ? points(row.low) : points(row.low) + ' to ' + points(row.high)} points across ${row.count} comparable ${row.count === 1 ? 'sitting' : 'sittings'}.` : 'Add section scores to compare this section.'}</p>
        ${row.pace || row.guesses || row.focus ? `<p>Matched Bluebook notes: ${row.pace} pacing, ${row.guesses} guessed${row.focus ? `. Focus skill: ${esc(skills[row.focus.skill].label)} (${row.focus.count} missed or guessed).` : '.'}</p>` :
          '<p class="muted small">No question-level pacing, guesses, or misses logged for these sittings.</p>'}
        </li>`).join('')}</ul>` :
      '<p class="muted small">A gap appears after an official sitting with a verified Bluebook benchmark in the previous six weeks.</p>'}
    ${benchmark.excluded ? `<p class="muted small">${benchmark.excluded} other Bluebook ${benchmark.excluded === 1 ? 'entry stays' : 'entries stay'} in score history.</p>` : ''}
    <div class="actions"><a class="btn primary" href="#debrief">Log a Bluebook sitting</a><a class="btn" href="#progress">Log or edit an official score</a></div>
    </section><section class="card"><h2>Rehearse your test-day routine</h2>
    <ul class="line-list">
      <li>Pick an unused form in Bluebook and begin near your test-day start time.</li>
      <li>Use your intended device and allowed calculator. Follow your approved accommodations if applicable.</li>
      <li>Finish both sections in one sitting with the scheduled break. Put away your phone and work independently.</li>
      <li>Afterward, log where you rushed, got stuck, or lost focus.</li>
    </ul>
    <div class="actions">${officialButton('bluebook', 'Open Bluebook')} ${officialLink('devicePrep', 'Prepare your device')}</div>
    <h3>Try next${benchmark.section ? ' · ' + esc(debriefSections[benchmark.section]) : ''}</h3>
    ${benchmark.matched.length ? scoreGapFollowUp(benchmark.followUp) : `<p>${esc(benchmark.cue)}</p>`}
    ${recurring.some(row => ['rushed', 'stuck'].includes(row.issue)) ? Object.entries(accuracySections).map(([section, label]) => {
      const trend = recoveryTrend(state.runs, section, today);
      return trend.length ? `<p class="muted small">${label} recovery · ${trend.map(row =>
        dateLabel(row.date) + ': ' + row.blank + ' blank, ' + row.reversed + ' changed to wrong, ' + row.recovered + ' recovered').join(' · ')}</p>` : '';
    }).join('') : ''}
    ${recurring.length ? `<h3>What keeps happening</h3><ul class="line-list">${recurring.map(row =>
      `<li><strong>${esc(debriefSections[row.section])}${row.module ? ' · Module ' + row.module : ''}</strong>
      <p>${esc(obstacles[row.issue])} on ${row.count} distinct sittings.</p></li>`).join('')}</ul>` : ''}
    <a href="#accuracy">Practice recovering under time</a>
    </section></div>`;
}

function readinessView() {
  const report = readinessReport(state, localDate());
  const next = recommendation('primary');
  return `${heading('Test-day readiness', 'Use fresh Bluebook scores to measure progress and recent mistakes to choose practice.')}
    <div class="actions"><a href="#today">Back to Today</a><a class="btn primary" href="#playbook">Test-day playbook</a><a href="#debrief">Open Bluebook debrief</a></div>
    ${testDayPanel(localDate())}
    <div class="grid speed-panel"><section class="card"><h2>Goal · ${state.goal}</h2>
      ${report.latest ? `<dl><dt>Most recent comparable Bluebook score</dt><dd><strong>${report.latest.total}</strong> · ${dateLabel(report.latest.date)}</dd>
      <dt>Best comparable Bluebook score</dt><dd><strong>${report.best.total}</strong> · ${dateLabel(report.best.date)}</dd>
      <dt>Points to goal from most recent</dt><dd><strong>${report.gap}</strong></dd></dl>` :
      '<p>Add a fresh, timed Bluebook score to see your gap to goal. You can start the study plan with partial scores or no score.</p>'}
      ${report.split.length && report.gap ? `<h3>Section options if the other score holds</h3><ul class="line-list">${report.split.map(row =>
        `<li><strong>${row.section} · ${row.score}</strong>
          <p>${row.needsBoth ? 'Both sections would need to improve even if this section reaches 800.' : `A gain of ${row.gain} points in this section would meet the goal.`}</p></li>`).join('')}</ul>` : ''}
      ${report.recent.length > 1 ? `<details><summary>Recent comparable tests</summary><ul class="line-list">${report.recent.map(row =>
        `<li>${dateLabel(row.date)} · ${esc(row.form)} · ${row.total}</li>`).join('')}</ul></details>` : ''}
      </section><section class="card"><h2>Priority habits</h2>
      ${report.priorities.length ? `<ul class="line-list">${report.priorities.map(row =>
        `<li><strong>${esc(row.section)} · ${esc(row.label)}</strong><p>${esc(row.cue)}</p>
        <details><summary>${row.records.length} recent ${row.records.length === 1 ? 'question' : 'questions'}</summary>
          <ul>${row.records.slice(-6).reverse().map(record => `<li>${dateLabel(record.date)} · ${esc(skills[record.skill].label)} · ${esc(record.ref)}</li>`).join('')}</ul>
        </details></li>`).join('')}</ul>` :
        '<p>As fresh attempts are logged, recurring mistakes and guesses will help identify what to work on.</p>'}
      </section></div>
    <section class="card speed-panel"><h2>Next assignment</h2><strong>${esc(next.title)}</strong>
      <p>${esc(next.detail)}</p><div class="actions">${next.button}</div></section>`;
}

function playbookView() {
  const { pacing, methods } = testDayPlaybook(state);
  const rules = [
    ...pacing.filter(row => row.rule).map(row => ({ title: row.label + ' pacing', rule: row.rule })),
    ...methods.filter(row => row.rule).map(row => ({ title: skills[row.skill].label, rule: row.rule })),
  ];
  const comparisons = [
    ...pacing.map(row => {
      const next = pacingRounds.flatMap(round => (round === 1 ? ['usual', 'flagged'] : ['flagged', 'usual'])
        .map(form => ({ round, form, items: accuracySet(state, form, row.section, round) })))
        .find(trial => trial.items.length);
      return {
        ...row, title: row.label + ' pacing',
        goal: 'Find out whether flagging and returning helps you finish more questions.',
        started: state.runs.some(run => run.accuracy?.section === row.section && ['usual', 'flagged'].includes(run.accuracy.form)),
        trial: next && {
          action: 'accuracy-trial', label: 'Try ' + row.label + ' · ' + accuracyForms[next.form].toLowerCase(),
          key: [row.section, next.form, next.round].join(':'),
          seconds: next.items.length * (row.section === 'math' ? 95 : 72),
        },
      };
    }),
    ...methods.map(row => {
      const pairs = freshPlaybookPairs(state, row.skill);
      return {
        ...row, title: skills[row.skill].label, goal: 'Find out whether algebra or Desmos is faster and more reliable for this skill.',
        started: row.paired > 0,
        trial: pairs.length && {
          action: 'calc-compare', label: 'Compare methods · ' + skills[row.skill].label,
          key: 'playbook:' + row.skill, seconds: pairs.length * 200,
        },
      };
    }),
  ];
  const available = comparisons.filter(row => row.trial && !row.rule);
  const recommended = available.find(row => row.started) ?? available[0];
  const duration = seconds => Math.ceil(seconds / 60) + ' min';
  const trialButton = (row, style = '') => action(row.trial.action, esc(row.trial.label), style, `data-skill="${row.trial.key}"`);
  const showOutcomes = row => row.outcomes.length ?
    `<ul class="line-list">${row.outcomes.map(line => `<li><strong>${esc(line.label)}</strong> ·
      ${line.correct}/${line.total} correct${row.skill ? ' without a guess' : ''} · ${line.blank} blank${line.seconds === undefined ? '' :
        ' · ' + timeOnQuestion(line.seconds) + ' on screen'}</li>`).join('')}</ul>` : '';
  return `<div class="playbook-page">
    ${heading('Test-day playbook', 'Compare strategies under time and keep the habits that work for you.')}
    <div class="actions no-print"><a href="#readiness">Back to test-day readiness</a><a href="#accuracy">Accuracy and pacing</a>
      ${rules.length ? action('print-playbook', 'Print my playbook', 'quiet') : ''}</div>
    ${recommended ? `<section class="card speed-panel no-print"><h2>Next trial</h2>
      <p><strong>${esc(recommended.title)}</strong> · About ${duration(recommended.trial.seconds)}</p>
      <p>${esc(recommended.goal)}</p><div class="actions">${trialButton(recommended, 'primary')}</div></section>` : ''}
    ${rules.length ? `<section class="card speed-panel"><h2>Your test-day rules</h2>
      <ul class="line-list">${rules.map(row =>
        `<li><strong>${esc(row.title)}</strong><p>${esc(row.rule)}</p></li>`).join('')}</ul></section>` :
      recommended ? '' : '<p>Compare your results below to decide which routine to use.</p>'}
    <details class="card speed-panel no-print"><summary>All trials and results</summary>
      <div class="grid speed-panel">${comparisons.map(row => `<section class="card"><h2>${esc(row.title)}</h2>
        <p>${row.paired} of 2 matched pairs completed.</p>
        ${showOutcomes(row)}
        ${row.trial && row !== recommended ? `<p>About ${duration(row.trial.seconds)}</p>${trialButton(row)}` : ''}
        ${!row.trial && !row.rule ? '<p>The trials leave this choice open. Use a fresh timed module to gather more evidence.</p>' : ''}
      </section>`).join('')}</div>
      <p class="muted small">Each rule uses two matched pairs. Mixed results leave the choice open.</p>
    </details></div>`;
}

function debriefQuestion() {
  return `<fieldset class="debrief-question"><legend>Question to review</legend><div class="debrief-grid">
    <label class="field">Module<select name="module"><option value="">Choose a module</option>${options(debriefModules)}</select></label>
    <label class="field">Question number<input name="question" type="number" min="1" max="27" step="1" inputmode="numeric"></label>
    <label class="field wide">Skill<select name="skill"><option value="">Choose a skill</option>${Object.values(domains).map(domain =>
      `<optgroup label="${esc(domain.name)}">${options(domain.skills)}</optgroup>`).join('')}</select></label>
    <label class="field">What happened?<select name="outcome"><option value="">Choose a result</option>${options(debriefResults)}</select></label>
    <label class="field">Likely cause<select name="cause"><option value="">Still figuring it out</option>${options(causes)}</select></label>
    <label class="field debrief-note">First wrong step or your own note <span class="muted">(optional)</span>
      <input name="step" maxlength="250" placeholder="Example: I solved for x instead of 2x"></label>
    <div class="debrief-remove">${action('remove-debrief-question', 'Remove question', 'quiet')}</div>
    </div></fieldset>`;
}

async function fillBluebookScores(type, button) {
  const form = button.closest('section')?.querySelector('#bluebook-debrief, #score-form');
  button.disabled = true;
  try {
    const text = type === 'import-bluebook-report' ? await readReportFile(button.closest('details').querySelector('input[type=file]').files[0]) :
      button.closest('details').querySelector('textarea').value;
    if (!form?.isConnected) return;
    const values = readBluebookSummary(text);
    if (!['total', 'math', 'reading'].some(name => values[name])) {
      return flash('No labeled scores found. For an image-only PDF, paste the scores or enter them below.');
    }
    const scoreSection = form.querySelector('summary')?.parentElement;
    if (form.id === 'bluebook-debrief' && scoreSection?.tagName === 'DETAILS') scoreSection.open = true;
    for (const [name, value] of Object.entries(values)) {
      if (!form.elements[name] || name === 'date' && value > localDate()) continue;
      form.elements[name].value = value;
    }
    flash('Review the filled fields and confirm the test conditions before saving.');
  } catch (error) {
    flash(error.message || 'The report could not be read. Paste the scores or enter them below.');
  } finally {
    button.disabled = false;
  }
}

function debriefView() {
  const today = localDate();
  const checkpoint = bluebookCalendar(state, satTarget(state)).find(row => row.date === debriefCheckpoint &&
    row.record && !row.record.debriefedAt)?.record ?? calendarSummary(state, today, Date.now()).pendingReview?.record;
  return `${heading('Bluebook debrief', 'Use your score and the questions that slowed you down or tripped you up to pick your next practice.')}
    <div class="actions course-nav">${officialButton('myPractice', 'Open My Practice')} <a href="#today">Back to Today</a></div>
    <section class="card form-card">
      <details class="plan-settings"><summary>Import score report or paste scores</summary>
        <p class="muted small">Read a text-based PDF or a text file on this device. Review any fields it fills before saving.</p>
        <label class="field">Score report file<input type="file" id="bluebook-report" accept="application/pdf,.pdf,text/plain,.txt"></label>
        <div class="actions">${action('import-bluebook-report', 'Read score report')}</div>
        <p class="muted small">Paste labeled lines such as Total 1380, Math 690, Reading and Writing 690, and Test 7. Review the fields before saving.</p>
        <label class="field">Score summary<textarea id="score-summary" maxlength="4000" rows="4"></textarea></label>
        <div class="actions">${action('fill-score-summary', 'Fill score fields')}</div></details>
      <form id="bluebook-debrief">
        <label class="field">Review length<select name="debrief-mode">
          <option value="quick">Quick review · up to three questions</option><option value="full">Full debrief</option>
        </select></label>
        <div class="fields"><label class="field">Bluebook test number<input name="form" maxlength="70" placeholder="Example: 7" value="${esc(checkpoint?.form ?? lastDebrief?.form)}"></label>
          <label class="field">Practice date<input name="date" type="date" required max="${today}" value="${checkpoint?.actualDate ?? lastDebrief?.date ?? today}"></label></div>
        <details class="plan-settings"><summary>Scores and test conditions (optional)</summary><fieldset><legend>Scores you know</legend>
          <p class="muted small">Enter a total or any section score you know. Leave these blank to log questions only.</p>
          <div class="fields">${scoreFields()}
          </div>
          ${scoreDomains()}
        </fieldset>
        ${testDayFields(undefined, true)}</details>
        <div class="plan-settings"><h2>Questions to review</h2><p class="muted small">Choose the questions that cost the most time or points. Quick review gives you one correction and schedules a fresh check.</p>
          <div id="debrief-questions">${debriefQuestion()}</div>
          <div class="actions">${action('add-debrief-question', 'Add another question')}</div>
        </div>
        <div class="actions"><button type="submit" class="btn primary">Save debrief and see Today</button></div>
        <p class="form-error" role="alert" hidden></p>
      </form>
    </section>`;
}

function practiceProgressView() {
  const { sections, patterns } = practiceProgress(state.attempts, localDate());
  const official = descending(state.scores).find(score => score.source === 'official');
  const latestBluebook = descending(state.scores).find(score => score.source === 'bluebook');
  const due = getReviews(state.attempts, state.retestDates).filter(review => review.due <= localDate()).length;
  const accuracy = row => row.total ? row.correct + '/' + row.total : '—';
  return `<section class="card speed-panel"><h2>Practice trends</h2>
    <p class="muted small">Independent correct answers on fresh questions by section. Pace uses timed questions with recorded time.</p>
    <div class="grid speed-panel">${sections.map(({ section, current, previous }) => `<section>
      <h3>${section}</h3><p>Last 14 days · ${accuracy(current)} correct with confidence</p>
      <p>Prior 14 days · ${accuracy(previous)} correct with confidence</p>
      <p class="muted small">${current.blanks} unanswered${current.seconds !== null ?
        ' · ' + timeOnQuestion(current.seconds) + ' average on ' + current.timed + ' timed questions' : ''}</p>
      ${previous.seconds !== null ? `<p class="muted small">Prior period · ${timeOnQuestion(previous.seconds)} average on ${previous.timed} timed questions</p>` : ''}</section>`).join('')}</div>
    <p><strong>${due}</strong> retests due <a href="#coach">Open Practice coach</a></p>
    <p class="muted small">Latest official · ${official ? scoreLine(official) : 'No score entered'}<br>
      Latest Bluebook · ${latestBluebook ? scoreLine(latestBluebook) : 'No score entered'}</p>
    ${patterns.length ? `<h3 class="speed-panel">Recurring errors</h3><ul class="line-list">${patterns.slice(0, 5).map(row =>
      `<li>${esc(skills[row.skill].label)} · ${row.count} questions${row.cause ? ' · ' + esc(causes[row.cause]) : ''}
        ${lessons[row.skill] ? action('show-lesson', 'Open lesson', 'quiet', `data-skill="${row.skill}"`) : ''}</li>`).join('')}</ul>` : ''}
    </section>`;
}

function pilotView() {
  return `${heading('Device pilot', 'Run the first practice session on the phone, then check that the laptop sees the same progress.')}
    <div class="actions"><a class="btn primary" href="#today">Open Today</a><a class="btn" href="#progress">Open Progress and sync</a></div>
    <section class="card speed-panel"><h2>Device checklist</h2>
      <p class="muted small">This checklist is saved in the browser where you mark it. The preview requires access on both devices.</p>
      <p aria-live="polite">${pilotChecks.length} of ${Object.keys(pilotSteps).length} steps checked on this browser.</p>
      <ol class="line-list">${Object.entries(pilotSteps).map(([id, label]) =>
        `<li><label class="field"><input type="checkbox" data-pilot="${id}"${pilotChecks.includes(id) ? ' checked' : ''}> ${label}</label></li>`).join('')}</ol>
    </section>`;
}

function syncPanel() {
  if (familyAccount) return `<section class="card speed-panel"><h2>Automatic sync</h2>
    <p>Completed progress syncs to your account. Check the sync status next to your email.</p>
    <p id="family-last-sync">${backupMeta.lastSync ? 'Last successful sync · ' + dateTimeLabel(backupMeta.lastSync) : 'No successful sync on this device yet.'}</p>
    <p id="family-unsynced" ${backupMeta.unsyncedSince ? '' : 'hidden'}>This device has changes waiting to sync.</p>
    ${action('family-sync', 'Sync now')}</section>
    <section class="card speed-panel" id="push-settings" aria-labelledby="push-title">
      <h2 id="push-title">Study reminders</h2>
      <p>Get an alert when you have a fresh retest or a Bluebook debrief to review.</p>
      <p data-install>On your iPhone, open this site in Safari, tap Share, then Add to Home Screen. Open the app from its new icon and return to Progress.</p>
      <form hidden>
        <label class="field">Preferred time <input name="time" type="time" value="18:00" step="900" required></label>
        <p class="muted small">Time zone <span data-zone></span>. Pick a time in 15-minute increments.</p>
        <label class="field"><input name="retests" type="checkbox" checked> Fresh retests</label>
        <label class="field"><input name="debriefs" type="checkbox" checked> Bluebook debriefs</label>
        <div class="actions">
          <button class="btn primary" type="submit">Turn on reminders</button>
          <button class="btn" type="button" data-test hidden>Send a test alert</button>
          <button class="btn quiet" type="button" data-disable hidden>Turn off reminders</button>
        </div>
      </form>
      <p class="muted small" role="status"></p>
    </section>`;

  const differences = cloud?.state ? syncDifferences(state, cloud.state) : null;
  return `<section class="card speed-panel"><h2>Private cross-device sync</h2>
    <p>Save this browser’s practice records to your signed-in account. On another device, check the cloud copy and choose how to combine the records.</p>
    <p class="muted small">Use a separate browser profile for each student on shared devices. Records in the same browser profile are stored together.</p>
    <p><a href="#pilot">Phone and laptop pilot checklist</a></p>
    <div class="actions">${action('cloud-check', 'Check cloud copy', 'primary', syncBusy ? 'disabled' : '')}
      ${cloud && !syncBusy ? cloud.state ?
        action('cloud-device', 'Merge and keep device edits') + action('cloud-prefer', 'Merge and keep cloud edits') +
          action('cloud-load', 'Load cloud copy on this device', 'quiet') +
          action('cloud-delete', 'Delete cloud copy', 'quiet danger') : action('cloud-save', 'Save first cloud copy') : ''}
    </div>
    ${cloud ? `<p class="muted small">${cloud.state ? 'Cloud copy · ' + cloud.state.attempts.length +
      ' practice records · ' + cloud.state.scores.length + ' scores' : 'This account has no cloud copy yet.'}</p>` : ''}
    ${differences ? `<p class="muted small">Practice, score, session, and feedback records ·
      ${differences.deviceOnly} only on this device · ${differences.cloudOnly} only in the cloud · ${differences.different} with edits to reconcile.</p>` : ''}
    </section><section class="card speed-panel">
      <h2>Share a practice summary</h2><p>Download an overview to share with a parent or tutor. The export includes practice counts and recurring skills.</p>
      <label class="field"><input type="checkbox" id="family-scores"> Include scores in this export</label>
      <div class="actions">${action('family-summary', 'Download shareable summary')}</div>
    </section>`;
}

const reservedBanks = {
  ...Object.fromEntries(mockFormIds.map(form => ['Mock ' + form.toUpperCase(), Object.values(mockBank(form)).flat()])),
  'Method retests': methodRepairItems.filter(item => item.topic === 'repair-retest'),
  'Reading retests': proofRetests,
  'Mistake-pattern retests': Object.values(mistakePatterns).map(row => row.check),
  'Timed mixed transfer': mixedTransferItems,
  'Delayed lesson checks': lessonItems.filter(item => !item.guided),
  'Delayed adaptive checks': adaptiveItems.filter(item => item.mode === 'reserve'),
  'Correction checks': Object.values(focusedLessons).flatMap(lesson => lesson.checks),
  'Playbook comparisons': playbookMethodItems,
};
const reservedSet = new Set(Object.values(reservedBanks).flat());
const mockHistoryIds = new Set([1, 2].flatMap(revision => ['a', 'b'].flatMap(form =>
  Object.values(mockBank(form, revision)).flat().map(item => item.id))));
const qualityOverlap = () => reservedOverlap({
  ...Object.fromEntries(Object.entries(reservedBanks).filter(([key]) => !key.startsWith('Mock'))),
  ...Object.fromEntries(mockFormIds.flatMap(form => Object.entries(mockBank(form)).map(([key, rows]) =>
    ['Mock ' + form.toUpperCase() + ' · ' + key, rows]))),
  'Standalone practice': qualityBanks.filter(item => !reservedSet.has(item) && !mockHistoryIds.has(item.id)),
}, { includeAuthoredFamilies: true });

const coverageGroups = {
  ...reservedBanks,
  'Figure practice': figureItems,
  'Hard skill practice': hardSkillItems,
  'Timed form banks': [...hardMathItems, ...Object.values(readingModules).flat(), ...accuracyItems, ...recoveryItems],
  'First-step diagnosis': diagnosisItems,
  'Reserved Hard Math checks': hardMathDepth.filter(item => item.reserved),
  'Precision drills': precisionItems,
};
const specialPurpose = new Set(Object.values(coverageGroups).flat());
coverageGroups['Standalone practice'] = qualityBanks.filter(item => !specialPurpose.has(item) && !mockHistoryIds.has(item.id));

function coverageView() {
  const seen = new Set([
    ...state.attempts.map(row => row.ref.trim().toLowerCase()),
    ...(state.labOpened ?? []), ...(state.coachOpened ?? []), ...(state.retestOpened ?? []), ...(state.calculatorSeen ?? []),
    ...(state.pilotOpened ?? []), ...(state.walkthrough?.openedRetests ?? []),
    ...(state.mockOpened ?? []).filter(form => form !== 'hard').flatMap(form => Object.values(openedMockBank(form)).flat().map(item => item.id)),
    ...(state.readingModuleOpened ?? []).flatMap(form => (readingModules[form] ?? []).map(item => item.id)),
    ...(state.hardMathOpened ? hardMathItems.map(item => item.id) : []),
  ]);
  const groups = bankCoverage(coverageGroups, seen);
  const coverageItems = new Map();
  for (const item of coverageGroups[coveragePurpose]) {
    const key = item.skill + '/' + item.level;
    if (!coverageItems.has(key)) coverageItems.set(key, []);
    coverageItems.get(key).push(item);
  }
  const choices = Object.fromEntries(Object.keys(coverageGroups).map(key => [key, key]));
  const rows = groups.filter(row => row.purpose === coveragePurpose);
  return `<section class="card speed-panel"><h2>Content coverage</h2>
    <p>Counts use question exposure saved on this device. Reserved questions stay in their assigned banks.</p>
    <label class="field">Purpose<select name="coverage-purpose">${options(choices, coveragePurpose)}</select></label>
    <div class="table-wrap"><table><thead><tr><th scope="col">Skill</th><th scope="col">Difficulty</th>
      <th scope="col">Unseen</th><th scope="col">Total</th><th scope="col">Fresh families</th><th scope="col">Multiple-choice</th><th scope="col">With figures</th></tr></thead><tbody>
      ${rows.map(row => {
        const pool = coverageItems.get(row.skill + '/' + row.level);
        const freshFamilies = distinctQuestionFamilies(unseenQuestionFamilies(pool, seen, quizById));
        return `<tr><td>${esc(skills[row.skill].label)}</td><td>${esc(row.level)}</td><td>${row.fresh}</td><td>${row.total}</td>
          <td>${freshFamilies.length}</td><td>${freshFamilies.filter(item => item.choices).length}</td>
          <td>${freshFamilies.filter(item => item.figure).length}</td></tr>`;
      }).join('')}
    </tbody></table></div></section>`;
}

function mockAuditPanel() {
  const rows = mockAudit(state.attempts, state.runs);
  return `<section class="card speed-panel"><h2>Full mock blueprint</h2>
    <p>Domain counts cover scored questions across both modules. Difficulty labels are editorial. Time is measured from saved independent attempts.</p>
    <div class="table-wrap"><table><thead><tr><th scope="col">Route</th><th scope="col">Domain counts</th><th scope="col">Difficulty and order</th>
      <th scope="col">Repeated families</th><th scope="col">Module 2 timing</th></tr></thead><tbody>
      ${rows.map(row => `<tr><th scope="row">Form ${row.form.toUpperCase()} · ${coachSections[row.section]} · ${row.route}</th>
        <td>${Object.entries(row.domains).map(([domain, count]) => esc(domains[domain].name) + ' ' + count).join(' · ')}
          <p class="small">${row.misses.length ? 'Outside blueprint: ' + row.misses.map(key => esc(domains[key].name)).join(', ') : 'Within published domain ranges'}
          · ${row.multipleChoice} multiple choice</p></td>
        <td><p>Module 1 · ${Object.entries(row.moduleOneDifficulty).map(([level, count]) => esc(level) + ' ' + count).join(' · ')}</p>
          <p>Module 2 · ${Object.entries(row.moduleTwoDifficulty).map(([level, count]) => esc(level) + ' ' + count).join(' · ')}</p>
          <p class="small">${row.sequenceOkay ? 'Published sequence' : 'Sequence needs review'} · ${row.mixed ? 'Mixed difficulty on both modules' : 'Difficulty mix needs review'}</p></td>
        <td>${row.sharedFamilies.length}</td>
        <td>${row.timingSample ? row.medianSeconds + ' sec median · ' + row.timingSample + ' answers' : 'Awaiting fresh first-attempt data'}</td></tr>`).join('')}
    </tbody></table></div><p><a href="${mockBlueprintUrl}" target="_blank" rel="noopener noreferrer">College Board assessment blueprint</a></p></section>`;
}

function qualityView() {
  if (!qualityOpen) return `${heading('Content review', 'This workspace shows answer keys. Open it when you’re reviewing content.')}
    <div class="actions">${action('open-quality', 'Open content review', 'primary')} <a href="#progress">Back to Progress</a></div>`;
  const rows = auditBank(qualityBanks, { requireChoiceReasons: true });
  const overlap = qualityOverlap();
  const selected = quizById[qualityItem];
  const listed = qualitySearch ? rows.filter(({ item }) =>
    (item.id + ' ' + skills[item.skill].label + ' ' + item.prompt).toLowerCase().includes(qualitySearch.toLowerCase())).slice(0, 25) :
    rows.filter(row => row.issues.length).slice(0, 25);
  const versions = qualityWork.versions[qualityItem] ?? [];
  const version = versions.at(-1);
  const stats = selected ? itemStats(state.attempts, selected) : null;
  return `${heading('Content review', 'Check original questions, keep draft revisions, and triage reports from this browser.')}
    <div class="actions"><a href="#progress">Back to Progress</a>
      ${action('export-quality', 'Export audit and drafts')}</div>
    <section class="card speed-panel"><h2>Question audit</h2>
      <p>${rows.length} original items checked · ${rows.filter(row => row.issues.length).length} with structural findings</p>
      <form id="quality-search"><label class="field">Search by ID, skill, or question text<input name="query" maxlength="180" value="${esc(qualitySearch)}"></label>
      <div class="actions"><button class="btn primary" type="submit">Search questions</button></div></form>
      <ul class="line-list">${listed.map(({ item, issues }) => `<li><strong>${esc(item.id)}</strong> · ${esc(skills[item.skill].label)}
        ${issues.length ? '<p>' + esc(issues.join(' · ')) + '</p>' : ''}${action('quality-item', 'Review question', 'quiet', `data-id="${esc(item.id)}"`)}</li>`).join('')}</ul>
      ${!listed.length ? '<p class="muted">No matching findings. Search to inspect a specific question.</p>' : ''}
    </section>
    ${mockAuditPanel()}
    ${coverageView()}
    <section class="card speed-panel"><h2>Reserved form overlap</h2>
      <p>${overlap.length} candidate matches across banks. Review the two items side by side before deciding whether one should be replaced.</p>
      ${overlap.length ? `<ul class="line-list">${overlap.slice(0, 15).map(row =>
        `<li><strong>${esc(row.groups.join(' and '))} · ${esc(row.kind)}</strong>
          <div class="actions">${action('quality-item', esc(row.left), 'quiet', `data-id="${esc(row.left)}"`)}
          ${action('quality-item', esc(row.right), 'quiet', `data-id="${esc(row.right)}"`)}</div>
          <details><summary>Compare question text</summary><div class="grid">
            ${[row.left, row.right].map(id => `<section><h3>${esc(id)}</h3>
              ${passageView(quizById[id])}<p>${esc(quizById[id].prompt)}</p></section>`).join('')}
          </div></details></li>`).join('')}</ul>
          ${overlap.length > 15 ? '<p class="muted small">Export the audit for all candidates.</p>' : ''}` : ''}
    </section>
    ${selected ? `<section class="card speed-panel"><h2>${esc(selected.id)}</h2><p>Source · Original app bank</p>
      ${passageView(selected)}<p>${esc(selected.prompt)}</p>
      ${selected.choices ? `<ol type="A" class="line-list">${selected.choices.map(choice => `<li>${esc(choice)}</li>`).join('')}</ol>` : ''}
      <form id="quality-independent">
        <label class="field">Your independently solved answer ${selected.choices ? '(A, B, C, or D)' : '(number or fraction)'}
          <input required name="answer" maxlength="24"></label>
        <div class="actions"><button class="btn" type="submit">Compare with published key</button></div>
        <p class="form-error" role="alert" hidden></p>
      </form>
      ${qualityWork.checks?.[qualityItem] ? `<p><strong>${qualityWork.checks[qualityItem].matches ? 'Reviewer answer matches' : 'Reviewer answer differs'}</strong>
        · Published key ${esc(selected.choices?.[selected.answer] ?? selected.answer)}</p><p>${esc(selected.explanation)}</p>
        <div class="actions">${action('quality-explanation', 'Explanation checked')}
        ${action('quality-explanation-issue', 'Explanation needs revision')}</div>
        ${qualityWork.checks[qualityItem].explanation ? `<p class="muted small">${qualityWork.checks[qualityItem].explanation === 'checked' ?
          'Explanation marked checked on this browser.' : 'Explanation marked for revision on this browser.'}</p>` : ''}` : ''}
      <p>${stats.correct}/${stats.count} fresh independent responses correct in this browser.</p>
      <details><summary>Edit a draft version</summary><form id="quality-draft"><label class="field">Draft question text<textarea name="prompt" required maxlength="2500">${esc(version?.prompt ?? selected.prompt)}</textarea></label>
      <label class="field">Draft answer ${selected.choices ? '(A, B, C, or D)' : '(numeric)'}<input name="key" required maxlength="20"
        value="${esc(version?.key ?? (selected.choices ? 'ABCD'[selected.answer] : selected.answer))}"></label>
      <label class="field">Draft explanation<textarea name="explanation" required maxlength="2500">${esc(version?.explanation ?? selected.explanation)}</textarea></label>
      <div class="actions"><button class="btn primary" type="submit">Save draft version</button></div><p class="form-error" role="alert" hidden></p></form></details>
      <p class="muted small">Drafts are local. Published questions use the reviewed repository version.</p>
      ${versions.length ? `<details><summary>Draft history · ${versions.length}</summary><ul class="line-list">${[...versions].reverse().map(record =>
        `<li>${esc(record.date)} · ${esc(record.key)}<p>${esc(record.prompt)}</p><p>${esc(record.explanation)}</p></li>`).join('')}</ul></details>` : ''}
      </section>` : ''}
    <section class="card speed-panel"><h2>Problem reports</h2>${problemReportList(descending(state.questionFeedback ?? []), true)}</section>`;
}

function saveQuality(next) {
  localStorage.setItem(qualityKey, JSON.stringify(next));
  qualityWork = next;
}

async function syncAction(type) {
  if (syncBusy || run) return flash('Finish the open practice session before syncing.');
  const localAtStart = state;
  syncBusy = true;
  render();
  try {
    if (type === 'cloud-check') {
      cloud = undefined;
      const copy = await syncRequest('GET');
      cloud = { revision: copy.revision, state: copy.state ? validateState(copy.state) : null };
    } else if (cloud && type === 'cloud-load' && cloud.state) {
      if (window.confirm('Replace this browser’s records with the last checked cloud copy?')) {
        write(cloud.state);
        result = undefined;
        lastDebrief = undefined;
        flash('Cloud copy loaded.');
      }
    } else if (cloud) {
      if (type === 'cloud-delete' && !window.confirm('Delete the cloud copy? Records on this browser will stay here.')) return;
      const snapshot = type === 'cloud-delete' ? null : cloud.state ? mergeBackups(localAtStart, cloud.state, type === 'cloud-prefer' ? 'cloud' : 'device') : localAtStart;
      try {
        const capacity = await syncCapacity(snapshot, cloud.revision);
        if (capacity === 'full') throw new Error('Cloud sync is out of space. Export a backup from Progress.');
        const next = await syncRequest('PUT', { revision: cloud.revision, state: snapshot });
        cloud = { revision: next.revision, state: snapshot };
        if (snapshot && state === localAtStart) write(snapshot);
        flash(capacity === 'near' ? 'Cloud copy saved. ' + syncCapacityWarning : snapshot ? 'Cloud copy saved.' : 'Cloud copy deleted.');
      } catch (error) {
        cloud = undefined;
        throw error;
      }
    }
  } catch (error) { flash(error.message); }
  finally { syncBusy = false; if (page() === 'progress') render(); }
}

function progressView() {
  const trend = bluebookTrend(state.scores);
  const scores = descending(state.scores);
  const runs = descending(state.runs);
  const score = scores.find(entry => entry.id === scoreEditing);
  return `${heading('Progress', 'Log real scores and compare fresh Bluebook tests taken under test conditions.')}
    <div class="actions course-nav"><a class="btn primary" href="#debrief">Bluebook debrief</a>
      <a class="btn" href="#strategy">My score plan</a><a class="btn" href="#plan">March plan and skill progress</a><a class="btn" href="#weekly">Weekly review</a><a class="btn" href="#readiness">Test-day readiness</a>
      <a class="btn" href="#official">Official practice</a></div>
    <div class="grid">
    <section class="card"><h2>${score ? 'Edit score' : 'Record a score'}</h2>
    <details class="plan-settings"><summary>Import SAT or Bluebook scores</summary>
      <label class="field">PDF or text report<input type="file" accept=".pdf,.txt,application/pdf,text/plain"></label>
      <div class="actions">${action('import-bluebook-report', 'Read score report')}</div>
      <label class="field">Labeled score summary<textarea maxlength="4000" rows="3"></textarea></label>
      <div class="actions">${action('fill-score-summary', 'Fill score fields')}</div>
    </details><form id="score-form">
    <div class="fields">
      <label class="field">Source<select name="source">${options(scoreSources, score?.source ?? 'bluebook')}</select></label>
      <label class="field">Date<input name="date" type="date" max="${localDate()}" required value="${score?.date ?? localDate()}"></label>
      ${scoreFields(score)}
      <label class="field wide" data-bluebook${score && score.source !== 'bluebook' ? ' hidden' : ''}>Bluebook test number<input name="form" maxlength="80" placeholder="Example: 7" value="${esc(score?.form)}"></label>
    </div>
    ${scoreDomains(score)}
    ${testDayFields(score, true)}
    <div class="actions"><button class="btn primary" type="submit">Save score</button>${score ? action('cancel-score-edit', 'Cancel edit', 'quiet') : ''}</div>
    <p class="form-error" role="alert" hidden></p></form></section>
    <section class="card"><h2>Bluebook trend</h2>
      ${trend.length ? `<ul class="line-list">${trend.slice(-8).reverse().map(entry => `<li><div class="row"><span>${dateLabel(entry.date)} · ${esc(entry.form)}</span><strong>${entry.total}</strong></div>
       <p class="muted small">Math ${entry.math ?? '—'} · Reading and Writing ${entry.reading ?? '—'}</p></li>`).join('')}</ul>`
       : '<p class="muted">Add a fresh test number and mark the test conditions to start your trend.</p>'}
      <form id="goal-form"><div class="actions"><label class="field">Target score<input name="goal" required type="number" min="400" max="1600" step="10" value="${state.goal}"></label>
      <label class="field">Math target (optional)<input name="math-goal" type="number" min="200" max="800" step="10" value="${state.mathGoal ?? ''}"></label>
      <button class="btn" type="submit">Set goal</button></div><p class="form-error" role="alert" hidden></p></form>
    </section></div>
    ${practiceProgressView()}
    <h2 class="section-heading">Score history</h2>
    <section class="card">${scores.length ? `<div class="table-wrap"><table><thead><tr><th scope="col">Date</th><th scope="col">Source</th><th scope="col">Total</th><th scope="col">Math</th><th scope="col">Reading and Writing</th><th scope="col">Edit</th></tr></thead>
       <tbody>${scores.map(entry => `<tr><td>${dateLabel(entry.date)}</td><td>${esc(scoreSources[entry.source])}${entry.form ? ` · ${esc(entry.form)}` : ''}</td>
       <td><strong>${entry.total ?? '—'}</strong></td><td>${entry.math ?? '—'}</td><td>${entry.reading ?? '—'}</td>
       <td>${action('edit-score', 'Edit score', 'quiet', `data-id="${esc(entry.id)}"`)}</td></tr>`).join('')}</tbody></table></div>` :
       '<p class="muted">Add your latest score, even if you only know the total.</p>'}</section>
    ${runs.length ? `<h2 class="section-heading">Practice results</h2><section class="card"><ul class="line-list">${runs.slice(0, 10).map(entry =>
      `<li><div class="row wrap"><div><strong>${esc(entry.title)}</strong><p class="muted small">${dateLabel(entry.date)} · ${entry.recovered} recovered out of ${entry.flagged} flagged</p></div>
      ${tagged(`${entry.correct}/${entry.total} correct`)}</div>
      ${entry.mock || entry.kind ? `<div class="actions">${action('open-report',
        entry.mock ? 'Open mock report' : 'Open practice report', 'quiet', `data-id="${esc(entry.id)}"`)}</div>` : ''}</li>`).join('')}</ul></section>` : ''}
    <h2 class="section-heading">Problem reports</h2><section class="card">
      ${state.questionFeedback?.length ? `<p class="muted">${state.questionFeedback.length} saved reports.</p>
        <div class="actions">${action('export-feedback', 'Export problem reports')}</div>
        <details class="plan-settings"><summary>View recent reports</summary>
          ${problemReportList(descending(state.questionFeedback).slice(0, 10))}
        </details>` : '<p class="muted">Use Flag a problem to save an issue from any study screen. Your reports appear here.</p>'}
    </section>
    <h2 class="section-heading">Your records</h2><section class="card">
      <p class="muted">${familyAccount ? 'Export a backup to keep a copy of your progress.' : 'Practice stays on this device until you save a cloud copy or export a backup.'}</p>
      <div class="actions">${action('export', 'Export backup')} ${action('import', 'Restore backup')} ${familyAccount ? '' : action('clear', 'Delete local records', 'quiet danger')}
       <input type="file" id="backup" accept=".json,application/json" hidden></div></section>
      ${syncPanel()}<div class="actions speed-panel"><a href="#quality">Content review</a></div>`;
}

function marchView() {
  const today = localDate();
  const plan = marchFocus(state, today);
  const due = getReviews(state.attempts, state.retestDates).filter(review => review.due <= today);
  const comparable = bluebookTrend(state.scores).at(-1);
  const testDate = state.study?.testDate;
  return `${heading('SAT study plan', 'Use a score or a practice set to choose your next session.')}
    <div class="actions course-nav"><a class="btn primary" href="#coach">Open practice coach</a> <a href="#calendar">Open SAT calendar</a></div>
    <div class="grid">
      <section class="card course-highlight"><h2>Target and baseline</h2>
        <p>${dateLabel(testDate || marchTest)} · Goal ${state.goal}</p>
        ${testDate !== marchTest ? `<div class="actions">${action('set-march-date', 'Use March 6 as target date', 'primary')}</div>` : ''}
        ${plan.baseline ? `<p><strong>${scoreLine(plan.baseline)}</strong> · ${scoreSources[plan.baseline.source]} · ${dateLabel(plan.baseline.date)}</p>` :
          '<p class="muted">Enter the most recent SAT or Bluebook total. Section scores and domain results are optional.</p>'}
        <div class="actions"><a class="btn" href="#progress">${plan.baseline ? 'Manage scores' : 'Enter baseline'}</a>${officialButton('bluebook', 'Open Bluebook practice')}</div>
        ${comparable ? `<p class="muted small">Latest comparable Bluebook score · ${comparable.total} · ${dateLabel(comparable.date)}</p>` : ''}
      </section>
      <section class="card"><h2>Next practice</h2>
        ${due.length ? `<p><strong>${due.length} ${due.length === 1 ? 'retest' : 'retests'} due</strong></p>${queueList(due.slice(0, 2))}` :
          plan.focus.length ? `<ul class="line-list">${plan.focus.map(row => {
            const section = skills[row.skill].section;
            const cause = row.lastEvent.cause;
            const slow = hadPacingIssue(row.lastEvent);
            const button = adaptiveTopics[row.skill] && (cause || row.lastEvent.paceNote) ?
              action('show-adaptive', 'Practice the error pattern', 'primary', `data-skill="${row.skill}"`) :
              slow ? action(section === 'Math' ? 'pacing' : 'reading', 'Practice pacing', 'primary', 'data-coach="true"') :
                lessons[row.skill] ? action('show-lesson', 'Review the method', 'primary', `data-skill="${row.skill}"`) :
                  officialButton('questionBank', 'Find this skill in the question bank');
            return `<li><strong>${esc(skills[row.skill].label)}</strong>
              <p class="muted small">${row.events} ${row.events === 1 ? 'question' : 'questions'} to revisit${cause ? ' · ' + esc(causes[cause]) : ''}</p>
              <div class="actions">${button}</div></li>`;
          }).join('')}</ul>` :
          `<p>${plan.section ? 'Start with ' + esc(plan.section) + '.' : 'Start by checking your skills in both sections.'}</p>
          <div class="actions">${plan.section === 'Math' ? action('diagnostic', 'Start Math diagnostic', 'primary') :
            plan.section ? action('reading-diagnostic', 'Start Reading and Writing diagnostic', 'primary') :
              action('balanced-diagnostic', 'Start two-section diagnostic', 'primary')}</div>`}
        ${plan.priorities.length ? `<p class="muted small">Domain results from ${dateLabel(plan.report.date)}</p>
          <ul class="reading-notes">${plan.priorities.map(([domain, signal]) =>
            `<li>${esc(domains[domain].name)} · ${esc(domainSignals[signal])}</li>`).join('')}</ul>` : ''}
      </section>
    </div>
    <div class="grid speed-panel">
      <section class="card"><h2>Bluebook debrief</h2>
        <p>Save the scores you know and the questions you want to work on from My Practice.</p>
        <div class="actions"><a class="btn primary" href="#debrief">Open Bluebook debrief</a></div>
      </section>
      <section class="card"><h2>Skill progress</h2>
        <p class="muted small">New, independent answers from the last six weeks. A consistency label needs at least three timed attempts on two days.</p>
        ${plan.rows.length ? ['Math', 'Reading and Writing'].map(section => {
          const rows = plan.rows.filter(row => skills[row.skill].section === section);
          return rows.length ? `<h3 class="section-heading">${section}</h3><ul class="line-list">${rows.map(row =>
            `<li><strong>${esc(skills[row.skill].label)}</strong><p class="muted small">${row.correct}/${row.total} independent correct · ${row.timedCorrect}/${row.timed} timed
              · ${esc(row.status)}</p></li>`).join('')}</ul>` : '';
        }).join('') : '<p>Complete a practice set to start tracking skill progress.</p>'}
      </section>
    </div>
    ${readingModuleCard()}${studyPlanView()}`;
}

function coachCheck(section, focus) {
  return selectCoachCheck(coachItems, section, state.attempts, focus, state.coachOpened ?? []);
}

function coachView() {
  const entry = state.attempts.find(attempt => attempt.id === activeRepair?.id);
  if (entry && !entry.repairedOn) return repairView(entry);
  const queue = coachQueue(state, localDate());
  const next = recommendation('primary');
  const completed = state.attempts.filter(attempt => attempt.repairedOn).length;
  const mixed = selectCrossSection(coachItems, state.attempts, queue.focus, state.coachOpened, state.study?.minutes === 10 ? 6 : 8);
  const upcoming = getReviews(state.attempts, state.retestDates).filter(review => review.due > localDate());
  return `${heading('Practice coach', 'Review a mistake, make a change, and check that it holds on a fresh question.')}
    <div class="actions course-nav"><a class="btn quiet" href="#plan">SAT study plan</a></div>
    <section class="card course-highlight"><h2>${esc(next.title)}</h2>
      <p>${esc(next.detail)}</p><div class="actions">${next.button}</div>
    </section>
    <div class="grid speed-panel"><section class="card"><h2>Questions to review</h2>
      ${queue.repairs.length ? `<ul class="line-list">${queue.repairs.slice(0, 6).map(row => `<li class="row wrap">
        <div><strong>${esc(skills[row.skill].label)}</strong><p class="muted small">${esc(outcomes[row.outcome])} · ${dateLabel(row.date)}</p></div>
        ${action('repair-question', 'Review', 'quiet', `data-id="${esc(row.id)}"`)}</li>`).join('')}</ul>` :
        '<p>Misses, guesses, and questions that took extra time will appear here.</p>'}
      ${completed ? `<p class="muted small">${completed} ${completed === 1 ? 'question reviewed' : 'questions reviewed'}</p>` : ''}
      </section><section class="card"><h2>Fresh mixed checks</h2>${Object.entries(coachSections).map(([id, label]) => {
        const items = coachCheck(id, queue.focus);
        return `<div class="speed-panel"><h3>${label}</h3><div class="actions">
          ${items.length ? action('coach-check', 'Start ' + items.length + '-question check', '', `data-skill="${id}"`) :
            officialButton('questionBank', 'Find fresh official questions')}</div></div>`;
      }).join('')}
      ${mixed.length ? `<div class="speed-panel"><h3>Math and Reading together</h3><p class="muted small">A fresh ${mixed.length}-question mix weighted toward recent trouble spots.</p>
        <div class="actions">${action('coach-mix', 'Start cross-section check')}</div></div>` : ''}
      </section></div>
    ${upcoming.length ? `<section class="card speed-panel"><h2>Scheduled retests</h2>${queueList(upcoming.slice(0, 4))}</section>` : ''}`;
}

function repairView(entry) {
  const item = quizById[entry.ref];
  const focused = focusedLessons[entry.skill];
  const hasRetry = activeRepair.retry !== undefined;
  const retry = activeRepair.retry;
  const cause = entry.cause || (hadPacingIssue(entry) ? 'pacing' : '');
  return `${heading('Review a question', esc(skills[entry.skill].label))}
    <div class="actions course-nav">${action('close-repair', 'Back to coach', 'quiet')}</div>
    <section class="card speed-task">
      ${item ? `${passageView(item)}<p class="prompt">${esc(item.prompt)}</p>
        ${!hasRetry ? `<form id="repair-retry"><p>Try the question again before opening the explanation.</p>
          <fieldset><legend>Your second attempt</legend>
          ${item.choices ? item.choices.map((choice, index) => `<label class="choice">
            <input type="radio" name="retry" value="${index}" required>${esc(choice)}</label>`).join('') :
            '<label class="field">Your answer<input type="text" name="retry" required maxlength="30"></label>'}</fieldset>
          <div class="actions"><button type="submit" class="btn primary">Check and see explanation</button></div></form>` :
          `<div class="feedback"><p><strong>${grade(item, retry) ? 'Your second attempt is correct.' : 'Compare your second attempt with the explanation.'}</strong></p>
            <p>Correct answer · ${esc(item.choices?.[item.answer] ?? item.answer)}</p><p>${esc(item.explanation)}</p></div>`}` :
        `<p>${esc(entry.ref)}. Reopen the question and work it again before reading its explanation.</p>
         ${officialButton('myPractice', 'Open My Practice')}`}
      ${item ? `<div class="actions">${reportButton(item.id, 'Question review')}${mathTechniqueButton(item.skill)}</div>` : ''}
      ${focused && (!item || hasRetry) ? `<p><strong>Related lesson</strong> · ${esc(focused.title)}</p>
        <div class="actions">${action('start-focused', 'Try the first move', '', `data-skill="${focused.skill}" data-id="probe"`)}</div>` : ''}
      ${!item || hasRetry ? `<form id="repair-plan"><h2>What will you change?</h2><div class="fields">
        <label class="field wide">What got in the way?<select name="cause" required><option value="">Choose a reason</option>${options(causes, cause)}</select></label>
        <label class="field wide">First step that went off track<textarea name="step" maxlength="250">${esc(entry.step)}</textarea></label>
        <label class="field wide">One thing to do next time<input name="cue" required maxlength="250"
          value="${esc(entry.cue)}" placeholder="Example: Check what the question asks for before solving"></label>
      </div><p class="muted small" id="repair-suggestion">${cause ? esc(repairCues[cause]) : ''}</p>
      <div class="actions"><button type="submit" class="btn primary">Save and schedule a retest</button></div>
      <p class="form-error" role="alert" hidden></p></form>` : ''}
    </section>`;
}

function timerText() {
  const remaining = remainingSeconds(run.endsAt, Date.now());
  return `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}`;
}

function passageView(item, renderPart = value => esc(value)) {
  const figure = questionFigure(item.figure);
  if (!item.passage) return figure;
  const notesIntro = 'A student has gathered these notes: ';
  if (item.passage.startsWith(notesIntro)) {
    const notes = item.passage.slice(notesIntro.length).split(/(?<=[.!?])\s+(?=[A-Z])/);
    return `<div class="passage">A student has gathered these notes.
      <ul class="reading-notes">${notes.map((note, index) => `<li>${renderPart(note, 'note-' + index)}</li>`).join('')}</ul></div>${figure}`;
  }
  return `<div class="passage">${item.passage.split(/ (?=Text 2:)/).map(
    (part, index) => renderPart(part, 'passage-' + index)).join('<br><br>')}</div>${figure}`;
}

function mathReference() {
  return `<section class="tool-drawer" aria-label="Math reference">${formulaGroups.map(([title, formulas]) =>
    `<h3>${title}</h3><ul class="reading-notes">${formulas.map(formula => `<li>${formula}</li>`).join('')}</ul>`).join('')}</section>`;
}

function isMathQuestion() {
  const item = quizById[run?.items[run.index]];
  return skills[item?.skill]?.section === 'Math';
}

function syncCalculator() {
  const context = run && page() === 'practice' && isMathQuestion() ? run.id + ':' + (run.stage ?? 0) : undefined;
  const open = Boolean(context && run.tools?.calculator);
  calculatorDock.sync(open, context);
  const trigger = root.querySelector('[data-action=test-calculator]');
  if (trigger) trigger.setAttribute('aria-expanded', String(open));
}

function testToolbar(math, notes) {
  const drawer = run.tools?.drawer;
  return `<div class="test-toolbar" role="group" aria-label="Question tools">
    ${math ? action('test-calculator', 'Calculator', '', 'aria-controls="calculator-dock" aria-expanded="false"') : ''}
    ${math ? action('tool-drawer', 'Reference', '', `data-id="reference" aria-expanded="${drawer === 'reference'}"`) : ''}
    ${action('tool-drawer', 'Directions', '', `data-id="directions" aria-expanded="${drawer === 'directions'}"`)}
    ${action('tool-drawer', 'Notes', '', `data-id="notes" aria-expanded="${drawer === 'notes'}"`)}
    ${action('test-highlight', 'Highlight selection')}
    ${notes.marks && Object.keys(notes.marks).length ? action('clear-marks', 'Clear highlights', 'quiet') : ''}
    ${action('test-reader', 'Line reader', '', `aria-pressed="${Boolean(run.tools?.reader)}"`)}
    ${action('test-zoom', 'Text −', 'quiet', 'data-id="smaller" aria-label="Decrease text size"')}
    ${action('test-zoom', 'Text +', 'quiet', 'data-id="larger" aria-label="Increase text size"')}
  </div>
  ${drawer === 'reference' && math ? mathReference() : ''}
  ${drawer === 'directions' ? `<section class="tool-drawer" aria-label="Practice directions"><p>${testDirections[math ? 'math' : 'reading']}</p></section>` : ''}
  ${drawer === 'notes' ? `<section class="tool-drawer"><label class="field">Note for this question
    <textarea name="test-note" maxlength="1500">${esc(notes.note)}</textarea></label></section>` : ''}`;
}

function practiceCopy(item, notes) {
  const renderPart = (text, key) => `<span data-mark-part="${key}">${highlightParts(text, notes.marks?.[key]).map(
    part => part.marked ? `<mark>${esc(part.text)}</mark>` : esc(part.text)).join('')}</span>`;
  const reader = Boolean(run.tools?.reader);
  return `${reader ? `<label class="test-reader-control">Reading guide position
    <input type="range" min="0" max="100" step="2" value="${run.tools.readerPosition ?? 25}" name="reader-position"></label>` : ''}
    <div class="test-copy" ${reader ? 'data-reader' : ''} style="--reader-position:${run.tools?.readerPosition ?? 25}%">
      ${passageView(item, renderPart)}<p class="prompt" id="prompt" tabindex="-1">${renderPart(item.prompt, 'prompt')}</p>
    </div>`;
}

function questionNavigator() {
  const filter = run.tools?.filter ?? 'all';
  const links = navigatorItems(run, filter);
  const answered = run.items.filter(id => run.answers[id]?.trim()).length;
  return `<p class="muted small navigator-count">${answered}/${run.items.length} answered · ${run.items.filter(id => run.flagged[id]).length} flagged</p>
    <div class="navigator-filters" role="group" aria-label="Filter questions">
    ${Object.entries({ all: 'All questions', unanswered: 'Unanswered', flagged: 'Flagged', unsure: 'Guesses' }).map(([key, label]) =>
      action('test-filter', label, '', `data-id="${key}" aria-pressed="${filter === key}"`)).join('')}</div>
    ${answered < run.items.length ? `<div class="actions">${action('next-unanswered', 'Next unanswered', 'quiet')}</div>` : ''}
    ${links.length ? `<div class="question-nav">${links.map(({ index, answered, flagged }) =>
      `<button type="button" class="btn ${answered ? 'answered' : ''} ${flagged ? 'flagged' : ''}" data-action="jump" data-index="${index}"
        aria-label="Question ${index + 1}, ${answered ? 'answered' : 'unanswered'}${flagged ? ', flagged' : ''}"
        ${index === run.index ? 'aria-current="step"' : ''}>${index + 1}</button>`).join('')}</div>` :
      '<p class="muted small">No questions match this filter.</p>'}`;
}

function finishPrompt(name) {
  const blanks = run.items.filter(id => !run.answers[id]?.trim()).length;
  const cues = name === 'module' ? [] : checkingCues(state.attempts,
    run.items.map(id => skills[quizById[id].skill].section));
  return 'Finish this ' + name + '?' + (blanks ? ' Unanswered questions · ' + blanks + '.' : '') +
    (cues.length ? '\n\n' + cues.join('\n') + '\nChoose Cancel to check your answers.' : '');
}

function breakView() {
  return `${heading('10-minute break', 'Reading and Writing is complete. Math starts when the break timer reaches zero.')}
    <section class="card form-card"><div class="row"><h2>Time until Math</h2>
      <span class="timer" id="timer" aria-label="Time remaining">${timerText()}</span></div>
      <p class="muted">Your answers are saved in this tab.</p>
      <div class="actions">${action('abandon', 'End session', 'quiet')}</div></section>`;
}

function quizView() {
  const spec = specs[run.kind];
  const item = quizById[run.items[run.index]];
  const selected = run.answers[item.id] ?? '';
  const review = !runIsTimed(run);
  const adaptive = run.adaptive;
  const calculator = run.kind === 'calc-lesson' || run.kind === 'calc-mix';
  const comparing = run.kind === 'calc-compare';
  const mock = run.kind === 'mock';
  const math = skills[item.skill].section === 'Math';
  const mac = /Mac|iPad/i.test(navigator.platform);
  const tools = run.tools ?? {};
  const notes = tools.questions?.[item.id] ?? {};
  const timer = review ? null : timerStatus(run, Date.now());
  const orderPosition = run.orderSequence?.indexOf(run.index) ?? run.index;
  const title = run.elite ? esc(run.elite.title) : run.accuracy ? accuracyForms[run.accuracy.form] : run.walkStage === 'retest' ? 'Fresh retest' : mock ? 'Form ' + (mockFormIds.includes(run.mockForm) ? run.mockForm : 'a').toUpperCase() + ' · ' + mockStages[run.stage].title :
    run.readingForm ? spec.title + ' · Form ' + run.readingForm.toUpperCase() : spec.title;
  const scaffold = run.kind === 'clinic' && item.reasoningStage === undefined ? scaffoldFor(run.index, run.items.length, item.skill, run.focusCause) : '';
  const subtitle = run.elite?.endurance ? 'Keep a steady pace. Compare your first and last groups after you finish.' :
    run.elite ? (run.elite.mode === 'pressure' ?
    'Flag slower questions, move on, then come back with 90 seconds remaining.' :
    'Work independently under time. Training bands do not predict scores.') : run.readingOrder === 'grammar' ? 'Start with grammar, transitions, and notes. Next takes you back to the earlier questions after that pass. You can jump to any question.' :
    run.readingOrder === 'linear' ? 'Start at question 1 and use your usual linear order.' : run.kind === 'clinic' ? 'Write your reasoning, check it against the solution, then try a fresh variant.' : run.walkStage === 'retest' ? 'Try this question on your own. Your first answer counts.' : adaptive ? esc(adaptiveModes[adaptive.mode].detail) : run.kind === 'lesson' ? esc(skills[item.skill].label) :
    calculator ? (review ? 'Choose a method, answer, and compare with the worked approach.' :
      'Choose a method for each problem. The calculator is available while the timer runs.') :
    review ? 'Fresh mixed check. Choose a method before answering.' :
    mock ? 'Answers lock when the module ends. Worked solutions appear after Math Module 2.' :
    run.kind === 'pacing' ? 'First pass: answer questions with a clear approach. Flag the others and return with the time left.' :
    'Work through the set, then review your answers.';
  const first = run.firstAttempts[item.id];
  const phase = run.feedback[item.id];
  const locked = phase === 'solution';
  const availableHints = review ? lessonHints(run, item) : [];
  const shown = availableHints.length ? run.hintCounts?.[item.id] ?? 0 : 0;
  const progressive = phase === 'retry' && availableHints.length;
  const tip = phase === 'hint' ? item.hint : shown ? availableHints[shown - 1] : '';
  return `${heading(title, subtitle)}
  <div class="practice-layout"><section class="card test-question" style="--question-text-size:${tools.textSize ?? 100}%">
    <div class="row wrap"><b>Question ${run.index + 1} of ${run.items.length}</b>
      ${timer ? `<div class="timer-controls"><span class="timer" id="timer" aria-label="Time remaining"${timer.hidden ? ' hidden' : ''}>${timerText()}</span>
        ${action('test-timer', timer.hidden ? 'Show timer' : 'Hide timer', 'quiet', timer.finalFive ? 'hidden' : '')}</div>` : ''}</div>
    ${testToolbar(math, notes)}
    ${run.elite?.familiar?.includes(item.id) ? '<p class="small muted">Rehearsal · You’ve opened a related question.</p>' : ''}
    ${run.dailyStep === 'mixed' && run.repeated ? '<p class="muted small">Rehearsal set · Fresh mixed questions are currently limited.</p>' : ''}
    ${run.coach ? `<div class="speed-guidance"><p id="review-cue">${reviewCue()}</p>
      ${run.passes?.[currentPaceKey()] ?
        `<details open><summary>Final verification checklist</summary><ul class="steps">${reviewChecks(skills[item.skill].section).map(step => `<li>${esc(step)}</li>`).join('')}</ul></details>` :
        action('start-review-pass', 'Start review pass', 'quiet')}</div>` : ''}
    ${run.kind === 'method-lab' ? `<p class="speed-guidance">Try ${esc(methodNames[item.method])}.</p>` : ''}
    ${comparing ? `<p class="speed-guidance"><strong>Use ${esc(strategyLabels[run.strategies[item.id]])} on this question.</strong></p>` : ''}
    ${run.kind === 'mastery-desmos' ? '<p class="muted small">Use the calculator to check your setup and answer.</p>' : ''}
    ${run.repeated && ['short-check', 'short-study'].includes(run.kind) ? '<p class="muted small">Rehearsal · Previously available questions</p>' : ''}
    ${run.masteryRoles?.[item.id] === 'stretch' ? '<p class="muted small"><strong>Stretch question.</strong> If you get stuck, review your first step afterward. You’ll get another chance on a fresh question.</p>' : ''}
    ${practiceCopy(item, notes)}
    ${scaffold ? `<p class="speed-guidance">${esc(scaffold)}</p>` : ''}
    ${item.reasoningStage === 0 ? `<label class="field">Which phrase does the most work in supporting your answer?
      <select name="reasoning-evidence" ${first ? 'disabled' : ''}><option value="">Choose a phrase</option>
      ${(item.id.endsWith('01') ? [1, 0] : [0, 1]).map(index => `<option value="${index}" ${run.evidence?.[item.id] === String(index) ? 'selected' : ''}>${esc(item.evidence[index])}</option>`).join('')}</select></label>` : ''}
    ${item.reasoningStage === 0 || item.reasoningStage === 1 || (item.reasoningStage === undefined &&
      (adaptive?.mode === 'setup' || run.kind === 'clinic')) ? `<label class="field adaptive-field">${item.reasoningStage === 0 ?
        'Why does this option fall short? “' + esc(item.closest) + '”' :
        item.reasoningStage === 1 ? 'Quote a phrase and explain why the closest wrong answer falls short.' :
        run.kind === 'clinic' ? 'Show your first step or the evidence you used' : 'Write your equation or setup'}
      <textarea name="adaptive-work" maxlength="250" ${first ? 'readonly' : ''}>${esc(run.work[item.id])}</textarea></label>` : ''}
    ${adaptive?.mode === 'pacing' || calculator || run.kind === 'short-check' && run.strategies ? `<label class="field adaptive-field">Method used<select name="adaptive-strategy" ${locked ? 'disabled' : ''}>
      <option value="">Choose a method</option>${options(strategyLabels, run.strategies[item.id])}</select></label>` : ''}
    <fieldset aria-labelledby="prompt" ${locked ? 'disabled' : ''}>
      ${item.choices ? item.choices.map((choice, index) => {
        const excluded = notes.excluded?.includes(index);
        return `<div class="test-choice-row"><label class="choice${excluded ? ' excluded' : ''}"><input type="radio" name="answer" value="${index}"
          ${selected === String(index) ? 'checked' : ''}${excluded ? ' disabled' : ''}><span class="choice-letter">${'ABCD'[index]}.</span> <span>${esc(choice)}</span></label>
          ${action('test-exclude', excluded ? 'Undo' : 'Cross out', 'quiet',
            `data-index="${index}" aria-label="${excluded ? 'Restore' : 'Eliminate'} option ${'ABCD'[index]}" aria-pressed="${Boolean(excluded)}"`)}</div>`;
      }).join('') :
      `<label class="field">Your answer<input name="answer" type="text" inputmode="text" maxlength="${review ? 30 : 6}"
        placeholder="Enter a number or fraction" value="${esc(selected)}" ${review ? '' : 'aria-describedby="math-answer-format"'}></label>
      ${review ? '' : '<p class="muted small" id="math-answer-format">Up to five characters, plus one for a minus sign. Round or truncate longer decimals to fit.</p>'}`}
    </fieldset>
    ${review && !first ? `<fieldset class="confidence"><legend>How confident are you?</legend>
      ${Object.entries(confidence).filter(([key]) => key !== 'unknown').map(([key, label]) =>
        `<label class="choice"><input type="radio" name="certainty" value="${key}" ${run.certainty[item.id] === key ? 'checked' : ''}> ${label}</label>`).join('')}</fieldset>` : ''}
    ${review && phase ? `<div class="feedback" role="status" tabindex="-1"><b>${locked ? 'Worked solution' :
      shown ? `Hint ${shown} of ${availableHints.length}` : phase === 'hint' ? 'Try this hint' : 'Try again'}</b>
    <p>${esc(locked ? item.explanation : tip || 'Your first answer is saved. Retry on your own or reveal a hint.')}</p>
    ${locked && run.kind === 'clinic' && run.work?.[item.id] ? `<p><strong>Your first step</strong> · ${esc(run.work[item.id])}</p>
      <p>Compare your step with the worked solution and identify where your reasoning differed.</p>` : ''}
    ${locked && item.evidence ? `<p><strong>Key evidence</strong> · ${esc(item.evidence[0])}</p>
      <p><strong>Why the close choice falls short</strong> · ${esc(item.rejection)}</p>` : ''}
    ${locked && first ? selectedChoiceFeedback(item, first.answer) : ''}
    ${locked && item.methodTip ? `<p><strong>Method tip</strong> · ${esc(item.methodTip)}</p>` : ''}</div>` : ''}
    <div class="actions">
      ${review ? (locked ? action('advance-review', run.index + 1 === run.items.length ? 'Finish practice' : 'Next question', 'primary') :
        action('check', run.walkStage === 'retest' ? 'Submit retest' : first ? 'Check retry' : 'Check answer', 'primary')) :
        `${action('previous', 'Previous', '', orderPosition === 0 ? 'disabled' : '')}
        ${action('next', 'Next question', 'primary', orderPosition + 1 === run.items.length ? 'disabled' : '')}
        ${action('flag', run.flagged[item.id] ? 'Remove flag' : 'Flag for review', '', `aria-pressed="${Boolean(run.flagged[item.id])}"`)}
        ${action('guess', 'Mark as a guess', 'quiet', `aria-pressed="${run.certainty[item.id] === 'low'}"`)}
        ${run.masteryRoles || (run.kind === 'retest' && state.masteryEnabled) ? action('medium-confidence', 'Mark medium confidence', 'quiet',
          `aria-pressed="${run.certainty[item.id] === 'medium'}"`) : ''}
        ${!mock ? action('high-confidence', 'Mark high confidence', 'quiet', `aria-pressed="${run.certainty[item.id] === 'high'}"`) : ''}`}
      ${progressive && shown < availableHints.length ? action('next-lesson-hint', shown ? 'Show next hint' : 'Show a hint') : ''}
      ${progressive ? action('show-lesson-solution', 'Show solution', 'quiet') : ''}
      ${reportButton(item.id, spec.title)}
    </div>
    </section><aside class="card"><h2>${review ? 'Review session' : 'Question navigator'}</h2>
    ${run.dailyStep?.startsWith('focus:') ? `<details><summary>Worked example</summary><p>${esc(lessons[item.skill].intro)}</p>
      <ol class="steps">${lessons[item.skill].steps.map(step => `<li>${esc(step)}</li>`).join('')}</ol></details>` : ''}
    ${review ? `<p class="muted small">Try the problem independently before checking the answer.</p>
      ` : `<div id="test-navigator">${questionNavigator()}</div>
      <details class="test-shortcuts"><summary>Keyboard shortcuts</summary>
        <p class="muted small">Use ${mac ? '⌘ + Option' : 'Ctrl + Alt'} with C for calculator, R for reference, and T for timer.
        Use ${mac ? '⌘ + Control' : 'Ctrl + Alt'} with G for the question menu. Press Esc to close a tool.</p>
      </details>`}
    <div class="actions">${review ? '' : mock ? action('finish-module', 'Finish module', 'primary') : action('finish', 'Finish and review', 'primary')}${action('abandon', 'End session', 'quiet')}</div>
    </aside></div>`;
}

function currentPaceKey() {
  return run.kind === 'mock' ? mockFormKey(run.stage, run.routes) : 'session';
}

function reviewCue() {
  if (run.passes?.[currentPaceKey()]) return 'Review pass. Start with unanswered questions, then return to your flags.';
  const budget = run.elite ? (run.elite.mode === 'module' || (run.elite.endurance && run.items.length >= 18) ? 300 : 90) : run.kind === 'recovery-sprint' ? 90 : ['mock', 'module', 'reading-module'].includes(run.kind) ? 300 : 120;
  if (run.endsAt - Date.now() <= budget * 1000) return 'You’re at your review budget. Visit any unseen questions, then start the review pass.';
  return 'First pass. If you can’t name the next step, flag the question and keep going.';
}

function mockReport(summary, attempts) {
  if (!summary.mock) return '';
  const { modules, domains } = mockBreakdown(summary.mock, attempts, summary.mockForm, summary.mockRevision ?? 1);
  const totals = (from, to) => modules.slice(from, to).reduce((n, module) => n + module.correct, 0);
  return `<h2 class="section-heading">Section results</h2><div class="grid">
    <section class="card"><h3>Reading and Writing · ${totals(0, 2)}/50</h3>${mockRows(modules.slice(0, 2))}</section>
    <section class="card"><h3>Math · ${totals(2, 4)}/40</h3>${mockRows(modules.slice(2, 4))}</section>
    </div><h2 class="section-heading">Accuracy by domain</h2><section class="card">${mockRows(domains.map(domain => ({
      title: domain.label, correct: domain.correct, total: domain.total,
    })))}</section>`;
}

function mockRows(items) {
  return `<ul class="line-list">${items.map(item => `<li class="row"><div>${esc(item.title)}
    ${item.route ? `<div class="muted small">${esc(item.route)}</div>` : ''}
    </div><strong>${item.correct}/${item.total}</strong></li>`).join('')}</ul>`;
}

function practiceInsights(items, hasMock) {
  const details = sessionInsights(items);
  return `${!hasMock && details.domains.length ? `<h2 class="section-heading">How you did by domain</h2><section class="card">
    <ul class="line-list">${details.domains.map(domain => `<li class="row wrap"><strong>${esc(domain.title)}</strong>
    <span class="small muted">${domain.correct}/${domain.total} correct without a guess · ${domain.guessed} correct ${domain.guessed === 1 ? 'guess' : 'guesses'} · ${domain.skipped} unanswered</span></li>`).join('')}</ul></section>` : ''}
    ${details.focus.length ? `<h2 class="section-heading">What to work on next</h2><section class="card">
    <ul class="line-list">${details.focus.slice(0, 3).map(row => `<li class="row wrap"><div><strong>${esc(skills[row.skill].label)}</strong>
    <p class="muted small">${row.events} missed, guessed, or assisted in this session</p></div>
    <div class="actions">${adaptiveTopics[row.skill] ? action('show-adaptive', 'Try adaptive drill', '', `data-skill="${row.skill}"`) : ''}
    ${lessons[row.skill] ? action('show-lesson', 'Open lesson', '', `data-skill="${row.skill}"`) : officialButton('questionBank', 'Open question bank')}</div></li>`).join('')}</ul></section>` : ''}
    ${details.slow.length && !items.some(item => item.pace?.visited) ? `<h2 class="section-heading">Questions with the most time on screen</h2><section class="card">
    <ul class="line-list">${details.slow.map(item => `<li class="row wrap"><div><strong>Question ${items.indexOf(item) + 1} · ${esc(skills[item.skill].label)}</strong>
    <p class="muted small">${esc(outcomes[item.outcome])}</p></div>${tagged(timeOnQuestion(item.seconds))}</li>`).join('')}</ul>
    ${result.kind !== 'pacing' && details.slow.some(item => item.seconds >= 120 && skills[item.skill].section === 'Math') ?
      `<div class="actions">${action('pacing', 'Try a Math pacing sprint')}</div>` : ''}</section>` : ''}`;
}

function timeOnQuestion(seconds) {
  if (seconds >= 60) return Math.floor(seconds / 60) + 'm ' + (seconds % 60) + 's';
  return seconds + 's';
}

function methodComparison(items) {
  const rows = calculatorMethodStats(items);
  return rows.map(row => `<li class="row wrap"><strong>${strategyLabels[row.strategy]}</strong>
    <span>${row.correct}/${row.answered} correct${row.seconds === null ? '' :
      ' · ' + timeOnQuestion(row.seconds) + ' average on screen'}</span></li>`).join('');
}

function methodCheckReport(items) {
  return Object.entries(strategyLabels).map(([method, label]) => {
    const attempts = items.filter(row => row.strategy === method && row.fresh && row.outcome !== 'skipped');
    const clean = attempts.filter(row => row.outcome === 'correct' && row.confidence !== 'low');
    const times = clean.map(row => row.seconds).filter(Number.isFinite).sort((a, b) => a - b);
    const midpoint = Math.floor(times.length / 2);
    const median = times.length % 2 ? times[midpoint] : (times[midpoint - 1] + times[midpoint]) / 2;
    return attempts.length ? `<li>${esc(label)} · ${clean.length}/${attempts.length} correct without a guess
      ${times.length ? ' · ' + timeOnQuestion(Math.round(median)) + ' median on correct solves' : ''}</li>` : '';
  }).join('');
}

function calculatorReport(summary, items) {
  if (summary.kind === 'calc-compare') {
    const comparison = comparisonResults(items);
    return `<h2 class="section-heading">Matched method comparison</h2><section class="card">
      <p>${comparison.valid} of ${comparison.completed} pairs were correct on both problems without a guess.</p>
      ${comparison.valid ? `<p>Median time on those pairs · <strong>Algebra ${timeOnQuestion(comparison.algebra)}</strong> ·
        <strong>Desmos ${timeOnQuestion(comparison.desmos)}</strong></p>` : ''}
      <p class="muted small">Each pair practices a comparable task. Time includes calculator entry and checking while the question was selected.</p>
      <div class="actions">${items.some(item => item.ref.startsWith('calc-playbook-')) ? '<a class="btn primary" href="#playbook">Back to test-day playbook</a>' : ''}
        <a class="btn" href="#speed">Back to Speed Coach</a></div></section>`;
  }
  if (!['calc-lesson', 'calc-mix', 'short-check'].includes(summary.kind) || summary.kind === 'short-check' && !items.some(row => row.strategy)) return '';
  const rows = summary.kind === 'short-check' ? methodCheckReport(items) : methodComparison(items);
  return `<h2 class="section-heading">Accuracy and pace by method</h2><section class="card">
    ${rows ? `<ul class="line-list">${rows}</ul>
    <p class="muted small">The methods may have been used on different kinds of questions. Use the worked solutions to compare your choices.</p>` :
    '<p class="muted small">Tag the method you use on answered questions to see a comparison.</p>'}
    <div class="actions">${action('calculator-home', 'Back to Desmos speed course', 'primary')}</div></section>`;
}

function replayPanel(title, entries, reviewLeft) {
  const metrics = summarizeReplay(entries);
  if (!metrics.measured) return '';
  const firstLabel = reviewLeft !== undefined ? 'First pass' : 'First visits';
  const lastLabel = reviewLeft !== undefined ? 'Review pass' : 'Return visits';
  return `<section class="card speed-panel"><h3>${esc(title)}</h3>
    <p>${firstLabel} <strong>${timeOnQuestion(metrics.first)}</strong> · ${lastLabel} <strong>${timeOnQuestion(metrics.last)}</strong>
      ${reviewLeft !== undefined ? ` · Started review with ${timeOnQuestion(reviewLeft)} left` : ''}</p>
    <p>Recovered <strong>${metrics.recovered}</strong> · Changed from right to wrong <strong>${metrics.reversed}</strong> · Left blank <strong>${metrics.blank}</strong></p>
    ${metrics.slowest.length ? `<h4>Most time spent</h4><ul class="line-list">${metrics.slowest.map(entry => {
      const section = skills[entry.skill].section === 'Math' ? 'math' : 'reading';
      const choices = Object.fromEntries(paceCauseKeys[section].map(key => [key, paceCauses[key].label]));
      const note = entry.paceNote && paceCauses[entry.paceNote];
      const questionNumber = entries.indexOf(entry) + 1;
      const item = quizById[entry.question];
      return `<li class="pace-item"><div class="row wrap"><strong>Question ${questionNumber} · ${esc(skills[entry.skill].label)}</strong>
        <span>${timeOnQuestion(entry.pace.first + entry.pace.last)} · ${esc(outcomes[entry.outcome])}</span></div>
        <p class="muted small">${firstLabel} ${timeOnQuestion(entry.pace.first)} · ${lastLabel} ${timeOnQuestion(entry.pace.last)}</p>
        <details><summary>See the question and solution</summary>${passageView(item)}
          <p>${esc(item.prompt)}</p><p>${esc(item.explanation)}</p></details>
        <label class="field">What took time?<select name="pace-note" data-entry="${esc(entry.id)}">
          <option value="">Choose a reason</option>${options(choices, entry.paceNote)}</select></label>
        <p class="muted small pace-cue" aria-live="polite"${note ? '' : ' hidden'}>${note ? esc(note.cue) : ''}</p></li>`;
    }).join('')}</ul>` : '<p class="muted small">Question timing appears once you spend time working in the module.</p>'}
  </section>`;
}

function pacingReplay(summary, items) {
  const byQuestion = new Map(items.map(entry => [entry.question, entry]));
  const panels = summary.mock ? mockSections(summary.mock, summary.mockForm, summary.mockRevision ?? 1).map(({ key, title, items: moduleItems }) =>
    replayPanel(title, moduleItems.map(item => byQuestion.get(item.id)).filter(Boolean), summary.reviewLeft?.[key])).join('') :
    replayPanel(summary.title, items, summary.accuracy && summary.accuracy.form !== 'recovery' ? undefined : summary.reviewLeft?.session);
  return panels ? `<h2 class="section-heading">Pacing replay</h2>
    <p class="muted small">Time while a question was selected. Replay counts scored questions.</p>${panels}` : '';
}

function adaptiveReport(summary, items) {
  if (!summary.adaptive) return '';
  const { skill, mode } = summary.adaptive;
  const comparisons = methodComparison(items);
  return `<h2 class="section-heading">Adaptive drill review</h2><section class="card">
    <p><strong>${esc(adaptiveTopics[skill].title)}</strong> · ${esc(adaptiveModes[mode].title)}</p>
    ${comparisons.length ? `<ul class="line-list">${comparisons}</ul>
      <p class="muted small">Compare these observations with the difficulty of each question and the method you chose.</p>` : ''}
    <div class="actions">${action('show-adaptive', 'Choose next adaptive drill', '', `data-skill="${skill}"`)}</div>
    ${mode === 'concept' ? '<p class="muted small">A fresh mixed retest is scheduled in your review queue.</p>' : ''}</section>`;
}

function accuracyReviewPanel(items) {
  return `<section class="card speed-panel"><h2>Accuracy review</h2>
    <p>Tag a preventable error only if you can identify what would have caught it. The tags are saved with your practice records.</p>
    ${items.length ? `<ul class="line-list">${items.map(row => `<li>
      <label class="field">${esc(skills[row.skill].label)} · ${esc(outcomes[row.outcome])}
        <select name="check-issue" data-entry="${esc(row.id)}"><option value="">Choose a reason</option>
          ${options(checkIssues, row.checkIssue)}</select></label></li>`).join('')}</ul>` : ''}
      <a href="#accuracy">See accuracy and pacing results</a></section>`;
}

let notebookPage = 1, notebookFilter = 'all', notebookQuery = '', selectedCard;
const cardLink = skill => action('open-card','Try a related example','quiet', `data-skill="${skill}"`);

function cardsView() {
  const today = localDate();
  const deck = cardSchedule(state,today);
  const due = deck.filter(row => row.due && row.due <= today);
  const current = deck.find(row => row.skill === selectedCard) ?? due[0] ?? deck.find(row => !row.due);
  const skill = current?.skill;
  const data = `data-skill="${skill}"`;
  return `${heading('Skill cards', 'Recall the method before opening the explanation. Your own ratings only set the review date.')}
    <div class="actions"><a href="#notebook">Mistake notebook</a><a href="#vocabulary">Vocabulary</a><a href="#today">Today</a></div>
    <section class="card recall-panel">
      <p class="muted small">${due.length} due today · ${deck.filter(row => row.reviewed).length} reviewed today</p>
      ${current ? `<h2 tabindex="-1" id="current-card">${esc(skills[skill].label)}</h2>
      <p class="muted small">${current.errors ? 'Recommended after uncertain, flagged or missed answers.' :
        current.due ? 'Scheduled for ' + dateLabel(current.due) : 'New example'}</p>
      ${conceptView(skill)}
      ${current.reviewed ? '<p>Already reviewed today.</p>' :
        `<div class="actions">${action('rate-again','Review tomorrow','quiet',data)}
          ${action('rate-recalled','Recalled it','primary',data)}</div>`}
      <div class="actions">${action('show-lesson','Open full lesson','quiet',data)}
      ${selectedCard ? action('next-card','Return to queue','quiet') : ''}</div>` :
        '<h2>All caught up</h2><p>Choose any skill below for extra practice.</p>'}
    </section>
    ${['Math','Reading and Writing'].map(section => `<details class="card"><summary>Browse ${section}</summary>
      <ul class="line-list">${deck.filter(row => skills[row.skill].section === section).map(row =>
        `<li>${action('open-card',esc(skills[row.skill].label),'quiet',`data-skill="${row.skill}"`)}
         <span class="small muted">${row.due ? row.due <= today ? 'Due' : dateLabel(row.due) : 'New'}</span></li>`).join('')}</ul></details>`).join('')}`;
}

function blindView() {
  const row = result.blind[0];
  const item = quizById[row.question];
  return `${heading('Blind review', 'Your timed work is saved. Try a few questions without the clock before seeing results. Correct and incorrect answers are both eligible.')}
    <form id="blind-form" class="card">
      <p class="muted">Question ${result.items.indexOf(row)+1} · ${result.blind.length} remaining</p>
      ${passageView(item)}<p class="prompt">${esc(item.prompt)}</p>
      ${item.choices ? `<fieldset><legend>Pick one answer</legend>${item.choices.map((choice,i) =>
        `<label class="choice"><input required type="radio" name="retry" value="${i}"><span>${'ABCD'[i]}. ${esc(choice)}</span></label>`).join('')}</fieldset>` :
        '<label class="field">Enter a number or fraction<input required name="retry" maxlength="30" autocomplete="off"></label>'}
      <div class="actions"><button class="btn primary">Save second answer</button>
      ${action('end-blind','Skip to results','quiet')}</div>
    </form>`;
}


function resultsView() {
  if (result.blind?.length) return blindView();
  const metrics = result.summary;
  const answerRows = result.items.map((entry, index) => ({ entry, index })).filter(({ entry }) =>
    resultsFilter === 'all' || (resultsFilter === 'miss' && entry.outcome === 'miss') ||
    (resultsFilter === 'guess' && entry.outcome === 'guess') || (resultsFilter === 'skipped' && entry.outcome === 'skipped') ||
    (resultsFilter === 'flagged' && entry.slow));
  const candidateIds = new Set(repairCandidates(state.attempts, localDate()).map(item => item.id));
  const nextRepair = result.items.find(item => candidateIds.has(item.id));
  const clinic = result.kind === 'clinic';
  const diagnosticReading = result.kind === 'reading-diagnostic';
  const focusCheck = result.items.find(row => row.focusedCheck);
  const guided = clinic || result.kind === 'reading-coach' || result.kind === 'review' || result.kind === 'lesson' || result.kind === 'calc-lesson' || result.kind === 'short-study' ||
    (result.kind === 'adaptive' && metrics.adaptive?.mode !== 'pacing');
  return `${heading(esc(metrics.title) + ' results', metrics.mock ?
    (metrics.mockForm === 'b' && (metrics.mockRevision ?? 1) < 3 ? 'This earlier Form B is a timing rehearsal and uses related question templates. ' :
      metrics.repeated ? 'Previously opened form. Use this result for rehearsal. ' : '') +
      'Raw practice accuracy. The 98 questions include 8 trial items excluded from totals. Use fresh Bluebook scores to measure readiness.' :
    result.kind === 'hard-math' ? 'Raw accuracy on 22 original practice questions. Use Bluebook to track your official practice scores.' :
    'Use the worked solutions to identify a specific change for your next attempt.')}
    ${Object.hasOwn(progressForms, result.kind) ? '<p class="muted small">Quick check · Four questions per section. One answer changes section accuracy by 25 percentage points.</p>' : ''}
    <div class="actions"><a href="#notebook">Mistake notebook</a><a href="#cards">Skill cards</a></div>
    ${result.items.some(row => secondLook(row)) ? `<section class="card"><h2>Blind review</h2>
      ${result.items.map((row,i) => secondLook(row) ? `<p>Question ${i+1} · ${secondLook(row)}</p>` : '').join('')}
      <p class="muted small">Your timed answers and score are unchanged.</p></section>` : ''}
    <section class="card"><h2>Session summary</h2>
    <div class="result-metrics"><div><b>${metrics.correct}/${metrics.total}</b><span class="muted">${guided ? 'First answers correct' : 'Final answers correct'}</span></div>
      ${!guided ? `<div><b>${metrics.flaggedCorrect}/${metrics.flagged}</b><span class="muted">Flagged answers correct</span></div>
      <div><b>${metrics.recovered}</b><span class="muted">Recovered after flagging</span></div>` : ''}</div>
    <div class="actions">${(metrics.dailyStep || result.dailyResume || state.dailyPlan?.date === localDate()) ?
      (dailyStatus().step ? action('daily-start', 'Continue today’s session', 'primary') : '<a class="btn primary" href="#today">Back to Today</a>') : ''}
    ${metrics.walkStage ? '<a class="btn primary" href="#start">Continue walkthrough</a>' : ''}
    ${diagnosticReading ? '<a class="btn primary" href="#clinic">See Reading and Writing practice</a>' : ''}
    ${clinic && !result.items.every(item => item.ref.startsWith('read-proof-guided-')) && result.items[0] && freshTeachingItems(state, result.items[0].skill, true).length ?
      action('transfer', 'Try a fresh variant', 'primary', `data-skill="${result.items[0].skill}"`) : ''}
    ${nextRepair ? action('repair-question', 'Review a question now', 'primary', `data-id="${esc(nextRepair.id)}"`) : ''}
    ${action('close-results', 'Back to practice')}<a class="btn" href="#coach">Practice coach</a><a class="btn" href="#log">Mistake log</a></div></section>
    ${metrics.accuracy?.form === 'recovery' ? `<section class="card speed-panel"><h2>Recovery results</h2>
      <p>${metrics.accuracy.reviewed ? 'Review pass recorded.' : 'Start a review pass next time to measure recovery from that point.'}
      ${metrics.accuracy.reviewed ? result.items.filter(item => item.pace?.before === 'blank' && item.outcome !== 'skipped').length +
        ' first-pass blanks answered on return.' : ''}</p>
      <p>${metrics.accuracy.recovered} recovered · ${metrics.accuracy.reversed} changed from correct to wrong · ${metrics.accuracy.blank} final blanks</p>
      <a href="#readiness">Return to test-day readiness</a></section>` : ''}
    ${metrics.accuracy && metrics.accuracy.form !== 'recovery' ? accuracyReviewPanel(result.items.filter(row => row.outcome !== 'correct')) : ''}
    ${metrics.accuracy && ['usual', 'flagged'].includes(metrics.accuracy.form) ?
      '<div class="actions"><a class="btn" href="#playbook">Open test-day playbook</a></div>' : ''}
    ${mockReport(metrics, result.items)}
    ${metrics.readingForm || diagnosticReading ? sectionSkillReport('Reading and Writing', result.items, metrics.repeated) : ''}
    ${metrics.kind === 'balanced-diagnostic' ? Object.values(coachSections).map(section =>
      sectionSkillReport(section, result.items.filter(item => skills[item.skill].section === section), metrics.repeated)).join('') : ''}
    ${metrics.endurance ? enduranceReport(result.items,metrics.endurance) : ''}
    <div data-habits>${checkingPanel(state.attempts)}</div>
    ${metrics.kind === 'elite' ? eliteDebrief(result.items, metrics) : ''}
    ${metrics.kind === 'hard-math' ? sectionSkillReport('Math', result.items, metrics.repeated) : ''}
    ${adaptiveReport(metrics, result.items)}
    ${calculatorReport(metrics, result.items)}
    ${result.kind === 'mixed-transfer' ? `<section class="card speed-panel"><h2>Transfer result</h2>
      <p>${result.items.find(row => row.transferCheck)?.outcome === 'correct' ?
        'You recognized and solved the focus skill in a fresh, timed mix.' :
        'The focus question still needs work. A fresh check has been added to the review queue.'}</p>
      <a href="#today">See Today</a></section>` : ''}
    ${focusCheck ? focusedEvidenceCard(localDate(), focusCheck.skill) : ''}
    ${pacingReplay(metrics, result.items)}
    ${practiceInsights(result.items, Boolean(metrics.mock))}
    <h2 class="section-heading">Review answers</h2>
    <section class="card"><div class="actions" role="group" aria-label="Filter reviewed questions">
      ${Object.entries({ all: 'All answers', miss: 'Missed', guess: 'Guessed correctly', skipped: 'Unanswered', flagged: 'Flagged' }).map(([key, label]) =>
        action('filter-results', label, '', `data-id="${key}" aria-pressed="${resultsFilter === key}"`)).join('')}</div>
      <p class="muted small">${answerRows.length} of ${result.items.length} questions shown</p>
      <ul class="line-list">${answerRows.map(({ entry, index }) => {
      const item = quizById[entry.question];
      return `<li>${tutorPanel(entry)}<details><summary>${index + 1}. ${esc(skills[item.skill].label)} · ${esc(outcomes[entry.outcome])}${entry.trial ? ' · Trial item' : ''}${entry.seconds > 0 ? ' · ' + timeOnQuestion(entry.seconds) : ''}</summary>
      ${passageView(item)}
      <p class="prompt">${esc(item.prompt)}</p><p class="small muted">${guided ? 'Your first answer' : 'Your answer'}: ${esc(entry.answer === '' ? 'Unanswered' : item.choices?.[entry.answer] ?? entry.answer)}</p>
      ${entry.hintsUsed ? `<p class="muted small">Hints opened after the first answer · ${entry.hintsUsed}</p>` : ''}
      ${entry.work ? `<p><strong>Your setup:</strong> ${esc(entry.work)}</p>` : ''}
      <p><strong>Answer:</strong> ${esc(item.choices?.[item.answer] ?? item.answer)}</p>
      <p>${esc(item.explanation)}</p>
      ${proofView(item)}
      ${entry.outcome !== 'correct' ? visualExamples(item.skill) : ''}
      ${!entry.trial && entry.outcome === 'miss' && !metrics.accuracy ? `<label class="field">What could have caught this?
        <select name="check-issue" data-entry="${esc(entry.id)}"><option value="">Optional · choose a check</option>
        ${options(checkIssues, entry.checkIssue)}</select></label>` : ''}
      ${entry.outcome === 'miss' ? selectedChoiceFeedback(item, entry.answer) : ''}
      ${['miss', 'guess'].includes(entry.outcome) ? mathTechniqueButton(item.skill) : ''}
      ${item.choiceReasons ? `<details><summary>Why each choice works or fails</summary><ul class="line-list">${item.choices.map((choice, i) =>
        `<li><strong>${'ABCD'[i]}. ${esc(choice)}</strong><p>${esc(item.choiceReasons[i])}</p></li>`).join('')}</ul></details>` : ''}
      ${entry.outcome !== 'correct' && Object.hasOwn(conceptCards,item.skill) ? cardLink(item.skill) : ''}
      ${item.methodTip ? `<p><strong>Method tip</strong> · ${esc(item.methodTip)}</p>` : ''}
      <div class="actions">${action('edit', 'Add review note', 'quiet', `data-id="${esc(entry.id)}"`)} ${reportButton(item.id, metrics.title)}</div></details></li>`;
    }).join('')}</ul></section>`;
}

function sectionSkillReport(section, items, repeated) {
  const rows = Object.groupBy(items, entry => entry.skill);
  return `<h2 class="section-heading">${section} by skill</h2><section class="card">
    ${repeated ? '<p class="muted small">Previously opened form. This result is useful for rehearsal.</p>' : ''}
    <ul class="line-list">${Object.entries(rows).map(([skill, entries]) => {
      const correct = entries.filter(item => item.outcome === 'correct' || item.outcome === 'guess').length;
      const blank = entries.filter(item => item.outcome === 'skipped').length;
      const timed = entries.filter(item => Number.isFinite(item.seconds));
      const mean = timed.length ? Math.round(timed.reduce((sum, item) => sum + item.seconds, 0) / timed.length) : null;
      return `<li class="row wrap"><strong>${esc(skills[skill].label)}</strong><span class="small">${correct}/${entries.length} correct
        · ${blank} blank${mean === null ? '' : ' · ' + timeOnQuestion(mean) + ' average on screen'}</span></li>`;
    }).join('')}</ul></section>`;
}

function render() {
  const route = page();
  clearTimeout(vocabTimer);
  if (route !== 'vocabulary') vocabFeedback = undefined;
  if (route === 'vocabulary' && vocabSession?.until > Date.now()) vocabTimer = setTimeout(render, vocabSession.until - Date.now());
  const todayDetailsOpen = root.querySelector('.today-details')?.open;
  const scheduleOpen = root.querySelector('#study-form')?.closest('details')?.open;
  pendingHighlight = undefined;
  document.querySelectorAll('nav a').forEach(link => {
    if (link.getAttribute('href') === '#' + route) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  root.innerHTML = ({ today: todayView, cards: cardsView,
    strategy: strategyView, 'reading-coach': readingCoachView,
    elite: () => challengeView(eliteBank, state, eliteSettings, currentStrategy().priorities),
    notebook: () => notebookView(state, localDate(), quizById, notebookFilter, notebookQuery, notebookRetest, notebookPage), practice: practiceView, learn: learnView, log: logView, progress: progressView, start: walkthroughView, desmos: calculatorView, speed: speedView, plan: marchView, coach: coachView, debrief: debriefView, clinic: clinicView, quality: qualityView, pilot: pilotView, lab: skillLabView, accuracy: accuracyView, precision: precisionView, official: officialPracticeView, calendar: calendarView, vocabulary: vocabularyView, family: parentView, weekly: weeklyReviewView, readiness: readinessView, playbook: playbookView, mastery: masteryView })[route]();
  if (todayDetailsOpen) root.querySelector('.today-details')?.setAttribute('open', '');
  if (scheduleOpen) root.querySelector('#study-form')?.closest('details')?.setAttribute('open', '');
  if (familyAccount) mountPushSettings(root.querySelector('#push-settings'), familyAccount.uid);
  syncCalculator();
  if (route === 'learn' && activeGraph) updateGraph();
  if (route === 'practice') beginVisit();
  updateStudyClock();
}

function navigate(route) {
  if (page() === route) render();
  else location.hash = route;
}

function runIsTimed(active) {
  return Boolean(specs[active.kind].seconds || specs[active.kind].timed || active.adaptive?.mode === 'pacing');
}

function start(kind, skill, walkStage, coach = false, focusCause = '', proof = false, dailyStep, readingOrder, short = null, challenge = null) {
  if (draftMoved) return flash('Reload this tab before opening timed practice.');
  if (run) {
    flash('Resume or end the active practice first.');
    navigate('practice');
    return;
  }
  if (kind === 'elite' && !challenge) return navigate('elite');
  const plan = kind === 'adaptive' ? adaptivePlan(state.attempts, localDate(), skill ?? adaptiveFocus) : null;
  const calculator = kind === 'calc-lesson' || kind === 'calc-mix';
  const playbookComparison = kind === 'calc-compare' && skill?.startsWith('playbook:');
  const comparisons = kind === 'calc-compare' ? comparisonChoices(skill) : null;
  const readingForm = kind === 'reading-module' && Object.hasOwn(readingModules, skill) ? skill : null;
  const hardMath = kind === 'hard-math';
  const mockForm = kind === 'mock' ? (mockFormIds.includes(skill) ? skill : 'a') : undefined;
  const mockExposure = mockForm ? mockExposureKey(mockForm) : null;
  const readingScreen = kind === 'reading-diagnostic';
  const balancedScreen = kind === 'balanced-diagnostic';
  const recovery = kind === 'recovery-sprint' ? recoverySet(state, skill) : null;
  const guidedClinic = kind === 'clinic';
  const reasoning = guidedClinic && proof === 'reasoning';
  const progressForm = Object.hasOwn(progressForms, kind) ? progressForms[kind] : null;
  if (kind === 'progress-followup' && !state.runs.some(row => row.kind === 'progress-baseline')) {
    return flash('Finish the baseline before taking the follow-up.');
  }
  const transfer = kind === 'transfer';
  const mixedFollowup = kind === 'mixed-transfer';
  const [accuracySection, accuracyForm, rawAccuracyRound] = kind === 'accuracy-trial' ? String(skill).split(':') : [];
  const accuracyRound = Number(rawAccuracyRound ?? 1);
  const accuracy = Object.hasOwn(accuracyForms, accuracyForm) && Object.hasOwn(accuracySections, accuracySection) ?
    { form: accuracyForm, section: accuracySection, round: accuracyRound } : null;
  const accuracyOrder = accuracy && accuracyForm !== 'routine' ?
    { ...state.accuracyOrder, [accuracySection]: state.accuracyOrder?.[accuracySection] ?? Math.floor(Math.random() * 2) } : state.accuracyOrder;
  const masteryRun = ['mastery-mix', 'mastery-sprint'].includes(kind);
  if ((masteryRun || kind === 'mastery-desmos') && !state.masteryEnabled) return navigate('mastery');
  const today = localDate();
  const dueReviews = kind === 'mastery-mix' ? dailyDue(state, today) : [];
  const dueItems = dueReviews.flatMap(row => reviewSet(row.skill).filter(item => item.skill === row.skill).slice(0, 1));
  const mixPlan = masteryRun ? buildAdaptiveMix(dailyPractice, state, currentMastery(today), quizById,
    dueItems, rankDailySkills(state.attempts, today).slice(0, 6).map(row => row.skill),
    kind === 'mastery-sprint' ? skill : undefined, today) : null;
  const coachCheckRun = ['coach-check', 'coach-mix', 'daily-mix', 'hard-skill'].includes(kind) || masteryRun;
  const mix = kind === 'daily-mix' ? dailyMix(dailyPractice, state,
    state.dailyPlan?.steps.filter(step => step.kind === 'focus').map(step => step.skill) ?? [], localDate(), quizById) : null;
  const repeated = recovery ? recovery.repeated : balancedScreen ? state.runs.some(row => row.kind === kind) ||
    (state.pilotOpened ?? []).some(id => id.startsWith('read-diagnostic-')) : mix ? mix.repeated : mockForm ? Boolean(previousMockExposure(state, mockForm)) : readingScreen ? (state.pilotOpened ?? []).some(id => id.startsWith('read-diagnostic-')) :
    hardMath ? Boolean(state.hardMathOpened) : Boolean(readingForm && state.readingModuleOpened?.includes(readingForm));
  const topic = kind === 'calc-mix' ? 'mixed' : skill;
  let items;
  const swapMethods = playbookComparison ? Math.random() < .5 : Boolean(comparisons && skill && state.attempts.filter(entry =>
    entry.strategy === 'desmos' && entry.ref.startsWith('calc-repair-')).length % 2);
  if (challenge) items = challenge.items;
  else if (short) items = shortPractice(dailyPractice, state, quizById, short).items;
  else if (comparisons) items = comparisons.flatMap((pair, index) =>
    (!playbookComparison && index % 2 ? [...pair].reverse() : pair).map(id => quizById[id]));
  else if (calculator) items = remainingCalculatorQuestions(topic);
  else if (kind === 'adaptive') items = plan?.items ?? [];
  else if (mockForm) items = mockBank(mockForm).reading1;
  else if (kind === 'reading') items = readingPractice;
  else if (hardMath) items = hardMathItems;
  else if (kind === 'reading-module') items = readingModules[readingForm] ?? [];
  else if (readingScreen) items = readingDiagnostic;
  else if (balancedScreen) {
    const math = selectItems(questions, 'diagnostic', state.attempts);
    const pick = (pool, keys) => keys.map(key => pool.find(item => item.skill === key)).filter(Boolean);
    const mathItems = pick(math, ['systems', 'nonlinearEq', 'percentages', 'triangles', 'linear', 'nonlinearFn']);
    const readingItems = pick(readingDiagnostic, ['central', 'words', 'boundaries', 'synthesis', 'connections', 'inferences']);
    items = [...readingItems, ...mathItems];
  }
  else if (progressForm) items = progressForm;
  else if (reasoning) items = reasoningItems.filter(item => item.skill === skill);
  else if (recovery) items = recovery.items;
  else if (guidedClinic || transfer) items = freshTeachingItems(state, skill, transfer)
    .filter(item => !proof || item.id.startsWith('read-proof-guided-')).slice(0, 3);
  else if (accuracy) items = accuracySet({ ...state, accuracyOrder }, accuracyForm, accuracySection, accuracyRound);
  else if (mixedFollowup) items = (skill === availableOfficialTransfer(localDate()) || pendingTransfer(state, localDate(), candidate =>
    candidate === skill && transferSet(state, coachItems, skill, quizById).length)) ? transferSet(state, coachItems, skill, quizById) : [];
  else if (kind === 'method-lab') items = nextMethodLab(state);
  else if (kind === 'warm-up') {
    const warm = dailyMix(dailyPractice.filter(item => item.level !== 'Hard'), state, [], localDate(), quizById);
    items = warm.repeated ? [] : warm.items.slice(0, 5);
  }
  else if (mixPlan) items = mixPlan.map(row => row.item);
  else if (kind === 'mastery-desmos') items = remainingCalculatorQuestions('mixed').slice(0, 3);
  else if (mix) items = mix.items;
  else if (kind === 'hard-skill') items = freshHardPractice(state, skill, quizById);
  else if (kind === 'coach-mix') items = selectCrossSection(coachItems, state.attempts,
    coachQueue(state, localDate()).focus, state.coachOpened, state.study?.minutes === 10 ? 6 : 8);
  else if (kind === 'coach-check') items = coachCheck(skill, coachQueue(state, localDate()).focus);
  else if (kind === 'pacing') items = pacingItems;
  else if (walkStage === 'retest') {
    const item = pickWalkRetest(walkRetests, state.attempts, skill, state.walkthrough.openedRetests);
    items = item ? [item] : [];
  } else if (kind === 'review' || kind === 'retest') items = skills[skill] ? reviewSet(skill, kind === 'retest') : [];
  else if (kind === 'lesson') items = lessonItems.filter(item => item.skill === skill && item.guided);
  else items = selectItems(questions, kind, state.attempts, skill);
  if (dailyStep?.kind === 'mixed') items = dailySelection(items, mixPlan);
  if (!items.length) {
    flash('Use the official question bank to find a fresh question for this review.');
    return;
  }
  result = undefined;
  resultsFilter = 'all';
  showAdaptive = false;
  if (mockForm && !state.mockOpened?.includes(mockExposure)) {
    try { write({ ...state, mockOpened: [...(state.mockOpened ?? []), mockExposure] }); }
    catch (error) { return flash(error.message); }
  }
  if (walkStage === 'retest') {
    write({ ...state, walkthrough: { ...state.walkthrough,
      openedRetests: [...state.walkthrough.openedRetests, items[0].id] } });
  }
  const seconds = challenge ? challenge.seconds : short ? (kind === 'short-check' ? short.minutes * 60 : 0) : coachCheckRun || transfer || mixedFollowup || accuracy || recovery || kind === 'method-lab' ? items.reduce((seconds, item) =>
    seconds + (skills[item.skill].section === 'Math' ? 95 : 72), 0) :
    kind === 'retest' ? items.length * (skills[skill].section === 'Math' ? 95 : 72) :
    kind === 'calc-mix' || comparisons ? items.length * 100 : plan?.mode === 'pacing' ? items.length * 120 : specs[kind].seconds;
  if (!repeated && (readingForm || hardMath)) {
    const opened = hardMath ? { hardMathOpened: true } : { readingModuleOpened: [...(state.readingModuleOpened ?? []), readingForm] };
    try { write({ ...state, ...opened }); }
    catch (error) { return flash(error.message); }
  }
  const openedProof = items.filter(item => item.id.startsWith('read-proof-retest-'));
  const exposed = (((readingScreen || balancedScreen) && !repeated) || guidedClinic || transfer ? items : openedProof).map(item => item.id);
  if (exposed.length) {
    try { write({ ...state, pilotOpened: [...(state.pilotOpened ?? []), ...exposed] }); }
    catch (error) { return flash(error.message); }
  }
  if (accuracy || recovery) {
    try {
      write({ ...state, ...(accuracyOrder ? { accuracyOrder } : {}), labOpened: [...(state.labOpened ?? []), ...items.map(item => item.id)] });
    } catch (error) { return flash(error.message); }
  }
  if (kind === 'method-lab') {
    try { write({ ...state, labOpened: [...(state.labOpened ?? []), ...items.map(item => item.id)] }); }
    catch (error) { return flash(error.message); }
  }
  if (mixedFollowup) {
    try {
      write({ ...state, labOpened: [...(state.labOpened ?? []), ...items.filter(item => item.skill === skill).map(item => item.id)],
        coachOpened: [...(state.coachOpened ?? []), ...items.filter(item => item.skill !== skill).map(item => item.id)] });
    } catch (error) { return flash(error.message); }
  }
  if (kind === 'retest' && !walkStage) {
    try { write({ ...state, retestOpened: [...(state.retestOpened ?? []), ...items.map(item => item.id)] }); }
    catch (error) { return flash(error.message); }
  }
  const progressRepeated = progressForm && progressForm.some(item =>
    state.coachOpened?.includes(item.id) || state.attempts.some(row => row.ref === item.id));
  if (challenge || (short && !short.rehearse) || coachCheckRun || playbookComparison || kind === 'warm-up' || (progressForm && !progressRepeated)) {
    try { write({ ...state, coachOpened: [...(state.coachOpened ?? []), ...items.map(item => item.id)] }); }
    catch (error) { return flash(error.message); }
  }
  const openedCalculator = items.filter(item => ['mixed', 'repair', 'repair-retest'].includes(item.topic)).map(item => item.id);
  if (openedCalculator.length) {
    try {
      write({ ...state, calculatorSeen: [...(state.calculatorSeen ?? []), ...openedCalculator] });
    } catch (error) {
      flash(error.message);
      return;
    }
  }
  const orderSequence = readingOrder ? readingSequence(items, readingOrder) : undefined;
  run = {
    id: uid(), kind, items: items.map(item => item.id), index: orderSequence?.[0] ?? 0, date: localDate(),
    ...(challenge ? { elite: { title: challenge.title, mode: challenge.mode, familiar: challenge.familiar, endurance: challenge.endurance },
      repeated: challenge.familiar.length === items.length } : {}),
    ...(orderSequence ? { readingOrder, orderSequence } : {}),
    endsAt: seconds ? Date.now() + seconds * 1000 : null, answers: {}, certainty: {},
    startSeconds: seconds,
    firstAttempts: {}, feedback: {}, flagsAt: {}, flagged: {}, firstPass: {}, elapsed: {},
    ...(coach || recovery || accuracy?.form === 'flagged' ? { coach: true } : {}),
    ...(accuracy || recovery ? { accuracy: accuracy ?? { form: 'recovery', section: skill } } : {}),
    ...(kind === 'retest' || mixedFollowup ? { targetSkill: skill } : {}),
    ...(readingForm ? { readingForm, repeated } : hardMath || readingScreen || balancedScreen || recovery || mix ? { repeated } : {}),
    ...(progressForm ? { repeated: progressRepeated } : {}),
    ...(mixPlan ? { masteryRoles: Object.fromEntries(mixPlan.filter(row => items.includes(row.item)).map(row => [row.item.id, row.role])) } : {}),
    ...(dailyStep ? { dailyStep: dailyStepKey(dailyStep) } : {}),
    ...(short ? { repeated: short.rehearse === true, ...(kind === 'short-check' && short.section === 'Math' ? { strategies: {} } : {}) } : {}),
    ...(guidedClinic ? { work: {}, ...(proof === true ? { proof } : {}), ...(Object.hasOwn(causes, focusCause) ? { focusCause } : {}) } : {}),
    ...(kind === 'mock' ? { stage: 0, routes: {}, mockForm, mockRevision, repeated } : {}),
    ...(walkStage ? { walkStage } : {}),
    ...(calculator ? { calculatorTopic: topic, strategies: {} } : {}),
    ...(comparisons ? { strategies: Object.fromEntries(comparisons.flatMap(([first, second], index) => {
      const desmosFirst = swapMethods !== Boolean(playbookComparison && index % 2);
      return [[first, desmosFirst ? 'desmos' : 'algebra'], [second, desmosFirst ? 'algebra' : 'desmos']];
    })) } : {}),
    ...(plan ? { adaptive: { skill: plan.skill, mode: plan.mode }, work: {}, strategies: {} } : {}),
  };
  storeRun();
  navigate('practice');
}

function updateStudyClock() {
  if (!run) return;
  const now = Date.now();
  const visibleQuestion = page() === 'practice' && !document.hidden && run.items.length > 0;
  if (visibleQuestion && run.studySince === undefined && (!run.endsAt || now < run.endsAt)) {
    run.studySince = now;
    storeRun();
  } else if (!visibleQuestion && pauseStudy(run, now)) {
    storeRun();
  }
}

function beginVisit() {
  if (run?.endsAt && run.items[run.index] && run.visitAt === undefined && Date.now() < run.endsAt) {
    run.visitAt = Date.now();
    storeRun();
  }
}

function jump(index) {
  if (index < 0 || index >= run.items.length || index === run.index) return;
  leavePaceQuestion(run, Date.now());
  run.index = index;
  storeRun();
  render();
  root.querySelector('#prompt')?.setAttribute('tabindex', '-1');
  root.querySelector('#prompt')?.focus({ preventScroll: true });
}

function check() {
  if (!run || runIsTimed(run)) return;
  const item = quizById[run.items[run.index]];
  const answer = run.answers[item.id]?.trim();
  if (!answer) return flash('Enter your answer before checking.');
  if (!run.firstAttempts[item.id]) {
    if (item.reasoningStage === 0 && !run.evidence?.[item.id]) return flash('Choose a supporting phrase before checking.');
    if ((run.adaptive?.mode === 'setup' || (run.kind === 'clinic' && item.reasoningStage !== 2)) &&
        !run.work[item.id]?.trim()) return flash('Write your reasoning before checking.');
    if (!run.certainty[item.id]) return flash('Choose your confidence before checking.');
    run.firstAttempts[item.id] = { answer, confidence: run.certainty[item.id] };
    if (run.walkStage === 'retest') {
      storeRun();
      finish();
      return;
    }
    if (run.kind === 'clinic' || grade(item, answer)) run.feedback[item.id] = 'solution';
    else if (usesLessonHints(run, item)) {
      run.feedback[item.id] = 'retry';
      delete run.answers[item.id];
    } else run.feedback[item.id] = 'hint';
  } else if (run.walkStage === 'retest') {
    finish();
    return;
  } else {
    run.feedback[item.id] = 'solution';
  }
  storeRun();
  render();
  root.querySelector('.test-question .feedback')?.focus();
}

function advanceMock(at) {
  leavePaceQuestion(run, at);
  const stage = mockStages[run.stage];
  if (stage.key === 'reading1') run.routes.reading = routeModule(stage.key, run.answers, run.mockForm, run.mockRevision ?? 1);
  if (stage.key === 'math1') run.routes.math = routeModule(stage.key, run.answers, run.mockForm, run.mockRevision ?? 1);
  if (run.stage === mockStages.length - 1) {
    finish();
    return;
  }
  pauseStudy(run, at);
  run.stage++;
  run.index = 0;
  const form = mockFormKey(run.stage, run.routes);
  run.items = form === 'break' ? [] : mockBank(run.mockForm, run.mockRevision ?? 1)[form].map(item => item.id);
  run.startSeconds = mockStages[run.stage].minutes * 60;
  run.endsAt = at + run.startSeconds * 1000;
  if (run.tools) {
    run.tools.drawer = undefined;
    run.tools.calculator = false;
    run.tools.filter = 'all';
    run.tools.alerted = false;
  }
  storeRun();
  if (page() === 'practice') {
    render();
    root.querySelector('h1')?.setAttribute('tabindex', '-1');
    root.querySelector('h1')?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

function processClock() {
  if (draftMoved) return;
  const now = Date.now();
  while (run?.endsAt && run.endsAt <= now) {
    if (run.kind === 'mock') advanceMock(run.endsAt);
    else finish();
  }
  const timer = document.querySelector('#timer');
  if (timer && run?.endsAt) timer.textContent = timerText();
  const toggle = root.querySelector('[data-action=test-timer]');
  if (toggle && run?.endsAt) {
    const { hidden, finalFive } = timerStatus(run, now);
    timer.hidden = hidden;
    toggle.hidden = finalFive;
    if (finalFive && run.startSeconds > 300 && !run.tools?.alerted) {
      (run.tools ??= {}).alerted = true;
      storeRun();
      flash('Five minutes or less remain in this session.');
    }
  }
  const cue = document.querySelector('#review-cue');
  if (cue && run?.endsAt) {
    const text = reviewCue();
    if (cue.textContent !== text) cue.textContent = text;
  }
}

function finish() {
  if (draftMoved) return;
  const completed = run;
  if (!completed) return;
  leavePaceQuestion(completed, Date.now());
  const timed = runIsTimed(completed);
  const mocks = completed.kind === 'mock' ? mockSections(completed.routes, completed.mockForm, completed.mockRevision ?? 1) : [];
  const sequenceAt = Date.now();
  const pool = mocks.length ? mocks.flatMap(module =>
    module.items.map(item => ({ id: item.id, trial: isTrial(module.key, item.id, completed.mockForm, completed.mockRevision ?? 1), key: module.key }))) :
    completed.items.map(id => ({ id, trial: false, key: 'session' }));
  const reviews = new Map(getReviews(state.attempts.filter(row => row.date <= completed.date), state.retestDates)
    .filter(row => row.due <= completed.date).map(row => [row.skill, row]));
  const seen = new Set(state.attempts.map(row => row.ref.trim().toLowerCase()));
  const independentFamilies = new Set(unseenQuestionFamilies(pool.map(row => quizById[row.id]), seen, quizById).map(item => item.id));
  const items = pool.map(({ id, trial, key }, index) => {
    const item = quizById[id];
    const first = completed.firstAttempts[id];
    const answer = timed ? (completed.answers[id] ?? '').trim() : first?.answer ?? '';
    const certainty = first?.confidence ?? completed.certainty[id] ?? 'unknown';
    const outcome = !answer ? 'skipped' : !grade(item, answer) ? 'miss' : certainty === 'low' ? 'guess' : 'correct';
    const pace = timed ? replayForItem(completed, item, key, Boolean(completed.accuracy && completed.accuracy.form !== 'recovery')) : undefined;
    const attempt = {
      question: id, answer, id: completed.id + '-' + id, date: completed.date, ref: id,
      skill: item.skill, level: item.level, confidence: certainty, outcome, timed, fresh: !completed.repeated && !completed.elite?.familiar.includes(id),
      slow: Boolean(completed.flagged[id]), cause: '', cue: '', step: '',
      ...(completed.kind === 'short-study' || completed.kind === 'warm-up' || completed.kind === 'method-lab' || completed.kind === 'lesson' || completed.kind === 'clinic' || completed.kind === 'calc-lesson' || (completed.adaptive?.mode === 'concept' && item.skill === completed.adaptive.skill) ||
        (completed.walkStage === 'repair' && item.skill === state.walkthrough?.skill) ? { guided: true } : {}),
      ...(completed.hintCounts?.[id] ? { hintsUsed: completed.hintCounts[id] } : {}),
      ...(completed.work?.[id]?.trim() ? { work: completed.work[id] } : {}),
      ...(completed.strategies?.[id] ? { strategy: completed.strategies[id] } : {}),
      ...(timed && completed.elapsed?.[id] !== undefined ? { seconds: Math.floor(completed.elapsed[id] / 1000) } : {}),
      ...(pace ? { pace } : {}),
      ...(completed.kind === 'mixed-transfer' && item.skill === completed.targetSkill ? { transferCheck: true } : {}),
      response: answer,
      initialResponse: timed ? (completed.firstPass[id] ?? '').trim() : (first?.answer ?? '').trim(),
      ...(mocks.length ? { trial } : {}),
      sequenceAt: sequenceAt + index,
    };
    const masteryRole = completed.masteryRoles?.[id];
    if (item.checkEvidence && (masteryRole === 'retest' || completed.kind === 'retest') && independentFamilies.has(id)) {
      attempt.focusedCheck = true;
    }
    const dueReview = masteryRole === 'retest' || completed.kind === 'retest' && item.skill === completed.targetSkill ?
      reviews.get(item.skill) : undefined;
    if (dueReview && independentFamilies.has(id)) {
      attempt.reviewTarget = true;
      if (passedRetest(attempt) && (!attempt.initialResponse || grade(item, attempt.initialResponse))) {
        attempt.reviewPass = dueReview.stage;
      }
    }
    if (state.masteryEnabled && (masteryRole || completed.kind === 'retest' && dueReview)) {
      const quality = classifyAttempt(attempt);
      if (attempt.reviewPass && quality?.kind === 'clean') {
        attempt.masteryRetest = true;
      } else if (quality) {
        const days = { fragile: 1, miss: 3, high_miss: 2 }[quality.kind];
        if (days) attempt.masteryReviewDays = days;
        else if (item.level === 'Hard' && currentMastery()[item.skill]?.tier !== 'verified_hard') attempt.masteryReviewDays = 3;
      }
    }
    return attempt;
  });
  const scored = items.filter(item => !item.trial);
  const accuracyMetrics = completed.accuracy ? summarizeReplay(items) : undefined;
  const summary = {
    id: completed.id, date: completed.date, title: completed.elite?.title ?? specs[completed.kind].title +
      (completed.readingForm === 'hard' ? ' · Harder Module 2' : completed.readingForm || completed.mockForm ? ' · Form ' + (completed.readingForm ?? completed.mockForm).toUpperCase() : ''), kind: completed.kind, total: scored.length,
    ...(completed.elite?.endurance ? { endurance: completed.elite.endurance } : {}),
    ...(completed.elite ? { repeated: completed.elite.familiar.length > 0 } : {}),
    ...(completed.readingForm ? { readingForm: completed.readingForm, repeated: completed.repeated } :
      ['hard-math', 'reading-diagnostic'].includes(completed.kind) ? { repeated: completed.repeated } : {}),
    studySeconds: studySeconds(completed, Date.now()),
    ...(completed.dailyStep ? { dailyStep: completed.dailyStep } : {}),
    ...(completed.readingOrder && !completed.repeated ? {
      readingOrder: completed.readingOrder, orderBlank: scored.filter(item => item.outcome === 'skipped').length,
    } : {}),
    ...(['daily-mix', 'balanced-diagnostic', 'recovery-sprint', 'progress-baseline', 'progress-followup'].includes(completed.kind) ? { repeated: completed.repeated } : {}),
    correct: scored.filter(entry => entry.outcome === 'correct' || entry.outcome === 'guess').length,
    flagged: scored.filter(entry => completed.flagged[entry.question]).length,
    flaggedCorrect: scored.filter(entry => completed.flagged[entry.question] &&
      grade(quizById[entry.question], entry.answer)).length,
    recovered: scored.filter(entry => {
      const item = quizById[entry.question];
      return completed.flagged[entry.question] && grade(item, entry.answer) &&
        !grade(item, completed.flagsAt[entry.question] ?? completed.firstPass[entry.question]);
    }).length,
    ...(accuracyMetrics ? { accuracy: {
      ...completed.accuracy, blank: accuracyMetrics.blank, recovered: accuracyMetrics.recovered,
      reversed: accuracyMetrics.reversed, reviewed: Boolean(completed.passes?.session),
    } } : {}),
    ...(mocks.length ? { mock: { ...completed.routes }, mockForm: completed.mockForm ?? 'a', mockRevision: completed.mockRevision, repeated: Boolean(completed.repeated) } : {}),
    ...(completed.adaptive ? { adaptive: completed.adaptive } : {}),
    ...(completed.walkStage ? { walkStage: completed.walkStage } : {}),
    ...(completed.calculatorTopic ? { calculatorTopic: completed.calculatorTopic } : {}),
    ...(['short-check', 'short-study'].includes(completed.kind) ? { repeated: completed.repeated } : {}),
    ...(completed.passes ? { reviewLeft: Object.fromEntries(Object.entries(completed.passes).map(
      ([key, pass]) => [key, pass.secondsLeft])) } : {}),
  };
  try {
    const alreadySaved = state.runs.some(entry => entry.id === completed.id);
    if (!alreadySaved) {
      const walkthrough = advanceWalkthrough(state, completed.walkStage, completed.id, items, localDate(), supportedWalkSkills);
      const prior = completed.kind === 'calc-compare' ? markMethodPractice(state.attempts,
        items.map(entry => ({ ...entry, topic: quizById[entry.ref].topic, pair: quizById[entry.ref].pair })),
        completed.date) : completed.proof ? markProofPractice(state.attempts, items, completed.date) : state.attempts;
      write({ ...state, attempts: [...prior, ...items], runs: [...state.runs, summary], ...(walkthrough ? { walkthrough } : {}) });
    }
  } catch (error) {
    completed.endsAt = null;
    storeRun();
    flash(error.message);
    return;
  }
  result = { kind: completed.kind, items, summary, dailyResume: completed.dailyResume };
  if (timed && !completed.walkStage && !completed.repeated) result.blind = blindSample(items);
  run = undefined;
  storeRun();
  if (page() === 'practice' || page() === 'start') render();
  else flash('Practice complete. Open Practice to review your results.');
}

document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  root.focus();
});
window.addEventListener('hashchange', () => {
  if (run && page() !== 'practice') {
    endVisit(run, Date.now());
    storeRun();
  }
  render();
  window.scrollTo(0, 0);
});
document.addEventListener('visibilitychange', updateStudyClock);
window.addEventListener('pageshow', updateStudyClock);
window.addEventListener('pagehide', () => {
  if (pauseStudy(run, Date.now())) storeRun();
});
setInterval(processClock, 250);

document.addEventListener('selectionchange', () => {
  const selection = window.getSelection();
  if (!run || page() !== 'practice' || !selection?.rangeCount || selection.isCollapsed) return;
  const range = selection.getRangeAt(0);
  const startPart = range.startContainer.parentElement?.closest('[data-mark-part]');
  const endPart = range.endContainer.parentElement?.closest('[data-mark-part]');
  const parts = [...root.querySelectorAll('[data-mark-part]')];
  const startIndex = parts.indexOf(startPart);
  const endIndex = parts.indexOf(endPart);
  if (startIndex < 0 || endIndex < 0) {
    pendingHighlight = undefined;
    return;
  }
  const offset = (part, node, position) => {
    const prefix = document.createRange();
    prefix.selectNodeContents(part);
    prefix.setEnd(node, position);
    return prefix.toString().length;
  };
  const selected = parts.slice(startIndex, endIndex + 1).map(part => ({
    key: part.dataset.markPart,
    range: [part === startPart ? offset(part, range.startContainer, range.startOffset) : 0,
      part === endPart ? offset(part, range.endContainer, range.endOffset) : part.textContent.length],
  })).filter(entry => entry.range[0] < entry.range[1]);
  pendingHighlight = { id: run.items[run.index], selected };
});

const testActions = new Set([
  'test-calculator', 'tool-drawer', 'test-highlight', 'clear-marks',
  'test-reader', 'test-zoom', 'test-filter', 'test-timer', 'test-exclude',
]);

function useTestTool(type, id, index) {
  if (!run || page() !== 'practice' || !run.items.length) return;
  if (run.endsAt && run.endsAt <= Date.now()) return processClock();
  const item = quizById[run.items[run.index]];
  const tools = run.tools ??= {};
  switch (type) {
    case 'test-calculator':
      if (!isMathQuestion()) return;
      tools.calculator = !tools.calculator;
      storeRun();
      syncCalculator();
      if (tools.calculator) calculatorDock.focus();
      else root.querySelector('[data-action=test-calculator]')?.focus();
      return;
    case 'tool-drawer':
      if (id === 'reference' && !isMathQuestion()) return;
      tools.drawer = tools.drawer === id ? '' : id;
      break;
    case 'test-highlight': {
      if (pendingHighlight?.id !== item.id || !pendingHighlight.selected.length) {
        flash('Select text in the passage or question, then choose Highlight selection.');
        return;
      }
      const notes = testQuestion(run, item.id);
      const marks = notes.marks ??= {};
      for (const { key, range } of pendingHighlight.selected) marks[key] = addHighlight(marks[key] ?? [], range);
      break;
    }
    case 'clear-marks':
      delete testQuestion(run, item.id).marks;
      break;
    case 'test-reader':
      tools.reader = !tools.reader;
      break;
    case 'test-zoom':
      tools.textSize = Math.max(90, Math.min(140, (tools.textSize ?? 100) + (id === 'larger' ? 10 : -10)));
      break;
    case 'test-filter':
      tools.filter = id;
      break;
    case 'test-timer':
      if (!run.endsAt || timerStatus(run, Date.now()).finalFive) return;
      tools.hideTimer = !tools.hideTimer;
      break;
    case 'test-exclude':
      if (!item.choices?.[index] || run.feedback[item.id] === 'solution') return;
      toggleChoice(run, item.id, index);
      break;
  }
  storeRun();
  render();
  const selector = '[data-action="' + type + '"]' + (id ? '[data-id="' + id + '"]' : '') +
    (type === 'test-exclude' ? '[data-index="' + index + '"]' : '');
  root.querySelector(selector)?.focus({ preventScroll: true });
}

document.addEventListener('keydown', event => {
  if (!run || page() !== 'practice' || !run.items.length || event.repeat) return;
  if (event.key === 'Escape') {
    if (run.tools?.calculator) useTestTool('test-calculator');
    else if (run.tools?.drawer) useTestTool('tool-drawer', run.tools.drawer);
    else return;
    event.preventDefault();
    return;
  }
  if (event.target.closest?.('#calculator-dock')) return;
  const mac = /Mac|iPad/i.test(navigator.platform);
  const tools = (mac ? event.metaKey : event.ctrlKey) && event.altKey && !event.shiftKey;
  const navigation = mac ? event.metaKey && event.ctrlKey : tools;
  const key = /^(Key[A-Z]|Digit[1-4])$/.test(event.code) ? event.code.slice(-1).toLowerCase() : event.key.toLowerCase();
  let execute;
  if (tools && key === 'c' && isMathQuestion()) execute = () => useTestTool('test-calculator');
  if (tools && key === 'r' && isMathQuestion()) execute = () => useTestTool('tool-drawer', 'reference');
  if (tools && key === 't' && run.endsAt) execute = () => useTestTool('test-timer');
  if (tools && /^[1-4]$/.test(key)) execute = () => useTestTool('test-exclude', undefined, Number(key) - 1);
  if (navigation && key === 'g') execute = () => root.querySelector('#test-navigator button')?.focus();
  if (navigation && key === 'x') execute = () => root.querySelector('[data-action=next]:enabled')?.click();
  if (navigation && key === 'b') execute = () => root.querySelector('[data-action=previous]:enabled')?.click();
  if ((mac ? event.metaKey && event.shiftKey : tools) && key === 'v') {
    execute = () => root.querySelector('[data-action=flag]')?.click();
  }
  if (!execute) return;
  event.preventDefault();
  execute();
});

root.addEventListener('input', event => {
  const field = event.target;
  const { name, value, id } = field;
  if (id === 'graph-parameter') return updateGraph();
  if (!run || page() !== 'practice' || draftMoved) return;
  if (run.endsAt && run.endsAt <= Date.now()) return processClock();
  const item = run.items[run.index];
  if (!item) return;
  if (name === 'answer') {
    run.answers[item] = field.type === 'text' && runIsTimed(run) ? limitAnswerEntry(value) : value;
    if (value !== run.answers[item]) field.value = run.answers[item];
    const navigator = root.querySelector('#test-navigator');
    if (navigator) navigator.innerHTML = questionNavigator();
  }
  else if (name === 'test-note') testQuestion(run, item).note = value;
  else if (name === 'reader-position') {
    (run.tools ??= {}).readerPosition = Number(value);
    root.querySelector('.test-copy').style.setProperty('--reader-position', value + '%');
  }
  else if (name === 'certainty') run.certainty[item] = value;
  else if (name === 'reasoning-evidence') (run.evidence ??= {})[item] = value;
  else if (name === 'adaptive-work' && run.work) run.work[item] = value;
  else if (name === 'adaptive-strategy' && run.strategies) run.strategies[item] = value;
  else return;
  storeRun();
});

root.addEventListener('change', async event => {
  if (event.target.form?.id === 'elite-settings') {
    const data = new FormData(event.target.form);
    eliteSettings = {section: data.get('section'), tier: Number(data.get('tier'))};
    render();
    root.querySelector('#elite-settings select[name="' + event.target.name + '"]')?.focus({preventScroll:true});
    return;
  }
  const step = event.target.dataset.pilot;
  if (Object.hasOwn(pilotSteps, step)) {
    const next = event.target.checked ? [...new Set([...pilotChecks, step])] : pilotChecks.filter(id => id !== step);
    try {
      localStorage.setItem(pilotKey, JSON.stringify(next));
      pilotChecks = next;
      root.querySelector('[aria-live="polite"]').textContent =
        next.length + ' of ' + Object.keys(pilotSteps).length + ' steps checked on this browser.';
    } catch {
      event.target.checked = pilotChecks.includes(step);
      flash('The checklist could not be saved on this browser.');
    }
    return;
  }
  const field = event.target;
  if (field.dataset.calendarCheck) {
    const target = satTarget(state);
    if (!calendarTasks(target).some(task => task.id === field.dataset.calendarCheck)) return;
    const key = target + '/' + field.dataset.calendarCheck;
    try {
      write({ ...state, calendarChecks: { ...state.calendarChecks, [key]: { checked: field.checked, at: Date.now() } } });
    } catch (error) {
      field.checked = !field.checked;
      flash(error.message);
    }
    return;
  }
  if (field.name === 'coverage-purpose' && Object.hasOwn(coverageGroups, field.value)) {
    coveragePurpose = field.value;
    render();
    root.querySelector('[name=coverage-purpose]')?.focus();
    return;
  }
  if (field.name === 'debrief-mode' && field.form?.id === 'bluebook-debrief') {
    const limit = field.value === 'full' ? 12 : 3;
    field.form.querySelector('[data-action=add-debrief-question]').disabled =
      field.form.querySelector('#debrief-questions').children.length >= limit;
  }
  if (field.name === 'module' && field.form?.id === 'bluebook-debrief') {
    const question = field.closest('.debrief-question');
    const inMath = field.value.startsWith('math-');
    const section = inMath ? 'Math' : 'Reading and Writing';
    const skill = question.querySelector('[name=skill]');
    for (const option of skill.options) {
      option.hidden = Boolean(field.value && option.value && skills[option.value].section !== section);
      option.disabled = option.hidden;
    }
    for (const group of skill.querySelectorAll('optgroup')) group.hidden = [...group.children].every(option => option.hidden);
    if (skill.selectedOptions[0]?.disabled) skill.value = '';
    question.querySelector('[name=question]').max = inMath ? 22 : 27;
  }
  if (field.name === 'cause' && field.form?.id === 'repair-plan') {
    root.querySelector('#repair-suggestion').textContent = repairCues[field.value] ?? '';
  }
  if (field.name === 'check-issue' && result) {
    const entry = result.items.find(row => row.id === field.dataset.entry);
    if (!entry) return;
    const reason = Object.hasOwn(checkIssues, field.value) ? field.value : undefined;
    try {
      write({ ...state, attempts: state.attempts.map(row => row.id === entry.id ? { ...row, checkIssue: reason } : row) });
      entry.checkIssue = reason;
      const panel = root.querySelector('[data-habits]');
      if (panel) panel.innerHTML = checkingPanel(state.attempts);
      flash('Accuracy note saved.');
    } catch (error) { flash(error.message); }
    return;
  }
  if (field.name === 'pace-note' && result) {
    const entry = result.items.find(item => item.id === field.dataset.entry);
    if (!entry) return;
    const section = skills[entry.skill].section === 'Math' ? 'math' : 'reading';
    const note = paceCauseKeys[section].includes(field.value) ? field.value : '';
    try {
      write({ ...state, attempts: state.attempts.map(attempt => attempt.id === entry.id ? { ...attempt, paceNote: note } : attempt) });
      entry.paceNote = note;
      const cue = field.closest('.pace-item').querySelector('.pace-cue');
      cue.textContent = note ? paceCauses[note].cue : '';
      cue.hidden = !note;
    } catch (error) {
      field.value = entry.paceNote || '';
      flash(error.message);
    }
    return;
  }
  if (field.name === 'adaptive-focus') {
    adaptiveFocus = Object.hasOwn(adaptiveTopics, field.value) ? field.value : undefined;
    render();
    root.querySelector('[name=adaptive-focus]')?.focus();
  }
  if (field.form?.id === 'short-set-form') {
    const data = new FormData(field.form);
    const section = data.get('section');
    const focus = field.name === 'section' ? [Object.keys(skills).find(key => skills[key].section === section)] :
      [...new Set([data.get('primary'), data.get('secondary')].filter(Boolean))];
    shortSettings = { section, focus, minutes: Number(data.get('minutes')), mode: data.get('mode') };
    render();
    root.querySelector('#short-set-form [name=' + field.name + ']')?.focus();
    return;
  }
  if (field.name === 'source') {
    root.querySelectorAll('[data-bluebook]').forEach(element => { element.hidden = field.value !== 'bluebook'; });
  }
  if (field.id !== 'backup' || !field.files[0]) return;
  try {
    const file = field.files[0];
    if (file.size > 12_000_000) throw new Error('Choose a backup smaller than 12 MB.');
    const data = validateState(JSON.parse(await file.text()));
    const confirmation = familyAccount ? 'Add these backup records to this student account?' : 'Replace practice records and scores on this device with this backup?';
    if (!window.confirm(confirmation)) return;
    write(familyAccount ? mergeBackups(state, data, 'device') : data);
    lastDebrief = undefined;
    run = undefined;
    result = undefined;
    storeRun();
    render();
    flash('Backup restored.');
  } catch (error) {
    flash(error instanceof SyntaxError ? 'Choose a valid JSON backup.' : error.message);
  } finally {
    field.value = '';
  }
});

function handleWalkAction(type) {
  const phase = walkthroughPhase(state, localDate());
  const skill = state.walkthrough?.skill;
  try {
    if (type === 'walk-begin' && phase === 'intro') {
      write({ ...state, walkthrough: firstSession(localDate()) });
      render();
    } else if (type === 'walk-skip' && phase === 'baseline') {
      write({ ...state, walkthrough: { ...state.walkthrough, skipBaseline: true } });
      render();
    } else if (type === 'walk-diagnostic' && phase === 'diagnostic') {
      start('balanced-diagnostic', undefined, 'diagnostic');
    } else if (type === 'walk-repair' && phase === 'repair') {
      start(walkRepair().kind, skill, 'repair');
    } else if (type === 'walk-retest' && phase === 'retest') {
      start('review', skill, 'retest');
    }
  } catch (error) { flash(error.message); }
}

const flagProblem = document.querySelector('#flag-problem');
const feedbackCategory = feedbackForm.elements.category;
const feedbackNote = feedbackForm.elements.note;
const feedbackError = feedbackForm.querySelector('.form-error');
const shareProblemReports = familyAccount?.canShareProblemReports === true;
feedbackCategory.innerHTML = '<option value="">Choose an issue</option>' + options(feedbackCategories);

function openProblemReport(question, context) {
  const screen = page();
  const activeQuestion = screen === 'practice' ? run?.items[run.index] : undefined;
  const item = question ?? activeQuestion;
  const hasQuestion = Object.hasOwn(quizById, item);
  const location = context || (activeQuestion && specs[run.kind]?.title) || root.querySelector('h1')?.textContent || screen;
  feedbackForm.reset();
  feedbackError.hidden = true;
  feedbackDialog.dataset.id = hasQuestion ? item : 'page:' + screen;
  feedbackDialog.dataset.context = location;
  feedbackDialog.querySelector('#feedback-context').textContent = location + (hasQuestion ? ' · ' + item : '');
  feedbackDialog.querySelector('#feedback-delivery').textContent = shareProblemReports ?
    'Your parent can read this report after your progress syncs.' : 'Saved reports can be exported from Progress.';
  feedbackCategory.closest('label').hidden = !hasQuestion;
  feedbackCategory.required = hasQuestion;
  feedbackCategory.value = hasQuestion ? '' : 'app';
  feedbackNote.required = !hasQuestion;
  feedbackForm.querySelector('#feedback-note-label').textContent = hasQuestion ? 'Details (optional)' : 'What went wrong?';
  feedbackForm.querySelector('button[type="submit"]').textContent = shareProblemReports ? 'Send report' : 'Save report';
  feedbackDialog.showModal();
  (hasQuestion ? feedbackCategory : feedbackNote).focus();
}

flagProblem.hidden = false;
flagProblem.addEventListener('click', () => openProblemReport());
document.querySelector('#cancel-feedback').addEventListener('click', () => feedbackDialog.close());
feedbackForm.addEventListener('submit', event => {
  event.preventDefault();
  const { id: question, context } = feedbackDialog.dataset;
  const category = feedbackCategory.value;
  const note = feedbackNote.value.trim();
  if (!question || !Object.hasOwn(feedbackCategories, category)) return;
  try {
    if (question.startsWith('page:') && !note) throw new Error('Describe what went wrong.');
    const report = { id: uid(), date: localDate(), question, category, context, note,
      ...(shareProblemReports ? { shareWithParent: true } : {}) };
    write({ ...state, questionFeedback: [...(state.questionFeedback ?? []), report] });
    feedbackDialog.close();
    flash(shareProblemReports ? 'Report saved. It will reach your parent dashboard after sync.' : 'Report saved in Progress.');
  } catch (error) {
    feedbackError.textContent = error.message;
    feedbackError.hidden = false;
  }
});

function downloadJson(data, name) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name + '-' + localDate() + '.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

root.addEventListener('click', event => {
  const reviewLink = event.target.closest('[data-review]');
  if (reviewLink) {
    event.preventDefault();
    editing = undefined;
    prefillSkill = reviewLink.dataset.review;
    navigate('log');
    return;
  }
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const { action: type, id, skill, index } = button.dataset;
  if (draftMoved && run && page() === 'practice') return flash('Reload this tab to use the latest saved timed practice.');
  if (type === 'visual-next' || type === 'visual-back') return advanceVisual(button);
  if (type === 'start-endurance') {
    const plan = endurancePlan(eliteBank, state, id);
    if (!plan || plan.items.length !== plan.count) return flash('Choose another section for fresh questions.');
    return start('elite', undefined, undefined, false, '', false, undefined, undefined, null, plan);
  }
  if (type.startsWith('arc-')) {
    try { return readingCoach.click(button); }
    catch (error) { return flash(error.message); }
  }
  if (type === 'end-blind' && result?.blind?.length) {
    result.blind = [];
    render();
    return window.scrollTo(0,0);
  }
  if (type === 'next-card' || (type === 'open-card' && Object.hasOwn(conceptCards,skill))) {
    selectedCard = type === 'open-card' ? skill : undefined;
    navigate('cards');
    return window.scrollTo(0,0);
  }
  if (['rate-again','rate-recalled'].includes(type) && Object.hasOwn(conceptCards,skill)) {
    const date = localDate();
    const reviews = state.cardReviews ?? [];
    if (reviews.some(row => row.skill === skill && row.date === date)) return render();
    try {
      write({ ...state, cardReviews: [...reviews, { skill, date, correct: type === 'rate-recalled' }] });
      selectedCard = undefined;
      render();
      root.querySelector('#current-card')?.focus();
      flash('Next review · ' + dateLabel(cardSchedule(state,date).find(row => row.skill === skill).due));
    } catch (error) { flash(error.message); }
    return;
  }
  if (type === 'daily-minutes' && sessionMinutes.includes(Number(id))) {
    try {
      write({ ...state, study: { ...(state.study ?? studyDefaults), minutes: Number(id) } });
      render();
      root.querySelector(`[data-action=daily-minutes][data-id="${id}"]`)?.focus();
    } catch (error) { flash(error.message); }
    return;
  }
  if (type === 'practice-mistake-pattern' && Object.hasOwn(mistakePatterns, id)) {
    return openDiagnosis(mistakePatterns[id].skill, false, id);
  }
  if (type === 'daily-start') return startDailySession();
  if (type === 'print-playbook') return window.print();
  if (type === 'start-focused' || type === 'resume-focused') {
    if (run) {
      flash('Resume or end the active practice first.');
      return navigate('practice');
    }
    const followUp = id === 'contrast-followup';
    const session = type === 'resume-focused' ? lessonDrafts.get(skill) :
      startFocusedLesson(skill, followUp ? 'contrast' : id, state.attempts);
    if (!session) return;
    focusedSession = followUp ? { ...session, followUp: true } : session;
    saveLessonDraft(focusedSession);
    activeLesson = skill;
    activeGraph = undefined;
    navigate('learn');
    root.querySelector('#focused-prompt')?.focus();
    window.scrollTo(0, 0);
    return;
  }
  if (type === 'close-focused' || type === 'finish-focused') {
    if (type === 'finish-focused' && focusedSession) saveLessonDraft(null, focusedSession.skill);
    focusedSession = undefined;
    return navigate(type === 'close-focused' ? 'learn' : 'today');
  }
  if (focusedSession && (type === 'focused-next' || type === 'focused-apply')) {
    const next = type === 'focused-apply' && focusedSession.phase === 'contrast' && !focusedQuestion(focusedSession) ?
      { ...focusedSession, phase: 'application' } : nextFocusedQuestion(focusedSession);
    if (!next) return;
    focusedSession = next;
    saveLessonDraft(next);
    render();
    root.querySelector('#focused-prompt')?.focus();
    return;
  }
  if (type === 'start-vocabulary') return startVocabulary();
  if (type === 'vocab-next') {
    vocabFeedback = undefined;
    if (vocabSession) vocabSession.opened = Date.now();
    return render();
  }
  if (type === 'refresh-family-report') return loadParentReport();
  if (type === 'ask-tutor-hint' || type === 'ask-tutor-solution') return askTutor(id, type === 'ask-tutor-hint' ? 'hint' : 'solution');
  if (type === 'open-checkpoint-debrief') {
    debriefCheckpoint = id;
    return navigate('debrief');
  }
  if (type === 'jump-official-batch') {
    event.preventDefault();
    return document.getElementById('batch-' + id)?.querySelector('textarea')?.focus();
  }
  if (type === 'method-lab') return start('method-lab');
  if (type === 'reading-order') {
    const trial = nextReadingTrial(state, Math.random() < .5 ? 'linear' : 'grammar');
    if (trial) start('reading-module', trial.form, undefined, false, '', false, undefined, trial.order);
    return;
  }
  if (type === 'rest-today') {
    const today = localDate();
    try { write(setRestDay(state, today, !state.restDays?.[today]?.resting, Date.now())); render(); }
    catch (error) { flash(error.message); }
    return;
  }
  if (type === 'official-transfer' && skill === availableOfficialTransfer(localDate())) return start('mixed-transfer', skill);
  if (type === 'copy-desmos-line') {
    if (!navigator.clipboard) return flash('Select the calculator entry to copy it.');
    navigator.clipboard.writeText(id).then(() => flash('Calculator entry copied.'),
      () => flash('Select the calculator entry to copy it.'));
    return;
  }
  if (type === 'desmos-apply' && skills[skill]?.section === 'Math') {
    return start('short-check', undefined, undefined, false, '', false, undefined, undefined,
      { section: 'Math', focus: [skill], minutes: 10, mode: 'short-check', methodPractice: true });
  }
  if (type === 'focus-short-set' && Object.hasOwn(skills, skill)) {
    shortSettings = { ...shortSettings, section: skills[skill].section, focus: [skill], mode: 'short-check' };
    if (!run) result = undefined;
    navigate('practice');
    return;
  }
  if (type === 'short-rehearse') return start(shortSettings.mode, undefined, undefined, false, '', false,
    undefined, undefined, { ...shortSettings, rehearse: true });
  if (type === 'start-hard-batch') {
    const today = localDate();
    const prior = state.officialAssignments ?? [];
    const targeted = Object.hasOwn(skills, skill);
    const batchState = targeted ? { ...state, officialAssignments: prior.filter(row => row.skill === skill) } : state;
    const selection = nextHardBatch(batchState, today, calibrationRows(today));
    const batch = targeted && !selection.existing ? { ...selection, skill } : selection;
    if (batch.existing) {
      assignedSkill = batch.skill;
      navigate('official');
      setTimeout(() => document.getElementById('batch-' + batch.id)?.querySelector('textarea')?.focus(), 0);
      return;
    }
    const row = { id: uid(), date: today, skill: batch.skill, level: 'Hard', batchSize: batch.batchSize, calibration: true };
    try {
      write({ ...state, officialAssignments: [...prior.filter(item => item.id !== row.id), row] });
      if (page() !== 'official') {
        navigate('official');
        setTimeout(() => document.getElementById('batch-' + row.id)?.querySelector('textarea')?.focus(), 0);
      } else {
        render();
        document.getElementById('batch-' + row.id)?.querySelector('textarea')?.focus();
      }
    } catch (error) { flash(error.message); }
    return;
  }
  if (type === 'assign-official') {
    assignedSkill = Object.hasOwn(skills, skill) ? skill : undefined;
    return navigate('official');
  }
  if (type === 'export-tutor') return downloadJson({ date: localDate(), skills: plateauReport(state, localDate()) }, 'sat-tutor-handoff');
  if (type === 'complete-official' || type === 'close-incomplete-official') {
    const target = state.officialAssignments?.find(row => row.id === id && !row.completed);
    if (!target) return;
    const complete = target.calibration && calibrationBatchRows(state.attempts, target).length > 0;
    if (type === 'close-incomplete-official') {
      if (!target.calibration || complete) return;
    } else {
      if (target.calibration && !complete) return flash('Log all fresh timed outcomes, including skips, before finishing this batch.');
      if (!state.attempts.some(row => row.assignmentId === id)) return flash('Log at least one question before completing the assignment.');
    }
    try {
      write({ ...state, officialAssignments: state.officialAssignments.map(row => row.id === id ? { ...row, completed: localDate() } : row) });
      render();
    } catch (error) { flash(error.message); }
    return;
  }
  if (['start-precision', 'next-precision', 'close-precision'].includes(type)) {
    const items = precisionItems.filter(entry => entry.mode === id);
    const answered = new Set(state.attempts.map(row => row.ref));
    const next = items.find(entry => !answered.has(entry.id)) ??
      items[(items.findIndex(entry => entry.id === precisionRun?.item) + 1) % items.length];
    precisionRun = next ? { item: next.id } : undefined;
    render();
    return;
  }
  if (type === 'start-first-step' || type === 'review-alternate') return openDiagnosis(skill, type === 'review-alternate');
  if (type === 'mark-alternate' && diagnosis?.phase === 'alternate') {
    const entry = state.attempts.find(row => row.id === diagnosis.id && row.diagnosis);
    if (!entry || entry.alternateReviewedOn || entry.alternate) return;
    try {
      write({ ...state, attempts: state.attempts.map(row => row.id === entry.id ? { ...row, alternateReviewedOn: localDate() } : row) });
      render();
    } catch (error) { flash(error.message); }
    return;
  }
  if (type === 'close-first-step') {
    try { setDiagnosis(undefined); render(); } catch (error) { flash(error.message); }
    return;
  }
  if (type === 'first-step-rescue' && diagnosis?.phase === 'rescue' && !diagnosis.setupShown) {
    try { setDiagnosis({ ...diagnosis, setupShown: true }); render(); } catch (error) { flash(error.message); }
    return;
  }
  if (type === 'finish-first-step' && diagnosis?.phase === 'rescue') return finishDiagnosis();

  if (type === 'family-sync') return scheduleFamilySync?.(0);
  if (type.startsWith('cloud-')) return syncAction(type);
  if (type === 'fill-score-summary' || type === 'import-bluebook-report') return fillBluebookScores(type, button);
  if (type === 'family-summary') {
    const { sections, patterns } = practiceProgress(state.attempts, localDate());
    const includeScores = root.querySelector('#family-scores').checked;
    const scores = includeScores ? Object.fromEntries(['official', 'bluebook'].map(source => {
      const score = descending(state.scores).find(row => row.source === source);
      return [source, score ? { total: score.total, math: score.math, reading: score.reading } : null];
    })) : null;
    downloadJson({ date: localDate(), recentPractice: sections.map(({ section, current }) => ({ section, ...current })),
      recurringSkills: patterns.slice(0, 3).map(row => ({ skill: skills[row.skill].label, count: row.count })),
      ...(scores ? { scores } : {}) }, 'sat-practice-summary');
    return;
  }
  if (type === 'open-quality' || type === 'quality-item') {
    qualityOpen = true;
    qualityItem = Object.hasOwn(quizById, id) ? id : '';
    render();
    return;
  }
  if (type.startsWith('quality-explanation') && qualityWork.checks?.[qualityItem]) {
    try {
      saveQuality({ ...qualityWork, checks: { ...qualityWork.checks, [qualityItem]: {
        ...qualityWork.checks[qualityItem], explanation: type === 'quality-explanation' ? 'checked' : 'revise',
      } } });
      render();
    } catch { flash('Could not save the explanation review on this browser.'); }
    return;
  }
  if (type === 'export-quality') {
    downloadJson({ findings: auditBank(qualityBanks, { requireChoiceReasons: true }).filter(row => row.issues.length)
      .map(row => ({ id: row.item.id, issues: row.issues })), overlap: qualityOverlap(), ...qualityWork }, 'sat-content-review');
    return;
  }
  if (type === 'triage-feedback') {
    const reports = page() === 'family' && familyAccount?.parent ?
      parentReport?.flatMap(student => student.problemReports ?? []) : state.questionFeedback;
    if (!reports?.some(report => report.id === id)) return;
    try { saveQuality({ ...qualityWork, feedback: { ...qualityWork.feedback, [id]: qualityWork.feedback?.[id] !== true } }); render(); }
    catch { flash('Could not save the review status on this device.'); }
    return;
  }
  if (type === 'filter-results' && result && ['all', 'miss', 'guess', 'skipped', 'flagged'].includes(id)) {
    resultsFilter = id;
    render();
    root.querySelector('[data-action=filter-results][aria-pressed=true]')?.focus();
    return;
  }
  if (testActions.has(type)) return useTestTool(type, id, Number(index));
  if (type === 'defer-schedule' || type === 'resume-schedule') {
    const study = { ...(state.study ?? studyDefaults),
      deferredUntil: type === 'defer-schedule' ? addDays(localDate(), 1) : undefined };
    try {
      write({ ...state, study });
      render();
      root.querySelector('#study-form')?.closest('details')?.setAttribute('open', '');
      flash(type === 'defer-schedule' ? 'Weekly schedule moved forward a day.' : 'Weekly schedule resumes today.');
    } catch (error) { flash(error.message); }
    return;
  }
  if (type === 'add-debrief-question' || type === 'remove-debrief-question') {
    const rows = root.querySelector('#debrief-questions');
    const add = root.querySelector('[data-action=add-debrief-question]');
    if (!rows) return;
    const limit = root.querySelector('[name=debrief-mode]').value === 'full' ? 12 : 3;
    if (type === 'add-debrief-question' && rows.children.length < limit) {
      rows.insertAdjacentHTML('beforeend', debriefQuestion());
      rows.lastElementChild.querySelector('select').focus();
    } else if (type === 'remove-debrief-question' && rows.children.length > 1) {
      button.closest('fieldset').remove();
      add.focus();
    }
    add.disabled = rows.children.length >= limit;
    return;
  }
  if (type === 'question-feedback' && Object.hasOwn(quizById, id)) {
    return openProblemReport(id, button.dataset.context);
  }
  if (type === 'repair-question') {
    if (!repairCandidates(state.attempts, localDate()).some(item => item.id === id)) return;
    if (activeRepair?.id !== id) activeRepair = { id };
    navigate('coach');
    window.scrollTo(0, 0);
    return;
  }
  if (type === 'close-repair') {
    activeRepair = undefined;
    render();
    return;
  }
  if (type === 'set-march-date') {
    try {
      write({ ...state, study: { ...(state.study ?? studyDefaults), testDate: marchTest } });
      flash('March 6 saved as your target date.');
      render();
    } catch (error) { flash(error.message); }
    return;
  }
  if (type === 'edit-score' || type === 'cancel-score-edit') {
    scoreEditing = type === 'edit-score' ? id : undefined;
    render();
    root.querySelector('#score-form')?.scrollIntoView({ block: 'start' });
    return;
  }
  if (type === 'speed-exercise' && (id === 'calculator' || Object.hasOwn(firstMoves, id))) {
    if (run) return flash('Finish your timed practice before starting a speed drill.');
    speedExercise = { kind: id, index: 0, correct: 0 };
    navigate('speed');
    window.scrollTo(0, 0);
    return;
  }
  if (type === 'speed-home') {
    speedExercise = undefined;
    navigate('speed');
    return;
  }
  if (type === 'first-move-choice' && speedExercise && !speedExercise.feedback) {
    const item = firstMoves[speedExercise.kind]?.[speedExercise.index];
    if (!item) return;
    const correct = item.answer === Number(index);
    speedExercise.correct += Number(correct);
    speedExercise.feedback = { solved: true, message: correct ? 'Good first move.' : 'Try this first move.' };
    render();
    root.querySelector('[data-action=next-speed-exercise]')?.focus();
    return;
  }
  if (type === 'next-speed-exercise' && speedExercise?.feedback?.solved) {
    speedExercise.index++;
    speedExercise.feedback = undefined;
    speedExercise.response = '';
    render();
    return;
  }
  if (type.startsWith('walk-')) return handleWalkAction(type);
  if (type === 'calculator-topic' && Object.hasOwn(desmosCourse, id)) {
    calculatorTopic = id;
    navigate('desmos');
    root.querySelector('h1')?.setAttribute('tabindex', '-1');
    root.querySelector('h1')?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
    return;
  }
  if (type === 'desmos-coach-start') {
    const lessonIndex = Number(index);
    if (index == null || !Number.isInteger(lessonIndex) || !desmosCoachLessons[lessonIndex]) return;
    calculatorTopic = undefined;
    desmosDrill = { lessonIndex, difficulty: id === 'hard' ? 1 : 0, focus: skill || desmosDrill?.focus };
    navigate('desmos');
    const title = root.querySelector('h1');
    title?.setAttribute('tabindex', '-1');
    title?.focus();
    window.scrollTo(0, 0);
    return;
  }
  if (type === 'calculator-home') {
    desmosDrill = undefined;
    calculatorTopic = undefined;
    navigate('desmos');
    window.scrollTo(0, 0);
    return;
  }
  if (type === 'learn-section') {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ block: 'start' });
    return;
  }
  if (type === 'mastery-toggle') {
    try { write({ ...state, masteryEnabled: !state.masteryEnabled }); render(); }
    catch (error) { flash(error.message); }
    return;
  }
  if (type === 'reasoning-lesson') return start('clinic', skill, undefined, false, '', 'reasoning');
  if (Object.hasOwn(specs, type)) {
    if (type === 'mock' && !run && !window.confirm(`Start Form ${skill.toUpperCase()} now? Allow 2 hours 24 minutes. The timer keeps running if you leave. Resume on this device in the same browser.`)) return;
    return start(type, skill, undefined, button.dataset.coach === 'true', button.dataset.cause, button.dataset.proof === 'true');
  }
  if (type === 'show-adaptive') {
    if (run) {
      flash('Resume or end the active practice first.');
    } else {
      showAdaptive = true;
      adaptiveFocus = Object.hasOwn(adaptiveTopics, skill) ? skill : undefined;
    }
    navigate('practice');
    window.scrollTo(0, 0);
  } else if (type === 'close-adaptive') {
    showAdaptive = false;
    result = undefined;
    render();
  } else if (type === 'show-lesson' && Object.hasOwn(lessons, skill)) {
    activeLesson = skill;
    activeGraph = undefined;
    focusedSession = undefined;
    navigate('learn');
    window.scrollTo(0, 0);
  } else if (type === 'show-graph' && Object.hasOwn(graphDemos, id)) {
    activeGraph = id;
    navigate('learn');
    window.scrollTo(0, 0);
  } else if (type === 'learn-home') {
    classroomUI.reset();
    if (activeGraph) activeGraph = undefined;
    else activeLesson = undefined;
    render();
    window.scrollTo(0, 0);
  } else if (type === 'start-review-pass') {
    if (run?.endsAt && startReviewPass(run, currentPaceKey(), Date.now())) {
      storeRun();
      render();
      root.querySelector('#review-cue')?.setAttribute('tabindex', '-1');
      root.querySelector('#review-cue')?.focus();
    }
  } else if (type === 'finish-module') {
    const current = run.stage;
    if (window.confirm(finishPrompt('module')) && run?.stage === current) {
      if (run.endsAt && run.endsAt <= Date.now()) processClock();
      else advanceMock(Date.now());
    }
  } else if (type === 'open-report') {
    if (run) return flash('Finish or end your active practice before opening a report.');
    const summary = state.runs.find(entry => entry.id === id && (entry.mock || entry.kind));
    if (!summary) return;
    const stored = state.attempts.filter(entry => entry.id.startsWith(summary.id + '-') && Object.hasOwn(quizById, entry.ref));
    const records = new Map(stored.map(entry => [entry.ref, entry]));
    const items = summary.mock ? mockSections(summary.mock, summary.mockForm, summary.mockRevision ?? 1).flatMap(module => module.items.map(item => {
      const attempt = records.get(item.id);
      const answer = attempt?.response ?? '';
      const outcome = !answer ? 'skipped' : !grade(item, answer) ? 'miss' : attempt?.confidence === 'low' ? 'guess' : 'correct';
      return { ...attempt, id: summary.id + '-' + item.id, question: item.id, skill: item.skill, date: summary.date,
        answer, outcome, trial: isTrial(module.key, item.id, summary.mockForm, summary.mockRevision ?? 1) };
    })) : stored.map(attempt => ({ ...attempt, question: attempt.ref, answer: attempt.response ?? '' }));
    result = { kind: summary.kind ?? 'mock', items, summary };
    resultsFilter = 'all';
    showAdaptive = false;
    navigate('practice');
  } else if (type === 'edit') {
    editing = id;
    prefillSkill = undefined;
    navigate('log');
    root.scrollIntoView({ block: 'start' });
  } else if (type === 'cancel-edit') {
    editing = undefined;
    render();
  } else if (type === 'next' || type === 'previous') {
    const offset = type === 'next' ? 1 : -1;
    const target = run.orderSequence ? run.orderSequence[run.orderSequence.indexOf(run.index) + offset] : run.index + offset;
    if (target !== undefined) jump(target);
  }
  else if (type === 'jump') jump(Number(index));
  else if (type === 'next-unanswered' && run?.endsAt) {
    const next = run.items.findIndex((id, position) => position > run.index && !run.answers[id]?.trim());
    const target = next >= 0 ? next : run.items.findIndex(id => !run.answers[id]?.trim());
    if (target >= 0 && target !== run.index) jump(target);
    else root.querySelector('#prompt')?.focus();
  }
  else if (type === 'flag') {
    const current = run.items[run.index];
    run.flagged[current] = !run.flagged[current];
    if (run.flagged[current]) run.flagsAt[current] = run.answers[current] ?? '';
    storeRun();
    render();
  } else if (['guess', 'medium-confidence', 'high-confidence'].includes(type)) {
    const current = run.items[run.index];
    const confidenceLevel = type === 'guess' ? 'low' : type === 'medium-confidence' ? 'medium' : 'high';
    if (run.certainty[current] === confidenceLevel) delete run.certainty[current];
    else run.certainty[current] = confidenceLevel;
    storeRun();
    for (const [control, level] of [['guess', 'low'], ['medium-confidence', 'medium'], ['high-confidence', 'high']]) {
      root.querySelector(`[data-action="${control}"]`)?.setAttribute('aria-pressed', String(run.certainty[current] === level));
    }
    const navigator = root.querySelector('#test-navigator');
    if (navigator) navigator.innerHTML = questionNavigator();
  } else if (type === 'check') check();
  else if (type === 'next-lesson-hint' || type === 'show-lesson-solution') {
    if (!run || runIsTimed(run)) return;
    const item = quizById[run.items[run.index]];
    if (type === 'next-lesson-hint') {
      if (!revealLessonHint(run, item)) return;
    } else {
      if (run.feedback[item.id] !== 'retry' || !lessonHints(run, item).length) return;
      run.feedback[item.id] = 'solution';
    }
    storeRun();
    render();
    root.querySelector('.test-question .feedback')?.focus();
  } else if (type === 'advance-review') {
    if (run.index + 1 < run.items.length) jump(run.index + 1);
    else finish();
  } else if (type === 'finish') {
    if (window.confirm(finishPrompt('practice'))) finish();
  } else if (type === 'abandon') {
    if (!window.confirm('End this session and discard its unfinished answers?')) return;
    run = undefined;
    storeRun();
    render();
  } else if (type === 'close-results') {
    result = undefined;
    render();
  } else if (type === 'export') {
    downloadJson(state, 'sat-coach-backup');
    backupMeta.exported = Date.now();
    saveBackupMeta();
    if (page() === 'today') render();
  }
  else if (type === 'export-feedback') {
    downloadJson(state.questionFeedback.map(report => ({ ...report, issue: feedbackCategories[report.category] })),
      'sat-question-feedback');
  } else if (type === 'import') root.querySelector('#backup').click();
  else if (type === 'clear') {
    if (!window.confirm('Permanently delete this browser’s SAT practice records and scores?')) return;
    try {
      write(emptyState());
      lastDebrief = undefined;
      if (diagnosis) setDiagnosis(undefined);
      precisionRun = undefined;
      run = undefined;
      result = undefined;
      storeRun();
      render();
      flash('Local records deleted.');
    } catch (error) { flash(error.message); }
  }
});

root.addEventListener('submit', event => {
  const form = event.target;
  if (form.id.startsWith('arc-')) {
    event.preventDefault();
    try { return readingCoach.submit(form); }
    catch (error) { return flash(error.message); }
  }
  if (form.id === 'elite-settings') {
    event.preventDefault();
    const mode = event.submitter?.value ?? 'set';
    const options = { ...eliteSettings, mode };
    let challenge = elitePlan(eliteBank, state, options, currentStrategy().priorities);
    if (!challenge) return;
    if (challenge.items.length < challenge.count) {
      challenge = elitePlan(eliteBank, state, { ...options, replay: true }, currentStrategy().priorities);
      if (challenge.items.length < challenge.count) return flash('Try another band or a shorter set.');
      if (!window.confirm('This set repeats ' + challenge.repeats + ' previously opened questions. Start rehearsal?')) return;
    }
    start('elite', undefined, undefined, mode === 'pressure', '', false, undefined, undefined, null, challenge);
    return window.scrollTo(0,0);
  }
  if (form.id === 'mistake-notebook-filter') {
    event.preventDefault();
    const values = new FormData(form, event.submitter);
    notebookPage = Number(values.get('page')) || 1;
    notebookFilter = values.get('filter') || 'all';
    notebookQuery = String(values.get('query') ?? '').slice(0,120);
    render();
    root.querySelector('#mistake-notebook-results')?.focus();
    return;
  }
  if (form.id === 'blind-form') {
    event.preventDefault();
    const row = result?.blind?.[0];
    if (!row) return;
    const value = String(new FormData(form).get('retry') ?? '').trim();
    const item = quizById[row.question];
    if (!item.choices && !/^[−+\-]?(?:\d+(?:\.\d*)?|\.\d+)(?:\/\d+)?$/.test(value)) return flash('Enter a number or fraction.');
    const blindCorrect = grade(item,value);
    try {
      write({ ...state, attempts: state.attempts.map(record => record.id === row.id ? { ...record, blindCorrect } : record) });
    } catch (error) { return flash(error.message); }
    row.blindCorrect = blindCorrect;
    result.blind.shift();
    render();
    root.focus();
    return window.scrollTo(0,0);
  }
  if (form.id === 'focused-lesson-form') {
    event.preventDefault();
    if (!focusedSession) return;
    const next = answerFocusedQuestion(focusedSession, new FormData(form).get('answer'));
    if (!next) return;
    try {
      if (next.phase === 'application') {
        const attempt = focusedApplicationAttempt(focusedSession, next, state.attempts, uid(), localDate(), Date.now());
        if (attempt) write({ ...state, attempts: [...state.attempts, attempt] });
      }
    } catch (error) {
      return flash(error.message);
    }
    focusedSession = next;
    saveLessonDraft(next);
    render();
    (root.querySelector('#focused-feedback') ?? root.querySelector('#focused-prompt'))?.focus();
    return;
  }
  if (form.id === 'desmos-coach-form') {
    event.preventDefault();
    if (!desmosDrill || desmosDrill.result) return;
    const fields = new FormData(form);
    const setup = String(fields.get('setup') ?? '').trim();
    const response = String(fields.get('response') ?? '').trim();
    const method = fields.get('method');
    const lesson = desmosCoachLessons[desmosDrill.lessonIndex];
    const drill = lesson.drills[desmosDrill.difficulty];
    if (!setup || !response || !['desmos', 'hand'].includes(method)) {
      return flash('Choose your method and enter both your setup and final answer.');
    }
    if (drill.choices && !drill.choices.some((_, index) => String(index) === response)) return;
    desmosDrill.result = { method, setup, response, ...reviewDesmosDrill(lesson, desmosDrill.difficulty, method, setup, response) };
    render();
    root.querySelector('#desmos-drill-feedback')?.focus();
    return;
  }
  if (form.id === 'word-review-form') {
    event.preventDefault();
    const next = vocabDue()[0];
    const meaning = new FormData(form).get('meaning');
    if (!next || !vocabSession || next.card.word !== form.dataset.word || ![next.card.meaning, ...next.card.distractors].includes(meaning)) return render();
    const correct = meaning === next.card.meaning;
    try {
      write({ ...state, vocabReviews: [...(state.vocabReviews ?? []), { word: next.card.word, date: localDate(), correct,
        seconds: Math.min(60, Math.max(0, Math.floor((Date.now() - vocabSession.opened) / 1000))) }] });
      vocabFeedback = { card: next.card, correct };
      render();
    } catch (error) { flash(error.message); }
    return;
  }
  if (form.matches('.explain-answer')) {
    event.preventDefault();
    const text = form.elements.reasoning.value.trim();
    if (text) return askTutor(form.dataset.id, 'explain', text);
    form.elements.reasoning.value = '';
    return form.elements.reasoning.reportValidity();
  }
  if (form.matches('.tutor-confidence')) {
    event.preventDefault();
    const confidence = new FormData(form).get('confidence');
    if (!['low', 'medium', 'high'].includes(confidence)) return;
    try {
      write({ ...state, attempts: state.attempts.map(row => row.id === form.dataset.id && row.confidence === 'unknown' ? { ...row, confidence } : row) });
      refreshTutor(form.dataset.id);
      flash('Confidence saved. Wait for Synced before opening the hint.');
    } catch (error) { flash(error.message); }
    return;
  }
  if (form.id === 'mastery-sprint') {
    event.preventDefault();
    const skill = new FormData(form).get('skill');
    if (Object.hasOwn(skills, skill)) start('mastery-sprint', skill);
    return;
  }
  if (form.id === 'hard-skill-form') {
    event.preventDefault();
    return start('hard-skill', new FormData(form).get('skill'));
  }
  if (form.id === 'precision-drill' && precisionRun && !precisionRun.result) {
    event.preventDefault();
    const item = precisionItems.find(entry => entry.id === precisionRun.item);
    if (!item) return;
    const fields = new FormData(form);
    const first = String(fields.get('first') ?? '').trim();
    const response = String(fields.get('response') ?? '').trim();
    if (!first || !response) return flash('Complete both steps before checking.');
    const gradeResult = precisionResult(item, first, response);
    try {
      write({ ...state, attempts: [...state.attempts, { id: uid(), date: localDate(), skill: item.skill,
        ref: item.id, outcome: gradeResult.correct ? 'correct' : 'miss', guided: true,
        precision: item.mode, work: first, response, checkIssue: gradeResult.issue, level: item.level }] });
      precisionRun.result = gradeResult;
      precisionRun.response = response;
      render();
    } catch (error) { flash(error.message); }
    return;
  }
  if (form.id === 'calendar-target' || form.classList.contains('checkpoint-form')) {
    event.preventDefault();
    const fields = new FormData(form);
    try {
      if (form.id === 'calendar-target') {
        const target = fields.get('target');
        if (!Object.hasOwn(satDates, target) && target !== satTarget(state)) return;
        write({ ...state, study: { ...(state.study ?? studyDefaults), testDate: target } });
        render();
        return flash('SAT calendar updated.');
      }
      const finished = new Date(fields.get('finished'));
      const formName = String(fields.get('form') ?? '').trim();
      const row = checkpointRecord(state, { scheduled: form.dataset.date,
        form: formName, finishedAt: finished.getTime(), actualDate: localDate(finished) }, Date.now());
      write({ ...state, bluebookCheckpoints: [...(state.bluebookCheckpoints ?? []), row],
        officialForms: [...(state.officialForms ?? []), { form: row.form, status: 'completed', date: row.actualDate }] });
      debriefCheckpoint = row.scheduled;
      navigate('debrief');
    } catch (error) { flash(error.message); }
    return;
  }
  if (form.id === 'official-form-status' || form.id === 'official-assignment' || form.classList.contains('official-quick-log')) {
    event.preventDefault();
    const fields = new FormData(form);
    const today = localDate();
    try {
      if (form.id === 'official-form-status') {
        const name = String(fields.get('form') ?? '').trim();
        const key = bluebookFormKey(name);
        const status = fields.get('status');
        if (!key || !['fresh', 'opened', 'completed'].includes(status)) return flash('Enter the form number and its status.');
        const rank = { fresh: 0, opened: 1, completed: 2 };
        const existing = formInventory(state, today).find(row => bluebookFormKey(row.form) === key);
        if (existing && rank[existing.status] > rank[status]) return flash('This form already has a later exposure status.');
        const officialForms = (state.officialForms ?? []).filter(row => bluebookFormKey(row.form) !== key);
        write({ ...state, officialForms: [...officialForms, { form: name, status, date: today }] });
        flash('Bluebook form status saved.');
      } else if (form.id === 'official-assignment') {
        const skill = fields.get('skill'), level = fields.get('level');
        if (!Object.hasOwn(skills, skill) || !['Easy', 'Medium', 'Hard'].includes(level)) return;
        const officialAssignments = state.officialAssignments ?? [];
        if (officialAssignments.some(row => row.skill === skill && row.level === level && !row.completed)) return flash('That assignment is already open.');
        write({ ...state, officialAssignments: [...officialAssignments, { id: uid(), skill, level, date: today }] });
        assignedSkill = skill;
        flash('Official assignment saved.');
      } else {
        const item = state.officialAssignments?.find(row => row.id === form.dataset.id && !row.completed);
        if (!item) return flash('Open an assignment before logging results.');
        const raw = String(fields.get('ref') ?? '');
        if (item.calibration && (!fields.has('timed') || raw.split(/\r?\n/).some(line => line.trim() && !/[,\t]\s*\w+\s*$/.test(line)))) {
          return flash('Confirm timed work and enter an explicit result for every item.');
        }
        const parsed = parseOfficialLog(raw, item.calibration ? 'skipped' : fields.get('outcome'));
        const attempts = officialAttempts(parsed, item, state.attempts, today, fields.has('timed'), uid);
        if (item.calibration && (attempts.some(row => !row.fresh) ||
            state.attempts.filter(row => row.assignmentId === item.id).length + attempts.length > item.batchSize)) {
          return flash('Use only new item IDs and stay within the assigned batch size.');
        }
        write({ ...state, attempts: [...state.attempts, ...attempts] });
        const repeated = attempts.filter(row => !row.fresh).length;
        flash(`${attempts.length} ${attempts.length === 1 ? 'result' : 'results'} saved.${repeated ? ' Already-seen items count as practice.' : ''}`);
      }
      render();
    } catch (error) { flash(error.message); }
    return;
  }
  if (form.id === 'choose-diagnosis') {
    event.preventDefault();
    return openDiagnosis(new FormData(form).get('skill'));
  }
  if (form.id === 'diagnosis-move' && diagnosis?.phase === 'move') {
    event.preventDefault();
    const move = String(new FormData(form).get('move') ?? '').trim();
    if (!move) return flash('Write your first move before seeing the answer choices.');
    try { setDiagnosis({ ...diagnosis, move, phase: 'answer' }); render(); } catch (error) { flash(error.message); }
    return;
  }
  if (form.id === 'diagnosis-answer' && ['answer', 'rescue'].includes(diagnosis?.phase)) {
    event.preventDefault();
    const response = String(new FormData(form).get('response') ?? '').trim();
    if (diagnosis.setupShown) return finishDiagnosis(response);
    try {
      const independent = grade(quizById[diagnosis.item], response);
      setDiagnosis({ ...diagnosis, first: response, phase: 'rescue' });
      if (independent) return finishDiagnosis();
      render();
    } catch (error) { flash(error.message); }
    return;
  }
  if (form.id === 'quality-independent') {
    event.preventDefault();
    const item = quizById[qualityItem];
    if (!item) return;
    const answer = new FormData(form).get('answer').trim();
    const response = item.choices ? ['A', 'B', 'C', 'D'].indexOf(answer.toUpperCase()) : answer;
    const error = form.querySelector('.form-error');
    if (item.choices ? response === -1 : !/^[−+\-]?(?:\d+(?:\.\d*)?|\.\d+)(?:\/\d+)?$/.test(answer)) {
      error.textContent = item.choices ? 'Enter A, B, C, or D.' : 'Enter a number or fraction.';
      error.hidden = false;
      return;
    }
    try {
      saveQuality({ ...qualityWork, checks: { ...qualityWork.checks, [qualityItem]: {
        answer, matches: grade(item, response), date: localDate(),
      } } });
      render();
    } catch { flash('Could not save the answer check on this browser.'); }
    return;
  }
  if (form.id === 'repair-retry' && activeRepair) {
    event.preventDefault();
    const answer = new FormData(form).get('retry')?.trim();
    if (!answer) return flash('Enter your second attempt first.');
    activeRepair.retry = answer;
    render();
    root.querySelector('#repair-plan select')?.focus();
    return;
  }
  if (form.id === 'calculator-move-form' && speedExercise?.kind === 'calculator') {
    event.preventDefault();
    const item = calculatorMoves[speedExercise.index];
    const response = new FormData(form).get('answer');
    const correct = grade(item, response);
    speedExercise.correct += Number(correct && !speedExercise.feedback);
    speedExercise.response = response;
    speedExercise.feedback = { solved: correct, message: correct ? 'Correct.' : 'Check your entries and try again.' };
    render();
    root.querySelector(correct ? '[data-action=next-speed-exercise]' : '#calculator-move-form [name=answer]')?.focus();
    return;
  }
  if (form.id === 'graph-form') {
    event.preventDefault();
    const demo = graphDemos[activeGraph];
    const answer = new FormData(form).get('graph-answer');
    const current = Number(root.querySelector('#graph-parameter').value);
    const feedback = root.querySelector('#graph-feedback');
    const position = demo.target ?? demo.answer;
    feedback.textContent = current !== position ?
      (demo.target === null ? 'Move the slider to your proposed slope and check whether the two lines are parallel.' :
        'Set the slider to ' + position + ' to solve the equation in this question.') :
      grade(demo, answer) ? 'Correct. ' + demo.solution : 'Try again. Read the requested coordinate or parameter and verify using the equations.';
    feedback.hidden = false;
    return;
  }
  if (form.id === 'quality-search' || form.id === 'quality-draft') {
    event.preventDefault();
    const data = new FormData(form);
    if (form.id === 'quality-search') {
      qualitySearch = data.get('query').trim();
      render();
      return;
    }
    const selected = quizById[qualityItem];
    if (!selected) return;
    const key = data.get('key').trim().toUpperCase();
    const prompt = data.get('prompt').trim();
    const explanation = data.get('explanation').trim();
    const error = form.querySelector('.form-error');
    try {
      if (!prompt || !explanation || !(selected.choices ? /^[A-D]$/.test(key) :
          /^-?\d+(?:\.\d+)?$/.test(key) && Number.isFinite(Number(key)))) throw new Error('Enter a prompt, a valid key, and an explanation.');
      const versions = [...(qualityWork.versions[qualityItem] ?? []), { date: new Date().toISOString(), key, prompt, explanation }];
      saveQuality({ ...qualityWork, versions: { ...qualityWork.versions, [qualityItem]: versions } });
      render();
      flash('Draft version saved.');
    } catch (issue) { error.textContent = issue.message; error.hidden = false; }
    return;
  }
  if (form.id === 'short-set-form') {
    event.preventDefault();
    start(shortSettings.mode, undefined, undefined, false, '', false, undefined, undefined, shortSettings);
    return;
  }
  if (form.id === 'reading-error-practice') {
    event.preventDefault();
    const fields = new FormData(form);
    const skill = fields.get('skill');
    if (!Object.hasOwn(readingMoves, skill)) return;
    if (!freshTeachingItems(state, skill).length) return flash('You’ve opened these questions. Try a fresh variant or the related lesson.');
    start('clinic', skill, undefined, false, fields.get('cause'));
    return;
  }
  if (form.matches('.retest-date')) {
    event.preventDefault();
    const date = new FormData(form).get('date');
    const { skill, original } = form.dataset;
    const stage = Number(form.dataset.stage);
    const dates = (state.retestDates ?? []).filter(row => row.skill !== skill || row.stage !== stage || row.original !== original);
    if (!getReviews(state.attempts, state.retestDates).some(review => review.skill === skill && review.stage === stage &&
        (review.originalDue ?? review.due) === original)) return;
    try {
      const nextDates = date === original ? dates : [...dates, { skill, stage, original, date }];
      write({ ...state, retestDates: nextDates });
      render();
      flash('Retest date saved.');
    } catch (error) {
      const output = form.querySelector('.form-error');
      output.textContent = error.message;
      output.hidden = false;
    }
    return;
  }
  if (!['log-form', 'score-form', 'goal-form', 'study-form', 'walk-baseline-form', 'walk-external-form',
    'bluebook-debrief', 'repair-plan', 'weekly-goal-form'].includes(form.id)) return;
  event.preventDefault();
  const data = new FormData(form);
  const read = key => String(data.get(key) ?? '').trim();
  try {
    if (form.id === 'repair-plan') {
      const entry = state.attempts.find(item => item.id === activeRepair?.id);
      if (!entry || entry.repairedOn) return;
      const cause = read('cause');
      const cue = read('cue');
      if (!Object.hasOwn(causes, cause) || !cue) throw new Error('Choose what got in the way and write a cue.');
      write({ ...state, attempts: state.attempts.map(item => item.id === entry.id ?
        { ...item, cause, cue, step: read('step'), repairedOn: localDate() } : item) });
      activeRepair = undefined;
      const nextReview = getReviews(state.attempts, state.retestDates).find(row => row.skill === entry.skill);
      flash(nextReview ? 'Review saved. Next check ' + dateLabel(nextReview.due) + '.' : 'Review saved.');
      navigate('today');
      return;
    } else if (form.id === 'weekly-goal-form') {
      const goal = Number(read('goal'));
      if (!Number.isInteger(goal) || goal < 30 || goal > 1200) throw new Error('Enter a goal between 30 and 1,200 minutes.');
      write({ ...state, weeklyGoal: goal });
      flash('Weekly study goal saved.');
    } else if (form.id === 'walk-baseline-form') {
      if (walkthroughPhase(state, localDate()) !== 'baseline') return;
      const baseline = { id: uid(), date: read('date'), total: Number(read('total')), source: read('source'),
        math: null, reading: null, form: '', comparable: false };
      write({ ...state, scores: [...state.scores, baseline] });
      flash('Baseline saved.');
    } else if (form.id === 'walk-external-form') {
      const today = localDate();
      if (walkthroughPhase(state, today) !== 'retest' || !data.has('fresh-independent')) return;
      const ref = read('ref');
      if (!ref || [...state.walkthrough.openedRetests, ...state.attempts.map(entry => entry.ref)]
        .some(seen => seen.trim().toLowerCase() === ref.toLowerCase())) {
        throw new Error('Enter a new, previously unused question reference.');
      }
      const record = { id: uid(), date: today, ref, skill: state.walkthrough.skill,
        outcome: read('outcome'), confidence: read('confidence'), fresh: true, ...(read('outcome') === 'correct' ? { reviewPass: 1 } : {}) };
      const walkthrough = advanceWalkthrough(state, 'retest', record.id, [record], today, supportedWalkSkills);
      write({ ...state, attempts: [...state.attempts, record], walkthrough });
      flash('Retest saved.');
    } else if (form.id === 'log-form') {
      if (!read('ref')) throw new Error('Enter a short reference for the question.');
      const record = {
        id: editing ?? uid(), date: read('date'), skill: read('skill'), ref: read('ref'),
        outcome: read('outcome'), confidence: read('confidence'), cause: read('cause'),
        step: read('step'), cue: read('cue'), level: read('level'),
        fresh: data.has('fresh'), slow: data.has('slow'), timed: data.has('timed'),
      };
      const previous = state.attempts.find(item => item.id === editing);
      if (previous?.guided) record.guided = true;
      if (previous?.trial) record.trial = true;
      if (previous?.reviewPass) record.reviewPass = previous.reviewPass;
      if (previous?.reviewTarget) record.reviewTarget = true;
      if (previous?.masteryRetest) record.masteryRetest = true;
      if (previous?.masteryReviewDays) record.masteryReviewDays = previous.masteryReviewDays;
      if (previous?.sequenceAt) record.sequenceAt = previous.sequenceAt;
      if (previous?.transferCheck) record.transferCheck = true;
      if (previous?.assignmentId) record.assignmentId = previous.assignmentId;
      if (previous?.diagnosis) Object.assign(record, {
        diagnosis: previous.diagnosis, setupShown: previous.setupShown, alternate: previous.alternate,
        alternateReviewedOn: previous.alternateReviewedOn,
      });
      if (previous?.hintsUsed) record.hintsUsed = previous.hintsUsed;
      if (previous?.response !== undefined) record.response = previous.response;
      if (previous?.initialResponse !== undefined) record.initialResponse = previous.initialResponse;
      if (previous?.seconds !== undefined) record.seconds = previous.seconds;
      if (previous?.work) record.work = previous.work;
      if (previous?.strategy) record.strategy = previous.strategy;
      if (previous?.pace) record.pace = previous.pace;
      if (previous?.paceNote) record.paceNote = previous.paceNote;
      if (previous?.repairedOn) record.repairedOn = previous.repairedOn;
      const attempts = editing ? state.attempts.map(entry => entry.id === editing ? record : entry) : [...state.attempts, record];
      write({ ...state, attempts });
      editing = undefined;
      prefillSkill = undefined;
      flash('Practice record saved.');
    } else if (form.id === 'bluebook-debrief') {
      const notes = [...form.querySelectorAll('.debrief-question')].map(row =>
        Object.fromEntries(['module', 'question', 'skill', 'outcome', 'cause', 'step'].map(name =>
          [name, row.querySelector('[name=' + name + ']').value]))).filter(row => Object.values(row).some(Boolean));
      const scores = scoreValues(read);
      const date = read('date');
      const formName = read('form');
      const domainResults = readScoreDomains(read);
      if (domainResults.domainSignals && Object.values(scores).every(value => value === null)) {
        throw new Error('Enter a score to save domain results.');
      }
      const testDay = readTestDay(data);
      const quick = read('debrief-mode') === 'quick' && notes.length ? quickDebriefNotes(notes, localDate()) : undefined;
      const updated = buildDebrief(state, { date, form: formName, comparable: qualifies(testDay), scores, domainResults, notes, testDay }, uid);
      if (quick) {
        const target = updated.attempts[state.attempts.length + notes.indexOf(quick.target)];
        Object.assign(target, { cue: quick.cue, repairedOn: localDate() });
      }
      const checkpoint = state.bluebookCheckpoints?.find(row => !row.debriefedAt && row.actualDate === date &&
        bluebookFormKey(row.form) === bluebookFormKey(formName));
      write(finishCheckpoint(updated, checkpoint, formName, date, Date.now()));
      debriefCheckpoint = undefined;
      lastDebrief = { date, form: formName };
      flash(quick ? `${quick.cue} Fresh check due ${dateLabel(quick.due)}.` : 'Bluebook debrief saved.');
      navigate('today');
      return;
    } else if (form.id === 'score-form') {
      const values = scoreValues(read);
      if (Object.values(values).every(value => value === null)) throw new Error('Enter at least one score.');
      const source = read('source');
      const testDay = readTestDay(data);
      const comparable = source === 'bluebook' && qualifies(testDay);
      const formName = source === 'bluebook' ? read('form') : '';
      if (comparable && !formName) throw new Error('Enter the Bluebook test number to add it to the trend.');
      const date = read('date');
      if (source === 'bluebook' && formName && state.scores.some(row => row.id !== scoreEditing &&
          row.source === source && row.date === date && bluebookFormKey(row.form) === bluebookFormKey(formName))) {
        throw new Error('This Bluebook sitting is already saved. Edit it from score history.');
      }
      const record = { id: scoreEditing ?? uid(), date, source, ...values, form: formName, comparable,
        ...(source === 'bluebook' || source === 'official' ? { testDay } : {}), ...readScoreDomains(read) };
      const scores = scoreEditing ? state.scores.map(entry => entry.id === scoreEditing ? record : entry) : [...state.scores, record];
      write({ ...state, scores });
      scoreEditing = undefined;
      flash('Score saved. See this week’s focus on Today.');

    } else if (form.id === 'study-form') {
      write({ ...state, study: { ...state.study, testDate: read('test-date'), sessions: Number(read('sessions')),
        minutes: Number(read('minutes')) } });
      flash('Study plan updated.');
    } else {
      const goal = Number(read('goal'));
      const mathGoal = read('math-goal') ? Number(read('math-goal')) : null;
      if (mathGoal !== null && (goal - mathGoal < 200 || goal - mathGoal > 800)) {
        throw new Error('Choose a Math target that leaves 200 to 800 points for Reading and Writing.');
      }
      write({ ...state, goal, mathGoal });
      flash('Goal updated.');
    }
    render();
  } catch (error) {
    const output = form.querySelector('.form-error');
    output.textContent = error.message;
    output.hidden = false;
  }
});

if (demo) {
  const banner = document.createElement('aside');
  banner.className = 'shell family-account';
  banner.setAttribute('aria-label', 'Demo mode');
  banner.innerHTML = `<strong>Demo · ${esc(demoProfiles[demo])}</strong> <a href="#family">Demo parent view</a>
    <a href="?demo=${demo === 'math' ? 'reading' : 'math'}#today">Switch demo student</a>
    <button class="btn quiet" type="button">Reset demo</button> <a href="./">Exit demo</a>`;
  banner.querySelector('button').addEventListener('click', () => {
    for (const storage of [localStorage, sessionStorage]) {
      for (const key of Object.keys(storage)) {
        if (key.startsWith('sat-') && key.endsWith(demoSuffix)) storage.removeItem(key);
      }
    }
    location.reload();
  });
  root.before(banner);
}
render();
if (familyAccount) {
  scheduleFamilySync = createFamilySync(familyAccount, () => state, next => {
    write(next, true);
    if (!run && !root.contains(document.activeElement)) render();
  }, (message, syncedAt, pending) => {
    document.querySelector('#family-sync-status').textContent = message;
    if (syncedAt) {
      backupMeta.lastSync = syncedAt;
      if (!pending) delete backupMeta.unsyncedSince;
      saveBackupMeta();
      const label = document.querySelector('#family-last-sync');
      if (label) label.textContent = 'Last successful sync · ' + dateTimeLabel(syncedAt);
    }
    const pendingLabel = document.querySelector('#family-unsynced');
    if (pendingLabel) pendingLabel.hidden = !backupMeta.unsyncedSince;
  });
  scheduleFamilySync(0);
}
