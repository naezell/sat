import { wordSenseBank } from './word-sense-bank.mjs';
import { supplementalWords } from './word-expansion.mjs';
import { addDays } from './model.mjs';

const entries = [
  ['qualify', 'limit or modify', ["earn eligibility for", "pass an initial stage of competition"],
    'The historians had to {qualify} their claim about the city’s growth after discovering that the census had excluded two neighborhoods.',
    'Rather than retract the recommendation, the panel chose to {qualify} it by specifying that it applied only to small clinics.',
    'Both writers add a condition that narrows the original statement.'],
  ['underscore', 'emphasize', ["draw a line beneath text"],
    'The unexpected second failure served to {underscore} the need for a backup system.',
    'To {underscore} her central point, the curator placed two nearly identical objects with very different origins side by side.',
    'The failure and the display both make a point more noticeable.'],
  ['yield', 'produce', ["give way to someone with priority"],
    'The team expected the revised sampling method to {yield} more complete records.',
    'Multiple passes through the archive might {yield} letters that were missed during the first search.',
    'The methods are expected to bring about or turn up results.'],
  ['account', 'explain', ["record of financial transactions", "description of an event"],
    'A change in ocean temperature could {account} for the migration beginning a month earlier.',
    'Differences in soil depth may {account} for the taller shrubs on the northern side of the slope.',
    'The proposed factors explain why the observations differ.'],
  ['temper', 'moderate', ["harden or toughen metal by heat treatment", "state of mind or disposition"],
    'The reference to measurement error helped {temper} the team’s excitement about the unusually large result.',
    'A late burst of rain may {temper} the concern over dry conditions without ending the drought.',
    'The new information reduces the strength of an earlier reaction.'],
  ['sustain', 'support over time', ["experience a loss or injury", "uphold a ruling"],
    'The reserve fund was designed to {sustain} the exhibit through several years of low ticket sales.',
    'Without fresh materials, the repair team could not {sustain} the pace it had maintained in its first week.',
    'Both sentences describe what is needed to keep something going.'],
  ['concede', 'acknowledge reluctantly', ["grant a right or privilege"],
    'The editor had to {concede} that the report was incomplete, even though she defended its main finding.',
    'Advocates may {concede} that the cheaper design has drawbacks while still arguing for its adoption.',
    'The speakers admit an unfavorable point while maintaining their position.'],
  ['tenuous', 'weak or poorly supported', ["physically very thin or slender"],
    'The link between the records and the merchant’s family remained {tenuous}: the two sources shared a surname but no address or date.',
    'With a single small study and contradictory follow-up data, the proposed explanation remained {tenuous}.',
    'In both cases, the available evidence gives the claim very little support.'],
  ['marked', 'noticeable', ["tagged for identification"],
    'The restored instruments showed a {marked} improvement in tuning that even first-time listeners could hear.',
    'The first floor and the basement showed a {marked} difference in humidity, clearly visible on every reading.',
    'The changes are easy to detect. No label or tag is involved.'],
  ['novel', 'new or original', ["book-length work of fiction"],
    'The lab’s {novel} design combined two methods that had never been used together for this purpose.',
    'The dispute prompted a {novel} compromise, one the committee had never tried before.',
    'Both sentences point to an approach that had not been tried before.'],
  ['constrain', 'limit', ["compel someone to act"],
    'Narrow eligibility rules {constrain} who can participate in the survey.',
    'A short battery life can {constrain} how far the field team travels before it must turn back.',
    'The rules and the battery reduce the available range of options.'],
  ['corroborate', 'support with independent evidence', ['replace with a simpler claim', 'challenge on principle', 'repeat without checking'],
    'Letters from several passengers {corroborate} the ship’s log by independently placing the vessel at the same port.',
    'A newly dated map may {corroborate} local accounts that place the trail east of the river.',
    'Each new source can back up an existing account.'],
  ['arbitrary', 'based on no consistent reason', ["chosen freely from a stated set in mathematics"],
    'The committee called the cutoff {arbitrary} because no one could explain why it had chosen 40 rather than 35 or 45.',
    'Giving the first speaker extra time was {arbitrary}: the moderator had applied no rule and announced no reason.',
    'The choice was made without a clear principle or rationale.'],
  ['plausible', 'believable given the evidence', ['conclusively demonstrated', 'impossible to test', 'popular but irrelevant'],
    'An earlier shipment was a {plausible} explanation for the date discrepancy, though the team had yet to locate the shipping record.',
    'The unexpected vibration made a loose bolt a {plausible} cause, but the inspection had not begun.',
    'The explanation fits what is known so far while leaving room for confirmation.'],
  ['undermine', 'weaken', ["dig away the ground or support beneath"],
    'The new dates {undermine} the theory that the buildings were abandoned at the same time.',
    'Repeated failures to reproduce the effect {undermine} confidence in the original measurement.',
    'The additional evidence gives readers less reason to trust the earlier claim.'],
  ['salient', 'especially noticeable or relevant', ["outward projection of a military position"],
    'The most {salient} difference between the two proposals was the cost, which dominated every meeting.',
    'In the review, the most {salient} finding was the change in survival because it directly addressed the research question.',
    'One detail stands out as central to the discussion or decision.'],
  ['reconcile', 'bring into agreement', ["check two financial records for agreement"],
    'The researchers could {reconcile} the conflicting estimates once they discovered that each used a different baseline.',
    'By distinguishing total ridership from weekday ridership, the analyst could {reconcile} the two reports.',
    'Accounting for the difference makes statements that looked incompatible fit together.'],
  ['reserve', 'set aside for later use', ["stock retained for an emergency", "restraint in expressing feelings"],
    'The team decided to {reserve} half the samples for a follow-up test.',
    'The board voted to {reserve} a portion of the grant for repairs likely to arise next winter.',
    'In each context, something is kept for a later need.'],
  ['material', 'significant to the outcome', ["fabric used to make clothing", "facts gathered for a publication"],
    'The revised estimate was only one dollar lower, an amount the auditors judged immaterial because it made no {material} difference to the budget.',
    'A missed deadline would have a {material} effect on the project because the team would lose access to the only testing site.',
    'Here the word describes whether the change matters in practice.'],
  ['provisional', 'liable to change after review', ['already legally binding', 'without any evidence', 'removed from consideration'],
    'The museum used a {provisional} date for the painting until a lab could analyze the canvas.',
    'The schedule remained {provisional} while the organizers waited to hear whether the hall was available.',
    'The decision is in use for now and may change when more information arrives.'],
];

const legacyWithoutAlternateSenses = new Set(['corroborate', 'plausible', 'provisional']);
export const vocabulary = [...entries.filter(([word]) => !legacyWithoutAlternateSenses.has(word)).map(([word, meaning, distractors, first, second, clue]) =>
  ({ word, meaning, distractors, sentences: [first, second], clue })), ...supplementalWords, ...wordSenseBank];
const intervals = [2, 5, 10, 21, 40];
export const vocabularyLimit = 5;

export function wordQueue(reviews, today) {
  const history = Map.groupBy(reviews.filter(row => row.date <= today), row => row.word);
  const rows = vocabulary.map(card => {
    const seen = (history.get(card.word) ?? []).toSorted((a, b) => a.date.localeCompare(b.date));
    let streak = 0;
    for (const row of seen) streak = row.correct ? streak + 1 : 0;
    const last = seen.at(-1);
    const due = last && addDays(last.date, streak ? intervals[Math.min(streak - 1, intervals.length - 1)] : 1);
    return { card, count: seen.length, due };
  });
  const answered = reviews.filter(row => row.date === today).length;
  if (answered >= vocabularyLimit) return [];
  const due = rows.filter(row => row.due && row.due <= today).sort((a, b) => a.due.localeCompare(b.due));
  const weekday = new Date(today + 'T12:00:00Z').getUTCDay();
  const newWords = !due.length && answered < 3 && [1, 3, 5].includes(weekday) ?
    rows.filter(row => !row.count).slice(0, 3 - answered) : [];
  return [...due, ...newWords].slice(0, vocabularyLimit - answered);
}
