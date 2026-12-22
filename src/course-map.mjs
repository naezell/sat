import {sectionGoals,scoreBenchmarks} from './score-benchmarks.mjs';
import {satTarget} from './official-cadence.mjs';
import {addDays,skills} from './model.mjs';
import {lessons} from './lessons.mjs';

export function roadmap(state,today){
 const scores=scoreBenchmarks(state.scores??[],today);
 const latest=[scores.official,scores.bluebook,scores.practice].filter(Boolean).sort((a,b)=>b.date.localeCompare(a.date))[0];
 const target=satTarget(state),left=Math.round((Date.parse(target)-Date.parse(today))/86400000);
 const goals=sectionGoals(state);
 const tracks=['math','reading'].map(k=>({section:k==='math'?'Math':'Reading and Writing',goal:goals[k],score:latest?.[k],gap:latest?.[k]==null?null:Math.max(0,goals[k]-latest[k])}));
 tracks.sort((a,b)=>(b.gap??0)-(a.gap??0));
 const phases=left>0?[[0,'Build the method','Predict the first step, explain it and try guided practice.'],[Math.floor(left*.45),'Apply it','Try fresh questions without hints. Revisit uncertain answers.'],[Math.floor(left*.8),'Check pacing','Use a timed module and compare with your next Bluebook result.'],[Math.max(0,left-2),'Light review','Review familiar errors and check your test setup.']].filter(([d],i,a)=>!a.slice(i+1).some(([other])=>other===d)).map(([d,label,task])=>({date:addDays(today,d),label,task})):[];
 return {latest,tracks,target,left,phases};
}
export function roadmapPanel(state,today,history){
 const {latest,tracks,target,left,phases}=roadmap(state,today);
 const gap=latest?.total==null?null:Math.max(0,state.goal-latest.total);
 return '<section class="card speed-panel"><small>YOUR COURSE · '+(left<0?'Update your test date':left+' days to '+target)+'</small><h2>Road to '+state.goal+'</h2>'+
 '<p>'+(latest?(latest.source==='official'?'Official SAT':'Bluebook')+' · '+latest.date+(gap===null?'':' · '+latest.total+' total · '+(gap?gap+' points to goal':'goal reached')):'Add an official or Bluebook score to see your gaps.')+'</p>'+
 '<div class="course-pair">'+tracks.map(t=>{
 const ids=Object.keys(lessons).filter(id=>skills[id].section===t.section);
 const count=ids.filter(id=>history[id]).length;
 return '<div><b>'+t.section+'</b><p>'+(t.score??'No score')+' → '+t.goal+(t.gap==null?'':t.gap?' · +'+t.gap:' · Maintain')+'</p><progress aria-label="'+t.section+' boards completed" value="'+count+'" max="'+ids.length+'"></progress><br><small>'+count+' of '+ids.length+' boards completed</small></div>'
 }).join('')+'</div><p>'+(left===0?'Test day · Check your setup and take it easy.':left>0?'Start with '+tracks[0].section+'. This rolling plan uses your remaining days.':'Choose your next test date in study settings.')+'</p>'+
 (phases.length?'<details><summary>View dated milestones</summary>'+phases.map(p=>'<p><b>'+p.date+' · '+p.label+'</b><br>'+p.task+'</p>').join('')+'</details>':'')+'</section>';
}

// A single in-memory drawing per open lesson. No strokes leave the device.
export function sketchpad(){
 const pad=document.createElement('div');
 pad.innerHTML='<div class="actions"><strong>Work it out</strong><button class="btn" type="button">Undo</button><button class="btn" type="button">Clear</button></div><canvas width="900" height="450" aria-label="Scratch space for drawing with your finger or mouse"></canvas><small>Sketches clear when you leave this lesson.</small>';
 const c=pad.querySelector('canvas'),ctx=c.getContext('2d'),paths=[];
 let pointer=null;
 function paint(){
  ctx.clearRect(0,0,c.width,c.height);ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=5;ctx.strokeStyle='#f7ffd2';
  for(const path of paths){ctx.beginPath();ctx.moveTo(...path[0]);for(const p of path)ctx.lineTo(...p);ctx.stroke()}
 }
 function move(e){
  if(e.pointerId!==pointer)return;
  const r=c.getBoundingClientRect();
  paths.at(-1).push([(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]);paint();
 }
 c.onpointerdown=e=>{if(pointer!==null)return;pointer=e.pointerId;c.setPointerCapture(pointer);paths.push([]);move(e)};
 c.onpointermove=move;
 c.onlostpointercapture=e=>{if(pointer===e.pointerId)pointer=null};
 const [undo,clear]=pad.querySelectorAll('button');
 undo.onclick=()=>{pointer=null;paths.pop();paint()};
 clear.onclick=()=>{pointer=null;paths.length=0;paint()};
 return pad;
}
