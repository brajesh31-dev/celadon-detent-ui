import { Instrument, define } from '../shared/core.js';
import { dryingScene } from './scene.js';
const svgNS = 'http://www.w3.org/2000/svg';
export const RACK_HOURS = Object.freeze([6, 20]);
export function normalizeWindow(start, end, moving = 'start') {
  const hour = (value, fallback) => {
    if (value == null || value === '') return fallback;
    const n = Number(value);
    return Number.isFinite(n) ? Math.min(20, Math.max(6, Math.round(n))) : fallback;
  };
  let a = hour(start, 9), b = hour(end, 16);
  if (a > b) {
    if (moving === 'end') b = a;
    else a = b;
  }
  return { start: a, end: b };
}
const fmt = (n) => String(n).padStart(2, '0') + ':00';
const xFor = (n) => 183 + (n - 6) * 32.3;
const styles = `
:host{container-type:inline-size}.rack{margin:0;display:grid;gap:1rem}.scene{border-radius:.55rem;overflow:hidden;border:1px solid #ae9470;background:#292217;box-shadow:0 .6rem 1.4rem #0003;line-height:0}.scene svg{display:block;width:100%;height:auto}
#left-stop,#right-stop{transition:transform .28s cubic-bezier(.18,.78,.24,1.12)}#sun{transform-origin:0 0;transition:transform .3s ease-out,opacity .26s ease-out}.ware{transition:color .3s,filter .28s}.ware[data-lit]{filter:brightness(1.17)}
.readout{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.35rem}.readout output{font-size:clamp(1.26rem,5cqw,2rem);margin:0}.readout small{font:700 .65rem ui-monospace,monospace;letter-spacing:.12em;color:#e0bf99}
fieldset{min-width:0;border:1px solid #9a7654;border-radius:.45rem;margin:0;padding:.68rem .85rem;display:grid;grid-template-columns:1fr 1fr;gap:.7rem}legend{padding:0 .3rem;color:#eacfa9}
label{display:grid;gap:.15rem;line-height:1.2;align-items:start}label span{display:flex;gap:.36rem;justify-content:space-between;flex-wrap:wrap}b{font-variant-numeric:tabular-nums;color:#f8dca1}
input[type=range]{display:block;margin:0;accent-color:#c0b782;cursor:ew-resize}
@container(max-width:360px){fieldset{grid-template-columns:1fr;gap:.48rem}}
@media(prefers-reduced-motion:reduce){#left-stop,#right-stop,#sun,.ware{transition:none!important}}
`;
function initSvg(scene) {
  const vessels = scene.querySelector('#vessels'), ticks = scene.querySelector('#ticks');
  for (let i = 0; i < 8; i++) {
    const u = document.createElementNS(svgNS, 'use');
    u.setAttribute('href', '#cup');
    u.setAttribute('transform', `translate(${199+i*61} ${248-i*1.4}) scale(${.78+(i%3)*.08})`);
    u.style.setProperty('--ware-fill','url(#pot)');
    u.classList.add('ware');
    vessels.append(u);
  }
  for (let h = 6; h <= 20; h++) {
    const x = xFor(h), stroke = document.createElementNS(svgNS, 'path');
    stroke.setAttribute('d', `M${x} 394v${h%2 ? 5:9}`);
    stroke.setAttribute('stroke', '#59402a');
    ticks.append(stroke);
    if (h%2 === 0) {
      const t = document.createElementNS(svgNS, 'text');
      t.setAttribute('x', x); t.setAttribute('y', 429); t.setAttribute('text-anchor', 'middle');
      t.setAttribute('font-size', '11'); t.setAttribute('font-family', 'monospace'); t.setAttribute('fill', '#ecdbbc');
      t.textContent = String(h).padStart(2,'0'); ticks.append(t);
    }
  }
}
export class DryingRack extends Instrument {
  static get observedAttributes(){ return ['start','end']; }
  connectedCallback() {
    if (this.getEl('scene')) return;
    this.paint(`<figure class="rack"><div class="scene" id="scene">${dryingScene}</div><figcaption class="readout"><small>DAYLIGHT WINDOW</small><output id="window" aria-live="off"></output></figcaption><fieldset><legend>Drying hours</legend><label for="start"><span>Start hour <b id="start-info" aria-hidden="true"></b></span><input id="start" type="range" min="6" max="20" step="1"></label><label for="end"><span>End hour <b id="end-info" aria-hidden="true"></b></span><input id="end" type="range" min="6" max="20" step="1"></label></fieldset></figure>`, styles);
    initSvg(this.getEl('scene'));
    this.sync('start');
    for (const endpoint of ['start','end']) {
      this.listen(endpoint, 'input', () => {
        const values = normalizeWindow(this.getEl('start').value, this.getEl('end').value, endpoint);
        this.setAttribute(endpoint, String(values[endpoint]));
        this.render(values);
        this.emit('celadon-drying-rack', {...values, endpoint});
      });
    }
  }
  attributeChangedCallback(name,old,next){ if(old !== next && this.getEl('scene'))this.sync(name); }
  get window(){return normalizeWindow(this.getAttribute('start'), this.getAttribute('end'), this.activeEndpoint || 'start');}
  sync(endpoint){this.activeEndpoint=endpoint; this.render(this.window);}
  render({start,end}){
    const a = xFor(start), b = xFor(end), w = (b-a)/264;
    this.getEl('left-stop').style.transform = `translateX(${a}px)`;
    this.getEl('right-stop').style.transform = `translateX(${b}px)`;
    this.getEl('sun').style.transform = `translateX(${a-183*w}px) scaleX(${w})`;
    this.getEl('sun').style.opacity = w === 0 ? '0' : '.86';
    this.getEl('scene').querySelectorAll('.ware').forEach((v,i)=>{
      const x=199+i*61, lit=x>=a && x<=b && w>0;
      v.toggleAttribute('data-lit',lit);v.style.setProperty('--ware-fill',lit?'url(#dry)':'url(#pot)');
    });
    this.getEl('start').max=String(end);this.getEl('end').min=String(start);
    for(const [id,v] of Object.entries({start,end})){
      this.getEl(id).value=String(v);this.getEl(id).setAttribute('aria-valuetext',fmt(v));this.getEl(id+'-info').textContent=fmt(v);
    }
    this.getEl('window').value=fmt(start)+' – '+fmt(end);
  }
}
define('cd-drying-rack', DryingRack);
