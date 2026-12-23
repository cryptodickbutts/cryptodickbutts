const CDBSave=(()=>{
  const mobile=()=>/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&/Mac/i.test(navigator.platform))||matchMedia('(pointer: coarse)').matches;
  function file(data,name){
    const comma=data.indexOf(','),header=data.slice(0,comma),mime=header.slice(5).split(';')[0];
    if(!data.startsWith('data:')||comma<0)throw Error('Invalid image');
    const raw=data.slice(comma+1),bytes=header.includes(';base64')?Uint8Array.from(atob(raw),c=>c.charCodeAt(0)):new TextEncoder().encode(decodeURIComponent(raw));
    return new File([bytes],name,{type:mime});
  }
  function download(f){
    const url=URL.createObjectURL(f),a=document.createElement('a');a.href=url;a.download=f.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
  }
  function preview(f,data){
    const box=document.createElement('dialog');box.className='cdb-save-preview';box.setAttribute('aria-label','Save image');
    const title=document.createElement('h2');title.textContent='Save image';
    const note=document.createElement('p');note.textContent='Press and hold the image, then choose Save to Photos or Save Image. If unavailable, try opening this site in Safari or Chrome.';
    const img=new Image();img.src=data;img.alt=f.name;
    const save=document.createElement('button');save.type='button';save.className='btn gold';save.textContent='Download PNG file';save.onclick=()=>download(f);
    const close=document.createElement('button');close.type='button';close.className='btn';close.textContent='Done';close.onclick=()=>box.close();
    box.append(title,note,img,save,close);document.body.append(box);box.addEventListener('close',()=>box.remove(),{once:true});box.showModal();
  }
  function save(data,name,preferShare=mobile()){
    const f=file(data,name);
    if(!preferShare||f.type!=='image/png')return download(f);
    let supported=false;try{supported=!!navigator.share&&!!navigator.canShare&&navigator.canShare({files:[f]})}catch{}
    if(supported){
      try{navigator.share({files:[f]}).catch(e=>{if(e.name!=='AbortError')preview(f,data)});return}catch{}
    }
    preview(f,data);
  }
  return {mobile,save};
})();
;import("/footer.mjs?v=2").catch(()=>{});
