'use strict'
function orderComment(h){
 if(!view||!h||h.at!==view||h.pad||h.pick)return ''
 const on=id=>h.ids.includes(id)
 if(view==='hutch'){
  if(on('groveSlot')&&sel==='dirty')return '汚れがこびりついて、まだはまらないね。|It’s too grimy to fit.'
  if(on('groveLever')&&!f.groveOn){
   if(!f.birdIn)return '枝の上の巣が空っぽだね。|The little nest is empty.'
   if(!f.diskIn)return '丸いくぼみに何か足りないみたい。|Something is missing from the round recess.'
  }
 }
 if(view==='fountain'&&on('tapWheel')&&!f.filled){
  if(!f.valveIn)return 'ハンドルが外れてるね。|The tap is missing its wheel.'
  if(!f.canIn)return '先に水を受けるものを置こう。|Put something under the tap first.'
 }
 if(view==='table'){
  if(on('gardenPot')&&!f.bloomed){
   if(sel==='seedBag'&&!f.tintLock)return '種をまく前に、袋の裏の絵を使うところがあるよ。|We still need the pattern on this packet.'
   if(sel==='seedBag'&&!f.tilled)return '種をまく穴を掘ろう。|Dig a little hole for the seeds.'
   if(sel==='fullCan'&&!f.sown)return 'ここにはまだ種がないね。|There aren’t any seeds in this pot yet.'
  }
  if(on('setting')){
   if(sel==='honey')return 'はちみつがこぼれないように栓をしよう。|Fit the stopper to the jar first.'
   if(sel==='cup')return 'まだグラスが空っぽだよ。|The glass is empty.'
   if(!f.laid)return '先にお盆に布を敷きたいな。|Let’s put a napkin on the tray first.'
  }
  if(on('serviceBell')&&!f.served){
   if(!f.bloomed)return 'テーブルにお花を咲かせたいね。|Let’s grow flowers for the table.'
   if(!f.laid)return 'お盆に敷くものが欲しいね。|We need a napkin for the tray.'
   if(!f.honeySet)return 'おやつには、はちみつが欲しいな。|A jar of honey would be nice.'
   if(!f.drinkSet)return '飲み物もあるといいね。|We still need a drink.'
  }
 }
 if(view==='press'){
  if(on('hopper')&&sel==='fruit'&&!f.screenIn)return '底にこし網をはめてから入れよう。|Fit a strainer before adding the apple.'
  if(on('screw')&&!f.pressed){
   if(!f.handleIn)return '上に回すための取っ手が要るね。|The press needs a handle on top.'
   if(!f.screenIn)return '先に金網をはめよう。|The strainer goes in first.'
   if(!f.fruitIn)return '搾るものを入れよう。|There’s nothing to press yet.'
   if(!f.cupIn)return 'このままじゃジュースがこぼれちゃうよ。|Put a glass under the spout first.'
  }
 }
 return ''
}
