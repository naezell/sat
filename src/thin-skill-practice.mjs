// Fictional contexts and deterministic inputs keep keys reproducible and IDs stable.
const contexts = [
  ['museum', 'visitor', 'audio guide', 'exhibit details'],
  ['orchard', 'worker', 'spacing chart', 'pruning steps'],
  ['library', 'volunteer', 'shelf map', 'catalog rules'],
  ['marina', 'boat owner', 'inspection guide', 'safety checks'],
  ['theater', 'usher', 'seating diagram', 'seating procedures'],
  ['clinic', 'trainee', 'checklist', 'room preparation steps'],
  ['aquarium', 'guide', 'species chart', 'habitat features'],
  ['print shop', 'apprentice', 'color chart', 'printing steps'],
  ['rail depot', 'mechanic', 'service diagram', 'inspection steps'],
  ['archive', 'intern', 'index guide', 'document categories'],
  ['woodshop', 'student', 'tool chart', 'tool safety rules'],
  ['laboratory', 'assistant', 'equipment guide', 'calibration steps'],
  ['observatory', 'technician', 'star chart', 'constellation names'],
  ['repair shop', 'trainee', 'parts guide', 'component names'],
  ['community garden', 'volunteer', 'plant chart', 'planting rules'],
  ['radio station', 'producer', 'signal chart', 'broadcast procedures'],
];

const table = (title, headers, rows) => ({
  type: 'table', title, headers, rows,
  description: 'A data table with one row per group and labeled columns.',
});

export const thinSkills = ['linear', 'rates', 'probability', 'inference', 'statisticalClaims'];

function forms([site, person, resource, topic], index) {
  const n = index + 1;
  const a = n + 3;
  const b = n + 11;
  const x = n + 6;
  const level = 'Hard';
  const item = (skill, pattern, prompt, answer, explanation, figure) => ({
    id: `depth-${skill}-${n}-${pattern}`, skill, level, prompt, answer, explanation, ...(figure ? { figure } : {}),
    family: `depth-${skill}-${pattern}`,
  });
  const choiceItem = (pattern, prompt, correct, wrong, explanation, figure) => {
    const answer = (index + pattern) % 4;
    const choices = wrong.map(([choice]) => choice);
    const choiceReasons = wrong.map(([, reason]) => reason);
    choices.splice(answer, 0, correct);
    choiceReasons.splice(answer, 0, explanation);
    return { ...item('statisticalClaims', pattern, prompt, answer, explanation, figure), choices, choiceReasons };
  };
  const left = (a + 5) * x + b;
  const target = 3 * (a * x + b) - 2 * x;
  // Keep the longest scan result within the five-character SAT answer field.
  const scanRate = Math.min(a, 18);
  const firstTotal = a * 8 + b * 6;
  const upper = 51 + n;
  const lower = upper - 2 * (n % 5 + 2);
  const yesA = a + 4;
  const noA = a + 1;
  const yesB = b + 3;
  const noB = b + 5;
  return [
    item('linear', 1, `The equation (${a}x + ${b})/2 + (x − ${b})/3 = (${3 * a + 1}x + ${b + x})/6 has one solution. What is 2x − 3?`, 2 * x - 3,
      `Multiply by 6 to get (3 × ${a} + 2)x + ${b} on the left. Subtract the right-side numerator to get x − ${x} = 0. Then compute 2x − 3.`),
    item('linear', 2, `The ${site} receives a quote of $${a} per item plus a fixed cost. A second quote charges $${a + 5} per item plus $${b}. The two quotes are equal at ${x} items. What would the first quote cost for ${x + 3} items?`, left + 3 * a,
      `At ${x} items, both quotes cost $${left}. Add three items at the first rate of $${a} each.`),
    item('linear', 3, `The expression 3(${a}x + ${b}) − 2x equals ${target}. What is the value of ${a}x + ${b}?`, a * x + b,
      `Distribute 3 and combine x terms. Then (3 × ${a} − 2)x = ${target - 3 * b}, so x = ${x}. Evaluate the requested expression.`),
    item('linear', 4, `A technician at the ${site} subtracts ${b} from a reading x, multiplies the result by 3, then adds 2x. The final reading is ${5 * x}. What is the original reading?`, x + 3 * b / 5,
      `The final reading is 3(x − ${b}) + 2x. Add ${3 * b} to both sides and divide by 5.`),
    item('rates', 1, `At the ${site}, a scanner processes ${scanRate * 6} meters of film every 6 minutes. After ${x} minutes its speed increases by 50%. It scans for ${b} more minutes. How many meters of film does it process in all if both rates stay constant over their respective intervals?`, scanRate * x + 1.5 * scanRate * b,
      `The initial rate is ${scanRate} meters per minute. The later rate is ${1.5 * scanRate} meters per minute. Multiply each rate by its own duration and add.`),
    item('rates', 2, `A courier goes ${a * b} miles to the ${site} at ${a} miles per hour and returns over the same route at ${2 * a} miles per hour. What is the average speed for the entire trip, in miles per hour?`, 4 * a / 3,
      `The round trip covers ${2 * a * b} miles and lasts ${b} + ${b / 2} hours. Divide total distance by total time.`),
    item('rates', 3, `Two pumps deliver water at rates of ${a} and ${b} liters per minute. The first runs for 8 minutes and the second for 6. A third pump removes ${a} liters per minute for 3 minutes during the process. How many liters are added net?`, firstTotal - 3 * a,
      `The two pumps add ${firstTotal} liters. Subtract the ${3 * a} liters removed.`),
    item('rates', 4, `A tool at the ${site} applies ${a * 12} grams of coating per minute. A coating layer requires ${a * 2} grams per square meter. How many square meters does it coat in ${x + 4} seconds?`, (x + 4) / 10,
      `Divide the grams per minute by the grams per square meter to get 6 square meters per minute. Convert the time from seconds to minutes before multiplying.`),
    item('probability', 1, `A response is chosen uniformly from a table of records at the ${site}. Given that it is marked Yes, what is the probability it came from group A?`, yesA / (yesA + yesB),
      `Only Yes responses count in the denominator. Of the ${yesA + yesB} Yes responses, ${yesA} are from group A.`,
      table('Response counts', ['Group', 'Yes', 'No'], [['A', yesA, noA], ['B', yesB, noB]])),
    item('probability', 2, `In a box are ${a} red tokens and ${b} white tokens. Two tokens are drawn uniformly without replacement. What is the probability both are red?`, a * (a - 1) / ((a + b) * (a + b - 1)),
      `Multiply ${a}/${a + b} by ${a - 1}/${a + b - 1}. The second draw has one fewer red token and one fewer token in all.`),
    item('probability', 3, `Out of ${a + b + x} records, ${a + x} are marked reviewed and ${b + x} are marked digitized. Exactly ${x} have both marks. What is the probability a uniformly selected record has exactly one mark?`, (a + b) / (a + b + x),
      `Remove the ${x} overlapping records from each marked count. The resulting overlap-free groups have ${a} and ${b} records. Divide their sum by the total.`),
    item('probability', 4, `A tray contains ${a} orange tokens and ${b} gray tokens. Two tokens are drawn uniformly, with the first returned before the second draw. What is the probability at least one is orange?`, 1 - (b / (a + b)) ** 2,
      `The complement is two gray tokens. Replacement keeps the gray probability at ${b}/${a + b} on both draws. Subtract its square from 1.`),
    item('inference', 1, `The table shows survey confidence intervals for the ${site}. How many percentage points larger is the point estimate for the second survey than for the first?`, ((upper + 10) + (lower + 2) - upper - lower) / 2,
      'The midpoint of each interval is its point estimate. Average the endpoints in each row and subtract the first midpoint from the second.',
      table('Survey intervals', ['Survey', 'Lower bound (%)', 'Upper bound (%)'], [['First', lower, upper], ['Second', lower + 2, upper + 10]])),
    item('inference', 2, `A survey estimates that ${upper}% of the ${site}’s ${person}s know the ${topic}, with a margin of error of ${n % 5 + 2} percentage points. For a population of ${100 * b}, how many individuals correspond to the upper bound of the estimate?`, (upper + n % 5 + 2) * b,
      'Add the margin of error to the estimated percentage, then multiply the population by that percentage as a proportion.'),
    item('inference', 3, `At the same confidence level, the margin of error in a proposed random-sample design is inversely proportional to the square root of the sample size. For the ${site}, a sample of ${100 * n} gives a margin of error of 6 percentage points. What sample size would make the margin 2 percentage points?`, 900 * n,
      'Reducing the margin by a factor of 3 requires multiplying the square root of the sample size by 3. Multiply the original sample size by 9.'),
    item('inference', 4, `A survey at the ${site} estimates a mean with lower bound ${lower} and upper bound ${upper}. A repeat survey produces the same point estimate and half the original margin of error. What is the new upper bound?`, (upper + lower) / 2 + (upper - lower) / 4,
      'Find the midpoint of the first interval. Its original margin of error is half the width, so the new upper bound is the midpoint plus one quarter of the original width.'),
    choiceItem(1, `At the ${site}, ${person}s voluntarily chose whether to study a new ${resource}. Among both novices and experienced participants, those using it answered more questions about ${topic} correctly. Why is the comparison still insufficient to establish a causal effect?`,
      'Participants chose their study condition, so users and nonusers could differ in motivation within each experience group.',
      [['The comparison cannot describe an association unless users and nonusers have exactly the same sample sizes.', 'Unequal group sizes do not prevent a descriptive comparison.'],
       ['Controlling for experience removes every possible source of confounding.', 'Participants can differ systematically on other variables within an experience group.'],
       ['Using an objective quiz prevents volunteer bias in the choice of condition.', 'An objective measure does not randomly assign the study condition.']],
      'Comparing participants within experience groups addresses experience as an alternative explanation but does not address other differences caused by self-selection.'),
    choiceItem(2, `A manager randomly sampled ${a + b} ${person}s from the entire membership roster of one ${site}, then randomly assigned the selected people to use or skip a new ${resource}. Users scored higher on ${topic}. Which pairing correctly describes the two random steps?`,
      'Sampling supports generalization to that roster. Assignment supports a causal comparison of the resource.',
      [['Sampling establishes causation. Assignment supports generalization to all similar sites.', 'Random selection and assignment affect different inferences, and the roster covers only one site.'],
       ['Both steps establish generalization to all similar sites.', 'Neither step samples from other sites.'],
       ['Neither step supports inference beyond describing the selected groups.', 'The two random steps address selection and treatment comparability for different purposes.']],
      'Random selection addresses representativeness of the local roster. Random assignment addresses confounding between the assigned conditions.'),
    choiceItem(3, `The table shows results from the ${site}. Participants chose whether to use a ${resource} about ${topic}. What can be inferred from the table and study design?`,
      'The user group had a higher success rate, but these data cannot rule out differences between the self-selected groups.',
      [['Users and nonusers were equally successful because both groups had some successful responses.', 'A success in both groups does not make the two success rates equal.'],
       ['The higher success rate proves the guide’s causal effect.', 'Raw counts do not establish causation, and participants chose their group.'],
       ['Random assignment must have occurred because the two groups have different sizes.', 'Group sizes do not identify the allocation method, and the prompt specifies self-selection.']],
      `Users succeeded at a rate of ${a + 4}/${2 * (a + 4)}. Nonusers succeeded at ${a + 4}/${3 * (a + 4)}. The comparison is descriptive because use was voluntary.`,
      table('Resource use and success', ['Group', 'Successes', 'Participants'],
        [['Users', a + 4, 2 * (a + 4)], ['Nonusers', a + 4, 3 * (a + 4)]])),
    choiceItem(4, `The ${site} wants to estimate the effect of a new ${resource} on understanding ${topic}. Baseline knowledge varies across ${person}s. Which study most directly separates the resource effect from baseline knowledge?`,
      'Group people by baseline score, randomly assign resource or comparison within each group, and administer the same assessment.',
      [['Give the resource to people who scored lowest at baseline and compare them with the highest scorers.', 'Treatment is tied to baseline score in that design.'],
       ['Let people choose their condition and compare the entire group’s average before and after.', 'A simple before-and-after average cannot isolate the resource or account for self-selection.'],
       ['Use different assessments for resource users and nonusers.', 'An assessment difference could explain a score difference.']],
      'Grouping on baseline score controls that measured difference. Randomizing within groups reduces systematic differences in other factors as well.'),
  ];
}

export const thinSkillItems = contexts.flatMap(forms);
