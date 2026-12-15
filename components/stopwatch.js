import {Instrument,define,stepButton} from './core.js';
import {mmss} from './model.js';
export class Stopwatch extends Instrument {
 connectedCallback(){
  if(this.getEl('toggle')){if(this.since!=null)this.tick(()=>this.renderTime());return;}
  this.since=null;this.saved=0;
  this.paint(`<output id="time" aria-live="off">00:00.0</output><div class="row"><button id="toggle">Start</button><button id="lap">Mark lap</button><button id="reset">Reset</button></div><p class="hint" id="status" role="status">Elapsed time starts at zero.</p>`);
  stepButton(this,'toggle',()=>{const b=this.getEl('toggle');if(this.since==null){this.since=performance.now();this.tick(()=>this.renderTime());b.textContent='Pause';}else{this.saved=this.elapsed();this.since=null;this.halt();this.renderTime();b.textContent='Resume';}});
  stepButton(this,'lap',()=>{if(this.elapsed()>0){this.emit('celadon-lap',{milliseconds:Math.floor(this.elapsed())});this.getEl('status').textContent='Lap marked.';}});
  stepButton(this,'reset',()=>{this.halt();this.saved=0;this.since=null;this.renderTime();this.getEl('toggle').textContent='Start';this.getEl('status').textContent='Cleared.';this.emit('celadon-laps-cleared',{});});
 }
 elapsed(){return this.saved+(this.since==null?0:performance.now()-this.since);}
 renderTime(){const ms=this.elapsed();this.getEl('time').textContent=mmss(ms/1000)+'.'+Math.floor(ms/100)%10;}
}
define('cd-stopwatch',Stopwatch);
