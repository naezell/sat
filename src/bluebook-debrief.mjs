import { addDays, attemptFreshness, causes, skills } from './model.mjs';

export const debriefModules = {
  'math-1': 'Math Module 1',
  'math-2': 'Math Module 2',
  'reading-1': 'Reading and Writing Module 1',
  'reading-2': 'Reading and Writing Module 2',
};

export const debriefResults = { miss: 'Missed', guess: 'Correct but guessed', slow: 'Correct but slow' };

const normal = value => value.trim().toLowerCase().replace(/\s+/g, ' ');
export const isBluebookNote = entry => /^bluebook\s*[·:]/i.test(entry.ref);
export const isDebriefPacing = entry => isBluebookNote(entry) && (entry.slow || entry.cause === 'pacing');

export function bluebookFormKey(value) {
  const text = normal(value);
  const match = text.match(/^(?:(?:bluebook|sat|practice|test|form)\s*)*0*(\d+)$/);
  return match ? String(Number(match[1])) : text;
}

function referenceKey(ref) {
  const match = ref.match(/^bluebook\s*[·:]\s*(.+?),\s*(math|reading and writing|reading|r&w)\s*(?:module\s*)?([12]),\s*q(?:uestion)?\s*(\d+)$/i);
  if (!match) return normal(ref);
  const [, form, section, module, question] = match;
  return [bluebookFormKey(form), section.toLowerCase() === 'math' ? 'math' : 'reading', module, Number(question)].join('/');
}

export function scoreValues(read) {
  const known = field => read(field) ? Number(read(field)) : null;
  let total = known('total');
  const math = known('math');
  const reading = known('reading');
  if (total === null && math !== null && reading !== null) total = math + reading;
  if (total !== null && math !== null && reading !== null && math + reading !== total) {
    throw new Error('The two section scores must add up to the total.');
  }
  if (total !== null && [math, reading].some(score => score !== null && (total - score < 200 || total - score > 800))) {
    throw new Error('The total must allow a score from 200 to 800 in each section.');
  }
  return { total, math, reading };
}

export function buildDebrief(state, input, nextId) {
  const { date, form, comparable, scores, domainResults, notes, testDay } = input;
  const hasScore = Object.values(scores).some(value => value !== null);
  if (!hasScore && !notes.length) throw new Error('Enter at least one score or one question.');
  if (!form && (notes.length || comparable)) throw new Error('Enter a Bluebook test number to identify these records.');
  if (comparable && !hasScore) throw new Error('Add a score to mark the test conditions.');
  if (hasScore && form && state.scores.some(record => record.source === 'bluebook' && record.date === date &&
      bluebookFormKey(record.form) === bluebookFormKey(form))) {
    throw new Error('This test date already has a score. Edit it in Progress, or clear the score fields to add questions.');
  }
  const seen = new Set(state.attempts.map(entry => referenceKey(entry.ref)));
  const attempts = notes.map(({ module, question, skill, outcome, cause, step }, index) => {
    const math = module.startsWith('math-');
    const section = math ? 'Math' : 'Reading and Writing';
    const position = Number(question);
    const label = 'Question ' + (index + 1);
    if (!Object.hasOwn(debriefModules, module) || !Number.isInteger(position) || position < 1 ||
        position > (math ? 22 : 27) || !Object.hasOwn(debriefResults, outcome)) {
      throw new Error(label + ' needs a module, a valid question number, and a result.');
    }
    if (skills[skill]?.section !== section) throw new Error(label + ' needs a skill from ' + section + '.');
    const ref = `Bluebook · ${form}, ${debriefModules[module]}, Q${position}`;
    const key = referenceKey(ref);
    if (seen.has(key)) throw new Error(label + ' is already in your mistake log.');
    seen.add(key);
    return { id: nextId(), date, skill, ref, outcome: outcome === 'slow' ? 'correct' : outcome,
      confidence: outcome === 'guess' ? 'low' : 'unknown', fresh: true, slow: outcome === 'slow',
      cause: Object.hasOwn(causes, cause) ? cause : '', ...(step?.trim() ? { step: step.trim().slice(0, 250) } : {}) };
  });
  return { ...state, attempts: [...state.attempts, ...attempts], scores: hasScore ?
    [...state.scores, { id: nextId(), date, source: 'bluebook', ...scores, form, comparable, ...(testDay ? { testDay } : {}), ...domainResults }] : state.scores };
}

export function debriefRecommendation(state, today, preferredSection) {
  const since = addDays(today, -21);
  const recent = attemptFreshness(state.attempts).filter(entry => entry.date >= since && entry.date <= today);
  const lessons = new Map();
  const pace = new Map();
  for (const entry of recent) {
    if (!entry.fresh || entry.guided || entry.trial || entry.repairedOn || !isBluebookNote(entry)) continue;
    if (isDebriefPacing(entry)) {
      const section = skills[entry.skill].section === 'Math' ? 'math' : 'reading';
      const lastSprint = state.runs.some(run => run.kind === (section === 'math' ? 'pacing' : 'reading') &&
        run.date >= entry.date && run.date <= today);
      if (!lastSprint) {
        const row = pace.get(section) ?? { kind: 'debrief-pacing', section, count: 0, date: '' };
        row.count++;
        row.date = entry.date > row.date ? entry.date : row.date;
        pace.set(section, row);
      }
    } else if (entry.outcome === 'miss' || entry.outcome === 'guess') {
      const rows = lessons.get(entry.skill) ?? [];
      rows.push(entry);
      lessons.set(entry.skill, rows);
    }
  }
  const guidedAfter = (skill, event) => {
    const index = state.attempts.findIndex(entry => entry.id === event.id);
    return state.attempts.slice(index + 1).some(entry => entry.skill === skill && entry.guided &&
      entry.outcome !== 'skipped' && entry.date >= event.date && entry.date <= today);
  };
  const focus = [...lessons].filter(([skill, events]) => events.length >= 2 && !guidedAfter(skill, events.at(-1)))
    .map(([skill, events]) => ({ kind: 'debrief-lesson', skill, section: skills[skill].section === 'Math' ? 'math' : 'reading',
      count: events.length, date: events.at(-1).date }));
  return [...focus, ...pace.values()].sort((a, b) => b.count - a.count ||
    Number(b.section === preferredSection) - Number(a.section === preferredSection) ||
    b.date.localeCompare(a.date) || Number(b.kind === 'debrief-lesson') - Number(a.kind === 'debrief-lesson'))[0];
}
