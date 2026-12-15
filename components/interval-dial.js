import { Instrument, define, clickSound } from './core.js';
import { detent,signedTurn } from './model.js';
const steps=Array.from({length:12},(_,i)=>5+5*i);
const url = (n, loaded=false) => new URL('../assets/dial-'+(loaded?'load-':'')+String(n).padStart(3,'0')+'.webp', import.meta.url).href;
export class IntervalDial extends Instrument {
  connectedCallback(){
    if(this.getEl('range'))return;
    this.value=detent(this.getAttribute('value')??10);
    this.paint(`<div class="body">
      <div class="visual" id="visual" aria-hidden="true">
        <img id="dial" alt="" draggable="false" fetchpriority="high" width="702" height="406">
        <i class="witness"></i>
      </div>
      <div class="controls">
        <label for="range">Set interval <output id="reading"></output></label>
        <input id="range" type="range" min="5" max="60" step="5">
        <div class="row"><button id="use" type="button">Use interval</button><button id="sound" type="button" aria-pressed="false">Sound off</button></div>
        <p id="action" class="hint" role="status">Drag the wheel, or use the range control.</p>
      </div></div>`,`
      .body{display:grid;grid-template-columns:minmax(0,2.65fr) minmax(10rem,1fr);gap:1rem;align-items:center}
      .visual{position:relative;border-radius:1rem;overflow:hidden;touch-action:none;cursor:grab;background:#34262a;aspect-ratio:702/406;user-select:none}
      .visual[data-drag]{cursor:grabbing}.visual img{display:block;width:100%;height:100%;object-fit:cover}
      .visual[data-drag] img{transform:scale(1.013)}
      .witness{position:absolute;left:66%;top:54%;width:10%;height:12%;pointer-events:none;border-radius:50%;background:#eead6340;opacity:0;filter:blur(12px)}
      .visual.lock img{animation:seat .28s ease-out}.visual.lock .witness{animation:witness .37s ease-out}
      @keyframes seat{0%{transform:scale(1.013) rotate(-.35deg)}44%{transform:scale(1.004) rotate(.22deg)}100%{transform:none}}
      @keyframes witness{13%{opacity:.95}100%{opacity:0}}
      .controls{display:grid;gap:.4rem;min-width:0}.controls label{display:block}
      @media(max-width:650px){.body{grid-template-columns:1fr}}
    `);
    this.setValue(this.value);
    this.listen('range','input',e=>this.setValue(+e.target.value,true));
    this.listen('range','change',()=>this.seat());
    this.listen('use','click',()=>{this.seat();this.emit('celadon-interval',{minutes:this.value});});
    this.listen('sound','click',()=>{this.toggleAttribute('sound');this.updateSound();clickSound(this);});
    this.updateSound();
    const v=this.getEl('visual');
    const wheelAngle=(e)=>{const r=v.getBoundingClientRect();return Math.atan2(e.clientY-(r.top+r.height*.49),e.clientX-(r.left+r.width*.40))*180/Math.PI;};
    const warm=()=>{if(this.warmed)return;this.warmed=true;for(const x of steps){const img=new Image();img.src=url(x,true);}};
    v.addEventListener('pointerenter',warm,{once:true});
    v.addEventListener('pointerdown',e=>{
      if(!e.isPrimary||e.button!==0)return;
      warm();v.setPointerCapture(e.pointerId);this.drag={id:e.pointerId,start:this.value,angle:wheelAngle(e),delta:0};v.setAttribute('data-drag','');this.setValue(this.value);
    });
    v.addEventListener('pointermove',e=>{
      const x=this.drag;if(x?.id!==e.pointerId)return;
      const a=wheelAngle(e);x.delta+=signedTurn(x.angle,a);x.angle=a;
      this.setValue(detent(x.start+x.delta/4.2),true);
    });
    const finish=(e,commit)=>{
      if(this.drag?.id!==e.pointerId)return;
      const stable=commit?this.value:this.drag.start;
      this.drag=null;v.removeAttribute('data-drag');this.setValue(stable);if(commit)this.seat();
    };
    v.addEventListener('pointerup',e=>finish(e,true));v.addEventListener('pointercancel',e=>finish(e,false));v.addEventListener('lostpointercapture',e=>finish(e,false));
  }
  updateSound(){const on=this.hasAttribute('sound');const b=this.getEl('sound');b.textContent=on?'Sound on':'Sound off';b.setAttribute('aria-pressed',String(on));}
  setValue(v,tick=false){
    const n=detent(v);if(tick&&n!==this.value)clickSound(this);
    this.value=n;this.getEl('dial').src=url(n,Boolean(this.drag));this.getEl('range').value=String(n);
    this.getEl('range').setAttribute('aria-valuetext',n+' minutes');this.getEl('reading').textContent=n+' min';
  }
  seat(){
    const v=this.getEl('visual');v.classList.remove('lock');
    requestAnimationFrame(()=>v.classList.add('lock'));
    this.getEl('action').textContent='Seated at '+this.value+' minutes.';clickSound(this,true);
    this.emit('celadon-detent',{minutes:this.value});
  }
}
define('cd-interval-dial',IntervalDial);
