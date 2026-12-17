const timeline=[
 ['Discovery','lens','Start with the customer','Choose one audience and a clear action. Review existing search terms, sales and campaign costs.','A one-page brief'],
 ['Measurement','analytics','Define a win','Map the path from ad click to checkout. Test a purchase and check that GA4 records it once.','Verified events'],
 ['Creative','video','Tell the story','Write search headlines and cut a vertical video. Match each promise to a landing page.','An ad library'],
 ['Setup','ads','Build the campaigns','Separate brand searches from new demand. Set geography, spend limits and exclusions.','A launch checklist'],
 ['Pilot','meta','Run a small test','Compare two creative angles with the same offer. Read sample enquiries with your sales team.','A test report'],
 ['Launch','shop','Open the campaign','Review the pilot together. Approve the budget, release the strongest ads and set a review date.','A live campaign']
]
const formats=[
 ['Search','lens','Answer a specific query with text ads.','A local baker can reach people looking for next-day cake delivery.'],
 ['Video','video','Demonstrate the product on YouTube.','A luggage maker can show a carry-on fitting into an overhead bin.'],
 ['Display','docs','Place visual ads on relevant sites and apps.','A print shop can show sample wedding invitations alongside planning guides.'],
 ['Shopping','shop','Show a product image, price and store.','A ceramics studio can feature its in-stock mugs by colour and size.'],
 ['App','drive','Encourage installs and in-app actions.','A language app can optimise for learners who finish a first lesson.']
]
function launch(){
 return `<section id="launch" class="launch"><div class="chapterHead"><h2>Six weeks.<br><em>One launch.</em></h2><p>From the first brief to live Google and Meta ads. Open a week to see what we’ll deliver. Launch dates are agreed in your proposal and depend on scope, access, approvals and platform review.</p></div><div class="spines">${timeline.map(([name,icon,title,copy,result],i)=>`<button class="volume" aria-expanded="${i===0}" aria-label="Week ${i+1}, ${name}" aria-controls="week${i}"><img loading="lazy" decoding="async" width="404" height="404" class="weekThumb" src="images/week${i}.webp" alt=""><span class="number">0${i+1}</span><i class="cross"></i><b>${name}</b><span id="week${i}" class="weekPanel"><span class="weekBody"><span class="inside">${printIcon(icon)}<strong>${title}</strong><span>${copy}</span><small>${result}</small></span><img loading="lazy" decoding="async" width="404" height="404" class="weekPhoto" src="images/week${i}.webp" alt=""></span></span></button>`).join('')}</div></section>`
}
function readers(){
 const list=[['Bakery owner','Local search','Bring in cake orders before the morning rush.'],['Jewellery maker','Shopping ads','Show each piece with the right price and finish.'],['Consultant','Lead tracking','Find which enquiries turn into booked meetings.'],['Café manager','Google Maps','Help visitors find the entrance and opening hours.']]
 return `<section id="readers" class="readers"><h2>Who we <em>work with</em></h2><div class="profiles">${list.map(([role,k,copy],i)=>`<article>${photo('owner'+i,role)}<span class="byline">${printIcon(['search','shop','analytics','maps'][i])}</span><div><h3>${role}</h3><p><mark>${k}</mark> · ${copy}</p></div></article>`).join('')}</div></section>`
}
function wheel(){
 return `<section id="wheel" class="wheel"><div><h2>Google Ads<br><em>campaigns</em></h2><div class="dial"><svg viewBox="0 0 120 120" aria-hidden="true">${['#325e73','#a74427','#cf9431','#4a6b55','#765363'].map((color,i)=>`<circle cx="60" cy="60" r="52" stroke="${color}" pathLength="100" stroke-dasharray="19 81" transform="rotate(${i*72-90} 60 60)"/>`).join('')}</svg>${printIcon('ads')}</div></div><div class="formats">${formats.map(([title,key,copy,example],i)=>`<button aria-expanded="${!i}">${printIcon(key)}<span><strong>${title}</strong>${copy}<small>${example}</small></span><i class="cross"></i></button>`).join('')}</div></section>`
}
const {google,meta:metaRates,analytics}=window.siteConfig.pricing
const servicePlans=[google,metaRates,analytics]
function pricing(index){
 const options=servicePlans[index]||plans
 const marks=[['lens','shop','ads'],['meta','video','docs'],['analytics','docs','drive']][index]||['ads','meta','analytics']
 const note=index===2?'Sample monthly agency fees in USD. Cloud usage is billed separately. Confirm scope, applicable taxes, extra costs and payment, renewal and cancellation terms in your proposal before paid work. Choosing a plan sends an enquiry and does not start a subscription.':index===undefined?'Monthly agency fees in USD. Ad spend is separate. Confirm scope, applicable taxes, extra costs and payment, renewal and cancellation terms in your proposal before paid work. Choosing a plan sends an enquiry and does not start a subscription.':'Sample monthly agency fees in USD. Ad spend is separate. Confirm scope, applicable taxes, extra costs and payment, renewal and cancellation terms in your proposal before paid work. Choosing a plan sends an enquiry and does not start a subscription.'
 return `<section id="pricing"><h2>Monthly plans</h2><p>${note}</p><div class="plans">${options.map(([name,price,...items],i)=>{
  const link=index===undefined?contactLink:contactUrl({topic:index,plan:i})
  return `<article><div class="planTop"><h3>${esc(name)}</h3>${printIcon(marks[i])}</div><strong>$${esc(price)}</strong><ul>${items.map(v=>'<li>'+esc(v)+'</li>').join('')}</ul>${btn('Choose '+esc(name),link,'data-plan="'+esc(name)+'"')}</article>`
 }).join('')}</div></section>`
}
const reports=[
 {names:['Search clicks','Click-through rate','Impressions','Conversions','Revenue'],icons:['lens','ads','shop'],samples:[[[1824,6.08,30000,112,8736],[1596,5.7,28000,95,7125]],[[8160,6.8,120000,528,40656],[6720,6,112000,421,32000]]],money:[4],scale:10},
 {names:['Accounts reached','Engagement rate','Video views','Link clicks','New leads'],icons:['video','meta','mail'],samples:[[[42600,4.32,14900,1524,96],[37400,3.8,12510,1220,74]],[[138500,4.78,68210,7104,464],[119300,4.1,54180,6500,395]]],money:[],scale:10},
 {names:['Sessions','Engagement rate','Active users','Key events','Purchases'],icons:['search','analytics','shop'],samples:[[[12400,68.5,9160,1488,238],[11340,62.2,8510,1260,205]],[[53200,71.25,38210,6700,1125],[47200,65.2,32010,5410,924]]],money:[],scale:100},
 {names:['Revenue','Conversion rate','New leads','Sales','Average order'],icons:['mail','shop','analytics'],samples:[[[6090,4.5,304,75],[5440,4.2,276,68]],[[24860,4.87,1286,312],[19968,4.25,978,260]]],money:[0,4],scale:10}
]
function report(index=3){
 return `<section id="report" class="report"><div class="chapterHead"><h2>Campaign <em>report</em></h2><div class="period"><button aria-pressed="true">7 days</button><button aria-pressed="false">30 days</button></div></div><p>${index===3?'':esc(services[index])+' · '}Illustrative figures compared with the previous period. Sample data, not verified client results or a forecast. Actual outcomes vary.</p><div class="metrics" aria-live="polite"></div></section>`
}
function paintReport(period){
 const {names,icons,samples,money,scale}=reports[idx]||reports[3]
 const values=samples[period].map(a=>home?[...a,a[0]/a[3]]:a)
 const points=[[81,57,65,41,49,21,13],[89,76,45,65,31,42,12],[82,61,72,48,29,44,9],[86,68,74,29,46,30,9]][idx<0?3:idx]
 const series=period?points.flatMap((v,j)=>[v,Math.max(4,v-8+(j%3)*7)]):points
 const path=series.map((y,j)=>(j?'L':'M')+(4+192*j/(series.length-1))+' '+y).join('')
 $('.metrics').innerHTML=names.map((name,i)=>{
  const v=values[0][i],delta=(v/values[1][i]-1)*100
  const digits=home&&i===4?2:0
  const label=i===1?v.toFixed(2)+'%':(money.includes(i)?'$':'')+v.toLocaleString('en-US',{minimumFractionDigits:digits,maximumFractionDigits:digits})
  const art=i===0?`<svg viewBox="0 0 200 100" class="spark" aria-hidden="true"><path d="${path}" pathLength="1"/></svg>`:i===1?`<svg viewBox="0 0 100 100" class="ring" aria-label="${name}, scale 0 to ${scale} percent"><circle cx="50" cy="50" r="40"/><circle cx="50" cy="50" r="40" pathLength="100" stroke-dasharray="${v*100/scale} 100"/><text x="50" y="55" text-anchor="middle">${label}</text></svg>`:printIcon(icons[i-2])
  return `<article><div><h3>${name}</h3><strong>${label}</strong><small>${arrow}${delta.toFixed(1)}%</small></div>${art}</article>`
 }).join('')
}
function chapters(){
 const expand=(selector,action)=>{
  const group=all(selector)
  group.forEach((b,i)=>b.onclick=()=>{group.forEach(el=>el.setAttribute('aria-expanded',el===b));action?.(i)})
 }
 const volumes=all('.volume')
 let opened=volumes[0]
 function openWeek(button){
  if(opened===button)return
  opened.setAttribute('aria-expanded','false')
  button.setAttribute('aria-expanded','true')
  opened=button
 }
 volumes.forEach(button=>{
  button.onclick=()=>openWeek(button)
  button.onfocus=()=>{if(button.matches(':focus-visible'))openWeek(button)}
 })
 expand('.formats button',i=>{
  $('.dial').style.setProperty('--turn',-72*i+'deg')
  $('.dial .printIcon').outerHTML=printIcon(formats[i][1])
 })
 all('.period button').forEach((btn,i)=>btn.onclick=()=>{
  all('.period button').forEach(b=>b.setAttribute('aria-pressed',b===btn))
  paintReport(i)
 })
 paintReport(0)
 if(!home)siteSearch()
}
function hook(){
 return `<section class="catch" id="growth"><div class="poster">
 <h2><em>More</em>Visibility.</h2><h2><em>More</em>Leads.</h2><h2><em>More</em>Growth.</h2>
 <div class="pendulum"><img width="660" height="990" loading="lazy" decoding="async" src="images/charm.webp" alt="A hook carrying Google, YouTube and social media charms"></div>
 </div></section>`
}
function bridge(){
 return `<section class="ravine" id="search"><h2>Stay <em>Visible.</em></h2><p>Every search<br>is an opportunity.</p>
 <div class="valley"><img width="1536" height="1024" decoding="async" src="images/rocks.webp" alt="A business owner facing customers across a ravine" loading="lazy">
 <b>Your Business</b><b>Your Customers</b>
 <search aria-label="Site search"><button type="button" aria-label="Search site"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6"><circle cx="13" cy="13" r="10"/><path d="M20 20L30 30"/></svg></button>
 <input type="search" role="combobox" aria-label="Find a page or section" aria-autocomplete="list" aria-expanded="false" aria-controls="matches" autocomplete="off" placeholder="Search this site">
 <button class="goFind" aria-label="Open result">${arrow}</button><div class="hits" hidden><div id="matches" role="listbox" aria-label="Results"></div><small role="status"></small></div></search></div></section>`
}
function siteSearch(){
 const input=$('search input'),box=$('.hits'),list=$('#matches'),root=$('search')
 const clean=s=>s.toLowerCase().replace(/[^a-z0-9а-яёії]+/gi,' ').trim()
 const entries=[]
 function add(name,url,words=''){
  entries.push({name,url,title:clean(name),content:clean(name+' '+words)})
 }
 const configuredLinks=Object.fromEntries(navEntries.map(([label,url])=>[url.split('#')[1],{label,url}]))
 const map=[
 ['hero','Home','главная'],['about','About us','agency о нас'],['services','Our ad services','услуги'],['wheel','Google Ads campaigns','types форматы'],['compare','Before & after','comparison до после'],['report','Campaign report','metrics revenue отчёт'],['launch','Six weeks. One launch.','timeline процесс'],['team','Meet the team','people команда'],['readers','Who we work with','business клиенты'],['reviews','Client notes','reviews testimonials отзывы'],['growth','More visibility, leads & growth','hook крючок'],['pricing','Monthly plans','pricing price cost budget цены стоимость'],['faq','Good to know','faq questions вопросы'],['contact',c.contactTitle,'contact email form brief заказать контакты связь']]
 map.forEach(([id,label,keys])=>{
  const extra={about:'independent marketing agency search query checkout data analysts buyers',services:services.join(' '),compare:'local bakery birthday cakes brooklyn google ads',growth:'youtube social media',launch:timeline.flat().join(' '),team:team.flat().join(' '),pricing:plans.flat().join(' '),reviews:reviews.flat().join(' '),wheel:formats.flat().join(' '),report:reports[3].names.join(' '),contact:c.contactText,faq:common.flat().join(' ')}
  add(configuredLinks[id]?.label||label,configuredLinks[id]?siteUrl(configuredLinks[id].url):c.home+'#'+id,keys+' '+(extra[id]||''))
 })
 Object.entries(c.services).forEach(([name,url],i)=>{
  add(name,url,['гугл реклама','facebook instagram мета','ga4 tracking аналитика'][i])
  const template=document.createElement('template')
  template.innerHTML=servicePage(i)
  template.content.querySelectorAll('section[id]').forEach(s=>add(name+' · '+s.querySelector('h2').textContent.replace("toknow","to know"),(i===idx?'':url)+'#'+s.id,s.textContent+' '+({pricing:'pricing price cost цены',report:reports[i].names.join(' '),search:'search поиск',faq:'faq questions'}[s.id]||'')))
 })
 Object.entries(c.legal).forEach(([name,url],i)=>{
  add(name,url,['privacy конфиденциальность','terms условия','cookies куки'][i])
  legal[['privacy','terms','cookies'][i]].forEach(([title,copy],j)=>add(name+' · '+title,url+'#part-'+j,copy))
 })
 let active=-1
 function hide(){box.hidden=true;input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant');active=-1}
 function select(i){
  const n=list.children.length
  if(!n)return
  active=(i+n)%n
  Array.from(list.children).forEach((a,j)=>a.setAttribute('aria-selected',j===active))
  const a=list.children[active]
  input.setAttribute('aria-activedescendant',a.id)
  if(a.offsetTop<list.scrollTop||a.offsetTop+a.offsetHeight>list.scrollTop+list.clientHeight)list.scrollTop=a.offsetTop
 }
 function show(){
  const q=clean(input.value),score=e=>{
   const here=e.url.startsWith('#')
   if(e.title===q)return 0
   if(e.title.startsWith(q))return 1
   if(e.title.includes(q))return here?2:3
   if(here&&['#report','#pricing','#search','#faq'].includes(e.url)&&['report','pricing','price','prices','faq','search','цены','поиск'].includes(q))return 2
   return here?4:5
  }
  const results=q?entries.filter(e=>q.split(' ').every(w=>e.content.includes(w))).sort((a,b)=>score(a)-score(b)):entries.filter(e=>[siteUrl(configuredLinks.services?.url||'#services'),'#report','#pricing',siteUrl(contactLink)].includes(e.url))
  list.innerHTML=results.map(({url,name},i)=>`<a role="option" id="hit${i}" href="${esc(url)}">${esc(name)}${arrow}</a>`).join('')
  box.querySelector('small').textContent=results.length?'':'No matches. Try “Google Ads” or “Pricing”.'
  box.hidden=false;input.setAttribute('aria-expanded','true');list.scrollTop=0;active=-1;input.removeAttribute('aria-activedescendant')
 }
 function openResult(){
  if(box.hidden){input.focus();show()}
  if(input.value.trim()||active>=0)list.children[Math.max(0,active)]?.click()
 }
 input.onfocus=input.oninput=show
 input.onclick=()=>{if(box.hidden)show()}
 input.onkeydown=e=>{
  if(e.key==='Escape'){e.preventDefault();hide()}
  if(e.key==='Enter'){e.preventDefault();openResult()}
  if(['ArrowDown','ArrowUp'].includes(e.key)){
   e.preventDefault();if(box.hidden)show()
   select(e.key==='ArrowDown'?active+1:active<0?-1:active-1)
  }
 }
 list.onclick=e=>{if(e.target.closest('a')){hide();input.blur()}}
 all('search button').forEach(button=>button.onclick=openResult)
 document.addEventListener('pointerdown',e=>{if(!root.contains(e.target))hide()})
 root.onfocusout=e=>{if(e.relatedTarget&&!root.contains(e.relatedTarget))hide()}
}
