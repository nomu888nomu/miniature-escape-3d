// Run with Node.js, Playwright and Chrome. This uses an isolated browser context.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const url = process.env.GAME_URL || require('node:url').pathToFileURL(require('node:path').join(__dirname, 'index.html')).href

async function testOrchardUi(p){
 const tap=selector=>p.locator(selector).tap()
 const slot=id=>'footer [data-item="'+id+'"]'
 const back=()=>tap('nav button')
 await p.evaluate(()=>{loadStage(1,false);f.seedBag=f.cup=true;look('seat')
  window.baseElements=['footer .inv','footer .bubble','footer .elf','nav button'].map(s=>document.querySelector(s))})
 await tap(slot('seedBag'));await tap(slot('seedBag'))
 for(const [width,height] of [[320,568],[844,390],[1280,750],[390,844]]){
  await p.setViewportSize({width,height})
  const ok=await p.evaluate(()=>{
   const els=[...window.baseElements,...document.querySelectorAll('footer button,#item-view button')]
   return !dialog.open&&preview==='seedBag'&&inspection.querySelectorAll('button').length===3&&
    document.querySelectorAll('.inv').length===1&&footer.querySelector('.bubble').textContent.includes(tr(items.seedBag.name))&&
    els.every(el=>{
     const r=el.getBoundingClientRect(),c=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)
     return el.isConnected&&r.width>=33&&r.height>=33&&r.left>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1&&r.top>=0&&
      (el.matches('img,.inv,.bubble')||el.contains(c))
    })
  })
  assert(ok,'Inspection layout '+width)
  await tap('.examine button:last-child')
 }
 await tap(slot('cup'));await back()
 assert(await p.evaluate(()=>view==='seat'&&!preview&&!sel&&!other&&inspection.hidden&&!ledger.saves[1].sel))
 await p.reload();await p.evaluate(()=>loadStage(1))
 assert(await p.evaluate(()=>inventory().includes('seedBag')&&!sel))
 await p.evaluate(()=>{f.rag=f.dirty=f.lid=f.honey=f.trowel=true;sync()})
 await tap('footer .next');await p.waitForFunction(()=>bagPage===1);await tap('footer .prev')
 // Tap the drawer front well away from the actual item. Reuse exactly that point to close the empty drawer.
 const drawers=await p.evaluate(()=>steps.filter(r=>r.open?.endsWith('Tray')).map(r=>r.id))
 for(const id of drawers){
  const [x,y]=await p.evaluate(id=>{
   const r=steps.find(r=>r.id===id)
   for(const s of steps)f[s.id]=false
   for(const dep of r.need)f[dep]=true
   roomIndex=S[r.at].i;look(r.at);temp[r.open]=true;sync();draw()
   const a=P[r.open],pt=new T.Box3().setFromObject(a).getCenter(new T.Vector3()).project(cam)
   const rect=cv.getBoundingClientRect()
   for(let i=0;i<550;i++){
    let x=Math.round((pt.x+1)*rect.width/2+Math.sin(2.4*i)*Math.sqrt(i)*4)
    let y=Math.round((1-pt.y)*rect.height/2+Math.cos(2.4*i)*Math.sqrt(i)*4)
    let h=rayPick(2*x/rect.width-1,1-2*y/rect.height)
    if(h?.flip===r.open&&!h.pick&&h.flip===touchTarget(x,y)?.flip)return [x+rect.left,y+rect.top]
   }
   throw Error('No reachable drawer front '+id)
  },id)
  await p.touchscreen.tap(x,y)
  assert(await p.evaluate(id=>preview===id&&f[id],id),'Pickup from drawer '+id)
  await back()
  await p.touchscreen.tap(x,y)
  assert(await p.evaluate(id=>!temp[steps.find(s=>s.id===id).open]&&!preview,id),'Close empty drawer '+id)
 }

 // Find points outside each visible panel. Nothing else directly interactive can be overridden.
 const pads=await p.evaluate(()=>Object.keys(locks))
 for(const [width,height] of [[320,568],[844,390]]){
  await p.setViewportSize({width,height})
  for(const id of pads){
   const [x,y]=await p.evaluate(id=>{
    for(const r of steps)f[r.id]=false
    const r=steps.find(r=>r.id===id)
    for(const dep of r.need)f[dep]=true
    roomIndex=S[r.at].i;look(r.at);draw()
    const pt=locks[id].p.getWorldPosition(new T.Vector3()).project(cam)
    const rect=cv.getBoundingClientRect(),w=rect.width,h=rect.height
    let found
    const board=r.board
    for(const side of [-1,1]){
     const point=board.localToWorld(new T.Vector3(side*.756,0,.004)).project(cam)
     const x=(1+point.x)*w/2,y=(1-point.y)*h/2,raw=rayPick(point.x,point.y)
     if(!raw?.ids.includes(board.name)||raw.ids.includes(id)||touchTarget(x,y)?.pad!==id)throw Error('Missed fascia '+id+' '+side)
     found=[rect.left+x,rect.top+y]
    }
    for(let i=0;i<16;i++)for(const d of [20,17,14,11,8]){
     const x=Math.round((1+pt.x)*w/2+Math.cos(i*Math.PI/8)*d),y=Math.round((1-pt.y)*h/2+Math.sin(i*Math.PI/8)*d)
     const raw=rayPick(2*x/w-1,1-2*y/h),actual=touchTarget(x,y)
     if(raw?.flip||raw?.pick||raw?.clue){
      if(actual?.pad!==raw.pad)throw Error('Interference with '+id)
     }
    }
    return found
   },id)
   await p.touchscreen.tap(x,y)
   assert.equal(await p.evaluate(()=>zoom),id)
   await p.evaluate(id=>{
    goBack();f[id]=true;sync();draw();hit({at:view,pad:id,ids:[view]})
    const prev=f.$codes[id][0];press(0)
    if(zoom!==id||f.$codes[id][0]===prev||!f[id])throw Error('Inactive solved panel '+id)
   },id)
  }
 }
 console.log('PASS inspection, flipping, resume, '+drawers.length+' drawers, '+pads.length+' expanded pads in both orientations')
}


async function testSharedPanel(p){
 // Start with the right drawer and save its code. Then unlock the left one.
 await p.setViewportSize({width:360,height:690})
 await p.evaluate(()=>{loadStage(1,false);look('hutch')})
 const tapAt=async(index)=>{
  const [x,y]=await p.evaluate(i=>{
   draw()
   const node=i<0?P.hutchBoard:locks.westLock.list[i]
   const v=node.localToWorld(new T.Vector3(i<0?-.94:0,0,i<0?.013:.093)).project(cam)
   const box=cv.getBoundingClientRect()
   return [box.left+(1+v.x)*box.width/2,box.top+(1-v.y)*box.height/2]
  },index)
  await p.touchscreen.tap(x,y)
 }
 async function enter(wanted){
  await tapAt(-1)
  assert.equal(await p.evaluate(()=>zoom),'westLock')
  const current=await p.evaluate(()=>f.$codes.westLock)
  for(let j=0;j<wanted.length;j++)
   for(let i=0;i<(Number(wanted[j])+5-current[j])%5;i++)await tapAt(j)
  await p.waitForFunction(()=>!busy)
 }
 await enter('42132')
 assert(await p.evaluate(()=>temp.eastTray&&!temp.westTray&&f.eastLock&&!f.westLock&&!zoom))
 await p.reload()
 await p.evaluate(()=>{loadStage(1);look('hutch')})
 assert(await p.evaluate(()=>f.eastLock&&!f.westLock&&f.$codes.westLock.join('')==='42132'))
 await enter('13421')
 assert(await p.evaluate(()=>temp.westTray&&!temp.eastTray&&f.eastLock&&f.westLock&&!zoom))
 await enter('42132')
 assert(await p.evaluate(()=>zoom==='westLock'&&f.$codes.westLock.join('')==='42132'&&!temp.eastTray))
 await tapAt(0)
 assert(await p.evaluate(()=>zoom==='westLock'&&f.$codes.westLock[0]===0&&f.eastLock&&f.westLock))
 console.log('PASS right first, restore shared input, left second, no repeat rewards')
}


async function testToolAlignment(p){
 await p.evaluate(async()=>{
  loadStage(1,false)
  // Sample the actual shaft in the receiver's coordinate system during each hold.
  const pause=window.setTimeout
  try{
   for(const id of ['toGarden','exitOrchard']){
    const r=steps.find(s=>s.id===id)
    const receiver=r.type==='go'?doors[r.at].hole:P[r.target]
    const workingEnd=held[r.tool].children[0]
    const frames=[]
    window.setTimeout=fn=>{
     const origin=receiver.worldToLocal(workingEnd.localToWorld(new T.Vector3()))
     const grip=receiver.worldToLocal(workingEnd.localToWorld(new T.Vector3(0,0,1)))
     const side=receiver.worldToLocal(workingEnd.localToWorld(new T.Vector3(1,0,0)))
     frames.push({origin,grip,angle:Math.atan2(side.y,side.x)})
     queueMicrotask(fn)
    }
    await animateUse(r,r.type==='go'?doors[r.at].lock:receiver)
    if(!frames.length||frames.some(({origin:o,grip:g})=>Math.hypot(o.x,o.y,g.x,g.y)>1e-6||g.z<=o.z))throw Error('Off axis '+id)
    if(r.type==='go'){
     const turn=frames.findIndex(t=>Math.abs(t.angle)>.1)
     const depth=frames[turn].origin.z
     if(turn<2||depth!==frames[turn-1].origin.z||depth>(r.type==='go'?-.17:.08))throw Error('Not seated before turning '+id)
    }
   }
  }finally{window.setTimeout=pause}
 })
 console.log('PASS alignment of both door keys')
}


async function testOrders(p){
 const result=await p.evaluate(()=>{
  loadStage(1,false)
  let seed=5135
  const random=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296)
  const paths=180
  const doorsInOrder=steps.filter(s=>s.type==='go')
  for(let game=0;game<paths;game++){
   f={$codes:{}}
   for(let n=0;n<steps.length;n++){
    const inv=inventory(),advice=nextHint()
    if(!advice)throw Error('No hint on path '+game+' at '+n)
    const readySteps=steps.filter(r=>!f[r.id]&&r.need.every(id=>f[id])&&
     (!r.open||!motions[r.open].requires||f[motions[r.open].requires])&&
     (!r.tool||inv.includes(r.tool))&&(!r.pair||r.pair.every(id=>inv.includes(id)))&&
     (r.type==='mix'||!S[r.at].i||f[doorsInOrder[S[r.at].i-1].id]))
    if(!readySteps.includes(advice))throw Error('Next hint is unavailable: '+advice.id)
    const r=n>game%steps.length?advice:readySteps[Math.floor(random()*readySteps.length)]
    for(const c of steps.filter(c=>c.clueItem&&!f[c.id])){
     if(c.clueItem===r.tool||r.pair?.includes(c.clueItem))throw Error('Early clue consumption: '+c.id)
    }
    f[r.id]=true
    if(f.sown&&!f.tintLock)throw Error('Early use of the seedBag')
    if(f.exitOrchard)break
   }
   if(!f.exitOrchard)throw Error('Path stalled')
  }
  return paths
 })
 console.log('PASS',result,'mixed-order paths with all clues retained until solved')
}


// Check the real 3D ray targets. --quick omits redraws and waiting for effects.
async function main() {
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try {
  const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('response',r=>{if(!r.ok() && r.status()!==304)errors.push([r.status(),r.url()])})
  p.setDefaultTimeout(7000)
  await p.goto(url,{timeout:30000})
  if(!process.argv.includes('--solve')){await testOrchardUi(p);await testSharedPanel(p)}
  await testToolAlignment(p)
  await testOrders(p)
  await p.setViewportSize({width:390,height:844})
  for (let k=1;k<=1;k++) {
   for (const done of [false,true]) {
    const near=await p.evaluate(async ([k,done])=>{
     // Draw one object group at a time. Flag separations <= 3 pixels at a 364px-wide view.
     async function gaps(k,done){
 loadStage(k,false)
 if(done)for(let r of steps)if(r.type!=='go')f[r.id]=true
 const size=364,rt=new T.WebGLRenderTarget(size,size),pix=new Uint8Array(size*size*4)
 let out=[]
 for(let i=0;i<rooms.length;i++){
  roomIndex=i;look();draw()
  const groups=Object.entries(S).filter(([id,s])=>s.i===i)
  const obj=rooms[i],old=obj.children.filter(a=>a.visible),invisible=[]
  for(let a of old)a.visible=false
  const c=cam.clone();c.top=c.right;c.bottom=c.left;c.updateProjectionMatrix()
  renderer.setRenderTarget(rt);renderer.shadowMap.enabled=false
  const buffer=[]
  for(let [id,s] of groups){
   s.p.visible=true
   s.p.traverseVisible(a=>{if(a.material&&a.material.depthWrite===false){invisible.push(a);a.visible=false}})
   renderer.render(scene,c);renderer.readRenderTargetPixels(rt,0,0,size,size,pix)
   let pts=[],mask=new Uint8Array(size*size)
   for(let n=0;n<size*size;n++)if(pix[4*n+3]>64){mask[n]=1;pts.push(n)}
   for(let [other,m] of buffer){
    let min=100
    for(let point of pts){
     if(!min)break
     for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++){
      if(m[point+x+y*size])min=Math.min(min,x*x+y*y)}
    }
    if(min<=9)out.push([i,other,id,+Math.sqrt(min).toFixed(1)])}
   buffer.push([id,mask]);s.p.visible=false}
  for(let a of [...old,...invisible])a.visible=true
  renderer.shadowMap.enabled=true;renderer.setRenderTarget(null)
 }
 rt.dispose();return out
}
     return gaps(k,done)
    },[k,done])
    assert.deepEqual(near,[], 'Check spacing in stage '+k+' '+JSON.stringify(near))
   }
  }
  for(const reverse of [false,true]) {
   if(reverse)await p.setViewportSize({width:667,height:320})
   for(let k=1;k<=1;k++) {
    const result=await p.evaluate(async ([k,fast,reverse])=>{
     async function solveAll(k,fast,reverse){
 if(dialog.open)dialog.close()
 let trail=[],info=[],taps=0,record=renderer.render,oldWait=window.setTimeout,renderMini=mr.render
 if(fast){
  renderer.render=()=>{scene.updateMatrixWorld(true);cam.updateMatrixWorld(true)}
  mr.render=()=>{}
  window.setTimeout=(cb,ms,...args)=>{if(ms<=1040)queueMicrotask(()=>cb(...args));else return oldWait(cb,ms,...args)}
 }
 let err=m=>{throw Error(m+' @'+roomIndex+' '+view+' '+zoom)}
 function tick(){if(raf)cancelAnimationFrame(raf);draw()}
 function find(obj,test,label){
  tick()
  if(!obj)err('missing '+label)
  let box=new T.Box3().setFromObject(obj),base=box.getCenter(new T.Vector3()).project(cam)
  let w=box.getSize(new T.Vector3()).length()*.53
  for(let i=0;i<1280;i++){
   let a=2.4*i,r=i<710?w*Math.sqrt(i/710):Math.max(cam.right,cam.top)*1.7*Math.sqrt((i-710)/570)
   let x=base.x+Math.sin(a)*r/cam.right,y=base.y+Math.cos(a)*r/cam.top
   if(Math.abs(x)>.996||Math.abs(y)>.996)continue
   let h=rayPick(x,y)
   if(h&&test(h)){if(i>285)info.push([label,i]);return h}
  }
  err('unreachable '+label)
 }
 async function tap(obj,test,label){
  let h=find(obj,test,label);taps++;await hit(h)
  if(busy)err('busy')
  tick()}
 const finger=async id=>tap(P[id],h=>h.ids.includes(id),id)
 async function go(at){
  if(view===at)return
  while(view)goBack()
  let index=S[at]?.i;if(index==null)err('no spot '+at)
  while(roomIndex>index)goBack()
  while(roomIndex<index){
   let d=Object.entries(doors).find(([key,t])=>t.i===roomIndex)
   if(!f[d[1].step.id])err('premature '+at)
   let prev=roomIndex
   await tap(S[d[0]].p,h=>h.at===d[0],d[0])
   if(roomIndex!==prev+1)err('transfer')
  }
  await tap(S[at].p,h=>h.at===at,at)}

 try{
  loadStage(k,false)
  const path=steps.slice()
  for(let expected of path){
   const r=reverse?nextHint():expected
   if(!r)err('no further hint before exit')
   trail.push(r.id)
   if(!r.hint.includes('|'))info.push(['language',r.id])
   if(r.type==='mix'){
    let [a,b]=r.mount?[r.mount.base,r.pair.find(id=>id!==r.mount.base)]:reverse?[...r.pair].reverse():r.pair
    if(!inventory().includes(a)||!inventory().includes(b))err('ingredients')
    choose(a);if(!preview)choose(a)
    if(r.mount?.face==="back")inspection.querySelector(".examine button:last-child").click()
    let pageDelta=itemPage(b)-itemPage(a)
    while(pageDelta!==0){
     const dir=Math.sign(pageDelta)
     const page=footer.querySelector(dir===1?'.next':'.prev')
     if(!page||page.disabled)err('no inventory page')
     page.click()
     pageDelta-=dir
    }
    footer.querySelector('[data-item="'+b+'"]').click()
    await combine()
   }else{
    await go(r.at)
    const focus={hutch:'grove',table:'picnicTop',fountain:'tapClose',press:'mill'}[r.at]
    const close=focus&&r.type!=='lock'&&!r.open?.endsWith('Tray')
    if(zoom&&!close)goBack()
    if(close&&!zoom){
     await tap(S[r.at].p,h=>h.focus===focus,focus)
     if(zoom!==focus)err('not focused '+focus)
    }
    if(r.open&&!temp[r.open])await finger(r.open)
    if(!ready(r))err('missing '+r.need.filter(i=>!f[i])+' '+r.open)
    if(r.tool){if(!inventory().includes(r.tool))err('missing tool');if(sel!==r.tool)choose(r.tool)}
    if(r.type==='pick')await finger(r.id)
    else if(r.type==='go')await finger(doors[r.at].lock.name)
    else if(r.type==='lock'){
     for(const id of Object.keys(motions))if(temp[id]&&id!==r.open)await tap(P[id],h=>h.flip===id&&!h.pick,id)
     let l=locks[r.panel]
     await tap(l.p,h=>h.pad===r.panel,r.id)
     if(zoom!==r.panel)err('zoom')
     for(let [i,c] of [...r.answer].entries()){
      const count=l.list[i].children.length,turns=(Number(c)-f.$codes[r.panel][i]+count)%count
      for(let j=0;j<turns;j++)await tap(l.list[i],h=>h.index===i&&h.pad===r.panel,r.id+i)}
     if(zoom)err('still zoomed')
    }else if(r.target)await finger(r.target)
    else await tap(S[r.at].p,h=>h.at===r.at&&!h.flip&&!h.pad&&!h.pick&&!h.clue,r.at)
   }
   if(mode==='end')break
   if(!f[r.id])err('no progress')
   if(r.type==='pick'||r.type==='mix'){
    if(preview!==r.id)err('missing pop')
    nav.querySelector('button').click()
    if(sel||preview||other)err('item still held')
   }
  }
  if(mode!=='end')err('no exit')
  return {pass:true,k,taps,n:trail.length,info}
 }catch(e){return {k,taps,last:trail.slice(-4),message:e.message,stack:e.stack.slice(0,355),info}}
 finally{renderer.render=record;window.setTimeout=oldWait;mr.render=renderMini}
}
     return solveAll(k,fast,reverse)
    },[k,reverse||process.argv.includes('--quick'),reverse])
    console.log(result)
    assert.ok(result.pass)
   }
  }
  await p.reload()
  assert.equal(await p.evaluate(()=>Object.keys(ledger.won).length),1)
  assert.deepEqual(errors,[])
 } finally { await browser.close() }
}
main().catch(error=>{console.error(error);process.exitCode=1})
