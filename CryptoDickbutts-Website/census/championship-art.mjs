// Pixel art commissioned by the Gooch Island Resistance. 25 scenes, original transparent sprites.
const ink='#19191b';
function createCanvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function r(c,x,y,w,h,k){c.fillStyle=k;c.fillRect(x,y,w,h)}
function p(c,pts,k){c.fillStyle=k;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()}
const rect=r,poly=p;
const originalThemes=[
 {dark:'#272438',title:'The Phantom',setting:'Haunted estate',medal:'#5b4a82'},
 {dark:'#28413c',title:'The Dogfather',setting:'Shiba garden',medal:'#b26e3d'},
 {dark:'#343c27',title:'Secretary of Energy',setting:'Natural gas works',medal:'#6d7f3d'},
 {dark:'#25283b',title:'The Candlemaker',setting:'The candle sanctuary',medal:'#313c76'},
 {dark:'#382b2a',title:'Chief Justice',setting:'Gooch Island courthouse',medal:'#8d423e'}
];
function originalScene(i){
 const c=createCanvas(288,88),g=c.getContext('2d');g.imageSmoothingEnabled=false;
 const R=(x,y,w,h,k)=>r(g,x,y,w,h,k),P=(a,k)=>p(g,a,k);
 R(0,0,288,88,originalThemes[i].dark);
 if(i===0){
  R(101,0,187,88,'#3a354e'); R(101,64,187,24,'#56516a');R(101,62,187,2,'#231f33');
  // moonlit arched window
  P([[119,47],[119,17],[124,10],[134,5],[148,5],[158,10],[163,17],[163,47]],'#191a2a');
  P([[122,44],[122,19],[127,13],[135,8],[147,8],[155,13],[160,19],[160,44]],'#526783');
  R(135,12,12,3,'#d8d6b4');R(132,15,18,12,'#d8d6b4');R(135,27,12,3,'#d8d6b4');R(135,16,7,12,'#526783');
  P([[122,42],[131,34],[141,38],[151,33],[160,39],[160,45],[122,45]],'#333e50');
  R(140,8,2,37,'#211d2a');R(121,30,40,2,'#211d2a');
  // boarded old wall, cobweb and candle stands
  for(let x of [107,176,252,279]){R(x,0,2,63,'#302b43')}
  R(261,8,16,23,'#252033');R(263,10,12,19,'#9b7a59');R(265,12,8,15,'#514458');R(268,15,3,7,'#aaa5a2');
  R(172,42,9,3,'#292438');R(174,45,5,17,'#292438');R(171,60,11,2,'#292438');R(175,35,3,7,'#d8ccb0');R(176,32,1,3,'#ffca69');
  P([[180,73],[231,73],[241,80],[229,85],[181,85],[171,80]],'#352c47');R(181,76,49,1,'#81778f');
 }else if(i===1){
  R(101,0,187,88,'#b5d6bc');
  P([[101,44],[117,30],[130,37],[146,23],[165,39],[186,28],[209,40],[225,21],[243,36],[263,24],[288,41],[288,65],[101,65]],'#739d80');
  R(101,55,187,33,'#719a65');
  P([[171,54],[205,54],[246,88],[137,88]],'#d6c5a1');
  // red torii
  R(120,12,53,4,'#4f3930');R(124,16,45,4,'#c65b48');R(129,20,5,34,'#77413a');R(159,20,5,34,'#77413a');R(128,26,37,4,'#b34e42');R(144,20,4,6,'#c65b48');
  // chunky blossom tree
  P([[265,53],[270,53],[270,26],[283,15],[280,12],[267,21],[256,15],[253,18],[265,30]],'#665445');
  P([[247,12],[250,6],[264,6],[264,2],[281,2],[281,6],[288,6],[288,19],[279,19],[279,24],[260,24],[260,20],[248,20]],'#e8a5b1');
  R(252,8,12,4,'#f4c8c3');R(270,5,9,4,'#f4c8c3');R(263,16,10,3,'#cc8195');
  // little rocks and petals
  for(let [x,y] of [[110,66],[130,76],[248,68],[275,75]]){R(x,y,10,3,'#517b62');R(x+2,y-2,6,2,'#98af96')}
  R(184,78,49,2,'#b6a888');
 }else if(i===2){
  R(101,0,187,88,'#98b58b'); R(101,57,187,31,'#5a7448');
  // distant bog silhouette
  P([[101,45],[117,39],[133,43],[145,32],[159,40],[175,35],[190,45],[208,37],[233,44],[249,30],[268,41],[288,38],[288,60],[101,60]],'#78976c');
  // simple absurd industrial pipe and storage tank
  R(110,20,39,38,'#40513b');R(114,16,31,4,'#40513b');R(114,21,31,32,'#8fa173');R(116,24,27,4,'#b2c08a');R(116,44,27,3,'#60774c');R(117,54,5,8,'#45533b');R(137,54,5,8,'#45533b');
  R(144,32,23,7,'#565946');R(162,22,7,17,'#565946');R(165,18,4,4,'#565946');R(145,33,17,2,'#92977a');
  // gas puffs
  P([[164,16],[160,16],[160,11],[167,11],[167,6],[178,6],[178,10],[186,10],[186,17],[178,17],[178,20],[166,20]],'#c4db91');
  P([[248,48],[256,48],[256,42],[268,42],[268,47],[280,47],[280,58],[275,58],[275,62],[257,62],[257,57],[248,57]],'#718e4c');
  // pools
  P([[105,73],[132,67],[160,67],[174,72],[164,80],[119,80]],'#3e725d');R(121,73,13,2,'#9fbf78');R(143,76,9,1,'#a8bc64');
  P([[244,73],[267,66],[288,67],[288,82],[258,82]],'#40725a');R(263,75,14,2,'#a2bd78');
  R(181,73,53,10,'#56624b');R(183,74,49,3,'#8d956a');R(189,81,37,1,'#b5af80');
 }else if(i===3){
  R(101,0,187,88,'#33394d');R(101,66,187,22,'#505062');R(101,65,187,2,'#24293a');
  // tall temple windows
  for(let x of [117,247]){P([[x,50],[x,18],[x+7,11],[x+13,4],[x+19,11],[x+26,18],[x+26,50]],'#23273a');P([[x+3,47],[x+3,19],[x+13,9],[x+23,19],[x+23,47]],'#64728a');R(x+12,11,2,36,'#37384a');R(x+3,29,20,2,'#37384a')}
  for(let x of [106,154,237,280]){R(x,0,3,65,'#24283a');R(x+3,0,7,65,'#626378');R(x+1,59,11,4,'#777889')}
  // candles at sides
  for(let [x,y] of [[142,54],[164,44],[242,55],[271,44]]){R(x-4,y+6,11,2,'#bd9659');R(x-1,y+8,5,12,'#4a4050');R(x,y,3,6,'#ddd1af');R(x+1,y-4,1,4,'#ffda73');R(x,y-2,3,2,'#f2a047')}
  P([[171,73],[238,73],[246,83],[170,83]],'#777181');R(174,74,62,1,'#aea6a5');
 }else{
  R(101,0,187,88,'#a58777');R(101,62,187,26,'#705448');R(101,59,187,3,'#513c36');
  // panelled courthouse with flag and scales
  for(let x of [108,150,238,280]){R(x,0,3,59,'#694c41');R(x+3,0,8,59,'#c2aa91');R(x+1,54,12,4,'#725449')}
  R(173,0,57,42,'#573c40');P([[177,0],[226,0],[226,36],[201,45],[177,36]],'#994e4c');R(199,8,3,22,'#e7bb72');R(185,12,31,2,'#e7bb72');R(190,14,1,5,'#e7bb72');R(210,14,1,5,'#e7bb72');P([[185,20],[195,20],[193,24],[187,24]],'#e7bb72');P([[205,20],[215,20],[213,24],[207,24]],'#e7bb72');
  // judge's bench at right
  R(247,32,34,25,'#51362a');R(249,34,30,21,'#946546');R(249,39,30,3,'#b88b61');R(250,49,28,4,'#634333');R(244,54,40,4,'#4b312a');
  // podium left
  R(127,48,39,4,'#493328');R(130,52,33,16,'#9b6c48');R(134,54,25,11,'#75503b');R(129,68,35,3,'#4a352b');
  P([[175,76],[228,76],[239,87],[166,87]],'#a14f4d');R(180,78,44,1,'#ce8272');
 }
 R(0,0,101,88,originalThemes[i].dark);return c;
}
function originalBadge(i){
 const c=createCanvas(32,34),g=c.getContext('2d'),R=(x,y,w,h,k)=>r(g,x,y,w,h,k),P=(a,k)=>p(g,a,k);
 R(8,0,16,9,ink);R(9,1,14,7,originalThemes[i].medal);R(14,1,4,7,'#ecd59a');R(14,9,4,3,'#d9aa4f');
 P([[10,11],[22,11],[22,13],[26,13],[26,17],[29,17],[29,25],[26,25],[26,29],[21,29],[21,33],[11,33],[11,30],[7,30],[7,26],[4,26],[4,17],[7,17],[7,13],[10,13]],ink);
 P([[10,12],[22,12],[22,14],[25,14],[25,18],[27,18],[27,25],[24,25],[24,28],[20,28],[20,31],[12,31],[12,29],[8,29],[8,25],[5,25],[5,18],[8,18],[8,14],[10,14]],'#dcb559');
 P([[11,15],[21,15],[24,18],[24,25],[20,29],[12,29],[8,25],[8,18]],originalThemes[i].medal);
 if(i===0){P([[13,17],[19,17],[22,21],[22,27],[18,25],[16,27],[13,25],[10,27],[10,21]],'#fff7e6');R(13,21,2,2,ink);R(18,21,2,2,ink)}
 if(i===1){P([[10,16],[14,19],[19,19],[22,16],[23,24],[19,28],[13,28],[9,24]],'#d99449');R(11,23,10,3,'#f4d9aa');R(13,21,2,2,ink);R(18,21,2,2,ink);R(15,25,3,2,ink)}
 if(i===2){P([[9,22],[12,22],[12,18],[18,18],[18,16],[22,16],[22,20],[24,20],[24,25],[20,25],[20,27],[13,27],[13,25],[9,25]],'#b4dc72');R(6,20,4,1,'#dfe8a7');R(8,28,4,1,'#dfe8a7')}
 if(i===3){R(13,21,6,6,'#e9d7b2');R(14,18,4,3,'#ffc565');R(15,16,2,4,'#ffe69b');R(12,27,8,1,'#b59675')}
 if(i===4){P([[10,19],[15,16],[20,22],[17,25]],'#d0995d');P([[16,22],[22,26],[21,28],[15,24]],'#c5894d');R(9,27,9,2,'#d0995d')}
 return c;
}
function classicBadge(type){
 const c=createCanvas(32,34),q=c.getContext('2d');let fill=(x,y,w,h,col)=>rect(q,x,y,w,h,col);
 fill(8,0,16,8,'#18191b');fill(9,1,14,6,type==='alien'?'#7542bc':'#a53f30');fill(14,1,4,6,'#f6db86');fill(14,8,4,3,'#c78d31');
 poly(q,[[10,10],[22,10],[22,12],[26,12],[26,15],[28,15],[28,24],[25,24],[25,28],[21,28],[21,31],[11,31],[11,29],[7,29],[7,26],[4,26],[4,15],[6,15],[6,12],[10,12]],'#171819');
 poly(q,[[10,11],[22,11],[22,13],[25,13],[25,16],[27,16],[27,23],[24,23],[24,27],[20,27],[20,30],[12,30],[12,28],[8,28],[8,25],[5,25],[5,16],[7,16],[7,13],[10,13]],'#e9b84d');
 poly(q,[[11,14],[21,14],[24,17],[24,24],[20,28],[12,28],[8,24],[8,17]],type==='alien'?'#38285e':'#32482f');
 if(type==='alien'){poly(q,[[12,16],[20,16],[22,18],[22,22],[18,26],[14,26],[10,22],[10,18]],'#84d99c');fill(12,19,3,3,ink);fill(17,19,3,3,ink);fill(15,24,2,1,ink)}
 else {poly(q,[[9,22],[20,15],[23,15],[24,18],[13,25],[10,25]],'#a8653e');fill(15,20,3,3,'#efd479');fill(9,23,3,2,'#e95a38');fill(10,19,1,2,'#ddd9bb');fill(11,17,1,2,'#ddd9bb')}
 return c;
}
function classicScene(type){
 const c=createCanvas(288,72),q=c.getContext('2d');q.imageSmoothingEnabled=false;let r=(x,y,w,h,col)=>rect(q,x,y,w,h,col);let p=(pts,col)=>poly(q,pts,col);
 if(type==='alien'){
 r(0,0,288,72,'#26213d');r(103,0,185,72,'#252442');
 for(const [x,y] of [[116,11],[134,22],[151,6],[174,12],[199,6],[222,20],[233,7],[252,15],[278,6],[270,29],[147,34],[285,17]]){r(x,y,1,1,'#e9dfba');if(x%3===0){r(x-1,y,3,1,'#e9dfba');r(x,y-1,1,3,'#e9dfba')}}
 // ringed distant moon
 p([[252,5],[265,5],[270,10],[270,18],[265,23],[252,23],[247,18],[247,10]],'#8892b7');r(252,7,10,2,'#afb9d0');p([[244,21],[272,11],[277,11],[277,13],[249,24],[244,24]],'#dcceb0');
 // stepped moonscape
 p([[104,46],[123,46],[123,41],[141,41],[141,36],[161,36],[161,42],[180,42],[180,38],[203,38],[203,43],[220,43],[220,38],[245,38],[245,42],[266,42],[266,37],[288,37],[288,72],[104,72]],'#598b9b');
 p([[104,55],[128,55],[128,51],[152,51],[152,54],[186,54],[186,50],[213,50],[213,54],[244,54],[244,50],[268,50],[268,53],[288,53],[288,72],[104,72]],'#83bfc0');
 // rocky craters away from standing spot
 for(const [x,y,w] of [[124,62,17],[260,64,18],[247,48,11],[153,45,9]]){r(x,y,w,2,'#416d7c');r(x+3,y+2,w-6,2,'#416d7c');r(x+3,y-1,w-6,1,'#b6d9ce')}
 // UFO
 p([[137,14],[143,14],[143,9],[159,9],[159,14],[166,14],[166,18],[171,18],[171,22],[166,25],[136,25],[131,22],[131,18],[137,18]],'#171a27');
 r(145,10,12,7,'#83cfe2');r(147,11,4,5,'#c8edda');r(136,18,31,5,'#b6c3cc');r(139,23,25,2,'#6c7c93');for(let x=139;x<165;x+=7)r(x,19,3,2,'#f3dc6f');
 // landing pad
 p([[173,60],[224,60],[231,64],[224,68],[173,68],[166,64]],'#426f80');r(177,61,43,1,'#c5e3d8');r(181,67,35,1,'#a0d0c7');
 }else{
 r(0,0,288,72,'#34291f');r(100,0,188,72,'#606146');r(100,56,188,16,'#af8655');
 // wall and floor trim
 r(100,50,188,5,'#48342b');r(100,55,188,1,'#d9ad68');
 for(let x=113;x<288;x+=31){r(x,0,2,50,'#4b4c37');r(x+2,0,1,50,'#77724c')}
 // window with sunset and ocean, much simpler than previous
 r(111,5,67,42,'#392e22');r(114,8,61,36,'#e5a95b');
 r(114,25,61,19,'#688f83');r(114,27,61,2,'#e7c986');
 r(145,16,17,3,'#ffe19c');r(142,19,23,6,'#ffe19c');r(143,25,20,2,'#ffe19c');
 for(let y=31;y<43;y+=5)r(132+(y%4)*7,y,24,1,'#b7bd8e');
 // palm silhouette
 p([[122,43],[127,43],[127,14],[124,12],[121,14],[121,22],[119,43]],'#3e4435');p([[124,13],[116,9],[114,10],[114,13],[121,15],[115,18],[115,20],[124,16],[133,21],[135,20],[129,14],[139,13],[139,11],[132,10]],'#3e4435');
 r(143,7,2,38,'#56432c');r(112,45,65,2,'#b48e57');
 // framed cigar
 r(251,8,25,17,'#3f2d21');r(253,10,21,13,'#c39557');r(255,12,17,9,'#473a2b');p([[257,18],[266,13],[269,14],[268,16],[259,20]],'#bc8150');r(257,18,2,2,'#e46a3f');
 // large chair to right, natural standing position in front and left
 r(239,29,31,28,'#433025');r(242,26,25,5,'#433025');r(243,29,23,24,'#8b5440');r(245,31,19,19,'#b07550');
 r(234,43,8,15,'#453025');r(268,43,8,15,'#453025');r(236,44,5,12,'#956246');r(270,44,4,12,'#956246');r(241,50,28,8,'#724939');r(240,57,34,3,'#3a2d24');r(242,60,4,4,'#493329');r(268,60,4,4,'#493329');
 // small side table with whiskey
 r(167,48,21,3,'#443024');r(169,46,17,2,'#a56838');r(171,51,3,13,'#443024');r(182,51,3,13,'#443024');r(174,39,8,7,'#d2bb82');r(175,40,6,5,'#bd7434');r(175,40,1,5,'#f4d28c');
 // subtle floor shadow for champion
 r(192,64,35,2,'#8b6948');r(197,66,25,1,'#8b6948');
 }
 // keep text area flat and use bold native pixel headings on parent
 r(0,0,100,72,type==='alien'?'#26213d':'#34291f');
 return c;
}
// Additional rooms use the same coarse pixel grid and an open standing spot.
const specifications=[
 ['The Godfather','Cigar lounge','#34291f','cigar'],
 ['The Mothership','Lunar landing pad','#26213d','alien'],
 ...originalThemes.map((t,i)=>[t.title,t.setting,t.dark,'original'+i]),
 ['French Resistance','Resistance hideout','#363f36','beret'],
 ['Skynet','Robot control room','#253745','robot'],
 ['Patient Zero','Quarantine ward','#354c3c','zombie'],
 ['The Florist','Island greenhouse','#3e5538','flower'],
 ['The Sheriff','Gooch frontier','#594132','cowboy'],
 ['The Dread Pirate','Pirate ship','#3c3834','pirate'],
 ['Admiral of the Fleet','Naval harbor','#24465b','captain'],
 ['Inspector Gooch','Detective office','#3e3b35','detective'],
 ['Father Dickmas','North Gooch workshop','#4c3032','santa'],
 ['The High Priestess','Witch’s cottage','#44334d','witch'],
 ['The Pharaoh','Ancient temple','#634822','pharaoh'],
 ['Minister of Truth','Signal listening station','#38414a','tinfoil'],
 ['Chief Scientist','Gooch laboratory','#354b4d','brain'],
 ['Party Planning Committee','Birthday pavilion','#714768','party'],
 ['Archmage of Gooch','Arcane observatory','#35304f','wizard'],
 ['Count Dickula','Moonlit castle','#432d3c','vampire'],
 ['The Bone Collector','Museum of bones','#4c4436','bone'],
 ['The Paparazzi','Red carpet','#392d37','camera']
];
export const featured=new Map(specifications.map(([name,setting,dark,key])=>[name,{name,setting,dark,key}]));
const registryColors={
 Skin:['#344e53','#a1c9c9','#6daba6'],Background:['#3a5161','#a9c8d6','#87acb7'],
 Hat:['#594858','#d8bed1','#aa94b3'],Eyes:['#303e55','#acbdd6','#829ab8'],
 Body:['#4d5140','#d4d8b6','#a6ab83'],Hand:['#57493b','#e0c6a3','#bba284'],
 Shoes:['#3e5047','#c9d4b8','#94a98e'],Mouth:['#5b4147','#d7bac1','#b48a95'],
 Nose:['#48505a','#c4cad2','#9ca4b7'],Butt:['#573d4d','#e0c4d4','#b7a0b5'],
 Dick:['#434e55','#bed3d7','#94b2b8'],Special:['#48435d','#c0b7d5','#9b90b9'],
 Collection:['#3e5161','#c6d3dc','#a2b3c0'],Passports:['#443f52','#d3c8dd','#aa9eba']
};
function themeFor(d){
 if(featured.has(d.name))return featured.get(d.name);
 const category=d.qualification.match(/^Hold the most ([A-Za-z]+):/)?.[1]||(d.metric?'Passports':'Collection');
 const [dark,wall,floor]=registryColors[category]||registryColors.Collection;
 return {key:'generic',name:d.name,setting:'Gooch Island championship registry',dark,wall,floor};
}

const palette={
 generic:['#ede1c2','#b7a17b','#433d3b','#f1d07a'],
 beret:['#a2aea0','#6c7862','#435448','#dbbd83'],robot:['#4c6576','#293d4c','#112d3b','#82edc8'],
 zombie:['#94a78a','#59715c','#354d42','#d4e7b7'],flower:['#b9deab','#79996a','#41624e','#f3b1b6'],
 cowboy:['#e6b577','#bd8756','#785337','#f1cf8a'],pirate:['#8ec7ca','#936c46','#68452f','#f6d272'],
 captain:['#abd6e3','#5b99ad','#315e75','#ffdf8a'],detective:['#a69b80','#72664f','#433c30','#ead7a0'],
 santa:['#b9d9e4','#ecede7','#657b89','#e2a25c'],witch:['#9d86a9','#675376','#3c304c','#b9ed92'],
 pharaoh:['#e9bd72','#b68b50','#8d633c','#f5d481'],tinfoil:['#899ca7','#536a78','#354555','#d8e4e8'],
 brain:['#a3c1bf','#597c7a','#355255','#f3a8c0'],party:['#d7b2cf','#9b709e','#6c497b','#ffd66c'],
 wizard:['#6b74a5','#414c79','#293651','#f6dd9c'],vampire:['#8c7d9d','#5a465d','#372d49','#eed5a3'],
 bone:['#bfb098','#8e7d62','#615747','#f2e6c4'],camera:['#867785','#5e495d','#342d3a','#f2d67c']
};
function newScene(key){
 const c=createCanvas(187,88),g=c.getContext('2d');g.imageSmoothingEnabled=false;
 const [sky,floor,deep,accent]=palette[key],R=(x,y,w,h,k)=>r(g,x,y,w,h,k),P=(a,k)=>p(g,a,k);
 function wall(){R(0,0,187,88,sky);R(0,60,187,28,floor);R(0,58,187,3,deep);for(let x=8;x<187;x+=43){R(x,0,2,58,deep);R(x+2,0,2,58,floor)}}
 function outdoor(horizon=48){R(0,0,187,88,sky);P([[0,horizon],[22,horizon-13],[38,horizon-5],[57,horizon-19],[77,horizon-7],[98,horizon-17],[122,horizon-3],[145,horizon-18],[168,horizon-5],[187,horizon-12],[187,66],[0,66]],deep);R(0,59,187,29,floor)}
 function window(x,y,w,h,col='#a5c9d2'){R(x,y,w,h,deep);R(x+3,y+3,w-6,h-6,col);R(x+w/2|0,y+3,2,h-6,deep);R(x+3,y+h/2|0,w-6,2,deep)}
 function star(x,y,k=accent){R(x-2,y,5,1,k);R(x,y-2,1,5,k)}
 function shelf(x,y,w){R(x,y,w,3,deep);R(x+2,y+3,3,13,deep);R(x+w-5,y+3,3,13,deep)}
 function plant(x,y){R(x-4,y,11,5,'#a36046');R(x,y-12,2,12,'#476f51');R(x-5,y-12,6,5,'#719e66');R(x+2,y-17,5,6,'#83b67a')}
 function candle(x,y){R(x-4,y+5,10,2,accent);R(x,y,3,5,'#efd9ac');R(x+1,y-4,1,4,'#ffcc6e');R(x,y-2,3,2,'#e98546')}
 function box(x,y,w,h,k=floor){R(x,y,w,h,deep);R(x+2,y+2,w-4,h-4,k)}
 function rug(k=deep){P([[59,75],[126,75],[138,85],[49,85]],k);R(63,77,58,1,accent)}
 switch(key){
 case 'beret': wall();window(12,9,52,34,'#d6bb83');R(17,32,12,8,'#a09378');R(43,26,14,14,'#a09378');box(135,8,38,31,'#d9cfaa');R(141,15,8,18,'#44668c');R(149,15,8,18,'#f4e6d1');R(157,15,8,18,'#b94c46');shelf(12,51,43);R(21,45,17,5,'#90816a');rug('#677154');break;
 case 'robot':wall();for(let x of [12,138]){box(x,9,38,42,'#35515f');for(let y=14;y<45;y+=8){R(x+5,y,28,3,'#193c50');R(x+7,y,5,2,accent);R(x+24,y,4,2,'#dc7569')}}R(65,7,56,28,'#243b4b');R(70,12,46,18,'#507c87');for(let x=74;x<112;x+=7)R(x,18+(x%11),4,2,accent);rug('#31535a');break;
 case 'zombie':wall();window(13,7,42,29,'#a3b89d');box(136,12,36,38,'#5a7560');R(150,18,7,19,accent);R(144,24,19,6,accent);shelf(10,49,46);R(13,45,38,4,'#d6dec9');R(18,41,12,4,'#faf2da');for(let x=0;x<187;x+=14)R(x,60,7,3,'#e3bc68');rug('#658374');break;
 case 'flower':outdoor(50);for(let x=4;x<187;x+=30){R(x,0,2,58,'#8eb6a1');R(x+1,4,29,2,'#9bc6aa')}for(let [x,y] of [[13,54],[32,62],[146,53],[166,65]]){plant(x,y);R(x-2,y-20,6,6,y%2?'#f4d28b':accent);R(x,y-18,2,2,'#e8aa64')}P([[75,57],[112,57],[153,88],[38,88]],'#d8c6a1');break;
 case 'cowboy':outdoor(47);for(let x of [9,149]){R(x,22,35,37,'#9f6943');R(x-3,20,41,4,deep);R(x+5,30,22,4,'#dbba79');R(x+7,43,8,16,deep);R(x+21,43,9,9,'#6b4532')}R(32,56,4,14,'#57764b');R(27,56,6,4,'#57764b');R(27,50,3,7,'#57764b');R(32,48,4,10,'#57764b');rug('#a16f49');break;
 case 'pirate':R(0,0,187,88,sky);R(0,45,187,25,'#4a969a');for(let x=0;x<187;x+=23)R(x,48+x%9,15,2,'#d7e3c6');R(0,62,187,26,floor);R(0,59,187,4,deep);for(let y=68;y<88;y+=8)R(0,y,187,1,deep);R(24,3,5,59,deep);P([[29,5],[72,15],[60,46],[29,50]],'#efe0b7');R(29,5,38,14,'#292b2d');R(43,8,9,7,'#eee0bb');R(45,15,5,3,'#eee0bb');R(43,10,2,2,'#292b2d');R(48,10,2,2,'#292b2d');box(151,47,31,18,'#b67d40');R(164,49,5,7,accent);rug('#956d45');break;
 case 'captain':R(0,0,187,88,sky);R(0,41,187,24,floor);for(let x=0;x<187;x+=25)R(x,46+x%7,18,2,'#cde4d8');P([[8,51],[77,51],[67,59],[16,59]],deep);R(27,33,35,18,'#e4e4d8');R(37,25,22,10,'#e4e4d8');R(43,12,2,13,deep);R(45,13,12,6,'#ab5756');for(let x=31;x<60;x+=7)R(x,39,4,4,deep);R(0,65,187,23,'#9e8463');R(0,65,187,3,deep);for(let x of [10,165]){R(x,52,6,26,deep);R(x-2,51,10,4,'#ccb48c')}rug('#7b7361');break;
 case 'detective':wall();window(11,8,43,34,'#beb498');for(let y=13;y<39;y+=5)R(14,y,37,2,'#8e8063');box(134,7,40,37,'#cfbb91');for(let [x,y] of [[140,13],[156,11],[144,28],[160,29]]){R(x,y,9,8,'#f0dcb7');R(x+2,y+2,5,1,'#806654')}P([[147,16],[161,15],[161,32],[149,31]],'#a24c42');shelf(15,50,35);R(20,42,20,8,'#5d4a37');rug('#827459');break;
 case 'santa':outdoor(48);R(0,59,187,29,'#e6eee9');for(let [x,y] of [[23,10],[155,7]]){R(x+14,y+36,4,14,'#7f5c47');for(let i=0;i<3;i++)P([[x+16,y+i*10],[x+2-i*2,y+20+i*8],[x+30+i*2,y+20+i*8]],'#45715e');star(x+16,y,'#f6ce69')}for(let [x,y] of [[12,66],[35,72],[151,68],[169,75]]){R(x,y,11,9,'#b65b61');R(x+4,y,3,9,accent);R(x,y+2,11,2,accent)}for(let x=7;x<187;x+=17)R(x,12+x%39,2,2,'#fff9e6');break;
 case 'witch':wall();window(13,8,45,35,'#574e78');R(30,15,14,16,accent);R(35,14,9,12,'#574e78');box(134,7,40,32,deep);for(let [x,k] of [[140,'#e8ad70'],[151,'#89cfa0'],[162,'#b7a3d4']]){R(x,14,6,15,k);R(x+2,10,2,4,k);R(x,12,6,2,'#c4a77c')}P([[14,49],[47,49],[44,63],[18,63]],'#2e2939');R(12,46,38,4,'#241e2b');R(19,46,20,2,accent);for(let [x,y] of [[25,40],[33,35],[37,29]])R(x,y,3,3,'#a9df86');rug('#62486e');break;
 case 'pharaoh':R(0,0,187,88,sky);R(0,65,187,23,floor);P([[12,48],[40,10],[69,48]],'#c49355');P([[40,10],[40,48],[69,48]],'#9d6a3c');P([[123,48],[149,8],[178,48]],'#d9a860');P([[149,8],[149,48],[178,48]],'#ac7944');for(let x of [3,174]){R(x,0,10,64,deep);R(x+2,0,6,64,accent);R(x-2,6,14,4,deep);R(x-2,59,14,4,deep)}rug('#9f6a3a');break;
 case 'tinfoil':wall();window(9,9,48,33,'#465664');P([[14,32],[21,21],[33,18],[46,24],[43,31],[32,37]],'#b8c8cb');R(30,37,5,10,deep);R(22,47,19,3,deep);box(135,9,39,40,'#344a56');for(let y=15;y<44;y+=8){R(141,y,26,2,'#8bb4af');R(141+y%5,y+2,7,2,accent)}R(65,7,57,2,'#d1d8d8');rug('#5a6873');break;
 case 'brain':wall();box(11,8,45,35,'#d9e5d9');R(17,32,32,3,deep);for(let j=0;j<4;j++){const x=18+j*8;R(x,15,5,17,['#df929f','#b0d078','#80bcc7','#eac57c'][j]);R(x,13,5,2,deep)}box(135,10,38,37,'#355c61');P([[145,33],[142,25],[145,18],[154,15],[162,18],[168,25],[165,34],[157,38],[148,36]],accent);R(153,18,2,16,'#c57f97');shelf(10,52,46);rug('#698c83');break;
 case 'party':wall();for(let i=0;i<8;i++){let x=8+i*23;R(x,10+i%2*3,24,1,deep);P([[x,11+i%2*3],[x+16,11+i%2*3],[x+8,23+i%2*3]],['#f5d472','#f19296','#9ad3c6','#a79bea'][i%4])}for(let [x,y,k] of [[16,28,'#e88d94'],[29,20,'#ffd66c'],[157,22,'#92c5d3'],[170,30,'#c5aae4']]){R(x,y,10,13,k);R(x+4,y+13,1,18,deep);R(x+3,y+2,2,4,'#fff2df')}shelf(13,58,40);R(19,49,22,8,'#f1d7a3');R(19,47,22,3,'#ec9bbe');for(let x=22;x<40;x+=6)candle(x,42);rug('#c58fb6');break;
 case 'wizard':wall();window(10,7,49,40,'#3f517d');for(let [x,y] of [[19,16],[38,20],[21,35],[45,32]])star(x,y);box(137,9,37,35,'#373a5d');for(let j=0;j<5;j++)R(142+j*5,22+(j%2)*4,4,15,['#ad725f','#e3bc73','#817bc6'][j%3]);R(141,38,28,2,'#d5b784');P([[13,59],[21,43],[39,43],[47,59]],'#424663');R(23,42,13,2,accent);rug('#44416b');break;
 case 'vampire':wall();window(12,6,47,42,'#34334c');R(29,12,13,15,'#f0d9a0');P([[19,38],[25,32],[32,37],[40,31],[54,38],[54,43],[19,43]],'#4b3c55');P([[141,10],[164,10],[174,23],[169,52],[136,52],[131,23]],'#322837');P([[144,13],[161,13],[170,24],[166,48],[140,48],[135,24]],'#895365');R(151,22,3,15,accent);R(146,26,13,3,accent);candle(18,51);rug('#873f53');break;
 case 'bone':wall();box(10,7,48,42,'#d4c09b');R(16,37,36,4,deep);P([[20,22],[24,16],[41,16],[45,22],[42,33],[37,33],[37,37],[28,37],[28,33],[23,33]],accent);R(25,23,6,5,deep);R(35,23,6,5,deep);R(32,29,2,3,deep);box(134,9,41,41,'#b5a384');for(let y=17;y<43;y+=12){R(141,y,5,7,accent);R(145,y+2,16,3,accent);R(160,y,5,7,accent)}rug('#a18b69');break;
 case 'camera':wall();for(let x of [4,142]){R(x,4,40,42,'#403345');R(x+3,7,34,36,'#6e5067');for(let y=11;y<41;y+=10){R(x+8,y,7,3,accent);R(x+22,y,7,3,accent)}}for(let [x,y] of [[13,22],[31,39],[154,16],[169,36]]){star(x,y,'#fff5cc');R(x-4,y+6,8,4,deep);R(x-1,y+7,3,2,'#bac8d0')}P([[70,58],[117,58],[153,88],[34,88]],'#b35462');R(65,75,57,1,'#e5a09a');break;
 }
 return c;
}
const motifs={
 generic:['...1...','...1...','1111111','.11111.','..111..','.11.11.','1.....1'],
 beret:['..111...','.11111..','1111111.','1111111.','.11111..'],
 robot:['.11111..','1111111.','1211121.','1111111.','.12221..','.11111..'],
 zombie:['.11111..','1111111.','1211121.','1111111.','.12211..','.11111..'],
 flower:['..1.1...','.11111..','..121...','.11111..','...3....','..33....','...3....'],
 cowboy:['..111...','..111...','.11111..','1111111.','.11111..'],
 pirate:['..1111..','.111111.','.121121.','..1111..','...11...','.1....1.','..1111..'],
 captain:['...1....','..111...','...1....','.1.1.1..','11.1.11.','.11111..','...1....'],
 detective:['.1111...','11..11..','11..11..','.1111...','....11..','.....11.','......1.'],
 santa:['....1...','...11...','..111...','.11112..','111112..','2222222.'],
 witch:['...1....','...11...','..111...','..1111..','.111111.','11111111'],
 pharaoh:['..111...','.11111..','1121211.','1111111.','11...11.','11...11.'],
 tinfoil:['...1....','..111...','..121...','.11211..','.11111..','1111111.'],
 brain:['..1111..','.112211.','11211211','11121111','11212111','.111111.','..1111..'],
 party:['...2....','...1....','..111...','..121...','.11111..','.11211..','1111111.'],
 wizard:['...1....','..111...','...1....','...2....','...2....','...2....','...2....'],
 vampire:['.1...1..','111.111.','1111111.','.11111..','.21212..','..111...'],
 bone:['11....11','111..111','.111111.','..1111..','.111111.','111..111','11....11'],
 camera:['..111...','1111111.','1122211.','1121211.','1122211.','1111111.']
};
function medal(theme){
 const k=theme.key;
 if(k==='alien'||k==='cigar')return classicBadge(k);
 if(k.startsWith('original'))return originalBadge(+k.slice(8));
 const c=createCanvas(32,34),g=c.getContext('2d'),R=(x,y,w,h,k)=>r(g,x,y,w,h,k),P=(a,k)=>p(g,a,k);
 const [sky,floor,deep,accent]=palette[k];
 R(8,0,16,9,ink);R(9,1,14,7,deep);R(14,1,4,7,accent);R(14,9,4,3,'#d9aa4f');
 P([[10,11],[22,11],[22,13],[26,13],[26,17],[29,17],[29,25],[26,25],[26,29],[21,29],[21,33],[11,33],[11,30],[7,30],[7,26],[4,26],[4,17],[7,17],[7,13],[10,13]],ink);
 P([[10,12],[22,12],[22,14],[25,14],[25,18],[27,18],[27,25],[24,25],[24,28],[20,28],[20,31],[12,31],[12,29],[8,29],[8,25],[5,25],[5,18],[8,18],[8,14],[10,14]],'#dcb559');
 P([[11,15],[21,15],[24,18],[24,25],[20,29],[12,29],[8,25],[8,18]],deep);
 const a=motifs[k],colors={'1':accent,'2':sky,'3':floor};a.forEach((row,y)=>[...row].forEach((v,x)=>{if(colors[v])R(9+x*2,16+y*2,2,2,colors[v])}));return c;
}
function background(theme){
 const k=theme.key;
 if(k==='generic'){
  const c=createCanvas(187,88),g=c.getContext('2d'),R=(x,y,w,h,c)=>r(g,x,y,w,h,c);
  R(0,0,187,88,theme.wall);R(0,61,187,27,theme.floor);R(0,58,187,3,theme.dark);
  for(const x of [8,165]){R(x,0,14,61,theme.dark);R(x+3,4,8,50,'#eee6ce');R(x,0,14,5,'#dcc58f');R(x,54,14,7,'#dcc58f')}
  R(63,7,61,32,theme.dark);R(66,10,55,26,'#e8d6a8');R(69,13,49,20,theme.floor);
  R(87,16,13,5,theme.dark);R(92,21,3,7,theme.dark);R(87,29,13,3,theme.dark);
  p(g,[[58,75],[129,75],[143,86],[44,86]],theme.dark);R(66,77,55,1,'#e6d5ac');
  return {c,feet:80,cx:94};
 }
 if(k==='alien'||k==='cigar'){
  const src=classicScene(k),c=createCanvas(187,88),g=c.getContext('2d');g.imageSmoothingEnabled=false;
  // Preserve the original coarse art, extend the floor and fit the approved scene.
  g.drawImage(src,103,0,185,72,1,0,185,72);g.fillStyle=k==='alien'?'#83bfc0':'#af8655';g.fillRect(0,72,187,16);
  g.fillRect(0,0,1,88);g.fillRect(186,0,1,88);
  // keep feet on scene’s natural landing spot rather than the extended floor
  return {c,feet:k==='alien'?65:64,cx:k==='alien'?95:106};
 }
 if(k.startsWith('original')){const src=originalScene(+k.slice(8)),c=createCanvas(187,88);c.getContext('2d').drawImage(src,101,0,187,88,0,0,187,88);return {c,feet:80,cx:106}}
 return {c:newScene(k),feet:80,cx:94};
}
export const matchingIds=(d,w,traits)=>{
 if(!w)return [];
 const m=d.qualification.match(/^Hold the most ([A-Za-z]+): (.+?) tokens\./);
 const glasses=new Set(['Ski Goggles','Hippie','Single Lens','Potter','Designer','Clout','Swimming Goggles','Nerd','Steampunk']);
 const match=t=>m?!t.Legendary&&t[m[1]]===m[2]:
  d.name==='The Optometrist'?!t.Legendary&&glasses.has(t.Eyes):
  d.name==='The Collector'?!t.Legendary:
  d.name==='Clean Queen'?!t.Legendary&&Object.keys(t).length<=3:
  d.name==='Chaos King'?!t.Legendary&&Object.keys(t).length>=8:
  d.metric==='pairs';
 return w.ids.filter(id=>{const t=traits.get(id);return t&&match(t)}).sort((a,b)=>a-b);
};
function passportIcon(){
 const c=createCanvas(54,54),g=c.getContext('2d'),R=(x,y,w,h,col)=>r(g,x,y,w,h,col);
 R(12,8,30,38,'#1c2330');R(14,10,26,34,'#70443e');R(16,12,22,29,'#98594b');R(17,13,2,27,'#c39263');
 R(20,18,14,2,'#e7c57a');R(24,21,6,2,'#e7c57a');R(22,23,10,8,'#e7c57a');R(24,24,6,6,'#98594b');R(20,34,14,2,'#e7c57a');
 R(14,44,24,2,'#ead9b8');return c;
}
async function portrait(theme,id,getSprite,passportOnly=false){
 const {c,feet,cx}=background(theme),g=c.getContext('2d');
 if(!id&&!passportOnly)return {c,success:false};
 try{
  let im;
  if(passportOnly)im=passportIcon();
  else{im=new Image();im.src=await getSprite(id);await im.decode();if(im.naturalWidth!==54||im.naturalHeight!==54)throw Error('Unexpected sprite size')}
  const a=createCanvas(54,54),t=a.getContext('2d');t.drawImage(im,0,0);
  const d=t.getImageData(0,0,54,54).data;let l=54,top=54,rr=-1,b=-1;
  for(let y=0;y<54;y++)for(let x=0;x<54;x++)if(d[(y*54+x)*4+3]){l=Math.min(l,x);rr=Math.max(rr,x);top=Math.min(top,y);b=Math.max(b,y)}
  if(rr<l||b<top)throw Error('Empty sprite');
  g.imageSmoothingEnabled=false;g.drawImage(im,Math.round(cx-27),feet-b-1);
  return {c,im,b,success:true};
 }catch{return {c,success:false}}
}
function style(){
 if(document.getElementById('champ-art-style'))return;
 const s=document.createElement('style');s.id='champ-art-style';s.textContent=`
 .race-art-card{margin:16px 0;border:2px solid #19191b;border-radius:10px;overflow:hidden;box-shadow:4px 4px #19191b;background:#fff}
 .race-art-banner{display:grid;grid-template-columns:minmax(220px,35%) minmax(0,1fr);color:#fff4dc;min-width:0}
 .race-art-intro{padding:24px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:10px;min-width:0}
 .race-art-intro h1{font:clamp(28px,4vw,46px) J,monospace;margin:0;line-height:1.04;overflow-wrap:anywhere}
 .race-art-intro p{font-size:15px;font-weight:700;line-height:1.4;margin:0}
 .race-art-medal{width:56px;height:auto;image-rendering:pixelated}
 .race-art-scene{width:100%;aspect-ratio:187/88;height:auto;image-rendering:pixelated;display:block;align-self:center}
 .race-winner{display:flex;gap:16px;align-items:center;justify-content:space-between;padding:16px 20px;border-top:2px solid #19191b;flex-wrap:wrap}
 .race-winner h2{font:clamp(24px,3.5vw,32px) J,monospace;margin:4px 0;overflow-wrap:anywhere}
 .race-winner .race-label{font:700 11px system-ui,sans-serif;color:#66645c;letter-spacing:.06em}
 .race-winner .race-title{font-size:13px;color:#66645c}
 .race-winner .race-score{font:26px J,monospace;white-space:nowrap}
 .race-winner .race-choice{display:flex;align-items:center;gap:7px;flex-wrap:wrap;font-size:13px}
 .race-winner select{max-width:100%;font-size:14px;padding:8px;min-height:40px}
 .race-actions{display:flex;flex-wrap:wrap;gap:8px}
 .race-actions .btn{min-height:44px;display:inline-flex;justify-content:center;align-items:center}
 .race-winner .race-winner-info{flex:1;min-width:150px}
 .race-winner a{text-decoration:none}.race-winner h2 a{text-decoration:underline;text-underline-offset:3px}
 .race-art-status{padding:0 20px 10px;color:#66645c;font-size:12px}
 a.stamp{display:block;color:inherit;text-decoration:none}a.stamp:hover{border-color:#19191b;box-shadow:2px 2px #19191b}
 .stamp canvas.champ-featured-medal{width:54px;height:57px;image-rendering:pixelated;display:block;margin:0 auto 5px}
 @media(max-width:700px){.race-art-banner{grid-template-columns:1fr}.race-art-intro{padding:18px;gap:8px}.race-art-intro h1{font-size:32px}.race-art-medal{width:44px}.race-winner{padding:14px;gap:12px}.race-actions{width:100%;display:grid;grid-template-columns:1fr 1fr}.race-actions .btn{font-size:13px;text-align:center;padding:8px}.race-actions .race-save{grid-column:1/-1}.race-winner .race-choice{width:100%}.race-winner select{flex:1;min-width:0}}
 `;document.head.append(s);
}
export function decorateChampionshipMedals(root=document){
 style();for(const el of root.querySelectorAll('[data-featured-medal]')){const theme=featured.get(el.dataset.featuredMedal);if(theme){const c=medal(theme);c.className='champ-featured-medal';c.setAttribute('aria-hidden','true');el.replaceChildren(c)}}
}
async function shareCard(theme,d,w,art,asOf){
 const {renderCertificate}=await import('./championship-certificate.mjs?v=1');
 const out=await renderCertificate(theme,d,w,art,asOf,background(theme),medal(theme));
 return new Promise((resolve,reject)=>out.toBlob(b=>b?resolve(b):reject(Error('Certificate export failed')),'image/png'));
}
// Editable first-person X draft; co-champions are not represented as sole winners.
export function championshipPostText(d){
 const trait=d.qualification.match(/^Hold the most ([A-Za-z]+): (.+?) tokens\./)?.[2];
 const subjects={
  'The Optometrist':'@CryptoDickbutts with glasses',
  'The Collector':'distinct @CryptoDickbutts traits',
  'Clean Queen':'@CryptoDickbutts with 3 traits or fewer',
  'Chaos King':'@CryptoDickbutts with 8 traits or more',
  'Passport King':'@CryptoDickbutts Gooch Island Passports',
  'Consul General':'matched @CryptoDickbutts and Gooch Island Passport pairs'
 };
 const subject=trait?trait+' @CryptoDickbutts':subjects[d.name];
 const declaration=subject?'Let it be known that I '+(d.leaders.length>1?'am tied for holding the most ':'now hold the most ')+subject+'.':'Let it be known that I '+(d.leaders.length>1?'am a co-champion':'am the champion')+' of '+d.name+' with @CryptoDickbutts.';
 return declaration+'\n\nHere is my official Gooch Island Championship Certificate.\n\nIn Math We Trust. 1D = 1B.\n\nhttps://cryptodickbutts.com/census/#race/'+encodeURIComponent(d.name);
}
export function mountChampionship(root,d,{traits,getSprite,asOf,qualification,format}){
 const theme=themeFor(d);style();
 const q=s=>root.querySelector(s);
 root.innerHTML='';
 const card=document.createElement('div');card.className='race-art-card';
 const banner=document.createElement('div');banner.className='race-art-banner';banner.style.background=theme.dark;
 const info=document.createElement('div');info.className='race-art-intro';
 const h=document.createElement('h1');h.textContent=d.name;const p=document.createElement('p');p.textContent=qualification;
 const badge=medal(theme);badge.className='race-art-medal';badge.setAttribute('aria-hidden','true');info.append(h,p,badge);banner.append(info);
 const scene=createCanvas(187,88);scene.className='race-art-scene';scene.setAttribute('role','img');scene.setAttribute('aria-label',theme.setting);banner.append(scene);
 const winner=document.createElement('div');winner.className='race-winner';const status=document.createElement('div');status.className='race-art-status';status.setAttribute('role','status');
 card.append(banner,winner,status);root.append(card);
 let w=d.leaders[0],seq=0,certificate=null;
 
 function make(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
 async function paint(id){
  const n=++seq;certificate=null;const btn=q('.race-save'),share=q('.race-share');if(btn)btn.disabled=true;if(share)share.disabled=true;
  const passportOnly=!!w&&!id&&!!d.metric;status.textContent=id||passportOnly?'Loading champion portrait…':'';
  const art=await portrait(theme,id,getSprite,passportOnly);if(n!==seq||!root.isConnected)return;
  const g=scene.getContext('2d');g.imageSmoothingEnabled=false;g.clearRect(0,0,187,88);g.drawImage(art.c,0,0);
  if(!art.success){if(id)status.textContent='Champion image unavailable. Try another portrait or refresh.';return}
  status.textContent='Preparing certificate…';scene.setAttribute('aria-label',passportOnly?'Illustrative Gooch Island Passport emblem':theme.setting+' featuring a Dickbutt owned by '+(w.name||w.address));
  try{
   const blob=await shareCard(theme,d,w,art,asOf);if(n!==seq||!root.isConnected)return;
   certificate=new File([blob],d.name.toLowerCase().replace(/[^a-z0-9]+/g,'-')+'-championship-certificate.png',{type:'image/png'});
   status.textContent=passportOnly?'Passport emblem (illustrative).':'';if(btn)btn.disabled=false;if(share)share.disabled=false;
  }catch{if(n===seq&&root.isConnected)status.textContent='Could not prepare the certificate. Try refreshing or selecting another portrait.'}
 }
 function download(file){
  const url=URL.createObjectURL(file),a=document.createElement('a');a.href=url;a.download=file.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000);
 }
 function openDraft(file,text){
  // X Web Intents do not attach image files: provide the PNG separately and open a prefilled, editable draft.
  const href='https://x.com/intent/tweet?text='+encodeURIComponent(text);
  download(file);
  const a=document.createElement('a');a.href=href;a.target='_blank';a.rel='noopener noreferrer';document.body.append(a);a.click();a.remove();
  status.replaceChildren(document.createTextNode('Attach the downloaded certificate to your draft. '));
  const retry=document.createElement('a');retry.href=href;retry.target='_blank';retry.rel='noopener noreferrer';retry.textContent='Open X draft';status.append(retry);
 }
 function update(winnerWallet){
  w=winnerWallet;winner.replaceChildren();const ids=matchingIds(d,w,traits);
  if(!w){winner.append(make('p','','No champion in this snapshot.'));paint(null);return}
  const box=make('div','race-winner-info'),ey=make('div','race-label',d.leaders.length>1?'CO-CHAMPION · '+d.leaders.length+' TIED':'REIGNING CHAMPION'),title=make('h2');
  const a=make('a','',w.name||w.address.slice(0,6)+'…'+w.address.slice(-4));a.href='#wallet/'+w.address;title.append(a);box.append(ey,title,make('div','race-title',w.title));
  winner.append(box,make('div','race-score',format(w.scores[d.name])+(d.metric==='passports'?' passports':d.metric==='pairs'?' matched pairs':d.name==='The Collector'?' distinct traits':' matching')));
  const actions=make('div','race-actions'),profile=make('a','btn','View '+(w.count?'citizen':'wallet')+' profile');profile.href=a.href;
  const save=make('button','btn gold race-save','Claim Championship Certificate');save.type='button';save.disabled=true;
  const share=make('button','btn race-share','Share on X');share.type='button';share.disabled=true;
  save.onclick=()=>{if(certificate){download(certificate);status.textContent='Certificate ready to save.'}};
  share.onclick=async()=>{
   if(!certificate)return;
   const file=certificate,text=championshipPostText(d);
   if(matchMedia('(pointer:coarse)').matches&&navigator.share&&navigator.canShare?.({files:[file],text})){
    try{await navigator.share({files:[file],text});return}catch(e){if(e.name==='AbortError')return}
   }
   openDraft(file,text);
  };
  actions.append(save,share,profile);winner.append(actions);
  if(d.leaders.length>1){const row=make('label','race-choice','Co-champion');const select=make('select');select.setAttribute('aria-label','Choose co-champion');d.leaders.forEach((x,i)=>{const o=make('option','',x.name||x.address.slice(0,6)+'…'+x.address.slice(-4));o.value=String(i);o.selected=x.address===w.address;select.append(o)});select.onchange=()=>update(d.leaders[+select.value]);row.append(select);winner.append(row)}
  if(ids.length>1){const row=make('label','race-choice','Portrait');const select=make('select');select.setAttribute('aria-label',d.metric==='pairs'?'Choose owned Dickbutt portrait':'Choose qualifying Dickbutt portrait');ids.forEach(id=>{const o=make('option','','#'+id);o.value=String(id);select.append(o)});select.onchange=()=>paint(+select.value);row.append(select);winner.append(row)}
  paint(ids[0]);
 }
 update(w);
}
