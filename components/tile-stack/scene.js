const motifs = [
  '<path d="M-89 -22L0 -46 89 -22 0 2Z M-62 -22L0 -38 62 -22 0 -6Z M-40 -22Q-16 -39 0 -19Q17 -5 40 -22Q16 -38 0 -25Q-16 -12 -40 -22Z"/>',
  '<ellipse cx="0" cy="-22" rx="62" ry="13"/><ellipse cx="0" cy="-22" rx="47" ry="9"/><ellipse cx="0" cy="-22" rx="30" ry="6"/><path d="M-72 -22H72 M0 -35V-9"/>',
  '<path d="M-77 -22L-39 -32 -1 -22 -39 -12Z M0 -22L38 -32 77 -22 38 -12Z M-39 -22L-1 -32 38 -22 -1 -12Z"/><circle cx="0" cy="-22" r="2"/>',
  '<path d="M-77 -20Q-58 -29-35 -23T7 -23 51 -22 78 -24M-72 -17Q-52 -24-31 -20T8 -20 51 -19 73 -21M-73 -25Q-54 -33-33 -28T7 -28 49 -27 69 -29"/>',
  '<path d="M-80 -22L0 -43 80 -22 0 -1Z M-55 -22L0 -37 55 -22 0 -7Z M-55 -22H55 M-29 -29L29 -14 M-29 -14L29 -29"/>',
  '<path d="M-76 -22C-65 -35-34 -32-21 -25C-10 -37 20 -37 34 -27C53 -35 68 -30 75 -22C63 -12 40 -14 28 -20C9 -10-17 -10-29 -20C-47 -13-69 -14-76 -22Z"/>',
  '<path d="M-81 -22L-53 -32 -26 -25 0 -33 27 -25 54 -31 81 -22 54 -15 29 -20 0 -11 -28 -20 -54 -14Z"/>',
  '<path d="M-70 -22C-61 -30-38 -34-22 -28C-9 -38 13 -38 24 -27C42 -34 63 -31 70 -22C59 -13 40 -11 22 -17C7 -8-12 -8-24 -17C-41 -10-61 -15-70 -22Z"/><ellipse cx="0" cy="-22" rx="12" ry="4"/>',
];
const palettes = [
  ['#b9c69a','#59816c','#324e41'], ['#d4a66b','#9c633e','#623a2b'], ['#a8b7c2','#678091','#405366'], ['#c5c6a1','#879175','#4e6356'],
  ['#e0ac83','#a26a50','#683f3b'], ['#bbccae','#6d977e','#385f50'], ['#b29cb6','#80647c','#52404d'], ['#d6c487','#a39350','#6e622c'],
];
export const tileArt = (i) => {
 const id = i%8, [light,mid,dark] = palettes[id];
 return `<defs><linearGradient id="glaze-${i}" x2=".8" y2="1"><stop stop-color="${light}"/><stop offset=".58" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs>
 <path d="M-112 -17Q-120 -22-111 -27L-6 -56Q1 -58 8 -56L109 -28Q119 -25 113 -17L113 -8Q111 -5 103 -3L7 24Q1 26-7 24L-106 -4Q-113 -6-113 -11Z" fill="${dark}" stroke="#271e19" stroke-width="1.4"/>
 <path d="M-112 -17L-106 -9 -6 18 7 18 106 -10 114 -16 111 -9 106 -5 5 25 -5 25 -108 -5 -112 -10Z" fill="#c39972" opacity=".77"/>
 <path d="M-111 -18Q-120 -22-111 -26L-6 -55Q1 -58 8 -56L109 -28Q119 -24 110 -18L6 10Q0 12-8 10Z" fill="url(#glaze-${i})" stroke="${light}" stroke-width="1.7"/>
 <path d="M-103 -21L-4 -49Q1 -51 8 -48L102 -25 5 3Q-1 5-6 3Z" fill="none" stroke="#faf1cc" stroke-opacity=".34"/>
 <g fill="none" stroke="#fff0ce" stroke-opacity=".81" stroke-width="1.1">${motifs[id]}</g>
 <path d="M-111 -17L-6 12Q0 14 7 12L109 -17" fill="none" stroke="#faf1cc" stroke-opacity=".56" stroke-width="1"/>
 <path d="M-99 -8L-87 -4M-68 3L-48 9M-25 15L-18 17M17 16L33 12M46 8L61 4M83 -2L99 -7" fill="none" stroke="#433122" opacity=".63"/>
 <circle cx="-86" cy="-20" r="1.6" fill="${dark}"/><circle cx="48" cy="-36" r="1" fill="#e2d5ae"/><circle cx="88" cy="-20" r="1.5" fill="${dark}"/>`;
};
export const tileScene = `<svg viewBox="0 0 780 480" aria-hidden="true">
<defs>
<linearGradient id="air" x2=".8" y2="1"><stop stop-color="#272621"/><stop offset=".55" stop-color="#686350"/><stop offset="1" stop-color="#372d25"/></linearGradient>
<linearGradient id="wood" x1="0" y1=".18" x2=".75" y2="1"><stop stop-color="#9d7451"/><stop offset=".6" stop-color="#705139"/><stop offset="1" stop-color="#4c392c"/></linearGradient>
<linearGradient id="stone" x2=".8" y2=".74"><stop stop-color="#dabf95"/><stop offset=".4" stop-color="#a88b66"/><stop offset="1" stop-color="#6e5641"/></linearGradient>
<linearGradient id="shadow" x2=".22" y2="1"><stop stop-color="#594635"/><stop offset="1" stop-color="#301f18"/></linearGradient>
<linearGradient id="metal" x2=".8" y2="1"><stop stop-color="#e6c38c"/><stop offset=".41" stop-color="#89754e"/><stop offset=".64" stop-color="#c3a16c"/><stop offset="1" stop-color="#5b4a32"/></linearGradient>
<filter id="blur"><feGaussianBlur stdDeviation="14"/></filter>
<filter id="grain"><feTurbulence baseFrequency=".35 .105" numOctaves="3" seed="4" type="fractalNoise"/><feColorMatrix type="saturate" values="0"/></filter>
</defs>
<rect width="780" height="480" fill="url(#air)"/>
<path d="M0 280L780 251V480H0Z" fill="url(#wood)"/>
<path d="M0 319L780 295M0 361L780 364M0 406L780 452M0 454L263 480" stroke="#35271f" stroke-width="2" opacity=".44"/>
<path d="M185 351L637 326 735 382 267 443Z" fill="#17110f" opacity=".63" filter="url(#blur)"/>
<path d="M215 337L430 276 630 333 416 396Z" fill="url(#stone)" stroke="#4e3d2b" stroke-width="1.5"/>
<path d="M215 337L416 396 630 333V365L416 433 215 370Z" fill="url(#shadow)" stroke="#352720"/>
<path d="M228 346L415 403 617 342 617 356 416 422 227 363Z" fill="#5c4636"/>
<path d="M230 341L417 398 618 339" stroke="#c2a77b" stroke-width="2" opacity=".73"/>
<path d="M245 337L433 286 598 333 417 384Z" fill="#6f5844" opacity=".58"/>
<path d="M245 337L433 286 598 333M417 384L417 395" fill="none" stroke="#ead3a1" opacity=".4"/>
<ellipse cx="429" cy="332" rx="100" ry="23" fill="#3c3025" opacity=".66"/>
<path d="M612 303L677 285 736 302 670 322Z" fill="#a6a994" stroke="#4b4c3d"/>
<path d="M612 303L670 322 736 302 736 311 670 331 613 314Z" fill="#444c43"/>
<path d="M626 304L678 290 720 303 670 316Z" fill="none" stroke="#e7d6b5" stroke-width="1.6"/>
<path d="M90 371L153 361 200 377 141 391Z" fill="#736b59" stroke="#3e3327"/>
<path d="M90 371L141 391 200 377 198 385 141 402 91 379Z" fill="#3f3529"/>
<path d="M109 375L151 367 183 378 140 389Z" fill="none" stroke="#dec998"/>
<path d="M86 269L145 248 163 258 107 281Z" fill="url(#metal)" stroke="#4c412d"/>
<path d="M106 281L163 258 161 262 109 287Z" fill="#49372a"/>
<path d="M89 269L105 280 90 286 72 277Z" fill="#986d4f" stroke="#352617"/>
<g id="tiles"></g>
<rect width="780" height="480" opacity=".12" style="mix-blend-mode:soft-light;pointer-events:none" filter="url(#grain)"/>
<g fill="#ead8b5" font="10 monospace" letter-spacing="2"><text x="40" y="46">GLAZE SAMPLE STACK</text><text x="738" y="46" text-anchor="end">FIRED WARE · NO. 05</text></g>
</svg>`;
