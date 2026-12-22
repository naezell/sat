import test from 'node:test';
import assert from 'node:assert/strict';
import {course,prompts,schedule,classroom} from '../src/course-board.mjs';
import {lessons} from '../src/lessons.mjs';
import {skills} from '../src/model.mjs';
test('all lessons have a prediction and both paths respect section',()=>{
 const c=classroom('demo');
 for(const id of Object.keys(lessons)){assert.equal(prompts[id].length,4);assert.match(c.view(id),/data-whiteboard/)}
 for(const section of ['Math','Reading and Writing']){
 const plan=course([],'2026-12-22',{},section);assert.equal(plan.length,3);assert.ok(plan.every(x=>skills[x.id].section===section))}
});
test('recall takes priority and repeat clicks do not earn credit',()=>{
 let r=schedule(null,'2026-12-22',true);assert.equal(schedule(r,r.last,true),r);
 assert.equal(course([],r.due,{trig:r},'Math')[0].id,'trig');
 assert.equal(schedule(r,r.due,true).due,'2026-12-25');assert.equal(schedule(r,r.due,false).due,'2026-12-24')
})
