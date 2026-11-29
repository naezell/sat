export const firstMoves = {
  math: [
    {
      title: 'Choose a short algebra move',
      prompt: 'What is x if 6x − 15 = 27?',
      options: ['Graph both sides and find the intersection.', 'Add 15 to both sides, then divide by 6.', 'Enter the constants in a table.'],
      answer: 1,
      explanation: 'Adding 15 gives 6x = 42. Two short algebra steps are enough. Graphing y = 6x − 15 and y = 27 also works, but takes more setup.',
    },
    {
      title: 'Find the right intersection',
      prompt: 'The graphs y = x² − 3x − 5 and y = 2x + 9 intersect twice. What is the y-coordinate of the rightmost point?',
      options: ['Graph both equations and select the point with the greater x-coordinate.', 'Graph only the parabola and tap its rightmost x-intercept.', 'Read the greater x-coordinate and submit it.'],
      answer: 0,
      explanation: 'Graph both sides, identify the point farther right, and read its y-coordinate. Algebra also works by equating the expressions and substituting the larger root into either equation.',
    },
    {
      title: 'Translate a systems problem',
      prompt: 'A craft fair sells 22 passes. A day pass costs $6 and a weekend pass costs $10. The fair collects $164. How many weekend passes were sold?',
      options: ['Divide revenue by the price of a weekend pass.', 'Set the two ticket prices equal.', 'Name both counts and write one equation for the count and one for revenue.'],
      answer: 2,
      explanation: 'Let d and w stand for the pass counts. Write d + w = 22 and 6d + 10w = 164. With the setup in place, substitution or graphing can give w.',
    },
    {
      title: 'Recognize parallel lines',
      prompt: 'The lines y = 2x + 3 and y = kx − 2 never intersect. Find k.',
      options: ['Compare the slopes and confirm the intercepts are different.', 'Set k to zero because the lines never meet.', 'Keep zooming out until the lines look parallel.'],
      answer: 0,
      explanation: 'Set the slopes equal. The intercepts already differ. A quick graph with a slider can confirm the result, but a crossing outside the window is easy to miss.',
    },
    {
      title: 'Set up successive percent changes',
      prompt: 'An $80 price goes up by 20% and then falls by 20% of the new price. What is the final price?',
      options: ['Cancel the two percentages before doing any calculation.', 'Write one expression with a multiplier for each change.', 'Subtract 20 from the price twice.'],
      answer: 1,
      explanation: 'Start with 80 × 1.20 × 0.80. The second change uses the updated price. Type one expression if you want the calculator to handle the arithmetic.',
    },
    {
      title: 'Evaluate an exponential model',
      prompt: 'A model is f(t) = 120(1.5)ᵗ. What is f(3) − f(1)?',
      options: ['Evaluate f(3 − 1).', 'Subtract 1.5 from the starting value.', 'Define f once and enter f(3) − f(1).'],
      answer: 2,
      explanation: 'Compute two outputs and subtract. You can write the two terms by hand or evaluate the difference on a new line in Desmos.',
    },
  ],
  reading: [
    {
      title: 'Spot a sentence boundary',
      prompt: 'The volunteers finished the mural ____ a sudden downpour kept them from photographing it.',
      options: ['Identify whether both sides of the blank can stand as sentences.', 'Read the whole sentence aloud and pick the punctuation that sounds natural.', 'Choose whichever option places a comma nearest the blank.'],
      answer: 0,
      explanation: '“The volunteers finished the mural” and “a sudden downpour kept them from photographing it” each have a subject and verb. Then check which punctuation or conjunction can join two complete clauses.',
    },
    {
      title: 'Predict a transition',
      prompt: 'The draft map identified the locations of the stations. ____ it omitted the routes that connected them.',
      options: ['Treat the second sentence as the result of the first.', 'Decide how the two ideas relate before looking at transition words.', 'Pick the most formal transition.'],
      answer: 1,
      explanation: 'The second sentence contrasts what the map included with what it left out. Naming the relationship helps you pick a transition that expresses contrast.',
    },
    {
      title: 'Read the writing goal first',
      prompt: 'The notes cover a garden’s location, cost, and shade. The student wants to compare the cost of this garden with a second project.',
      options: ['Read the notes in order and choose the option with the most facts.', 'Start with the location so the comparison has context.', 'Pull out the cost of each project and check that the option compares them.'],
      answer: 2,
      explanation: 'The stated goal is a comparison of costs. Find the two relevant amounts first. Other accurate details can still distract from that goal.',
    },
    {
      title: 'Match evidence to the claim',
      prompt: 'A researcher claims that shade cloth helps seedlings on hotter days but has little effect on cooler days.',
      options: ['Look for a clear benefit on hot days and a small or negligible difference on cool days.', 'Look for any result that mentions seedlings on a hot day.', 'Look for the largest number in the evidence choices.'],
      answer: 0,
      explanation: 'The claim has two conditions. Look for evidence that covers both. A large hot-day effect alone leaves the cool-day part unresolved.',
    },
    {
      title: 'Predict meaning from context',
      prompt: 'The museum described the attribution as ____ because new records could change it.',
      options: ['Pick the word that looks most familiar.', 'Paraphrase the blank from “new records could change it.”', 'Treat the blank as a general compliment.'],
      answer: 1,
      explanation: 'Predict something like “tentative” before checking the choices. The evidence is the possibility of revision, so tone alone is too broad.',
    },
    {
      title: 'Find the subject that controls the verb',
      prompt: 'A collection of recordings from several theaters ____ the company’s early experiments.',
      options: ['Match the verb to “theaters,” the nearest noun.', 'Match the verb to “recordings” because the sentence is about audio.', 'Locate the main subject by setting aside “of recordings from several theaters.”'],
      answer: 2,
      explanation: 'The subject is “collection,” a singular noun. Temporarily setting aside the intervening phrases keeps nearby plurals from controlling the choice.',
    },
  ],
};

export const calculatorMoves = [
  {
    title: 'Find an intersection outside the current window',
    prompt: 'Enter the two lines and find their intersection’s x-coordinate.',
    entries: ['y=x-20', 'y=-x+22'],
    answer: 21,
    check: 'Zoom out or adjust the x-axis range to include x = 21. The two lines meet at (21, 1). Tap the point and read the first coordinate.',
  },
  {
    title: 'Evaluate a function with a table',
    prompt: 'Enter the function. Make a table for inputs 0, 1, and 2. How much greater is f(2) than f(1)?',
    entries: ['f(x)=18(1.5)^x', 'Table first column: x₁ with values 0, 1, 2', 'Table second column: f(x₁)'],
    answer: 13.5,
    check: 'The outputs at inputs 1 and 2 are 27 and 40.5. Subtract 27 from 40.5. Once the function is defined, f(2)-f(1) also gives the difference directly.',
  },
  {
    title: 'Fit a line from a table',
    prompt: 'Enter the table and fit a linear model. What does it predict when x = 6?',
    entries: ['Table x₁: 1, 2, 4', 'Table y₁: 7, 10, 16', 'New expression line: y₁ ~ m x₁ + b', 'New expression line: 6m + b'],
    answer: 22,
    check: 'The fit gives m = 3 and b = 4, so the prediction is 22. Verify that the data give the same slope between successive points.',
  },
];
