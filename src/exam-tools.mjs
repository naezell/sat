export const testDirections = {
  math: 'Choose one answer or enter a number or fraction when prompted. Use up to five characters, plus one for a leading minus sign. If a decimal is too long, round or truncate it to fit. A calculator and reference formulas are available throughout Math.',
  reading: 'Read each passage or set of notes and choose the answer that best meets the question. You can cross out choices, highlight text, or flag a question and return before the module ends.',
};

export const formulaGroups = [
  ['Area and circumference', ['Circle · A = πr², C = 2πr', 'Rectangle · A = ℓw', 'Triangle · A = bh/2']],
  ['Triangles', ['Right triangle · a² + b² = c²', '30°–60°–90° · sides opposite those angles are x, x√3, 2x', '45°–45°–90° · two legs s, hypotenuse s√2', 'Interior angles add to 180°']],
  ['Volume', ['Rectangular prism · V = ℓwh', 'Cylinder · V = πr²h', 'Sphere · V = 4πr³/3', 'Cone · V = πr²h/3', 'Rectangular pyramid · V = ℓwh/3']],
  ['Circle angles', ['One revolution · 360° = 2π radians']],
];

export function questionStatus(run, id) {
  return { answered: Boolean(run.answers[id]?.trim()), flagged: Boolean(run.flagged[id]) };
}

export function navigatorItems(run, filter) {
  return run.items.map((id, index) => ({ index, ...questionStatus(run, id) }))
    .filter(item => filter === 'flagged' ? item.flagged : filter === 'unanswered' ? !item.answered : filter === 'unsure' ? run.certainty?.[run.items[item.index]] === 'low' : true);
}

export function toggleChoice(run, id, index) {
  const question = testQuestion(run, id);
  const excluded = question.excluded ?? [];
  const value = String(index);
  question.excluded = excluded.includes(index) ? excluded.filter(choice => choice !== index) : [...excluded, index];
  if (question.excluded.includes(index) && run.answers[id] === value) delete run.answers[id];
}

export function testQuestion(run, id) {
  const tools = run.tools ??= {};
  return (tools.questions ??= {})[id] ??= {};
}

export function limitAnswerEntry(value) {
  return value.slice(0, /^[−-]/.test(value) ? 6 : 5);
}

export function remainingSeconds(end, now) {
  return Math.max(0, Math.ceil((end - now) / 1000));
}

export function timerStatus(run, now) {
  const remaining = remainingSeconds(run.endsAt, now);
  const finalFive = remaining <= 300;
  return { remaining, finalFive, hidden: Boolean(run.tools?.hideTimer && !finalFive) };
}

export function addHighlight(ranges, next) {
  const merged = [];
  const sorted = [...ranges, next].sort((a, b) => a[0] - b[0]);
  for (const range of sorted) {
    const last = merged.at(-1);
    if (last && range[0] <= last[1]) last[1] = Math.max(last[1], range[1]);
    else merged.push([...range]);
  }
  return merged;
}

export function highlightParts(text, ranges = []) {
  const parts = [];
  let cursor = 0;
  for (const [start, end] of ranges) {
    if (!Number.isInteger(start) || !Number.isInteger(end) || start < cursor || end <= start || end > text.length) continue;
    if (start > cursor) parts.push({ text: text.slice(cursor, start), marked: false });
    parts.push({ text: text.slice(start, end), marked: true });
    cursor = end;
  }
  if (cursor < text.length) parts.push({ text: text.slice(cursor), marked: false });
  return parts;
}
