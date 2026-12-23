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

const effects={
 'Mouth:Cigar':{draw:smoke,duration:2.5},
 'Hand:Camera':{draw:flash,duration:.45},
 'Eyes:Heart':{draw:hearts,duration:2.5},
 "Hand:Wizard's Staff":{draw:wizard,duration:2.1},
 'Dick:Dynamite':{draw:dynamite,duration:2.15},
 'Skin:Ghost':{draw:ghostAura,opacity:ghostOpacity,duration:2.35},
 'Hat:Candle':{draw:candle,duration:2.4},
 'Skin:Alien':{draw:alienBehind,duration:2.7},
 'Hand:Flamethrower':{draw:flame,duration:.95}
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
 let layer=null,originalOpacity='';
 const stop=()=>{
  if(animation!==null)cancelAnimationFrame(animation);
  animation=null;
  if(layer){layer.remove();layer=null;img.style.opacity=originalOpacity}
 };
 function play(){
  if(reduced.matches||!img.complete||!img.naturalWidth||animation!==null)return false;
  const effect=effects[keys[index++%keys.length]];
  originalOpacity=img.style.opacity;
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
   if(f!==last){last=f;g.clearRect(0,0,W,H);effect.draw(g,f/12,ox,oy);if(effect.opacity)img.style.opacity=String(effect.opacity(f/12))}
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
