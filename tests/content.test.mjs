import {test} from 'node:test';
import assert from 'node:assert/strict';
import {chapters,lenses,cases} from '../content.js';
import {sources,claims} from '../research.js';
test('fourteen complete chapters with unique shareable ids and valid citations',()=>{
  assert.equal(chapters.length,14);assert.equal(new Set(chapters.map(c=>c.id)).size,14);
  for(const c of chapters){assert.match(c.id,/^[a-z]+$/);assert.ok(c.body.length>=2);assert.ok(c.summary&&c.question&&c.title&&c.mode);for(const id of c.sourceIds)assert.ok(sources.some(s=>s.id===id),id);}
});
test('atlas and cases are complete and linked',()=>{assert.equal(lenses.length,10);assert.equal(cases.length,3);for(const l of lenses)assert.ok(chapters.some(c=>c.id===l.chapter));for(const c of cases){assert.ok(c.before&&c.action&&c.after&&c.limit);assert.equal(new URL(c.url).protocol,'https:');}});
test('research claims refer to real source records',()=>{for(const c of claims)for(const id of c.sourceIds)assert.ok(sources.some(s=>s.id===id));});