'use strict'
// Applewood joinery, enamel inlays and the hand-painted shopfront.
function orchardShop(){
 const fern=0x275443,spruce=0x174739,creamery=0xffeac0,apple=0xbe3445,
  jam=0x9d3046,berrywood=0x75323b,bark=0x813c26,honey=0xca8344,dew=0x91b75e
 const sunburst=(p,x,y,z,r)=>{
  polygon(p,brass,x,y,z,r,10,.723)
  D(p,0xf29719,x,y,z+.033,r*.652,.043)
  D(p,lemon,x,y,z+.061,r*.49,.024)
 }
 function base(id,name,x,z,angle,w,col,edging,y,span,keys){
  const q=spot(0,id,name,x,z,angle,y,span,.485)
  S[id].offset=.46
  shade(q,0,.029,.061,w*1.39,2.407)
  for(const s of [-1,1]){
   for(const t of [-1,1])foot(q,s*(w*.5-.197),t*.494,edging)
   B(q,col,s*(w*.5-.065),1.12,0,.13,1.51,1.29)
   const bevel=G(q,s*w*.5,1.125,0);bevel.rotation.y=s*pi/2
   rim(bevel,0,0,0,1.14,1.21,.042,.039,edging)
   for(const v of [-1,1])B(bevel,edging,v*.178,0,.008,.018,1.145,.019)
  }
  B(q,col,0,1.108,-.584,w-.22,1.575,.123)
  for(const [j,yy] of [.334,1.117,1.85].entries()){
   B(q,edging,0,yy,0,w+.068,.138,1.38,.031)
   B(q,j===2?edging:brass,0,yy-.062,0,w+.076,.031,1.387,.014)
  }
  B(q,oak,0,1.953,0,w+.129,.119,1.398,.053)
  // The full enamel fascia and all of its fillets form the pad's touch target.
  const panel=part(q,id+'Board',0,1.483,.657)
  B(panel,col,0,0,-.519,w-.227,.612,1.039)
  rim(panel,0,0,.003,w-.396,.465,.021,.024,creamery)
  for(const s of [-1,1]){
   const spray=G(panel,s*.498,0,.009)
   spray.rotation.z=s*pi/2
   for(const k of [-1,1])A(spray,brass,k*.052,0,.013,.041,.126,.018).rotation.z=k*.543
   A(spray,creamery,0,-.101,.017,.041)
   B(panel,brass,s*(w*.25+.218),0,.019,w*.5-.85,.028,.032)
  }
  const pair=keys.length===2,stepWidth=(w-.282)/keys.length
  if(pair)B(q,edging,0,.714,0,.071,.704,1.313)
  keys.forEach(([drawerId,lockId],j)=>{
   const xx=(j-(keys.length-1)*.5)*stepWidth,dw=stepWidth-.071
   const box=part(q,drawerId,xx,.409,0)
   trayBox(box,dw,.518,1.081,0x99524e)
   B(box,col,0,.321,.601,dw+.033,.637,.151,.049)
   rim(box,0,.32,.683,dw-.079,.537,.034,.026,edging)
   for(const s of [-1,1]){
    D(box,brass,s*.207,.275,.708,.067,.086)
    if(!pair)B(box,edging,s*(dw*.25+.066),.324,.689,dw*.5-.486,.046,.022)
   }
   line(box,brass,[[-.209,.274,.729],[-.177,.226,.887],[.177,.226,.887],[.209,.274,.729]],.046)
   if(pair){
    D(box,edging,0,.455,.683,.127,.033)
    if(j)sunburst(box,0,.453,.701,.127)
    else bloom(box,0,.451,.72,.113,white,6)
   }
   hitbox(box,0,.321,.694,dw,.618,.059)
   togglePart(box,'position','z',0,1.24,lockId)
  })
  return q
 }

 // Jam stall. Tenons sit behind the labels so the flowers stay countable.
 {
  const a=base('stall','ジャムの屋台|Jam stall',-3.632,3.268,pi/2,2.188,jam,berrywood,2.411,5.993,[['stallTray','tintLock']])
  for(const s of [-1,1]){
   C(a,wal,s*.995,3.206,-.253,.072,2.431)
   for(const y of [2.167,2.813,4.006])C(a,brass,s*.995,y,-.253,.108,.127)
   B(a,wal,s*.983,2.662,-.085,.104,.479,.106).rotation.x=-.65
  }
  B(a,creamery,0,3.603,-.526,2.038,1.655,.103)
  B(a,oak,0,2.791,-.019,2.261,.112,1.132,.032)
  B(a,brass,0,2.727,-.019,2.168,.032,1.134)
  part(a,'spoonRest',0,2.015,.163)
  const jellies=clue('stall',part(a,'jars',0,3.221,.093),2.157,.095)
  hitbox(jellies,0,0,.19,1.998,.798,.041)
  for(const [j,number] of [3,1,4,2].entries()){
   const jar=G(jellies,(j-1.5)*.49,-.375,0),color=palette[[2,0,3,1][j]]
   lathe(jar,color,0,0,0,[[0,0],[.161,0],[.203,.035],[.21,.096],[.21,.511],[.187,.563],[.151,.587],[.151,.647],[0,.647]])
   band(jar,brass,0,.067,0,.205,.012)
   C(jar,creamery,0,.63,0,.152,.154,.233)
   C(jar,color,0,.719,0,.157,.047)
   band(jar,g,0,.618,0,.172,.014)
   for(let k=0;k<10;k++){
    const fold=G(jar);fold.rotation.y=k*pi*.2
    A(fold,creamery,0,.561,.202,.068,.052,.027)
   }
   const spots=number===1?[[0,0]]:number===2?[[0,-1],[0,1]]:number===3?[[0,1],[-1,-1],[1,-1]]:[[-1,-1],[1,-1],[-1,1],[1,1]]
   for(const [x,y] of spots){
    const sign=G(jar,0,.303+.105*y,0);sign.rotation.y=x*.459
    bloom(sign,0,0,.211,.083,white,6)
   }
  }
  const awning=clue('stall',part(a,'awning',0,4.248,.582),2.604,.064)
  hitbox(awning,0,.044,-.006,2.373,.869,.041)
  B(awning,bark,0,.093,-.613,2.299,.08,1.284).rotation.x=.256
  for(let j=0;j<9;j++){
   const stripe=G(awning,(j-4)*.266,0,0)
   const rank=j%2?0:[2,4,1,3,2][j/2],cloth=rank?apple:creamery
   B(stripe,cloth,0,.164,-.61,.268,.104,1.398,.021).rotation.x=.256
   const h=.056+.126*rank
   B(stripe,cloth,0,-h/2,.063,.266,h+.053,.061)
   A(stripe,cloth,0,-h,.064,.133,.129,.032)
   if(rank)B(stripe,iv,0,-h-.015,.095,.205,.019,.01)
  }
 }

 // An orchard in miniature. The central key recess sits underneath the bird.
 {
  const a=base('hutch','果樹園の飾り棚|Orchard cabinet',-3.629,-1.008,pi/2,3.057,fern,spruce,2.602,6.449,[['westTray','westLock'],['eastTray','eastLock']])
  const q=part(a,'grove',0,3.491,0)
  B(q,wal,0,-.031,-.522,2.847,2.813,.147)
  B(q,0xa3d7d0,0,.272,-.414,2.655,1.977,.08)
  for(const s of [-1,1]){
   B(q,bark,1.372*s,-.05,-.054,.143,2.811,1.086)
   B(q,honey,1.33*s,-.05,.47,.142,2.801,.114)
   for(const yy of [-1.321,-.518,1.187])B(q,wal,s*1.34,yy,.387,.199,.106,.373)
  }
  // Laminated wooden arch with a little crest at the crown.
  B(q,wal,0,1.341,-.046,2.968,.186,1.182,.063)
  B(q,oak,0,1.427,-.046,3.082,.087,1.227,.04)
  const arch=[[ -1.372,0],[-1.372,.203],[-.982,.213],[-.792,.338],[-.564,.418],[0,.5],[.564,.418],[.792,.338],[.982,.213],[1.372,.203],[1.372,0]]
  solid(q,bark,arch,0,1.444,-.227,.75,.017)
  line(q,brass,[[-1.267,1.59,.551],[-.949,1.597,.551],[-.556,1.796,.551],[0,1.858,.551],[.556,1.796,.551],[.949,1.597,.551],[1.267,1.59,.551]],.024)
  for(const s of [-1,1])A(q,dew,s*.218,1.635,.558,.143,.049,.033).rotation.z=s*.36
  bloom(q,0,1.65,.568,.126,creamery,6)
  for(const [x,y,size] of [[-.084,.921,.197],[.341,.673,.125]]){
   const cloud=G(q,x,y,-.321)
   for(const j of [-1,0,1])A(cloud,white,j*.927*size,0,0,size,.617*size,.048)
   A(cloud,white,0,.473*size,0,size*.91,.847*size,.045)
  }
  B(q,oak,0,-.522,-.008,2.695,.114,1.134,.038)
  for(const s of [-1,1]){
   A(q,0x79aa59,s*.643,-.388,-.052,.707,.206,.448)
   A(q,0xbad469,s*.503,-.433,.222,.565,.12,.257)
   const tree=G(q,s*.832,-.263,-.098)
   C(tree,bark,0,.285,0,.061,.65,.098)
   line(tree,bark,[[0,.173,0],[-s*.064,.426,.073],[-s*.278,.643,.16]],.045)
   for(const [x,y,z,r] of [[0,.842,-.025,.454],[-.243,.668,.044,.305],[.236,.69,.027,.295],[-.02,1.129,-.02,.296]]){
    A(tree,y>.85?0x90b843:0x569543,s*x,y,z,r,r,r*.78)
   }
   for(const [x,y,z] of [[-.247,.664,.288],[-.062,.865,.323],[.252,.705,.253],[.057,1.129,.214]]){
    const fruit=G(tree,s*x,y,z)
    for(const k of [-1,1])A(fruit,apple,k*.031,0,0,.071,.094,.089)
    A(fruit,fern,.058,.113,0,.075,.028,.027).rotation.z=.52
    A(fruit,0xffb397,-.041,.044,.064,.019,.029,.013)
   }
   for(let i=0;i<3;i++)bloom(q,s*(.419+i*.243),-.344-.055*(i%2),.412,.081,white)
  }
  C(q,wal,0,-.001,.183,.041,.576)
  C(q,wal,0,.286,.183,.24,.116,.14)
  band(q,oak,0,.346,.183,.215,.027)
  part(q,'birdSeat',0,.373,.183)
  // Pocket door slides up in front of the meadow but behind the sill trim.
  B(q,honey,0,-1.406,0,2.675,.115,1.253)
  B(q,spruce,0,-1.127,.159,1.072,.442,.134,.052)
  B(q,fern,0,-1.307,.298,1.091,.083,.373,.026)
  part(q,'groveShelf',0,-1.264,.31)
  for(const s of [-1,1])B(q,bark,s*.957,-.957,.001,.709,.79,1.209)
  const doorPanel=part(q,'groveDoor',0,-.966,.615)
  B(doorPanel,fern,0,0,0,1.224,.811,.083,.033)
  rim(doorPanel,0,0,.042,1.123,.68,.031,.032,brass)
  for(const s of [-1,1]){
   D(doorPanel,g,s*.144,-.147,.072,.06)
   A(doorPanel,sage,s*.245,.073,.059,.158,.061,.028).rotation.z=s*.395
  }
  bloom(doorPanel,0,.089,.077,.124,creamery,6)
  C(doorPanel,brass,0,-.148,.14,.039,.423).rotation.z=pi/2
  togglePart(doorPanel,'position','y',-.966,-.182,'groveOn')
  const slot=part(q,'groveSlot',-.985,-.968,.635)
  D(slot,wal,0,0,-.02,.256,.043)
  ring(slot,brass,0,0,.005,.221,.025)
  const lever=part(q,'groveLever',.985,-.968,.626)
  B(lever,spruce,0,0,0,.242,.628,.071,.026)
  rim(lever,0,0,.043,.199,.567,.03,.023,brass)
  const handle=G(lever,0,0,.049)
  C(handle,brass,0,0,.168,.043,.331).rotation.x=pi/2
  A(handle,apple,0,0,.344,.104)
  react(()=>handle.rotation.x=f.groveOn?.69:-.69)
  hitbox(lever,0,0,.161,.464,.708,.334)
 }


 {
  const a=base('dresser','窓辺の机|Window desk',-.536,-3.642,0,3.037,0x8e6743,wal,2.532,6.097,[['dresserTray','countLock']])
  S.dresser.along=.543
  // A deep-set picture window looking across the sloping orchard.
  const windowFrame=G(a,0,3.987,-.601)
  B(windowFrame,fern,0,0,0,2.822,2.735,.16,.071)
  B(windowFrame,0xa0d4e1,0,0,.081,2.608,2.563,.054)
  for(const [x,y,rx,ry,color] of [[-.124,-.615,1.22,.974,0x659c70],[-.636,-.711,.653,1.213,0x5f9163],[.622,-.704,.661,1.45,0x639e7c]]){
   const peak=G(windowFrame,x,y,.113)
   solid(peak,color,[[-rx,0],[-.229*rx,.913*ry],[0,ry],[.226*rx,.917*ry],[rx,0]],0,0,0,.018)
   solid(peak,white,[[-rx*.41,.699*ry],[-.229*rx,.913*ry],[0,ry],[.226*rx,.917*ry],[rx*.414,.697*ry],[rx*.151,.735*ry],[.023,.62*ry],[-.213*rx,.743*ry]],0,0,.031,.017)
  }
  for(const [x,y,r] of [[-.734,.88,.179],[.531,.993,.112]]){
   for(const k of [-1,1])A(windowFrame,white,x+.876*k*r,y,.153,r,.51*r,.041)
   A(windowFrame,white,x,y+.217*r,.145,r*1.022,r*.719,.048)
  }
  B(windowFrame,0x9cba60,0,-.914,.141,2.605,.687,.054)
  for(let i=-4;i<=4;i++){
   const tree=G(windowFrame,i*.279,-.922+.087*Math.cos(i*1.253),.193)
   C(tree,wal,0,.16,0,.027,.345)
   A(tree,i%2?leaf:fern,0,.431,0,.157,.251,.064)
  }
  rim(windowFrame,0,0,.222,2.692,2.632,.133,.151,creamery)
  for(const s of [-1,1])B(windowFrame,creamery,s*.461,0,.256,.052,2.537,.083)
  B(windowFrame,creamery,0,.497,.256,2.554,.063,.083)
  B(windowFrame,oak,0,-1.362,.18,2.977,.143,.473,.043)
  B(windowFrame,sand,0,1.357,.146,2.945,.134,.432,.041)
  for(const s of [-1,1]){
   const curtain=G(windowFrame,s*1.206,1.31,.351)
   for(let j=0;j<4;j++){
    const drop=G(curtain,-j*.139*s,0,j%2*.056)
    const redCotton=j%2?0xab3d4b:0xd4555e
    const fold=G(drop);fold.rotation.z=j*s*.077
    B(fold,redCotton,0,-.787,0,.182,1.646,.117,.052)
    A(fold,redCotton,0,-.107,0,.087,.138,.08)
    C(curtain,redCotton,-s*j*.062,-2.036,j%2*.054,.055,.848,.123).rotation.z=-s*(j-1)*.061
   }
   B(curtain,brass,-s*.083,-1.594,.046,.446,.12,.206,.044)
   bloom(curtain,-s*.076,-1.59,.169,.093,linen)
  }
  // The paper projects slightly beyond the edge moulding. Turn to the
  // paper's normal for a square-on view of the five painted silhouettes.
  const note=clue('dresser',part(a,'note',1.591,1.111,.011),1.403,0)
  note.rotation.y=pi/2
  B(note,0xfff2cb,0,0,0,1.172,.632,.026,.013)
  rim(note,0,0,.018,1.094,.559,.012,.014,honey)
  sunburst(note,0,.121,.021,.121)
  B(note,brass,0,.317,.014,.256,.078,.056)
  D(note,bark,0,.318,.049,.022,.028)
  for(const s of [-1,1])B(note,oak,.296*s,.116,.021,.252,.012,.01)
  for(const [j,k] of [3,1,0,2,1].entries())orchardSymbol(note,k,(j-2)*.209,-.109,.035,.086,fern)
  hitbox(note,0,0,.03,1.233,.833,.065)
  const tin=G(a,0,2.017,.104)
  trayBox(tin,1.367,.517,.922,0x8c3d4d)
  for(const j of [-1,1]){
   B(tin,fern,j*.695,.266,0,.064,.523,1.002)
   B(tin,fern,0,.266,j*.486,1.389,.523,.068)
  }
  rim(tin,0,.263,.517,1.266,.431,.028,.022,brass)
  D(tin,brass,0,.267,.546,.141)
  D(tin,wal,0,.267,.587,.127,.021)
  bloom(tin,0,.267,.61,.108,creamery,6)
  for(const s of [-1,1]){
   A(tin,sage,s*.345,.272,.544,.141,.071,.017).rotation.z=s*.37
   A(tin,brass,s*.506,.268,.544,.028)
  }
  const lid=part(tin,'teaLid',0,.542,-.489)
  B(lid,brass,0,.028,.476,1.484,.058,1.023)
  B(lid,fern,0,.098,.476,1.48,.119,1.034,.044)
  B(lid,leaf,0,.164,.476,1.314,.058,.857,.03)
  C(lid,g,0,.217,.472,.077,.081)
  A(lid,wal,0,.288,.472,.132,.098,.102)
  hitbox(lid,0,.162,.505,1.51,.11,1.04)
  togglePart(lid,'rotation','x',0,-1.453)
  part(tin,'teaRest',0,.134,.021)
 }

 {
  const x=.249,z=3.276
  rug(0,x,z,1.731,1.278,fern)
  const a=spot(0,'seat','花のベンチ|Blossom bench',x,z,.498,.799,3.911,.635)
  shade(a,0,.052,0,3.471,1.941)
  for(let side of [-1,1])for(let rear of [-1,1])foot(a,side*1.133,rear*.423,wal)
  const box=G(a,-.438,.289,0)
  trayBox(box,1.746,.711,1.053,0x965644)
  B(box,wal,0,.368,.529,1.772,.743,.062)
  const rail=clue('seat',part(box,'carving',0,.367,.588),1.94,.036)
  B(rail,fern,0,0,0,1.711,.661,.077)
  rim(rail,0,0,.043,1.635,.603,.021,.011,brass)
  bloom(rail,0,.17,.064,.106,white,6)
  for(const j of [-1,1]){
   line(rail,brass,[[j*.151,.139,.06],[j*.418,.173,.06],[j*.713,.154,.06]],.01)
   for(let k=0;k<3;k++)A(rail,sage,j*(.261+.162*k),.188,.063,.07,.029,.018).rotation.z=(k%2?-.51:.51)*j
  }
  for(const [j,k] of [0,2,3,1,0].entries()){
   const panel=G(rail,(j-2)*.303,-.105,0)
   D(panel,brass,0,0,.049,.143,.031)
   D(panel,creamery,0,0,.065,.127,.026)
   orchardSymbol(panel,k,0,0,.081,.104,fern)
  }
  hitbox(rail,0,0,.053,1.75,.685,.077)
  const lid=part(box,'seatLid',0,.752,-.503)
  B(lid,wal,0,.047,.506,1.819,.097,1.137,.038)
  B(lid,jam,0,.221,.519,1.847,.342,1.173,.167)
  B(lid,apple,0,.19,.519,1.872,.036,1.198,.017)
  for(let j=-1;j<=1;j++)for(let k of [-1,1]){
   C(lid,berrywood,j*.465,.388,.518+k*.216,.051,.039)
   A(lid,brass,j*.465,.408,.518+k*.216,.034,.014,.034)
  }
  togglePart(lid,'rotation','x',0,-1.489)
  part(box,'seatRest',0,.134,-.038)
  B(a,bark,.946,.653,0,.94,.747,1.115,.047)
  B(a,oak,.946,1.073,0,.932,.112,1.162,.051)
  B(a,brass,.946,1.141,0,.888,.023,1.102)
  B(a,fern,.946,1.166,0,.833,.029,1.042)
  rim(a,.946,.643,.561,.782,.522,.031,.038,brass)
  bloom(a,.946,.641,.609,.153,iv,6)
  part(a,'bookRest',.946,1.181,0)
 }
 door(0,'pass',2.939,false,fern)
}
