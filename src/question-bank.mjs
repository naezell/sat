import { stretchAlgebra } from './stretch-algebra.mjs';
import { stretchApplied } from './stretch-applied.mjs';
import { stretchReading } from './stretch-reading.mjs';
import { stretchWriting } from './stretch-writing.mjs';
import { eliteMath } from './elite-math.mjs';
import { eliteWriting } from './elite-writing.mjs';
import { eliteReading } from './elite-reading.mjs';
import { hardMathDepth } from './hard-math-depth.mjs';
import { focusedLessonItems } from './focused-lessons.mjs';
import { playbookMethodItems } from './test-playbook.mjs';
import { reasoningItems } from './reading-reasoning.mjs';
import { progressForms } from './progress-checks.mjs';
import { mistakePatterns } from './mistake-patterns.mjs';
import { recoveryItems } from './recovery-sprint.mjs';
import { methodLabItems } from './math-method-lab.mjs';
import { accuracyItems } from './accuracy-practice.mjs';
import { adaptiveItems } from './adaptive.mjs';
import { coachItems } from './coach-items.mjs';
import { dailyPractice } from './daily-bank.mjs';
import { calculatorItems } from './desmos-course.mjs';
import { addHardChoiceReasons } from './hard-choice-reasons.mjs';
import { hardMathItems } from './hard-math-module.mjs';
import { expandedPractice } from './hard-skill-practice.mjs';
import { lessonItems } from './lessons.mjs';
import { methodRepairItems } from './math-method-repair.mjs';
import { readingPractice } from './mock-reading.mjs';
import { mockItems } from './mock.mjs';
import { pacingItems } from './pacing.mjs';
import { precisionItems } from './precision-drills.mjs';
import { questions } from './questions.mjs';
import { readingClinicItems, readingDiagnostic, readingTransfer } from './reading-clinic.mjs';
import { allReadingModules as readingModules } from './reading-modules.mjs';
import { proofGuided, proofRetests } from './reading-proof.mjs';
import { diagnosisItems, mixedTransferItems } from './skill-lab.mjs';
import { teachingItems } from './teaching.mjs';

export const stretchBank = [...stretchAlgebra, ...stretchApplied, ...stretchReading, ...stretchWriting];
export const eliteBank = [...eliteMath, ...eliteReading, ...eliteWriting, ...stretchBank];
export const questionBank = [...new Set([
  ...eliteBank,
  ...hardMathDepth, ...focusedLessonItems, ...playbookMethodItems, ...reasoningItems, ...Object.values(progressForms).flat(), ...dailyPractice, ...questions, ...readingPractice, ...expandedPractice, ...lessonItems, ...pacingItems, ...adaptiveItems,
  ...mockItems, ...calculatorItems, ...methodRepairItems, ...Object.values(readingModules).flat(), ...coachItems, ...hardMathItems,
  ...readingDiagnostic, ...readingClinicItems, ...readingTransfer, ...proofGuided, ...proofRetests, ...teachingItems,
  ...diagnosisItems, ...Object.values(mistakePatterns).map(row => row.check), ...mixedTransferItems, ...accuracyItems, ...precisionItems, ...methodLabItems, ...recoveryItems,
])].map(addHardChoiceReasons);

export const questionById = Object.fromEntries(questionBank.map(item => [item.id, item]));

export function wrongChoiceReason(item, response) {
  if (!item.choices || !/^\d+$/.test(response)) return undefined;
  const index = Number(response);
  return index === item.answer ? undefined : item.choiceReasons?.[index];
}
