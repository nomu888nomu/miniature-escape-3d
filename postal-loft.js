'use strict'
function mailLoft(i=1){
 const navy=0x1a3b51, spruce=0x23655d, foam=0xd5f1ef, azure=0x3285aa, lake=0x83cadd,
  iron=0x3d4154, honey=0xeaaa52, rope=0xffcb84, coral=0xc94947, orange=0xf3754f
 function cloud(p,x,y,z,s){
  const q=G(p,x,y,z);q.scale.setScalar(s)
  for(let k=-1;k<=1;k++)A(q,white,k*.269,k?0:.093,0,k?.23:.249,k?.13:.203,.058)
 }
 function carving(p,d,w){
  for(let k of [-1,1]){
   B(p,oak,k*(w/2-.082),1.408,.626,.117,.474,.069)
   for(let j=0;j<3;j++){
    const y=.242+j*.064
    A(d,iv,k*(w/2-.569+.062*j),y,.731,.122-j*.008,.027,.018).rotation.z=.079*k
   }
  }
  B(p,oak,0,1.878,.002,w+.134,.077,1.439,.036)
  B(p,brass,0,1.806,.003,w+.111,.042,1.412,.018)
 }
 // Each balloon panel follows the sewn seam at its edges and bows out in the middle.
 function silk(p){
  const panels=12, rows=21, cols=7
  function at(t,a,b){
   const width=(.208*(1-t)**5+Math.sin(pi*t)**.752*(.733+.428*t))*(1+.037*Math.sin(pi*b))
   return [width*Math.cos(a),t*2.074,width*Math.sin(a)]
  }
  for(let k=0;k<panels;k++){
   const points=[],index=[]
   for(let u=0;u<=rows;u++)for(let v=0;v<=cols;v++){
    points.push(...at(u/rows,2*pi*(k+v/cols)/panels,v/cols))
    if(u<rows&&v<cols){
     const a=u*(cols+1)+v,b=a+cols+1
     index.push(a,b,b+1,a,b+1,a+1)
    }
   }
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(points,3))
   geo.setIndex(index);geo.computeVertexNormals()
   mesh(p,geo,k%2?(k%4===1?coral:orange):iv,0,0,0)
   const arc=Array.from({length:17},(_,j)=>at(.312+.089*(2*j/16-1)**2,2*pi*(k+j/16)/panels,j/16))
   line(p,honey,arc,.018)
   A(p,brass,...arc[0],.041)
   if(k%2===0)line(p,rope,Array.from({length:13},(_,j)=>at(.401*j/12,2*pi*k/panels,0)),.011)
  }
  for(let y of [0,.102])band(p,brass,0,y,0,.224+y*2.25,.026)
  C(p,navy,0,-.039,0,.221,.12,.178)
  C(p,g,0,2.083,0,.104,.075);A(p,g,0,2.138,0,.051)
 }
 // Balloon, wicker mail gondola, escapement and launch rail.
 {
  const [a,d]=cabinet(i,'flight','気球の発着台|Balloon dock',-3.632,-1.103,pi/2,2.84,azure,'flagLock')
  carving(a,d,2.84);Object.assign(S.flight,{y:2.562,size:6.278,tilt:.589,offset:.378})
  for(const j of [-1,1]){
   B(a,navy,1.188*j,2.016,-.029,.295,.203,.921,.065)
   B(a,brass,1.188*j,2.124,-.029,.248,.034,.876)
  }
  B(a,navy,0,1.997,.188,1.449,.162,.947,.063)
  B(a,brass,0,2.081,.188,1.394,.051,.885,.025)
  B(a,wal,0,2.116,.188,1.271,.033,.785,.014)
  part(a,'keyShelf',0,2.133,.188)
  const craft=show(G(a,0,2.137,.189),()=>!f.launched)
  react(()=>craft.position.y=2.137+(temp.rise||0))
  silk(G(craft,0,1.23,.145))
  const basket=part(craft,'basket')
  B(basket,taupe,0,.049,0,1.255,.096,.752)
  for(const j of [-1,1]){
   B(basket,wood,j*.591,.212,0,.071,.386,.719)
   B(basket,wood,0,.212,j*.336,1.188,.386,.071)
   for(let k=0;k<5;k++){
    B(basket,k%2?oak:honey,0,.093+k*.063,j*.373,1.22,.052,.037)
    B(basket,k%2?oak:honey,j*.625,.093+k*.063,0,.037,.052,.743)
   }
   for(let k=0;k<7;k++)B(basket,oak,(k-3)*.153,.22,j*.397,.038,.359,.031)
   B(basket,wal,0,.412,j*.353,1.327,.064,.108)
   B(basket,wal,j*.607,.412,0,.108,.064,.698)
   for(let s of [-1,1]){
    C(basket,brass,j*.596,.248,s*.343,.067,.404)
    line(craft,wal,[[j*.591,.451,s*.343],[j*.315,.942,s*.126+.097],[j*.136,1.174,s*.096+.145]],.018)
   }
  }
  hitbox(basket,0,.343,.43,.997,.546)
  const parcel=show(G(basket,0,.405,0),()=>f.cargo)
  B(parcel,sand,0,0,0,.684,.519,.442,.035)
  B(parcel,coral,0,0,0,.081,.536,.46)
  B(parcel,coral,0,0,0,.694,.536,.067)
  for(const j of [-1,1])A(parcel,coral,j*.068,.298,0,.089,.04,.05).rotation.z=.34*j
  const prop=part(craft,'propPin',.887,.604,.089)
  C(prop,navy,0,-.211,0,.048,.386).rotation.z=-.692
  D(prop,navy,0,0,0,.165,.226);D(prop,g,0,0,.114,.121,.038);D(prop,steel,0,0,.213,.056,.172)
  hitbox(prop,0,0,.318,.525,.526)
  const blades=show(G(prop,0,0,.224),()=>f.propIn)
  react(()=>blades.rotation.z=.677+(temp.propTurn||0))
  for(const j of [-1,1]){
   A(blades,coral,j*.225,0,0,.231,.091,.043)
   A(blades,iv,j*.361,0,.031,.033,.06,.018)
  }
  D(blades,brass,0,0,.037,.101,.136)
  const spring=part(a,'spring',-1.097,2.382,.286)
  B(spring,navy,0,-.115,-.193,.511,.585,.482,.092)
  D(spring,g,0,0,.031,.221,.069);ring(spring,oak,0,0,.08,.163,.022)
  B(spring,ink,0,0,.072,.129,.129,.017,.008)
  hitbox(spring,0,0,.088,.559,.577)
  const bow=show(G(spring),()=>f.wound)
  D(bow,brass,0,0,.144,.062,.281)
  for(const j of [-1,1])ring(bow,brass,j*.088,.047,.288,.097,.036)
  const lever=part(a,'flyLever',1.061,2.14,.411)
  B(lever,navy,0,-.033,.058,.36,.156,.359,.04)
  B(lever,brass,0,0,.063,.294,.111,.285)
  const grip=G(lever)
  react(()=>grip.rotation.x=f.launched?.23:.949)
  C(grip,steel,0,.179,0,.039,.315);A(grip,coral,0,.362,0,.113)
  hitbox(lever,0,.098,.245,.484,.4,.361)
 }


 // The same row carries two unrelated clues: the beak direction and the bird size.
 {
  const [a,d]=cabinet(i,'roost','小鳥の窓辺|Bird window',-.884,-3.628,0,3.459,spruce,'countLock')
  carving(a,d,3.459);Object.assign(S.roost,{y:2.393,size:5.956,tilt:.442,offset:.371})
  const w=G(a,0,3.648,-.52)
  for(const [r,c,z] of [[1.717,wal,0],[1.657,iv,.031],[1.601,honey,.067],[1.567,lake,.098]]){
   const arch=Array.from({length:43},(_,k)=>[r*Math.cos(pi*k/42),r*.89*Math.sin(pi*k/42)])
   solid(w,c,[[-r,-1.631],[r,-1.631],...arch],0,0,z,.057,.009)
  }
  cloud(w,.473,.931,.182,1.261);cloud(w,-.87,.73,.182,.808)
  cloud(w,.979,-.673,.182,.62);cloud(w,-.642,-.262,.182,.93)
  for(const j of [-1,1]){
   B(w,iv,1.569*j,-.851,.107,.084,1.701,.237)
   B(w,oak,1.61*j,-.901,.172,.079,1.843,.163)
  }
  B(w,oak,0,-1.597,.169,3.37,.155,.452)
  const birds=clue('roost',part(a,'flock',0,3.713,-.031),3.534)
  B(birds,wal,0,-.346,0,3.249,.039,.042)
  for(const j of [-1,1]){
   B(birds,brass,j*1.586,-.346,-.143,.087,.079,.411)
   A(birds,g,j*1.586,-.346,.063,.058)
  }
  const flock=show(G(birds),()=>f.fed)
  hitbox(flock,0,.053,.213,3.175,.791)
  for(const [index,dir] of [-1,1,1,-1,1,-1,-1].entries()){
   const p=G(flock,(index-3)*.439,-.329,0)
   p.scale.setScalar([.526,1,.746,1,.526,.746,.526][index])
   for(const j of [-1,1]){
    C(p,honey,.045*j,.049,0,.018,.098);A(p,brass,.045*j,.009,.017,.031,.024,.038)
   }
   A(p,navy,-dir*.135,.187,0,.038,.098,.04).rotation.z=-dir*.91
   A(p,0x276384,-dir*.013,.203,0,.149,.152,.133)
   A(p,iv,dir*.048,.201,.06,.101,.134,.084)
   A(p,navy,dir*.018,.358,.015,.138,.139,.121)
   A(p,linen,dir*.055,.329,.098,.092,.068,.039)
   A(p,ink,dir*.068,.372,.124,.03)
   A(p,white,dir*.076,.382,.15,.011)
   solid(p,0xffa51c,[[.119*dir,.381],[.24*dir,.338],[.12*dir,.311]],0,0,.014,.068)
   A(p,0x397b91,-.058*dir,.208,.094,.085,.132,.052).rotation.z=-dir*.761
   A(p,lake,-.064*dir,.225,.141,.038,.072,.019).rotation.z=-dir*.761
  }
  // Small roofed nesting boxes flank the seed tray.
  for(const j of [-1,1]){
   const h=G(a,j*1.068,1.921,-.108)
   solid(h,j===1?sand:0xffdf9f,[[-.37,0],[.37,0],[.37,.51],[0,.884],[-.37,.51]],0,0,-.21,.468)
   for(const l of [-1,1])B(h,coral,l*.214,.702,0,.675,.084,.684).rotation.z=-l*.781
   D(h,wal,0,.399,.276,.141,.048);ring(h,oak,0,.399,.312,.15,.021)
   D(h,oak,0,.181,.369,.038,.256)
  }
  const feeder=part(a,'feeder',0,2.004,.286)
  C(feeder,oak,0,-.053,0,.416,.067)
  C(feeder,sand,0,0,0,.483,.091,.411);band(feeder,oak,0,.048,0,.446,.044)
  const seed=show(G(feeder),()=>f.fed)
  for(let k=0;k<38;k++){
   const u=k*2.4,r=.057*Math.sqrt(k)
   A(seed,k%2?honey:wal,r*Math.cos(u),.135-r*.207,r*Math.sin(u),.041,.034,.073).rotation.y=u
  }
  hitbox(feeder,0,.041,0,1,.233,.834)
 }
 {
  const [a,d]=cabinet(i,'beacon','岬の模型|Cape model',-3.63,3.154,pi/2,2.483,0xc3564b,'sizeLock')
  carving(a,d,2.483);Object.assign(S.beacon,{y:2.456,size:5.834,tilt:.598,offset:.325})
  const coast=clue('beacon',part(a,'village',0,3.729,-.235),2.784)
  B(coast,wal,0,.037,-.324,2.397,2.588,.162,.081)
  B(coast,navy,0,.037,-.239,2.263,2.448,.06)
  for(let j=0;j<19;j++){
   const x=1.04*Math.cos(j*9),y=.344+.751*Math.abs(Math.sin(j*2.416))
   A(coast,iv,x,y,-.199,.018)
  }
  cloud(coast,-.797,.904,-.159,.509);cloud(coast,.838,1.049,-.159,.44)
  B(coast,spruce,0,-.402,.05,2.357,.167,.558)
  for(const j of [-1,0,1]){
   const p=G(coast,j*.707,-.322,.083)
   const count=[4,2,3][j+1],h=.93
   C(p,white,0,h/2,0,.149,h,.254)
   for(let u=0;u<count;u++){
    const y=(u+.5)/count*h,r=.254-.105*y/h
    C(p,0xd23748,0,y,0,r-.002,.113,r+.01)
   }
   C(p,ink,0,h+.032,0,.237,.072)
   C(p,0xf7ce7f,0,h+.178,0,.142,.216)
   for(let x of [-.142,0,.142])C(p,wal,x,h+.176,Math.sqrt(.144**2-x*x),.017,.239)
   C(p,coral,0,h+.351,0,.025,.176,.244);A(p,g,0,h+.451,0,.035)
  }
  const seven='1011001'
  for(let j=0;j<7;j++){
   const q=G(coast,(j-3)*.312,-.705,.075)
   B(q,j%2?iv:linen,0,-.048,0,.298,.481,.321)
   C(q,taupe,0,.213,0,.036,.167,.235).rotation.y=pi/4
   B(q,wal,0,-.073,.161,.204,.266,.036)
   const glass=B(q,navy,0,-.071,.179,.166,.228,.034)
   if(seven[j]==='1'){
    show(glass,()=>!f.lit)
    show(B(q,lemon,0,-.071,.179,.166,.228,.036),()=>f.lit)
   }
   B(q,oak,0,-.014,.204,.162,.024,.016)
  }
  B(coast,azure,0,-1.027,.043,2.363,.125,.518)
  hitbox(coast,0,.069,.377,2.277,2.211)
  const base=part(a,'socket',.658,1.997,.392)
  C(base,navy,0,-.017,0,.386,.129);band(base,g,0,.037,0,.331,.037)
  B(base,coal,0,.051,0,.442,.031,.221)
  const lamp=show(G(base,0,.407,0),()=>f.lit)
  lamp.scale.setScalar(.659);items.workingLamp.build(lamp)
  hitbox(base,0,.122,0,.844,.342,.712)
  part(a,'cellShelf',-.627,1.917,.438)
 }

 // A step-through bicycle with a carrier, woven front basket and a hinged leather pannier.
 {
  const a=spot(i,'bike','郵便自転車|Postal bike',1.058,1.793,.551,1.17,4.613,.68)
  shade(a,0,.016,.171,5.527,1.97)
  const frame=0x31acc3,tire=0x293144,hide=0x994632
  for(const j of [-1,1]){
   const wheel=G(a,j*1.147,.702,0)
   ring(wheel,tire,0,0,0,.633,.069)
   ring(wheel,iv,0,0,0,.596,.041)
   ring(wheel,steel,0,0,0,.551,.028)
   for(let k=0;k<16;k++)B(wheel,steel,0,0,0,.014,1.091,.014).rotation.z=pi*k/16
   D(wheel,navy,0,0,0,.091,.237);D(wheel,g,0,0,.125,.048,.049)
   line(wheel,frame,Array.from({length:21},(_,k)=>[.758*Math.sin(.139*k-1.39),.758*Math.cos(.139*k-1.39),0]),.046)
  }
  const tube=(points,r=.054,c=frame)=>line(a,c,points,r)
  for(const j of [-1,1]){
   tube([[-1.15,.698,.099*j],[-.079,.665,.099*j],[-.411,1.508,.099*j],[-1.15,.698,.099*j]],.045)
   tube([[1.147,.7,.097*j],[1.02,1.019,.104*j],[.868,1.478,.051*j]],.05)
  }
  tube([[-.076,.666,0],[.45,.808,0],[.896,1.373,0]],.089)
  tube([[-.261,1.098,0],[.276,1.076,0],[.84,1.524,0]],.04)
  tube([[-.073,.686,0],[-.49,1.705,0]])
  tube([[.994,1.192,0],[.733,1.816,0]],.072)
  tube([[.791,1.683,0],[.692,1.988,0]],.041,steel)
  tube([[.462,2.047,-.459],[.631,1.94,-.33],[.692,1.987,0],[.641,1.94,.33],[.46,2.047,.453]],.034,steel)
  for(const j of [-1,1]){
   tube([[.541,2,j*.406],[.343,2.106,j*.493]],.059,wal)
   B(a,wal,.15*j-.08,.693+j*.151,j*.214,.159,.063,.125)
  }
  C(a,g,.599,2.055,.28,.083,.058);A(a,honey,.599,2.074,.28,.081,.057,.081)
  D(a,navy,-.06,.704,.111,.212,.042);ring(a,g,-.06,.704,.15,.166,.016)
  line(a,iron,[[-1.147,.701,-.215],[-1.147,.713,.027],[-.805,.027,.406],[-.767,.029,.479]],.037)
  A(a,wal,-.44,1.737,0,.304,.106,.227);A(a,wal,-.241,1.743,0,.256,.074,.131)
  const basket=G(a,1.362,1.527,0)
  B(basket,wal,0,0,0,.674,.096,.547)
  for(let k=0;k<7;k++){
   let y=.05+k*.082,w=.652+y*.301,d=.514+y*.235
   for(let j of [-1,1]){
    B(basket,k%2?oak:honey,0,y,j*d/2,w,.078,.079)
    B(basket,k%2?oak:honey,j*w/2,y,0,.08,.078,d)
   }
  }
  for(let j of [-1,1]){
   B(basket,wal,0,.63,j*.329,.921,.108,.133,.045)
   B(basket,wal,j*.412,.63,0,.124,.108,.648,.045)
   for(let x=-2;x<=2;x++)B(basket,rope,x*.139,.307,j*.326,.034,.602,.034).rotation.x=j*.113
  }
  B(basket,oak,0,.223,0,.67,.073,.539)
  B(a,wal,-1.252,1.568,0,1.013,.101,.516)
  B(a,brass,-1.254,1.625,0,1.04,.021,.497)
  part(a,'bikeRack',-1.255,1.637,-.064).rotation.z=-.677
  B(a,wal,-1.17,1.548,.275,.898,.094,.19)
  const bag=G(a,-1.17,.817,.664)
  B(bag,hide,0,.052,0,1.061,.104,.614)
  B(bag,sand,0,.109,0,.912,.019,.489)
  part(bag,'bagShelf',0,.118,0)
  for(const j of [-1,1]){
   B(bag,hide,j*.494,.307,0,.088,.623,.576)
   B(bag,hide,0,j===1?.247:.303,j*.294,1.033,j===1?.498:.613,.076)
   B(bag,taupe,.359*j,.237,.337,.102,.46,.027)
  }
  const flap=part(bag,'bagFlap',0,.619,-.285)
  B(flap,taupe,0,.043,.304,1.129,.084,.738,.042)
  B(flap,wal,0,-.048,.668,1.112,.195,.063,.029)
  B(flap,oak,0,-.114,.711,.202,.318,.057)
  const buckle=part(flap,'buckle',0,-.181,.759)
  rim(buckle,0,0,0,.268,.21,.043,.062,g)
  B(buckle,brass,0,0,.034,.041,.149,.02)
  hitbox(buckle,0,0,.042,.45,.36)
  togglePart(flap,'rotation','x',0,-1.201,'unbuckled')
 }
 door(i,'exit',2.964,false,0x337a86)
}
