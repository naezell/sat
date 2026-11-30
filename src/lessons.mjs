import { statisticalClaimsLesson, statisticalClaimsItems } from './statistics-practice.mjs';
import { extraLessons, extraLessonItems } from './extra-lessons.mjs';
import { readingLessons, readingLessonItems } from './reading-lessons.mjs';
import { marchMathLessons, marchMathItems } from './march-math-lessons.mjs';

export const lessons = {
  systems: {
    title: 'Set up a system from a word problem',
    intro: 'Give each unknown a name. Write one equation for each relationship and use the units to check the setup.',
    problem: 'A craft fair sells 22 passes. A day pass costs $6 and a weekend pass costs $10. The fair collects $164. How many weekend passes were sold?',
    steps: [
      'Let d be day passes and w be weekend passes. The count equation is d + w = 22.',
      'Write the money equation in dollars: 6d + 10w = 164.',
      'Substitute d = 22 − w, or graph the two equations. Substitution gives 132 + 4w = 164, so w = 8.',
      'Check the request and units. The answer is 8 weekend passes. The other 14 passes give 6(14) + 10(8) = 164.',
    ],
    cue: 'Label the variables with units before writing the two equations.',
    graph: 'system',
  },
  nonlinearEq: {
    title: 'Find and check quadratic roots',
    intro: 'Write the equation with zero on one side and check whether factoring, graphing, or completing the square gets you there fastest.',
    problem: 'What is the larger solution of x² − 2x = 15?',
    steps: [
      'Rewrite as x² − 2x − 15 = 0.',
      'Find two factors of −15 whose sum is −2. They are −5 and 3, so the expression is (x − 5)(x + 3).',
      'Solve each factor to get x = 5 and x = −3. The larger value is 5.',
      'Check in the original equation: 25 − 10 = 15. With Desmos, enter y = x² − 2x − 15 and select the positive x-intercept.',
    ],
    cue: 'Check the requested root and substitute it into the original equation.',
    graph: 'roots',
  },
  linear: {
    title: 'Translate a word problem into an equation',
    intro: 'Separate what changes from what stays fixed. Decide what the unknown represents before using any numbers.',
    problem: 'A class pays $42 for supplies plus $8 per participant. It pays $170 in total. How many people participated?',
    steps: [
      'Let n be the number of participants. The fixed amount is $42, and $8n is the amount that varies.',
      'Write the total as 42 + 8n = 170. Both terms on the left are measured in dollars.',
      'Subtract 42, then divide 128 by 8 to get n = 16.',
      'Read the question again. It asks for people, so the answer is 16. Substituting gives the expected $170.',
    ],
    cue: 'Underline the requested quantity and identify the fixed amount before solving.',
  },
  ...extraLessons,
  ...marchMathLessons,
  statisticalClaims: statisticalClaimsLesson,
  ...readingLessons,
};

const rows = {
  systems: [
    ['A theater sells 16 tickets. Student tickets cost $7 and regular tickets cost $12. Revenue is $157. How many regular tickets were sold?', 9, 'Write s + r = 16 and 7s + 12r = 157.', 'Replacing 16 student tickets would produce $112. Each regular ticket adds $5. The remaining $45 comes from 9 regular tickets.'],
    ['A trip uses 13 vehicles. Each van has 12 seats and each car has 5 seats. There are 100 seats in all. How many vans are used?', 5, 'Separate the number of vehicles from the number of seats.', 'Thirteen cars would provide 65 seats. Each van adds 7 seats. The 35 extra seats require 5 vans.'],
    ['If 3x + 2y = 25 and x − y = 0, what is x + y?', 10, 'The second equation tells you the two unknowns are equal.', 'With y = x, the first equation gives 5x = 25 and both unknowns are 5. Their sum is 10.'],
    ['A shelter has 28 bags of food. The small bags hold 3 kg and the large bags hold 8 kg. Total mass is 139 kg. How many bags are small?', 17, 'First find the number of large bags, then subtract from the total.', 'Twenty-eight small bags would hold 84 kg. The 55 extra kilograms come from 11 large bags. The remaining 17 are small.'],
    ['A cashier combines 20 bills, using only five- and ten-dollar bills, for a total of $155. How many five-dollar bills are there?', 9, 'Compare $155 with a total made entirely of ten-dollar bills.', 'Twenty tens would be $200. Each five-dollar bill reduces that by $5. A $45 reduction needs 9 fives.'],
    ['Two lines satisfy 2x + 3y = 16 and 4x − 3y = 14. What is y?', 2, 'Add the equations to eliminate y, then substitute.', 'Adding gives 6x = 30. Substitute x = 5 into the first equation to obtain 3y = 6, so y = 2.'],
    ['A lab buys 25 sample bottles for $169. Glass bottles cost $9 each and plastic bottles cost $5 each. How many glass bottles are bought?', 11, 'Write one equation for the total count and one for the bill.', 'Twenty-five plastic bottles would cost $125. Each glass bottle adds $4. The $44 difference pays for 11 glass bottles.'],
  ],
  nonlinearEq: [
    ['What is the greater solution of x² + x = 20?', 4, 'Move 20 to the left and factor.', 'The equation is (x + 5)(x − 4) = 0. Its roots are −5 and 4.'],
    ['The graphs y = x² − 5 and y = 2x + 3 intersect twice. What is the smaller x-coordinate?', -2, 'Set the two expressions for y equal.', 'The resulting equation is x² − 2x − 8 = (x − 4)(x + 2) = 0. The smaller root is −2.'],
    ['For what value of k does x² + 12x + k = 0 have exactly one real solution?', 36, 'A perfect square has a repeated root.', 'Complete the square: (x + 6)² = 36 − k. One solution requires 36 − k = 0.'],
    ['What is the greater solution of x² − 4x − 21 = 0?', 7, 'Find two numbers with product −21 and sum −4.', 'Factor as (x − 7)(x + 3). The roots are 7 and −3.'],
    ['At what positive value of x do y = x² + 1 and y = 5x + 7 intersect?', 6, 'Set the right-hand sides equal, then find the positive root.', 'The difference is x² − 5x − 6 = (x − 6)(x + 1). Only 6 is positive.'],
    ['The equation (x − 3)² = 16 has two solutions. What is the smaller solution?', -1, 'Both 4 and −4 square to 16.', 'Solve x − 3 = ±4. The two solutions are 7 and −1.'],
    ['For what value of p does the curve y = x² + 14 and the line y = 6x + p have exactly one intersection?', 5, 'Set the expressions equal and complete the square.', 'Rearrange to (x − 3)² = p − 5. This has one real solution when p = 5.'],
  ],
  linear: [
    ['A camera rental costs $54 plus $7 per hour. The bill is $138. How many hours was the camera rented?', 12, 'The hourly charges make up $138 minus the fixed fee.', 'Write 54 + 7h = 138. The hourly portion is $84, so h = 12.'],
    ['A tank holds 148 liters and leaks at 6 liters per hour. After how many hours will it hold 70 liters?', 13, 'Write starting amount minus rate times time.', 'Solve 148 − 6h = 70. The tank loses 78 liters, which takes 13 hours.'],
    ['A company has already packed 45 crates. It packs 18 more every day. How many more days does it need to reach 207 crates?', 9, 'The total starts at 45, so only the additional crates depend on days.', 'Solve 45 + 18d = 207. The difference is 162, so d = 9.'],
    ['A transit card starts with $69. Each ride deducts $3. After how many rides will $15 remain?', 18, 'The number of rides controls the money subtracted from the card.', 'The balance fell by $54. At $3 per ride, that is 18 rides.'],
    ['A tailor charges $34 plus $9 for each piece of fabric used. A bill totals $151. How many pieces were used?', 13, 'Take out the fixed charge before dividing by the price per piece.', 'The variable charge is $117, and 117/9 = 13.'],
    ['A cyclist traveled 18 kilometers before starting a timed segment. During that segment, she travels 24 kilometers per hour. How many hours into the segment will her total distance reach 78 kilometers?', 2.5, 'Use total distance equals distance before the segment plus the segment distance.', 'Solve 18 + 24t = 78. The segment distance is 60 km, so the time is 2.5 hours.'],
    ['An aquarium has 84 liters of water. Water enters at 7 liters per minute and leaves at 3 liters per minute. After how many minutes will the aquarium hold 132 liters?', 12, 'Only the difference between the two rates affects the amount of water.', 'The net rate is 4 liters per minute. Increasing by 48 liters takes 12 minutes.'],
  ],
};

export const lessonItems = [...Object.entries(rows).flatMap(([skill, list]) =>
  list.map(([prompt, answer, hint, explanation], index) => ({
    id: `lesson-${skill}-${index + 1}`, skill, prompt, answer, hint, explanation,
    level: index < 6 ? 'Medium' : 'Hard', guided: index < 3,
  })),
), ...extraLessonItems, ...marchMathItems, ...readingLessonItems, ...statisticalClaimsItems];

export function nextLessonChecks(items, prior, skill) {
  const seen = new Set(prior.map(item => item.ref.trim().toLowerCase()));
  return items.filter(item => item.skill === skill && !seen.has(item.id.toLowerCase()));
}

export const graphDemos = {
  system: {
    title: 'Solve a system by finding the intersection',
    prompt: 'Where do y = x + 1 and y = 7 − x cross? Enter the x-coordinate.',
    first: 'y = x + 1', second: 'y = k − x', parameter: 'Second line intercept k', start: 7, min: 3, max: 9, target: 7,
    f: x => x + 1, g: (x, k) => k - x,
    points: k => [[(k - 1) / 2, (k + 1) / 2]],
    answer: 3,
    solution: 'At k = 7, x + 1 = 7 − x gives 2x = 6. Both lines give y = 4 at x = 3.',
    desmos: ['y=x+1', 'y=7-x', 'Select the intersection and report x, the quantity requested.'],
  },
  roots: {
    title: 'Find the larger root of a quadratic',
    prompt: 'What is the larger x-intercept of y = x² − 2x − 8?',
    first: 'y = x² − 2x + k', second: 'y = 0', parameter: 'Constant term k', start: -8, min: -12, max: 4, target: -8,
    f: (x, k) => x*x - 2*x + k, g: () => 0,
    points: k => k > 1 ? [] : k === 1 ? [[1, 0]] : [[1 - Math.sqrt(1 - k), 0], [1 + Math.sqrt(1 - k), 0]],
    answer: 4,
    solution: 'At k = −8 the expression factors into (x − 4)(x + 2). The larger intercept has x = 4.',
    desmos: ['y=x^2-2x-8', 'y=0', 'Select the rightmost intersection and substitute into the original equation.'],
  },
  parameter: {
    title: 'Adjust a parameter until the lines are parallel',
    prompt: 'Choose k so y = kx − 2 and y = 2x + 3 have no points in common. Enter that value of k.',
    first: 'y = 2x + 3', second: 'y = kx − 2', parameter: 'Second line slope k', start: 0, min: -1, max: 4, target: null,
    f: x => 2*x + 3, g: (x, k) => k*x - 2,
    points: k => k === 2 ? [] : [[5 / (k - 2), 10 / (k - 2) + 3]],
    answer: 2,
    solution: 'At k = 2, both slopes are 2. The intercepts are −2 and 3, so the lines remain distinct and never meet.',
    desmos: ['y=2x+3', 'y=kx-2', 'Add the k slider. Verify exact parallelism by comparing both slopes and intercepts.'],
  },
};

export function plotGraph(canvas, demo, parameter) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const { width, height } = canvas;
  const X = x => width * (x + 6) / 12;
  const Y = y => height * (9 - y) / 18;
  ctx.clearRect(0, 0, width, height);
  function line(x1, y1, x2, y2, color) {
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(X(x1), Y(y1));
    ctx.lineTo(X(x2), Y(y2));
    ctx.stroke();
  }
  for (let x = -6; x <= 6; x++) line(x, -9, x, 9, x ? '#dfe7e0' : '#839e8e');
  for (let y = -9; y <= 9; y++) line(-6, y, 6, y, y ? '#dfe7e0' : '#839e8e');
  ctx.font = '12px system-ui';
  ctx.fillStyle = '#2c5345';
  for (let x = -5; x <= 5; x++) if (x) ctx.fillText(String(x), X(x) + 3, Y(0) + 15);
  for (let y = -8; y <= 8; y += 2) if (y) ctx.fillText(String(y), X(0) + 5, Y(y) - 4);
  ctx.lineWidth = 3;
  for (const [fn, color] of [[demo.f, '#227c55'], [demo.g, '#b35932']]) {
    ctx.strokeStyle = color;
    ctx.beginPath();
    for (let i = 0; i <= 240; i++) {
      const x = -6 + i / 20;
      if (!i) ctx.moveTo(X(x), Y(fn(x, parameter)));
      else ctx.lineTo(X(x), Y(fn(x, parameter)));
    }
    ctx.stroke();
  }
  ctx.fillStyle = '#172e28';
  for (const [x, y] of demo.points(parameter)) {
    ctx.beginPath(); ctx.arc(X(x), Y(y), 5, 0, Math.PI * 2); ctx.fill();
  }
}
