'use strict'
function starTower(){
 const deep=0x193356,lapis=0x315479,midnight=0x151f42,ice=0xa3e5dc,teal=0x2d7c83
 const gild=0xe7a74e,pearl=0xfff4dc,shadow=0x19243d,pewter=0x64828d
 const sculpt=(p,x,y,z,r,col)=>polygon(p,col,x,y,z,r,4,.318)
 function arch(p,x,y,z,r,h,col,d){
  const edge=[[-r,0],[r,0]]
  for(let j=0;j<=48;j++)edge.push([r*Math.cos(j*pi/48),h+r*Math.sin(j*pi/48)])
  return solid(p,col,edge,x,y,z,d,.013)
 }
 function chassis(id,name,x,z,angle,width,col,lock,y,size,tilt){
  const [q,tray]=cabinet(1,id,name,x,z,angle,width,col,lock)
  Object.assign(S[id],{y,size,tilt,offset:.395})
  B(q,brass,0,1.914,0,width+.046,.054,1.322,.026)
  B(q,wal,0,1.961,0,width+.081,.061,1.336,.028)
  for(const j of [-1,1]){
   B(q,brass,j*(width/2-.059),1.457,.652,.072,.62,.073)
   const x=j*(width/2-.739)
   sculpt(tray,x,.295,.711,.113,brass)
  }
  return q
 }
 function wheel(parent,x,y,z,n,pitch,col){
  const r=.02*n
  const p=G(parent,x,y,z)
  p.rotation.z=pitch
  ring(p,col,0,0,.054,r-.055,.041)
  D(p,col,0,0,.054,.073,.098)
  for(let t=0;t<6;t++){
   const arm=G(p);arm.rotation.z=t*pi/3
   B(arm,col,0,r*.423,.054,.034,r*.753,.07,.008)
  }
  for(let k=0;k<n;k++){
   const tooth=G(p);tooth.rotation.z=k*2*pi/n
   B(tooth,col,0,r-.011,.054,.056,.082,.098,.012)
  }
  return p
 }
 // The three fittings have separate local axes, all pointing out of the front.
 {
  const q=chassis('tower','星の大時計|Celestial clock',-.84,-3.64,0,3.326,deep,'lightLock',2.555,6.439,.564)
  const housing=G(q,0,1.99,-.566)
  arch(housing,0,0,0,1.489,1.964,deep,.797)
  arch(housing,0,.061,.791,1.434,1.895,brass,.048)
  arch(housing,0,.119,.842,1.369,1.852,lapis,.037)
  arch(housing,0,.162,.88,1.286,1.806,midnight,.047)
  for(let j of [-1,1]){
   C(housing,teal,j*1.46,1.03,.83,.106,1.978)
   for(let y of [.099,.26,1.83,2.008])C(housing,brass,j*1.46,y,.83,.134,.069)
   A(housing,g,j*1.46,2.132,.83,.105)
   for(let k=0;k<5;k++){
    const t=.23+k*.25
    sculpt(housing,j*Math.sin(t)*1.161,1.96+1.16*Math.cos(t),.931,k%2?.055:.081,iv)
   }
  }
  const dial=G(housing,0,1.979,.939)
  D(dial,pewter,0,0,0,1.04,.155)
  ring(dial,brass,0,0,.091,.969,.067)
  D(dial,pearl,0,0,.092,.9,.056)
  ring(dial,g,0,0,.127,.873,.017)
  ring(dial,gild,0,0,.126,.603,.009)
  for(let j=0;j<12;j++){
   const hand=G(dial);hand.rotation.z=j*pi/6
   if(j%3)B(hand,deep,0,.752,.139,.055,.148,.043,.019)
   else solid(hand,deep,[[0,.63],[.063,.742],[0,.849],[-.063,.742]],0,0,.118,.033)
  }
  part(dial,'handsPin',0,0,.171)
  const crest=G(dial,0,1.19,.053)
  for(let j=0;j<12;j++){
   const beam=G(crest);beam.rotation.z=j*pi/6
   B(beam,brass,0,.227,0,.031,.159,.032,.013)
  }
  D(crest,brass,0,0,.029,.174,.065)
  D(crest,cream,0,0,.068,.126,.025)
  const foot=G(housing,0,.445,.989)
  // A pull-out velvet-lined compartment; the winding spindle stays clear.
  B(foot,lapis,0,.054,-.002,1.447,.766,.127,.053)
  B(foot,brass,0,.026,.063,1.37,.638,.046,.026)
  B(foot,shadow,0,.033,.082,1.296,.541,.034)
  let drawer=part(foot,'chimeHatch',0,-.191,-.317)
  trayBox(drawer,1.274,.319,.829,0xad4b66)
  part(drawer,'keyShelf',0,.134,-.072)
  B(drawer,deep,0,.191,.449,1.324,.415,.077,.026)
  rim(drawer,0,.191,.495,1.196,.296,.033,.027,g)
  D(drawer,brass,0,.196,.536,.105,.055)
  D(drawer,deep,0,.201,.571,.08,.021)
  sculpt(drawer,0,.202,.584,.077,cream)
  hitbox(drawer,0,.192,.589,1.308,.413)
  togglePart(drawer,'position','z',-.317,.695,'ringing')
  const gear=part(housing,'gearPin',-1.016,.497,1.004)
  D(gear,deep,0,0,-.039,.333,.071)
  D(gear,steel,0,0,.036,.037,.245)
  ring(gear,g,0,0,-.012,.168,.014)
  hitbox(gear,0,0,.114,.567,.548)
  const installed=show(G(gear,0,0,.063),()=>f.gearIn)
  items.repaired.build(installed);installed.scale.setScalar(.672)
  const second=wheel(housing,-1.016,.957,1.004,9,0,copper)
  D(housing,steel,-1.016,.957,.981,.089,.226)
  react(()=>{
   installed.rotation.z=f.ringing?pi/6:0
   second.rotation.z=f.ringing?-2*pi/9:0
  })
  const spring=part(housing,'towerSpring',1.011,.486,.986)
  D(housing,teal,1.011,.486,.957,.285,.058)
  ring(housing,brass,1.011,.486,.983,.266,.018)
  const pull=part(housing,'chimeLever',1.154,1.467,.992)
  B(pull,brass,0,0,-.032,.281,.625,.089,.039)
  B(pull,ink,0,0,.023,.124,.46,.036)
  const lever=G(pull)
  C(lever,brass,0,0,.132,.037,.232).rotation.x=pi/2
  A(lever,berry,0,0,.248,.148,.104,.099)
  react(()=>lever.position.y=f.ringing?-.18:.165)
  hitbox(pull,0,0,.145,.352,.666,.254)
  const moon=G(housing,-1.162,1.564,.964)
  D(moon,g,0,0,0,.173,.045)
  D(moon,midnight,.068,.047,.032,.148,.023)
  sculpt(moon,.077,.042,.051,.055,pearl)
 }

 // The telescope eyepiece is aligned along the negative barrel axis.
 {
  const q=chassis('scope','天体望遠鏡|Telescope',-3.639,-1.211,pi/2,2.969,teal,'heightLock',2.618,6.577,.51)
  const art=clue('scope',part(q,'cosmos',0,4.06,-.538),3.037)
  for(let [r,h,z,c] of [[1.471,1.621,0,lapis],[1.394,1.555,.066,brass],[1.337,1.485,.127,ice],[1.273,1.435,.179,midnight]]){
   arch(art,0,.111-h,z,r,h,c,.059)
  }
  // Rounded snow banks project out from the lintel at the horizon.
  for(let j of [-1,1]){
   B(art,lapis,j*1.39,-.733,.26,.091,1.706,.134)
   for(let y of [-1.45,.109])B(art,brass,j*1.39,y,.26,.137,.071,.188)
   A(art,0xd8eef1,j*.699,-1.176,.262,.631,.123,.089)
   for(let i=0;i<4;i++){
    const fir=G(art,j*(1.142-.167*i),-1.128,.294)
    const h=[.435,.265,.376,.18][i]
    for(let k=0;k<2;k++){
     const y=h*.283*k,w=h*(k?.218:.366)
     solid(fir,k?0xcdedee:0x519799,[[-w,0],[0,.744*h],[w,0]],0,y,.032*k,.019,.003)
    }
   }
  }
  B(art,ice,0,-1.243,.256,2.718,.105,.213,.051)
  const waiting=show(G(art),()=>!f.focused)
  for(let j=0;j<3;j++){
   const cloud=G(waiting,j===0?-.55:j===1?.497:.024,j===0?.216:j===1?-.206:.72,.294)
   for(let s=-1;s<=1;s++)A(cloud,j===2?0x718cb5:0xa2bad4,.201*s,s?0:.08,0,.212,s?.12:.226,.063)
  }
  const planets=show(G(art),()=>f.focused)
  for(let j=0;j<4;j++){
   const x=(j-1.5)*.615
   const planet=G(planets,x,-.118,.349),r=[.202,.134,.276,.202][j]
   A(planet,palette[j],0,0,0,r,r,r*.536)
   A(planet,cream,-r*.25,r*.37,r*.493,.051,.021,.013).rotation.z=.407
   const count=[3,1,2,4][j]
   for(let k=0;k<count;k++)polygon(planet,0xffda75,0,.415+.207*k,.061,.096)
  }
  const seat=G(q,0,2.006,.19)
  C(seat,wal,0,.038,0,.528,.11,.569)
  C(seat,brass,0,.112,0,.446,.049)
  lathe(seat,lapis,0,.122,0,[[.366,0],[.323,.075],[.112,.197],[.092,.419],[.121,.43],[.121,.536]])
  band(seat,g,0,.366,0,.116,.031)
  const tube=G(seat,0,.683,.04)
  const axis=new T.Vector3(.89,.217,-.405).normalize()
  tube.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),axis)
  D(tube,brass,0,0,0,.193,1.427)
  D(tube,teal,0,0,.382,.233,.794)
  for(let z of [.027,.094,.605,.746])ring(tube,g,0,0,z,.234,.024)
  D(tube,brass,0,0,.783,.286,.144)
  D(tube,ink,0,0,.87,.244,.055)
  D(tube,ice,0,0,.898,.186,.022)
  D(tube,lapis,0,0,-.577,.222,.064)
  const mount=part(tube,'lensMount',0,0,-.848)
  mount.rotation.y=pi
  D(mount,deep,0,0,-.156,.169,.047)
  ring(mount,brass,0,0,-.02,.147,.02)
  const throat=lathe(mount,teal,0,0,0,[[.166,-.14],[.166,-.023],[.124,-.023],[.124,-.14]])
  throat.rotation.x=pi/2
  const glass=show(G(mount,0,0,.053),()=>f.lensIn)
  glass.scale.setScalar(.367);items.optic.build(glass)

  A(glass,white,-.028,.035,.159,.031,.016,.009)
  hitbox(mount,0,0,.056,.487,.468,.201)
  const wheel=part(seat,'knurl',.262,.586,.283)
  D(wheel,lapis,0,0,-.108,.108,.362)
  D(wheel,brass,0,0,.064,.182,.149)
  for(let j=0;j<16;j++){
   const a=j*pi/8
   B(wheel,g,.181*Math.sin(a),.181*Math.cos(a),.066,.034,.047,.122,.015).rotation.z=-a
  }
  D(wheel,teal,0,0,.139,.123,.042)
  D(wheel,brass,0,0,.165,.075,.046)
  hitbox(wheel,0,0,.179,.497,.501,.116)
  B(seat,teal,.166,.487,.026,.094,.266,.279)
 }
 // A back-lit lunar frieze and its projector dock.
 {
  const q=chassis('chart','月の投影台|Moon projector',-3.627,3.147,pi/2,2.525,lapis,'starLock',2.423,5.693,.553)
  const moon=clue('chart',part(q,'phases',0,3.944,-.526),2.832)
  B(moon,deep,0,0,0,2.618,1.807,.161,.069)
  rim(moon,0,0,.081,2.619,1.749,.073,.084,g)
  rim(moon,0,0,.098,2.45,1.578,.023,.049,ice)
  B(moon,midnight,0,0,.103,2.33,1.48,.033)
  for(let j of [-1,1]){
   for(let i=-1;i<=1;i++){
    let x=.336*i
    sculpt(moon,x,.557*j,.137,i?.046:.082,brass)
   }
   for(let k=0;k<3;k++)B(moon,brass,j*.847,.538-k*.049,.129,.531-.132*k,.014,.021)
   for(let k=0;k<3;k++)B(moon,brass,j*.847,-.538+k*.049,.129,.531-.132*k,.014,.021)
   B(moon,teal,1.091*j,-1.197,0,.144,.681,.171)
   C(moon,brass,1.091*j,-1.53,0,.14,.094)
  }
  B(moon,deep,0,-1.567,.031,2.435,.095,.288)
  const lit=show(G(moon),()=>f.lampIn)
  for(let j=0;j<4;j++){
   const x=(j-1.5)*.564
   D(moon,deep,x,0,.143,.222,.044)
   ring(moon,pewter,x,0,.17,.238,.009)
   ring(lit,brass,x,0,.192,.237,.015)
   D(lit,shadow,x,0,.186,.22,.04)
   if(j===1)D(lit,0xffecaa,x,0,.221,.213,.029)
   if(j===0||j===2){
    let half=[]
    for(let i=0;i<=32;i++)half.push([(j?1:-1)*.213*Math.sin(i*pi/32),.213*Math.cos(i*pi/32)])
    solid(lit,0xffecaa,half,x,0,.211,.024,.002)
   }
  }
  const dock=part(q,'lampDock',.533,2.114,.087)
  B(dock,deep,0,-.058,0,1.018,.133,.915,.044)
  rim(dock,0,-.048,.449,1.017,.118,.029,.03,brass)
  for(let j of [-1,1])B(dock,brass,j*.419,.039,0,.053,.082,.819)
  B(dock,wal,0,0,-.351,.841,.094,.127)
  hitbox(dock,0,.039,0,.986,.28,.853)
  const lamp=show(G(dock),()=>f.lampIn)
  lamp.scale.setScalar(.69)
  items.projector.build(lamp)
  fitToBase(lamp)
  part(q,'chartEdge',-.607,1.992,.228)
 }

 // Separate curved shells and gold meridians terminate at the equator.
 {
  const q=spot(1,'globe','地球儀|Globe',1.027,2.376,.676,1.75,5.198,.715)
  const center=1.755,r=.972
  rug(1,1.027,2.376,1.374,1.374,teal)
  shade(q,0,.081,0,2.608,2.608)
  lathe(q,wal,0,.05,0,[[0,0],[.866,0],[.966,.054],[.946,.13],[.796,.193],[.712,.214],[.371,.304],[.281,.395],[.276,.532],[.38,.627],[.488,.665],[.488,.772],[0,.778]])
  for(let [size,y] of [[.931,.124],[.719,.263],[.294,.548],[.501,.761]])band(q,brass,0,y,0,size,.032)
  const lower=G(q,0,center,0)
  const hinge=part(q,'hemisphere',0,center,-r)
  const cap=G(hinge,0,0,r)
  togglePart(hinge,'rotation','x',0,-1.727,'atlasOpen')
  const map=[ // landmasses, relative longitude and latitude in degrees
   [[-88,53],[-58,71],[-34,58],[-44,47],[-27,33],[-52,23],[-39,11],[-52,15],[-61,33],[-81,38]],
   [[-26,72],[-17,79],[-8,65],[-14,54]],
   [[-42,-1],[-22,-4],[-14,-11],[-23,-25],[-31,-43],[-37,-54],[-39,-28],[-49,-16]],
   [[-5,39],[5,48],[14,46],[19,64],[49,71],[90,65],[103,46],[84,34],[72,7],[58,15],[43,6],[27,27],[19,21],[10,36]],
   [[-8,1],[-13,17],[-1,32],[14,28],[29,12],[40,5],[32,1]],
   [[-8,-1],[30,-1],[25,-16],[17,-34],[7,-32],[1,-13]],
   [[66,-14],[87,-12],[91,-31],[81,-39],[70,-34],[67,-26]],
   [[42,-9],[47,-13],[44,-22],[41,-18]]]
  function pos(u,v,d){return [Math.sin(u)*Math.cos(v)*d,Math.sin(v)*d,Math.cos(u)*Math.cos(v)*d]}
  for(let h of [-1,1]){
   const a=h===1?cap:lower
   const sphereHalf=new T.SphereGeometry(r,52,26,0,2*pi,h===1?0:pi/2,pi/2)
   mesh(a,sphereHalf,0x286a91,0,0,0)
   const interior=new T.SphereGeometry(r-.025,40,20,0,2*pi,h===1?0:pi/2,pi/2)
   interior.scale(-1,1,1);mesh(a,interior,deep,0,0,0)
   band(a,brass,0,h*.031,0,r-.005,.029)
   for(let j=0;j<12;j++){
    const points=Array.from({length:19},(_,k)=>pos(j*pi/6,h*k*pi/36,r+.001))
    line(a,0x97bfc5,points,.006)
   }
   for(let k=1;k<=2;k++)band(a,0x97bfc5,0,h*Math.sin(k*pi/6)*r,0,Math.cos(k*pi/6)*r,.007)
   for(let outline of map){
    if(h*outline[0][1]<=0)continue
    const verts=outline.map(([x,y])=>new T.Vector2(x*pi/180,y*pi/180))
    const pts=[]
    function patch(A0,B0,C0,depth){
     if(!depth){
      for(const v of [A0,B0,C0])pts.push(...pos(v.x,v.y,r+.011))
      return
     }
     const mid=(a,b)=>a.clone().lerp(b,.5)
     const u=mid(A0,B0),v=mid(B0,C0),w=mid(C0,A0)
     patch(A0,u,w,depth-1);patch(u,B0,v,depth-1)
     patch(w,v,C0,depth-1);patch(u,v,w,depth-1)
    }
    for(const [a,b,c] of T.ShapeUtils.triangulateShape(verts,[]))patch(verts[a],verts[b],verts[c],3)
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.computeVertexNormals()
    mesh(a,geo,0x89c796,0,0,0)
   }
  }
  C(cap,g,0,r+.029,0,.081,.133)
  A(cap,brass,0,r+.137,0,.135)
  C(lower,0x8f5263,0,-.23,0,.938,.071)
  band(lower,g,0,-.19,0,.856,.019)
  part(lower,'globeShelf',0,-.193,0)
  for(let side of [-1,1]){
   const yoke=G(lower,side*.198,-.022,-r+.002)
   C(yoke,brass,0,0,0,.065,.261).rotation.z=pi/2
  }
  C(lower,brass,0,-.022,-r+.002,.042,.622).rotation.z=pi/2
  const latch=part(lower,'atlasCatch',0,-.248,.973)
  D(latch,brass,0,0,-.064,.256,.122)
  D(latch,teal,0,0,-.011,.222,.027)
  polygon(latch,shadow,0,0,-.022,.188)
  show(polygon(latch,g,0,0,.018,.184),()=>f.atlasOpen)
  hitbox(latch,0,0,.034,.513,.521)
 }
 door(1,'exit',2.928,false,0x2b7b82)
}
