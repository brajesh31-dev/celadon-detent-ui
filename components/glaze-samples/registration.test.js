import test from 'node:test';
import assert from 'node:assert/strict';
const tags=new Map();
globalThis.HTMLElement=class {};
globalThis.customElements={get:n=>tags.get(n),define:(n,v)=>tags.set(n,v)};
test('Samples defines one independent element with unique, named glaze finishes',async()=>{
 const entry=await import('./index.js');
 assert.deepEqual([...tags.keys()],['cd-glaze-samples']);
 assert.equal(tags.get('cd-glaze-samples'),entry.GlazeSamples);
 assert.equal(entry.samples.length,4);
 assert.equal(new Set(entry.samples.map(x=>x.color)).size,4);
 assert.ok(entry.samples.every(x=>x.name&&x.detail));
 assert.equal(entry.shortestRotation(0,-270),90);
 assert.equal(entry.shortestRotation(270,0),360);
 assert.equal(entry.shortestRotation(-90,-180),-180);
});
