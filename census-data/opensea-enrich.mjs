// Read-only OpenSea username enrichment for verified Census snapshots.
// No browser requests, wallet auth, profile metadata, or secret values are published.
import fs from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const WEEK=7*86400000, ADDRESS=/^0x[0-9a-f]{40}$/i;
const validUsername=v=>typeof v==='string'&&v.length<=100&&v.trim()===v&&v.length>0&&!/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}<>]/u.test(v);
const verified=s=>s?.mode==='live'&&s.coverage?.standard&&s.coverage?.og&&s.coverage?.passport&&Array.isArray(s.wallets)&&s.wallets.length&&s.wallets.every(w=>ADDRESS.test(w.address))&&new Set(s.wallets.map(w=>w.address.toLowerCase())).size===s.wallets.length;
const checkedAt=w=>Number.isFinite(Date.parse(w?.openSeaCheckedAt))?Date.parse(w.openSeaCheckedAt):0;
const holdingCount=w=>(w.standard?.length||0)+(w.ogs?.length||0)+(w.passports?.length||0);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

export async function enrichOpenSea(snapshot,previous,{key,limit=500,interval=500,timeout=360000,now=Date.now(),request=fetch,strict=false,ensOnly=false}={}){
 if(!verified(snapshot))throw Error('Refusing to enrich an unverified Census');
 const cache=new Map((previous?.wallets||[]).filter(w=>ADDRESS.test(w.address)).map(w=>[w.address.toLowerCase(),w]));
 const wallets=snapshot.wallets;
 // Keep ENS as primary display name. Store the provenance and raw OpenSea alias separately.
 // The existing name field remains a compatible display label for Collection, Census and certificates.
 for(const w of wallets){
  const old=cache.get(w.address.toLowerCase());
  const source=w.nameSource;
  const ens=(!ensOnly&&source==='opensea'&&w.name===w.openSeaUsername)?null:w.name;
  if(typeof ens==='string'&&ens){w.ensName=ens}else delete w.ensName;
  const cached=checkedAt(w)>=checkedAt(old)?w:old;
  if(checkedAt(cached)){w.openSeaCheckedAt=cached.openSeaCheckedAt;if(validUsername(cached.openSeaUsername))w.openSeaUsername=cached.openSeaUsername;else delete w.openSeaUsername}
  else {delete w.openSeaCheckedAt;delete w.openSeaUsername}
 }
 const due=wallets.filter(w=>now-checkedAt(w)>=WEEK).sort((a,b)=>Number(checkedAt(a)>0)-Number(checkedAt(b)>0)||checkedAt(a)-checkedAt(b)||holdingCount(b)-holdingCount(a)||a.address.localeCompare(b.address));
 let requests=0,updated=0,failed=0,stop='',consecutive=0;
 const started=Date.now();
 if(!key){stop='missing API key';if(strict)throw Error('OPENSEA_API_KEY is not configured')}
 else for(const w of due){
  if(requests>=limit||Date.now()-started>=timeout){stop='refresh budget reached';break}
  // At most two requests per second, even if the upstream permits much more.
  const tick=Date.now();requests++;
  try{
   const response=await request('https://api.opensea.io/api/v2/accounts/resolve/'+encodeURIComponent(w.address),{headers:{'X-API-KEY':key,Accept:'application/json'},signal:AbortSignal.timeout(10000),redirect:'error'});
   if(response.status===429){stop='rate limited';break}
   if(response.status===401||response.status===403){stop='authorization rejected (HTTP '+response.status+')';if(strict)throw Error(stop);break}
   if(response.status===404){delete w.openSeaUsername;w.openSeaCheckedAt=new Date(now).toISOString();updated++;consecutive=0}
   else if(response.ok){
    const data=await response.json();
    if(!ADDRESS.test(data?.address)||data.address.toLowerCase()!==w.address.toLowerCase()||!(data.username===null||validUsername(data.username)))throw Error('Unverified account response');
    if(data.username)w.openSeaUsername=data.username;else delete w.openSeaUsername;
    w.openSeaCheckedAt=new Date(now).toISOString();updated++;consecutive=0;
   }else throw Error('OpenSea HTTP '+response.status);
  }catch(e){
   if(strict&&stop.startsWith('authorization rejected'))throw Error(stop);
   failed++;consecutive++;
   if(consecutive>=3){stop='upstream unavailable or invalid responses';break}
  }
  if(interval>0)await sleep(Math.max(0,interval-(Date.now()-tick)));
 }
 if(strict&&requests&&updated===0&&stop!=='refresh budget reached')throw Error('OpenSea lookup did not complete any verified requests: '+(stop||'upstream failure'));
 for(const w of wallets){
  // A stale alias is retained during outages, but expires after 30 days.
  if(now-checkedAt(w)>30*86400000)delete w.openSeaUsername;
  if(w.ensName){w.name=w.ensName;w.nameSource='ens'}
  else if(w.openSeaUsername){w.name=w.openSeaUsername;w.nameSource='opensea'}
  else{delete w.name;delete w.nameSource}
 }
 const checked=wallets.filter(w=>now-checkedAt(w)<WEEK).length;
 const stats={checked,total:wallets.length,named:wallets.filter(w=>w.openSeaUsername).length,complete:checked===wallets.length,asOf:new Date(now).toISOString(),requests,updated,failed,stop:stop||null};
 snapshot.coverage.opensea=stats;
 return stats;
}

async function main(){
 const file=process.env.CENSUS_SNAPSHOT||'CryptoDickbutts-Website/census/snapshot.json';
 const snapshot=JSON.parse(await fs.readFile(file,'utf8'));
 let previous;
 try{previous=JSON.parse(execFileSync('git',['show','HEAD:'+file],{encoding:'utf8',maxBuffer:20*1024*1024,stdio:['ignore','pipe','ignore']}))}catch{previous=null}
 const strict=process.env.CENSUS_OPENSEA_ONLY==='true';
 const stats=await enrichOpenSea(snapshot,previous,{key:process.env.OPENSEA_API_KEY?.trim(),strict,ensOnly:process.env.CENSUS_ENS_ONLY==='true',limit:strict?180:500,timeout:strict?150000:360000});
 const tmp=file+'.opensea.tmp';await fs.writeFile(tmp,JSON.stringify(snapshot));await fs.rename(tmp,file);
 console.log('OpenSea username enrichment:',JSON.stringify(stats));
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))main().catch(e=>{console.error('OpenSea enrichment failed:',e.message);process.exitCode=1});
