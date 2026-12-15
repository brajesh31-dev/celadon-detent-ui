import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.HTMLElement=class {};
let registry=new Map();
globalThis.customElements=registry;
registry.define=(name,klass)=>registry.set(name,klass);
const { normalizeWindow, DryingRack }=await import('./index.js');
test('isolated import registers only the Drying Rack',()=>assert.deepEqual([...registry.entries()],[['cd-drying-rack',DryingRack]]));
test('clamps both ends to workshop hours',()=>assert.deepEqual(normalizeWindow(-8,25),{start:6,end:20}));
test('cannot cross when moving either endpoint',()=>{
  assert.deepEqual(normalizeWindow(18,13,'start'),{start:13,end:13});
  assert.deepEqual(normalizeWindow(11,8,'end'),{start:11,end:11});
});
test('handles missing, malformed and fractional markup',()=>{
  assert.deepEqual(normalizeWindow(null,'bad'),{start:9,end:16});
  assert.deepEqual(normalizeWindow(9.6,15.4),{start:10,end:15});
});
