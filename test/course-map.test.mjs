import test from 'node:test';
import assert from 'node:assert/strict';
import {roadmap} from '../src/course-map.mjs';
import {classroom} from '../src/course-board.mjs';
import {tutorResponse} from '../worker/family-features.mjs';
const state={goal:1500,study:{testDate:'2027-03-06'},scores:[{source:'official',date:'2026-12-05',math:640,reading:710}]};
test('section gaps, actual score, test week and changed target',()=>{
 const m=roadmap(state,'2027-01-02');
 assert.equal(m.latest.total,1350);assert.deepEqual(m.tracks.map(x=>x.gap),[110,40]);
 assert.equal(m.phases.length,4);assert.equal(roadmap(state,'2027-03-05').phases.length,1);
 assert.equal(roadmap(state,'2027-03-07').phases.length,0);
 assert.equal(roadmap({...state,scores:[]},'2027-01-01').tracks[0].gap,null);
});
test('authenticated board accepts known lessons and ignores injected solution',async()=>{
 let context;
 const env={DB:{prepare:()=>({bind:()=>({run:async()=>({}),first:async()=>({turns:1})})})},AI:{run:async(_,opts)=>{context=opts.messages[1].content;return {response:'Check your units.'}}}};
 const ask=id=>tutorResponse(new Request('https://test.local/api/tutor',{method:'POST',headers:{origin:'https://test.local','content-type':'application/json'},body:JSON.stringify({step:'board',id,text:'Why?',solution:'forged'})}),env,{uid:'demo'});
 assert.equal((await ask('__proto__')).status,400);
 assert.equal((await(await ask('systems')).json()).ai,true);
 assert(!context.includes('forged'));assert.match(context,/passes/);
 delete env.AI;assert.equal((await(await ask('systems')).json()).ai,false);
 assert.match(classroom('test').view('systems'),/Sketch/);
});
