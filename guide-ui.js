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
 'お店じゅう、甘い香りがするね。|It smells sweet in here.',
 'ぽかぽかして、気持ちいいね。|It’s lovely and warm in here.'
]]
const smallTalk=[{},{
 stall:'お土産にひと瓶ほしいな。|I’d love a jar to take home.',
 seat:'ここでひと休みしようか。|Shall we take a break?',
 dresser:'窓辺で日記を書きたくなるね。|What a nice spot to write in a diary.',
 hutch:'小さな森を眺めているみたい。|It looks like a tiny forest.',
 table:'ここでおやつにしようか。|How about a picnic here?',
 vine:'陽当たりがいい場所だね。|It gets plenty of sun.',
 press:'しっかりした搾り機だね。|That’s a sturdy press.',
 window:'外の風が気持ちよさそう。|I bet there’s a lovely breeze outside.',
 basket:'手編みのかごだね。|It’s a handwoven basket.',
 fountain:'ここはひんやりするね。|It feels cool here.'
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
   tray(el,other||preview||sel,select,page+dir,dir)
  },svg(back?'back':'next'))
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
  const cls=picked===id?' chosen':preview&&id===preview?' examine-slot':''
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
// Inspection uses the same five slots, speech bubble and navigation as play.
function renderBag(){
 let bar=footer.querySelector('.inv')
 if(!bar){bar=tag(footer,'div','inv');elfSpeech(footer,'')}
 const ids=inventory().join(',')
 if(bar.dataset.ids!==ids||bar.lang!==document.documentElement.lang){bar.lang=document.documentElement.lang;bar.dataset.ids=ids;bar.dataset.page=''}
 if(bar.dataset.page!==String(bagPage))tray(bar,'',choose,bagPage)
 for(const b of bar.querySelectorAll('[data-item]')){
  const id=b.dataset.item,chosen=id===(other||preview||sel)
  b.classList.toggle('chosen',chosen)
  b.classList.toggle('examine-slot',!chosen&&id===preview)
  b.setAttribute('aria-pressed',String(chosen))
 }
 sayIn(footer,elfLine||neutralLine())
}
function itemLine(k,received=false){
 const [ja,en]=items[k].name.split('|')
 return received?'「'+ja+'」を手に入れたよ。|You found the '+en+'.':'「'+ja+'」だね。|It’s the '+en+'.'
}
function choose(k){
 if(preview){
  other=k===preview||other===k?'':k
  if(other){
   const [ja,en]=items[other].name.split('|')
   elfLine='「'+ja+'」と合わせてみる？|Try it with the '+en+'?'
  }else elfLine=itemLine(preview)
  renderBag();return
 }
 if(k===sel)return inspect(k)
 sel=k;save();note(612);elfLine=itemLine(k);renderBag()
}
function flipTool(direction){
 spin+=direction*pi;renderTool()
 if(other&&steps.some(r=>r.mount?.base===preview&&r.pair.includes(other))){
  other='';elfLine='この面に合わせたいものを選ぼう。|Select a part for this side.';renderBag()
 }else if(!other)speak(itemLine(preview))
}
function inspect(k,received=false){
 preview=k;spin=0;other='';bagPage=itemPage(k)
 inspection.hidden=false;cv.inert=true;header.inert=true
 if(!inspection.firstChild||inspection.lang!==document.documentElement.lang){
  inspection.lang=document.documentElement.lang;inspection.replaceChildren()
  const row=tag(inspection,'div','examine')
  round(row,'back','左に裏返す|Flip left',()=>flipTool(-1))
  const model=tag(row,'button','model')
  model.setAttribute('aria-label',tr('選んだ道具を合わせる|Combine selected items'))
  model.append(mr.domElement);model.onclick=combine
  round(row,'next','右に裏返す|Flip right',()=>flipTool(1))
 }
 inspection.setAttribute('aria-label',tr(items[k].name))
 elfLine=itemLine(k,received);renderBag();renderTool();updateBack()
}

// Directions only appear after an explicit hint request. Keep them out of ambient speech.
const lockTips={1:{
 westLock:'花の引き出しだね。ベンチの飾りをよく見てみよう。|For the blossom drawer, look closely at the bench trim.',
 eastLock:'太陽の引き出しも同じ装置で開くよ。窓辺の机の横を調べてみて。|The sun drawer uses the same panel. Check the side of the window desk.',
 tintLock:'種の袋の裏に小さな葉が並んでいたよ。|Inspect the leaves on the back of the seed packet.',
 countLock:'屋台のジャムの色ごとに、白い花を数えてみて。|Count the white flowers on each color of jam.',
 heightLock:'売店の屋台の赤いひさしを見上げてみよう。|Compare the red stripes on the shop awning.',
 birdLock:'カーテンの向こうの鳥は、どっちを向いているかな。|Which way do the birds outside the window face?',
 fruitLock:'緑の印は、実がなっている枝の高さと関係がありそう。|Match the green marks to the heights of the branches.'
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
