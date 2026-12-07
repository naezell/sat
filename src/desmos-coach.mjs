import { grade } from './model.mjs';

function normalize(input) {
  return input.toLowerCase().replaceAll('−', '-').replaceAll('₁', '_1')
    .replaceAll('²', '^2').replaceAll('³', '^3').replaceAll('×', '*')
    .replace(/\s+/g, '').replaceAll('x_1', 'x1').replaceAll('y_1', 'y1');
}

export function reviewDesmosDrill(lesson, difficulty, method, setup, response) {
  const drill = lesson.drills[difficulty];
  const correct = grade(drill, response);
  const notes = [];
  const typed = setup.split(/[\r\n;]+/).filter(line => line.trim()).map(normalize);
  const work = typed.join('\n');

  if (method === 'desmos') {
    if (drill.handShortcut) notes.push(drill.handShortcut);
    if (lesson.id === 'list-regression' && work.includes('~') && /x1/.test(work)) {
      const firstFit = typed.findIndex(line => line.includes('~'));
      if (!typed.slice(0, firstFit).some(line => line.startsWith('x1=['))) {
        notes.push('Define x₁ as a list before the regression so Desmos uses those values as observations.');
      }
    }
    if (lesson.id === 'bracket-regression' && work.includes('~') && /x1=\[/.test(work)) {
      notes.push('Use one scalar expression per bracket slot. Leave the x₁ sample list out of this system.');
    }
    if (lesson.id === 'typing' && difficulty === 1) {
      const angleModes = setup.match(/\b(?:degrees|radians)\b/gi) ?? [];
      const lastMode = angleModes.at(-1)?.toLowerCase();
      const mixesUnits = (lastMode === 'degrees' && work.includes('sin(pi/6)')) ||
        (lastMode === 'radians' && work.includes('sin(32)')) ||
        (work.includes('sin(32)') && work.includes('sin(pi/6)'));
      if (mixesUnits) notes.push('These inputs mix degrees and radians. Convert both angles to the same unit and set that mode with the wrench.');
    }
    if (/switch[^\n]*scientific|scientificmode/.test(work)) {
      notes.push('Graphing definitions are unavailable in Scientific mode. Keep the calculation in Graphing if you need those definitions.');
    }
    const exampleLines = [...drill.solution.matchAll(/`([^`]+)`/g)].map(match => normalize(match[1]));
    if (!notes.length && typed.length === exampleLines.length && typed.every((line, index) => line === exampleLines[index])) {
      notes.push('Your entries match the worked setup.');
    }
  }

  if (!correct && !drill.choices && /^[-−]?\d+(?:\.\d+)?\s*\/\s*-?0+(?:\.0+)?$/.test(response)) {
    notes.push('The denominator is zero. Enter a defined number or fraction.');
  }
  if (!correct && lesson.id === 'equation' && !difficulty && Number(response) === 44) {
    notes.push('44 is the y-coordinate, where the two sides agree. Read x for the original variable t.');
  }
  if (!correct && lesson.id === 'equation' && difficulty === 1 && ['2', '3'].includes(response)) {
    notes.push('Use both intersection x-values and keep the sign of the negative solution.');
  }
  if (!correct && lesson.id === 'system' && !difficulty && response === '1') {
    notes.push('The question asks for y. Read the second coordinate of the intersection.');
  }
  return { correct, notes };
}
