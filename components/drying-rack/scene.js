export const dryingScene = `<svg viewBox="0 0 810 470" aria-hidden="true">
<defs>
 <linearGradient id="room" x2=".8" y2="1"><stop stop-color="#201c17"/><stop offset=".69" stop-color="#665139"/><stop offset="1" stop-color="#31281e"/></linearGradient>
 <linearGradient id="floor" x2="0" y2="1"><stop stop-color="#6f583d"/><stop offset="1" stop-color="#30291e"/></linearGradient>
 <linearGradient id="beam"><stop stop-color="#f9edb4" stop-opacity=".44"/><stop offset=".68" stop-color="#eedba2" stop-opacity=".18"/><stop offset="1" stop-color="#f9e6aa" stop-opacity=".025"/></linearGradient>
 <linearGradient id="wood" x2="0" y2="1"><stop stop-color="#dba76a"/><stop offset=".32" stop-color="#a06a3c"/><stop offset=".55" stop-color="#9b5f32"/><stop offset="1" stop-color="#573822"/></linearGradient>
 <linearGradient id="edge" x2=".25" y2="1"><stop stop-color="#be8650"/><stop offset="1" stop-color="#62402b"/></linearGradient>
 <linearGradient id="paper" x2="0" y2=".9"><stop stop-color="#dfc6a4"/><stop offset=".66" stop-color="#bd9567"/><stop offset="1" stop-color="#846441"/></linearGradient>
 <linearGradient id="brass" x1=".12" y1=".04" x2=".82" y2="1"><stop stop-color="#ffe09a"/><stop offset=".21" stop-color="#b68c55"/><stop offset=".53" stop-color="#674b2c"/><stop offset=".74" stop-color="#bb9458"/><stop offset="1" stop-color="#6f4d29"/></linearGradient>
 <linearGradient id="pot" x1=".05" y1="0" x2=".87" y2="1"><stop stop-color="#dcc39e"/><stop offset=".22" stop-color="#b98c62"/><stop offset=".7" stop-color="#906444"/><stop offset="1" stop-color="#533b29"/></linearGradient>
 <linearGradient id="dry" x1=".05" y1=".04" x2=".82" y2=".9"><stop stop-color="#a7bb8d"/><stop offset=".24" stop-color="#829276"/><stop offset=".67" stop-color="#4d6b56"/><stop offset="1" stop-color="#30483a"/></linearGradient>
 <filter id="blur"><feGaussianBlur stdDeviation="17"/></filter>
 <filter id="grain"><feTurbulence baseFrequency=".24 .055" numOctaves="3" seed="8" type="fractalNoise"/><feColorMatrix type="saturate" values="0"/></filter>
 <g id="cup"><ellipse cx="0" cy="41" rx="27" ry="7" fill="#201a14" opacity=".6"/><path d="M-25 0Q-24 25-11 39Q0 45 12 39Q25 24 25 0Z" fill="var(--ware-fill,url(#pot))" stroke="#524231" stroke-width="1.2"/><ellipse cy=".3" rx="25" ry="9" fill="var(--ware-fill,url(#pot))"/><ellipse cy="1" rx="20.5" ry="6" fill="#45372d"/><path d="M-21 5Q0 13 21 4" fill="none" stroke="#e2cba5" opacity=".65"/><path d="M-14 14Q-12 33-5 37M14 14Q13 26 7 36" fill="none" stroke="#f5deab" opacity=".19"/></g>
</defs>
<rect width="810" height="470" fill="url(#room)"/>
<path d="M0 275L810 246V470H0Z" fill="url(#floor)"/>
<path d="M5 175H114M14 184H114M8 190H105M712 189H805M709 198H804M713 209H810" stroke="#3b2f24" opacity=".36"/>
<path d="M40 272L666 267 783 352 102 373Z" fill="#181611" opacity=".72" filter="url(#blur)"/>
<path d="M158 110H686V309H158Z" fill="#191712" opacity=".47"/>
<path d="M134 101L164 92 165 324 137 351Z" fill="url(#edge)" stroke="#392d20"/>
<path d="M136 107L149 100V347L136 353Z" fill="url(#wood)"/>
<path d="M658 91L688 109V326L665 345Z" fill="url(#edge)" stroke="#392d20"/>
<path d="M665 103L680 111V335L665 347Z" fill="url(#wood)"/>
<path d="M133 102L659 82 690 102 151 122Z" fill="url(#edge)" stroke="#34281c"/>
<path d="M145 111L685 92V112L145 132Z" fill="url(#wood)" stroke="#5a432d"/>
<path d="M162 132L658 115V262L165 279Z" fill="#332d22"/>
<rect id="sun" x="183" y="130" width="264" height="160" rx="2" fill="url(#beam)" opacity=".7"/>
<path d="M166 168L660 151M165 214L659 200M167 263L661 250" stroke="#49392a" stroke-width="2.2" opacity=".74"/>
<path d="M124 306L197 270 672 260 706 301 650 319 171 333Z" fill="url(#edge)" stroke="#513a26"/>
<path d="M124 306L171 326 650 312 706 298V322L651 335 169 348 124 327Z" fill="url(#wood)" stroke="#47301c"/>
<path d="M153 318L649 306M152 328L653 317M171 340L652 326M169 292L676 279M151 303L684 285" fill="none" stroke="#52341e" opacity=".52"/>
<path d="M173 352L650 339 647 361 172 378Z" fill="url(#wood)" stroke="#34251b"/>
<path d="M187 365L637 352" stroke="#ddaa72" stroke-opacity=".45"/>
<g id="vessels"></g>
<path d="M112 358L146 354 151 371 116 376Z" fill="#4b3628"/><path d="M678 344L699 340 705 357 681 362Z" fill="#5f422d"/>
<path d="M171 389H649V410H171Z" fill="url(#paper)" stroke="#382a20"/>
<path d="M176 394H644" stroke="#f5dfad" opacity=".66"/><g id="ticks"></g>
<g id="left-stop"><path d="M-13 374H14L22 385 13 403H-13L-19 385Z" fill="url(#brass)" stroke="#3d2d22" stroke-width="1.4"/><path d="M-11 377H11L15 382H-15Z" fill="#e5b974"/><path d="M0 387v10" stroke="#473225" stroke-width="2"/></g>
<g id="right-stop"><path d="M-13 374H14L22 385 13 403H-13L-19 385Z" fill="url(#brass)" stroke="#3d2d22" stroke-width="1.4"/><path d="M-11 377H11L15 382H-15Z" fill="#e5b974"/><path d="M0 387v10" stroke="#473225" stroke-width="2"/></g>
<rect width="810" height="470" opacity=".11" style="mix-blend-mode:soft-light;pointer-events:none" filter="url(#grain)"/>
<g fill="#ead8b5" font="10 monospace" letter-spacing="2"><text x="40" y="46">DRYING HOUSE</text><text x="770" y="46" text-anchor="end">LIGHT STUDY · NO. 04</text></g>
</svg>`;
