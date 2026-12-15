import {Instrument,define,stepButton} from './core.js';
import {bounded,remaining,mmss} from './model.js';
export class FocusCycle extends Instrument {
 connectedCallback(){
  if(this.getEl('start')){if(this.end!=null)this.tick(()=>this.refresh());return;}
  this.phase='Focus';this.end=null;
  this.paint(`<div class="row"><label>Focus <input id="focus" type="number" min="1" max="90" value="25"></label><label>Rest <input id="rest" type="number" min="1" max="60" value="5"></label></div><output id="time">25:00</output><div class="row"><button id="start">Start focus</button><button id="next">Switch to rest</button><button id="stop">Stop</button></div><p id="state" class="hint" role="status">Focus selected.</p>`);
  stepButton(this,'start',()=>this.start());
  stepButton(this,'next',()=>{this.halt();this.end=null;this.phase=this.phase==='Focus'?'Rest':'Focus';this.show();this.getEl('state').textContent=this.phase+' selected. Start when ready.';this.emit('celadon-phase',{phase:this.phase.toLowerCase()});});
  stepButton(this,'stop',()=>{this.halt();this.end=null;this.show();this.getEl('state').textContent='Stopped.';});
  for(const id of ['focus','rest'])this.listen(id,'change',()=>{if(this.end==null)this.show();});
 }
 length(){const id=this.phase.toLowerCase();return bounded(+this.getEl(id).value||1,1,id==='focus'?90:60)*60;}
 show(){this.getEl('time').textContent=mmss(this.length());this.getEl('start').textContent='Start '+this.phase.toLowerCase();this.getEl('next').textContent='Switch to '+(this.phase==='Focus'?'rest':'focus');}
 start(){if(this.end!=null)return;this.end=Date.now()+this.length()*1000;this.getEl('state').textContent=this.phase+' in progress.';this.tick(()=>this.refresh());}
 refresh(){const left=remaining(this.end,Date.now());this.getEl('time').textContent=mmss(left);if(left===0){this.end=null;this.halt();this.getEl('state').textContent=this.phase+' complete. Switch when ready.';}}
}
define('cd-focus-cycle',FocusCycle);
