export const bounded = (value, min, max) => Math.min(max, Math.max(min, value));
export const detent = (value) => bounded(Math.round(Number(value || 5) / 5) * 5, 5, 60);
export const signedTurn = (from, to) => (to - from + 540) % 360 - 180;
export const mmss = (seconds) => {
  const s = Math.max(0, Math.trunc(seconds));
  return [Math.floor(s / 60),s % 60].map(n => String(n).padStart(2,'0')).join(':');
};
export function remaining(end, now) { return end == null ? 0 : Math.max(0, Math.ceil((end - now) / 1000)); }
export function clockMinutes(input) {
  const m = /^(\d{2}):(\d{2})$/.exec(input ?? '');
  if (!m || +m[1] > 23 || +m[2] > 59) return null;
  return +m[1] * 60 + +m[2];
}
export function quietWindow(start, end) {
  const a=clockMinutes(start), b=clockMinutes(end);
  return a == null || b == null || a === b ? null : { duration:(b-a+1440)%1440, overnight:b<a };
}
export function splitLap(total, previous=[]) {
  const prior=previous.at(-1)?.total ?? 0;
  return {total:Math.max(total,prior), split:Math.max(0,total-prior)};
}
export function budget(total, items) {
  return total-items.reduce((sum,value)=>sum+(Number.isFinite(value)&&value>0?value:0),0);
}
export function parseDurationList(value) {
  return value.split(/[,\s]+/).filter(Boolean).map(Number).filter(v=>Number.isInteger(v)&&v>=1&&v<=120).slice(0,20);
}
