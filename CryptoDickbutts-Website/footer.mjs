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
// Hidden calculator codes. The numeric result is never changed by an Easter egg.
const calculatorEggs=Object.freeze({
 '69':{kind:'nice',message:'Nice.'},
 '420':{kind:'smoke',message:'Blaze it.'},
 '1337':{kind:'hacker',message:'Elite hacker mode.'},
 '666':{kind:'king',message:'Evil King Gremplin!'},
 '777':{kind:'jackpot',message:'JACKPOT!'},
 '8008135':{kind:'boobies',message:'BOOBIES'},
 '9001':{kind:'power',message:"IT'S OVER 9000!"},
 '42':{kind:'answer',message:'The answer to everything.'}
});
// Tiny original pixel icons, independent of the collection artwork.
const calculatorSprites={
 nice:['...r...r...','..rrr.rrr..','..rrrrrrr..','...rrrrr...','....rrr....','.....r.....'],
 smoke:['....ww.....','...wwwg....','....gg.....','......ww...','.....wwwg..','......gg...','...ww......','..wwwg.....','...gg......'],
 hacker:['kkkkkkkkkkk','kgggggggggk','kg.ww....gk','kg...w...gk','kg..w....gk','kg...www.gk','kgggggggggk','kkkkkkkkkkk'],
 king:['..y...y...y','..yy.yy.yyy','..yyyyyyyyy','..kkkkkkkk.','.koooooook.','koooooooook','kokkkkkoook','kokyykkoook','koooooooook','.kookkkook.','..kkkkkkk..'],
 jackpot:['....y......','....y...y..','..yyyyy.y..','...yyy.yyy.','...y.y..y..','...........','..y.....y..','yyyyy..yyy.','..y.....y..'],
 boobies:['...........','..rrrrrrr..','.rwwrrrwwr.','rwwwwrwwwwr','rwwwwrwwwwr','.rwwrrrwwr.','..rrrrrrr..'],
 power:['.......yy..','......yy...','.....yy....','....yyyyy..','......yy...','.....yy....','....yy.....','...yy......'],
 answer:['..w.....w..','.....y.....','....yyy....','.w.yyyyy.w.','....yyy....','.....y.....','..w.....w..']
};
const calculatorColors={r:'#ef6579',w:'#fff9e6',g:'#809a6a',k:'#19191b',y:'#e4ae38',o:'#8b9258'};
function drawCalculatorEgg(canvas,kind){
 const g=canvas.getContext('2d');if(!g)return;g.clearRect(0,0,16,16);
 const rows=calculatorSprites[kind];if(!rows)return;
 const y=Math.floor((16-rows.length)/2),x=Math.floor((16-rows[0].length)/2);
 rows.forEach((row,j)=>[...row].forEach((p,i)=>{if(calculatorColors[p]){g.fillStyle=calculatorColors[p];g.fillRect(x+i,y+j,1,1)}}));
}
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
  view(){const egg=!error&&!operator&&Object.hasOwn(calculatorEggs,value)?calculatorEggs[value]:null;return {value,unit,other:unit==='D'?'B':'D',egg:egg?.kind??'',status:error?"Even Gooch Island can't divide by zero.":operator?format(held)+' '+operator:egg?.message??'1D = 1B'}}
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
   #gooch-calculator .gc-brand{display:flex;align-items:center;gap:10px;min-width:0} #gooch-calculator .gc-brand-mark{width:50px;height:50px;object-fit:contain;background:#19191b;border-radius:7px;padding:5px;flex-shrink:0} #gooch-calculator h2{font:clamp(19px,6.5vw,28px) J,monospace;margin:0;line-height:1.1} #gooch-calculator .gc-brand-name{display:block;font:700 12px ui-monospace,monospace;letter-spacing:.04em;margin-bottom:4px} #gooch-calculator .gc-close{flex-shrink:0}
   #gooch-calculator button{font:700 18px system-ui,sans-serif;color:#19191b;background:#fffef8;border:2px solid #19191b;border-radius:7px;box-shadow:0 3px #19191b;min-width:0;padding:10px;cursor:pointer}
   #gooch-calculator button:active{transform:translateY(2px);box-shadow:0 1px #19191b}
   #gooch-calculator button:focus-visible,.site-footer .footer-math:focus-visible{outline:3px solid #168eea;outline-offset:2px}
   #gooch-calculator .gc-close{font-size:21px;height:35px;width:35px;padding:0;box-shadow:none;border-radius:50%}
   #gooch-calculator .gc-screen{background:#cde2b7;border:2px solid #19191b;border-radius:7px;padding:12px 13px;margin:0 0 10px;text-align:right;min-height:104px;display:flex;flex-direction:column;justify-content:center}
   #gooch-calculator .gc-screen{position:relative;overflow:hidden}
   #gooch-calculator .gc-egg{display:none;position:absolute;left:9px;bottom:9px;width:40px;height:40px;image-rendering:pixelated;pointer-events:none}
   #gooch-calculator .gc-screen[data-egg]:not([data-egg=""]) .gc-egg{display:block}
   #gooch-calculator .gc-screen[data-egg]:not([data-egg=""]) .gc-value,#gooch-calculator .gc-screen[data-egg]:not([data-egg=""]) .gc-equivalent{padding-left:38px}
   #gooch-calculator .gc-screen[data-egg="smoke"] .gc-egg{animation:gc-smoke 1.9s steps(8) 2}
   #gooch-calculator .gc-screen[data-egg="king"]{background:#e5b5a9}
   #gooch-calculator .gc-screen[data-egg="king"] .gc-egg{animation:gc-rise .5s steps(5) both}
   #gooch-calculator .gc-screen[data-egg="hacker"]{background:#b9d6a1;color:#143e23}
   #gooch-calculator .gc-screen[data-egg="jackpot"] .gc-egg,#gooch-calculator .gc-screen[data-egg="power"] .gc-egg{animation:gc-bounce .36s steps(3) 5 alternate}
   #gooch-calculator .gc-screen[data-egg="jackpot"]{background:#fff0ad}
   #gooch-calculator .gc-screen[data-egg="boobies"] .gc-status{font-weight:900}
   @keyframes gc-smoke{0%{transform:translateY(13px);opacity:.2}40%{opacity:1}100%{transform:translateY(-18px);opacity:.15}}
   @keyframes gc-rise{from{transform:translateY(40px)}to{transform:translateY(0)}}
   @keyframes gc-bounce{from{transform:translateY(1px)}to{transform:translateY(-9px)}}
   @media(prefers-reduced-motion:reduce){#gooch-calculator .gc-egg{animation:none!important}}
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
   dialog.innerHTML='<div class="gc-top"><div class="gc-brand"><img class="gc-brand-mark" src="data:image/webp;base64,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" alt="" width="50" height="50"><h2 id="gc-title"><span class="gc-brand-name">DickTech</span>Goochulator</h2></div><button class="gc-close" type="button" aria-label="Close calculator">×</button></div><div class="gc-screen" tabindex="0" aria-live="polite" aria-atomic="true"><div class="gc-status"></div><div class="gc-value"></div><div class="gc-equivalent"></div><canvas class="gc-egg" width="16" height="16" aria-hidden="true"></canvas></div><button type="button" class="gc-swap" data-key="swap" aria-label="Swap dick and butt units">D ↔ B</button><div class="gc-keys"></div><div class="gc-foot">1D = 1B</div>';
   const keys=dialog.querySelector('.gc-keys'),state=calculatorState();
   let lastEgg='';
   const screen=dialog.querySelector('.gc-screen'),icon=dialog.querySelector('.gc-egg');
   const paint=()=>{const v=state.view();if(v.egg!==lastEgg){lastEgg=v.egg;screen.dataset.egg=v.egg;drawCalculatorEgg(icon,v.egg)}dialog.querySelector('.gc-status').textContent=v.status;dialog.querySelector('.gc-value').textContent=v.value==='ERR'?'ERR':v.value+' '+v.unit;dialog.querySelector('.gc-equivalent').textContent=v.value==='ERR'?'': '= '+v.value+' '+v.other};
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
 .site-footer .footer-math-hint{display:block;font:600 11px system-ui,sans-serif;color:#55544e;text-decoration:underline;text-underline-offset:3px;margin-top:4px;letter-spacing:0}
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
 const math=document.createElement('button');math.type='button';math.className='footer-math';math.textContent='1D = 1B';const hint=document.createElement('span');hint.className='footer-math-hint';hint.textContent='Open calculator';math.append(hint);math.setAttribute('aria-label','One dick equals one butt — open calculator');math.setAttribute('aria-haspopup','dialog');attachCalculator(math);
 const social=document.createElement('div');social.className='footer-socials';social.setAttribute('role','group');social.setAttribute('aria-label','Official social links');social.append(...official);
 footer.classList.add('site-footer');footer.replaceChildren(brand,math,social);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',installFooter,{once:true});else installFooter();


// Shared Arcade navigation: applies to Collection, Studio, Census, About and Developers.
function installArcadeNav() {
 const nav=document.querySelector('header nav.shell');
 if(!nav)return;
 if(!nav.querySelector('#arcade')){
  const link=document.createElement('a');link.id='arcade';link.href='/arcade/';link.textContent='Arcade';
  nav.querySelector('#about')?.before(link);
 }
 nav.classList.add('with-arcade');
 if(location.pathname.startsWith('/arcade/'))nav.querySelector('#arcade')?.setAttribute('aria-current','page');
 const style=document.createElement('style');style.textContent=`
header nav.shell.with-arcade > #arcade{display:inline-block;white-space:nowrap}
@media(min-width:1101px){header nav.shell.with-arcade{gap:clamp(10px,1.3vw,21px)}}
@media(max-width:1100px){
 header nav.shell.with-arcade{grid-template-columns:repeat(12,minmax(0,1fr))}
 header nav.shell.with-arcade #logo{grid-area:1/1/2/8}
 header nav.shell.with-arcade > .links{grid-area:1/8/2/13}
 header nav.shell.with-arcade > #arcade{grid-area:2/7/3/9}
 header nav.shell.with-arcade > #about{grid-area:2/9/3/11}
 header nav.shell.with-arcade > #developers{grid-area:2/11/3/13}
 header nav.shell.with-arcade > a:not(#logo),header nav.shell.with-arcade > .studio{font-size:clamp(10px,2.65vw,15px)}
 header nav.shell.with-arcade > #arcade{display:flex;align-items:center;justify-content:center;justify-self:stretch;min-width:0;min-height:44px;padding:0 1px;border-bottom:3px solid transparent;text-decoration:none}
 header nav.shell.with-arcade > #arcade[aria-current="page"]{border-bottom-color:#ffda54;text-decoration:none}
}
@media(max-width:355px){
 header nav.shell.with-arcade{grid-template-columns:repeat(6,minmax(0,1fr))}
 header nav.shell.with-arcade #logo{grid-area:1/1/2/4}
 header nav.shell.with-arcade > .links{grid-area:1/4/2/7}
 header nav.shell.with-arcade > a[href="./"]:not(#logo),header nav.shell.with-arcade > a[href="/"]:not(#logo){grid-area:2/1/3/3}
 header nav.shell.with-arcade > .studio{grid-area:2/3/3/5}
 header nav.shell.with-arcade > #census{grid-area:2/5/3/7}
 header nav.shell.with-arcade > #arcade{grid-area:3/1/4/3}
 header nav.shell.with-arcade > #about{grid-area:3/3/4/5}
 header nav.shell.with-arcade > #developers{grid-area:3/5/4/7}
 header nav.shell.with-arcade > a:not(#logo),header nav.shell.with-arcade > .studio{font-size:12px}
}
`;document.head.append(style);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',installArcadeNav,{once:true});else installArcadeNav();
