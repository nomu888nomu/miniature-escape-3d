'use strict'
// All keys are real parts of the cabinets. The input translates things
// seen in the rooms (a flock, flower colours, mail, lighthouse bands).
function flowerNumber(v,k,r,index){
 const col=[0xc83a52,0xd18a11,0x258250,0x2762af][index]
 B(v,col,0,0,.072,2.04*r,2.06*r,.046,.026)
 glyph(G(v,0,0,.056),'number',k,.909*r,white)
}
function birdNumber(v,k,r,index){
 const size=[.29,.473,.634][index]*r
 const body=G(v,-.58*r,-.446*r,.082)
 A(body,sea,0,size*.54,0,size*.83,size*.597,.032)
 A(body,sea,size*.496,size*.986,0,size*.405,size*.41,.032)
 A(body,wal,size*.557,size*1.056,.032,.014)
 A(body,clay,size*.969,size*.974,0,size*.261,.017,.028)
 B(body,sea,-size*.688,size*.466,0,size*.872,size*.25,.032).rotation.z=-.304
 glyph(G(v,.591*r,0,.023),'number',k,r*.768,ink)
}
function windowLight(v,k,r){
 B(v,wal,0,0,.072,1.894*r,2.04*r,.043,.027)
 D(v,k?lemon:ink,0,0,.096,r*.786,.042)
}
function mailStage(){
 room('丘の郵便局|Hill post office',0xc0ded0,0xc28855,0x236361,'panel')
 room('荷造り工房|Packing workshop',0xf6d7ac,0xb57950,0x885c43,'dots')
 room('空の発着所|Sky harbour',0xffd9b0,0xc88c5b,0x346580,'panel')
 postalItems();workshopItems()
 mailLobby();mailWorkshop();mailLoft(2)
 const take=(id,at,hint,place,open='',need=[])=>step(id,at,'pick',hint,{place,open,need})
 const use=(id,at,hint,tool,target,opt={})=>step(id,at,'use',hint,{target,tool,...opt})
 const task=(id,at,hint,target,need,sceneFx)=>step(id,at,'act',hint,{target,need,sceneFx})
 const lock=(id,at,hint,kind,answer,opt={})=>step(id,at,'lock',hint,{kind,answer,drawer:at+'Tray',pad:[S[at].p,0,1.455,.672],...opt})
 const trayItem=(id,at,hint,size=.714,z=-.09,rx=-pi/2)=>{
  const drawer=at+'Tray'
  take(id,at,hint,[P[drawer],0,.134,z,size,rx],drawer,[motions[drawer].requires])
 }
 // First the scenery unlocks the stamp. Only a stamped, postmarked card
 // fits the gate, so even a player who finds the door first keeps the clue.
 take('card','parcel','小包の山の右の箱に載った絵はがきを取ろう。|Pick up the card on the smaller parcel.',[P.smallShelf,0,0,0,.83,-pi/2])
 lock('heightLock','sorter','はがきの裏にある家の階数を左から読もう。棒の段数を２・４・１・３に合わせてね。|Turn over the postcard. Match the storeys of the houses from the left, 2, 4, 1, 3.','height','1302',{clueItem:'card'})
 trayItem('stamp','sorter','仕分け棚の引き出しから切手を取ろう。|Take the stamp from the sorting desk drawer.',.678)
 step('stamped','press','mix','はがきの宛名面を大きく表示してから、切手を選んではがきをタップしよう。|Inspect the address side of the card. Select the stamp, then tap the card.',{pair:['card','stamp'],mount:{base:'card',face:'front',scale:.236,position:[.361,.161,.024]}})
 take('inkBottle','garden','窓辺にあるインク瓶を取ろう。|Take the ink bottle by the window.',[P.gardenShelf,0,0,0,.64])
 use('inked','press','消印機の脇のインク入れに注ごう。|Pour ink into the inkwell beside the press.','inkBottle','inkWell',{fx:'pour'})
 use('paperIn','press','切手を貼ったはがきを消印機の台に置こう。|Put the stamped postcard on the press bed.','stamped','paperBed')
 task('printed','press','消印機のレバーを押して消印を付けよう。|Pull the lever to postmark the card.','stampLever',['inked','paperIn'],async()=>{
  temp.stamping=true;sync();await wait(274);temp.stamping=false
 })
 take('franked','press','台の上から消印の付いたはがきを取ろう。|Take the postmarked card.',[P.printShelf,0,0,0,.78,-pi/2],'',['printed'])
 step('firstPass','pass','go','消印のあるはがきを選び、扉の投入口をタップしよう。|Insert the postmarked card into the door slot.',{tool:'franked',fx:'ticket'})
 lock('gridLock','garden','仕分け棚の中に郵便物がある場所を点灯しよう。上段の左と中央、中段の右、下段の両端だよ。|Light the occupied cubbies. Top left and middle, middle right, and both bottom corners.','grid','110001101')
 trayItem('winder','garden','花窓の引き出しからぜんまいの鍵を取ろう。|Take the wind-up key from the drawer under the flowers.')
 take('buckleTool','basket','工房のかごのふたを開け、留め具外しを取ろう。|Lift the work basket lid and take the buckle lifter.',[P.toolRest,0,0,0,.841,-pi/2],'basketLid')
 step('loftPass','attic','go','工房の扉にぜんまいの鍵を差して回そう。|Use the wind-up key on the workshop door.',{tool:'winder',fx:'wind'})
 lock('countLock','roost','花窓には赤い花が３輪、黄が１輪、緑が４輪、青が２輪。色ごとに３・１・４・２と入力しよう。|Count the flowers by colour. Set red to 3, yellow to 1, green to 4 and blue to 2.','color','3142',{count:6,drawKey:flowerNumber})
 trayItem('seeds','roost','小鳥の窓辺の引き出しからえさを取ろう。|Take the birdseed from the drawer.')
 use('fed','roost','窓の下のえさ台にえさをまこう。|Pour the birdseed into the feeder.','seeds','feeder',{fx:'pour'})
 lock('birdLock','press','小鳥のくちばしの向きを左端から読んで、左・右・右・左・右・左・左にしよう。|Match the beaks from the left. Left, right, right, left, right, left, left.','arrow','0110100',{count:2,drawKey:(v,k,r)=>glyph(v,'arrow',k?1:3,r)})
 trayItem('scissors','press','消印機の下の引き出しからはさみを取ろう。|Take the scissors from under the press.',.8)
 use('twineCut','parcel','小包の山のひもをはさみで切ろう。|Cut through the string on the large parcel.','scissors','twine',{fx:'cut',drawer:'packLid'})
 take('lantern','parcel','大きな小包の中からランタンを取ろう。|Take the lantern from the open parcel.',[P.packShelf,0,0,0,.753,-pi/2],'packLid',['twineCut'])
 take('cell','beacon','岬の模型の手前にある乾電池を取ろう。|Take the battery in front of the coastal model.',[P.cellShelf,0,0,0,.663,-pi/2])
 step('workingLamp','beacon','mix','ランタンを拡大し、裏返してから乾電池を選び、ランタンをタップしよう。|Flip the lantern over. Select the battery, then tap the lantern.',{pair:['lantern','cell'],mount:{base:'lantern',face:'back',scale:.62,position:[0,-.345,-.121]}})
 use('lit','beacon','灯ったランタンを岬の模型の右手前の台に置こう。|Set the lit lantern on the right pedestal of the model.','workingLamp','socket')
 lock('stripeLock','loom','灯台の赤い帯を左の塔から数えよう。４・２・３だよ。|Count the red bands on each lighthouse from the left. Set 4, 2, 3.','number','423')
 trayItem('paperRoll','loom','結び機の下の引き出しから荷札の用紙を取ろう。|Take the label roll from the bow maker drawer.',.641,-.128,0)
 use('rollIn','scale','はかりの右上の軸に荷札の用紙を通そう。|Fit the label roll to the upper spindle beside the scale.','paperRoll','paperRod')
 lock('lightLock','scale','岬の家々で、明かりがついたのは左から１・３・４・７番目。そこだけ点灯してね。|Light buttons 1, 3, 4 and 7 from the left to match the lit windows.','lamps','1011001',{count:2,drawKey:windowLight})
 trayItem('ribbon','scale','はかりの下の引き出しからリボンを取ろう。|Take the ribbon from the scale drawer.',.54,-.122,0)
 take('grip','bike','郵便自転車の荷台から手回しハンドルを取ろう。|Take the crank from the rear rack.',[P.bikeRack,0,0,0,.61])
 use('unbuckled','bike','留め具外しを使って、自転車のかばんを開けよう。|Open the mailbag with the buckle lifter.','buckleTool','buckle',{drawer:'bagFlap'})
 take('teddy','bike','かばんの中のくまを取ろう。|Take the teddy from the bag.',[P.bagShelf,0,0,-.025,.5],'bagFlap',['unbuckled'])

 use('reelOn','loom','リボン結び機の左の軸にリボンをはめよう。|Put the ribbon on the left spindle.','ribbon','ribbonPost')
 task('strung','loom','真ん中の二本の棒をタップし、リボンを渡そう。|Tap the middle posts to draw out the ribbon.','ribbonGuide',['reelOn'])
 use('gripOn','loom','結び機の右の軸に手回しハンドルを付けよう。|Attach the hand crank to the right socket.','grip','drive')
 task('knotted','loom','手回しハンドルを回して蝶結びを作ろう。|Turn the crank to form a bow.','drive',['strung','gripOn'],async()=>{
  for(const a of [-1.57,-3.15,-4.71]){temp.turning=a;sync();await wait(138)}temp.turning=0
 })
 use('cutBow','loom','機械の中央の蝶結びをはさみで切り離そう。|Snip the bow free with the scissors.','scissors','ribbonGuide',{fx:'cut',need:['knotted']})
 take('bow','loom','切り離した蝶結びを取ろう。|Take the finished bow.',[P.bowPlace,0,0,0,.87],'',['cutBow'])
 step('gift','work','mix','くまと蝶結びのリボンを合わせよう。|Combine the teddy and the bow.',{pair:['teddy','bow']})
 lock('sizeLock','beacon','小鳥を大きさ別に数えると、小が３羽、中が２羽、大が２羽。３・２・２にしよう。|Count birds by size. Set 3 small, 2 medium and 2 large.','birds','322',{count:8,drawKey:birdNumber})
 trayItem('emptyBox','beacon','岬の模型の下から空の小箱を取ろう。|Take the carton from the drawer under the model.',.856,-.121,0)
 use('boxOn','work','荷造り台の緑のマットに空の小箱を置こう。|Place the carton on the green mat.','emptyBox','mat')
 use('giftIn','work','リボンを付けたくまを小箱に入れよう。|Place the dressed teddy in the carton.','gift','mat',{need:['boxOn']})
 task('covered','work','台の右側にあるふたをタップして、箱を閉じよう。|Tap the lid on the right to close the box.','lidOn',['giftIn'])
 take('strip','loom','結び機の左の軸から残りのリボンを取ろう。|Take the remaining ribbon from the left spindle.',[P.stripRest,0,0,0,.81],'',['cutBow'])
 use('wrapped','work','残りのリボンをふたに掛けて包もう。|Use the remaining ribbon on the lid to wrap the parcel.','strip','lidOn',{need:['covered']})
 take('packed','work','荷造り台の小包を取ろう。|Take the wrapped parcel from the table.',[P.wrappedShelf,0,0,0,1.296],'',['wrapped'])
 use('weighed','scale','はかりの丸い皿に小包を載せよう。|Place the parcel on the round weighing pan.','packed','pan')
 task('tagPrinted','scale','はかりの右の赤いボタンで荷札を印刷しよう。|Press the red button beside the scale to print a tag.','printButton',['weighed','rollIn'])
 take('tag','scale','印刷口に出てきた荷札を取ろう。|Take the tag from the printer slot.',[P.slipShelf,0,0,.083,.662,-pi/2],'',['tagPrinted'])
 use('tagOn','scale','はかりの上の小包に荷札を結ぼう。|Tie the tag onto the parcel on the scale.','tag','pan')
 take('shipment','scale','荷札を付けた小包をはかりから取ろう。|Collect the labelled parcel from the scale.',[P.pan,0,.105,0,1.067],'',['tagOn'])
 lock('flagLock','flight','花窓の旗を左から読んで、青・黄・赤・緑・黄に合わせよう。|Copy the pennants at the post office. Blue, yellow, red, green, yellow.','color','31021')
 trayItem('propeller','flight','発着台の引き出しからプロペラを取ろう。|Take the propeller from the dock drawer.',.73,-.23)
 use('propIn','flight','気球の右側の軸にプロペラを取り付けよう。|Fit the propeller on the right of the balloon.','propeller','propPin')
 use('wound','flight','工房で使ったぜんまいの鍵を発着台の左側で回そう。|Use the wind-up key again on the left of the dock.','winder','spring',{fx:'wind'})
 use('cargo','flight','気球のかごに発送用の小包を入れよう。|Put the labelled parcel in the balloon basket.','shipment','basket')
 task('launched','flight','発着台の右下のレバーを押して、気球を送り出そう。|Use the lower right lever to send the balloon on its way.','flyLever',['propIn','wound','cargo'],async()=>{
  for(let j=1;j<=4;j++){temp.rise=[0,.055,.317,.826,1.727][j];temp.propTurn=j*1.111;sync();await wait(146)}temp.rise=0
 })
 take('skyKey','flight','気球があった台から雲の鍵を取ろう。|Take the cloud key where the balloon stood.',[P.keyShelf,0,0,0,.84,-pi/2],'',['launched'])
 step('escaped','exit','go','雲の鍵を空の発着所の出口に使おう。|Unlock the exit with the cloud key.',{tool:'skyKey',fx:'key'})
}
stages[1]=mailStage
