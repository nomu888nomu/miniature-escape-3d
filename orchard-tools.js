'use strict'
// All drivers are modelled with their working end at the origin.
// +Z runs to the handle. Only the inventory tilts them for display.
function orchardKeys(define=item){
 function key(p,c,star){
  const q=G(p,-.512,0,0);q.rotation.y=pi/2
  D(q,c,0,0,.37,.043,.738)
  for(const z of [.286,.32,.635,.704])D(q,c,0,0,z,.069,.022)
  B(q,c,0,-.053,.097,.058,.132,.157,.008)
  for(const z of [.043,.142])B(q,c,0,-.113,z,.056,.056,.043,.009)
  const bow=G(q,0,0,.855);bow.rotation.y=-pi/2
  ring(bow,c,0,0,0,.157,.038)
  for(const j of [-1,1])A(bow,c,0,j*.153,0,.051)
  if(star)orchardSymbol(bow,1,0,0,0,.121,c)
  else{D(bow,0x347d75,0,0,0,.088,.051);ring(bow,c,0,0,.014,.094,.017)}
 }
 define('passKey','温室の鍵|Greenhouse key',p=>key(p,brass,false))
 define('exitKey','果樹園の鍵|Orchard key',p=>key(p,0xd5e2ed,true))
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

// Cutout silhouettes for carved wood, printed seals and enamel buttons.
function orchardSymbol(p,k,x,y,z,r,c){
 const a=G(p,x,y,z);a.scale.setScalar(r)
 const shape=xy=>solid(a,c,xy,0,0,0,.09,.012)
 if(k===0){
  for(const j of [-1,1])A(a,c,j*.29,-.139,.049,.554,.672,.088).rotation.z=-j*.16
  B(a,c,-.051,.52,.045,.127,.58,.132).rotation.z=.26
  A(a,c,.264,.674,.061,.34,.15,.088).rotation.z=.48
 }else if(k===1){
  shape([[-.64,-.45],[-.61,.041],[-.44,.417],[-.068,.687],[.753,.874],[.651,.107],[.419,-.327],[.108,-.535],[-.32,-.597],[.319,.333],[-.539,-.538],[-.764,-.865],[-.865,-.737]])
 }else if(k===2){
  shape([[-.237,-.091],[-.31,-.68],[-.232,-.811],[.232,-.811],[.31,-.68],[.237,-.091]])
  shape([[-.927,.027],[-.854,.355],[-.623,.628],[-.314,.809],[0,.845],[.314,.809],[.623,.628],[.854,.355],[.927,.027]])
 }else{
  shape([[-.548,.053],[-.52,-.317],[-.366,-.623],[0,-.948],[.366,-.623],[.52,-.317],[.548,.053]])
  shape([[-.724,.174],[-.68,.39],[-.409,.63],[-.077,.684],[.051,.936],[.192,.916],[.165,.654],[.471,.585],[.672,.408],[.724,.174]])
 }
 return a
}
function orchardExtras(){
 orchardKeys()
 item('robin','青い小鳥の木彫り|Wooden bluebird',p=>{
  A(p,0x22648e,0,-.065,0,.31,.279,.274)
  A(p,0xffdea6,0,-.116,.154,.253,.209,.158)
  A(p,0x3486ab,0,.193,.069,.258,.239,.249)
  for(let j of [-1,1]){
   A(p,ink,j*.118,.217,.288,.037)
   A(p,white,j*.123,.231,.31,.013)
   A(p,0x1c4c78,j*.266,-.044,-.041,.083,.154,.257).rotation.x=.34
   A(p,butter,j*.116,-.354,.05,.065,.042,.101)
  }
  C(p,0xef9436,0,.145,.326,.008,.201,.077).rotation.x=pi/2
  A(p,0x245278,0,.01,-.311,.165,.071,.202).rotation.x=.521
 })
 item('valve','蛇口のハンドル|Tap wheel',p=>{const a=G(p);a.scale.setScalar(1.39);buildTapWheel(a)})
 item('napkin','格子のナプキン|Checked napkin',p=>{
  for(const j of [-1,0,1])B(p,white,j*.024,j*.067,0,.839,.087,.52,.04)
  for(let j=-3;j<=3;j++)B(p,0xc44636,j*.115,.111,0,.034,.006,.5)
  for(let j=-2;j<=2;j++)B(p,0xb8352a,0,.115,j*.1,.81,.006,.023)
  B(p,0x368265,0,0,0,.141,.251,.551,.019)
  bloom(p,0,0,.285,.106,cream)
 })
}
// An interactive detail view uses the normal scene's hit targets, including movable parts.
function closeView(at,id,root,size,tilt){
 clue(at,root,size,tilt)
 details[id].interactive=true
 root.userData.focus=id
}
function orchardFixtures(){
 const groove=P.grove
 closeView('hutch','grove',groove,3.24,.189)
 const disk=show(G(P.groveSlot,0,0,.011),()=>f.diskIn)
 disk.scale.setScalar(.41);items.medal.build(disk)
 hitbox(P.groveSlot,0,0,.014,.514,.514,.116)
 const bird=show(G(P.birdSeat,0,.197,0),()=>f.birdIn)
 bird.scale.setScalar(.5);items.robin.build(bird)
 hitbox(P.birdSeat,0,.12,0,.489,.457,.41)
 orchardFountain()
}
function waterArc(p,start,end){
 const group=G(p)
 const mid=start.map((v,j)=>v*.45+end[j]*.55)
 mid[1]+=.098
 line(group,0x6fc6e7,[start,mid,end],.024)
 for(let i=-2;i<=2;i++)A(group,0x97d9e2,end[0]+i*.043,end[1]+.023*(i*i%3),end[2]+.037*Math.cos(i*2),.023,.035,.023)
 return group
}
function orchardFountain(){
 const place=P.waterSpot
 detail('fountain','tapClose',place,0,.95,0,3.18,.224)
 details.tapClose.interactive=true
 S.fountain.p.userData.focus='tapClose'
 hitbox(place,0,.127,0,1.01,.32,.781)
 const can=show(G(place,0,.342,0),()=>f.canIn&&!f.fullCan)
 can.scale.setScalar(1.06);items.can.build(can)
 const liquid=C(can,0x51bfda,0,.142,0,.18,.024)
 react(()=>{liquid.visible=!!(temp.flow||f.filled);liquid.position.y=f.filled?.164:(temp.flow||0)*.195-.064})
 const flow=show(G(place),()=>!!temp.flow)
 C(flow,0x65c3dc,0,.917,0,.034,.991)
 C(flow,0xc0f4ff,.022,.917,.022,.007,.991)
 const plant=G(P.soil,0,0,0)
 hitbox(P.soil,0,.054,.089,.76,.249,.49)
 const pour=show(G(plant,.492,.765,.458),()=>!!temp.pourTree)
 items.fullCan.build(pour)
 react(()=>pour.rotation.z=temp.pourTree===2?1.1:.25)
 show(waterArc(plant,[.079,.443,.458],[0,.048,.012]),()=>temp.pourTree===2)
}
async function framesFor(name,states,delay=149){
 for(const value of states){temp[name]=value;sync();await wait(delay)}
 delete temp[name]
}
