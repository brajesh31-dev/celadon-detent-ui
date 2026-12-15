export const samples=Object.freeze([
  Object.freeze({id:'river-jade',name:'River Jade',color:'#699c7f',rim:'#aec79d',dark:'#385b48',detail:'Cool green. Subtle speckling at the rim.'}),
  Object.freeze({id:'iron-umber',name:'Iron Umber',color:'#aa704c',rim:'#d5a276',dark:'#674735',detail:'Warm copper-brown. Dark pooling in the stamp.'}),
  Object.freeze({id:'dawn-slip',name:'Dawn Slip',color:'#d8b983',rim:'#eddbaf',dark:'#896e4f',detail:'Creamy slip. A soft, unpolished finish.'}),
  Object.freeze({id:'rain-blue',name:'Rain Blue',color:'#6d97a7',rim:'#aac5c7',dark:'#3f5d76',detail:'Blue-grey glaze. Pale pooling at the edge.'}),
]);
export function shortestRotation(current,target){
  return current+((target-current+180)%360+360)%360-180;
}
const stamps=[
  'M-18 6q12-26 36-18Q12 13-18 6Zm5-1 25-14',
  'M-18 7q10-20 19-9 8-15 19-3-14 15-38 12Z',
  'M-17-1q8-12 16 0 8-12 17 0-8 12-17 7-8 5-16-7Z',
  'M-20 0q6-12 13 0T7 0t13 0m-34 8q6-7 12-2t12-2',
];
function piece(s,i){
 const a=(i*90+90)*Math.PI/180,x=134*Math.cos(a),y=134*Math.sin(a);
 return `<g class="piece" data-id="${s.id}" transform="translate(${x} ${y}) rotate(${i*90})">
 <path d="M-43-25q2-7 14-9l62 1q9 1 11 10l1 48q-2 10-13 12l-60-1q-12-1-13-12z" fill="#332c24" opacity=".55" transform="translate(6 8)"/>
 <path d="M-42-26q2-7 14-9l62 1q9 1 11 10l1 48q-2 10-13 12l-60-1q-12-1-13-12z" fill="${s.dark}" stroke="#c5a37b" stroke-width="2"/>
 <path d="M-40-27q2-7 14-9l55 1q9 1 11 10l1 43q-2 10-13 12l-55-1q-12-1-13-12z" fill="url(#sample${i})" stroke="${s.rim}" stroke-width="1.4"/>
 <path d="M-33-22q6-8 23-7l29 1q12 1 17 10" fill="none" stroke="#e6e3be" stroke-width="2" opacity=".55"/>
 <path d="${stamps[i]}" stroke="${s.dark}" fill="none" stroke-width="2.5"/><path d="${stamps[i]}" transform="translate(0 1.3)" stroke="${s.rim}" fill="none" stroke-width="1" opacity=".9"/>
 <circle cx="-26" cy="17" r="1.2" fill="${s.dark}"/><circle cx="22" cy="-14" r=".7" fill="${s.dark}"/><circle cx="26" cy="14" r="1.1" fill="${s.dark}"/>
 </g>`;
}
export class GlazeSamples extends HTMLElement {
 static get observedAttributes(){return ['value'];}
 get value(){const raw=this.getAttribute('value');return samples.some(s=>s.id===raw)?raw:samples[0].id;}
 set value(v){if(samples.some(s=>s.id===v))this.setAttribute('value',v);}
 #wheel; #angle=0;
 constructor(){
  super();
  const root=this.attachShadow({mode:'open'});
  root.innerHTML=`
  <style>
  :host{display:block;color:#483024;font:1rem/1.45 system-ui;--jade:#56755d}
  figure{margin:0;position:relative;border:1px solid #654a38;border-radius:3px;background:#6b5744;overflow:hidden}
  svg{display:block;width:100%;height:auto}
  .disk{transform-origin:0 0;transition:transform .8s cubic-bezier(.16,.84,.21,1.04)}.piece{cursor:pointer}.piece:hover{filter:brightness(1.16)}.caption{position:absolute;left:.6rem;top:.6rem;background:#38291fe3;color:#ffe8b7;padding:.27rem .45rem;font:700 .65rem ui-monospace;border:1px solid #b58f67;letter-spacing:.08em}
  .label{position:absolute;bottom:.45rem;right:.5rem;color:#ffeac5;text-shadow:0 2px 3px #291c11;letter-spacing:.1em;font:700 .62rem ui-monospace}
  .readout{padding:.65rem 0 .5rem;margin:0;border-bottom:1px solid #ae916d}.readout strong{display:block;font:1.2rem/1.2 Georgia,serif}.readout span{font-size:.86rem;color:#674f37}
  fieldset{border:0;margin:.65rem 0 0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.45rem}
  legend{font:700 .69rem ui-monospace;letter-spacing:.11em;margin-bottom:.5rem}
  label{min-height:44px;min-width:0;display:flex;gap:.38rem;align-items:center;background:#f4e4c9;border:1px solid #a78661;padding:.3rem .5rem;border-radius:3px;font-size:.84rem;cursor:pointer}
  label:has(input:checked){border-color:#44745a;color:#214c36;box-shadow:inset 0 0 0 1px #44745a}label:focus-within{outline:3px solid #477759;outline-offset:2px}
  input{margin:0;width:1.05rem;height:1.05rem;accent-color:#42775a;flex:none}.chip{height:.8rem;width:.8rem;display:block;flex:none;border:1px solid #735940;border-radius:2px}
  @media(prefers-reduced-motion:reduce){.disk{transition:none}}@media(max-width:440px){.caption,.label{font-size:.48rem;letter-spacing:0}}
  </style>
  <figure aria-label="Miniature rotating carousel of four ceramic glaze tiles">
  <svg viewBox="0 0 720 416" aria-hidden="true">
  <defs>
  <linearGradient id="studio" x2=".85" y2="1"><stop stop-color="#a18161"/><stop offset=".50" stop-color="#745942"/><stop offset="1" stop-color="#4c392f"/></linearGradient>
  <linearGradient id="edge" x2=".65" y2="1"><stop stop-color="#e3bb73"/><stop offset=".38" stop-color="#a57843"/><stop offset=".72" stop-color="#624128"/><stop offset="1" stop-color="#876138"/></linearGradient>
  <radialGradient id="top"><stop stop-color="#936c49"/><stop offset=".75" stop-color="#715039"/><stop offset="1" stop-color="#4b342a"/></radialGradient>
  <radialGradient id="halo"><stop stop-color="#f7dd9d" stop-opacity=".55"/><stop offset="1" stop-color="#e5c182" stop-opacity="0"/></radialGradient>
  <filter id="shadow" x="-35%" y="-70%" width="170%" height="250%"><feGaussianBlur stdDeviation="10"/></filter>
  <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".52" numOctaves="3" seed="24"/><feColorMatrix type="saturate" values="0"/></filter>
  ${samples.map((s,i)=>`<linearGradient id="sample${i}" x2=".44" y2="1"><stop stop-color="${s.rim}"/><stop offset=".26" stop-color="${s.color}"/><stop offset=".70" stop-color="${s.color}"/><stop offset="1" stop-color="${s.dark}"/></linearGradient>`).join('')}
  </defs>
  <path d="M0 0h720v416H0z" fill="url(#studio)"/>
  <path d="M0 129q291-36 720 16M0 157q409-42 720 14M0 360l720-21M0 393l720-24" fill="none" opacity=".22" stroke="#f3cd92" stroke-width="2"/>
  <path d="M0 0h720v416H0z" filter="url(#grain)" opacity=".22" style="mix-blend-mode:soft-light"/>
  <ellipse cx="391" cy="352" rx="234" ry="30" fill="#2d211a" opacity=".83" filter="url(#shadow)"/>
  <path d="M43 303l101-27 67 32-7 37-112 39-45-25z" fill="#2d2118" opacity=".44"/>
  <path d="M41 293l104-29 68 32-6 33-114 38-51-23z" fill="#b79b73" stroke="#6b4d3c" stroke-width="2"/>
  <path d="m47 290 101-26 64 33-113 35z" fill="#d7be8e"/>
  <path d="m66 294 75-18 32 17-73 22z" fill="#b0986b" stroke="#926b49" stroke-width="1.4"/>
  <path d="m88 292 14 7 20-6m-27 13 30-8m-19 12 32-9" stroke="#6d5b42" fill="none"/>
  <path d="M536 282q1-43 24-68l65-5q24 20 27 64-20 28-67 28z" fill="#725b42" stroke="#59422e" stroke-width="2"/>
  <ellipse cx="591" cy="218" rx="30" ry="8" fill="#382d24" stroke="#bc9a64" stroke-width="5"/>
  <path d="M574 217q11-35 37-75m-18 75q21-26 38-40m-32 40q2-34 3-74" fill="none" stroke="#c59e6c" stroke-width="4" stroke-linecap="round"/>
  <path d="M194 235c20 143 310 138 334 1l-3 45c-33 96-292 112-330 1z" fill="url(#edge)" stroke="#69462d" stroke-width="3"/>
  <path d="M204 268q161 104 313-1m-310 14q149 103 306 1m-296 14q134 88 287 4" fill="none" opacity=".43" stroke="#ecc17e" stroke-width="1"/>
  <g transform="translate(362 225) scale(1 .63)">
  <g class="disk">
  <circle r="179" fill="url(#top)" stroke="#e2b778" stroke-width="5"/><circle r="171" fill="none" stroke="#9a7950" stroke-width="4" stroke-dasharray="2 6"/>
  <circle r="151" fill="none" stroke="#d6a569" stroke-width="2" opacity=".53"/><circle r="104" fill="none" stroke="#513a2b" stroke-width="1.4"/>
  <path d="M0-163v93m0 140v93m-163-163h93m140 0h93" stroke="#d6b67b" stroke-width="3" opacity=".37"/>
  ${samples.map(piece).join('')}
  <circle r="47" fill="url(#edge)" stroke="#c99f6e" stroke-width="3"/><circle r="33" fill="#6a4e36" stroke="#9c774f" stroke-width="3"/><path d="M0-20 7-7 20 0 7 7 0 20-7 7-20 0l13-7Z" fill="#c6a16a" stroke="#e6ca92"/>
  </g></g>
  <ellipse cx="362" cy="311" rx="82" ry="31" fill="url(#halo)" pointer-events="none"/>
  <path d="m354 343 8-10 8 10z" fill="#e6be72" stroke="#604328" stroke-width="2"/><path d="M353 345h18" stroke="#e3bb7c" stroke-width="2"/>
  </svg>
  <span class="caption">GLAZE LIBRARY · SELECT A TILE</span><span class="label">INDEX POINT ▼</span>
  </figure>
  <p class="readout" role="status"><strong></strong><span></span></p>
  <fieldset><legend>Choose a glaze</legend>${samples.map(s=>`<label><input type="radio" name="glaze" value="${s.id}"><i class="chip" aria-hidden="true" style="background:${s.color}"></i>${s.name}</label>`).join('')}</fieldset>
  `;
  this.#wheel=root.querySelector('.disk');
  root.querySelectorAll('input').forEach(e=>e.addEventListener('change',()=>{if(e.checked)this.#select(e.value);}));
  root.querySelector('svg').addEventListener('click',e=>{const piece=e.target.closest('.piece');if(piece)this.#select(piece.dataset.id);});
 }
 connectedCallback(){this.#sync();}
 attributeChangedCallback(){if(this.#wheel)this.#sync();}
 #sync(){
  const s=samples.find(s=>s.id===this.value);
  const i=samples.indexOf(s);
  this.#angle=shortestRotation(this.#angle,-90*i);
  this.#wheel.style.transform=`rotate(${this.#angle}deg)`;
  this.shadowRoot.querySelectorAll('input').forEach(e=>{e.checked=e.value===s.id;});
  this.shadowRoot.querySelector('strong').textContent=s.name;
  this.shadowRoot.querySelector('.readout span').textContent=s.detail;
 }
 #select(id){
  if(this.value===id)return;
  this.value=id;
  const detail={value:this.value,sample:samples.find(s=>s.id===this.value)};
  this.dispatchEvent(new CustomEvent('celadon-glaze-sample',{bubbles:true,composed:true,detail}));
 }
}
if(!customElements.get('cd-glaze-samples'))customElements.define('cd-glaze-samples',GlazeSamples);
