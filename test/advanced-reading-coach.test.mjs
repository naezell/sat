import assert from 'node:assert/strict';
import test from 'node:test';
import { createReadingCoach } from '../src/advanced-reading-coach.mjs';

const science = {
  id: 'science-one', family: 'science-family', skill: 'evidence', level: 'Hard', tier: 1500, topic: 'science',
  passage: 'The control group changed little. Growth doubled in the treatment group.',
  prompt: 'Which statement best supports the claim?',
  choices: ['The rate fell.', 'The intervention coincided with an increase.', 'The groups were identical.', 'The change was permanent.'],
  answer: 1, explanation: 'The treatment group improved while the control remained stable.',
  choiceReasons: ['The direction is reversed.', 'Both groups matter.', 'The groups changed by different amounts.', 'There was no follow-up.'],
  proof: 'Growth doubled',
};
const paired = {
  ...science, id: 'pair', family: 'paired-family', skill: 'connections', tier: 1550, topic: 'history',
  passage: 'Text 1: The historian attributed the decline to costs.\n\nText 2: The records omitted seasonal routes.',
  proof: 'omitted seasonal routes',
};
const grammar = {
  ...science, id: 'grammar', family: 'grammar-family', skill: 'boundaries', tier: 1400, topic: undefined,
  passage: 'The samples were dry ____ the technician stored them.',
  choices: ['enough,', 'enough;', 'enough', 'enough: and'], proof: 'the technician stored them',
};

function form(id, values, selected = {}) {
  return {
    id: 'arc-' + id,
    elements: { namedItem: name => ({ value: values[name] }) },
    querySelectorAll: selector => (selected[selector.match(/name="(\w+)"/)[1]] ?? []).map(value => ({ value: String(value) })),
  };
}

function fixture(items = [science, paired, grammar], options = {}) {
  const state = { coachOpened: [], attempts: [], ...options.state };
  const saves = [];
  const focus = [];
  let time = 0;
  const coach = createReadingCoach({
    items, getState: () => state, now: () => time, render: selector => focus.push(selector),
    onOpen: options.onOpen ?? (item => state.coachOpened.push(item.id)),
    saveAttempt: options.saveAttempt ?? ((item, answer, seconds) => saves.push({ id: item.id, answer, seconds })),
  });
  return {
    coach, saves, focus, elapse: seconds => { time += seconds * 1000; },
    start: (mode, tier = 'all') => coach.submit(form('start', { mode, tier })),
    submit: (id, fields = {}, selections = {}) => coach.submit(form(id, { item: coach.currentItem()?.id, ...fields }, selections)),
    click: id => coach.click({ dataset: { action: 'arc-' + id } }),
  };
}

test('guided reading withholds choices and proof until each stage and saves only a final answer', () => {
  const { coach, start, submit, click, saves, focus, elapse } = fixture();
  start('science', '1500');
  assert.equal(coach.currentItem(), science);
  assert.match(coach.view(), /Predict before seeing choices/);
  assert.doesNotMatch(coach.view(), /intervention coincided|<mark>|no follow-up/);
  submit('answer', {}, { answer: [1] });
  assert.deepEqual(saves, []);
  submit('predict', { prediction: '  ' });
  assert.equal(focus.at(-1), '#arc-error');
  submit('predict', { prediction: '<script>The treatment helped</script>' });
  assert.match(coach.view(), /&lt;script&gt;The treatment helped&lt;\/script&gt;/);
  assert.doesNotMatch(coach.view(), /<script>|intervention coincided/);
  submit('evidence');
  assert.match(coach.view(), /Select one or two sentences to continue/);
  submit('evidence', {}, { evidence: [science.passage.indexOf('Growth')] });
  assert.match(coach.view(), /<mark>Growth doubled in the treatment group\.<\/mark>/);
  assert.doesNotMatch(coach.view(), /no follow-up/);
  submit('choose', {}, { pair: [0, 1, 2] });
  assert.match(coach.view(), /Select exactly two choices/);
  submit('choose', {}, { pair: [1, 3] });
  assert.match(coach.view(), /intervention coincided|change was permanent/);
  assert.doesNotMatch(coach.view(), /groups were identical|no follow-up/);
  click('choose');
  assert.match(coach.view(), /value="1"\s+checked/);
  submit('choose', {}, { pair: [1, 3] });
  submit('answer', {}, { answer: [0] });
  assert.deepEqual(saves, []);
  elapse(31);
  submit('answer', {}, { answer: [3] });
  assert.deepEqual(saves, [{ id: science.id, answer: 3, seconds: 31 }]);
  assert.match(coach.view(), /<mark>Growth doubled<\/mark>/);
  assert.match(coach.view(), /Your selection included some or all/);
  assert.match(coach.view(), /There was no follow-up/);
  assert.match(coach.view(), /role="status"/);
  submit('answer', {}, { answer: [1] });
  assert.equal(saves.length, 1);
});

test('paired and grammar modes render different activities and grammar reports elapsed time', () => {
  const { coach, start, submit, click, elapse, saves } = fixture();
  start('paired', '1550');
  assert.match(coach.view(), /<h3>Text 1<\/h3>/);
  assert.match(coach.view(), /<h3>Text 2<\/h3>/);
  assert.match(coach.view(), /each author/);
  submit('predict', { prediction: 'The records may undercount use.' });
  assert.match(coach.view(), /<legend>Text 1<\/legend>/);
  assert.match(coach.view(), /<legend>Text 2<\/legend>/);
  click('menu');
  start('grammar', '1400');
  assert.match(coach.view(), /Grammar speed drill/);
  assert.doesNotMatch(coach.view(), /<mark>|<textarea/);
  elapse(36);
  submit('answer', {}, { answer: [1] });
  assert.deepEqual(saves, [{ id: grammar.id, answer: 1, seconds: 36 }]);
  assert.match(coach.view(), /36s · 35s goal/);
  assert.match(coach.view(), /Aim for a 35-second drill/);
  assert.match(coach.view(), /<mark>the technician stored them<\/mark>/);
});

test('selection prefers unseen families and recognizes exposure in attempts and openings', () => {
  const scienceSibling = { ...science, id: 'science-two' };
  const pairedSibling = { ...paired, id: 'pair-two' };
  const newFamily = { ...science, id: 'science-new', family: 'new-family' };
  const { coach, start, click } = fixture([science, scienceSibling, paired, pairedSibling, newFamily], {
    state: { coachOpened: [science.id], attempts: [{ ref: paired.id }] },
  });
  start('reading');
  assert.equal(coach.currentItem(), newFamily);
  assert.doesNotMatch(coach.view(), /Use this question for rehearsal/);
  click('menu');
  start('reading');
  assert.equal(coach.currentItem(), pairedSibling);
  assert.match(coach.view(), /Use this question for rehearsal/);
  coach.reset();
  assert.equal(coach.currentItem(), null);
  start('reading');
  assert.equal(coach.currentItem(), scienceSibling);
  assert.equal(coach.click({ dataset: { action: 'some-other-action' } }), false);
  assert.equal(coach.submit({ id: 'other-form' }), false);
});

test('opening and logging errors keep the user on a retryable step', () => {
  let failOpen = true;
  let failSave = true;
  const { coach, start, submit, focus } = fixture([grammar], {
    onOpen: () => { if (failOpen) throw new Error('storage'); },
    saveAttempt: () => { if (failSave) throw new Error('storage'); },
  });
  start('grammar');
  assert.match(coach.view(), /could not be opened/);
  assert.equal(coach.currentItem(), null);
  failOpen = false;
  start('grammar');
  submit('answer', {}, { answer: [1] });
  assert.equal(focus.at(-1), '#arc-error');
  assert.match(coach.view(), /value="1"\s+checked/);
  assert.doesNotMatch(coach.view(), /<mark>/);
  failSave = false;
  submit('answer', {}, { answer: [1] });
  assert.match(coach.view(), /Review the answer/);
});

test('rotates skills across fresh families and respects a paired passage’s question type', () => {
  const orderedSkills = ['central', 'words', 'purpose', 'evidence', 'connections', 'inferences', 'transitions', 'synthesis'];
  const items = orderedSkills.flatMap((_, index) => orderedSkills.map(skill => ({
    ...paired, family: 'family-' + index, id: skill + '-' + index, skill,
  })));
  const { coach, start, click } = fixture(items);
  for (const skill of orderedSkills) {
    start('paired');
    assert.equal(coach.currentItem().skill, skill);
    if (skill === 'central') assert.match(coach.view(), /Summarize the main idea/);
    if (skill === 'words') assert.match(coach.view(), /Supply your own word/);
    click('menu');
  }
});

test('Paired texts only opens items with two labeled texts', () => {
  const singleConnection = { ...science, id: 'single-connection', skill: 'connections' };
  const { coach, start, click } = fixture([singleConnection, paired]);
  start('paired');
  assert.equal(coach.currentItem(), paired);
  click('menu');
  start('reading');
  assert.equal(coach.currentItem(), singleConnection);
  assert.match(coach.view(), /one claim or piece of evidence/);
  assert.doesNotMatch(coach.view(), /each author/);
});
