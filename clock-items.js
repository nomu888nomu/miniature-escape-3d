'use strict'
function clockItems(define=item){
 const fir=0x195858,enamel=0x206e6e,sageBlue=0x66c3b0,pine=0x33655a,navy=0x182c49,
       carmine=0xb83441,scarlet=0xe64b42,honey=0xcd7c27,dusk=0x9a5221,straw=0xffda85,
       parchment=0xffefcd,glassBlue=0x96d8e7,dawn=0x578bb5,coalBlue=0x30425b
 function crescent(p,x,y,z,r,c){
  const outline=[]
  for(let j=0;j<=32;j++){
   let a=(.282+1.436*j/32)*pi
   outline.push([r*Math.cos(a),r*Math.sin(a)])
  }
  for(let j=1;j<28;j++){
   let a=(-.587+1.174*j/28)*pi
   outline.push([r*(.416-.8*Math.cos(a)),r*.8*Math.sin(a)])
  }
  const moon=solid(p,c,outline,x,y,z,.007,.001)
  moon.rotation.z=-.434
 }
 function slide(p){
  B(p,honey,0,0,0,.93,.9,.038,.014)
  B(p,navy,0,0,.019,.876,.851,.016)
  rim(p,0,0,.029,.821,.787,.014,.011,brass)
  for(let sx of [-1,1])for(let sy of [-1,1]){
   D(p,honey,.38*sx,.37*sy,.034,.053,.011)
   D(p,brass,.38*sx,.37*sy,.041,.032,.006)
   polygon(p,straw,.302*sx,.282*sy,.029,.045,4)
  }
  ring(p,brass,0,0,.034,.313,.009)
  ring(p,honey,0,0,.034,.286,.004)
  crescent(p,-.029,.022,.047,.213,straw)
  polygon(p,brass,.128,.011,.03,.064,5)
  polygon(p,parchment,.028,.134,.03,.031,4)
  // An Alpine postcard on the rear face, composed in the flipped orientation.
  const q=G(p);q.rotation.y=pi
  B(q,dawn,0,0,.021,.885,.853,.011)
  rim(q,0,0,.026,.893,.864,.022,.013,parchment)
  B(q,white,0,-.342,.029,.856,.146,.012)
  for(let j of [-1,1]){
   const h=G(q,.368*j,-.253,.03);h.scale.set(.145,.285,.081)
   for(let s=0;s<3;s++){
    const r=.43-.068*s,y=s*.321
    solid(h,pine,[[-r,y],[0,y+.635],[r,y]],0,0,.008,.05,.001)
    solid(h,white,[[-r*.74,y+.204],[0,y+.668],[r*.74,y+.204]],0,0,.064,.047,.001)
   }
  }
  B(q,wal,.202,.236,.029,.074,.181,.024)
  B(q,white,.202,.334,.043,.104,.037,.012)
  B(q,0xc68758,0,-.089,.034,.605,.51,.016)
  solid(q,wal,[[-.362,0],[0,.215],[.362,0]],0,.127,.038,.009,.001)
  for(let j of [-1,1]){
   B(q,white,j*.183,.242,.048,.466,.055,.019).rotation.z=-j*.514
   B(q,wal,j*.29,-.091,.048,.024,.468,.009)
  }
  B(q,carmine,0,.137,.05,.709,.041,.008)
  for(let row=0;row<3;row++){
   const y=.046-row*.153
   for(let col=0;col<3;col++){
    const x=(col-1)*.181,lit=['010','101','110'][row][col]==='1'
    B(q,wal,x,y,.046,.145,.14,.012)
    B(q,lit?lemon:navy,x,y,.053,.115,.108,.012)
    B(q,lit?parchment:coalBlue,x,y+.029,.061,.105,.031,.005)
    B(q,white,x,y-.071,.059,.163,.014,.008)
   }
  }
  D(q,straw,0,.211,.052,.032,.012)
  B(q,white,0,-.357,.048,.655,.044,.022)
 }
 define('slide','月の幻灯板|Moon slide',slide)
 function cell(p){
  const q=G(p);q.rotation.z=-pi/2
  C(q,steel,0,0,0,.131,.848)
  C(q,navy,0,-.119,0,.135,.578)
  C(q,copper,0,.283,0,.135,.244)
  C(q,parchment,0,.163,0,.138,.036)
  C(q,steel,0,.444,0,.062,.058)
  C(q,ink,0,.391,0,.136,.024)
  for(let j=0;j<3;j++)C(q,sageBlue,0,-.344+j*.05,0,.137,.018)
 }
 define('cell','乾電池|Battery',cell)
 function lantern(p,state){
  B(p,fir,0,0,.036,.807,.801,.23,.057)
  for(let j of [-1,1]){
   B(p,honey,0,j*.388,0,.824,.071,.481,.025)
   B(p,brass,0,j*.416,0,.867,.042,.508,.019)
   B(p,enamel,j*.373,0,.174,.074,.746,.152,.026)
   B(p,brass,j*.365,0,.254,.056,.702,.023,.011)
   B(p,enamel,0,.35*j+.013,.185,.732,.164,.136,.027)
   B(p,honey,0,.334*j+.013,.247,.663,.052,.024)
   B(p,ink,j*.299,-.459,0,.155,.056,.392,.022)
  }
  line(p,wal,[[-.277,.43,0],[-.257,.519,0],[0,.534,0],[.257,.519,0],[.277,.43,0]],.026)
  C(G(p,0,.532,0),carmine,0,0,0,.042,.355).rotation.z=pi/2
  for(let x of [-.262,.262])C(p,brass,x,.436,0,.051,.048)
  const slot=G(p,0,.013,0)
  rim(slot,0,0,.188,.636,.617,.051,.096,brass)
  B(slot,state===2?lemon:ink,0,0,.148,.559,.545,.011)
  for(let j of [-1,1]){
   for(let y of [-.22,0,.22])D(slot,honey,j*.365,y,.264,.021,.019)
   B(slot,wal,0,j*.32,.26,.493,.022,.014)
  }
  if(state===2){
   const plate=G(p,0,.013,.191);plate.scale.setScalar(.56);slide(plate)
   rim(slot,0,0,.234,.542,.532,.014,.021,lemon)
  }
  const back=G(p);back.rotation.y=pi
  B(back,enamel,0,.137,.152,.804,.47,.172,.051)
  rim(back,0,.137,.242,.719,.373,.018,.019,brass)
  D(back,navy,0,.132,.248,.154,.019)
  ring(back,brass,0,.132,.259,.147,.016)
  crescent(back,-.02,.138,.261,.102,brass)
  for(let j of [-1,1])for(let k of [-1,0,1]){
   B(back,fir,.242*j,.141+k*.063,.242,.117,.028,.023,.013)
  }
  B(back,fir,0,-.334,.148,.8,.064,.176,.019)
  B(back,coal,0,-.212,.081,.712,.222,.009)
  for(let j of [-1,1])B(back,fir,j*.373,-.212,.159,.061,.254,.167)
  rim(back,0,-.212,.236,.753,.243,.016,.012,brass)

  B(back,steel,.321,-.212,.169,.027,.147,.106)
  for(let j=0;j<4;j++)ring(back,steel,-.325+j*.014,-.212,.171,.06,.009).rotation.y=pi/2
  if(state){
   const battery=G(back,0,-.212,.171)
   battery.scale.setScalar(.65);cell(battery)
  }
 }
 define('lamp','小さな幻灯機|Slide lantern',p=>lantern(p,0))
 define('powered','電池入りの幻灯機|Powered lantern',p=>lantern(p,1))
 define('projector','月の幻灯機|Moon lantern',p=>lantern(p,2))


 define('cloth','柔らかいクロス|Soft cloth',p=>{
  for(let j of [-1,1])B(p,j<0?enamel:sageBlue,j*.018,j*.024,j*.052,.893,.638,.115,.055)
  for(let side of [-1,1]){
   const q=G(p);if(side<0)q.rotation.y=pi
   for(let c of [-1,1]){
    for(let i of [-1,1])B(q,straw,0,c*.23+i*.021+side*.024,.111,.823,.012,.006)
    for(let i=-6;i<=6;i++)B(q,parchment,c*.426,i*.041,.095,.024,.014,.022)
   }
   bloom(q,-.231,.031,.112,.112,parchment,5)
  }
 })
 function pendulumBob(p){
  D(p,honey,0,0,0,.442,.143)
  for(let j of [-1,1]){
   const q=G(p);if(j<0)q.rotation.y=pi
   D(q,brass,0,0,.076,.443,.042)
   ring(q,honey,0,0,.106,.397,.025)
   D(q,fir,0,0,.102,.354,.038)
   ring(q,brass,0,0,.121,.331,.013)
   for(let h=0;h<12;h++){
    const ray=G(q);ray.rotation.z=h*pi/6
    A(ray,straw,0,.249,.12,h%3?.025:.038,h%3?.039:.059,.018)
   }
   D(q,g,0,0,.118,.164,.066)
   ring(q,copper,0,0,.15,.153,.013)
   A(q,straw,0,0,.155,.121,.121,.044)
  }
  C(p,brass,0,.444,0,.049,.111)
  C(p,honey,0,-.441,0,.058,.079)
  band(p,brass,0,-.475,0,.054,.012)
 }
 function pendulumRod(p){
  C(p,honey,0,-.017,0,.039,.876)
  for(let s of [-1,1]){
   C(p,g,0,s*.345,0,.061,.105)
   band(p,dusk,0,s*.372,0,.06,.012)
   band(p,copper,0,s*.313,0,.057,.012)
  }
  ring(p,brass,0,.431,0,.076,.024)
  C(p,brass,0,-.433,0,.05,.057)
 }
 define('bob','振り子の飾り玉|Pendulum bob',pendulumBob)
 define('stem','振り子の棒|Pendulum rod',pendulumRod)
 define('pendulum','時計の振り子|Clock pendulum',p=>{
  const stem=G(p,0,.147,0);stem.scale.setScalar(.752);pendulumRod(stem)
  const bob=G(p,0,-.298,0);bob.scale.setScalar(.397);pendulumBob(bob)
 })
 define('weight','松ぼっくりのおもり|Pinecone weight',p=>{
  ring(p,brass,0,.409,0,.071,.022)
  C(p,brass,0,.302,0,.089,.091)
  band(p,wal,0,.292,0,.094,.013)
  const cone=G(p,0,-.104,0)
  A(cone,wal,0,0,0,.148,.365,.136)
  for(let k=0;k<7;k++){
   let radius=.037+.105*Math.sin((k+.428)*pi/7)
   for(let h=0;h<8;h++){
    const a=G(cone);a.rotation.y=(h+(k%2)*.5)*pi/4
    A(a,[0xb0692d,0x94521e,0xc97a39][(h+k)%3],0,.292-k*.095,radius*.948,.063,.081,.037).rotation.x=-.27
    A(a,brass,0,.263-k*.095,radius*.948+.034,.048,.016,.01)
   }
  }
  C(cone,brass,0,-.365,0,.033,.044,.013)
 })
 define('token','星形の飾り|Star medallion',p=>{
  const verts=Array.from({length:10},(_,j)=>{
   let d=j%2?.267:.494,a=pi*j/5
   return [Math.sin(a)*d,Math.cos(a)*d-.033]
  })
  solid(p,brass,verts,0,0,-.059,.118,.012)
  for(let j of [-1,1]){
   const q=G(p);if(j<0)q.rotation.y=pi
   polygon(q,straw,0,-.033,.059,.441,5,.537)
   polygon(q,honey,0,-.033,.089,.357,5,.55)
   D(q,g,0,-.033,.108,.147,.026)
   A(q,enamel,0,-.033,.125,.109,.109,.047)
   A(q,white,-.033,.006,.164,.026,.019,.009)
  }
 })
 function frame(p){
  const barrel=G(p);barrel.rotation.x=pi/2
  lathe(barrel,fir,0,0,0,[[.327,-.157],[.414,-.154],[.443,-.117],[.443,.109],[.418,.164],[.326,.164],[.327,-.157]])
  for(const s of [-1,1]){
   ring(p,honey,0,0,.146*s,.384,.041)
   ring(p,brass,0,0,.177*s,.391,.018)
   ring(p,brass,0,0,.084*s,.442,.012)
  }
  for(let i=0;i<24;i++){
   let b=G(p);b.rotation.z=i*pi/12
   B(b,i%2?brass:enamel,0,.447,.008,.024,.013,.091,.006)
  }
 }
 function glass(p,cloudy){
  D(p,0x3076a6,0,0,0,.411,.061)
  for(let s of [-1,1]){
   const q=G(p);if(s<0)q.rotation.y=pi
   A(q,cloudy?0x7b9a9f:0x63becd,0,0,.022,.394,.39,.094)
   ring(q,glassBlue,0,0,.052,.368,.01)
   A(q,cloudy?0xbecbc1:white,-.189,.151,.093,.098,.042,.018).rotation.z=.89
   A(q,cloudy?0xbecbc1:white,-.092,.234,.094,.031,.02,.012)
   if(cloudy){
    for(let [x,y,r] of [[-.19,-.084,.098],[-.106,-.198,.114],[.014,-.16,.088],[.125,.115,.095],[.181,.187,.064],[.231,.115,.086],[-.036,.031,.048],[.259,-.131,.047]]){
     A(q,0x8e7557,x,y,.098,r,r*.853,.018)
     A(q,0xc4a781,x-.009,y-.003,.105,r*.874,r*.68,.015)
    }
   }
  }
 }
 define('hood','望遠鏡のレンズ枠|Lens mount',frame)
 define('glass','くもったレンズ|Cloudy lens',p=>glass(p,true))
 define('lens','磨いたレンズ|Polished lens',p=>glass(p,false))
 define('optic','枠付きレンズ|Framed lens',p=>{
  frame(p)
  const q=G(p);q.scale.setScalar(.83);glass(q,false)
 })

 function gear(p,whole){
  const rim=G(p);rim.rotation.x=pi/2
  lathe(rim,honey,0,0,0,[[.247,-.058],[.354,-.058],[.354,.058],[.247,.058],[.247,-.058]])
  const hub=G(p);hub.rotation.x=pi/2
  lathe(hub,brass,0,0,0,[[.06,-.101],[.122,-.101],[.124,.101],[.06,.101],[.06,-.101]])
  for(let s of [-1,1]){
   ring(p,brass,0,0,s*.058,.304,.016)
   ring(p,straw,0,0,s*.097,.093,.013)
  }
  for(let i=0;i<12;i++){
   const q=G(p);q.rotation.z=-pi*i/6
   if(i%2===0)B(q,honey,0,.169,0,.064,.183,.073,.014)
   if(i===0&&!whole){
    solid(q,0x784013,[[-.055,.346],[-.056,.389],[-.027,.362],[.004,.381],[.034,.359],[.062,.372],[.059,.344]],0,0,-.051,.102,.004)
   }else{
    solid(q,i===0?straw:brass,[[-.066,.337],[-.051,.455],[.051,.455],[.066,.337]],0,0,-.05,.1,.009)
   }
  }
 }
 define('wheel','歯の欠けた歯車|Damaged gear',p=>gear(p,false))
 define('repaired','直した歯車|Repaired gear',p=>gear(p,true))
 define('clamp','歯車用の固定具|Gear clamp',p=>{
  const fixture=G(p)
  fixture.scale.setScalar(.724);fixture.rotation.x=pi/2
  gearClamp(fixture,false)
 })
}

// A low vise with a bore for the workbench spindle. The same rail, jaws
// and sliding handle appear in the drawer, inspection view and on the press.
function gearClamp(p,mounted){
 const metal=0x425a68
 band(p,steel,0,.031,0,.091,.029)
 for(let j of [-1,1]){
  B(p,metal,j*.349,.027,0,.541,.055,.217,.017)
  B(p,steel,j*.356,.055,0,.519,.017,.076,.006)
  const shoe=G(p,j*.589,0,0)
  B(shoe,metal,0,.119,0,.143,.238,.27,.018)
  B(shoe,brass,0,.233,0,.156,.042,.27,.017)
  B(shoe,0x9f3541,0,.139,.139,.097,.106,.022,.009)
  if(mounted)react(()=>shoe.position.x=j*(f.jawsClosed&&!f.mended ? .527 : .589))
 }
 const grip=mounted?part(p,'viseScrew',-.738,.107,0):G(p,-.738,.107,0)
 C(grip,steel,.093,0,0,.036,.183).rotation.z=pi/2
 C(grip,wal,0,0,0,.065,.105).rotation.z=pi/2
 C(grip,0xb33336,0,0,0,.036,.218)
 for(const j of [-1,1])A(grip,brass,0,j*.109,0,.041)
 if(mounted){
  react(()=>grip.rotation.x=f.jawsClosed?pi/2:0)
  hitbox(grip,0,0,0,.292,.394,.395)
 }
}
