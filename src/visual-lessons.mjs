// These diagrams illustrate their own worked examples. Only proofView marks
// evidence from the student's actual problem, after the solution is available.
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const svg = (label, body) => `<svg viewBox="0 0 320 170" role="img" aria-label="${esc(label)}" class="worked-svg">${body}</svg>`;
const point = (x,y,label,offset=9) => `<circle cx="${x}" cy="${y}" r="5" fill="#aa4b19"/><text x="${x+offset}" y="${y-7}">${label}</text>`;
const line = (x,y,endX,endY,color='#126549') => `<line x1="${x}" y1="${y}" x2="${endX}" y2="${endY}" stroke="${color}" stroke-width="3"/>`;
const formula = parts => '<div class="formula-steps">'+parts.map((value,i) =>
  '<p'+(i===parts.length-1?' class="current"':'')+'>'+value+'</p>').join('')+'</div>';

const examples = {
  intersection: {
    title:'Where two lines meet', skills:['systems','linearTwo','linearFunctions'],
    prompt:'If y = 2x + 1 and y = 7 − x, what is x + y at their intersection?',
    steps:['Graph y = 2x + 1. Start one unit above zero and rise two for each unit to the right.',
      'Add y = 7 − x. Its height falls by one for each unit to the right. Both lines have the same height at the crossing.',
      'Set 2x + 1 = 7 − x. Then 3x = 6, so x = 2 and y = 5. The question asks for their sum, 7.'],
    draw:i=>svg('Coordinate plane. Green line rises from (0, 1). ' + (i?'Blue line falls from (0, 7). ':'')+(i===2?'They meet at (2, 5).':''),
      Array.from({length:8},(_,k)=>`<path d="M40 ${148-k*18}h234 M${40+k*32} 14v134" stroke="#d7e3df"/>`).join('')+
      '<path d="M40 10V148H280" fill="none" stroke="#28463e"/><text x="288" y="153">x</text><text x="20" y="16">y</text><text x="24" y="163">0</text><text x="100" y="164">2</text><text x="22" y="64">5</text>'+
      line(40,130,136,22)+ (i ? line(40,22,264,148,'#3456a0') : '')+
      (i===2 ? '<path d="M40 58H104V148" stroke="#aa4b19" stroke-dasharray="4 3" fill="none"/>'+point(104,58,'(2, 5)',24) : '')),
  },
  circle: {
    title:'From radius to chord', skills:['circles','triangles','trig'],
    prompt:'A circle of radius 5 has a chord 3 units from its center. How long is the chord?',
    steps:['Draw a radius to one endpoint of the chord. Its length is 5.',
      'Drop a perpendicular from the center. It bisects the chord, so the unknown leg is half the required length.',
      'The half-length is √(5² − 3²) = 4. Double it to get the full chord, 8.'],
    draw:i=>svg('Circle with radius 5 and a horizontal chord'+(i?' bisected by a perpendicular of length 3.':'.'),
      '<circle cx="155" cy="84" r="75" fill="none" stroke="#62877b" stroke-width="2"/>'+
      line(95,129,215,129,'#3456a0')+line(155,84,215,129)+point(155,84,'O')+'<text x="192" y="100">5</text>'+
      (i ? line(155,84,155,129,'#aa4b19')+'<path d="M155 119h10v10" fill="none" stroke="#28463e"/><text x="136" y="108">3</text><text x="180" y="146">'+(i===2?'4':'?')+'</text>' : '')+
      (i===2?'<text x="120" y="146">4</text>':'')),
  },
  square: {
    title:'Find a minimum', skills:['equivalent','nonlinearEq','nonlinearFn'],
    prompt:'What is the minimum value of x² − 8x + 19?',
    steps:['Half the coefficient of x is −4. Its square is 16.','Use 16 of the 19 to complete a perfect square. This leaves 3 outside.','A real square is never negative. At x = 4 the square is zero, so the minimum value is 3.'],
    draw:i=>formula(['x² − 8x + 19','(x² − 8x + <mark>16</mark>) + 3','(x − 4)² + 3 ≥ <mark>3</mark>'].slice(0,i+1)),
  },
  distribute: {
    title:'Undo a negative factor', skills:['linear','inequalities'],
    prompt:'For what values of x is 11 − 3(2x − 1) ≥ 8?',
    steps:['Distribute −3 to both terms, including the negative one.','Combine constants and subtract 14 from both sides.','Divide both sides by −6. Reverse the inequality. Check x = 1 in the original expression to confirm the endpoint.'],
    draw:i=>formula(['11 − 6x <mark>+ 3</mark> ≥ 8','−6x ≥ −6','x <mark>≤</mark> 1'].slice(0,i+1)),
  },
  base: {
    title:'Track a changing percent base', skills:['percentages','rates'],
    prompt:'A price of $80 rises 25% and then falls 20%. What is the final price?',
    steps:['The starting amount is $80. Each grid unit represents $20.','The rise adds a quarter of $80, or $20. The new base is $100.','The fall removes a fifth of $100, also $20. The final price is $80. The two percentages use different bases.'],
    draw:i=>svg('Price bars for the displayed steps', [80,100,80].slice(0,i+1).map((n,j)=>
      `<rect x="16" y="${18+j*50}" width="${n*2.3}" height="30" fill="${i===j?'#126549':'#79998e'}"/><text x="${24+n*2.3}" y="${39+j*50}">$${n}</text>`+
      Array.from({length:n/20-1},(_,k)=>`<path d="M${62+k*46} ${18+j*50}v30" stroke="white"/>`).join('')).join('')),
  },
  sample: {
    title:'Narrow the sample', skills:['probability','distributions'],
    prompt:'Of 40 runners, 15 trained indoors. Nine indoor runners finished early. Given that a randomly chosen runner trained indoors, what is the probability of an early finish?',
    steps:['Each dot represents one runner. Identify the group named after “given.”','Keep only the 15 indoor runners. This is the denominator.','Nine of those 15 finished early. The conditional probability is 9/15 = 3/5.'],
    draw:i=>svg(['Forty runners','Fifteen indoor runners highlighted','Nine early finishers among the fifteen indoor runners'][i],
      Array.from({length:40},(_,k)=>`<circle cx="${26+(k%10)*29}" cy="${24+Math.floor(k/10)*32}" r="10" fill="${i===2&&k<9?'#ac4a13':i&&k>=15?'#d4e2dd':'#126549'}"/>`).join('')+
      `<text x="17" y="157">${['All 40','15 indoors','9 early / 15 indoors'][i]}</text>`),
  },
  claim: {
    title:'Limit a conclusion to the evidence', skills:['inferences','evidence','central','statisticalClaims','inference'],
    prompt:'Which conclusion can the study support?',
    steps:['Identify who was studied. Volunteers from one school are a limited sample.',
      'Locate the measured difference. The observation concerns test scores in two self-selected groups.',
      'The study shows an association in this sample. It cannot establish that breakfast caused higher scores or that all students would benefit.'],
    draw:i=>'<p class="evidence-text"><mark>Volunteers at one school</mark> reported their breakfast habits. Students who ate breakfast '+(i?'<mark>scored higher on average</mark>':'scored higher on average')+' on a quiz. '+(i===2?'<mark>No breakfast habits were assigned.</mark>':'No breakfast habits were assigned.')+'</p>',
  },
  clauses: {
    title:'Check a sentence boundary', skills:['boundaries','form','transitions'],
    prompt:'What punctuation belongs before “however”?',
    steps:['The words before the gap could stand as a sentence.','The second clause could stand alone too. “However” signals a contrast and cannot join these clauses with just a comma.','Use a semicolon between the independent clauses and a comma after the transition.'],
    draw:i=>'<p class="evidence-text"><mark>The survey was brief</mark>'+(i===2?'<strong>; </strong>':' ____ ')+'however, '+(i?'<mark>the responses were detailed.</mark>':'the responses were detailed.')+'</p>',
  },
};

function frame(id,index=0) {
  const e = examples[id];
  return `<div class="worked-steps" data-example="${id}" data-step="${index}">
    <p>${e.prompt}</p><div class="worked-drawing">${e.draw(index)}</div>
    <div aria-live="polite"><strong>Step ${index+1} of ${e.steps.length}</strong><p>${e.steps[index]}</p></div>
    <div class="actions"><button class="btn" data-action="visual-back" ${index?'':'disabled'}>Back</button>
    <button class="btn primary" data-action="visual-next">${index===e.steps.length-1?'Start over':'Next step'}</button></div></div>`;
}
export function advanceVisual(button) {
  const holder = button.closest('.worked-steps');
  if (!holder) return;
  const {example,step} = holder.dataset;
  const next = button.dataset.action==='visual-next' ? (Number(step)+1)%examples[example].steps.length : Math.max(0,Number(step)-1);
  const parent = holder.parentElement;
  holder.outerHTML = frame(example,next);
  parent.querySelector('[data-action="visual-next"]').focus({preventScroll:true});
}
export function visualExamples(skill) {
  return Object.entries(examples).filter(([,e])=>!skill || e.skills.includes(skill)).map(([key,e])=>
    `<details class="visual-example"><summary>${skill?'Related example · ':''}${e.title}</summary>${frame(key)}</details>`).join('');
}
export function proofView(item) {
  if (!item.passage || !item.proof || typeof item.proof !== 'string') return '';
  const at = item.passage.indexOf(item.proof);
  if (at < 0) return '';
  return `<details class="visual-example"><summary>Highlight the supporting words</summary><p class="evidence-text">${esc(item.passage.slice(0,at))}<mark>${esc(item.proof)}</mark>${esc(item.passage.slice(at+item.proof.length))}</p></details>`;
}
