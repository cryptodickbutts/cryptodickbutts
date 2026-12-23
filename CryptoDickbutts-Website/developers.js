(()=>{
const $=id=>document.getElementById(id);
const api='https://mcp.cryptodickbutts.com/image/';
const idInput=$('dev-id'),bg=$('dev-background'),status=$('dev-status'),img=$('dev-image');
let sequence=0;const sheets=new Map();
function valid(id){return Number.isInteger(id)&&id>=160&&id<=5360&&id!==5000}
async function sheet(id){const n=Math.floor(id/100);if(!sheets.has(n))sheets.set(n,fetch('sheet'+n+'.json?v=mask-repair-1').then(r=>{if(!r.ok)throw Error('Could not load image');return r.json()}).catch(e=>{sheets.delete(n);throw e}));return sheets.get(n)}
async function load(){const serial=++sequence,id=Number(idInput.value),background=bg.value; $('api-url').textContent='';$('api-html').textContent='';$('dev-open').removeAttribute('href');img.removeAttribute('src');
 if(!valid(id)){status.textContent='Enter an indexed ID from 160 to 5360, excluding 5000.';return}
 status.textContent='Loading #'+id+'…';
 try{const data=(await sheet(id))[id]?.[background==='original'?1:0];if(serial!==sequence)return;if(!data)throw Error('Image unavailable');
  img.src='data:image/png;base64,'+data;img.alt='CryptoDickbutt #'+id+' with '+background+' background';
  const url=api+id+'.png?background='+background;
  $('api-url').textContent=url;$('dev-open').href=url;
  $('api-html').textContent='<img src="'+url+'" width="216" height="216" style="image-rendering:pixelated" alt="CryptoDickbutt #'+id+'">';
  status.textContent='#'+id+' · '+(background==='original'?'Original artwork':'Transparent cutout')+' · 54 × 54';
 }catch(e){if(serial===sequence)status.textContent='Unable to load that image. Please try again.'}
}
$('dev-load').addEventListener('click',load);bg.addEventListener('change',load);idInput.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();load()}});
$('dev-random').addEventListener('click',()=>{let id=160+Math.floor(Math.random()*5200);if(id>=5000)id++;idInput.value=id;load()});
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{const value=$(b.dataset.copy).textContent.trim();if(!value)return;try{await navigator.clipboard.writeText(value);const label=b.textContent;b.textContent='Copied!';setTimeout(()=>b.textContent=label,1400)}catch{const t=$('toast');t.textContent='Select and copy the text manually.';t.hidden=false;setTimeout(()=>t.hidden=true,2500)}}));
fetch('featured.json').then(r=>r.json()).then(data=>document.querySelectorAll('[data-hero-id]').forEach(i=>{const s=data[i.dataset.heroId];if(s)i.src='data:image/png;base64,'+s})).catch(()=>{});
load();
})();
;import("/footer.mjs?v=1").catch(()=>{});
