const rivet = (x,y) => `<circle cx="${x}" cy="${y}" r="6" fill="url(#screw)"/><path d="M${x-3} ${y+1}l6-2" stroke="#34251b" stroke-width="1.6"/>`;
const lines = Array.from({length:19},(_,i)=>`<path d="M106 ${100+i*16}q145 -10 290 0t286 0" stroke="${i%3===0?'#cf9c70':'#3a221a'}" opacity=".15" fill="none"/>`).join('');
const dishMarks = Array.from({length:24},(_,i)=>`<path d="M-4 -62q4 -7 8 0" transform="rotate(${i*15})" fill="none" stroke="#d3e2ad" stroke-opacity=".48" stroke-width="1.3"/>`).join('');
export const scene = `
<svg viewBox="0 0 810 495" class="stage" role="img" aria-label="Four miniature ceramic inspection stations on a walnut bench: glaze, flatness, underside stamp and rim.">
  <defs>
    <linearGradient id="wall" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#57382d"/><stop offset="1" stop-color="#211a17"/></linearGradient>
    <linearGradient id="wood" x2=".86" y2="1"><stop stop-color="#ae855f"/><stop offset=".35" stop-color="#9c6845"/><stop offset=".7" stop-color="#694331"/><stop offset="1" stop-color="#593626"/></linearGradient>
    <linearGradient id="box" x2="1" y2="1"><stop stop-color="#663c24"/><stop offset=".46" stop-color="#3e291e"/><stop offset="1" stop-color="#251c18"/></linearGradient>
    <linearGradient id="felt" x2=".9" y2="1"><stop stop-color="#7e634f"/><stop offset=".62" stop-color="#514338"/><stop offset="1" stop-color="#42312a"/></linearGradient>
    <linearGradient id="brass" x2="1" y2="1"><stop stop-color="#e2c991"/><stop offset=".35" stop-color="#a77842"/><stop offset=".59" stop-color="#715231"/><stop offset="1" stop-color="#dabc76"/></linearGradient>
    <linearGradient id="paper" x2="1" y2="1"><stop stop-color="#f0e1c3"/><stop offset="1" stop-color="#c0a280"/></linearGradient>
    <radialGradient id="jade" cx=".34" cy=".28" r=".74"><stop stop-color="#b3c9a0"/><stop offset=".43" stop-color="#719681"/><stop offset=".76" stop-color="#365e50"/><stop offset=".93" stop-color="#203c35"/><stop offset="1" stop-color="#7c9a77"/></radialGradient>
    <radialGradient id="stone" cx=".31" cy=".22" r=".93"><stop stop-color="#ead0b0"/><stop offset=".62" stop-color="#b48c72"/><stop offset="1" stop-color="#a0664d"/></radialGradient>
    <radialGradient id="cream" cx=".32" cy=".23" r=".72"><stop stop-color="#f4dcb7"/><stop offset=".69" stop-color="#be9a79"/><stop offset="1" stop-color="#876052"/></radialGradient>
    <radialGradient id="screw" cx=".2" cy=".26"><stop stop-color="#e2ca94"/><stop offset="1" stop-color="#78522c"/></radialGradient>
    <filter id="shadow" x="-30%" y="-35%" width="165%" height="177%"><feDropShadow dx="6" dy="12" stdDeviation="12" flood-color="#22130b" flood-opacity=".64"/></filter>
    <filter id="piece" x="-29%" y="-30%" width="180%" height="180%"><feDropShadow dx="4" dy="5" stdDeviation="4" flood-color="#1b1009" flood-opacity=".73"/></filter>
    <filter id="grain" x="0%" y="0%" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".64" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".22"/></feComponentTransfer><feBlend in="SourceGraphic" mode="multiply"/></filter>
    <clipPath id="woodclip"><rect x="90" y="54" width="635" height="389" rx="20"/></clipPath>
  </defs>
  <path fill="url(#wall)" d="M0 0h810v495H0z"/>
  <path d="M22 446c279-26 576-27 759 0" fill="none" stroke="#c9a47c" opacity=".11"/>
  <rect x="85" y="59" width="642" height="393" rx="20" fill="#2b1a14" filter="url(#shadow)"/>
  <rect x="90" y="54" width="635" height="389" rx="20" fill="url(#wood)" filter="url(#grain)"/>
  <g clip-path="url(#woodclip)">${lines}<path d="M462 54V445M288 54V445" fill="none" stroke="#422b1c" opacity=".19" stroke-width="2"/></g>
  <rect x="98" y="63" width="619" height="372" rx="15" fill="none" stroke="#e9be80" stroke-opacity=".58" stroke-width="2"/>
  <rect x="121" y="88" width="567" height="310" rx="16" fill="url(#box)"/>
  <rect x="127" y="91" width="555" height="300" rx="14" fill="#3a2923" stroke="url(#brass)" stroke-width="2"/>
  <path d="M396 96h12v291h-12zM131 234h548v13H131z" fill="url(#wood)" stroke="#221913"/>
  <rect x="132" y="96" width="260" height="133" rx="9" fill="url(#felt)" filter="url(#grain)"/>
  <rect x="414" y="96" width="262" height="133" rx="9" fill="url(#felt)" filter="url(#grain)"/>
  <rect x="132" y="252" width="260" height="133" rx="9" fill="url(#felt)" filter="url(#grain)"/>
  <rect x="414" y="252" width="262" height="133" rx="9" fill="url(#felt)" filter="url(#grain)"/>
  ${[[107,73],[706,73],[107,423],[706,423]].map(([x,y])=>rivet(x,y)).join('')}
  <!-- first station: glaze under a moving raking highlight -->
  <g transform="translate(251 171) scale(.85)">
    <g class="glaze" filter="url(#piece)">
      <path d="M-74 2q8-60 68-64 61-7 80 48 16 56-40 76-56 18-91-15-17-17-17-45Z" fill="url(#jade)" stroke="#c6cba2" stroke-width="2"/>
      <path d="M-56 1q11-53 61-49 50 3 54 37 4 45-45 54-44 8-68-28Z" fill="none" stroke="#d1e0bf" stroke-opacity=".36" stroke-width="2"/>
      <path d="M-53 12q12-11 17 5l19 1 9 13m-32-16 11 24m-1-49 19 9 13-11-2-25m2 25 19 2 9 23 23 3m-23-3-15 15m-13-28-13 13m29-31 15-14m-83 8 8 18 16 8" fill="none" stroke="#365e51" stroke-opacity=".55" stroke-width=".95"/>
      <path d="M-54-19q17-28 44-25" fill="none" stroke="#e4e9c6" stroke-opacity=".65" stroke-width="3" stroke-linecap="round"/>
      <path class="glint" d="M-48 3q38-43 81-28M-36 13q34-26 67-22" fill="none" stroke="#fff1c9" stroke-opacity=".78" stroke-linecap="round" stroke-width="3"/>
    </g>
  </g>
  <!-- second station: a brass straightedge lowers to the clay -->
  <g transform="translate(544 160)">
    <g filter="url(#piece)"><path d="M-75 30l151 0 11 12-154 9Z" fill="#51352b"/><path d="M-75 30l-8-48 142-17 17 65Z" fill="url(#stone)" stroke="#d2ad88"/>
    <path d="M-62 24l-5-35 117-14 12 50Z" fill="none" stroke="#815449" stroke-width="2" stroke-dasharray="6 2"/></g>
    <g class="straight" filter="url(#piece)" stroke-linejoin="round">
       <path d="M-96-24l175-5 1 15-174 7Z" fill="url(#brass)" stroke="#e2ba76" stroke-width="1"/>
       <path d="M-80-24v8m13-7v4m13-5v8m13-8v5m13-6v8m13-8v5m13-4v7m13-9v5m13-5v7m13-8v5m13-5v8m13-9v6" fill="none" stroke="#463025"/>
    </g>
  </g>
  <!-- third station: turn a specimen over to verify the underside stamp -->
  <g transform="translate(252 328)">
    <g class="stamp-piece" filter="url(#piece)">
      <rect x="-62" y="-49" width="122" height="91" rx="15" transform="rotate(-7)" fill="url(#stone)" stroke="#efd2a7" stroke-width="1.5"/>
      <rect x="-50" y="-36" width="98" height="66" rx="11" transform="rotate(-7)" fill="none" stroke="#a27053" stroke-width="2"/>
      <g class="underside" transform="rotate(-7)">
        <ellipse cx="-1" cy="-2" rx="32" ry="24" fill="#a16d4a" fill-opacity=".37" stroke="#75442f" stroke-width="1.5"/>
        <path d="M-18 7q18-29 35-14M-16 8q23-8 28 6m-13-28 2 27" fill="none" stroke="#633e29" stroke-linecap="round" stroke-width="2.5"/>
        <path d="M-37 16h75" stroke="#f0c99c" stroke-opacity=".46" stroke-width="1.6"/>
      </g>
    </g>
  </g>
  <!-- fourth station: a finger gauge sets against the bowl lip -->
  <g transform="translate(543 327) scale(.79)">
    <g filter="url(#piece)">
      <ellipse cy="9" rx="80" ry="71" fill="#895e48"/>
      <circle r="79" fill="url(#cream)" stroke="#f2d8ab" stroke-width="2"/>
      <circle r="58" fill="url(#jade)" stroke="#c2b080" stroke-width="1.5"/>
      <circle r="42" fill="none" stroke="#183e34" stroke-opacity=".46"/>
      ${dishMarks}
    </g>
    <g class="rim-gauge" filter="url(#piece)" transform="rotate(-19)">
      <path d="M40-64H108L118-51 73-49 68-30H54l-4-22H40z" fill="url(#brass)" stroke="#efcc8c" stroke-width="1.5"/>
      <path d="M74-60v8m8-8v6m8-7v8m8-8v6m8-5v6" stroke="#504030" fill="none"/>
    </g>
  </g>
  <g font-family="ui-monospace,monospace" text-anchor="middle" font-weight="700" font-size="13" fill="#f4e5c6" letter-spacing="1.3">
    <text x="253" y="109">01 / GLAZE</text><text x="542" y="109">02 / FLATNESS</text>
    <text x="252" y="264">03 / MAKER MARK</text><text x="542" y="264">04 / RIM</text>
  </g>
  <g transform="translate(404 416)">
    <rect x="-151" y="-13" width="302" height="25" rx="5" fill="url(#brass)"/>
    <text y="4" fill="#31261e" font-family="ui-monospace" text-anchor="middle" letter-spacing="3" font-size="11" font-weight="700">WORKSHOP 07 · FINAL INSPECTION</text>
  </g>
  <g class="seal" transform="translate(668 368)" filter="url(#piece)">
     <g><circle r="39" fill="#932f28" stroke="#d78367" stroke-width="2.5"/><circle r="33" fill="none" stroke="#f1c19a" stroke-opacity=".8" stroke-width=".8"/>
     <path d="M-12 1l8 9L15-13" fill="none" stroke="#f8e5c0" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
     <text y="22" fill="#f8e5c0" font-family="ui-monospace" font-size="7.5" font-weight="700" text-anchor="middle" letter-spacing=".8">QC PASSED</text></g>
  </g>
</svg>`;
