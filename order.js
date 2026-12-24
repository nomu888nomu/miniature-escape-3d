'use strict'

// Explain only a plausible unfinished operation at the exact part the player touched.
// Normal observations and the optional hints have their own separate dialogue.
function orderComment(h){
 if(!h||!view||view!==h.at||h.pad||h.pick)return ''
 const on=id=>h.ids.includes(id)
 const holding=(...ids)=>ids.includes(sel)
 const unfinished=steps.filter(s=>s.at===view&&!f[s.id]&&s.target&&on(s.target))
 if(unfinished.some(s=>(!s.tool||s.tool===sel)&&ready(s)))return ''

 // A component brought to its intended fitting before assembly.
 if(sel)switch(stage){
 case 1:
  if(view==='mixer'&&on('bowl')&&!f.addLiquid){
   if(sel==='grain')return '粒のままだと生地にならないね。|Whole grains won’t mix into a smooth dough.'
   if(holding('wet','yeast'))return !f.addFlour?
    'ボウルはまだ空だよ。先に小麦粉を入れよう。|Flour goes in first. The bowl is still empty.':
    'イーストは水に溶かしてから入れよう。|Let’s dissolve the yeast in water first.'
  }
  if(view==='bench'&&on('board')&&sel==='pot'&&f.cutFlower&&!f.spread)
   return '瓶から直接だと、たくさん出ちゃいそう。|Pouring straight from the jar might make a mess.'
  break
 case 2:
  if(view==='sew'){
   if(on('eye')&&!f.installed&&holding('pin','thread'))return '針に糸を通してから取り付けよう。|Let’s thread the needle before fitting it.'
   if(on('plate')&&!f.laid&&sel==='linen')return 'そのままだと大きいね。先に布を裁とう。|That fabric is too big. Let’s cut it to shape first.'
   if(on('axle')&&!f.reelIn&&sel==='reel')return '糸巻きが大きすぎて、ここには入らないよ。|This spool is too big for the pin.'
  }
  if(view==='pane'&&on('bar')&&!f.hangCharm){
   if(sel==='sunCharm'&&!f.fixedHook)return 'まだ輪を引っかけるところがないね。|There’s nowhere to hang the loop yet.'
   if(sel==='painted')return 'この子を吊るすための輪がないね。|Our little charm still needs a loop to hang from.'
  }
  if(view==='turner'&&on('velvet')&&!f.setCharm&&sel==='cloud')
   return 'まだ首もとがゆるいね。綿が出ちゃいそう。|The neck is loose. The stuffing might fall out.'
  break
 case 3:
  if(view==='feed'&&(on('placemat')||on('plate'))&&!f.fed){
   if(!f.bowlIn&&holding('meal','food'))return 'このままじゃ、えさを入れる器がないよ。|There’s no dish here to hold the food yet.'
   if(sel==='food')return '瓶ごとだと多すぎるね。少しだけ量ろう。|A whole jar is too much. Let’s measure out a little.'
  }
  if(view==='basin'&&on('sunken')&&sel==='meshNet'&&!f.caught)
   return '網だけだと、深くて届かないね。|It’s too deep to reach with just the net.'
  if(view==='sign'&&on('inkpad')&&sel==='torchBody'&&!f.litSign)
   return 'ライトがつかないよ。電池が入っていないみたい。|The torch won’t light. There’s no battery inside.'
  break
 case 4:
  if(view==='piano'&&on('roller')&&sel==='paper'&&!f.mounted)
   return '紙だけじゃ、軸に固定できないね。|The paper needs a spindle before it can fit.'
  if(view==='phon'&&on('turntable')&&sel==='dusty'&&!f.discOn)
   return 'ほこりがついてるよ。かける前に拭こう。|The record is dusty. Let’s clean it before playing it.'
  if(view==='gong'&&on('bronze')&&holding('head','stick')&&!f.strike)
   return 'ばちは組み立ててから使おう。|Let’s put the mallet together first.'
  break
 case 6:
  if(view==='corn'&&on('hopper')&&sel==='tin'&&!f.kernelsIn)
   return '缶のふたが閉まったままだね。|The tin is still sealed.'
  if(view==='seat'&&on('holder')&&sel==='tub')
   return '空の箱だと軽すぎるみたい。|The empty carton is too light.'
  if(view==='screen'&&sel==='remote'&&!f.controller)
   return '押しても反応しないね。まだ電池が入っていないよ。|Nothing happens. The remote has no battery yet.'
  if(view==='bench'&&((on('filmLeft')&&sel==='rightEnd')||(on('filmRight')&&sel==='leftEnd')))
   return '金の線が真ん中で合うように置きたいね。|The gold edges should meet in the middle.'
  if(view==='reel'){
   if(on('lensHole')&&sel==='lens')return 'このまま映すと曇っちゃうよ。|Dust on that lens would blur the picture.'
   if(on('reelPost')&&holding('leftEnd','rightEnd'))return 'フィルムが途中で切れてるよ。|The film is in pieces.'
   if(on('reelPost')&&holding('film','spool'))return 'リールにフィルムを巻いてから取り付けよう。|Wind the film onto the reel before mounting it.'
  }
  break
 case 5:
  if(view==='scope'&&on('filter')&&holding('redDisc','blueDisc')&&!f.filtered)
   return 'ガラスが一枚だと、枠の中でぐらつくね。|One pane of glass rattles in the frame.'
  if(view==='hearth'&&on('firebox')&&holding('match','tinder')&&!f.fire)
   return !f.stocked?'先に薪を入れよう。燃やすものがないよ。|We need logs in the stove before starting a fire.':
    '薪に火を移すには、まず火種がいるね。|We need some burning kindling to light the logs.'
 }

 // The selected item fits this part, but an earlier step is missing.
 const use=unfinished.find(s=>s.type==='use'&&s.tool===sel&&(!s.open||temp[s.open]))
 if(use&&!ready(use)){
  switch(use.id){
   case 'addLiquid':
   case 'addButter':
    if(!f.addFlour)return 'ボウルはまだ空だよ。先に小麦粉を入れよう。|Flour goes in first. The bowl is still empty.'
    return 'バターの前に、イースト液を入れよう。|Add the yeast mixture before the butter.'
   case 'rolled':
   case 'cutFlower':
   case 'spread':
    if(!f.onBoard)return 'まだ台に生地がのっていないよ。|There’s no dough on the board yet.'
    if(!f.rolled)return '生地が厚いね。先に薄くのばそう。|The dough is thick. Let’s roll it flat first.'
    return 'ジャムをのせる前に、形を抜いておこう。|Cut out the shape before adding the jam.'
   case 'lit':return 'まだ火をつける薪が入っていないよ。|There’s no firewood in the oven yet.'
   case 'trayIn':return '窯が冷たいよ。先に温めよう。|The oven is cold. Let’s heat it first.'
   case 'lift':return f.trayIn?
    'まだ焼けていないよ。取り出すのは焼けてからね。|It’s still raw. Let’s bake it before taking it out.':
    'まだ取り出せるパンがないよ。|There’s no bread to take out yet.'
   case 'ironed':
   case 'trace':
   case 'trim':
    if(!f.matIn)return '先にマットに布を広げよう。|Let’s spread the fabric on the mat first.'
    if(!f.ironed)return '布にしわがあるよ。先にのばそう。|The fabric is wrinkled. Let’s smooth it first.'
    return 'どこを切るか、型紙で決めてからね。|We need the pattern to see where to cut.'
   case 'embroidered':return '刺繍する人形がまだ台にのっていないよ。|We need the doll on the pad before we embroider it.'
   case 'fire':return '薪がないと、火を移せないよ。|There are no logs to catch the flame yet.'
   case 'boil':return 'ストーブが冷たいままじゃ、雪は溶けないね。|The stove is too cold to melt the snow.'
   case 'lifted':return 'まだつかむものがのっていないよ。|There’s nothing on the stove to pick up yet.'
  }
 }

 // A control or installed part has been pressed before the machine is ready.
 const act=unfinished.find(s=>s.type==='act'&&!ready(s))
 if(!act)return ''
 if(stage!==6&&sel&&!steps.some(s=>s.at===view&&s.tool===sel))return ''
 switch(act.id){
  case 'popped':
   if(!f.kernelsIn)return 'まだ豆が入っていないよ。|There are no kernels in the machine.'
   if(!f.cupIn)return 'ポップコーンを受ける箱がないね。|There’s no carton to catch the popcorn.'
   return 'コインを入れないと動かないみたい。|It needs a token to start.'
  case 'spliced':
   if(!f.leftIn||!f.rightIn)return 'フィルムの両端がそろっていないね。|The two ends of the film need to meet.'
   return 'これだけだと、つなぎ目を留められないね。|There’s no tape to hold the join.'
  case 'cranked':
   if(!f.crankIn)return '回すための取っ手がないね。|The crank is missing.'
   return 'フィルムが掛かっていないから、空回りするよ。|The crank spins freely without the film.'
  case 'lampOn':
   if(!f.lensIn)return '先にレンズをはめておこう。|Let’s fit the lens first.'
   if(!f.loaded)return 'まだフィルムを取り付けていないよ。|There’s no film on the projector yet.'
   return !f.crankIn?'フィルムを送る取っ手がないね。|The crank for advancing the film is missing.':'クランクでフィルムを少し送ってみよう。|Try advancing the film with the crank.'
  case 'projected':return !f.openCurtain?'まだ幕が閉まっているね。|The curtain is still closed.':'映写機のランプが消えているよ。|The projector lamp is off.'
  case 'fill':return '水を受けるものがまだ下にないよ。|There’s nothing under the tap to catch the water.'
  case 'grind':return f.geared?'まだ挽くものが入っていないよ。|The mill is empty.':''
  case 'knead':
   if(!f.addFlour)return 'ボウルが空だね。まずは小麦粉を入れよう。|The bowl is empty. Let’s add flour first.'
   if(!f.addLiquid)return '粉だけだとまとまらないよ。液を入れよう。|Dry flour won’t form dough. It needs liquid.'
   if(!f.addButter)return 'まだバターが入っていないよ。|We haven’t added the butter yet.'
   return '材料はそろったね。泡立て器がまだだよ。|The ingredients are in. The whisk is still missing.'
  case 'toast':return !f.lit?'窯がまだ温まっていないよ。|The oven is still cold.':'鉄板が空だよ。焼くものをのせよう。|The baking tray is empty.'
  case 'ringBell':return 'お皿はまだ空っぽだね。|The plate is still empty.'
  case 'hot':return 'コードがつながっていないから温まらないね。|The iron isn’t plugged in. It can’t heat up.'
  case 'spun':return !f.rodIn?'巻き取るためのつむがないね。|The winding spindle is missing.':'糸巻きがないと糸を渡せないよ。|There’s no spool to draw thread from.'
  case 'sewnUp':
   if(!f.installed)return '糸を通した針が、まだ付いていないね。|The threaded needle isn’t fitted yet.'
   if(!f.reelIn)return 'ボビンがないから、糸が送れないよ。|The bobbin is missing. The thread can’t feed.'
   if(!f.fixedWheel)return 'はずみ車がないから針が動かないね。|The needle won’t move without the handwheel.'
   return '針の下に、まだ縫う布がないよ。|There’s no fabric under the needle yet.'
  case 'detached':
   if(!f.installed)return ''
   return f.sewnUp?'針を外す前に、縫った袋を取ろう。|Take the sewn pouch before removing the needle.':'まだ縫い終わっていないよ。針はこのままね。|We still need that needle for sewing.'
  case 'pumping':return f.wheelIn?'回してもベルトがないと力が伝わらないよ。|Without a belt, the wheel can’t drive the pump.':''
  case 'power':return !f.installed?'電源に使う電池が入っていないよ。|The power supply has no battery.':'コードがつながっていないね。|The cable isn’t connected yet.'
  case 'glow':return '電球がないから、明かりがつかないね。|The light won’t work without a bulb.'
  case 'shining':return !f.lensIn?'まだレンズがはまっていないよ。|The projector lens is missing.':'映すフィルムが入っていないよ。|There’s no slide in the projector yet.'
  case 'tick':return !f.weightOn?'振り子の重りがないね。|The pendulum is missing its weight.':'ぜんまいが巻かれていないね。|The spring needs winding.'
  case 'listen':return f.fitted?'ペダルは動くけど、まだロールがないね。|The pedal works, but the roll is missing.':''
  case 'spinning':
   if(!f.discOn)return '台が空っぽだね。まだ音は出せないよ。|There’s no record on the turntable yet.'
   if(!f.tipOn)return 'アームの先に針がないね。|There’s no needle on the arm.'
   return 'ぜんまいを巻かないと回らないよ。|The spring needs winding before the record can spin.'
  case 'voiced':return !f.airOn?'まだ空気が送られていないよ。|There’s no air flowing through the organ.':'管が足りなくて、音がそろわないね。|A missing pipe leaves a gap in the music.'
  case 'dance':
   if(!f.dollOn)return ''
   return !f.lighting?'まだ舞台が暗いね。|The stage is still dark.':'ぜんまいを巻かないと踊れないね。|The dancer needs the spring wound up.'
  case 'running':return !f.wheeled?'車輪が足りなくて走れないね。|The locomotive is missing a wheel.':'ぜんまいがまだ巻かれていないよ。|The spring hasn’t been wound yet.'
  case 'focused':return 'まだ横の枠が空いているね。|The frame on the side is still empty.'
  case 'cutTree':return !f.blankIn?'台が空だよ。削るものがないね。|The work surface is empty. There’s nothing to carve.':'刃が付いていないから削れないね。|There’s no blade to carve with.'
  case 'sparkle':return f.discIn?'中の台が空っぽだね。|The stand inside is still empty.':''
 }
 return ''
}
