import {Instrument,define,stepButton} from './core.js';
import {budget,bounded} from './model.js';
export class TimeBudget extends Instrument {
 connectedCallback(){
  if(this.getEl('add'))return;
  this.items=[];
  this.paint(`<div class="row"><label>Available <input id="total" type="number" value="60" min="1" max="1440"></label><label>Block <input id="block" type="number" value="15" min="1" max="1440"></label></div><output id="left" role="status">60 min free</output><meter id="meter" value="0" min="0" max="60" aria-label="Allocated minutes"></meter><ul id="items" class="list"></ul><div class="row"><button id="add">Add block</button><button id="undo">Undo last</button></div>`);
  this.listen('total','input',()=>this.update());
  stepButton(this,'add',()=>{if(this.items.length<30){this.items.push(bounded(Math.trunc(+this.getEl('block').value)||1,1,1440));this.update();}});
  stepButton(this,'undo',()=>{this.items.pop();this.update();});
 }
 update(){const total=bounded(+this.getEl('total').value||1,1,1440);const left=budget(total,this.items);this.getEl('left').textContent=Math.abs(left)+' min '+(left<0?'over':'free');const m=this.getEl('meter');m.max=total;m.value=Math.min(total,total-left);const ul=this.getEl('items');ul.replaceChildren(...this.items.map((x,i)=>Object.assign(document.createElement('li'),{textContent:'Block '+(i+1)+' · '+x+' min'})));this.emit('celadon-budget',{total,left,items:[...this.items]});}
}
define('cd-time-budget',TimeBudget);
