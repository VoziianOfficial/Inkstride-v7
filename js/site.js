const c=window.siteConfig, page=document.body.dataset.page, home=page==='index'
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const siteUrl=url=>url.startsWith('#')?(home?url:c.home+url):(home&&url.startsWith(c.home+'#')?url.slice(c.home.length):url)
const href=url=>esc(siteUrl(url))
const navEntries=Object.entries(c.links),legalEntries=Object.entries(c.legal)
const contactLink=navEntries.find(([,url])=>url.split('#')[1]==='contact')?.[1]||navEntries.at(-1)?.[1]||c.home+'#contact'
const [privacyLabel,privacyUrl]=legalEntries[0], [cookieLabel,cookieUrl]=legalEntries[2]
const contactEmail=c.email.trim()
function contactUrl(params={}){
 const url=new URL(siteUrl(contactLink),document.baseURI)
 Object.entries(params).forEach(([key,value])=>url.searchParams.set(key,value))
 return url.href
}
const links=obj=>Object.entries(obj).map(([k,v])=>`<a href="${href(v)}">${esc(k)}</a>`).join('')
const logo=`<a class="brand" href="${esc(c.home)}"><img width="40" height="40" src="${esc(c.logo)}" alt="">${esc(c.name)}</a>`
const email=`<a class="email" href="mailto:${esc(contactEmail)}">${esc(contactEmail)}</a>`
const arrow='<svg class="arrow" viewBox="0 0 30 24" aria-hidden="true"><path d="M2 12H27M16 3Q19 10 28 12Q19 14 16 21"/></svg>'
const btn=(label,url=contactLink,extra='')=>`<a class="btn" href="${href(url)}" ${extra}>${label}${arrow}</a>`
const burst='<i class="burst"></i>'
const ads='<svg class="ads" viewBox="0 0 100 90" aria-hidden="true"><path d="M18 72L50 17" stroke="#fbbc04" stroke-width="31" stroke-linecap="round"/><path d="M50 17L82 72" stroke="#4285f4" stroke-width="31" stroke-linecap="round"/><circle cx="18" cy="72" r="15.5" fill="#34a853"/></svg>'
const meta='<svg class="meta" viewBox="0 0 112 78" aria-hidden="true"><path d="M56 39C33 2 22 3 12 38S28 86 55 39 96 10 101 40 85 84 56 39Z" fill="none" stroke="#126bff" stroke-width="13"/></svg>'
const dots='<i class="dots"><b></b><b></b><b></b><b></b></i>'
const platformArt=[
'<svg class="product" viewBox="0 0 80 80" aria-hidden="true"><path fill="#4285f4" d="M37 3H8Q3 3 3 9V37L40 74Q44 78 49 73L74 48Q78 44 74 40Z"/><path fill="#34a853" d="M3 9Q3 3 8 3H37L53 19 23 57 3 37Z"/><path fill="#fbbc04" d="M3 37V9L28 34 15 49Z"/><path fill="#ea4335" d="M37 3L74 40Q78 44 74 48L65 57 28 20Z"/><circle cx="18" cy="18" r="7" fill="white"/></svg>',
'<svg class="product" viewBox="0 0 80 80" aria-hidden="true"><rect x="5" y="5" width="70" height="70" rx="20" fill="#ec206d"/><path stroke="white" stroke-width="5" d="M6 28H74M19 5L33 27M44 5L58 27"/><path d="M33 39Q30 37 30 42V61Q30 66 34 64L54 53Q57 51 54 49Z" fill="white"/></svg>',
'<svg class="product bars" viewBox="0 0 80 80" aria-hidden="true"><rect x="54" y="3" width="22" height="74" rx="11" fill="#f9ab00"/><rect x="29" y="28" width="22" height="49" rx="11" fill="#e37400"/><circle cx="15" cy="66" r="11" fill="#e37400"/></svg>'
]
const menuArt=`<div class="menuPins" aria-hidden="true">${['menu0','menu1','menu-ads','menu-youtube','menu-analytics','menu-gmail'].map(name=>`<img src="images/${name}.webp" decoding="async" width="390" height="390" alt="">`).join('')}</div>`
const services=Object.keys(c.services)
const serviceInfo=[
['Meet people already searching for what you sell.','Search & Shopping','We map buying phrases to the right pages, write ads around specific offers and check that each sale or enquiry is counted once.', ['Query research|We separate product names from discovery searches and exclude unrelated phrases before launch.','Campaign build|We group ads by buying intent, set a daily budget and check product feeds for Shopping.','Spend review|Each week we compare search terms with sales and shift spend toward profitable categories.'],['Do I need a product feed?','Only for Shopping. A service business can start with Search ads and a focused landing page.']],
['Put your offer in the right feed with creative built for it.','Stories & Reels','We turn one product story into distinct ads for Instagram and Facebook. Each test changes a specific element so you can see what drove the result.', ['Creative direction|We select three customer objections and develop a visual hook for each.','Placement edits|We cut vertical video for Reels, build feed carousels and check safe areas in Stories.','Creative testing|We compare hooks against a control, then test the offer with the strongest opening.'],['Can you work with our footage?','Yes. Share the original clips and usage rights. We will identify any gaps before planning new production.']],
['Find out which clicks turn into paying customers.','GA4 & reporting','We connect Google Analytics, Tag Manager and your ad accounts to trace the path from an ad click to a qualified enquiry or order.', ['Event audit|We trace a sample order across the website and flag missing events or duplicate purchases.','Tracking plan|We define event names, parameters and consent conditions for each customer action.','Decision dashboard|We reconcile revenue against your store, document discrepancies and build a weekly channel report.'],['Will we own the dashboard?','Yes. We build it in your workspace and leave you with an event dictionary and a recorded walkthrough.']]
]
const workAlt=['Magnifier over a yellow sheet','Woman speaking into a blue megaphone','Man climbing colourful steps','Planning a campaign with sticky notes','Filming a product for social media','Traffic source chart under a brass magnifying glass']
const photo=(name,alt='',fast=false)=>`<div class="photo"><img src="images/${name}.webp" alt="${esc(alt)}" decoding="async" ${fast?'loading="eager" fetchpriority="high"':'loading="lazy"'}></div>`
const ticker=ribbon()
const controls=`<div class="controls"><button aria-label="Previous slide">${arrow}</button><button aria-label="Next slide">${arrow}</button></div>`
const faq=items=>`<section id="faq" class="faq split"><div class="faqIntro"><h2>Good to know</h2><div class="faqArt" aria-hidden="true"><img class="faqDevices" src="images/devices.webp" width="180" height="180" alt="" loading="lazy" decoding="async"><span class="faqNotes">${printIcon('docs')}${printIcon('lens')}</span></div></div><div>${items.map(([q,a],j)=>`<details><summary>${printIcon(['lens','drive','mail','docs'][j])}<span>${q}</span><i></i></summary><p>${a}</p></details>`).join('')}</div></section>`
const common=[['How much should we spend on ads?','Start with your target cost per sale and the number of sales you need. We use both to propose a test budget before you commit. Media spend is paid directly to the platforms and is separate from our agency fees. A test budget does not guarantee sales, leads or a particular return.'],['Who owns our ad accounts?','You keep ownership and billing access. We request only the permissions needed to run your campaigns. Use platform invitations rather than sharing passwords. Platform terms and any required privacy disclosures and consent still apply.'],['What happens after we get in touch?','We review your goals, ask for any missing details and send a scope with deliverables, timing and fees. Nothing launches without your approval. An enquiry or plan selection creates no paid commitment. Payment, renewal, cancellation and any refund terms must be agreed before paid work starts.']]
const team=[['Mina Park','Creative director'],['Theo Bell','Google Ads lead'],['Ada Ellis','Meta strategist'],['Noah West','Analytics lead']]
const reviews=[['We thought we needed more traffic. The search report showed that half our clicks were for repairs, a service we don’t offer. That changed our whole brief.','Lena Ford','Furniture retail'],['Our best ad was a ten-second clip of the bag fitting under an airplane seat. The team found that idea in our customer emails.','Jon Reid','Travel goods'],['For the first time, our Monday meeting starts with orders and margins. We can finally explain why we moved budget from one channel to another.','Maya Chan','Homeware']]
const plans=c.pricing.main
const labels=c.form.labels
const contact=`<section id="contact"><div class="letter"><h2>${esc(c.contactTitle)}</h2><p>${esc(c.contactText)}</p><div class="post">${printIcon("mail")}${email}</div></div>
<form action="${esc(c.form.endpoint)}" method="post" novalidate><h3 class="full">${esc(labels.title)}${printIcon("docs")}</h3>
<label>${esc(labels.name)}<input name="name" autocomplete="name" placeholder="${esc(c.form.placeholders.name)}" required maxlength="100"></label>
<label>${esc(labels.email)}<input type="email" name="email" autocomplete="email" placeholder="${esc(c.form.placeholders.email)}" maxlength="254" required></label>
<label class="choice full">${esc(labels.topic)}<select required name="topic"><option value="">${esc(labels.select)}</option>${c.form.topics.map(t=>`<option value="${esc(t.trim())}">${esc(t.trim())}</option>`).join('')}</select></label>
<label class="full">${esc(labels.message)}<textarea name="message" rows="2" placeholder="${esc(c.form.placeholders.message)}" required maxlength="3000"></textarea></label>
<input hidden tabindex="-1" name="website" autocomplete="off">
<div class="full submit"><label><input type="checkbox" name="privacy" value="yes" required><span>${esc(labels.privacy)} <a href="${esc(privacyUrl)}" target="_blank" rel="noopener">${esc(privacyLabel)}</a>. My details will be used to handle this enquiry; this is not a marketing signup.</span></label>
<button class="btn">${esc(c.form.button)}${arrow}</button></div><output class="full" aria-live="polite"></output></form></section>`
function mainPage(){return `
${frontPage()}
${ticker}
<section id="about"><figure>${photo('press0','Google Ads enamel emblem on folded newspapers')}<figcaption>Google Ads</figcaption></figure>
<div><h2>People behind<br>the campaigns</h2><p>We’re ${esc(c.name)}, an independent marketing agency. Our media buyers, designers and analysts work at one table, from the <mark>first search query</mark> to the final checkout. Our own scripts, analytics dashboards and API integrations, including the Google Ads API, automate the collection and analysis of campaign statistics. These tools help our media buyers consolidate client reports, optimise bids, and import and synchronise conversion data from CRM systems within the agreed campaign scope. Google and Meta references identify the platforms we work with and do not imply endorsement or an official partner status.</p>${dots}</div>
<figure>${photo('press1','Google logo on a letterpress')}<figcaption>Google Search</figcaption></figure></section>
<section id="services"><h2>Our <em>ad</em> services</h2><div class="serviceGrid"><p><span>Choose the channel that fits your next move. We can also bring all three together in one plan.</span>${seal("lens","MEDIA STUDIO")}</p>
${services.map((k,i)=>`<a class="service" href="${esc(c.services[k])}"><div class="artwork">${photo('work'+i,workAlt[i])}${platformArt[i]}</div><h3><span>${esc(k)}</span>${arrow}</h3><p>${serviceInfo[i][0]}</p></a>`).join('')}</div></section>
${wheel()}<section id="compare" class="compare split"><div><h2>Before <em>&</em><br>after</h2><p>Same local bakery. Same Google Ads budget. See how a specific search ad can match a shopper’s intent.</p><small>${printIcon("search")} Illustrative ad copy, not a client case or evidence of improved performance.</small></div>
<div class="demo"><div class="search"><svg viewBox="0 0 48 48" width="24" height="24" aria-hidden="true"><path fill="#4285f4" d="M46 24q0-2-.5-4H24v9h12q-1 4-5 7l7 6q8-6 8-18"/><path fill="#34a853" d="M24 47q8 0 14-5l-7-6q-3 2-7 2-10 0-13-10l-8 6q6 13 21 13"/><path fill="#fbbc04" d="M11 28q-1-4 0-8l-8-6q-5 10 0 20Z"/><path fill="#ea4335" d="M11 20q4-10 13-10 6 0 10 4l6-7Q33 1 24 1 9 1 3 14Z"/></svg><span>birthday cakes near me</span></div><div class="adcopy"></div><div class="toggle"><button>Before</button><button>After</button></div></div></section>
${report()}${launch()}<section id="team" class="slider"><div class="row"><h2>Meet the team${burst}</h2>${controls}</div><div class="track">${team.map(([n,r],i)=>`<article><i class="fold"></i><span class="byline">${printIcon(["video","ads","lens","analytics"][i])}</span>${photo('team'+i,n)}<h3>${n}</h3>${r}</article>`).join('')}</div></section>
${readers()}<section id="reviews" class="slider center">${postage("mail","Letters")}<h2>Client notes</h2><div class="track">${reviews.map(([q,n,r])=>`<article><blockquote>“${q}”</blockquote><h3>${n}</h3>${r}</article>`).join('')}</div>${controls}${seal("search","CLIENT NOTES")}</section>
${hook()}${pricing()}
${faq(common)}${contact}`}
function servicePage(i){
 const [lead,title,body,items,question]=serviceInfo[i]
 const key=['ads','meta','analytics'][i]
 const subjects=['Shopping parcels and a Google emblem','Film projector with a YouTube badge','Analytics bars carved in wood','Search listings under a magnifier','Shooting a short film in the studio','A Google Analytics printout with a pencil and coffee']
 const stamps=['Search desk','Social desk','Data desk']
 const snippets=[['Search terms','Product feeds','Bid review'],['Storyboards','Vertical edits','Hook tests'],['Event design','Tag checks','Reporting']]
 return `<section class="cover"><div><h1>${esc(services[i])}</h1><p>${lead}</p>${btn('Request a plan',contactUrl({topic:i}))}</div><div class="coverPhoto">${photo('story'+i,subjects[i],true)}${seal(key,stamps[i].toUpperCase())}</div></section>${ticker}
 <section id="story" class="spread"><div class="prints">${photo('story'+(i+3),subjects[i+3])}${photo('work'+(i+3),workAlt[i+3])}${postage(['search','video','docs'][i],stamps[i])}</div><div><h2>${title}</h2><p>${body} The agreed scope, account permissions and any required data protection and consent arrangements must be confirmed before implementation. Results depend on your business, budget, data and platform decisions.</p><div class="topics">${snippets[i].map((t,j)=>`<span>${printIcon([['lens','shop','ads'],['docs','video','meta'],['drive','search','analytics']][i][j])}${t}</span>`).join('')}</div></div></section>
 <section id="work" class="deliver"><h2>What we <em>do</em></h2><div class="plans">${items.map((line,j)=>{const [k,v]=line.split('|');return `<article><img decoding="async" src="images/tint${3*i+j}.webp" alt="" loading="lazy"><h3>${k}</h3><p>${v}</p></article>`}).join('')}</div></section>
 ${report(i)}${pricing(i)}${faq([question,...common])}${bridge()}<section id="more" class="next"><h2>More <em>services</em></h2><div>${services.map((k,j)=>j===i?'':`<a href="${esc(c.services[k])}">${printIcon(['ads','meta','analytics'][j])}<div><h3>${esc(k)}</h3><p>${serviceInfo[j][0]}</p></div>${arrow}</a>`).join('')}</div></section>`
}
const legalTitle=Object.keys(c.legal)[['privacy','terms','cookies'].indexOf(page)]
const idx=['google-ads','meta-ads','analytics'].indexOf(page)
document.title=(home?'':(legalTitle||services[idx])+' | ')+c.title
$('link[rel=icon]').href=c.logo
const navLinks=c.links
document.body.id='top'
document.body.innerHTML=`
<header>${logo}<nav>${links(Object.fromEntries(Object.entries(navLinks).slice(0,-1)))}</nav>${btn('Let’s talk')}<button class="burger" aria-controls="menu" aria-expanded="false" aria-label="Menu"><i></i><i></i></button></header>
<dialog id="menu" aria-label="Site menu"><div class="row">${logo}<button aria-label="Close menu" class="close"></button></div><div class="menuBody"><nav aria-label="Main">${Object.entries(navLinks).map(([name,url],i)=>`<a href="${href(url)}" style="--delay:${i*35}ms">${esc(name)}</a>`).join('')}</nav>${menuArt}</div><div class="menuEnd"><nav aria-label="Services">${links(c.services)}</nav>${email}</div></dialog>
<main>${home?mainPage():legalTitle?policy():servicePage(idx)}</main>
<footer><div>${logo}<p>${esc(c.footer)}</p>${email}<p>${esc(c.address)}</p></div><nav><h3>Studio</h3>${links(navLinks)}</nav><nav><h3>Services</h3>${links(c.services)}</nav><nav><h3>Legal</h3>${links(c.legal)}</nav><a href="#top" class="backTop" aria-label="Back to top">${seal('ads','BACK TO TOP')}</a>
<small>© ${new Date().getFullYear()} ${esc(c.company)}. ${esc(c.disclaimer)} <a href="https://support.google.com/adspolicy/answer/9457109">Google’s guide to working with third parties</a>.<br>Icon by <a href="https://www.flaticon.com/free-icon/responsive_1055687">Freepik</a> on Flaticon.</small></footer>
<aside hidden><a href="${esc(cookieUrl)}">${esc(cookieLabel)}</a><button>Got it</button></aside>${pageLoader()}`
if(legalTitle)followChapter()
const menu=$('#menu'),burger=$('.burger')
burger.onclick=()=>{menu.showModal();menu.scrollTop=0;burger.setAttribute('aria-expanded','true')}
matchMedia('(min-width:1101px) and (hover:hover) and (pointer:fine)').addEventListener('change',e=>{if(e.matches&&menu.open)menu.close()})
menu.onclose=()=>burger.setAttribute('aria-expanded','false')
menu.onclick=e=>{if(e.target.closest('button,a')) menu.close()}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
all('.faq details').forEach(details=>{
 const summary=details.querySelector('summary')
 let expanded=details.open,animation=null
 summary.setAttribute('aria-expanded',expanded)
 function settle(){
  animation?.cancel();animation=null
  details.open=expanded
  details.style.height='';details.style.overflow=''
 }
 summary.addEventListener('click',event=>{
  event.preventDefault()
  expanded=!expanded
  summary.setAttribute('aria-expanded',expanded)
  const start=details.getBoundingClientRect().height
  animation?.cancel();animation=null
  if(reduced.matches){settle();return}
  details.style.height='auto';details.open=expanded
  const end=details.getBoundingClientRect().height
  details.open=true
  details.style.height=start+'px';details.style.overflow='hidden'
  const next=details.animate([{height:start+'px'},{height:end+'px'}],{duration:340,easing:'cubic-bezier(.22,.65,.25,1)',fill:'both'})
  animation=next
  next.onfinish=()=>{if(animation===next)settle()}
 })
 details.addEventListener('toggle',()=>{
  if(animation)return
  expanded=details.open
  summary.setAttribute('aria-expanded',expanded)
 })
 reduced.addEventListener('change',()=>{if(reduced.matches&&animation)settle()})
})
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(!a||a.protocol==='mailto:'||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download')||a.origin!==location.origin||a.pathname===location.pathname||reduced.matches)return
 e.preventDefault()
 const curtain=$('.loader')
 if(curtain.classList.contains('go'))return
 curtain.classList.add('go')
 const reveal=curtain.animate([{opacity:0},{opacity:1,offset:.35},{opacity:1}],{duration:420,easing:'ease-out',fill:'forwards'})
 reveal.finished.then(()=>location.assign(a.href),()=>{})
})
window.addEventListener('pageshow',()=>{const curtain=$('.loader');curtain.classList.remove('go');curtain.getAnimations({subtree:true}).forEach(a=>a.cancel())})
const notice=$('aside')
try{notice.hidden=!!localStorage.getItem(c.noticeKey)}catch{notice.hidden=false}
$('aside button').onclick=()=>{notice.hidden=true;try{localStorage.setItem(c.noticeKey,'accepted')}catch{}}
if($('#reset'))$('#reset').onclick=()=>{try{localStorage.removeItem(c.noticeKey)}catch{}notice.hidden=false}
if(home||idx>=0)chapters()
if(home){
 runPress()
 const demo=[['Fresh Baked Goods','Visit our bakery for cakes, bread and more. We have something for everyone.','Home page'],['Birthday Cakes in Brooklyn','Choose your flavor and pickup time. Order by noon for next-day pickup in Park Slope.','Birthday cake menu']]
 function compare(i){
  if(all(".toggle button")[i].getAttribute("aria-pressed")==="true")return
  $(".demo").dataset.state=i?"after":"before"
  all('.toggle button').forEach((el,j)=>el.setAttribute('aria-pressed',j===i))
  $('.adcopy').innerHTML=`<article><div class="proofMark" aria-hidden="true">${printIcon(i?"maps":"lens")}</div><small>Sponsored · Maple Bakery</small><h3>${demo[i][0]}</h3><p>${demo[i][1]}</p><strong>${printIcon(i?"shop":"docs")}${demo[i][2]}</strong></article>`
 }
 all('.toggle button').forEach((el,i)=>{
  el.onclick=el.onfocus=()=>compare(i)
  el.onpointerenter=e=>{if(e.pointerType==='mouse')compare(i)}
 })
 compare(0)
 all('.slider').forEach(slider=>{
  const track=slider.querySelector('.track'),buttons=slider.querySelectorAll('button')
  const viewport=document.createElement('div');viewport.style.overflow='hidden';track.before(viewport);viewport.append(track)
  const delay=slider.id==='reviews'?7000:4000
  let busy=false,visible=false,hovered=false,dragging=false,timer=0,x,y
  function schedule(){
   clearTimeout(timer)
   if(visible&&!busy&&!hovered&&!dragging&&!slider.contains(document.activeElement)&&!document.hidden&&!menu.open&&!reduced.matches){
    timer=setTimeout(()=>move(true),delay)
   }
  }
  function move(next){
   if(busy)return
   clearTimeout(timer)
   busy=true
   const step=track.children[1].offsetLeft-track.children[0].offsetLeft
   if(!next)track.prepend(track.lastElementChild)
   const shift='translateX(-'+step+'px)'
   const animation=track.animate([{transform:next?'none':shift,opacity:1},{opacity:.64,offset:.46},{transform:next?shift:'none',opacity:1}],{duration:reduced.matches?0:490,easing:'cubic-bezier(.2,.7,.25,1)'})
   animation.onfinish=()=>{if(next)track.append(track.firstElementChild);busy=false;schedule()}
  }
  buttons.forEach((b,i)=>b.onclick=()=>move(i))
  track.onpointerdown=e=>{
   if(e.button!==0||busy)return
   x=e.clientX;y=e.clientY;dragging=true;schedule();track.setPointerCapture(e.pointerId)
  }
  track.onpointerup=e=>{
   if(!dragging)return
   dragging=false
   if(Math.abs(e.clientX-x)>Math.max(32,Math.abs(e.clientY-y)))move(e.clientX<x)
   else schedule()
  }
  track.onlostpointercapture=track.onpointercancel=()=>{dragging=false;schedule()}
  track.ondragstart=()=>false
  slider.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovered=true;schedule()}})
  slider.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){hovered=false;schedule()}})
  slider.addEventListener('focusin',schedule)
  slider.addEventListener('focusout',()=>queueMicrotask(schedule))
  new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting&&entry.intersectionRatio>=.25;schedule()
  },{threshold:.25}).observe(slider)
  document.addEventListener('visibilitychange',schedule)
  reduced.addEventListener('change',schedule)
  new MutationObserver(schedule).observe(menu,{attributes:true,attributeFilter:['open']})
 })
 const form=$('form'),out=$('output'),send=$('form button')
 form.oninput=e=>{e.target.removeAttribute('aria-invalid');if(!send.disabled)out.textContent=''}
 const params=new URLSearchParams(location.search)
 const topic=params.get('topic'),choice=params.get('plan')
 if(/^[012]$/.test(topic)&&/^\d+$/.test(choice)&&servicePlans[topic][choice]){
  form.elements.message.value='Plan: '+servicePlans[topic][choice][0]+'\n'
 }
 if(/^[012]$/.test(topic)&&c.form.topics[topic])form.elements.topic.value=c.form.topics[topic].trim()
 all('[data-plan]').forEach(a=>a.onclick=()=>{
  const message=form.elements.message
  message.value='Plan: '+a.dataset.plan+'\n'+message.value.replace(/^Plan: .*\n/,'')
  form.elements.topic.value=(c.form.topics[3]||c.form.topics[0]).trim()
 })
 form.onsubmit=async e=>{
  e.preventDefault()
  if(send.disabled)return
  const fields=['name','email','topic','message','privacy']
  for(const key of fields){
   const el=form.elements[key]
   if(key==='name'||key==='email'||key==='message')el.value=el.value.trim()
   if(!el.validity.valid||!el.value.trim()||(key==='email'&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value))){
    el.setAttribute('aria-invalid','true')
    el.focus({preventScroll:true});el.scrollIntoView({block:"center",behavior:reduced.matches?"instant":"smooth"})
    out.textContent=c.form.validation[key]
    return
   }
  }
  const data=new FormData(form),controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),30000)
  send.disabled=true;form.setAttribute('aria-busy','true');out.textContent=c.form.sending
  try{
   const res=await fetch(form.action,{method:'POST',body:data,signal:controller.signal,credentials:'same-origin',cache:'no-store'})
   if(res.status===429){
    const seconds=Math.max(1,Number(res.headers.get('Retry-After'))||30)
    out.textContent=c.form.rateLimit.replace('{seconds}',seconds);return
   }
   if(!res.ok||(await res.json()).ok!==true)throw Error()
   form.reset();out.textContent=c.form.success;out.scrollIntoView({block:"nearest"})
  }catch{out.textContent=c.form.error+' '+contactEmail}
  finally{clearTimeout(timeout);send.disabled=false;form.removeAttribute('aria-busy')}
 }
}
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
 if(entry.isIntersecting){entry.target.classList.add('in');observer.unobserve(entry.target)}
}),{rootMargin:'0px 0px 30px'})
all('section').forEach(s=>observer.observe(s))
const photos=new Set()
const visiblePhotos=new IntersectionObserver(entries=>{
 for(const item of entries){
  if(item.isIntersecting)photos.add(item.target)
  else photos.delete(item.target)
 }
 parallax()
},{rootMargin:'80px'})
all('.photo img').forEach(img=>visiblePhotos.observe(img))
let pending=false
function parallax(){
 if(pending||reduced.matches)return
 pending=true
 requestAnimationFrame(()=>{
  const updates=[]
  photos.forEach(img=>{
   const rect=img.parentElement.getBoundingClientRect()
   updates.push([img,((rect.top+rect.height/2-innerHeight/2)/(innerHeight+rect.height)*7).toFixed(2)+'%'])
  })
  for(const [img,value] of updates)img.style.setProperty('--y',value)
  pending=false
 })
}
addEventListener('scroll',parallax,{passive:true})
parallax()
if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})
function setType(){
 const words=document.createTreeWalker($('main'),NodeFilter.SHOW_TEXT)
 const nodes=[]
 while(words.nextNode()){
  const node=words.currentNode
  if(node.parentElement.matches('p,li,blockquote,figcaption,mark')&&!node.parentElement.closest('svg,.sr,.postage,.seal,search,.serviceGrid')&&node.data.trim())nodes.push(node)
 }
 for(const node of nodes){
  const frag=document.createDocumentFragment()
  for(const part of node.data.split(/(\s+)/)){
   if(!part.trim()){frag.append(part);continue}
   const word=document.createElement('span')
   word.className='inkWord';word.textContent=part;frag.append(word)
  }
  node.replaceWith(frag)
 }
 if(reduced.matches||!CSS.highlights)return
 const blank=new Highlight(),heads=new WeakMap(),playing=new Set()
 let frame=0
 function paint(now){
  frame=0
  for(const h of playing){
   const info=heads.get(h)
   const n=Math.max(1,Math.floor((now-info.start)/info.step)+1)
   if(n>=info.positions.length||!h.isConnected||reduced.matches){finish(h);continue}
   if(n!==info.previous)info.range.setStart(...info.positions[n])
   info.previous=n
  }
  if(playing.size)frame=requestAnimationFrame(paint)
 }
 CSS.highlights.set('waiting-ink',blank)
 function finish(h){
  const info=heads.get(h)
  if(!info)return
  playing.delete(h)
  blank.delete(info.range)
  heads.delete(h)
  observer.unobserve(h)
 }
 const observer=new IntersectionObserver(events=>{
  for(const {target:h,isIntersecting} of events){
   const info=heads.get(h)
   if(!info)continue
   if(!isIntersecting){if(playing.has(h))finish(h);continue}
   const body=h.matches('p,li,blockquote,figcaption,.inside>span')
   info.start=performance.now()
   info.step=body?Math.min(15,760/info.positions.length):Math.min(32,560/info.positions.length)
   playing.add(h)
   if(!frame)frame=requestAnimationFrame(paint)
  }
 },{rootMargin:'0px 0px -2% 0px'})
 function prepare(h){
  if(h.matches('.faq p'))return
  const walker=document.createTreeWalker(h,NodeFilter.SHOW_TEXT),positions=[]
  while(walker.nextNode()){
   const node=walker.currentNode
   if(node.parentElement.closest('svg,.seal,.postage'))continue
   for(let j=0;j<node.length;j++)if(node.data[j].trim())positions.push([node,j])
  }
  if(!positions.length)return
  const range=new Range(),last=positions.at(-1)
  range.setStart(...positions[0]);range.setEnd(last[0],last[1]+1)
  blank.add(range)
  heads.set(h,{range,positions})
  observer.observe(h)
 }
 all('h1:not(.sr),h2,h3,main p,main blockquote,.plans li,figcaption,.inside>span,footer p').forEach(prepare)
 for(const box of all('.metrics,.adcopy')){
  new MutationObserver(changes=>changes.forEach(change=>{
   change.removedNodes.forEach(el=>el.querySelectorAll?.('h3,p').forEach(finish))
   change.addedNodes.forEach(el=>el.querySelectorAll?.('h3,p').forEach(prepare))
  })).observe(box,{childList:true})
 }
}
setType()
