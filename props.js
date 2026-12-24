'use strict'
function cinemaItems(define=item){
 const jadeite=0x177974,deep=0x113941,onyx=0x202033,wine=0x8d2539,cherry=0xd74449,paper=0xffebc4,foil=0xffd477
 function crescent(p,x,y,z,r,col=g){
  const v=[]
  for(let j=0;j<=30;j++){
   const t=.32*pi+1.36*pi*j/30
   v.push([r*Math.cos(t),r*Math.sin(t)])}
  for(let j=1;j<20;j++){
   const t=1.21*pi*j/20-.605*pi
   v.push([r*(.246-.893*Math.cos(t)),r*.893*Math.sin(t)])}
  const a=solid(p,col,v,x,y,z,.019,.002)
  a.rotation.z=-.42
 }
 function moons(p,x,y,z,r){
  crescent(p,x,y,z,r,foil)
  polygon(p,g,x+.58*r,y+.36*r,z,r*.18,4,.34)
 }
 define('ticket','映画の入場券|Cinema ticket',p=>{
  const v=[[-.54,.25],[.54,.25],[.54,.074],[.5,.055],[.479,.026],[.479,-.026],[.5,-.055],[.54,-.074],[.54,-.25],[-.54,-.25],[-.54,-.074],[-.5,-.055],[-.479,-.026],[-.479,.026],[-.5,.055],[-.54,.074]]
  solid(p,paper,v,0,0,-.013,.026,.005)
  const k=G(p);k.scale.z=.32
  B(k,wine,0,0,.059,.925,.462,.02,.008)
  B(k,foil,0,0,.072,.873,.42,.02,.008)
  B(k,deep,0,0,.088,.849,.391,.022,.008)
  for(let s of [-1,1]){
   for(let i=0;i<5;i++)B(k,foil,.396*s,(i-2)*.068,.109,.029,.039,.025)
   for(let i=-1;i<=1;i++)B(k,g,.272*s,.048*i,.11,i?.092:.153,.013,.044)
   polygon(k,paper,.212*s,.113,.11,.027,4,.34)
  }
  moons(k,0,0,.112,.157)
  const back=G(p);back.rotation.y=pi;back.scale.z=.32
  for(let s of [-1,1]){
   B(back,wine,0,s*.197,.064,.92,.024,.025)
   B(back,g,0,s*.162,.064,.92,.013,.025)
  }
  ;[2,3,0,1].forEach((type,i)=>shape(back,deep,(i-1.5)*.225,0,.092,.097,type))
 })
 function battery(p){
  const a=G(p);a.rotation.z=-pi/2
  C(a,steel,0,0,0,.131,.865)
  C(a,jadeite,0,-.119,0,.135,.59)
  C(a,copper,0,.276,0,.135,.243)
  C(a,foil,0,.155,0,.136,.032)
  C(a,steel,0,.456,0,.066,.058)
  C(a,ink,0,.401,0,.133,.028)
  for(let y of [-.19,-.129,-.068])C(a,foil,0,y,0,.136,.02)
 }
 function remote(p,full){
  B(p,jadeite,0,0,.069,.65,1.06,.077,.037)
  B(p,g,0,0,.077,.647,1.047,.064,.03)
  B(p,deep,0,0,.105,.602,1.011,.066,.03)
  rim(p,0,.015,.139,.54,.91,.012,.016,g)
  const cue=G(p,0,.14,.14)
  D(cue,g,0,0,0,.215,.042)
  D(cue,wine,0,0,.026,.19,.044)
  D(cue,cherry,0,0,.048,.158,.035)
  for(let s of [-1,1]){
   for(let i=0;i<3;i++){
    const x=s*(.034+i*.03)
    line(cue,paper,[[x,.084,.07],[s*.089,.006,.07],[x*.67+.041*s,-.085,.07]],.012)}
   B(cue,g,.089*s,-.014,.078,.048,.018,.011)}
  for(let i=0;i<3;i++)B(p,foil,0,-.219-i*.058,.149,.34-i*.062,.023,.023)
  const back=G(p);back.rotation.y=pi
  B(back,jadeite,0,.169,.048,.646,.719,.146,.047)
  B(back,jadeite,0,-.452,.048,.646,.156,.146,.043)
  for(let s of [-1,1])B(back,jadeite,s*.3,-.288,.046,.046,.247,.131,.018)
  B(back,onyx,0,-.288,-.022,.569,.213,.014)
  for(let i=0;i<(full?1:4);i++)ring(back,steel,-.256+i*.02,-.288,.04,.042,.007).rotation.y=pi/2
  B(back,steel,.262,-.288,.035,.017,.117,.079)
  if(full){const q=G(back,0,-.288,.047);q.scale.setScalar(.54);battery(q)}
  B(back,g,0,.172,.121,.517,.516,.037,.019)
  B(back,deep,0,.172,.139,.487,.487,.023,.012)
  for(let j=0;j<9;j++){
   const x=(j%3-1)*.148,y=.172+(1-Math.floor(j/3))*.148
   D(back,paper,x,y,.151,.065,.017)
   D(back,'101011010'[j]==='1'?lemon:sea,x,y,.161,.054,.023)
  }
 }
 define('remote','幕のリモコン|Curtain remote',p=>remote(p,false))
 define('cell','乾電池|Battery',battery)
 define('controller','電池入りのリモコン|Powered remote',p=>remote(p,true))
 define('cloth','レンズ用のクロス|Lens cloth',p=>{
  for(let s of [-1,1]){
   B(p,s>0?0x7fc8be:0x3c948d,.012*s,-.015*s,.044*s,.835,.502,.104,.052)
   for(let i=0;i<3;i++)B(p,i===1?jadeite:paper,.021*s,.121*s+.027*s*i,.096*s,.791,.016,.009)
   for(let j=0;j<15;j++)B(p,deep,(j-7)*.049,.196*s,.096*s,.024,.008,.011)
  }
  for(let i=-9;i<=9;i++)A(p,paper,.041*i,-.243,.047,.017,.039,.017).rotation.z=-.2
  for(let x of [-.281,-.246])B(p,paper,x,-.016,.097,.014,.477,.01)
  bloom(p,.25,-.096,.097,.081,paper,6)
 })
 function popcorn(p,full){
  B(p,cream,0,-.371,0,.488,.035,.488)
  for(let i=0;i<4;i++){
   const side=G(p);side.rotation.y=i*pi/2
   for(let j=0;j<7;j++){
    const v=solid(side,j%2?paper:cherry,[[j*.068-.238,-.378],[(j+1)*.068-.238,-.378],[(j+1)*.094-.329,.379],[j*.094-.329,.379]],0,0,0,.019,.001)
    v.rotation.x=.117;v.position.z=.27
   }
   B(side,cherry,0,.369,.316,.67,.042,.038)
   B(side,foil,0,.349,.332,.664,.017,.017)
   B(side,wine,0,-.353,.236,.498,.039,.022)
   if(i%2===0){
    const logo=G(side,0,.033,.296);logo.rotation.x=.117
    D(logo,foil,0,0,0,.201,.016);D(logo,wine,0,0,.011,.178,.013)
    moons(logo,0,0,.019,.111)}
  }
  if(full){
   B(p,iv,0,.314,0,.609,.099,.609)
   for(let j=0;j<26;j++){
    const x=(j%5-2)*.128,y=.379+(j%2)*.019,z=(Math.floor(j/5)-2)*.129
    const k=j===25?G(p,0,.477,0):G(p,x,y-(x*x+z*z)*.078,z)
    A(k,j%3?paper:iv,0,0,0,.089,.069,.079)
    A(k,0xffce76,Math.sin(j)*.055,.018,.035,.045,.057,.055)
    A(k,white,.009,.036,-.042,.055,.052,.058)
   }
  }
 }
 define('tub','空のポップコーン箱|Empty popcorn carton',p=>popcorn(p,false))
 define('popcorn','ポップコーン|Popcorn',p=>popcorn(p,true))
 function can(p,open){
  C(p,jadeite,0,-.017,0,.322,.801)
  for(let s of [-1,1]){
   band(p,g,0,.396*s,0,.316,.022)
   C(p,wine,0,.341*s,0,.325,.061)
   C(p,foil,0,.291*s,0,.326,.011)
   for(let j=0;j<2;j++)C(p,paper,0,s*(.225+j*.03),0,.324,.008)}
  C(p,brass,0,-.407,0,.319,.026)
  if(!open){
   C(p,brass,0,.389,0,.318,.024)
   for(let r of [.181,.244])band(p,foil,0,.401,0,r,.008)
  }else{
   C(p,0xb05a1d,0,.368,0,.312,.021)
   for(let j=0;j<36;j++){
    const d=Math.sqrt(j)*.041,t=j*2.4
    A(p,[g,iv,lemon][j%3],Math.sin(t)*d,.385+Math.cos(j)*.009,Math.cos(t)*d,.05,.042,.059).rotation.y=t}}
  for(let s of [-1,1]){
   const logo=G(p);logo.rotation.y=s<0?pi:0
   D(logo,foil,0,0,.314,.214,.032)
   D(logo,wine,0,0,.334,.201,.023)
   const corn=G(logo,0,.017,.348);corn.rotation.z=-.343
   for(let j=-2;j<=2;j++)for(let i=-1;i<=1;i++)A(corn,i?butter:lemon,i*(.044-Math.abs(j)*.004),j*.054,0,.025,.027,.019)
   for(let i of [-1,1])A(corn,0x65af68,i*.05,-.081,.018,.028,.106,.021).rotation.z=-i*.507
  }
 }
 define('tin','ポップコーンの豆の缶|Tin of popcorn kernels',p=>can(p,false))
 define('kernels','開けた豆の缶|Open tin of kernels',p=>can(p,true))
 define('opener','缶切り|Can opener',p=>{
  for(let s of [-1,1]){
   const arm=G(p,-.183,.028,.036*s);arm.rotation.z=s*.225
   B(arm,steel,.247,0,0,.506,.063,.051)
   B(arm,wine,.439,0,0,.442,.117,.089,.044)
   B(arm,cherry,.462,.014,0,.367,.08,.094,.04)
   B(arm,g,.243,0,0,.038,.138,.103)
  }
  D(p,onyx,-.216,.025,-.064,.159,.039)
  D(p,steel,-.216,.025,.003,.143,.111)
  D(p,ink,-.326,.11,.033,.104,.069)
  D(p,steel,-.326,.11,.074,.086,.029)
  D(p,g,-.219,.024,.09,.054,.055)
  B(p,steel,-.201,.033,.121,.281,.062,.032).rotation.z=-.647
  for(let j of [-1,1])A(p,deep,-.201+j*.115,.033-j*.083,.12,.067,.044,.042).rotation.z=-.647
 })
 define('crank','映写機のクランク|Projector crank',base=>{
  const p=G(base);p.rotation.y=-.48;p.rotation.x=.12;p.scale.setScalar(.93)
  B(p,brass,0,0,0,.114,.767,.097).rotation.z=-1.122
  B(p,copper,0,0,.051,.054,.661,.019).rotation.z=-1.122
  D(p,brass,-.344,-.167,0,.097,.128)
  B(p,steel,-.344,-.167,-.117,.142,.142,.141)
  D(p,brass,.344,.167,0,.094,.121)
  D(p,steel,.344,.167,.132,.042,.211)
  const knob=G(p,.344,.167,.147);knob.rotation.x=pi/2
  lathe(knob,wood,0,0,0,[[0,-.06],[.079,-.06],[.087,-.039],[.067,.043],[.089,.114],[.079,.139],[0,.14]])
  band(knob,brass,0,-.033,0,.086,.009)
 })
 define('film','フィルム|Film strip',p=>{
  const field=new T.Shape()
  field.moveTo(-.49,-.228);field.lineTo(.49,-.228);field.lineTo(.49,.228);field.lineTo(-.49,.228);field.closePath()
  for(let s of [-1,1])for(let i=-6;i<=6;i++){
   let x=i*.074,y=s*.184
   let a=new T.Path();a.moveTo(x-.022,y-.019);a.lineTo(x+.022,y-.019);a.lineTo(x+.022,y+.019);a.lineTo(x-.022,y+.019);a.closePath()
   field.holes.push(a)}
  const strip=new T.ExtrudeGeometry(field,{depth:.012,bevelEnabled:false})
  const v=strip.attributes.position
  for(let i=0;i<v.count;i++){
   const x=v.getX(i)
   v.setZ(i,v.getZ(i)+Math.cos(5*x)*.099)}
  strip.computeVertexNormals()
  mesh(p,strip,onyx,0,0,0)
  for(let j=-1;j<=1;j++){
   const k=G(p,j*.314,0,j?.028:.101);k.rotation.y=.421*j
   B(k,0x4a3559,0,0,.004,.298,.271,.018,.009)
   crescent(k,j*.052,.044,.014,.066,foil)
   B(k,deep,0,-.088,.016,.287,.083,.011)
   for(let i=0;i<4;i++)B(k,deep,i*.067-.101,-.056,.018,.058,.027+(i+j+1)%3*.031,.016)
  }
 })
 function spool(p,full){
  const wheel=new T.Shape()
  wheel.absarc(0,0,.454,0,pi*2,false)
  for(let i=0;i<6;i++){
   let a=new T.Path();a.absarc(Math.sin(i*pi/3)*.273,Math.cos(i*pi/3)*.273,.101,0,pi*2,true);wheel.holes.push(a)}
  const gear=new T.ExtrudeGeometry(wheel,{depth:.034,bevelSize:.007,bevelThickness:.005,bevelSegments:2})
  D(p,ink,0,0,0,.139,.238)
  for(let s of [-1,1]){
   mesh(p,gear,steel,0,0,.109*s-.017)
   ring(p,brass,0,0,.131*s,.433,.014)
   D(p,brass,0,0,.129*s,.144,.038)
   D(p,deep,0,0,.148*s,.103,.025)
   B(p,onyx,0,0,.16*s,.115,.115,.031,.01)}
  if(full){
   D(p,onyx,0,0,0,.42,.188)
   for(let j=0;j<3;j++){
    ring(p,0x67404a,0,0,.096,.218+j*.061,.006)
    B(p,wine,.389,.005+j*.074,.007,.138,.119,.171)}
   B(p,cherry,.42,.141,0,.087,.335,.166).rotation.z=.14
   for(let s of [-1,1])for(let j=0;j<3;j++)B(p,paper,.46-j*.009,.058+j*.074,s*.054,.024,.029,.031)
  }
 }
 define('spool','空のリール|Empty reel',p=>spool(p,false))
 define('movie','フィルムを巻いたリール|Loaded reel',p=>spool(p,true))
 function lens(p,clean){
  D(p,onyx,0,0,0,.417,.198)
  for(let s of [-1,1]){
   const q=G(p);q.rotation.y=s===-1?pi:0
   ring(q,brass,0,0,.077,.395,.028)
   ring(q,steel,0,0,.101,.342,.012)
   A(q,clean?0x3477a1:0x6d5b59,0,0,.089,.318,.318,.05)
   A(q,clean?sky:0x907c69,.033,-.031,.107,.252,.259,.044)
   if(clean){
    A(q,white,-.138,.122,.146,.035,.102,.012).rotation.z=-.744
    A(q,white,-.041,.184,.143,.021,.022,.013)
    polygon(q,paper,.157,-.153,.139,.053,4,.29)
   }else{
    for(let i=0;i<24;i++){
     const t=i*2.4,r=.051*Math.sqrt(i)
     A(q,[0xb49a7d,0xc9a98a,0x755844][i%3],r*Math.sin(t),r*Math.cos(t),.151-i*.0005,.031+i%4*.014,.03+i%3*.021,.012).rotation.z=t}
   }
  }
 }
 define('lens','汚れたレンズ|Dusty lens',p=>lens(p,false))
 define('cleanLens','きれいなレンズ|Clean lens',p=>lens(p,true))
 define('coin','映画館のコイン|Cinema token',p=>{
  D(p,brass,0,0,0,.411,.073)
  for(let s of [-1,1]){
   const q=G(p);q.rotation.y=s<0?pi:0
   D(q,copper,0,0,.038,.323,.018)
   ring(q,foil,0,0,.048,.364,.019)
   ring(q,brass,0,0,.052,.287,.009)
   moons(q,0,0,.051,.225)
  }
 })
 define('handle','引き出しの取っ手|Drawer pull',p=>{
  for(let s of [-1,1]){
   D(p,steel,.36*s,.113,-.069,.044,.146)
   D(p,brass,.36*s,.113,.008,.112,.049)
   D(p,copper,.36*s,.113,.039,.079,.048)
   A(p,g,.36*s,.113,.089,.061)
  }
  line(p,brass,[[-.362,.113,.084],[-.324,-.018,.099],[-.219,-.122,.114],[0,-.16,.115],[.219,-.122,.114],[.324,-.018,.099],[.362,.113,.084]],.038)
  B(p,wine,0,-.156,.118,.318,.104,.105,.043)
  for(let s of [-1,1])B(p,foil,s*.126,-.156,.119,.023,.103,.106)
 })
 define('moonKey','三日月の鍵|Crescent key',p=>{
  const q=G(p);q.rotation.z=.435
  B(q,g,-.109,.019,0,.761,.094,.084)
  B(q,foil,-.093,.022,.036,.656,.023,.022)
  for(let i=0;i<3;i++){
   const h=i===1?.081:.144
   B(q,brass,-.425+i*.101,-h/2,0,.064,h,.077)}
  ring(q,brass,.29,.019,0,.214,.041)
  for(let x of [.028,.102])B(q,foil,x,.019,0,.037,.174,.11)
  D(q,wine,.29,.019,0,.193,.036);crescent(q,.29,.019,.02,.157,foil)
  polygon(q,white,.355,.056,.02,.034,4,.36)
 })
}
