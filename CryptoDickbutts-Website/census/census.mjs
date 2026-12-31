import {mountChampionship,decorateChampionshipMedals} from './championship-art.mjs?v=3';
import {createCensus,TIERS} from './engine.mjs?v=citizen-titles-1';
const $=s=>document.querySelector(s), content=$('#content'),fmt=n=>Number(n).toLocaleString(),esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const get=path=>fetch(path).then(r=>{if(!r.ok)throw Error('Unavailable');return r.json()});
const [definitions,snapshot]=await Promise.all([get('/census/honors.json'),get('/census/snapshot.json')]).catch(()=>{document.querySelector('#status').textContent='The Census is temporarily unavailable. Please check back after the next verified update.';throw Error('Census data unavailable')});
const D=createCensus(catalog,definitions,snapshot);
const COLORS=['#d8e8d0','#d5edf9','#f8d5b4','#ffe59b','#e5d9fb','#f3c4d8'];
const sheetCache=new Map(),colors={};
const shield=(d)=>COLORS[([...d].reduce((n,c)=>n+c.charCodeAt(0),0))%COLORS.length];
const short=a=>a.slice(0,6)+'…'+a.slice(-4);
const name=w=>esc(w.name||short(w.address));
const sprite=(id,cls='avatar')=>id?'<img class="'+cls+'" data-sprite="'+id+'" alt="CryptoDickbutt #'+id+'">':'<div class="'+cls+'" aria-label="No standard Dickbutt" style="display:grid;place-items:center;font:25px J">OG</div>';
const walletSprite=w=>w.ids[0]?sprite(w.ids[0]):'<div class="avatar fallback-avatar" aria-label="'+(w.ogCount?'OG holder':'Passport holder')+'">'+(w.ogCount?'OG':'PASS')+'</div>';
const getSprite=async(id,original=false)=>{const k=Math.floor(id/100);if(!sheetCache.has(k))sheetCache.set(k,get('/sheet'+k+'.json?v=alpha-repair-547'));const row=(await sheetCache.get(k))[id];if(!row)throw Error('Missing image');return 'data:image/png;base64,'+(original&&row[1]?row[1]:row[0])};
async function loadSprites(){for(const im of document.querySelectorAll('img[data-sprite]:not([src])')){const id=Number(im.dataset.sprite);getSprite(id,im.hasAttribute('data-original')).then(s=>{im.src=s}).catch(()=>{im.alt='CryptoDickbutt #'+id})}}
const weeklyChange=w=>D.coverage.rank7&&w.priorRank7!=null&&w.rank!=null?w.priorRank7-w.rank:null;
const rankChange=w=>weeklyChange(w)==null?'—':weeklyChange(w)>0?'<span class="rankdelta up">↑ '+weeklyChange(w)+'</span>':weeklyChange(w)<0?'<span class="rankdelta down">↓ '+Math.abs(weeklyChange(w))+'</span>':'—';
const av=w=>w.avgHold==null?'—':fmt(w.avgHold)+'d';
const profile=w=>'#wallet/'+w.address;
const qualificationText=d=>d.qualification.replace(/^Hold the most [A-Za-z]+: (.+?) tokens\.$/,(_match,trait)=>'Hold the most '+trait+' trait Dickbutts.');
const artId=d=>{let m=d.qualification.match(/^Hold the most ([A-Za-z]+): (.+?) tokens\./);if(m)return catalog.find(([,t])=>t[m[1]]===m[2])?.[0]||1765;if(d.name==='Clean Queen'||d.name==='Clean'||d.name==='The Minimalist')return catalog.find(([,t])=>!t.Legendary&&Object.keys(t).length===2)?.[0];if(['Chaos King','Chaotic','The Maximalist'].includes(d.name))return catalog.find(([,t])=>!t.Legendary&&Object.keys(t).length===10)?.[0];if(d.name==='Myth Hunter')return 547;let seed=[...d.name].reduce((n,c)=>n+c.charCodeAt(0)*17,0);return catalog[seed%catalog.length][0]};
const art=d=>'<span class="art" style="background:'+shield(d.name)+'">'+sprite(artId(d),'')+'</span>';
const stat=(l,v,small='')=>'<div class="stat"><span class="label">'+l+'</span><b>'+v+'</b>'+(small?'<small>'+small+'</small>':'')+'</div>';
const status=$('#status');if(D.mode==='demo')status.textContent='PRIVATE PREVIEW · Illustrative wallet data — not live holdings. All Dickbutt artwork and trait definitions are real.';else {status.classList.add('live');status.textContent='Last census: '+new Date(D.asOf).toLocaleString('en-GB',{timeZone:'UTC',day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})+' GST · Scheduled 06:09 & 18:09 Gooch Standard Time (UTC)'+(D.coverage.og&&D.coverage.passport?'':' · Incomplete collection coverage');if(!D.coverage.rank7||!D.coverage.history){const note=document.createElement('p');note.className='detailnote';note.textContent=[!D.coverage.rank7?'7-day rank changes will appear once a verified snapshot from a week ago is available.':'',!D.coverage.history?'Hold times are shown only where acquisition history is verified.':''].filter(Boolean).join(' ');status.after(note);}}
const pageSize=25;let page=0,search='',sort='holdings',champSearch='',titleFilter='';
function activate(tab){document.querySelectorAll('[data-view]').forEach(a=>a.classList.toggle('current',a.dataset.view===tab))}
function standings(title=''){if(title!==titleFilter){titleFilter=title;search='';page=0;}activate('standings');content.innerHTML='<div class="stats">'+stat('Citizens',fmt(D.citizens.length),'Standard + OG holders')+stat('Dickbutts registered',fmt(D.total),'Standard and OG')+stat('Passports',fmt(D.passportTotal),'Separate from citizenship')+stat('Championships',D.championships.length,'Current trait and Passport races')+'</div><div class="headingrow"><h2>'+(titleFilter?titleLink(titleFilter):'Standings')+'</h2>'+(titleFilter?'<a class="btn title-back" href="#titles">Citizen titles</a>':'<p>Twice-daily ownership snapshots</p>')+'</div><div class="bar"><input id="query" class="search" placeholder="Search wallet, ENS, OpenSea or title" aria-label="Search citizens"><select id="sort" aria-label="Sort citizens"><option value="holdings">Most held</option><option value="hold">Longest average hold</option><option value="change">7D rank change</option><option value="champ">Most championships</option></select></div><div id="results"></div>';$('#query').value=search;$('#sort').value=sort;$('#query').oninput=e=>{search=e.target.value;page=0;table()};$('#sort').onchange=e=>{sort=e.target.value;page=0;table()};table()}
function titleLink(title,style=''){
 const label=esc(title);
 if(!TIERS.some(([,t])=>t===title))return '<span class="'+style+'">'+label+'</span>';
 return '<a class="tier-link '+style+'" href="#titles/'+encodeURIComponent(title)+'" title="View '+label+' requirements">'+label+'</a>';
}
function table(){const q=search.trim().toLowerCase();let rows=D.citizens.filter(w=>(!titleFilter||w.title===titleFilter)&&[w.address,w.name,w.ensName,w.openSeaUsername,w.title].some(x=>String(x||'').toLowerCase().includes(q)));if(sort==='hold')rows.sort((a,b)=>(b.avgHold??-1)-(a.avgHold??-1)||a.rank-b.rank);if(sort==='change')rows.sort((a,b)=>(weeklyChange(b)??-Infinity)-(weeklyChange(a)??-Infinity)||a.rank-b.rank);if(sort==='champ')rows.sort((a,b)=>b.championships.length-a.championships.length||a.rank-b.rank);const total=rows.length,max=Math.max(0,Math.ceil(total/pageSize)-1);page=Math.min(page,max);rows=rows.slice(page*pageSize,(page+1)*pageSize);const passportMatch=!titleFilter&&!rows.length&&q?D.wallets.find(w=>!w.count&&(w.address.toLowerCase()===q||[w.name,w.ensName,w.openSeaUsername].some(v=>String(v||'').toLowerCase()===q))):null;$('#results').innerHTML=(rows.length?'<div class="tablewrap"><table><thead><tr><th>Rank</th><th>Citizen</th><th>Title</th><th>Held</th><th>Avg. hold</th><th>7D rank</th></tr></thead><tbody>'+rows.map(w=>'<tr><td class="rank">#'+fmt(w.rank)+'</td><td><div class="citizen"><a href="'+profile(w)+'" aria-label="View profile">'+walletSprite(w)+'</a><div><a class="wallet" href="'+profile(w)+'">'+name(w)+'</a>'+titleLink(w.title,'sub')+'</div></div></td><td>'+titleLink(w.title,'pill')+'</td><td class="num">'+fmt(w.count)+'</td><td>'+av(w)+'</td><td>'+rankChange(w)+'</td></tr>').join('')+'</tbody></table></div>':passportMatch?'<div class="empty">Passport holder · no citizen title. <a class="btn" href="'+profile(passportMatch)+'">View profile</a></div>':'<div class="empty">'+(titleFilter&&!q?'No citizens currently hold this title.':'No citizens match your search.')+'</div>')+'<div class="pagination"><button class="btn" id="prev" '+(page===0?'disabled':'')+'>Previous</button><span class="muted">'+(total?fmt(page*pageSize+1)+'–'+fmt(Math.min(total,(page+1)*pageSize))+' of '+fmt(total):'0 results')+'</span><button class="btn" id="next" '+(page>=max?'disabled':'')+'>Next</button></div>';$('#prev').onclick=()=>{page--;table()};$('#next').onclick=()=>{page++;table()};loadSprites()}
/* Championship register — computed from the existing verified Census snapshot. */
const champCustom={
 'The Optometrist':['Collection','Glasses'], 'The Collector':['Collection','Distinct traits'],
 'Clean Queen':['Collection','3T or fewer'], 'Chaos King':['Collection','8T or more'],
 'Passport King':['Passports','Passports'], 'Consul General':['Passports','Matched pairs']
};
const simplest=f=>catalog.filter(([,t])=>!t.Legendary&&f(t)).sort((a,b)=>Object.keys(a[1]).length-Object.keys(b[1]).length||a[0]-b[0])[0]?.[0]??1765;
const champRows=D.championships.map((d,i)=>{
 const m=d.qualification.match(/^Hold the most ([A-Za-z]+): (.+?) tokens\./);
 const [category,trait]=m?[m[1],m[2]]:(champCustom[d.name]||['Other',d.qualification]);
 let id=m?simplest(t=>t[m[1]]===m[2]):d.name==='The Optometrist'?simplest(t=>['Ski Goggles','Hippie','Single Lens','Potter','Designer','Clout','Swimming Goggles','Nerd','Steampunk'].includes(t.Eyes)):d.name==='Clean Queen'?simplest(t=>Object.keys(t).length<=3):['Chaos King','The Collector'].includes(d.name)?simplest(t=>Object.keys(t).length>=8):1765;
 const top=d.rankings.slice(0,3).map(w=>({w,score:w.scores[d.name],rank:d.rankings.findIndex(v=>v.scores[d.name]===w.scores[d.name])+1}));
 const lead=d.rankings.length>1?d.max-d.rankings[1].scores[d.name]:null;
 return {d,i,category,trait,id,top,lead,ties:d.leaders.length};
});
let champCategory='',champSort='default',champLimit=18,champExpanded=champRows.find(r=>(r.d.legacyName||r.d.name)==='French Resistance')?.i??-1;
function champLabel(r){return !r.top.length?'<span class="champ-gap solo">—</span>':r.lead===null?'<span class="champ-gap solo">Solo</span>':r.lead===0?'<span class="champ-gap tied">Tied</span>':'<span class="champ-gap '+(r.lead===1?'close':'')+'">+'+fmt(r.lead)+'</span>'}
function champChampion(r){const w=r.d.leaders[0];return w?'<a class="champion-name" href="'+profile(w)+'">'+name(w)+'</a>'+(r.ties>1?'<span class="champ-co">+'+fmt(r.ties-1)+' co-champion'+(r.ties===2?'':'s')+'</span>':''):'No champion'}
function champDetail(r){
 const d=r.d;let heading,body;
 if(!r.top.length){heading='Unclaimed title';body='No qualifying holders in this snapshot.'}
 else if(r.lead===null){heading='Unchallenged';body='Only one wallet currently qualifies.'}
 else if(r.lead===0){heading=fmt(r.ties)+' tied for first';body='One additional qualifying point would give a co-champion the outright lead, assuming other scores stay the same.'}
 else{heading=fmt(r.lead+1)+' to take the lead';body='The runner-up needs '+fmt(r.lead+1)+' more qualifying points to take first place outright, assuming other scores stay the same.'}
 const bars=r.top.map(({w,score,rank})=>'<div class="champ-racer '+(rank===1?'champ-first':'')+'"><span class="champ-rank">#'+rank+'</span><a class="champ-racer-name" href="'+profile(w)+'">'+name(w)+'</a><div class="champ-track" aria-label="'+fmt(score)+' qualifying points"><span style="width:'+Math.min(100,100*score/Math.max(1,d.max))+'%"></span></div><span class="champ-racer-score">'+fmt(score)+'</span></div>').join('');
 return '<tr class="champ-detail-row" id="champ-detail-'+r.i+'"><td colspan="4"><div class="champ-detail"><div><div class="champ-detail-heading"><h3>Race standings</h3><small>'+fmt(d.rankings.length)+' eligible wallets</small></div><div class="champ-ranks">'+(bars||'<p class="muted">No qualifying holders.</p>')+'</div></div><div class="champ-challenge"><strong>'+esc(heading)+'</strong><p>'+esc(body)+'</p><a class="btn" href="#race/'+encodeURIComponent(d.name)+'">Full leaderboard</a></div></div></td></tr>';
}
function champs(){
 activate('championships');
 const cats=[...new Set(champRows.map(r=>r.category))].sort();
 content.innerHTML='<div class="headingrow champ-register-heading"><div><h2>Championships</h2><p class="muted">Compete for the titles of Gooch Island.</p></div><div class="champ-summary"><span><b>'+fmt(champRows.length)+'</b> championships</span><span aria-hidden="true">·</span><span><b>'+fmt(champRows.filter(r=>r.lead!==null&&r.lead<=1).length)+'</b> within one</span></div></div><div class="champ-controls"><label class="champ-searchwrap"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg><input id="champquery" type="search" placeholder="Search championships, traits or wallets" aria-label="Search championships"></label><select id="champcategory" aria-label="Championship category"><option value="">All categories</option>'+cats.map(c=>'<option value="'+esc(c)+'">'+esc(c)+' ('+champRows.filter(r=>r.category===c).length+')</option>').join('')+'</select><select id="champsort" aria-label="Sort championships"><option value="default">Default order</option><option value="closest">Closest race</option><option value="score">Highest score</option><option value="name">A–Z</option></select></div><div class="champ-register"><table aria-label="Championship register"><colgroup><col class="champ-col-race"><col class="champ-col-leader"><col class="champ-col-score"><col class="champ-col-lead"></colgroup><thead><tr><th scope="col">Championship</th><th scope="col" class="champ-leadercol">Current champion</th><th scope="col" class="champ-scorecol">Score</th><th scope="col" class="champ-leadcol">Lead</th></tr></thead><tbody id="champbody"></tbody></table></div><div class="pagination champ-pagination"><span id="champcount" class="muted" role="status"></span><button id="champmore" class="btn" type="button">Show more</button></div><p class="info">Lead is the difference between first and second place. Tied holders share the championship. Scores count qualifying traits, distinct traits, passports or matched pairs, depending on the race.</p>';
 $('#champquery').value=champSearch;$('#champcategory').value=champCategory;$('#champsort').value=champSort;
 const reset=()=>{champLimit=18;champExpanded=-1;champList()};
 $('#champquery').oninput=e=>{champSearch=e.target.value;reset()};$('#champcategory').onchange=e=>{champCategory=e.target.value;reset()};$('#champsort').onchange=e=>{champSort=e.target.value;reset()};
 $('#champmore').onclick=()=>{champLimit+=18;champList()};
 $('#champbody').onclick=e=>{const b=e.target.closest('button[data-champ-race]');if(!b)return;const i=+b.dataset.champRace;champExpanded=champExpanded===i?-1:i;champList();$('#champbody').querySelector('button[data-champ-race="'+i+'"]')?.focus({preventScroll:true})};
 champList()
}
function champList(){
 const q=champSearch.trim().toLowerCase();
 let rows=champRows.filter(r=>(!champCategory||champCategory===r.category)&&[r.d.name,r.d.legacyName,r.category,r.trait,r.d.qualification,qualificationText(r.d),...r.d.leaders.flatMap(w=>[w.name,w.ensName,w.openSeaUsername,w.address,short(w.address)]),...r.top.flatMap(({w})=>[w.name,w.ensName,w.openSeaUsername,w.address,short(w.address)])].some(v=>String(v??'').toLowerCase().includes(q)));
 if(champSort==='closest')rows.sort((a,b)=>(a.lead??Infinity)-(b.lead??Infinity)||a.d.name.localeCompare(b.d.name));
 else if(champSort==='score')rows.sort((a,b)=>b.d.max-a.d.max||a.d.name.localeCompare(b.d.name));
 else if(champSort==='name')rows.sort((a,b)=>a.d.name.localeCompare(b.d.name));
 const shown=rows.slice(0,champLimit);
 $('#champbody').innerHTML=shown.map(r=>{
 const open=champExpanded===r.i,w=r.d.leaders[0];
 return '<tr class="champ-race-row '+(open?'expanded':'')+'"><td><button type="button" class="champ-race-button" data-champ-race="'+r.i+'" aria-expanded="'+open+'"'+(open?' aria-controls="champ-detail-'+r.i+'"':'')+'><span data-champ-medal="'+esc(r.d.name)+'"></span><span class="champ-race-copy"><b>'+esc(r.d.name)+'</b><small>'+esc(r.category+' · '+r.trait)+'</small><small class="champ-mobile-winner">'+(w?name(w):'No champion')+(r.ties>1?' · '+fmt(r.ties)+' tied':'')+'</small></span><span class="champ-expand" aria-hidden="true">'+(open?'−':'+')+'</span></button></td><td class="champ-leadercol">'+champChampion(r)+'</td><td class="champ-scorecol"><span class="champ-score">'+fmt(r.d.max)+'</span></td><td class="champ-leadcol">'+champLabel(r)+'</td></tr>'+(open?champDetail(r):'')}).join('')||'<tr><td colspan="4" class="champ-empty">No matching championships.</td></tr>';
 $('#champcount').textContent='Showing '+fmt(shown.length)+' of '+fmt(rows.length)+' championships';
 $('#champmore').hidden=shown.length>=rows.length;
 decorateChampionshipMedals($('#champbody'),D.championships);loadSprites()
}
function race(d){activate('championships');content.innerHTML='<a class="btn" href="#championships">All championships</a>'+'<div id="race-featured"></div>'+'<div class="headingrow"><h2>Leaderboard</h2><p>'+fmt(d.rankings.length)+' eligible wallets · ties share the title</p></div>'+(d.rankings.length?'<div class="tablewrap"><table><thead><tr><th>Rank</th><th>Wallet</th><th>Citizen title</th><th>Matching</th><th>Avg. hold</th><th>7D rank</th></tr></thead><tbody>'+d.rankings.map((w,i)=>'<tr><td class="rank">#'+(d.rankings.findIndex(v=>v.scores[d.name]===w.scores[d.name])+1)+'</td><td><a class="citizen" href="'+profile(w)+'">'+walletSprite(w)+'<div class="wallet">'+name(w)+'</div></a></td><td>'+titleLink(w.title)+'</td><td class="num">'+w.scores[d.name]+'</td><td>'+av(w)+'</td><td>'+rankChange(w)+'</td></tr>').join('')+'</tbody></table></div>':'<div class="empty">No qualifying holders in this snapshot.</div>');mountChampionship($('#race-featured'),d,{traits:D.traits,getSprite,asOf:D.asOf,qualification:qualificationText(d),format:fmt});loadSprites()}
function badgeSection(label,items){return '<h2 class="sectiontitle">'+label+' <span class="muted">('+items.length+')</span></h2>'+(items.length?'<div class="badges">'+items.map(d=>label==='Championships'?'<a class="stamp" href="#race/'+encodeURIComponent(d.name)+'">'+'<span data-champ-medal="'+esc(d.name)+'"></span>'+'<h3>'+esc(d.name)+'</h3><small>'+esc(qualificationText(d))+'</small></a>':'<div class="stamp">'+art(d)+'<h3>'+esc(d.name)+'</h3><small>'+esc(qualificationText(d))+'</small></div>').join('')+'</div>':'<div class="empty">None earned in this snapshot.</div>')}
let galleryLimit=48;
function user(w){activate('standings');content.innerHTML='<div class="sectiontop"><a class="btn" href="#standings">All citizens</a><div class="inlineactions"><button id="copy" class="btn">Copy profile link</button><button id="save" class="btn gold">Save citizen card</button></div></div><div class="profiletop"><div class="panel citizencard">'+walletSprite(w)+'<div><div class="eyebrow">GOOCH ISLAND '+(w.rank?'CITIZEN':'PASSPORT')+' REGISTRY</div><div class="name">'+name(w)+'</div>'+(w.openSeaUsername?'<div class="sub">OpenSea: <a href="https://opensea.io/'+encodeURIComponent(w.openSeaUsername)+'" target="_blank" rel="noopener noreferrer">'+esc(w.openSeaUsername)+'</a></div>':'')+'<div class="profileaddress">'+esc(w.address)+'</div>'+titleLink(w.title,'pill')+'</div><div class="cardfoot"><span>'+(w.rank?'CENSUS RANK #'+w.rank:'NO CITIZENSHIP')+'</span><span>1D = 1B</span></div></div><div class="panel record"><h2>Service record</h2><p>Standard Dickbutts <b>'+w.standardCount+'</b></p><p>OG Dickbutts <b>'+w.ogCount+'</b></p><p>Passports <b>'+w.passportCount+'</b></p><p>Average continuous hold <b>'+av(w)+'</b></p><p>7D rank movement <b>'+rankChange(w)+'</b></p></div></div>'+badgeSection('Championships',w.championships)+badgeSection('Culture',w.culture)+badgeSection('Loyalty',w.loyalty)+'<div class="headingrow"><h2>Collection</h2><p>'+w.standardCount+' standard · '+w.ogCount+' OG</p></div><div class="gallery" id="gallery"></div><div id="moregallery"></div><div id="otherholdings"></div><p class="info">Holding time refers to the current uninterrupted tenure in this wallet. Missing historical data is not treated as zero; historical or sales-based badges remain unearned until verified.</p>';
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);$('#copy').textContent='Link copied'}catch{prompt('Copy profile URL',location.href)}};$('#save').onclick=()=>saveCard(w);galleryLimit=48;gallery(w);otherHoldings(w);decorateChampionshipMedals(content,D.championships);loadSprites()}
function gallery(w){$('#gallery').innerHTML=w.ids.slice(0,galleryLimit).map(id=>'<a class="token" href="https://cryptodickbutts.com/#'+id+'" target="_blank" rel="noopener"><img data-sprite="'+id+'" data-original alt="#'+id+'"><b>#'+id+'</b></a>').join('');$('#moregallery').innerHTML=w.ids.length>galleryLimit?'<button class="btn" id="showmore" style="margin-top:12px">Show more</button>':'';if($('#showmore'))$('#showmore').onclick=()=>{galleryLimit+=48;gallery(w)};loadSprites()}

function otherHoldings(w){
 const tile=(t,kind,i)=>{
  const real=D.mode==='live'&&/^\d+$/.test(String(t.id??''));
  const label=kind==='OG'?(t.label?'#'+t.label:'OG '+(i+1)):(real?'#'+t.id:'Passport '+(i+1));
  const contract=kind==='OG'?'0x495f947276749ce646f68ac8c248420045cb7b5e':'0x8de765d95c83a790714c53ed8a820168cab9123c';
  const body='<span class="asset-stamp '+(kind==='OG'?'og-stamp':'passport-stamp')+'">'+kind+'</span><strong>'+esc(label)+'</strong>';
  return real?'<a class="asset-line" href="https://opensea.io/item/ethereum/'+contract+'/'+encodeURIComponent(t.id)+'" target="_blank" rel="noopener">'+body+'</a>':'<span class="asset-line">'+body+'</span>';
 };
 const section=(label,items,kind)=>items.length?'<h3 class="holdings-subtitle">'+label+' <span class="muted">('+items.length+')</span></h3><div class="asset-list">'+items.slice(0,48).map((t,i)=>tile(t,kind,i)).join('')+(items.length>48?'<button class="btn asset-more" data-kind="'+kind+'">Show all '+items.length+'</button>':'')+'</div>':'';
 $('#otherholdings').innerHTML=section('OG Dickbutts',w.ogs||[],'OG')+section('Passports',w.passports||[],'Passport');
 for(const btn of document.querySelectorAll('.asset-more'))btn.onclick=()=>{const kind=btn.dataset.kind,items=kind==='OG'?w.ogs:w.passports;btn.parentElement.innerHTML=items.map((t,i)=>tile(t,kind,i)).join('')};
}

async function saveCard(w){const cv=document.createElement('canvas');cv.width=1080;cv.height=675;const ctx=cv.getContext('2d');ctx.imageSmoothingEnabled=false;ctx.fillStyle='#fff0cd';ctx.fillRect(0,0,1080,675);ctx.strokeStyle='#19191c';ctx.lineWidth=12;ctx.strokeRect(12,12,1056,651);ctx.fillStyle='#19191c';ctx.font='bold 28px monospace';ctx.fillText('GOOCH ISLAND CENSUS',56,79);ctx.fillRect(56,102,968,5);ctx.fillStyle='#c9e9ca';ctx.fillRect(54,150,360,360);ctx.strokeRect(54,150,360,360);if(w.ids[0]){let im=new Image();im.src=await getSprite(w.ids[0]);await im.decode();ctx.drawImage(im,54,150,360,360)}else{ctx.fillStyle='#19191c';ctx.font='bold 44px monospace';ctx.fillText(w.ogCount?'OG':'PASSPORT',76,350,315)}ctx.fillStyle='#19191c';await document.fonts.ready;ctx.font='60px J';ctx.fillText((w.name||short(w.address)).slice(0,23),455,220,560);ctx.font='39px J';ctx.fillText(w.title,455,275,560);ctx.font='bold 25px monospace';ctx.fillText('HELD  '+w.count,455,346);ctx.fillText('RANK  '+(w.rank?'#'+w.rank:'—'),455,390);ctx.fillText('PASSPORTS  '+w.passportCount,455,434);ctx.fillText('HONORS  '+(w.championships.length+w.culture.length+w.loyalty.length),455,478);ctx.fillRect(56,551,968,5);ctx.font='28px J';ctx.fillText(D.mode==='demo'?'ILLUSTRATIVE PREVIEW':'CENSUS '+new Date(D.asOf).toISOString().slice(0,10),56,607);ctx.fillText('1D = 1B',900,607);cv.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='gooch-island-'+(w.name||w.address.slice(0,10))+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)})}
function titles(){
 activate('titles');
 const counts=new Map();for(const w of D.citizens)counts.set(w.title,(counts.get(w.title)||0)+1);
 const rows=TIERS.map(([n,t],i)=>{
  const next=TIERS[i+1]?.[0],range=next==null?n+'+':next===n+1?String(n):n+'–'+(next-1),chosen=n===69;
  return '<tr><td><a class="title-name" href="#title/'+encodeURIComponent(t)+'"><canvas class="insignia" width="32" height="32" data-tier="'+i+'" aria-hidden="true"></canvas><span>'+esc(t)+'</span></a></td><td class="title-range">'+range+(chosen?'<small class="muted" style="margin-left:6px;font-weight:400;font-size:12px">nice</small>':'')+'</td><td class="title-count">'+fmt(counts.get(t)||0)+'</td></tr>';
 }).join('');
 content.innerHTML='<div class="headingrow register-heading"><div><h2>Citizen titles</h2><p class="muted">Your holdings determine your title.</p></div><p class="register-total">'+fmt(D.citizens.length)+' total citizens</p></div><div class="title-register"><table aria-label="Citizen titles and current population"><colgroup><col class="title-col-name"><col class="title-col-held"><col class="title-col-count"></colgroup><thead><tr><th scope="col">Citizen title</th><th scope="col">Dickbutts held</th><th scope="col" class="title-count">Citizens</th></tr></thead><tbody>'+rows+'</tbody></table></div><p class="info">Standard and OG Dickbutts count toward citizenship. Passports count toward Passport championships only.</p>';
 document.querySelectorAll('canvas[data-tier]').forEach(c=>drawInsignia(c,+c.dataset.tier));
}
function drawInsignia(c,i){
 const x=c.getContext('2d'),rank=TIERS[i]?.[0]??1;
 const palette={1:'#a4c6a4',2:'#c5dfff',5:'#ffc5ab',10:'#efe1b2',20:'#bbd0d8',25:'#c8b8e9',30:'#d6c0ef',40:'#87b4cf',50:'#cd9b52',60:'#e6ac89',69:'#ffda54',70:'#a6d6e4',100:'#cfb1df',200:'#e3a365',300:'#ffe36f',420:'#a9da83'};
 x.clearRect(0,0,32,32);x.fillStyle='#19191c';x.fillRect(6,3,20,5);x.fillRect(3,7,26,17);x.fillRect(6,24,20,4);x.fillRect(11,28,10,2);
 x.fillStyle=palette[rank]??'#efe1b2';x.fillRect(8,5,16,4);x.fillRect(5,9,22,13);x.fillRect(8,22,16,4);x.fillRect(13,26,6,2);
 x.fillStyle='#19191c';
 function star(cx,cy){x.fillRect(cx-1,cy-3,3,7);x.fillRect(cx-3,cy-1,7,3);x.fillRect(cx-2,cy-2,5,5)}
 if(rank<20){for(let j=0;j<Math.min(4,i+1);j++){x.fillRect(7+j*5,13,3,3);x.fillRect(6+j*5,14,5,1)}}
 else if(rank===20||rank===30){for(let j=0;j<(rank===20?1:2);j++){x.fillRect(8,12+j*5,16,3);x.fillRect(12,10+j*5,8,2)}}
 else if(rank===25||rank===40){x.fillRect(15,8,2,13);x.fillRect(12,8,8,2);x.fillRect(7,16,3,4);x.fillRect(22,16,3,4);x.fillRect(9,19,14,3)}
 else if(rank===50){star(16,15);x.fillRect(9,21,14,2)}
 else if(rank===60){star(11,13);star(21,13);star(16,20)}
 else{
  x.fillRect(8,10,3,5);x.fillRect(14,8,4,7);x.fillRect(21,10,3,5);x.fillRect(8,15,16,5);
  if(rank===69||rank===420){x.fillStyle='#fff';x.font='bold 7px monospace';x.fillText(rank===69?'69':'420',rank===69?11:9,19)}
 }
}
let book,bookLoading
async function showBook(hash){
 activate('dicktionary')
 if(!book){
  content.innerHTML='<p role="status">Loading traits…</p>'
  try{
   bookLoading??=Promise.all([import('./book.mjs?v=1'),get('/census/dicktionary.json?v=1')]).then(([{makeBook},entries])=>
    makeBook({entries,catalog,D,content,activate,name,profile,esc,sprite,loadSprites,
     champArt:d=>'<span data-champ-medal="'+esc(d.name)+'"></span>',decorate:decorateChampionshipMedals}))
   book=await bookLoading
  }catch{
   bookLoading=null
   if(location.hash.startsWith('#dicktionary')){
    content.innerHTML='<p role="alert">Could not load traits. <button class="btn">Try again</button></p>'
    content.querySelector('button').onclick=route
   }
   return
  }
 }
 if(location.hash.split('/')[0]==='#dicktionary'&&decodeURIComponent(location.hash.slice(1))===hash)book(hash)
}
function route(){let hash;try{hash=decodeURIComponent(location.hash.slice(1)||'standings')}catch{hash='standings'}if(hash.split('/')[0]==='dicktionary'){showBook(hash);return}if(hash.startsWith('wallet/')){const w=D.wallets.find(w=>w.address.toLowerCase()===hash.slice(7).toLowerCase());if(w)user(w);else standings();}else if(hash.startsWith('race/')){const d=D.championships.find(d=>d.name===hash.slice(5)||d.legacyName===hash.slice(5));d?race(d):champs()}else if(hash.startsWith('title/')){const title=hash.slice(6);TIERS.some(([,t])=>t===title)?standings(title):titles()}else if(hash==='championships')champs();else if(hash==='titles'||hash.startsWith('titles/'))titles();else standings();window.scrollTo({top:0,behavior:'instant'});loadSprites();
 if(hash.startsWith('titles/')){
  const i=TIERS.findIndex(([,t])=>t===hash.slice(7));
  const row=i<0?null:$('canvas[data-tier="'+i+'"]')?.closest('tr');
  if(row){
   row.classList.add('selected-tier');
   row.querySelector('a').focus({preventScroll:true});
   row.scrollIntoView({block:'center'});
  }
 }
}
window.addEventListener('hashchange',route);route();

;import("/footer.mjs?v=2").catch(()=>{});
