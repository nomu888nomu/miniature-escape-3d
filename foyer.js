'use strict'

// A little cinema, with the box office and confectionery built into opposite walls.
function cinemaLobby(){
 const wine=0x9b3042, ruby=0xbf3b46, velvet=0x661f38, emerald=0x135854, jadeite=0x258578, gold=0xeeb453, marzipan=0xffe6bc
 const glow=new T.MeshStandardMaterial({color:0xffe8b0,emissive:0xffbc4e,emissiveIntensity:.49})
 function bulb(p,x,y,z,r){wrap(A(p,cream,x,y,z,r,r,r*.79),glow).castShadow=false}
 function fan(p,x,y,z,r){
  D(p,brass,x,y,z,r,.071)
  D(p,wine,x,y,z+.042,r*.928,.04)
  for(let j=-4;j<=4;j++){
   let a=G(p,x,y,z+.064)
   a.rotation.z=j*pi/10
   solid(a,gold,[[0,0],[-r*.073,r*.821],[0,r*.899],[r*.073,r*.821]],0,0,0,.02)
  }
  D(p,brass,x,y,z+.084,r*.36,.053)
 }
 function accents(p,id,w,y,size,tilt){
  Object.assign(S[id],{y,size,tilt,offset:.28})
  const drawer=P[id+'Tray']
  for(let v of [-1,1]){
   for(let k=0;k<3;k++)B(drawer,brass,v*(w*.5-.525),.301+.071*(k-1),.728,.361-.093*k,.023,.034)
   B(p,brass,v*(w*.5-.07),1.04,.66,.044,1.409,.044)
  }
  B(p,brass,0,1.808,.704,w+.022,.043,.055)
  B(p,marzipan,0,1.931,0,w+.148,.062,1.42,.031)
 }
 // Ticket window, gilded grille and scalloped red velvet under a lit marquee.
 const [desk]=cabinet(0,'desk','チケット売り場|Box office',-3.643,-1.399,pi/2,2.79,wine,'shapeLock')
 accents(desk,'desk',2.79,2.121,6.322,.571)
 B(desk,velvet,0,3.138,-.51,2.73,2.436,.19,.063)
 for(let j=-6;j<=6;j++){
  B(desk,j%2?wine:ruby,j*.202,3.291,-.353,.204,2.424,.212,.101)
  A(desk,wine,j*.208,3.881,-.15,.169,.326+.188*Math.cos(j*.5),.141)
 }
 for(let v of [-1,1]){
  const x=v*1.247
  C(desk,emerald,x,2.978,.244,.109,2.061)
  for(let j of [2.03,3.862]){
   C(desk,brass,x,j,.244,.144,.128)
   band(desk,gold,x,j+(j===2.03?.101:-.101),.244,.121,.023)
  }
  for(let j=0;j<4;j++)C(desk,brass,v*(.42+j*.193),2.986,.122,.02,2.057)
  B(desk,brass,v*.822,2.587,.119,.819,.056,.066)
 }
 line(desk,brass,Array.from({length:13},(_,i)=>[.425*Math.cos(i*pi/12),2.554+.435*Math.sin(i*pi/12),.122]),.033)
 for(let j=-1;j<=1;j++)C(desk,brass,j*.194,3.484,.122,.019,1.011+j*j*.045)
 fan(desk,0,4.38,-.13,.763)
 B(desk,velvet,0,4.151,.088,2.936,.971,1.149,.123)
 const sign=clue('desk',part(desk,'marquee',0,4.151,.695),3.244)
 B(sign,brass,0,0,-.02,2.947,.967,.166,.076)
 B(sign,emerald,0,0,.072,2.758,.657,.075,.034)
 for(let v of [-1,1]){
  for(let i=-7;i<=7;i++)bulb(sign,.182*i,v*.4,.084,.057)
  for(let i=-1;i<=1;i++)bulb(sign,v*1.409,.222*i,.094,.048)
 }
 ;[2,0,1,0,2].forEach((v,j)=>glyph(G(sign,(j-2)*.536,0,.087),'star',v,.269,lemon))
 hitbox(sign,0,0,.174,2.876,1)
 // Wide writing ledge. The cloth sits well in front of the grille.
 B(desk,wal,0,2.017,.562,2.941,.116,.693,.051)
 B(desk,brass,0,2.001,.915,2.827,.032,.026)
 part(desk,'deskShelf',-.331,2.075,.543)
 // Bell with a brass base.
 lathe(desk,brass,.817,2.075,.467,[[0,0],[.223,0],[.24,.047],[.216,.093],[.189,.1],[.183,.168],[.148,.219],[.071,.266],[.024,.276],[.025,.328],[0,.328]])
 band(desk,velvet,.817,2.159,.467,.213,.016)
 A(desk,brass,.817,2.412,.467,.066,.039,.066)

 // The bottles share a shelf and label baseline. Their silhouettes and pips
 // provide two independent observations, both readable from the same close-up.
 const [soda]=cabinet(0,'soda','ソーダ売り場|Soda counter',-.938,-3.643,0,3.096,emerald,'gridLock')
 accents(soda,'soda',3.096,2.097,5.84,.569)
 B(soda,emerald,0,3.194,-.541,3.068,2.702,.253,.056)
 B(soda,marzipan,0,3.221,-.4,2.89,2.45,.125,.04)
 for(let i=-6;i<=6;i++)B(soda,0xf8c792,i*.212,3.303,-.331,.089,2.211,.027)
 for(let v of [-1,1]){
  B(soda,jadeite,v*1.452,3.237,-.124,.129,2.579,.732,.038)
  B(soda,brass,v*1.45,3.237,.243,.052,2.532,.037)
 }
 B(soda,emerald,0,4.496,-.089,3.166,.139,.949,.063)
 B(soda,brass,0,4.432,-.042,3.071,.057,.942)
 for(let i=-5;i<=5;i++){
  let c=i%2?jadeite:marzipan
  B(soda,c,.28*i,4.417,.329,.283,.062,.585).rotation.x=.322
  A(soda,c,.28*i,4.31,.6,.141,.132,.052)
 }
 B(soda,wal,0,2.557,-.017,2.993,.177,.803)
 B(soda,brass,0,2.584,.381,3.019,.044,.043)
 const row=clue('soda',part(soda,'bottles',0,3.389,.029),2.86)
 hitbox(row,0,0,.294,2.682,1.537)
 ;[0,3,1,2].forEach((col,j)=>{
  const p=G(row,(j-1.5)*.631,-.743,0),h=1.014+[2,0,3,1][j]*.154
  lathe(p,palette[col],0,0,0,[[0,0],[.177,0],[.21,.031],[.219,.091],[.219,h-.41],[.208,h-.33],[.172,h-.276],[.103,h-.222],[.09,h-.146],[.088,h-.073],[0,h-.06]])
  band(p,palette[col],0,.105,0,.208,.014)
  band(p,white,0,h-.122,0,.092,.015)
  C(p,gold,0,h-.048,0,.108,.076,.12)
  band(p,brass,0,h-.075,0,.113,.015)
  A(p,linen,-.118,h-.38,.178,.019,.083,.019).rotation.z=-.2
  D(p,brass,0,.369,.198,.221,.063)
  D(p,white,0,.369,.219,.201,.055)
  glyph(G(p,0,.369,.196),'dots',[1,4,0,2][j],.182,ink)
 })
 // Low ledge at the counter front leaves the whole bottle row visible.
 B(soda,marzipan,0,1.922,.453,3.249,.08,1.017,.055)
 B(soda,brass,0,1.906,.951,3.165,.033,.022)
 part(soda,'cupShelf',.655,1.962,.683)

 // Cinema popper. Separate metal and glass pieces leave a clear serving recess.
 const [corn]=cabinet(0,'corn','ポップコーンの機械|Popcorn machine',-3.643,2.915,pi/2,2.644,0xbf4658,'dotsLock')
 accents(corn,'corn',2.644,2.133,6.25,.556)
 const enamel=0xe87c7a
 B(corn,ruby,0,3.041,-.539,2.483,2.172,.183,.065)
 B(corn,velvet,0,2.633,-.401,2.161,1.297,.135)
 B(corn,enamel,-.777,2.511,0,.864,1.124,1.28,.11)
 for(let v of [-1,1]){
  C(corn,brass,v*1.101,3.662,-.415,.058,1.316)
  C(corn,brass,v*1.116,3.591,.47,.059,1.185)
  for(let y of [3.192,4.118])C(corn,gold,v*1.116,y,.47,.084,.123)
 }
 C(corn,gold,1.107,2.488,-.021,.093,1.075)
 B(corn,enamel,0,3.076,0,2.486,.214,1.289,.067)
 B(corn,brass,0,3.159,0,2.475,.065,1.341)
 B(corn,marzipan,0,3.715,-.419,2.306,1.074,.086)
 let glass=new T.MeshStandardMaterial({color:0xa5eceb,transparent:true,opacity:.18,depthWrite:false,roughness:.16})
 for(let m of [B(corn,sky,0,3.675,.47,2.164,1.004,.019),B(corn,sky,-1.103,3.675,.043,.019,1.004,.859),B(corn,sky,1.103,3.675,.043,.019,1.004,.859)]){
  wrap(m,glass);m.castShadow=false
 }
 for(let j=0;j<2;j++)B(corn,white,-.795+j*.183,3.793,.489,.035,.519-j*.201,.018).rotation.z=-.397
 B(corn,ruby,0,4.269,0,2.594,.214,1.314,.106)
 B(corn,brass,0,4.351,0,2.561,.058,1.342)
 for(let i=-4;i<=4;i++){
  let c=i%2?marzipan:ruby
  B(corn,c,.279*i,4.223,.661,.28,.197,.041)
  A(corn,c,.279*i,4.131,.66,.14,.115,.03)
 }
 const hopper=part(corn,'hopper',0,4.684,.008)
 lathe(hopper,gold,0,-.31,0,[[.206,0],[.211,.07],[.435,.312],[.437,.355],[.394,.355],[.384,.319],[.18,.083],[.172,0]])
 band(hopper,brass,0,.031,0,.421,.029)
 C(hopper,wal,0,-.254,0,.212,.043)
 hitbox(hopper,0,-.059,0,.994,.523,.842)
 const kernels=show(G(hopper),()=>f.kernelsIn&&!f.popped)
 C(kernels,0xd98732,0,-.038,0,.363,.043,.297)
 for(let i=0;i<27;i++){
  let r=.063*Math.sqrt(i)
  A(kernels,i%3?lemon:butter,r*Math.cos(i*2.4),.073-r*.239,r*Math.sin(i*2.4),.076,.058,.086)
 }
 // Pot and dispensing chute.
 C(corn,steel,0,4.075,0,.215,.238)
 C(corn,wal,0,3.858,0,.442,.254,.301)
 band(corn,brass,0,3.963,0,.424,.029)
 B(corn,brass,0,3.913,.401,.224,.078,.173,.033)
 C(corn,brass,.36,2.916,.267,.217,.149,.137)
 C(corn,wal,.36,2.835,.267,.111,.021)
 const heap=show(G(corn),()=>f.popped||temp.popping)
 for(let i=0;i<54;i++){
  let x=(i%9-4)*.224,y=Math.floor(i/9)%2*.205,z=(Math.floor(i/18)-1)*.225
  A(heap,[marzipan,white,0xffca55,0xffdc86][(i+Math.floor(i/7))%4],x+.032*Math.cos(i),3.283+y+.051*Math.sin(i),z,.15,.134,.138)
 }
 react(()=>{heap.children.forEach((p,i)=>{
  p.visible=!!f.popped||i%3<temp.popping
  p.position.y=3.283+Math.floor(i/9)%2*.205+.051*Math.sin(i)+(temp.popping&&i%3===temp.popping-1?.17:0)
 })})
 const coin=part(corn,'coinSlot',-.779,2.693,.667)
 B(coin,brass,0,0,0,.558,.29,.105,.046)
 B(coin,wal,0,0,.058,.411,.099,.03)
 B(coin,ink,0,0,.083,.377,.056,.026)
 show(B(coin,lemon,0,0,.102,.29,.043,.035),()=>f.paid)
 hitbox(coin,0,0,.109,.722,.434)
 const pop=part(corn,'popButton',-.779,2.231,.668)
 D(pop,gold,0,0,0,.21,.105)
 D(pop,velvet,0,0,.062,.178,.061)
 const knob=A(pop,ruby,0,0,.097,.158,.158,.112)
 react(()=>knob.scale.z=f.popped||temp.popping?.042:.112)
 hitbox(pop,0,0,.151,.572,.433)
 const mat=part(corn,'cupMat',.361,2.007,.364)
 C(mat,brass,0,0,0,.458,.087)
 C(mat,emerald,0,.038,0,.411,.031)
 band(mat,brass,0,.053,0,.338,.014)
 hitbox(mat,0,.145,.015,1.001,.408,.917)
 const bay=part(mat,'fullShelf',0,.055,0)
 const tub=show(G(bay),()=>f.cupIn&&!f.popped)
 tub.scale.setScalar(.72)
 items.tub.build(tub);fitToBase(tub)

 // Round café table. A thin ticket is protected by the cover of a film programme.
 const cafe=spot(0,'cafe','ロビーの丸テーブル|Lobby table',.857,2.093,.395,1.209,3.838,.837)
 rug(0,.857,2.093,1.975,1.638,wine)
 shade(cafe,0,.072,0,2.519,2.119)
 lathe(cafe,emerald,0,.055,0,[[0,0],[.588,0],[.629,.061],[.623,.105],[.494,.158],[.342,.177],[.222,.27],[.178,.386],[.121,.441],[.121,1.087],[.208,1.13],[.391,1.194],[.449,1.284],[0,1.284]])
 for(let [y,r] of [[.139,.61],[.485,.146],[1.167,.188]])band(cafe,brass,0,y,0,r,.028)
 C(cafe,wal,0,1.339,0,1.187,.127,1.076)
 C(cafe,brass,0,1.4,0,1.251,.074)
 C(cafe,oak,0,1.451,0,1.242,.073)
 band(cafe,brass,0,1.488,0,1.143,.013)
 const programme=G(cafe,-.342,1.488,.134)
 programme.rotation.y=-.21
 B(programme,velvet,0,.024,0,1.068,.048,1.22)
 B(programme,linen,0,.071,0,1.023,.051,1.185)
 B(programme,velvet,0,.113,-.576,1.069,.13,.093,.035)
 part(programme,'ticketPlace',0,.097,.071)
 const cover=part(programme,'bookCover',0,.149,-.561)
 B(cover,wine,0,.045,.565,1.072,.087,1.212)
 const face=G(cover,0,.092,.565);face.rotation.x=-pi/2
 rim(face,0,0,0,.948,1.072,.029,.016,gold)
 D(face,velvet,0,0,.017,.354,.031)
 ring(face,gold,0,0,.038,.352,.015)
 // A vintage cine-camera emblem on the programme.
 for(let v of [-1,1])D(face,gold,v*.102,.108,.042,.094,.031)
 B(face,gold,-.044,-.091,.042,.291,.171,.03)
 solid(face,gold,[[0,.046],[.112,.109],[.112,-.109],[0,-.046]],.094,-.091,.041,.024)
 togglePart(cover,'rotation','x',0,-1.529)
 part(cafe,'tinPlace',.555,1.489,-.253)
 door(0,'entry',2.65,false,emerald)
}
