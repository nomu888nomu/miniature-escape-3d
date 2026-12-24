'use strict'
function clockLodge(){
 const forest=0x225548,pine=0x397455,scarlet=0x9e342f,bordeaux=0x782630,creamery=0xffedc1,
  velvet=0xb73739,honey=0xc37d37,bark=0x773a20,almond=0xe1b676,lake=0x25416a
 const cabinetTop=(id,name,x,z,a,w,col,lock,y,size,tilt)=>{
  const [base,drawer]=cabinet(0,id,name,x,z,a,w,col,lock)
  Object.assign(S[id],{y,size,tilt,offset:.462})
  B(base,wal,0,1.892,0,w+.148,.067,1.433)
  B(base,brass,0,1.929,0,w+.137,.024,1.415)
  B(base,oak,0,1.975,0,w+.211,.087,1.468,.043)
  for(const s of [-1,1]){
   const a=G(drawer,s*(w*.5-.997),.288,.735)
   if(w>2.93)bloom(a,0,0,0,.118,creamery,6)
  }
  return base
 }
 const sprig=(p,x,y,z,angle,scale)=>{
  const a=G(p,x,y,z);a.scale.setScalar(scale);a.rotation.z=angle
  for(let i=-1;i<=1;i++){
   const q=G(a);q.rotation.z=i*.782
   A(q,i?forest:pine,0,.199,0,.102,.213,.046)
   A(q,0x80a35e,0,.227,.041,.012,.123,.013)
  }
  for(let k of [-1,1])A(a,k===1?rose:scarlet,.058*k,.008*k,.063,.086)
 }
 {
  const a=cabinetTop('cuckoo','鳩時計|Cuckoo clock',-3.632,-1.039,pi/2,2.857,bark,'colorLock',2.729,6.78,.495)
  // An Alpine chalet with a separate, open recess for the moving pendulum.
  B(a,wal,0,2.727,-.429,2.267,1.395,.326)
  B(a,forest,0,2.736,-.257,1.956,1.343,.032)
  B(a,bark,0,2.089,-.045,2.444,.137,1.182)
  for(const s of [-1,1]){
   B(a,wood,s*1.003,2.743,-.031,.213,1.222,.884)
   for(let j of [2.222,3.261])B(a,oak,s*1.006,j,-.037,.297,.114,.976)
   B(a,brass,s*1.003,2.733,.42,.038,.838,.031)
   for(let j=0;j<4;j++)B(a,wal,s*.872,3.472+.268*j,-.068,.693,.265,.906)
  }
  B(a,bark,0,3.967,-.12,2.31,1.265,.723)
  B(a,wood,0,4.369,-.083,2.206,.599,.781)
  B(a,oak,0,3.306,-.025,2.427,.129,.969)
  B(a,brass,0,3.382,-.021,2.377,.029,.966)
  solid(a,oak,[[-1.082,0],[0,.858],[1.082,0]],0,4.603,-.516,.827)
  for(const s of [-1,1]){
   const roof=G(a,.645*s,5.081,-.064)
   roof.rotation.z=-s*.591
   B(roof,wal,0,0,0,1.7,.163,1.151)
   B(roof,brass,0,-.041,.581,1.669,.041,.036)
   for(let j=-3;j<=3;j++){
    const tile=G(roof,0,.088,j*.164)
    B(tile,j%2?scarlet:bordeaux,0,0,0,1.775,.127,.163,.047)
   }
   for(let j=-2;j<=2;j++)A(roof,iv,j*.261,-.068,.594,.041,.041,.043)
   sprig(a,s*.921,4.393,.517,s*.195,.853)
  }
  B(a,forest,0,4.666,.501,1.194,.065,.456)
  for(let y of [4.766,4.934])D(a,wal,0,y,.329,.211,.054)
  B(a,wal,0,4.851,.342,.415,.175,.032)
  B(a,ink,0,4.849,.36,.352,.317,.019)
  D(a,ink,0,4.946,.371,.178,.013)
  const bird=show(G(a,-.206,4.795,.523),()=>f.ticking)
  A(bird,0x2a7085,0,.072,0,.142,.138,.173)
  A(bird,iv,0,.062,.077,.109,.115,.129)
  A(bird,0x31627a,0,.226,.054,.138)
  for(let j of [-1,1]){
   A(bird,ink,j*.055,.256,.174,.024)
   A(bird,sky,j*.11,.082,.008,.05,.118,.082).rotation.x=.385
   C(bird,brass,j*.064,-.026,.041,.019,.132)
  }
  C(bird,brass,0,.218,.221,.013,.119,.052).rotation.x=pi/2
  const shelf=G(a,.361,4.645,.719)
  B(shelf,bark,0,.003,0,.827,.091,.654,.031)
  B(shelf,brass,0,.044,0,.791,.025,.619)
  part(shelf,'birdShelf',0,.056,0)
  const dial=G(a,0,3.961,.389)
  D(dial,wal,0,0,0,.636,.146)
  D(dial,creamery,0,0,.079,.553,.037)
  ring(dial,g,0,0,.091,.557,.044)
  ring(dial,almond,0,0,.102,.418,.008)
  for(let j=0;j<12;j++){
   const mark=G(dial);mark.rotation.z=-j*pi/6
   B(mark,wal,0,.463,.107,j%3?.038:.062,.078,.019)
  }
  for(let j=0;j<2;j++){
   const hand=G(dial,0,0,.128+j*.028)
   B(hand,forest,0,j?.171:.123,0,j?.044:.066,j?.398:.304,.023)
   A(hand,forest,0,j?.36:.282,0,.041,.058,.024)
   react(()=>hand.rotation.z=j?(-1.1+(temp.angle||0)):1.125)
  }
  A(dial,brass,0,0,.181,.069)
  B(a,oak,0,3.187,.338,.212,.174,.248,.049)
  const rod=part(a,'pivot',0,3.217,.481)
  D(rod,g,0,0,0,.083)
  D(rod,brass,0,-.039,.031,.023,.103)
  hitbox(rod,0,-.178,.092,.571,.548)
  const hanger=show(G(rod,0,-.039,0),()=>f.pendulumIn)
  const pendulum=G(hanger,0,-.484,.044)
  pendulum.scale.setScalar(1.028)
  items.pendulum.build(pendulum)
  react(()=>hanger.rotation.z=temp.angle||0)
  const hook=part(a,'weightHook',-.667,2.925,.127)
  for(let i=0;i<5;i++)ring(hook,brass,0,.285-i*.06,0,.036,.012).rotation.y=i%2?.621:0
  line(hook,brass,[[0,.059,0],[0,-.04,0],[.048,-.091,0],[.1,-.03,0]],.018)
  hitbox(hook,0,-.011,.083,.399,.492)
  const weight=show(G(hook,.046,-.336,.008),()=>f.weightIn)
  weight.scale.setScalar(.641)
  items.weight.build(weight)
  // Socket anchors are coplanar with the faceplates. Inward is local -Z.
  B(a,oak,.958,3.793,.434,.56,.549,.119)

  part(a,'cuckooSpring',.958,3.793,.4935)

  const start=part(a,'startClock',-.88,3.787,.51)
  B(start,brass,0,0,0,.265,.521,.107,.047)
  B(start,ink,0,0,.057,.102,.415,.039,.021)
  const button=G(start,0,.123,.14)
  D(button,steel,0,0,0,.033,.204)
  A(button,rose,0,0,.127,.121)
  react(()=>button.position.y=f.ticking?-.115:.124)
  hitbox(start,0,0,.244,.416,.577)
 }

 {
  const a=cabinetTop('window','雪の森の窓|Winter window',-.714,-3.638,0,3.443,forest,'gridLock',2.568,6.685,.492)
  const pane=clue('window',part(a,'candles',0,3.642,-.019),3.492)
  B(pane,wal,0,.168,-.548,3.374,2.995,.126)
  B(pane,lake,0,.168,-.464,3.226,2.881,.071)
  B(pane,0x7392b5,0,-.768,-.375,3.215,.899,.102)
  rim(pane,0,.169,-.278,3.367,2.998,.121,.359,oak)
  rim(pane,0,.169,-.089,3.314,2.949,.054,.042,creamery)
  for(let j=0;j<23;j++){
   const x=-1.477+j*.133,y=.447+(j*7%19)*.051
   polygon(pane,j%3?iv:linen,x,y,-.406,j%4?.032:.053,4,.293)
  }
  for(const [x,y,r] of [[-1.186,-.868,1.27],[-.53,-.999,.979],[.591,-.94,1.208],[1.255,-.831,1.41]]){
   const q=G(pane,x,y,-.302)
   for(let j=0;j<3;j++){
    const b=(.27-.047*j)*r
    solid(q,j===2?forest:0x386466,[[0,.614*r],[-b,0],[b,0]],0,j*r*.245,.029*j,.024)
    solid(q,0xbaddf5,[[0,.621*r],[b*.721,.173*r],[.15*b,.254*r],[-.43*b,.195*r],[-.22*b,.267*r],[-.714*b,.243*r]],0,j*r*.245,.032+.031*j,.021)
   }
  }
  for(let s of [-1,1])B(pane,sand,s*.827,.179,-.076,.043,2.808,.078)
  B(pane,sand,0,.878,-.079,3.29,.048,.077)
  B(pane,wal,0,-1.145,.059,3.515,.176,.922,.062)
  B(pane,oak,0,-1.067,.042,3.522,.053,.953)
  for(const [j,h] of [3,1,4,2,4,1].entries()){
   const stick=G(pane,(j-2.5)*.507,-1.041,.236)
   C(stick,brass,0,.044,0,.204,.088,.17)
   C(stick,wal,0,.118,0,.126,.089)
   C(stick,g,0,.198,0,.18,.088,.137)
   band(stick,g,0,.244,0,.177,.017)
   const height=.192+h*.228
   C(stick,0xffebc4,0,.248+height*.5,0,.126,height)
   C(stick,0xffd492,0,.241+height,0,.104,.017)
   C(stick,wal,0,.27+height,0,.014,.087)
   if('101101'[j]==='1'){
    const flame=G(stick,0,.405+height,0)
    A(flame,0xff742a,0,0,0,.082,.144,.071)
    C(flame,0xff742a,0,.104,0,.004,.214,.078)
    A(flame,0xffee43,0,-.037,.034,.057,.09,.06)
   }
  }
  for(const side of [-1,1]){
   B(a,oak,1.48*side,2.232,-.377,.161,.483,.32)
   const arm=G(pane,side*1.411,1.477,.037)
   sprig(arm,0,0,0,side*1.851,.832)
  }
  part(a,'sill',-.747,2.018,.396)
 }
 {
  const a=cabinetTop('carillon','からくり人形の舞台|Doll theatre',-3.628,3.296,pi/2,2.433,scarlet,'moonLock',2.386,6.01,.501)
  // A miniature toy proscenium, with a separate recessed hatch.
  B(a,bordeaux,0,2.078,-.031,2.338,.118,1.166)
  B(a,wal,0,2.411,-.483,2.27,.557,.193)
  for(const side of [-1,1]){
   B(a,scarlet,side*.824,2.427,.003,.668,.611,1.063)
   B(a,brass,side*.803,2.427,.535,.552,.49,.034)
   B(a,bordeaux,side*.803,2.427,.557,.508,.451,.024)
  }
  part(a,'handleHole',.803,2.427,.569)
  const knob=part(a,'knob',-.803,2.427,.572)
  D(knob,g,0,0,.087,.159,.109);D(knob,pine,0,0,.146,.124,.063)
  A(knob,0x53aa82,0,0,.194,.111,.114,.057)
  react(()=>knob.position.z=f.parade?.495:.572)
  hitbox(knob,0,0,.201,.403,.392)
  B(a,velvet,0,2.165,.035,.997,.053,.938)
  part(a,'gearShelf',0,2.192,.129)
  const lid=part(a,'stageHatch',0,2.173,.56)
  B(lid,bark,0,.26,0,1.02,.552,.094)
  rim(lid,0,.258,.046,.918,.456,.026,.039,brass)
  D(lid,g,0,.314,.078,.091,.098)
  togglePart(lid,'rotation','x',0,1.435,'parade')
  const stage=clue('carillon',part(a,'dolls',0,3.545,.121),2.67)
  B(stage,oak,0,-.798,-.12,2.506,.138,1.297)
  B(stage,creamery,0,-.73,-.121,2.361,.058,1.194)
  B(stage,forest,0,.132,-.596,2.354,1.716,.1)
  B(stage,0x20504e,0,.113,-.524,2.217,1.547,.053)
  for(let j=-7;j<=7;j++)B(stage,j%2?0x347776:0x205a5e,.139*j,.11,-.453,.085,1.621,.063,.03)
  for(let side of [-1,1]){
   C(stage,almond,side*1.134,.144,.127,.086,1.708)
   for(let j of [-1,1])C(stage,g,side*1.134,.123+j*.717,.127,.113,.104)
  }
  for(let [j,index] of [1,3,0,2].entries()){
   const c=palette[index],q=G(stage,(j-1.5)*.523,-.696,.064)
   C(q,g,0,.042,0,.229,.08)
   const toy=G(q,0,.078,0)
   react(()=>toy.rotation.y=f.parade?(j%2?.389:-.389):0)
   for(let s of [-1,1]){
    C(toy,linen,s*.081,.121,0,.037,.206)
    A(toy,wal,s*.081,.038,.031,.064,.047,.083)
    A(toy,c,s*.145,.503,.009,.066,.172,.085).rotation.z=s*.176
    A(toy,0xffcca4,s*.178,.343,.025,.052,.053,.055)
   }
   C(toy,c,0,.306,0,.106,.27,.213)
   C(toy,creamery,0,.19,0,.208,.043,.221)
   A(toy,c,0,.508,0,.148,.181,.134)
   C(toy,brass,0,.438,0,.138,.041)
   C(toy,iv,0,.626,0,.137,.06)
   A(toy,0xffd1a0,0,.786,0,.174,.17,.17)
   for(let k of [-1,1]){
    A(toy,wal,k*.059,.798,.16,.018,.023,.014)
    A(toy,0xf49376,k*.097,.746,.138,.029,.018,.015)
    A(toy,j%2?wal:honey,k*.145,.8,-.03,.051,.132,.105)
   }
   C(toy,c,0,.99,0,.102,.216,.172)
   C(toy,iv,0,.897,0,.212,.043)
   A(toy,g,0,1.13,0,.068)
  }
  B(stage,wal,0,.918,-.063,2.621,.106,1.169)
  for(let j=-4;j<=4;j++){
   const p=G(stage,.28*j,.936,-.046)
   B(p,j%2?iv:velvet,0,.143,0,.282,.101,1.205).rotation.x=.289
   A(p,j%2?iv:velvet,0,-.044,.566,.14,.106,.038)
  }
  B(stage,brass,0,.874,.591,2.638,.047,.045)
 }

 {
  const x=.251,z=3.276
  rug(0,x,z,1.724,1.351,bordeaux)
  const a=spot(0,'stool','ベンチ|Padded bench',x,z,.478,.924,3.91,.786)
  shade(a,0,.052,0,3.45,1.973)
  for(let side of [-1,1])for(let rear of [-1,1])foot(a,side*1.119,rear*.44,wal)
  const box=G(a,-.492,.294,0)
  trayBox(box,1.596,.588,1.041,pine)
  B(box,wal,0,.336,.53,1.613,.612,.082)
  B(box,scarlet,0,.339,.574,1.464,.472,.055)
  rim(box,0,.335,.607,1.347,.374,.032,.027,almond)
  for(let j=-2;j<=2;j++)bloom(box,j*.244,.326,.617,.091,j%2?g:iv)
  const lid=part(box,'seatTop',0,.624,-.513)
  B(lid,wal,0,.047,.512,1.657,.101,1.126,.038)
  B(lid,velvet,0,.237,.519,1.707,.36,1.212,.174)
  B(lid,scarlet,0,.191,.519,1.731,.033,1.235,.016)
  for(let j=-1;j<=1;j++)for(let k of [-1,1])C(lid,bordeaux,j*.435,.414,.537+k*.198,.048,.041)
  togglePart(lid,'rotation','x',0,-1.497)
  part(box,'insideBench',0,.134,-.041)
  B(a,wal,.837,.665,0,1.001,.751,1.102,.055)
  B(a,oak,.837,1.085,0,1.012,.128,1.173,.055)
  B(a,brass,.837,1.151,0,.925,.036,1.092)
  B(a,forest,.837,1.176,0,.886,.035,1.044)
  rim(a,.837,.653,.564,.801,.502,.032,.047,almond)
  sprig(a,.837,.636,.59,.137,.493)
  part(a,'stoolSide',.837,1.194,0)
 }
 door(0,'pass',2.939,false,forest)
}
