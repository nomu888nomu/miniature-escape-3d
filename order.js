'use strict'
function orderComment(h){
 if(!view||!h||h.at!==view||h.pad||h.pick)return ''
 const on=id=>h.ids.includes(id)
 if(view==='cuckoo'){
  if(on('pivot')&&['bob','stem'].includes(sel))return '振り子をひとつに組み立ててから掛けよう。|Let’s put the pendulum together before hanging it.'
  if(on('startClock')&&!f.ticking){
   if(!f.pendulumIn)return '振り子が掛かっていないよ。|The pendulum is missing.'
   if(!f.weightIn)return '鎖の先のおもりがないよ。|The chain needs a weight.'
   if(!f.cuckooWound)return 'まだ、ぜんまいが巻かれていないみたい。|It still needs winding.'
  }
 }
 if(view==='carillon'&&on('knob')&&!f.cranked)return !f.handleIn?'ハンドルを付けるところが空いてるね。|The crank socket is empty.':'先にハンドルを回してみよう。|Try turning the crank first.'
 if(view==='scope'){
  if(on('lensMount')&&['glass','lens','hood'].includes(sel))return sel==='glass'?'このままじゃ、くもって見えないよ。|The glass is still cloudy.':'レンズと枠を組み合わせてはめるんだね。|The lens needs its mount.'
  if(on('knurl')&&!f.lensIn)return 'のぞき口が空っぽだね。|The eyepiece is missing.'
 }
 if(view==='chart'&&on('lampDock')){
  if(sel==='lamp')return '電池が入っていないね。|It needs a battery.'
  if(sel==='powered')return '映したい絵を取り付けよう。|Let’s put a slide in first.'
 }
 if(view==='bench'){
  if(on('visePlate')&&sel==='wheel'&&!f.clamped)return 'ここに歯車を固定する道具が要るね。|We need something to hold the wheel.'
  if(on('viseScrew')&&!f.wheelOn)return '先に歯車を置こう。|Put the gear in first.'
  if(on('viseLever')||(on('visePlate')&&sel==='tooth')){
   if(!f.wheelOn)return '直すものが置かれていないね。|There’s nothing on the bench yet.'
   if(!f.jawsClosed)return '歯車が動いちゃう。固定しないとね。|The gear is loose. Secure it first.'
   if(!f.toothOn&&on('viseLever'))return '欠けたところに入れる部品が要るね。|The missing tooth needs a replacement.'
  }
 }
 if(view==='tower'){
  if(on('gearPin')&&sel==='wheel')return '欠けた歯を直さないと、かみ合わないよ。|It can’t mesh with a broken tooth.'
  if(on('handsPin')&&sel==='minute'&&!f.hourIn)return '長い針は手前に付くから、短い針が先だね。|The short hand goes behind the long one, so it goes on first.'
  if(on('towerSpring')&&sel==='winder'&&!f.gearIn)return '歯車を入れてから巻こう。|We need the gear in place before winding.'
  if(on('chimeLever')&&!f.ringing){
   if(!f.minuteIn)return 'まだ時計の針がそろっていないよ。|The clock needs both hands.'
   if(!f.gearIn)return '歯車が一枚足りないみたい。|A gear is missing.'
   if(!f.towerWound)return '大時計のぜんまいを巻いてみよう。|Wind the big clock first.'
  }
 }
 return ''
}
