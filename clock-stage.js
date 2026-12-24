'use strict'
// A miniature clockmaker's shop. The code belongs to each puzzle's
// receiving piece of furniture. All its clues are on other objects.
function brightCount(v,k,r,j){
 B(v,[0xb02e47,0xc37e0c,0x237b51,0x2368ac][j],0,0,.072,2.04*r,2.08*r,.046,.024)
 glyph(G(v,0,0,.054),'number',k,.911*r,white)
}
function lightSwitch(v,k,r){
 // A neutral setting before the visitor has chosen either on or off.
 B(v,wal,0,0,.079,r*1.861,r*2,.054,.032)
 if(!k)B(v,sand,0,0,.125,1.12*r,.169*r,.032)
 else D(v,k===1?ink:lemon,0,0,.127,r*.72,.054)
}
function halfShutter(v,k,r){
 for(let j=0;j<2;j++){
  const lit=j===0?k===1||k===2:k===2||k===3
  B(v,lit?lemon:ink,(j-.5)*.829*r,0,.084,.764*r,1.523*r,.043,.026)
 }
}
function planetSize(v,k,r,j){
 const gem=G(v,0,0,.099);gem.rotation.z=pi/4
 if(k){
  const side=(.101+.404*k)*r
  B(gem,palette[j],0,0,0,side,side,.067,.014)
  B(gem,0xfff3d1,-.265*side,.265*side,.036,.211*side,.079*side,.009)
 }else rim(gem,0,0,0,.87*r,.87*r,.024,.057,palette[j])
}
stages[1]=()=>{
 room('雪の時計工房|Snowy clock shop',0xf6cc9c,0xab7146,0x73462f,'panel')
 room('星の天文室|Starlight observatory',0x4d6086,0x9f6950,0x263956,'panel')
 clockItems();clockDrivers()
 clockLodge();starTower();clockBench();clockCase();installMechanisms()
 const take=(id,at,hint,place,open='',need=[])=>step(id,at,'pick',hint,{place,open,need})
 const use=(id,at,hint,tool,target,opt={})=>step(id,at,'use',hint,{tool,target,...opt})
 const act=(id,at,hint,target,need,sceneFx)=>step(id,at,'act',hint,{target,need,sceneFx})
 const lock=(id,at,hint,kind,answer,opt={})=>step(id,at,'lock',hint,{kind,answer,drawer:at+'Tray',pad:[S[at].p,0,1.455,.672],...opt})
 function trayItem(id,at,hint,size=.719,z=-.121,rx=-pi/2){
  const drawer=at+'Tray'
  take(id,at,hint,[P[drawer],0,.134,z,size,rx],drawer,[motions[drawer].requires])
 }
 const pose=(scale,x,y,z)=>({scale,frames:[[z+.43,0,x,y],[z+.179,0,x,y],[z,0,x,y]]})
 const swing=(key,values)=>async()=>{
  for(const value of values){temp[key]=value;sync();await wait(139)}
  delete temp[key]
 }
 take('slide','stool','ベンチの脇に置かれた、月の絵の板を取ろう。|Take the moon slide beside the bench.',[P.stoolSide,0,0,0,.78,-pi/2])
 lock('gridLock','window','幻灯板の裏で明るい窓は、上段の中央、中段の両端、下段の左と中央だよ。|Copy the lit windows on the back. Top centre, both middle corners, bottom left and centre.','grid','010101110',{clueItem:'slide'})
 trayItem('winder','window','窓の引き出しからぜんまい巻きを取ろう。|Take the winder from beneath the candles.',.729,-.078)
 lock('colorLock','cuckoo','舞台の人形の服を左から見て、黄・青・赤・緑に合わせよう。|Copy the costumes from the left. Yellow, blue, red, green.','color','1302')
 trayItem('bob','cuckoo','鳩時計の引き出しから飾り玉を取ろう。|Take the pendulum bob from the drawer.')
 take('stem','bench','修理台の手前に置かれた振り子の棒を取ろう。|Take the rod from the front of the workbench.',[P.rodRest,0,0,0,.815,-pi/2])
 step('pendulum','cuckoo','mix','振り子の棒に飾り玉を取り付けよう。|Fit the bob to the pendulum rod.',{pair:['stem','bob'],assembly:'rod'})
 use('pendulumIn','cuckoo','鳩時計の文字盤のすぐ下に振り子を掛けよう。|Hang the pendulum just below the dial.','pendulum','pivot',{fit:{scale:1.028,frames:[[.43,0,0,-.445],[.086,0,0,-.445],[.044,0,0,-.523]]}})
 take('weight','stool','ベンチの座面を持ち上げて、松ぼっくりのおもりを取ろう。|Lift the seat and take the pinecone weight.',[P.insideBench,0,0,0,.72,-pi/2],'seatTop')
 use('weightIn','cuckoo','振り子の左に下がる鎖の先におもりを掛けよう。|Hook the weight onto the left chain.','weight','weightHook',{fit:{scale:.641,frames:[[.303,0,.046,-.276],[.026,0,.046,-.276],[.008,0,.046,-.336]]}})
 use('cuckooWound','cuckoo','文字盤の右の四角い軸にぜんまい巻きをはめて回そう。|Use the winder on the square spindle to the right of the dial.','winder','cuckooSpring',{fit:fitSpring(P.cuckooSpring)})
 act('ticking','cuckoo','文字盤の左にあるレバーを下げよう。|Pull the lever on the left of the dial.','startClock',['weightIn','pendulumIn','cuckooWound'],swing('angle',[.149,-.156,.132,-.121,0]))
 take('passKey','cuckoo','小鳥が出たら、そのそばの小さな棚から鍵を取ろう。|Take the key from the ledge beside the cuckoo.',[P.birdShelf,0,0,0,.622,-pi/2],'',['ticking'])
 step('toTower','pass','go','からくりの鍵を工房の扉の鍵穴に差し込もう。|Use the chalet key in the workshop door.',{tool:'passKey',fx:'key',fit:fitDoor('pass')})
 lock('heightLock','scope','工房のろうそくを低い順に１〜４段とすると、左から３・１・４・２・４・１だよ。|Match the candle heights, shortest at 1. Set 3, 1, 4, 2, 4, 1.','height','203130')
 trayItem('hood','scope','望遠鏡の下からレンズ枠を取ろう。|Take the lens mount below the telescope.')
 take('glass','case','道具箱の上の丸いクッションからレンズを取ろう。|Pick up the cloudy lens from the round pad.',[P.lensRest,0,0,0,.804,-pi/2])
 take('cloth','window','工房の窓辺にあるクロスを取ろう。|Take the cloth on the workshop windowsill.',[P.sill,0,0,0,.64,-pi/2])
 step('lens','scope','mix','クロスでくもったレンズを磨こう。|Polish the cloudy lens with the cloth.',{pair:['glass','cloth'],fx:'wipe'})
 step('optic','scope','mix','きれいなレンズを丸いレンズ枠にはめよう。|Fit the clean lens in the round mount.',{pair:['hood','lens'],assembly:'lens'})
 use('lensIn','scope','望遠鏡の手前の筒に、枠付きレンズをはめよう。|Fit the framed lens into the near end of the telescope.','optic','lensMount',{fit:pose(.367,0,0,.053)})
 act('focused','scope','望遠鏡の台のつまみを回してピントを合わせよう。|Turn the focusing wheel on the telescope base.','knurl',['lensIn'])
 lock('starLock','chart','望遠鏡で見えた惑星の上の星を数えると、赤３、黄１、緑２、青４だよ。|Count the stars above each planet. Red 3, yellow 1, green 2, blue 4.','color','3124',{count:6,drawKey:brightCount})
 trayItem('hour','chart','投影台の引き出しから短針を取ろう。|Take the hour hand from the projector drawer.')
 lock('lightLock','tower','火のついたろうそくは左から１・３・４・６番目。残りは黒に合わせよう。|Light positions 1, 3, 4 and 6 to match the candles. Set the others to black.','light','212212',{count:3,drawKey:lightSwitch})
 trayItem('minute','tower','大時計の下の引き出しから長針を取ろう。|Take the minute hand below the large clock.')
 use('hourIn','tower','文字盤の真ん中の奥側に、短い針をはめよう。|Slide the short hand onto the dial spindle first.','hour','handsPin',{fit:handFit(false)})
 use('minuteIn','tower','短針の上から、同じ軸に長針をはめよう。|Fit the minute hand over the hour hand.','minute','handsPin',{need:['hourIn'],fit:handFit(true)})
 lock('sizeLock','case','惑星の大きさに合わせて、ひし形を赤から順に中・小・大・中にしよう。|Copy the sizes of the planets. Medium, small, large, medium.','size','2132',{pad:[S.case.p,0,.868,.595],count:4,drawKey:planetSize})
 trayItem('crank','case','星模様の道具箱からハンドルを取ろう。|Take the crank from the star case.',.581,-.125,-pi/2)
 use('handleIn','carillon','人形の舞台の右下の角穴にハンドルをはめよう。|Insert the crank in the square socket on the right of the stage.','crank','handleHole',{fit:{pose:driverPose,scale:.765,frames:[[.462],[.112],[-.057]]}})
 act('cranked','carillon','取り付けたハンドルを回そう。|Turn the fitted crank.','handleHole',['handleIn'],swing('crankAngle',[-.79,-1.57,-2.36,-pi]))
 act('parade','carillon','舞台の左の緑のボタンを押そう。|Push the green button on the left to start the little show.','knob',['cranked'])
 steps.at(-1).drawer='stageHatch'
 take('wheel','carillon','舞台の小窓から歯車を取り出そう。|Take the broken gear from the stage hatch.',[P.gearShelf,0,0,0,.627,-pi/2],'stageHatch',['parade'])

 take('token','bench','工房の修理台の引き出しを開け、星形の飾りを取ろう。|Open the workbench drawer and take the star.',[P.toolTray,0,.134,-.066,.687,-pi/2],'toolTray')
 use('atlasOpen','globe','地球儀の手前、星形のくぼみに飾りをはめよう。|Fit the star in the matching recess on the globe.','token','atlasCatch',{fit:pose(.364,0,.012,.025),drawer:'hemisphere'})
 take('lamp','globe','地球儀を開けて中の幻灯機を取ろう。|Take the slide lantern inside the globe.',[P.globeShelf,0,0,0,.782,-pi/2],'hemisphere',['atlasOpen'])
 take('cell','chart','投影台の上にある乾電池を取ろう。|Take the battery on the projector stand.',[P.chartEdge,0,0,0,.664,-pi/2])
 step('powered','chart','mix','幻灯機を拡大して裏返し、乾電池を選んで幻灯機をタップしよう。|Inspect the lantern and turn it over. Choose the battery and tap the lantern.',{pair:['lamp','cell'],mount:{base:'lamp',face:'back',scale:.65,position:[0,-.212,-.171]}})
 step('projector','chart','mix','電池入りの幻灯機を正面に向け、月の幻灯板をはめよう。|Turn the powered lantern to the front and fit the moon slide.',{pair:['powered','slide'],mount:{base:'powered',face:'front',scale:.56,position:[0,.013,.191]}})
 use('lampIn','chart','月の幻灯機を投影台の右の受け皿に置こう。|Place the moon lantern on the right of the projection stand.','projector','lampDock')
 lock('moonLock','carillon','投影された月の明るい側を左から読むと、左半分・両方・右半分・両方暗い、だよ。|Match the illuminated halves of the moons. Left, both, right, neither.','halves','1230',{drawKey:halfShutter})
 trayItem('clamp','carillon','人形の舞台の下の引き出しから固定具を取ろう。|Take the gear clamp from under the stage.')
 use('clamped','bench','修理台の緑の台座に固定具を取り付けよう。|Fit the clamp in the green bed of the workbench.','clamp','visePlate')
 use('wheelOn','bench','歯の欠けた歯車を固定具の中央に置こう。|Seat the damaged wheel on the clamp spindle.','wheel','visePlate',{need:['clamped']})
 act('jawsClosed','bench','修理台の左のつまみを回して歯車を固定しよう。|Tighten the knob on the left to hold the wheel.','viseScrew',['wheelOn'])
 take('tooth','case','星模様の道具箱の左上の小さなふたを開け、替え歯を取ろう。|Lift the little lid on the left of the star case and take the spare tooth.',[P.spareRest,0,0,0,.289,-pi/2],'jewelLid')
 use('toothOn','bench','固定した歯車の欠けた部分に替え歯を合わせよう。|Put the spare tooth in the gap on the clamped wheel.','tooth','visePlate',{need:['jawsClosed']})
 act('mended','bench','修理台の赤いレバーを下げて、替え歯を押し込もう。|Press down the red lever to set the replacement tooth.','viseLever',['toothOn'],swing('punch',[true,true,false]))
 take('repaired','bench','修理台から歯車を取り出そう。|Lift the repaired wheel from the workbench.',[P.finishedRest,0,0,0,.991,-pi/2],'',['mended'])
 use('gearIn','tower','大時計の左下の軸に歯車をはめよう。|Fit the repaired gear on the lower left spindle.','repaired','gearPin',{fit:pose(.672,0,0,.063)})
 use('towerWound','tower','大時計の右下の軸にぜんまい巻きをはめて回そう。|Wind the clock on the lower right spindle.','winder','towerSpring',{need:['gearIn'],fit:fitSpring(P.towerSpring)})
 act('ringing','tower','文字盤の右のレバーを下げよう。|Pull down the lever to the right of the dial.','chimeLever',['towerWound','minuteIn'],swing('strike',[.27,.65,1]))
 steps.at(-1).drawer='chimeHatch'
 take('exitKey','tower','文字盤の下の小さな引き出しから星の鍵を取ろう。|Take the star key from the small clock drawer.',[P.keyShelf,0,0,0,.696,-pi/2],'chimeHatch',['ringing'])
 step('exitTower','exit','go','星の鍵を天文室の出口の鍵穴に差し込もう。|Use the star key on the observatory exit.',{tool:'exitKey',fx:'key',fit:fitDoor('exit')})
}
