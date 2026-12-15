import './index.js';
const dial=document.getElementById('dial');
const countdown=document.getElementById('countdown');
const stopwatch=document.getElementById('stopwatch');
const rail=document.getElementById('laps');
dial.addEventListener('celadon-interval',event=>countdown.setMinutes(event.detail.minutes));
stopwatch.addEventListener('celadon-lap',event=>rail.lap(event.detail.milliseconds));
stopwatch.addEventListener('celadon-laps-cleared',()=>rail.clear());
