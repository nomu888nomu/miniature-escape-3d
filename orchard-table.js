'use strict'
function gardenStand(i,id,name,x,z,a,woodColor,trim,y,span,tilt){
 const table=spot(i,id,name,x,z,a,y,span,tilt)
 S[id].offset=.14
 shade(table,0,.033,0,2.957,1.72)
 for(let j of [-1,1])for(let k of [-1,1]){
  const leg=G(table,j*.915,0,k*.464)
  C(leg,trim,0,.37,0,.092,.725,.122)
  for(const yy of [.102,.276])band(leg,brass,0,yy,0,.113,.019)
 }
 B(table,woodColor,0,.332,0,2.11,.107,1.159)
 for(const j of [-1,1])B(table,trim,.967*j,.711,0,.166,.707,1.135)
 B(table,trim,0,.711,-.514,1.84,.71,.112)
 const panel=part(table,id+'Board',0,.991,.571)
 B(panel,trim,0,0,-.066,1.86,.32,.132)
 for(let j of [-1,1])B(panel,brass,j*.542,0,0,.453,.018,.029)
 const tray=part(table,id+'Tray',0,.386,0)
 trayBox(tray,1.727,.372,1.053,0x9b3943)
 B(tray,woodColor,0,.204,.53,1.773,.429,.099)
 rim(tray,0,.195,.593,1.612,.304,.019,.026,brass)
 for(let s of [-1,1])D(tray,brass,s*.189,.197,.638,.059,.127)
 C(tray,brass,0,.197,.699,.043,.441).rotation.z=pi/2
 hitbox(tray,0,.202,.634,1.782,.428,.121)
 togglePart(tray,'position','z',0,1.026,id==='press'?'fruitLock':'served')
 B(table,brass,0,1.132,0,2.149,.049,1.246)
 B(table,woodColor,0,1.213,0,2.273,.134,1.331,.048)
 return table
}
function orchardPress(){
 const enamel=0x38664e,cherry=0xa23933
 const a=gardenStand(1,'press','りんごの搾り機|Cider press',3.13,2.015,.49,0xb56d3b,enamel,1.933,4.836,.463)
 const machine=part(a,'mill',0,2.402,0)
 closeView('press','mill',machine,2.829,.374)
 // Drip tray and a tall open press with a removable mesh basket.
 const bed=part(machine,'cupBase',0,-1.117,.326)
 C(bed,ink,0,.025,0,.326,.047)
 band(bed,g,0,.045,0,.303,.024)
 for(let i=-2;i<=2;i++)B(bed,steel,0,.057,.077*i,.404,.02,.029)
 hitbox(bed,0,.183,0,.613,.35,.56)
 const mug=show(G(bed,0,.323,0),()=>f.cupIn&&!f.pressed)
 mug.scale.setScalar(.68);items.cup.build(mug)
 for(let j of [-1,1]){
  const post=G(machine,j*.612,-.145,-.172)
  C(post,enamel,0,-.082,0,.093,1.765)
  for(let y of [-.884,-.222,.687]){
   C(post,cherry,0,y,0,.151,.154)
   for(let k of [-1,1])band(post,brass,0,y+.065*k,0,.151,.017)
  }
  A(post,brass,0,.814,0,.095)
 }
 B(machine,enamel,0,-.308,-.131,1.482,.118,.488)
 B(machine,cherry,0,.548,-.169,1.42,.139,.343,.053)
 B(machine,g,0,.548,.008,1.22,.026,.018)
 const vat=part(machine,'hopper',0,-.155,-.121)
 C(vat,wal,0,-.074,0,.451,.11)
 for(let i=0;i<18;i++){
  const stave=G(vat);stave.rotation.y=i*pi/9
  B(stave,i%2?0xbe7138:0xd78f4b,0,.016,.427,.146,.244,.047,.008)
 }
 for(let y of [-.066,.092])band(vat,brass,0,y,0,.459,.02)
 D(vat,brass,0,-.051,.46,.082,.142)
 C(vat,brass,0,-.135,.49,.055,.18)
 const filter=show(G(vat,0,.088,0),()=>f.screenIn)
 filter.rotation.x=-pi/2;filter.scale.setScalar(.895);items.strainer.build(filter)
 const apple=show(G(vat,0,.321,0),()=>f.fruitIn&&!f.pressed)
 items.fruit.build(apple)
 react(()=>{
  const o=temp.squeeze||0
  apple.position.y=.321-.145*o
  apple.scale.set(.5,.5-.386*o,.5)
 })
 hitbox(vat,0,.142,0,.944,.417,.935)
 const head=G(machine,0,.399,-.12)
 C(head,enamel,0,0,0,.356,.089)
 C(head,brass,0,-.054,0,.326,.039)
 const shaft=C(head,steel,0,.201,0,.078,.319)
 react(()=>{const extension=.33*(temp.squeeze||0);shaft.position.y=.201+extension/2;shaft.scale.y=1+extension/.319})
 for(let j=0;j<5;j++)band(head,wal,0,.088+.057*j,0,.077,.013)
 const screw=part(machine,'screw',0,.67,-.12)
 C(screw,enamel,0,-.071,0,.134,.19)
 C(screw,ink,0,.032,0,.062,.027)
 band(screw,brass,0,.036,0,.117,.018)
 const bar=show(G(screw,0,.206,0),()=>f.handleIn)
 bar.scale.setScalar(.593);items.handle.build(bar)
 hitbox(screw,0,.206,0,.711,.539,.44)
 react(()=>{bar.rotation.y=-(temp.squeeze||0)*pi;head.position.y=.399-.33*(temp.squeeze||0)})
 const drip=show(G(machine,0,-.496,.363),()=>temp.squeeze>.4)
 C(drip,0xe79119,0,-.072,0,.032,.41)
 const liquid=C(mug,0xf69e24,0,0,0,.258,.52,.217)
 react(()=>{const amount=Math.max(0,((temp.squeeze||0)-.38)/.62)
  liquid.visible=!!amount;liquid.scale.y=amount;liquid.position.y=-.29+.26*amount})
 for(let j=-1;j<=1;j++)A(drip,butter,j*.057,-.129,.02,.029,.052,.029)
 part(bed,'cupRest',0,.069,0)
}


function picnicTable(){
 const a=gardenStand(0,'table','おやつのテーブル|Picnic table',3.139,1.053,.395,0xc17940,0x87373a,1.19,3.973,.672)
 const top=part(a,'picnicTop',0,1.587,.038)
 closeView('table','picnicTop',top,2.611,.679)
 B(top,0xf5dda7,0,-.304,0,2.162,.031,1.217,.043)
 for(let j of [-1,1])B(top,0xb85042,j*.989,-.288,0,.046,.014,1.117)
 const pot=part(top,'gardenPot',-.646,-.282,-.077)
 C(pot,0xb55431,0,.234,0,.351,.458,.26)
 C(pot,0xd97247,0,.431,0,.383,.112)
 C(pot,0x50342c,0,.489,0,.33,.023)
 for(let y of [.134,.37])band(pot,cream,0,y,0,y<.2?.289:.344,.016)
 bloom(pot,0,.241,.306,.106,cream,9)
 hitbox(pot,0,.269,0,.717,.58,.66)
 const pit=show(G(pot),()=>f.tilled&&!f.bloomed)
 C(pit,0x312621,0,.504,0,.143,.014)
 for(let i=0;i<7;i++)A(pit,0x67381f,.173*Math.sin(i*.899),.503,.173*Math.cos(i*.899),.072,.055,.067)
 const seeds=show(G(pot),()=>f.sown&&!f.bloomed)
 for(let j=-1;j<=1;j++)A(seeds,cream,j*.071,.526,.055*Math.cos(3*j),.021,.018,.043).rotation.y=.31*j
 const plant=show(G(pot),()=>f.bloomed)
 for(let j of [-1,0,1]){
  const x=j*.227,y=1.204-Math.abs(j)*.23,z=j?.124:-.053
  line(plant,0x488148,[[0,.474,0],[x*.579,.769,0],[x,y,z]],.023)
  A(plant,0x4d9844,j*.21,.726,0,.144,.059,.069).rotation.z=j*.616
  const head=bloom(plant,x,y,z,j?.179:.215,butter,11)
  head.rotation.x=-.565;D(head,wal,0,0,.046,.087,.024)
 }
 const dig=show(G(pot),()=>!!temp.dig)
 items.trowel.build(dig);dig.scale.setScalar(.768)
 react(()=>{dig.position.y=temp.dig===2?.781:.944;dig.rotation.z=temp.dig===3?-.765:-.223})
 const bag=show(G(pot,.208,.949,.08),()=>!!temp.seed)
 bag.scale.setScalar(.599);items.seedBag.build(bag)
 react(()=>bag.rotation.z=temp.seed===2?2.629:1.705)
 for(let j=-1;j<2;j++)show(A(pot,iv,.03*j,.584+.046*j,.052,.02,.029,.019),()=>temp.seed===2)
 const pour=show(G(pot,.414,.899,.082),()=>!!temp.rain)
 items.fullCan.build(pour);pour.scale.setScalar(.772)
 react(()=>pour.rotation.z=temp.rain===2?1.1:.154)
 show(waterArc(pot,[.097,.649,.081],[0,.517,.047]),()=>temp.rain===2)
 const mat=part(top,'setting',.302,-.275,.197)
 B(mat,0x95532b,0,0,0,1.226,.051,.723,.036)
 const linen=show(G(mat),()=>f.laid)
 B(linen,white,0,.039,0,1.186,.044,.704)
 for(let j=-5;j<=5;j++)B(linen,0xc64838,j*.111,.061,0,.025,.007,.693)
 for(let j=-3;j<=3;j++)B(linen,0xc64838,0,.061,j*.099,1.17,.006,.025)
 for(let j of [-1,1]){
  const base=G(mat,j*.293,.08,0)
  C(base,0xf8dea4,0,0,0,.245,.036)
  band(base,brass,0,.032,0,.232,.015)
  const item=show(G(base,0,j<0?.225:.217,0),()=>j<0?f.honeySet:f.drinkSet)
  item.scale.setScalar(.521);items[j<0?'sealed':'juice'].build(item)
 }
 hitbox(mat,0,.138,0,1.226,.297,.711)
 const bell=part(top,'serviceBell',.882,-.269,-.361)
 C(bell,wal,0,.051,0,.177,.076);A(bell,brass,0,.091,0,.157,.136,.157)
 const button=G(bell)
 C(button,ink,0,.241,0,.024,.097);C(button,brass,0,.29,0,.077,.044)
 react(()=>button.position.y=f.served?-.048:0)
 hitbox(bell,0,.186,0,.44,.446,.369)
}
