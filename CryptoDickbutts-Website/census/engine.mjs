export const TIERS=[[1,'Citizen'],[2,'Resistance Member'],[5,'Gooch Ranger'],[10,'Liberator'],[20,'Butt Brigadier'],[30,'Major Gooch'],[40,'Rear Admiral'],[50,'Supreme Cummander'],[60,'General Assimo'],[69,'The Chosen One'],[70,'High Chancellor'],[100,'Butt Baron'],[200,'Grand Poobah'],[300,'The Promised One'],[420,'His Highest Highness']];
export const titleFor=n=>n>0?TIERS.filter(([min])=>n>=min).at(-1)[1]:'Passport holder';
export const days=(start,now)=>start?Math.max(0,Math.floor((new Date(now)-new Date(start))/86400000)):null;
export function createCensus(catalog,definitions,snapshot){
 const traits=new Map(catalog),sets={};for(const [,t] of catalog){if(t.Legendary)continue;for(const [k,v] of Object.entries(t)){(sets[k]??=new Set()).add(v)}}
 const fields=Object.keys(sets),defs=definitions.filter(d=>d.decision==='Launch'),wallets=snapshot.wallets.map(w=>{
 const ids=[...new Set(w.standard.map(x=>typeof x==='object'?x.id:x))].map(Number).filter(id=>traits.has(id)), tokens=ids.map(id=>traits.get(id)),regular=tokens.filter(t=>!t.Legendary), count=ids.length+(w.ogs?.length??0),p=w.passports?.length??0;
 const freq={},vals=new Set();for(const t of regular)for(const [k,v] of Object.entries(t)){const pair=k+': '+v;freq[pair]=(freq[pair]??0)+1;vals.add(pair)}
 const holdings=[...w.standard,...(w.ogs??[])],ages=holdings.map(t=>typeof t==='object'?days(t.since,snapshot.asOf):null);const validAges=ages.every(a=>a!==null)&&ages.length>0;
 const all=k=>[...(sets[k]??[])].every(v=>vals.has(k+': '+v)),has=(k,v)=>!!freq[k+': '+v];
 const clean=regular.filter(t=>Object.keys(t).length<=3).length, chaotic=regular.filter(t=>Object.keys(t).length>=8).length;
 const standardColors=['Grassy Knoll','Picnic Day','Ocean Mist','Stone Grey','Sunset'];
 const culture={'Clean':clean>0,'Chaotic':chaotic>0,'Myth Hunter':tokens.some(t=>t.Legendary),'Founding Father':(w.ogs?.length??0)>0,'Papers, Please':p>0,'Dual Citizenship':p>=2,'Diplomatic Immunity':count>0&&p>=count,'The Minimalist':regular.some(t=>Object.keys(t).length===2),'The Maximalist':regular.some(t=>Object.keys(t).length===10),'Best Friends':has('Special','Buddy')&&has('Special','Shiba'),'Museum Director':['Buds','Puls','Denza'].every(x=>has('Background',x)),'The Completionist':fields.every(all),'The Curator':vals.size>=50,'The Rainbow Rider':standardColors.every(x=>has('Background',x)),'Skin in the Game':all('Skin'),'Mad Hatter':all('Hat'),'Four Eyes':all('Eyes'),'The Armory':all('Hand'),'The Shoe Collector':all('Shoes'),'The Gentleman':all('Mouth'),'Butt Connoisseur':all('Butt'),'Dick Connoisseur':all('Dick'),'The Nose Knows':all('Nose'),'Wardrobe Department':all('Body')};
 const sum=validAges?ages.reduce((a,b)=>a+b,0):null, max=ages.filter(a=>a!==null).reduce((a,b)=>Math.max(a,b),-1), verified=new Set(w.verifiedHonors??[]);
 const loyalty={'Diamond Butt':max>=365,'Ancient One':max>=1826,'The Historian':verified.has('The Historian'),'Day One':verified.has('Day One'),'The Monogamist':verified.has('The Monogamist'),'Prodigal Butt':verified.has('Prodigal Butt'),'The Loyalist':count>0&&w.salesCoverage===true&&w.detectedSales===0,'Century of Service':sum!==null&&sum>=36525,'Millennium of Service':sum!==null&&sum>=365250};
 const glasses=['Ski Goggles','Hippie','Single Lens','Potter','Designer','Clout','Swimming Goggles','Nerd','Steampunk'];
 const scores={};for(const d of defs.filter(x=>x.category==='Championships')){
 let match=d.qualification.match(/^Hold the most ([A-Za-z]+): (.+?) tokens\./);
 if(match)scores[d.name]=freq[match[1]+': '+match[2]]??0;
 else if(d.name==='The Collector')scores[d.name]=vals.size;
 else if(d.name==='The Optometrist')scores[d.name]=regular.filter(t=>glasses.includes(t.Eyes)).length;
 else if(d.name==='Clean Queen')scores[d.name]=clean;
 else if(d.name==='Chaos King')scores[d.name]=chaotic;
 else if(d.metric==='passports')scores[d.name]=p;
 else if(d.metric==='pairs')scores[d.name]=Math.min(p,count);
 else scores[d.name]=0;
 }
 return {...w,ids,count,passportCount:p,ogCount:w.ogs?.length??0,standardCount:ids.length,title:titleFor(count),avgHold:validAges?Math.floor(sum/ages.length):null,clean,chaotic,frequency:freq,scores,culture:defs.filter(d=>d.category==='Culture'&&culture[d.name]),loyalty:defs.filter(d=>d.category==='Loyalty'&&loyalty[d.name]),championships:[],rank:null};
 });
 const compare=(a,b)=>b.count-a.count||a.address.localeCompare(b.address),citizens=wallets.filter(w=>w.count>0).sort(compare);let prev=0,rank=0;
 citizens.forEach((w,i)=>{if(i===0||w.count!==prev)rank=i+1;prev=w.count;w.rank=rank;w.rankChange=w.priorRank!=null?w.priorRank-rank:null});
 const championships=defs.filter(d=>d.category==='Championships').map(d=>{const passport=d.metric==='passports';const rankings=wallets.filter(w=>(passport||w.count>0)&&w.scores[d.name]>0).sort((a,b)=>b.scores[d.name]-a.scores[d.name]||a.address.localeCompare(b.address));const max=rankings[0]?.scores[d.name]??0;const leaders=rankings.filter(w=>w.scores[d.name]===max);leaders.forEach(w=>w.championships.push(d));return {...d,rankings,leaders,max};});
 return {wallets,citizens,championships,definitions:defs,traits,asOf:snapshot.asOf,mode:snapshot.mode,coverage:snapshot.coverage??{},total:citizens.reduce((s,w)=>s+w.count,0),passportTotal:wallets.reduce((s,w)=>s+w.passportCount,0)};
}
