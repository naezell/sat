import { makeReading } from './mock-reading.mjs';

const places = [
  ['tram depot','departure board','passengers'], ['botanical garden','plant label','volunteers'], ['ceramics studio','kiln log','artists'],
  ['field station','weather chart','researchers'], ['aquarium','feeding schedule','visitors'], ['bike workshop','repair guide','mechanics'],
  ['archive','catalog','historians'], ['orchard','harvest calendar','workers'], ['planetarium','star map','students'],
  ['music hall','seating map','ushers'], ['fish market','price list','customers'], ['observatory','equipment manual','technicians'],
  ['ferry terminal','boarding notice','commuters'], ['athletic center','class roster','coaches'], ['theater','rehearsal schedule','actors'],
  ['food pantry','delivery calendar','organizers'], ['museum','exhibit guide','docents'], ['mill','maintenance log','operators'],
  ['printing shop','order sheet','designers'], ['craft fair','vendor map','shoppers'], ['rail station','service notice','travelers'],
  ['library','checkout guide','patrons'], ['nature reserve','trail map','rangers'], ['survey office','field guide','analysts'],
  ['science center','demonstration schedule','teachers'], ['seed bank','storage catalog','curators'], ['boathouse','launch schedule','sailors'],
];
const words = [
  ['Several people could use the same guide, so fewer guides were necessary.','shared','sealed','delayed','fragile'],
  ['The guide left out minor details and could be read in a few minutes.','concise','uncertain','costly','outdated'],
  ['The guide could be changed whenever the schedule changed.','adaptable','hidden','predictive','identical'],
];
const upperWords = [
  ['The trial encountered a new constraint. It qualified its earlier claim to account for that constraint.','qualified','verified','abolished','concealed'],
  ['The authors could infer several explanations, and the evidence left no clear way to choose among them.','ambiguous','durable','uniform','irrelevant'],
  ['The first guide temporarily replaced a more extensive document the staff still intended to publish.','interim','definitive','unrelated','obsolete'],
];

function row(kind, [place, resource, people], ordinal, branch) {
  const n = 16 + (ordinal % 18) * 2;
  const upper = branch === 'upper';
  const lower = branch === 'lower';
  const gap = upper ? 13 : lower ? 5 : 8;
  const qualifier = upper ? 'although the report excluded users who received help' : 'using the same task in each trial';
  switch (kind) {
    case 'words': {
      const [context, correct, ...wrong] = (upper ? upperWords : words)[ordinal % 3];
      const passage = upper && ordinal % 3 === 0 ?
        `A report about the ${place} initially stated that the ${resource} would help all ${people}. A later version ____ that claim after finding it applied only to trained users.` :
        `At the ${place} the team described the ${resource} as ____. ${context}`;
      return [kind, passage + ` Staff recorded the decision in a short note for the ${people} who would use it next season.`, 'Which word most precisely completes the text?', correct, ...wrong, context];
    }
    case 'connections':
      return [kind, `Text 1: A manager at the ${place} argues that a simplified ${resource} should help all ${people} work faster. Text 2: A study found that experienced ${people} worked faster with a simplified version, while newcomers completed the task faster when instructions included examples.`,
        'How does Text 2 relate to Text 1?', 'It limits the claim by describing a group that benefited from additional detail.', 'It establishes that simplicity helps every user.', 'It attributes the difference to a change in staffing.', 'It argues that examples made experienced users faster.', 'Text 2 distinguishes experienced users from newcomers and gives evidence that the broad claim does not cover everyone.'];
    case 'purpose':
      return [kind, `The ${place} planned to replace its ${resource}. During an earlier replacement some ${people} missed changes announced only on the new version. This time both versions remained available for two weeks.`,
        'What is the function of the second sentence?', 'It explains a problem that the new rollout was designed to avoid.', 'It states the outcome of the new rollout.', 'It explains why both versions had to be removed.', 'It establishes the price of the replacement.', 'The earlier incident gives a reason to keep both versions during the transition.'];
    case 'central':
      return [kind, `The ${place} started publishing a digital ${resource}. Some ${people} checked it on their way in, while others used a printed copy near the entrance. When a network outage interrupted online access, staff saw continued use of the printed copy and kept both versions available.`,
        'Which choice best states the main idea?', 'Different forms of the same resource continued to serve users in different circumstances.', 'Staff printed a copy because nobody used the digital version.', 'The outage forced staff to stop publishing both copies.', 'Users agreed that the printed copy offered more information.', 'The passage connects the use of each version to a different situation and explains why both remained.'];
    case 'evidence':
      return [kind, `The ${place} claims that changing the ${resource} helped first-time ${people} more than returning users. Staff compared task-completion rates for both groups, ${qualifier}.`,
        'Which result most directly supports the claim?', `First-time completion rose from ${n}% to ${n+gap+9}%, and returning-user completion rose from ${n+10}% to ${n+10+gap}%.`,
        `First-time completion rose by ${gap} points, and returning-user completion rose by ${gap+9} points.`, 'The groups improved by the same number of percentage points.', 'Returning users attempted more tasks than first-time users.', 'Compare the change in each group. First-time users gained nine more percentage points in the supporting result.'];
    case 'inferences':
      return [kind, `The ${place} updated its ${resource} during the same week it trained its ${people}. Average task time fell by ${gap} minutes. Staff did not track which individuals used the new resource or attended the training.`,
        'Which conclusion is best supported?', 'Task time fell, and the observations leave each change’s contribution uncertain.', 'Training alone caused the entire drop.', 'Every user with the new resource worked faster.', 'The original resource was measured to be exactly as effective as the replacement.', 'The two changes overlapped, and individual exposure was not measured.'];
    case 'boundaries': {
      const type = ordinal % 3;
      const clauses = [
        [`The ${place} updated its ____ the ${people} used it the same day.`, `${resource};`, `${resource},`, resource, `${resource} and,`, 'The clauses on both sides can stand alone. A semicolon separates them.'],
        [`During the first review of the ____ the ${people} noticed a missing entry.`, `${resource},`, `${resource};`, `${resource}:`, `${resource}.`, 'The opening phrase cannot stand alone. A comma separates it from the main clause.'],
        [`The ${place} added one date to its ____ the day the ${people} would begin using the new entrance.`, `${resource}:`, `${resource};`, `${resource} and`, `${resource}.`, 'The opening clause is complete, and a colon introduces the detail that names the date.'],
      ][type];
      return [kind, clauses[0], 'Which choice completes the text according to Standard English conventions?', ...clauses.slice(1)];
    }
    case 'form':
      return upper ?
        [kind, `By the time the ${place} opened for the season, its ${people} ____ from the old ${resource} for six months.`, 'Which choice completes the text according to Standard English conventions?',
          'had worked','will have worked','work','are working','The work began before a specified point in the past, so past perfect fits.'] :
        [kind, `A set of instructions for the ${people} ____ beside the new ${resource} at the ${place}.`, 'Which choice completes the text according to Standard English conventions?',
          'sits','sit','are sitting','have sat','The head noun set is singular. The nouns inside the modifying phrases do not control the verb.'];
    case 'transitions': {
      const pair = lower ?
        [`The new ${resource} showed visiting hours. ____ it listed dates when the ${place} was closed.`,'In addition,','However,','Earlier,','Instead,','Closure dates add information to the list of hours.'] :
        [`Staff expected the new ${resource} to make information at the ${place} easier to find. ____ the ${people} took longer to locate the most common entries than they had with the old version.`,'Instead,','Similarly,','For example,','Therefore,','The measured outcome reverses the expectation.'];
      return [kind, pair[0], 'Which choice gives the most logical transition?', ...pair.slice(1)];
    }
    default:
      return [kind, `A student has gathered these notes: At the ${place}, Version A of the ${resource} took ${n} minutes to prepare and lasted ${n} days. Version B took ${n+gap} minutes to prepare and lasted ${n+12} days. The same ${people} tested both versions.`,
        upper ? 'The student wants to describe a trade-off between the versions. Which choice best uses the notes?' :
          'The student wants to compare preparation time. Which choice best uses the notes?',
        upper ? 'Version A took less time to prepare, while Version B lasted longer.' : `Version A took ${gap} fewer minutes to prepare than Version B.`,
        'The same people tested both versions.', `Version B lasted ${n+12} days.`, `Version A took ${n} minutes to prepare and lasted ${n} days.`,
        upper ? 'A trade-off describes a distinct advantage of each version.' : 'Compare the two preparation times and subtract the smaller one from the larger one.'];
  }
}

const order = ['words','words','words','purpose','purpose','connections','connections','central','central','evidence','evidence','evidence',
  'inferences','inferences','boundaries','boundaries','boundaries','boundaries','form','form','form','transitions','transitions','transitions','synthesis','synthesis','synthesis'];

export function readingBank(branch, shift) {
  const rows = order.map((kind, index) => {
    const [place, resource, people] = places[(index + shift) % places.length];
    const entry = row(kind, [place, resource, people], index + shift, branch);
    if (kind === 'boundaries') entry[1] += ` Staff kept an older copy of the ${resource} in the office for reference during the season.`;
    if (kind === 'form') entry[1] += ` The ${place} also makes a second copy available for ${people} to consult away from the main work area.`;
    if (kind === 'transitions' && branch === 'lower') entry[1] += ` Both details helped ${people} decide when to make their next visit.`;
    return entry;
  });
  return makeReading(rows, 'mock-b-reading-' + branch, branch === 'upper' ? 'Hard' : branch === 'lower' ? 'Easy' : 'Medium', shift)
    .map(item => ({ ...item, family: 'mock-b-reading-' + item.skill }));
}
