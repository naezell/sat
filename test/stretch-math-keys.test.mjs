import assert from 'node:assert/strict';
import test from 'node:test';
import { stretchAlgebra } from '../src/stretch-algebra.mjs';
import { stretchApplied } from '../src/stretch-applied.mjs';

// Independently worked from the prompts, in publication order. For multiple
// choice, check the displayed value instead of duplicating the answer index.
const whole = (start,end) => Array.from({length:end-start+1}, (_,i) => start+i);
const output = whole(0,42).map(t => 17*(42-t)+25*t);
const dice = whole(1,6).flatMap(a => whole(1,6).map(b => [a,b])).filter(([a,b]) => a+b>=9);
const algebraKeys = [
  // 1–20: linear models, inequalities and systems
  194 - (2 * (204 + 54) - 194) / 2, 'Infinitely many', 7 / (2 - .5), 12 - 24/5, -13,
  11*10 + 5*13, 3 + 2*.5, 180 - 149 - 6, -120, output.filter(n => n>=894 && n<=942).length,
  8400/7 * (6/.2 + 3), 7 - 2, (5 - 70)/15, Math.floor((111/.85 - 48)/9), 88 - 2,
  2 * 5 / (10/30 + 10/45), 5*3 - 7, 5*6 + 1, (36000-12000)/.3, 9*2,
  // 21–40: equivalent expressions
  4**3 - 3*4, 'R(x) equals (x + 3)/(x + 2) for all real x other than −2 and 3.',
  (90/3)**2/18, (102 - 78)/8 + (4 + 48)/4, 2*(3/4 + 1/2) - 2/3,
  -6*4 + 17 - 2*5, Math.sqrt((89+80)/(89-80)), 6 + 12, 4**2 + 3**2, 2*9 + 2,
  '(x + 3)/(3 − x)', 2*(13+4)/(13-4), (5+3+8)/2, 2 + 12/6, 90/(1+270/90),
  1/Math.sqrt(25), (7-2)/(7+2), -(10-6)/4, -6, (5+3)/(6-4),
  // 41–60: nonlinear equations
  13-8, 1000-3*21*10, 7**2-5**2, 1/3+1/4, -4+10,
  2, (2-3)*(11-3), '4 + √13', 8/3.5, 3*4-2*(3+4),
  16**2, -10/4, 2880/1.2**2, 17-1*11, 15-8+1,
  7**2, '1 + √15', -36, 2*2, 3+5,
  // 61–80: nonlinear functions
  -36*40/32, 180/1.5+1, (11+17)/2-2*9, (5-8)/4, 590.49/.81**1.5,
  3.5-7/4, 2-1.5, whole(1,39).findLast(p => p*(160-4*p)-480 >= 240), 23-70/14, -2,
  '−3 and 3', 75+2*30/3, 6-25*40/(49-9), 2*Math.sqrt((50-32)/2), (7-4.5)/3,
  -3-(9-1), (120-76)/2*76, 2, (12+6)/2*(36-9), 40*10-2*100-15,
  // 81–100: mixed algebra and advanced math
  -5/(1.5-1), 24*.08/.02, whole(1,60).find(t=>1.35*t-18*Math.ceil(t/15)>=6),
  14*3, 2000+(2300-800)/.6, -2*18, 14*60/(6/2+8/1.5), (2*27/3)-8*(27-2*27/3)/3, (20*12-200)/8, (1235+60)/1.85,
  whole(1,20).find(n => 144*n-Math.floor(.05*144*n)-1 >= 2200), 140+280/4, '10:45 a.m.', 9*14, 2**2,
  Math.sqrt(81), (4-2)*(11-4), 29**2-2*10**2, 160/70, (2-2)*(2+2),
];

const tenth = value => Math.round(value * 10) / 10;
const appliedKeys = [
  // 1–50: geometry and trigonometry
  Math.sqrt(400-2432/8+4)-2, 6*(16+25+36)-2*(16+25), 'The second cut, by 1.6 cm',
  2*Math.sqrt(25-9), 6*15-2*3,
  '3 to 2', tenth(10*(Math.cbrt(2)-1)), 6, 2*(80+120+150)+2*80+4*8*7.5, 18*12*.36-10.4*7.1,
  6*50/(30+35-50), 24*18/12, 180-75-30, (12**2+8**2)/16, 180-21-113,
  2*(90-22.5), (12+6)/2, 42*(1+21/28), 'AD and BD', 144*2/3,
  15*18/12, 70/(4/3+3/4), 2*5/12, 7*13/(12-5), 18*(1+2/3),
  tenth(Math.hypot(20,10.5)), tenth(60-Math.sqrt(40**2-25**2)), 2*8-6, 2*(15+20+25), 60+48*5/12,
  10+9*3/4, Math.hypot(6,8), '6√2 − 6', 37*360/(15*(115+80-158)), Math.sqrt(16**2-4*6*8),
  13/(1+Math.sqrt(2.25)), '(√313 − 13)/(√313 + 13)', 5, 'There is no such distance', 4*Math.sqrt(25-16),
  180-7*180/9, tenth(10+((40+48)*2/3-40)/16), 16*30-2*4**2, 10**3, 9-7,
  (2*(180-118)+18)/2, 100/24, (7-3)*Math.sqrt(84/21), 12*14/(16-14), (360-90)/3,
  // 51–72: rates, percentages and distributions
  120+60*(1-2/8-2/12)/(1/8+1/12-1/24), 12/(24/16-1), 84/(.5*.75*7), 105*5/7*2.4*1.25, 8.4/.75*12/48*60,
  18/2*3, 100*(1-.95/1.25), (27-40*.15)/.6, tenth(36/1.06), 'Compute 100(1.25 − 1)/(1.25 + 1).',
  30/(.8-2/3)*.2, tenth(100*((5.5-3*1.15)/1.8-1)), 2*69-72, 26+31+32, (60-1.5*30)/(4-1.5),
  'Their mean is greater than 26.', (48-22+20)/2, '6 and 12', tenth((3+11+12+13+26+27+28)/7),
  'No, the exchange would raise A’s mean by only 1.2 points.', 7, 24-8-5,
  // 73–92: models and probability
  4/(.25*2), 2 + 9/6, '1000b/60', tenth(135*Math.sqrt(135/240)/2), (12-3)/5,
  3, 18000-100*600/20, '50(1.2)²[(1.2)² − 1]', 8/(8+2*3), 6/(36-10),
  .32/.36, dice.filter(([a,b]) => a*b%2===0).length/dice.length, (.7*.4+.3*.4/2)/(1-.7*.6), 2*.4*.6, 21-6,
  1-.3**2+1-.5**2, (20-7)/(46+55-20-18), Math.ceil(Math.log(.25)/Math.log(.75)), 1/3, (6-2)/(8+6-4),
  // 93–100: statistical inference
  18000*.51,
  'The interval from 57% to 65% is an estimate for all registered transit-card holders in the county.',
  (2*52+3*58)/5, 400*(5/2)**2,
  'A treats a larger proportion of low-risk patients, who have higher recovery rates at both hospitals.',
  'Attendance may influence willingness to respond, even though the invitations were random.',
  'The trial supports a causal effect of the assigned fertilizer under these conditions, with limited generalizability to other varieties.',
  'Randomly assign comparable blocks to receive new trees or no new trees and measure temperatures under the same conditions.',
];

function parseValue(value) {
  if (typeof value !== 'string') return value;
  const ascii = value.replaceAll('−','-');
  const percent = ascii.match(/^Compute 100\(([\d.]+) - ([\d.]+)\)\/(?:\(([\d.]+) \+ ([\d.]+)\)|([\d.]+))\.$/);
  if (percent) {
    const [,a,b,c,d,e] = percent;
    return 100*(a-b)/(e ? Number(e) : Number(c)+Number(d));
  }
  if (!/^-?\d+(?:\.\d+|\/\d+)?$/.test(ascii)) return value;
  const [n,d=1] = ascii.split('/');
  return Number(n)/Number(d);
}

for (const [bank, items, keys] of [['algebra',stretchAlgebra,algebraKeys],['applied',stretchApplied,appliedKeys]]) {
  test(`Stretch ${bank} answers agree with independent solutions`, () => {
    assert.equal(items.length,keys.length);
    const errors = [];
    items.forEach((item,i) => {
      const expected = keys[i];
      const matches = value => typeof expected === 'number' ?
        Math.abs(parseValue(value) - expected) < 1e-7 : value === expected;
      const numeric = (item.choices ?? []).map(parseValue).filter(Number.isFinite);
      numeric.forEach((v,j) => {
        if (numeric.slice(j+1).some(other => Math.abs(v-other) < 1e-10)) {
          errors.push({id:item.id,duplicate:v});
        }
      });
      const actual = item.choices ? item.choices[item.answer] : item.answer;
      if (!matches(actual) || (item.choices && item.choices.filter(matches).length !== 1)) {
        errors.push({id:item.id,expected,actual});
      }
    });
    assert.deepEqual(errors,[]);
  });
}
