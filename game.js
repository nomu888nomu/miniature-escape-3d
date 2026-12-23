'use strict'
scene.add(cam)
const hand=G(cam)
const mini=new T.Scene(),eye=new T.OrthographicCamera(-.683,.683,.683,-.683,.01,12)
const mr=new T.WebGLRenderer({alpha:true,antialias:true})
mini.add(new T.HemisphereLight(0xffffff,0xffddbc,2.1))
let softbox=new T.DirectionalLight(0xfff2e3,2);softbox.position.set(-2,5,4);mini.add(softbox)
eye.position.set(0,.88,5);eye.lookAt(0,0,0);mr.setSize(424,424,false)
function resetScene(){
 let geometries=new Set,materials=new Set
 function collect(a){
  a.traverse(m=>{if(m.geometry)geometries.add(m.geometry)
   if(m.material)for(let v of [m.material].flat())materials.add(v)})
  a.removeFromParent()}
 for(let a of [...world.children,...hand.children,...Object.values(tools||{})])collect(a)
 for(let v of geometries)v.dispose()
 for(let v of materials){if(v.map)v.map.dispose();v.dispose()}
 S={};P={};rooms=[];items={};steps=[];f={};temp={};details={};locks={};doors={};motions={};reactors=[];roomNames=[];tools={};held={}
 roomIndex=0;view=zoom=sel=preview=other=opened='';hand.visible=false;busy=false
 world.rotation.set(0,0,0);world.updateMatrixWorld(true)}
function loadStage(k,resume=true){
 resetScene();stage=k;elfLine=""
 const saved=resume&&ledger.saves[k]
 if(saved){f=saved.f;roomIndex=saved.roomIndex;sel=saved.sel||''}
 f.$codes??={}
 stages[k]()
 for(let [id,it] of Object.entries(items)){
  let a=tools[id]=G(mini);it.build(a);a.visible=false
  let u=held[id]=a.clone();hand.add(u);u.traverse(m=>{m.castShadow=m.receiveShadow=false})
 }
 for(let [id,l] of Object.entries(locks))f.$codes[id]??=l.list.map(()=>0)
 if(!rooms[roomIndex])roomIndex=0
 bagPage=itemPage(sel);screenMode('play');music(k);sync()}
function save(){
 if(mode!=='play'||!stage)return
 ledger.saves[stage]={roomIndex,sel,f,time:Date.now()};persist()}
function inventory(){
 return Object.keys(items).filter(k=>f[k]&&steps.some(r=>!f[r.id]&&(r.tool===k||r.pair?.includes(k)))||
  f[k]&&!steps.some(r=>r.tool===k||r.pair?.includes(k)))}
function ready(r){return (!r.open||temp[r.open])&&r.need.every(x=>!!f[x])}
function sync(){
 for(let [id,l] of Object.entries(locks))
  l.list.forEach((b,j)=>b.children.forEach((a,k)=>a.visible=k===f.$codes[id][j]))
 for(let fn of reactors)fn()
 for(let [id,d] of Object.entries(doors))d.hinge.rotation.y=opened===id?-1.441:0
 if(!inventory().includes(sel))sel=''
 showGameUI();save();update()}
function look(id='',z=''){
 if(view!==id)temp={}
 view=id;zoom=z;elfLine="";sync()}
function goBack(){
 if(busy||mode!=='play'||dialog.open)return
 if(!view&&roomIndex>0)roomIndex--
 look(zoom?view:'');note(369,.064)}
let raf=0
function draw(){
 raf=0
 if(mode==='list')return
 let s=S[view],d=details[zoom],play=mode==='play'
 if(play){
  rooms.forEach((p,i)=>p.visible=i===roomIndex)
  for(let [id,a] of Object.entries(S))a.p.visible=!s||view===id
 }
 let rot=s?s.p.rotation.y:pi/4,along=d?rot:s?rot+(pi/4-rot)*.52:rot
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
 let w=Math.max(1,cv.clientWidth),h=Math.max(1,cv.clientHeight)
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
 sel=id;bagPage=itemPage(id);elfLine='手に入ったね。|We got it.';sync();inspect(id,true);note(831,.23)}
const wait=ms=>new Promise(r=>setTimeout(r,ms))
async function combine(){
 if(!preview||!other||busy)return
 let r=steps.find(a=>a.type==='mix'&&!f[a.id]&&ready(a)&&a.pair.includes(preview)&&a.pair.includes(other))
 if(!r){sayIn(dialog,'このふたつは、うまく合わないみたい。|These two don’t seem to fit together.');return deny()}
 busy=true
 const a=tools[preview],add=tools[other].clone()
 add.visible=true;add.scale.setScalar(.54);add.rotation.y=.24
 spin=0;a.add(add)
 add.position.set(.289,.236,.35);renderTool();await wait(212)
 add.position.set(.095,.122,.405);renderTool();await wait(186);a.remove(add)
 f[r.id]=true;busy=false;gain(r.id)}
mr.domElement.onclick=combine
function deny(){note(165,.104)}
async function animateUse(r,target){
 const {tool,fx}=r
 if(!tool||!fx||!['key','turn','wipe','pour','cut','hit'].includes(fx))return
 const a=held[tool];hand.visible=a.visible=true
 const v=cam.worldToLocal(target.getWorldPosition(new T.Vector3()))
 const size=Math.min(cam.right*2,cam.top*2)*.294
 if(fx==='key')v.y-=.085
 if(fx==='turn'&&doors[r.at])v.y-=.129
 for(let j=0;j<3;j++){
  let dx=0,dy=0,rx=-.19,ry=.22,rz=0
  switch(fx){
   case 'wipe':dx=(j-1)*.67;dy=j*.075;rz=.22*j;break
   case 'pour':dy=.394;dx=.233;rz=j*.647;break
   case 'cut':dx=(j-1)*.34;rz=.3*(j%2);break
   case 'key':dx=j?-.371:-.655;ry=.643;rx=j===2?1.51:0;break
   case 'turn':rz=j===2?-.87:-.084;dx=.348*Math.sin(rz);dy=-.358*Math.cos(rz)-(j?0:.24);break
   case 'hit':dy=j===1?.142:.518;rz=j===1?-.224:-.92;break}
  a.position.set(v.x+size*dx,v.y+size*dy,-3)
  a.rotation.set(rx,ry,rz);a.scale.setScalar(size)
  update();await wait(172)}
 hand.visible=a.visible=false}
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
  sync();note(830,.27);await wait(500);look(view);await wait(159)}
 if(r.drawer)temp[r.drawer]=true
 elfLine=r.type==='lock'?'開いたね！|It opened!':'うまくいったね。|That worked.'
 if(r.type==='pick'){busy=false;gain(r.id);return}
 sync()
 if(r.type==='lock'||r.drawer){note(987,.212);await wait(115)}
 busy=false}
function press(index){
 let l=locks[zoom],r=steps.find(s=>s.id===zoom);if(index==null||!l||!r||f[r.id])return
 let arr=f.$codes[zoom],count=l.list[index].children.length
 arr[index]=(arr[index]+1)%count
 note(l.kind==='note'?[294,349,440,523][arr[index]]:451+arr[index]*43,l.kind==='note'?.35:.084)
 if(arr.join('')===r.answer)return achieve(r)
 sync()}

function rayPick(x,y){
 rays.setFromCamera({x,y},cam)
 for(let {object:q} of rays.intersectObject(world,true)){
  let hit={at:'',ids:[]},ok=true
  for(;q&&q!==world;q=q.parent){
   if(!q.visible){ok=false;break}
   if(q.name)hit.ids.push(q.name)
   if(S[q.name]?.p===q)hit.at=q.name
   for(let k of ['pad','pick','clue','index','flip'])hit[k]??=q.userData[k]}
  if(ok&&hit.at)return hit
 }
 return null}
function hit(h){
 if(busy||dialog.open||mode!=='play')return
 speak('')
 if(!h)return
 let {at,ids,pad,pick,clue:detailId,index,flip}=h,d=doors[at]
 if(!view){
  if(d&&f[d.step.id])return pass(d.step)
  note(462,.064);return look(at)}
 if(at!==view)return
 if(zoom)return pad===zoom?press(index):undefined
 if(pick){let r=steps.find(x=>x.id===pick);if(r&&!f[pick]&&ready(r))return achieve(r)}
 if(pad){
  let l=steps.find(x=>x.id===pad)
  if(!l||f[pad])return
  if(!ready(l))return deny()
  note(629,.07);return look(at,pad)}
 if(d){
  let r=d.step
  if(f[r.id])return pass(r)
  if(r.tool&&!ids.includes(d.lock.name))return deny()
  return achieve(r,d.lock)}
 let active=steps.filter(r=>r.at===at&&!f[r.id]&&ready(r)&&(r.type==='act'||r.type==='use'))
 let direct=active.filter(r=>r.target&&ids.includes(r.target))
 let r=direct.find(r=>r.tool&&r.tool===sel)||direct.find(r=>!r.tool)
 if(r)return achieve(r,P[r.target])
 const reason=orderComment(h)
 if(reason){speak(reason);return deny()}
 if(flip&&(!motions[flip].requires||f[motions[flip].requires])){
  temp[flip]=!temp[flip];note(temp[flip]?456:361,.079);sync();return}
 if(detailId)return look(at,detailId)
 r=active.find(r=>!r.target&&sel&&r.tool===sel)||active.find(r=>!r.target&&!r.tool)
 if(r)return achieve(r,{getWorldPosition:v=>S[at].p.localToWorld(v.set(0,S[at].y,0))})
 if(direct.length||flip||sel){if(sel)speak('ここには合わないみたい。|It doesn’t seem to fit here.');deny()}}
let touch=null
cv.onpointerdown=e=>{
 if(busy||mode!=='play'||!e.isPrimary)return
 touch=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)}
cv.onpointercancel=()=>touch=null
cv.onpointerup=e=>{
 if(!e.isPrimary||!touch||busy)return
 let [x,y]=touch;touch=null
 if(Math.hypot(x-e.clientX,y-e.clientY)>16)return
 let rect=cv.getBoundingClientRect()
 const point=(a,b)=>rayPick(2*(e.clientX-rect.left+a)/rect.width-1,1-2*(e.clientY-rect.top+b)/rect.height)
 let h=point(0,0)
 if(!zoom&&view){
  const important=q=>q&&(q.pick||q.pad||q.clue||q.flip||orderComment(q)||q.ids.includes(doors[view]?.lock.name)||steps.some(r=>r.target&&q.ids.includes(r.target)&&!f[r.id]&&ready(r)))
  if(!important(h))outer:for(let dist of [5,10,15])for(let j=0;j<8;j++){
   let q=point(dist*Math.cos(j*pi/4),dist*Math.sin(j*pi/4))
   if(important(q)){h=q;break outer}}
 }
 hit(h)}
new ResizeObserver(resize).observe($('#theatre'))
document.addEventListener('visibilitychange',()=>{if(document.hidden)save();audio()?.pause(document.hidden)})
window.addEventListener('pagehide',save)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dialog.open&&!busy){
 if(mode==='play'&&(view||roomIndex))goBack();else if(mode!=='home')home()}})
home()
