import {Instrument,define,stepButton} from './core.js';
import {bounded,mmss} from './model.js';
export class Checkpoint extends Instrument {
 connectedCallback(){
  if(this.getEl('mark'))return;
  this.at=null;this.marked=0;
  this.paint(`<label>Every <input id="size" type="number" min="1" max="60" value="1"> minutes</label><output id="next" aria-live="off">—</output><progress id="progress" aria-label="Current period" max="1" value="0"></progress><div class="row"><button id="mark">Begin cadence</button><button id="stop">Stop</button></div><p class="hint" id="state" role="status">Set a repeated check-in cadence.</p>`);
  stepButton(this,'mark',()=>{this.at=performance.now();this.period=bounded(+this.getEl('size').value||1,1,60)*60000;this.marked=0;this.getEl('state').textContent='Cadence started.';this.tick(()=>this.update());});
  stepButton(this,'stop',()=>{this.halt();this.at=null;this.getEl('next').textContent='—';this.getEl('progress').value=0;this.getEl('state').textContent='Stopped.';});
 }
 update(){const elapsed=performance.now()-this.at;const n=Math.floor(elapsed/this.period);const offset=elapsed%this.period;this.getEl('next').textContent=mmss(Math.ceil((this.period-offset)/1000));this.getEl('progress').value=offset/this.period;if(n>this.marked){this.marked=n;this.getEl('state').textContent='Checkpoint '+n+'.';this.emit('celadon-checkpoint',{index:n});}}
 disconnectedCallback(){super.disconnectedCallback();this.at=null;}
}
define('cd-checkpoint',Checkpoint);
