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


 artFrame={span:7.831,tilt:.237,y:2.217,rot:.176,ratio:.895}
 plinth(3.131,deep)
 const lawn=G(a,0,.11,0),fern=0x286345,honey=0xe4a458
 A(lawn,0x92b84d,0,0,-.025,2.851,.177,2.818)

 function harvest(p,x,y,z,r,turn=0){
  const fruit=G(p,x,y,z);fruit.scale.setScalar(r);fruit.rotation.z=turn
  for(const s of [-1,1])A(fruit,0xd92632,.282*s,.024,0,.698,.925,.876).rotation.z=-s*.173
  A(fruit,0xffae83,-.411,.465,.747,.146,.194,.055).rotation.z=-.497
  line(fruit,wal,[[0,.713,.002],[-.07,1.068,0],[.073,1.403,-.011]],.088)
  A(fruit,0x448640,.403,1.198,.046,.497,.204,.098).rotation.z=.373
 }
 // A small apple tree with a low branch where the bluebird can perch.
 const tree=G(lawn,-.755,.094,-.657)
 lathe(tree,0x91502e,0,0,0,[[0,0],[.531,0],[.326,.333],[.271,.719],[.225,1.351],[.206,2.976]])
 for(const s of [-1,1]){
  line(tree,0x91502e,[[0,.912,0],[.187*s,1.423,.028],[s*.839,2.076,.078],[s*1.151,2.811,.034]],.158)
  line(tree,0x91502e,[[0,.372,0],[.313*s,.219,.216],[.681*s,.046,.457]],.114)
 }
 line(tree,wal,[[.452,1.844,.021],[1.303,1.656,.153],[2.27,1.864,.119],[2.792,2.201,.069]],.109)
 for(const [x,y,z,r,c] of [[-.916,2.763,.041,1.078,0x52904d],[1.036,2.909,-.244,1.246,0x488146],[.036,3.897,-.146,1.218,0x84b24f],[-.94,3.673,.122,.796,0x73a947],[.326,3.138,.341,1.188,0x669e47],[-.237,2.601,.672,.774,0x5b984a]]){
  A(tree,c,x,y,z,r,r*.893,r*.834)
 }
 for(const [x,y,z] of [[-1.46,2.71,.78],[-.686,3.683,.846],[.116,2.444,1.282],[.751,3.258,1.258],[.12,4.262,.711],[1.571,3.596,.446],[-.886,3.049,1.105]]){
  harvest(tree,x,y,z,.302,x*.269)
 }
 for(const [x,y,z] of [[-1.492,3.538,.645],[.089,3.487,1.318],[.911,4.036,.724],[-.519,2.398,1.26]])bloom(tree,x,y,z,.159,white)
 const bird=G(tree,2.263,1.985,.247);bird.rotation.y=-.218
 for(const j of [-1,1]){
  C(bird,brass,j*.148,.137,0,.035,.279)
  A(bird,0x235281,j*.096,.549,-.479,.111,.096,.428).rotation.x=.422
 }
 A(bird,0x2978b9,0,.53,0,.425,.471,.46)
 A(bird,cake,0,.456,.227,.349,.366,.267)
 for(const j of [-1,1])A(bird,0x4baeda,j*.383,.569,-.073,.124,.27,.351).rotation.x=-.407
 const head=G(bird,0,1.028,.064);head.rotation.z=-.177
 A(head,0x429aca,0,0,0,.474,.435,.426)
 for(const j of [-1,1]){
  A(head,ink,j*.193,.057,.374,.052,.068,.047)
  A(head,white,j*.193+.016,.084,.419,.013)
  A(head,petal,j*.291,-.041,.324,.063,.032,.031)
 }
 C(head,g,0,-.046,.476,.015,.239,.113).rotation.x=pi/2
 A(head,0x2879a9,-.056,.417,-.085,.084,.162,.078).rotation.z=.516

 // Willow bands cross the upright ribs of the fruit basket.
 const basket=G(lawn,.994,.146,1.151)
 lathe(basket,oak,0,0,0,[[0,0],[.664,0],[.914,.798],[.835,.803],[.58,.067],[0,.067]])
 for(let i=0;i<22;i++){
  const rib=G(basket);rib.rotation.y=i*pi/11
  C(rib,honey,0,.441,.767,.051,.792).rotation.x=.306
 }
 for(let j=0;j<8;j++)band(basket,j%2?0xb7783b:honey,0,.069+j*.103,0,.672+j*.032,.058)
 band(basket,cake,0,.843,0,.897,.048)
 for(let z of [-.053,.053]){
  line(basket,0xb6763f,Array.from({length:15},(_,k)=>[.86*Math.cos(k*pi/14),.728+1.069*Math.sin(k*pi/14),z]),.058)
 }
 for(let k=0;k<5;k++){
  const t=k*pi*.4
  harvest(basket,.532*Math.sin(t),.941+.04*Math.cos(t),.532*Math.cos(t),.319,.49*Math.sin(t))
 }
 harvest(basket,-.088,1.285,.059,.308,-.363)
 harvest(lawn,-.541,.475,1.733,.351,.247)
 shrub(lawn,-1.984,.407,.928,white)
 shrub(lawn,1.968,-.429,.744,white)
 for(const [x,y,z,r] of [[-2.201,1.335,.623,.462],[-1.593,.923,.992,.337],[2.161,1.232,-.169,.406]]){
  C(lawn,fern,x,y*.511,z,.042,y)
  A(lawn,fern,x-.136,y*.565,z,.232,.079,.076).rotation.z=-.398
  const flower=bloom(lawn,x,y,z,r,0xffb31d,11)
  flower.rotation.y=x*.119;flower.rotation.x=-.192
  D(flower,wal,0,0,.041,r*.429,.116)
  ring(flower,0xa75726,0,0,.105,r*.312,.019)
 }
 sparkle(2.389,4.232,.436,.266)
 sparkle(-2.874,4.339,.358,.184)
 sparkle(2.762,3.786,.11,.119,white)
}
