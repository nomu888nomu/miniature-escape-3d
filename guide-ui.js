'use strict'
// The three original portrait frames and the five-slot layout are shared with the pixel game.
const elfFrames = ['elf_boil_0.png','elf_boil_1.png','elf_boil_2.png']
let elfFrame=0,elfLine='',bagPage=0
const pageSize=5
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)')
setInterval(()=>{
 if(document.hidden||reducedMotion.matches)return
 const visible=document.querySelectorAll('footer .elf,dialog[open] .elf')
 if(!visible.length)return
 elfFrame=(elfFrame+1)%elfFrames.length
 for(const image of visible)image.src=elfFrames[elfFrame]
},1000)

function addLocation(parent,room,spot){
 const path=tag(parent,'h3','location')
 tag(path,'span','room-name',tr(roomNames[room]))
 if(spot){
  tag(path,'span','separator','&gt;')
  tag(path,'span','spot-name',tr(S[spot].name))
 }
}
// Chatter is tied to the room or furnishing, never to the lock answer.
const roomLines=[
 [],
 ['焼きたてのパンの、いい香りがするね。|It smells like fresh bread in here.',
  'ここで毎朝、パンをこねてるんだね。|They must make fresh dough here every morning.',
  'こんな窯でパンを焼いてみたいな。|I’d love to bake bread in an oven like this.'],
 ['雨の音を聞いていると、落ち着くね。|The sound of the rain is so calming.',
  '布の匂いって、なんだか懐かしいね。|The smell of fabric brings back memories.'],
 ['水の中って、ずっと眺めていられるね。|I could watch the water all day.',
  '声が少し響くね。|There’s a little echo in here.',
  '海の底にいるみたい。|It feels like we’re under the sea.'],
 ['ここでどんな曲を弾くのかな。|I wonder what they play here.',
  'ここで演奏会を聴いてみたいな。|I’d love to hear a concert here.'],
 ['雪の山って、静かだね。|The snowy mountains are so quiet.',
  'あったかい飲み物がほしいな。|I could go for a hot drink.',
  '木のいい香りがするね。|I love the smell of wood.',
  'こんな夜は、ずっと起きていたいな。|I could stay up all night here.'],
 ['上映まで、まだ少し時間がありそうね。|We have a little time before the show.',
  'どんな映画が始まるのかな。|I wonder what we’re going to see.']
]
const smallTalk=[
 {},
 {glass:'窓辺って気持ちがいいね。|It’s nice here by the window.',
  bistro:'ちょっとお茶にしたくなるね。|I could sit here with a cup of tea.',
  showcase:'おなかがすいてきちゃった。|Now I’m getting hungry.',
  mixer:'家にあるのより、ずっと立派だなあ。|This is fancier than the one at home.',
  oven:'パン屋さんの気分になってきたね。|I’m starting to feel like a baker.'},
 {pane:'雨の日も悪くないね。|A rainy day can be lovely.',
  sew:'ミシンの音、なんだか好きなんだ。|I love the sound of a sewing machine.',
  dress:'おしゃれして出かけたくなるね。|I feel like dressing up and going out.',
  basket:'毛糸って、ふわふわ。|The yarn feels so soft.'},
 {ticket:'かわいい顔をしてるね。|What a sweet face.',
  drift:'ここは時間までゆっくり流れてるみたい。|Even time seems to slow down here.',
  beam:'映画館に来たみたい。|It’s like being at the movies.'},
 {piano:'一緒に連弾できたら楽しそう。|We could play a duet together.',
  chalk:'チョークの匂いがするね。|I can smell the chalk.',
  organ:'どんな音がするんだろう。|I wonder what it sounds like.'},
 {rack:'新雪の上をすべってみたいな。|I’d love to ski on fresh snow.',
  cake:'朝ごはん、もう食べた？|Have you had breakfast yet?',
  train:'小さな駅も作ってあげたいね。|I’d love to build a little station for it.',
  scope:'遠くまで見えそうだね。|I bet we can see a long way.'},
 {cafe:'上映前にひと休みしようか。|Shall we take a break before the show?',corn:'甘い香りがするね。|It smells sweet in here.',
  screen:'ここならよく見えるね。|This is a great view.',seat:'座り心地がよさそう！|What a comfy seat!',
  reel:'大切に使われてきたんだね。|Someone’s taken good care of this.'}
]
function neutralLine(){
 if(zoom)return locks[zoom]?'慌てずにいこう。|Take your time.':'ここからだと、よく見えるね。|We have a good view from here.'
 if(!view)return roomLines[stage][roomIndex]
 if(doors[view])return '立派な扉ね。|What a sturdy door.'
 return smallTalk[stage][view]||'ふむふむ……。|Hmm, let’s see.'
}

function elfSpeech(parent,text){
 const row=tag(parent,'div','elf-row')
 const portrait=tag(row,'img','elf')
 portrait.src=elfFrames[elfFrame];portrait.alt=tr('エルフ|Elf');portrait.draggable=false
 const words=tag(row,'div','bubble')
 words.setAttribute('role','status');words.textContent=tr(text)
}
function sayIn(el,line){
 const bubble=el.querySelector('.bubble')
 if(bubble&&bubble.textContent!==tr(line))bubble.textContent=tr(line)
}
function speak(line){
 elfLine=line
 sayIn(footer,line||neutralLine())
}

// Each rack owns its page. Changing pages never picks or deselects a tool.
function itemPage(id){return Math.max(0,Math.floor(inventory().indexOf(id)/pageSize))}
function tray(el,picked,select,page,focusPage){
 const inv=inventory(),last=Math.max(0,Math.ceil(inv.length/pageSize)-1)
 page=Math.max(0,Math.min(page,last))
 if(el.parentElement===footer)bagPage=page
 el.replaceChildren()
 el.dataset.page=page
 el.setAttribute('aria-label',tr('持ち物|Items')+' '+(page+1)+' / '+(last+1))
 el.setAttribute('role','group')
 function arrow(dir){
  const back=dir<0
  const b=btn(el,back?'pager prev':'pager next',back?'前の持ち物|Previous items':'次の持ち物|Next items',()=>{
   tray(el,picked,select,page+dir,dir)
  },back?'＜':'＞')
  b.disabled=back?page===0:page===last
 }
 arrow(-1)
 for(let j=0;j<pageSize;j++){
  const id=inv[page*pageSize+j]
  if(!id){
   const empty=tag(el,'button','slot blank')
   empty.disabled=true;empty.setAttribute('aria-hidden','true')
   continue
  }
  const cls=picked===id?' chosen':el.parentElement===dialog&&id===preview?' examine-slot':''
  const b=btn(el,'slot'+cls,items[id].name,()=>select(id),'<img draggable="false" alt="" src="'+icon(id)+'">')
  b.dataset.item=id;b.setAttribute('aria-pressed',String(picked===id))
 }
 arrow(1)
 if(focusPage){
  const preferred=el.querySelector(focusPage===1?'.next':'.prev')
  const focus=preferred.disabled?el.querySelector('.pager:enabled'):preferred
  focus?.focus({preventScroll:true})
 }
}
function renderBag(){
 footer.replaceChildren()
 tray(tag(footer,'div','inv'),sel,choose,bagPage)
 elfSpeech(footer,elfLine||neutralLine())
}
function choose(k){
 if(k===sel)return inspect(k)
 sel=k;save();note(612)
 const [ja,en]=items[k].name.split('|')
 elfLine='「'+ja+'」を持ったよ。|I’m holding the '+en+'.'
 renderBag()
}
function inspect(k,received=false){
 preview=k;spin=0;other=''
 popup(items[k].name);dialog.className='item-dialog'
 const row=tag(dialog,'div','examine')
 round(row,'back','左に裏返す|Flip left',()=>flip(-1))
 tag(row,'div','model').append(mr.domElement)
 round(row,'next','右に裏返す|Flip right',()=>flip(1))
 const rack=tag(dialog,'div','inv rack')
 function flip(dir){
  spin+=pi*dir;renderTool()
  if(other&&steps.some(r=>r.mount?.base===k&&r.pair.includes(other))){
   const page=itemPage(other);other='';tray(rack,k,pair,page)
   sayIn(dialog,'この面に合わせたいものを選ぼう。|Select a part to fit on this side.')
  }
 }
 function pair(i){
  other=i===k||other===i?'':i
  tray(rack,other||k,pair,itemPage(i))
  if(other){
   const [ja,en]=items[other].name.split('|')
   sayIn(dialog,'「'+ja+'」と合わせてみる？|Try it with the '+en+'?')
  }else sayIn(dialog,'どんな手触りかな。|I wonder what it feels like.')
 }
 tray(rack,k,pair,itemPage(k));renderTool()
 elfSpeech(dialog,received?'手に入ったね。|We got it.':'じっくり見てみよう。|Let’s look it over.')
 btn(dialog,'again','閉じる|Close',()=>dialog.close(),svg('down')+tr('閉じる|Close'))
}


// Directions only appear after an explicit hint request. Keep them out of ambient speech.
const lockTips={
 1:{
  colorLock:'ひさしの窓の上の方と、レジのボタンを見比べてみよう。|Look at the top of the shop window.',
  heightLock:'売場のパン棚の上段と見比べてみて。|Compare it with the top shelf in the shop.',
  gridLock:'パンの売場にあるレジの表示が気になるね。|Check the register display back in the shop.',
  shapeLock:'こね場の冷蔵庫で見た模様を思い出して。|Remember the markings on the icebox.',
  flowerLock:'レジの上の花の額をよく見てみよう。|Look at the framed flowers above the till.',
  dialLock:'ミキサーの上の時計と見比べてみよう。|Compare it with the clocks above the mixer.',
  dotsLock:'焼き菓子の棚のクッキーを調べてみて。|Look closely at the cookies on the biscuit rack.',
  starLock:'レジから出てきた券を裏返してみよう。|Turn over the ticket from the register.'
 },
 2:{
  dropLock:'雨の窓の下の段に注目してみよう。|Check the lower panes of the rainy window.',
  umbrellaLock:'店先の傘の飾り板を見直してみて。|Check the umbrella frieze in the shop.',
  quiltLock:'布見本の額で、黄色いところを探そう。|Look for the yellow marks in the swatch frame.',
  colorLock:'反物の棚の糸巻きを、低い順に見てみよう。|Look at the spools on the fabric shelf, shortest first.',
  patchLock:'仕立て室の布見本の額を見てみよう。|Study the swatch frame in the sewing room.',
  buttonLock:'エプロンのボタンをじっくり見てみて。|Take a closer look at the apron buttons.',
  weatherLock:'雨の窓の上の段を、もう一度見てみよう。|Revisit the upper panes of the rainy window.'
 },
 3:{
  colors:'珊瑚の水槽の魚を見てみよう。|Watch the fish in the coral tank.',
  heights:'ポンプ室の水位計の管を見比べて。|Compare the tubes on the water gauge.',
  gridLock:'水位計の右側の表示を見てみよう。|Look to the right of the water gauge.',
  shapes:'ポンプ室の発光パネルが手掛かりだよ。|Check the glowing panel in the pump room.',
  sizes:'貝の看板をもう一度見てみて。|Look at the shell sign again.',
  spots:'くらげの水槽を近くで見てみよう。|Look closely at the jellyfish tank.',
  directions:'さかなの食卓に来た魚を見てみて。|Watch the fish that came to feed.',
  dialLock:'丸窓のスクリーンに映ったものを思い出して。|Remember the image on the porthole screen.'
 },
 4:{
  colorSolve:'夕焼けの窓の飾りを調べよう。|Check the decorations on the sunset window.',
  shapeSolve:'黒板に残ったものを見直してみて。|Check the marks left on the chalkboard.',
  dialSolve:'振り子の下をよく見てみよう。|Look just below the pendulum.',
  chime:'楽譜の音符を左から読んでみよう。|Read the notes on the sheet music from the left.',
  starSolve:'舞台の幕の奥を調べてみて。|Look behind the stage curtain.',
  gridSolve:'蓄音機に灯った明かりを見てみよう。|Look at the lights on the gramophone.',
  heightSolve:'パイプオルガンの管を見比べてみよう。|Compare the pipes on the organ.',
  dotsSolve:'踊り子のオルゴールを正面から見てみて。|Look at the front of the music box.'
 },
 5:{
  weave:'玄関に並んだスキー板に注目して。|Check the skis in the foyer.',
  song:'小鳥の掛け時計を見てみよう。|Check the birds on the foyer clock.',
  treeLock:'台所の窓から見える景色を思い出して。|Think of the view from the kitchen window.',
  parcelsLock:'機関車の下の荷物を見てみよう。|Check the parcels below the train.',
  chimes:'小鳥の掛け時計の針を見てみよう。|Check the hands of the bird clock.',
  moonLock:'展望室の月の額と見比べてみて。|Compare it with the moon frieze in the loft.',
  starry:'天窓に光る星を見てみよう。|Look at the stars in the skylight.',
  starLock:'玄関の冬のドームを見直してみよう。|Revisit the winter dome in the foyer.'
 },
 6:{
  shapeLock:'入場券の反対側も見てみよう。|Inspect the other side of the ticket.',
  gridLock:'リモコンを裏返して、電池入れの上を見てみよう。|Look just above the battery slot on the back of the remote.',
  heightLock:'スクリーンに並ぶ建物を見比べてみて。|Compare the buildings on the screen.',
  arrowLock:'同じ街並みの屋上をよく見てみて。|Look closely at the rooftops on the screen.',
  starLock:'ロビーのチケット売り場の看板を調べよう。|Study the sign above the box office.',
  dotsLock:'ソーダの瓶のラベルを見比べてみて。|Look at the labels on the soda bottles.',
  colorLock:'装置の上の飾りに注目。ソーダの瓶を見る順番がわかるよ。|The ornament above the buttons shows the order to read the bottles in.',
  numberLock:'上映が始まったら銀幕の舞台をもう一度見てみよう。|Look at the screen once the projector is running.'
 }
}
function gentleHint(r){
 if(r.mount)return '部品を取り付ける側を拡大して、差し込める面を探そう。|Inspect the main item and find the side where the part fits.'
 if(r.type==='mix')return '持ち物を拡大して、アイテムを合成してみよう。|Inspect an item and try combining it with another.'
 if(r.type==='lock')return lockTips[stage]?.[r.id]||'入力装置に合う手掛かりを探そう。|Look for a clue that matches this control.'
 if(r.open&&!temp[r.open])return 'ここに動かせるところがあるよ。調べてみよう。|Try moving a part of this object to see what’s inside.'
 if(r.tool)return 'ここで使えそうなものが、持ち物にあるよ。|One of your items can be used here.'
 if(r.type==='pick')return 'ここに持っていけるものがあるよ。|There’s something you can take here.'
 return 'ここをもう一度操作してみよう。|Try operating this now.'
}
function hintDetail(r,solution){
 popup(solution?'答え|Solution':'ヒント|Hint')
 dialog.className='hint-dialog'
 const top=tag(dialog,'div','hint-place')
 if(r.type==='mix')tag(top,'h3','location',tr('アイテムの合成|Combine items'))
 else addLocation(top,S[r.at].i,r.at)
 dialog.append(hintPicture(r,solution))
 elfSpeech(dialog,solution?r.hint:gentleHint(r))
 const actions=tag(dialog,'div','hint-actions')
 btn(actions,'again',solution?'ヒントに戻る|Back to hint':'答えを見る|Show solution',()=>hintDetail(r,!solution))
 btn(actions,'play','閉じる|Close',()=>dialog.close())
}
function hints(){
 const r=nextHint()
 if(!r){popup('ヒント|Hints','出口の扉をタップしよう。|Tap the exit door.');return}
 popup('ヒントを見ますか？|Need a hand?')
 btn(dialog,'option','ヒントを見る|Show hint',()=>hintDetail(r,false))
 btn(dialog,'option','答えを見る|Show solution',()=>hintDetail(r,true))
}
