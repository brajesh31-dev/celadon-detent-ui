export const fillFor = open => open ? 1 : 0;
export class GlazeValve extends HTMLElement {
  static get observedAttributes(){return ['open'];}
  get open(){return this.hasAttribute('open');}
  set open(v){this.toggleAttribute('open',Boolean(v));}
  constructor(){
    super();
    const root=this.attachShadow({mode:'open'});
    root.innerHTML=`
<style>
:host{display:block;--ink:#452c20;--paper:#efe0c4;color:var(--ink);font:1rem/1.4 system-ui}
figure{margin:0;position:relative;border:1px solid #62513e;isolation:isolate;overflow:hidden;background:#433229;border-radius:3px}
svg{display:block;width:100%;height:auto}.lever{transform-origin:319px 150px;transition:transform .64s cubic-bezier(.19,.77,.23,1.22)}.stream{transform:scaleY(0);transform-origin:center top;transform-box:fill-box;opacity:0;transition:transform .25s ease,opacity .15s ease}.fluid{transform:translateY(36px);transition:transform .9s ease,opacity .55s ease;opacity:0}.ripple{opacity:0;transition:opacity .18s;transform-origin:center;transform-box:fill-box}
figure[data-open] .lever{transform:rotate(67deg)}figure[data-open] .stream{transform:none;opacity:1;transition-delay:.26s}figure[data-open] .fluid{transform:none;opacity:1;transition-delay:.28s}figure[data-open] .ripple{opacity:.85;animation:ripple 1.2s ease-out 2 .72s}.rack{isolation:isolate}.controls{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.7rem;border-block:1px solid #ab946a;padding:.7rem 0;margin-top:.65rem}.readout{margin:0;color:#57392b}.readout strong{display:block;font:1rem/1.3 Georgia,serif}.native{min-height:44px;display:flex;gap:.65rem;align-items:center;border:1px solid #805937;border-radius:2px;background:#f5e5c6;color:#462d20;padding:.3rem .75rem;cursor:pointer;font:inherit}.native input{height:1.2rem;width:1.2rem;accent-color:#425a43}.native:focus-within{outline:3px solid #477759;outline-offset:3px}.hit{position:absolute;left:54.7%;top:25.5%;transform:translate(-50%,-50%);width:14%;height:21%;min-width:44px;min-height:44px;background:none;border:1px solid transparent;border-radius:50%;cursor:pointer}figure[data-open] .hit{top:46%;left:54.5%}.hit:hover,.hit:focus-visible{border-color:#ffdf80;outline:2px solid #fff2bd;outline-offset:3px}.hint{position:absolute;left:59%;top:29%;background:#32241ce8;color:#ffe5aa;border:1px solid #b68d56;padding:.25rem .45rem;font:700 .63rem ui-monospace,monospace;white-space:nowrap;pointer-events:none}.caption{position:absolute;bottom:.55rem;left:.75rem;color:#ffebc3;font:700 .65rem ui-monospace,monospace;text-shadow:0 1px 3px #2b1b11;letter-spacing:.1em}@keyframes ripple{from{transform:scale(.55);opacity:.85}to{transform:scale(1.4);opacity:0}}@media(max-width:470px){.hint{display:none}.caption{letter-spacing:0;font-size:.53rem}}@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style>
<figure aria-label="A brass glaze tap above a shallow stoneware basin">
<svg viewBox="0 0 720 430" aria-hidden="true">
<defs>
<linearGradient id="wall" x2=".64" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#6c4c31"/><stop offset=".52" stop-color="#533b2d"/><stop offset="1" stop-color="#30241e"/></linearGradient>
<radialGradient id="pool"><stop stop-color="#8bc0a1"/><stop offset=".43" stop-color="#61977b"/><stop offset="1" stop-color="#294d42"/></radialGradient>
<linearGradient id="brass" x2="0" y2="1"><stop stop-color="#f5cf82"/><stop offset=".21" stop-color="#b6894c"/><stop offset=".44" stop-color="#795132"/><stop offset=".62" stop-color="#d5a862"/><stop offset="1" stop-color="#543624"/></linearGradient>
<linearGradient id="wood" x2=".8" y2="1"><stop stop-color="#90674a"/><stop offset=".46" stop-color="#77523a"/><stop offset="1" stop-color="#4f372b"/></linearGradient>
<linearGradient id="basin" x2=".14" y2="1"><stop stop-color="#e9c8a9"/><stop offset=".32" stop-color="#b48562"/><stop offset=".65" stop-color="#8f614a"/><stop offset="1" stop-color="#4e3d31"/></linearGradient>
<radialGradient id="bowl"><stop stop-color="#7f5545"/><stop offset=".8" stop-color="#674836"/><stop offset="1" stop-color="#49352b"/></radialGradient>
<radialGradient id="jade" cx=".33" cy=".21" r=".78"><stop stop-color="#b0c9a1"/><stop offset=".49" stop-color="#638973"/><stop offset="1" stop-color="#253f34"/></radialGradient>
<linearGradient id="flow" x1="0" x2="1" y2=".13"><stop stop-color="#234b40"/><stop offset=".4" stop-color="#9ed0ae"/><stop offset=".63" stop-color="#5d9c75"/><stop offset="1" stop-color="#356654"/></linearGradient>
<filter id="shade" x="-45%" y="-45%" width="190%" height="210%"><feGaussianBlur stdDeviation="11"/></filter>
<filter id="speck" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".52" numOctaves="3" seed="9"/><feColorMatrix type="saturate" values="0"/></filter>
<pattern id="planks" width="180" height="22" patternUnits="userSpaceOnUse"><path d="M0 5q35 -5 73 2t107 2M-14 15q53 5 102 -2t105 2" fill="none" stroke="#c89562" stroke-width=".6" opacity=".28"/></pattern>
<clipPath id="dish"><ellipse cx="356" cy="314" rx="172" ry="44"/></clipPath>
</defs>
<path d="M0 0h720v430H0z" fill="url(#wall)"/><path d="M0 263l720-30v197H0z" fill="url(#wood)"/><path d="M0 263l720-30v197H0z" fill="url(#planks)"/><path d="M0 261 720 230M0 281 720 250M-20 390l759-74" stroke="#bf9164" stroke-width="2" opacity=".26"/>
<path d="M16 48h688M20 99h686M101 0v261M590 0v236" stroke="#c0986b" opacity=".12" fill="none"/>
<path d="M0 0h720v430H0z" filter="url(#speck)" opacity=".16" style="mix-blend-mode:soft-light"/>
<ellipse cx="371" cy="371" rx="278" ry="30" fill="#241a16" opacity=".74" filter="url(#shade)"/>
<path d="M122 284l14-6 462-10 27 52-16 61-478 14-22-9z" fill="#71624a" opacity=".59"/>
<path d="M128 282l470-18 22 53-26 55-456 16-25-8z" fill="#ad9472" opacity=".49"/><path d="M141 291l443-17m-447 91 456-19" stroke="#e7cf9d" stroke-dasharray="3 7" opacity=".3"/>
<g stroke-linejoin="round">
<path d="M186 308c2 90 329 102 346-1" fill="url(#basin)" stroke="#4e362b" stroke-width="2"/>
<ellipse cx="356" cy="311" rx="178" ry="52" fill="url(#bowl)" stroke="#dfaf83" stroke-width="8"/>
<g clip-path="url(#dish)">
<ellipse cx="358" cy="341" rx="139" ry="28" fill="#54392f"/>
<ellipse class="fluid" cx="355" cy="321" rx="172" ry="35" fill="url(#pool)" stroke="#c8dbaf" stroke-opacity=".6" stroke-width="3"/>
<ellipse class="ripple" cx="433" cy="303" rx="45" ry="11" fill="none" stroke="#e1e4a5" stroke-width="2"/>
<path d="M224 327q67 18 111 13m-115-51q36-9 61-10m18 58q61 13 103 9" fill="none" stroke="#eed0a0" opacity=".33"/>
</g>
<path d="M198 339q154 58 319 1M211 352q153 53 296 3" fill="none" stroke="#e4b083" stroke-opacity=".22"/>
<path d="M109 271q1-36 20-58l45-2q21 16 23 49l-9 15q-45 17-79-4" fill="url(#jade)" stroke="#9db98e" stroke-width="2"/>
<ellipse cx="152" cy="217" rx="24" ry="6" fill="#314436" stroke="#a7ba90" stroke-width="3"/>
<path d="M125 258q29 8 51-1" stroke="#adc39b" stroke-dasharray="2 4" fill="none" opacity=".7"/>
<path d="m558 301 65-23 39 24-65 21z" fill="#31221c" opacity=".58"/><path d="m557 289 64-21 39 24-64 22z" fill="#cba682" stroke="#654635" stroke-width="2"/><path d="m570 288 50-16 29 19-49 16z" fill="url(#jade)" stroke="#e1c190" stroke-width="2"/><path d="m591 291 30-10 6 5-29 10z" fill="none" stroke="#c7d7a6"/>
</g>
<path d="M285 291V107q0-29 24-29h102c29 0 48 14 48 40v57" fill="none" stroke="#211912" stroke-width="42" opacity=".6" filter="url(#shade)"/>
<path d="M285 287V110q0-29 24-29h102c29 0 45 14 45 39v60" fill="none" stroke="#4c3021" stroke-width="35"/>
<path d="M285 287V110q0-29 24-29h102c29 0 45 14 45 39v60" fill="none" stroke="url(#brass)" stroke-width="29"/>
<path d="M278 271V109q0-25 22-26h105c25 0 42 10 47 31" fill="none" stroke="#f7d79d" stroke-width="2" opacity=".63"/>
<path d="M260 281h51l16 18v8h-80v-8z" fill="url(#brass)" stroke="#473124" stroke-width="2"/>
<path d="M438 174h35l3 15q-17 7-39 0z" fill="url(#brass)" stroke="#4a3123" stroke-width="2"/><ellipse cx="456" cy="192" rx="14" ry="3" fill="#311f18"/>
<path class="stream" d="M445 193q11 8 22 0c-7 26-13 69-21 109-4 7-13 9-23 4 4-25 21-69 22-113z" fill="url(#flow)" opacity=".9"/>
<path d="M270 126h39l22 10v28l-22 11h-39z" fill="url(#brass)" stroke="#61422c" stroke-width="2"/>
<circle cx="319" cy="150" r="18" fill="url(#brass)" stroke="#edc382" stroke-width="2"/><circle cx="319" cy="150" r="7" fill="#765532" stroke="#d8ac68" stroke-width="2"/>
<g class="lever"><path d="M321 145l64-33 7 12-65 34z" fill="url(#brass)" stroke="#583921" stroke-width="2"/><path d="m369 115 37-23 9 14-37 24z" fill="url(#jade)" stroke="#a8ba89" stroke-width="2"/><path d="m376 115 29-17" stroke="#d3d6aa" stroke-width="1.2" opacity=".8"/></g>
<path d="M541 154l53-14 29 16-1 14-74 21-25-17z" fill="url(#wood)" stroke="#392c24" opacity=".68"/><path d="m561 152 34-9 17 9-33 9z" fill="#b58b55" opacity=".7"/>
</svg>
<button class="hit" type="button" aria-label="Operate the illustrated glaze valve"></button><span class="hint" aria-hidden="true">TURN THE LEVER</span><span class="caption" aria-hidden="true">WORKSHOP STATION 02 · DIP BASIN</span>
</figure>
<div class="controls"><label class="native"><input type="checkbox" role="switch"> Glaze valve</label><p class="readout" role="status"><strong>Valve shut</strong><span>Basin draining back to the reservoir.</span></p></div>`;
    this.#figure=root.querySelector('figure');
    this.#input=root.querySelector('input');
    this.#hit=root.querySelector('.hit');
    this.#input.addEventListener('change',()=>this.#change(this.#input.checked));
    this.#hit.addEventListener('click',()=>this.#change(!this.open));
  }
  #figure; #input; #hit;
  connectedCallback(){this.#sync();}
  attributeChangedCallback(){if(this.#figure)this.#sync();}
  #sync(){
    this.#input.checked=this.open;
    this.#figure.toggleAttribute('data-open',this.open);
    this.#hit.setAttribute('aria-pressed',String(this.open));
    this.shadowRoot.querySelector('strong').textContent=this.open?'Valve open':'Valve shut';
    this.shadowRoot.querySelector('.readout span').textContent=this.open?'Jade glaze flows into the dip basin.':'Basin draining back to the reservoir.';
  }
  #change(open){
    if(this.open===open)return;
    this.open=open;
    const detail={open,fill:fillFor(open)};
    this.dispatchEvent(new CustomEvent('change',{bubbles:true,composed:true,detail}));
    this.dispatchEvent(new CustomEvent('celadon-glaze-valve',{bubbles:true,composed:true,detail}));
  }
}
if(!customElements.get('cd-glaze-valve'))customElements.define('cd-glaze-valve',GlazeValve);
