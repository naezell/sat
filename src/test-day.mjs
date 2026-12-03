import { addDays, bluebookTrend, skills } from './model.mjs';

import { bluebookFormKey, isDebriefPacing } from './bluebook-debrief.mjs';
import { qualifies } from './test-day-details.mjs';

const sectionScore = (row, section) => row?.[section] ?? (Number.isInteger(row?.total) &&
  Number.isInteger(row[section === 'math' ? 'reading' : 'math']) ?
  row.total - row[section === 'math' ? 'reading' : 'math'] : null);
const delta = (left, right) => Number.isInteger(left) && Number.isInteger(right) ? left - right : null;
const compare = (official, practice) => ({
  total: delta(official?.total, practice.total),
  math: delta(sectionScore(official, 'math'), sectionScore(practice, 'math')),
  reading: delta(sectionScore(official, 'reading'), sectionScore(practice, 'reading')),
});

export function testDayReport(state, today) {
  const scores = state.scores.filter(row => row.date <= today);
  const verified = bluebookTrend(scores).filter(row => qualifies(row.testDay));
  const recent = verified.slice(-2).reverse();
  const official = scores.filter(row => row.source === 'official').reverse()
    .sort((a, b) => b.date.localeCompare(a.date))[0];
  // Pair a real sitting only with earlier full benchmarks within the preceding six weeks.
  const matched = official ? verified.filter(row => row.date < official.date && row.date >= addDays(official.date, -42))
    .reverse().map(row => ({ row, differences: compare(official, row) })) : [];
  const matchedForms = new Set(matched.map(({ row }) => row.date + '/' + bluebookFormKey(row.form)));
  const notes = state.attempts.filter(note => {
    const form = note.ref.match(/^bluebook\s*[·:]\s*(.+?),/i)?.[1];
    return form && matchedForms.has(note.date + '/' + bluebookFormKey(form));
  });
  const sections = ['math', 'reading'].map(key => {
    const section = key === 'math' ? 'Math' : 'Reading and Writing';
    const differences = matched.map(pair => pair.differences[key]).filter(Number.isInteger);
    const records = notes.filter(note => skills[note.skill]?.section === section);
    const pace = records.filter(isDebriefPacing).length;
    const guesses = records.filter(note => note.outcome === 'guess').length;
    const missed = new Map();
    for (const note of records.filter(note => note.outcome === 'miss' || note.outcome === 'guess')) {
      missed.set(note.skill, (missed.get(note.skill) ?? 0) + 1);
    }
    const focus = [...missed].sort((a, b) => b[1] - a[1])[0];
    return { key, section, count: differences.length, pace, guesses,
      low: differences.length ? Math.min(...differences) : null,
      high: differences.length ? Math.max(...differences) : null,
      focus: focus ? { skill: focus[0], count: focus[1] } : null };
  });
  const relevant = official ? [official, ...matched.map(pair => pair.row)] : recent;
  const debrief = relevant.find(row => row.testDay?.issues.some(issue => issue !== 'none'));
  const reported = debrief?.testDay.section;
  const differences = matched[0]?.differences;
  const section = ['math', 'reading'].includes(reported) ? reported :
    differences?.math < 0 && (differences.reading === null || differences.math < differences.reading) ? 'math' :
    differences?.reading < 0 && (differences.math === null || differences.reading < differences.math) ? 'reading' : '';
  const priority = sections.find(row => row.key === section);
  const issues = debrief?.testDay.issues ?? [];
  const cue = issues.includes('device') ? 'Run Bluebook’s device and exam setup before your next rehearsal.' :
    issues.includes('stuck') || issues.includes('rushed') ? 'Use a recovery sprint to rehearse moving on, returning, and checking the answer you changed.' :
    issues.includes('focus') ? 'Rehearse both sections in one sitting, with the scheduled break, and note the first module where focus faded.' :
    issues.includes('nerves') ? 'Before the next timed rehearsal, choose a brief reset and one first move you can return to if you get stuck.' :
    priority?.pace ? 'Try a timed recovery sprint and compare how many questions you answer on the second pass.' :
    priority?.focus ? `Practice ${skills[priority.focus.skill].label.toLowerCase()}, then try fresh official questions under a timer.` :
    matched.length ? 'Review the section results and choose one recurring mistake to check again on fresh official questions.' :
    'Take an unused Bluebook form under test-day conditions and save the result.';
  return { official, recent, matched, sections, atGoal: recent.length === 2 && recent.every(row => row.total >= state.goal),
    excluded: scores.filter(row => row.source === 'bluebook').length - verified.length, section, cue,
    followUp: gapFollowUp(state, { official, matched, section, priority, issues, today }) };
}

function gapFollowUp(state, { official, matched, section, priority, issues, today }) {
  if (!matched.length) return {
    activity: 'bluebook', hypothesis: 'There are no comparable sittings for this score gap yet.',
    measure: 'Save a fresh Bluebook sitting under test-day conditions to establish a benchmark.',
  };
  if (issues.includes('device')) return {
    activity: 'device', hypothesis: 'The debrief points to a device or setup interruption.',
    measure: 'Confirm the exam setup and finish a fresh Bluebook sitting without a device interruption.',
  };
  if (issues.includes('focus') || issues.includes('nerves')) return {
    activity: 'bluebook', hypothesis: 'The debrief suggests that focus or nerves may have affected the sitting.',
    measure: 'Use your test-day routine, then record whether the same disruption recurs and in which module.',
  };
  const label = section === 'math' ? 'Math' : 'Reading and Writing';
  if (section && (issues.some(issue => ['stuck', 'rushed'].includes(issue)) || priority?.pace)) {
    const kind = section === 'math' ? 'hard-math' : 'reading-module';
    const opened = section === 'math' ? state.hardMathOpened === true : state.readingModuleOpened?.includes('hard');
    const last = state.runs.filter(row => row.date >= official.date && row.date <= today &&
      row.kind === kind && !row.repeated && (section === 'math' || row.readingForm === 'hard'))
      .sort((a, b) => a.date.localeCompare(b.date)).at(-1);
    const records = last ? state.attempts.filter(row => row.id.startsWith(last.id + '-') && row.fresh && row.timed && !row.trial) : [];
    const threshold = Math.ceil(records.length * .75);
    return { activity: opened || last ? 'bluebook' : kind, section,
      hypothesis: `Timing may be limiting ${label}. The debrief reported rushing, getting stuck, or slow answers.`,
      measure: 'Count blanks in the final quarter and see whether flagging and returning recovers answers.',
      observed: records.length ? { date: last.date, total: records.length,
        blank: records.filter(row => row.outcome === 'skipped').length,
        lateBlank: records.slice(threshold).filter(row => row.outcome === 'skipped').length } : null,
    };
  }
  if (priority?.focus && priority.focus.count >= 2) return {
    activity: 'lesson', section, skill: priority.focus.skill,
    hypothesis: `${skills[priority.focus.skill].label} may be a recurring weakness. The linked notes record ${priority.focus.count} misses or guesses.`,
    measure: 'Take the delayed mixed check on an unfamiliar question family and record whether you can answer under time without guessing.',
  };
  return {
    activity: 'bluebook',
    hypothesis: 'The linked records give too little evidence to attribute the gap to timing or a particular skill.',
    measure: 'On a fresh Bluebook sitting, log up to three questions that you missed, guessed on, or found slow.',
  };
}

export function repeatedTestDayIssues(state, today) {
  const past = state.scores.filter(row => row.date <= today);
  const eligible = [...past.filter(row => row.source === 'official'),
    ...bluebookTrend(past).filter(row => qualifies(row.testDay))].filter(row => row.date >= addDays(today, -90));
  const groups = new Map();
  const seen = new Set();
  const sorted = eligible.sort((a, b) => b.date.localeCompare(a.date));
  for (const row of sorted) {
    const key = row.source === 'official' ? 'official/' + row.date : 'bluebook/' + row.form.trim().toLowerCase();
    if (seen.has(key) || key.endsWith('/')) continue;
    seen.add(key);
    for (const issue of row.testDay?.issues ?? []) {
      const section = row.testDay.section;
      if (issue === 'none' || !['math', 'reading'].includes(section)) continue;
      const module = row.testDay.module ?? '';
      const groupKey = [section, module, issue].join('/');
      const group = groups.get(groupKey) ?? { section, module, issue, count: 0, last: row.date };
      group.count++;
      groups.set(groupKey, group);
    }
  }
  return [...groups.values()].filter(group => group.count >= 2).sort((a, b) => b.count - a.count || b.last.localeCompare(a.last));
}

export function recoveryTrend(runs, section, today) {
  const last = runs.filter(row => row.date <= today && row.accuracy?.form === 'recovery' &&
    row.accuracy.section === section && row.accuracy.reviewed && !row.repeated)
    .sort((a, b) => a.date.localeCompare(b.date)).slice(-2);
  return last.map(row => ({ date: row.date, blank: row.accuracy.blank, reversed: row.accuracy.reversed, recovered: row.accuracy.recovered }));
}
