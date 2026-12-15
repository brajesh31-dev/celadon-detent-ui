const frames=Array.from({length:23},(_,i)=>new URL('./assets/kiln-'+String(i).padStart(2,'0')+'.webp',import.meta.url).href);
const sheet="*{box-sizing:border-box}\n:host{display:block;font:100%/1.52 system-ui,sans-serif;color:#332b20;background:#ebe0c9;--edge:#a99b7c;--wine:#7b3020;--paper:#f2e8d1;--muted:#665c47}\n\np,h1,h2{margin:0}.micro{font:700 .71rem/1.3 ui-monospace,monospace;letter-spacing:.17em;text-transform:uppercase}\n.head{border-block:1px solid #5d4e34;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:10px 0;color:var(--wine)}\n.head .right{text-align:right}.mast{display:grid;grid-template-columns:1fr auto;align-items:end;gap:14px;margin:18px 0 17px}\nh1{font:400 clamp(3.05rem,9vw,6.45rem)/.84 Georgia,serif;color:#38251b;letter-spacing:-.09em}\n.blurb{color:#533e2f;font:italic 400 clamp(1rem,2vw,1.35rem)/1.35 Georgia,serif;max-width:23ch;padding-bottom:2px}\n.scene{position:relative;margin:0;border-radius:3px;background:#201813;overflow:hidden;isolation:isolate;box-shadow:0 9px 20px #62503472;border:1px solid #5d4b36;aspect-ratio:774/514}\n.scene-trigger{position:absolute;left:55%;top:73%;width:51px;height:51px;min-height:0;padding:0;border-radius:50%;background:#2a281f4d;border:1px solid #f8df99;transform:translate(-50%,-50%);color:#fff0b5;box-shadow:0 0 0 4px #e5a74624;z-index:2}\n.scene-trigger:hover,.scene-trigger:focus-visible{background:#633926ad}\n.scene-trigger:active{transform:translate(-50%,-47%)}\n.scene-trigger[hidden]{display:none}\n.scene-trigger::before{content:\"+\";font:500 22px Georgia,serif}\n.scene-trigger span{position:absolute;left:calc(100% + 13px);top:50%;transform:translateY(-50%);white-space:nowrap;font:700 .61rem ui-monospace,monospace;letter-spacing:.07em;background:#301e16;color:#fff0c7;border:1px solid #936044;padding:5px 8px;border-radius:2px;pointer-events:none}\n.beats{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin:10px 0 0;padding:0;list-style:none}\n.beats li{font:700 .62rem ui-monospace,monospace;letter-spacing:.07em;color:#66543e;border-top:2px solid #b4a082;padding:7px 2px 2px}\n.beats li[aria-current=step]{color:#772d1e;border-color:#8d3c24}\n@media(max-width:620px){.scene-trigger{width:44px;height:44px}.scene-trigger span{display:none}.beats li{font-size:.53rem;letter-spacing:0}}\n.scene img{width:100%;height:100%;display:block;object-fit:cover;user-select:none;-webkit-user-drag:none}\n@media(prefers-reduced-motion:no-preference){\n.scene img{transform-origin:44% 84%;transition:transform .46s cubic-bezier(.22,.68,.26,1)}\n.scene[data-reveal=\"true\"] img{transform:scale(1.23)}\n}\n.caption{position:absolute;z-index:1;inset:auto 0 0;background:linear-gradient(0deg,#1f100bc4,transparent);color:#fff1cf;padding:34px 17px 12px;display:flex;justify-content:space-between;gap:10px;align-items:end;pointer-events:none}\n.caption strong{font:600 .76rem ui-monospace;letter-spacing:.12em}.caption span{font:italic 400 .9rem Georgia;letter-spacing:.035em}\n.instrument{margin-top:16px;border-block:1px solid var(--edge);display:grid;grid-template-columns:minmax(7rem,.8fr) minmax(10rem,1.16fr) 2.35fr;align-items:center;gap:12px;padding:12px 0}\n.clock{font:400 clamp(2.35rem,5.1vw,3.6rem)/1 Georgia,serif;color:var(--wine);font-variant-numeric:tabular-nums;letter-spacing:-.03em;text-wrap:nowrap}\n.duration{display:grid;gap:4px;color:var(--muted);min-width:0;max-width:16rem}.duration select{width:100%}\n.actions{display:flex;justify-content:flex-end;align-items:center;flex-wrap:wrap;gap:8px}\nbutton,select{font:600 .87rem/1.2 system-ui;border-radius:3px;min-height:44px;padding:8px 13px;border:1px solid #827050;background:#f7ecd5;color:#3c3226}\nbutton{cursor:pointer;box-shadow:0 2px #c3b190}button:active{transform:translateY(2px);box-shadow:none}\nbutton:focus-visible,select:focus-visible{outline:3px solid #3f6754;outline-offset:3px}\nbutton:disabled{opacity:.6;cursor:not-allowed}\n.primary{color:#fff4d0;background:#792e21;border-color:#5b2117;box-shadow:0 3px #5a2117}\n.tagline{font:italic 400 1rem/1.4 Georgia,serif;color:var(--muted);padding-top:12px}\n@media(max-width:620px){body{padding-top:13px}.mast{display:block}.blurb{max-width:100%;margin-top:10px}.instrument{grid-template-columns:1fr 1fr}.actions{grid-column:1/-1;justify-content:flex-start}.caption{padding:19px 10px 8px}.caption strong,.caption span{font-size:.64rem}h1{font-size:clamp(3.1rem,13vw,5rem)}}\n@media(forced-colors:active){.scene,.primary{border:2px solid ButtonText}}";
const markup="<figure class=\"scene\">\n<img id=\"plate\" alt=\"A miniature brick kiln with an iron door on a stone hearth.\">\n<button class=\"scene-trigger\" id=\"latch\" type=\"button\" aria-label=\"Start firing from the kiln latch\"><span aria-hidden=\"true\">PRESS THE LATCH</span></button>\n<figcaption class=\"caption\"><strong id=\"phase\" role=\"status\">Cold kiln</strong><span>Iron \u00b7 firebrick \u00b7 celadon</span></figcaption>\n</figure>\n<ol class=\"beats\" id=\"beats\" aria-label=\"Firing sequence\"><li aria-current=\"step\">01 \u00b7 Cold</li><li>02 \u00b7 At heat</li><li>03 \u00b7 Unlatch</li><li>04 \u00b7 Tile out</li></ol>\n<section class=\"instrument\" aria-label=\"Countdown controls\">\n<output class=\"clock\" id=\"clock\" aria-live=\"off\" aria-label=\"Time remaining\">00:05</output>\n<label class=\"duration\" for=\"duration\"><span class=\"micro\">Firing time</span>\n<select id=\"duration\"><option value=\"5\">5-second demo</option><option value=\"60\">1 minute</option><option value=\"300\">5 minutes</option><option value=\"1500\">25 minutes</option></select>\n</label>\n<div class=\"actions\">\n<button class=\"primary\" id=\"start\" type=\"button\">Fire the kiln</button><button id=\"pause\" type=\"button\" disabled>Pause</button><button id=\"reset\" type=\"button\">Reset</button><button id=\"sound\" type=\"button\" aria-pressed=\"false\">Sound off</button>\n</div>\n</section>\n<p class=\"tagline\">Press the kiln latch to start. At zero, watch the latch lift, the door swing clear, and the fired tile roll onto the hearth.</p>";
export class Countdown extends HTMLElement {
 constructor(){super();this.attachShadow({mode:'open'});}
 connectedCallback(){
 if(this.controls)return;
 this.shadowRoot.innerHTML='<style>'+sheet+'</style>'+markup;
const component=this;
const get=id=>component.shadowRoot.getElementById(id);
this.controls={reset:()=>reset(),cancel:()=>reset()};
const display=get('plate');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let index=-1,frame=0,finish=null,frozen=null,active=false,duration=5,completed=false,revealing=false,ctx;
function plate(n){if(n===index)return;index=n;display.src=frames[n];}
function time(ms){const s=Math.ceil(Math.max(0,ms)/1000);get('clock').textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');}
function beat(n){Array.from(get('beats').children).forEach((e,i)=>{if(i===n)e.setAttribute('aria-current','step');else e.removeAttribute('aria-current');});}
function phase(s){if(get('phase').textContent!==s)get('phase').textContent=s;}
function sound(type){
 if(get('sound').getAttribute('aria-pressed')!=='true'||!window.AudioContext)return;
 try{
 ctx??=new AudioContext();void ctx.resume().catch(()=>{});
 const mix=type==='finish'?[[141,.16,0,.19],[234,.075,.19,.28],[862,.042,.42,.36],[1420,.023,.43,.28]]:[[147,.09,0,.15],[300,.055,.036,.08]];
 for(const [hz,str,delay,len] of mix){const o=ctx.createOscillator(),g=ctx.createGain();const now=ctx.currentTime+delay;
 o.type=hz<300?'triangle':'sine';o.frequency.setValueAtTime(hz,now);o.frequency.exponentialRampToValueAtTime(hz*.83,now+len);
 g.gain.setValueAtTime(str,now);g.gain.exponentialRampToValueAtTime(.0005,now+len);o.connect(g);g.connect(ctx.destination);o.start(now);o.stop(now+len+.01);}
 }catch{}
}
function buttons(){get('pause').disabled=!active;get('duration').disabled=active||revealing;get('start').disabled=active||revealing;get('latch').hidden=active||revealing||completed||frozen!==null;}
function reset(){delete display.closest('.scene').dataset.reveal;cancelAnimationFrame(frame);active=false;finish=null;frozen=null;completed=false;revealing=false;duration=Number(get('duration').value)||5;
 plate(0);time(duration*1000);phase('Cold kiln');beat(0);display.alt='A closed iron door in a miniature brick kiln on a stone hearth.';get('start').textContent='Fire the kiln';buttons();}
function fired(){
 completed=true;active=false;frozen=null;revealing=true;
 const end=()=>{revealing=false;display.closest('.scene').dataset.reveal='true';beat(3);phase('Firing complete');get('start').textContent='Fire again';buttons(); component.dispatchEvent(new CustomEvent('celadon-complete',{bubbles:true,composed:true,detail:{seconds:duration}}));display.alt='The iron door is open. A celadon tile with an eight-petal inlay sits on a tray extended from the miniature kiln.';};
 buttons();beat(2);phase('Latch releasing');sound('finish');
 if(reduce.matches){plate(frames.length-1);end();return;}
 const at=performance.now();const animate=now=>{
   if(!component.isConnected)return;
   const n=6+Math.min(frames.length-7,Math.floor((now-at)/65));plate(n);
   if(n>=12&&n<16)phase('Door opening');
   else if(n>=16&&n<frames.length-1)phase('Tile rolling out');
   if(n<frames.length-1)frame=requestAnimationFrame(animate);else end();
 };
 frame=requestAnimationFrame(animate);
}
function update(now){
 if(!active||!component.isConnected)return;
 const left=finish-now;time(left);
 if(left<=0){return fired();}
 const progress=Math.min(1,1-left/(duration*1000));
 if(reduce.matches)plate(progress>.65?5:0);else plate(Math.max(0,Math.min(5,Math.floor(progress*6))));
 phase(progress<.2?'Warming':progress<.78?'Firing':'At heat');beat(1);
 frame=requestAnimationFrame(update);
}
get('start').addEventListener('click',()=>{if(active)return;cancelAnimationFrame(frame);if(completed)reset();active=true;finish=performance.now()+(frozen??duration*1000);frozen=null;get('start').textContent='Firing';buttons();sound('start');frame=requestAnimationFrame(update);});
get('latch').addEventListener('click',()=>{get('start').click();get('pause').focus();});
get('pause').addEventListener('click',()=>{if(!active)return;frozen=Math.max(1,finish-performance.now());active=false;cancelAnimationFrame(frame);get('start').textContent='Resume firing';phase('Paused');buttons();});
get('reset').addEventListener('click',reset);
get('duration').addEventListener('change',reset);
get('sound').addEventListener('click',()=>{const on=get('sound').getAttribute('aria-pressed')==='false';get('sound').setAttribute('aria-pressed',String(on));get('sound').textContent=on?'Sound on':'Sound off';sound('start');});
const warm=()=>{if(this.preloaded)return;this.preloaded=true;for(const src of frames){const image=new Image();image.src=src;}};
get('start').addEventListener('focus',warm,{once:true});
get('latch').addEventListener('pointerenter',warm,{once:true});
this.shadowRoot.querySelector('.scene').addEventListener('pointerdown',warm,{once:true,passive:true});
get('start').addEventListener('click',warm,{once:true});
reset();
 }
 disconnectedCallback(){this.controls?.cancel();}
 setMinutes(minutes){
   if(!Number.isFinite(minutes))return;
   const select=this.shadowRoot.getElementById('duration');if(!select)return;
   const n=Math.max(1,Math.min(120,Math.round(minutes)));const val=String(n*60);
   if(!Array.from(select.options).some(o=>o.value===val)){
     const previous=select.querySelector('[data-custom]');previous?.remove();
     const option=new Option(n+' minutes',val);option.dataset.custom='1';select.add(option);
   }
   select.value=val;this.controls.reset();
 }
}
if(!customElements.get('cd-countdown'))customElements.define('cd-countdown',Countdown);
