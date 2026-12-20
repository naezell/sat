// Different probability models for delayed practice. Each response can be
// entered exactly as a fraction or decimal within the SAT answer field.
const scenarios = [
  ['Medium', 'A fair spinner is divided into equal sectors numbered 1 through 12. What is the probability that the number on a single spin is a multiple of 3 or a multiple of 4?',
    1 / 2, 'The multiples of 3 are 3, 6, 9 and 12. The multiples of 4 add only 4 and 8 because 12 is already counted. Six of the 12 numbers qualify, so the probability is 1/2.'],
  ['Medium', 'A randomly selected ticket wins a prize with probability 0.24. Exactly 18 of the tickets in the drawing win prizes. If every ticket is equally likely to be selected, how many tickets do not win prizes?',
    57, 'If there are n tickets, 18/n = 0.24, so n = 75. Subtract the 18 winning tickets to get 57.'],
  ['Medium', 'A robot lands at a uniformly random point inside a rectangular field measuring 12 meters by 15 meters. A 1-meter-wide strip runs along all four edges inside the field. What is the probability that the robot lands outside the strip?',
    13 / 18, 'Remove 1 meter from each end of both dimensions. The inner rectangle measures 10 by 13, so its area is 130 out of 180 square meters. The probability is 13/18.'],
  ['Medium', 'In a group of 80 students, 30 take art, 22 take music, and 12 take both. One student is selected at random. What is the probability that this student takes neither class?',
    1 / 2, 'Adding the two enrollments counts the 12 taking both twice. There are 30 + 22 − 12 = 40 taking at least one class, leaving 40 of 80 taking neither.'],
  ['Hard', 'A weather station sends two signals independently. The probabilities of successful reception are 0.8 for the first signal and 0.7 for the second. What is the probability that exactly one signal is received?',
    0.38, 'Only the first succeeds with probability 0.8 × 0.3 = 0.24. Only the second succeeds with probability 0.2 × 0.7 = 0.14. Add the disjoint cases to get 0.38.'],
  ['Hard', 'Each of three independent trials has the same probability p of success. The probability that at least one trial succeeds is 0.936. What is p?',
    0.6, 'All three fail with probability 1 − 0.936 = 0.064. Therefore (1 − p)³ = 0.064, so 1 − p = 0.4 and p = 0.6.'],
  ['Hard', 'Factory A produces 60% of a company’s tiles and factory B produces the rest. Of the tiles produced at A, 2% are cracked. At B, 3% are cracked. Given that a randomly selected tile is cracked, what is the probability it came from A?',
    0.5, 'For every 10,000 tiles, A accounts for 6,000 × 0.02 = 120 cracked tiles. B accounts for 4,000 × 0.03 = 120. Of the 240 cracked tiles, half are from A.'],
  ['Hard', 'A bag holds 8 white beads and some purple beads. After 6 purple beads are added, the probability of drawing a white bead at random is two-thirds of the original probability. How many purple beads were originally in the bag?',
    4, 'Let n be the initial total. Then 8/(n + 6) = (2/3)(8/n). Clearing denominators gives 3n = 2n + 12, so n = 12. Subtract the 8 white beads to get 4 purple beads.'],
  ['Hard', 'At an event, 7 of 10 speakers present in English and the others present in Spanish. Two different speakers are selected uniformly at random to open and close the event. What is the probability they present in different languages?',
    7 / 15, 'The two orders are English then Spanish and Spanish then English. Their probabilities add to (7/10)(3/9) + (3/10)(7/9) = 42/90 = 7/15.'],
  ['Hard', 'Two fair six-sided dice, each numbered 1 through 6, are rolled independently. Given that their sum is 8, what is the probability that at least one die shows a 6?',
    2 / 5, 'The equally likely ordered pairs with sum 8 are (2,6), (3,5), (4,4), (5,3) and (6,2). Exactly two of those five pairs contain a 6.'],
];

export const probabilityPractice = scenarios.map(([level, prompt, answer, explanation], index) => ({
  id: 'probability-fresh-' + (index + 1), skill: 'probability', level, prompt, answer, explanation,
}));
