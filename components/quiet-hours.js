import {Instrument,define,stepButton} from './core.js';
import {quietWindow} from './model.js';
export class QuietHours extends Instrument {
 connectedCallback(){
  if(this.getEl('apply'))return;
  this.paint(`<div class="row"><label>From <input id="start" type="time" value="22:00" required></label><label>To <input id="end" type="time" value="07:00" required></label></div><output id="window">9 hr</output><p id="state" class="hint" role="status">Ends the next day.</p><button id="apply">Apply window</button>`);
  for(const id of ['start','end'])this.listen(id,'input',()=>this.update());
  stepButton(this,'apply',()=>{const p=this.update();if(p){this.getEl('state').textContent=p.overnight?'Applied. Ends the next day.':'Applied. Ends the same day.';this.emit('celadon-quiet-hours',p);}});
 }
 update(){const start=this.getEl('start').value,end=this.getEl('end').value,r=quietWindow(start,end);this.getEl('window').textContent=r?Math.floor(r.duration/60)+' hr '+(r.duration%60?r.duration%60+' min':''):'—';this.getEl('state').textContent=r?(r.overnight?'Ends the next day.':'Ends the same day.'):'Choose two different times.';return r?{start,end,...r}:null;}
}
define('cd-quiet-hours',QuietHours);
