'use strict'
function orderComment(h){
 if(!view||!h||h.at!==view||h.pad||h.pick)return ''
 const on=id=>h.ids.includes(id)
 if(on('mast')&&['cord','cloth','rigged','spar'].includes(sel))return '綱を通して、下に横棒を付けたら張れそうだね。|Lace the sail, then fit the spar.'
 if(on('boatBtn')&&!f.voyage){
  if(!f.sailIn)return '大きな帆が足りないね。|The mainsail is missing.'
  if(!f.flagIn)return 'てっぺんの旗はどこかな。|Where is the pennant?'
 }
 if(on('tap')&&!f.filled){
  if(!f.wheelOn)return '蛇口のハンドルがないね。|The tap is missing a wheel.'
  if(!f.placed)return '先に水を受けるものを置こう。|Set a jug beneath the spout.'
 }
 if(on('bottle')&&!f.floated)return '細くて底まで手が届かないね。|It’s too narrow to reach in.'
 if(on('lightSocket')&&sel==='lamp')return '裏の電池入れが空だね。|The battery compartment is empty.'
 if(on('lightSwitch')&&!f.night){
  if(!f.lampIn)return '照明が外れているよ。|The light is missing.'
  if(!f.filmIn)return '星空に重ねる板が要るね。|Something fits over the stars.'
 }
 if(on('optic')){
  if(sel==='cloudy')return 'くもりを取ってから使おう。|Polish the cloudy glass first.'
  if(sel==='globe'||sel==='bezel')return '玉を枠にはめてみよう。|Fit the globe in the bezel.'
 }
 if((on('signal')||on('wind'))&&!f.lit){
  if(!f.orbIn)return '灯台に光を集めるレンズがないね。|The lighthouse needs its lens.'
  if(!f.starIn)return '正面の飾りが外れているよ。|There’s a missing ornament on the front.'
  if(!f.wound)return 'まだぜんまいが巻かれていないよ。|It needs winding.'
 }
 return ''
}
