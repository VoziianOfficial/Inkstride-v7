const legal={
 privacy:[
 ['Who handles your data','This notice covers visits to our agency website and the briefs we receive here. The studio identified above handles these enquiries. If we manage campaigns for you, a separate agreement describes how we handle your account and customer data.'],
 ['What you send','The form asks for your name, email address, service choice, project description and acknowledgement of this notice. Please leave passwords, payment information and private customer records out of your message.'],
 ['How we use a brief','We use the details to evaluate your request, ask follow-up questions and prepare a proposal. We do not add you to a marketing list or upload your brief to Google Ads or Meta audiences.'],
 ['Site operations','Our host may process connection details, including your IP address, requested page and time of access. The form handler uses a derived identifier and a submission time to limit repeated requests.'],
 ['Access and sharing','People handling your enquiry and the providers that host our website or deliver our email may process relevant information. Provider locations and processing arrangements depend on the hosting setup. We do not sell your contact details.'],
 ['Retention','We keep correspondence while discussing your project and as needed to resolve follow-up questions, disputes or record-keeping duties. A project that moves forward may have its own retention terms.'],
 ['Your choices','Contact us to request access, a correction or deletion, or to raise an objection. Use the email address from your original enquiry so we can locate it. We may ask for confirmation before sharing information.']
 ],
 terms:[
 ['Using this website','Use this site to explore our services, compare fees or send a genuine enquiry. Do not impersonate others, submit unsolicited bulk messages or interfere with the website.'],
 ['Briefs and proposals','Sending a brief starts a conversation. It does not reserve a launch date or create a service agreement. We will confirm scope, responsibilities, timing and approval steps in writing before work begins.'],
 ['Fees and ad spend','Prices on this site are monthly agency fees in US dollars. Advertising budgets are paid separately to the relevant platforms. Your proposal specifies the fee, billing cycle, taxes where applicable and any additional production costs.'],
 ['Account access','Clients retain control of their ad accounts. When a project requires access, use the platform’s invitation tools and grant only the permissions agreed for the work. Never send passwords through this site.'],
 ['Creative material','Only supply material that you have permission to use in advertising. Our agreement will set out ownership and permitted use of final creative work. Third-party names, trademarks and graphics remain with their respective owners.'],
 ['Results and examples','Campaign examples, illustrative reviews and before-and-after demonstrations help explain the services. They do not promise a particular outcome. Auction conditions, competition, available budget and the offer itself can affect results.'],
 ['External resources','Links may lead to resources operated by others. Their content, availability and privacy practices are governed by those services. References to Google or Meta do not imply endorsement.'],
 ['Changes and cancellation','Project changes, pauses and cancellation terms are handled through the signed project agreement. To discuss a proposal, include its name in your email and specify what you would like to change.']
 ],
 cookies:[
 ['What this notice covers','Cookies and local storage let a website remember information on your device. This notice describes the storage used by our own site code. A hosting provider may separately use technical cookies for access or security.'],
 ['Your saved preference','When you select Got it, we save the value accepted under '+window.siteConfig.noticeKey+' in local storage. This tells the site to hide the notice on future visits in the same browser and site address.'],
 ['How long it lasts','The saved preference has no automatic expiry. It remains until you reset it, clear browser data or use a browser mode that discards site storage. Other devices have their own preferences.'],
 ['Google and Meta','Our pages describe campaign services. The website code does not install advertising pixels, audience tags or Google Analytics. The artwork, fonts and product icons load from the website itself.'],
 ['Forms and security','The contact form sends the information you enter when you submit it. It does not use advertising cookies to identify you. Short-term rate limiting happens on the server and is separate from the preference stored in your browser.'],
 ['Reset or block storage','Use the reset button below to show the notice again. You can also clear the site’s data in browser settings. Blocking storage may make the notice reappear on each visit, but you can still browse the pages.']
 ]
}
function policy(){
 const parts=legal[page],marks=['docs','mail','ads','lens','drive','analytics','search','shop']
 const [key,label,desc]={privacy:['drive','DATA PRIVACY','How we use your brief and how to manage your information.'],terms:['docs','STUDIO TERMS','What to expect when you browse our work or request a proposal.'],cookies:['search','SITE STORAGE','What your browser remembers and how to reset your preferences.']}[page]
 return `<section class="legalCover"><div><h1>${esc(legalTitle)}</h1><p>${desc}</p><small>${esc(c.company)} · ${esc(c.address)}</small></div><div class="folio">${seal(key,label)}<i></i><i></i><i></i></div></section><section class="policy"><div>
 ${parts.map(([q,a],i)=>`<article id="part-${i}"><h2>${esc(q)}</h2><p>${esc(a)}</p></article>`).join('')}
 ${page==='cookies'?'<button class="btn" id="reset">Reset preference</button>':''}<p>Questions? ${email}</p></div>
 <nav class="contents" aria-label="On this page"><h3>In this section</h3>${parts.map(([q],i)=>`<a href="#part-${i}">${printIcon(marks[i])}${q}</a>`).join('')}</nav></section>`
}
function followChapter(){
 const chapters=all('.policy article'),anchors=all('.contents a')
 function follow(){
  let current=0
  chapters.forEach((v,i)=>{if(v.getBoundingClientRect().top<=document.querySelector("header").offsetHeight+52)current=i})
  if(scrollY+innerHeight>=document.documentElement.scrollHeight-3)current=chapters.length-1
  anchors.forEach((a,i)=>a.setAttribute('aria-current',i===current?'location':'false'))
 }
 addEventListener('scroll',follow,{passive:true});follow()
}
