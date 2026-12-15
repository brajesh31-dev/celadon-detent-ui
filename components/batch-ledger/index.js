import {Instrument,define,clickSound} from '../shared/core.js';
import {readDate,boundedDate} from './model.js';

const asset=name=>new URL('./assets/'+name+'.webp',import.meta.url).href;
const styles=`
:host{--ink:#34271d;display:block;color:var(--ink);color-scheme:light}
figure{margin:0;isolation:isolate;padding:clamp(.68rem,2.7vw,1.34rem);border:1px solid #b29a77;background:linear-gradient(135deg,#f5ecd4,#e6d2ac);box-shadow:inset 0 0 0 4px #fff8e134}
.book{display:flex;justify-content:space-between;gap:.5rem;align-items:center;margin-bottom:.55rem;color:#743c2b;font:700 .66rem/1.4 ui-monospace,monospace;letter-spacing:.13em;text-transform:uppercase}
.book::before{content:'°';font:italic 1.3rem Georgia;line-height:.6}.book span:first-of-type{margin-right:auto}
.studio{position:relative;overflow:hidden;isolation:isolate;min-height:10rem;aspect-ratio:1.77;background:radial-gradient(ellipse at 38% 20%,#9c7652 0,#785437 48%,#483326 100%);border-radius:.24rem;box-shadow:inset 0 0 0 1px #583e2e,inset 0 0 52px #2c1b174c}
.studio:before{content:'';position:absolute;inset:0;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='165' height='165'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.69' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath filter='url(%23n)' fill='%23fff' d='M0 0h165v165H0z'/%3E%3C/svg%3E");mix-blend-mode:soft-light;opacity:.34;pointer-events:none;z-index:-1}
.slab{position:absolute;width:74%;left:9.5%;top:47%;aspect-ratio:580/410;transform:translateY(-45%);isolation:isolate}
.slab img{width:100%;height:auto;display:block;filter:drop-shadow(6px 15px 8px #21160d90);pointer-events:none}
.engraving{position:absolute;inset:31% 12% 21%;display:grid;align-content:center;justify-content:center;text-align:center;color:#193325;line-height:1.02;text-shadow:0 1px #bdc98f;padding-bottom:1%;transform:rotate(-.78deg);pointer-events:none}
.line-top{font:800 clamp(.44rem,1.6vw,.75rem)/1.4 ui-monospace,monospace;letter-spacing:.26em;color:#274232;margin-bottom:.3em}
.mark{font:900 clamp(1.1rem,6vw,3.6rem)/.85 Georgia,serif;letter-spacing:.025em;white-space:nowrap}
.year{font:800 clamp(.54rem,2.2vw,1.1rem)/1 ui-monospace,monospace;letter-spacing:.18em;margin-top:.48em}
.studio:not([data-stamped]) .mark{opacity:.39}.studio:not([data-stamped]) .line-top,.studio:not([data-stamped]) .year{opacity:.69}
.press{position:absolute;width:42%;left:60%;top:-32%;transform:translate(0,-7%) rotate(12deg);z-index:2;filter:drop-shadow(3px 15px 8px #2715138f);pointer-events:none}
.press img{display:block;width:100%;height:auto}
.dust{position:absolute;inset:0;pointer-events:none;z-index:3;opacity:0}.dust i{position:absolute;left:var(--x);top:var(--y);width:3px;height:2px;border-radius:100%;background:#ffde90;box-shadow:0 0 6px #ee9954}
.studio.strike .press{animation:impress .72s cubic-bezier(.35,0,.21,1) both}
.studio.strike .dust{animation:dust .62s ease-out .23s both}
.studio.strike .dust i{animation:throw .62s ease-out .23s both;transform:translate(0,0)}
.studio.reveal .engraving{animation:ink-in .38s ease-out both}
@keyframes impress{0%,100%{transform:translate(0,-7%) rotate(12deg)}43%{transform:translate(-81%,79%) rotate(1deg) scale(1.14)}50%{transform:translate(-81%,83%) rotate(0deg) scale(1.1)}65%{transform:translate(-77%,59%) rotate(3deg) scale(1.13)}}
@keyframes dust{0%,100%{opacity:0}30%{opacity:.8}}
@keyframes throw{to{transform:translate(var(--dx),var(--dy)) scale(.2)}}
@keyframes ink-in{0%{opacity:.28;filter:blur(2px)}100%{opacity:1;filter:none}}
figcaption{margin:.76rem 0 .54rem;font:italic 1rem Georgia,serif;color:#594335}
.meta{display:grid;grid-template-columns:minmax(8.8rem,1fr) auto;gap:.5rem;align-items:end;border-top:1px solid #aa936f;padding-top:.55rem}
label{display:grid;color:#544036;gap:.25rem;font:700 .64rem/1.3 ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase}
input[type=date]{background:#fff8e0;color:#442f28;box-shadow:inset 0 2px 2px #79523025;width:100%;min-width:0;border-color:#917653;font:500 .88rem/1.2 system-ui,sans-serif}
.meta button{background:#713829;border:1px solid #563122;color:#fff1d3;font-size:.77rem;box-shadow:0 2px #533321;min-width:5.3rem}
.meta button:hover{background:#944a33}
button:focus-visible,input:focus-visible{outline:2px solid #8e331d;outline-offset:2px}
.status{font-size:.75rem;color:#654937;margin:.35rem 0 0}
@media(max-width:385px){.book{font-size:.55rem}figure{padding:.62rem}.studio{min-height:8rem}}
`;

export class BatchLedger extends Instrument {
  static formAssociated=true;
  static get observedAttributes(){return ['value','min','max','required'];}
  constructor(){super();this._value='';this._internals=this.attachInternals();this._jobs=[];}
  connectedCallback(){
    if(this.getEl('date'))return;
    this.paint(`<figure><header class="book"><span>The Potter’s Yard</span><span>Batch ledger / station 10</span></header><div class="studio" id="studio">
    <div class="slab" aria-hidden="true"><img src="${asset('plaque')}" width="580" height="410" alt=""><div class="engraving"><span class="line-top">Workshop mark</span><span class="mark" id="mark">00 ···</span><span class="year" id="year">—</span></div></div>
    <div class="press" aria-hidden="true"><img src="${asset('stamp')}" width="360" height="290" alt=""></div>
    <div class="dust" aria-hidden="true">${Array.from({length:13},(_,i)=>`<i style="--x:${43+i%5*4}%;--y:${42+i%4*4}%;--dx:${(i-6)*8}px;--dy:${'-'+(12+i%4*15)}px"></i>`).join('')}</div>
    </div><figcaption>Choose a batch date and impress it into the fired maker’s plaque.</figcaption>
    <div class="meta"><label for="date">Batch date<input id="date" type="date"></label><button id="seal" type="button">Press seal</button></div>
    <p class="status" id="status" role="status">No batch date marked.</p></figure>`,styles);
    this._limits();this.setDate(this.getAttribute('value')??this._value,{animate:false});
    this.listen('date','input',()=>this._syncValidity());
    this.listen('date','change',()=>{
      const value=this.getEl('date').value;
      if(value!==this._value&&this.getEl('date').validity.valid)this.setDate(value,{notify:true});
    });
    this.listen('seal','click',()=>{
      const d=this.getEl('date');
      if(!d.value||!d.validity.valid){
        if(!d.value)this.getEl('status').textContent='Choose a batch date.';
        else this.getEl('status').textContent='Choose a date inside the allowed range.';
        d.focus();return;
      }
      this.setDate(d.value,{notify:true});
    });
  }
  attributeChangedCallback(name){if(!this.getEl('date'))return;this._limits();if(name==='value')this.setDate(this.getAttribute('value')??'',{animate:false});else if(this._value&&!boundedDate(this._value,this.getAttribute('min'),this.getAttribute('max')))this.setDate('',{animate:false});else this._syncValidity();}
  _limits(){const d=this.getEl('date');d.min=this.getAttribute('min')??'';d.max=this.getAttribute('max')??'';d.required=this.hasAttribute('required');this._syncValidity();}
  _syncValidity(){
    const d=this.getEl('date');if(!d)return;
    if(d.validity.badInput)this._internals?.setValidity({badInput:true},'Enter a complete date.',d);
    else if(d.validity.rangeUnderflow)this._internals?.setValidity({rangeUnderflow:true},'Date is before the first allowed day.',d);
    else if(d.validity.rangeOverflow)this._internals?.setValidity({rangeOverflow:true},'Date is after the last allowed day.',d);
    else if(d.required&&!d.value)this._internals?.setValidity({valueMissing:true},'Choose a batch date.',d);
    else this._internals?.setValidity({});
  }
  formStateRestoreCallback(state){if(typeof state==='string')this.setDate(state,{animate:false});}
  formResetCallback(){this.setDate(this.getAttribute('value')??'',{animate:false});}
  formDisabledCallback(disabled){if(this.getEl('date'))this.getEl('date').disabled=this.getEl('seal').disabled=disabled;}
  get value(){return this._value;}
  set value(value){this.setDate(value,{animate:false});}
  setDate(value,{animate=true,notify=false}={}){
    if(typeof value!=='string'||(value&&!boundedDate(value,this.getAttribute('min'),this.getAttribute('max'))))return false;
    const changed=this._value!==value;this._value=value;this._internals?.setFormValue(value);
    if(!this.getEl('date'))return changed;
    this.getEl('date').value=value;this._syncValidity();
    const date=readDate(value),scene=this.getEl('studio');
    this._jobs.forEach(clearTimeout);this._jobs.length=0;scene.classList.remove('strike','reveal');
    const paint=()=>{
      this.getEl('mark').textContent=date?.mark??'00 ···';this.getEl('year').textContent=date?.yearLabel??'—';
      this.getEl('status').textContent=date?'Marked '+value+'.':'No batch date marked.';
      scene.toggleAttribute('data-stamped',!!date);
    };
    if(!animate||!date||!this.isConnected||matchMedia('(prefers-reduced-motion: reduce)').matches){paint();}
    else{
      void scene.offsetWidth;scene.classList.add('strike');
      this._jobs.push(setTimeout(()=>{paint();scene.classList.add('reveal');clickSound(this,true);},305),setTimeout(()=>scene.classList.remove('strike','reveal'),780));
    }
    if(notify&&changed)this.emit('celadon-batch-date',{date:value});return changed;
  }
  disconnectedCallback(){super.disconnectedCallback();this._jobs.forEach(clearTimeout);this._jobs.length=0;if(this.getEl('date'))this.setDate(this.value,{animate:false});}
}
define('cd-batch-ledger',BatchLedger);
