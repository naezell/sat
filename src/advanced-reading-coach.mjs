import { skills } from './model.mjs';

const tiers = [1400, 1500, 1550];
const grammarTarget = 35;
const letters = 'ABCD';
const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter('en', { granularity: 'sentence' }) : null;
const grammar = item => ['boundaries', 'form'].includes(item.skill);
const paired = item => /^Text 1\s*:[\s\S]*\sText 2\s*:/i.test(item.passage);
const modes = {
  reading: { label: 'Reading mix', matches: item => !grammar(item) },
  paired: { label: 'Paired texts', matches: paired },
  science: { label: 'Science texts', matches: item => item.topic === 'science' && !grammar(item) },
  grammar: { label: 'Grammar speed drills', matches: grammar },
};

const escape = value => String(value ?? '').replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

const action = (id, label, primary = false) =>
  `<button type="button" class="btn${primary ? ' primary' : ''}" data-action="arc-${id}">${label}</button>`;
const submitButton = label => `<button type="submit" class="btn primary">${label}</button>`;
const title = label => `<h2 id="arc-title" tabindex="-1">${label}</h2>`;
const option = (value, label, selected) =>
  `<option value="${value}"${value === selected ? ' selected' : ''}>${label}</option>`;
const familyOf = item => item.family || item.id;

function passageParts(passage) {
  const labels = [...passage.matchAll(/(?:^|\s)(Text [12]):\s*/gi)];
  const parts = labels.length === 2 && labels[0].index === 0
    ? labels.map((label, index) => ({
      label: `Text ${index + 1}`, start: label.index + label[0].length,
      end: labels[index + 1]?.index ?? passage.length,
    }))
    : [{ start: 0, end: passage.length }];
  return parts.map(part => {
    const text = passage.slice(part.start, part.end);
    const sentences = segmenter ? [...segmenter.segment(text)] :
      [...text.matchAll(/.+?(?:[.!?](?=\s|$)|$)/gs)].map(match => ({ segment: match[0], index: match.index }));
    return { ...part, sentences: sentences.filter(({ segment }) => segment.trim()).map(({ segment, index }) => ({
      start: part.start + index + segment.length - segment.trimStart().length,
      end: part.start + index + segment.trimEnd().length,
    })) };
  });
}

function markedPassage(passage, { start, end }, marks) {
  let position = start;
  let html = '';
  for (const mark of marks) {
    const from = Math.max(start, mark.start);
    const to = Math.min(end, mark.end);
    if (from >= to) continue;
    html += `${escape(passage.slice(position, from))}<span class="sr-only"> Highlight begins. </span>
      <mark>${escape(passage.slice(from, to))}</mark><span class="sr-only"> Highlight ends. </span>`;
    position = to;
  }
  return html + escape(passage.slice(position, end));
}

function predictionCue(item) {
  const skillHints = {
    central: 'Summarize the main idea or specific detail the question asks about.',
    words: 'Supply your own word or short phrase that fits the context.',
    purpose: 'Describe what the relevant sentence or detail does for the passage.',
    transitions: 'Name the relationship between the ideas on either side of the blank.',
    synthesis: 'Name the writer’s goal and the details that would serve it.',
    connections: paired(item) ? 'State each author’s position in a few words and predict where they agree or differ.' :
      'State how one claim or piece of evidence changes the interpretation of another.',
  };
  if (Object.hasOwn(skillHints, item.skill)) return skillHints[item.skill];
  if (item.topic === 'science') return 'Name the comparison, result, or limitation the question asks about.';
  if (item.skill === 'inferences') return 'State one conclusion the passage supports and keep its limitations.';
  if (item.skill === 'evidence') return 'State what the evidence would need to establish.';
  return 'Write the answer you expect in a few words.';
}

export function createReadingCoach({ items, getState, saveAttempt, render, onOpen = () => {}, now = () => performance.now() }) {
  const openedHere = new Map();
  const availableModes = Object.entries(modes).filter(([, mode]) => items.some(mode.matches));
  let mode = availableModes[0]?.[0] ?? 'reading';
  let tier = 'all';
  let active = null;
  let error = '';

  const errorView = () => error ?
    `<p class="form-error" role="alert" id="arc-error" tabindex="-1">${error}</p>` : '';

  function repaint() {
    error = '';
    render('#arc-title');
  }

  function showError(message) {
    error = message;
    render('#arc-error');
  }

  function start() {
    const pool = items.filter(item => modes[mode].matches(item) && (tier === 'all' || item.tier === Number(tier)));
    if (!pool.length) {
      showError('There are no questions for this combination. Try all challenge levels or choose another practice type.');
      return;
    }
    const { attempts = [], coachOpened = [] } = getState();
    const seen = new Set([...coachOpened, ...attempts.map(attempt => attempt.ref), ...openedHere.keys()]);
    const families = new Set(items.filter(item => seen.has(item.id)).map(familyOf));
    const freshFamilies = pool.filter(item => !families.has(familyOf(item)));
    const unseen = pool.filter(item => !seen.has(item.id));
    const canOpenNewItem = unseen.length > 0;
    const candidates = freshFamilies.length ? freshFamilies : canOpenNewItem ? unseen : pool;
    const skillExposure = new Map();
    for (const item of pool) {
      if (!seen.has(item.id)) continue;
      skillExposure.set(item.skill, (skillExposure.get(item.skill) ?? 0) + (openedHere.get(item.id) ?? 1));
    }
    const [item] = candidates.slice().sort((left, right) =>
      (openedHere.get(left.id) ?? 0) - (openedHere.get(right.id) ?? 0) ||
      (skillExposure.get(left.skill) ?? 0) - (skillExposure.get(right.skill) ?? 0) ||
      Number(left.skill === active?.item.skill) - Number(right.skill === active?.item.skill));
    try {
      onOpen(item);
    } catch {
      showError('The question could not be opened. Try again.');
      return;
    }
    openedHere.set(item.id, (openedHere.get(item.id) ?? 0) + 1);
    active = {
      item, parts: passageParts(item.passage), reviewedFamily: families.has(familyOf(item)),
      phase: grammar(item) ? 'grammar' : 'predict', started: now(), prediction: '', evidence: [], pair: [], answer: null,
    };
    repaint();
  }

  function passageView(marks = []) {
    return active.parts.map(part => `${part.label ? `<h3>${part.label}</h3>` : ''}
      <p class="passage">${markedPassage(active.item.passage, part, marks)}</p>`).join('');
  }

  function choices(indices, name, { multiple = false, selected = [] } = {}) {
    return indices.map((index, position) => `<label class="choice">
      <input type="${multiple ? 'checkbox' : 'radio'}" name="${name}" value="${index}"
        ${selected.includes(index) ? 'checked' : ''}${!multiple && position === 0 ? ' required' : ''}>
      <span><span class="choice-letter">${letters[index]}.</span> ${escape(active.item.choices[index])}</span>
    </label>`).join('');
  }

  function form(id, contents) {
    return `<form id="arc-${id}"><input type="hidden" name="item" value="${escape(active.item.id)}">${contents}</form>`;
  }

  function review() {
    const { item, answer, seconds, evidence } = active;
    const correct = answer === item.answer;
    const proofIndex = item.proof ? item.passage.indexOf(item.proof) : -1;
    const proof = proofIndex < 0 ? null : { start: proofIndex, end: proofIndex + item.proof.length };
    const overlap = proof && evidence.some(sentence => sentence.start < proof.end && proof.start < sentence.end);
    const pace = correct ? seconds <= grammarTarget ? 'Within the drill goal.' : 'Aim for a 35-second drill on the next question.' :
      'On the next question, apply the rule before checking your pace.';
    return `${title('Review the answer')}
      <div class="feedback"><p role="status"><strong>${correct ? 'Correct.' : `${letters[item.answer]} is correct.`}</strong>
        You chose ${letters[answer]}${grammar(item) ? ` · ${seconds}s · ${grammarTarget}s goal` : ''}.</p>
        <p>${escape(item.explanation)}</p>${grammar(item) ? `<p>${pace}</p>` : ''}</div>
      ${active.prediction ? `<p><strong>Your prediction</strong> ${escape(active.prediction)}</p>` : ''}
      ${proof ? `<h3>Supporting wording</h3>${passageView([proof])}
        ${grammar(item) ? '' : `<p>${overlap ? 'Your selection included some or all of the highlighted wording.' : 'Compare your selection with the highlighted wording.'}</p>
          <details><summary>Your highlighted evidence</summary>${passageView(evidence)}</details>`}` : ''}
      <h3>What each choice does</h3>
      <ul class="line-list">${item.choices.map((choice, index) => `<li>
        <strong>${letters[index]}. ${escape(choice)}</strong>
        ${index === item.answer ? '<span class="tag good">Correct answer</span>' : '<span class="tag">Distractor</span>'}
        ${index === answer ? '<span class="tag">Your answer</span>' : ''}
        <p>${escape(item.choiceReasons[index])}</p>
      </li>`).join('')}</ul>
      <div class="actions">${action('next', 'Next question', true)}${action('menu', 'Change practice')}</div>`;
  }

  function questionView() {
    const { item, phase, parts, evidence, pair } = active;
    const indices = item.choices.map((_, index) => index);
    const prompt = `<p class="prompt">${escape(item.prompt)}</p>`;
    const note = `<p><strong>Your prediction</strong> ${escape(active.prediction)}</p>`;
    switch (phase) {
      case 'predict':
        return `${title('1. Predict before seeing choices')}${prompt}${passageView()}
          ${form('predict', `<label class="field">${predictionCue(item)}
            <textarea name="prediction" rows="2" maxlength="240" required>${escape(active.prediction)}</textarea></label>
            <div class="actions">${submitButton('Find supporting evidence')}</div>`)}${errorView()}`;
      case 'evidence':
        return `${title('2. Highlight the evidence')}${prompt}${note}
          ${form('evidence', `<p id="arc-evidence-instruction">Select one or two sentences that support your prediction.</p>
            ${parts.map(part => `<fieldset aria-describedby="arc-evidence-instruction">
              <legend>${part.label ?? 'Passage'}</legend>
              ${part.sentences.map(({ start, end }) => `<label class="choice">
                <input type="checkbox" name="evidence" value="${start}" ${evidence.some(sentence => sentence.start === start) ? 'checked' : ''}>
                <span>${escape(item.passage.slice(start, end))}</span></label>`).join('')}
            </fieldset>`).join('')}${errorView()}
            <div class="actions">${submitButton('Reveal the choices')}${action('predict', 'Edit prediction')}</div>`)}`;
      case 'choose':
        return `${title('3. Shortlist two choices')}${prompt}${note}${passageView(evidence)}
          ${form('choose', `<fieldset><legend>Which two choices are the closest contenders?</legend>
            ${choices(indices, 'pair', { multiple: true, selected: pair })}</fieldset>${errorView()}
            <div class="actions">${submitButton('Compare these choices')}${action('evidence', 'Edit highlight')}</div>`)}`;
      case 'compare':
        return `${title('4. Decide between your two choices')}${prompt}${passageView(evidence)}
          ${form('answer', `<fieldset><legend>Which choice has stronger support in your highlighted wording?</legend>
            ${choices(pair, 'answer', { selected: [active.answer] })}</fieldset>${errorView()}
            <div class="actions">${submitButton('Check answer')}${action('choose', 'Change shortlist')}</div>`)}`;
      case 'grammar':
        return `${title('Grammar speed drill')}
          <p>Aim for ${grammarTarget} seconds. ${item.skill === 'boundaries' ? 'Identify which parts can stand alone.' : 'Find the subject or timing that controls the form.'}</p>
          ${passageView()}${prompt}${form('answer', `<fieldset><legend>Choose one answer</legend>
            ${choices(indices, 'answer', { selected: [active.answer] })}</fieldset>${errorView()}
            <div class="actions">${submitButton('Check answer')}</div>`)}`;
      case 'review':
        return `${review()}${errorView()}`;
      default:
        return '';
    }
  }

  function view() {
    if (!active) return `<section class="card form-card advanced-reading-coach" aria-labelledby="arc-title">
      ${title('Advanced Reading and Writing')}
      ${items.length ? `<form id="arc-start">
        <label class="field">Practice type<select name="mode">${availableModes.map(([key, entry]) => option(key, entry.label, mode)).join('')}</select></label>
        <label class="field">Challenge level<select name="tier">${option('all', 'All challenge levels', tier)}
          ${tiers.filter(level => items.some(item => item.tier === level)).map(level => option(String(level), `${level}-level practice`, tier)).join('')}</select></label>
        ${errorView()}<div class="actions">${submitButton('Start practice')}</div></form>` : '<p>No practice questions are available.</p>'}</section>`;
    const { item, reviewedFamily, phase } = active;
    return `<section class="card form-card advanced-reading-coach" aria-labelledby="arc-title">
      <p class="eyebrow">${escape(skills[item.skill]?.label ?? item.skill)} · ${escape(item.tier)}-level practice</p>
      ${reviewedFamily ? '<p class="small muted">You have seen this passage or a related one. Use this question for rehearsal.</p>' : ''}
      ${questionView()}
      ${phase === 'review' ? '' : `<div class="actions">${action('menu', 'Leave question')}</div>`}</section>`;
  }

  function click(button) {
    const id = button.dataset.action;
    if (!id?.startsWith('arc-')) return false;
    const previous = { evidence: 'predict', choose: 'evidence', compare: 'choose' }[active?.phase];
    if (id === 'arc-menu') {
      active = null;
      repaint();
    } else if (id === 'arc-next' && active?.phase === 'review') {
      start();
    } else if (previous && id === `arc-${previous}`) {
      active.phase = previous;
      repaint();
    }
    return true;
  }

  function submit(target) {
    if (!target.id?.startsWith('arc-')) return false;
    const field = name => target.elements.namedItem(name)?.value;
    const checked = name => [...target.querySelectorAll(`input[name="${name}"]:checked`)].map(input => Number(input.value));
    if (target.id === 'arc-start' && !active) {
      const selectedMode = field('mode');
      const selectedTier = field('tier');
      if (!availableModes.some(([key]) => key === selectedMode) || selectedTier !== 'all' && !tiers.includes(Number(selectedTier))) return true;
      mode = selectedMode;
      tier = selectedTier;
      start();
      return true;
    }
    if (!active || field('item') !== active.item.id) return true;
    const { item, phase } = active;
    if (phase === 'predict' && target.id === 'arc-predict') {
      active.prediction = (field('prediction') ?? '').trim().slice(0, 240);
      if (!active.prediction) showError('Write a short prediction to continue.');
      else {
        active.phase = 'evidence';
        repaint();
      }
    } else if (phase === 'evidence' && target.id === 'arc-evidence') {
      const selections = checked('evidence');
      active.evidence = active.parts.flatMap(part => part.sentences).filter(sentence => selections.includes(sentence.start));
      if (active.evidence.length < 1 || active.evidence.length > 2) showError('Select one or two sentences to continue.');
      else {
        active.phase = 'choose';
        repaint();
      }
    } else if (phase === 'choose' && target.id === 'arc-choose') {
      const selections = checked('pair');
      active.pair = item.choices.map((_, index) => index).filter(index => selections.includes(index));
      if (active.pair.length !== 2) showError('Select exactly two choices to compare.');
      else {
        active.phase = 'compare';
        repaint();
      }
    } else if ((phase === 'compare' || phase === 'grammar') && target.id === 'arc-answer') {
      const [answer] = checked('answer');
      const valid = phase === 'grammar' ? Number.isInteger(answer) && answer >= 0 && answer < item.choices.length : active.pair.includes(answer);
      if (!valid) {
        showError('Select an answer to continue.');
        return true;
      }
      active.answer = answer;
      const seconds = Math.max(1, Math.round((now() - active.started) / 1000));
      try {
        saveAttempt(item, answer, seconds);
      } catch {
        showError('Your answer could not be saved. Try again.');
        return true;
      }
      active.seconds = seconds;
      active.phase = 'review';
      repaint();
    }
    return true;
  }

  function reset() {
    active = null;
    error = '';
  }

  return { view, click, submit, reset, currentItem: () => active?.item ?? null };
}
