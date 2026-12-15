import {access,readFile,readdir,stat} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {join} from 'node:path';
const catalog=JSON.parse(await readFile('catalog.json','utf8'));
const manifest=JSON.parse(await readFile('package.json','utf8'));
const html=await readFile('index.html','utf8');
const instruments=catalog.map(x=>x.id);
const tags=[...html.matchAll(/<cd-([a-z-]+)\sdata-instrument=/g)].map(m=>m[1]);
if(instruments.length<10||new Set(instruments).size!==instruments.length||tags.join()!==instruments.join())throw new Error('Catalog and gallery do not match the ten-distinct-instrument minimum');
async function walk(path){
 const all=[];for(const entry of await readdir(path,{withFileTypes:true})){const at=join(path,entry.name);if(entry.isDirectory())all.push(...await walk(at));else if(entry.isFile())all.push(at);}return all;
}
let total=0;
const assetPaths=[];
for(const name of instruments){
 const base='components/'+name;
 for(const f of ['demo.html','README.md','index.js','index.d.ts'])await access(base+'/'+f);
 if(!(await readdir(base)).some(n=>n.endsWith('.test.js')))throw Error('No targeted test in '+base);
 const x=manifest.exports['./'+name];
 if(x?.default!=='./'+base+'/index.js'||x?.types!=='./'+base+'/index.d.ts')throw Error('Broken subpath: '+name);
 const files=await walk(base);
 const assets=files.filter(f=>f.startsWith(base+'/assets/')&&/\.(?:webp|svg|png)$/.test(f));
 assetPaths.push(...assets);
 let bytes=0;for(const f of assets)bytes+=(await stat(f)).size;
 if(bytes>850_000)throw Error(name+' scene exceeds its 850 kB artwork budget: '+bytes);
 total+=bytes;
}
if(total>3_200_000)throw Error('Gallery art exceeds budget: '+total);
for(const p of ['LICENSE','README.md','CONTRIBUTING.md','SECURITY.md','CODE_OF_CONDUCT.md','docs/ARCHITECTURE.md','docs/ACCESSIBILITY.md','docs/ART_AND_MOTION.md'])await access(p);
const packed=JSON.parse(execFileSync('npm',['pack','--dry-run','--json'],{encoding:'utf8'}))[0];
if(packed.version!==manifest.version||packed.size>3_600_000)throw Error('Unexpected pack version or compressed size');
const entries=new Set(packed.files.map(f=>f.path));
for(const p of ['index.js','index.d.ts','LICENSE',...assetPaths,...instruments.flatMap(x=>['components/'+x+'/index.js','components/'+x+'/index.d.ts'])])if(!entries.has(p))throw Error('Absent from install archive: '+p);
for(const p of entries)if(/\.(?:mp4|html|py)$|\.test\.js$/.test(p)||p.startsWith('docs/'))throw Error('Non-runtime artifact leaked into package: '+p);
for(const name of instruments){
 const js=await readFile('components/'+name+'/index.js','utf8');
 for(const local of js.matchAll(/from\s+['"]\.\/([^'"]+\.js)['"]/g))if(!entries.has('components/'+name+'/'+local[1]))throw Error('Missing local module dependency: '+name+'/'+local[1]);
}
console.log(instruments.length+' independent modules with docs/demos, '+total+' scene bytes, '+packed.size+' packed bytes');
