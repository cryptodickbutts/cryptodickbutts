// SEIZE THE MEMES OF PRODUCTION.
const islandMath=String.raw`
        ##########
      ##..........##
    ##..............##
  ##..................##
  ####........######..##
####..##....####....####
####..####..####....####
  ######......######..##
  ##..####............##
  ##..................##
  ##############......##              ####
  ##..................##            ##..##
  ##..........##..##..########    ##....##
  ##..........##..##..##......####....##
  ##..........##..##......######....####
  ##........##......##..........##....##
    ##......####..####............####
    ##........######..............##
      ##..........................##
      ##........................##
        ############......######
        ##..##      ##..##
        ##..##      ##..##
      ####..##    ####..##
    ##......##  ##......##
      ######      ######

            1D = 1B
`;
console.info(islandMath);
// Gooch Island's most important mathematical discovery.
function calculatorState(){
 let value='0',held=null,operator=null,replace=true,unit='D',error=false;
 const reset=()=>{value='0';held=null;operator=null;replace=true;error=false};
 const format=n=>Number.isFinite(n)?String(Number(n.toPrecision(12))):'ERR';
 const apply=()=>{if(held===null||!operator)return;const a=held,b=Number(value);const n=operator==='+'?a+b:operator==='−'?a-b:operator==='×'?a*b:b===0?NaN:a/b;value=format(n);error=value==='ERR';held=null;operator=null;replace=true};
 return {
  press(key){
   if(key==='swap'){unit=unit==='D'?'B':'D';return}
   if(key==='AC'){reset();return}
   if(error)reset();
   if(/^\d$/.test(key)){if(replace||value==='0'){value=key;replace=false}else if(value.length<12)value+=key;return}
   if(key==='.'){if(replace){value='0.';replace=false}else if(!value.includes('.')&&!value.includes('e'))value+='.';return}
   if(key==='±'){if(Number(value)!==0)value=value.startsWith('-')?value.slice(1):'-'+value;return}
   if(key==='⌫'){if(!replace)value=value.length<=1||value.length===2&&value.startsWith('-')?'0':value.slice(0,-1);return}
   if(key==='='){if(!replace)apply();else if(held!==null&&operator)apply();return}
   if(['+','−','×','÷'].includes(key)){if(held!==null&&!replace)apply();if(error)return;held=Number(value);operator=key;replace=true}
  },
  view(){return {value,unit,other:unit==='D'?'B':'D',status:error?"Even Gooch Island can't divide by zero.":Number(value)===69?'Nice.':operator?format(held)+' '+operator:'1D = 1B'}}
 };
}
function attachCalculator(trigger){
 let dialog=null;
 const open=()=>{
  if(!dialog){
   const css=document.createElement('style');
   css.textContent=`
   #gooch-calculator{box-sizing:border-box;width:min(92vw,350px);max-height:92dvh;overflow:auto;padding:16px;background:#ffda54;color:#19191b;border:2px solid #19191b;border-radius:13px;box-shadow:5px 5px #19191b;text-align:left;font:14px system-ui,sans-serif}
   #gooch-calculator::backdrop{background:#17162e88}
   #gooch-calculator *{box-sizing:border-box}
   #gooch-calculator .gc-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:13px}
   #gooch-calculator h2{font:32px J,monospace;margin:0;line-height:1}
   #gooch-calculator button{font:700 18px system-ui,sans-serif;color:#19191b;background:#fffef8;border:2px solid #19191b;border-radius:7px;box-shadow:0 3px #19191b;min-width:0;padding:10px;cursor:pointer}
   #gooch-calculator button:active{transform:translateY(2px);box-shadow:0 1px #19191b}
   #gooch-calculator button:focus-visible,.site-footer .footer-math:focus-visible{outline:3px solid #168eea;outline-offset:2px}
   #gooch-calculator .gc-close{font-size:21px;height:35px;width:35px;padding:0;box-shadow:none;border-radius:50%}
   #gooch-calculator .gc-screen{background:#cde2b7;border:2px solid #19191b;border-radius:7px;padding:12px 13px;margin:0 0 10px;text-align:right;min-height:104px;display:flex;flex-direction:column;justify-content:center}
   #gooch-calculator .gc-status{font:12px ui-monospace,monospace;min-height:18px;text-align:left}
   #gooch-calculator .gc-value{font:clamp(24px,7.8vw,36px) J,monospace;line-height:1.15;overflow-wrap:anywhere}
   #gooch-calculator .gc-equivalent{font:15px ui-monospace,monospace}
   #gooch-calculator .gc-swap{width:100%;font:16px ui-monospace,monospace;padding:8px;margin-bottom:12px;background:#abe2e5}
   #gooch-calculator .gc-keys{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px}
   #gooch-calculator .gc-operator{background:#fdf0b8}
   #gooch-calculator .gc-equals{background:#aedf95}
   #gooch-calculator .gc-zero{grid-column:span 2}
   #gooch-calculator .gc-foot{font:21px J,monospace;text-align:center;margin:15px 0 1px}
   `;
   document.head.append(css);
   dialog=document.createElement('dialog');dialog.id='gooch-calculator';dialog.setAttribute('aria-labelledby','gc-title');
   dialog.innerHTML='<div class="gc-top"><h2 id="gc-title">Goochulator</h2><button class="gc-close" type="button" aria-label="Close calculator">×</button></div><div class="gc-screen" tabindex="0" aria-live="polite" aria-atomic="true"><div class="gc-status"></div><div class="gc-value"></div><div class="gc-equivalent"></div></div><button type="button" class="gc-swap" data-key="swap" aria-label="Swap dick and butt units">D ↔ B</button><div class="gc-keys"></div><div class="gc-foot">1D = 1B</div>';
   const keys=dialog.querySelector('.gc-keys'),state=calculatorState();
   const paint=()=>{const v=state.view();dialog.querySelector('.gc-status').textContent=v.status;dialog.querySelector('.gc-value').textContent=v.value==='ERR'?'ERR':v.value+' '+v.unit;dialog.querySelector('.gc-equivalent').textContent=v.value==='ERR'?'': '= '+v.value+' '+v.other};
   const press=k=>{state.press(k);paint()};
   for(const k of ['AC','±','⌫','÷','7','8','9','×','4','5','6','−','1','2','3','+','0','.','=']){
    const b=document.createElement('button');b.type='button';b.textContent=k;b.dataset.key=k;if(['÷','×','−','+'].includes(k))b.className='gc-operator';if(k==='=')b.className='gc-equals';if(k==='0')b.className='gc-zero';if(k==='AC')b.setAttribute('aria-label','Clear');if(k==='⌫')b.setAttribute('aria-label','Backspace');keys.append(b)
   }
   dialog.addEventListener('click',e=>{const b=e.target.closest('button[data-key]');if(b)press(b.dataset.key);if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
   dialog.querySelector('.gc-close').addEventListener('click',()=>dialog.close());
   dialog.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const map={'Enter':'=','Backspace':'⌫','Delete':'AC','/':'÷','*':'×','-':'−','+':'+','d':'swap','b':'swap'};const k=map[e.key]||e.key;if(/^\d$/.test(k)||['.','+','−','×','÷','=','AC','⌫','swap'].includes(k)){if(e.key==='Enter'&&e.target.closest('button'))return;e.preventDefault();e.stopPropagation();press(k)}});
   dialog.addEventListener('close',()=>trigger.focus({preventScroll:true}));
   document.body.append(dialog);paint();
  }
  if(!dialog.open){dialog.showModal();dialog.querySelector(".gc-screen").focus()}
 };
 trigger.addEventListener('click',open);
}

// One shared footer for every page, using the existing official header links.
function installFooter(){
 const footer=document.querySelector('body > footer')||document.querySelector('footer');
 if(!footer||footer.classList.contains('site-footer'))return;
 const official=[...document.querySelectorAll('header nav > .links > a')].map(a=>a.cloneNode(true));
 if(official.length<3)return;
 const style=document.createElement('style');
 style.textContent=`
 footer.site-footer{width:min(92%,1420px);box-sizing:border-box;margin:0 auto;padding:24px 0 26px;border-top:2px solid #19191b;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:20px;color:inherit;text-align:left;font:14px system-ui,sans-serif}
 .site-footer .footer-brand{display:flex;flex-direction:column;align-items:flex-start;gap:7px;min-width:0}
 .site-footer .footer-wordmark{display:inline-flex;align-items:center;gap:7px;color:inherit;font:25px J,monospace;text-decoration:none;white-space:nowrap}
 .site-footer .footer-wordmark img{width:27px;height:27px;object-fit:contain;image-rendering:pixelated}
 .site-footer .footer-license{font:12px system-ui,sans-serif;color:#55544e;text-decoration:underline;text-underline-offset:3px;margin-left:34px}
 .site-footer .footer-math{font:25px J,monospace;white-space:nowrap;justify-self:center;align-self:center;background:none;border:0;box-shadow:none;padding:7px 9px;color:inherit;cursor:pointer;border-radius:5px}.site-footer .footer-math:hover{text-decoration:underline;text-decoration-color:#ffda54;text-underline-offset:4px}
 .site-footer .footer-socials{display:flex;align-items:center;justify-content:flex-end;gap:6px}
 .site-footer .footer-socials a{display:grid;place-items:center;width:36px;height:40px;border-radius:6px;color:inherit;text-decoration:none;flex-shrink:0}
 .site-footer .footer-socials a:hover{background:#ffda54}
 .site-footer .footer-socials svg{width:22px;height:22px;vertical-align:middle}
 .site-footer .footer-socials a:last-child svg{width:27px;height:27px}
 .site-footer a:focus-visible{outline:2px solid currentColor;outline-offset:3px}
 @media(max-width:680px){
 footer.site-footer{grid-template-columns:minmax(0,1fr) auto;gap:19px 3px;padding:19px 0 24px}
 .site-footer .footer-wordmark{font-size:clamp(17px,4.6vw,23px);gap:4px}
 .site-footer .footer-wordmark img{width:23px;height:23px}
 .site-footer .footer-license{margin-left:27px;font-size:11px}
 .site-footer .footer-math{grid-column:1/-1;grid-row:2;font-size:22px}
 .site-footer .footer-socials{grid-column:2;grid-row:1;gap:1px}
 .site-footer .footer-socials a{width:clamp(27px,8.2vw,37px);height:44px}
 .site-footer .footer-socials svg{width:20px;height:20px}
 .site-footer .footer-socials a:last-child svg{width:26px;height:26px}
 }
 @media(max-width:335px){footer.site-footer{grid-template-columns:1fr;justify-items:center;gap:10px;text-align:center}.site-footer .footer-brand{align-items:center}.site-footer .footer-license{margin-left:0}.site-footer .footer-math{grid-row:3}.site-footer .footer-socials{grid-column:1;grid-row:2;justify-content:center}}
 `;
 document.head.append(style);
 const brand=document.createElement('div');brand.className='footer-brand';
 const logo=document.createElement('a');logo.className='footer-wordmark';logo.href='/';
 const im=document.createElement('img');im.src='/favicon.ico';im.alt='';im.width=27;im.height=27;logo.append(im,document.createTextNode('CryptoDickbutts'));
 const license=document.createElement('a');license.className='footer-license';license.href='/CC0.txt';license.textContent='Artwork · CC0 1.0';
 brand.append(logo,license);
 const math=document.createElement('button');math.type='button';math.className='footer-math';math.textContent='1D = 1B';math.setAttribute('aria-label','One dick equals one butt — open calculator');math.setAttribute('aria-haspopup','dialog');attachCalculator(math);
 const social=document.createElement('div');social.className='footer-socials';social.setAttribute('role','group');social.setAttribute('aria-label','Official social links');social.append(...official);
 footer.classList.add('site-footer');footer.replaceChildren(brand,math,social);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',installFooter,{once:true});else installFooter();
