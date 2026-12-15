import { Instrument, define, clickSound } from '../shared/core.js';
import { tileScene, tileArt } from './scene.js';
const svgNS = 'http://www.w3.org/2000/svg';
export const MAX_TILES = 8;
export function normalizeTiles(value, fallback=3) {
  const parsed = value == null || value === '' ? NaN : Number(value);
  return Math.max(0, Math.min(MAX_TILES, Number.isFinite(parsed) ? Math.round(parsed) : fallback));
}
const styles = `
:host{container-type:inline-size}.stack-figure{margin:0;display:grid;gap:1rem}.scene{border:1px solid #a78a66;border-radius:.55rem;overflow:hidden;line-height:0;background:#302822;box-shadow:0 .65rem 1.45rem #0003}.scene svg{display:block;width:100%;height:auto}
.controls{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:1rem;align-items:center}.caption{display:grid;gap:.25rem}.caption output{margin:0;font-size:clamp(1.35rem,5cqw,2.2rem)}.caption small{font:700 .66rem ui-monospace,monospace;letter-spacing:.13em;color:#e5c697}
.buttons{display:flex;gap:.45rem;align-items:center}button{min-width:44px;background:linear-gradient(#825b41,#4d372b);font-weight:700}
button:not([aria-disabled=true]):hover{background:#896147}button[aria-disabled=true]{opacity:.57;cursor:default}
@container(max-width:340px){.controls{grid-template-columns:1fr;gap:.65rem}}
`;
export class TileStack extends Instrument {
  static get observedAttributes(){return ['count'];}
  #viewCount = 0;
  #pieces = new Map();
  #motion;
  connectedCallback(){
    if(this.getEl('tiles')){
      if(this.#viewCount!==this.count)this.render(false);
      return;
    }
    this.#motion = matchMedia('(prefers-reduced-motion: reduce)');
    this.paint(`<figure class="stack-figure"><div class="scene">${tileScene}</div><figcaption class="controls"><div class="caption"><small>FIRED TILES ON THE BENCH</small><output id="count" aria-live="polite"></output></div><div class="buttons"><button id="down" type="button" aria-label="Remove one tile">−</button><button id="up" type="button" aria-label="Add one tile">+</button></div></figcaption></figure>`,styles);
    this.listen('down','click',()=>this.adjust(-1));
    this.listen('up','click',()=>this.adjust(1));
    this.render(false);
  }
  attributeChangedCallback(_name,old,next){
    if(old!==next&&this.getEl('tiles'))this.render(this.isConnected);
  }
  get count(){return normalizeTiles(this.getAttribute('count'));}
  set count(value){this.setAttribute('count',String(normalizeTiles(value)));}
  adjust(delta){
    const before=this.count;
    if(!Number.isFinite(delta)||!delta)return;
    this.count=before+Math.sign(delta);
    if(this.count!==before){
      clickSound(this,delta<0);
      this.emit('celadon-tile-stack',{count:this.count,delta:this.count-before});
    }
  }
  render(animate){
    const n=this.count, stage=this.getEl('tiles'), doMotion=animate&&!this.#motion.matches;
    if(n>this.#viewCount){
      for(let i=this.#viewCount;i<n;i++){
        const old=this.#pieces.get(i);
        if(old){old.remove();this.#pieces.delete(i);}
        const mount=document.createElementNS(svgNS,'g');
        const art=document.createElementNS(svgNS,'g');
        mount.setAttribute('transform',`translate(${425+(i%3-1)*2} ${317-i*21}) rotate(${i%3-1})`);
        art.innerHTML=tileArt(i);mount.append(art);stage.append(mount);this.#pieces.set(i,mount);
        if(doMotion){art.animate([
          {transform:'translate(16px,-78px) rotate(-7deg)',opacity:.30},
          {transform:'translate(-2px,2px) rotate(1deg)',opacity:1,offset:.72},
          {transform:'translate(0,-3px) rotate(-.5deg)',opacity:1,offset:.85},
          {transform:'translate(0,0)',opacity:1},
        ],{duration:440,easing:'cubic-bezier(.29,.35,.50,1)'});}
      }
    }else if(n<this.#viewCount){
      for(let i=n;i<this.#viewCount;i++){
        const node=this.#pieces.get(i);
        if(!node)continue;
        this.#pieces.delete(i);
        if(doMotion){const effect=node.firstElementChild.animate([
          {transform:'translate(0,0)',opacity:1},
          {transform:'translate(14px,-65px) rotate(7deg)',opacity:0},
        ],{duration:330,easing:'cubic-bezier(.3,.1,.33,1)',fill:'forwards'});
          effect.finished.catch(()=>{}).finally(()=>node.remove());
        }else node.remove();
      }
    }
    this.#viewCount=n;
    this.getEl('count').value=n+(n===1?' tile':' tiles');
    this.getEl('down').setAttribute('aria-disabled',String(n===0));
    this.getEl('up').setAttribute('aria-disabled',String(n===MAX_TILES));
  }
}
define('cd-tile-stack', TileStack);
