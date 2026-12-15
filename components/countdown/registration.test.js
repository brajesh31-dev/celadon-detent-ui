import test from 'node:test';
import assert from 'node:assert/strict';
test('Countdown registers only its own browser tag',async()=>{
  const tags=new Map();
  globalThis.HTMLElement=class {};
  globalThis.customElements={get:name=>tags.get(name),define:(name,value)=>tags.set(name,value)};
  const entry=await import('./index.js');
  assert.deepEqual([...tags.keys()],['cd-countdown']);
  assert.equal(tags.get('cd-countdown'),entry.Countdown);
});
