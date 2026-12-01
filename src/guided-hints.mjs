const hints = {
  'lesson-systems-1': [
    'Break the total into the number of tickets of each type and the revenue those tickets bring in.',
    'If all 16 tickets were student tickets, how much would they bring in? Each regular ticket adds the difference between the two prices.',
  ],
  'lesson-nonlinearEq-1': [
    'Move all terms to one side so you can use the zero-product property.',
    'Look for two integers that multiply to negative 20 and add to 1. Solve both factors and compare the roots.',
  ],
  'lesson-equivalent-1': [
    'An identity holds for every value of x. Try a value of x that eliminates the terms you do not need.',
    'At x = 0 the left side becomes 2a, and the right side is just its constant term.',
  ],
  'lesson-nonlinearFn-1': [
    'Decide whether the question asks for the input at the vertex or the height of the vertex.',
    'The squared expression is never negative. Find the input that makes it zero, then evaluate the entire function there.',
  ],
  'lesson-inequalities-1': [
    'The fixed charge is paid once. Express the total cost for n tickets and compare it with the budget.',
    'Subtract 55 from the budget, then divide by 12. For the maximum whole number of tickets, test the integers just below and above that result.',
  ],
  'lesson-boundaries-1': [
    'Read the words on each side of the blank as a complete thought. Find a subject and verb on each side.',
    'Both clauses can stand alone. Look for a choice that joins them with punctuation that can separate two complete sentences.',
  ],
  'lesson-evidence-1': [
    'Name the outcome the school measured and the two conditions it compared.',
    'The groups have the same number of books. Compare the counts returned on time rather than details shared by both groups.',
  ],
  'reading-lesson-inferences-01': [
    'Identify what the trial measured and what it left unmeasured.',
    'Sales rose during the trial, but visitor counts are unknown. Look for a conclusion that leaves room for both explanations.',
  ],
  'reading-lesson-synthesis-01': [
    'Read the stated goal and set aside notes unrelated to that goal.',
    'A comparison needs both halls. Check the direction and size of the difference between their seat counts.',
  ],
  'reading-lesson-form-01': [
    'Find the subject of the sentence before choosing a verb.',
    'Read the sentence without “of extra trays.” Match the verb to the remaining subject and the time frame in the passage.',
  ],
};

export function usesLessonHints(run, item) {
  return run.kind === 'lesson' && !run.endsAt && run.walkStage !== 'retest' && item.guided &&
    Object.hasOwn(hints, item.id);
}

export function lessonHints(run, item) {
  return usesLessonHints(run, item) && Object.hasOwn(run.firstAttempts, item.id) ? hints[item.id] : [];
}

export function revealLessonHint(run, item) {
  if (run.feedback[item.id] !== 'retry') return false;
  const shown = run.hintCounts?.[item.id] ?? 0;
  if (shown >= lessonHints(run, item).length) return false;
  (run.hintCounts ??= {})[item.id] = shown + 1;
  return true;
}
