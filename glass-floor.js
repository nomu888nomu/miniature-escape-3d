'use strict'
// Perforations expose just the stars behind the night sky panel.
const nightWindows=[[0,4],[0,1,3,4],[2],[1,2,4]]
function skyStencil(p,k){
 const group=G(p);group.scale.setScalar(k)
 const plate=new T.Shape()
 plate.moveTo(-1.035,-.567);plate.lineTo(1.035,-.567);plate.lineTo(1.035,.567);plate.lineTo(-1.035,.567);plate.closePath()
 for(const [i,holes] of nightWindows.entries())for(const h of holes){
  const hole=new T.Path();hole.absarc((i-1.5)*.509+(h===2?0:h%2===0?-.116:.116),(h<2?1:h===2?0:-1)*.245,.096,0,2*pi,true)
  plate.holes.push(hole)
 }
 mesh(group,new T.ExtrudeGeometry(plate,{depth:.025,bevelEnabled:false}),0x112848,0,0,0)
 rim(group,0,0,.025,2.104,1.164,.044,.034,brass)
 for(let j=-1;j<=1;j++)B(group,g,j*.509,0,.033,.015,1.06,.016)
 for(let i=0;i<4;i++)B(group,palette[i],(i-1.5)*.509,-.423,.034,.389,.097,.03)
}
function glassLight(){
 const p=P.lightFrame
 const mask=part(p,'maskSlot',0,.203,.026)
 const lamp=part(p,'lightSocket',-.322,-.632,.006)
 const key=part(p,'lightSwitch',.683,-.621,.04)
 B(mask,0x163354,0,0,-.036,2.041,1.079,.04)
 rim(mask,0,0,0,2.163,1.214,.046,.092,brass)
 for(let i=0;i<4;i++){
  for(let h=0;h<5;h++){
   let x=(i-1.5)*.509+(h===2?0:h%2===0?-.116:.116),y=(h<2?1:h===2?0:-1)*.245
   const unlit=show(G(mask,x,y,-.015),()=>!f.night)
   polygon(unlit,0x466281,0,0,-.025,.084,5)
   if(nightWindows[i].includes(h)){
    const lit=show(G(mask,x,y,.041),()=>f.night)
    polygon(lit,0xffed9d,0,0,0,.095,5)
   }
  }
 }
 const frame=show(G(mask),()=>f.filmIn)
 skyStencil(frame,1)
 hitbox(mask,0,0,.035,2.103,1.151,.047)
 B(lamp,ink,0,0,-.021,.721,.411,.036)
 rim(lamp,0,0,.026,.743,.445,.045,.08,g)
 for(let s of [-1,1])B(lamp,brass,s*.234,0,.008,.075,.225,.082)
 const body=show(G(lamp,0,0,.046),()=>f.lampIn)
 body.scale.setScalar(.576);items.powered.build(body)
 hitbox(lamp,0,0,.12,.818,.46,.216)
 D(key,brass,0,0,0,.207,.09)
 D(key,wal,0,0,.034,.166,.061)
 const cap=G(key);D(cap,red,0,0,.074,.136,.117)
 react(()=>cap.position.z=f.night?-.052:.047)
 hitbox(key,0,0,.148,.516,.426,.123)
}
function lowChest(i,id,name,x,z,body,trim,lock){
 const p=spot(i,id,name,x,z,.523,.846,3.33,.56)
 S[id].offset=.19
 shade(p,0,.012,0,2.843,2.146)
 for(let j of [-1,1]){
  for(let k of [-1,1])foot(p,j*.826,k*.478,trim)
  B(p,trim,j*.959,.697,0,.143,.805,1.28)
  B(p,g,j*.962,.669,.642,.048,.64,.043)
 }
 B(p,body,0,.694,-.581,1.87,.794,.094)
 for(let h of [.313,.95,1.422]){
  B(p,trim,0,h,0,2.114,.102,1.386)
  B(p,g,0,h+.021,.692,2.072,.018,.022)
 }
 const board=part(p,id+'Board',0,1.181,.655)
 B(board,body,0,0,-.616,1.998,.425,1.239)
 rim(board,0,0,.017,1.889,.333,.018,.021,g)
 for(let j of [-1,1]){
  B(board,g,j*.584,0,.015,.454,.019,.029)
  marineMark(board,i?1:0,j*.594,0,.047,.132,cream)
 }
 const face=part(p,id+'Drawer',0,.663,.921)
 closeView(id,face.name,face,2.588,.708)
 const d=part(face,id+'Tray',0,-.292,-.921)
 trayBox(d,1.731,.49,1.07,0x934336)
 B(d,body,0,.27,.582,1.768,.55,.104,.044)
 rim(d,0,.262,.637,1.617,.423,.026,.031,g)
 for(let j of [-1,1]){
  D(d,brass,j*.613,.258,.668,.093,.086)
  A(d,white,j*.613,.258,.739,.081)
 }
 D(d,g,0,.276,.688,.119,.095);ring(d,g,0,.212,.801,.123,.028)
 hitbox(d,0,.25,.646,1.773,.55,.164)
 togglePart(d,'position','z',-.921,.242,lock)
 const top=part(p,id+'Top',0,1.5,0)
 closeView(id,top.name,top,2.287,.857)
 B(top,body,0,-.041,0,2.017,.096,1.266,.043)
 for(const s of [-1,1])B(top,brass,s*.91,.019,0,.054,.025,1.16)
 return top
}
function glassChests(){
 const bench=lowChest(0,'kit','帆づくりの道具箱|Sailmaker’s chest',3.141,1.154,0x9a433b,0x6a3929,'seamLock')
 const pad=part(bench,'clothPad',0,.023,0)
 B(pad,wal,0,0,0,1.465,.065,.948)
 B(pad,0x237375,0,.039,0,1.396,.038,.89)
 for(let j of [-1,1])for(let k of [-1,1])D(G(pad,j*.61,.061,k*.372),g,0,0,0,.037,.036)
 const chest=lowChest(1,'coffer','潮だまりの小箱|Tide pool chest',3.139,1.975,0x25687a,0x1b4e5d,'finLock')
 const rest=part(chest,'orbRest',-.447,.067,0)
 C(rest,wal,0,0,0,.345,.115)
 C(rest,0xb63d48,0,.066,0,.31,.03)
 band(rest,g,0,.061,0,.329,.014)
 const seat=part(chest,'starCup',.416,.041,0)
 C(seat,brass,0,0,0,.375,.071);C(seat,ink,0,.036,0,.328,.018)
 const relief=G(seat,0,.051,0);relief.rotation.x=-pi/2
 marineMark(relief,2,0,0,0,.279,0x547989)
 hitbox(seat,0,.148,0,.785,.356,.747)
 const token=show(G(seat,0,.161,0),()=>f.docked&&!f.finLock)
 token.rotation.x=-pi/2;token.scale.setScalar(.69);items.float.build(token)
 const release=show(G(seat,0,.122,0),()=>f.finLock)
 C(release,0xb57b43,0,0,0,.306,.145);band(release,g,0,.074,0,.28,.021)
 part(seat,'starRest',0,.201,0)
 // A physical shutter protects the direction switches until the float is seated.
 const shutter=show(G(P.cofferBoard,0,0,.111),()=>!f.docked)
 B(shutter,0x143d50,0,0,0,.62,.263,.084)
 marineMark(shutter,2,0,0,.068,.118,butter)
}


function bottleTable(){
 const a=spot(1,'jar','ガラス筒のテーブル|Glass cylinder',.465,3.283,.582,1.237,3.438,.527)
 rug(1,.465,3.283,1.621,1.216,0x407786)
 shade(a,0,.047,0,2.575,1.94)
 const base=G(a);base.scale.y=.748
 C(base,wal,0,.146,0,.611,.16,.757)
 band(base,g,0,.221,0,.576,.023)
 lathe(base,0x2e6078,0,.19,0,[[.43,0],[.421,.06],[.235,.195],[.12,.411],[.161,.626],[.46,.772]])
 for(let y of [.41,.644,.777])band(base,g,0,y,0,y===.41?.224:.155,.024)
 const top=part(a,'bottleTop',0,1.418,0)
 closeView('jar','bottleTop',top,2.822,.479)
 C(top,wal,0,-.661,0,1.077,.148)
 C(top,0xddab72,0,-.579,0,1.086,.069)
 band(top,brass,0,-.648,0,1.072,.026)
 const pad=part(top,'jugMat',-.496,-.543,.046)
 C(pad,0x387881,0,.019,0,.378,.041)
 band(pad,brass,0,.034,0,.352,.014)
 const jar=part(top,'bottle',.357,-.526,-.061)
 C(jar,sea,0,.043,0,.438,.077)
 band(jar,g,0,.072,0,.418,.023)
 const glass=lathe(jar,sky,0,0,0,[[.34,.075],[.367,.099],[.367,1.373],[.341,1.373],[.341,.088]])
 glass.material=new T.MeshStandardMaterial({color:0x91dbdf,transparent:true,opacity:.24,depthWrite:false,side:T.DoubleSide})
 glass.castShadow=false
 for(let y of [.137,1.362])band(jar,y<.2?brass:0x98dfea,0,y,0,.368,.027)
 for(let side of [-1,1])line(jar,0xe0f5f6,[[side*.32,.207,.189],[side*.32,1.281,.189]],.011)
 hitbox(jar,0,.584,0,.758,1.141,.742)
 react(()=>jar.userData.pick=f.floated&&!f.float?'float':undefined)
 const token=show(G(jar,0,.183,0),()=>!f.floated)
 token.rotation.x=-pi/2;token.scale.setScalar(.644);items.float.build(token)
 const wet=show(G(jar),()=>f.floated||temp.level)
 const water=C(wet,0x4daac9,0,.63,0,.339,1.183)
 water.material=new T.MeshStandardMaterial({color:0x31a8ce,transparent:true,opacity:.72,depthWrite:false})
 react(()=>{
  const level=f.floated?1:temp.level||0
  water.position.y=.092+.587*level;water.scale.y=level
  token.position.y=.183+1.181*level
 })
 part(jar,'floatRest',0,1.26,0)
 const pour=show(G(jar,-.506,1.82,0),()=>!!temp.tip)
 pour.scale.setScalar(.792);pour.scale.x*=-1;items.fullCan.build(pour)
 react(()=>pour.rotation.z=-(temp.tip||0))
 const stream=show(G(jar,-.182,1.353,.011),()=>!!temp.level)
 C(stream,0x6fcdef,0,0,0,.031,.397)
}
function seaGear(){
 const wheel=show(G(P.tap),()=>f.wheelOn)
 wheel.scale.setScalar(.69);items.wheel.build(wheel)
 const place=P.waterPlace
 const jug=show(G(place,0,.321,0),()=>f.placed&&!f.fullCan)
 items.can.build(jug)
 const stream=show(G(place),()=>!!temp.stream)
 C(stream,0x69bfde,0,.951,0,.036,.954)
 C(stream,0xbdf0f2,.023,.951,.023,.009,.954)
 const water=C(jug,sky,0,.171,0,.139,.016)
 react(()=>{water.visible=!!(temp.stream||f.filled);water.position.y=f.filled?.19:.157*(temp.stream||0)})
 hitbox(place,0,.24,0,1.024,.58,.692)
 const orb=show(G(P.optic),()=>f.orbIn)
 orb.scale.setScalar(.57);items.lampLens.build(orb)
 const star=show(G(P.starBase,0,0,.047),()=>f.starIn)
 star.scale.setScalar(.684);items.star.build(star)
 const sail=show(G(P.mast,0,0,.031),()=>f.sailIn)
 items.sail.build(sail)
 const pennant=show(G(P.flagPin),()=>f.flagIn)
 pennant.scale.setScalar(.543);items.flag.build(pennant)
}
async function streamFrames(sequence){
 for(const frame of sequence){
  Object.assign(temp,frame);sync();await wait(152)
 }
 for(const key of Object.keys(sequence[0]))delete temp[key]
}
