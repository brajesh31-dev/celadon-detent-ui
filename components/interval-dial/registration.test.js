import test from 'node:test';
import assert from 'node:assert/strict';
test('Interval Dial registers only its own browser tag',async()=>{
  const tags=new Map();
  globalThis.HTMLElement=class {};
  globalThis.customElements={get:name=>tags.get(name),define:(name,value)=>tags.set(name,value)};
  const entry=await import('./index.js');
  assert.deepEqual([...tags.keys()],['cd-interval-dial']);
  assert.equal(tags.get('cd-interval-dial'),entry.IntervalDial);
});
