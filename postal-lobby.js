'use strict'

// Hill post office. Each cabinet has an independent fixed lock and a sliding tray.
function mailLobby(){
 const cherry=0xc13840,shadeRed=0x8c293b,azur=0x326588, pine=0x175e5c,lagoon=0x2d887e,pearl=0xfff0cd
 const walnut=0x85472c,honey=0xc68957,elm=0x9e5a34,parchment=0xfbd9a0
 function counter(id,name,x,z,angle,w,col,lock,y,size,tilt){
  const [a]=cabinet(0,id,name,x,z,angle,w,col,lock)
  Object.assign(S[id],{offset:.32,y,size,tilt})
  B(a,honey,0,1.938,0,w+.133,.072,1.426,.036)
  B(a,brass,0,1.863,.702,w+.082,.031,.036,.011)
  for(let s of [-1,1]){
   B(a,walnut,s*(w*.5-.07),1.084,.655,.129,1.464,.073,.032)
   for(let h of [.436,1.71])B(a,brass,s*(w*.5-.07),h,.673,.152,.11,.089)
  }
  return a
 }
 function letter(q,x,y,z,k){
  const a=G(q,x,y,z);a.scale.setScalar(k)
  B(a,linen,0,0,0,.724,.416,.057,.027)
  solid(a,parchment,[[-.343,-.171],[0,.042],[.343,-.171]],0,0,.032,.013,.004)
  solid(a,0xc58052,[[-.35,.18],[.35,.18],[0,-.086]],0,0,.044,.012,.004)
  solid(a,pearl,[[-.35,.193],[.35,.193],[0,-.058]],0,0,.053,.013,.004)
  D(a,cherry,0,-.043,.075,.065,.04)
  return a
 }
 // The wooden pigeonholes share a single viewpoint, including the occupied and empty slots.
 const sort=counter('sorter','郵便の仕分け棚|Letter sorter',-3.643,-1.421,pi/2,2.91,elm,'heightLock',2.231,6.163,.528)
 const slots=clue('sorter',part(sort,'pigeonholes',0,3.279,-.119),3.106)
 B(slots,0x543127,0,0,-.492,2.744,2.039,.121)
 for(let i=0;i<4;i++){
  const ext=i===0||i===3
  B(slots,ext?walnut:honey,(i-1.5)*.879,0,-.181,ext?.129:.072,2.003,.572)
  B(slots,ext?walnut:honey,0,(i-1.5)*.629,-.176,2.756,ext?.141:.086,.601)
  B(slots,ext?brass:parchment,0,(i-1.5)*.629,.124,2.742,.024,.026)
 }
 for(let pos of [0,1,5,6,8]){
  const x=(pos%3-1)*.879,y=(1-Math.floor(pos/3))*.629-.037

  letter(slots,x,y,-.011,.987).rotation.x=-.13
 }
 hitbox(slots,0,0,.135,2.879,2.098)
 for(let v of [-1,1]){
  B(sort,honey,v*1.348,3.307,-.291,.111,2.631,.647,.041)
  B(sort,brass,v*1.348,3.337,.056,.046,2.357,.027,.01)
  A(sort,brass,v*1.301,4.704,-.24,.071,.119,.071)
  for(let j=0;j<3;j++)B(sort,pearl,v*(.511+.047*j),4.659+.073*j,-.04,.277+.097*j,.038,.045).rotation.z=v*.111
 }
 B(sort,walnut,0,4.408,-.298,2.911,.129,.824,.047)
 B(sort,honey,0,4.505,-.299,2.974,.092,.896,.043)
 for(let j of [-1,1])B(sort,walnut,j*.647,4.684,-.243,1.309,.289,.427,.098)
 D(sort,walnut,0,4.71,-.13,.388,.341)
 D(sort,azur,0,4.71,.057,.31,.08)
 ring(sort,g,0,4.71,.112,.308,.027)
 letter(sort,0,4.705,.128,.567)
 B(sort,walnut,0,2.03,.384,2.946,.104,1.053,.058)
 B(sort,pine,0,2.091,.429,2.526,.026,.743,.012)
 B(sort,parchment,0,2.004,.914,2.788,.021,.019)

 // Pencil cup, out of the writing area.
 C(sort,azur,-1.117,2.284,.379,.123,.357)
 for(let y of [2.151,2.449])band(sort,brass,-1.117,y,.379,.124,.013)
 C(sort,ink,-1.117,2.464,.379,.095,.012)
 for(let i=-1;i<=1;i++){
  let a=G(sort,-1.117+i*.046,2.45,.379+i*i*.02)
  a.rotation.z=-.208*i
  const h=.317+i*.067
  C(a,i?oak:cherry,0,h/2,0,.022,h)
  C(a,parchment,0,h+.039,0,.005,.081,.022)
  C(a,ink,0,h+.081,0,.005,.022,.012)
 }
 // Hills are layered relief shapes. The pennant string is above the flower bed.
 const garden=counter('garden','丘を望む花窓|Hill window',-.782,-3.643,0,3.269,lagoon,'gridLock',2.338,6.438,.493)
 const vista=clue('garden',part(garden,'flowerView',0,3.647,-.22),3.335)
 const arch=(w,y,h,b)=>[[-w,b],[w,b],...Array.from({length:35},(_,j)=>[Math.cos(j*pi/34)*w,y+Math.sin(j*pi/34)*h])]
 solid(vista,honey,arch(1.565,.383,1.352,-1.648),0,0,-.429,.216,.023)
 solid(vista,pearl,arch(1.49,.383,1.295,-1.631),0,0,-.221,.141,.02)
 solid(vista,0x75c9de,arch(1.383,.384,1.172,-1.541),0,0,-.153,.113,.013)
 for(let [x,y,k] of [[-.581,1.084,.175],[.751,.433,.12],[.952,1.014,.071],[-.882,.239,.112]]){
  for(let j of [-1,0,1])A(vista,white,x+j*k*1.07,y-j*j*.041,.002,k*1.276,j?k*.593:k,.028)
 }
 D(vista,0xffe290,.316,1.123,.021,.181,.028)
 for(let [i,col] of [0x539589,0x74b48a,0xa3be60].entries()){
  const hill=Array.from({length:32},(_,j)=>[(j/31-.5)*2.759,.147*Math.cos(i*2+.175*j)-i*.231-.098])
  solid(vista,col,[[-1.377,-1.356],...hill,[1.377,-1.356]],0,0,.069+i*.046,.043,.003)
 }
 for(let [x,y,h] of [[-.94,-.389,.473],[-1.14,-.333,.314],[.871,-.318,.425],[1.071,-.347,.29]]){
  B(vista,walnut,x,y+.02,.135,.031,.166,.026)
  A(vista,0x30705c,x,y+h*.58,.131,.108,h*.504,.033)
 }
 const bunting=x=>.612+.102*x*x
 line(vista,walnut,Array.from({length:13},(_,i)=>{let x=(i-6)*.236;return[x,bunting(x),.204]}),.019)
 ;[3,1,0,2,1].forEach((col,i)=>{
  const x=.499*(i-2)
  const flag=G(vista,x,bunting(x),.213)
  flag.rotation.z=.19*x
  solid(flag,palette[col],[[-.213,0],[.213,0],[.046,-.443]],0,0,0,.033,.006)
  B(flag,linen,0,-.038,.043,.371,.029,.011)
 })
 for(let side of [-1,1]){
  B(vista,pearl,side*1.443,-.49,.127,.115,1.789,.493)
  D(vista,brass,side*1.414,bunting(1.414),.264,.058,.049)
 }
 line(vista,pearl,Array.from({length:35},(_,j)=>[Math.cos(pi*j/34)*1.443,.388+Math.sin(pi*j/34)*1.23,.185]),.069)
 B(vista,honey,0,-1.387,.182,3.14,.309,.568,.058)
 B(vista,walnut,0,-1.224,.194,3.035,.076,.532,.021)
 for(let s of [-1,1])B(vista,brass,s*1.243,-1.381,.476,.054,.232,.034)

 ;[2,0,3,2,0,3,2,1,0,2].forEach((col,i)=>{
  const x=(i%5-2)*.537+(i<5?-.093:i===5?.116:.093),z=i<5?.259:.395
  const y=(i<5?-.393:i===5?-.763:-.878)+.053*Math.sin(i*4.6)
  line(vista,0x386141,[[x,-1.233,z-.061],[x+.051*Math.sin(i),y-.177,z],[x,y,z]],.021)
  for(let s of [-1,1]){
   const leaf=A(vista,0x205c48,x+.095*s,-1.094+.036*Math.sin(i+s),z,.046,.128,.031)
   leaf.rotation.z=-s*.735
  }
  const blossom=G(vista,x,y,z+.039)
  blossom.rotation.z=i*.814
  bloom(blossom,0,0,-.014,.239,pearl,6)
  bloom(blossom,0,0,.033,.211,palette[col],6)
  A(blossom,iv,0,0,.064,.057,.057,.023)
 })
 hitbox(vista,0,.053,.507,2.891,2.794)
 B(garden,pearl,0,2.023,.064,3.326,.103,1.487,.044)
 part(garden,'gardenShelf',-1.361,2.075,.507)

 // Cast-iron hand press with a separate inkwell to the right of the platen.
 const pres=counter('press','消印機|Postmark press',-3.643,2.986,pi/2,2.534,azur,'birdLock',1.942,5.597,.555)
 const machine=G(pres,-.296,1.979,-.058)
 B(machine,shadeRed,0,.093,.119,1.761,.186,1.219,.077)
 B(machine,brass,0,.161,.119,1.711,.072,1.163,.032)
 B(machine,cherry,0,.237,.119,1.616,.121,1.121,.059)
 const bed=part(machine,'paperBed',0,.324,.244)
 B(bed,ink,0,0,0,1.251,.064,.814,.032)
 B(bed,steel,0,.047,0,1.128,.035,.738,.017)
 for(let s of [-1,1])B(bed,brass,s*.548,.095,0,.051,.047,.7,.022)
 const out=part(bed,'printShelf',0,.067,0)
 const card=show(G(out),()=>f.paperIn&&!f.printed)
 card.rotation.x=-pi/2;card.scale.setScalar(.78)
 items.stamped.build(card);fitToBase(card)
 hitbox(show(G(bed),()=>!f.paperIn),0,.111,0,1.226,.23,.843)
 for(let s of [-1,1]){
  const x=s*.631
  lathe(machine,cherry,x,.297,-.297,[[0,0],[.216,0],[.205,.096],[.146,.185],[.118,.627],[.135,1.02],[.163,1.078],[0,1.08]])
  for(let y of [.441,1.279])band(machine,brass,x,y,-.297,.161,.023)
  B(machine,shadeRed,x,1.414,-.081,.337,.296,.793,.117)
 }
 B(machine,cherry,0,1.435,.145,1.646,.335,.455,.134)
 B(machine,brass,0,1.349,.371,1.394,.036,.029)
 B(machine,shadeRed,0,1.516,.137,.616,.499,.56,.139)
 D(machine,brass,0,1.515,.43,.209,.044)
 D(machine,shadeRed,0,1.515,.469,.174,.04)
 letter(machine,0,1.515,.507,.318)
 const head=G(machine,0,0,.194)
 C(head,steel,0,1.127,0,.138,.805)
 C(head,brass,0,.799,0,.257,.156)
 C(head,ink,0,.709,0,.24,.058)
 react(()=>head.position.y=temp.stamping||temp.printing?-.262:0)
 const lever=part(machine,'stampLever',0,1.738,.133)
 C(lever,brass,0,.037,0,.149,.182)
 C(lever,walnut,0,.445,0,.096,.744)
 B(lever,cherry,0,.818,0,.93,.203,.198,.091)
 for(let j of [-1,1])C(lever,brass,j*.333,.818,0,.104,.052).rotation.z=pi/2
 hitbox(lever,0,.566,0,.899,.729,.377)
 react(()=>lever.rotation.x=temp.stamping||temp.printing?1.226:f.printed?.899:.098)
 const well=part(pres,'inkWell',.945,1.978,.293)
 C(well,walnut,0,.053,0,.314,.107)
 lathe(well,brass,0,.11,0,[[0,0],[.255,0],[.252,.193],[.209,.234],[.212,.327],[.25,.359],[.25,.413],[.179,.413],[.179,.201],[0,.201]])
 C(well,azur,0,.226,0,.26,.169)
 C(well,pearl,0,.32,0,.174,.011)
 show(C(well,0x1c183c,0,.483,0,.177,.026),()=>f.inked)
 band(well,brass,0,.514,0,.223,.033)
 hitbox(well,0,.312,0,.556,.631,.571)

 // The hinged gift box sits on the larger parcel. A separate carton rests beside it.
 const pile=spot(0,'parcel','小包の山|Parcel stack',1.11,1.624,.512,1.254,4.42,.682)
 rug(0,1.11,1.624,2.184,1.549,azur)
 function carton(x,y,z,w,h,d,c,col,rot){
  const a=G(pile,x,y,z)
  a.rotation.y=rot
  B(a,c,0,h/2,0,w,h,d,.057)
  B(a,honey,0,h-.092,0,w+.021,.171,d+.023,.033)
  B(a,col,0,h/2,0,.147,h+.024,d+.032)
  B(a,col,0,h/2,0,w+.032,h+.027,.144)
  const tag=G(a,-.239*w,h*.487,d*.5+.003)
  tag.rotation.z=.086
  B(tag,iv,0,0,0,.299,.188,.041)
  D(tag,cherry,.065,.025,.023,.049,.013)
  return a
 }
 const small=carton(1.058,.069,.049,1.023,.705,1.049,parchment,azur,.102)
 part(small,'smallShelf',0,.724,0)
 const big=carton(-.549,.071,-.041,1.801,.527,1.371,parchment,pine,-.074)
 const parcel=G(big,0,.546,0)
 parcel.rotation.y=.129
 const w=1.552,d=1.139
 trayBox(parcel,w,.602,d,parchment)
 for(let s of [-1,1]){
  B(parcel,sand,0,.311,s*.541,1.556,.583,.071)
  B(parcel,sand,s*.749,.313,0,.073,.565,1.093)
 }
 const lid=part(parcel,'packLid',0,.636,-d/2)
 B(lid,0xf0b974,0,.068,.566,1.653,.195,1.241,.049)
 B(lid,parchment,0,-.031,.566,1.511,.026,1.089)
 B(lid,walnut,0,-.029,1.139,.253,.118,.075,.034)
 D(lid,brass,0,-.009,1.183,.035,.029)
 for(let i of [-1,1])C(lid,brass,i*.469,.007,0,.062,.367).rotation.z=pi/2
 togglePart(lid,'rotation','x',0,-1.542,'twineCut')
 part(parcel,'packShelf',0,.134,.042)
 const tie=part(parcel,'twine',0,.832,0)
 show(tie,()=>!f.twineCut)
 for(let s of [-1,1]){
  B(tie,cherry,0,-.417,s*.609,.141,.82,.039,.019)
  B(tie,cherry,s*.817,-.417,0,.039,.82,.147,.019)
  line(tie,cherry,[[0,.039,0],[.19*s,.207,.034],[.35*s,.118,-.013],[.226*s,.05,-.05],[0,.042,0]],.044)
  line(tie,cherry,[[0,.067,0],[-.143*s,.033,.164*s],[-.285*s,.049,.254*s]],.038)
 }
 B(tie,cherry,0,-.013,0,.141,.031,1.239)
 B(tie,cherry,0,-.016,0,1.635,.043,.147)
 A(tie,shadeRed,0,.081,0,.106,.084,.093)
 hitbox(tie,0,0,0,1.544,.128,1.153)
 door(0,'pass',2.804,false,cherry)
}
