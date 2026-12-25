'use strict'
function glassGlyph(p,n,r){
 if(n)marineMark(p,n-1,0,0,.112,.928*r,0x105668)
 else D(p,wal,0,0,.093,.124*r,.034)
}
function glassDirection(p,n,r){
 if(n)arrow(p,ink,0,0,.087,r*.866,n===1?3:1)
 else B(p,wal,0,0,.091,r*.437,r*.126,.039)
}
function stripedKey(p,n,r,j){
 B(p,[0xb62c37,0xbe7a09,0x24784e,0x2156a0][j],0,0,.066,2*r,2*r,.049)
 glyph(G(p,0,0,.071),'number',n,.85*r,white)
}
function glassLocks(){
 const cover=part(S.well.p,'wellCover',0,1.374,.818)
 closeView('well','wellCover',cover,2.173,.072)
 const gate=show(G(cover),()=>!f.shutter)
 B(gate,0x825239,0,0,0,2.012,.433,.085)
 rim(gate,0,0,.046,1.929,.387,.029,.037,brass)
 const spindle=part(gate,'platePin',0,0,.076)
 D(spindle,brass,0,0,0,.159,.064)
 B(spindle,ink,0,0,.04,.118,.118,.021)
 for(const j of [-1,1]){
  B(gate,g,j*.564,0,.063,.579,.021,.019)
  for(const k of [-1,1])A(gate,g,j*.859,k*.109,.066,.031)
 }
 hitbox(spindle,0,0,.043,.61,.413,.092)
 const rimModel=p=>{
  ring(p,brass,0,0,0,.414,.046)
  for(let j of [-1,1]){ring(p,wal,0,0,j*.041,.389,.016);A(p,brass,.436*j,0,0,.067)}
 }
 item('bezel','灯台のレンズ枠|Lighthouse bezel',rimModel)
 item('lampLens','灯台のレンズ|Lighthouse lens',p=>{rimModel(p);items.globe.build(p)})
}
stages[1]=()=>{
 room('海辺の工房|Glass studio',0xffdeb4,0xa46742,0x72412a,'panel')
 room('港の展示室|Harbor gallery',0x9acaca,0xb98662,0x235168,'brick')
 marineItems();glassShop();glassSeat();glassHarbor()
 glassLight();glassChests();bottleTable();glassLocks();seaGear()
 const take=(id,at,hint,place,open='',need=[])=>step(id,at,'pick',hint,{place,open,need})
 function tray(id,at,hint,k=.641,drawer=at+'Tray',rx=-pi/2){
  take(id,at,hint,[P[drawer],0,.134,-.04,k,rx],drawer,[motions[drawer].requires])}
 const use=(id,at,hint,tool,target,opt={})=>step(id,at,'use',hint,{tool,target,...opt})
 const act=(id,at,hint,target,need,opt={})=>step(id,at,'act',hint,{target,need,...opt})
 function lock(id,at,hint,kind,answer,opt={}){
  const board=P[at+'Board']
  step(id,at,'lock',hint,{kind,answer,board,pad:[board,0,0,.034],drawer:at+'Tray',...opt})
 }
 const insert=(scale,z)=>({scale,frames:[[z+.382],[z+.161],[z]]})
 const turn={pose:driverPose,scale:.843,frames:[[.287],[.061],[-.156],[-.156,-pi/2],[-.156,-pi],[.302,-pi]],delay:139}
 lock('dawnLock','locker','ガラスの魚の金色のしまを数えよう。赤３、黄１、緑４、青２だよ。','color','3142',{drawer:'dawnTray',count:6,drawKey:stripedKey})
 tray('cord','locker','太陽の引き出しから帆綱を取ろう。',.647,'dawnTray')
 take('cloth','display','魚の下の箱に近づき、ふたを開けて帆布を取ろう。',[P.shellBed,0,0,0,.716,-pi/2],'shellLid')
 step('rigged','locker','mix','帆布と帆綱を組み合わせて綱を通そう。',{pair:['cloth','cord'],assembly:'lash'})
 lock('seamLock','kit','舟のベンチの飾りは、波・貝・ヒトデ・魚の順だよ。','marine','4132',{count:5,drawKey:glassGlyph})
 tray('spar','kit','道具箱の引き出しから帆の横棒を取ろう。',1.013)
 step('sail','locker','mix','綱を通した帆布と横棒を組み合わせよう。',{pair:['rigged','spar'],assembly:'spar'})
 use('sailIn','locker','帆船に近づき、柱の左側に帆を張ろう。','sail','mast',{fit:insert(1,.031)})
 take('flag','seat','舟のベンチの座面に近づき、持ち上げて三角旗を取ろう。',[P.flagRest,0,0,0,.52,-pi/2],'seatLid')
 use('flagIn','locker','帆船の柱のてっぺんに三角旗を付けよう。','flag','flagPin')
 act('voyage','locker','帆船の右下のボタンを押そう。','boatBtn',['sailIn','flagIn'],{drawer:'boatHatch'})
 take('passKey','locker','船の下にある引き出しから港の鍵を取ろう。',[P.boatShelf,0,0,0,.694,-pi/2],'boatHatch',['voyage'])
 step('toHarbor','pass','go','工房の奥の扉に港の鍵を使おう。',{tool:'passKey',fx:'key',fit:fitDoor('pass')})

 lock('shipLock','jetty','帆の色は左から青・黄・緑・赤・青だよ。','color','31203')
 tray('wheel','jetty','帆船の絵の下の引き出しからハンドルを取ろう。',.713)
 use('wheelOn','well','貝の水場を接写し、蛇口の右の軸にハンドルをはめよう。','wheel','tap',{fit:insert(.69,0)})
 take('can','jar','ガラス筒の隣の水差しを取ろう。',[P.jugMat,0,.036,0,.828,0])
 use('placed','well','蛇口の下に水差しを置こう。','can','waterPlace')
 act('filled','well','ハンドルを回して水差しを満たそう。','tap',['wheelOn','placed'],{sceneFx:()=>streamFrames([{run:.56,stream:0},{run:1,stream:.3},{run:1,stream:.72},{run:1,stream:1},{run:0,stream:0}])})
 take('fullCan','well','水の入った水差しを取ろう。',[P.waterPlace,0,.002,0,1,0],'',['filled'])
 use('floated','jar','ガラス筒に水を注いで、底の浮きを浮かせよう。','fullCan','bottle',{sceneFx:()=>streamFrames([{tip:.21,level:0},{tip:1.1,level:.21},{tip:1.1,level:.545},{tip:1.1,level:.954},{tip:.447,level:1}])})
 take('float','jar','水面まで上がってきた浮きを取ろう。',[P.floatRest,0,0,0,.644,-pi/2],'',['floated'])
 use('docked','coffer','潮だまりの小箱の上、右のくぼみに浮きをはめよう。','float','starCup')
 lock('finLock','coffer','工房にあったガラスの魚をもう一度見よう。左から右・左・左・右を向いているよ。','direction','2112',{need:['docked'],count:3,drawKey:glassDirection})
 tray('film','coffer','小箱の引き出しから夜空の板を取ろう。',.921)
 take('star','coffer','小箱の上で浮きから外れたヒトデを取ろう。',[P.starRest,0,0,0,.668,-pi/2],'',['finLock'])


 take('lamp','lightbox','工房のステンドグラスの下の棚から照明を取ろう。',[P.lampRest,0,0,0,.719,0])
 take('cell','lightbox','同じ棚の右側から電池を取ろう。',[P.batteryRest,0,0,0,.737,0])
 step('powered','lightbox','mix','照明を拡大し、裏返して電池を選び、照明をタップしよう。',{pair:['lamp','cell'],mount:{base:'lamp',face:'back',scale:.736,position:[0,-.079,-.202]}})
 use('lampIn','lightbox','ステンドグラスの星空の下に照明を取り付けよう。','powered','lightSocket',{fit:insert(.576,.046)})
 use('filmIn','lightbox','ステンドグラスの星空に、穴のあいた板を重ねよう。','film','maskSlot',{fit:insert(1/.43,0)})
 act('night','lightbox','窓の右下にある赤いボタンで灯りをつけよう。','lightSwitch',['lampIn','filmIn'])
 lock('duskLock','locker','夜空の板に光った星の数を、最初の装置へ。赤２、黄４、緑１、青３だよ。','color','2413',{panel:'dawnLock',drawer:'duskTray',need:['night','dawnLock']})
 tray('windKey','locker','月の引き出しからぜんまい巻きを取ろう。',.798,'duskTray')
 use('shutter','well','港の水場の下にある木の板に近づき、角穴にぜんまい巻きを差して回そう。','windKey','platePin',{fit:turn,leaveDetail:true})
 lock('tideLock','well','港の絵にある帆柱を低い順に１～４段として、２・４・１・２・３に合わせよう。','height','13012',{need:['shutter']})
 tray('bezel','well','水場の下の引き出しから灯台のレンズ枠を取ろう。',.76)
 take('cloudy','coffer','潮だまりの小箱の上、左の台からガラス玉を取ろう。',[P.orbRest,0,.078,0,.686,0])
 take('rag','kit','工房の道具箱の上から磨き布を取ろう。',[P.clothPad,0,.055,0,.985,-pi/2])
 step('globe','beacon','mix','磨き布でくもったガラス玉を磨こう。',{pair:['cloudy','rag'],fx:'wipe'})
 step('lampLens','beacon','mix','レンズ枠に磨いたガラス玉をはめよう。',{pair:['bezel','globe'],assembly:'globe'})
 use('orbIn','beacon','灯台の上の窓にレンズをはめよう。','lampLens','optic',{fit:insert(.57,0)})
 use('starIn','beacon','灯台の中央にヒトデをはめよう。','star','starBase',{fit:insert(.684,.047)})
 use('wound','beacon','灯台の左下の四角い穴に、もう一度ぜんまい巻きを使おう。','windKey','wind',{fit:turn,need:['orbIn','starIn']})
 act('lit','beacon','右下のボタンを押して灯台をともそう。','signal',['wound'],{drawer:'beaconHatch'})
 take('exitKey','beacon','灯台の下の小さな引き出しから鍵を取ろう。',[P.beaconRest,0,0,0,.834,-pi/2],'beaconHatch',['lit'])
 step('exitHarbor','exit','go','港の右手の扉に灯台の鍵を使おう。',{tool:'exitKey',fx:'key',fit:fitDoor('exit')})
 for(const [i,s] of steps.entries())s.hint+='|'+glassSolutions[i]
}
const glassSolutions=[
 'Count the fish stripes. Red 3, yellow 1, green 4, blue 2.',
 'Take the cord from the sun drawer.','Look inside the box under the fish and take the sailcloth.',
 'Lace the cloth with the cord.','The bench shows a wave, shell, starfish and fish.',
 'Take the spar from the chest drawer.','Attach the spar to the laced sail.','Fit the sail to the left of the mast.',
 'Lift the seat of the dinghy bench and take the pennant.','Add the pennant at the top of the mast.',
 'Push the button at the bottom right of the ship.','Take the key from the drawer underneath the model.',
 'Use the harbor key in the studio door.','The sails are blue, yellow, green, red, blue.',
 'Take the valve wheel below the ships.','Put the wheel on the right spindle next to the tap.',
 'Take the jug beside the glass cylinder.','Set the jug under the spout.','Turn the wheel to fill the jug.',
 'Take the full jug.','Pour the water into the glass cylinder.','Take the float from the surface.',
 'Put the float in the right recess on top of the tide pool chest.',
 'Look at the glass fish in the studio again. They face right, left, left, right.',
 'Take the night sky panel from the drawer.','Take the starfish from the float on the chest.',
 'Return to the studio and take the light below the stained glass.','Take the battery on the right of the same shelf.',
 'Inspect the light. Flip it, select the battery, then tap the light.','Fit the light below the stars.',
 'Overlay the perforated panel on the stars.','Press the red button at the lower right.',
 'Use the first panel again. Count the lit stars. Red 2, yellow 4, green 1, blue 3.',
 'Take the winding key from the moon drawer.','Use the winder in the square hole of the wooden panel below the tap.',
 'Match the mast heights in the harbor picture. Shortest is 1. Set 2, 4, 1, 2, 3.',
 'Take the bezel below the tap.','Take the glass sphere on top of the tide pool chest.',
 'Get the polishing cloth from the top of the sailmaker’s chest in the studio.',
 'Polish the cloudy glass ball with the cloth.','Fit the polished sphere into the bezel.',
 'Install the lens near the top of the lighthouse.','Fit the starfish on the lighthouse.',
 'Use the winder in the lower left square hole.','Push the button at the lower right to light the beacon.',
 'Collect the key from the drawer under the lighthouse.','Unlock the exit on the right of the harbor gallery.'
]
