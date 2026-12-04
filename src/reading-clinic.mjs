import { makeReading } from './mock-reading.mjs';
import { attemptFreshness, skills, addDays } from './model.mjs';

const diagnostic = [
  ['central','A station began charging for covered bicycle parking. The racks that stayed free filled quickly, while the covered area still attracted commuters on wet days. The station decided to retain both options.','Which choice best states the main idea?','The two parking options met different needs, so the station kept both.','The station made all parking free on wet days.','Commuters stopped using covered parking.','The station removed the outdoor racks.','The free option was popular, and the covered option still served riders who valued shelter.'],
  ['words','The committee planned to issue a final report in June. While it waited for the remaining survey responses, it released a ____ summary to show readers what the early results looked like.','Which word most precisely completes the text?','preliminary','permanent','confidential','comprehensive','The summary appeared before the remaining data and the final report.'],
  ['evidence','An analyst says a bus shelter’s new lighting improved passengers’ ability to read maps at night but made little difference during the day.','Which finding most directly supports this claim?','Correct map readings rose from 43% to 76% at night and from 85% to 86% during the day.','Correct readings rose by 18 points at both times.','More passengers boarded at night than during the day.','Passengers liked the color of the new lights.','The claim requires a large night gain and a small daytime gain. The gains here are 33 and 1 points.'],
  ['purpose','The restoration crew planned to repair the whole footbridge at once. In an earlier project, closing a similar bridge left pedestrians with a two-mile detour. This time, the crew kept half the deck open while working on the other half.','What is the function of the second sentence?','It gives background that helps explain the crew’s revised approach.','It establishes why the footbridge needed structural repairs.','It reports how long the current repair took.','It states that pedestrians preferred a two-mile detour.','The earlier closure shows the inconvenience the new plan avoids.'],
  ['boundaries','The clay samples were completely ____ the technician sealed them in labeled jars.','Which choice completes the text according to Standard English conventions?','dry;','dry,','dry','dry and,','Each side is an independent clause. A semicolon can separate them without a conjunction.'],
  ['form','The outline of the hills visible from both roads ____ constant even when the foreground changes.','Which choice completes the text according to Standard English conventions?','remains','remain','have remained','are remaining','The singular subject is outline. Neither hills nor roads controls the verb.'],
  ['inferences','A bakery began accepting app orders the same week it extended its evening hours. Sales increased, but order records did not distinguish evening purchases from daytime purchases.','Which conclusion is best supported?','The sales increase alone cannot show how much either change contributed.','The app was responsible for the entire increase.','Evening purchases rose more than daytime purchases.','The extended hours had no effect on sales.','Both changes occurred together, and the records lack a breakdown that could help separate them.'],
  ['connections','Text 1: A planner argues that printed route maps improve travel for visitors who do not have mobile data. Text 2: An instructor finds that travelers with mobile data also use printed maps when their batteries run low.','How does Text 2 relate to Text 1?','It identifies another group that can benefit from printed maps.','It rejects printed maps for visitors without mobile data.','It attributes low batteries to printed maps.','It argues that mobile data always makes maps unnecessary.','Text 2 extends the practical benefit to a second group.'],
  ['transitions','The mill replaced its manual gauge with a digital one. ____ it kept the manual gauge on site so staff could take readings if the batteries failed.','Which choice gives the most logical transition?','Even so,','For example,','Previously,','As a result,','Keeping the old gauge contrasts with the expectation created by replacing it.'],
  ['synthesis','A student has gathered these notes: Oak Bridge opened in 1972. Elm Bridge opened in 1996. Oak Bridge has two lanes. Elm Bridge has four lanes.','The student wants to compare the bridges by opening date. Which choice best uses the notes?','Oak Bridge opened 24 years before Elm Bridge.','Elm Bridge has two more lanes than Oak Bridge.','Oak Bridge opened in 1972 and has two lanes.','Both bridges carry traffic.','The goal asks for a comparison of opening dates, and 1996 − 1972 is 24.'],
  ['boundaries','To prevent the samples from drying out during the ____ the team stored them in covered trays.','Which choice completes the text according to Standard English conventions?','trial,','trial;','trial:','trial.','The opening purpose phrase depends on the main clause. A comma marks its end.'],
  ['evidence','A director claims peer tutoring improved first-time pass rates more for beginners than for returning students.','Which finding most directly supports this claim?','The beginner rate rose from 45% to 68%, while the returning rate rose from 70% to 77%.','The beginner rate rose by 5 points, while the returning rate rose by 19 points.','Returning students still had the higher rate after tutoring.','Both groups used the same room for tutoring.','The gains are 23 points for beginners and 7 for returning students.'],
];

const drills = [
  ['evidence','An ecologist claims a shade cover lowers soil temperature more at noon than just after sunrise.','Which finding most directly supports the claim?','Covered soil was 8°C cooler at noon and 1°C cooler at sunrise than uncovered soil.','Uncovered soil was warmer at noon than at sunrise.','Both sensors used the same temperature scale.','Covered soil was 2°C cooler at noon and 5°C cooler at sunrise.','Compare covered with uncovered at each time. The 8-degree drop at noon exceeds the 1-degree drop at sunrise.'],
  ['inferences','A printer recorded fewer paper jams after changing both the paper supplier and the feed speed. No trial changed just one of those factors.','Which conclusion is best supported?','The decrease could be related to either change or to both.','The new paper alone caused the decrease.','The feed speed caused no part of the decrease.','Jams stopped completely after both changes.','The observation shows a decrease after two changes. It does not identify either change’s contribution.'],
  ['boundaries','The artist used two shades in the ____ a blue-gray for the water and a pale green for the shore.','Which choice completes the text according to Standard English conventions?','mural:','mural;','mural and','mural.','The part before the blank is a complete sentence. The following list names the two shades, so a colon fits.'],
  ['form','A packet of instructions for the three new machines ____ on the desk beside the spare keys.','Which choice completes the text according to Standard English conventions?','lies','lie','are lying','have lain','The sentence says where a single packet is. Instructions and machines are nouns within modifying phrases.'],
  ['transitions','The team needed to compare prices from different countries. The listed prices used different currencies. ____ the team converted every price to the same currency before comparing them.','Which choice gives the most logical transition?','Therefore,','Nevertheless,','Likewise,','Previously,','The conversion is a response to the currency difference. The transition expresses a result.'],
  ['synthesis','A student has gathered these notes: Lens P weighs 200 g and has a 40° field of view. Lens Q weighs 310 g and has a 64° field of view. Both fit the same camera.','The student wants to emphasize a trade-off. Which choice best uses the notes?','Lens P weighs less, while Lens Q captures a wider field.','Both lenses fit the same camera.','Lens Q weighs 310 g and has a 64° field.','Lens P has a 40° field.','A trade-off identifies an advantage of each option. Here the advantages are weight and field of view.'],
  ['evidence','A supervisor claims a workshop reduced errors in the evening shift more than in the morning shift.','Which finding most directly supports the claim?','Evening errors fell from 18% to 8%, while morning errors fell from 14% to 12%.','The evening shift handled more orders after the workshop.','The morning shift made fewer errors than the evening shift before the workshop.','The error rates declined by 4 percentage points in each shift.','Compare the changes: 10 percentage points in the evening and 2 in the morning.'],
  ['inferences','A librarian emailed reminders to patrons with overdue books. Returns rose that week, but the library also announced a temporary pause on late fees. The data do not distinguish patrons who read the reminder from those who did not.','Which conclusion is best supported?','The increase alone does not establish the effect of the reminders.','The pause on fees made the reminders ineffective.','Every patron who returned a book read the reminder.','The reminders increased late fees.','The two changes overlapped and the records cannot isolate who saw the reminder.'],
  ['boundaries','The first speaker described the flood ____ the second presented the town’s repair budget.','Which choice completes the text according to Standard English conventions?','damage, and','damage,','damage and,','damage','The two independent clauses can be joined by a comma and the coordinating conjunction and.'],
  ['form','Before the flyover began in June, the team ____ backup image files at a second location for six months.','Which choice completes the text according to Standard English conventions?','had kept','will keep','has been keeping','keeps','Keeping the files began before another event in the past, so the past perfect fits.'],
  ['transitions','The survey documented when a trail was busiest. ____ it recorded which entrances visitors used most, giving planners another way to predict congestion.','Which choice gives the most logical transition?','In addition,','Instead,','Earlier,','On the contrary,','Entrance use adds a second piece of evidence about congestion.'],
  ['synthesis','A student has gathered these notes: Table A folds in 12 seconds and holds 18 kg. Table B folds in 20 seconds and holds 30 kg. Both use aluminum frames.','The student wants to compare folding speed. Which choice best uses the notes?','Table A folds eight seconds faster than Table B.','Table B holds 12 kg more than Table A.','Both tables have aluminum frames.','Table A holds 18 kg and folds in 12 seconds.','The goal asks for a folding-speed comparison, and 20 − 12 is eight.'],
];

export const readingMoves = {
  evidence: 'Name the exact comparison in the claim, then check the direction of each change.',
  inferences: 'List what the study observed and what it leaves open. Eliminate conclusions that claim more.',
  boundaries: 'Find the subject and verb on each side. Decide which parts can stand alone.',
  form: 'Set aside intervening phrases. Find the subject and the time relationship.',
  transitions: 'Name how the second idea relates to the first before looking at the choices.',
  synthesis: 'Read the writer’s goal first and use the details that answer that goal.',
};

export const readingDiagnostic = makeReading(diagnostic, 'read-diagnostic', 'Medium', 0);
export const readingClinicItems = makeReading(drills, 'read-clinic', 'Medium', 2);
const distractorNotes = [
  ['This compares the time of day without testing the cover.', 'A shared scale does not show an effect.', 'The cover has a larger effect at sunrise.'],
  ['Both factors changed, so sole causation is unsupported.', 'The effect of feed speed was never isolated.', 'Fewer does not mean zero.'],
  ['The list after the blank is not a complete clause.', 'And cannot join the sentence directly to this list.', 'A period leaves the list as a fragment.'],
  ['This plural verb does not agree with packet.', 'The plural auxiliary does not agree with packet.', 'Have does not agree with the singular subject.'],
  ['There is no obstacle that was overcome despite the previous statement.', 'The conversion and the price difference are not parallel events.', 'There is no earlier event to introduce here.'],
  ['A common feature does not identify a trade-off.', 'This describes only one lens.', 'This describes only one advantage.'],
  ['Orders handled do not measure a change in errors.', 'The starting rates do not compare the gains.', 'Equal gains do not show an evening advantage.'],
  ['The passage does not show how the two changes interacted.', 'The library did not track whether returners read the reminder.', 'The timing data do not show an increase in fees.'],
  ['A comma alone creates a comma splice.', 'The conjunction and its clause should not be split by that comma.', 'Leaving the boundary unmarked creates a run-on.'],
  ['Will keep moves the action into the future.', 'Has been keeping ties the action to the present.', 'Keeps uses present time for a completed past context.'],
  ['The second record was added to the first.', 'The sentence does not give an earlier event.', 'The findings about busy times and entrance use complement each other.'],
  ['This compares weight capacity.', 'This gives a shared feature unrelated to folding speed.', 'This gives the time for only one table.'],
];
for (const [index, item] of readingClinicItems.entries()) {
  item.choiceReasons = [...distractorNotes[index]];
  item.choiceReasons.splice(item.answer, 0, item.explanation);
}

export function readingFocus(attempts, today) {
  const scores = new Map();
  for (const entry of attemptFreshness(attempts)) {
    if (!entry.fresh || entry.guided || entry.trial || skills[entry.skill].section !== 'Reading and Writing' ||
      entry.date < addDays(today, -21) || entry.date > today) continue;
    const row = scores.get(entry.skill) ?? { skill: entry.skill, count: 0, seen: 0, misses: 0, guesses: 0, blanks: 0 };
    row.seen++;
    if (entry.outcome === 'skipped') {
      if (entry.ref.startsWith('read-diagnostic-')) {
        row.blanks++;
        row.count++;
      }
    } else if (entry.outcome === 'miss') {
      row.misses++;
      row.count += entry.confidence === 'high' ? 3 : 2;
    } else if (entry.outcome === 'guess' || entry.confidence === 'low') {
      row.guesses++;
      row.count++;
    }
    scores.set(entry.skill, row);
  }
  return [...scores.values()].filter(row => row.count > 0).sort((a, b) => b.count - a.count);
}

export const readingTransfer = makeReading([
  ['evidence','A brewer claims a new filter removes more sediment from cloudy samples than from clear samples.','Which finding best supports the claim?','Sediment declined by 28 mg per liter in cloudy samples and by 3 mg per liter in clear samples.','Sediment declined by 10 mg per liter in both groups.','Clear samples had less sediment before filtration.','Cloudy samples were prepared in larger containers.','The comparison is between the two amounts removed. The larger decline is in cloudy samples.'],
  ['inferences','A bookstore moved its events to weekends and began offering advance reservations in the same month. The average number of attendees rose after both changes.','Which conclusion is best supported?','Attendance rose, but the data do not establish which change contributed more.','Advance reservations had no effect on attendance.','Weekend scheduling doubled attendance at every event.','Attendance rose because each visitor attended more events.','The average changed after both changes. The observations do not separate their effects.'],
  ['boundaries','Because the well had not yet been ____ the crew brought a portable supply of water to the field site.','Which choice completes the text according to Standard English conventions?','tested,','tested;','tested:','tested.','Because introduces a dependent clause. A comma separates that opening clause from the main clause.'],
  ['form','The texture of these old tiles ____ noticeably different after the cleaning.','Which choice completes the text according to Standard English conventions?','feels','feel','are feeling','have felt','The singular subject is texture. The plural noun tiles is part of a modifying phrase.'],
  ['transitions','The pilot program improved service in the city center. ____ the outer routes continued to run less frequently than planners had hoped.','Which choice gives the most logical transition?','However,','Likewise,','For instance,','Therefore,','The second sentence contrasts the city-center improvement with a persistent problem outside it.'],
  ['synthesis','A student has gathered these notes: Pump A runs for eight hours per charge and weighs 2 kg. Pump B runs for twelve hours and weighs 3 kg. Both deliver five liters per minute.','The student wants to emphasize a shared feature. Which choice best uses the notes?','Both pumps deliver five liters per minute.','Pump B runs four hours longer per charge.','Pump A weighs one kilogram less than Pump B.','Pump B runs twelve hours per charge and weighs 3 kg.','The flow rate is identical for both pumps. The other statements describe a difference or a single pump.'],
], 'read-transfer', 'Medium', 4);
