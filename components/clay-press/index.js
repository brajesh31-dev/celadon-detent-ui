import { Instrument, define } from '../shared/core.js';

const paths = Array.from({length:15},(_,i)=>new URL(`./assets/${String(i).padStart(2,'0')}.webp`, import.meta.url).href);
export function clampProgress(value) {
  const n=Number(value);
  return Number.isFinite(n)?Math.round(Math.max(0,Math.min(100,n))):0;
}
export function pressPose(value) { return Math.round(clampProgress(value)/10); }
const css=`
.instrument{border:1px solid #785846;border-radius:18px;background:#30241f;padding:clamp(8px,2vw,17px)}
.scene{position:relative;isolation:isolate;overflow:hidden;border-radius:10px;margin:0;aspect-ratio:700/455;background:#433226}
.scene img{display:block;width:100%;height:100%;object-fit:cover}
.mark{position:absolute;left:10px;top:10px;color:#fce6bf;background:#2e241ed9;border:1px solid #9a7857;padding:.28rem .45rem;font:700 clamp(.55rem,1.85vw,.72rem)/1.15 ui-monospace,monospace;letter-spacing:.12em;border-radius:4px}
.controls{display:grid;grid-template-columns:1fr max-content;gap:.22rem .75rem;margin-top:.65rem;align-items:center}
.controls label{font-weight:680;font-size:.91rem;color:#ffe4bc}
.output{font:700 1rem/1 ui-monospace,monospace;color:#ffe6bd;margin:0;text-align:right}
.controls input,.controls progress,.status,.actions{grid-column:1/-1}
.controls input{margin:0}.controls progress{height:.68rem;margin:0 0 .45rem}
.status{margin:.16rem 0 .25rem;font-size:.88rem;color:#efcfae}
.actions{display:flex;gap:.48rem;flex-wrap:wrap}
@media(max-width:370px){.instrument{border-radius:12px}}
`;
export class ClayPress extends Instrument {
  static observedAttributes=['value'];
  #value = 0;
  #raf = 0;
  #loaded = false;
  #pose = -1;
  #finished = false;
  #reduced = false;
  connectedCallback(){
    if(this.shadowRoot.childElementCount)return;
    this.#reduced=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches??false;
    this.paint(`<section class="instrument" aria-label="Manual clay press">
       <figure class="scene"><img id="art" width="700" height="455" alt="An oiled bronze screw press with a raw clay blank on the mould tray." decoding="async"><span class="mark">TABLET PRESS / 04</span></figure>
       <div class="controls"><label for="position">Press completion</label><span id="readout" class="output" aria-hidden="true">0%</span>
       <input id="position" type="range" min="0" max="100" step="1" value="0"><progress id="amount" aria-label="Completion progress" max="100" value="0"></progress>
       <p id="state" class="status" role="status"></p><div class="actions"><button type="button" id="run">Run press</button><button type="button" id="reset">Reset</button></div></div></section>`,css);
    this.listen('position','focus',()=>this.#preload());
    this.listen('position','pointerdown',()=>this.#preload());
    this.listen('position','input',e=>{
      this.#stop();
      this.#advance(Number(e.target.value),true);
    });
    this.listen('run','click',()=>this.#demo());
    this.listen('reset','click',()=>{this.#stop();this.#advance(0,true);});
    this.#advance(this.#value,false);
  }
  disconnectedCallback(){super.disconnectedCallback();this.#stop();}
  attributeChangedCallback(name,old,value){if(name==='value'&&old!==value)this.value=value;}
  get value(){return this.#value;}
  set value(value){this.#stop();this.#advance(value,false);}
  #changeFrame(pose){
    if(pose===this.#pose)return;
    this.#pose=pose;this.getEl('art').src=paths[pose];
  }
  #preload(){
    if(this.#loaded)return;
    this.#loaded=true;this.frames=paths.map(src=>{const a=new Image();a.src=src;return a;});
  }
  #stop(){
    if(this.#raf)cancelAnimationFrame(this.#raf);
    this.#raf=0;
  }
  #advance(value,emit){
    const before=this.#value;
    this.#value=clampProgress(value);
    const input=this.getEl('position');if(!input)return;
    const n=this.#value;
    input.value=String(n);
    input.setAttribute('aria-valuetext',`${n}% complete`);
    this.getEl('readout').textContent=`${n}%`;
    this.getEl('amount').value=n;
    const art=this.getEl('art'),status=this.getEl('state');
    if(n===100&&!this.#finished){
      this.#finished=true;
      status.textContent='Forming complete. The die lifts and the tray releases.';
      art.alt='An oiled bronze screw press lifting above an embossed green celadon tablet.';
      if(this.#reduced){this.#changeFrame(14);status.textContent='Tablet pressed and released.';}
      else{
        this.#changeFrame(10);
        const start=performance.now();
        const lift=(at)=>{
          if(this.#value!==100)return;
          const i=Math.min(14,10+Math.floor((at-start)/122));
          this.#changeFrame(i);
          if(i<14)this.#raf=requestAnimationFrame(lift);
          else{this.#raf=0;status.textContent='Tablet pressed and released.';}
        };
        this.#raf=requestAnimationFrame(lift);
      }
    }else if(n<100){
      const line=n===0?'Load the blank and lower the die.':n<54?'The handwheel lowers the ram.':'Pressure flattens the clay into the die.';
      if(status.textContent!==line)status.textContent=line;
      art.alt=n===0?'An oiled bronze screw press with a raw clay blank on the mould tray.':'The press die lowers over a clay blank on the bronze mould tray.';
      this.#finished=false;this.#changeFrame(pressPose(n));
    }else if(!this.#raf&&this.#pose<14){this.#changeFrame(14);status.textContent='Tablet pressed and released.';}
    if(emit && before!==n)this.emit('cd-press', {value:n,complete:n===100});
  }
  #demo(){
    this.#stop();this.#preload();this.#advance(0,true);
    const at=performance.now();
    const walk=(now)=>{
      this.#raf=0;const delta=Math.max(0,now-at);
      this.#advance(Math.min(100,100*delta/2050),true);
      if(this.#value<100)this.#raf=requestAnimationFrame(walk);
    };
    this.#raf=requestAnimationFrame(walk);
  }
}
define('cd-clay-press',ClayPress);
