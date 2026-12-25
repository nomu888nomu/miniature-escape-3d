'use strict'
// The placement, held and inspection models share local contact points.
function orchardItems(){
 const fir=0x196252,evergreen=0x245240,duck=0x61baa4,malachite=0x347f69
 const ivory=0xfff1d5,straw=0xffda83,gilt=0xe69b34,patina=0x86623b,amber=0xc57317
 const wine=0xab3343,ruby=0xe13c39,tomato=0xe54d34,peach=0xff9e72,sprout=0x86b84e
 const ice=0xb4dcdc,slate=0x4b6676,chrome=0xd1e2de,cork=0xd29154
 function petal(p,c,x,y,z,r,t){
  const blade=G(p,x,y,z);blade.rotation.z=t
  blade.scale.set(r,r,.6*r)
  solid(blade,c,[[0,-1],[.32,-.53],[.462,-.1],[.448,.203],[.323,.542],[0,1],[-.334,.592],[-.45,.127],[-.431,-.269],[-.289,-.603]],0,0,0,.073,.027)
  line(blade,c===sprout?fir:ivory,[[0,-.976,.108],[.022,-.369,.11],[0,.399,.109]],.045)
 }
 function daisy(p,x,y,z,r){
  const q=G(p,x,y,z)
  for(let j=0;j<7;j++){
   const a=j*pi*2/7
   A(q,ivory,-.568*r*Math.sin(a),.568*r*Math.cos(a),0,r*.226,r*.409,r*.14).rotation.z=a
  }
  A(q,straw,0,0,r*.094,r*.322,r*.322,r*.14)
 }
 function wateringCan(p,full){
  lathe(p,duck,0,0,0,[[0,-.32],[.23,-.32],[.268,-.292],[.27,-.259],[.229,.122],[.218,.171],[.17,.198],[.143,.206],[.143,.171],[.179,.155],[.2,.113],[.24,-.244],[0,-.244]])
  C(p,fir,0,-.221,0,.233,.046)
  for(const [y,r] of [[-.265,.267],[.131,.226]])band(p,malachite,0,y,0,r,.014)
  band(p,brass,0,.206,0,.156,.015)
  band(p,ivory,0,-.211,0,.261,.007)
  line(p,malachite,[[.199,.094,0],[.353,.148,0],[.445,.05,0],[.425,-.091,0],[.271,-.2,0]],.038)
  line(p,oak,[[.408,.123,0],[.45,.029,0],[.431,-.076,0]],.047)
  for(let y of [-.19,.101])A(p,gilt,.239,y,0,.066,.046,.066)
  // A bail behind the filling opening leaves a clear vertical path for the tap.
  line(p,fir,[[-.172,.12,-.112],[-.185,.303,-.106],[0,.399,-.091],[.185,.303,-.106],[.172,.12,-.112]],.023)
  line(p,oak,[[-.114,.368,-.104],[0,.399,-.091],[.114,.368,-.104]],.037)
  line(p,duck,[[-.186,-.174,0],[-.288,-.127,0],[-.355,.072,0],[-.433,.1895,0]],.048)
  const mouth=G(p,-.475,.221,0);mouth.rotation.z=Math.atan2(.8,.6)
  C(mouth,malachite,0,-.049,0,.048,.079,.043)
  lathe(mouth,gilt,0,0,0,[[.044,-.067],[.055,-.016],[.055,0],[.037,0],[.037,-.065]])
  C(mouth,evergreen,0,-.018,0,.037,.008)
  const badge=G(p,0,-.048,.249);badge.rotation.x=-.108
  D(badge,fir,0,0,0,.123,.026)
  ring(badge,brass,0,0,.012,.122,.008)
  daisy(badge,0,0,.025,.092)
  // A glazed sight tube makes the water level readable even in a tiny inventory slot.
  const tube=G(p,.151,-.047,.193);tube.rotation.y=.65;tube.rotateX(-.111)
  B(tube,fir,0,0,.002,.072,.273,.03,.012)
  B(tube,ice,0,0,.017,.05,.251,.008)
  for(let s of [-1,1])B(tube,brass,0,s*.124,.028,.069,.023,.023,.008)
  if(full){
   B(tube,0x227bd0,0,-.006,.025,.048,.217,.009)
   B(tube,white,0,.089,.034,.043,.013,.01)
   C(p,0x248bda,0,.193,0,.141,.015)
   band(p,ice,0,.2,0,.115,.004)
   A(p,white,-.081,.204,.04,.044,.005,.013)
  }
 }
 item('can','小さなじょうろ|Watering can',p=>wateringCan(p,false))
 item('fullCan','水の入ったじょうろ|Full watering can',p=>wateringCan(p,true))
 item('fruit','赤いりんご|Red apple',p=>{
  const skin=lathe(p,ruby,0,0,0,[[0,-.314],[.091,-.359],[.148,-.365],[.228,-.321],[.291,-.219],[.35,-.073],[.371,.043],[.353,.148],[.298,.229],[.232,.277],[.168,.291],[.098,.281],[.038,.251],[0,.229]])
  const positions=skin.geometry.attributes.position,v=new T.Vector3()
  for(let i=0;i<positions.count;i++){
   v.fromBufferAttribute(positions,i)
   const lobes=1+.035*Math.cos(5*Math.atan2(v.z,v.x))
   positions.setXYZ(i,v.x*lobes,v.y,v.z*lobes)
  }
  skin.geometry.computeVertexNormals()
  line(p,wal,[[0,.215,0],[.009,.305,0],[.08,.444,-.023]],.028)
  A(p,oak,.079,.443,-.023,.03,.014,.03)
  const leaf=G(p,-.108,.394,-.003);leaf.rotation.x=-.281
  petal(leaf,sprout,0,0,0,.171,1.17)
  A(p,peach,-.134,.138,.305,.039,.071,.017).rotation.set(-.334,-.44,-.303)
  A(p,peach,-.185,.053,.315,.019,.021,.009)
 })

 function glass(p,filled){
  function frost(q,opacity){
   q.material=new T.MeshStandardMaterial({color:ice,roughness:.19,transparent:true,opacity,depthWrite:false,side:T.DoubleSide})
   q.castShadow=false
  }
  frost(lathe(p,ice,0,0,0,[[0,-.369],[.214,-.369],[.244,-.328],[.301,.31],[.299,.341],[.276,.34],[.273,.304],[.213,-.292],[0,-.292]]),.26)
  band(p,ice,0,-.353,0,.226,.019)
  band(p,chrome,0,.326,0,.29,.015)
  band(p,0x749c9e,0,-.293,0,.232,.01)
  line(p,ice,[[.269,.203,0],[.432,.145,0],[.453,-.016,0],[.369,-.145,0],[.233,-.199,0]],.028)
  line(p,white,[[.326,.211,.015],[.403,.17,.017],[.438,.112,.016]],.008)
  if(filled){
   C(p,0xf69e24,0,-.029,0,.269,.519,.216)
   C(p,straw,0,.235,0,.268,.015)
   band(p,0xffd264,0,.241,0,.26,.009)
   for(let i=0;i<8;i++){
    const t=1.898*i
    A(p,ivory,.18*Math.sin(t),.244,.18*Math.cos(t),.01+(i%3)*.005,.006,.016)
   }
  }
  for(let t of [-.745,.993]){
   const edge=G(p);edge.rotation.y=t
   line(edge,white,[[0,-.214,.255],[0,-.077,.267],[0,.254,.298]],.008)
  }
  band(p,gilt,0,.273,0,.296,.01)
  const badge=G(p,0,.004,.268);badge.rotation.x=.093
  D(badge,evergreen,0,0,0,.095,.02)
  ring(badge,brass,0,0,.012,.098,.009)
  petal(badge,sprout,0,0,.017,.073,-.561)
 }
 item('cup','ガラスのカップ|Glass cup',p=>glass(p,false))
 item('juice','りんごジュース|Apple juice',p=>glass(p,true))
 function token(p,dirty){
  const coin=dirty?patina:gilt,edge=dirty?0x80613c:straw,stamp=dirty?0x806345:0xffdb83
  D(p,coin,0,0,-.003,.436,.091)
  for(const j of [-1,1]){
   const q=G(p);if(j===-1)q.rotation.y=pi
   ring(q,edge,0,0,.036,.405,.016)
   ring(q,edge,0,0,.043,.318,.008)
   for(let i=0;i<16;i++){
    const t=i*pi/8
    D(q,edge,.362*Math.cos(t),.362*Math.sin(t),.048,.013,.008)
   }
   const xy=[[-.017,.114],[-.091,.144],[-.16,.131],[-.206,.086],[-.219,.025],[-.193,-.103],[-.124,-.208],[-.075,-.227],[0,-.211],[.072,-.225],[.13,-.199],[.204,-.068],[.219,.025],[.202,.083],[.144,.132],[.09,.14]]
   solid(q,stamp,xy,0,0,.047,.019,.009)
   line(q,stamp,[[-.011,.104,.057],[.001,.18,.057],[.057,.246,.057]],.017)
   A(q,stamp,-.066,.2,.058,.088,.034,.013).rotation.z=-.522
   if(dirty){
    for(const [x,y,r,c] of [[-.16,.065,.17,0x4a775f],[.092,.142,.137,0x416955],[.098,-.132,.166,0x36594e],[-.186,-.19,.094,0x3d664f],[.239,.082,.085,0x75a584]]){
     A(q,c,x,y,.065,r,r*.84,.022)
     A(q,c,x-r*.63,y-r*.71,.067,r*.352,r*.438,.017)
    }
   }
   if(j===-1)q.scale.z=.655
  }
 }
 item('dirty','くすんだメダル|Tarnished medal',p=>token(p,true))
 item('medal','りんごのメダル|Apple medal',p=>token(p,false))
 item('rag','磨き布|Polishing cloth',p=>{
  for(let j=0;j<3;j++){
   const fold=G(p,0,0,(j-1)*.057);fold.rotation.z=(1-j)*.133
   B(fold,[0x7aa0ad,0x86b2c3,0xa6d4de][j],0,0,0,.791,.614,.074,.038)
   for(const x of [-.312,.312])B(fold,ivory,x,0,.036,.036,.593,.006)
   for(let i=0;i<19;i++)B(fold,ivory,(i-9)*.039,-.315,0,.021,.073,.027)
  }
  daisy(p,.208,-.186,.101,.076)
 })

 function corkLid(p){
  C(p,cork,0,.014,0,.177,.236,.149)
  C(p,0xad643c,0,.088,0,.206,.084,.192)
  C(p,oak,0,.146,0,.194,.048,.198)
  band(p,straw,0,.109,0,.202,.009)
  for(let i=0;i<21;i++){
   const t=i*2.467,r=.04+.036*(i%4)
   A(p,0x985637,r*Math.sin(t),.17,r*Math.cos(t),.008,.004,.012)
  }
 }
 item('lid','コルクの栓|Cork stopper',corkLid)
 function honey(p,sealed){
  lathe(p,0xca6b16,0,0,0,[[0,-.38],[.253,-.38],[.32,-.336],[.351,-.24],[.351,.056],[.32,.112],[.203,.199],[.201,.268],[.179,.268],[.179,.141],[0,.126]])
  C(p,brass,0,.137,0,.178,.013)
  band(p,gilt,0,.259,0,.198,.018)
  band(p,0x843e16,0,-.342,0,.308,.013)
  C(p,ivory,0,-.084,0,.356,.279)
  for(const y of [-.214,.045])band(p,0xe3aa62,0,y,0,.353,.009)
  for(let j=0;j<2;j++){
   const bee=G(p,0,-.087,(j?-.35:.35))
   if(j)bee.rotation.y=pi
   D(bee,straw,0,0,0,.113,.017)
   for(let s of [-1,1])A(bee,white,s*.064,.059,.019,.042,.068,.012).rotation.z=-.843*s
   A(bee,wal,0,-.031,.027,.056,.07,.017)
   A(bee,lemon,0,-.043,.039,.054,.02,.01)
   A(bee,lemon,0,-.008,.039,.052,.011,.01)
   A(bee,coal,0,.028,.039,.033)
  }
  for(let i=0;i<3;i++)band(p,wine,0,.172+.017*i,0,.241-.021*i,.013)
  for(let j of [-1,1]){
   A(p,wine,j*.069,.169,.247,.091,.039,.024).rotation.z=.266*j
   B(p,wine,j*.049,.112,.294,.036,.129,.014).rotation.z=.564*j
  }
  A(p,tomato,0,.159,.26,.044,.038,.022)
  if(sealed)corkLid(G(p,0,.273,0))
 }
 item('honey','はちみつの瓶|Honey jar',p=>honey(p,false))
 item('sealed','栓をしたはちみつ|Sealed honey jar',p=>honey(p,true))
 item('strainer','搾り器の網|Press strainer',p=>{
  const edge=G(p);edge.rotation.x=pi/2
  lathe(edge,slate,0,0,0,[[.375,-.045],[.427,-.045],[.427,.043],[.375,.043],[.375,-.045]])
  for(const s of [-1,1]){
   ring(p,chrome,0,0,s*.043,.404,.014)
   ring(p,brass,0,0,s*.044,.377,.011)
  }
  const net=G(p);net.rotation.z=.785
  for(let i=-5;i<=5;i++){
   const d=.064*i,w=2*Math.sqrt(.39*.39-d*d)
   B(net,steel,0,d,.007,w,.014,.015)
   B(net,0x7f9ca8,d,0,-.007,.014,w,.015)
  }
 })
 item('handle','搾り器の取っ手|Press handle',p=>{
  C(p,brass,0,-.413,0,.057,.154)
  C(p,patina,0,-.331,0,.105,.046)
  C(p,gilt,0,-.293,0,.091,.045)
  C(p,wal,0,-.009,0,.063,.549,.081)
  for(let i=0;i<8;i++)band(p,oak,0,-.244+i*.062,0,.08-.002*i,.015)
  C(p,brass,0,.281,0,.114,.223)
  C(p,wal,0,.298,0,.058,.852).rotation.z=pi/2
  for(let j of [-1,1]){
   const q=G(p,0,.298,0);q.rotation.z=-j*pi/2
   lathe(q,0xad5632,0,0,0,[[.044,.156],[.078,.156],[.082,.223],[.075,.281],[.101,.383],[.086,.448],[.061,.47],[0,.479]])
   for(const y of [.167,.405])band(q,gilt,0,y,0,y<.2?.082:.098,.012)
  }
  C(p,evergreen,0,.398,0,.082,.017)
 })

 item('seedBag','ひまわりの種の袋|Sunflower seed packet',p=>{
  B(p,0xd8a466,0,0,0,.788,.943,.066,.031)
  B(p,ivory,0,0,.032,.767,.923,.009)
  B(p,fir,0,.384,.039,.767,.146,.011)
  B(p,0x8bb565,0,-.391,.041,.768,.144,.008)
  for(let s of [-1,1])B(p,gilt,s*.352,0,.039,.009,.623,.009)
  line(p,fir,[[.039,-.336,.046],[-.022,-.239,.046],[.015,.134,.046]],.013)
  petal(p,sprout,-.111,-.186,.049,.116,.939)
  petal(p,malachite,.098,-.246,.05,.136,-.778)
  for(let i=0;i<14;i++){
   const t=i*pi/7
   A(p,i%2?gilt:lemon,.158*Math.sin(t),.092+.158*Math.cos(t),.059,.041,.093,.016).rotation.z=-t
  }
  D(p,wal,0,.092,.066,.115,.029)
  for(let i=0;i<16;i++){
   const r=.024*Math.sqrt(i),t=2.4*i
   A(p,oak,r*Math.cos(t),.092+r*Math.sin(t),.081,.011,.014,.006).rotation.z=t
  }
  // This face is built in reading order from the back of the packet.
  const q=G(p);q.rotation.y=pi
  B(q,0xf5d49b,0,0,.032,.767,.926,.009)
  solid(q,ivory,[[-.377,.456],[-.377,.31],[0,.19],[.377,.31],[.377,.456]],0,0,.039,.009,.002)
  B(q,fir,0,.413,.049,.752,.062,.012)
  B(q,fir,0,-.408,.04,.752,.084,.01)
  B(q,0xfffbdf,0,-.036,.041,.737,.391,.011)
  for(const [i,color] of [0,2,1,3].entries()){
   petal(q,palette[color],(i-1.5)*.176,-.034,.054,.145,-.292)
  }
 })
 item('trowel','移植ごて|Garden trowel',p=>{
  solid(p,slate,[[0,-.484],[-.083,-.396],[-.136,-.289],[-.149,-.106],[-.129,.021],[-.048,.081],[.048,.081],[.129,.021],[.149,-.106],[.136,-.289],[.083,-.396]],0,0,-.03,.042,.006)
  for(const s of [-1,1]){
   const edge=G(p);edge.scale.x=s
   solid(edge,steel,[[0,-.481],[.079,-.394],[.137,-.289],[.149,-.106],[.129,.021],[.079,.042],[.089,-.151],[.081,-.283]],0,0,.011,.018,.005)
   line(edge,chrome,[[.003,-.465,.02],[.104,-.329,.035],[.139,-.139,.041],[.117,.019,.039]],.008)
  }
  line(p,steel,[[0,-.121,.013],[0,.026,.019],[0,.12,.07],[0,.194,.075]],.033)
  const q=G(p,0,0,.075)
  lathe(q,wine,0,0,0,[[0,.138],[.054,.138],[.065,.195],[.057,.343],[.082,.405],[.078,.453],[.048,.486],[0,.489]])
  C(q,brass,0,.154,0,.067,.073)
  band(q,gilt,0,.415,0,.082,.009)
  daisy(q,0,.31,.061,.039)
 })
}
