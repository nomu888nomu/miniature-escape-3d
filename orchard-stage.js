'use strict'
function carvedKey(p,k,r){
 if(k)orchardSymbol(p,k-1,0,0,.098,r*.956,0x224a38)
 else D(p,0x976340,0,0,.069,r*.091,.026)
}
function flightKey(p,k,r){
 if(k)arrow(p,ink,0,0,.08,r*.865,k===1?3:1)
 else B(p,wal,0,0,.091,r*.431,r*.122,.051)
}
function jamKey(p,k,r,j){
 B(p,[0xbf8100,0xb33145,0x245994,0x1b7141][j],0,0,.062,2*r,2*r,.059)
 glyph(G(p,0,0,.069),'number',k,.841*r,white)
}
function branchKey(p,k,r,j){
 glyph(p,'number',k,.803*r,ink)
 for(let t=0;t<4;t++)B(p,t===j?0x21724e:0xc09c6a,-.843*r,(t-1.5)*.416*r,.112,.317*r,.213*r,.059,.007)
}
stages[1]=()=>{
 room('木漏れ日の売店|Farm shop',0xf0d29b,0xac6c43,0x704c35,'stripe')
 room('果樹園の温室|Orchard greenhouse',0xc5dfcb,0xba825c,0x2b6256,'tile')
 orchardItems();orchardExtras();orchardShop();orchardGarden()
 orchardFixtures();picnicTable();orchardPress()
 const take=(id,at,hint,place,open='',need=[])=>step(id,at,'pick',hint,{place,open,need})
 function tray(id,at,hint,k=.647,drawer=at+'Tray',rx=-pi/2){
  take(id,at,hint,[P[drawer],0,.134,-.041,k,rx],drawer,[motions[drawer].requires])}
 const use=(id,at,hint,tool,target,opt={})=>step(id,at,'use',hint,{tool,target,...opt})
 const act=(id,at,hint,target,need,opt={})=>step(id,at,'act',hint,{target,need,...opt})
 function lock(id,at,hint,kind,answer,opt={}){
  const board=P[at+'Board']
  step(id,at,'lock',hint,{kind,answer,board,pad:[board,0,0,.034],drawer:at+'Tray',...opt})
 }
 const insert=(scale,z)=>({scale,frames:[[z+.373],[z+.164],[z]]})
 // Both answers use the same physical tumblers and the same saved positions.
 lock('westLock','hutch','ベンチの花飾りの順に、リンゴ・キノコ・ドングリ・葉・リンゴに合わせよう。|Read the bench trim. Apple, mushroom, acorn, leaf, apple.','orchard','13421',{drawer:'westTray',count:5,drawKey:carvedKey})
 tray('dirty','hutch','花の引き出しから、くすんだメダルを取ろう。|Take the tarnished medallion from the blossom drawer.',.741,'westTray')
 lock('eastLock','hutch','窓辺の机の側面にあるメモの通り、ドングリ・葉・リンゴ・キノコ・葉に合わせよう。|The note on the desk reads acorn, leaf, apple, mushroom, leaf.','orchard','42132',{panel:'westLock',drawer:'eastTray'})
 tray('rag','hutch','太陽の引き出しから、布を取ろう。|Take the cloth from the sun drawer.',.661,'eastTray')
 step('medal','hutch','mix','布とくすんだメダルを組み合わせて磨こう。|Buff the tarnished medallion with the cloth.',{pair:['dirty','rag'],fx:'wipe'})
 use('diskIn','hutch','飾り棚の木にもう一歩近づき、左下の丸いくぼみにメダルをはめよう。|Zoom in on the tree. Insert the medallion in the lower left recess.','medal','groveSlot',{fit:insert(.41,.011)})
 lock('countLock','dresser','ジャム瓶の花を数えると、黄２、赤１、青４、緑３だよ。|Count the flowers on the jars. Yellow 2, red 1, blue 4, green 3.','color','2143',{count:6,drawKey:jamKey})
 tray('robin','dresser','机の引き出しから木彫りの青い鳥を取ろう。|Take the bluebird from the desk drawer.',.564)
 use('birdIn','hutch','飾り棚の木に近づき、枝の巣に青い鳥をのせよう。|Place the bluebird in the little nest.','robin','birdSeat')
 act('groveOn','hutch','木の右下にある赤いレバーを動かそう。|Pull the lever at the lower right of the tree.','groveLever',['birdIn','diskIn'],{drawer:'groveDoor'})
 take('passKey','hutch','木の下にある小窓から、温室の鍵を取ろう。|Take the greenhouse key from below the tree.',[P.groveShelf,0,0,0,.914,-.149],'groveDoor',['groveOn'])
 step('toGarden','pass','go','売店の奥の扉に温室の鍵を使おう。|Use the greenhouse key on the shop door.',{tool:'passKey',fx:'key',fit:fitDoor('pass')})

 take('seedBag','seat','花のベンチの脇にある種の袋を取ろう。|Take the seed packet from the bench.',[P.bookRest,0,0,0,.624,-pi/2])
 lock('tintLock','stall','種の袋の裏にある葉の色は、赤・緑・黄・青だよ。|The leaves on the back of the packet are red, green, yellow, blue.','color','0213',{clueItem:'seedBag'})
 tray('lid','stall','屋台の引き出しからコルクの栓を取ろう。|Take the cork from the stall drawer.',.521)
 take('honey','dresser','机の上の小箱を開け、はちみつの瓶を取ろう。|Open the box on the desk and take the honey jar.',[P.teaRest,0,0,0,.541,0],'teaLid')
 step('sealed','table','mix','はちみつの瓶にコルクの栓をしよう。|Fit the cork into the honey jar.',{pair:['honey','lid'],assembly:'seal'})
 take('trowel','seat','ベンチの座面を持ち上げ、移植ごてを取ろう。|Lift the seat and take the trowel.',[P.seatRest,0,0,0,.832,-pi/2],'seatLid')
 use('tilled','table','テーブルに近づき、左の鉢の土を移植ごてで掘ろう。|Dig a hole in the pot on the picnic table.','trowel','gardenPot',{sceneFx:()=>framesFor('dig',[1,2,3])})
 use('sown','table','土に開けた穴に、ひまわりの種をまこう。|Sow the sunflower seeds in the hole.','seedBag','gardenPot',{need:['tilled'],sceneFx:()=>framesFor('seed',[1,2,2])})


 lock('heightLock','vine','屋台のひさしは赤い布が短い順に１〜４段。左から２・４・１・３・２段にしよう。|Rank the red awning stripes by length. Set the bars to 2, 4, 1, 3, 2.','height','13021')
 tray('can','vine','木の下の引き出しからじょうろを取ろう。|Take the watering can from the tree drawer.',.563)
 take('valve','window','カーテンを開けて、窓辺のハンドルを取ろう。|Open the curtains and take the tap wheel.',[P.sillRest,0,0,0,.737,-pi/2],'drape')
 use('valveIn','fountain','水場に近づき、蛇口の右の軸にハンドルをはめよう。|Fit the wheel on the spindle to the right of the tap.','valve','tapWheel',{fit:insert(1/1.39,0)})
 use('canIn','fountain','じょうろを蛇口の真下に置こう。|Set the can under the spout.','can','waterSpot')
 act('filled','fountain','蛇口のハンドルを回し、水をためよう。|Turn the wheel to fill the can.','tapWheel',['canIn','valveIn'],{sceneFx:async()=>{
  for(const [wheel,flow] of [[.56,0],[1,.21],[1,.58],[1,1],[0,0]]){
   temp.water=wheel;temp.flow=flow;sync();await wait(153)
  }
 }})
 take('fullCan','fountain','水の入ったじょうろを持っていこう。|Take the full watering can.',[P.waterSpot,0,.02,0,1.06,0],'',['filled'])
 use('watered','vine','りんごの木の根元に水をあげよう。|Water the soil at the foot of the apple tree.','fullCan','soil',{sceneFx:()=>framesFor('pourTree',[1,2,2,1])})
 use('bloomed','table','種をまいた鉢にも水をあげよう。|Water the pot where you planted the seeds.','fullCan','gardenPot',{need:['sown'],sceneFx:()=>framesFor('rain',[1,2,2,1])})
 lock('birdLock','window','窓の外の鳥は、左から順に左・右・右・左・右を向いているよ。|The birds face left, right, right, left, right.','flight','12212',{drawKey:flightKey,count:3})
 tray('strainer','window','出窓の引き出しから金網を取ろう。|Take the strainer from the window drawer.',.718)
 lock('fruitLock','press','緑の線は枝の高さを示すよ。りんごの数を下から順に２・４・１・３にしよう。|The green marks show branch heights. Count apples from the bottom. Set 2, 4, 1, 3.','layers','2413',{count:6,drawKey:branchKey})
 tray('handle','press','搾り機の引き出しからＴ字の取っ手を取ろう。|Take the T-handle from the press drawer.',.712)
 take('fruit','basket','収穫かごの布をめくり、赤いりんごを取ろう。|Lift the basket cloth and take the red apple.',[P.fruitRest,0,0,0,.663,0],'picnic')
 take('cup','stall','売店のジャムの下に置かれたグラスを取ろう。|Take the glass on the shelf below the jam jars.',[P.spoonRest,0,0,0,.548,0])
 use('screenIn','press','搾り機の木桶の中に金網をはめよう。|Fit the strainer into the wooden press basket.','strainer','hopper')
 use('fruitIn','press','金網の上にりんごを置こう。|Place the apple on the strainer.','fruit','hopper',{need:['screenIn']})
 use('handleIn','press','搾り機の上にある穴にＴ字の取っ手を差し込もう。|Insert the T-handle into the top of the press.','handle','screw',{fit:{scale:.593,frames:[[0,0,0,.525],[0,0,0,.341],[0,0,0,.206]]}})
 use('cupIn','press','注ぎ口の下にグラスを置こう。|Place the glass beneath the outlet.','cup','cupBase')
 act('pressed','press','上の取っ手を回してジュースを搾ろう。|Turn the handle to press the juice.','screw',['fruitIn','handleIn','cupIn'],{sceneFx:()=>framesFor('squeeze',[.22,.51,.76,1,1],146)})
 take('juice','press','搾ったジュースをグラスごと取ろう。|Take the glass of fresh juice.',[P.cupRest,0,0,0,.68,0],'',['pressed'])
 take('napkin','fountain','水場の脇にあるナプキンを取ろう。|Take the napkin beside the basin.',[P.brushRest,0,0,0,.598,0])
 use('laid','table','テーブル右側のお盆にナプキンを敷こう。|Lay the napkin on the serving tray.','napkin','setting')
 use('honeySet','table','栓をしたはちみつの瓶をお盆に置こう。|Set the corked honey jar on the tray.','sealed','setting',{need:['laid']})
 use('drinkSet','table','お盆にジュースを置こう。|Place the juice on the tray.','juice','setting',{need:['laid']})
 act('served','table','ひまわりが咲いておやつがそろったら、右奥のベルを鳴らそう。|When the sunflower blooms and the tray is set, ring the brass bell.','serviceBell',['bloomed','drinkSet','honeySet'],{drawer:'tableTray',comment:'引き出しが開いたよ。「戻る」で下を見てみよう。|The drawer opened! Tap Back to look below.'})
 tray('exitKey','table','テーブルの引き出しから鍵を取ろう。|Take the orchard key from the table drawer.',.72)
 step('exitOrchard','exit','go','温室の出口に果樹園の鍵を使おう。|Unlock the greenhouse exit with the orchard key.',{tool:'exitKey',fx:'key',fit:fitDoor('exit')})
}
