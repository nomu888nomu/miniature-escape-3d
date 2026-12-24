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
const roomLines=[[],[
 '丘の上まで手紙を届けに来たよ。|We made it to the post office on the hill.',
 '包み紙の匂いがする。贈り物ってわくわくするね。|I love the smell of wrapping paper.',
 '今日は気持ちのいい風が吹いてるね。|What a lovely breeze.'
]]
const smallTalk=[{},{
 sorter:'いろんな町から届くんだね。|These come from so many towns.',
 garden:'風が気持ちいいね。|What a pleasant breeze.',
 press:'少しインクの匂いがするよ。|It smells a little like ink.',
 parcel:'遠くまで旅をしてきたのかな。|I wonder how far these have travelled.',
 roost:'ここなら丘の向こうまで見えるね。|We can see over the hill from here.',
 bike:'この自転車で坂を下りてみたいな。|I’d love to ride down the hill.',
 flight:'雲の上って、どんなところだろう。|I wonder what it’s like above the clouds.',
 work:'受け取る人、喜ぶといいな。|I hope they like their present.'
}]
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
 btn(dialog,'again','戻る|Back',()=>{releaseItem();dialog.close()},svg('down')+tr('戻る|Back'))
}


// Directions only appear after an explicit hint request. Keep them out of ambient speech.
const lockTips={1:{
 heightLock:'はがきを裏返して、絵の中の家を見比べてみて。|Compare the houses on the back of the postcard.',
 gridLock:'仕分け棚はどこまで郵便物で埋まっているかな。|Which sorting cubbies contain mail?',
 countLock:'花窓に咲いた花をボタンの色ごとに数えよう。|Count the flowers at the post office window by colour.',
 flagLock:'花窓の上、風にはためいているものを見て。|Look at what’s fluttering above the flowers.',
 birdLock:'窓辺の小鳥はどちらを向いているかな。|Which way are the birds facing?',
 sizeLock:'窓辺の小鳥の体格を見比べてみて。|Compare the sizes of the birds on the wire.',
 stripeLock:'岬の模型の塔を見てみよう。|Take a closer look at the towers in the cape model.',
 lightLock:'岬の模型に明かりがついたら、家の窓を見て。|Look at the windows after lighting the cape model.'
}}
function gentleHint(r){
 if(r.tip)return r.tip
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
 if(!r){popup('ヒント|Hints','出口の扉をタップしよう。|Tap the exit door.');action('戻る|Back');return}
 popup('ヒントを見ますか？|Need a hand?')
 btn(dialog,'option','ヒントを見る|Show hint',()=>hintDetail(r,false))
 btn(dialog,'option','答えを見る|Show solution',()=>hintDetail(r,true))
 action('戻る|Back')
}
