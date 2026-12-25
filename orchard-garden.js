'use strict'
function orchardGarden(){
 const pine=0x225849,lichen=0x729047,twig=0x663519,spruce=0x35816a,glaze=0x4c9793
 const chalk=0xffefc8,terra=0xba4c31,peach=0xf39359,honey=0xd59646,reed=0xb16831
 const leaves=[0x498a4a,0x86b444,0x377351,0x749e42]
 function leafSprig(q,x,y,z,direction,index,s=1){
  const b=G(q,x,y,z);b.rotation.z=direction;b.scale.setScalar(s)
  A(b,leaves[index%4],0,.145,0,.083,.163,.029)
  B(b,0xb1cc62,0,.094,.029,.011,.198,.008,.004)
 }
 function fruit(q,x,y,z,s,t=0,col=0xe03631){
  const a=G(q,x,y,z);a.scale.setScalar(s);a.rotation.z=t
  lathe(a,col,0,0,0,[[0,-.094],[.056,-.121],[.112,-.076],[.146,.026],[.14,.089],[.105,.13],[.06,.132],[.009,.094],[0,.094]])
  line(a,twig,[[0,.08,0],[.008,.147,0],[.034,.208,0]],.014)
  leafSprig(a,.014,.153,0,1.148,1,.467)
  A(a,col===0xe03631?0xffbc8e:0xffebae,-.061,.086,.119,.031,.014,.008).rotation.z=.47
 }
 function arch(p,x,y,z,r,h,col,d){
  const path=[[-r,0],[r,0]]
  for(let i=0;i<=32;i++)path.push([r*Math.cos(i*pi/32),h+r*Math.sin(i*pi/32)])
  solid(p,col,path,x,y,z,d,.016)
 }
 // Enamelled potting cabinets. Each control is attached to the whole fixed frieze.
 function base(q,id,width,col,lock){
  const w=width/2
  shade(q,0,.026,.117,width*1.43,2.76)
  for(const side of [-1,1]){
   for(const depth of [-1,1])foot(q,side*(w-.17),depth*.471,wal)
   B(q,col,side*(w-.083),.99,0,.166,1.456,1.29)
   B(q,brass,side*(w-.079),.965,.646,.041,1.224,.04)
   let panel=G(q,w*side,.954,0);panel.rotation.y=side*pi/2
   rim(panel,0,0,0,1.058,1.189,.043,.045,honey)
  }
  B(q,wal,0,1,-.586,width-.244,1.396,.09)
  for(const h of [.274,1.032,1.612]){
   B(q,h===1.612?oak:col,0,h,0,width+.095,.131,1.358,.043)
   B(q,brass,0,h-.066,0,width+.036,.029,1.33)
  }
  const plate=part(q,id+'Board',0,1.32,.657)
  B(plate,col,0,0,-.077,width-.32,.471,.154)
  for(const side of [-1,1]){
   B(plate,honey,side*(w/2+.058),0,.015,w-.561,.023,.024)
   const leaf=G(plate,side*(w-.316),0,.036);leaf.rotation.z=side*.72
   A(leaf,chalk,0,0,0,.058,.112,.024)
  }
  const drawer=part(q,id+'Tray',0,.355,0)
  trayBox(drawer,width-.393,.384,1.143,0x914134)
  B(drawer,col,0,.284,.644,width-.366,.56,.13,.053)
  rim(drawer,0,.284,.714,width-.514,.417,.025,.028,brass)
  D(drawer,honey,0,.284,.734,.144,.055)
  D(drawer,brass,0,.284,.818,.068,.139)
  A(drawer,id==='vine'?peach:chalk,0,.284,.891,.131,.131,.089)

  for(const side of [-1,1]){
   const s=G(drawer,side*(w-.445),.284,.738)
   for(let i=-1;i<=1;i++){
    const bud=G(s);bud.rotation.z=side*(pi*.5+i*.575)
    A(bud,honey,0,.09,0,.024,.084,.016)
   }
  }
  hitbox(drawer,0,.284,.719,width-.352,.564)
  togglePart(drawer,'position','z',0,1.289,lock)
  S[id].offset=.392
 }
 {
  const a=spot(1,'fountain','庭の水場|Garden fountain',-3.597,3.05,pi/2,1.914,4.92,.433)
  const tile=0x9dcfbc,stone=0x365d61
  shade(a,0,.019,.1,3.534,2.447)
  arch(a,0,.246,-.685,1.18,2.723,stone,.19)
  arch(a,0,.361,-.479,1.072,2.621,chalk,.043)
  arch(a,0,.386,-.426,1.012,2.6,tile,.045)
  for(let i=-2;i<=2;i++){
   const x=i*.393
   B(a,0x80bda7,x,2.185,-.365,.026,1.78,.022)
   for(let j=0;j<2;j++){
    let y=1.71+j*.654
    B(a,0x80bda7,x,y,-.364,.386,.022,.019)
    bloom(a,x,y+.226,-.359,.069,chalk,5)
   }
  }
  for(let j of [-1,1]){
   line(a,pine,[[0,3.53,-.324],[j*.255,3.501,-.324],[j*.491,3.381,-.324],[j*.584,3.287,-.324]],.018)
   leafSprig(a,j*.118,3.526,-.329,-j*.47,j+2,.728)
   leafSprig(a,j*.363,3.446,-.329,-j*1.134,j+1,.77)
   leafSprig(a,j*.471,3.393,-.329,-j*2.74,j+4,.491)
  }
  bloom(a,0,3.539,-.284,.187,chalk,6)
  B(a,stone,0,.114,0,2.441,.228,1.423,.084)
  B(a,glaze,0,.55,0,2.259,.757,1.301,.093)
  B(a,chalk,0,.822,0,2.409,.126,1.378,.058)
  for(let i=-4;i<=4;i++)B(a,stone,i*.238,.516,.652,.061,.444,.052)
  const basin=G(a,-.23,.856,.082)
  B(basin,tile,0,.011,0,1.697,.129,1.195,.05)
  for(let j of [-1,1]){
   B(basin,glaze,j*.816,.239,0,.115,.413,1.252)
   B(basin,glaze,0,.239,j*.566,1.549,.413,.118)
   B(basin,chalk,j*.815,.431,0,.15,.127,1.272,.044)
   B(basin,chalk,0,.431,j*.564,1.511,.127,.15,.042)
  }
  D(a,brass,-.23,3.029,-.31,.23,.129)
  D(a,pine,-.23,3.029,-.233,.164,.039)
  line(a,brass,[[-.23,3.029,-.23],[-.23,3.029,-.001],[-.23,2.983,.064],[-.23,2.826,.08]],.086)
  C(a,copper,-.23,2.817,.08,.113,.121)
  band(a,brass,-.23,2.78,.08,.103,.02)
  part(a,'spout',-.23,2.76,.08)
  const wheel=part(a,'tapWheel',.44,2.86,.2)
  D(a,stone,.44,2.86,-.32,.201,.135)
  D(a,brass,.44,2.86,-.069,.072,.435)
  D(wheel,steel,0,0,.023,.041,.157)
  const rimWheel=show(G(wheel),()=>f.valveIn)
  buildTapWheel(rimWheel)
  hitbox(wheel,0,0,.02,.569,.564,.122)
  react(()=>wheel.rotation.z=-Number(temp.water||0)*pi/2)
  const seat=part(a,'waterSpot',-.23,1.34,.08)
  for(let k=-2;k<=2;k++)B(seat,oak,k*.245,-.036,0,.222,.072,1.194)
  hitbox(seat,0,0,0,1.239,.096,1.103)
  B(a,oak,.903,1.33,.001,.502,.131,1.247)
  for(const j of [-1,1])B(a,stone,.943,.991,j*.407,.168,.69,.17)
  const brush=part(a,'brushRest',.901,1.396,.012);brush.rotation.y=pi/2
 }

 // Four espalier boughs carry blossom before watering, then visible fruit.
 {
  const q=spot(1,'vine','りんごの木|Apple tree',-3.64,-1.065,pi/2,2.656,6.505,.518)
  base(q,'vine',2.814,spruce,'heightLock')
  for(const j of [-1,1]){
   B(q,wal,j*1.206,3.348,-.466,.077,3.248,.086)
   A(q,honey,j*1.206,5.007,-.466,.083)
  }
  line(q,wal,[[-1.21,4.86,-.46],[-.83,5.123,-.46],[0,5.405,-.46],[.83,5.123,-.46],[1.21,4.86,-.46]],.041)
  const plot=G(q,0,1.678,0)
  B(plot,0x914630,0,.064,0,2.45,.131,1.182,.064)
  B(plot,terra,0,.342,0,2.328,.524,1.017,.085)
  for(const j of [-1,1]){
   B(plot,peach,0,.678,j*.54,2.571,.182,.16,.038)
   B(plot,peach,j*1.219,.678,0,.168,.182,.982,.038)
   B(plot,terra,j*1.104,.582,0,.128,.302,1.052)
  }
  B(plot,twig,0,.666,0,2.293,.123,.997,.05)
  B(plot,chalk,0,.499,.505,2.309,.046,.037)
  for(let k=-4;k<=4;k++){
   const sprig=G(plot,k*.233,.267,.506)
   A(sprig,peach,0,.029,0,.056,.103,.022).rotation.z=k%2?.656:-.656
  }
  for(let i=0;i<18;i++){
   A(plot,i%3?0x845233:0xad7657,Math.sin(i*1.63)*1.042,.724,.391*Math.cos(2.71*i),.082,.028,.05)
  }
  const soil=part(q,'soil',.395,2.405,.26)
  hitbox(soil,-.39,0,-.081,2.247,.078,.563)
  const tree=clue('vine',part(q,'apples',0,3.92,-.134),3.342)
  line(tree,twig,[[0,-1.5,0],[-.015,-.941,0],[.055,-.41,0],[-.051,.235,0],[0,1.126,0]],.063)
  const ripe=show(G(tree),()=>f.watered),buds=show(G(tree),()=>!f.watered)
  const apples=[[-.65,.624],[-.946,-.334,.295,.92],[-.373],[-.744,0,.75]]
  apples.forEach((positions,j)=>{
   const y=-1.134+.655*j
   B(tree,0x936538,0,y+.215,-.333,2.461,.05,.053)
   line(tree,wood,[[-1.195,y+.314,-.011],[-.91,y+.198,.008],[-.451,y+.226,.01],[0,y+.197,0],[.542,y+.202,.006],[.842,y+.173,0],[1.161,y+.278,-.008]],.041)
   for(const k of [-1,1]){
    B(tree,brass,k*1.2,y+.215,-.318,.072,.094,.059)
    for(let v=0;v<=4;v++){
     let x=k*(.22+.228*v),angle=k*(.65+.218*(v%3))
     let h=y+.207+(v===4?.061:0)
     leafSprig(tree,x,h,.057,-angle,(v+j)%4,.914)
     leafSprig(tree,x,h,.043,k*(1.746+(v%2)*.495),v+j+1,.818)
    }
   }
   for(const x of positions){
    line(tree,wal,[[x+.03,y+.209,.007],[x+.023,y+.186,.123],[x,y+.099,.22]],.019)
    fruit(ripe,x,y,.225,1.151,x*.116)
    bloom(buds,x,y+.026,.181,.115,0xffc8bc,5)
   }
  })
  for(const j of [-1,1])leafSprig(tree,0,1.069,.058,j*.595,j+2,1.027)
  hitbox(tree,0,0,-.148,2.728,2.734,.17)
 }
 // A small theatre of swallows silhouetted against a dawn sky.
 {
  const q=spot(1,'window','朝の出窓|Morning window',-.784,-3.64,0,2.604,6.441,.529)
  base(q,'window',3.214,0x355c58,'birdLock')
  B(q,wal,0,1.739,0,3.332,.143,1.417)
  for(let j of [-1,1]){
   B(q,oak,j*1.527,3.612,-.269,.18,3.616,.715,.053)
   B(q,chalk,j*1.499,3.637,.043,.209,3.584,.081,.053)
   B(q,oak,0,3.611+j*1.676,-.305,3.288,.188,.651,.033)
  }
  const birds=clue('window',part(q,'flock',0,3.623,-.538),3.147)
  B(birds,0x9ed6d6,0,0,-.051,2.944,3.367,.105)
  D(birds,0xfbe396,.826,1.067,.018,.339,.034)
  for(const [x,y,s] of [[-.788,.909,.282],[.459,.766,.177],[-.185,1.305,.147]]){
   for(let k=-1;k<=1;k++)A(birds,chalk,x+k*s*.72,y-.077*k*k,.049,s*.761,s*(k?.373:.607),.041)
  }
  for(let layer=0;layer<2;layer++){
   const h=layer?-.978:-.749
   const pts=[[-1.44,-1.619],[1.44,-1.619]]
   for(let i=8;i>=0;i--)pts.push([.36*i-1.44,h+.171*Math.sin(i*1.119+layer*3)])
   solid(birds,layer?0x79a558:0x548b83,pts,0,0,.051+.057*layer,.033,.006)
  }
  for(let k=0;k<7;k++){
   const x=(k-3)*.397,y=-1.355+.099*Math.sin(k*1.17)
   B(birds,wal,x,y,.162,.038,.662,.049)
   for(let j=-1;j<=1;j++)
    A(birds,leaves[(k+1)%4],x+j*.087,y+.229-.065*j*j,.213,.134,.159,.059)
  }
  const birdColor=0x183e55
  for(const [i,direction] of [-1,1,1,-1,1].entries()){
   const bird=G(birds,(i-2)*.538,i%2?.276:-.085,.187)
   bird.scale.x=direction
   A(bird,birdColor,0,0,0,.153,.096,.077)
   A(bird,birdColor,.104,.061,0,.081,.085,.081)
   solid(bird,0xf19831,[[.167,.086],[.252,.051],[.171,.034]],0,0,-.023,.047,.005)
   solid(bird,birdColor,[[-.091,.016],[-.225,.11],[-.205,.016],[-.247,-.044],[-.091,-.046]],0,0,-.026,.052,.006)
   solid(bird,birdColor,[[.043,.031],[-.012,.222],[-.164,.29],[-.087,.071],[-.057,.016]],0,0,.019,.054,.008)
   A(bird,0x2b5a6c,-.021,.032,.062,.057,.116,.029).rotation.z=.618
   A(bird,white,.129,.082,.069,.017)
  }
  hitbox(birds,0,0,.007,2.831,3.071,.052)
  const sill=part(q,'sillRest',-.39,1.816,.03)
  B(sill,oak,0,-.028,0,1.062,.047,.874)
  for(let j=0;j<2;j++)plant(q,.548+j*.471,1.813,-.092,j?.142:.194,j?sky:terra)
  const rodY=5.412
  C(q,honey,0,rodY,.565,.045,3.291).rotation.z=pi/2
  for(let i of [-1,1]){
   A(q,brass,1.635*i,rodY,.565,.095)
   D(q,wal,i*1.548,rodY,.248,.076,.65)
  }
  const cloth=part(q,'drape')
  togglePart(cloth,'rotation','y',0,0)
  for(const j of [-1,1]){
   // The cloth returns to the wall so the far birds cannot peek through at an angle.
   for(let i=0;i<3;i++){
    C(cloth,i%2?0xe5984e:0xf3bb64,j*1.508,3.551,.137+.177*i,.099,3.434)
    A(cloth,0xffd785,j*1.508,1.834,.137+.177*i,.098,.08,.092)
   }
   const wing=G(cloth,j*1.515,0,.581)
   react(()=>wing.scale.x=temp.drape?.1:1)
   B(wing,0xffe096,-j*.759,3.565,-.018,1.527,3.473,.092)
   for(let k=0;k<7;k++){
    const x=-j*(k+.5)*.217
    C(wing,k%2?0xea9e52:0xf3bb64,x,3.551,0,.123,3.432)
    A(wing,0xffd785,x,1.833,0,.115,.081,.127)
    B(wing,chalk,x,2.026,.115,.114,.042,.023)
    B(wing,chalk,x,5.161,.115,.117,.075,.024)
    ring(wing,brass,x,5.362,-.018,.112,.018).rotation.y=pi/2
   }
   hitbox(wing,-j*.76,3.602,.114,1.513,3.514,.033)
  }
 }
 door(1,'exit',2.932,false,0x498069)
 // Bent willow ribs, two cord handles and a gingham cover sewn over the lid.
 {
  const q=spot(1,'basket','収穫かご|Harvest basket',.127,3.074,.621,1.674,4.352,.705)
  rug(1,.127,3.074,1.527,1.293,0xc67946)
  shade(q,0,.068,0,2.98,2.811)
  C(q,reed,0,.11,0,.833,.109,.78)
  const basketBody=[[.81,.115],[.98,1.088],[.879,1.088],[.717,.117]]
  lathe(q,reed,0,0,0,basketBody)
  for(let k=0;k<10;k++){
   band(q,k%2?honey:0xc87a39,0,.172+k*.099,0,.815+k*.0177,.051)
  }
  for(let k=0;k<24;k++){
   const upright=G(q);upright.rotation.y=k*pi/12
   const spline=Array.from({length:13},(_,i)=>[0,.097+.081*i,.837+.0141*i+.023*Math.sin(k*pi*.5+i*2.66)])
   line(upright,k%2?0xe3a954:0xcb8242,spline,.03)
  }
  for(const j of [-1,1]){
   const strap=G(q);strap.rotation.y=j*pi/2
   line(strap,reed,[[-.219,.889,.968],[-.224,1.058,1.178],[0,1.154,1.257],[.224,1.058,1.178],[.219,.889,.968]],.059)
   for(const s of [-1,1])D(strap,brass,s*.225,.889,.982,.063,.069)
  }
  band(q,reed,0,1.066,0,.95,.071)
  band(q,honey,0,1.113,0,.957,.033)
  C(q,0x9d512c,0,.594,0,.82,.039)
  const rest=part(q,'fruitRest',0,.682,0)
  C(q,0x7f572b,0,.647,0,.357,.07)
  for(let i=0;i<9;i++){
   const angle=i*2*pi/9+.23
   fruit(q,.57*Math.sin(angle),.794,.57*Math.cos(angle),1.164,i%2?.36:-.483,0xa6bf46)
  }
  const lid=part(q,'picnic',0,1.104,-.952)
  const fabric=G(lid,0,.302,.952)
  C(fabric,0xfffbdd,0,0,0,1.014,.146)
  C(fabric,terra,0,-.156,0,1.013,.252,.976)
  for(let n=0;n<24;n++){
   const hem=G(fabric);hem.rotation.y=n*pi/12
   A(hem,n%2?terra:0xf4b881,0,-.174,.998,.147,.241,.068)
   B(hem,chalk,0,-.131,1.067,.186,.027,.018)
  }
  for(let j=-4;j<=4;j++){
   const x=j*.205,w=Math.sqrt(1-x*x)*1.977
   B(fabric,0xf2b296,x,.083,0,.116,.017,w,.008)
   B(fabric,0xf2b296,0,.084,x,w,.017,.116,.008)
   for(let k=-4;k<=4;k++){
    if(Math.hypot(x,k*.205)<.94)B(fabric,terra,x,.097,k*.205,.113,.014,.113,.006)
   }
  }
  C(fabric,wal,0,.137,0,.101,.104)
  A(fabric,reed,0,.216,0,.181,.094,.181)
  bloom(fabric,0,.304,0,.121,chalk).rotation.x=-pi/2
  togglePart(lid,'rotation','x',0,-1.73)
 }
}
function buildTapWheel(wheel){
 const redEnamel=0xba4c31
 ring(wheel,redEnamel,0,0,0,.237,.054)
 for(let k=0;k<5;k++){
  const arm=G(wheel);arm.rotation.z=k*2*pi/5
  B(arm,redEnamel,0,.143,0,.058,.176,.084)
  A(arm,redEnamel,0,.243,0,.071)
 }
 const hub=G(wheel,0,0,.019);hub.rotation.x=pi/2
 lathe(hub,brass,0,0,0,[[.047,-.062],[.083,-.062],[.085,.062],[.047,.062],[.047,-.062]])
 ring(wheel,brass,0,0,.071,.061,.011)
}
