import { advancedReading } from './advanced-reading.mjs';
import { hardCoverageMath } from './hard-coverage-math.mjs';
import { hardCoverageReading } from './hard-coverage-reading.mjs';
import { practiceExposure } from './daily-session.mjs';
import { calibrationMath, calibrationReading, evidencePractice, syntaxPractice } from './calibration-practice.mjs';
import { addDailyChoiceReasons } from './daily-choice-reasons.mjs';
import { adaptiveItems } from './adaptive.mjs';
import { coachItems } from './coach-items.mjs';
import { calculatorItems } from './desmos-course.mjs';
import { expandedPractice } from './hard-skill-practice.mjs';
import { methodRepairItems } from './math-method-repair.mjs';
import { readingPractice } from './mock-reading.mjs';
import { pacingItems } from './pacing.mjs';
import { precisionItems } from './precision-drills.mjs';
import { questions } from './questions.mjs';
import { rotationQuestions } from './rotation-questions.mjs';

// Fixed forms and diagnostics keep their own items. Also exclude dedicated
// checks, guided items, and clinic prompts that need a special response UI.
export const dailyPractice = [
  ...coachItems, ...expandedPractice, ...questions, ...readingPractice,
  ...adaptiveItems.filter(item => !['setup', 'concept', 'reserve'].includes(item.mode)),
  ...calculatorItems.filter(item => item.topic === 'mixed'), ...methodRepairItems.filter(item => item.topic === 'repair'),
  ...pacingItems,
  ...precisionItems.filter(item => item.mode === 'entry'),
  ...rotationQuestions, ...calibrationMath, ...calibrationReading, ...evidencePractice, ...syntaxPractice,
  ...hardCoverageMath, ...hardCoverageReading, ...advancedReading,
].filter(item => !item.guided && !item.reserved).map(addDailyChoiceReasons);

export const hardPracticeSkills = [...new Set(dailyPractice.filter(item => item.level === 'Hard').map(item => item.skill))];

export function freshHardPractice(state, skill) {
  const seen = practiceExposure(state);
  const items = [];
  for (const item of dailyPractice) {
    if (item.level !== 'Hard' || item.skill !== skill || seen.has(item.id.toLowerCase())) continue;
    items.push(item);
    seen.add(item.id.toLowerCase());
    if (items.length === 4) break;
  }
  return items;
}
