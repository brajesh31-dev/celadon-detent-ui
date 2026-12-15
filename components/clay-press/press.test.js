import test from 'node:test';
import assert from 'node:assert/strict';
const registered=new Map();
globalThis.HTMLElement=class {};
globalThis.customElements={get:k=>registered.get(k),define:(k,v)=>registered.set(k,v)};
const {ClayPress,clampProgress,pressPose}=await import('./index.js');
test('press registers only its own tag',()=>{
  assert.deepEqual([...registered.keys()],['cd-clay-press']);
  assert.equal(registered.get('cd-clay-press'),ClayPress);
});
test('controlled progress clamps and maps to eleven monotonic loading poses',()=>{
  assert.deepEqual([-4,37.6,118,'bad',Infinity].map(clampProgress),[0,38,100,0,0]);
  assert.deepEqual([0,4,5,24,65,94,100].map(pressPose),[0,0,1,2,7,9,10]);
  assert.equal(new Set(Array.from({length:101},(_,i)=>pressPose(i))).size,11);
});
