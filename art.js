'use strict'
// Collectible dioramas for the title and each ending.
let artFrame
function buildArt(k){
 const a=G(world),lagoon=0x2b867e,deep=0x155354,cake=0xffeac3,tomato=0xd26747,petal=0xf39a89,pine=0x426b55
 artFrame={span:9.39,tilt:.318,y:2.52,rot:.379,ratio:.925}
 function plinth(r,c){
  shade(a,0,-.56,0,3*r,2.45*r)
  for(let [y,h,v,col] of [[-.331,.196,.924,wal],[-.182,.165,.979,c],[-.074,.057,.986,g],[.036,.162,1,cake]])C(a,col,0,y,0,r*v,h)
  band(a,g,0,.127,0,r*.966,.025)
 }
 function crown(p,x,y,z,size){
  let b=G(p,x,y,z);b.scale.setScalar(size)
  for(let j=-1;j<=1;j++){
   let q=G(b,j*.388,1.736,0);q.rotation.z=-j*.362
   A(q,[0x83b464,0x418a69,0x79aa57][j+1],0,0,0,.687,1.29+j*.12,.619)}
  C(b,wood,0,.783,0,.099,1.486,.155)
  for(let j=0;j<9;j++)A(b,tomato,.717*Math.cos(j*2.49),1.265+j*.146,.52,.115)}
 function cloud(x,y,z,v){
  let q=G(a,x,y,z);q.scale.setScalar(v)
  for(let j of [-1,0,1])A(q,white,j*.454,Math.abs(j)*-.183,0,.518,j?.36:.602,.32)}
 function shrub(p,x,z,r,c){
  for(let j=0;j<8;j++){
   let t=2.4*j;A(p,0x739750,x+.561*r*Math.cos(t),.15+.22*r,z+.421*r*Math.sin(t),r*.39,r*.45,r*.39)
   if(j%2===0)bloom(p,x+.716*r*Math.cos(t),.18+.47*r,z+.4*r*Math.sin(t)+r*.28,.286*r,c)}
 }
 function sparkle(x,y,z,r,c=g){
  let q=G(a,x,y,z);q.rotation.y=artFrame.rot
  polygon(q,c,0,0,0,r,4,.37).scale.y=1.32}
 function goldenKey(p,x,y,z,k,tilt){
  let q=G(p,x,y,z);q.scale.setScalar(k);q.rotation.z=tilt
  ring(q,brass,0,.682,0,.308,.079)
  B(q,brass,0,-.213,0,.163,1.244,.142,.055)
  B(q,g,0,.243,0,.307,.094,.187)
  for(let h of [-.416,-.727])B(q,g,.141,h,0,.314,.143,.127)
 }
 if(!k){
  plinth(3.776,lagoon)
  let p=G(a,-.017,.12,-.355)
  B(p,cake,0,2.12,0,4.704,4.288,2.53,.117)
  for(let x of [-2.309,2.309]){
   B(p,0xd59b72,x,2.036,1.235,.217,4.07,.193)
   for(let j of [-1,1])B(p,lagoon,x,j*.059+.328,0,.278,.109,2.55)}
  for(let j=0;j<4;j++)B(p,sand,0,.087+j*.18,1.269,4.778,.155,.141)
  for(let z of [-1.261,1.251])solid(p,cake,[[-2.301,0],[2.301,0],[0,1.541]],0,4.156,z,.104)
  // Two pitched roof faces and rows of overlapping curved tiles.
  for(let s of [-1,1]){
   let roof=G(p,s*1.316,4.853,0);roof.rotation.z=-s*.569
   B(roof,wal,0,-.076,0,3.325,.193,3.137,.055)
   for(let j=-5;j<=5;j++)for(let h=0;h<4;h++){
    let tile=G(roof,s*(h-1.5)*.784,.061,j*.296)
    tile.rotation.z=s*.064
    B(tile,[0xcb5036,0xd86541,0xd9623d,0xe7784f][(j+h+8)%4],0,0,0,.829,.207,.314,.092)}
   B(roof,0xf29968,0,.016,1.633,3.34,.169,.101,.042)}
  B(p,clay,1.529,5.04,-.612,.625,1.409,.548,.05)
  B(p,wal,1.529,5.734,-.612,.769,.197,.705)
  C(p,clay,0,5.774,0,.132,3.39).rotation.x=pi/2
  let doorFace=G(p,-.653,0,1.396)
  for(let [r,col,z] of [[1.211,oak,0],[1.104,white,.042],[1.002,deep,.107],[.948,lagoon,.143]]){
    B(doorFace,col,0,1.351,z,r*2,2.49,.106)
    D(doorFace,col,0,2.586,z,r,.113)}
  for(let j=-2;j<=2;j++)B(doorFace,deep,j*.312,1.294,.212,.014,2.136,.02)
  D(doorFace,deep,0,2.665,.223,.605,.104)
  ring(doorFace,g,0,2.665,.295,.536,.059)
  D(doorFace,g,0,2.748,.332,.149,.044)
  solid(doorFace,g,[[-.057,.015],[.057,.015],[.142,-.301],[-.142,-.301]],0,2.694,.328)
  B(doorFace,g,.707,1.325,.246,.23,.479,.069,.03);A(doorFace,brass,.707,1.363,.369,.141)
  for(let j=0;j<3;j++)B(doorFace,[oak,sand,linen][j],0,.058+j*.109,.421,2.755-j*.127,.137,1.231-j*.239,.042)
  for(let [x,y,w,h] of [[1.339,2.11,1.327,1.618],[0,4.479,.853,.775]]){
   let q=G(p,x,y,1.431);B(q,0xffbe5b,0,0,0,w,h,.114);rim(q,0,0,.042,w,h,.095,.157,wal)
   B(q,oak,0,0,.097,w,.081,.07);B(q,oak,0,0,.097,.072,h,.075)}
  B(p,lagoon,1.313,1.18,1.673,1.676,.414,.628)
  for(let j=-3;j<=3;j++){
   let x=1.331+j*.225
   bloom(p,x,1.439+(j%2)*.098,1.967,.171,j%2?white:tomato)
   B(p,j%2?lagoon:linen,x,3.073,1.791,.231,.11,1.012,.05).rotation.x=.367
   A(p,j%2?lagoon:linen,x,2.834,2.226,.117,.167,.089)}
  for(let j of [-1,1]){
   let q=G(p,2.35,2.402,j*.565);q.rotation.y=pi/2
   B(q,0xf9ba52,0,0,0,.825,1.588,.102);rim(q,0,0,.041,.869,1.6,.126,.123,deep);B(q,deep,0,0,.107,.809,.065,.069)}
  crown(a,-2.818,.12,-.783,1.361)
  plant(a,2.841,.119,.306,.449,white)
  shrub(a,-2.482,.926,.868,petal);shrub(a,2.102,1.932,.848,white)
  plant(a,-2.148,.119,1.784,.397,clay)
  for(let j=-3;j<=3;j++)A(a,sand,j*.34-.37,.117,2.744+.315*Math.cos(j*.899),.168,.054,.207)
  goldenKey(a,1.088,.753,2.478,1.231,-1.112)
  cloud(-3.648,4.14,-1.948,.904);cloud(3.147,4.223,-1.768,.833)
  sparkle(3.976,3.352,.112,.209);sparkle(-3.403,4.92,.511,.259)
  sparkle(2.482,5.582,.612,.155,white);sparkle(-3.977,2.42,.337,.128,white)
  return}

 artFrame={span:8.59,tilt:.308,y:2.49,rot:.353,ratio:.863}
 plinth(3.079,lagoon)
 const q=G(a,0,.11,0)
 const models={};postalItems((id,name,build)=>{models[id]=build})
 const balloon=G(q,0,3.43,-.266)
 for(let i=0;i<14;i++){
  const t=i*pi/7
  A(balloon,i%2?cake:tomato,.94*Math.sin(t),0,.94*Math.cos(t),.608,1.693,.637)
  if(i%2===0)line(balloon,wal,[[1.023*Math.sin(t),-1.035,1.023*Math.cos(t)],[.544*Math.sin(t),-2.19,.544*Math.cos(t)]],.023)
 }
 C(balloon,deep,0,-1.581,0,.644,.235,.421)
 C(q,oak,0,.512,-.266,.738,.869,.57)
 for(let j=0;j<5;j++)band(q,j===4?wal:sand,0,.267+.16*j,-.266,.647+j*.026,.059)
 const gift=G(q,.024,1.16,-.257);models.shipment(gift)
 cloud(-1.826,2.017,.184,.875);cloud(1.854,3.889,.327,.865)
 const card=G(q,-1.161,.776,1.096);card.scale.setScalar(1.685);card.rotation.set(-.31,-.188,.232);models.franked(card)
 goldenKey(q,1.301,.577,1.571,1.169,-.936)
 sparkle(-1.922,3.392,.35,.277);sparkle(1.95,1.897,.347,.344)
}
