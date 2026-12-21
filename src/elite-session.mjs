import { skills } from './model.mjs';

export const bands = [1400, 1500, 1550];
const sections = { math: 'Math', reading: 'Reading and Writing' };
const types = {
  set: ['Challenge set', 6, 570, 432],
  pressure: ['Flag and return', 6, 420, 330],
  module: ['Module 2 challenge', 0, 2100, 1920],
};

export function eliteExposure(bank, state) {
  const ids = new Set([...(state.coachOpened ?? []), ...state.attempts.map(row => row.ref)]);
  const families = new Map();
  for (const item of bank) if (ids.has(item.id)) families.set(item.family, (families.get(item.family) ?? 0) + 1);
  return {ids, families};
}

// Fit one item per family. Rotate domains, favor new material, and only
// include an exact replay when the student explicitly requests it.
export function elitePlan(bank, state, { section, tier, mode, replay = false }, priorities = []) {
  if (!Object.hasOwn(sections,section) || !bands.includes(tier) || !Object.hasOwn(types,mode)) return null;
  const math = section === 'math';
  const [name,short,mathSeconds,readingSeconds] = types[mode];
  const count = short || (math ? 22 : 27);
  const { ids, families } = eliteExposure(bank, state);
  const pool = bank.filter(item => item.tier === tier && skills[item.skill].section === sections[section] &&
    (replay || !ids.has(item.id)));
  const items = [], used = new Set(), skillCount = new Map(), domainCount = new Map();
  const order = new Map(pool.map((item,i) => [item.id, (i * 137 + ids.size * 31) % 997]));
  const weights = {algebra:.35, advanced:.35, data:.15, geometry:.15, info:.26, craft:.28, expression:.20, conventions:.26};
  let multipleChoice = 0;
  const rank = item => {
    const domain = skills[item.skill].domain;
    // A module targets roughly three selected responses per four Math items.
    // Freshness takes precedence when an item format is in short supply.
    const preferChoice = multipleChoice < Math.round((items.length + 1) * .75);
    const formatCost = math && mode === 'module' && Boolean(item.choices) !== preferChoice ? 10 : 0;
    return formatCost + Number(ids.has(item.id)) * 10000 + (families.get(item.family) ?? 0) * 100 +
      (domainCount.get(domain) ?? 0) / weights[domain] + (skillCount.get(item.skill) ?? 0) * 2 -
      Number(priorities.includes(item.skill)) * 1.5 + order.get(item.id) / 1000;
  };
  while (items.length < count) {
    const next = pool.filter(item => !used.has(item.family)).sort((a,b) => rank(a) - rank(b))[0];
    if (!next) break;
    items.push(next);
    if (next.choices) multipleChoice++;
    used.add(next.family);
    const domain = skills[next.skill].domain;
    domainCount.set(domain, (domainCount.get(domain) ?? 0) + 1);
    skillCount.set(next.skill, (skillCount.get(next.skill) ?? 0) + 1);
  }
  if (mode === 'module' && !math) {
    const domains = ['craft','info','conventions','expression'];
    items.sort((a,b) => domains.indexOf(skills[a.skill].domain) - domains.indexOf(skills[b.skill].domain));
  }
  const familiar = items.filter(item => families.has(item.family)).map(item => item.id);
  const repeats = items.filter(item => ids.has(item.id)).length;
  return { items, familiar, repeats, seconds: math ? mathSeconds : readingSeconds, count, mode,
    section: sections[section], title: sections[section] + ' · ' + tier + '+ · ' + name };
}

export function challengeView(bank, state, settings, priorities) {
  const { section, tier } = settings;
  const select = (name, data, value) => '<select name="' + name + '">' + data.map(([key,label]) =>
    `<option value="${key}"${key === value ? ' selected' : ''}>${label}</option>`).join('') + '</select>';
  const past = state.runs.filter(row => row.kind === 'elite').toReversed().slice(0,4);
  return `<div class="intro"><h1>Elite challenge</h1>
    <p class="lead">Pick a stretch goal. The bands describe practice difficulty and cannot predict a score.</p></div>
    <form id="elite-settings" class="card">
      <div class="fields">
        <label class="field">Section${select('section',Object.entries(sections),section)}</label>
        <label class="field">Training band${select('tier',[[1400,'1400+ · Accuracy'],[1500,'1500+ · Advanced'],[1550,'1550+ · Stretch']],tier)}</label>
      </div>
      <p class="muted small">Each set uses different passages or problem families. Previously opened families count as rehearsal, even with a different question.</p>
      ${Object.entries(types).map(([mode,[label]]) => {
        const plan = elitePlan(bank,state,{...settings,mode},priorities);
        const enough = plan.items.length === plan.count;
        const time = plan.seconds / 60;
        const message = mode === 'module' ? 'Practice a harder second module at standard timing. This standalone set has no routing or scaled score.' :
          mode === 'pressure' ? 'Practice skipping. Flag a time-consuming question and return to it during the last 90 seconds.' :
          'Work at section pace. Try the optional blind review before looking at solutions.';
        return `<div class="elite-option"><h2>${label}</h2><p>${message}</p>
          <p class="small">${plan.count} questions · ${time} min · ${plan.items.length - plan.familiar.length} new families${!enough ? ' · Some questions would repeat' : ''}</p>
          <button type="submit" name="mode" value="${mode}" class="btn ${mode === 'set' ? 'primary' : ''}">${enough ? 'Start' : 'Rehearse'} ${label.toLowerCase()}</button></div>`;
      }).join('')}
    </form>
    <div class="actions"><a href="#reading-coach">Reading and Writing coach</a><a href="#strategy">Score plan</a><a href="#practice">Practice</a></div>
    ${past.length ? `<section class="card"><h2>Recent challenges</h2><ul class="line-list">${past.map(row =>
      `<li>${row.date} · ${String(row.title).replace(/[&<>]/g,'')} · ${row.correct}/${row.total}${row.repeated ? ' · Includes rehearsal' : ''}</li>`).join('')}</ul></section>` : ''}`;
}
