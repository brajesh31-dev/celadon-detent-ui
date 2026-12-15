import {Instrument,define,stepButton} from './core.js';
import {splitLap,mmss} from './model.js';
export class LapRail extends Instrument {
 connectedCallback(){
  if(this.getEl('list'))return;
  this.laps=[];
  this.paint(`<output id="count" role="status">No laps</output><ol id="list" class="list" aria-label="Lap history"></ol><button id="clear">Clear laps</button><p class="hint">Use Mark lap on the stopwatch to record a split.</p>`,'.list{border-inline-start:2px solid #ba986b;padding-inline-start:1.6rem}.list li::marker{color:#e1ae80}');
  stepButton(this,'clear',()=>this.clear());
 }
 clear(){this.laps=[];this.getEl('list').replaceChildren();this.getEl('count').textContent='No laps';}
 lap(ms){if(!Number.isFinite(ms)||ms<0||this.laps.length>=99)return;const x=splitLap(ms,this.laps);this.laps.push(x);const row=document.createElement('li');row.textContent=mmss(x.split/1000)+' split · '+mmss(x.total/1000)+' total';this.getEl('list').append(row);this.getEl('count').textContent=this.laps.length+' '+(this.laps.length===1?'lap':'laps');}
}
define('cd-lap-rail',LapRail);
