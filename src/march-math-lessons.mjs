export const marchMathLessons = {
  linearFunctions: {
    title: 'Use slope to move between inputs',
    intro: 'Find the change in output per unit of input. Use that rate to reach the requested point.',
    problem: 'A linear function has f(2) = 13 and f(6) = 29. What is f(−1)?',
    steps: ['The input increases by 4 and the output by 16.', 'The slope is 16/4 = 4.', 'Moving from 2 to −1 changes the output by −3(4), so f(−1) = 1.'],
    cue: 'Write the signed input change before multiplying by slope.',
  },
  circles: {
    title: 'Read the radius before using a circle formula',
    intro: 'Identify the squared radius in the equation and match the requested quantity.',
    problem: 'The circle (x − 4)² + (y + 2)² = 36 has what diameter?',
    steps: ['The center is (4, −2). The signs in the equation point back to those coordinates.',
      'The right side is r², so r = √36 = 6.', 'The question asks for diameter, which is 2r = 12.'],
    cue: 'Write r next to the radius and d next to the diameter before substituting.',
  },
  probability: {
    title: 'Choose the right group for a probability',
    intro: 'The condition determines the denominator. Count successful outcomes within that group.',
    problem: 'Of 72 club members, 30 compete. Of the competitors, 18 are first-year members. What is the chance that a randomly chosen competitor is a first-year member?',
    steps: ['Limit the eligible group to the 30 competitors.', 'Eighteen of those competitors are first-year members.',
      'Divide 18 by 30 to get 3/5. The 72 club members are the larger group.'],
    cue: 'Read after “given” or “among” to find the denominator.',
  },
  models: {
    title: 'Read a model in the units of the question',
    intro: 'Translate an input, output, or rate back into what it measures.',
    problem: 'A model predicts a tank holds 34 L at minute 2 and 61 L at minute 11. How long after minute 11 will it hold 79 L?',
    steps: ['The level rises by 27 L in 9 minutes.', 'The rate is 3 L per minute.', 'From 61 to 79 is an increase of 18 L, so the answer is six minutes after minute 11.'],
    cue: 'Check whether the question asks for an elapsed interval or a clock reading.',
  },
  area: {
    title: 'Track how length, area, and volume scale',
    intro: 'Draw or label dimensions before calculating. Uniform changes in size affect areas and volumes differently.',
    problem: 'A rectangular box has volume 40 cm³. Each dimension is doubled. What is the new volume?',
    steps: ['Volume multiplies length, width, and height.', 'Doubling each factor multiplies the product by 2³ = 8.', 'The new volume is 40 × 8 = 320 cm³.'],
    cue: 'Use a squared factor for area and a cubed factor for volume only when every relevant length scales.',
  },
};

const rows = {
  linearFunctions: [
    ['A linear function has g(1) = 9 and g(4) = 21. What is g(6)?', 29, 'The slope is 4. Two steps from 4 to 6 add 8 to 21.'],
    ['A linear function has h(−2) = 16 and h(2) = 4. What is h(0)?', 10, 'Halfway between the two inputs, the output is halfway between 16 and 4.'],
    ['A linear function loses 7 in output every time the input increases by 2. If f(5) = 20, what is f(1)?', 34, 'Moving back two intervals of length 2 adds 7 twice.'],
    ['The linear function p satisfies p(3) = 15 and p(7) = 5. What is p(1)?', 20, 'The slope is −10/4 = −2.5. Going back 2 adds 5.'],
    ['The line y = mx + b passes through (−3, 14) and (5, −2). What is b?', 8, 'The slope is −16/8 = −2. Use 14 = 6 + b.'],
    ['For linear f, f(4) − f(−2) = 27 and f(−2) = −4. What is f(0)?', 5, 'The slope is 27/6 = 4.5. Moving forward by 2 adds 9 to −4.'],
    ['Two linear functions have f(0) = 2 and g(0) = 14. Their slopes are 5 and −1, respectively. At what input are their outputs equal?', 2, 'Set 5x + 2 = −x + 14. Then 6x = 12.'],
  ],
  circles: [
    ['A circle has a diameter of 18 units. What is its area divided by π?', 81, 'The radius is 9. The area divided by π is 9² = 81.'],
    ['The equation of a circle is (x + 1)² + (y − 7)² = 64. What is its radius?', 8, 'The radius is the positive square root of 64.'],
    ['A circle has circumference 30π units. What is its area divided by π?', 225, 'The radius is 30π/(2π) = 15. Square the radius.'],
    ['A circle centered at (−2, 5) passes through (4, 13). What is its diameter?', 20, 'The radius is √(6² + 8²) = 10, so the diameter is 20.'],
    ['A 45° arc has length 3π units. What is the circle’s radius?', 12, 'The arc is one eighth of the circumference. Then C = 24π and r = 12.'],
    ['The circle x² + y² − 8x + 6y = 11 has what radius?', 6, 'Completing both squares gives (x − 4)² + (y + 3)² = 36.'],
    ['A circle’s radius grows from 5 to 12 units. By how much does its area increase, divided by π?', 119, 'Subtract the squared radii to get 144 − 25 = 119.'],
  ],
  probability: [
    ['Of 60 students, 24 study French. Of the French students, 9 also study history. What is the probability that a randomly chosen French student also studies history?', 3/8, 'Divide the 9 students studying both by the 24 French students.'],
    ['A bag has 7 red and 13 blue tokens. One token is drawn at random. What is the probability it is blue?', 0.65, 'The full sample is 20 tokens, of which 13 are blue.'],
    ['Of 40 deliveries, 15 were picked up before noon. Three of those 15 arrived late. What is the probability that a randomly chosen before-noon delivery arrived late?', 0.2, 'The before-noon condition limits the denominator to 15.'],
    ['A cabinet has 36 labeled and 24 unlabeled bins. Half of its unlabeled bins are empty. If an unlabeled bin is selected at random, what is the probability that it is empty?', 0.5, 'The sample is the 24 unlabeled bins, and 12 of those are empty.'],
    ['Of 80 survey respondents, 30 bike to work. Eleven bike to work and work evenings. What is the probability that a randomly chosen respondent both bikes to work and works evenings?', 11/80, 'Both characteristics describe a subset of the whole group of 80.'],
    ['A box holds 80 cards. Thirty-four have a circle. Fourteen have both a circle and a star. What is the probability that a randomly chosen circle card has no star?', 10/17, 'Twenty circle cards lack stars. Divide by all 34 circle cards.'],
    ['In a class, 18 of the 30 students who chose photos also chose maps. Ten of the 20 students who did not choose photos chose maps. A student who chose maps is randomly selected. What is the probability this student also chose photos?', 9/14, 'The eligible group contains 18 + 10 = 28 map choosers, 18 of whom also chose photos.'],
  ],
  models: [
    ['A model predicts a runner has traveled 9 miles at hour 1 and 27 miles at hour 3. At its constant rate, how many miles does the runner cover per hour?', 9, 'The change of 18 miles over 2 hours is 9 miles per hour.'],
    ['A model predicts a bill of 26 + 4m dollars for m miles. What bill does it predict for 7 miles?', 54, 'Substitute 7 to get 26 + 28 = 54.'],
    ['A tank model predicts 60 L at minute 2 and 45 L at minute 5. The change is linear. At what minute is the volume 30 L?', 8, 'It drops 5 L per minute. From 45 to 30 takes another 3 minutes.'],
    ['An estimate for monthly revenue is R(n) = 500 + 22n dollars, where n is the number of new clients. How much does predicted revenue change from 3 to 8 new clients?', 110, 'The difference is 5 clients at $22 each. The starting term cancels.'],
    ['A snow-depth model gives 3 cm at hour 4 and 10 cm at hour 11. If the relationship is linear, what depth does it predict at hour 8?', 7, 'The rate is 1 cm per hour. Add 4 cm to the measurement at hour 4.'],
    ['A treatment lowers a measured quantity from 98 units on day 3 to 63 on day 10. At the same linear rate, how many days after day 10 until it reaches 28?', 7, 'The rate is −5 units per day. A further 35-unit drop takes 7 days.'],
    ['A linear model predicts 110 units for 2 machines and 215 units for 9 machines. How many additional units does it predict if the number of machines goes from 9 to 15?', 90, 'The slope is 105/7 = 15 units per machine. Six additional machines add 90 units.'],
  ],
  area: [
    ['A rectangle has length 11 cm and width 6 cm. What is its area in square centimeters?', 66, 'Multiply the two labeled lengths.'],
    ['A triangle’s base is 14 cm and its perpendicular height is 9 cm. What is its area in square centimeters?', 63, 'Multiply by one-half to get 14 × 9 / 2.'],
    ['A rectangular prism has volume 216 cm³ and height 9 cm. What is the area of its base in square centimeters?', 24, 'Divide the volume by height.'],
    ['A square with area 49 cm² has its side length multiplied by 3. What is the new area?', 441, 'Both dimensions triple, so multiply the area by 9.'],
    ['A cylinder has volume 112π units³ and base radius 4 units. What is its height?', 7, 'Use 112π = 16πh.'],
    ['A model has volume 54 units³. Each of its three dimensions is multiplied by 2/3 to make the final model. What is the final volume?', 16, 'Multiply 54 by (2/3)³ = 8/27.'],
    ['A box has a square base with side 7 cm and is 11 cm tall. What is the total surface area of the closed box in square centimeters?', 406, 'There are two 49 cm² squares and four 77 cm² side faces.'],
  ],
};

export const marchMathItems = Object.entries(rows).flatMap(([skill, list]) =>
  list.map(([prompt, answer, explanation], index) => ({
    id: 'march-math-' + skill + '-' + (index + 1), skill, prompt, answer, explanation,
    hint: marchMathLessons[skill].cue, level: index < 5 ? 'Medium' : 'Hard', guided: index < 3,
  })),
);
