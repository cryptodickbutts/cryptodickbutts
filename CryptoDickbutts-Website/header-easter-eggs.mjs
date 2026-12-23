// Gooch Island decorative header Easter eggs. No Collection/card/export mutations.
const S=1,art=54,ox=11,oy=6,W=76,H=66;
function pix(g,x,y,pat,colors,ox,oy){for(let j=0;j<pat.length;j++)for(let i=0;i<pat[j].length;i++){let c=colors[pat[j][i]];if(c){g.fillStyle=c;g.fillRect(ox+(Math.round(x)+i)*S,oy+(Math.round(y)+j)*S,S,S)}}}
function sq(g,x,y,c,ox,oy,n=1){pix(g,x,y,['1'.repeat(n)],{'1':c},ox,oy)}
function star(g,x,y,c,ox,oy,big=false){pix(g,x,y,big?['..1..','..1..','11211','..1..','..1..']:['.1.','121','.1.'],{'1':c,'2':'#fffef9'},ox,oy)}
function alpha(g,a,fn){g.globalAlpha=Math.max(0,Math.min(1,a));fn();g.globalAlpha=1}
function wizard(g,t,ox,oy){let q=t%3.1;if(q>2.1)return;for(let n=0;n<4;n++){let a=(q+n*.44)/2.2;if(a<0||a>1)continue;let x=8+Math.cos(a*6.3+n*1.7)*(5+6*a),y=32-12*a+Math.sin(a*6+n)*4;alpha(g,Math.min(1,(1-a)*3),()=>star(g,x,y,n%2?'#ffed8a':'#258de1',ox,oy,n===1))}}
function dynamite(g,t,ox,oy){let q=t%3.2;if(q>2.15)return;for(let n=0;n<7;n++){let f=(q*1.7+n*.18)%1;let ang=-Math.PI*.95+n*.53;let x=42+Math.cos(ang)*f*9,y=23+Math.sin(ang)*f*9+4*f*f;alpha(g,1-f*.6,()=>{sq(g,x,y,n%3===0?'#fff9a4':n%2?'#f13f24':'#ffb832',ox,oy,n%3===0?2:1)})};star(g,41,21,'#fff08f',ox,oy)}
function ghostAura(g,t,ox,oy){let q=t%3.5;if(q>2.4)return;for(let n=0;n<3;n++){let p=(q+n*.48)%2.1/2.1;alpha(g,Math.sin(Math.PI*p)*.8,()=>pix(g,16+n*8+Math.sin(p*7)*2,22-16*p,['.11.','1221','.11.'],{'1':'#e0f7f3','2':'#fffefa'},ox,oy))}}
function ghostOpacity(t){let q=t%3.5;return q<2.35?1-.83*Math.sin(Math.PI*Math.min(1,q/2.35))**2:1}
function candle(g,t,ox,oy){let q=t%3.2;if(q>2.4)return;const bend=Math.round(Math.sin(q*6));alpha(g,.26+.13*Math.sin(q*6),()=>pix(g,20,0,['...111...','..11111..','.1111111.','111111111','111111111','.1111111.','..11111..','...111...'],{'1':'#ffcc58'},ox,oy));for(let i=0;i<2;i++){let p=(q+i*.8)%1.4/1.4;alpha(g,1-p,()=>sq(g,24+bend+(i?2:-1)*p,3-6*p,i?'#ffb22a':'#ffed8c',ox,oy))}}
const ufo=['...111111...','..12222221..','.1122222211.','133333333331','134343434341','.1111111111.','....5555....'];
function alienBehind(g,t,ox,oy){let q=t%3.8;if(q<.17||q>2.7)return;let p=(q-.17)/2.53;let x=8+28*p,y=-3+Math.round(Math.sin(Math.PI*p)*3);if(p>.28&&p<.76)alpha(g,.22,()=>{for(let j=0;j<12;j++){let w=3+Math.floor(j*.64);pix(g,x+6-Math.floor(w/2),y+7+j,['1'.repeat(w)],{'1':'#68d4cd'},ox,oy)}});pix(g,x,y,ufo,{'1':'#253b4d','2':'#c8f6fa','3':'#7e8f9a','4':'#fce57e','5':'#f2e96c'},ox,oy)}
function flame(g,t,ox,oy){let q=t%3.5;if(q>.95)return;let p=q/.95;const reach=Math.min(15,Math.floor(4+16*Math.sin(Math.PI*p)));for(let j=0;j<7;j++){let chars='';for(let i=0;i<reach;i++){let center=3+Math.round(Math.sin(i*.58+q*10)*.6);let w=1+Math.floor(2*Math.sin((i+1)/Math.max(1,reach)*Math.PI));let d=Math.abs(j-center);chars+=d>w?'.':d===w?'1':d===0?'3':'2'}pix(g,6-reach,30+j,[chars],{'1':'#e94624','2':'#ffae36','3':'#fff4a3'},ox,oy)}}
const smokePatterns=[['.1.','111','.2.'],['.11.','1111','.222','..2.'],['..11.','.1111','12221','.222.']];
const smokeColors=[{'1':'#fff6e5','2':'#d9c7b9'},{'1':'#f0e9df','2':'#c5b9b2'},{'1':'#e6e0dd','2':'#c2b9b8'}];
const heart=['.11.11.','1111111','1a11111','.11111.','..111..','...1...'];
function smoke(g,t,ox,oy){for(let n=0;n<4;n++){let p=((t+n*0.62)%2.5)/2.5;if(p>.93)continue;let x=Math.round(13-5*p+Math.sin(p*6+n)*1.4),y=Math.round(23-17*p);let stage=Math.min(2,Math.floor(p*3));g.globalAlpha=Math.min(1,(1-p)*2.1);pix(g,x,y,smokePatterns[stage],smokeColors[stage],ox,oy)}g.globalAlpha=1}
function flash(g,t,ox,oy){let p=(t+0.1)%3.8;if(p<0.34){let phase=p<0.16?0:1;let pattern=phase===0?['....1....','....1....','..1.1.1..','...222...','111222111','...222...','..1.1.1..','....1....','....1....']:['...1...','.......','.1...1.','...2...','.1...1.','.......','...1...'];pix(g,phase===0?15:16,phase===0?27:28,pattern,{'1':'#fff3ae','2':'#fffef8'},ox,oy);}}
function hearts(g,t,ox,oy){for(let n=0;n<3;n++){let p=((t+n*.72)%2.5)/2.5;if(p>.94)continue;let x=Math.round([15,27,21][n]+[-7,6,0][n]*p+Math.sin(p*7+n)),y=Math.round(18-16*p);g.globalAlpha=Math.min(1,(1-p)*2.3);pix(g,x,y,heart,{'1':['#e94270','#d93668','#fa5d89'][n],'a':'#ffb8cc'},ox,oy)}g.globalAlpha=1;}

// Approved second wave. Animate a temporary overlay, never the asset data.
function hop(t,start,end,height){const q=(t-start)/(end-start);return q>0&&q<1?Math.round(-height*Math.sin(Math.PI*q)):0}
function robot(g,t,ox,oy,img){
 g.drawImage(img,ox,oy,54,54);
 if((t>.55&&t<.82)||(t>1.65&&t<1.92)){
  const yy=t<1?21:33,dx=Math.floor(t*36)%2?2:-2;
  g.clearRect(ox+16,oy+yy,25,3);
  g.drawImage(img,16,yy,25,3,ox+16+dx,oy+yy,25,3);
  pix(g,11,yy,['11111'],{'1':'#58dce1'},ox,oy);pix(g,35,yy+1,['1111'],{'1':'#ff776d'},ox,oy);
 }
 for(let n=0;n<5;n++){const q=(t-.35-n*.19)/1.1;if(q>=0&&q<1){const a=n*2.4;star(g,24+Math.cos(a)*q*12,8+Math.sin(a)*q*8,'#39aaca',ox,oy,n===2)}}
 if(t>2.15&&t<2.35)star(g,24,9,'#fff19c',ox,oy,true);
}
function snow(g,t,ox,oy){for(let i=0;i<20;i++){const q=(t*.38+i*.173)%1,x=-4+(i*19)%65+Math.sin(q*7+i)*2,y=-5+q*58;alpha(g,Math.min(1,t*3,(3.2-t)*3)*(.7+(i%3)*.15),()=>{if(i%4===0)star(g,x,y,'#f7fcff',ox,oy);else sq(g,x,y,'#fffdf7',ox,oy,i%3===0?2:1)})}}
function paparazzi(g,t,ox,oy){for(const [s,x,y] of [[.15,2,16],[.58,46,10],[1.05,5,33],[1.42,53,25],[2.18,43,3]]){const q=(t-s)/.24;if(q>=0&&q<1)alpha(g,1-q*.75,()=>{star(g,x,y,'#ffdd68',ox,oy,q<.65);if(q<.3)star(g,x+4,y-5,'#ffffff',ox,oy)})}}
function lisa(g,t,ox,oy){if(t>.35&&t<2.15){sq(g,25,25,'#241c14',ox,oy);if(t>.8&&t<1.65)star(g,40,13,'#e9b747',ox,oy)}}
function burst(g,x,y,q,col,ox,oy){if(q<0||q>1)return;for(let i=0;i<12;i++){const a=i*Math.PI*2/12,r=2+q*12;alpha(g,(1-q)*.8+.15,()=>{sq(g,x+Math.cos(a)*r,y+Math.sin(a)*r,col,ox,oy);if(q<.5)sq(g,x+Math.cos(a)*(r-2),y+Math.sin(a)*(r-2),'#fff9d9',ox,oy)})}if(q<.3)star(g,x,y,'#fffdf7',ox,oy,true)}
function liberty(g,t,ox,oy){const q=Math.round(Math.sin(t*14));if(t>.1&&t<3.4){sq(g,8,32+q,'#ffb027',ox,oy);sq(g,9,31+q,'#fff2a3',ox,oy);sq(g,7,32+q,'#ffd972',ox,oy)}
 for(const [s,x,y,c] of [[.25,2,7,'#e47778'],[.95,49,7,'#258d9a'],[1.62,47,23,'#ffb946'],[2.3,6,3,'#eab342']])burst(g,x,y,(t-s)/.9,c,ox,oy)
}
// Exact companion templates. Every colored pixel is checked before moving it.
// Other traits (including long handheld items and hats) remain in the parent.
const companionBytes={"Shiba":"KhoAAAD/MhoAAAD/KRsAAAD/Khv2uZX/KxsAAAD/MRsAAAD/Mhv2uZX/MxsAAAD/KRwAAAD/Khz2uZX/Kxz2uZX/LBwAAAD/MBwAAAD/MRz2uZX/Mhz2uZX/MxwAAAD/KR0AAAD/Kh32uZX/Kx32uZX/LB0AAAD/LR0AAAD/Lh0AAAD/Lx0AAAD/MB0AAAD/MR32uZX/Mh32uZX/Mx0AAAD/KR4AAAD/Kh72uZX/Kx72uZX/LB72uZX/LR72uZX/Lh72uZX/Lx72uZX/MB72uZX/MR72uZX/Mh72uZX/Mx4AAAD/KR8AAAD/Kh/2uZX/Kx8AAAD/LB8AAAD/LR8AAAD/Lh/2uZX/Lx8AAAD/MB8AAAD/MR8AAAD/Mh/2uZX/Mx8AAAD/KSAAAAD/KiD2uZX/KyAAAAD/LCAAAAD/LSAAAAD/LiAAAAD/LyAAAAD/MCAAAAD/MSAAAAD/MiD2uZX/MyAAAAD/KSEAAAD/KiH2uZX/KyH2uZX/LCH2uZX/LSH2uZX/LiH2uZX/LyH2uZX/MCH2uZX/MSH2uZX/MiH2uZX/MyEAAAD/KSIAAAD/KiL2uZX/KyL2uZX/LCL2uZX/LSIAAAD/LiIAAAD/LyIAAAD/MCL2uZX/MSL2uZX/MiL2uZX/MyIAAAD/KSMAAAD/KiMAAAD/KyP2uZX/LCP2uZX/LSP2uZX/LiP2uZX/LyP2uZX/MCP2uZX/MSP2uZX/MiMAAAD/MyMAAAD/KiQAAAD/KyQAAAD/LCQAAAD/LSQAAAD/LiQAAAD/LyQAAAD/MCQAAAD/MSQAAAD/MiQAAAD/KiUAAAD/KyX2uZX/LCX2uZX/LSX2uZX/LiX2uZX/LyX2uZX/MCX2uZX/MSX2uZX/MiUAAAD/KSYAAAD/Kib2uZX/KyYAAAD/LCb2uZX/LSYAAAD/Lib2uZX/LyYAAAD/MCb2uZX/MSYAAAD/Mib2uZX/MyYAAAD/KScAAAD/Kif2uZX/KycAAAD/LCf2uZX/LScAAAD/Lif2uZX/LycAAAD/MCf2uZX/MScAAAD/Mif2uZX/MycAAAD/KCgAAAD/KSj2uZX/Kij2uZX/KygAAAD/LCj2uZX/LSgAAAD/Lij2uZX/LygAAAD/MCj2uZX/MSgAAAD/Mij2uZX/Myj2uZX/NCgAAAD/KCkAAAD/KSkAAAD/KikAAAD/KykAAAD/LCn2uZX/LSkAAAD/LikAAAD/LykAAAD/MCn2uZX/MSkAAAD/MikAAAD/MykAAAD/NCkAAAD/LCoAAAD/MCoAAAD/","Buddy":"KB4AAAD/KR4AAAD/Kh4AAAD/Kx4AAAD/Jx8AAAD/KB//////KR//////Kh//////Kx//////LB8AAAD/JyAAAAD/KCD/6tL/KSD/6tL/KiD/6tL/KyD/6tL/LCAAAAD/JyEAAAD/KCEAAAD/KSH/6tL/KiEAAAD/KyH/6tL/LCEAAAD/MSEAAAD/JyIAAAD/KCIAAAD/KSL/6tL/KiIAAAD/KyL/6tL/LCIAAAD/LSIAAAD/LiIAAAD/MCIAAAD/JyMAAAD/KCP/6tL/KSP/6tL/KiP/6tL/KyP/6tL/LCMAAAD/LSPkxKn/LiP/////LyMAAAD/JyQAAAD/KCQAAAD/KSQAAAD/KiQAAAD/KyT/6tL/LCT/6tL/LST/6tL/LiQAAAD/LyQAAAD/JyUAAAD/KCXkxKn/KSX/6tL/KiX/6tL/KyX/6tL/LCX/6tL/LSX/6tL/LiX/6tL/LyUAAAD/KCYAAAD/KSbkxKn/KibkxKn/KybkxKn/LCbkxKn/LSbkxKn/LibkxKn/LyYAAAD/KScAAAD/KicAAAD/KycAAAD/LCcAAAD/LScAAAD/LicAAAD/KigAAAD/LSgAAAD/KSkAAAD/KikAAAD/LCkAAAD/LSkAAAD/"};
function prepareCompanion(img,name){
 try{
  const parent=document.createElement('canvas'),pet=document.createElement('canvas');parent.width=parent.height=pet.width=pet.height=54;
  const pg=parent.getContext('2d',{willReadFrequently:true}),cg=pet.getContext('2d');pg.drawImage(img,0,0,54,54);
  const data=pg.getImageData(0,0,54,54),petData=cg.createImageData(54,54);
  const expected=Uint8Array.from(atob(companionBytes[name]),c=>c.charCodeAt(0));
  for(let i=0;i<expected.length;i+=6){const o=(expected[i+1]*54+expected[i])*4;for(let c=0;c<4;c++){if(data.data[o+c]!==expected[i+2+c])return null;petData.data[o+c]=data.data[o+c]}}
  for(let i=0;i<expected.length;i+=6){const o=(expected[i+1]*54+expected[i])*4;data.data.fill(0,o,o+4)}
  pg.putImageData(data,0,0);cg.putImageData(petData,0,0);return {parent,pet}
 }catch{return null}
}
function shiba(g,t,ox,oy,img,parts){
 if(parts){const b=hop(t,.15,.7,5)+hop(t,.75,1.3,4);g.drawImage(parts.parent,ox,oy);g.drawImage(parts.pet,ox,oy+b)}
 if(t>.31&&t<.8){pix(g,55,21,['11','..1'],{'1':'#272323'},ox,oy);sq(g,57,24,'#272323',ox,oy,3);sq(g,57,17,'#272323',ox,oy,3)}
 if(t>1.25&&t<2.15)alpha(g,Math.min(1,(2.15-t)*2),()=>pix(g,40,Math.round(22-(t-1.25)*9),heart,{'1':'#e84d73','a':'#ffb8cc'},ox,oy))
}
function buddy(g,t,ox,oy,img,parts){
 if(parts){const a=hop(t,.25,.8,4)+hop(t,1.25,1.8,4),b=hop(t,.48,1.03,4)+hop(t,1.48,2.03,4);g.drawImage(parts.parent,ox,oy+a);g.drawImage(parts.pet,ox,oy+b)}
 if(t>1.88&&t<2.8)alpha(g,Math.min(1,(2.8-t)*3),()=>pix(g,42,Math.round(22-(t-1.88)*7),heart,{'1':'#e84d73','a':'#ffb8cc'},ox,oy))
}

const effects={
 'Mouth:Cigar':{draw:smoke,duration:2.5},
 'Hand:Camera':{draw:flash,duration:.45},
 'Eyes:Heart':{draw:hearts,duration:2.5},
 "Hand:Wizard's Staff":{draw:wizard,duration:2.1},
 'Dick:Dynamite':{draw:dynamite,duration:2.15},
 'Skin:Ghost':{draw:ghostAura,opacity:ghostOpacity,duration:2.35},
 'Hat:Candle':{draw:candle,duration:2.4},
 'Skin:Alien':{draw:alienBehind,duration:2.7},
 'Hand:Flamethrower':{draw:flame,duration:.95},
 'Skin:Robot':{draw:robot,duration:2.5,replace:true},
 'Hat:Santa':{draw:snow,duration:3.2},
 'Legendary:Paris':{draw:paparazzi,duration:2.5},
 'Legendary:Dicka Lisa':{draw:lisa,duration:2.25},
 'Legendary:Lady Libutty':{draw:liberty,duration:3.4},
 'Special:Shiba':{draw:shiba,duration:2.2,replace:true,prepare:'Shiba'},
 'Special:Buddy':{draw:buddy,duration:2.85,replace:true,prepare:'Buddy'}
};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const touch=matchMedia('(hover: none), (pointer: coarse)');
const cache=new Map();
function loadSheet(id){
 const n=Math.floor(id/100);
 if(!cache.has(n))cache.set(n,fetch('/sheet'+n+'.json?v=alpha-repair-2').then(r=>{if(!r.ok)throw Error('Image unavailable');return r.json()}).catch(e=>{cache.delete(n);throw e}));
 return cache.get(n).then(sheet=>{const row=sheet[id];if(!row?.[0])throw Error('Missing sprite');return 'data:image/png;base64,'+row[0]});
}
let entries;
async function getCatalog(){
 if(typeof catalog!=='undefined'&&Array.isArray(catalog))return catalog;
 const res=await fetch('/catalog.js');if(!res.ok)throw Error('Catalog unavailable');
 const data=await res.text(),a=JSON.parse(data.slice(data.indexOf('['),data.lastIndexOf(']')+1));
 if(a.length!==5200)throw Error('Invalid catalog');return a;
}
const keysFor=t=>Object.keys(effects).filter(k=>{const i=k.indexOf(':');return t?.[k.slice(0,i)]===k.slice(i+1)});
function sample(rows,n){
 const candidates=rows.slice();for(let i=0;i<n;i++){let j=i+Math.floor(Math.random()*(candidates.length-i));[candidates[i],candidates[j]]=[candidates[j],candidates[i]]}
 return candidates.slice(0,n)
}
function pick(n){
 const rows=sample(entries,n);
 // Ensure at least one discoverable Easter egg in a small parade, while all other
 // slots are sampled uniformly from the full collection without replacement.
 if(!rows.some(([,t])=>keysFor(t).length)){
  const eligible=entries.filter(([id,t])=>keysFor(t).length&&!rows.some(r=>r[0]===id));
  if(eligible.length)rows[Math.floor(Math.random()*rows.length)]=sample(eligible,1)[0]
 }
 return rows;
}
function mountEffect(host,img,traits){
 if(host.dataset.easterReady)return;
 host.dataset.easterReady='true';
 const keys=keysFor(traits);if(!keys.length)return;
 host.classList.add('cdb-easter-host');
 let animation=null,last=0,tapUntil=0,pointerType='',index=0;
 let layer=null,originalOpacity='';const prepared=new Map();
 const stop=()=>{
  if(animation!==null)cancelAnimationFrame(animation);
  animation=null;
  if(layer){layer.remove();layer=null;img.style.opacity=originalOpacity}
 };
 function play(){
  if(reduced.matches||!img.complete||!img.naturalWidth||animation!==null)return false;
  const effect=effects[keys[index++%keys.length]];
  originalOpacity=img.style.opacity;
  if(effect.prepare&&!prepared.has(effect.prepare))prepared.set(effect.prepare,prepareCompanion(img,effect.prepare));
  const parts=prepared.get(effect.prepare),replace=effect.replace&&(!effect.prepare||parts);
  layer=document.createElement('canvas');layer.className='cdb-easter-canvas';layer.width=W;layer.height=H;layer.setAttribute('aria-hidden','true');
  host.append(layer);const g=layer.getContext('2d');if(!g){stop();return false}
  g.imageSmoothingEnabled=false;
  const start=performance.now();last=-1;
  function loop(now){
   if(!host.isConnected||reduced.matches){stop();return}
   const t=(now-start)/1000;if(t>=effect.duration){stop();return}
   // Align overlay to the actual rendered 54px sprite, including responsive sizes.
   const ir=img.getBoundingClientRect(),hr=host.getBoundingClientRect(),scale=ir.width/54;
   layer.style.width=W*scale+'px';layer.style.height=H*scale+'px';
   layer.style.left=ir.left-hr.left-host.clientLeft-ox*scale+'px';
   layer.style.top=ir.top-hr.top-host.clientTop-oy*scale+'px';
   const f=Math.floor(t*12);
   if(f!==last){last=f;g.clearRect(0,0,W,H);effect.draw(g,f/12,ox,oy,img,parts);if(replace)img.style.opacity='0';else if(effect.opacity)img.style.opacity=String(effect.opacity(f/12))}
   animation=requestAnimationFrame(loop)
  }
  animation=requestAnimationFrame(loop);return true
 }
 host.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'||e.pointerType==='pen')play()});
 host.addEventListener('focus',()=>{if(host.matches(':focus-visible'))play()});
 host.addEventListener('pointerdown',e=>{pointerType=e.pointerType});
 host.addEventListener('click',e=>{
  if((pointerType==='touch'||(touch.matches&&e.detail>0))&&!reduced.matches&&Date.now()>tapUntil){
   if(play()){tapUntil=Date.now()+2500;e.preventDefault();e.stopImmediatePropagation();return}
  }
  stop()
 },true);
}
function bindMain(db){
 const el=document.querySelector('#parade');if(!el)return;
 const bind=()=>{for(const button of el.querySelectorAll('button')){const im=button.querySelector('img'),id=Number(im?.alt.match(/#(\d+)/)?.[1]);if(im&&db.has(id))mountEffect(button,im,db.get(id))}};
 bind();new MutationObserver(bind).observe(el,{childList:true});
}
function randomParade(container,n,kind){
 const selection=pick(n),hosts=[];
 for(const [id,t] of selection){
  const a=document.createElement('a'),img=new Image();a.href='/#'+id;a.title='CryptoDickbutt #'+id;a.setAttribute('aria-label','View CryptoDickbutt #'+id);a.className='cdb-header-citizen';img.alt='CryptoDickbutt #'+id;img.decoding='async';img.width=54;img.height=54;
  a.append(img);hosts.push(a);
  loadSheet(id).then(src=>{img.src=src;mountEffect(a,img,t)}).catch(()=>{img.alt='CryptoDickbutt #'+id})
 }
 container.removeAttribute('aria-hidden');container.replaceChildren(...hosts);container.dataset.cdbRandomized='true';
}
async function init(){
 const main=document.querySelector('#parade'),about=document.querySelector('#portraits'),census=document.querySelector('main > .hero > .parade'),dev=document.querySelector('.devhero .devparade');
 if(!main&&!about&&!census&&!dev)return;
 entries=await getCatalog();const db=new Map(entries);
 const style=document.createElement('style');style.textContent=`
.cdb-easter-host{position:relative}
.cdb-easter-canvas{position:absolute;z-index:3;pointer-events:none;image-rendering:pixelated;max-width:none!important;max-height:none!important}
.cdb-header-citizen{display:block;position:relative;text-decoration:none;color:inherit}
.cdb-header-citizen img{display:block;image-rendering:pixelated;width:100%;height:auto;aspect-ratio:1;object-fit:contain}
#portraits .cdb-header-citizen img{height:100%;width:100%}
.hero .parade .cdb-header-citizen{flex:0 0 auto}
.hero .parade .cdb-header-citizen img{display:block;width:105px;height:105px}
.devparade .cdb-header-citizen{width:100%;max-width:216px}
.devparade .cdb-header-citizen img{width:100%;max-width:none;transform:none}
.devparade .cdb-header-citizen:nth-child(even){transform:translateY(12px)}
@media(max-width:1000px){.hero .parade .cdb-header-citizen img{width:76px;height:76px}}
@media(max-width:640px){.devparade .cdb-header-citizen{width:25%;max-width:112px}.devparade .cdb-header-citizen:nth-child(even){transform:none}}
@media(max-width:650px){.hero .parade .cdb-header-citizen img{width:65px;height:65px}}
@media(prefers-reduced-motion:reduce){#parade button:hover,#portraits a:hover img{transform:none}}
`;document.head.append(style);
 if(main)bindMain(db);
 if(about)randomParade(about,12,'about');
 if(census)randomParade(census,4,'census');
 if(dev)randomParade(dev,4,'dev');
}
init().catch(()=>{}); // Existing site continues to function if decorative assets fail.
