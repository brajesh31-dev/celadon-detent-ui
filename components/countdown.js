import {Instrument,define,stepButton} from './core.js';
import {bounded,remaining,mmss} from './model.js';
export class Countdown extends Instrument {
 connectedCallback(){
  if(this.getEl('start')){if(this.end!=null)this.tick(()=>this.refresh());return;}
  this.paint(`<label>Minutes <input id="duration" value="5" type="number" min="1" max="120"></label>
  <output id="time" aria-live="off">05:00</output><progress id="progress" aria-label="Elapsed fraction" max="1" value="0"></progress><div class="row"><button id="start">Start</button><button id="pause">Pause</button><button id="reset">Reset</button></div><p class="hint" id="status" role="status">Ready.</p>`);
  this.end=null;this.paused=null;
  stepButton(this,'start',()=>{if(this.end!=null)return;this.seconds=this.paused??bounded(+this.getEl('duration').value||1,1,120)*60;this.capacity=this.paused==null?this.seconds:this.capacity;this.paused=null;this.end=Date.now()+this.seconds*1000;this.getEl('status').textContent='Running.';this.tick(()=>this.refresh());});
  stepButton(this,'pause',()=>{if(this.end==null)return;this.paused=remaining(this.end,Date.now());this.end=null;this.halt();this.getEl('status').textContent='Paused.';});
  stepButton(this,'reset',()=>this.setMinutes(+this.getEl('duration').value||1));
  this.listen('duration','change',e=>this.setMinutes(+e.target.value||1));
 }
 setMinutes(n){this.halt();this.end=null;this.paused=null;const v=bounded(Math.trunc(n)||1,1,120);this.getEl('duration').value=v;this.getEl('time').textContent=mmss(v*60);this.getEl('progress').value=0;this.getEl('status').textContent='Ready.';}
 refresh(){const n=remaining(this.end,Date.now());this.getEl('time').textContent=mmss(n);this.getEl('progress').value=1-(n/this.capacity);if(n===0){this.halt();this.end=null;this.getEl('status').textContent='Interval complete.';this.emit('celadon-complete',{});}}
}
define('cd-countdown',Countdown);
