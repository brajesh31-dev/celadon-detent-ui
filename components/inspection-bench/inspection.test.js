import test from 'node:test';
import assert from 'node:assert/strict';
const registered=new Map();
globalThis.HTMLElement=class {};
globalThis.customElements={get:k=>registered.get(k),define:(k,v)=>registered.set(k,v)};
const {InspectionBench,normalizeChecks,checks}=await import('./index.js');
test('bench registers its own tag and exposes four independent checks',()=>{
  assert.deepEqual([...registered.keys()],['cd-inspection-bench']);
  assert.equal(registered.get('cd-inspection-bench'),InspectionBench);
  assert.equal(checks.length,4);
  assert.equal(new Set(checks.map(x=>x.id)).size,4);
});
test('restore ignores unknown or duplicate items and keeps canonical order',()=>{
  assert.deepEqual(normalizeChecks(['rim','mark','bad','rim','glaze']),['glaze','mark','rim']);
  assert.deepEqual(normalizeChecks(null),[]);
});
