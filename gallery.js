const root=document.getElementById('instruments');
const instrumentIds=new Set(['countdown','interval-dial','glaze-valve','glaze-samples','drying-rack','tile-stack','inspection-bench','clay-press','firing-queue','batch-ledger']);
const loaded=new Map();
function load(el){
 const id=el.dataset.instrument;
 if(!instrumentIds.has(id))return Promise.resolve();
 if(!loaded.has(id)){
  const task=import(new URL('./components/'+id+'/index.js',import.meta.url)).catch(error=>{
   loaded.delete(id);
   const message=document.createElement('p');message.className='load-error';message.textContent='This instrument did not load. Use the standalone demo link below.';
   el.replaceWith(message);
   console.error('Celadon instrument failed to load:',id,error);
  });
  loaded.set(id,task);
 }
 return loaded.get(id);
}
const all=[...root.querySelectorAll('[data-instrument]')];
void load(all[0]);
if('IntersectionObserver'in globalThis){
 const watcher=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  if(isIntersecting){watcher.unobserve(target);void load(target);}
 }),{rootMargin:'140px 0px'});
 for(const e of all.slice(1))watcher.observe(e);
}else for(const e of all.slice(1))void load(e);
root.addEventListener('celadon-interval',async e=>{
 const kiln=root.querySelector('cd-countdown');
 if(!kiln||!Number.isFinite(e.detail?.minutes))return;
 await load(kiln);kiln.setMinutes?.(e.detail.minutes);
});
