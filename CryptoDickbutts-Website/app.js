const $=id=>document.getElementById(id),db=new Map(catalog),cache=new Map(),modal=$('modal'),body=$('body'),grid=$('grid')
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+({download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',search:'<circle cx="10" cy="10" r="7"/><path d="m16 16 5 5"/>',filter:'<path d="M3 7h5m5 0h8M3 17h9m5 0h4"/><circle cx="10" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',dice:'<g transform="rotate(15 12 12)"><rect x="3" y="3" width="18" height="18" rx="3"/><path stroke-width="3" d="M8 8h.01M16 8h.01M12 12h.01M16 16h.01M8 16h.01"/></g>'})[k]+'</svg>'
document.querySelectorAll('[data-i]').forEach(n=>n.outerHTML=icon(n.dataset.i))
let timer,results=[],limit=0,selected={},opened
// Reuse the published Census snapshot; no visitor-triggered Alchemy calls.
const ownerIndex=new Map(),ownerQuery=new Map()
let ownershipAsOf=null,ownershipReady=false,ownershipFailed=false
const ownerDate=value=>{const d=new Date(value);return value&&!isNaN(d)?d.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'}):null}
const ownership=Promise.all([fetch('/census/snapshot.json').then(r=>{if(!r.ok)throw Error('Census unavailable');return r.json()}),import('/census/engine.mjs')]).then(([snapshot,engine])=>{
 if(snapshot.mode!=='live'||!snapshot.coverage?.standard||!Array.isArray(snapshot.wallets))throw Error('No verified snapshot')
 ownershipAsOf=snapshot.asOf
 for(const w of snapshot.wallets){
  if(!/^0x[0-9a-f]{40}$/i.test(w.address))continue
  const ids=new Set((w.standard||[]).map(o=>Number(typeof o==='object'?o.id:o)).filter(id=>db.has(id)))
  const count=ids.size+(w.ogs?.length||0),name=typeof w.name==='string'?w.name:''
  const owner={address:w.address,name,count,title:engine.titleFor(count)}
  for(const token of w.standard||[]){const id=Number(typeof token==='object'?token.id:token);if(!ids.has(id))continue
   ownerIndex.set(id,{...owner,since:typeof token==='object'?token.since:null});ownerQuery.set(id,[w.address,name,w.ensName,w.openSeaUsername].filter(Boolean).join(' ').toLowerCase())}
  for(const og of w.ogs||[])if(Number(og.label)===5000){ownerIndex.set(5000,{...owner,since:og.since});ownerQuery.set(5000,[w.address,name,w.ensName,w.openSeaUsername].filter(Boolean).join(' ').toLowerCase())}
 }
 ownershipReady=true
 if($('q').value.trim())search()
 if(opened!=null)renderOwner(opened)
}).catch(()=>{ownershipFailed=true;if(opened!=null)renderOwner(opened,true)})
function renderOwner(id,failed=false){
 const el=$('owner');if(!el||opened!==id)return
 el.replaceChildren()
 const label=document.createElement('div');label.className='owner-label';label.textContent='OWNED BY';el.append(label)
 const owner=ownerIndex.get(id)
 if(!ownershipReady||!owner){const unavailable=document.createElement('p');unavailable.textContent=!ownershipReady&&!failed&&!ownershipFailed?'Loading ownership…':'Owner unavailable';el.append(unavailable);return}
 const link=document.createElement('a');link.className='owner-profile';link.href='/census/#wallet/'+owner.address
 const who=document.createElement('strong');who.textContent=owner.name||owner.address.slice(0,6)+'…'+owner.address.slice(-4);who.title=owner.address
 const view=document.createElement('span');view.textContent='View Census profile ↗';link.append(who,view);el.append(link)
 const details=document.createElement('div');details.className='owner-details';const since=ownerDate(owner.since)
 details.textContent=[owner.title,since?'Held since '+since:'Hold date unavailable',owner.count.toLocaleString()+' Dickbutt'+(owner.count===1?'':'s')].join(' · ');el.append(details)
 const stamp=$('owner-stamp');if(stamp)stamp.textContent='Ownership snapshot · '+new Date(ownershipAsOf).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit',timeZone:'America/New_York',timeZoneName:'short'})
}
function notify(t){let n=$('toast');(modal.open?modal:document.body).append(n);n.hidden=false;n.textContent=t;clearTimeout(timer);timer=setTimeout(()=>n.hidden=true,2100)}
async function src(id,bg=0){
 if(id===5000)return 'og5000.webp'
 let n=Math.floor(id/100)
 if(!cache.has(n))cache.set(n,fetch('sheet'+n+'.json?v=alpha-repair-547').then(r=>r.json()).catch(e=>{cache.delete(n);throw e}))
 return 'data:image/png;base64,'+(await cache.get(n))[id][+bg]
}
function pic(id,bg=false){let i=new Image;i.alt='CryptoDickbutt #'+id;src(id,bg).then(s=>i.src=s).catch(()=>notify('Artwork unavailable. Please reload.'));return i}
function save(s,name){CDBSave.save(s,name,false)}
async function download(id,bg=false,size='54'){
 let url=await src(id,bg),name='CryptoDickbutt-'+id+(bg?'-original':'-transparent')
 if(size==='54')return save(url,name+'.png')
 let i=new Image;i.src=url;await i.decode()
 let c=document.createElement('canvas'),g=c.getContext('2d'),w=c.width=c.height=size==='svg'?54:+size;g.imageSmoothingEnabled=false;g.drawImage(i,0,0,w,w)
 if(size!=='svg')return save(c.toDataURL(),name+'-'+size+'.png')
 let a=g.getImageData(0,0,54,54).data,paths={}
 for(let j=0;j<a.length;j+=4)if(a[j+3]){
 let k='rgba('+[a[j],a[j+1],a[j+2],a[j+3]/255].join(',')+')';paths[k]=(paths[k]||'')+'M'+(j/4%54)+' '+Math.floor(j/216)+'h1v1h-1z'
 }
 let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 54 54" width="1080" height="1080" shape-rendering="crispEdges">'+Object.entries(paths).map(([k,d])=>'<path fill="'+k+'" d="'+d+'"/>').join('')+'</svg>'
 save('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),name+'.svg')
}
// The hidden resident of the western palm: original 54px Gremplin sprite.
const gremplinSprite=new Image();gremplinSprite.src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADYAAAA2CAYAAACMRWrdAAACSElEQVR4nO2YMU5DMQyG30Y5ByMHYEJiRWJhBSHEgFjhGuysLEiMnICZjTOwIDgAB3jISK7+Gsfxa5MmT/IvWXqt8hJ/sWOnHYZQKBQKhTbTYndnZGvtS1GNH3fj18vBn80WTkaGnhlKA5tNNMlBihA7ymBvVxfj9/nZEo6NPuP4bsXOouNkBIVgGMVZpCg6rQFo1j3UAGfm4XrPZbMAIwfvH4/dkcKIdV1AyLHX99sVR71G7/GmtOb4J3ZQs9PL/ez33YHhzpNz6Pg60eui10mHCAzNe96ol7EhhJxTNv8qwFgsOKUkKDpPY7yQWFQsMO37ImB8rhCMS7kVLQ+kBWYBNwXzAHvBqqQiVkJySktFb7PGpo2NW0JUjdYgzhj2sKmFI3fN0opSNSht0VRV3LTc4zqUFVsBGxwlXzpEY34+n5bj+dlyFOemuTjtq0HJxW/2D03AXBStueVGbQWMFnk+OlmBsuA02FzEeCwWqiKOW/mPUHx7mHLGsKJ6wIqdL2tHEYwrI1U2eW/Uzh2a3AwLqgjYAi63HjBMrXXAcC2ZzlWiVRtMnkt8T87RFGwhfp9NBdPSr2jvQjBtYgSTu4uAXrBUu8i1hGJwbATFlnLIApJguKanxxUB0yoTgmGD1m4Llm3lmpSCk+dNQjFYLu1SUE3AJGApsC6gEE6DkqnovVLNAkwD9FpTKAbz/F+hlXkGyLWRZvJEwGqu3YJpssByF9vu0hKl3RHxX2E5LjW2qwjmqmAKrNsKiZpS9bqvkKFQKBQKNdYvQ2D+1FhXnwIAAAAASUVORK5CYII='
let gremplinPeek=0,gremplinGoal=0,gremplinFrame=0,gremplinClock=0,gremplinHide=0
function gremplinStep(now){
 const dt=gremplinClock?Math.min(48,now-gremplinClock):16;gremplinClock=now
 const d=gremplinGoal-gremplinPeek;gremplinPeek+=Math.sign(d)*Math.min(Math.abs(d),dt/280)
 art();if(gremplinPeek!==gremplinGoal)gremplinFrame=requestAnimationFrame(gremplinStep);else{gremplinFrame=0;gremplinClock=0}
}
function gremplinShow(on){
 gremplinGoal=on?1:0
 const b=$('western-palm');if(b)b.setAttribute('aria-pressed',String(on))
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){if(gremplinFrame)cancelAnimationFrame(gremplinFrame);gremplinFrame=0;gremplinClock=0;gremplinPeek=gremplinGoal;art()}
 else if(!gremplinFrame)gremplinFrame=requestAnimationFrame(gremplinStep)
}
function gremplinStay(){clearTimeout(gremplinHide);gremplinShow(true)}
function gremplinLater(ms=950){clearTimeout(gremplinHide);gremplinHide=setTimeout(()=>gremplinShow(false),ms)}
function setupWesternPalm(){
 const b=document.createElement('button');b.type='button';b.id='western-palm';b.setAttribute('aria-label','Investigate the left coconut tree');b.setAttribute('aria-pressed','false')
 b.style.cssText='position:absolute;left:0;z-index:2;display:block;background:transparent;border:0;border-radius:0;box-shadow:none;transform:none;padding:0;cursor:pointer;min-width:0;min-height:0;outline-offset:-4px;'
 $('banner').append(b)
 function place(){const c=$('art'),w=c.width,h=c.height,s=Math.min(1.4,w/335),px=c.clientWidth/w,py=c.clientHeight/h;b.hidden=w<=235;b.style.display=b.hidden?'none':'block';b.style.width=Math.ceil((2+37*s)*px)+'px';b.style.top=Math.max(0,Math.floor((h-3-47*s)*py))+'px';b.style.height=Math.ceil(33*s*py)+'px';if(b.hidden){clearTimeout(gremplinHide);gremplinShow(false)}}
 b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'||e.pointerType==='pen')gremplinStay()});b.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'||e.pointerType==='pen')gremplinLater()})
 b.addEventListener('focus',gremplinStay);b.addEventListener('blur',()=>gremplinLater());b.addEventListener('click',()=>{gremplinStay();gremplinLater(2800)})
 place();window.addEventListener('resize',place)
}
gremplinSprite.addEventListener('load',()=>{if(gremplinPeek)art()})
// Slowbro (Daddy) lives behind the eastern palm. An original 54px tribute sprite.
const slowbroSprite=new Image();slowbroSprite.src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADYAAAA2CAYAAACMRWrdAAACLElEQVR4nO3YQUrFQAwG4LmDegxv48YbuHHhCbrzAnoHQcS9G8GNW72CC8WN4A2epJDHT8zMpO2kHTGBgPS1z3wvbTptShEREREREb/j8OBohznnON8KZwYVtrt9HvNzuDEVSvvQvpR0XHc4Rl0cn+xxVtic41YL7BYXyV0rJR+Dx3ULW5oB8w4eAP8GxtNOZg1mnairoLDgHIjTMki6gY2FQSBYg8mQsM271hKm7dcFDAuuwSw/RFewUnp1zGWtuf/1v1+raYXPgd0/PLWHUdFX52cqRtuegyxBNYXRF3293Jm6xUn7U7aEvX28/w1YrUA8fQlEMMq5z4PFf0LF0up8XKELCG9nVAsYn34Iw21NuyeBOVAOZf3FEcYoN5gEWiaf9TPt+xG0CgwLoAKxSzK5iwyRsMfTYUx5TclOaTgXGKJKw0XCtBs54mooCXQ5HRlWm5AaxgobLq/36d45a7f4Rq0NkNy1hjDESJjbTdvSrSkwbbSXYLQfxSYwXF9KFJ16NRimBnNZO07pmDY0rLDS9UXbXYaHBYY3bp6OJRgOCw2EKLepOBWG11UOZh3zLt1KxtMx160lMNduIQ4Lz4FqKHkPy60R+fR0RWFokBYwed25rxG1kN2bgtJWHhpodVQSL1U1UO7xRcLkCoQxTR4sl6BqqYEkLHm9lfKAlUCM2gygBaPk0kkuo6h43ocx+Hd3sGToWK1TXaI4Sq8KSp9vXXdERERERESP8QMugghebLSMUAAAAABJRU5ErkJggg=='
let slowbroPeek=0,slowbroGoal=0,slowbroFrame=0,slowbroClock=0,slowbroHide=0,slowbroHoldUntil=0
function slowbroStep(now){
 const dt=slowbroClock?Math.min(250,now-slowbroClock):16;slowbroClock=now
 const d=slowbroGoal-slowbroPeek;slowbroPeek+=Math.sign(d)*Math.min(Math.abs(d),dt/(slowbroGoal?2200:2600))
 art();if(slowbroPeek!==slowbroGoal)slowbroFrame=requestAnimationFrame(slowbroStep);else{slowbroFrame=0;slowbroClock=0}
}
function slowbroShow(on){
 slowbroGoal=on?1:0
 const b=$('eastern-palm');if(b)b.setAttribute('aria-pressed',String(on))
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){if(slowbroFrame)cancelAnimationFrame(slowbroFrame);slowbroFrame=0;slowbroClock=0;slowbroPeek=slowbroGoal;art()}
 else if(!slowbroFrame)slowbroFrame=requestAnimationFrame(slowbroStep)
}
function slowbroStay(){clearTimeout(slowbroHide);slowbroHoldUntil=Math.max(slowbroHoldUntil,performance.now()+2600);slowbroShow(true)}
function slowbroLater(ms=2400){clearTimeout(slowbroHide);slowbroHide=setTimeout(()=>slowbroShow(false),Math.max(ms,slowbroHoldUntil-performance.now()))}
function setupEasternPalm(){
 const b=document.createElement('button');b.type='button';b.id='eastern-palm';b.setAttribute('aria-label','Investigate the right coconut tree');b.setAttribute('aria-pressed','false')
 b.style.cssText='position:absolute;right:0;z-index:2;display:block;background:transparent;border:0;border-radius:0;box-shadow:none;transform:none;padding:0;cursor:pointer;min-width:0;min-height:0;outline-offset:-4px;'
 $('banner').append(b)
 function place(){const c=$('art'),w=c.width,h=c.height,s=Math.min(1.4,w/335),px=c.clientWidth/w,py=c.clientHeight/h;b.hidden=w<=235;b.style.display=b.hidden?'none':'block';b.style.width=Math.ceil((5+37*s)*px)+'px';b.style.top=Math.max(0,Math.floor((h-3-47*s)*py))+'px';b.style.height=Math.ceil(33*s*py)+'px';if(b.hidden){clearTimeout(slowbroHide);slowbroShow(false)}}
 b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'||e.pointerType==='pen')slowbroStay()});b.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'||e.pointerType==='pen')slowbroLater()})
 b.addEventListener('focus',slowbroStay);b.addEventListener('blur',()=>slowbroLater());b.addEventListener('click',()=>{slowbroStay();slowbroHoldUntil=performance.now()+5400;slowbroLater(5400)})
 place();window.addEventListener('resize',place)
}
slowbroSprite.addEventListener('load',()=>{if(slowbroPeek)art()})
function art(){
 let c=$('art'),g=c.getContext('2d'),W=c.width=Math.round(c.clientWidth/2.6),H=c.height=Math.round(c.clientHeight/2.6)
 function box(x,y,w,h,k){g.fillStyle=k;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
 function cloud(x,y,s){for(let [a,b,w,h] of [[0,0,44,4],[5,-4,33,5],[11,-8,15,5],[14,-11,8,4],[30,-6,5,4]])box(x+a*s,y+b*s,w*s,h*s,'#fffef8')}
 cloud(W*.035,H*.3,.84);cloud(W*.155,H*.52,.55);cloud(W*.84,H*.3,.69);cloud(W*.94,H*.5,.6)
 for(let [x,y] of [[.19,.25],[.215,.31],[.805,.46],[.83,.4]]){for(let j=-1;j<=1;j+=2)for(let t=0;t<3;t++)box(x*W+j*t,y*H-t*.65,1,1,'#22212b')}
 box(0,H-10,W,10,'#79d5e5');box(0,H-8,W,3,'#a7e9e6');box(0,H-6,W,2,'white');box(0,H-5,W,5,'#ffdf91')
 for(let x=0;x<W;x+=13)box(x,H-9,6,1,'white')
 function tree(x,s,sign){let h=H-3
 function dot(u,v,w,k){box(x+u*s*sign,h+v*s,w*s,w*s,k)}
 for(let i=0;i<35;i++){let u=12*Math.sin(i/26);dot(u,-i,5,'#562f2e');dot(u+1,-i,3,i%4?'#b96329':'#e59949')}
 for(let [dx,dy,f] of [[-16,15,10],[13,19,12],[24,6,9],[-23,3,9],[-12,-11,6],[17,-10,6]]){
 for(let i=0;i<=23;i++){
 let t=i/23,u=13+t*dx,v=-32+dy*t-f*Math.sin(t*Math.PI),l=Math.round(Math.sin(t*Math.PI)*6)
 for(let j=0;j<=l;j++)dot(u,v+j,1.6,j===l?'#154933':j<2?'#84d849':i%5===0?'#218d3b':'#36a746')
 }}
 dot(13,-31,4,'#662f24');dot(9,-33,4,'#813321')
 for(let j=0;j<22;j++){let u=j-5,v=-Math.round(3+4*Math.sin(j*.6));for(let y=v;y<=2;y++)dot(u,y,1.3,y===v?'#8ac941':'#318947')}
 }
 // Keep the character behind the palm; integer canvas coordinates preserve the original pixels.
 if(W>235&&gremplinPeek>0&&gremplinSprite.complete&&gremplinSprite.naturalWidth===54){g.imageSmoothingEnabled=false;g.drawImage(gremplinSprite,Math.round(-54+gremplinPeek*66),H-50)}
 // A very slow peek from the right; the existing palm is painted over the sprite.
 if(W>235&&slowbroPeek>0&&slowbroSprite.complete&&slowbroSprite.naturalWidth===54){g.imageSmoothingEnabled=false;g.drawImage(slowbroSprite,Math.round(W-slowbroPeek*59),H-50)}
 if(W>235){tree(2,Math.min(1.4,W/335),1);tree(W-5,Math.min(1.4,W/335),-1)}
}
art();window.addEventListener('resize',art);setupWesternPalm();setupEasternPalm()
$('logo').prepend(pic(270))
// Sample from the entire indexed collection without replacement.
const paradeIds=catalog.map(r=>r[0])
for(let i=0;i<12;i++){
 let j=i+Math.floor(Math.random()*(paradeIds.length-i))
 ;[paradeIds[i],paradeIds[j]]=[paradeIds[j],paradeIds[i]]
}
function parade(){
 const count=matchMedia('(max-width:625px)').matches?6:matchMedia('(max-width:810px)').matches?8:matchMedia('(max-width:1050px)').matches?10:12
 let el=$('parade')
 while(el.children.length>count)el.lastElementChild.remove()
 for(let i=el.children.length;i<count;i++){
   let id=paradeIds[i],b=document.createElement('button')
   b.append(pic(id));b.title='#'+id;b.onclick=()=>openId(id);el.append(b)
 }
}
parade();window.addEventListener('resize',parade)
// Count every recorded trait, including skin and background.
function traitCount(t){return Object.keys(t).length}
const countCategory='Trait Count',countKey=t=>String(traitCount(t))
let counts={}
$('sort').add(new Option('Fewest traits','fewest'),$('sort').options[3])
for(let [,t] of catalog)for(let [k,v] of Object.entries(t)){counts[k]??={};counts[k][v]=(counts[k][v]||0)+1}
counts[countCategory]={}
for(let [,t] of catalog){let v=countKey(t);counts[countCategory][v]=(counts[countCategory][v]||0)+1}
for(let k of [countCategory,'Skin','Hat','Eyes','Body','Hand','Shoes','Mouth','Nose','Butt','Dick','Special','Background','Legendary']){
 let l=document.createElement('label'),s=document.createElement('select');l.textContent=k;l.append(s);s.add(new Option('All',''))
 if(k===countCategory){l.title='Counts every recorded trait, including Skin and Background.';s.setAttribute('aria-label','Trait Count')}
 for(let v of Object.keys(counts[k]).sort(k===countCategory?(a,b)=>Number(a)-Number(b):undefined))s.add(new Option((k===countCategory?v+(v==='1'?' trait':' traits'):v)+' ('+counts[k][v]+')',v))
 s.id='f'+k;s.onchange=()=>{if(s.value)selected[k]=s.value;else delete selected[k];search()};$('filters').append(l)
}
$('filter').onclick=()=>{$('filters').hidden=!$('filters').hidden;$('filter').setAttribute('aria-expanded',!$('filters').hidden)}
// Listings are public data only. The scheduled job holds the OpenSea key.
const feedURL='https://raw.githubusercontent.com/cryptodickbutts/cryptodickbutts/refs/heads/adoption-feed/listings.json'
const tabBar=document.createElement('div')
tabBar.className='collection-views'
tabBar.setAttribute('role','group')
tabBar.setAttribute('aria-label','Availability')
tabBar.innerHTML='<button id="all-view" aria-pressed="true">All <span id="count"></span></button><button id="adopt-view" aria-pressed="false">Up for Adoption <span id="adopt-count">…</span></button>'
document.querySelector('.caption h2').replaceWith(tabBar)
const feedNote=document.createElement('div')
feedNote.id='feed-note'
feedNote.setAttribute('role','status')
tabBar.parentElement.after(feedNote)
let adoptionOnly=false,listed=new Map(),feedTime=0,failedFeed=false,busyFeed=false,allSort='asc',listedSort='price-low'
const clock=()=>Math.floor(Date.now()/1000)
function ethLabel(wei){
 const s=String(wei).padStart(19,'0'),frac=s.slice(-18).replace(/0+$/,'')
 const label=s.slice(0,-18)+(frac?'.'+frac:'')
 return (frac.length>5?'≈'+Number(label).toPrecision(4):label)+' ETH'
}
function availability(on){
 if(on===adoptionOnly)return
 const sort=$('sort')
 if(on){
  allSort=sort.value
  for(const [key,title] of [['newest','Recently listed'],['price-high','Highest price'],['price-low','Lowest price']])sort.prepend(new Option(title,key))
 }else{
  listedSort=sort.value
  for(const option of [...sort.options])if(['price-low','price-high','newest'].includes(option.value))option.remove()
 }
 sort.value=on?listedSort:allSort
 adoptionOnly=on
 const viewURL=new URL(location.href)
 if(on)viewURL.searchParams.set('adopt','')
 else viewURL.searchParams.delete('adopt')
 history.replaceState(null,'',viewURL.pathname+viewURL.search.replace(/([?&])adopt=(?=&|$)/,'$1adopt')+viewURL.hash)
 $('all-view').setAttribute('aria-pressed',String(!on))
 $('adopt-view').setAttribute('aria-pressed',String(on))
 search()
}
$('all-view').onclick=()=>availability(false)
$('adopt-view').onclick=()=>availability(true)
const feedMaxAge=6*3600
let lastAttempt=0,delayed=false
function feedStatus(){
 const age=clock()-feedTime
 const label=feedTime?(age<60?'Updated just now':'Updated '+Math.floor(age/60)+' min ago'):''
 feedNote.textContent=adoptionOnly?(feedTime?(delayed?'Last known listings · '+label+' · Refresh delayed':label+(failedFeed||age>1800?' · Refresh delayed':''))+' · Confirm price on OpenSea':failedFeed?'Listings unavailable. Try again shortly.':'Loading OpenSea listings…'):''
 if(adoptionOnly&&failedFeed&&!feedTime){
  const market=document.createElement('a')
  market.href='https://opensea.io/collection/cryptodickbutts-s3'
  market.textContent='View on OpenSea ↗'
  market.target='_blank';market.rel='noopener noreferrer'
  feedNote.append(' ',market)
 }
 $('adopt-count').title=label||feedNote.textContent
}
function refreshPrices(){
 const previous=limit
 search()
 while(limit<previous&&limit<results.length)more()
 if(opened)detailPrice(opened)
}
function detailPrice(id){
 const link=body.querySelector('.action-grid a[href^="https://opensea.io/"]')
 if(!link||id!==opened)return
 const item=listed.get(id)
 let panel=$('adoption-panel')
 if(!item||item.end<=clock()){
  panel?.remove()
  return
 }
 if(!panel){
  panel=document.createElement('section')
  panel.id='adoption-panel'
  panel.setAttribute('aria-label','Up for Adoption')
  panel.innerHTML='<div><div class="adoption-label">UP FOR ADOPTION</div><strong></strong></div><a class="btn gold" target="_blank" rel="noopener noreferrer">Adopt on OpenSea <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 19L19 5M6 5H19V18"/></svg></a>'
  $('owner').after(panel)
 }
 panel.querySelector('.adoption-label').textContent=delayed?'LAST KNOWN PRICE':'UP FOR ADOPTION'
 const price=ethLabel(item.wei)
 panel.querySelector('strong').textContent=price
 const adopt=panel.querySelector('a')
 adopt.firstChild.nodeValue=delayed?'Check on OpenSea ':'Adopt on OpenSea '
 adopt.href=link.href
 adopt.setAttribute('aria-label',(delayed?'Check availability of #'+id+' on OpenSea, last known price ':'Adopt #'+id+' on OpenSea for ')+price+' (opens in a new tab)')
}
function expireListings(){
 let changed=false
 if(feedTime&&clock()-feedTime>feedMaxAge){feedTime=0;listed.clear();failedFeed=true;changed=true}
 const stale=!!feedTime&&clock()-feedTime>2700
 if(stale!==delayed){delayed=stale;changed=true}
 for(const [id,item] of listed)if(item.end<=clock()){listed.delete(id);changed=true}
 if(changed)refreshPrices()
 else feedStatus()
}
async function loadListings(){
 if(busyFeed)return
 busyFeed=true;lastAttempt=clock()
 try{
  const res=await fetch(feedURL+'?v='+Math.floor(lastAttempt/60),{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(12000)})
  if(!res.ok)throw Error('Listings unavailable')
  const {asOf,items}=await res.json(),now=clock(),next=new Map()
  if(!Number.isSafeInteger(asOf)||asOf>now+300||asOf<now-feedMaxAge||asOf<feedTime||!Array.isArray(items))throw Error('Stale feed')
  for(const item of items){
   const {id,wei,start,end}=item
   if(!db.has(id)||!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||typeof wei!=='string'||!/^\d{1,40}$/.test(wei)||BigInt(wei)<=0n)throw Error('Invalid price feed')
   if(start<=now&&end>now&&(!next.has(id)||BigInt(wei)<BigInt(next.get(id).wei)))next.set(id,item)
  }
  failedFeed=false
  if(asOf!==feedTime){feedTime=asOf;delayed=now-asOf>2700;listed=next;refreshPrices()}
 }catch{failedFeed=true;if(!feedTime){$('adopt-count').textContent='—';if(adoptionOnly)$('empty').hidden=true}}
 finally{busyFeed=false;expireListings()}
}
function pollListings(){
 if(document.hidden)return
 expireListings()
 const now=clock()
 if(now-lastAttempt>=60&&(failedFeed||!feedTime||now-feedTime>=900))loadListings()
}
setInterval(pollListings,30000)
document.addEventListener('visibilitychange',pollListings)
window.addEventListener('online',pollListings)

const initialView=new URLSearchParams(location.search)
const initialKey=initialView.get('category'),initialTrait=initialView.get('trait')
if(initialKey&&initialTrait&&Object.hasOwn(counts,initialKey)&&Object.hasOwn(counts[initialKey],initialTrait)){
 selected[initialKey]=initialTrait
}
function search(){
 if(initialKey&&selected[initialKey]!==initialTrait&&new URLSearchParams(location.search).has('trait')){
  const url=new URL(location.href)
  url.searchParams.delete('category');url.searchParams.delete('trait')
  history.replaceState(null,'',url)
 }
 let terms=$('q').value.trim().toLowerCase().split(/\s+/),sort=$('sort').value
 results=catalog.filter(([id,t])=>Object.entries(selected).every(([k,v])=>(k===countCategory?countKey(t):t[k])===v)&&terms.every(q=>!q||(/^#?\d+$/.test(q)?id===Number(q.replace('#','')):(Object.entries(t).flat().join(' ').toLowerCase().includes(q)||(ownerQuery.get(id)||'').includes(q)))))
 if(/^#?5000$/.test($('q').value.trim())&&!Object.keys(selected).length)results=[[5000,{}]]
 const matches=results.filter(([id])=>listed.has(id))
 $('count').textContent=results.length.toLocaleString('en-US')
 $('adopt-count').textContent=feedTime?matches.length.toLocaleString('en-US'):failedFeed?'—':'…'
 if(adoptionOnly){
  results=matches
  if(sort==='newest')results.sort(([a],[b])=>listed.get(b).start-listed.get(a).start||a-b)
  if(sort==='price-low'||sort==='price-high')results.sort(([a],[b])=>{
   const x=BigInt(listed.get(a).wei),y=BigInt(listed.get(b).wei)
   return x===y?a-b:(x<y?-1:1)*(sort==='price-low'?1:-1)
  })
 }
 feedStatus()
 if(sort==='desc')results.reverse()
 if(sort==='traits'||sort==='fewest')results.sort((a,b)=>{
  const x=traitCount(a[1]),y=traitCount(b[1])
  return sort==='traits'?y-x:x-y
 })
 if(sort==='shuffle')for(let i=results.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[results[i],results[j]]=[results[j],results[i]]}
 $('chips').replaceChildren()
 for(let k in counts){$('f'+k).value=selected[k]||'';if(selected[k]){let b=document.createElement('button');b.textContent=k+' · '+selected[k]+' ×';b.onclick=()=>{delete selected[k];search()};$('chips').append(b)}}
 if(Object.keys(selected).length||$('q').value){let b=document.createElement('button');b.textContent='Clear all';b.onclick=clearAll;$('chips').append(b)}
 $('empty').hidden=!!results.length||(adoptionOnly&&!feedTime);$('random').disabled=!results.length;grid.replaceChildren();limit=0;more()
}
function clearAll(){selected={};$('q').value='';search()}
function more(){
 for(let [id,t] of results.slice(limit,limit+24)){
 let card=document.createElement('div');card.className='card';card.style.setProperty('--bg','#fff');limit++
 card.innerHTML='<button class=pic></button><div class=meta><button>#'+id+'</button><a class=small download="CryptoDickbutt-'+id+'-transparent.png" title="Download transparent PNG" aria-label="Download transparent PNG for '+id+'">'+icon('download')+'</a></div>'
 const image=pic(id,true);image.style.transform='none'
 card.firstChild.append(image);card.firstChild.onclick=card.lastChild.firstChild.onclick=()=>openId(id)
 let dl=card.querySelector('a')
 if(id===5000){dl.download='CryptoDickbutt-5000-OG.webp';dl.title='Download OG WebP';dl.setAttribute('aria-label',dl.title);card.querySelector('.meta button').textContent='#5000 OG'}
 src(id).then(url=>dl.href=url);if(id!==5000&&CDBSave.mobile()){dl.title='Save image';dl.setAttribute('aria-label','Save image for '+id);dl.onclick=e=>{e.preventDefault();openId(id)}}
 const offer=listed.get(id)
 if(offer&&(!delayed||adoptionOnly)){
  const buy=document.createElement('a')
  buy.className='ask-price'
  buy.href='https://opensea.io/item/ethereum/0x42069abfe407c60cf4ae4112bedead391dba1cdb/'+id
  buy.target='_blank';buy.rel='noopener noreferrer'
  buy.textContent=delayed?'Check price':ethLabel(offer.wei);buy.insertAdjacentHTML('beforeend','<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 19L19 5M6 5H19V18"/></svg>')
  buy.title='View #'+id+' on OpenSea · '+(delayed?'Last known price ':'')+ethLabel(offer.wei)
  buy.setAttribute('aria-label',buy.title)
  dl.replaceWith(buy)
 }
 grid.append(card)
 }
 $('more').hidden=limit>=results.length;$('more').textContent='Show more · '+limit.toLocaleString('en-US')+' of '+results.length.toLocaleString('en-US')
}
$('clear').onclick=clearAll;$('q').oninput=$('sort').onchange=search;$('more').onclick=more
$('random').onclick=()=>openId(results[Math.floor(Math.random()*results.length)][0])
$('today2').onclick=()=>openId(catalog[(Math.floor(Date.now()/86400000)*7919)%5200][0])
function openId(id){
 if(id===5000){
 opened=id;history.replaceState(null,'','#5000')
 body.innerHTML='<h2>#5000 · CryptoDickbutts OG</h2><img class=ogart src="og5000.webp" alt="CryptoDickbutt #5000"><p>Accounted for. The original collection already had a #5000, so the next contract skipped that number. This OG is archived separately from the 5,200.</p><div id=owner class=owner-card></div><div class=oglinks><a class="btn gold" download="CryptoDickbutt-5000-OG.webp" href="og5000.webp">Download WebP</a><a class=btn href="https://opensea.io/item/ethereum/0x495f947276749ce646f68ac8c248420045cb7b5e/49272215164227341957529616276745060366364320606730995167344709402123468537857" target=_blank rel=noopener>View on OpenSea</a><a class=btn href="https://etherscan.io/address/0x42069abfe407c60cf4ae4112bedead391dba1cdb#code" target=_blank rel=noopener>Contract</a></div>'
 renderOwner(id);if(!modal.open)modal.showModal();modal.scrollTop=0;return
 }
 if(!db.has(id))return
 opened=id;history.replaceState(null,'','#'+id)
 let t=db.get(id),context=results.some(r=>r[0]===id)&&results.length>1?results:catalog,index=context.findIndex(r=>r[0]===id)
 body.innerHTML='<div class=detail><div><div class=preview id=preview></div><div class="row between"><button id=prev>Previous</button><button id=next>Next</button></div><select class=full id=background aria-label="Background"><option value=0>Transparent</option><option value=1>Original background</option></select><select class=full aria-label="Download size" id=size><option value=54>PNG · 54 × 54</option><option value=540>PNG · 540 × 540</option><option value=1080>PNG · 1080 × 1080</option><option value=2160>PNG · 2160 × 2160</option><option value=svg>SVG · vector</option></select><button class="btn gold full" id=dl>'+icon('download')+' Download</button><button class="btn full" id=copy>Copy image</button></div><div><h2>#'+id+'</h2><p>'+(t.Skin||'Legendary')+'</p><div id=owner class=owner-card aria-live=polite></div><div class=detail-label>TRAITS</div><div id=traits class=traits></div><div class=detail-actions><div class=detail-label>ACTIONS</div><div class=action-grid><a class=btn href="studio.html?id='+id+'">Open in Studio</a><a class=btn href="https://opensea.io/item/ethereum/0x42069abfe407c60cf4ae4112bedead391dba1cdb/'+id+'" target=_blank rel=noopener>OpenSea ↗</a><button class="btn action-copy" id=link>Copy link</button></div></div><small id=owner-stamp></small></div></div>'
 for(let [k,v] of Object.entries(t)){
 let b=document.createElement('button');b.innerHTML='<small>'+k+' · '+(counts[k][v]/52).toFixed(2)+'%</small>'+v
 b.onclick=()=>{modal.close();$('q').value='';selected={[k]:v};search();$('q').scrollIntoView({block:'center'})};$('traits').append(b)
 }
 let bg=()=>+$('background').value
 $('background').onchange=()=>$('preview').replaceChildren(pic(id,bg()));$('background').onchange()
 const updateSaveLabel=()=>{$('dl').innerHTML=icon('download')+(CDBSave.mobile()&&$('size').value!=='svg'?' Save image':' Download')};$('size').onchange=updateSaveLabel;updateSaveLabel();
 $('dl').onclick=()=>{let size=$('size').value;if(size==='svg')return download(id,bg(),size);let i=$('preview').firstChild;if(!i?.complete||!i.naturalWidth)return notify('Image is loading. Try again.');let name='CryptoDickbutt-'+id+(bg()?'-original':'-transparent')+(size==='54'?'':'-'+size)+'.png';try{let data=i.src;if(size!=='54'){let c=document.createElement('canvas');c.width=c.height=+size;let g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(i,0,0,+size,+size);data=c.toDataURL('image/png')}CDBSave.save(data,name)}catch{notify('Could not save image. Try again.')}}
 $('copy').onclick=async()=>{try{let i=$('preview').firstChild;await i.decode();let c=document.createElement('canvas');c.width=c.height=1080;let g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(i,0,0,1080,1080);await navigator.clipboard.write([new ClipboardItem({'image/png':new Promise(r=>c.toBlob(r))})]);notify('Copied at 1080 × 1080')}catch{notify('Clipboard unavailable. Use Save image or Download.')}}
 $('prev').onclick=()=>openId(context[(index+context.length-1)%context.length][0]);$('next').onclick=()=>openId(context[(index+1)%context.length][0])
 $('link').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);notify('Link copied')}catch{prompt('Copy this link',location.href)}}
 renderOwner(id);detailPrice(id)
 if(!modal.open)modal.showModal();modal.scrollTop=0
}
$('close').onclick=()=>modal.close()
modal.onclose=()=>{opened=null;history.replaceState(null,'',location.pathname+location.search)}
// Only a deliberate click on the backdrop dismisses the dialog. Scrolling or
// dragging from inside the dialog to outside must not close it.
function outsideModal(e){
 if(e.target!==modal)return false
 const r=modal.getBoundingClientRect()
 return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom
}
let backdropPress=false
modal.addEventListener('pointerdown',e=>{backdropPress=outsideModal(e)})
modal.addEventListener('pointercancel',()=>{backdropPress=false})
modal.addEventListener('click',e=>{
 const dismiss=backdropPress&&outsideModal(e)
 backdropPress=false
 if(modal.open&&dismiss)modal.close()
})
document.onkeydown=e=>{
 if(e.defaultPrevented||e.isComposing||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return
 if(modal.open&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){
  // Native select controls, inputs and editable content retain their own key behavior.
  if(e.target instanceof Element&&e.target.closest('input,select,textarea,[contenteditable]:not([contenteditable="false"])'))return
  const button=$(e.key==='ArrowLeft'?'prev':'next')
  if(button){e.preventDefault();button.click()}
  return
 }
 if(e.key==='/'&&!modal.open&&document.activeElement!==$('q')){e.preventDefault();$('q').focus()}
}
if(new URLSearchParams(location.search).has('adopt'))availability(true);else search();loadListings();if(location.search==='?today'){history.replaceState(null,'',location.pathname);$('today2').click()}else openId(+location.hash.slice(1));window.onhashchange=()=>{if(location.hash)openId(+location.hash.slice(1));else modal.close()}
