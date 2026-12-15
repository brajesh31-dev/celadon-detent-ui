import {spawn} from 'node:child_process';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const data=JSON.parse(await readFile('catalog.json','utf8'));
const base='http://127.0.0.1:4187';
const server=spawn(process.execPath,['scripts/serve.mjs'],{env:{...process.env,PORT:'4187'},stdio:'ignore'});
let browser;
try{
 for(let i=0;i<60;i++){try{await fetch(base);break;}catch{if(i===59)throw Error('Gallery did not start');await new Promise(r=>setTimeout(r,50));}}
 browser=await chromium.launch({executablePath:process.env.CELADON_CHROMIUM||undefined,headless:true,args:['--no-sandbox']});
 const desktop=await browser.newPage({viewport:{width:1440,height:1020}});
 const faults=[];
 const observe=p=>{p.on('pageerror',e=>faults.push(String(e)));p.on('response',r=>{if(r.status()>=400&&r.url().startsWith(base))faults.push(r.status()+' '+r.url());});};
 observe(desktop);
 await desktop.goto(base);
 await desktop.waitForFunction(()=>Boolean(customElements.get('cd-countdown')));
 assert.equal(await desktop.evaluate(()=>Boolean(customElements.get('cd-batch-ledger'))),false);
 const kiln=desktop.locator('cd-countdown');
 const latch=kiln.getByRole('button',{name:/start firing from the kiln latch/i});
 await latch.focus();
 await desktop.keyboard.press('Enter');
 await kiln.getByRole('status').filter({hasText:'Firing complete'}).waitFor({timeout:9000});
 assert.equal(await kiln.locator('#clock').textContent(),'00:00');
 assert.match(await kiln.locator('#plate').getAttribute('src'),/kiln-22\.webp$/);
 const wheel=desktop.locator('#interval-dial cd-interval-dial');
 await wheel.scrollIntoViewIfNeeded();
 const range=wheel.getByRole('slider');await range.focus();await range.press('Home');
 for(let i=0;i<6;i++)await range.press('ArrowRight');
 assert.equal(await range.inputValue(),'35');
 assert.match(await wheel.locator('img').getAttribute('src'),/dial-35\.webp$/);
 await wheel.getByRole('button',{name:'Use duration'}).click();
 assert.equal(await kiln.locator('#clock').textContent(),'35:00');
 assert.equal(await kiln.locator('#phase').textContent(),'Cold kiln');
 for(const x of data){
  await desktop.locator('#'+x.id).scrollIntoViewIfNeeded();
  await desktop.waitForFunction(tag=>Boolean(customElements.get(tag)),'cd-'+x.id);
 }
 if(process.env.CELADON_SCREENSHOTS){await desktop.evaluate(()=>window.scrollTo(0,0));await desktop.screenshot({path:'/tmp/celadon-yard-desktop.png'});}
 const narrow=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});observe(narrow);
 await narrow.goto(base);
 assert.equal(await narrow.evaluate(()=>document.documentElement.scrollWidth),390);
 await narrow.locator('cd-countdown').getByRole('button',{name:/start firing from the kiln latch/i}).tap();
 await narrow.locator('cd-countdown').getByRole('status').filter({hasText:'Firing complete'}).waitFor({timeout:8000});
 assert.equal(await narrow.locator('cd-countdown').locator('#plate').evaluate(el=>getComputedStyle(el).transform),'none');
 for(const x of data){
  const res=await narrow.goto(base+'/components/'+x.id+'/demo.html');
  assert.equal(res.status(),200,x.id);
  assert.equal(await narrow.evaluate(()=>document.documentElement.scrollWidth),390,x.id);
 }
 if(process.env.CELADON_SCREENSHOTS){await narrow.goto(base);await narrow.locator('cd-countdown img').waitFor();await narrow.screenshot({path:'/tmp/celadon-yard-mobile.png'});}
 assert.deepEqual(faults,[]);
 console.log('Desktop + 390px gallery: lazy loading, visual and keyboard kiln, duration handoff, ten registered controls, ten standalone routes, reduced motion, and no request/page failures.');
}finally{await browser?.close();server.kill();}
