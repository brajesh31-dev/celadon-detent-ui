import { Instrument, define } from '../shared/core.js';
import { scene } from './scene.js';

export const checks=Object.freeze([
  {id:'glaze', title:'Glaze', description:'No pinholes, crazing, or bare patches under raking light.'},
  {id:'flatness', title:'Flatness', description:'A straightedge sits flush against the clay.'},
  {id:'mark', title:'Maker mark', description:'The underside stamp is clear and legible.'},
  {id:'rim', title:'Rim', description:'The lip is smooth, without chips or sharp edges.'}
].map(Object.freeze));
export function normalizeChecks(values) {
  const incoming=new Set(values ?? []);
  return checks.map(({id})=>id).filter(id=>incoming.has(id));
}
const css=`
:host{font-family:system-ui,sans-serif}
.instrument{border:1px solid #745743;border-radius:18px;background:#30241f;padding:clamp(8px,2vw,17px)}
figure{margin:0}.stage{width:100%;height:auto;display:block;border-radius:9px;overflow:hidden}
.glaze,.straight,.rim-gauge{transform-box:fill-box;transform-origin:center;transition:transform .63s cubic-bezier(.19,.95,.32,1.16)}
.glint,.underside{opacity:.06;transition:opacity .5s}
[data-glaze] .glaze{transform:rotate(-12deg) translate(1px,-7px)}
[data-glaze] .glint{opacity:.93;animation:shine .72s ease-out both}
[data-flatness] .straight{transform:translateY(20px) rotate(3deg)}
.stamp-piece{transform-box:fill-box;transform-origin:center}
[data-mark] .stamp-piece{animation:flip .65s ease both}
[data-mark] .underside{opacity:1}
[data-rim] .rim-gauge{transform:translate(-28px,8px) rotate(-8deg)}
.seal>g{transform:scale(.4);transform-origin:center;opacity:0;transition:transform .48s cubic-bezier(.12,.92,.4,1.7),opacity .2s}
[data-complete] .seal>g{transform:scale(1);opacity:1}
@keyframes shine{0%{opacity:.1;transform:translate(-10px,-8px)}55%{opacity:1}100%{opacity:.85;transform:none}}
@keyframes flip{0%{transform:none}45%{transform:scaleX(.13) rotate(-10deg)}100%{transform:none}}
fieldset{border:0;padding:0;margin:.9rem 0 0;min-inline-size:0}
legend{font-weight:650;color:#eacaa9;margin:0 0 .66rem;line-height:1.1}
.checks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem}
.checks label{display:flex;flex-wrap:nowrap;align-items:center;gap:.52rem;min-height:44px;padding:.43rem .52rem;border-radius:7px;background:#382a26;border:1px solid #896449;cursor:pointer;line-height:1.3;color:#f8ead9}
.checks label:has(:checked){border-color:#a6c39e;background:#304032}
.checks .check-copy{display:grid;gap:.13rem}.checks small{color:#ddc7b1;font-size:.73rem;line-height:1.1}.checks b{font-weight:700}.checks input{width:1.1em;height:1.1em;min-height:0;flex:none;accent-color:#a6c39e;margin:0 2px 0 0}
.caption{min-height:1.65em;margin:.63rem 0 .16rem;color:#f4deba;font-size:.88rem}
@media(max-width:420px){.checks label{font-size:.8rem;padding:.38rem}.instrument{border-radius:12px}.checks{gap:.35rem}}
`;
export class InspectionBench extends Instrument {
  #selection = new Set();
  connectedCallback(){
    if(this.shadowRoot.childElementCount)return;
    this.paint(`<section class="instrument" aria-label="Ceramic quality control"><figure id="art">${scene}</figure>
      <fieldset><legend>Sign off each finished piece</legend><div class="checks">${checks.map(({id,title,description})=>`<label><input type="checkbox" value="${id}" id="qc-${id}" aria-labelledby="label-${id}" aria-describedby="desc-${id}"><span class="check-copy"><b id="label-${id}">${title}</b><small id="desc-${id}">${description}</small></span></label>`).join('')}</div></fieldset>
      <p class="caption" id="result" role="status"></p></section>`,css);
    for(const {id,description} of checks)this.listen(`qc-${id}`,'change',ev=>{
      if(ev.currentTarget.checked)this.#selection.add(id);else this.#selection.delete(id);
      this.#sync();
      this.emit('cd-inspection', {selected:this.selected,complete:this.complete,changed:id,description});
    });
    this.#sync();
  }
  get selected(){return normalizeChecks(this.#selection);}
  set selected(values){this.#selection=new Set(normalizeChecks(values));this.#sync();}
  get complete(){return this.#selection.size===checks.length;}
  #sync(){
    const art=this.getEl('art');if(!art)return;
    for(const {id} of checks){
      const done=this.#selection.has(id);art.toggleAttribute('data-'+id,done);this.getEl(`qc-${id}`).checked=done;
    }
    art.toggleAttribute('data-complete',this.complete);
    const count=this.#selection.size;
    this.getEl('result').textContent=this.complete?'Inspection passed. All four finish checks complete.':`${count} of 4 finish checks complete.`;
  }
}
define('cd-inspection-bench',InspectionBench);
