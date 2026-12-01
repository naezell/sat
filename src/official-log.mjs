export const officialOutcomes = { correct: 'Correct', guess: 'Correct but guessed', miss: 'Missed', skipped: 'Skipped' };
const aliases = { correct: 'correct', guess: 'guess', guessed: 'guess', miss: 'miss', missed: 'miss', skipped: 'skipped', skip: 'skipped' };

export function parseOfficialLog(text, fallback) {
  if (!Object.hasOwn(officialOutcomes, fallback)) throw new Error('Choose a default result.');
  const lines = text.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  if (!lines.length || lines.length > 30) throw new Error('Enter 1 to 30 item IDs or short labels.');
  const seen = new Set();
  return lines.map((line, index) => {
    const [label, status, ...other] = line.split(/[,\t]/).map(part => part.trim());
    const outcome = status === undefined ? fallback : aliases[status.toLowerCase()];
    if (!label || label.length > 60 || other.length || !Object.hasOwn(officialOutcomes, outcome)) {
      throw new Error(`Line ${index + 1} needs an item ID or short label, optionally followed by correct, guess, miss, or skipped.`);
    }
    const ref = 'Official bank · ' + label.replace(/\s+/g, ' ');
    const key = ref.toLowerCase();
    if (seen.has(key)) throw new Error(`Line ${index + 1} repeats an item already in this batch.`);
    seen.add(key);
    return { ref, outcome };
  });
}

export function officialAttempts(parsed, assignment, attempts, date, timed, nextId) {
  const seen = new Set(attempts.map(row => row.ref.trim().toLowerCase()));
  return parsed.map(({ ref, outcome }) => ({
    id: nextId(), ref, outcome, date, timed, skill: assignment.skill, level: assignment.level,
    assignmentId: assignment.id, confidence: outcome === 'guess' ? 'low' : 'unknown', fresh: !seen.has(ref.toLowerCase()),
  }));
}
