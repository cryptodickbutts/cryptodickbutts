export function makeBook({entries,catalog,D,content,activate,name,profile,esc,sprite,loadSprites,eyewear=optometristTraits,champArt,decorate=()=>{}}){
 const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-')
 const perId=new Map(catalog)
 const byId=new Map()
 for(const w of D.wallets)for(const id of w.ids)byId.set(id,w)
 for(const t of entries){
  t.key=slug(t.category+' '+t.name)
  t.races=t.secret?[]:D.championships.filter(d=>
   d.qualification.startsWith('Hold the most '+t.category+': '+t.name+' tokens.')||
   (d.name==='The Optometrist'&&t.category==='Eyes'&&eyewear.includes(t.name)))
  t.ids=t.secret?[]:catalog.filter(([,a])=>a[t.category]===t.name).map(([id])=>id)
  t.hero=t.ids.reduce((a,b)=>!a||Object.keys(perId.get(a)).length>Object.keys(perId.get(b)).length?b:a,null)
 }
 const all=entries.filter(t=>!t.secret).sort((a,b)=>a.name.localeCompare(b.name))
 const secrets=entries.filter(t=>t.secret)
 let mode='',category='',q='',secret=false,chosen=null,results=[],limit=32
 const at=id=>content.querySelector('#'+id)
 const link=t=>'#dicktionary/'+t.key
 const pct=t=>(100*t.count/catalog.length).toFixed(2)+'%'
 function owner(t){
  const m=new Map()
  for(const id of t.ids){let w=byId.get(id);if(w)m.set(w,(m.get(w)||0)+1)}
  const top=Math.max(0,...m.values()),names=[...m.keys()].filter(w=>m.get(w)===top)
  if(!top)return '<small>No holder in this sample</small>'
  return '<div class="leaders"><small>'+(D.mode==='demo'?'Sample ':'')+'Top collector'+(names.length>1?'s · tied':'')+'</small>'+names.map(w=>'<a href="'+profile(w)+'">'+sprite(w.ids.find(id=>t.ids.includes(id)),'tiny')+'<b>'+name(w)+' ↗</b><span>'+top+' / '+t.count+'</span></a>').join('')+'</div>'
 }
 const secretLayers={
  'eyes-red-veins':[18,19,11,6], 'hand-hook':[23,31,7,10],
  'hat-robocop':[16,15,15,10], 'mouth-bubblegum':[12,21,11,10],
  'nose-pinocchio':[12,17,18,8], 'special-cat':[5,27,16,15],
  'special-jacko-lantern':[36,26,14,16], 'background-denza2':[0,0,54,54],
  'body-cape':[29,17,18,11], 'butt-hand-print':[30,32,4,4]
 }
 function art(t,cls){
  if(t.secret){
   // Reassemble the cropped layers on the original 54px canvas.
   const [x,y,w,h]=secretLayers[t.key]
   const layer='<image href="'+layers[t.key]+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/>'
   const base='<image href="'+layers.prototype+'" width="54" height="54"/>'
   return '<svg class="'+cls+' prototype" role="img" aria-label="'+esc(t.name)+' on Prototype #1765" viewBox="0 0 54 54">'+(t.category==='Background'?layer+base:base+layer)+'</svg>'
  }
  const img=sprite(t.hero,cls)
  return t.category==='Background'?img.replace('<img ','<img data-original '):img
 }
 function extras(t){
  let html=t.reference?'<div class="ref"><small>'+(t.attribution==='project'?'Reference':(t.reference.includes(' / ')?'Possible references':'Possible reference'))+'</small>'+t.reference.split(' / ').map(esc).join('<hr>')+'</div>':''
  return html
 }
 const cup='<svg class="cup" viewBox="0 0 20 20" aria-hidden="true" shape-rendering="crispEdges"><path fill="#ffcb36" stroke="#382811" stroke-width="1.4" d="M5 4H1v4h1v2h4v-2H3V6h2m10-2h4v4h-1v2h-4V8h3V6h-2M5 2h10v8h-2v2h-2v3h3v3H6v-3h3v-3H7v-2H5Z"/><path fill="white" d="M7 4h2v4H7z"/></svg>'
 function championship(d){
  const url='#race/'+encodeURIComponent(d.name)
  const leaders=d.leaders.map(w=>'<a href="'+profile(w)+'">'+name(w)+' ↗</a>').join(', ')
  return '<section class="trait-race"><a class="race-title" href="'+url+'">'+champArt(d)+
   '<span><small>'+cup+' Championship</small><b>'+esc(d.name)+'</b></span></a>'+
   '<div class="race-holder">'+(D.mode==='demo'?'Sample ':'')+(d.leaders.length>1?'Co-champions':'Champion')+' · '+(leaders||'Unclaimed')+'</div>'+
   '<a class="race-open" href="'+url+'">View Championship →</a></section>'
 }
 function collection(t){
  const params=new URLSearchParams({category:t.category,trait:t.name})
  return '<a class="view-collection" href="/?'+esc(params.toString())+'">View '+t.count.toLocaleString()+' Dickbutt'+(t.count===1?'':'s')+' in Collection →</a>'
 }
 function pick(t){
  chosen=t
  if(!t){at('entry').hidden=true;return}
  const i=results.indexOf(t)
  at('entry').hidden=false
  at('entry').innerHTML='<div class="cover"><div class="pager"><button id="prev" aria-label="Previous trait">←</button><small>'+esc(t.category)+' • '+(i+1)+' / '+results.length+'</small><button id="next" aria-label="Next trait">→</button></div>'+
  art(t,'portrait')+
  '</div><div class="paper"><h2>'+esc(t.name)+'</h2>'+
  (secret?'':'<div class="tally"><b>'+t.count.toLocaleString()+' of 5,200</b><b>'+pct(t)+'</b></div>')+
  '<p>'+esc(t.story)+'</p>'+extras(t)+t.races.map(championship).join('')+
  (secret?'':owner(t)+collection(t))+
  '<button id="copy">Copy entry link</button></div>'
  decorate(at('entry'),D.championships)
  at('entry').scrollTop=0
  at('prev').onclick=()=>choose(results[(i+results.length-1)%results.length])
  at('next').onclick=()=>choose(results[(i+1)%results.length])
  at('copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(location.href.split('#')[0]+link(t));b.textContent='Link copied'}catch{b.outerHTML='<input readonly aria-label="Entry URL" value="'+esc(location.href.split('#')[0]+link(t))+'">'}}
  loadSprites()
 }
 function cards(){
  at('tiles').innerHTML=results.slice(0,limit).map(t=>'<a class="tile" href="'+link(t)+'" aria-current="'+(chosen===t)+'">'+(t.races.length?'<span class="cup-mark" title="'+esc(t.races.map(d=>d.name).join(' · '))+'" aria-label="Championship">'+cup+'</span>':'')+art(t,'mini')+'<h3>'+esc(t.name)+'</h3><small>'+t.category+(secret?'':' · '+t.count.toLocaleString())+'</small></a>').join('')||'<p>No entries found. Try another name.</p>'
  at('more').hidden=limit>=results.length
  loadSprites()
 }
 function choose(t){
  if(!t)return
  limit=Math.max(limit,results.indexOf(t)+1)
  history.replaceState(null,'',link(t))
  pick(t);cards()
  if(innerWidth<=800)at('entry').scrollIntoView({block:'start'})
  else if(at('entry').getBoundingClientRect().top<0)at('entry').scrollIntoView()
 }
 function normal(s){return s.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim()}
 function filter(t){
  results=(secret?secrets:all).filter(x=>(!category||x.category===category)&&(!mode||(mode==='any'?!!x.reference:x.attribution===mode))&&normal([x.name,x.category,x.story,x.reference,x.name==='Sanchez'?'Rick-hair':'',x.name==='Leeloo'?'5th element':''].join(' ')).includes(normal(q)))
  const focus=results.includes(t)?t:results[0]
  
  limit=Math.max(32,results.indexOf(focus)+1)
  at('number').textContent=results.length+' entries'
  pick(focus);cards()
  if(focus)history.replaceState(null,'',link(focus))
 }
 function book(hash){
  const t=entries.find(x=>x.key===hash.split('/')[1])||entries.find(x=>x.key==='hat-your-future')
  secret=t.secret;mode='';category='';q=''
  activate('dicktionary')
  content.innerHTML='<div id="book"><div class="bookhead"><h2>The Dicktionary</h2><button id="shuffle">Random trait ↝</button></div><div class="switch"><button id="regular" aria-pressed="'+!secret+'">Traits</button><button id="hidden" aria-pressed="'+secret+'">Secret Traits</button></div>'+
  (secret?'<p class="source">From Slowbro aka Daddy&#39;s original IPFS files, as identified by the project. These traits have no matching CryptoDickbutt and have never before been seen in the wild. Shown here on Prototype #1765 for scale.</p>':'')+
  '<div class="shelf"><div class="directory"><div class="filters"><input id="query" placeholder="Search traits, references or lore" aria-label="Search traits, references or lore"><select id="kind" aria-label="Category"><option value="">All categories</option>'+[...new Set((secret?secrets:all).map(t=>t.category))].sort().map(k=>'<option>'+k+'</option>').join('')+'</select><select id="source" aria-label="Reference status"><option value="">All entries</option><option value="any">Has reference</option><option value="project">Project notes</option><option value="possible">Possible reference</option><option value="unidentified">Unidentified</option></select></div><div id="number"></div><div id="tiles"></div><button id="more">Show more</button></div><aside id="entry"></aside></div><p class="source">Island folklore · Original stories written for the Census. Possible references are visual interpretations. Counts cover all 5,200 Series 3 tokens. <a href="dicktionary.json" download>Download entries ↓</a></p></div>'
  at('regular').onclick=()=>book('dicktionary')
  at('hidden').onclick=()=>book('dicktionary/eyes-red-veins')
  at('query').oninput=e=>{q=e.target.value.trim().toLowerCase();filter(chosen)}
  at('source').onchange=e=>{mode=e.target.value;filter(chosen)}
  at('kind').onchange=e=>{category=e.target.value;filter(chosen)}
  at('tiles').onclick=e=>{let a=e.target.closest('a');if(!a||e.ctrlKey||e.metaKey)return;e.preventDefault();choose(results.find(t=>link(t)===a.getAttribute('href')))}
  at('more').onclick=()=>{limit+=32;cards()}
  at('shuffle').onclick=()=>{const pool=results.filter(x=>x!==chosen);if(pool.length)choose(pool[Math.floor(Math.random()*pool.length)])}
  filter(t)
  window.scrollTo(0,0)
 }
 return book
}

// Matches the eyewear set scored by The Optometrist in engine.mjs.
const optometristTraits=['Ski Goggles','Hippie','Single Lens','Potter','Designer','Clout','Swimming Goggles','Nerd','Steampunk']
// Original 54px canvas layers, embedded to load with the secret gallery.
const layers={
  "background-denza2": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADYAAAA2CAYAAACMRWrdAAAejUlEQVRo3m2aedAe1XXmf3fr7nf5Nn0gdoPtxGAWoQUkhARCMGaPMcZmkxBIQizxuJLK5mSSqSl7JsnMJPEkmYkd0C7AYAy2MWYzGIQWJLCE0ALGYGMDZhFavu193+6+6/whYoeaOX919e2q0+fee86953ke8Y2/eDIt/LPjEKIkpD6chjw4gtCooHCqS1QNcpdIgt+aiERAJvXvXqbfPJkIToJKgo6Bdq3IQk3VimQTkwjNd4ipRR0zjHREqShcoJNJfEoUETSWmDQiKYiCTElKXVLTos86etJjKBD43/iNIvLtf+4iP/8XJ6OSoH3Dt2gtWkcWQEfDRAZTdgg+9UrGlN2jOM1HLCWJ8RIRIQr+H0sifugoccQEpFtXYG+7h6zKqPt+TnP9daQNn6PJCHkyXDf3QhySzOUcNePrNBy0nr2SbNPvUcuIufku3NLVqCAZ7IHVNUdP+SZSdj7iV4qS67/chzbekS29j/G7l5KSJgkYKRLznu9SZjm//HRBYghiBWQAqARfnHcpmU8ECd/Z+ARWpI84sMvuot8KZIRukTB3LkVJR0wK8+wfUSuDnHMfKbW44tyLeGj9U5QChs78O7LQoJeXeGUIsx+k4RRRQFq+gEoqThl7klfVfJyxyNAiiPDvZrSfJEt0RsSvvhrtJb1mmzNemEClLlun92FihohdpNJYoVl8zmWkBBL4/vonGM9BuUAi0B8SE8vuwcQakTRq3S1Utadu1LRsRmVq5LNXk5RCnnU/ZRYpas3CuRdw/9ZnqCg4YupfYmKbt/cspn/TpYQwhDeO1jX3MpE7tMqY9vbjGA9eZYioPxoUcMrOEXafPoT2UlB4yUghOfnFfRRSsm1apGEVTtXEmLh23kU0PCzf9iiHl5KOkeCgf+EqFAqQ7M8ijZWLqITGiAlSHCM1LYPrFzCqCkwS5Kmmnv04PaHpryy9LHDvxicZt4cx+awvYeIQv97zx7TTGMkezcQF/0pR92OzRLZ8GT0iDZ+z55i5VP8urz5qGkSNFhEmMsg9/OLUDERCVkcg1Ag3nfM5Kpm457knEKlH00pYugajFYkEK5bQ1YGeNgy4g3jhMOI9zLN/jtMjyARVGibOWYEIgn05DJeRdtB0b11N/8qrGc37OGrKX4Ee4sCuP0R7YPOVdIs2k8oBwrI1pCgYb3hCypGyS1RdPEeTTEAHS1AZlYams3gtSWi0jhASBAE6KjKhuHHO2ext5Xz/xw8TsgaCiEo5cdka3rv3VgYrgScgRRfjWxxpJ6ifX0ShAz4aKiMpZq+lEi2SyGjWDTrNcdrWQIKJ27/BxF23kEKDw6f/NUJ0Gdn2nwlyH+0NC6iFwcz4LtXN99HwjtG7FmERnPn2YxzWLeipAQ6b+k+0PCQJMuYUvqZnGsBBIEN7CQqBsJ6FF16Js5Z7tz4BuUB5ydSdFeNG8dopDXprl3BY1WVUNmkzhtl8DcREJTOs0bg5D2CiJQGlaONEIPMZdT5OFIogE/721bSW34YLFX3Tvg7JM7Htb7D6PYYeX0Sn7ZGzH6O+ZTlDTlCuWYY3JX1OoZJiw4lzCC6nEffx1s6vERln1ltPsOvoebikCTF+uCElEATXf+Yy7n/mESY0lGGQqdv3441BUvPap3OaYYxoFe6FKzjcKSz9SNmgM281IipUmgShBzQQgIoOFSzCaEQyDF5zN1omxMpllLLL8JTlaB3Z/9IfUtSjsH4hrvDIWY9iYodmJ6NctwiEJ4oMj0BJj4r9HDHra3jTQAfPlPc2o03gvbZi5rYR0E2alkM5dtV5F/Pgs0/gVKThFSe8+iuaSfHTUwcIImJcJH/2WmxKCDVMmLsCzwAjxtOMnqhgys732Xlq/29SuPCwN29z9ILVkAS9dddgRYP+M/4ZEyYwKmff9j9lYMN8SmVQUcKchxE43MLH0XhMDPSMoOkiR4w9wSRfEFVJLS2jW/4SdAeRAhuP/wz9lcUpxRunDGDTCDrJxP3PPk6Q8IlXa0glbTuJV05LTKSayU9/HqcaHDj/QQpZgm1TaUWlxpm2raDWCZKjbQc+cvPofPlbHN2FWivqlVeR4Wid8Q1k0ry7+48h9ZGFESwDuFn3oxD0ZCS/5UHyrObAysUIFUhCIRMMlYKXjjsPa6Dz/H9CRsuYVtTaor2glgaNw8sKwuChFaubTabsKOnrabbPPIqGHyXb9AW0yIhREs/5Bl40saFByxqOffkDmk4SzShvndzCkSEAXQvSbetoOogm0Vu7iK7MOXba1xBJ03KKkR3LsEFRy4rcNRif+xjQoWEl6vZ1GCJp+TIKShbMuYLvPvMox+1/miwKpFKongDpqVWi6SJ5kGTKoe0AKQXqZGjRRQftmL3R8vMZhkbq4pkge/5G9ud9tGatIgnBgUaLvLac+FLANw/QHwq2zxAc7oBuQeeP7sAnTbMLZSao195ANxMM+3FE9Lyz6ys0PDgheM8Mc+ZL71HUXV6ZegTtsB9t+3C3rcCryMSqm9HCs3Du58h8opQKHT1bj78E7TyffM3zi0/nJB04oDNETGir+OQr+1CiIhPDgERr4XlxFrTKUeyOq7E0KWM/rTNXEkSDcdlg9tb3SdJRmJptJ32c/rrG1CW9W+7Da4lcfjPNUDOiFcpKMt1Dy5q45Sb87IfQyTOatcmjYOqu9xmsBTunDSLkGOOigbl1HdEIBr5xIxWexfMvp2kjK7c+zif3PU4zKYa6kff62kQfcHqE4DLmv/0MWhq6uSMlzUsz2uR1wAuJtr7JkIfOtkvIoyKe8xBtp3m/L6NVRU7aOUYuDT+bMpmirrDW4ZbdRbM0TNx7M026VNKhYkEjCaQsKbfcgIgFlTVEURG04swXKrxMFMny/MxBUqgpRU4jJrjzBnT07G/ADbMuJUnP2p88hUuCPCh2HfsZLIEZOw5SREXhM3pFwovIjuPmIYKkziqadQ4oZIroTFrSCxdj4jC9OQ+RpGVvo82MrR28CBzmPTum9SN8Qi25h34C1brr6cQ+cjlBCMMosZe05ToKF7BZpN8XHJy/nJo2J77sIEVUVvPGqQnpC4r6IGLLF6jDMP7cbxFNJKsSS864lLZOrHvmCVySzHj3hyAko0Wgv1PQ8F22nVkQYmDmGz/GxIyY+piyo8dhokGtDY1FK1Arl6KdyOmoFo2z19LNE9O2Q+IAKnTYM+NYcuEQLiNkB3BrF1AJR1IZKdtH8dR1KBlQNKhSRu+8u7Eix6ZESZO5L77NUGjz4vQ+tDjAuOpn2Dv8hpuw+RDZnDupdaJpI1edfzlCGf5ly0NYrzhp74/IY87uY87HVfDxn4/RDIrBWvN+YQlJ8vox51LJkpiPs/HkIzEhIlCMZaBNSJRnf58xLZjyiqefHi9OzemvB/DxA2rZxmYVWQjkjMDGm6hFAyUcVjdQs7+DxCGCQnlJVBAkDKQJdkwbplULenoE7GEMhAq3eQHagJtzD04ohmrHZ8+7DA9899nHsMERyBFB8pPjzybQ4ORd+5ChZMesIxmPFef9YisFlhT7ML6kXSuE0OTL/pk600yqIlqmxO++khjuJibFg2yZNZksdejpFlJ0yJyh5Us622/C+8l4PUQ6+w6CBOEDKmlSMmQhkm5ZTZ9MsPJG6qiRStI1kqYdRqQJ9HOfx8pEZ973aHmQLnDFBVfhUuIHm39MSSD6Bmd88CgmVvTZxCd31ugIO2YOQPKc8c4zHObhsU98hkp9wEkvBn46ZZAijZKXGWnVImoV0ElIjqn3sfXMFtoNE62ikTRKHaS36RZi5nHeoyLE+X+PSwWtWhMJRC1o3LiKjnHgM8rMU65YjNWdDxNZU/hIvvkCxvI2TSLi7IfRPhBSxnXnX4hL8L0tj5G8Q6uSue8/jRaw7ejPcaDZIOT7eP/4NuMx0NMaU/ax6YSZaAtjRcFrp0QklqKXMa4T5hBugRbA+jOOxXMAoibJinLL5/FpiOLcOyAOccBI8qgwwdLvNSxdQ+YFIQuApPjmMpyuqXXCiIh2k/Cqi9l0PY0wRi36iHO/QzcEZCrIU8k1cy/Eq8QD6x+jVhk6WmI6kvXHnUvm+4hmnLnPTTAUG+wfcGjfZvqb3yPXfVTaolOL4079n7y95w9o1IrytjX0J+jIQx2+DgR06tJfNZFb5tFTR1J4RXneP5HskUwUFSrB0MJVOCXx2oMw9O5bQOYTUUhKEcmCIRcVraduRXGAKgMTE2Pzv4+JhryaBPIgVld8Yc4VCGF4YMMjeCz99n3KzbfTpKJzziMIcZATdyZCZthzikA7wccOPMyAb/D8J+aQV4b2zP+GVJMOtVNZRUPAxNobSaRDgXkJA7XEP/d5dOynOudBgj6ILAvs799Jn5foCAhBWnE9IauwSpHbgFMRhKS56Yu4GOn3CVJO76K78EEio6ZhM3oq0RSjXDn/MiLw7ad+iGwE6lRQCIfceD2aBn7OveikDx0RKvLGp9pI7ykLw0CdsemE84iVoDX972inNu9s/2OSK8mW3UsQiczX+C3X4875PjrDIzZfgZRtxubeQyPsp7XwSTAHwDco115NiaAnIEsBueUKWkEgosIAKgWsbJDNWse4GSSPAekdImaMZIJhG1g4/zJiSjyw4WECOQmHRVHwJn7jl9DqcNxZa7Gqxyk7S4QY4GcnS1QIICTTf7kBZ3oMVjl9Z3yTphe8vesPEHI/0EYnj12xhCRLMplwRHSlPTpz1LO+hUHQXPggnUagWreUhuiQPXU1UiYSAh0zIv10z7uXf8NQlG/gMoeQPWodiVYx/Z0nsBSAY+txn+XuTT9EkbBJkYCMCdobFjFuIEuJX8/7ITO2B4KRaFny5omDuOSIEj71/rNU+ThvTL6K1oy/JSjFu7u/jBMVyrVoL7mTlBJVbmlsvPYQ1ilLtLAtJuY+w0AlMEuWk7JIb/VN9DmHeeb3ccbj534bkzI6SlAaTwhtcln/Bj+c9u5T9LShr8oIZoJoM545cT6H9zySCdpxnCrlJClpb/oiVRrGkWDmM3SzDzjrRYvB8bMT+2mkkihBOM/HxjZylLO8dszVlPIg+7bdDvJQjlfKk3uP9JLxFbeRpX0YF+mdcx8+9aGbUSN7nmzxClAwsm4xg1ZxsFVhPrOCOkv01YLxNImZ7z1IT3hMyMnCh0uWFJ1m4p3Bcym1JvMGl79LXlWIBMlJ7NZbUZRkXtHRDSbOfYAs5Zy2632K6Ghbx64ZA/S0ANuHF+/S1sM065r1n7iUBbPmcc+Gp5jIBXnw/M6uMX55ygAJQcwsLQLqmYWMFoFmKqgo0SJ6uOVukImDa5cCngN9NcIejoldZr/2JOOZIQ+OZojsPub3AI9MGZWuUQiyIKhVCcLhzTiNp/+U2ozR8iVBgomCD+avp+nH0TJyxq5RRLA4BK9O6SOoAVKYoN+O0xMFg88sY+y8B/npMZdyw6yLaPomVVbTbxXjsqBhG1hZMrzwUTrrbkdQ0udHSbM20CMBEZ0kIEt6a24mZR4RIsbmTH/7YbrNmkHf5qcfOxfjNFaPo2JJQBNkTV+dkFuuZzyfQCdDn4+kpPHakp+9khE1TMtGDuQNTnvR0xI1pZLsnNZPX51RJ0eDSLzhn6jXLqbMcgafvhZvDnXihYuoJFi56QFwngl5GGftfpNXTj0SZS1WdChCD7Xxizg9SMspThh5lB1HXYQudcSvWUqWarJS8F4757y3fshQaXj1qEtxwxXJ56AsTd+gNJa09Ur6nKNUGmMc2ex7MWmAMQJ5SgQh2KcL5u20RO9xItJmLy9MHWbYKkZrgU6C1o3fYjwDf89ChuoJxNO30DGaNPs7FDFx1fmXEAX4TFHKYU5+6efsP2kyI3mHfMH9TNx9I4c/8wUILcK8BxjNKwSJ/hq0igkpwUTFvkIy560nOaZnWP/xudQig1Aw6cyvU8SK9176CioFwqzvMyYTOoJLkZgUH5gWZ/2kSxQleVJEtR8RC14+vWBS8EzEwyjqRFi2BoTAlEOM9VXIO29ioKqoti5G6hb1vOU0neeq8z6LTJG7Nz6G8A2mvvo27VRQ5xPIOEC9Zglt8S4x1ZTn30ekZsbbGxlOAqciGsDg2N+vOefnT3Gstfzo+CtJUTJ81lfJa0MjwS933UKkRCVBZSSDdaRWIEPGaT8bpZdqBkWPH884nkHbQQqB8Akda3rL7qHPGpKIeAPFnQsZMZbB2CBtuJKkx9B2EursFejacO25F2G05q6Nj5NEpFaWrNfi5ZkT1HGYlu0S8jF49o+wWeMjAPdzx15AVzm0SJFO0zDj509zeAlPnXANk6f9NUp6ChzvvfhnkCRGBA5qyJ3hzF8+ilCS1w6/iF5Ws+fT/SQRUHGQ5EbJooYl38HpgHGgpKS7bgG1BuMVDQKCRLn5CpB9cNYP0KqkIzS3zLwASc7dmx5DBI+TkU/t7PCrWYKQ2ngZCVmXfNPtuJio5j2EDPY33J1ViiwktEAx/fUfcXid2HH8lTRm/lf60yhvbP8qQUT6rGNvn8EEzexfPcFwCaFt+cXw79HTgaY1NJzA3r6O9OGpnQCbaczy6+kpRwiT8KoiT2OYzYvQXuOKDHPWXUxk/QxEh3UZS+ZeQtVosW7DD7BATx3FGbtfp5kCQbRo1TlK7yVuup0RPUjf3H8kii656+NTI48xZANFnfBSIvaPvpW0dHSl5JipK2g5y7s7b0EIjwgNauCMd35INArlBM+fcDmFr0FJskUryQRYBEFE/KrFHCKZQIiSFIeQ8gBR9Iibb6QQDh0DnTmP4lNBRhcdc64/97N4AU0fueO5H9EQPYgtjnh9lMI1eeskgUBSmR6NZy+lqwZozP4utfIQC6a88xR14Xjp6MuZfM0dlGsXo7UI+JBxzLT/jQ6evTu/DFSEmGOlZdbbT1IWmlePuJDMRfLr70QBViekLDiw7lqyADKCSIBwyMQhqpeDtJ6+jipzeGmpZz9KjSFQ00qB62dfi9c9hIC7Nz1JFIk8RA6YBqe/dIB2yHhxWg6uxidPtukGKj2AnX8/yYJKmtwppPA8f+xlNMsuwkuCkGiR4IhZX6VwbfbuWYaNGQUThNTm5L1PkGWJ1wf/AzElipvXIWTi3XsXMWQjpvZoXyPQVDqCLFH1JPItF9MXMkqTSEoxMee7FKGJTF0SoETOtXMvo84DD6z/EU4J/IdXNOHh9G0D2KLg5ye3sMnjlEWvvxlfVIhZ91NUHuNbjDc8U/Y+QpCKvjKHJOg046G2RSUQrsm+l5cinMQwQk9O4uT9P8DLyJ4jLkPXjnzJt5BVYOzbi2l5hdUjdJXmpN0RFQVDruT56W3S1vMxYQA77/8g/fGMKMixpGw/KgzzxXkX0ETiZODbGx4nRk/DScbzRJFKPr5ngMLs51cnNUkRhuvIxI7LyYUhzHqcRu2pb/0B1eorISi8SOw4bj5DZaKUFaxYTKki2uMxURFlJAnNmGly1luPMOAim0/4LBk1jVvvgxAZvXcpjoqW62fyzwZph8Trp3vyALVoooOEs36EFRBSwOhDx4NEcN2sq5AqYZJh3cYfkMioCDRFzpjpY+rOt1CxxSszHMEPgbNI3cNqjT/7cXpWYkKid/s64tob6RnJeW88xk9OuJQ+W9F74XLsufdhQg8YQnRGf5USPbwURNHgzDcfQ8XITz52MYaAjQ0aqcfBhiSrhzlpz0GaaZwQJK+dNohKkqA8TasIt6wEDtVdl0H415tYNO9CKilJwfPt559AhESUgnGdY2PO2dtGMMISYsar0zsUGxeQnfEQH/QZpr/9NHuOPpuIoWU12ZKVjLZBf+NWpr7zCBt/Zy5DNWTr/yO9ef+Co0kQGcPVOGLs4C9S0BEdFE07zkRRUCpNIwYaVtLNDc73M233fjJX0iCx5cw+mt2Ab2rMTavwSMaKSOubixDpUFW08lCLHiVEmcgdeCUx0dHRBbO2BaooaMq32TWjQPkCvelWoiwZ/cyDzP7FRsabJb/uv4QgAo1F6+hqQ7bqJkpVE7ynTaD3kyvh7EcQAWo5wMxtv+aV6QYNERVzkvCo524lnX8v7TqnGRzjbc8pL0SS2Qsx5/mZ/eShpvAJbruLTCrKNQtIqUEhS0SKWNoUchwTcxI1mprgDiOliEwderJF25XsOU0i5Qhq85+Qrx+jJ3NM0IzOv59Zbz5FiImfDl9I6SNDC+6lMgl714JD1TBIMnqojTcwKAwTATracPq299gzU2PdIFqqQOFL7POXMl60UVHTECVvDLS54Pn30Aq2n3Isg36CKnhEKpA3r8KrRLV6ITJpFBPIMInSWI4++R+JOpLUBDIO8u5Lt9ESXQIZyrXIzCjZ1s/jQx/GS5xMuLnfwxvPPtFi6tvrMSnwyrGXE1NkYOFavA5Ua5fQVwac9BTqIG7LdajYRzjnu8ggmflSh90zDMIV5NEiJkZfT3LLFaQEbu4jRDWBSw2mvhhBVOw+bYgMi44StWQlXgn8yhsRImGCIApDKSVHTvkfJJUho2HsxS/htMfIMVItaW25mo6OFLaFVwKTEtWcB0lKA46RTDD39fXkwtPVJXuOuQIVIq1lqwi1xK5ehDOCZvB4YWisv5xuXqBnryHZAU782V5e+/RkopEMTvk6B3d9Gd0VTQ6rPPa87yE4yL54AvN3TNAMv2bTrKMogsM6RXbTKqQ21KtuICpDVit6UnL06X+P1SNoWhzYsQwVAzx3I42wF28SJjawaYgw+y68TXTyRDANZAzM+uXjZFFhAaUEW467lMJZlI1M5AJxx804CVJ2MXjs9usQtoE3h2Fnrqakzek/fYc9Uw/DpRrjDEo4ZKoQ5YFfpJ4JFE5T6Ta/+/Iok+y7vDjldxCqpN2T9G5fSdCS5jeXMJFJhG8yeNZ/gQhFFPS2/QHp+SuRDixNougQZ99PUv0IUZOlLo4+ok6kIDlp72Ok0GIolmz4+IXo8CHTH+CGuZdTS7h786M4dYjLlrGgzEbQvklKBqtg2u79tKqM7bMk0fcRU2J45t9SpIp3t30NMTH6coqpRdCRT+22tO0Btk87ClSJdC2Km5cjIrhVC7HZJCZP+RuUyxGmZO9LXyLbfDEp9RFcQTrnPkw8VM7jbWsoaghITAqoBE573Molh+72AkQwXHPuxVglaYeINdCs+rlj2yoaLicIT89IshTRvkUtIp/e06G/PshL049AYvGxn2gck6b/A4TEyM6v0Kw9onfgl6nSkVN2CqzyvHK6wkRPFhStxWvwKWLXLgbh6D/jmzS95c2dX4Y4maH1s3G6jT13HYWV1FkfLF1FSIFGKSnvWoLEUyuJABo2sr8JwxXccO7FWCERUrD2uQdRzmBlgaRD4QYZKyr6beT0lxK9D5V3MsLOqRJkCxk8SdUcPvW/k9JkWozy2q4/oR0UVtXoUkpcUZO7wGvTDDZKJDmthSuwKtFdeSsNkWjMvBOi4M0df4VKNZnvYHNNOfsBmlbilqwhZYFWJWHlYpxMeOMJIUHyaCm58sJLyC0oD65puO/HPySoQHKeIAWTbMmkNyOFHSMBLrZ5bUZAyg8lkglqMtqhon3WHeC6IARj226n1o62E4jbVqD+9Ua0EJ6pWxOpNY6uTyBmY/QvuIuxZoH+5hcwOtKe/r9AJEZe+AukmCCgiDIwPvchJi24F5E8ZTPCnTcykSCJgBAChWbJ7IuwUpCjyJPhO5seppIeL8AlD3iELDhtZ4+ejrx6+iBNBz1VkQdHkj0y18JLgw6So2b8A05YJLB/x19h5SGhTJ+XmOvXkLJIKQRayBotLbs+PUhH7KfpBqk1pBU3QOzghIeUGNv+J0APkkQR8QgmX3s33Sa4FUswREJKBHGI7Vg457NEAt4kvrfhcSp5CHmyUYHMOP2dx2kET1dpth9/Pj89tYHXiqx2mJu+TSPCxH2X0FcXdJRj8rQVOOMgWkZ2/jkyJSozSts1QDvioruR2lCuXYpOEd2smrx8aoFVgabXNBeuppMnTKwo5QBHnv5VCK1DTDwOkgERad18PzaT2OWLkSkSSKQkkTGxaM4lJJm4+7lHyT30SMgkUEnwqfcfRaUMheQnR1+I0oJsTBF/fyVtq0hK40xFvXwhwibMrLsRaRScZnzHl7GyouG7OBERvoG4eSVNG+k2W3RWfYE8OXpKoUvlESknc5IoIuP9AXHnzYigkcmhlePdHV/BxIok8g9lsxolA/aOJeQx4qUAFCIqrjn/YtCG+zc8TIoCq0BgOPOtR5kwkoYveOmYC0nC0e80cclarAAZJay5iQkTfyuDBca2Lf2teBQQFFgy5NLVDEVJlBnj6xb85huXDCZIxOq/3Z2uXvox0BGSw0lxaIBAEp4oAzIZwEM6FNi/bTcVElYL1IdKoyjCoR8UgihAJoiA8hIhI7UOJCERAQwRqyTiQxSmbaGXJdT/T2D8oQWg4SWdDFo19HJQESS/nYwUMr679g3+Lx036D9l1qwOAAAAAElFTkSuQmCC",
  "body-cape": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAALCAYAAAByF90EAAABIUlEQVQoz6XSPUsDQRAG4Hf39m53c3qKip1YKJYiRDTxq4uiCTEQLMxfFMFC0gs2KuJv8KOyiEK8eHh3+1pZnRFiphyGh2HmBcasTWs5FrClDCvCctDucM1E/8PWraQ7bJH1Diu+GR0pm2mWbcS8ccKyLXEjnBgNqSrDnUDxq3lMNlpctVMFQA29gdbUqUbiJ7iuNSEd8HJ5Be3NIZCiMF/oVFXIEDEu6m2ELgacwnn3BsvUWEGE7dIjHgax+BM6kBGXnIcKDPoyw4zT6PkJTsU8SmmOXfWKu/StuM4PtO+HTJmgmy0Ano++BqJE4sN8IksmcaSfIahwn/R+RQBA7GnDs3wRATIIqVHznuA5wglAUsIpD7fx+1Cg+NpgdqyEfgNj0mSf719ocwAAAABJRU5ErkJggg==",
  "butt-hand-print": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAAECAYAAACp8Z5+AAAAOklEQVQI1yXKsQ5AMBQAwGsTC34Z0X6whUgjPEPnOxBLibaXgHSvNb7hMj7JYaaPPc66BWSI/Jpaxx9P+xXf3YuQ8AAAAABJRU5ErkJggg==",
  "eyes-red-veins": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAsAAAAGCAYAAAAVMmT4AAAAqElEQVQY032OMU7DUBQE14JI5giRLKfLrSLFiUFIbjhPKq4DIq5yDYgcx3Y+z/8NhZu4YcrZKVaSFBxwIEZ0h9uk+101eTYvBGB5auieX6G/IUmYcQHy2iAAbqgB8s8bD4uU7AjuIEm23bH6uqLHBdlxxEcQbrRE1h/n2YUQG4iQ12cII/gw7T/7ir4oZnHcvIENYN/Q/dIXJYn+oS0rxqRVaqme3g/JH0xNkOo/ZuTiAAAAAElFTkSuQmCC",
  "hand-hook": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAKCAYAAAB4zEQNAAAAy0lEQVQY002OMU7DQBQF569tFFzRoJRYwbLXQgoiNEgUFLkGJ+A2HCYldDQcAAshKqBKkSKKiOL1Poogw5RvXjEGMD/OlcWAczuioLNDHpbflgLkQdzdzLg+HxOccXu/ACAF2GQZz59Lnr4+SDDWByOgw/hlfpQrySIhJDyuNsPO5WwqgNKfiP9cXZwJoK4mg2h8KQAXBVI/iLoq9NK+4n2hdL3dAj2pM5pqon1FpA9u//ZNKYVeipJiJ1+fCvir9WUhMwcY7du7AfwAXTNNITsI7O8AAAAASUVORK5CYII=",
  "hat-robocop": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAKCAYAAABrGwT5AAABkElEQVQoz3WRvWtTYRjFf897LxiSGC0NThalBm1jauNHolMHd3FwEYN/gf+RS3HRzQ/o4CAOhdKhtI0UFAJKNIgWvVEjrblN3vc4yE0R9MCznd/h4RzjHzp7qaFYIIFXIEQRsRcGvHm1YfxPc/WmNna/aS3pa/1Lond7XpufB/qwl6q77zW32FDm/SulUm/oVqvF7uAH/SShVq1RrVTITZ3gau0MvZ/7TOdz3FhaotPeNJeB5y42dfNOiyPFIuPRCAsimPAmgoQzR+99j+/DAx49W2G+3tQERh6cYWY4IBiYQBhGSggxEZ7O1ja+mCOYZwKPzBE4POQAB0TIHDLHCEcwaK+uARADVBcW9fD5C9IQeNvtcrRcBomTMzNMHztOsTxFMhgwe2qWTn+bYOEP/OnJU63evkfl9AXkx5w3h2EECQwcLvufsQM+vubx8n0sa7u2cE3X77aIiUiSr/xKU9LhAaVSiUKhQD6fB8QwHpELQs54ufzgcKr5y1ck77FJpiEJM8iGlYk4gAuBnZ22/QbwrbU0t8GsBAAAAABJRU5ErkJggg==",
  "mouth-bubblegum": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAsAAAAKCAYAAABi8KSDAAABEklEQVQY01WQvU5CQRSEv927l3uhtveHxMLSd7IQETXSEmuNJqj48xL6KDZQWWiCVjYmEsJlubtjgUE43WTmzMw5hqW5YkM5kbGBaQodPzTL/ALcUldzv0FpHS5A4QzVXmtFDECPTY0OzzU67kplkCZB8kFfpz2tOHftlpp7DWLmSL0oHQQLUZbqRQN/8kD2OE+wmEjS/yCdCKJIAmRTyMsI7XtIQAc3AnAuiHIwxEUDEmZ3HRwYQWFLcg9YKFt3coVJKF0kDN7IYgJuvoQgjwafR8LLJ7XRszEAl+m2jmo7mAhJ/D/IJ5GKTzHF019noD17Ndc/fWT152oQ8F3JFsKVPwOc1epaK8QMGDvR8e8r/C9pUoB+qzpYhgAAAABJRU5ErkJggg==",
  "nose-pinocchio": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAAICAYAAAD0g6+qAAABHklEQVQoz6WQTUsCYRSFnzujZiZZCw0ptULHz4X08UNahWWYhS3rR9Wm/1LQQly0CKOggQgqWunMe1uUA4PuPKvDPdzDw4F/LTVTyhyyJsazxvP0/Cm6m9TWw6XG9hMhql4lp516boq016hop5HTi1IxnMV3VvXs7koXm8kgaNWrgW/XCoE/rm6GnrvOVrgssRcPDt1ycYripLShp6W1mTu2nG2NAJw7afV+BKmmFDWIftEuZ3VBDWLFUDMCRlhEZ05jYjbSquT1wMmSz6zjui6FTIaxWNw/DVleSfL89k4hmwZRXtwP+p/f3AxeZVJy2HD0tv8oAnBUc1R0hMGA2IiCbQy+LfhEiFoGzxcixsO3PJAYCd8wsoXrwVAAfgHauGWrObVsWAAAAABJRU5ErkJggg==",
  "prototype": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADYAAAA2CAYAAACMRWrdAAAAAXNSR0IArs4c6QAAAa1JREFUaEPtV8kSgyAMlYv//7t6oSMFJkZWSVic9FYNkrckBLV99Kc+imsTYKspK4qJYpMwIFacRIjiNESxYqomCRTFJhGiOA1RrJiqSQJFsVoh9n3X53niZd2IZNnoAnUcx4MLpcx2LHv2YFBrraMC9wJHzV4SlEPbAxw5sCt5rJgFYnBd71YDZvznEnfgHCj8n7vWKBW7AUPqeBWBepR7PxtVbRvPxPuuAe24uhWtSL6GHrW2dPNItfqlgcWsGrBmqsacpV/X4euFEQAU55j5RuuR0AXYlSQ8BmAzsQS5PDwxywILdU101jWR3rQ4YMegFbFiqIn4icRMyP9BuXlYZgfmQEEwoc4J41pt2MxKSQOBIxUerx5XDSK1ugBD9ooe2iCOxEUkHymttdz4RmFBkgJNJFp0nsH1lKC4rOjyDV6jY8Mx9TWGy4p4IIb7kEwWWVvnAhrexwAsDQxfOv3IZKVsngVzhHNY8dY4QFOIPc/l+Oo9BzAjCsjmVl+R56+STy3iAkaeaO0HBVgtY6PjRbHRCtTuL4rVMjY6XhQbrUDt/qJYLWOj4z+r2A/eZME329JabwAAAABJRU5ErkJggg==",
  "special-cat": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAPCAYAAADtc08vAAACGklEQVQoz4WSO09UURSFv33OucyMDgr+BxsTEzXRylYLTWzIIERLY2GjiQUamHvvPHhkAlSEX2AChIQohN4/YWdnYwUImfc9Z1sMGSAQXeXJWSt77/XBOY2XYuUK3Xw1e+X7BRVLsa7+bmpxcv7C59HJuq79OlEztXBliAAUJhNdSj8RyGPGPXMfU1qMkA9NqmmdzDkKxR7x+wWOtipyPsAB9JwDY1AC/o+QxjUMAQWEQJQBmaWHvTSBASj4Nl4sOeligiGYLorhWtYiiPvn6mZ0KtFnL0oIGW9vF/BRl1w/R6QZb+4U4D/nM54CudAnF3L0A4x1oBsdgUBTLEEA6YEa+q4/NN6a+KAAzvoD2lZoGc/aT8+77zvku8r68wm+/DCYCFCHQciHQB8oTs1osrpEXay6k+2G7Lsbms/g/qO7rD+ZxqpHRTFWgICIZeZzSm2lThXVfnB0jjNa7vqghfbGnHwzh5pZC3J56b29PSppjJwo5WQej1IITbxGgwBer+jE08ds7u5evpLCYj0BVXzmwTqSckxkOnS2lgcdiXZ48PAeXRMhQ18YBgSveJSktkC1EhNJxvHWsgxByocmPlh29r8OPAqLlRT0DLpqkiIiGEA0nJE4VirrbCUFNYwEDwiVWhURpVyeO2XRUk2SgcN7RswZkQKQny6roUtroyGc1hT5jMPtFQEYf1nRTNv0ZAwnBzQ3G8PR/gL3suvby8p1ggAAAABJRU5ErkJggg==",
  "special-jacko-lantern": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAQCAYAAAAmlE46AAAB/UlEQVQoz42STUhUYRSGn/N992fGGZ2IyiA1LEQn2iqV0aYgg2jTrhZBBBUmGhFERFSryMgicCFES5G2QVSLltUmokLUjUIqNAspaRzvvXO/48IirUTP6pzD+5zFe15Yr1pE19X8XdnGnB4bOaH5hnDjcG3TJj38tEtpZeNQpinUQ9cPqtfsrwmZ/y7VY358AXF2zeOycjjn+1pIHIIhtgkmtQghhgqK8mCF3vvdXPDRwXvtIAu8fDHF0a5WRMq8fj7DkeNtqAHt+6ADbhkWgIs21MH+dvTjNJPjMTtbarBeBVJLbFJmx2KainlMsZ7LN97xMEHM2bBWB+93En2e4utEmaH3s9i+A0SikApBVGDbXmF6tAyf5hi420GvBGqyiQd2DqMexoFgwKSk4qiEQGaaO0/KVI0FVTSokNoETyQGLL7zERTFgXNke/ch3ndS18kt+4bSFwUEScFWvT/mJDYitj4B0L3/GTVJlYrUEntvGTrZjJP51S8zLJK6zZiqw0sr3DxdJJdUuX1mDzX6k2sdW0kCyCURVRHQHBZddrXH87X/VANWhG+jEdvb8qjEGCJUc8xOlGjclScNAq4MT/IoRgzA42oi3SMlHAW2FENezfxgUTI4LTA8VmLH7nqibB1Xf0H/xOi8zWuPZBSghzrtZTmrfRi9ZHKrcrsECj7H44OM3nQAAAAASUVORK5CYII="
}
