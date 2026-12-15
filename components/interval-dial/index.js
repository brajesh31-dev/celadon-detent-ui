import {Instrument,define,clickSound} from '../shared/core.js';
import {detent,signedTurn} from '../shared/model.js';
const steps=Array.from({length:12},(_,i)=>5+5*i);
const names=['Clay on the bat','Center the mound','Open the well','Round the shoulder','Lift the walls','Pull another pass','Narrow the neck','Form the lip','Refine the foot','Smooth the rim','Finish the silhouette','Tall vase'];
const plate=n=>new URL('./assets/wheel/dial-'+String(n).padStart(2,'0')+'.webp',import.meta.url).href;
export class IntervalDial extends Instrument{
 connectedCallback(){
  if(this.getEl('range'))return;
  this.value=detent(this.getAttribute('value')??10);
  this.paint(`<figure class="scene"><div class="wheel" id="wheel" aria-hidden="true"><img id="image" alt="" draggable="false" width="688" height="413"><span class="grip">DRAG THE WHEEL ↻</span></div>
  <figcaption class="state"><span id="shape"></span><output id="reading"></output></figcaption></figure>
  <div class="controls"><label for="range">Throwing duration <span class="hint">5 minute stops</span></label><input id="range" type="range" min="5" max="60" step="5">
  <div class="row"><button id="use" type="button">Use duration</button><button id="sound" type="button" aria-pressed="false">Sound off</button><span class="hint" role="status" id="status"></span></div></div>`,
  `figure{margin:0}.scene{overflow:hidden;border:1px solid #a29275;border-radius:4px;background:#51382d;color:#fff0cf}.wheel{position:relative;touch-action:none;cursor:grab;aspect-ratio:688/413;overflow:hidden;user-select:none}
  .wheel img{width:100%;height:100%;display:block;object-fit:cover;transition:transform .22s ease-out;transform-origin:44% 64%}
  .wheel[data-drag]{cursor:grabbing}.wheel[data-drag] img{transform:scale(1.024)}.wheel[data-drag] .grip{opacity:0}
  .grip{position:absolute;inset:auto 9px 8px auto;background:#261913bb;border:1px solid #ebd6aa85;border-radius:2px;padding:4px 6px;font:700 .63rem ui-monospace,monospace;letter-spacing:.06em}
  .state{display:flex;justify-content:space-between;align-items:center;gap:6px;padding:.65rem .7rem;font:italic 1rem Georgia,serif;background:#37281e}
  .state output{color:#fff3d4;margin:0;text-wrap:nowrap;font-size:1.38rem}.controls{margin-top:.75rem;display:grid;gap:.25rem}
  .controls label{justify-content:space-between}.controls label .hint{opacity:.8}.controls .row .hint{margin-inline-start:.32rem}
  @media(max-width:450px){.grip{font-size:.52rem}.state output{font-size:1.17rem}.controls .row .hint{flex-basis:100%;margin:0}}
  `);
  this.setValue(this.value);
  const area=this.getEl('wheel'), angle=e=>{const box=area.getBoundingClientRect();return Math.atan2(e.clientY-(box.top+box.height*.58),e.clientX-(box.left+box.width*.45))*180/Math.PI;};
  const warm=()=>{if(this.warm)return;this.warm=true;steps.forEach(n=>{const x=new Image();x.src=plate(n);});};
  area.addEventListener('pointerenter',warm,{once:true});
  this.listen('range','focus',warm);
  this.listen('range','input',e=>this.setValue(+e.target.value,true));
  this.listen('range','change',()=>this.seat());
  this.listen('use','click',()=>{this.seat();this.emit('celadon-interval',{minutes:this.value});});
  const sound=this.getEl('sound');
  const showSound=()=>{const on=this.hasAttribute('sound');sound.setAttribute('aria-pressed',String(on));sound.textContent=on?'Sound on':'Sound off';};
  showSound();
  this.listen('sound','click',()=>{this.toggleAttribute('sound');showSound();clickSound(this);});
  area.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;warm();area.setPointerCapture(e.pointerId);this.drag={id:e.pointerId,start:this.value,last:angle(e),delta:0};area.dataset.drag='';});
  area.addEventListener('pointermove',e=>{if(this.drag?.id!==e.pointerId)return;const p=angle(e);this.drag.delta+=signedTurn(this.drag.last,p);this.drag.last=p;this.setValue(this.drag.start+this.drag.delta/4.25,true);});
  const done=(e,commit)=>{if(this.drag?.id!==e.pointerId)return;const n=this.drag.start;this.drag=null;delete area.dataset.drag;if(commit)this.seat();else this.setValue(n);};
  area.addEventListener('pointerup',e=>done(e,true));area.addEventListener('pointercancel',e=>done(e,false));area.addEventListener('lostpointercapture',e=>done(e,false));
 }
 setValue(value,tick=false){
  const n=detent(value);if(tick&&n!==this.value) clickSound(this);
  this.value=n;const input=this.getEl('range');if(!input)return;
  input.value=n;input.setAttribute('aria-valuetext',n+' minutes, '+names[n/5-1]);
  const src=plate(n),art=this.getEl('image');if(art.src!==src)art.src=src;
  this.getEl('reading').textContent=n+' min';this.getEl('shape').textContent=names[n/5-1];
 }
 seat(){this.getEl('status').textContent='Set to '+this.value+' minutes.';clickSound(this,true);this.emit('celadon-detent',{minutes:this.value});}
}
define('cd-interval-dial',IntervalDial);
