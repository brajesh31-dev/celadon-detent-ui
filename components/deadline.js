import {Instrument,define,stepButton} from './core.js';
import {remaining,mmss} from './model.js';
export class Deadline extends Instrument {
 connectedCallback(){
  if(this.getEl('apply')){if(this.end!=null)this.tick(()=>this.update());return;}
  this.end=null;
  this.paint(`<label class="stack">Local date and time <input id="target" type="datetime-local" required></label><output id="left" aria-live="off">—</output><div class="row"><button id="apply">Track deadline</button><button id="clear">Clear</button></div><p class="hint" id="state" role="status">Uses this device’s time zone.</p>`);
  stepButton(this,'apply',()=>{const ts=new Date(this.getEl('target').value).getTime();if(!Number.isFinite(ts)||ts<=Date.now()){this.getEl('state').textContent='Choose a valid future time.';return;}this.end=ts;this.getEl('state').textContent='Tracking a local deadline.';this.tick(()=>this.update());});
  stepButton(this,'clear',()=>{this.end=null;this.halt();this.getEl('target').value='';this.getEl('left').textContent='—';this.getEl('state').textContent='Cleared.';});
 }
 update(){const secs=remaining(this.end,Date.now());const days=Math.floor(secs/86400);this.getEl('left').textContent=days?days+' d '+mmss(secs%86400):mmss(secs);if(!secs){this.halt();this.end=null;this.getEl('state').textContent='Deadline reached.';this.emit('celadon-deadline',{});}}
}
define('cd-deadline',Deadline);
