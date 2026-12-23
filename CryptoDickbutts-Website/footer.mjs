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
 .site-footer .footer-math{font:25px J,monospace;white-space:nowrap;justify-self:center;align-self:center}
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
 const math=document.createElement('span');math.className='footer-math';math.textContent='1D = 1B';math.setAttribute('aria-label','One dick equals one butt');
 const social=document.createElement('div');social.className='footer-socials';social.setAttribute('role','group');social.setAttribute('aria-label','Official social links');social.append(...official);
 footer.classList.add('site-footer');footer.replaceChildren(brand,math,social);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',installFooter,{once:true});else installFooter();
