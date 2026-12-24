'use strict'
// Incorrect operations explain the obstacle, never the numbers or arrangement.
function orderComment(h){
 if(!view||!h||h.at!==view||h.pad||h.pick)return ''
 const on=id=>h.ids.includes(id)
 if(view==='press'){
  if(on('paperBed')&&sel==='card')return '切手のところが空いているよ。|The stamp corner is empty.'
  if(on('paperBed')&&sel==='stamp')return '切手は先にはがきに貼ろう。|Stick the stamp on the postcard first.'
  if(on('stampLever')&&!f.printed){
   if(!f.paperIn)return '台に消印を押すはがきがないよ。|There’s no card on the press.'
   if(!f.inked)return 'インクが空っぽだね。|The inkwell is empty.'
  }
 }
 if(view==='flight'){
  if(on('basket')&&sel==='packed')return 'これだと、どこに届けるかわからないね。|It still needs a delivery tag.'
  if(on('flyLever')&&!f.launched){
   if(!f.cargo)return 'かごにまだ荷物がないね。|There’s no parcel in the basket yet.'
   if(!f.propIn)return '軸にプロペラが付いていないよ。|There’s no propeller on the shaft.'
   if(!f.wound)return 'ぜんまいが巻かれていないみたい。|The spring isn’t wound.'
  }
 }
 if(view==='beacon'&&on('socket')&&sel==='lantern')return '明かりがつかないね。電池は入ってるかな。|The lantern is dark. Is there a battery inside?'
 if(view==='loom'){
  if(on('drive')&&f.gripOn&&!f.strung)return '先にリボンを真ん中に渡すんだね。|Draw the ribbon between the pegs first.'
  if(on('ribbonGuide')){
   if(!f.reelOn)return 'まだリボンが掛かっていないよ。|There’s no ribbon on the machine.'
   if(sel==='scissors'&&!f.knotted)return '形を整えるまで、まだ切らないほうがよさそう。|Wait for the bow to form before cutting.'
  }
 }
 if(view==='work'){
  if(on('mat')&&sel==='teddy')return '首元にちょっとおめかししてから贈りたいな。|A little bow would look lovely around its neck.'
  if(on('mat')&&sel==='bow')return 'これは贈り物の首元に似合いそうだね。|This would look lovely around a neck.'
  if((on('mat')&&sel==='gift'||on('lidOn'))&&!f.boxOn)return 'まだ箱が置かれていないよ。|There’s no carton on the mat yet.'
  if(on('lidOn')&&!f.giftIn)return '中に贈り物を入れてから閉じよう。|Put the gift inside before closing the lid.'
 }
 if(view==='scale'&&on('printButton')&&!f.tagPrinted){
  if(!f.weighed)return '先に小包の重さを量ろう。|Weigh the parcel first.'
  if(!f.rollIn)return '用紙がないから印刷できないね。|The printer needs paper.'
 }
 return ''
}
