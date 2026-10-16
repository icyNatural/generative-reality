import test from 'node:test';
import assert from 'node:assert/strict';
import {initialState,edges,actions,reachable,transition,replay,parseExperiment,guidedActions} from '../model.js';
import {sources,claims} from '../research.js';
const step=(s,type,to,agent='A')=>transition(s,{type,agent,...(to?{to}:{})}).state;
const guided=()=>replay({},guidedActions);
test('initial physical and recognized reachability differ; B occupies a disconnected component',()=>{
  const s=initialState();assert.equal(reachable(s).length,5);assert.equal(reachable(s,'A',true).length,4);assert.equal(reachable(s,'B').length,2);assert.equal(edges(s).length,5);
});
test('movement changes position and memory without changing graph or input state',()=>{
  const s=initialState(), next=step(s,'move','grove');assert.equal(s.agents[0].position,'home');assert.equal(next.agents[0].position,'grove');assert.deepEqual(edges(s),edges(next));assert.equal(next.agents[0].memory.length,1);assert.equal(next.tick,1);
});
test('discovery changes knowledge, not topology or physical reachability',()=>{
  const before=step(initialState(),'move','grove'),after=step(before,'discover');assert.deepEqual(edges(before),edges(after));assert.equal(reachable(after).length,5);assert.equal(reachable(after,'A',true).length,5);assert.equal(reachable(before,'A',true).length,4);assert(!after.agents[1].known.includes('grove-ridge'));
});
test('hidden movement is not selectable and construction cannot be invoked remotely',()=>{
  assert.throws(()=>step(initialState(),'move','ridge'));assert.throws(()=>step(initialState(),'create'));assert.throws(()=>step(initialState(),'learn'));assert.throws(()=>step(initialState(),'discover'));
});
test('learning changes skills only; repeated learning rejected',()=>{
  const before=step(initialState(),'move','workshop'),after=step(before,'learn');assert(after.agents[0].skills.includes('construction'));assert.deepEqual(edges(before),edges(after));assert.equal(after.agents[0].materials,2);assert.throws(()=>step(after,'learn'));
});
test('creation adds shared physical access and spends exactly the declared resource cost',()=>{
  const {states}=guided(), before=states[6],after=states[7];assert.equal(edges(before).length,5);assert.equal(edges(after).length,6);assert.equal(after.agents[0].materials,0);assert.equal(reachable(after).length,7);assert.equal(reachable(after,'B').length,7);assert.equal(reachable(after,'B',true).length,3);assert.equal(after.agents[1].position,'commons');assert.equal(states.at(-1).agents[0].position,'observatory');
});
test('B can traverse infrastructure created by A without inheriting hidden knowledge',()=>{
  const s=guided().states[7],next=step(s,'move','ridge','B');assert.equal(next.agents[1].position,'ridge');assert(!next.agents[1].known.includes('grove-ridge'));assert.throws(()=>step(next,'move','grove','B'));
});
test('bridge removal contracts reachability and never teleports stranded agents',()=>{
  const s=guided().states.at(-1),after=transition(s,{type:'remove'}).state;assert.equal(after.agents[0].position,'observatory');assert.equal(after.agents[1].position,'commons');assert.equal(reachable(after).length,2);assert.equal(reachable(after,'A',true).length,2);assert.throws(()=>transition(after,{type:'remove'}));
});
test('construction obeys materials, cost, and permission conditions',()=>{
  for(const config of [{materials:0},{bridgeCost:3},{constructionAllowed:false}]){const {states}=replay(config,guidedActions.slice(0,6));assert(!actions(states.at(-1)).some(a=>a.type==='create'));assert.throws(()=>step(states.at(-1),'create'));}
  const {states}=replay({materials:4,bridgeCost:3},guidedActions.slice(0,7));assert.equal(states.at(-1).agents[0].materials,1);
});
test('perceived immediate actions are subsets of actual actions throughout replay',()=>{
  for(const s of guided().states)for(const a of s.agents){const actual=actions(s,a.id,false);for(const p of actions(s,a.id))assert(actual.some(x=>x.type===p.type&&x.to===p.to));}
});
test('portable experiment replays exactly and rejects invalid files without executing payloads',()=>{
  const data={schema:'possibility-experiment/v1',config:{},actions:guidedActions};assert.deepEqual(parseExperiment(JSON.stringify(data)).states,guided().states);assert.throws(()=>parseExperiment('{}'));assert.throws(()=>parseExperiment(JSON.stringify({...data,actions:[{type:'create',agent:'A'}]})));assert.throws(()=>parseExperiment(JSON.stringify({...data,config:{materials:-1}})));assert.throws(()=>parseExperiment(JSON.stringify({...data,actions:Array(501).fill({type:'remove'})})));assert.throws(()=>parseExperiment(JSON.stringify({...data,actions:[{type:'move',agent:'X',to:'home'}]})));
});
test('invalid experiment conditions rejected',()=>{
  for(const c of [{materials:2.5},{materials:10},{bridgeCost:0},{bridgeCost:6},{constructionAllowed:'yes'}])assert.throws(()=>initialState(c));
});
test('research references resolve and evidence categories are explicit',()=>{
  assert.equal(new Set(sources.map(s=>s.id)).size,sources.length);for(const s of sources)assert(['http:','https:'].includes(new URL(s.url).protocol));for(const c of claims){assert(['Established','Supported','Candidate','Speculative','Rejected','Unknown'].includes(c.status));for(const id of c.sourceIds)assert(sources.some(s=>s.id===id));}
});