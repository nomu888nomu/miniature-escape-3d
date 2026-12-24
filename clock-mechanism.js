'use strict'
// All drivers are modelled with their working end at the origin.
// +Z runs to the handle. Only the inventory tilts them for display.
function clockDrivers(define=item){
 function key(p,c,star){
  const q=G(p,-.512,0,0);q.rotation.y=pi/2
  D(q,c,0,0,.37,.043,.738)
  for(const z of [.286,.32,.635,.704])D(q,c,0,0,z,.069,.022)
  B(q,c,0,-.053,.097,.058,.132,.157,.008)
  for(const z of [.043,.142])B(q,c,0,-.113,z,.056,.056,.043,.009)
  const bow=G(q,0,0,.855);bow.rotation.y=-pi/2
  ring(bow,c,0,0,0,.157,.038)
  for(const j of [-1,1])A(bow,c,0,j*.153,0,.051)
  if(star)polygon(bow,c,0,0,-.011,.135,5)
  else{D(bow,0x347d75,0,0,0,.088,.051);ring(bow,c,0,0,.014,.094,.017)}
 }
 define('passKey','からくりの鍵|Chalet key',p=>key(p,brass,false))
 define('exitKey','星の鍵|Star key',p=>key(p,0xd5e2ed,true))
 define('winder','ぜんまい巻き|Winding key',p=>{
  const q=G(p,0,-.424,0);q.rotation.x=-pi/2
  // Square socket slips over the matching shaft.
  for(const j of [-1,1]){
   B(q,brass,.072*j,0,.151,.033,.174,.303,.009)
   B(q,brass,0,.072*j,.151,.112,.033,.303,.009)
  }
  D(q,wal,0,0,.392,.071,.329)
  for(const z of [.28,.352,.517])D(q,g,0,0,z,.105,.043)
  for(const s of [-1,1]){
   ring(q,brass,s*.207,0,.616,.168,.048)
   B(q,g,s*.137,0,.615,.296,.074,.055)
  }
  D(q,brass,0,0,.611,.122,.174);D(q,sea,0,0,.714,.075,.052)
 })
 define('crank','木のハンドル|Stage crank',p=>{
  const q=G(p,-.136,-.025,-.281);q.rotation.x=-.321;q.rotation.y=.674
  B(q,steel,0,0,.124,.098,.098,.248,.012)
  D(q,g,0,0,.24,.103,.115)
  const arm=G(q);arm.rotation.z=-.779
  B(arm,brass,0,.213,.285,.118,.564,.077,.043)
  D(arm,wal,0,.434,.458,.083,.354)
  for(const z of [.354,.619])D(arm,g,0,.434,z,.091,.037)
 })
 for(const isLong of [false,true]){
  define(isLong?'minute':'hour',isLong?'時計の長針|Minute hand':'時計の短針|Hour hand',p=>{
   const q=G(p,0,isLong?-.319:-.231,0)
   q.scale.setScalar(isLong?1.225:1.52)
   clockNeedle(q,isLong)
  })
 }
}
function clockNeedle(p,long){
 const len=long?.726:.48,c=long?0x195466:0x853342
 solid(p,c,[[-.032,0],[-.021,len*.662],[-.056,len*.781],[0,len],[.056,len*.781],[.021,len*.662],[.032,0]],0,0,0,.032,.004)
 B(p,brass,0,.284*len,.037,.012,.42*len,.009,.004)
 ring(p,c,0,0,.015,.071,.021)
 ring(p,brass,0,0,.033,.061,.011)
}
function driverPose(a){
 const q=a.children[0];q.rotation.set(0,0,0);q.position.set(0,0,0)
}
function fitDoor(id){
 // The bit must pass beyond the escutcheon before the key can turn.
 const socket=doors[id].hole
 Object.assign(S[id],{tilt:.288,along:S[id].p.rotation.y+(S[id].p.rotation.y?-.682:.682)})
 return {anchor:socket,pose:driverPose,scale:.856,delay:164,frames:[[.322],[.004],[-.219],[-.219,-pi/2]]}
}
function fitSpring(p){
 D(p,wal,0,0,.018,.195,.037)
 D(p,brass,0,0,.041,.18,.029)
 D(p,ink,0,0,.061,.124,.019)
 B(p,steel,0,0,.118,.081,.081,.099,.011)
 hitbox(p,0,0,.086,.483,.463,.187)
 return {pose:driverPose,scale:.83,delay:151,frames:[[.47],[.172],[.073],[.073,-pi*.5],[.073,-pi],[.315,-pi]]}
}
function installMechanisms(){
 const h=P.handleHole
 D(h,g,0,0,.028,.179,.067)
 D(h,wal,0,0,.062,.122,.021)
 B(h,ink,0,0,.077,.105,.105,.036,.012)
 hitbox(h,0,0,.133,.434,.421,.257)
 const crank=show(G(h,0,0,-.057),()=>f.handleIn)
 items.crank.build(crank);driverPose(crank);crank.scale.setScalar(.765)
 react(()=>crank.rotation.z=temp.crankAngle||(f.cranked?pi:0))
 const hub=P.handsPin
 D(hub,wal,0,0,.056,.044,.157)
 D(hub,brass,0,0,.142,.047,.018)
 hitbox(hub,0,0,.055,.633,.61,.156)
 for(const long of [false,true]){
  const hand=show(G(hub,0,0,long?.077:.012),()=>long?f.minuteIn:f.hourIn)
  clockNeedle(hand,long)
  react(()=>hand.rotation.z=(f.ringing?0:long?-.96:1.18)*(1-(temp.strike||0)))
 }
}
function handFit(long){
 return {pose:driverPose,frames:[[.575,long?-.96:1.18],[.251,long?-.96:1.18],[long?.077:.012,long?-.96:1.18]]}
}
function clockBench(){
 const a=spot(0,'bench','歯車の修理台|Gear workbench',3.15,1.032,.43,1.138,3.501,.799)
 S.bench.offset=.24
 const walnut=0x76452e,green=0x205751,metal=0x394355
 shade(a,0,.011,0,3.085,1.97)
 for(let j of [-1,1])for(let k of [-1,1]){
  const leg=G(a,j*.946,0,k*.482)
  C(leg,walnut,0,.543,0,.097,1.087,.134)
  for(const y of [.124,.716])C(leg,g,0,y,0,.139,.056)
 }
 B(a,walnut,0,.855,0,2.209,.122,1.202)
 B(a,green,0,1.089,-.522,2.092,.39,.105)
 for(const s of [-1,1])B(a,green,1.011*s,1.082,0,.177,.435,1.15)
 const tray=part(a,'toolTray',0,.931,0)
 trayBox(tray,1.762,.279,1.052,0x478782)
 B(tray,green,0,.163,.556,1.863,.349,.101)
 rim(tray,0,.169,.611,1.742,.239,.023,.019,brass)
 A(tray,g,0,.159,.708,.12,.083,.08)
 togglePart(tray,'position','z',0,1.049)
 B(a,brass,0,1.288,0,2.22,.068,1.301)
 B(a,oak,0,1.38,0,2.323,.148,1.374,.049)
 const plate=part(a,'visePlate',-.271,1.461,.038)
 C(plate,green,0,.022,0,.567,.047)
 band(plate,g,0,.042,0,.541,.015)
 C(plate,steel,0,.127,0,.043,.234)
 const bed=part(plate,'workGear',0,.159,0);bed.rotation.x=-pi/2
 const gear=show(G(bed,0,0,.022),()=>f.wheelOn&&!f.mended)
 items.wheel.build(gear);gear.scale.setScalar(.991)
 const fixture=show(G(plate,0,.047,0),()=>f.clamped)
 gearClamp(fixture,true)
 hitbox(show(G(plate),()=>!f.mended),0,.129,0,1.108,.291,1.093)
 const press=G(a,.621,1.452,-.233)
 B(press,green,0,.381,0,.312,.786,.328,.055)
 B(press,steel,-.43,.71,-.123,1.056,.148,.155)
 D(press,brass,0,.68,.17,.132)
 const lever=part(press,'viseLever',0,.694,.173)
 C(lever,steel,0,.214,0,.043,.438)
 A(lever,berry,0,.452,0,.125)
 hitbox(lever,0,.336,0,.355,.501,.251)
 react(()=>lever.rotation.z=temp.punch?-1.317:-.47)
 const punch=G(a,-.271,2.118,-.363)
 C(punch,brass,0,-.139,0,.09,.278)
 C(punch,metal,0,-.304,0,.061,.123)
 react(()=>punch.position.y=temp.punch?2.071:2.118)
 part(a,'rodRest',.578,1.462,.464).rotation.y=pi/2
 part(plate,'finishedRest',0,.078,0)
}


// The jewellery box is also a supply of small spares.
function clockCase(){
 const a=spot(1,'case','星模様の道具箱|Star case',3.036,-.563,.405,.825,3.478,.689)
 S.case.offset=.206
 const enamel=0x315371,redwood=0x894434
 shade(a,0,.009,0,2.619,1.95)
 for(const s of [-1,1])for(const t of [-1,1])C(a,brass,s*.669,.083,t*.42,.102,.152,.132)
 B(a,redwood,0,.173,0,1.796,.118,1.177,.047)
 for(const s of [-1,1])B(a,wal,s*.812,.484,0,.143,.532,1.132)
 B(a,wal,0,.481,-.512,1.547,.546,.07)
 const drawer=part(a,'caseTray',0,.245,0)
 trayBox(drawer,1.443,.346,.984,0x783d49)
 B(drawer,enamel,0,.204,.517,1.471,.421,.095)
 rim(drawer,0,.202,.563,1.392,.339,.023,.018,g)
 for(const s of [-1,1])polygon(drawer,brass,s*.516,.215,.571,.082,4)
 D(drawer,brass,0,.228,.582,.102,.052)
 A(drawer,wal,0,.228,.671,.081)
 togglePart(drawer,'position','z',0,1.117,'sizeLock')
 B(a,enamel,0,.885,0,1.755,.394,1.155,.058)
 for(const y of [.692,1.044])B(a,g,0,y,0,1.782,.035,1.177)
 for(const j of [-1,1]){
  for(const k of [-1,1])B(a,redwood,.594*j,.876,k*.578,.107,.351,.026)
  polygon(a,brass,.401*j,.874,.594,.089,4)
 }
 const lid=part(a,'jewelLid',-.462,1.111,-.41)
 B(lid,wal,0,.012,.404,.728,.119,.849,.042)
 B(lid,enamel,0,.083,.404,.652,.036,.728,.03)
 const sun=G(lid,0,.108,.404);sun.rotation.x=-pi/2
 polygon(sun,g,0,0,0,.218,8,.47);D(sun,cream,0,0,.048,.092)
 A(lid,brass,0,.035,.84,.073,.051,.061)
 togglePart(lid,'rotation','x',0,-1.487)
 // A recessed ring box sits on the lid's half of the case.
 lid.position.y=1.262
 const bin=G(a,-.462,1.074,0)
 B(bin,0x792d46,0,.024,0,.695,.042,.767)
 for(const s of [-1,1]){
  B(bin,wal,s*.342,.08,0,.038,.16,.814)
  B(bin,wal,0,.08,s*.388,.691,.16,.04)
 }
 part(a,'spareRest',-.462,1.12,.018)
 C(a,wal,.366,1.098,0,.418,.072)
 C(a,0x79364a,.366,1.158,0,.386,.062)
 band(a,brass,.366,1.192,0,.361,.017)
 part(a,'lensRest',.366,1.191,0)
 item('tooth','歯車の替え歯|Spare tooth',p=>{
  solid(p,brass,[[-.377,-.33],[.377,-.33],[.307,-.064],[.202,-.022],[.159,.371],[-.159,.371],[-.202,-.022],[-.307,-.064]],0,0,-.161,.319,.021)
  B(p,0xb47328,0,-.165,.168,.491,.075,.029)
 })
 const patch=show(G(P.workGear,0,.397,.014),()=>f.toothOn&&!f.mended)
 patch.scale.set(.184,.189,.336);items.tooth.build(patch)
}
