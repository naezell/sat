export const statisticalClaimsLesson = {
  title: 'Decide what a study can support',
  intro: 'Identify who was selected and how the groups were formed. Random selection and random assignment answer different questions.',
  problem: 'A town randomly selects 100 households from a complete address list and asks whether they compost and how much trash they discard. Composting households report discarding less.',
  steps: [
    'The town observed an existing behavior. No household was assigned to compost, so this is an observational study.',
    'The random sample supports extending the observed association to the population sampled, assuming the survey was carried out without serious bias.',
    'The study does not establish cause and effect. Household size, for example, could be related to both composting and trash volume.',
    'To investigate cause and effect, randomly assign the households in a new experiment to conditions and hold other procedures constant.',
  ],
  cue: 'Ask: Randomly selected to represent whom? Randomly assigned to test what effect?',
};

const rows = [
  ['A coach randomly assigns 64 players on one recreational team to two warm-up routines. The first group improves its sprint times more. Which conclusion is justified?',
    ['The routine works for every athlete.', 'The routine can affect sprint times for players like the ones in this experiment.', 'The coach used a random sample of all athletes.', 'The result only shows an association because the groups were assigned.'], 1,
    'Random assignment supports a causal comparison for the participants. Recruitment from one team limits how broadly the result can be generalized.'],
  ['Investigators randomly sample employees from a company directory. They compare sleep reported by employees who bike to work with sleep reported by employees who drive. What does the sampling design support?',
    ['Biking is the cause of any difference in sleep.', 'Driving causes shorter sleep only at this company.', 'The sleep association may generalize to employees on the directory.', 'The association generalizes to workers at every company.'], 2,
    'Random sampling helps represent the directory population. The investigators observed commuting choices, so the design does not isolate a causal effect.'],
  ['A teacher compares final scores for students who chose optional tutoring with scores for students who did not. What is a possible confounding variable?',
    ['The unit used to report grades.', 'The color of the record sheet.', 'Whether the two sets of scores were averaged.', 'Prior grades that influenced both tutoring choices and final scores.'], 3,
    'Prior grades can affect who elects tutoring and predict later performance. That could explain a difference even without a tutoring effect.'],
  ['A botanist randomly assigns identical seedlings to pots receiving fertilizer A or B and keeps light and irrigation the same. What feature most directly strengthens a causal comparison?',
    ['Random assignment of seedlings to fertilizers.', 'Random sampling of all seedlings in the region.', 'Measuring growth in centimeters.', 'The fact that both groups receive a fertilizer.'], 0,
    'Random assignment helps balance other factors between the groups. Comparing the two assigned treatments can support an effect of A relative to B.'],
  ['People who regularly use a park volunteered for a survey about a proposed entrance. Seventy percent approved. Why is applying 70% to all city residents questionable?',
    ['A sample proportion can never estimate a population proportion.', 'Park users who volunteered may differ from other residents in their preferences.', 'The proposal cannot be tested experimentally.', 'The approval rate exceeds 50%.'], 1,
    'Who volunteered and who uses the park can both influence approval. The volunteer sample may systematically overrepresent residents with particular preferences.'],
  ['A school chooses a random sample from all ninth graders, then randomly assigns them to study with or without retrieval quizzes. Which conclusion is supported if the quiz group performs better under identical testing conditions?',
    ['The result generalizes to all students in the country.', 'No causal conclusion is possible.', 'Retrieval quizzes likely improved performance, and the result can inform conclusions about the school’s ninth graders.', 'Only the random sampling supports causation.'], 2,
    'Random assignment supports a causal conclusion. Random sampling supports generalizing to the ninth graders at that school.'],
  ['A researcher finds a relationship between commute time and monthly bookstore visits using purchasing records from one store. Which redesign would directly test whether travel time changes visit frequency?',
    ['Calculate a different correlation from the same records.', 'Include more months of sales while leaving travel times unchanged.', 'Randomly sample more records from the same store.', 'Randomly assign recruited customers to otherwise identical services with different travel times and compare visits.'], 3,
    'Randomly assigning different travel conditions creates an experiment. Larger observational samples can improve precision without isolating a cause.'],
];

export const statisticalClaimsItems = rows.map(([prompt, choices, answer, explanation], index) => ({
  id: 'lesson-statisticalClaims-' + (index + 1), skill: 'statisticalClaims', prompt, choices, answer, explanation,
  level: [0, 1, 2, 3, 4].includes(index) ? 'Medium' : 'Hard', guided: index < 3,
  hint: 'Identify how participants were selected and whether a treatment was assigned.',
}));
