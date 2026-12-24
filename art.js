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

 artFrame={span:9.1,tilt:.391,y:2.087,rot:.31,ratio:.797}
 plinth(3.239,[0,clay,plum,lagoon,wal,sky,0x943449][k])
 let q=G(a,0,.136,0)
 if(k===1){
  C(q,oak,0,.59,0,2.181,1.094,1.762)
  for(let j=0;j<9;j++)band(q,j%2?oak:sand,0,.132+.131*j,0,1.819+.045*j,.086)
  ring(q,oak,0,1.111,-.46,1.953,.155)
  for(let j of [-1,1]){
   let bun=G(q,j*.789,1.801,-.448);bun.rotation.z=-j*.505
   A(bun,0xe99a44,0,0,0,.513,1.713,.523)
   for(let i=0;i<4;i++)A(bun,cream,0,i*.507-.699,.487,.353,.067,.049).rotation.z=.457}
  for(let j of [-1,0,1]){A(q,0xd37628,j*1.075,1.19,.778,.7,.651,.719);bloom(q,j*1.075,1.596,1.261,.33,cake)}
  B(q,white,0,.816,1.931,2.121,.832,.23,.081);bloom(q,0,.866,2.067,.348,berry)
 }else if(k===2){
  for(let j=-1;j<=1;j++){
   let thread=G(q,j*1.397,1.03,j?.069:-.67);thread.rotation.z=-.138*j;thread.scale.setScalar(j?.887:1.246)
   for(let y of [-.821,.821])C(thread,sand,0,y,0,.721,.187)
   for(let i=0;i<13;i++)band(thread,[berry,lilac,lagoon][j+1],0,-.676+i*.11,0,.563,.079)}
  let hoop=G(q,0,1.724,1.145);hoop.rotation.x=-.31
  D(hoop,linen,0,0,0,1.423,.14);ring(hoop,oak,0,0,.035,1.482,.102)
  B(hoop,g,0,1.49,0,.362,.232,.311);bloom(hoop,0,0,.142,.747,pink,7)
  for(let i=0;i<20;i++){
   let t=i*pi/10;B(hoop,leaf,1.138*Math.sin(t),1.138*Math.cos(t),.094,.19,.065,.053).rotation.z=-t}
 }else if(k===3){
  for(let j=0;j<3;j++){
   let fish=G(q,[-.815,.877,-.163][j],[2.644,1.613,.762][j],j*.682-.896)
   fish.rotation.y=j===1?pi:0;fish.rotation.z=j===1?.116:-.109
   A(fish,[tomato,lagoon,butter][j],0,0,0,1.064,.651,.498)
   solid(fish,[butter,sky,clay][j],[[-1.53,.492],[-.687,0],[-1.53,-.492]],0,0,-.049,.115)
   for(let s of [-1,1]){A(fish,white,.537,.11,.417*s,.135);A(fish,coal,.562,.11,.512*s,.073)}
   for(let x of [-.449,-.172])A(fish,white,x,0,0,.094,.629,.504)}
  for(let j of [-1,1])for(let i=0;i<3;i++){
   let x=(1.763+i*.264)*j;line(q,i%2?lagoon:leaf,[[x,0,-.381],[x+.13,.847,-.384],[x-.11,1.601-i*.36,-.261]],.087)
   A(q,sky,j*(1.3+i*.293),2.566+.372*i,-.349,.193-.027*i)}
 }else if(k===6){
  // A souvenir of the evening screening.
  const b=G(q,-.45,0,-.55),c=0x213d51
  b.rotation.y=-.075
  for(let x of [-1,1])for(let z of [-1,1])C(b,wal,x*.981,.245,z*.47,.161,.462)
  B(b,c,0,1.312,0,3.078,1.856,1.428,.163)
  rim(b,0,1.31,.707,2.797,1.588,.063,.063,g)
  for(let i of [-1,1]){
   const reel=G(b,.946*i,2.984,0)
   D(reel,deep,0,0,0,.888,.36);D(reel,g,0,0,.198,.891,.064)
   ring(reel,cream,0,0,.238,.823,.034);D(reel,wal,0,0,.248,.137)
   for(let j=0;j<5;j++)D(reel,c,.531*Math.sin(1.257*j),.531*Math.cos(1.257*j),.236,.213,.037)
  }
  for(let i=0;i<5;i++)B(b,brass,-1.08+i*.148,1.31,.772,.067,.774,.044)
  D(b,g,.433,1.312,.762,.702,.273);D(b,deep,.433,1.312,.983,.618,.29)
  D(b,sky,.433,1.312,1.123,.479,.1);ring(b,g,.433,1.312,1.168,.528,.054)
  A(b,white,.277,1.501,1.193,.096,.127,.023)
  const souvenir={};cinemaItems((id,name,build)=>{souvenir[id]=build})
  const tub=G(q,1.596,.923,.873);tub.scale.setScalar(2.032);souvenir.popcorn(tub)
  const slip=G(q,-1.43,.621,1.38);slip.scale.setScalar(1.731);slip.rotation.set(-.461,-.105,.222);souvenir.ticket(slip)
 }else if(k===4){
  B(q,wal,0,1.42,0,3.547,1.955,1.182,.134)
  for(let j of [-1,1])C(q,wood,j*1.422,.389,.388,.147,.761)
  B(q,oak,0,2.428,0,3.801,.211,1.373)
  for(let j=-7;j<=7;j++){
   B(q,white,j*.217,1.123,.877,.211,.128,.727)
   if(j<7&&![2,6].includes((j+7)%7))B(q,coal,j*.217+.108,1.209,.761,.112,.143,.467)}
  for(let j=-1;j<=1;j++){
   let t=G(q,j*1.001,3.333+.307*j,.28);t.rotation.z=-.199
   A(t,g,-.127,-.481,0,.234,.177,.115);B(t,g,.067,.081,0,.077,1.115,.082);A(t,g,.243,.512,0,.198,.098,.077)}
  bloom(q,0,1.856,.62,.393,brass)
 }else{
  for(let [x,z,h] of [[-1.765,.42,3.465],[1.632,-.37,4.05],[-.873,-1.49,2.821]]){
   C(q,wal,x,.6,z,.135,1.162)
   for(let i=0;i<3;i++){
    let y=h*(.373+i*.22),r=.826-i*.139
    C(q,pine,x,y,z,.032,h*.392,r)
    C(q,white,x,y+.128,z,.02,h*.377,r*.881)}}
  A(q,white,0,.18,0,2.859,.27,2.76)
  A(q,white,0,1.124,.952,.878);A(q,white,0,2.23,.952,.646)
  for(let x of [-.208,.208])A(q,coal,x,2.36,1.548,.063)
  C(q,tomato,0,2.197,1.71,.025,.397,.095).rotation.x=pi/2
  band(q,berry,0,1.804,.96,.574,.154);C(q,berry,0,2.814,.951,.488,.401,.567)
  band(q,berry,0,2.645,.951,.583,.081);A(q,white,0,3.092,.951,.162)}
 for(let j of [-1,1]){sparkle(j*2.781,2.4+j*.559,0,.239);sparkle(j*2.257,3.84+.431*j,0,.168,white)}
 goldenKey(q,.217,.482,2.42,1.052,-1.4)
}
