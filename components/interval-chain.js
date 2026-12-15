import {Instrument,define,stepButton} from './core.js';
import {remaining,mmss,parseDurationList} from './model.js';
export class IntervalChain extends Instrument {
 connectedCallback(){
  if(this.getEl('start')){if(this.end!=null)this.tick(()=>this.update());return;}
  this.end=null;
  this.paint(`<label class="stack">Minutes per stage <input id="plan" value="3, 5, 2" placeholder="3, 5, 2" maxlength="120"></label><output id="left">—</output><div class="row"><button id="start">Start plan</button><button id="skip">Next stage</button><button id="stop">Stop</button></div><p class="hint" id="state" role="status">Separate stages with commas.</p>`);
  stepButton(this,'start',()=>{const raw=this.getEl('plan').value;const expected=raw.split(/[,\s]+/).filter(Boolean).length;this.plan=parseDurationList(raw);if(!expected||this.plan.length!==expected){this.getEl('state').textContent='Enter up to 20 whole-minute stages, 1–120 each.';return;}this.index=0;this.activate(Date.now());});
  stepButton(this,'skip',()=>{if(this.end!=null){this.index++;this.activate(Date.now());}});
  stepButton(this,'stop',()=>{this.halt();this.end=null;this.getEl('left').textContent='—';this.getEl('state').textContent='Stopped.';});
 }
 activate(now){if(this.index>=this.plan.length){this.end=null;this.halt();this.getEl('left').textContent='00:00';this.getEl('state').textContent='All stages finished.';this.emit('celadon-chain-complete',{});return;}this.end=now+this.plan[this.index]*60000;this.getEl('state').textContent='Stage '+(this.index+1)+' of '+this.plan.length+'.';this.tick(()=>this.update());}
 update(){const n=remaining(this.end,Date.now());this.getEl('left').textContent=mmss(n);if(!n){const prior=this.end;this.index++;this.activate(prior);}}
}
define('cd-interval-chain',IntervalChain);
