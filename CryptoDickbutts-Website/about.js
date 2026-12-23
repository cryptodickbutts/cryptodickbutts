const $=id=>document.getElementById(id)
fetch('featured.json').then(r=>r.json()).then(data=>{
 const image=id=>'data:image/png;base64,'+data[id]
 const brand=new Image()
 brand.alt=''
 brand.src=$('alien').src=image(270)
 $('robot').src=image(1940)
 $('logo').prepend(brand)
 if($('portraits').dataset.cdbRandomized==='true')return;
 for(const id of [1756,294,1940,167,574,469,1177,219,261,317,827,315]){
  const a=document.createElement('a'),i=new Image()
  a.href='./#'+id
  a.title=i.alt='CryptoDickbutt #'+id
  i.src=image(id)
  a.append(i)
  $('portraits').append(a)
 }
})

;import("/footer.mjs?v=1").catch(()=>{});
