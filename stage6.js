'use strict'
// The ticket remains available for inspection even if admission comes first.
// Both ends of the damaged print have matching gold frames at the join.
function stripEnd(p,left){
 const base=left?0x176a65:0x903e57
 const edge=left?1:-1
 B(p,ink,0,0,0,.918,.446,.037,.014)
 for(let j=-1;j<=1;j++){
  const x=j*.291
  B(p,base,x,0,.021,.267,.306,.015,.004)
  D(p,iv,x-.049,.036,.034,.076,.01)
  D(p,base,x-.022,.058,.041,.063,.008)
  polygon(p,brass,x+.051,-.034,.049,.038,4)
  for(let side of [-1,1])for(let i=-1;i<=1;i++)B(p,cream,x+i*.092,side*.192,.022,.061,.029,.016,.004)
 }
 for(let i of [-1,1])B(p,brass,edge*.428,.088*i,.039,.032,.128,.024)
}
function spliceTape(p){
 const q=G(p,0,0,0);q.rotation.x=pi/2
 lathe(q,0xffb63d,0,0,0,[[.216,-.154],[.404,-.154],[.422,-.132],[.422,.132],[.404,.154],[.216,.154],[.216,-.154]])
 for(let s of [-1,1]){
  band(q,linen,0,.119*s,0,.226,.024)
  band(q,cream,0,.154*s,0,.364,.009)
 }
 B(p,0xffce67,.318,-.371,0,.331,.053,.31).rotation.z=.17
}
function filmLuggage(){
 // Leather projectionist's case, with a pull-out bottom tray and hinged top.
 const wine=0x984439,leather=0x713532,edge=0xe49857,teal=0x15555b
 let a=spot(0,'trunk','映写技師のかばん|Projectionist’s case',3.215,-.473,.562,1.218,3.99,.66)
 S.trunk.offset=.31
 shade(a,0,.012,.05,2.995,1.92)
 for(let side of [-1,1])for(let j of [-1,1])C(a,wal,.78*side,.075,j*.439,.108,.149)
 B(a,leather,0,.167,0,1.996,.17,1.247,.076)
 for(let side of [-1,1]){
  B(a,wine,.926*side,.472,0,.156,.577,1.217,.052)
  B(a,edge,.935*side,.472,.602,.096,.605,.058,.027)
 }
 B(a,leather,0,.457,-.561,1.73,.54,.09)
 const base=part(a,'lostTray',0,.259,0)
 trayBox(base,1.664,.366,1.064,teal)
 B(base,wine,0,.217,.545,1.693,.455,.126,.041)
 rim(base,0,.218,.61,1.55,.351,.023,.02,edge)
 const pull=part(base,'pull',0,.173,.639)
 for(let i of [-1,1]){
  D(pull,leather,.36*i,.113,-.024,.083,.035)
  D(pull,ink,.36*i,.113,.002,.052,.023)
 }
 hitbox(pull,0,.07,.036,1.154,.314,.043)
 items.handle.build(show(G(pull),()=>f.handleIn))
 togglePart(base,'position','z',0,1.14,'handleIn')
 const bin=G(a,0,.712,0)
 trayBox(bin,1.976,.431,1.236,teal)
 for(let s of [-1,1]){
  B(bin,leather,0,.231,.605*s,1.981,.435,.085)
  B(bin,wine,.965*s,.221,0,.098,.432,1.203)
  for(let k of [-1,1]){
   B(bin,edge,.663*k,.215,.653*s,.139,.444,.027)
   B(bin,brass,.663*k,.197,.675*s,.174,.154,.042)
  }
 }
 const top=part(a,'lid',0,1.172,-.596)
 B(top,wine,0,.117,.603,2.029,.253,1.306,.094)
 B(top,teal,0,-.01,.601,1.812,.043,1.114,.018)
 for(let s of [-1,1]){
  B(top,edge,.657*s,.243,.604,.139,.034,1.174)
  B(top,edge,.657*s,.117,1.237,.139,.215,.042)
  C(top,brass,.692*s,.019,0,.05,.32).rotation.z=pi/2
 }
 const logo=G(top,0,.246,.596);logo.rotation.x=-pi/2
 D(logo,teal,0,0,0,.391,.03);ring(logo,brass,0,0,.024,.384,.017)
 D(logo,cream,-.062,.021,.041,.231,.031);D(logo,teal,.011,.068,.068,.201,.028)
 polygon(logo,g,.124,-.048,.092,.089,4)
 togglePart(top,'rotation','x',0,-1.551,'numberLock')
}
function spliceBench(){
 const a=spot(1,'bench','フィルム編集台|Film splicer',3.12,-.84,.112,.937,3.037,.851)
 const marine=0x22515b,e=0x78b3a5,honey=0xc97733
 shade(a,0,.012,0,2.799,1.898)
 for(let j of [-1,1])for(let i of [-1,1]){
  C(a,wal,j*.758,.431,i*.432,.106,.855,.076)
  C(a,g,j*.758,.122,i*.432,.089,.079)
  C(a,honey,j*.758,.591,i*.432,.119,.071)
 }
 B(a,wal,0,.732,0,1.811,.17,1.105,.058)
 B(a,g,0,.829,0,1.884,.058,1.186,.027)
 B(a,oak,0,.882,0,1.97,.117,1.232,.055)
 B(a,marine,0,1.028,.01,1.839,.182,1.062,.069)
 B(a,e,0,1.114,0,1.801,.065,.998,.032)
 B(a,coal,0,1.151,.207,1.723,.023,.416,.008)
 for(let j of [-1,1]){
  B(a,steel,0,1.18,.207+.218*j,1.728,.081,.046,.021)
  const partName=j===-1?'filmLeft':'filmRight'
  const bed=part(a,partName,.414*j,1.179,.207)
  const strip=show(G(bed),()=>!f.spliced&&(j<0?f.leftIn:f.rightIn))
  strip.rotation.x=-pi/2;strip.scale.setScalar(.89)
  stripEnd(strip,j<0)
  for(let i=-1;i<=1;i++)B(bed,j<0?0x6cc4bb:0xe88883,i*.263,-.022,0,.201,.012,.238)
  hitbox(bed,0,.041,0,.812,.102,.397)
 }
 const axle=part(a,'tapePost',-.581,1.155,-.263)
 C(axle,marine,0,.04,0,.216,.095)
 C(axle,brass,0,.144,0,.089,.219)
 hitbox(axle,0,.119,0,.555,.312,.486)
 const tape=show(G(axle,0,.176,0),()=>f.taped)
 tape.rotation.x=-pi/2;tape.scale.setScalar(.564);spliceTape(tape)
 const lever=part(a,'pressBar',.057,1.249,-.224)
 B(a,marine,.057,1.192,-.224,.307,.204,.305)
 C(lever,g,0,0,0,.082,.39).rotation.z=pi/2
 B(lever,marine,0,.048,.262,.124,.099,.518)
 C(lever,rose,0,.075,.533,.086,.472).rotation.z=pi/2
 B(lever,steel,0,-.025,.374,.192,.065,.219)
 hitbox(lever,0,.092,.443,.59,.224,.401)
 react(()=>lever.rotation.x=temp.pressing?.014:-.765)
 part(a,'join',0,1.17,.213)
}

stages[6]=()=>{
 room('映画館のロビー|Cinema lobby',0xffc997,0xb8784b,0x225355,'stripe')
 room('上映室|Screening room',0x42567b,0x8c5442,0x202f4b,'panel')
 cinemaItems()
 item('leftEnd','青緑のフィルム片|Teal film fragment',p=>stripEnd(p,true))
 item('rightEnd','赤いフィルム片|Red film fragment',p=>stripEnd(p,false))
 item('tape','編集用テープ|Splicing tape',spliceTape)
 cinemaLobby()
 cinemaHall()
 filmLuggage()
 spliceBench()
 const pick=(id,at,hint,place,open='',need=[])=>step(id,at,'pick',hint,{place,open,need})
 const use=(id,at,hint,tool,target,opt={})=>step(id,at,'use',hint,{target,tool,...opt})
 const solve=(id,at,hint,kind,answer,drawer,opt={})=>step(id,at,'lock',hint,{kind,answer,drawer,pad:[S[at].p,0,1.455,.672],...opt})
 const fromTray=(id,at,hint,open,size=.73,z=-.09)=>pick(id,at,hint,[P[open],0,.134,z,size,-pi/2],open,[motions[open].requires])
 pick('ticket','cafe','丸テーブルの赤いパンフレットを開き、入場券を取ろう。|Open the red programme and take the ticket.',[P.ticketPlace,0,0,0,.85,-pi/2],'bookCover')
 solve('shapeLock','desk','入場券を裏返すと、左から四角・星・丸・三角。売り場の装置に合わせよう。|Flip the ticket. Set the four buttons to square, star, circle, triangle.','shape','2301','deskTray',{clueItem:'ticket'})
 fromTray('remote','desk','売り場の引き出しからリモコンを取ろう。|Take the remote from the box office drawer.','deskTray',.78)
 solve('gridLock','soda','リモコンの裏と同じように、上段の両端・中段の中央と右・下段の中央を黄色にしよう。|Copy the remote’s back. Light both top corners, the middle and right of the second row, and the bottom centre.','grid','101011010','sodaTray')
 fromTray('cell','soda','引き出しの乾電池を取ろう。|Take the battery from the drawer.','sodaTray',.81)
 step('entryPass','entry','go','入場券を選び、扉の金色の読み取り口に通そう。|Select the ticket and tap the gold reader on the door.',{tool:'ticket',fx:'ticket'})
 step('controller','screen','mix','リモコンを拡大して裏返そう。下で乾電池を選び、拡大中のリモコンをタップしてね。|Inspect the remote and flip it over. Select the battery below, then tap the large remote.',{
  pair:['remote','cell'],mount:{base:'remote',face:'back',scale:.54,position:[0,-.288,-.047]}})
 use('openCurtain','screen','電池入りのリモコンを選んで、幕の下の受信部をタップしよう。|Use the powered remote on the receiver below the curtain.','controller','receiver')
 solve('heightLock','case','幕の奥のビルの高さに合わせて、左から２・４・３・１段にしよう。|Copy the skyline. Set the bars to 2, 4, 3, 1 from left to right.','height','1320','upperTray',{pad:[S.case.p,0,3.18,.672]})
 fromTray('spool','case','上の引き出しから空のリールを取ろう。|Take the empty reel from the upper drawer.','upperTray',.79)
 solve('arrowLock','case','ビルの屋上の風見を左から読むと、右・上・左・下だよ。|Match the rooftop vanes. Set right, up, left, down.','arrow','1032','lowerTray')
 fromTray('handle','case','下の引き出しから取っ手を取ろう。|Take the drawer pull from the lower drawer.','lowerTray',.78)
 pick('tape','case','棚の上のテープを取ろう。|Take the roll of tape on the cabinet.',[S.case.p,0,3.63,.03,.74,-pi/2])
 pick('leftEnd','seat','特等席の座面を持ち上げて、青緑のフィルム片を取ろう。|Lift the seat cushion and take the teal fragment.',[S.seat.p,-.261,.657,.133,.78,-pi/2],'cushion')
 solve('starLock','screen','ロビーの売り場の星を左から読むと、大・小・中・小・大だよ。|Copy the box office stars. Large, small, medium, small, large.','star','20102','screenTray')
 fromTray('crank','screen','舞台下の引き出しからクランクを取ろう。|Take the crank from the drawer under the screen.','screenTray',.76)
 use('crankIn','reel','映写機の正面右にクランクを取り付けよう。|Fit the crank to the socket on the right of the projector.','crank','crankPin')
 solve('colorLock','reel','ソーダの瓶を低い順に並べると、青・緑・赤・黄だよ。|Read the bottles from shortest to tallest. Set blue, green, red, yellow.','color','3201','reelTray')
 fromTray('coin','reel','映写機の下の引き出しからコインを取ろう。|Take the token from the projector drawer.','reelTray',.72)
 use('handleIn','trunk','ロビーのかばんの下段に、取っ手の脚を差し込もう。|Fit the pull into the two holes on the bottom drawer of the lobby case.','handle','pull',{drawer:'lostTray'})
 fromTray('rightEnd','trunk','かばんの下段から赤いフィルム片を取ろう。|Take the red film fragment from the lower drawer.','lostTray',.78)
 pick('cloth','desk','チケット売り場のカウンターにあるクロスを取ろう。|Take the lens cloth on the box office counter.',[P.deskShelf,0,0,0,.72,-pi/2])
 pick('tin','cafe','丸テーブルの豆の缶を取ろう。|Take the tin of kernels on the table.',[P.tinPlace,0,0,0,.77])
 pick('tub','soda','ソーダ売り場で空のポップコーン箱を取ろう。|Take the empty carton on the soda counter.',[P.cupShelf,0,0,0,.74])
 solve('dotsLock','corn','ソーダの瓶のラベルを左から見て、点の数を２・５・１・３に合わせよう。|Match the dots on the soda labels from left to right. Set 2, 5, 1, 3.','dots','1402','cornTray')
 fromTray('opener','corn','引き出しから缶切りを取ろう。|Take the can opener from the drawer.','cornTray',.79)
 step('kernels','corn','mix','豆の缶と缶切りを合わせて、缶を開けよう。|Combine the tin of kernels and the can opener.',{pair:['tin','opener']})
 use('kernelsIn','corn','機械の上の投入口に豆を入れよう。|Pour the kernels into the top of the machine.','kernels','hopper',{fx:'pour'})
 use('cupIn','corn','空の箱を丸い台の上に置こう。|Place the empty carton on the circular tray.','tub','cupMat')
 use('paid','corn','赤いボタンの上の投入口にコインを入れよう。|Put the token into the slot above the button.','coin','coinSlot')
 step('popped','corn','act','赤いボタンを押してポップコーンを作ろう。|Press the red button to pop the corn.',{need:['cupIn','kernelsIn','paid'],target:'popButton',
  sceneFx:async()=>{for(let n of [1,2,3]){temp.popping=n;sync();await wait(156)}temp.popping=0}})
 pick('popcorn','corn','できたてのポップコーンを取ろう。|Pick up the full popcorn carton.',[P.fullShelf,0,0,0,.72],'',['popped'])
 use('served','seat','特等席の丸いホルダーにポップコーンを置こう。|Set the popcorn in the round seat holder.','popcorn','holder',{drawer:'armBox'})
 fromTray('lens','seat','ひじ掛けの引き出しからレンズを取ろう。|Take the lens from the armrest drawer.','armBox',.54,.053)
 step('cleanLens','reel','mix','レンズとクロスを合わせて、汚れを拭き取ろう。|Use the cloth to clean the dusty lens.',{pair:['lens','cloth'],fx:'wipe'})
 use('lensIn','reel','映写機の正面中央にきれいなレンズをはめよう。|Set the clean lens in the centre socket.','cleanLens','lensHole')

 use('leftIn','bench','青緑のフィルム片を編集台の左半分に置こう。|Lay the teal fragment in the left track.','leftEnd','filmLeft')
 use('rightIn','bench','赤いフィルム片を編集台の右半分に置こう。|Lay the red fragment in the right track.','rightEnd','filmRight')
 use('taped','bench','編集台の左奥にある軸にテープをはめよう。|Fit the tape on the spindle at the back left.','tape','tapePost')
 step('spliced','bench','act','編集台の赤いレバーを押し、フィルムをつなごう。|Press the red handle to splice the film.',{
  need:['leftIn','rightIn','taped'],target:'pressBar',sceneFx:async()=>{temp.pressing=true;sync();await wait(298);temp.pressing=false}})
 pick('film','bench','編集台からつないだフィルムを取ろう。|Pick up the repaired film from the splicer.',[P.join,0,0,0,1.17,-pi/2],'',['spliced'])
 step('movie','reel','mix','つないだフィルムと空のリールを合わせよう。|Combine the repaired film and the empty reel.',{pair:['film','spool']})
 use('loaded','reel','映写機の空いている上の軸にリールを取り付けよう。|Mount the loaded reel on the empty upper spindle.','movie','reelPost')
 step('cranked','reel','act','右のクランクを回してフィルムを送ろう。|Turn the crank on the right to advance the film.',{need:['crankIn','loaded'],target:'crankPin',
  sceneFx:async()=>{for(let z of [-.6,-1.89,-3.06]){temp.turning=z;sync();await wait(138)}temp.turning=0}})
 step('lampOn','reel','act','映写機の左側面の電球ボタンを押そう。|Press the bulb button on the left side of the projector.',{need:['cranked','lensIn'],target:'powerButton'})
 step('projected','reel','act','正面左のレバーを操作して上映しよう。|Move the front left lever to start the show.',{need:['lampOn','openCurtain'],target:'playLever'})
 solve('numberLock','trunk','上映中のスクリーンに映る数字、５・７・３をかばんに合わせよう。|Set the case to the projected digits 5, 7, 3.','number','573','lid',{pad:[S.trunk.p,0,.936,.683]})
 pick('moonKey','trunk','かばんの上ぶたを開き、三日月の鍵を取ろう。|Take the crescent key from the top of the case.',[S.trunk.p,0,.846,-.08,.799,-pi/2],'lid',['numberLock'])
 step('depart','exit','go','上映室の出口に三日月の鍵を差し込もう。|Use the crescent key on the screening room exit.',{tool:'moonKey',fx:'key'})
}
