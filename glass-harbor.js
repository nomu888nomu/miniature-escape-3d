'use strict'
function glassHarbor(){
 const tide=0x247286,indigo=0x234764,foam=0xfff0cc,carmine=0xb93642,coral=0xef785a
 const sand=0xd49c61,cedar=0x97532f,haze=0x9fd9d6,porcelain=0x78c9bd
 // Brass scallops cut into the cabinet rails.
 function scallop(p,x,y,z,r,c){
  let s=G(p,x,y,z);s.scale.setScalar(r)
  for(let k=-3;k<=3;k++){
   const fan=G(s);fan.rotation.z=k*.341
   A(fan,c,0,.641,0,.165,.597,.118)
  }
  A(s,c,0,0,0,.51,.139,.151)
 }
 // Only the moving tray belongs to the drawer close-up. The fixed rail above
 // is a separate input target and remains fixed while the tray is open.
 function cabinetBase(p,id,w,c,lock){
  const x=w/2
  shade(p,0,.044,.172,w*1.38,2.507)
  B(p,indigo,0,.187,0,w-.139,.276,1.119,.045)
  B(p,cedar,0,.339,0,w+.046,.148,1.324,.038)
  B(p,brass,0,.405,0,w+.063,.024,1.331)
  B(p,wal,0,1.014,-.603,w-.136,1.203,.116)
  for(let j of [-1,1]){
   const leg=G(p,j*(x-.084),1.029,0)
   B(leg,c,0,0,0,.167,1.208,1.296)
   B(leg,foam,0,0,.648,.051,1.106,.027)
   B(leg,brass,0,.502,.661,.131,.064,.044)
   const side=G(leg,j*.086,0,0);side.rotation.y=j*pi/2
   rim(side,0,0,0,1.141,1.056,.038,.045,sand)
   for(let k of [-1,0,1])B(side,indigo,k*.244,0,0,.025,.965,.023)
  }
  B(p,cedar,0,1.095,0,w,.108,1.315)
  const fascia=part(p,id+'Board',0,1.374,.658)
  B(fascia,c,0,0,-.057,w-.337,.457,.114)
  for(let j of [-1,1]){
   scallop(fascia,j*(x-.322),-.076,.02,.118,brass)
   B(fascia,foam,j*(x/2-.113),0,.011,x-.797,.024,.019)
  }
  B(p,sand,0,1.703,0,w+.106,.185,1.382,.048)
  B(p,brass,0,1.629,0,w+.117,.028,1.398)
  const area=part(p,id+'Drawer',0,.753,.955)
  closeView(id,area.name,area,w+.355,.672)
  const tray=part(area,id+'Tray',0,-.326,-.955)
  trayBox(tray,w-.408,.402,1.093,0x31858b)
  B(tray,c,0,.299,.607,w-.375,.594,.13,.033)
  rim(tray,0,.296,.681,w-.518,.474,.029,.034,sand)
  for(let j of [-1,1]){
   D(tray,brass,j*.26,.307,.71,.09,.083)
   D(tray,cedar,j*.26,.307,.764,.048,.162)
  }
  C(tray,brass,0,.305,.845,.059,.651).rotation.z=pi/2
  C(tray,c,0,.305,.845,.062,.36).rotation.z=pi/2
  hitbox(tray,0,.311,.697,w-.364,.595)
  togglePart(tray,'position','z',-.955,.321,lock)
  S[id].offset=.394
 }
 // A cast brass tap with a glazed shell-shaped splashback.
 {
  const q=spot(1,'well','貝殻の水場|Shell fountain',-3.604,3.117,pi/2,2.192,5.509,.429)
  cabinetBase(q,'well',2.35,0x2e7f85,'tideLock')
  const p=part(q,'basin',0,3.049,0)
  closeView('well','basin',p,3.109,.245)
  const back=G(p,0,-1.244,-.636)
  function arch(r,h,z,d,c){
   const curve=[[-r,0],[r,0]]
   for(let i=0;i<=36;i++)curve.push([Math.cos(i*pi/36)*r,h+Math.sin(i*pi/36)*r])
   solid(back,c,curve,0,0,z,d,.012)
  }
  arch(1.098,1.49,0,.145,indigo)
  arch(1.022,1.49,.147,.061,brass)
  arch(.979,1.49,.21,.064,foam)
  for(let k=-4;k<=4;k++){
   const petal=G(back,0,1.397,.287);petal.rotation.z=k*.323
   A(petal,k%2?porcelain:haze,0,.526,0,.143,.479,.036)
   A(petal,white,0,.906,.024,.028,.037,.013)
  }
  for(let k=-3;k<=3;k++)for(let j=0;j<3;j++){
   const tile=G(back,k*.271,.611+j*.276,.299)
   B(tile,(k+j)%2?haze:porcelain,0,0,0,.263,.263,.053)
   A(tile,foam,0,0,.018,.072,.032,.016).rotation.z=.447
  }
  B(p,indigo,0,-1.176,.074,2.115,.151,1.085,.078)
  B(p,haze,0,-1.084,.074,1.994,.089,.994)
  for(const k of [-1,1]){
   B(p,tide,k*.993,-.997,.087,.104,.334,1.089)
   B(p,foam,k*.993,-.826,.087,.133,.084,1.096,.028)
  }
  B(p,tide,0,-.998,.593,1.907,.334,.097)
  B(p,foam,0,-.826,.593,1.963,.083,.128)
  scallop(p,0,-1.092,.652,.162,brass)
  const stand=part(p,'waterPlace',-.197,-.983,.089)
  for(let i=-2;i<=2;i++)B(stand,oak,i*.236,-.032,0,.219,.064,.816)
  hitbox(stand,0,.069,0,1.297,.197,.805)
  const spout=part(p,'spout',-.197,.437,.089)
  D(spout,indigo,0,.222,-.369,.221,.176)
  D(spout,brass,0,.222,-.263,.166,.073)
  line(spout,0xe7a344,[[0,.222,-.25],[0,.222,-.135],[0,.19,-.041],[0,.084,0]],.079)
  C(spout,brass,0,.071,0,.102,.138)
  C(spout,ink,0,.001,0,.068,.01)
  for(let y of [.022,.118])band(spout,cedar,0,y,0,.105,.012)
  const wheel=part(p,'tap',.507,.525,.008)
  D(wheel,indigo,0,0,-.317,.166,.108)
  D(wheel,brass,0,0,-.163,.066,.205)
  D(wheel,steel,0,0,-.01,.041,.144)
  hitbox(wheel,0,0,.008,.588,.588,.158)
  react(()=>wheel.rotation.z=f.wheelOn?-Number(temp.run||0)*pi/2:0)
 }

 // An ivory and red lighthouse on a miniature rocky breakwater. Its plinth
 // houses the pull-out compartment; the lens chamber is open at the front.
 {
  const q=spot(1,'beacon','岬の灯台|Headland lighthouse',-3.631,-1.007,pi/2,2.571,6.903,.416)
  const t=part(q,'tower',0,2.417,.313)
  closeView('beacon','tower',t,5.817,.375)
  const p=G(t,0,-2.536,-.267)
  shade(p,0,.038,.133,3.887,2.36)
  B(p,cedar,0,.142,0,2.803,.263,1.469,.068)
  B(p,brass,0,.261,0,2.842,.044,1.485)
  B(p,indigo,0,.584,-.627,2.693,.657,.09)
  for(const j of [-1,1]){
   B(p,tide,j*.98,.596,.018,.708,.655,1.268)
   const grille=G(p,j*.982,.571,.657)
   for(let k=-2;k<=2;k++)B(grille,indigo,k*.084,0,0,.039,.307,.042)
   for(const y of [-.184,.184])B(grille,g,0,y,.013,.514,.029,.043)
  }
  B(p,indigo,0,.958,.02,2.803,.129,1.394,.063)
  B(p,brass,0,.926,.02,2.82,.037,1.412)
  B(p,indigo,0,.799,.618,1.237,.189,.128);B(p,g,0,.796,.69,.984,.025,.033);const drawer=part(p,'beaconHatch',0,.299,0)
  trayBox(drawer,1.194,.239,1.144,0x883447)
  B(drawer,indigo,0,.189,.623,1.221,.377,.126,.042)
  rim(drawer,0,.194,.694,1.114,.299,.028,.034,foam)
  D(drawer,g,0,.193,.71,.131,.038)
  D(drawer,cedar,0,.193,.778,.068,.104)
  A(drawer,brass,0,.193,.866,.127,.117,.081)
  hitbox(drawer,0,.195,.708,1.201,.385,.043)
  togglePart(drawer,'position','z',0,1.211,'lit')
  B(drawer,0x923a48,0,.19,-.061,.987,.117,.78,.045);part(drawer,'beaconRest',0,.249,-.13)
  // Cut timber step, wave edging and basalt rocks.
  B(p,tide,0,1.087,.02,2.549,.141,1.317,.068)
  for(let i=0;i<18;i++){
   const x=1.198-i*.141
   A(p,i%3?sky:haze,x,1.095,.614,.107,.097,.078)
  }
  for(const j of [-1,1])for(let k=0;k<5;k++){
   const x=j*(.736+.199*Math.sin(1.686*k)+k*.104)
   A(p,[0x486572,0x809795,0x607b82][k%3],x,1.184,-.571+k*.239,.172,.125+.092*(k%3),.162)
  }
  const house=G(p,0,0,.085)
  C(house,indigo,0,1.311,0,.666,.31,.712)
  for(let i=0;i<5;i++){
   const r=.632-.043*i
   C(house,i%2===0?foam:carmine,0,1.647+i*.373,0,r-.043,.377,r)
  }
  for(const y of [1.355,1.436])band(house,brass,0,y,0,.665,.022)
  for(const i of [0,3,4]){
   const y=1.651+i*.373,r=.614-i*.043
   const hatch=G(house,0,y,r)
   D(hatch,indigo,0,0,.019,.129,.063)
   ring(hatch,brass,0,0,.041,.122,.022)
   show(DPane(hatch),()=>f.lit)
  }
  function DPane(hatch){
   const lit=G(hatch)
   D(lit,lemon,0,0,.052,.097,.023)
   return lit
  }
  const star=part(p,'starBase',0,2.238,.697)
  D(star,indigo,0,0,-.087,.394,.15)
  ring(star,brass,0,0,-.014,.371,.024)
  polygon(star,0x172430,0,0,-.038,.32,5)
  hitbox(star,0,0,.022,.841,.788,.121)
  for(const j of [-1,1]){
   const pillar=G(p,j*.974,1.45,.319)
   B(pillar,indigo,0,0,0,.53,.573,.567,.08)
   B(pillar,brass,0,.263,0,.56,.066,.607)
   B(pillar,foam,0,.307,0,.476,.046,.472)
  }
  const wind=part(p,'wind',-.974,1.465,.681)
  D(wind,brass,0,0,-.061,.226,.121)
  D(wind,indigo,0,0,-.012,.177,.041)
  B(wind,ink,0,0,.014,.116,.116,.014,.004)
  for(const j of [-1,1]){
   B(wind,steel,j*.069,0,.023,.023,.156,.039,.005)
   B(wind,steel,0,j*.069,.023,.116,.023,.039,.005)
  }
  hitbox(wind,0,0,.047,.614,.591,.124)
  const button=part(p,'signal',.974,1.466,.678)
  D(button,brass,0,0,-.067,.232,.119)
  D(button,indigo,0,0,-.016,.191,.065)
  const cap=G(button);D(cap,carmine,0,0,.04,.151,.118)
  A(cap,coral,0,0,.105,.135,.137,.039)
  hitbox(button,0,0,.076,.581,.594,.192)
  react(()=>cap.position.z=f.lit?-.086:0)
  C(house,indigo,0,3.401,0,.665,.161,.429)
  C(house,brass,0,3.494,0,.664,.044)
  const lamp=part(p,'optic',0,3.896,.086)
  C(lamp,brass,0,-.31,0,.123,.138,.168)
  C(lamp,indigo,0,-.257,0,.189,.05)
  band(lamp,g,0,-.226,0,.17,.019)
  hitbox(lamp,0,0,0,.736,.641,.4)
  for(const j of [-1,1])for(const k of [-1,1]){
   C(lamp,indigo,j*.351,0,k*.211,.039,.786)
   C(lamp,brass,j*.351,.278,k*.211,.054,.074)
  }
  D(lamp,0x164260,0,0,-.29,.358,.055)
  ring(lamp,brass,0,0,-.25,.294,.027)
  const shine=show(G(lamp),()=>f.lit)
  D(shine,lemon,0,0,-.227,.279,.016)
  for(let j=0;j<12;j++){
   const ray=G(shine);ray.rotation.z=j*pi/6
   A(ray,lemon,0,.301,.042,.019,.068,.022)
  }
  for(const j of [-1,1])for(let k=-1;k<=1;k++){
   const spoke=G(shine);spoke.rotation.z=j*pi/2+k*.323
   A(spoke,lemon,0,.866,0,.031,k?.207:.323,.043)
  }
  C(lamp,indigo,0,.417,0,.503,.099,.578)
  C(lamp,carmine,0,.664,0,.076,.421,.575)
  band(lamp,coral,0,.492,0,.514,.029)
  A(lamp,brass,0,.887,0,.116)
  C(lamp,indigo,0,1.041,0,.023,.23)
  A(lamp,brass,0,1.189,0,.059)
 }

 // Five enamel boats on a shared waterline. The positions are projected
 // straight on from this detail, with the full masts against the sky.
 {
  const q=spot(1,'jetty','港の風景画|Harbor picture',-.731,-3.64,0,2.419,5.961,.466)
  cabinetBase(q,'jetty',3.226,0x356a89,'shipLock')
  const painting=part(q,'ships',0,3.346,-.494)
  clue('jetty',painting,3.302,0)
  const w=3.164,h=2.801
  B(painting,cedar,0,0,-.043,w,h,.194,.059)
  B(painting,0xffe7bf,0,0,.067,3.021,2.654,.072)
  B(painting,0xb5dfe2,0,.393,.11,2.956,1.814,.029)
  rim(painting,0,0,.093,w,h,.114,.146,sand)
  rim(painting,0,0,.141,w-.18,h-.18,.024,.061,brass)
  rim(painting,0,0,.119,w-.236,h-.236,.025,.042,indigo)
  D(painting,0xffb655,.911,.84,.133,.254,.047)
  for(const [x,y,sz] of [[-.917,.783,.13],[.362,.917,.084],[1.148,.702,.063]]){
   for(let k=-1;k<=1;k++)A(painting,white,x+k*sz*1.08,y-Math.abs(k)*sz*.43,.164,sz*1.224,sz*(1-.385*Math.abs(k)),.039)
  }
  for(let j=0;j<5;j++){
   const wave=G(painting,0,-1.099+j*.161,.139-.011*j)
   B(wave,[0x205270,0x26617b,0x418295,0x499ab5,0x77ccc5][j],0,0,0,2.913,.207,.059)
   for(let k=0;k<6;k++){
    const x=(k-2.5)*.427+.041*Math.sin(k*7+j)
    A(wave,haze,x,.021,.038,.048+Math.abs(Math.cos(k*21+j))*.066,.012,.009)
   }
  }
  for(const [i,rank] of [2,4,1,2,3].entries()){
   const vessel=G(painting,(i-2)*.551,-.328,.204)
   const len=.38+rank*.171
   C(vessel,indigo,-.146,len*.5,0,.018,len)
   A(vessel,brass,-.146,len,0,.035)
   solid(vessel,palette[[3,1,2,0,3][i]],[[-.096,.075],[.217,.079],[-.096,len-.04]],0,0,-.011,.043,.009)
   solid(vessel,indigo,[[-.247,0],[.246,0],[.145,-.133],[-.146,-.133]],0,0,-.011,.061,.004)
   B(vessel,foam,0,0,.039,.489,.031,.032)
   for(let k=-1;k<=1;k++)D(vessel,brass,k*.107,-.065,.047,.017,.023)
   A(vessel,white,0,-.135,.073,.224,.013,.036)
  }
  for(let j of [-1,1]){
   const r=G(painting,1.531*j,-1.333,.188)
   A(r,brass,0,0,0,.048)
   A(r,brass,0,2.654,0,.048)
  }
  hitbox(painting,0,0,.172,w,h,.047)
 }
 door(1,'exit',2.93,false,0x17676a)
}
