export const pieces = Object.freeze([
  Object.freeze({id:'river-bottle', name:'River bottle', sample:'Iron celadon', asset:'cart-0.webp'}),
  Object.freeze({id:'oxide-bowl', name:'Oxide bowl', sample:'Copper red', asset:'cart-1.webp'}),
  Object.freeze({id:'incense-tile', name:'Incense tile', sample:'Ash green', asset:'cart-2.webp'}),
  Object.freeze({id:'cobalt-cup', name:'Cobalt cup', sample:'Cobalt slip', asset:'cart-3.webp'}),
]);
export function shiftOrder(order, id, index) {
  if (!Number.isInteger(index) || !order.includes(id)) return [...order];
  const next = order.filter(item=>item!==id);
  next.splice(Math.max(0,Math.min(next.length,index)),0,id);
  return next;
}
export const validOrder = value => Array.isArray(value) && value.length===pieces.length && new Set(value).size===pieces.length && value.every(id=>pieces.some(p=>p.id===id));
