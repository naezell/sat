import { questionFigure } from './question-figures.mjs';
import { addDays, attemptFreshness, causes, confidence, getReviews, grade, outcomes, skills } from './model.mjs';
import { repairCandidates, repairCues } from './coach.mjs';
import { checkIssues } from './accuracy-practice.mjs';
import { practiceExposure } from './daily-session.mjs';
import { lessons } from './lessons.mjs';
import { mistakePatterns } from './mistake-patterns.mjs';
import { familyFreshAttempts } from './question-families.mjs';
import { diagnosisItems } from './skill-lab.mjs';
import { paceCauses, speedSections } from './speed-coach.mjs';

const recentDays = 30;
const delayedDays = 2;
const difficulties = { Unknown: 0, Easy: 1, Medium: 2, Hard: 3 };
const retentionLabels = {
  'needs-review': 'Ready to review',
  'needs-check': 'Needs a delayed check',
  held: 'Held on a delayed check',
  recurred: 'Difficulty recurred',
};
const findings = {
  'setup-helped': 'You solved this after seeing the setup. Practice choosing the first move.',
  'needs-followup': 'The setup alone did not lead to a correct answer. Check the steps that follow it.',
  unresolved: 'The first-step check did not isolate where you got stuck.',
};
const issueCauses = { target: 'setup', sign: 'execution', entry: 'execution', boundary: '',
  scope: 'setup', relationship: 'setup' };
const paceCategories = { setup: 'setup', method: 'method', calculator: 'method', evidence: 'setup',
  checking: 'execution', pacing: 'pacing' };
const taggedPatterns = {
  'inferences:scope': 'claim-scope',
  'boundaries:boundary': 'clause-boundary',
  'linearFunctions:target': 'requested-value',
};
const patternByItem = new Map(Object.values(mistakePatterns)
  .flatMap(pattern => [[pattern.practice.id, pattern], [pattern.check.id, pattern]]));

// These links describe a move the target can require. A student needs evidence on both skills.
const foundations = {
  systems: [['linear', 'Isolate a variable before substituting it into the other equation.']],
  nonlinearEq: [['equivalent', 'Rewrite the equation in an equivalent form before finding its roots.']],
  nonlinearFn: [['equivalent', 'Rewrite the expression so you can recognize features such as roots or a vertex.']],
  linearFunctions: [['linearTwo', 'Identify the slope and starting value before interpreting the function.']],
  percentages: [['rates', 'Express the comparison as a ratio to the original amount.']],
  trig: [['triangles', 'Identify the parts of the triangle before choosing a trig ratio.']],
  circles: [['triangles', 'Use the angle relationships in a triangle formed by radii or chords when the question calls for it.']],
};

const esc = (value = '') => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);
const dateFormatter = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const dateText = date => dateFormatter.format(new Date(date + 'T12:00:00Z'));
const time = date => `<time datetime="${esc(date)}">${esc(dateText(date))}</time>`;
const button = (action, label, { id, skill } = {}) =>
  `<button type="button" class="btn quiet" data-action="${action}"${id ? ` data-id="${esc(id)}"` : ''}${skill ? ` data-skill="${esc(skill)}"` : ''}>${esc(label)}</button>`;

const normalizedRef = row => row.ref.trim().toLowerCase();
const independent = row => row.fresh && !row.trial && !row.guided && !row.hintsUsed && !row.setupShown;
const didRecover = (row, item) => row.outcome === 'correct' &&
  (row.pace?.before === 'miss' || Boolean(item && row.initialResponse && !grade(item, row.initialResponse)));
const errorOutcome = row => ['miss', 'guess', 'help'].includes(row.outcome) || row.confidence === 'low';
const isSkip = row => row.outcome === 'skipped';
const isMistake = row => errorOutcome(row) || isSkip(row) || row.slow || row.diagnosis === 'needs-followup' ||
  Boolean(row.diagnosis === 'setup-helped' || Object.hasOwn(checkIssues, row.checkIssue) && row.checkIssue !== 'none' ||
    row.paceNote || row.cause === 'pacing' || row.recovered);

function describe(row, item) {
  const issue = Object.hasOwn(issueCauses, row.checkIssue) ? row.checkIssue : '';
  const pace = Object.hasOwn(paceCauses, row.paceNote) ? paceCauses[row.paceNote] : undefined;
  const loggedCause = Object.hasOwn(causes, row.cause) ? row.cause : '';
  const cause = loggedCause ||
    (row.diagnosis === 'setup-helped' ? 'setup' : issueCauses[issue] || paceCategories[row.paceNote]) || '';
  const pattern = patternByItem.get(normalizedRef(row)) ?? mistakePatterns[taggedPatterns[row.skill + ':' + issue]];
  const evidence = [];
  if (loggedCause) evidence.push('Logged cause · ' + causes[loggedCause]);
  if (issue) evidence.push('Error tag · ' + checkIssues[issue]);
  if (pace) evidence.push('Pacing note · ' + pace.label);
  if (Object.hasOwn(findings, row.diagnosis)) evidence.push(findings[row.diagnosis]);
  if (isSkip(row)) evidence.push(row.pace?.visited ? 'You opened this question and left it unanswered.' :
    row.pace ? 'You did not reach this question.' : 'No answer was recorded.');
  if (row.recovered) evidence.push('You corrected the answer during the practice set.');
  if (row.slow && !pace && !row.cause) evidence.push(item && row.timed ? 'Flagged during timed practice.' : 'Marked as taking too long.');
  if (!cause && !issue && !row.diagnosis && errorOutcome(row) && !isSkip(row)) {
    evidence.push('Cause still unclear. Try the question again and identify the first step that went off track.');
  }
  const response = row.recovered ? row.initialResponse : row.response;
  const index = typeof response === 'string' && /^\d+$/.test(response) ? Number(response) : -1;
  const choiceReason = item?.choices && index !== item.answer && item?.choiceReasons?.[index];
  return { cause, loggedCause, pattern, evidence, choiceReason,
    ...(choiceReason && item.choices[index] ? { choice: item.choices[index] } : {}),
    cue: row.cue || pattern?.cue || pace?.cue || repairCues[cause] || (isSkip(row) && row.timed ? repairCues.pacing : '') };
}

function delayedEvidence(rows, today) {
  const bySkill = new Map();
  const evidence = new Map();
  for (const row of rows.toReversed()) {
    const record = bySkill.get(row.skill) ?? { passes: [], lastDifficulty: undefined };
    if (isMistake(row)) {
      const correctedOn = row.repairedOn && row.repairedOn <= today ? row.repairedOn : undefined;
      const start = correctedOn ?? row.date;
      const due = addDays(start, delayedDays);
      const pass = record.passes[difficulties[row.level] ?? 0];
      const delayedPass = pass?.date >= due ? pass : undefined;
      const laterDifficulty = record.lastDifficulty?.date > start ? record.lastDifficulty : undefined;
      const recurred = laterDifficulty && (!delayedPass || laterDifficulty.date >= delayedPass.date);
      evidence.set(row.id, recurred ? { status: 'recurred', attempt: laterDifficulty } :
        delayedPass ? { status: 'held', attempt: delayedPass } :
        correctedOn ? { status: 'needs-check', due } : { status: 'needs-review' });
    }
    if (row.independent && row.timed) {
      const hadDifficulty = !isSkip(row) && (errorOutcome(row) || row.recovered);
      if (hadDifficulty) {
        if (!record.lastDifficulty) record.lastDifficulty = row;
      } else if (row.outcome === 'correct' && !row.slow && !row.paceNote && !row.cause &&
          (!row.checkIssue || row.checkIssue === 'none')) {
        const rank = difficulties[row.level] ?? 0;
        for (let threshold = 0; threshold <= rank; threshold++) {
          record.passes[threshold] ??= row;
        }
      }
    }
    bySkill.set(row.skill, record);
  }
  return evidence;
}

export function mistakeNotebook(state, today, lookup = {}) {
  const attempts = state.attempts.filter(row => row.date <= today)
    .sort((a, b) => a.date.localeCompare(b.date) || (a.sequenceAt ?? 0) - (b.sequenceAt ?? 0));
  const rows = familyFreshAttempts(attemptFreshness(attempts), lookup).filter(row => !row.trial).map(row => {
    const ref = normalizedRef(row);
    const item = Object.hasOwn(lookup, ref) && lookup[ref]?.skill === row.skill ? lookup[ref] : undefined;
    return { ...row, item, recovered: didRecover(row, item), independent: independent(row) };
  });
  const retention = delayedEvidence(rows, today);
  const entries = rows.filter(isMistake).toReversed().map(row => ({
    ...row, ...describe(row, row.item), retention: retention.get(row.id),
  }));
  const recent = entries.filter(row => row.independent && row.date >= addDays(today, -recentDays));
  const groups = new Map();
  const missed = new Map();
  for (const row of recent) {
    if (row.outcome === 'miss') {
      const bucket = missed.get(row.skill) ?? [];
      bucket.push(row);
      missed.set(row.skill, bucket);
    }
    const issue = Object.hasOwn(issueCauses, row.checkIssue) ? row.checkIssue : '';
    const label = row.loggedCause ? causes[row.loggedCause] :
      issue ? checkIssues[issue] : causes[row.cause];
    if (!label) continue;
    const key = row.skill + '/' + label;
    const group = groups.get(key) ?? { skill: row.skill, cause: row.cause, label, rows: [] };
    group.rows.push(row);
    groups.set(key, group);
  }
  const patterns = [...groups.values()].filter(group => group.rows.length >= 2).sort((a, b) =>
    b.rows.length - a.rows.length || b.rows[0].date.localeCompare(a.rows[0].date));
  const prerequisites = Object.entries(foundations).flatMap(([skill, candidates]) => {
    const target = missed.get(skill) ?? [];
    if (target.length < 2) return [];
    return candidates.flatMap(([prior, move]) => {
      const foundation = (missed.get(prior) ?? []).filter(row => ['Easy', 'Medium'].includes(row.level) &&
        (!row.cause || row.cause === 'concept' || row.cause === 'setup'));
      if (foundation.length < 2 || foundation[0].retention.status === 'held') return [];
      return [{ skill, prior, move, target, foundation }];
    });
  });
  return { entries, patterns, prerequisites };
}

const sections = { math: 'Math', reading: 'Reading and Writing' };
const filterGroups = {
  Section: Object.fromEntries(Object.entries(sections).map(([key, value]) => ['section:' + key, value])),
  Skill: Object.fromEntries(Object.entries(skills).map(([key, value]) => ['skill:' + key, value.label])),
  Cause: Object.fromEntries([...Object.entries(causes), ['unknown', 'Cause still unclear']].map(([key, value]) =>
    ['cause:' + key, value])),
  'Review status': Object.fromEntries(Object.entries(retentionLabels).map(([key, value]) => ['status:' + key, value])),
};
const filters = Object.assign({ all: 'All mistakes' }, ...Object.values(filterGroups));

function matches(row, filter) {
  const [type, value] = filter.split(':');
  if (type === 'section') return skills[row.skill].section === sections[value];
  if (type === 'skill') return row.skill === value;
  if (type === 'cause') return (row.cause || 'unknown') === value;
  if (type === 'status') return row.retention.status === value;
  return true;
}

function nextPractice(row, options) {
  const { skill, pattern } = row;
  const { availableLab } = options;
  if (pattern && availableLab.has(pattern.practice.id)) {
    return button('practice-mistake-pattern', pattern.label, { id: pattern.id });
  }
  if (row.checkIssue === 'entry' || row.paceNote === 'calculator') {
    return '<a class="btn quiet" href="#precision">Open precision drills</a>';
  }
  if (row.cause === 'pacing' || isSkip(row) && row.timed && !row.pace?.visited) {
    const kind = skills[skill].section === sections.math ? 'math' : 'reading';
    return `<a class="btn quiet" href="#speed">Practice ${esc(speedSections[kind].label)} pacing</a>`;
  }
  if (row.cause === 'setup' && availableLab.has(skill)) {
    return button('start-first-step', 'Practice choosing the first step', { skill });
  }
  if (row.cause === 'method' && skills[skill].section === sections.math) {
    return '<a class="btn quiet" href="#desmos">Compare algebra and Desmos methods</a>';
  }
  if (Object.hasOwn(lessons, skill)) {
    return button('show-lesson', 'Open the skill lesson', { skill });
  }
  return button('assign-official', 'Find official practice for this skill', { skill });
}

function retentionDetail(row, options) {
  const { status, attempt } = row.retention;
  if (status === 'held') {
    return `You answered ${esc(attempt.ref)} correctly on ${time(attempt.date)}, on a fresh timed question for this skill.`;
  }
  if (status === 'recurred') {
    return `A later fresh timed question for this skill needs attention. ${esc(attempt.ref)} · ${time(attempt.date)}.`;
  }
  if (status === 'needs-check') {
    const checkDate = nextCheckDate(row, options);
    return checkDate > options.today ? `Try a fresh timed question on or after ${time(checkDate)}.` :
      'Try a fresh timed question at the same difficulty or harder.';
  }
  return 'Review the question and choose a cue to use next time.';
}

function nextCheckDate(row, options) {
  const { due } = row.retention;
  const scheduled = options.reviews.get(row.skill)?.due;
  return scheduled > due ? scheduled : due;
}

function entryView(row, options) {
  const { status } = row.retention;
  const verify = status === 'needs-check' && nextCheckDate(row, options) <= options.today ?
    options.canRetest(row.skill, row.level) ? button('retest', 'Start a fresh timed check', { skill: row.skill }) :
      button('assign-official', 'Find a fresh official question', { skill: row.skill }) : '';
  const review = options.repairs.has(row.id) ? button('repair-question', 'Review this question', { id: row.id }) : '';
  return `<li class="notebook-entry">
    <div class="row wrap"><div><h3>${esc(skills[row.skill].label)}</h3>
      <p class="muted small">${esc(row.ref)} · ${time(row.date)} · ${esc(row.level ?? 'Unknown')} difficulty${row.fresh ? '' : ' · Repeat'}</p></div>
      <span class="tag ${status === 'held' ? 'good' : 'warm'}">${esc(retentionLabels[status])}</span></div>
    <p class="muted small">${esc(outcomes[row.outcome])} · ${esc(confidence[row.confidence] ?? confidence.unknown)} confidence${row.repairedOn && row.repairedOn <= options.today ? ` · Reviewed ${time(row.repairedOn)}` : ''}</p>
    ${row.evidence.map(evidence => `<p>${esc(evidence)}</p>`).join('')}
    ${row.blindCorrect === true ? '<p>You got it right on the second try before seeing the solution.</p>' :
      row.blindCorrect === false ? '<p>The second try still needed correction.</p>' : ''}
    ${row.step ? `<p><strong>First wrong step</strong> · ${esc(row.step)}</p>` : ''}
    ${row.cue ? `<p><strong>Try next time</strong> · ${esc(row.cue)}</p>` : ''}
    <p class="muted small">${retentionDetail(row, options)}</p>
    ${row.item?.prompt ? `<details><summary>Show question and explanation</summary>
      ${questionFigure(row.item.figure)}
      ${row.item.passage ? `<p>${esc(row.item.passage)}</p>` : ''}<p>${esc(row.item.prompt)}</p>
      ${row.item.choices ? `<ol type="A">${row.item.choices.map(text => `<li>${esc(text)}</li>`).join('')}</ol>` : ''}
      <p>Your answer · ${esc(row.item.choices?.[row.response] ?? (row.response || 'No answer recorded'))}</p>
      <details><summary>Reveal solution</summary><p>${esc(row.item.choices?.[row.item.answer] ?? row.item.answer)}</p>
      <p>${esc(row.item.explanation)}</p></details></details>` : ''}
    ${row.choiceReason ? `<details><summary>Why this choice falls short</summary>
      ${row.choice ? `<p>${esc(row.choice)}</p>` : ''}<p>${esc(row.choiceReason)}</p></details>` : ''}
    <div class="actions">${review}${verify}${nextPractice(row, options)}${button('open-card', 'Try a skill card', { skill: row.skill })}${button('edit', 'Edit practice record', { id: row.id })}</div>
    </li>`;
}

function patternsView(patterns, prerequisites, options) {
  if (!patterns.length && !prerequisites.length) return '';
  return `<section class="card notebook-patterns" aria-labelledby="notebook-patterns-heading">
    <h2 id="notebook-patterns-heading">Patterns in the last ${recentDays} days</h2>
    ${patterns.length ? `<h3>Repeated causes and error tags</h3><ul class="line-list">${patterns.slice(0, 5).map(({ skill, label, rows }) =>
      `<li><p><strong>${esc(skills[skill].label)} · ${esc(label)}</strong></p>
      <p>${rows.length} fresh questions with this pattern. Recent examples include ${esc(rows[0].ref)} and ${esc(rows[1].ref)}.</p>
      ${rows[0].cue ? `<p>${esc(rows[0].cue)}</p>` : ''}<div class="actions">${nextPractice(rows[0], options)}</div></li>`).join('')}</ul>` : ''}
    ${prerequisites.length ? `<h3>Possible prerequisite gaps</h3><ul class="line-list">${prerequisites.map(({ skill, prior, move, target, foundation }) =>
      `<li><p><strong>${esc(skills[prior].label)}</strong> may be worth reviewing before ${esc(skills[skill].label.toLowerCase())}.</p>
      <p>${foundation.length} fresh Easy or Medium misses on the prerequisite and ${target.length} fresh misses on the target skill.
      Recent examples include ${esc(foundation[0].ref)} and ${esc(target[0].ref)}.</p>
      <p>${esc(move)}</p><div class="actions">${button('show-lesson', 'Review ' + skills[prior].label.toLowerCase(), { skill: prior })}</div></li>`).join('')}</ul>` : ''}
    </section>`;
}

export function notebookView(state, today, lookup, filter = 'all', query = '', canRetest = () => false, requestedPage = 1) {
  const selected = Object.hasOwn(filters, filter) ? filter : 'all';
  const search = String(query ?? '').trim();
  const terms = search.toLowerCase().split(/\s+/).filter(Boolean);
  const { entries, patterns, prerequisites } = mistakeNotebook(state, today, lookup);
  const matching = entries.filter(row => {
    if (!matches(row, selected)) return false;
    const text = [row.ref, row.date, row.level, row.step, row.cue, row.work, row.item?.prompt, row.item?.passage, row.choice,
      row.choiceReason, ...row.evidence, skills[row.skill].label, skills[row.skill].domainName, skills[row.skill].section,
      outcomes[row.outcome], causes[row.cause], retentionLabels[row.retention.status]].join(' ').toLowerCase();
    return terms.every(term => text.includes(term));
  });
  const perPage = 20;
  const pageCount = Math.max(1, Math.ceil(matching.length / perPage));
  const page = Math.min(Math.max(Math.trunc(requestedPage) || 1, 1), pageCount);
  const visible = matching.slice((page - 1) * perPage, page * perPage);
  const exposed = practiceExposure(state);
  const available = diagnosisItems.filter(item => !exposed.has(item.id));
  const availableLab = new Set(available.map(item => item.id));
  for (const item of available) if (!item.id.startsWith('pattern-guide-')) availableLab.add(item.skill);
  const options = { today, canRetest, availableLab, repairs: new Set(repairCandidates(state.attempts, today).map(row => row.id)),
    reviews: new Map(getReviews(state.attempts.filter(row => row.date <= today), state.retestDates).map(row => [row.skill, row])) };
  const option = (value, label) => `<option value="${esc(value)}"${selected === value ? ' selected' : ''}>${esc(label)}</option>`;
  return `<div class="mistake-notebook">
    <div class="intro"><h1>Mistake notebook</h1>
    <p class="lead">Find what cost you points and check whether a correction held on a fresh question.</p></div>
    <div class="actions course-nav"><a class="btn quiet" href="#log">Log a practice item</a>
      <a class="btn quiet" href="#cards">Review flashcards</a></div>
    ${patternsView(patterns, prerequisites, options)}
    <section class="card notebook-history" aria-labelledby="mistake-notebook-results">
    <h2 id="mistake-notebook-results" tabindex="-1">Mistake history</h2>
    <form id="mistake-notebook-filter" class="notebook-controls" role="search" aria-label="Mistake history">
      <div class="fields"><label class="field">Search mistakes<input type="search" name="query" value="${esc(search)}"
        placeholder="Question, skill, or cue"></label>
      <label class="field">Filter<select name="filter">${option('all', filters.all)}
        ${Object.entries(filterGroups).map(([label, values]) =>
          `<optgroup label="${esc(label)}">${Object.entries(values).map(([key, name]) => option(key, name)).join('')}</optgroup>`).join('')}
      </select></label></div>
      <div class="actions"><button class="btn" type="submit">Apply search and filter</button></div>
    </form>
    <p role="status" class="muted small">${matching.length} ${matching.length === 1 ? 'mistake' : 'mistakes'}${pageCount > 1 ? ` · Page ${page} of ${pageCount}` : ''}</p>
    ${visible.length ? `<ul class="line-list">${visible.map(row => entryView(row, options)).join('')}</ul>` :
      entries.length ? '<p>No mistakes match your search and filter.</p>' :
        '<p>Missed, guessed, skipped, and flagged questions will appear here as you practice.</p>'}
    ${pageCount > 1 ? `<nav class="actions" aria-label="Mistake history pages">
      ${page > 1 ? `<button class="btn" type="submit" form="mistake-notebook-filter" name="page" value="${page - 1}">Previous page</button>` : ''}
      ${page < pageCount ? `<button class="btn" type="submit" form="mistake-notebook-filter" name="page" value="${page + 1}">Next page</button>` : ''}
    </nav>` : ''}
    </section></div>`;
}
