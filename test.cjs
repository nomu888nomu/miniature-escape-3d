// Run with Node.js, Playwright and Chrome. This uses an isolated browser context.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const url = process.env.GAME_URL || require('node:url').pathToFileURL(require('node:path').join(__dirname, 'index.html')).href

async function testPostalUi(p){
 const tap=label=>p.getByRole('button',{name:label,exact:true}).first().tap()
 const item=(key,where='footer')=>p.locator(where+' [data-item="'+key+'"]').tap()
 const close=async()=>{
  assert.equal(await p.locator('dialog > button.round').count(),0)
  await p.locator('dialog .again').tap()
  assert(await p.evaluate(()=>!dialog.open&&!preview&&!other&&!sel&&!document.querySelector('footer .chosen')&&ledger.saves[1].sel===''))
 }
 const partTap=async id=>{
  let xy=await p.evaluate(id=>{
   draw()
   let q=S[id]?.p||P[id],rect=cv.getBoundingClientRect(),c=new T.Box3().setFromObject(q).getCenter(new T.Vector3()).project(cam)
   for(let j=0;j<700;j++){
    const r=Math.sqrt(j)*.016,x=c.x+Math.cos(j*2.4)*r,y=c.y+Math.sin(j*2.4)*r
    if(Math.abs(x)<.99&&Math.abs(y)<.99&&rayPick(x,y)?.ids.includes(id))return [rect.left+(x+1)*.5*rect.width,rect.top+(1-y)*.5*rect.height]
   }
   throw Error('Missing part '+id)
  },id)
  await p.touchscreen.tap(...xy)
  await p.waitForFunction(()=>!raf&&!busy)
 }
 await p.evaluate(()=>localStorage.setItem('littleRooms.v1',JSON.stringify({saves:{1:{f:{flour:true}},6:{f:{ticket:true}}},won:{1:true}})))
 await p.reload()
 assert(await p.evaluate(()=>!ledger.won[1]&&!ledger.saves[1]))
 await tap('ステージ選択')
 assert.equal(await p.locator('.stageCard').count(),1)
 await p.waitForFunction(()=>document.querySelector('.thumbnail img').naturalWidth>0)
 await tap('そよ風の郵便局')
 await partTap('parcel');await partTap('card')
 await tap('左に裏返す')
 assert(await p.evaluate(()=>backFacing()&&preview==='card'))
 await close()
 await item('card');await item('card');await close()
 await item('card');await tap('戻る');await partTap('pass');await partTap('passLock')
 assert(await p.evaluate(()=>!f.firstPass&&inventory().includes('card')&&nextHint().id==='heightLock'))
 await item('card');await p.keyboard.press('Escape')
 await p.waitForFunction(()=>!sel&&!dialog.open)
 await p.reload()
 await tap('続きから')
 assert(await p.evaluate(()=>!sel&&!f.heightLock&&inventory().includes('card')&&roomIndex===0))
 await partTap('sorter');await partTap('heightLock')
 for(const i of [0,1,1,1,3,3])await partTap('heightLock#'+i)
 await partTap('stamp');await close()
 await item('stamp');await item('stamp')
 await item('card','dialog');await p.locator('dialog canvas').tap()
 assert(await p.evaluate(()=>!f.stamped&&preview==='stamp'&&inventory().includes('card')))
 await close()
 await item('card');await item('card');await tap('右に裏返す')
 await item('stamp','dialog');await p.locator('dialog canvas').tap()
 assert(await p.evaluate(()=>!f.stamped&&backFacing()))
 await tap('右に裏返す');await item('stamp','dialog');await p.locator('dialog canvas').tap()
 await p.waitForFunction(()=>!busy&&preview==='stamped')
 await close()
 await item('stamped');await tap('戻る');await partTap('pass');await partTap('passLock')
 assert(await p.evaluate(()=>!f.firstPass&&inventory().includes('stamped')&&!inventory().includes('card')))
 await tap('ヒント');await tap('ヒントを見る');await tap('答えを見る');await tap('閉じる')
 await p.evaluate(()=>{loadStage(1,false);f.lantern=f.cell=true;look()})
 await item('lantern');await item('lantern');await item('cell','dialog')
 await p.locator('dialog canvas').tap()
 assert(await p.evaluate(()=>!f.workingLamp))
 await tap('左に裏返す');await item('cell','dialog');await p.locator('dialog canvas').tap()
 await p.waitForFunction(()=>!busy&&preview==='workingLamp'&&backFacing())
 await close()
 await p.evaluate(()=>{loadStage(1,false);for(let id of ['inkBottle','card','grip','lantern','cell','buckleTool','winder','scissors','propeller'])f[id]=true;sync()})
 await p.locator('footer .next').tap()
 assert.equal(await p.locator('footer .inv').getAttribute('data-page'),'1')
 await tap('設定');await tap('言語　日本語');await tap('Back');await tap('Stages');await tap('Breezy Post Office')
 assert(await p.evaluate(()=>stage===1&&ledger.lang===1))
 await tap('Settings');await tap('Restart');await tap('Cancel')
 assert(await p.evaluate(()=>f.card))
 await tap('Settings');await tap('Restart');await p.locator('dialog .play').tap()
 assert(await p.evaluate(()=>!f.card&&inventory().length===0))
 console.log('PASS single stage, saves, early post attempts, hands-free return, both faces, touch input, hints, language, restart')
}

// A mix or use may never consume the clue for an unsolved step.
// Explore legal orders, including early solutions independent of hints.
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
    if(f.firstPass&&!f.heightLock)throw Error('Posted before solving the card')
    if(f.escaped)break
   }
   if(!f.escaped)throw Error('Path stalled')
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
  await testPostalUi(p)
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
    if(r.mount?.face==="back")dialog.querySelector(".examine button:last-child").click()
    let pageDelta=itemPage(b)-itemPage(a)
    while(pageDelta!==0){
     const dir=Math.sign(pageDelta)
     const page=dialog.querySelector(dir===1?'.next':'.prev')
     if(!page||page.disabled)err('no inventory page')
     page.click()
     pageDelta-=dir
    }
    dialog.querySelector('[data-item="'+b+'"]').click()
    await combine()
   }else{
    await go(r.at)
    if(r.open&&!temp[r.open])await finger(r.open)
    if(!ready(r))err('missing '+r.need.filter(i=>!f[i])+' '+r.open)
    if(r.tool){if(!inventory().includes(r.tool))err('missing tool');if(sel!==r.tool)choose(r.tool)}
    if(r.type==='pick')await finger(r.id)
    else if(r.type==='go')await finger(doors[r.at].lock.name)
    else if(r.type==='lock'){
     for(const id of Object.keys(motions))if(temp[id]&&id!==r.open)await tap(P[id],h=>h.flip===id&&!h.pick,id)
     let l=locks[r.id]
     await tap(l.p,h=>h.pad===r.id,r.id)
     if(zoom!==r.id)err('zoom')
     for(let [i,c] of [...r.answer].entries()){
      for(let j=0;j<Number(c);j++)await tap(l.list[i],h=>h.index===i&&h.pad===r.id,r.id+i)}
     if(zoom)err('still zoomed')
    }else if(r.target)await finger(r.target)
    else await tap(S[r.at].p,h=>h.at===r.at&&!h.flip&&!h.pad&&!h.pick&&!h.clue,r.at)
   }
   if(mode==='end')break
   if(!f[r.id])err('no progress')
   if(r.type==='pick'||r.type==='mix'){
    if(preview!==r.id)err('missing pop')
    dialog.querySelector('.again').click()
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
