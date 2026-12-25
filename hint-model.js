'use strict'
// Render isolated copies of game models on the existing item renderer. No game
// camera, lock combination, movable part, or inventory state changes for a hint.
function hintPicture(r,solution=false){
 const card=document.createElement('canvas')
 card.width=848;card.height=424;card.className='hint-picture'
 card.setAttribute('role','img')
 const spot=S[r.at],mix=r.type==='mix'
 card.setAttribute('aria-label',mix?(solution?r.pair.map(id=>tr(items[id].name)).join(' + '):tr('アイテムの合成|Combine items')):tr(spot.name))
 const ctx=card.getContext('2d')
 const bg=ctx.createRadialGradient(424,183,15,424,183,521)
 bg.addColorStop(0,'#fffdf5');bg.addColorStop(1,palettes[stage])
 ctx.fillStyle=bg;ctx.fillRect(0,0,848,424)
 const tabletop=new T.Scene()
 tabletop.add(new T.HemisphereLight(0xfff6ef,0xffe4e1,1.88),sun.clone())
 const camera=new T.OrthographicCamera(-1,1,1,-1,.1,80)
 camera.position.z=30
 function oval(x,y,w,h,fill){
  ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,pi*2);ctx.fillStyle=fill;ctx.fill()
 }
 function shadow(x,y,w){
  ctx.save();ctx.translate(x,y);ctx.scale(w,Math.min(22,w*.16))
  const g=ctx.createRadialGradient(0,0,0,0,0,1)
  g.addColorStop(0,'#63351848');g.addColorStop(1,'#63351800')
  oval(0,0,1,1,g);ctx.restore()
 }
 // Exclude invisible hit areas and shadow decals when framing a model.
 function bounds(root){
  const box=new T.Box3(),v=new T.Vector3()
  root.traverseVisible(q=>{
   if(!q.isMesh||q.material.visible===false||q.material.depthWrite===false)return
   let a=q.geometry.attributes.position
   for(let i=0;i<a.count;i++)box.expandByPoint(v.fromBufferAttribute(a,i).applyMatrix4(q.matrixWorld))
  })
  return box
 }
 function mark(x,y,radius){
  ctx.save()
  ctx.beginPath();ctx.arc(x,y,radius,0,pi*2)
  ctx.strokeStyle='#fffcf3';ctx.lineWidth=15;ctx.stroke()
  ctx.strokeStyle='#da4e30';ctx.lineWidth=8;ctx.stroke()
  ctx.restore()
 }
 function place(source,x,width,height,kind,focus){
  const model=source.clone()
  model.visible=true;model.position.set(0,0,0)
  const stand=G(tabletop)
  stand.add(model)
  if(kind==='spot'){
   model.rotation.y=(source.rotation.y-pi/4)*.52
   stand.rotation.x=Math.max(.16,Math.min(.68,spot.tilt))
  }else if(kind==='pad'){
   model.rotation.set(0,0,0)
   locks[r.panel].list.forEach((button,i)=>{
    const copy=model.getObjectByName(button.name)
    copy.children.forEach((symbol,k)=>symbol.visible=k===Number(r.answer[i]))
   })
  }else{
   stand.rotation.x=.21;model.rotation.set(0,kind==='back'?pi-.15:-.30,0)
  }
  stand.updateMatrixWorld(true)
  const box=bounds(model),center=box.getCenter(new T.Vector3()),size=box.getSize(new T.Vector3())
  if(box.isEmpty()){stand.removeFromParent();return}
  const scale=Math.min(width/size.x,height/size.y)
  const y=207
  shadow(x,y+size.y*scale*.5,Math.min(size.x*scale*.56,310))
  // A wide object is rendered in two square tiles at the original resolution.
  const tiles=size.x*scale>424?2:1
  for(let tile=0;tile<tiles;tile++){
   const offset=(tile-(tiles-1)/2)*424
   const span=212/scale
   camera.position.x=center.x+offset/scale;camera.position.y=center.y
   Object.assign(camera,{left:-span,right:span,top:span,bottom:-span})
   camera.updateProjectionMatrix()
   mr.render(tabletop,camera)
   ctx.drawImage(mr.domElement,x+offset-212,y-212,424,424)
  }
  if(focus){
   const target=model.getObjectByName(focus)
   if(target){
    // Prefer a drawer's front face over the centre of its recessed interior.
    const face=target.children.find(q=>q.isMesh&&!q.material.visible)
    let zone=bounds(target)
    if(face&&(zone.isEmpty()||target.userData.flip)){
     zone=new T.Box3().setFromObject(face,true)
    }
    if(!zone.isEmpty()){
     const mid=zone.getCenter(new T.Vector3()),extent=zone.getSize(new T.Vector3())
     const px=x+(mid.x-center.x)*scale,py=y-(mid.y-center.y)*scale
     const radius=Math.max(28,Math.min(target.userData.flip?55:84,Math.max(extent.x,extent.y)*scale*.53+10))
     mark(px,py,Math.min(radius,Math.max(20,Math.min(py,424-py)-9)))
    }
   }
  }
  stand.removeFromParent()
 }
 // For the first hint show the idea of combining, without leaking either ingredient.
 function puzzlePiece(left){
  const path=new T.Shape()
  path.moveTo(-.33,-.55);path.lineTo(.33,-.55)
  path.quadraticCurveTo(.45,-.55,.45,-.43)
  if(left){
   path.lineTo(.45,-.095)
   path.bezierCurveTo(.906,-.39,.906,.39,.45,.095)
  }
  path.lineTo(.45,.43);path.quadraticCurveTo(.45,.55,.33,.55)
  path.lineTo(-.33,.55);path.quadraticCurveTo(-.45,.55,-.45,.43)
  if(!left){
   path.lineTo(-.45,.104)
   path.bezierCurveTo(.015,.398,.015,-.398,-.45,-.104)
  }
  path.lineTo(-.45,-.43);path.quadraticCurveTo(-.45,-.55,-.33,-.55)
  const piece=new T.Mesh(
   new T.ExtrudeGeometry(path,{depth:.15,bevelSize:.026,bevelThickness:.03,bevelSegments:3}),
   new T.MeshStandardMaterial({color:left?0x249186:0xf2a436}))
  try{place(piece,left?210:638,269,242,'item')}
  finally{piece.geometry.dispose();piece.material.dispose()}
 }
 try{
  if(mix){
   if(solution){
    const base=r.mount?.base||r.pair[0]
    place(tools[base],210,290,284,r.mount?.face==='back'?'back':'item')
    place(tools[r.pair.find(id=>id!==base)],638,290,284,'item')
   }else{puzzlePiece(true);puzzlePiece(false)}
   oval(424,206,48,48,'#16564f')
   ctx.beginPath();ctx.moveTo(404,206);ctx.lineTo(444,206);ctx.moveTo(424,186);ctx.lineTo(424,226)
   ctx.strokeStyle='#fff9e8';ctx.lineCap='round';ctx.lineWidth=11;ctx.stroke()
  }else if(solution&&r.type==='lock'){
   place(locks[r.panel].p,424,704,338,'pad')
  }else{
   const item=solution&&(r.type==='pick'?r.id:r.tool)
   const target=solution&&(r.open&&!temp[r.open]?r.open:r.target||doors[r.at]?.lock.name||r.node?.name)
   place(spot.p,item?271:424,item?440:706,346,'spot',target)
   if(item){
    oval(670,211,138,138,'#fffef4d9')
    place(tools[item],670,203,198,'item')
   }
  }
 }finally{
  if(preview)renderTool()
 }
 return card
}
