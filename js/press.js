function frontPage(){
 const rail=`<path fill="#aa9b84" stroke="#322b22" stroke-width="3" d="M510 163L404 511Q400 529 371 542Q328 555 330 700H441L514 232Z"/>
 <path fill="#f7f0dd" d="M508 184L411 515Q407 532 379 546Q343 563 345 665L381 618Q393 602 406 547Z"/>
 <path fill="#776d61" d="M507 217L413 555Q405 598 372 643L347 674L392 698L427 601Z"/>
 <path fill="none" stroke="#201d19" stroke-width="5" d="M509 197L414 553Q404 607 372 645L344 678"/>
 <path fill="none" stroke="#fbf4e3" stroke-width="6" d="M513 215L420 564Q411 622 359 678"/>
 <path fill="#4a4135" d="M517 219L433 694H384Q415 649 425 588Z"/>
 <path fill="none" stroke="#211d19" stroke-width="19" stroke-linecap="round" d="M505 177L400 507C386 555 315 508 328 700"/>
 <path fill="none" stroke="#645b50" stroke-width="4" d="M501 178L396 509C380 553 308 511 324 700"/>
 <path fill="none" stroke="#201c18" stroke-width="2" d="M509 170L406 516Q401 534 379 541Q331 553 338 700"/>
 <path fill="#302b24" d="M341 680L376 645L401 669L387 690Z"/>`
 const marks=[
 `<path stroke="#e9a629" stroke-width="18" stroke-linecap="round" d="M-17 14L0-16"/><path stroke="#3774bb" stroke-width="18" stroke-linecap="round" d="M0-16L17 14"/><circle cx="-17" cy="14" r="9" fill="#278955"/>`,
 '<path fill="none" stroke="#196ace" stroke-width="7" d="M0 0C-14-23-21-13-24 0S-17 25 0 0 22-10 24 0 19 24 0 0Z"/>',
 '<rect x="-25" y="-17" width="50" height="34" rx="9" fill="#cd301f"/><path d="M-6-10L10 0-6 10Z" fill="white"/>',
 '<rect x="7" y="-23" width="14" height="46" rx="7" fill="#efa11e"/><rect x="-9" y="-9" width="13" height="32" rx="7" fill="#dd6b0a"/><circle cx="-18" cy="16" r="7" fill="#dd6b0a"/>',
 '<path fill="#faf6eb" d="M7 31V6H16L18-5H7V-11Q7-17 14-17H19V-27Q-6-32-6-12V-5H-15V6H-6V31Z"/>',
 '<g transform="translate(-24 -24)"><path fill="#3875bd" d="M46 24q0-2-.5-4H24v9h12q-1 4-5 7l7 6q8-6 8-18"/><path fill="#279054" d="M24 47q8 0 14-5l-7-6q-3 2-7 2-10 0-13-10l-8 6q6 13 21 13"/><path fill="#efb22d" d="M11 28q-1-4 0-8l-8-6q-5 10 0 20Z"/><path fill="#d74933" d="M11 20q4-10 13-10 6 0 10 4l6-7Q33 1 24 1 9 1 3 14Z"/></g>',
 '<g fill="none" stroke="#fff9ed" stroke-width="4.3"><rect x="-21" y="-21" width="42" height="42" rx="12"/><circle r="10"/></g><circle cx="12" cy="-12" r="3" fill="#fff9ed"/>'
 ]
 return `<section id="hero" class="hero"><h1 class="sr">Let’s boost your brand</h1>
 <svg class="escalator" viewBox="0 0 1100 680" aria-hidden="true">
 <g class="caption"><text x="550" y="78" text-anchor="middle">${Array.from('Let’s Boost Your',(letter,i)=>`<tspan style="--reveal-delay:${60+i*22}ms">${letter===' '?'&#160;':letter}</tspan>`).join('')}</text></g>
 <circle class="printDot" cx="362" cy="651" r="121" fill="#c66b3c"/><circle class="printDot" cx="738" cy="651" r="121" fill="#a89979"/>
 <g class="brandType" aria-label="BRAND"><path style="--reveal-delay:180ms" d="M188.0 355.0V219.0H249.79Q273.75 219.0 285.15 229.01Q296.55 239.01 296.55 254.55Q296.55 264.85 291.67 272.91Q286.8 280.98 277.55 285.64Q268.3 290.3 254.75 290.3L258.05 279.81Q271.6 279.81 281.43 284.28Q291.26 288.75 296.63 297.2Q302.0 305.65 302.0 317.5Q302.0 335.18 289.53 345.09Q277.05 355.0 253.1 355.0ZM226.33 322.94H249.79Q256.23 322.94 259.46 320.22Q262.68 317.5 262.68 312.26Q262.68 307.01 259.46 304.29Q256.23 301.57 249.79 301.57H223.69V271.26H244.5Q251.11 271.26 254.17 268.64Q257.23 266.02 257.23 261.16Q257.23 256.11 254.17 253.58Q251.11 251.06 244.5 251.06H226.33Z"/><path style="--reveal-delay:280ms" d="M315.0 355.0V219.0H370.56Q397.91 219.0 412.18 232.79Q426.45 246.59 426.45 270.29Q426.45 286.03 419.83 297.39Q413.2 308.76 401.05 314.78Q388.9 320.81 372.25 320.81H337.26L355.1 301.96V355.0ZM386.19 355.0 356.96 305.46H399.44L429.0 355.0ZM355.1 307.01 337.26 286.22H369.71Q378.03 286.22 382.02 281.95Q386.02 277.67 386.02 270.29Q386.02 262.91 382.02 258.63Q378.03 254.36 369.71 254.36H337.26L355.1 233.57Z"/><path style="--reveal-delay:480ms" d="M671.0 355.0V219.0H703.05L761.87 301.77H747.0V219.0H785.0V355.0H752.95L694.13 272.23H709.0V355.0Z"/><path style="--reveal-delay:580ms" d="M798.0 355.0V219.0H851.15Q869.17 219.0 882.88 227.26Q896.59 235.51 904.3 250.67Q912.0 265.82 912.0 287.0Q912.0 307.98 904.3 323.23Q896.59 338.49 882.88 346.74Q869.17 355.0 851.15 355.0ZM834.36 319.25H849.61Q857.31 319.25 863.09 315.56Q868.86 311.87 872.1 304.58Q875.34 297.3 875.34 287.0Q875.34 276.51 872.1 269.32Q868.86 262.13 863.09 258.44Q857.31 254.75 849.61 254.75H834.36Z"/></g>
 <path fill="#29241f" d="M512 229H588L693 694H407Z"/>
 ${rail}<g transform="translate(1100 0) scale(-1 1)">${rail}</g>
 <defs><clipPath id="belt"><path d="M513 229H587L665 684H435Z"/></clipPath></defs>
 <g clip-path="url(#belt)">${Array.from({length:37},()=>'<g class="tread"><path fill="#161513" d="M-106-10H106V12H-106Z"/><path fill="#575046" d="M-106-9H106V-5H-106Z"/><path stroke="#a99b84" stroke-width="1" d="M-106-8H106"/><path fill="#302b25" d="M-103-4H103V4H-103Z"/></g>').join('')}</g>
 ${marks.map((m,i)=>`<g class="rider"><g><rect x="-32" y="-29" width="64" height="65" rx="15" fill="#050401"/><rect x="-31" y="-31" width="62" height="63" rx="14" fill="${i===4?'#225cb4':i===6?'#af3753':'#fcf8ed'}" stroke="#3d3127" stroke-width="1.3"/>${m}</g></g>`).join('')}
 <g class="heroA" style="--reveal-delay:380ms"><path class="outlineA" d="M445 419L550 120 655 419M482 311H618" stroke-linejoin="round" stroke-width="33" stroke="#382318" fill="none"/><path class="letterA" d="M445 419L550 120 655 419M482 311H618" stroke-linejoin="round" stroke-width="26" fill="none"/>
 <path fill="#3c291f" d="M536 213L548 178Q550 172 552 178L564 213Z"/></g>
 </svg>
 ${postage('ads','Google Ads')}${seal('search','PAID SEARCH')}<div class="lead"><p>Independent marketing<br>for Google & Meta.</p>${btn('Start a project')}</div>
 <div class="dispatch" aria-hidden="true">
 <svg viewBox="0 0 170 142" fill="none" stroke="#483122" stroke-width="2" stroke-linejoin="round">
 <path fill="#8d704f" d="M12 32L128 21 146 117 28 131Z"/>
 <path fill="#e1ceb0" d="M13 25L130 16 145 112 26 126Z"/>
 <path d="M25 121L142 108M24 117L141 104"/>
 <path fill="#fff1d2" d="M13 21H140V112H23Q13 112 13 102Z"/>
 <path d="M22 30H131M22 34H131M23 90H84M23 95H84M23 100H65M93 43H130M93 49H130M93 55H123M93 61H130M93 67H128M93 73H111M93 79H130M93 85H120" stroke-width="1.6"/>
 <path d="M23 42H84V83H23Z" fill="#ecddc2"/>
 <g transform="translate(34 43) scale(.61)" stroke="none">${inkMarks.search}</g>
 <path d="M117 111L140 90H117Z" fill="#cfa876"/>
 <g class="readerLens">
 <path d="M83 85L126 127" stroke-width="14" stroke-linecap="round"/>
 <path d="M88 90L126 127" stroke="#bb6c3e" stroke-width="8" stroke-linecap="round"/>
 <circle cx="61" cy="63" r="32" fill="#f3e5bf"/>
 <circle cx="61" cy="63" r="28" fill="#fffae8"/>
 <g transform="translate(39 41) scale(.69)" stroke="none">${inkMarks.search}</g>
 <path d="M36 58Q38 48 46 43" stroke="#bca87c" stroke-width="2"/>
 </g>
 </svg></div>
 <button class="pause" aria-label="Pause animation" aria-pressed="false"></button></section>`
}
function runPress(){
 const riders=all('.rider'),stairs=all('.tread'),pause=$('.pause'),stage=$('.escalator')
 let paused=reduced.matches,visible=false,last=0,frame=0,time=.45
 function paint(){
  for(const [items,speed,offset] of [[stairs,2.4,0],[riders,.45,.36]]){
   items.forEach((g,i)=>{
    const t=((i+offset+time*speed)%items.length)/items.length
    const scale=Math.exp(-1.07*t),y=227+495*(scale-.343)/.657
    if(items===riders){
     g.setAttribute('transform',`translate(550 ${y}) scale(${scale*1.52})`)
     g.setAttribute('opacity',Math.min(1,(1-t)*15,t*50))
    }else g.setAttribute('transform',`translate(550 ${y}) scale(${scale*1.14})`)
   })
  }
 }
 function tick(now){
  if(last)time+=Math.min(60,now-last)/1000
  last=now;paint()
  frame=requestAnimationFrame(tick)
 }
 function update(){
  cancelAnimationFrame(frame);last=0
  pause.setAttribute('aria-pressed',paused)
  pause.setAttribute('aria-label',paused?'Play animation':'Pause animation')
  if(!paused&&visible&&!document.hidden&&!menu.open)frame=requestAnimationFrame(tick)
 }
 pause.onclick=()=>{paused=!paused;update()}
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(stage)
 document.addEventListener('visibilitychange',update)
 new MutationObserver(update).observe(menu,{attributes:true,attributeFilter:['open']})
 paint();update()
}
