export const conditions = {
  first: 'First time seeing any questions on this Bluebook form',
  sitting: 'Finished all four modules in one sitting',
  timing: 'Used test-day timing and breaks, including any approved accommodations',
  independent: 'Worked independently with approved tools',
  uninterrupted: 'Completed the test without extra pauses or interruptions',
};
export const obstacles = {
  rushed: 'Rushed near the end',
  stuck: 'Spent too long on a question',
  focus: 'Lost focus or felt fatigued',
  nerves: 'Nerves disrupted my routine',
  device: 'Had a device or setup issue',
  none: 'No obvious disruption',
};
export const debriefSections = { math: 'Math', reading: 'Reading and Writing', both: 'Both sections', unsure: 'Unsure' };
const uniqueKeys = (values, allowed) => [...new Set(Array.isArray(values) ? values : [])].filter(key => Object.hasOwn(allowed, key));

export function testDayDetails(data) {
  const checks = uniqueKeys(data?.checks, conditions);
  const issues = uniqueKeys(data?.issues, obstacles).filter((issue, _, all) => issue !== 'none' || all.length === 1);
  const section = Object.hasOwn(debriefSections, data?.section) ? data.section : '';
  return { checks, issues, section, ...(['math', 'reading'].includes(section) && ['1', '2'].includes(data?.module) ? { module: data.module } : {}) };
}

export const qualifies = details => Object.keys(conditions).every(key => details?.checks?.includes(key));

