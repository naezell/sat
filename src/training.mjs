import { skills } from './model.mjs';
import { eliteExposure } from './elite-session.mjs';
import { questionFamilyKeys } from './question-families.mjs';

const sections = { math: 'Math', reading: 'Reading and Writing' };
const habits = {
  target: 'Reread the final question. Does your answer give exactly what it asks for?',
  sign: 'Check the sign, units and restrictions against the original problem.',
  entry: 'Compare the answer field with your work, including the decimal and minus sign.',
  boundary: 'Find each complete clause. Check the punctuation that joins them.',
  scope: 'Point to the words that justify your answer. Check strong words like “always.”',
  relationship: 'Name the link between ideas before choosing a transition.',
  reversal: 'Before changing an answer, identify the calculation or phrase that rules it out.',
};

// Use recent independent questions only. A tentative diagnosis must never be
// inferred from speed, confidence or an isolated wrong answer.
export function checkingHabit(attempts, section) {
  const seen = new Set(), counts = new Map();
  const recent = attempts.filter(a => skills[a.skill]?.section === section && a.fresh && !a.trial &&
    !a.guided && !a.hintsUsed && !a.setupShown && a.outcome !== 'skipped')
    .sort((a,b) => b.date.localeCompare(a.date) || (b.sequenceAt ?? 0) - (a.sequenceAt ?? 0))
    .filter(a => !seen.has(a.ref) && seen.add(a.ref)).slice(0,60);
  for (const row of recent) {
    if (row.outcome !== 'miss') continue;
    const issue = row.checkIssue ?? (row.pace?.before === 'correct' ? 'reversal' : undefined);
    if (!Object.hasOwn(habits, issue)) continue;
    counts.set(issue, (counts.get(issue) ?? 0) + 1);
  }
  const [issue, count] = [...counts].sort((a,b) => b[1] - a[1])[0] ?? [];
  return count >= 2 ? { issue, count, sample:recent.length, cue:habits[issue] } : null;
}

export function checkingCues(attempts, sectionNames) {
  return [...new Set(sectionNames)].flatMap(section => {
    const habit = checkingHabit(attempts, section);
    return habit ? [section + ' · ' + habit.count + ' among your last ' + habit.sample + ' independent answers. ' + habit.cue] : [];
  });
}

export function checkingPanel(attempts) {
  const cues = checkingCues(attempts, Object.values(sections));
  return cues.length ? '<aside class="card training-note"><h3>Your next answer check</h3>' +
    cues.map(cue => '<p>' + cue + '</p>').join('') + '</aside>' : '';
}

const lengths = section => [6, 12, 18, section === 'math' ? 22 : 27];
const pace = section => (section === 'math' ? 2100 / 22 : 1920 / 27);
const right = row => row.outcome === 'correct' || row.outcome === 'guess';

export function enduranceStats(rows, section) {
  if (!Object.hasOwn(sections,section) || !lengths(section).includes(rows.length)) return null;
  const n = Math.floor(rows.length / 3);
  const split = chunk => {
    const timed = chunk.filter(row => Number.isFinite(row.seconds) && row.seconds > 0);
    return { total: chunk.length, correct:chunk.filter(right).length,
      blank:chunk.filter(r => r.outcome === 'skipped').length,
      guesses:chunk.filter(r => r.outcome === 'guess').length,
      average:timed.length === chunk.length ? Math.round(timed.reduce((sum,r) => sum + r.seconds,0)/timed.length) : null };
  };
  const first = split(rows.slice(0,n)), last = split(rows.slice(-n)), all = split(rows);
  const decline = first.correct - last.correct >= 2;
  const rush = first.average !== null && last.average !== null && last.average < first.average * .65 &&
    (last.correct < first.correct || last.guesses > first.guesses);
  const ready = all.correct - all.guesses >= .75 * all.total && !all.blank && !decline && !rush;
  const advice = last.blank ? 'You left questions blank near the end. Flag slow questions earlier and leave time to return.' :
    rush ? 'Your last group was faster with more errors or guesses. Check your pace halfway through.' :
    decline ? 'Accuracy fell near the end. Try a brief reset halfway through, then compare your next set.' :
    ready ? 'You finished steadily. Try the next length when you feel ready.' :
    'Practice at this length again. Review your missed or uncertain answers before adding more questions.';
  return {first,last,all,decline,rush,ready,advice};
}

export function enduranceHistory(state, section) {
  const sessions = new Map();
  for (const attempt of state.attempts) {
    if (!attempt.fresh || skills[attempt.skill]?.section !== sections[section] || !attempt.id?.endsWith('-'+attempt.ref)) continue;
    const id = attempt.id.slice(0,-attempt.ref.length-1);
    if (!sessions.has(id)) sessions.set(id,[]);
    sessions.get(id).push(attempt);
  }
  return state.runs.filter(run => run.kind === 'elite' && run.endurance === section && !run.repeated)
    .toReversed().sort((a,b) => b.date.localeCompare(a.date))
    .flatMap(run => {
      const rows = (sessions.get(run.id) ?? []).sort((a,b) => a.sequenceAt - b.sequenceAt);
      const stats = rows.length === run.total && enduranceStats(rows, section);
      return stats ? [{run,stats}] : [];
    });
}

// Mix both advanced bands and spread domains across the session so a block
// of harder items is less likely to create a false late-session decline.
export function endurancePlan(bank,state,section) {
  if (!Object.hasOwn(sections,section)) return null;
  const history = enduranceHistory(state,section);
  const previous = history[0], stages = lengths(section);
  const step = previous ? Math.min(3,stages.indexOf(previous.run.total) + Number(previous.stats.ready)) : 0;
  const count = stages[step], seconds = Math.round(count * pace(section));
  const {ids,families} = eliteExposure(bank,state);
  const pool = bank.filter(q => q.tier >= 1500 && skills[q.skill].section === sections[section] && !ids.has(q.id) && !families.has(q.family));
  const used = new Set(bank.filter(q => ids.has(q.id)).flatMap(questionFamilyKeys));
  const keys = new Map(pool.map(q => [q,questionFamilyKeys(q)]));
  const items = [], domains = new Map(), skillCounts = new Map();
  const weights = {algebra:.35,advanced:.35,data:.15,geometry:.15,info:.26,craft:.28,expression:.20,conventions:.26};
  let multipleChoice = 0;
  while (items.length < count) {
    const preferChoice = multipleChoice < Math.round((items.length + 1) * .75);
    let best, score = Infinity;
    for (const q of pool) {
      if (keys.get(q).some(k => used.has(k))) continue;
      const domain = skills[q.skill].domain;
      const formatCost = section === 'math' && Boolean(q.choices) !== preferChoice ? 6 : 0;
      const rank = formatCost + (domains.get(domain) ?? 0) / weights[domain] + (skillCounts.get(q.skill) ?? 0) +
        (q.tier === (items.length % 2 ? 1550 : 1500) ? 0 : .5);
      if (rank < score) { best = q; score = rank; }
    }
    if (!best) break;
    items.push(best);
    if (best.choices) multipleChoice++;
    keys.get(best).forEach(k => used.add(k));
    const domain = skills[best.skill].domain;
    domains.set(domain,(domains.get(domain) ?? 0)+1);
    skillCounts.set(best.skill,(skillCounts.get(best.skill) ?? 0)+1);
  }
  return {items, count, seconds, mode:'endurance', endurance:section, familiar:[], history,
    title:sections[section] + ' · Endurance · ' + count + ' questions'};
}

export function endurancePicker(bank,state) {
  return `<details class="card training-note"><summary>Endurance training</summary>
    <p>Build from six advanced questions to a full module at section pace. Finish without blanks, solve at least 75% without guessing and keep a steady finish to move up.</p>
    <div class="grid">${Object.entries(sections).map(([section,label])=>{
      const plan = endurancePlan(bank,state,section);
      const last = plan.history[0];
      const recent = plan.history.slice(0,4);
      const dips = recent.filter(({stats}) => stats.decline || stats.rush || stats.last.blank).length;
      return `<section><h3>${label}</h3><p>${lengths(section).map(n=>n===plan.count?'<strong>'+n+'</strong>':n).join(' → ')} questions</p>
        ${last ? '<p class="small">Last set · '+last.stats.all.correct+'/'+last.run.total+' correct · '+last.stats.all.blank+' blank</p>' : ''}
        ${dips >= 2 ? `<p class="small">In ${dips} of your last ${recent.length} sets, accuracy fell, you rushed or you left a late blank. Try a halfway pace check.</p>` : ''}
        ${recent.length ? `<details><summary>Recent finishes</summary><ul class="line-list">${recent.map(({run,stats}) =>
          `<li>${run.date} · ${run.total} questions<p>First ${stats.first.correct}/${stats.first.total} · Last ${stats.last.correct}/${stats.last.total} · ${stats.last.blank} late blanks</p></li>`).join('')}</ul></details>` : ''}
        ${plan.items.length === plan.count ? `<button class="btn primary" data-action="start-endurance" data-id="${section}">Start ${label} · ${plan.count} in ${Math.floor(plan.seconds/60)}m ${plan.seconds%60}s</button>` :
          '<p>Too few unseen families for this length. Use an unopened full mock or a shorter Elite challenge.</p>'}</section>`;
    }).join('')}</div></details>`;
}

export function enduranceReport(rows, section) {
  const stats = enduranceStats(rows,section);
  if (!stats) return '';
  return `<section class="card training-note"><h2>How you finished</h2>
    ${[['First',stats.first],['Last',stats.last]].map(([label,x])=>`<p><strong>${label} ${x.total}</strong> · ${x.correct} correct · ${x.guesses} guessed correctly · ${x.blank} blank${x.average !== null ? ' · '+x.average+' s each' : ''}</p>
      <progress value="${x.correct}" max="${x.total}" aria-label="${label} group correct"></progress>`).join('')}
    <p>${stats.ready && rows.length === lengths(section).at(-1) ? 'You completed a full module steadily. Try a fresh full mock next.' : stats.advice}</p>
    <p class="small muted">Groups follow question order. Difficulty and return visits can also affect the comparison. A single set cannot establish fatigue.</p></section>`;
}
