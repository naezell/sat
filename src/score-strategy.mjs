import { bluebookFormKey, isBluebookNote } from './bluebook-debrief.mjs';
import { addDays, attemptFreshness, domains, resources, skills } from './model.mjs';
import { bluebookCalendar, satTarget } from './official-cadence.mjs';
import { questionById } from './question-bank.mjs';
import { familyFreshAttempts } from './question-families.mjs';
import { completeScore, sectionGoals } from './score-benchmarks.mjs';
import { flexibleAllocation } from './study-allocation.mjs';
import { qualifies } from './test-day-details.mjs';

const sections = { math: 'Math', reading: 'Reading and Writing' };
const points = value => value + (value === 1 ? ' point' : ' points');
const percent = ratio => Math.round(ratio * 100) + '%';
const calendarDate = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const dateText = date => `<time datetime="${date}">${calendarDate.format(new Date(date + 'T12:00:00Z'))}</time>`;
const outcomes = ['correct', 'guess', 'miss', 'skipped'];
const strong = row => row.outcome === 'correct' && row.confidence !== 'low';
const source = row => row.source === 'official' ? 'Official SAT' : 'Bluebook';
const escaped = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

function benchmarkRows(state, today) {
  const seen = new Set();
  const exposure = [
    ...(state.officialForms ?? []).filter(row => row.status !== 'fresh'),
    ...(state.bluebookCheckpoints ?? []).map(row => ({ form: row.form, date: row.actualDate })),
    ...state.attempts.filter(isBluebookNote).flatMap(row => {
      const form = row.ref.match(/^Bluebook\s*[·:]\s*(.+?),\s*(?:Math|Reading)/i)?.[1];
      return form ? [{ form, date: row.date }] : [];
    }),
  ];
  const firstExposure = new Map();
  for (const { form, date } of exposure) {
    const key = bluebookFormKey(form);
    if (key && (!firstExposure.has(key) || date < firstExposure.get(key))) firstExposure.set(key, date);
  }
  return state.scores.filter(row => row.date <= today).sort((a, b) => a.date.localeCompare(b.date)).filter(row => {
    if (row.source !== 'bluebook') return row.source === 'official';
    const key = bluebookFormKey(row.form ?? '');
    const repeated = seen.has(key) || firstExposure.get(key) < row.date;
    seen.add(key);
    return key && !repeated && (row.testDay ? qualifies(row.testDay) : row.comparable);
  }).reverse().sort((a, b) => b.date.localeCompare(a.date) ||
    Number(b.source === 'official') - Number(a.source === 'official')).map(row => ({
    ...completeScore(row), derivedSection: row.math == null && row.reading != null && row.total != null ? 'math' :
      row.reading == null && row.math != null && row.total != null ? 'reading' : null,
  }));
}

function sectionSplit(gaps, attempts, today) {
  if (gaps.math == null && gaps.reading == null) {
    const { math } = flexibleAllocation(attempts.filter(row => !isBluebookNote(row)), today);
    return { mathShare: Math.round(math * 20) / 20, reason: 'Build a baseline with both sections.' };
  }
  if (gaps.math == null || gaps.reading == null) {
    const known = gaps.math == null ? 'reading' : 'math';
    const needsTime = gaps[known] > 0;
    const mathShare = needsTime && known === 'math' ? .55 : needsTime ? .45 : .5;
    return { mathShare, reason: needsTime ? `Give ${sections[known]} a small lead while you get a benchmark for the other section.` :
      'Keep both sections in rotation while you get the missing benchmark.' };
  }
  const difference = gaps.math - gaps.reading;
  const mathShare = Math.round((.5 + .2 * difference / Math.max(40, gaps.math + gaps.reading)) * 20) / 20;
  const section = mathShare > .5 ? sections.math : sections.reading;
  return { mathShare, reason: mathShare === .5 ? 'Give both sections similar study time.' :
    `Start with ${section}, which has farther to go toward your section goal.` };
}

function evidenceRows(attempts, today) {
  const since = addDays(today, -27);
  return familyFreshAttempts(attemptFreshness(attempts.filter(row => row.date <= today)), questionById)
    .filter(row => row.date >= since && row.fresh && !row.guided && !row.trial && !row.hintsUsed && !row.setupShown);
}

function matchedPractice(prior, current) {
  const byType = sample => {
    const groups = new Map();
    for (const row of sample) {
      if (!['Easy', 'Medium', 'Hard'].includes(row.level)) continue;
      const key = row.skill + '/' + row.level;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(row);
    }
    return groups;
  };
  const earlier = byType(prior);
  let before = 0, after = 0, size = 0;
  for (const [key, rows] of byType(current)) {
    const n = Math.min(rows.length, earlier.get(key)?.length ?? 0);
    if (!n) continue;
    before += earlier.get(key).slice(-n).filter(strong).length;
    after += rows.slice(-n).filter(strong).length;
    size += n;
  }
  return { before, after, size };
}

function practiceSummary(rows, key, today, benchmarks, anchor) {
  const section = sections[key];
  const middle = addDays(today, -13);
  const practice = rows.filter(row => skills[row.skill].section === section &&
    row.timed && !row.assignmentId && !/^Official bank\s*[·:]/i.test(row.ref) && !isBluebookNote(row) && outcomes.includes(row.outcome));
  const prior = practice.filter(row => row.date < middle);
  const current = practice.filter(row => row.date >= middle);
  const tally = sample => {
    const n = sample.length;
    if (!n) return 'no timed questions';
    return `${sample.filter(strong).length}/${n} correct without a guess flag`;
  };
  const previousBenchmark = anchor && benchmarks.find(row => row.source === anchor.source && row.date < anchor.date && row[key] != null);
  const change = previousBenchmark ? anchor[key] - previousBenchmark[key] : 0;
  const benchmark = previousBenchmark ? `<br>${source(anchor)} · ${previousBenchmark[key]} on ${dateText(previousBenchmark.date)} to ${anchor[key]} on ${dateText(anchor.date)}` : '';
  const { before, after, size } = matchedPractice(prior, current);
  const samePeriod = previousBenchmark?.date >= addDays(today, -27) && previousBenchmark.date < middle && anchor.date >= middle;
  const differing = samePeriod && change * (after - before) < 0 ? ' The practice and benchmark results moved in different directions.' : '';
  const comparison = size >= 8 ? `<br>Matched by skill and difficulty · ${before}/${size} to ${after}/${size}.${differing}` :
    prior.length && current.length ? '<br>Too few questions matched by skill and difficulty to judge a trend.' : '';
  return `<li><strong>${section}</strong><br>Earlier 14 days · ${tally(prior)}<br>Latest 14 days · ${tally(current)}${comparison}${benchmark}</li>`;
}

const repair = {
  pacing: ['Pacing', 'Flag a question that stalls you, then return after reaching the end.', 'accuracy', 'Practice flag and return'],
  checking: ['Checking', 'Reread what the question asks for and verify your answer against that request.', 'accuracy', 'Practice a checking routine'],
  target: ['Wrong quantity', 'Write down the quantity requested before solving and compare it with your answer.', 'precision', 'Practice checking the requested quantity'],
  sign: ['Sign or direction', 'Estimate whether the answer should be positive or negative, then check the sign before submitting.', 'precision', 'Practice checking signs'],
  entry: ['Calculator entry', 'Compare your calculator entry with the original expression and check parentheses.', 'desmos', 'Practice calculator entry'],
  boundary: ['Clause boundaries', 'Check whether each side can stand alone before you choose punctuation.', 'clinic', 'Practice clause boundaries'],
  scope: ['Evidence scope', 'Check whether the answer makes a broader claim than the evidence supports.', 'clinic', 'Practice checking evidence'],
  relationship: ['Relationship between ideas', 'Name the relationship between the ideas before reading the answer choices.', 'clinic', 'Practice reasoning from the text'],
  setup: ['Setup or interpretation', 'Write the first step or what the passage must prove before trying to finish the question.', 'lab', 'Try a first-step check'],
  method: ['Method or calculator choice', 'Work the same question with and without the calculator, then test the faster method on a fresh one.', 'desmos', 'Practice choosing a method'],
  evidence: ['Evidence check', 'Point to the words or values that support your answer before submitting.', 'clinic', 'Practice checking evidence'],
};
const mistake = row => !strong(row) || row.slow || row.pace?.before === 'miss' || row.pace?.before === 'blank' ||
  (row.checkIssue && row.checkIssue !== 'none');

function mistakeType(row) {
  if (row.cause === 'concept') return 'concept';
  if (Object.hasOwn(repair, row.checkIssue)) return row.checkIssue;
  if (row.cause === 'execution') return 'checking';
  if (Object.hasOwn(repair, row.cause)) return row.cause;
  if (row.paceNote === 'calculator') return 'method';
  if (Object.hasOwn(repair, row.paceNote)) return row.paceNote;
  if (row.outcome === 'skipped' || row.slow || row.pace?.before === 'blank') return 'pacing';
  if (row.pace?.before === 'miss' || (!strong(row) && row.blindCorrect === true)) return 'checking';
  return 'unknown';
}

function skillPriorities(rows, benchmarks, mathShare, today) {
  const evidence = new Map();
  const latestReport = benchmarks.find(row => Object.keys(row.domainSignals ?? {}).length);
  const domainsSeen = new Set();
  for (const row of rows) {
    if (!outcomes.includes(row.outcome) && row.outcome !== 'help') continue;
    // An untimed blank without a logged reason gives little information about the skill.
    if (row.outcome === 'skipped' && !row.timed && !isBluebookNote(row) && !row.cause) continue;
    const stat = evidence.get(row.skill) ?? { skill: row.skill, total: 0, patterns: new Map(), last: '' };
    evidence.set(row.skill, stat);
    stat.total += Number(!isBluebookNote(row));
    if (!mistake(row) || (row.repairedOn && row.repairedOn <= today)) continue;
    const type = mistakeType(row);
    stat.patterns.set(type, (stat.patterns.get(type) ?? 0) + 1);
    stat.last = row.date;
  }
  const ranked = [...evidence.values()].filter(row => row.patterns.size).map(row => {
    const issues = [...row.patterns.values()].reduce((sum, count) => sum + count, 0);
    const share = skills[row.skill].section === sections.math ? mathShare : 1 - mathShare;
    const report = latestReport?.domainSignals?.[skills[row.skill].domain] === 'focus';
    return { ...row, priority: share * (issues + issues / (row.total + issues + 2) + Number(report) * .5) };
  }).sort((a, b) => b.priority - a.priority || b.last.localeCompare(a.last) || a.skill.localeCompare(b.skill));
  for (const row of ranked) domainsSeen.add(skills[row.skill].domain);
  for (const [domain, signal] of Object.entries(latestReport?.domainSignals ?? {})) {
    if (signal !== 'focus' || domainsSeen.has(domain) || !Object.hasOwn(domains, domain)) continue;
    const skill = Object.keys(domains[domain].skills).find(id => !evidence.has(id));
    if (skill) ranked.push({ skill, domain });
  }
  return ranked.slice(0, 3);
}

function priorityView({ skill, domain, patterns }) {
  const title = `<strong>${skills[skill].label}</strong> · ${skills[skill].section}`;
  const lesson = `<button class="btn quiet" data-action="show-lesson" data-skill="${skill}" type="button">Open the skill lesson</button>`;
  if (domain) return `<li>${title}<p>Your ${domains[domain].name} report suggests a check here. Try a fresh question to see which step needs work.</p><a href="#lab">Open first-step checks</a></li>`;
  const concept = patterns.get('concept') ?? 0;
  const recoverable = [...patterns].filter(([type]) => Object.hasOwn(repair, type)).sort((a, b) => b[1] - a[1])[0];
  const uncertain = patterns.get('unknown') ?? 0;
  const parts = [];
  if (recoverable) {
    const [type, count] = recoverable;
    const [label, cue, route, action] = repair[type];
    parts.push(`<p>${label} · ${count} ${count === 1 ? 'question' : 'questions'}. ${cue} <a href="#${route}">${action}</a>.</p>`);
  }
  if (concept) parts.push(`<p>Concept difficulty · ${concept} ${concept === 1 ? 'question' : 'questions'}. Work through an example, then solve a fresh one on your own.</p>${lesson}`);
  if (uncertain && !parts.length) parts.push(`<p>${uncertain} ${uncertain === 1 ? 'question caused' : 'questions caused'} trouble. Try a fresh first-step check and record where you get stuck. <a href="#lab">Open first-step checks</a>.</p>`);
  return `<li>${title}${parts.join('')}</li>`;
}

function fullPractice(state, today, benchmarks) {
  const target = satTarget(state);
  if (target === today) return '<p>Today is your SAT. Check your routine and what to bring.</p><a href="#playbook">Open the test-day playbook</a>';
  if (target < today) return '<p>Set your next SAT date to schedule another full practice.</p><a href="#calendar">Open SAT calendar</a>';
  const latestBluebook = [
    ...state.scores.filter(row => row.source === 'bluebook').map(row => row.date),
    ...(state.bluebookCheckpoints ?? []).map(row => row.actualDate),
    ...(state.officialForms ?? []).filter(row => row.status === 'completed').map(row => row.date),
  ].filter(date => date <= today).sort().at(-1);
  const earliest = [today, state.study?.deferredUntil, latestBluebook && addDays(latestBluebook, 7)].filter(Boolean).sort().at(-1);
  const cutoff = addDays(target, -7);
  const slots = bluebookCalendar(state, target);
  const pending = slots.find(row => row.record?.actualDate <= today && !row.record.debriefedAt);
  const debrief = pending ? '<p><a href="#debrief">Debrief your completed sitting</a> before the next full test.</p>' : '';
  const final = slots.at(-1).record;
  const completedFinal = final?.actualDate <= today && final.actualDate >= addDays(target, -21);
  const nextSlot = slots.find(row => !row.record && row.date >= earliest && row.date <= cutoff);
  const latestBenchmark = benchmarks[0];
  const recent = latestBenchmark?.date >= addDays(today, -20);
  // Start sooner when there is no recent benchmark and the next calendar slot is still far out.
  let next = nextSlot && (recent || nextSlot.date <= addDays(earliest, 14)) ? nextSlot.date :
    !recent ? earliest : null;
  if (next && !completedFinal) {
    while (next <= cutoff && state.restDays?.[next]?.resting) next = addDays(next, 1);
    if (next <= cutoff) return `${debrief}<p><strong>${dateText(next)}</strong> · Use an unused form in one sitting with test-day timing and breaks.</p>
      <div class="actions"><a href="${resources.bluebook}">Open Bluebook</a><a href="#calendar">See SAT calendar</a></div>`;
  }
  return `${debrief}<p>${completedFinal ? 'Your final practice sitting is recorded. Use shorter sets to check your focus skills.' :
    earliest > cutoff ? 'The last week before the SAT is for short review and your test-day routine.' :
    'Keep working on your focus skills until your next benchmark.'}</p><a href="#calendar">See SAT calendar</a>`;
}

function benchmarkView(benchmarks, anchors, goals) {
  const latest = ['official', 'bluebook'].map(type => benchmarks.find(row => row.source === type)).filter(Boolean);
  const sittings = latest.map(row => {
    const name = row.source === 'bluebook' ? `Qualifying Bluebook · ${escaped(row.form)}` : source(row);
    const breakdown = `${row.math ?? '—'} Math / ${row.reading ?? '—'} Reading and Writing`;
    return `<li><strong>${name}</strong> · ${dateText(row.date)}<br>${row.total == null ? '' : row.total + ' total · '}${breakdown}</li>`;
  });
  const gaps = Object.entries(sections).map(([key, section]) => {
    const row = anchors[key];
    const gap = row ? goals[key] - row[key] : null;
    const result = !row ? 'No section score recorded' : gap > 0 ? `${points(gap)} to go` : gap < 0 ? `${points(-gap)} above goal` : 'On goal';
    return `<li><strong>${section} goal · ${goals[key]}</strong><br>${result}${row ?
      ` · ${row[key]} on ${source(row)}, ${dateText(row.date)}${row.derivedSection === key ? ' (calculated from the total)' : ''}` : ''}</li>`;
  });
  return `<ul class="line-list">${gaps.join('')}</ul>
    ${sittings.length ? `<details><summary>Latest benchmark sittings</summary><ul class="line-list">${sittings.join('')}</ul></details>` :
      '<p>Add an Official SAT score or a Bluebook score from your first full, timed sitting.</p>'}
    <div class="actions"><a href="#progress">Update your score or goals</a><a href="#debrief">Log a Bluebook sitting</a></div>`;
}

export function scoreStrategy(state, today) {
  const benchmarks = benchmarkRows(state, today);
  const goals = sectionGoals(state);
  const anchors = Object.fromEntries(Object.keys(sections).map(key => [key, benchmarks.find(row => row[key] != null)]));
  const gaps = Object.fromEntries(Object.entries(anchors).map(([key, row]) => [key, row ? Math.max(0, goals[key] - row[key]) : null]));
  const { mathShare, reason } = sectionSplit(gaps, state.attempts, today);
  const rows = evidenceRows(state.attempts, today);
  const priorities = skillPriorities(rows, benchmarks, mathShare, today);
  return { mathShare, priorities: priorities.map(row => row.skill), html: `<section class="card speed-panel score-strategy">
    <h2>Score strategy</h2>
    ${benchmarkView(benchmarks, anchors, goals)}
    <h3>Where to spend your study time</h3>
    <p><strong>${percent(mathShare)} Math · ${percent(1 - mathShare)} Reading and Writing</strong><br>${reason}</p>
    ${priorities.length ? `<ul class="line-list">${priorities.map(priorityView).join('')}</ul>` :
      '<p>Try a short timed set in each section to find your starting skills. <a href="#today">Open today’s practice</a>.</p>'}
    <details><summary>Compare recent timed practice</summary>
      <ul class="line-list">${Object.keys(sections).map(key => practiceSummary(rows, key, today, benchmarks, anchors[key])).join('')}</ul>
      <p>These sets can vary in difficulty. Use a fresh Bluebook sitting or Official SAT score to check progress toward your score goals.</p>
    </details>
    <h3>Next full Bluebook practice</h3>
    ${fullPractice(state, today, benchmarks)}
  </section>` };
}
