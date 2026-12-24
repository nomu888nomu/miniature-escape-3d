// Run with Node.js, Playwright and Chrome. This uses an isolated browser context.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const url = process.env.GAME_URL || require('node:url').pathToFileURL(require('node:path').join(__dirname, 'index.html')).href

async function checkTouch(p) {

const button=(name)=>p.getByRole('button',{name,exact:true}).first().tap()
const canvasTap=async id=>{
 const [x,y]=await p.evaluate(id=>{
 draw()
 let obj=S[id]?.p||P[id],box=new T.Box3().setFromObject(obj),base=box.getCenter(new T.Vector3()).project(cam)
 const rect=cv.getBoundingClientRect()
 for(let i=0;i<800;i++){
  let r=.018*Math.sqrt(i),x=base.x+Math.sin(i*2.4)*r,y=base.y+Math.cos(i*2.4)*r
  let h=rayPick(x,y)
  if(h&&h.ids.includes(id)&&(id!=='cashTray'||(!h.pick&&h.flip==='cashTray'&&!h.pad)))return [rect.left+rect.width*(1+x)/2,rect.top+rect.height*(1-y)/2]
 }
 throw Error(id)
 },id)
 await p.touchscreen.tap(x,y)
 await p.waitForFunction(()=>!raf&&!busy)
}
await button('ステージ選択')
await p.waitForFunction(()=>[...document.images].every(t=>t.complete&&t.naturalWidth>0))
await button('焼きたてパンの店')
await canvasTap('glass')
assert.equal(await p.locator('.location').textContent(),'パンの売場>ひさしの窓')
await canvasTap('jug')
await button('右に裏返す')
assert(await p.evaluate(()=>spin===pi&&preview==='jug'))
await button('左に裏返す')
await button('閉じる')
await button('戻る')
await canvasTap('cash');await canvasTap('colorLock')
await canvasTap('colorLock#0')
assert(await p.evaluate(()=>f.$codes.colorLock[0]===1))
await button('ヒント');await button('答えを見る');await p.locator('canvas.hint-picture').waitFor();await button('閉じる')
await button('設定');await button('言語　日本語');await button('Close')
await button('Stages');await button('Music at Dusk')
await button('Stages')
await p.reload()
await button('Continue')
assert.equal(await p.evaluate(()=>stage),4)
await button('Stages');await button('The Little Bakery')
assert(await p.evaluate(()=>view===''&&f.jug&&f.$codes.colorLock[0]===1))
await canvasTap('cash');await canvasTap('colorLock')
for(let j of [0,2,3,3,3])await canvasTap('colorLock#'+j)
assert(await p.evaluate(()=>!zoom&&f.colorLock&&temp.cashTray))
let before=await p.evaluate(()=>cam.position.toArray())
await canvasTap('cashTray')
assert(await p.evaluate(()=>!temp.cashTray))
assert.deepEqual(await p.evaluate(()=>cam.position.toArray()),before)
await canvasTap('colorLock');assert(await p.evaluate(()=>!zoom))
await canvasTap('cashTray');await button('Back');assert(await p.evaluate(()=>!temp.cashTray))
await canvasTap('cash');await canvasTap('cashTray')
await canvasTap('shopKey');await button('Close');await button('Back')
await canvasTap('toKitchen');await canvasTap('toKitchenLock')
assert(await p.evaluate(()=>roomIndex===1))
await button('Back')
assert(await p.evaluate(()=>roomIndex===0))
await button('Settings');await button('Restart');await button('Cancel')
assert(await p.evaluate(()=>f.jug))
await button('Settings');await button('Restart');await p.locator('dialog .play').tap()
assert(await p.evaluate(()=>!f.jug&&Object.keys(ledger.saves).length===2))
console.log('Touch, flip, hints, switch language and stage, resume, input, drawer, room transition, restart OK')

}

async function checkGuide(p) {
 await p.evaluate(()=>{ledger.lang=0;loadStage(1,false)})
 const tapPart=async id=>{
  const point=await p.evaluate(id=>{
   draw()
   const bounds=cv.getBoundingClientRect()
   const pt=new T.Box3().setFromObject(P[id]).getCenter(new T.Vector3()).project(cam)
   for(let n=0;n<540;n++){
    const r=Math.sqrt(n)*.016, x=pt.x+r*Math.cos(n*2.4),y=pt.y+r*Math.sin(n*2.4)
    if(Math.abs(x)>.99||Math.abs(y)>.99)continue
    if(rayPick(x,y)?.ids.includes(id))return [bounds.left+(1+x)*bounds.width/2,bounds.top+(1-y)*bounds.height/2]
   }
   throw Error('Cannot reach '+id)
  },id)
  await p.touchscreen.tap(...point)
  await p.waitForFunction(()=>!raf&&!busy)
 }
 const speech=()=>p.locator('footer .bubble').textContent()
 await p.evaluate(()=>{
  roomIndex=1
  for(const id of ['jug','cloth','scoop','butterPat','yeast','paddle','pot','woodBundle','spark','flour']) f[id]=true
  look('mixer')
 })
 await p.locator('footer [data-item="butterPat"]').tap()
 await tapPart('bowl')
 assert.match(await speech(),/小麦粉/)
 assert(await p.evaluate(()=>!f.addButter&&sel==='butterPat'))
 await p.evaluate(()=>{f.addFlour=true;sync()})
 await tapPart('bowl')
 assert.match(await speech(),/イースト液/)
 await p.evaluate(()=>{f.addLiquid=true;sync()})
 await tapPart('bowl')
 assert(await p.evaluate(()=>f.addButter&&!sel))
 await p.locator('footer .next').tap()
 assert.equal(await p.locator('footer .inv').getAttribute('data-page'),'1')
 await p.locator('footer .prev').tap()
 await p.locator('footer [data-item="scoop"]').tap()
 await p.locator('footer [data-item="scoop"]').tap()
 await p.locator('dialog .next').tap()
 await p.locator('dialog [data-item="pot"]').tap()
 await p.locator('dialog canvas').tap()
 await p.waitForFunction(()=>!busy&&preview==='jam')
 await p.locator('dialog .round[aria-label="閉じる"]').tap()
 await p.evaluate(()=>{loadStage(2,false);roomIndex=1;look('sew')})
 await tapPart('motor')
 assert.match(await speech(),/針/)
 await p.evaluate(()=>{f.installed=f.reelIn=true;sync()})
 await tapPart('motor')
 assert.match(await speech(),/はずみ車/)
 await p.evaluate(()=>{f.fixedWheel=true;sync()})
 await tapPart('motor')
 assert.match(await speech(),/布/)
 await p.evaluate(()=>{
  loadStage(1,false)
  for(const r of steps){f[r.id]=true;if(r.id==='yeast')break}
  if(nextHint()?.id!=='bakeRoom')throw Error('Premature combination')
  for(const r of steps){f[r.id]=true;if(r.id==='addFlour')break}
  f.culture=false
  if(nextHint()?.id!=='culture')throw Error('Missing yeast combination')
  look()
 })
 await p.getByRole('button',{name:'ヒント',exact:true}).tap()
 await p.getByRole('button',{name:'ヒントを見る',exact:true}).tap()
 assert.equal(await p.locator('.hint-place').textContent(),'アイテムの合成')
 await p.locator('.hint-actions .again').tap()
 assert.match(await p.locator('dialog .bubble').textContent(),/イースト/)
 await p.locator('.hint-actions .play').tap()
 console.log('Mixer, sewing machine, inventory pages, combination hints OK')
}

async function checkCinema(p){
 const close=async()=>{await p.locator('dialog .again').tap();await p.waitForFunction(()=>!preview)}
 const rack=id=>p.locator('dialog [data-item="'+id+'"]').tap()
 const flip=()=>p.locator('dialog .examine button:last-child').tap()
 const footerItem=id=>p.locator('footer [data-item="'+id+'"]').tap()
 const apply=()=>p.locator('dialog .model canvas').tap()
 const open=async id=>{await footerItem(id);await footerItem(id)}
 const untouched=async()=>assert(await p.evaluate(()=>!f.controller&&inventory().includes('remote')&&inventory().includes('cell')))
 await p.evaluate(()=>{ledger.lang=0;list()})
 await p.getByRole('button',{name:'月夜の映画館',exact:true}).tap()
 await p.evaluate(async()=>{
  f.ticket=true;sel='ticket';look('entry')
  await hit({at:'entry',ids:['entryLock']})
 })
 assert(await p.evaluate(()=>roomIndex===1&&f.entryPass&&inventory().includes('ticket')&&nextHint().id==='shapeLock'))
 await open('ticket');await flip()
 assert(await p.evaluate(()=>preview==='ticket'&&backFacing()))
 await close()
 await p.evaluate(()=>{
  f.shapeLock=f.remote=f.gridLock=f.cell=true;sel='';sync()
  if(inventory().includes('ticket')||nextHint().id!=='controller')throw Error('Ticket or hint progression')
 })
 await p.reload();await p.getByRole('button',{name:'続きから',exact:true}).tap()
 assert(await p.evaluate(()=>stage===6&&roomIndex===1))
 await open('cell');await rack('remote');await apply()
 assert.match(await p.locator('dialog .bubble').textContent(),/取り付ける先/)
 await untouched();await flip();await apply();await untouched();await close()
 await open('remote');await rack('cell');await apply()
 assert.match(await p.locator('dialog .bubble').textContent(),/この面/)
 await untouched();await flip()
 assert(await p.evaluate(()=>backFacing()&&!other))
 await rack('cell');await flip();await apply();await untouched()
 await p.locator('dialog .examine button:first-child').tap()
 await rack('cell');await apply()
 await p.waitForFunction(()=>!busy&&preview==='controller')
 assert(await p.evaluate(()=>backFacing()&&inventory().includes('controller')&&!inventory().includes('cell')&&!inventory().includes('remote')))
 await close()
 await p.evaluate(()=>{
  if(nextHint()?.id!=='openCurtain')throw Error('Wrong post-combination hint')
  loadStage(6,false);roomIndex=0;f.tin=f.opener=true;look('corn')
  sel='tin';hit({at:view,ids:['hopper']})
 })
 assert.match(await p.locator('footer .bubble').textContent(),/缶のふた/)
 await open('opener');await flip();await rack('tin');await apply()
 await p.waitForFunction(()=>!busy&&preview==='kernels')
 await close()
 console.log('Cinema ticket reuse, saved clues, main item, face, mount, symmetric mix and elf feedback OK')
}

// Check the real 3D ray targets. --quick omits redraws and waiting for effects.
async function main() {
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try {
  const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('response',r=>{if(!r.ok() && r.status()!==304)errors.push([r.status(),r.url()])})
  await p.goto(url)
  await checkTouch(p)
  await checkGuide(p)
  await checkCinema(p)
  await p.setViewportSize({width:390,height:844})
  for (let k=1;k<=6;k++) {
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
   for(let k=1;k<=6;k++) {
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
 function dismiss(){dialog.close();preview=other=''}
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
    dismiss()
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
  assert.equal(await p.evaluate(()=>Object.keys(ledger.won).length),6)
  assert.deepEqual(errors,[])
 } finally { await browser.close() }
}
main().catch(error=>{console.error(error);process.exitCode=1})
