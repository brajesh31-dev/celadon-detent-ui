import test from 'node:test';import assert from 'node:assert/strict';
import {pieces,shiftOrder,validOrder} from './model.js';
const ids=pieces.map(p=>p.id);
test('cart reorder is bounded, stable, and does not mutate the input',()=>{assert.deepEqual(shiftOrder(ids,ids[0],99),[...ids.slice(1),ids[0]]);assert.deepEqual(shiftOrder(ids,ids[3],-5),[ids[3],...ids.slice(0,3)]);assert.deepEqual(ids,pieces.map(p=>p.id));});
test('order validation rejects missing, duplicate, and unknown trays',()=>{assert.equal(validOrder(ids),true);assert.equal(validOrder(ids.slice(1)),false);assert.equal(validOrder([ids[0],ids[0],ids[2],ids[3]]),false);assert.equal(validOrder(['glaze',...ids.slice(1)]),false);});
test('an isolated import registers firing queue alone',async()=>{globalThis.HTMLElement=class{};const reg=new Map();globalThis.customElements={get:name=>reg.get(name),define:(name,klass)=>reg.set(name,klass)};const {FiringQueue}=await import('./index.js');assert.deepEqual([...reg], [['cd-firing-queue',FiringQueue]]);});
