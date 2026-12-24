'use strict'
const storageKey='littleRooms.v1', dialog=$('dialog'), titles=['小さな部屋の脱出コレクション|Little Rooms','焼きたてパンの店|The Little Bakery','雨の日の手芸屋さん|Rainy Day Sewing Shop','海辺の小さな水族館|Seaside Aquarium','夕暮れの音楽教室|Music at Dusk','雪山の山小屋|Snowbound Lodge','月夜の映画館|Moonlight Cinema']
const palettes=['#c0e0da','#f6d4a1','#e2cce4','#a2d9dc','#f6bc9c','#bed6e7','#ffdfb1']
let mode='home',ledger={lang:0,bgm:2,sfx:3,saves:{},won:{}},canSave=true
try{Object.assign(ledger,JSON.parse(localStorage.getItem(storageKey)||'{}'))}catch{canSave=false}
const tr=x=>String(x||'').split('|')[ledger.lang]||String(x||'').split('|')[0]
function persist(){
 try{localStorage.setItem(storageKey,JSON.stringify(ledger))}catch{canSave=false}
 if(!canSave){$('aside').hidden=false;$('aside').textContent=tr('保存できません。このまま遊べます。|Saving is unavailable. You can still play.')}}
function audio(){return window.AudioBox}
function music(index){audio()?.set(ledger.bgm,ledger.sfx);audio()?.play(index)}
function note(freq,len=.116){audio()?.note(freq,len)}
document.addEventListener('pointerdown',()=>audio()?.unlock(),{capture:true})
const symbols={
 gear:'<circle cx="12" cy="12" r="3"/><path d="M10 2h4l.6 2.8 1.9.8L19 4l2 2-1.4 2.6.8 1.9L23 11v3l-2.8.6-.8 1.8L21 19l-2 2-2.6-1.5-2 .8L14 23h-4l-.6-2.8-2-.8L5 21l-2-2 1.5-2.6-.8-2L1 14v-3l2.8-.7.8-1.9L3 6l2-2 2.5 1.6 1.9-.8z"/>',
 back:'<path d="M15 5l-7 7 7 7"/>',next:'<path d="M9 5l7 7-7 7"/>',down:'<path d="M5 9l7 7 7-7"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 help:'<path d="M9 17c0-3-4-4-4-9a7 7 0 0 1 14 0c0 5-4 6-4 9zm1 4h4"/>',
 cross:'<path d="M6 6l12 12M6 18L18 6"/>',key:'<circle cx="7.4" cy="9.3" r="4.9"/><path d="M11 13L20 22m-5-5l3-3m0 6l3-3"/>',
 home:'<path d="M2 11L12 2l10 9m-18-1v11h6v-7h4v7h6V10"/>',check:'<path d="M4 12l5 5L20 6"/>'}
const svg=k=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+symbols[k]+'</svg>'
function tag(parent,what,cls,html=''){let a=document.createElement(what);a.className=cls;a.innerHTML=html;parent.append(a);return a}
function btn(parent,cls,label,callback,body){
 let b=tag(parent,'button',cls,body||tr(label));b.setAttribute('aria-label',tr(label))
 b.onclick=()=>{if(!busy){note(482,.055);callback()}};return b}
function round(parent,k,label,fn){return btn(parent,'round',label,fn,svg(k))}
const header=$('header'),nav=$('nav'),footer=$('footer'),selection=$('#selection')
function screenMode(kind){
 mode=kind;document.body.dataset.mode=mode;document.documentElement.lang=ledger.lang?'en':'ja';document.title=tr(titles[0])
 for(let block of [header,nav,footer,selection])block.replaceChildren()
 selection.hidden=mode!=='list';$('#theatre').hidden=!selection.hidden
 document.body.style.setProperty('--tint',palettes[kind==='play'||kind==='end'?stage:0])
 window.scrollTo(0,0);resize()}
function home(){
 if(mode==='play')save()
 resetScene();stage=0;screenMode('home');music(0);buildArt(0)
 const h=tag(header,'div','hero','<small>MINIATURE ESCAPES</small><h1>'+tr('小さな部屋の<br>脱出コレクション|Little Rooms')+'</h1>')
 if(ledger.lang)tag(h,'span','subtitle','Six miniature worlds to escape')
 round(header,'gear','設定|Settings',settings)
 const last=Object.keys(ledger.saves).sort((a,b)=>ledger.saves[b].time-ledger.saves[a].time)[0]
 if(last)btn(nav,'primary resume','続きから|Continue',()=>loadStage(+last),svg('key')+'<span>'+tr('続きから|Continue')+'<em>'+tr(titles[last])+'</em></span>'+svg('next'))
 btn(nav,last?'soft':'primary','ステージ選択|Choose a stage',list,svg('grid')+tr('ステージ選択|Choose a stage')+svg('next'))
 btn(footer,'subtle','遊び方|How to play',tutorial)
 btn(footer,'subtle','English|日本語',language)
 update()}
function language(){
 ledger.lang=ledger.lang?0:1;persist()
 if(mode==='home')home();else if(mode==='list')list();else{document.documentElement.lang=ledger.lang?'en':'ja';document.title=tr(titles[0]);sync()}}
function thumbSrc(k){return 'room'+k+'.webp'}
function list(){
 if(mode==='play')save()
 resetScene();stage=0;screenMode('list');music(0)
 round(header,'home','タイトル|Home',home)
 tag(header,'div','title','<small>STAGES　'+Object.keys(ledger.won).length+' / '+(titles.length-1)+'</small><h2>'+tr('ステージ選択|Choose a stage')+'</h2>')
 round(header,'gear','設定|Settings',settings)
 for(let k=1;k<titles.length;k++){
 const prog=ledger.saves[k],card=tag(selection,'article','stageCard')
 card.style.setProperty('--accent',palettes[k])
 let thumb=btn(card,'thumbnail',titles[k],()=>loadStage(k),'<img src="'+thumbSrc(k)+'" alt=""><b>0'+k+'</b>')
 if(ledger.won[k])tag(thumb,'span','cleared',svg('check')+tr('クリア|Clear'))
 let body=tag(card,'div','cardInfo','<div class="stars">★★<span>☆☆☆</span> <em>'+tr('普通・短め|Normal · Short')+'</em></div><h3>'+tr(titles[k])+'</h3>')
 let row=tag(body,'div','actions')
 btn(row,'play',prog?'続きから|Continue':'遊ぶ|Play',()=>loadStage(k))
 if(prog)btn(row,'again','最初から|Restart',()=>restartConfirm(k))
 }
 btn(footer,'subtle','遊び方|How to play',tutorial);btn(footer,'subtle','English|日本語',language)
 selection.scrollTop=0}
function showFinish(){
 tag(header,'div','hero','<small>STAGE　0'+stage+'　·　CLEAR</small><h1>'+tr('脱出成功！|You escaped!')+'</h1><div>'+tr(titles[stage])+'</div>')
 btn(nav,'primary','ステージ一覧|Stage list',list,svg('grid')+tr('ステージ一覧|Stage list')+svg('next'))
 update()}
function popup(label,txt=''){
 dialog.className=''
 if(!dialog.open)dialog.showModal()
 dialog.replaceChildren();dialog.scrollTop=0;dialog.setAttribute('aria-label',tr(label))
 tag(dialog,'h2','',tr(label))
 round(dialog,'cross','閉じる|Close',()=>dialog.close())
 if(txt)tag(dialog,'p','',tr(txt))
 return dialog}
function action(label,fn,cls='play'){
 return btn(dialog,cls,label,()=>{dialog.close();fn?.()})}
function restartConfirm(k){
 popup(titles[k],'この部屋の途中データを消して、最初から遊びますか？|Discard progress in this stage and start again?')
 action('やり直す|Restart',()=>loadStage(k,false));action('キャンセル|Cancel',null,'again')}
function settings(){
 popup('設定|Settings')
 btn(dialog,'option','言語　日本語|Language　English',()=>{language();settings()})
 for(let [k,label] of [['bgm','音楽|Music'],['sfx','効果音|Sound effects']]){
  let row=tag(dialog,'label','volume',tr(label)),a=tag(row,'input',''),v=tag(row,'output','',ledger[k]+'')
  a.type='range';a.min=0;a.max=5;a.step=1;a.value=ledger[k]
  a.oninput=()=>{ledger[k]=Number(a.value);v.value=a.value;audio()?.set(ledger.bgm,ledger.sfx);persist();if(k==='sfx')note(645)}}
 btn(dialog,'again','遊び方|How to play',tutorial)
 if(mode==='play')btn(dialog,'again','最初から|Restart',()=>restartConfirm(stage))}
function tutorial(){
 popup('遊び方|How to play','家具をタップして近づき、装置や手掛かりをもう一度タップして正面から調べます。<br><br>道具は持ち物欄で選び、使う場所をタップ。選んだ道具をもう一度押すと、裏面も見られます。持ち物が増えたら両端のボタンでページを切り替えます。合成は、下で別の道具を選んで大きな模型をタップ。取り付ける場所があるときは、先にその面を見せてね。<br><br>「戻る」で前の視点や部屋へ。長押しすると最初の部屋へ戻ります。進行はこのブラウザに自動保存されます。|Tap furniture to move closer. Tap a control or clue again for a straight-on view.<br><br>Select an item, then tap where it belongs. Tap the selected item again to inspect and flip it. Use the arrows at either end to change pages. To combine items, select a second item below and tap the large model. For fitted parts, expose the correct side of the main item first.<br><br>Tap Back to return one step, or hold it to return to the first room. Progress saves automatically in this browser.')
 action('閉じる|Close')}
dialog.onclose=()=>{if(!dialog.open)preview=other=''}
dialog.oncancel=e=>{if(busy)e.preventDefault()}
function showGameUI(){
 header.replaceChildren()
 round(header,'grid','一覧へ|Stages',list)
 const title=tag(header,'div','title','<small>0'+stage+'　'+tr(titles[stage])+'</small>')
 addLocation(title,roomIndex,view)
 round(header,'help','ヒント|Hints',hints);round(header,'gear','設定|Settings',settings)
 nav.replaceChildren()
 let b=btn(nav,'soft','戻る|Back',goBack,svg('down')+tr('戻る|Back'))
 if(!view&&!roomIndex)b.style.visibility='hidden'
 let timer=null
 b.onpointerdown=()=>{timer=setTimeout(()=>{if(busy||dialog.open)return;roomIndex=0;look();note(369)},615)}
 b.onpointerup=b.onpointercancel=b.onpointerleave=()=>clearTimeout(timer)
 renderBag()}
