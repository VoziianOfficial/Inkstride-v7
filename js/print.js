const inkMarks={
 search:'<path stroke="#36637c" stroke-width="11" fill="none" d="M50 32H32M54 26Q57 40 46 49"/><path d="M46 49A22 22 0 0 1 12 41" stroke="#437452" stroke-width="11" fill="none"/><path d="M12 41A22 22 0 0 1 12 22" stroke="#d4972c" stroke-width="11" fill="none"/><path d="M12 22A22 22 0 0 1 48 16" stroke="#b0462a" stroke-width="11" fill="none"/>',
 ads:'<path d="M13 50 32 14" stroke="#cf962b" stroke-width="18" stroke-linecap="round"/><path d="M32 14 52 50" stroke="#396783" stroke-width="18" stroke-linecap="round"/><circle cx="13" cy="50" r="9" fill="#427354"/>',
 meta:'<path fill="none" stroke="#356482" stroke-width="7" d="M32 33C16 9 10 13 6 32S16 57 32 33 53 9 58 32 48 57 32 33Z"/>',
 analytics:'<rect x="38" y="4" width="17" height="56" rx="8" fill="#da9e30"/><rect x="19" y="23" width="16" height="37" rx="8" fill="#b85622"/><circle cx="9" cy="52" r="8" fill="#a04622"/>',
 video:'<rect x="3" y="11" width="58" height="42" rx="12" fill="#a93f23"/><path fill="#fff2d6" d="M26 21 45 32 26 43Z"/>',
 mail:'<path d="M8 52V14L32 32 56 14V52" fill="none" stroke="#af482c" stroke-width="10" stroke-linejoin="round"/><path stroke="#3b637b" stroke-width="10" d="M8 23V53"/><path stroke="#4a7157" stroke-width="10" d="M56 23V53"/>',
 shop:'<path fill="#c38a2c" d="M5 20H59V57H5Z"/><path d="M20 23V17a12 12 0 0 1 24 0v6" stroke="#493223" stroke-width="5" fill="none"/><path fill="#366686" d="M5 20H26L48 57H5Z"/><path fill="#ad432b" d="M59 20H26L59 48Z"/><path fill="#3c654a" d="M5 57V26L39 57Z"/>',
 docs:'<path fill="#3e6680" d="M11 3H40L54 17V61H11Z"/><path fill="#9fb4a6" d="M40 3V17H54Z"/><path stroke="#fff1d6" stroke-width="4" d="M19 27H46M19 35H46M19 43H40M19 51H33"/>',
 drive:'<path fill="#437458" d="M2 44 22 8H42L13 60Z"/><path fill="#d19a33" d="M22 8H42L62 44H42Z"/><path fill="#386283" d="M2 44H62L52 60H12Z"/>',
 lens:'<circle cx="26" cy="25" r="19" stroke="#315970" fill="none" stroke-width="7"/><path stroke="#ab4927" stroke-width="10" stroke-linecap="round" d="M42 41 57 56"/><path stroke="#c99029" stroke-width="4" fill="none" d="M15 26Q17 15 26 15"/>',
 maps:'<path fill="#ab482c" d="M32 62C27 48 8 37 8 25a24 24 0 0 1 48 0C56 37 38 48 32 62"/><path fill="#477657" d="M9 30 43 5Q61 17 53 34L32 62Z"/><path fill="#d6a53c" d="M10 15 26 2 45 16 19 43Z"/><circle cx="32" cy="24" r="10" fill="#f3e8cc"/>'
}
function printIcon(type){
 return `<svg class="printIcon" viewBox="0 0 64 64" aria-hidden="true">${inkMarks[type]}</svg>`
}
function postage(type,caption){
 return `<span class="postage" aria-hidden="true">${printIcon(type)}<b>${caption}</b></span>`
}
function seal(type,caption){
 return `<span class="seal" aria-hidden="true"><svg viewBox="0 0 140 140"><defs><path id="arc-${type}-${caption.replaceAll(" ","")}" d="M70 70m-50 0a50 50 0 1 1 100 0a50 50 0 1 1 -100 0"/></defs><circle cx="70" cy="70" r="66"/><circle cx="70" cy="70" r="62"/><circle cx="70" cy="70" r="40"/><text><textPath href="#arc-${type}-${caption.replaceAll(" ","")}" textLength="311">${caption} • ${caption} • </textPath></text></svg>${printIcon(type)}</span>`
}
function ribbon(){
 const channels=[['ads','Google Ads'],['meta','Meta Ads'],['analytics','Google Analytics'],['search','Google Search'],['video','YouTube Ads'],['shop','Google Shopping'],['maps','Google Maps']]
 const strip=channels.map(([k,n])=>printIcon(k)+n).join('')
 return `<div class="ticker"><div>${[0,1,2,3].map(i=>`<span aria-hidden="${!!i}">${strip}</span>`).join('')}</div></div>`
}
function pageLoader(){
 return `<div class="loader" aria-hidden="true"><div class="loaderBrand"><img class="loaderMark" src="images/loader-emblem.webp" width="640" height="566" alt=""><strong>${esc(c.name)}</strong><span class="loaderLine"></span></div><span class="loaderCaption">Independent marketing studio</span></div>`
}
