'use strict'
scene.add(cam)
const mini=new T.Scene(),eye=new T.OrthographicCamera(-.683,.683,.683,-.683,.01,12)
const mr=new T.WebGLRenderer({alpha:true,antialias:true})
mini.add(new T.HemisphereLight(0xffffff,0xffddbc,2.1))
let softbox=new T.DirectionalLight(0xfff2e3,2);softbox.position.set(-2,5,4);mini.add(softbox)
eye.position.set(0,.88,5);eye.lookAt(0,0,0);mr.setSize(424,424,false)
function resetScene(){
 unpin();album=[];photoIndex=0
 let geometries=new Set,materials=new Set
 function collect(a){
  a.traverse(m=>{if(m.geometry)geometries.add(m.geometry)
   if(m.material)for(let v of [m.material].flat())materials.add(v)})
  a.removeFromParent()}
 for(let a of [...world.children,...Object.values(tools||{}),...Object.values(held||{})])collect(a)
 for(let v of geometries)v.dispose()
 for(let v of materials){if(v.map)v.map.dispose();v.dispose()}
 S={};P={};rooms=[];items={};steps=[];f={};temp={};details={};locks={};doors={};motions={};reactors=[];roomNames=[];tools={};held={}
 roomIndex=0;view=zoom=sel=preview=other=opened='';busy=false;inspection.hidden=true;header.inert=false;cv.inert=false
 world.rotation.set(0,0,0);world.updateMatrixWorld(true)}
function loadStage(k,resume=true){
 resetScene();stage=k;elfLine=""
 const saved=resume&&ledger.saves[k]
 if(saved){album=saved.album||[];f=saved.f;roomIndex=saved.roomIndex;sel=saved.sel||''}
 f.$codes??={}
 stages[k]()
 protectClues()
 for(const r of steps)if(r.type==='pick'&&!focusOf(r.node))throw Error('Missing pickup close-up '+r.id)
 for(let [id,it] of Object.entries(items)){
  let a=tools[id]=G(mini);it.build(a);a.visible=false
  held[id]=a.clone()
 }
 for(let [id,l] of Object.entries(locks))f.$codes[id]??=l.list.map(()=>0)
 if(!rooms[roomIndex])roomIndex=0
 bagPage=itemPage(sel);screenMode('play');music(k);sync()}
function save(){
 if(mode!=='play'||!stage)return
 ledger.saves[stage]={roomIndex,sel:preview?'':sel,f,album,time:Date.now()};persist()}
// A clue can only leave the player’s hands after all its puzzles.
// Collect after registering steps, so reversing author order is safe.
function protectClues(){
 for(const clue of steps.filter(r=>r.clueItem)){
  if(!items[clue.clueItem])throw Error('Missing clue item: '+clue.clueItem)
  for(const r of steps){
   if(r.tool!==clue.clueItem&&!r.pair?.includes(clue.clueItem))continue
   if(!r.need.includes(clue.id))r.need.push(clue.id)
  }
 }
}
function inventory(){
 return Object.keys(items).filter(k=>{
  if(!f[k])return false
  const uses=steps.filter(r=>r.tool===k||r.pair?.includes(k)||r.clueItem===k)
  return !uses.length||uses.some(r=>!f[r.id])
 })}
function ready(r){return (!r.open||temp[r.open])&&r.need.every(x=>!!f[x])}
function applyPositions(){
 for(let [id,l] of Object.entries(locks))
  l.list.forEach((b,j)=>b.children.forEach((a,k)=>a.visible=k===f.$codes[id][j]))
 for(let fn of reactors)fn()
 for(let [id,d] of Object.entries(doors))d.hinge.rotation.y=opened===id?-1.441:0
}
function sync(){
 applyPositions()
 if(!inventory().includes(sel))sel=''
 showGameUI();save();update()}
function look(id='',z=''){
 if(view!==id||z!==zoom)unpin()
 if(view!==id||zoom!==z)temp={}
 view=id;zoom=z;elfLine="";sync()}
function goBack(){
 if(busy||mode!=='play'||dialog.open)return
 if(preview)return releaseItem()
 if(!view&&roomIndex>0)roomIndex--
 look(zoom?view:'');note(369,.064)}
let raf=0
function draw(square=false){
 raf=0
 if(mode==='list')return
 let s=S[view],d=details[zoom],play=mode==='play'
 if(play){
  rooms.forEach((p,i)=>p.visible=i===roomIndex)
  for(let [id,a] of Object.entries(S))a.p.visible=!s||view===id
 }
 let rot=s?s.p.rotation.y:pi/4,along=d?rot:s?s.along??(rot+(pi/4-rot)*.52):rot
 let tilt=d?d.tilt:s?s.tilt:.522,span=d?d.size:s?s.size:13.82
 let center=new T.Vector3(0,2.736,0)
 if(d){
  center.set(0,0,0)
  for(let p=d.node;p&&p!==world;p=p.parent){p.updateMatrix();center.applyMatrix4(p.matrix)}
  if(d.node!==world){let dir=new T.Vector3(0,0,1)
   for(let p=d.node;p&&p!==world;p=p.parent)dir.applyQuaternion(p.quaternion)
   if(Math.hypot(dir.x,dir.z)>.001)along=Math.atan2(dir.x,dir.z)}
 }else if(s){
  center.set(s.p.position.x,s.y,s.p.position.z)
  if(s.offset)center.add(new T.Vector3(0,0,s.offset).applyAxisAngle(new T.Vector3(0,1,0),rot))}
 if(!play){span=artFrame.span;tilt=artFrame.tilt;center.set(0,artFrame.y,0);along=artFrame.rot}
 world.rotation.y=-along
 const dest=center.clone().applyQuaternion(world.quaternion)
 cam.position.copy(dest);cam.position.y+=27*Math.sin(tilt);cam.position.z+=27*Math.cos(tilt);cam.lookAt(dest)
 let w=square===true?600:Math.max(1,cv.clientWidth),h=square===true?600:Math.max(1,cv.clientHeight)
 let ratio=locks[zoom]&&locks[zoom].kind!=='grid'?.5:s?1:play?.91:artFrame.ratio
 let k=Math.max(span/w,span*ratio/h)
 Object.assign(cam,{left:-w*k/2,right:w*k/2,top:h*k/2,bottom:-h*k/2})
 cam.updateProjectionMatrix()
 renderer.render(scene,cam)
 if(preview)renderTool()}
function update(){if(!raf)raf=requestAnimationFrame(draw)}
function resize(){
 if(!cv.clientWidth||!cv.clientHeight)return
 renderer.setPixelRatio(Math.min(Math.max(1.25,window.devicePixelRatio),2))
 renderer.setSize(cv.clientWidth,cv.clientHeight,false);update()}
function renderTool(){
 let a=tools[preview];a.visible=true;a.rotation.y=spin-.29
 mr.render(mini,eye);a.visible=false}
function icon(k){
 if(!items[k].src){
  let a=tools[k];a.rotation.y=-.27;a.visible=true
  mr.render(mini,eye);items[k].src=mr.domElement.toDataURL();a.visible=false}
 return items[k].src}
function clearStage(){
 let k=stage;ledger.won[k]=true;delete ledger.saves[k];persist()
 resetScene();screenMode('end');buildArt(k);showFinish();note(1046,.44);update()}
function gain(id){
 sel='';bagPage=itemPage(id);sync();inspect(id,true);note(831,.23)}
const wait=ms=>new Promise(r=>setTimeout(r,ms))
function backFacing(){return Math.abs(Math.round(spin/pi))%2===1}
async function combine(){
 if(!preview||!other||busy)return
 let r=steps.find(a=>a.type==='mix'&&!f[a.id]&&ready(a)&&a.pair.includes(preview)&&a.pair.includes(other))
 if(!r){speak('このふたつは、うまく合わないみたい。|These two don’t seem to fit together.');return deny()}
 const mount=r.mount
 if(mount&&preview!==mount.base){
  speak('取り付ける先のほうを拡大してみよう。|Open the item you want to fit this into first.');return deny()}
 const rear=mount?.face==='back'
 if(mount&&backFacing()!==rear){
  speak('この面には取り付ける場所がないね。裏返してみよう。|There’s no fitting on this side. Try flipping it over.');return deny()}
 busy=true
 // Keep the same physical orientation when combining parts in reverse order.
 const wiping=r.fx==='wipe'
 if(wiping||r.assembly)[preview,other]=r.pair
 const a=tools[preview],add=tools[other].clone()
 add.visible=true;add.scale.setScalar(mount?.scale??.54)
 add.rotation.y=rear?pi:0
 spin=rear?pi:0;a.add(add)
 if(wiping){
  for(const dx of [-.29,.024,.317]){
   add.position.set(dx,.09-dx*.38,.132);add.rotation.z=dx;renderTool();await wait(156)}
 }else if(r.assembly==='lash'||r.assembly==='spar'){
  const rope=r.assembly==='lash'
  add.scale.setScalar(1);add.rotation.y=0
  for(const step of [0,1,2]){
   if(rope){
    add.scale.setScalar(.49);add.position.set(.286-.232*step,.344-.326*step,.181)
   }else add.position.set(0,-.485,.29-.145*step)
   renderTool();await wait(148)
  }
 }else if(r.assembly==='seal'){
  add.scale.setScalar(1);add.rotation.y=0
  for(const y of [.489,.273]){add.position.set(0,y,0);renderTool();await wait(170)}
 }else if(r.assembly){
  const rod=r.assembly==='rod'
  if(rod){a.scale.setScalar(.752);a.position.y=.147}
  add.scale.setScalar(rod ? .397/.752 : r.assembly==='globe'?1:.83);add.rotation.y=0
  for(const depth of [.39,0]){
   add.position.set(0,rod?(-.298-.147)/.752:0,depth);renderTool();await wait(192)}
  a.scale.setScalar(1);a.position.y=0
 }else{
  const [x,y,z]=mount?.position??[.095,.122,.405]
  add.position.set(mount?x:.289,mount?y:.236,mount?z+(rear?-.32:.32):.35);renderTool();await wait(212)
  add.position.set(x,y,z);renderTool();await wait(186)
 }
 a.remove(add)
 f[r.id]=true;busy=false;gain(r.id)
 if(rear){spin=pi;renderTool()}}
function deny(){note(165,.104)}
// The prop lives in the receiving part's local coordinates. Its actual
// working end stays on that axis through approach, insertion and turning.
async function animateUse(r,target){
 if(!r.fit)return
 const {anchor,pose,scale=1,frames,delay=158}=r.fit
 const socket=anchor||target,prop=held[r.tool]
 const rig=G(socket);rig.scale.setScalar(scale);rig.add(prop)
 prop.visible=true;prop.rotation.set(0,0,0);prop.position.set(0,0,0)
 if(pose)pose(prop)
 try{
  for(const [z,angle=0,x=0,y=0] of frames){
   rig.position.set(x,y,z);rig.rotation.z=angle
   update();await wait(delay)
  }
 }finally{prop.visible=false;prop.removeFromParent();rig.removeFromParent()}
}
async function pass(r){
 busy=true;opened=r.at;note(327);sync();await wait(289);opened=''
 if(roomIndex===rooms.length-1){clearStage();return}
 roomIndex++;look();busy=false}
async function achieve(r,target){
 if(busy||!ready(r)||r.tool&&sel!==r.tool)return deny()
 busy=true
 if(r.hz){for(let freq of [r.hz].flat()){note(freq,.27);if(Array.isArray(r.hz))await wait(114)}}else note(574)
 if(r.type==='use'||r.type==='go')await animateUse(r,target)
 if(r.sceneFx)await r.sceneFx()
 f[r.id]=true
 if(r.tool)sel=''
 if(r.type==='go')return pass(r)
 if(r.type==='lock'){
  sync();note(830,.27);await wait(500);look(view,focusOf(P[r.drawer])||'');await wait(159)}
 if(r.leaveDetail)look(view)
 if(r.drawer){
  const close=focusOf(P[r.drawer])
  if(close&&zoom!==close){look(view,close);await wait(139)}
  temp[r.drawer]=true
 }
 elfLine=r.comment||(r.type==='lock'?'開いたね！|It opened!':'うまくいったね。|That worked.')
 if(r.type==='pick'){busy=false;gain(r.id);return}
 sync()
 if(r.type==='lock'||r.drawer){note(987,.212);await wait(115)}
 busy=false}
function matchingAnswer(panel){
 const code=f.$codes[panel].join('')
 return locks[panel].routes.find(route=>!f[route.id]&&ready(route)&&code===route.answer)
}
function press(index){
 let l=locks[zoom];if(busy||index==null||!l||!l.list[index])return
 let arr=f.$codes[zoom],count=l.list[index].children.length
 arr[index]=(arr[index]+1)%count
 note(l.kind==='note'?[294,349,440,523][arr[index]]:451+arr[index]*43,l.kind==='note'?.35:.084)
 // The tumblers belong to the panel. Each answer unlocks just one drawer, once.
 const match=matchingAnswer(zoom)
 if(match)return achieve(match)
 sync()}

function rayPick(x,y){
 rays.setFromCamera({x,y},cam)
 for(let {object:q} of rays.intersectObject(view?S[view].p:rooms[roomIndex],true)){
  let hit={at:'',ids:[]},ok=true
  for(;q&&q!==world;q=q.parent){
   if(!q.visible){ok=false;break}
   if(q.name)hit.ids.push(q.name)
   if(S[q.name]?.p===q)hit.at=q.name
   for(let k of ['pad','pick','clue','index','flip','focus'])hit[k]??=q.userData[k]}
  if(ok&&hit.at)return hit
 }
 return null}
function focusOf(node){for(let p=node;p;p=p.parent)if(p.userData.focus)return p.userData.focus}
function hit(h){
 if(busy||preview||dialog.open||mode!=='play')return
 speak('')
 if(!h)return
 let {at,ids,pad,pick,clue:detailId,index,flip}=h,d=doors[at]
 if(!view){
  if(d&&f[d.step.id])return pass(d.step)
  note(462,.064);return look(at)}
 if(at!==view)return
 if(locks[zoom])return pad===zoom?press(index):undefined
 if(!zoom&&h.focus)return look(view,h.focus)
 if(zoom&&(!details[zoom]?.interactive||h.focus!==zoom))return
 if(!zoom&&(pick||flip))return
 if(pick){let r=steps.find(x=>x.id===pick);if(r&&!f[pick]&&ready(r))return achieve(r)}
 // The front, handle and lining belong to the same open container.
 if(flip&&temp[flip]){
  const inside=steps.find(r=>r.at===at&&r.type==='pick'&&r.open===flip&&!f[r.id]&&ready(r))
  if(inside)return achieve(inside)
 }
 if(pad){
  const l=locks[pad]
  if(!l)return
  if(!l.routes.some(route=>f[route.id]||ready(route))){speak('まだ開いていないね。|It’s still covered.');return deny()}
  note(629,.07);look(at,pad)
  // A later mechanism may have enabled the combination that was left on the panel.
  const match=matchingAnswer(pad)
  if(match)return achieve(match)
  return}
 if(d){
  let r=d.step
  if(f[r.id])return pass(r)
  if(r.tool&&!ids.includes(d.lock.name))return deny()
  if(r.tool&&sel!==r.tool){speak('ここには鍵がかかっているね。|It’s locked.');return deny()}
  return achieve(r,d.lock)}
 let active=steps.filter(r=>r.at===at&&!f[r.id]&&ready(r)&&(r.type==='act'||r.type==='use'))
 let direct=active.filter(r=>r.target&&ids.includes(r.target))
 let r=direct.find(r=>r.tool&&r.tool===sel)||direct.find(r=>!r.tool)
 if(r)return achieve(r,P[r.target])
 const reason=orderComment(h)
 if(reason){speak(reason);return deny()}
 if(flip&&(!motions[flip].requires||f[motions[flip].requires])){
  temp[flip]=!temp[flip];note(temp[flip]?456:361,.079);sync();return}
 if(detailId&&!zoom)return look(at,detailId)
 r=active.find(r=>!r.target&&sel&&r.tool===sel)||active.find(r=>!r.target&&!r.tool)
 if(r)return achieve(r,{getWorldPosition:v=>S[at].p.localToWorld(v.set(0,S[at].y,0))})
 if(direct.length||flip||sel){if(sel)speak('ここには合わないみたい。|It doesn’t seem to fit here.');deny()}}
let touch=null
cv.onpointerdown=e=>{
 if(busy||preview||mode!=='play'||!e.isPrimary)return
 touch=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)}
cv.onpointercancel=()=>touch=null
cv.onpointerup=e=>{
 if(!e.isPrimary||!touch||busy)return
 let [x,y]=touch;touch=null
 if(Math.hypot(x-e.clientX,y-e.clientY)>16)return
 const rect=cv.getBoundingClientRect()
 hit(touchTarget(e.clientX-rect.left,e.clientY-rect.top))}
function touchTarget(x,y){
 const {width:w,height:h}=cv.getBoundingClientRect()
 const point=(a,b)=>rayPick(2*(x+a)/w-1,1-2*(y+b)/h)
 const h0=point(0,0)
 if(!view||zoom&&!details[zoom]?.interactive)return h0
 // Never promote a nearby control over another physical touch target.
 const precise=h=>h&&(h.pick||h.clue||h.flip||h.pad||h.ids.includes(doors[view]?.lock.name)||
  steps.some(r=>r.target&&h.ids.includes(r.target)))
 if(precise(h0))return h0
 if(!zoom&&(!h0||h0.at===view&&h0.ids.length===1)){
  let best=Infinity,near
  for(const r of steps){
   if(r.type!=='lock'||r.at!==view||r.panel!==r.id)continue
   const p=locks[r.id].p,v=p.getWorldPosition(new T.Vector3()).project(cam)
   const dx=x-(1+v.x)*w/2,dy=y-(1-v.y)*h/2
   const worldToPx=w/(cam.right-cam.left)
   const hw=Math.max(26,.232*worldToPx+10),hh=Math.max(22,(r.kind==='grid'?.232:.116)*worldToPx+10)
   const d=(dx/hw)**2+(dy/hh)**2
   if(d<1&&d<best&&point(-dx,-dy)?.pad===r.id){best=d;near={at:view,ids:[r.id,view],pad:r.id}}
  }
  if(near)return near
 }
 for(const dist of [5,10,14])for(let j=0;j<8;j++){
  const q=point(dist*Math.cos(j*pi/4),dist*Math.sin(j*pi/4))
  if(q?.at===view&&!q.pad&&(!zoom||q.focus===zoom)&&precise(q))return q
 }
 return h0
}
new ResizeObserver(resize).observe($('#theatre'))
document.addEventListener('visibilitychange',()=>{if(document.hidden)save();audio()?.pause(document.hidden)})
window.addEventListener('pagehide',save)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dialog.open&&!busy){
 if(mode==='play'&&(preview||view||roomIndex))goBack();else if(mode!=='home')home()}})
home()
