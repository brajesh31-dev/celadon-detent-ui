import {access, readFile, stat} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
const manifest=JSON.parse(await readFile('package.json','utf8'));
const html=await readFile('index.html','utf8');
const tags=[...html.matchAll(/<cd-([a-z-]+)(?:\s|>)/g)].map(m=>m[1]);
if(new Set(tags).size!==10||tags.length!==10)throw new Error('Expected exactly ten distinct gallery instruments');
for(const tag of tags){const p='components/'+tag+'.js';await access(p);if(!(await readFile(p,'utf8')).includes("define('cd-"+tag+"'"))throw new Error('Missing component registration: '+tag);}
let bytes=0;for(let i=5;i<=60;i+=5)for(const state of ['','load-'])bytes+=(await stat('assets/dial-'+state+String(i).padStart(3,'0')+'.webp')).size;
if(bytes>560_000)throw new Error('Dial artwork exceeds budget: '+bytes);
for(const p of ['LICENSE','README.md','CONTRIBUTING.md','SECURITY.md','CODE_OF_CONDUCT.md','docs/ARCHITECTURE.md','docs/ACCESSIBILITY.md','assets/motion-captions.vtt'])await access(p);
const packed=JSON.parse(execFileSync('npm',['pack','--dry-run','--json'],{encoding:'utf8'}))[0];
if(packed.version!==manifest.version||packed.size>620_000)throw new Error('Unexpected pack version or size');
for(const p of ['index.js','index.d.ts','components/interval-dial.js','assets/dial-035.webp','LICENSE'])if(!packed.files.some(f=>f.path===p))throw new Error('Absent from archive: '+p);
if(packed.files.some(f=>f.path.startsWith('docs/')||f.path.endsWith('.mp4')))throw new Error('Gallery-only content leaked into archive');
console.log(tags.length+' gallery instruments, '+bytes+' dial bytes, '+packed.size+' packed bytes');
