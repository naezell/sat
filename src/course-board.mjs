import {roadmapPanel,sketchpad} from './course-map.mjs';
import {lessons} from './lessons.mjs';
import {skills,addDays} from './model.mjs';
import {rankDailySkills} from './daily-session.mjs';

const foundations={systems:'linear',inequalities:'linear',linearFunctions:'linearTwo',linearTwo:'linear',nonlinearEq:'equivalent',nonlinearFn:'nonlinearEq',models:'rates',percentages:'rates',trig:'triangles',circles:'area',statisticalClaims:'inference',inferences:'evidence',connections:'central',purpose:'central',synthesis:'evidence',transitions:'purpose',boundaries:'form'};
export const prompts={
 systems:['Which equation counts passes?','d + w = 22','6d + 10w = 22','The coefficients 6 and 10 measure dollars.'],
 nonlinearEq:['Move 15 to the left. Which constant remains?','−15','15','Subtract 15 on both sides.'],
 linear:['Which amount stays fixed?','$42','$8','Only the participant charge repeats.'],
 inequalities:['What does the budget require?','Cost ≤ 190','Cost ≥ 190','A budget caps the total.'],
 equivalent:['Which product contributes the constant?','−3a','2a','Only terms without x contribute.'],
 nonlinearFn:['Which quantity gives the time at the peak?','3','40','Set the squared part to zero.'],
 percentages:['What is the second increase based on?','Discounted price','Original price','Each change applies to the current price.'],
 distributions:['How do you combine unequal groups?','Weight by group size','Average the two means','Recover the totals first.'],
 trig:['Which side is missing?','Adjacent','Opposite','Sine gives opposite over hypotenuse.'],
 boundaries:['Can both sides stand alone?','Yes','No','Each side has a subject and a complete verb.'],
 evidence:['What directly compares performance?','64% versus 41%','How the filter was made','Compare the same outcome under the same conditions.'],
 linearTwo:['At the x-intercept, which is zero?','y','x','Every point on the horizontal axis has height zero.'],
 rates:['How many 30-second intervals fit a minute?','2','½','Divide 60 by 30.'],
 inference:['How far below 52% is the lower endpoint?','5 percentage points','5% of 52','The margin is in percentage points.'],
 triangles:['What scales a smaller length to the larger?','9/6','6/9','The multiplier must exceed one.'],
 linearFunctions:['Which ratio gives the slope?','(29 − 13)/(6 − 2)','(6 − 2)/(29 − 13)','Change in output per unit input.'],
 circles:['What does 36 represent?','Radius squared','Diameter','The constant is r².'],
 probability:['Which group belongs in the denominator?','30 competitors','72 members','Restrict the group before calculating.'],
 models:['What is the rate of change?','27/9','61/11','Use differences between the two readings.'],
 area:['How many factors double in volume?','Three','Two','Volume multiplies length, width and height.'],
 statisticalClaims:['What helps generalize the results?','Random selection','Random assignment','Assignment is used to test cause.'],
 central:['Which summary includes both outcomes?','Shorter waits and higher costs','Only shorter waits','The word “though” introduces another key effect.'],
 inferences:['What prevents a single-cause claim?','Two changes occurred','Visitors were counted','The path and entrance changed together.'],
 words:['Which phrase signals uncertainty?','expects to revise','The team','A revision means the plan may change.'],
 purpose:['What does the testing detail do?','Limits the finding','Proves it universally','Look for the boundary of the evidence.'],
 connections:['What do the authors share?','A goal','An identical proposal','Access is the goal. Fares and routes are different tools.'],
 synthesis:['Which details address capacity?','80 and 100 seats','Both have projectors','Filter facts using the stated goal.'],
 transitions:['Which relationship connects the sentences?','Contrast','Cause','The map is complete in one respect but incomplete in another.'],
 form:['What controls the verb?','list','books','Remove the phrase starting with “of”.']
};
export function course(attempts,today,history,section){
 const ranked=rankDailySkills(attempts,today).filter(x=>lessons[x.skill]&&skills[x.skill].section===section);
 const ids=Object.keys(lessons).filter(k=>skills[k].section===section);
 const plan=new Map();
 function add(id,why){if(!plan.has(id))plan.set(id,{id,why})}
 for(const id of ids)if(history[id]?.due<=today)add(id,'Recall check due');
 for(const x of ranked){
  const pre=foundations[x.skill];
  if(x.errors&&pre&&ranked.some(y=>y.skill===pre)&&!history[pre])add(pre,'Foundation for '+skills[x.skill].label);
  if(!history[x.skill]||history[x.skill].due<=today)add(x.skill,x.errors?x.errors+' of '+x.total+' recent answers missed or uncertain':x.coverage==='stale'?'Refresh after three weeks':'No independent result yet');
 }
 for(const id of ids)if(!history[id])add(id,'Extend your skills');
 return [...plan.values()].slice(0,3);
}
export function schedule(old,today,clean){
 if(old?.last===today)return old;
 const level=clean?Math.min(3,(old?.level??-1)+1):0;
 return {last:today,level,due:addDays(today,[1,2,4,7][level])};
}
const h=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function classroom(key,ask){
 const read=()=>{try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}};
 let board;
 function paths(state,today){
  const history=read();
  return roadmapPanel(state,today,history)+'<section class="card speed-panel"><h2>Your next lessons</h2><p>Chosen from independent work over 28 days. Board reminders stay on this device and do not change your score.</p><div class="course-pair">'+['Math','Reading and Writing'].map(section=>{
   const list=course(state.attempts,today,history,section);
   const due=Object.keys(history).filter(k=>skills[k]?.section===section&&history[k].due>today).sort((a,b)=>history[a].due.localeCompare(history[b].due))[0];
   return '<div><h3>'+section+'</h3>'+list.map((x,i)=>'<p><button class="btn '+(i?'':'primary')+'" data-action="show-lesson" data-skill="'+x.id+'">'+(i+1)+'. '+h(lessons[x.id].title)+'</button><br><small>'+h(x.why)+'</small></p>').join('')+(due?'<small>Next recall · '+h(skills[due].label)+' · '+h(history[due].due)+'</small>':'')+'</div>'
  }).join('')+'</div></section>'
 }
 function view(id){
  const l=lessons[id], [prediction,right,wrong,why]=prompts[id];
  if(board?.id!==id)board={id,n:0,flip:Math.random()<.5};
  const {n,flip,miss,help,done}=board;
  const btn=(act,label)=>'<button class="btn" data-board="'+act+'">'+h(label)+'</button>';
  const choices=[btn('yes',right),btn('no',wrong)];
  return '<section class="card chalk" data-whiteboard><small>WHITEBOARD · '+n+' / '+l.steps.length+'</small><h2>'+h(l.problem)+'</h2>'+
   '<div aria-live="polite">'+(n?l.steps.slice(0,n).map((step,i)=>'<p class="'+(i===n-1?'ink':'')+'">'+(i+1)+' · '+h(step)+'</p>').join(''):'<p>'+h(prediction)+'</p><div class="actions">'+(flip?choices.reverse():choices).join('')+'</div>')+
   ((help||miss&&!n)?'<p><mark>'+h(n?l.cue:why)+'</mark></p>':'')+(done?'<p>'+h(done)+'</p>':'')+'</div><div class="actions">'+
   (n?btn('back','Back'):'')+(n&&n<l.steps.length?btn('next','Reveal next step'):'')+btn('hint','Why?')+btn('speak','Read aloud')+btn('stop','Stop audio')+'</div>'+
   btn('draw','Sketch')+'<div data-pad></div>'+
   (n===l.steps.length?'<label class="field">Explain the key step in your own words<textarea maxlength="500"></textarea></label>'+btn('finish','Compare with the method')+(ask?'<p>Optional · Send only your typed explanation or question to the AI tutor. Keep personal information out.</p>'+btn('coach','Ask the coach')+'<p data-reply role="status"></p>':'')+' <button class="btn primary" data-action="lesson" data-skill="'+id+'">Start guided practice</button>':'')+'</section>';
 }
 function click(e,today){
  const button=e.target.closest('[data-board]');if(!button)return;
  const act=button.dataset.board, box=button.closest('[data-whiteboard]'),l=lessons[board.id],field=box.querySelector('textarea');
  const draft=field?.value??board.draft??'';
  board.draft=draft;
  if(act==='draw'){
   const pad=box.querySelector('[data-pad]');
   if(!board.pad){board.pad=sketchpad();pad.append(board.pad)}
   board.visible=!board.visible;pad.hidden=!board.visible;return
  }
  if(act==='coach'&&ask){
   if(!draft.trim()){field.focus();return}
   const response=box.querySelector('[data-reply]');
   response.className='coach-answer';response.textContent='Checking your reasoning…';button.disabled=true;
   ask(board.id,draft).then(r=>{response.textContent=(r.ai?'AI coach · ':'Practice prompt · ')+r.reply})
    .catch(e=>{response.textContent=e.message||'Try the method comparison instead.'}).finally(()=>{button.disabled=false});
   return
  }
  window.speechSynthesis?.cancel();
  if(act==='stop')return;
  if(act==='speak'){
   if(window.speechSynthesis){window.speechSynthesis.speak(new SpeechSynthesisUtterance(board.n?l.steps[board.n-1]:l.problem+' '+prompts[board.id][0]));return}
   board.done='Read aloud is unavailable in this browser.';
  }
  if(act==='hint'){board.help=!board.help;if(!board.n)board.miss=true}
  else board.help=false;
  if(act==='no')board.miss=true;
  if(act==='yes'||act==='next')board.n++;
  if(act==='back')board.n--;
  if(act==='finish'){
   if(!draft.trim()){field.focus();field.placeholder='Write your explanation first.';return}
   const history=read();history[board.id]=schedule(history[board.id],today,!board.miss);
   try{localStorage.setItem(key,JSON.stringify(history));board.done='Self-check · '+l.cue+' Recall on '+history[board.id].due}
   catch{board.done='Storage unavailable. Self-check · '+l.cue}
  }
  const temp=document.createElement('template');temp.innerHTML=view(board.id);
  const next=temp.content.firstElementChild;box.replaceWith(next);
  if(board.pad){const pad=next.querySelector('[data-pad]');pad.append(board.pad);pad.hidden=!board.visible}
  if(next.querySelector('textarea'))next.querySelector('textarea').value=draft;
  next.tabIndex=-1;next.focus({preventScroll:true});
 }
 return {paths,view,click,reset:()=>{board=null;window.speechSynthesis?.cancel()}};
}
