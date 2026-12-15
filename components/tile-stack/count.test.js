import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.HTMLElement=class {};
let registry=new Map();
globalThis.customElements=registry;
registry.define=(name,klass)=>registry.set(name,klass);
const {normalizeTiles,MAX_TILES,TileStack}=await import('./index.js');
const {tileArt}=await import('./scene.js');
test('isolated import registers only the Tile Stack',()=>assert.deepEqual([...registry.entries()],[['cd-tile-stack',TileStack]]));
test('rounds and clamps count at both bounds',()=>{
 assert.equal(normalizeTiles(-19),0); assert.equal(normalizeTiles(19),MAX_TILES); assert.equal(normalizeTiles(2.8),3);
});
test('keeps a usable initial count when an attribute is malformed',()=>{
 for(const v of ['',null,Infinity,'not a number'])assert.equal(normalizeTiles(v),3);
});
test('each of the eight tiles has a unique motif and glaze',()=>{
 let interiors = Array.from({length:MAX_TILES},(_,i)=>tileArt(i).match(/stroke-width="1.1">([\s\S]+?)<\/g>/)[1]);
 assert.equal(new Set(interiors).size,8);
});
