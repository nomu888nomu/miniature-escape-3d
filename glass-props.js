'use strict'
// All drivers are modelled with their working end at the origin.
// +Z runs to the handle. Only the inventory tilts them for display.
function marineKeys(define=item){
 function key(p,c,star){
  const q=G(p,-.512,0,0);q.rotation.y=pi/2
  D(q,c,0,0,.37,.043,.738)
  for(const z of [.286,.32,.635,.704])D(q,c,0,0,z,.069,.022)
  B(q,c,0,-.053,.097,.058,.132,.157,.008)
  for(const z of [.043,.142])B(q,c,0,-.113,z,.056,.056,.043,.009)
  const bow=G(q,0,0,.855);bow.rotation.y=-pi/2
  ring(bow,c,0,0,0,.157,.038)
  for(const j of [-1,1])A(bow,c,0,j*.153,0,.051)
  if(star)marineMark(bow,2,0,0,0,.121,c)
  else{D(bow,0x347d75,0,0,0,.088,.051);ring(bow,c,0,0,.014,.094,.017)}
 }
 define('passKey','港の鍵|Harbor key',p=>key(p,brass,false))
 define('exitKey','灯台の鍵|Lighthouse key',p=>key(p,0xd5e2ed,true))
}
function driverPose(a){
 const q=a.children[0];q.rotation.set(0,0,0);q.position.set(0,0,0)
}
function fitDoor(id){
 // The bit must pass beyond the escutcheon before the key can turn.
 const socket=doors[id].hole
 Object.assign(S[id],{tilt:.288,along:S[id].p.rotation.y+(S[id].p.rotation.y?-.682:.682)})
 return {anchor:socket,pose:driverPose,scale:.856,delay:164,frames:[[.322],[.004],[-.219],[-.219,-pi/2]]}
}

function closeView(at,id,root,size,tilt){
 clue(at,root,size,tilt)
 details[id].interactive=true
 root.userData.focus=id
}
function marineItems(){
 const fir=0x196252,evergreen=0x245240,duck=0x4777ae,malachite=0x347f69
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
  marineMark(badge,0,0,0,.025,.094,ivory)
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
 item('can','水差し|Water jug',p=>wateringCan(p,false))
 item('fullCan','水の入った水差し|Full water jug',p=>wateringCan(p,true))
 item('rag','磨き布|Polishing cloth',p=>{
  for(let j=0;j<3;j++){
   const fold=G(p,0,0,(j-1)*.057);fold.rotation.z=(1-j)*.133
   B(fold,[0x7aa0ad,0x86b2c3,0xa6d4de][j],0,0,0,.791,.614,.074,.038)
   for(const x of [-.312,.312])B(fold,ivory,x,0,.036,.036,.593,.006)
   for(let i=0;i<19;i++)B(fold,ivory,(i-9)*.039,-.315,0,.021,.073,.027)
  }
  daisy(p,.208,-.186,.101,.076)
 })


 marineKeys()
 item('flag','三角旗|Pennant',p=>{
  solid(p,ruby,[[-.437,.206],[.467,.02],[-.437,-.19]],0,0,-.026,.052)
  B(p,white,-.291,0,.004,.062,.326,.065)
  for(let y of [-.136,.154])ring(p,g,-.448,y,.011,.051,.018).rotation.x=pi/2
 })
 item('cord','帆綱|Rigging cord',p=>{
  for(let j=-2;j<=2;j++)ring(p,oak,j*.053,0,j*.044,.336,.03).scale.x=.779
  B(p,blue,0,.321,0,.308,.144,.317,.041)
  line(p,oak,[[.312,-.061,.091],[.41,-.19,.186],[.378,-.39,.153]],.029)
 })
 const thread=p=>{
  line(p,wal,[[-.409,-.468,.057],[.394,.456,.057],[.394,-.471,.057],[-.409,-.468,.057]],.017)
  for(const [x,y] of [[-.359,-.442],[.371,-.441],[.37,.38]])ring(p,brass,x,y,.063,.036,.011)
 }
 const cotton=p=>{
  solid(p,ivory,[[-.415,-.489],[.409,.476],[.409,-.489]],0,0,-.019,.038)
  solid(p,0x387695,[[-.301,-.389],[-.211,-.276],[.352,-.276],[.352,-.389]],0,0,.018,.011,.002)
  marineMark(p,0,.149,-.061,.044,.117,0xca5242)
 }
 const rail=p=>{
  C(p,oak,0,-.485,.016,.026,.929).rotation.z=pi/2
  for(const j of [-1,1])A(p,brass,j*.441,-.485,.013,.036)
 }
 item('cloth','帆布|Sailcloth',cotton)
 item('rigged','綱を通した帆布|Laced sail',p=>{cotton(p);thread(p)})
 item('spar','帆の横棒|Wooden spar',p=>rail(G(p,0,.485,0)))
 item('sail','大きな帆|Mainsail',p=>{cotton(p);thread(p);rail(p)})
 for(const cloud of [true,false])item(cloud?'cloudy':'globe',cloud?'くもったガラス玉|Cloudy glass ball':'磨いたガラス玉|Crystal globe',p=>{
  A(p,cloud?0x9daeb5:0x3bb8d3,0,0,0,.394)
  if(cloud){
   for(let i=0;i<27;i++){
    const t=2.4*i,r=.326*Math.sqrt(i/27)
    A(p,i%2?0xb4c3bd:0xd2d3bf,r*Math.cos(t),r*Math.sin(t),Math.sqrt(.154-r*r),.085,.056,.037)
   }
  }else{
   A(p,white,-.125,.234,.295,.124,.06,.035).rotation.z=.612
   A(p,0xd3f7ff,-.257,.107,.29,.047)
   A(p,0x6be6f7,.15,-.19,.309,.085,.046,.026)
  }
 })
 item('wheel','蛇口のハンドル|Tap handle',p=>{
  ring(p,ruby,0,0,0,.348,.061)
  for(let j=0;j<5;j++){
   const q=G(p);q.rotation.z=j*pi/2.5
   B(q,ruby,0,.189,0,.081,.302,.083)
   A(q,ruby,0,.355,0,.071)
  }
  D(p,brass,0,0,0,.129,.146)
  B(p,ink,0,0,.073,.107,.107,.022,.013)
 })
 item('windKey','ぜんまい巻き|Winding key',p=>{
  const q=G(p,0,-.417,0);q.rotation.x=-pi/2
  B(q,brass,0,0,.181,.107,.107,.362,.009)
  D(q,gilt,0,0,.423,.076,.234)
  for(const z of [.266,.474])D(q,brass,0,0,z,.112,.064)
  for(const j of [-1,1]){
   B(q,brass,j*.129,0,.614,.253,.079,.117)
   ring(q,brass,j*.217,0,.627,.18,.051)
  }
  D(q,fir,0,0,.617,.104,.193)
 })
 function star(p){
  polygon(p,butter,0,0,-.044,.46,5,.559)
  polygon(p,0xe1712d,0,0,-.011,.377,5,.517)
  for(let i=0;i<5;i++){
   let q=G(p);q.rotation.z=i*pi/2.5
   for(let j=0;j<3;j++)A(q,ivory,0,.117+j*.069,.026,.027)
  }
 }
 item('star','ヒトデの飾り|Starfish',star)
 item('float','ヒトデ付きの浮き|Starfish float',p=>{
  D(p,cork,0,0,-.058,.443,.209)
  ring(p,g,0,0,.035,.404,.019)
  star(G(p,0,0,.097))
 })
 item('film','穴のあいた夜空の板|Perforated sky panel',p=>skyStencil(p,.43))
 const cell=p=>{
  C(p,ink,0,0,0,.12,.792).rotation.z=pi/2
  C(p,copper,.25,0,0,.122,.263).rotation.z=pi/2
  for(let j of [-1,1])C(p,steel,j*.391,0,0,.114,.035).rotation.z=pi/2
  C(p,steel,.427,0,0,.05,.062).rotation.z=pi/2
 }
 item('cell','乾電池|Battery',cell)
 function lamp(p,full){
  B(p,sea,0,0,.007,.911,.677,.228,.07)
  rim(p,0,0,.135,.898,.676,.053,.07,brass)
  D(p,brass,0,0,.141,.242,.069)
  D(p,ink,0,0,.185,.212,.029)
  A(p,full?lemon:0xbcd3ca,0,0,.198,.163,.163,.077)
  const rear=G(p);rear.rotation.y=pi
  B(rear,ink,0,-.079,.124,.784,.254,.025)
  rim(rear,0,-.079,.194,.897,.312,.037,.158,brass)
  for(let j=-1;j<2;j++)B(rear,wal,j*.213,.187,.115,.147,.037,.032)
  for(let i=0;i<4;i++)ring(rear,steel,-.375+.017*i,-.079,.181,.06,.008).rotation.y=pi/2
  B(rear,copper,.349,-.079,.18,.033,.174,.083)
  if(full){const b=G(rear,0,-.079,.202);b.scale.setScalar(.736);cell(b)}
 }
 item('lamp','窓の照明|Window light',p=>lamp(p,false))
 item('powered','電池入りの照明|Powered light',p=>lamp(p,true))
}
function marineMark(p,k,x,y,z,r,c){
 const a=G(p,x,y,z);a.scale.setScalar(r)
 if(k===0){
  for(let j=-2;j<=2;j++){
   const blade=G(a,0,-.649,0);blade.rotation.z=j*.415
   A(blade,c,0,.783,0,.27,.803,.108)
  }
  B(a,c,0,-.644,0,.66,.247,.173)
 }else if(k===1){
  A(a,c,-.193,0,0,.766,.524,.117)
  solid(a,c,[[.291,0],[.88,.52],[.88,-.52]],0,0,-.05,.107)
 }else if(k===2)polygon(a,c,0,0,0,.986,5,.474)
 else for(const y of [-.259,.259])line(a,c,[[-.881,y-.107,0],[-.46,y+.184,0],[0,y-.142,0],[.481,y+.178,0],[.877,y-.104,0]],.133)
 return a
}
