'use strict'
function workshopItems(){
 item('strip','残りのリボン|Remaining ribbon',p=>{
  C(p,berry,0,0,0,.302,.316)
  for(const j of [-1,1])C(p,cream,0,.173*j,0,.332,.05)
  C(p,wal,0,.201,0,.095,.017);band(p,g,0,.088,0,.31,.013)
 })
 item('paperRoll','荷札の用紙|Label roll',p=>{
  const a=G(p);a.rotation.z=-.26
  C(a,linen,0,0,0,.361,.674)
  for(const j of [-1,1]){
   C(a,wal,0,.339*j,0,.139,.018)
   band(a,sand,0,.351*j,0,.153,.027)
   band(a,iv,0,.34*j,0,.312,.009)
  }
  B(a,linen,.236,0,.351,.488,.677,.022)
  for(let j=-1;j<=1;j++)B(a,sea,.389,.148*j,.367,.092,.046,.012)
 })
 item('grip','手回しハンドル|Hand crank',p=>{
  D(p,steel,-.299,-.24,-.141,.086,.28)
  B(p,brass,-.026,-.023,.01,.787,.125,.112,.053).rotation.z=.682
  D(p,g,.268,.209,.046,.113,.171)
  D(p,clay,.268,.21,.286,.098,.335)
  D(p,wal,.268,.21,.467,.109,.037)
 })
 item('bow','蝶結びのリボン|Ribbon bow',p=>postBow(p))
 item('gift','おしゃれなくま|Dressed teddy',p=>{
  items.teddy.build(p)
  let b=G(p,0,-.013,.259);b.scale.setScalar(.294);postBow(b)
 })
 item('packed','リボンを掛けた小包|Wrapped present',p=>{
  items.emptyBox.build(p)
  B(p,0xeab377,0,.254,0,.873,.073,.68)
  for(let j of [-1,1]){
   B(p,berry,0,.02,j*.349,.137,.525,.024)
   B(p,berry,j*.443,.02,0,.024,.524,.141)
  }
  B(p,berry,0,.303,0,.901,.024,.144)
  B(p,berry,0,.303,0,.144,.024,.725)
  const bow=G(p,0,.34,0);bow.scale.setScalar(.421);postBow(bow)
 })
}
function postBow(p){
 for(let j of [-1,1]){
  const wing=G(p);wing.rotation.z=.36*j
  const loop=ring(wing,0xc53243,.249*j,0,0,.196,.056)
  loop.scale.set(1.05,.68,1.24)
  const tail=G(p);tail.rotation.z=j*.565
  solid(tail,berry,[[-.091,-.024],[.091,-.024],[.091,-.422],[0,-.365],[-.091,-.422]],0,0,-.04,.039)
 }
 A(p,0xdd4147,0,0,.024,.125,.101,.087)
}
function mailWorkshop(){
 const cherry=0xba3943,teal=0x276763,moss=0x678c62,light=0xf6e2bb,navy=0x324f69
 const place=(id,parent,x,y,z,size,when)=>{
  const q=G(parent,x,y,z);q.scale.setScalar(size);items[id].build(q)
  fitToBase(q);show(q,when);return q
 }
 // Ribbon maker with two brass pegs, crank and a strip guide.
 const [wind]=cabinet(1,'loom','リボン結び機|Bow maker',-3.62,-1.548,pi/2,3.06,teal,'stripeLock')
 Object.assign(S.loom,{size:5.453,y:2.073,tilt:.535,offset:.432})
 const arch=G(wind,0,2.279,-.445)
 B(arch,wal,0,.723,0,2.984,2.147,.183,.071)
 D(arch,wal,0,1.178,0,1.067,.179)
 D(arch,brass,0,1.178,.098,1.019,.036)
 D(arch,teal,0,1.178,.132,.966,.045)
 B(arch,teal,0,.722,.117,2.792,1.956,.082)
 for(let j of [-1,1]){
  B(arch,brass,j*1.262,.727,.168,.041,1.703,.047)
  for(let i=0;i<3;i++)bloom(arch,j*(.639+.165*i),1.261+.153*i,.18,.131,i%2?pink:cream,5)
 }
 const sample=G(arch,0,1.653,.238);sample.scale.setScalar(.962);postBow(sample)
 B(wind,oak,0,2.024,.015,2.811,.241,1.161,.081)
 B(wind,brass,0,2.154,.02,2.662,.042,1.119)
 const spool=part(wind,'ribbonPost',-.958,2.179,.161)
 C(spool,wal,0,.043,0,.335,.083)
 C(spool,g,0,.476,0,.059,.887)
 A(spool,brass,0,.931,0,.083)
 hitbox(spool,0,.418,0,.621,.884,.547)
 part(spool,'stripRest',0,.084,0)
 const reel=show(G(spool,0,.448,0),()=>f.reelOn&&!f.cutBow)
 C(reel,cherry,0,0,0,.298,.601)
 for(let j of [-1,1]){
  C(reel,cream,0,j*.32,0,.325,.053)
  band(reel,g,0,.247*j,0,.297,.013)
 }
 const teeth=part(wind,'ribbonGuide',0,2.474,.201)
 for(let s of [-1,1]){
  C(teeth,brass,.314*s,.012,0,.064,.639)
  C(teeth,wal,.314*s,-.215,0,.109,.108)
  A(teeth,iv,.314*s,.309,0,.082)
 }
 hitbox(teeth,0,.192,0,1.004,.616,.412)
 show(B(teeth,cherry,-.435,.241,.103,1.076,.163,.053),()=>f.strung&&!f.cutBow)
 const tied=show(G(teeth,0,.436,.105),()=>f.knotted&&!f.cutBow)
 postBow(tied)
 part(teeth,'bowPlace',0,.251,.105)
 const drive=part(wind,'drive',.931,2.642,.224)
 B(drive,navy,0,-.042,-.156,.671,.863,.551,.085)
 D(drive,brass,0,0,.146,.293,.096)
 D(drive,teal,0,0,.205,.239,.064)
 D(drive,coal,0,0,.246,.106,.044)
 const crank=show(G(drive,0,0,.371),()=>f.gripOn)
 const arm=G(crank,.255,.204,0);arm.scale.setScalar(.85);items.grip.build(arm)
 react(()=>crank.rotation.z=f.knotted?-.92:temp.turning||0)
 hitbox(drive,0,0,.28,.675,.713)
 // Cupboard and hinged work basket.
 const rack=spot(1,'basket','道具かご|Tool basket',-3.65,2.773,pi/2,1.557,4.283,.921)
 shade(rack,0,.01,0,3.574,2.085)
 for(let j of [-1,1])for(let k of [-1,1])foot(rack,j*.946,k*.445,wal)
 for(const y of [.326,1.285])B(rack,oak,0,y,0,2.396,.14,1.307,.046)
 B(rack,sand,0,.834,-.551,2.269,.939,.101)
 for(let j of [-1,1])B(rack,wal,j*1.096,.822,0,.173,.909,1.201)
 for(let i=0;i<3;i++){
  const q=G(rack,-.664+.66*i,.429,0)
  for(let k=0;k<4;k++)B(q,k%2?linen:light,0,k*.16+.063,0,.581,.15,.981,.072)
  B(q,teal,0,.312,.496,.103,.602,.023)
 }
 const bin=G(rack,0,1.355,0)
 trayBox(bin,2.125,.636,1.11,0xa6cbb7)
 for(let side of [-1,1]){
  for(let j=0;j<7;j++){
   B(bin,j%2?sand:oak,0,.053+j*.09,side*.558,2.128,.085,.051)
   B(bin,j%2?oak:sand,side*1.063,.053+j*.091,0,.06,.085,1.128)
  }
  for(let j=-4;j<=4;j++)B(bin,j%2?oak:sand,j*.233,.327,.592*side,.05,.646,.028)
 }
 const lid=part(bin,'basketLid',0,.661,-.559)
 B(lid,oak,0,.038,.544,2.235,.114,1.211,.052)
 for(let j=-5;j<=5;j++)B(lid,sand,.186*j,.109,.549,.153,.036,1.107,.017)
 line(lid,wal,[[-.293,.129,.55],[-.243,.357,.55],[.243,.357,.55],[.293,.129,.55]],.049)
 togglePart(lid,'rotation','x',0,-1.466)
 part(bin,'toolRest',0,.134,-.085)

 // Weight platform with a mechanical tag printer on the same base.
 const [scale]=cabinet(1,'scale','荷札付きのはかり|Label scale',-.804,-3.653,0,3.047,navy,'lightLock')
 Object.assign(S.scale,{size:5.352,y:2.064,tilt:.576,offset:.416})
 const pan=part(scale,'pan',-.583,2.45,.143)
 B(scale,moss,-.583,2.059,.148,1.446,.305,.991,.064)
 B(scale,g,-.583,2.21,.148,1.377,.043,.964)
 C(pan,steel,0,-.136,0,.194,.242)
 C(pan,brass,0,.019,0,.626,.098,.534)
 band(pan,g,0,.085,0,.616,.028)
 hitbox(pan,0,.127,0,1.311,.329,1.02)
 react(()=>pan.position.y=f.weighed?2.383:2.45)
 place('packed',pan,0,.105,0,1.067,()=>f.weighed&&!f.tagOn)
 const clock=G(scale,-.581,3.687,-.391)
 B(clock,teal,0,-.826,-.03,.314,1.709,.19)
 for(let [z,c,r] of [[0,wal,.765],[.073,brass,.728],[.14,linen,.657]])D(clock,c,0,0,z,r,.117)
 for(let j=-5;j<=5;j++){
  const pt=G(clock,0,0,.217);pt.rotation.z=j*.374
  B(pt,teal,0,.526,0,.031,j%2?.064:.116,.026)
 }
 const needle=G(clock,0,0,.245)
 B(needle,cherry,0,.171,0,.052,.528,.027)
 D(needle,brass,0,0,.03,.078)
 react(()=>needle.rotation.z=f.weighed?-1.124:1.866)
 const press=G(scale,.835,1.901,.023)
 B(press,teal,0,.785,0,1.057,1.503,.914,.149)
 B(press,brass,0,1.293,.016,1.079,.084,.898)
 B(press,wal,0,.081,.02,1.128,.135,1.024)
 const spindle=part(press,'paperRod',0,1.778,0)
 for(let j of [-1,1])B(spindle,brass,j*.421,-.12,0,.099,.612,.144,.048)
 C(spindle,steel,0,0,0,.063,1.06).rotation.z=pi/2
 const roll=show(G(spindle),()=>f.rollIn)
 C(roll,linen,0,0,0,.305,.721).rotation.z=pi/2
 B(roll,cream,0,-.19,.296,.719,.427,.022)
 hitbox(spindle,0,0,.085,.956,.587,.498)
 const button=part(press,'printButton',0,1.03,.463)
 D(button,g,0,0,0,.221,.079);D(button,cherry,0,0,.09,.173,.118)
 hitbox(button,0,0,.14,.541,.475)
 B(press,ink,0,.629,.451,.774,.129,.074)
 B(press,brass,0,.486,.694,.845,.067,.557)
 part(press,'slipShelf',0,.52,.702)
 // A padded packing table with a separate lid. Tying the parcel enables weighing.
 const work=spot(1,'work','荷造り台|Packing table',1.651,2.438,.658,1.219,4.176,.8)
 rug(1,1.651,2.438,1.691,1.551,teal)
 stand(work,1.439,1.41,wal)
 C(work,oak,0,1.431,0,1.477,.149)
 band(work,g,0,1.439,0,1.481,.018)
 const mat=part(work,'mat',-.413,1.542,0)
 B(mat,moss,0,0,0,1.475,.055,1.309,.024)
 for(let s of [-1,1])for(let j=0;j<11;j++)B(mat,cream,j*.125-.626,.034,.523*s,.053,.016,.025)
 hitbox(mat,0,.096,0,1.361,.13,1.133)
 const bottom=show(G(mat,0,.347,0),()=>f.boxOn&&!f.wrapped)
 bottom.scale.setScalar(1.31);items.emptyBox.build(bottom)
 place('gift',mat,0,.113,-.009,.535,()=>f.giftIn&&!f.wrapped)
 const cap=part(work,'lidOn',.751,1.58,0)
 B(cap,0xebae70,0,0,0,.961,.119,1.139)

 react(()=>{cap.position.set(f.covered?-.413:.748,f.covered?2.22:1.58,0);cap.rotation.y=f.covered?pi/2:0;cap.visible=!f.wrapped})
 part(mat,'wrappedShelf',0,.032,0)
 door(1,'attic',2.795,false,teal)
}
