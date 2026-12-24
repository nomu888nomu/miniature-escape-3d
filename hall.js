'use strict'
function cinemaHall(){
 const velvet=0x9e203b,fold=0x700e2e,poppy=0xc53244,edge=0xffdc85,midnight=0x202444,lapis=0x245671,film=0x362438
 function deco(p,x,y,z,r=1){
  let shell=G(p,x,y,z);shell.scale.setScalar(r)
  for(let j=-3;j<=3;j++){
   let ray=G(shell);ray.rotation.z=j*.31
   B(ray,j%2?brass:edge,0,.119-j*j*.006,0,.038,.236-j*j*.012,.031,.014)}
  A(shell,g,0,0,.026,.13,.063,.03)
 }
 function skirting(a,d,w){
  for(let j of [-1,1]){
   deco(d,j*(w*.5-.55),.225,.753,.97)
   for(let k=0;k<2;k++)B(a,brass,(w*.5-.066)*j,1.05,k*.047+.649,.024,1.267,.031,.01)
  }
  B(a,brass,0,1.789,.697,w-.13,.028,.031)
 }
 {
  let [a,d]=cabinet(1,'screen','銀幕の舞台|Silver screen',-3.62,-1.584,pi/2,3.46,midnight,'starLock')
  Object.assign(S.screen,{y:2.56,size:6.11,tilt:.606,offset:.42})
  skirting(a,d,3.46)
  B(a,fold,0,3.499,-.47,3.46,3.28,.36,.083)
  rim(a,0,3.506,-.248,3.28,2.93,.062,.121,g)
  for(let j of [-1,1]){
   let x=j*1.581
   C(a,velvet,x,3.47,.11,.177,3.12)
   for(let k=-1;k<=1;k++)C(a,brass,x+.112*k,3.434,.279-.031*k*k,.018,2.89)
   for(let y of [1.98,2.133,4.777,4.923]){
    C(a,y<2||y>4.8?brass:midnight,x,y,.108,.229,.133)
    band(a,edge,x,y+.062,.108,.223,.014)}
  }
  B(a,midnight,0,5.028,-.012,3.578,.403,1.022,.072)
  for(let y of [4.913,5.11])B(a,g,0,y,.505,3.498,.047,.056)
  for(let j=-7;j<=7;j++)A(a,iv,j*.22,5.013,.525,.046)
  let crest=G(a,0,5.094,.563);deco(crest,0,0,0,1.72)
  for(let j of [-1,1]){
   A(a,fold,j*.743,4.871,.314,.856,.284,.116)
   A(a,poppy,j*.743,4.945,.34,.856,.231,.117)
   line(a,g,[[j*.016,4.829,.453],[j*.463,4.681,.439],[j*1.028,4.673,.44],[j*1.457,4.84,.45]],.02)
  }
  const curtains=show(G(a),()=>!f.openCurtain)
  for(let j of [-1,1]){
   for(let k=0;k<10;k++){
    let x=j*(.079+k*.138),z=.189+.039*Math.cos(k*3.14)
    B(curtains,k%2?velvet:poppy,x,3.45,z,.201,2.999,.22,.091)
    B(curtains,g,x,2.115,z,.206,.046,.226,.02)
   }
   for(let k=0;k<3;k++){
    let x=j*(1.314+.073*k)
    let q=show(G(a),()=>!!f.openCurtain)
    line(q,k%2?poppy:velvet,[[x,2.04,.087],[x+.06*j,2.963,.147],[x-.023*j,3.92,.109],[x-.149*j,4.81,.137]],.087)
    B(q,brass,x+.064*j,2.957,.226,.094,.105,.047)
    if(k===0){line(q,g,[[x+.019*j,2.954,.231],[x-.085*j,2.886,.228],[x-.083*j,2.716,.23]],.018)
    C(q,brass,x-.083*j,2.643,.233,.037,.151,.082)}
   }
  }
  let eye=part(a,'receiver',0,2.034,.605)
  B(eye,brass,0,0,0,.638,.295,.145,.069)
  B(eye,ink,0,0,.072,.524,.215,.091,.044)
  A(eye,berry,0,0,.127,.18,.075,.044)
  A(eye,pink,-.087,.036,.163,.038,.013,.016)
  hitbox(eye,0,.031,.185,.897,.548)
  let picture=clue('screen',part(a,'skyline',0,3.399,-.241),2.946)
  show(picture,()=>f.openCurtain)
  B(picture,midnight,0,0,0,2.991,2.536,.061)
  let city=show(G(picture),()=>!f.projected),showing=show(G(picture),()=>f.projected)
  for(let j=0;j<4;j++){
   let x=(j-1.5)*.562,h=[2,4,3,1][j]
   for(let k=0;k<h;k++){
    let y=-.848+.347*k
    B(city,[0x34778a,0x496898,0x775c8c,0x30658d][j],x,y,.082,.443,.321,.083)
    for(let m=-1;m<=1;m++)B(city,iv,x+m*.116,y,.133,.063,.143,.022)
   }
   let y=-1.02+.347*h
   B(city,brass,x,y,.103,.48,.041,.065)
   B(city,g,x,y+.091,.094,.025,.164,.036)
   D(city,ink,x,y+.358,.07,.229,.053)
   ring(city,edge,x,y+.358,.113,.228,.014)
   arrow(city,lemon,x,y+.358,.132,.171,[1,0,3,2][j])
  }
  for(let i=0;i<3;i++){
   let dial=G(showing,(i-1)*.73,-.109,.074)
   ring(dial,g,0,0,.004,.34,.015)
   D(dial,ink,0,0,0,.323,.031)
   glyph(dial,'number',[5,7,3][i],.258,iv)
  }
  D(showing,0xffd16d,0,.677,.066,.287,.033)
  D(showing,midnight,.104,.756,.104,.25,.041)
  for(let j of [-1,1])for(let i=0;i<4;i++){
   polygon(showing,edge,(.427+i*.209)*j,.531+.186*(i%2),.069,i===1?.098:.047,4,.36)
   B(showing,g,(.228+i*.222)*j,-.759,.065,.135,.029,.025)
  }
  deco(showing,0,-.848,.104,.98)
 }


 {
  let [a,d]=cabinet(1,'reel','映写機|Film projector',-3.62,3.19,pi/2,2.095,lapis,'colorLock')
  skirting(a,d,2.095);Object.assign(S.reel,{y:2.016,size:5.186,tilt:.661,offset:.361})
  react(()=>{if(details.colorLock){details.colorLock.node.position.y=.404;details.colorLock.size=.737}})
  for(let j=0;j<4;j++){
   let h=.054+.026*j,x=(j-1.5)*.106
   B(a,iv,x,1.545+h/2,.661,.068,h,.035,.012)
   B(a,iv,x,1.558+h,.661,.029,.047,.031,.009)
  }
  B(a,midnight,0,1.978,0,1.827,.151,1.067,.052)
  B(a,brass,0,2.076,0,1.677,.064,.934)
  B(a,ink,0,2.464,-.05,1.589,.767,.721,.112)
  B(a,0x488284,0,2.652,-.043,1.751,.882,.803,.108)
  B(a,midnight,0,2.684,.333,1.602,.617,.173,.077)
  for(let j of [-1,1]){
   let eye=G(a,j*.474,3.502,-.134)
   B(eye,ink,0,-.375,-.046,.171,.842,.221)
   D(eye,brass,0,0,.04,.133,.194)
   let spindle=j===1?part(eye,'reelPost',0,0,.17):G(eye,0,0,.17)
   D(spindle,steel,0,0,.047,.073,.332)
   ring(spindle,g,0,0,.14,.083,.022)
   if(j===1)hitbox(spindle,0,.033,.121,.737,.702)
   let reel=G(spindle)
   if(j===1)show(reel,()=>f.loaded)
   D(reel,film,0,0,.018,.403,.183)
   for(let z of [-.092,.135]){
    D(reel,steel,0,0,z,.439,.054)
    ring(reel,ink,0,0,z+.026,.409,.019)
    for(let k=0;k<5;k++){
     let v=k*.4*pi
     D(reel,film,.257*Math.sin(v),.257*Math.cos(v),z+.03,.108,.029)}}
   D(reel,g,0,0,.229,.104,.044)
   D(reel,ink,0,0,.266,.061,.04)
  }
  let path=show(G(a),()=>f.loaded)
  for(let j of [-1,1])line(path,film,[[j*.792,3.398,-.032],[j*.763,3.208,-.031],[j*.582,3.083,-.034]],.049)
  let power=part(a,'powerButton',-.873,2.679,.013)
  power.rotation.y=-1.318
  D(power,brass,0,0,0,.281,.069)
  D(power,midnight,0,0,.04,.238,.093)
  D(power,iv,0,0,.099,.189,.083)
  let glow=show(G(power),()=>f.lampOn)
  D(glow,lemon,0,0,.141,.184,.017)
  ring(power,ink,0,.026,.16,.076,.014)
  for(let y of [-.064,-.11])B(power,ink,0,y,.159,.084,.022,.029)
  hitbox(power,0,0,.188,.555,.587)
  let mount=part(a,'lensHole',0,2.671,.431)
  D(mount,brass,0,0,.035,.331,.121);D(mount,coal,0,0,.136,.289,.211)
  ring(mount,steel,0,0,.242,.27,.024)
  D(mount,0x0c1524,0,0,.238,.225,.027)
  let optic=show(G(mount),()=>f.lensIn)
  for(let k=0;k<4;k++)D(optic,k===0||k===3?g:ink,0,0,.277+.052*k,.272,.062)
  A(optic,0x509ec0,0,0,.48,.209,.209,.097)
  A(optic,linen,-.066,.052,.565,.047,.07,.012).rotation.z=-.687
  let pin=part(a,'crankPin',.574,2.632,.452)
  D(pin,brass,0,0,0,.133,.106);D(pin,ink,0,0,.047,.082,.057)
  hitbox(pin,0,-.022,.083,.414,.537)
  let crank=show(G(pin),()=>f.crankIn)
  D(crank,brass,0,0,.126,.054,.177)
  B(crank,brass,.075,-.153,.184,.084,.416,.066).rotation.z=.442
  D(crank,wal,.147,-.296,.302,.061,.261)
  react(()=>crank.rotation.z=f.cranked?2.26:temp.turning||0)
  let lever=part(a,'playLever',-.574,2.615,.448)
  B(lever,brass,0,0,0,.248,.467,.086,.039)
  B(lever,ink,0,0,.034,.123,.369,.061)
  let sw=G(lever)
  B(sw,steel,0,0,.159,.05,.055,.243)
  A(sw,poppy,0,0,.283,.101)
  react(()=>sw.position.y=f.projected?.12:-.12)
  hitbox(lever,0,0,.177,.381,.525)
 }
 {
  let a=spot(1,'case','フィルム棚|Film cabinet',-1.019,-3.62,0,1.917,5.181,.626)
  S.case.offset=.419
  let w=2.317
  shade(a,0,.015,0,3.879,2.137)
  for(let j of [-1,1]){
   for(let k of [-1,1])foot(a,j*1.01,k*.501,velvet)
   B(a,midnight,j*1.074,1.965,0,.17,3.343,1.29)
   C(a,brass,j*1.067,1.932,.668,.042,3.196)
   for(let k=0;k<3;k++)B(a,brass,j*1.173,1.951,(k-1)*.173,.037,2.744-.309*Math.abs(k-1),.053)
  }
  B(a,midnight,0,1.84,-.604,w,3.414,.074)
  let active=''
  react(()=>{
   if(temp.upperTray&&temp.lowerTray)temp[active]=false
   active=temp.upperTray?'upperTray':temp.lowerTray?'lowerTray':''
  })
  for(let [id,key,offset] of [['lowerTray','arrowLock',0],['upperTray','heightLock',1.725]]){
   let y=offset+1.455
   B(a,lapis,0,y,0,2.008,.657,1.294)
   for(let j of [-1,1]){deco(a,j*.639,y-.043,.672,1.035);B(a,brass,j*.637,y-.118,.668,.441,.037,.036)}
   for(let h of [.326,1.108]){
    B(a,midnight,0,h+offset,0,w+.068,.141,1.398,.048)
    B(a,brass,0,h+offset-.019,0,w+.103,.032,1.414)}
   let q=part(a,id,0,.416+offset,0)
   trayBox(q,1.921,.441,1.136,berry)
   B(q,velvet,0,.29,.622,1.957,.614,.137,.057)
   rim(q,0,.29,.704,1.817,.487,.029,.043,edge)
   for(let j of [-1,1]){D(q,g,j*.254,.33,.744,.066);D(q,iv,j*.683,.299,.747,.043)}
   line(q,g,[[-.254,.33,.764],[-.193,.273,.883],[.193,.273,.883],[.254,.33,.764]],.043)
   togglePart(q,'position','z',0,1.361,key)
  }
  B(a,brass,0,3.518,0,w+.078,.061,1.369)
  B(a,midnight,0,3.579,0,w+.114,.102,1.431,.047)
 }


 {
  let a=spot(1,'seat','特等席|The velvet seat',2.132,2.756,-1.959,1.038,4.901,.995)
  S.seat.along=-1.632
  S.seat.offset=.26
  let mat=G(rooms[1],1.979,.012,2.492)
  mat.rotation.y=a.rotation.y
  for(let [r,c,y] of [[1,midnight,.003],[.963,brass,.006],[.94,velvet,.009],[.881,brass,.012],[.865,velvet,.015]]){
   let rug=C(mat,c,0,y,0,1,.026);rug.scale.set(1.983*r,1,1.562*r)
  }
  shade(a,0,.053,.033,3.548,2.913)
  B(a,midnight,0,.267,-.031,2.187,.186,1.761,.081)
  B(a,brass,0,.213,-.031,2.134,.067,1.704)
  for(let j of [-1,1])for(let k of [-1,1])C(a,ink,j*.95,.116,k*.69,.123,.208,.112)
  B(a,fold,0,.472,-.036,2.285,.343,1.812,.141)
  B(a,velvet,0,.626,0,1.702,.062,1.634)
  let cushion=part(a,'cushion',0,.698,-.342)
  B(cushion,velvet,0,.119,.606,1.688,.188,1.212,.094)
  B(cushion,edge,0,.195,.607,1.729,.082,1.242,.041)
  B(cushion,poppy,0,.306,.609,1.738,.244,1.269,.122)
  // Lift only the front of the seat against the upholstered back.
  togglePart(cushion,'rotation','x',0,-1.175)
  let back=G(a,0,.58,-.703)
  back.rotation.x=-.149
  B(back,fold,0,.924,0,2.139,1.936,.431,.203)
  B(back,g,0,.914,.097,2.097,1.88,.319,.157)
  B(back,velvet,0,.934,.162,2.046,1.807,.356,.177)
  for(let k=-2;k<=2;k++){
   B(back,k%2?poppy:0xba273b,k*.362,1.016,.24,.401,1.581,.302,.15)
   D(back,fold,k*.362,1.052,.381,.039,.037)
  }
  for(let j of [-1,1]){
   B(back,g,j*.711,.926,-.218,.033,1.439,.036)
   D(back,brass,j*.711,.413,-.239,.061)
   D(back,brass,j*.711,1.43,-.239,.061)
   let arm=G(a,j*1.217,0,0)
   B(arm,midnight,0,.613,-.032,.651,.896,1.747,.131)
   B(arm,brass,0,1.001,-.031,.693,.098,1.809,.044)
   B(arm,velvet,0,1.15,-.031,.704,.264,1.823,.129)
   for(let side of [-1,1]){
    let emblem=G(arm,side*.321,.614,-.083);emblem.rotation.y=side*pi/2
    deco(emblem,0,-.129,0,1.64)
    B(emblem,g,0,-.199,0,.696,.028,.035)
   }
   if(j<0){
    let rest=part(arm,'holder',0,1.294,.476)
    C(rest,brass,0,.009,0,.319,.065)
    C(rest,ink,0,.043,0,.267,.025)
    band(rest,g,0,.059,0,.291,.023)
    hitbox(rest,0,.116,0,.701,.353,.635)
    let popcorn=show(G(rest,0,.408,0),()=>f.served)
    popcorn.scale.setScalar(.903)
    items.popcorn.build(popcorn)
    deco(arm,0,.512,.843,1.2)
   }else{
    let box=part(arm,'armBox',0,.312,.287)
    trayBox(box,.671,.464,.968,velvet)
    B(box,lapis,0,.317,.551,.71,.658,.131,.05)
    rim(box,0,.313,.623,.614,.54,.032,.034,g)
    D(box,brass,0,.34,.682,.096,.119)
    togglePart(box,'position','z',.287,1.37,'served')
   }
  }
 }
 door(1,'exit',2.929,false,velvet)
}
