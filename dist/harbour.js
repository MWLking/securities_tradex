function harbour(){
let seed=62341;const r=()=>((seed=seed*16807%2147483647)/2147483647), times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const tower=(x,h,w,c='#459c9d',mode=0)=>`<g transform="translate(${x} ${246-h})"><path fill="${c}" d="M0 0h${w}v${h}H0z"/><path fill="#fff" opacity=".34" d="M0 0h${w*.36}v${h}H0z"/><path stroke="#eafff8" stroke-opacity=".65" stroke-width=".8" d="${mode?times(Math.floor(w/3),i=>`M${i*3+2} 1v${h-1}`):times(Math.floor(h/4),i=>`M0 ${i*4+2}h${w}`)}"/></g>`;
return `<svg width="100%" height="100%" viewBox="0 0 840 320" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs>
<linearGradient id="fade"><stop stop-color="white" stop-opacity="0"/><stop offset=".27" stop-color="white"/></linearGradient><mask id="mist"><rect width="840" height="320" fill="url(#fade)"/></mask>
<linearGradient id="water" x2="0" y2="1"><stop stop-color="#98d9d4"/><stop offset="1" stop-color="#e1f7f2"/></linearGradient>
<linearGradient id="glass" x2=".95" y2=".05"><stop stop-color="#8fcaca"/><stop offset=".45" stop-color="#38898f"/><stop offset=".5" stop-color="#20747f"/><stop offset="1" stop-color="#68acae"/></linearGradient>
<pattern id="rib" width="3" height="6" patternUnits="userSpaceOnUse"><path stroke="#fff" stroke-opacity=".65" stroke-width=".8" d="M1 0V6M0 1H3"/></pattern>
</defs>
<g mask="url(#mist)">
<circle cx="477" cy="139" r="77" fill="#ffffec" opacity=".94"/>
<path fill="white" opacity=".7" d="M78 120h190q-16-8-44-6Q205 89 173 110q-24-9-35 5zM570 65h177q-19-6-52-5-21-19-51-4-25-3-31 4zM365 99h105q-26-8-54-4z"/>
<path fill="#b9e4dc" d="M0 205L82 173 109 175 143 154 166 157 199 135 220 141 251 128 310 165 330 159 354 165 380 155 450 177 511 160 555 181 617 152 676 179 748 144 810 176 840 159V250H0Z"/>
<path fill="#9dd8d2" d="M0 212L103 183 127 200 196 161 209 168 232 155 275 180 312 170 353 193 390 176 407 192 430 185 482 206 508 199 557 204 722 174 840 192V250H0z"/>
${times(76,i=>tower(i*11,22+r()*47,8+r()*16,'#82c4c0',i%2))}
${[[130,63,21],[164,87,20],[185,103,23],[215,75,27],[238,113,22],[242,120,14],[302,88,17],[324,121,27],[348,89,29],[394,110,15],[414,82,27],[446,62,18],[495,100,21],[507,118,22],[536,97,16],[556,126,22],[577,108,19],[796,79,28],[820,109,26]].map(([x,h,w],i)=>tower(x,h,w,i%3?'#5eaeb0':'#388f95',i%2)).join('')}
<g stroke="#277784" stroke-width="1.2"><path d="M276 59V42M292 59V42"/><path fill="url(#glass)" d="M261 246V99L266 72 271 68 274 53H294L297 68 302 72 307 99V246Z"/></g>
<path fill="url(#rib)" d="M261 246V99L266 72 271 68 274 53H294L297 68 302 72 307 99V246Z"/>
<path stroke="#e6fffa" stroke-width="2" fill="none" d="M261 112H307M261 157H307M261 198H307M274 53L270 101V246M294 53L298 101V246"/>
<path d="M372 91V57M381 99V65" stroke="#286a79" stroke-width="1.6"/>
<path fill="#297d88" d="M345 246V139L371 87 392 111V151L405 164V246Z"/><path fill="#7dc0bd" d="M345 139L371 87V170L405 205V246H345Z"/>
<path fill="none" stroke="#e9fff8" stroke-width="2.4" d="M345 139L371 87V246M371 87L392 111V151L345 200 392 246M345 139L405 205 371 243M345 139V246M405 164L392 151V246"/>
<g fill="none" stroke="#4d9d9e"><circle cx="761" cy="179" r="52" stroke-width="2"/><circle cx="761" cy="179" r="49"/>${times(24,i=>`<g transform="rotate(${i*15} 761 179)"><path d="M761 179V129" stroke-width=".55"/><rect x="758" y="124" width="6" height="4" fill="#458991" rx="1"/></g>`)}<path d="M743 246L761 178 778 246" stroke-width="4"/></g>
${times(3,i=>`<g transform="translate(${595+i*45},0)"><path d="M0 111H30Q14 166 38 246H9Q-9 169 0 111Z" fill="url(#glass)"/><path d="M0 111H30Q14 166 38 246H9Q-9 169 0 111Z" fill="url(#rib)"/><path d="M0 112Q4 185 -15 246" fill="none" stroke="#489799" stroke-width="7"/><path d="M2 114Q7 188 -9 246" fill="none" stroke="white" stroke-width="2"/></g>`)}
<path d="M574 99Q657 96 731 87Q727 103 704 108L594 115Q578 112 574 99Z" fill="#2b7681"/><path d="M574 99Q675 89 731 87L724 93 578 104Z" fill="#75b9b2"/>
${times(38,i=>tower(115+i*20,13+r()*31,10+r()*23,i%3?'#297e89':'#5facae',i%2))}
<path fill="#f3fffb" stroke="#529c9b" d="M587 247Q533 230 534 201L560 215 561 190 581 214 605 196 602 220 622 215Q617 241 587 247"/><path fill="#83bcb9" d="M561 190Q589 221 587 247Q575 240 561 190M534 201Q544 229 580 245L560 215M605 196Q605 214 587 247L581 214"/>
<path fill="#327e80" d="M0 244H840V252H0z"/><path fill="url(#water)" d="M0 249H840V320H0z"/>
${times(230,i=>`<path stroke="${i%4?'#fff':'#4aa39f'}" stroke-opacity="${r()*.7+.2}" stroke-width="${.5+r()*1.5}" d="M${Math.floor(r()*840)} ${249+Math.floor(r()*71)}h${Math.floor(6+r()*80)}"/>`)}
<g transform="translate(432 195)"><path fill="#235866" d="M-23 75L45 75 37 84H-10Z"/><path stroke="#205666" stroke-width="1.6" d="M8 77V0M31 76V22"/><path fill="#ef8052" d="M8 4Q-24 23 -18 66L8 70ZM31 24Q14 39 13 66L31 69Z"/><path d="M8 14L-5 17M8 26H-12M8 38L-16 36M8 50L-18 47M8 60L-18 57M31 38L22 37M31 48L17 46M31 59L14 56" stroke="#bf583e" stroke-width="1.3"/></g>
<g stroke="#498687" stroke-width="1.8" fill="none" stroke-linecap="round">${[[181,75],[208,63],[163,93],[524,90],[496,76],[752,45]].map(([x,y])=>`<path d="M${x} ${y}q6 0 9 5q2-6 10-7"/>`).join('')}</g></g></svg>`}
