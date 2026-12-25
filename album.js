'use strict'
// Each entry holds only view IDs and a copy of the positions/switches at that time.
// Photos are re-rendered from the models. No pixel data or camera access is stored.
let album=[],photoIndex=0
const reference=$('#reference')
function snapshot(){
 return structuredClone({roomIndex,view,zoom,f,temp,preview,spin})
}
function recall(state){
 ({roomIndex,view,zoom,f,temp,preview,spin}=state)
}
function scenePhoto(photo){
 const copy=document.createElement('canvas')
 copy.width=copy.height=768
 const ctx=copy.getContext('2d')
 const live={roomIndex,view,zoom,f,temp,preview,spin}
 const size=renderer.getSize(new T.Vector2())
 try{
  recall(photo)
  if(preview){
   renderTool()
   ctx.drawImage(mr.domElement,0,0,768,768)
  }else{
   applyPositions()
   renderer.setSize(600,600,false)
   draw(true)
   ctx.drawImage(cv,0,0,768,768)
  }
 }finally{
  recall(live)
  renderer.setSize(size.x,size.y,false)
  applyPositions();draw()
 }
 return copy
}
function unpin(){
 if(reference.hidden)return
 reference.hidden=true;reference.replaceChildren()
 $('#theatre').classList.remove('compare');resize()
}
function pinPhoto(image){
 dialog.close()
 reference.replaceChildren(image)
 round(reference,'down','写真をしまう|Hide photo',unpin)
 reference.hidden=false;$('#theatre').classList.add('compare')
 resize()
}
function checkPhotos(i=photoIndex){
 if(!album.length)return cameraMenu()
 photoIndex=(i+album.length)%album.length
 const snap=album[photoIndex]
 popup('写真を確認する|View photos')
 dialog.className='album'
 const body=tag(dialog,'div','film')
 const image=scenePhoto(snap)
 const caption=snap.preview?tr(items[snap.preview].name):[tr(roomNames[snap.roomIndex]),tr(S[snap.view]?.name)].filter(Boolean).join(' › ')
 image.setAttribute('role','img');image.setAttribute('aria-label',caption)
 body.append(image)
 const row=tag(dialog,'div','photo-nav')
 round(row,'back','前の写真|Previous photo',()=>checkPhotos(photoIndex-1)).disabled=album.length===1
 const label=tag(row,'div','photo-caption')
 round(row,'next','次の写真|Next photo',()=>checkPhotos(photoIndex+1)).disabled=album.length===1
 label.textContent=(photoIndex+1)+' / '+album.length+'　'+caption
 if(!preview&&locks[zoom])btn(dialog,'play','写真を見ながら入力|Keep in view',()=>pinPhoto(image))
 action('戻る|Back')
 btn(dialog,'again','削除|Delete',()=>{
  popup('この写真を削除しますか？|Delete this photo?')
  action('削除|Delete',()=>{
   album.splice(photoIndex,1);save();unpin()
   checkPhotos(Math.min(photoIndex,album.length-1))
  })
  btn(dialog,'again','キャンセル|Cancel',()=>checkPhotos())
 })
}
function cameraMenu(){
 popup('カメラ|Camera')
 btn(dialog,'option','写真を撮る|Take photo',()=>{
  album.unshift(snapshot());photoIndex=0;save()
  dialog.close()
  speak('写真を残したよ。|Photo saved.')
 },svg('camera')+tr('写真を撮る|Take photo'))
 const label=tr('写真を確認する|View photos')
 btn(dialog,'option','写真を確認する|View photos',()=>checkPhotos(),label+'　'+album.length).disabled=!album.length
 action('戻る|Back')
}
function inspectorControls(active){
 for(const button of header.querySelectorAll('button:not(.camera)'))button.inert=active
}
