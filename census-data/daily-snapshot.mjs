// Private, server-side job. No credentials are ever written or logged.
import fs from 'node:fs/promises';
import { loadEnvFile } from 'node:process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
export const STANDARD='0x42069abfe407c60cf4ae4112bedead391dba1cdb';
export const PASSPORT='0x8de765d95c83a790714c53ed8a820168cab9123c';
export const OG='0x495f947276749ce646f68ac8c248420045cb7b5e';
const CREATOR='6cef15e37392f13d0873dc18497ca8087c681e01';
const ZERO='0x'+'0'.repeat(40), DEAD='0x'+'0'.repeat(36)+'dead';
const address=x=>String(x??'').toLowerCase();
const isAddress=x=>/^0x[0-9a-f]{40}$/.test(address(x));
const citizen=x=>isAddress(x)&&address(x)!==ZERO&&address(x)!==DEAD;
const id=x=>BigInt(x).toString();
const bound=(x,n)=>Array.from({length:Math.ceil(x.length/n)},(_,i)=>x.slice(i*n,(i+1)*n));
export const expectedOGNames=new Set([...Array.from({length:159},(_,i)=>i+1),5000,7804]);
export const candidateIds=()=>Array.from({length:210},(_,i)=>(BigInt('0x'+CREATOR+'000000000000000000000000')+(BigInt(i)<<40n)+1n).toString());
export function validateOGMetadata(rows){
 const found=new Map();const candidates=new Set(candidateIds());
 for(const row of rows){
  if(!row?.tokenId||address(row.contract?.address)!==OG)continue;
  const tokenId=id(row.tokenId);if(!candidates.has(tokenId))continue;
  const match=String(row.name??row.raw?.metadata?.name??'').match(/^CryptoDickbutt\s*#(\d+)$/i);
  const label=match?Number(match[1]):null;
  // Names alone cannot establish a collection on a shared contract.
  // Require a known creator-encoded ID, exact token label, and collection slug.
  if(!expectedOGNames.has(label)||String(row.collection?.slug??'').toLowerCase()!=='untitled-collection-252906009')continue;
  if(found.has(label)&&found.get(label).id!==tokenId)throw Error('Duplicate OG display ID: '+label);
  found.set(label,{id:tokenId,label});
 }
 if(found.size!==expectedOGNames.size)throw Error('OG metadata not fully verified: '+found.size+'/'+expectedOGNames.size+'; manual allowlist review required.');
 return [...found.values()].sort((a,b)=>a.label-b.label);
}
export function validateOGAllowlist(list){
 if(!Array.isArray(list)||list.length!==161)throw Error('Expected a verified 161-item OG allowlist');
 const candidates=new Set(candidateIds()), ids=new Set(),labels=new Set();
 for(const t of list){
  if(!t||!candidates.has(String(t.id))||!expectedOGNames.has(t.label)||ids.has(t.id)||labels.has(t.label))throw Error('Invalid or duplicate OG allowlist entry');
  ids.add(t.id);labels.add(t.label);
 }
 return list;
}
export function parseOwners(owners){
 if(!Array.isArray(owners))throw Error('Invalid ownership response');
 const result=new Map();
 for(const entry of owners){
  const a=address(entry.ownerAddress);
  if(!isAddress(a)||!Array.isArray(entry.tokenBalances))throw Error('Invalid owner or token balances');
  for(const token of entry.tokenBalances){
   if(Number(token.balance)!==1)throw Error('Unexpected ERC721 balance');
   const key=id(token.tokenId);if(result.has(key))throw Error('Duplicate ERC721 ownership ID');
   result.set(key,a);
  }
 }
 return result;
}
export function assertStandard(map,expected){
 if(map.size!==expected.size||[...map.keys()].some(k=>!expected.has(k)))throw Error('Standard snapshot does not match the complete archive token IDs');
}
export function rankMap(wallets){
 const rows=wallets.map(w=>({address:w.address,n:w.standard.length+w.ogs.length})).filter(w=>w.n>0).sort((a,b)=>b.n-a.n||a.address.localeCompare(b.address));
 let rank=0,prev=-1;
 return Object.fromEntries(rows.map((w,i)=>{if(w.n!==prev)rank=i+1;prev=w.n;return [w.address,rank]}));
}
export function recordHistory(days,date,wallets){
 const cutoff=new Date(new Date(date+'T00:00:00Z').valueOf()-45*86400000).toISOString().slice(0,10);
 return {...Object.fromEntries(Object.entries(days).filter(([k])=>k>=cutoff&&k<date)),[date]:rankMap(wallets)};
}
export function snapshotFrom({asOf,standard,ogs,passports,standardLast,ogLast,history}){
 const wallets=new Map(),get=a=>{if(!wallets.has(a))wallets.set(a,{address:a,standard:[],ogs:[],passports:[],verifiedHonors:[],salesCoverage:false});return wallets.get(a)};
 for(const [t,a] of standard){if(citizen(a)){const h=standardLast.get(t);get(a).standard.push({id:Number(t),since:h?.owner===a?h.since:null});}}
 for(const o of ogs)if(citizen(o.owner)){const h=ogLast.get(o.id);get(o.owner).ogs.push({id:o.id,label:o.label,since:h?.owner===o.owner?h.since:null});}
 for(const [t,a] of passports)if(citizen(a))get(a).passports.push({id:t});
 const rows=[...wallets.values()].sort((a,b)=>a.address.localeCompare(b.address));
 for(const w of rows){
  if(w.standard.some(t=>standardLast.get(String(t.id))?.owner===w.address&&standardLast.mintOwner?.get(String(t.id))===w.address))w.verifiedHonors.push('The Historian');
  if((w.standard.length+w.ogs.length)>0&&standardLast.reacquired?.has(w.address))w.verifiedHonors.push('Prodigal Butt');
 }
 const target=new Date(new Date(asOf).valueOf()-30*86400000).toISOString().slice(0,10);
 const prior=history[target];
 for(const w of rows)if(prior&&Object.hasOwn(prior,w.address))w.priorRank=prior[w.address];
 return {asOf,mode:'live',coverage:{standard:true,og:true,passport:true,history:rows.every(w=>[...w.standard,...w.ogs].every(t=>!!t.since)),rank30:!!prior,sales:false},wallets:rows};
}
export function applyStandardHistory(rows,last=new Map()){
 const departed=new Map(), reacquired=new Set(), mintOwner=new Map();
 for(const tx of rows){
  if(tx.erc721TokenId==null||!isAddress(tx.to)||!isAddress(tx.from)||address(tx.to)===address(tx.from)||!tx.metadata?.blockTimestamp)continue;
  const token=id(tx.erc721TokenId),from=address(tx.from),to=address(tx.to);
  if(from===ZERO)mintOwner.set(token,to);
  if(!departed.has(token))departed.set(token,new Set());
  if(departed.get(token).has(to))reacquired.add(to);
  if(from!==ZERO)departed.get(token).add(from);
  last.set(token,{owner:to,since:tx.metadata.blockTimestamp});
 }
 last.mintOwner=mintOwner;last.reacquired=reacquired;return last;
}
export function applyOGHistory(rows,owner,needed){
 const result=new Map();
 for(const tx of rows){
  if(address(tx.to)!==owner||address(tx.from)===owner||!tx.metadata?.blockTimestamp)continue;
  for(const t of tx.erc1155Metadata??[]){
   const key=id(t.tokenId);
   if(needed.has(key)&&BigInt(t.value)>0n&&!result.has(key))result.set(key,{owner,since:tx.metadata.blockTimestamp});
  }
 }
 return result;
}
// One global request queue for REST and JSON-RPC: no burst fan-out.
export function alchemyClient(key,fetcher=fetch,maxRequests=650,{gapMs=1100,sleep=ms=>new Promise(r=>setTimeout(r,ms)),jitter=()=>Math.random()*500}={}){
 if(!key)throw Error('ALCHEMY_API_KEY not configured as a server-side secret');
 let count=0, queue=Promise.resolve();
 const limited=e=>e&&(Number(e.code)===429||Number(e.code)===-32005||/rate.limit|too many requests|throughput|compute units exceeded/i.test(String(e.message??'')));
 const call=(url,opts={},weight=1)=>{
  const work=async()=>{
   for(let attempts=0;attempts<6;attempts++){
    if(count+weight>maxRequests)throw Error('Daily Alchemy request budget exceeded; last good snapshot preserved.');
    count+=weight;
    let res,data,reason='network error',retryAfter=0;
    try{res=await fetcher(url,{...opts,signal:AbortSignal.timeout(45000)});}catch{}
    if(res){
     if(res.ok){
      try{data=await res.json()}catch{throw Error('Alchemy response was not JSON')}
      // A batch can contain HTTP-200, JSON-RPC 429 responses; retry only failed entries below.
      if(Array.isArray(data)||!limited(data?.error))return data;
      reason='JSON-RPC rate limit';
     }else{
      if(res.status!==429&&res.status<500)throw Error('Alchemy HTTP '+res.status+'; no publication');
      reason='HTTP '+res.status;
     }
     const header=res.headers?.get('Retry-After');
     if(header){const seconds=Number(header);retryAfter=Number.isFinite(seconds)?seconds*1000:Math.max(0,Date.parse(header)-Date.now())||0;}
    }
    if(attempts===5)throw Error('Alchemy '+reason+' after retries; last good snapshot preserved');
    await sleep(Math.max(retryAfter,Math.min(60000,2500*2**attempts)+jitter()));
   }
  };
  const run=queue.then(work);
  queue=run.catch(()=>{}).then(()=>sleep(gapMs));
  return run;
 };
 const base='https://eth-mainnet.g.alchemy.com';
 const nft=(method,params={})=>call(base+'/nft/v3/'+encodeURIComponent(key)+'/'+method+'?'+new URLSearchParams(params));
 const batch=(method,body)=>call(base+'/nft/v3/'+encodeURIComponent(key)+'/'+method,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
 const rpc=async (method,params)=>{const data=await call(base+'/v2/'+encodeURIComponent(key),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method,params})});if(data.error||data.result==null)throw Error('Alchemy RPC '+method+' failed (code '+String(data.error?.code??'unknown')+')');return data.result};
 // Small batches reduce elapsed time, without creating unbounded fallback concurrency.
 const rpcBatch=async (calls)=>{
  const result=[];
  for(const group of bound(calls,4)){
   const data=await call(base+'/v2/'+encodeURIComponent(key),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(group.map(([method,params],i)=>({jsonrpc:'2.0',id:i+1,method,params})))},group.length);
   if(!Array.isArray(data)||data.length!==group.length)throw Error('Invalid RPC batch response');
   const byId=new Map(data.map(x=>[x.id,x]));
   for(let i=0;i<group.length;i++){
    const x=byId.get(i+1);
    if(x&&!x.error&&x.result!=null){result.push(x.result);continue;}
    if(x?.error&&!limited(x.error))throw Error('Alchemy RPC '+group[i][0]+' batch error (code '+String(x.error.code??'unknown')+')');
    await sleep(3000+jitter());
    result.push(await rpc(...group[i]));
   }
  }
  return result;
 };
 const pages=async (load,field,limit=200)=>{const all=[],seen=new Set();let pageKey;for(let p=0;p<limit;p++){const r=await load(pageKey);if(!Array.isArray(r[field]))throw Error('Unexpected paginated response: '+field);all.push(...r[field]);pageKey=r.pageKey;if(!pageKey)return all;if(seen.has(pageKey))throw Error('Repeated page key');seen.add(pageKey);}throw Error('Alchemy pagination limit exceeded')};
 return {nft,batch,rpc,rpcBatch,pages,count:()=>count};
}
const word=n=>BigInt(n).toString(16).padStart(64,'0');
export function encodeOGBalanceBatch(group){
 if(!group.length||group.some(o=>!citizen(o.owner)&&o.owner!==DEAD))throw Error('Invalid OG balance batch');
 return '0x4e1273f4'+word(64)+word(64+32*(group.length+1))+word(group.length)+group.map(o=>o.owner.slice(2).padStart(64,'0')).join('')+word(group.length)+group.map(o=>word(o.id)).join('');
}
export function decodeOGBalanceBatch(data,n){
 if(typeof data!=='string'||!/^0x[0-9a-f]+$/i.test(data)||data.length!==2+64*(2+n))throw Error('Invalid ERC1155 balanceOfBatch response length');
 const values=data.slice(2).match(/.{64}/g).map(v=>BigInt('0x'+v));
 if(values[0]!==32n||values[1]!==BigInt(n))throw Error('Invalid ERC1155 balanceOfBatch response structure');
 return values.slice(2);
}
async function atomicJSON(file,value){await fs.mkdir(path.dirname(file),{recursive:true});const tmp=file+'.tmp';await fs.writeFile(tmp,JSON.stringify(value));await fs.rename(tmp,file);}
async function json(file,fallback){try{return JSON.parse(await fs.readFile(file,'utf8'))}catch(e){if(e.code==='ENOENT')return fallback;throw e}}
async function main(){
 // GitHub Actions supplies the secret as an environment variable. Local .env is optional and ignored.
 if(!process.env.ALCHEMY_API_KEY){try{loadEnvFile('.env')}catch{}}
 const client=alchemyClient(process.env.ALCHEMY_API_KEY?.trim());
 const here=path.dirname(fileURLToPath(import.meta.url)),root=path.resolve(here,'..');
 const catalogFile=process.env.CENSUS_CATALOG??path.join(root,'dist/catalog.js');
 const out=process.env.CENSUS_SNAPSHOT??path.join(root,'dist/snapshot.json');
 const state=process.env.CENSUS_STATE??path.join(root,'scripts/census-state');
 const raw=await fs.readFile(catalogFile,'utf8'), catalog=JSON.parse(raw.slice(raw.indexOf('['),raw.lastIndexOf(']')+1));
 const expected=new Set(catalog.map(([n])=>String(n)));
 if(expected.size!==5200)throw Error('Catalog is not the 5,200-token standard collection');
 const asOf=new Date().toISOString(), date=asOf.slice(0,10);
 const allowFile=path.join(state,'og-allowlist.json');
 let allow=await json(allowFile,null);
 if(!allow){
  const rows=[];
  for(const group of bound(candidateIds(),100)){
   const r=await client.batch('getNFTMetadataBatch',{tokens:group.map(tokenId=>({contractAddress:OG,tokenId,tokenType:'ERC1155'}))});
   const list=Array.isArray(r)?r:r.nfts;
   if(!Array.isArray(list))throw Error('Unexpected OG metadata batch format');
   rows.push(...list);
  }
  allow=validateOGMetadata(rows);
 }
 validateOGAllowlist(allow);
 const passportMeta=await client.nft('getContractMetadata',{contractAddress:PASSPORT});
 const pm=passportMeta.contract??passportMeta;
 if(address(pm.address)!==PASSPORT||!String(pm.name??pm.openseaMetadata?.collectionName??pm.openSeaMetadata?.collectionName??'').toLowerCase().includes('gooch island passport')||pm.tokenType!=='ERC721')throw Error('Passport contract metadata did not verify');
 const ownerPages=contract=>client.pages(k=>client.nft('getOwnersForContract',{contractAddress:contract,withTokenBalances:'true',...(k?{pageKey:k}:{})}),'owners',20);
 const standard=parseOwners(await ownerPages(STANDARD));assertStandard(standard,expected);
 const passports=parseOwners(await ownerPages(PASSPORT));
 const passportSupply=Number(pm.totalSupply);
 if(!Number.isSafeInteger(passportSupply)||passportSupply<=0||passportSupply>6900||passports.size!==passportSupply)throw Error('Passport census does not reconcile to contract supply');
 // Independently reconcile all OGs against Shared Storefront's public totalSupply(id).
 // Its balanceOf may include virtual, unminted creator balances, so only minted
 // one-copy tokens with a verified current owner count as citizenship.
 const ogSupply=new Map();
 for(const group of bound(allow,40)){
  const supply=await client.rpcBatch(group.map(o=>['eth_call',[{to:OG,data:'0xbd85b039'+BigInt(o.id).toString(16).padStart(64,'0')},'latest']]));
  for(let i=0;i<group.length;i++){
   if(!/^0x[0-9a-f]{64}$/i.test(supply[i]))throw Error('Invalid OG onchain supply response for #'+group[i].label);
   const actual=BigInt(supply[i]); if(actual!==0n&&actual!==1n)throw Error('Unexpected OG edition supply for #'+group[i].label);
   ogSupply.set(group[i].id,actual);
  }
 }
 const ogs=[],unownedOGs=[];
 for(const group of bound(allow,5)){
  const got=await Promise.all(group.map(async token=>{
   const owners=await client.pages(k=>client.nft('getOwnersForNFT',{contractAddress:OG,tokenId:token.id,...(k?{pageKey:k}:{})}),'owners',3);
   const supply=ogSupply.get(token.id);
   if(supply===0n&&owners.length===0){unownedOGs.push(token.label);return null;}
   if(supply!==1n||owners.length!==1||!isAddress(owners[0]))throw Error('OG supply/ownership needs review for #'+token.label+' (supply '+supply+', owners '+owners.length+')');
   return {...token,owner:address(owners[0])};
  }));ogs.push(...got.filter(Boolean));
 }
 if(ogs.length+unownedOGs.length!==allow.length)throw Error('OG supply failed to reconcile');
 console.log(JSON.stringify({verifiedOGIdentities:allow.length,mintedOGs:ogs.length,zeroSupplyOGs:unownedOGs.sort((a,b)=>a-b)}));
 // Independently confirm the reported ERC1155 balance for every OG.
 // Zero address cannot be queried as an ERC1155 holder and never receives citizenship.
 const zeroOwners=ogs.filter(o=>o.owner===ZERO); if(zeroOwners.length)console.log('OGs indexed to burn address: '+zeroOwners.map(o=>o.label).join(','));
 // ERC1155 balanceOfBatch verifies 40 balances in one eth_call. ABI encoding
 // is two dynamic arrays of equal length, not a JSON-RPC batch.
 for(const group of bound(ogs.filter(o=>o.owner!==ZERO),40)){
  const data=encodeOGBalanceBatch(group);
  const raw=await client.rpc('eth_call',[{to:OG,data},'latest']);
  const balances=decodeOGBalanceBatch(raw,group.length);
  for(let i=0;i<balances.length;i++)if(balances[i]!==1n)throw Error('OG ERC1155 balance mismatch for #'+group[i].label);
 }
 console.log('All nonzero OG owner balances independently verified.');
 const history=await json(path.join(state,'rank-history.json'),{});
 // Holding history is optional: if a request fails, do not invent tenure or award loyalty.
 let standardLast=new Map(),ogLast=new Map(),historyError=false;
 const transferPages=(contract,category,extra={},limit=200)=>client.pages(k=>client.rpc('alchemy_getAssetTransfers',[{fromBlock:'0x0',toBlock:'latest',contractAddresses:[contract],category:[category],withMetadata:true,excludeZeroValue:false,order:'asc',maxCount:'0x3e8',...extra,...(k?{pageKey:k}:{})}]),'transfers',limit);
 try{standardLast=applyStandardHistory(await transferPages(STANDARD,'erc721'))}catch{historyError=true}
 const ogOwners=new Map();for(const o of ogs)if(citizen(o.owner)){if(!ogOwners.has(o.owner))ogOwners.set(o.owner,new Set());ogOwners.get(o.owner).add(o.id)}
 // Largest OG holdings are checked first; per-wallet query cap avoids scanning the entire shared contract.
 for(const [owner,needed] of [...ogOwners].sort((a,b)=>b[1].size-a[1].size)){
  if(client.count()>600){historyError=true;break}
  try{const transfers=await transferPages(OG,'erc1155',{toAddress:owner,order:'desc'},6);for(const [token,t] of applyOGHistory(transfers,owner,needed))ogLast.set(token,t)}catch{historyError=true}
 }
 const snap=snapshotFrom({asOf,standard,ogs,passports,standardLast,ogLast,history});
 if(historyError)snap.coverage.history=false;
 snap.coverage.ogIdentities=allow.length; snap.coverage.ogUnownedLabels=unownedOGs;
 snap.coverage.notes='Wallet-level holdings verified. OGs with zero on-chain supply do not count as citizens. Unknown tenure and sale-based honors are omitted. Rank movement becomes available after a verified 30-day snapshot.';
 // Never overwrite the live data before all three ownership sets reconcile.
 await atomicJSON(allowFile,allow);
 await atomicJSON(path.join(state,'rank-history.json'),recordHistory(history,date,snap.wallets));
 await atomicJSON(out,snap);
 console.log(JSON.stringify({standard:standard.size,ogs:ogs.length,passports:passports.size,wallets:snap.wallets.length,alchemyRequests:client.count(),coverage:snap.coverage}));
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){main().catch(e=>{console.error('Census refresh failed: '+(e?.message??'unknown error'));process.exitCode=1})}
