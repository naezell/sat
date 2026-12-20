import { vocabulary } from '../src/word-review.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import { eliteReading } from '../src/elite-reading.mjs';
import { eliteWriting } from '../src/elite-writing.mjs';
import { questionBank } from '../src/question-bank.mjs';

// Each phrase identifies the independently selected answer regardless of choice order.
// Check uniqueness before comparing with the published key.
function expectChoice(item, phrase) {
  const matches = item.choices.filter(choice => choice.includes(phrase));
  assert.equal(matches.length, 1, item.id + ' / ' + phrase);
  assert.equal(item.choices[item.answer], matches[0], item.id);
}

const reading = {
  'ice-cores': ['independently dated evidence', 'Adequate', 'overstate', 'seven-band interval', 'provisional', 'appear to span more years'],
  'street-atlas': ['may conceal', 'Recognized', 'single permitted', 'same street number', 'more local finishing', 'Sample listed'],
  'marsh-model': ['flexible stems', 'Reliable across', 'presented less area', 'added resistance', 'distinguish the success', 'loses more momentum'],
  'braided-letter': ['unequal access', 'Verify', 'locates the limit', 'reports the return', 'lacking access', 'account’s silence'],
  'ink-layers': ['microscopic distribution', 'Open to more', 'known order', 'applied before', 'tested against microscopic', 'fresh calibration'],
  'canyon-echoes': ['identifying where', 'Indirect indicator', 'appropriate direction', 'closer spur', 'surface closer', 'Identify which'],
  'theater-ledger': ['look larger', 'Broad in', 'less convincing', 'Usher logs', 'smaller increase', 'share declined'],
  'lamp-oil': ['difficult to distinguish', 'Make less apparent', 'loss of existing', 'overlapping stable', 'common vessel possible', 'more informative against'],
  'tile-work': ['revise an initial', 'Intentional restarts', 'was planned', 'rose consecutively', 'competing explanations', 'independent design evidence'],
  'seed-slope': ['advantage in timing', 'Temporary', 'conditions actually tested', 'closely matched', 'can confound', 'opportunity to catch up'],
  'river-names': ['compiler’s selection', 'Shaped', 'compiler’s discretion', 'When both forms', 'prevalence in speech', 'independent records'],
  'color-perception': ['less willing', 'Degree of discriminability', 'observe mistaken reports', 'Hits and false alarms', 'by itself establishes', 'same false-alarm rate'],
  'reed-caskets': ['act of remembrance', 'significance beyond', 'commercial terms', 'personally places', 'remain visible', 'recognition of the loss'],
  'silt-window': ['conceal separate', 'Useful in distinguishing', 'evidence of pauses', 'films too thin', 'physical possibility', 'no such breaks'],
  'market-song': ['rhythmic fidelity', 'Seemingly missing', 'independent pattern', 'independently recorded', 'textual defect', 'Align the two'],
};

const studies = {
  beetles: ['captures per beetle', 'place limits on', 'equal densities', 'density independently'],
  catalogs: ['earlier participation', 'cast doubt on', 'counts much closer', 'single identification'],
  glaze: ['without a coating', 'explanation', 'gradient in oxidation', 'composition and oxidation'],
  census: ['calendar boundary', 'is relevant to', 'Full-year port totals', 'Comparing full years'],
  sounds: ['Selective detection', 'limitation', 'noise-resistant detector', 'emitted frequencies'],
  archives: ['selection process', 'makes less straightforward', 'Restoring the excluded', 'unabridged correspondence'],
  heat: ['Unequal shade', 'obscures', 'Matching streets', 'comparable shade'],
  quartz: ['Preferential loss', 'mechanism', 'no tributaries', 'nonquartz grains'],
  scores: ['absent from the surviving', 'calls into question', 'independent pre-1780', 'live performances'],
  moss: ['change in shape', 'capable of being undone', 'folded leaves', 'while wet'],
};

test('Reading conclusions, vocabulary, evidence and inferences agree with all 25 reviewed texts', () => {
  const skills = ['central', 'words', 'purpose', 'evidence', 'connections', 'inferences'];
  for (const [name, [claim, word, evidence, method]] of Object.entries(studies)) {
    reading['study-' + name] = [claim, word, 'concrete finding', evidence, claim, method];
  }
  assert.equal(eliteReading.length, 150);
  for (const item of eliteReading) expectChoice(item, reading[item.family][skills.indexOf(item.skill)]);
});

const writing = {
  'independent-clauses': 'maps;|base;|broadcasters;|images;|charter;|rains,',
  'colon-elaboration': 'finish:|trace:|verification:|satisfy:|rim:|register:',
  'paired-dashes': 'English—|shutters—|hands—|builders—|transmission—|reworked—',
  'restrictive-relative': 'labels that|photographs that|valves that|algorithms that|walkways that|editions that',
  'coordinating-comma': 'dries, but|markers, but|once, but|plot, but|bridge, but|wing, but',
  'conjunctive-adverb': 'leak; however,|landings; nevertheless,|engines; however,|glass; however,|label; nevertheless,|calibration; however,',
  'complex-series': 'Jersey;|hours;|collected;|1981;|spring;|installation;',
  'indirect-question': 'sound.|renovation.|impacts.|pressure.|boundary.|register.',
  'verb-agreement': 'includes|determine|suggests|reveal|illustrates|tell',
  'earlier-past-action': 'had removed|had lost|had sold|had moved|had adopted|had copied',
  'shared-gerund-series': 'comparing|coordinating|reversing|checking|grouping|reconciling',
  'irregular-plural-possessive': 'children’s|geese’s|women’s|mice’s|men’s|oxen’s',
  'like-for-like-comparison': 'her letters to the printer|the artist’s travel sketches|the accounts kept by the grocers|the readings collected near the shore|the inspectors’ lists|the strips tested at the outset of the project',
  'modifier-agent': 'the conservator concluded that|the analyst collected|the author inferred|the technicians reexamined|the lexicographer realized|the textile specialist attributed',
  'mandative-subjunctive': 'display|include|contain|be taken|carry|be stored',
  'despite-obstacle': 'Nevertheless,',
  'illustrating-example': 'For example,',
  'practical-consequence': 'Therefore,',
  'correcting-assumption': 'Rather,',
  'analogous-case': 'Similarly,',
  'qualified-comparison': '16 kg Tern does not|daily at noon|different clues|30 versus 20|half of its marked nests|equal failure rates',
  'evidence-limitation': 'without nighttime|hard to isolate|single workshop|eight more pickups|could exceed|could not assign',
  'staged-chronology': 'between the installation|three years before|original numbers|pilot canopy installed|Both the housing|reordering made in 1819',
};

test('Writing completions fit the reviewed sentences and synthesis goals', () => {
  assert.equal(eliteWriting.length, 150);
  for (const item of eliteWriting) {
    const name = item.family.slice('elite-w-'.length);
    if (name === 'two-collections') {
      const [n, x, y, both] = item.passage.match(/\d+/g).map(Number);
      const neither = n - x - (y - both);
      expectChoice(item, 'gives ' + (n - neither) + ' with at least one attribute, leaving ' + neither + ' with neither');
    } else if (name === 'sample-and-rate') {
      const [a, n, b, m] = item.passage.match(/\d+/g).map(Number);
      assert.ok(a < b && a * m > b * n);
      expectChoice(item, 'lower in B (' + (100*b/m) + '%) than in A (' + (100*a/n) + '%)');
    } else {
      const answers = writing[name].split('|');
      const expected = answers.length === 1 ? answers[0] : answers[Number(item.id.split('-').at(-1))];
      if (item.skill === 'synthesis') expectChoice(item, expected);
      else assert.equal(item.choices[item.answer], expected, item.id);
    }
  }
});

test('the 28 rotating projects preserve the intended evidence, vocabulary, counts and grammar', () => {
  const words = [
    'specific', 'concise', 'tentative', 'consistent', 'impartial', 'corroborate', 'downplay',
    'reconcile', 'supersede', 'attribute', 'qualify', 'subtle', 'illustrate', 'faithful',
    'temper', 'common', 'accessible', 'anomalous', 'irrelevant', 'differentiate', 'transient',
    'substantiate', 'reproducible', 'noncommittal', 'undermine', 'contextualize', 'outlier', 'unambiguous',
  ];
  const rotating = questionBank.filter(item => item.id.startsWith('rotate-r-'));
  assert.equal(rotating.length, 336);
  for (const item of rotating) {
    const [, , project, slot] = item.id.split('-');
    const [may, june] = item.passage.match(/\d+/g) ?? [];
    const phrase = [
      'inventoried ' + (june - may) + ' more', 'whereas the document guide uses', 'identified more objects correctly',
      'Permanent identifiers', 'need not reflect', 'access to the identification details', 'example of the search problem',
      words[project - 1], 'Consequently,', 'However,', 'in one way:', 'is',
    ][slot - 1];
    if (Number(slot) >= 8) assert.equal(item.choices[item.answer], phrase, item.id);
    else expectChoice(item, phrase);
  }
});

test('corrected distractors cannot create an alternative elaboration or independent clause', () => {
  for (const item of eliteWriting.filter(q => q.family.endsWith('colon-elaboration'))) {
    assert.doesNotMatch(item.passage, /a single settlement had been recorded/);
  }
  const byId = Object.fromEntries(questionBank.map(item => [item.id, item]));
  for (const id of ['read-core-17', 'read-lower-19']) {
    const item = byId[id];
    assert.match(item.choices[item.answer], /:$/);
    assert.ok(!item.choices.includes(item.choices[item.answer].replace(':', ',')));
  }
  const references = byId['rw-hard-expansion-form-2'];
  assert.match(references.passage.replace('____', references.choices[references.answer]), /references to nonsurviving plays are kept separate from references to plays/);
});

test('individual legacy solutions match the selected text even if choices are reordered', async () => {
  const { readFile } = await import('node:fs/promises');
  const data = await readFile(new URL('./fixtures/verbal-answers.tsv', import.meta.url), 'utf8');
  const expected = new Map(data.trimEnd().split('\n').map(row => row.split('\t')));
  assert.equal(expected.size, 741);
  const byId = new Map(questionBank.map(q => [q.id, q]));
  for (const [id, answer] of expected) {
    const item = byId.get(id);
    assert.ok(item, id);
    assert.equal(item.choices[item.answer], answer, id);
    assert.equal(item.choices.filter(choice => choice === answer).length, 1, id);
  }
});

test('legacy Mock B template solutions match the stated claim and numerical comparison', () => {
  const rows = questionBank.filter(item => item.id.startsWith('mock-b-reading-') &&
    ['purpose','connections','central','evidence','inferences','synthesis'].includes(item.skill));
  assert.equal(rows.length, 42);
  for (const item of rows) {
    if (item.skill === 'evidence') {
      const supports = item.choices.filter(choice => {
        const numbers = choice.match(/\d+(?=%)/g)?.map(Number);
        return numbers?.length === 4 && numbers[1] - numbers[0] > numbers[3] - numbers[2] && numbers[3] > numbers[2];
      });
      assert.deepEqual(supports, [item.choices[item.answer]], item.id);
    } else if (item.skill === 'synthesis') {
      const [a, daysA, b, daysB] = item.passage.match(/\d+/g).map(Number);
      assert.ok(a < b && daysB > daysA);
      expectChoice(item, item.prompt.includes('trade-off') ? 'Version B lasted longer' : (b-a) + ' fewer minutes');
    } else {
      expectChoice(item, { purpose: 'problem that the new rollout', connections: 'benefited from additional detail',
        central: 'Different forms', inferences: 'contribution uncertain' }[item.skill]);
    }
  }
});

test('vocabulary contrasts use the sense and part of speech licensed by each example', () => {
  const cards = Object.fromEntries(vocabulary.map(card => [card.word, card]));
  const contrasts = {
    common: ['shared by more than one thing', 'nowhere else'],
    copy: ['written material prepared for publication', 'shortened'],
    debate: ['consider competing options', 'Alone'],
    dock: ['deduct as a penalty', 'points'],
    drain: ['use up the stored energy of', 'battery'],
    estate: ['total property left by a deceased person', 'savings, jewelry, and shares'],
    moderate: ['preside over a discussion', 'official chair'],
  };
  for (const [word, [sense, evidence]] of Object.entries(contrasts)) {
    assert.equal(cards[word].meaning, sense);
    assert.ok(cards[word].sentences[0].includes(evidence));
  }
  assert.deepEqual(cards.induce.distractors, ['persuade someone to do something']);
  assert.match(cards.prime.distractors[0], /greater than one/);
  for (const card of vocabulary) {
    for (const sentence of card.sentences) {
      assert.deepEqual(sentence.match(/\{[^}]*\}/g), ['{' + card.word + '}']);
    }
  }
});
