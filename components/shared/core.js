const tags = new Map();
const style = `
:host{display:block;color:var(--cd-text,#f3e6d8);font:400 .94rem/1.5 system-ui,sans-serif}
*{box-sizing:border-box}
button,input,select{font:inherit;color:inherit}
button, select, input:not([type=range]){border:1px solid var(--cd-button-border,#8c6854);border-radius:.4rem;background:var(--cd-button-bg,#43342e);color:var(--cd-button-fg,#fff2e4);padding:.52rem .75rem;min-height:44px}
button{cursor:pointer;box-shadow:inset 0 1px #ffffff20,0 3px #1a1414}
button:active{transform:translateY(2px);box-shadow:inset 0 1px #ffffff20}
button:hover{background:var(--cd-button-hover,#5b4337)}
button:disabled{opacity:.62;cursor:not-allowed}
button:focus-visible,input:focus-visible,select:focus-visible,[tabindex]:focus-visible{outline:2px solid var(--cd-focus,#ffd0a2);outline-offset:3px}
input[type=range]{width:100%;accent-color:#e8aa7c;min-height:44px}
input[type=number]{width:6rem}
output{display:block;font:400 clamp(1.7rem,5vw,2.65rem)/1.15 Georgia,serif;color:var(--cd-output,#e9e4bc);margin:.55rem 0;overflow-wrap:anywhere}
p{margin:.55rem 0}.hint{color:var(--cd-hint,#d6bfb1);font-size:.85rem}.row{display:flex;flex-wrap:wrap;align-items:center;gap:.65rem}.stack{display:grid;gap:.65rem}
label{display:inline-flex;flex-wrap:wrap;align-items:center;gap:.45rem}.fields{display:grid;gap:.52rem}.list{padding-inline-start:1.35rem;margin:.5rem 0;max-height:9rem;overflow:auto}
meter,progress{display:block;width:100%;height:.85rem;accent-color:#90bd98;margin:.55rem 0}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.001ms!important;transition-duration:.001ms!important;scroll-behavior:auto!important}}
`;
export class Instrument extends HTMLElement {
  constructor(){super();this.attachShadow({mode:'open'});}
  paint(markup, extra=''){this.shadowRoot.innerHTML='<style>'+style+extra+'</style>'+markup;}
  getEl(id){return this.shadowRoot.getElementById(id);}
  listen(id, event, fn){this.getEl(id).addEventListener(event,fn);}
  emit(name, detail){this.dispatchEvent(new CustomEvent(name,{detail,bubbles:true,composed:true}));}
  tick(fn){this.halt();this.timer=setInterval(fn,100);fn();}
  halt(){clearInterval(this.timer);this.timer=null;}
  disconnectedCallback(){this.halt();}
}
export function define(name,klass){
 if(!customElements.get(name))customElements.define(name,klass);
 tags.set(name,klass);
 return klass;
}
let audio;
export function clickSound(host,deep=false){
 if(!host.hasAttribute('sound') || !globalThis.AudioContext)return;
 try{
  audio??=new AudioContext();
  if(audio.state==='suspended')audio.resume().catch(()=>{});
  const now=audio.currentTime,o=audio.createOscillator(),g=audio.createGain();
  o.type='triangle';o.frequency.setValueAtTime(deep?274:510,now);
  o.frequency.exponentialRampToValueAtTime(deep?151:235,now+.055);
  g.gain.setValueAtTime(.070,now);g.gain.exponentialRampToValueAtTime(.001,now+.075);
  o.connect(g);g.connect(audio.destination);o.start(now);o.stop(now+.08);
 }catch{ /* Silent fallback for restricted or unavailable audio. */ }
}
export function stepButton(host,id,fn){host.listen(id,'click',()=>{clickSound(host);fn();});}
