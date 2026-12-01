import { addDays, attemptFreshness, getReviews, skills } from './model.mjs';
import { hadPacingIssue, marchFocus } from './march-plan.mjs';
import { nextMethodRepair, pointLossPatterns } from './march-coaching.mjs';
import { debriefRecommendation } from './bluebook-debrief.mjs';

export const coachSections = { math: 'Math', reading: 'Reading and Writing' };
export const repairCues = {
  concept: 'Name the rule and explain why it applies before starting.',
  setup: 'State the requested quantity or claim before choosing a move.',
  execution: 'Check the sign, units, evidence, or condition that could change your answer.',
  method: 'Choose the shorter reliable method and verify its result.',
  pacing: 'If you can’t name a next step, flag the question and come back.',
};

export function repairCandidates(attempts, today) {
  return attemptFreshness(attempts)
    .filter(item => item.fresh && !item.guided && !item.trial && !item.repairedOn &&
      item.date <= today && item.date >= addDays(today, -35) &&
      (['miss', 'guess', 'help'].includes(item.outcome) ||
        (item.outcome === 'skipped' ? item.pace?.visited : hadPacingIssue(item) || item.confidence === 'low')))
    .sort((a, b) => Number(Boolean(a.cue)) - Number(Boolean(b.cue)) ||
      Number(b.outcome === 'miss' && b.confidence === 'high') - Number(a.outcome === 'miss' && a.confidence === 'high') ||
      b.date.localeCompare(a.date) ||
      Number(b.outcome === 'guess' || b.outcome === 'miss') - Number(a.outcome === 'guess' || a.outcome === 'miss'));
}

export function coachQueue(state, today) {
  const attempts = state.attempts;
  const due = getReviews(attempts.filter(item => item.date <= today), state.retestDates).filter(item => item.due <= today);
  const repairs = repairCandidates(attempts, today);
  const plan = marchFocus(state, today);
  return { due, repairs, section: plan.section, focus: plan.focus.map(row => row.skill) };
}

export function defaultCoachSection(state, preferred) {
  if (preferred) return preferred === 'Math' ? 'math' : 'reading';
  const bySection = Object.fromEntries(Object.entries(coachSections).map(([key, label]) => [key,
    attemptFreshness(state.attempts).filter(row => row.fresh && !row.guided && !row.trial &&
      skills[row.skill].section === label).length]));
  return bySection.reading <= bySection.math ? 'reading' : 'math';
}

export function selectCoachCheck(bank, section, attempts, focus, opened = []) {
  const seen = new Set([...opened, ...attempts.map(item => item.ref.trim().toLowerCase())]);
  const pool = bank.filter(item => skills[item.skill].section === coachSections[section] && !seen.has(item.id));
  if (pool.length < 3) return [];
  const selected = [];
  const domains = new Set();
  const take = item => {
    selected.push(item);
    domains.add(skills[item.skill].domain);
  };
  for (const skill of focus.slice(0, 2)) {
    const item = pool.find(item => item.skill === skill && !selected.includes(item));
    if (item) take(item);
  }
  for (const item of pool) {
    if (selected.length >= 6) break;
    if (!domains.has(skills[item.skill].domain)) take(item);
  }
  for (const item of pool) {
    if (selected.length >= 6) break;
    if (!selected.includes(item)) take(item);
  }
  // Separate the two focus items so the set still requires a choice of method.
  return [...selected.filter((_, index) => index % 2 === 1), ...selected.filter((_, index) => index % 2 === 0)];
}

export function nextCoachAction(state, today, { active, canRetest, freshCount, canCompare = () => false, canPracticeProof = () => false, diagnosis, transfer }) {
  if (active) return { kind: 'resume' };
  const queue = coachQueue(state, today);
  if (queue.due.length) {
    const review = queue.due.find(item => canRetest(item.skill));
    return { kind: 'retest', skill: (review ?? queue.due[0]).skill, inApp: Boolean(review) };
  }
  if (typeof transfer === 'function') {
    const skill = transfer();
    if (skill) return { kind: 'mixed-transfer', skill };
  }
  if (typeof diagnosis === 'function') {
    const skill = diagnosis(queue.focus[0]);
    if (skill) return { kind: 'first-step', skill };
  }
  const patterns = pointLossPatterns(state.attempts, today);
  const method = nextMethodRepair(patterns, canCompare);
  const proofNotes = row => row.entries.filter(entry => !entry.repairedOn && ['miss', 'guess'].includes(entry.outcome));
  const proof = patterns.find(row => row.category !== 'pacing' && canPracticeProof(row.skill) && proofNotes(row).length >= 2);
  if (proof && (!method || patterns.indexOf(proof) < patterns.indexOf(method))) {
    return { kind: 'proof-repair', skill: proof.skill, count: proofNotes(proof).length,
      cause: proofNotes(proof)[0].cause };
  }
  if (method) return { kind: 'method-repair', skill: method.skill, count: method.entries.length };
  const preferred = defaultCoachSection(state, queue.section);
  const debrief = debriefRecommendation(state, today, preferred);
  if (debrief) return debrief;
  if (queue.repairs.length) return { kind: 'repair', entry: queue.repairs[0] };

  for (const section of [preferred, preferred === 'math' ? 'reading' : 'math']) {
    const count = freshCount(section, queue.focus);
    if (count) return { kind: 'fresh', section, count };
  }
  return { kind: 'official', section: preferred };
}

export function selectCrossSection(bank, attempts, focus, opened, length = 8) {
  const math = selectCoachCheck(bank, 'math', attempts, focus.filter(skill => skills[skill].section === 'Math'), opened);
  const reading = selectCoachCheck(bank, 'reading', attempts, focus.filter(skill => skills[skill].section === 'Reading and Writing'), opened);
  const count = Math.min(math.length, reading.length, Math.floor(length / 2));
  const prioritize = set => [...set].sort((a, b) => Number(focus.includes(b.skill)) - Number(focus.includes(a.skill)));
  const readingOrder = prioritize(reading);
  return prioritize(math).slice(0, count).flatMap((item, index) => [item, readingOrder[index]]);
}
