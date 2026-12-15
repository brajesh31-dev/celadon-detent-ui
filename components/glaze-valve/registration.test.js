import test from 'node:test';
import assert from 'node:assert/strict';
const tags=new Map();
globalThis.HTMLElement=class { attributes=new Set; hasAttribute(x){return this.attributes.has(x);} toggleAttribute(x,on){on?this.attributes.add(x):this.attributes.delete(x);} };
globalThis.customElements={get:n=>tags.get(n),define:(n,v)=>tags.set(n,v)};
test('Valve defines one independent switch and maps both endpoints',async()=>{
 const entry=await import('./index.js');
 assert.deepEqual([...tags.keys()],['cd-glaze-valve']);
 assert.equal(tags.get('cd-glaze-valve'),entry.GlazeValve);
 assert.deepEqual([entry.fillFor(false),entry.fillFor(true),entry.fillFor(false)],[0,1,0]);
});
