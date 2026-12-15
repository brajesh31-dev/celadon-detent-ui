import {Instrument,define,clickSound} from '../shared/core.js';
import {pieces,shiftOrder,validOrder} from './model.js';

const styles=`
:host{--paper:#f3e5c9;--ink:#342721;--red:#7b3829;display:block;color:var(--ink);color-scheme:light}
figure,ol{margin:0;padding:0}.workshop{padding:clamp(.68rem,2.7vw,1.34rem);border:1px solid #b29a77;background:linear-gradient(135deg,#f5ecd4,#e8d6b5);box-shadow:inset 0 0 0 4px #fff8e134}
.book{display:flex;justify-content:space-between;gap:.5rem;align-items:center;margin-bottom:.55rem;color:#743c2b;font:700 .66rem/1.4 ui-monospace,monospace;letter-spacing:.13em;text-transform:uppercase}
.book::before{content:'°';font:italic 1.3rem Georgia;line-height:.6}.book span:first-of-type{margin-right:auto}
.scene{position:relative;isolation:isolate;border-radius:.24rem;color:#f5e5be;overflow:hidden;padding:clamp(.3rem,2vw,1.25rem) clamp(.18rem,1.2vw,.9rem) .3rem;background:radial-gradient(ellipse at 38% 17%,#997452 0,#664836 49%,#3c3027 100%);box-shadow:inset 0 0 0 1px #583e2d,inset 0 0 44px #2b1c1644}
.scene::before{content:'';position:absolute;inset:0;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.74' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath filter='url(%23n)' fill='%23fff' d='M0 0h180v180H0z'/%3E%3C/svg%3E");mix-blend-mode:soft-light;opacity:.35;pointer-events:none}
.road{position:absolute;z-index:-1;left:1%;right:1%;height:23%;bottom:22%;background:repeating-linear-gradient(90deg,#503624 0 7px,#493321 8px 13px,#3e2e24 13px 24px);border-block:2px solid #896746;transform:perspective(480px) rotateX(25deg);box-shadow:0 8px 12px #2417118f,inset 0 0 12px #2f2219}
.road::before,.road::after{content:'';position:absolute;left:0;right:0;height:6px;box-shadow:0 5px 10px #1e130f;background:linear-gradient(#ae9368,#5d5643 48%,#322821 64%,#715941)}
.road::before{top:12%}.road::after{bottom:12%}
ol{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));list-style:none;gap:2px;counter-reset:cart;align-items:end}
li{position:relative;min-width:0;counter-increment:cart;text-align:center}
li::after{content:counter(cart,decimal-leading-zero);color:#e5be82;font:700 clamp(.48rem,2vw,.72rem)/1 ui-monospace,monospace;display:inline-block;margin-top:.08rem;text-shadow:0 1px #2c1b13;letter-spacing:.06em}
li[data-held]{z-index:2}
button.cart,button.cart:hover,button.cart:active{border:0;background:transparent;color:#fff1cc;box-shadow:none;padding:0;display:grid;justify-items:center;position:relative;width:100%;min-height:44px;touch-action:none;transform:none;isolation:isolate}
.cart img{display:block;width:104%;max-width:16rem;aspect-ratio:320/290;object-fit:contain;pointer-events:none;transform:translateX(var(--tow,0px));filter:drop-shadow(2px 9px 5px #291d1590);transition:filter .25s}
.cart[aria-pressed=true] img{filter:drop-shadow(1px 10px 5px #26170ebc) drop-shadow(0 0 12px #eac58443)}
[data-held] img{filter:drop-shadow(2px 12px 6px #291d15bc) brightness(1.08)}
.grip{font:700 clamp(.56rem,1.8vw,.74rem)/1.2 ui-monospace,monospace;letter-spacing:.06em;background:#3f2d21;border:1px solid #9b7450;border-radius:3px;padding:.2em .34em;transform:translateX(var(--tow,0px));color:#ffdfa6;pointer-events:none}
.cart[aria-pressed=true] .grip{color:#38251b;background:#d9a964;border-color:#f2cf88}
button:focus-visible{outline:2px solid #8e331d;outline-offset:2px}.cart:focus-visible{outline-color:#ffdf9b}
figcaption{margin:.76rem 0 .47rem;font:italic 1rem Georgia,serif;color:#594335}
.actions{display:grid;grid-template-columns:1fr auto auto;align-items:center;gap:.4rem;padding-top:.5rem;border-top:1px solid #aa936f}
.actions button{background:#6f4a31;border:1px solid #533320;color:#fff2d6;font-size:.74rem;box-shadow:0 2px #533321}
.actions button:hover{background:#8f5b37}.actions button:disabled{opacity:.48}
.note{margin:0;color:#412d22;font-size:.8rem;line-height:1.25;min-width:0}.note strong{display:block;font:600 1.05rem/1.15 Georgia,serif;color:#6f3429}.sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
@media(max-width:385px){.actions{grid-template-columns:1fr 1fr}.note{grid-column:1/-1}.book{font-size:.55rem}.workshop{padding:.62rem}}
`;

export class FiringQueue extends Instrument {
  constructor(){super(); this._order=pieces.map(p=>p.id);this._selected=this._order[0];this._nodes=new Map();}
  connectedCallback(){
    if(this.getEl('track')) return;
    this.paint(`<figure class="workshop"><header class="book"><span>The Potter’s Yard</span><span>Firing queue / station 09</span></header><div class="scene">
    <div class="road" aria-hidden="true"></div><ol id="track" role="list" aria-label="Firing order"></ol>
    </div><figcaption>Drag a cart along the track, or select it and move it. The kiln takes the first cart.</figcaption>
    <div class="actions"><p id="note" class="note"><strong id="piece"></strong><span id="sample"></span></p><button id="earlier" type="button">← Earlier</button><button id="later" type="button">Later →</button></div>
    <span class="sr" id="announce" role="status" aria-live="polite"></span></figure>`,styles);
    for(const p of pieces){
      const li=document.createElement('li'); const button=document.createElement('button');button.className='cart';button.type='button';
      const img=document.createElement('img');img.src=new URL('./assets/'+p.asset,import.meta.url);img.alt='';img.width=320;img.height=290;img.draggable=false;
      const label=document.createElement('span');label.className='grip';label.setAttribute('aria-hidden','true');label.textContent=['Bottle','Bowl','Tile','Cup'][this._nodes.size];button.append(img,label);li.append(button);this._nodes.set(p.id,li);
      button.addEventListener('click',()=>this._select(p.id));
      button.addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const i=this._order.indexOf(p.id);const to=event.key==='Home'?0:event.key==='End'?this._order.length-1:i+(event.key==='ArrowLeft'?-1:1);this._select(p.id);this.moveTo(p.id,to);});
      button.addEventListener('pointerdown',event=>this._grab(event,p.id));
      button.addEventListener('pointermove',event=>this._pull(event));
      button.addEventListener('pointerup',event=>this._drop(event));
      button.addEventListener('pointercancel',event=>this._cancel(event));
      button.addEventListener('lostpointercapture',event=>this._cancel(event));
    }
    this.listen('earlier','click',()=>this.moveTo(this._selected,this._order.indexOf(this._selected)-1));
    this.listen('later','click',()=>this.moveTo(this._selected,this._order.indexOf(this._selected)+1));
    this._render(false);
  }
  get order(){return [...this._order];}
  setOrder(order){if(!validOrder(order))return false;return this._apply(order);}
  moveTo(id,index){return this._apply(shiftOrder(this._order,id,index),id);}
  _select(id){this._selected=id;this._labels();}
  _labels(){
    if(!this.getEl('track'))return;
    for(const p of pieces){const b=this._nodes.get(p.id).firstChild;const i=this._order.indexOf(p.id)+1;b.setAttribute('aria-label',p.name+', position '+i+' of '+pieces.length);b.setAttribute('aria-pressed',String(p.id===this._selected));}
    const i=this._order.indexOf(this._selected);const p=pieces.find(item=>item.id===this._selected);
    this.getEl('piece').textContent=p.name; this.getEl('sample').textContent=p.sample+' · '+(i===0?'Next into kiln':'Position '+(i+1));
    this.getEl('earlier').disabled=i<=0;this.getEl('later').disabled=i===this._order.length-1;
  }
  _apply(next,id){
    if(next.every((k,i)=>k===this._order[i]))return false;
    this._order=[...next];if(id)this._selected=id;
    this._render(true);
    if(this.getEl('announce'))this.getEl('announce').textContent=id?pieces.find(p=>p.id===id).name+' moved to position '+(this._order.indexOf(id)+1)+'.':'Firing order updated.';
    clickSound(this,true);this.emit('celadon-queue-change',{order:this.order});return true;
  }
  _render(animate){
    const track=this.getEl('track');if(!track)return;
    const focus=this.shadowRoot.activeElement;
    const old=animate?new Map([...this._nodes].map(([id,node])=>[id,node.getBoundingClientRect().left])):new Map();
    for(const id of this._order)track.append(this._nodes.get(id));
    if(focus&&focus.classList.contains('cart'))focus.focus({preventScroll:true});
    this._labels();
    if(!animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    for(const [id,node] of this._nodes){
      node.getAnimations().forEach(a=>a.cancel());const dx=old.get(id)-node.getBoundingClientRect().left;
      if(dx)node.animate([{transform:`translateX(${dx}px)`},{transform:'translateX(0)'}],{duration:365,easing:'cubic-bezier(.19,.82,.23,1.06)'});
    }
  }
  _grab(event,id){
    if((event.pointerType==='mouse'&&event.button!==0)||this._drag)return;
    const el=event.currentTarget;this._select(id);
    this._drag={id,start:event.clientX,pointer:event.pointerId,button:el,active:false};
    el.setPointerCapture(event.pointerId);
  }
  _pull(event){
    const d=this._drag;if(!d||d.pointer!==event.pointerId)return;
    const dx=event.clientX-d.start;
    if(Math.abs(dx)>5)d.active=true;
    if(!d.active)return;
    d.button.parentElement.dataset.held='';d.button.style.setProperty('--tow',dx+'px');
  }
  _drop(event){
    const d=this._drag;if(!d||d.pointer!==event.pointerId)return;
    if(d.active){
      const xs=this._order.map(id=>{const r=this._nodes.get(id).getBoundingClientRect();return r.left+r.width/2;});
      const closest=xs.reduce((a,x,i)=>Math.abs(x-event.clientX)<Math.abs(xs[a]-event.clientX)?i:a,0);
      this._cancel(event);this.moveTo(d.id,closest);
    }else this._cancel(event);
  }
  _cancel(event){const d=this._drag;if(!d||d.pointer!==event.pointerId)return;this._drag=null;d.button.style.removeProperty('--tow');delete d.button.parentElement.dataset.held;}
}
define('cd-firing-queue',FiringQueue);
