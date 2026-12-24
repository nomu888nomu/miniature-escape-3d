'use strict'
const $=s=>document.querySelector(s), T=THREE
const stages=[],scene=new T.Scene(),cam=new T.OrthographicCamera(-4,4,4,-4,.1,96)
const cv=$('#scene'),renderer=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true})
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
scene.add(new T.HemisphereLight(0xfff6ef,0xffe4e1,1.876))
const sun=new T.DirectionalLight(0xfff7ef,1.82);sun.position.set(4,9,5);scene.add(sun);sun.castShadow=true;sun.shadow.mapSize.set((innerWidth<500?1024:2048),(innerWidth<500?1024:2048));Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8});sun.shadow.bias=-.0003;sun.shadow.normalBias=.014
const mats={},geos={},sphere=new T.SphereGeometry(1,24,16),cube=new T.BoxGeometry(),red=0xd54429,butter=0xffb42f,wood=0x914728,dark=0x47261f,mint=0x298e83,white=0xfff9ed
function put(p,o,x,y,z){p.add(o);o.position.set(x,y,z);return o}
function group(p,x=0,y=0,z=0,id){let o=put(p,new T.Group(),x,y,z);o.name=id||'';return o}
function mesh(p,g,c,x,y,z){let o=put(p,new T.Mesh(g,mats[c]??=new T.MeshStandardMaterial({color:c})),x,y,z);o.castShadow=o.receiveShadow=true;return o}
function ball(p,c,x,y,z,w,h=w,d=w){let o=mesh(p,sphere,c,x,y,z);o.scale.set(w,h,d);return o}
function box(p,c,x,y,z,w,h,d,r=.025){
 r=Math.min(r,w/2,h/2,d/2);let k=[w,h,d,r]
 if(!geos[k]){
 let g=new T.BoxGeometry(w,h,d,4,4,4),a=g.attributes.position,n=g.attributes.normal,v=new T.Vector3(),lim=new T.Vector3(w/2-r,h/2-r,d/2-r),lo=lim.clone().negate()
 for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i);let q=v.clone().clamp(lo,lim);v.sub(q).normalize();n.setXYZ(i,v.x,v.y,v.z);q.addScaledVector(v,r);a.setXYZ(i,q.x,q.y,q.z)}
 geos[k]=g}
 return mesh(p,geos[k],c,x,y,z)
}
function rod(p,c,x,y,z,r,h,b=r){let k='r'+[r,h,b];return mesh(p,geos[k]??=new T.CylinderGeometry(r,b,h,24),c,x,y,z)}
function shade(p,x,y,z,w,d){
 let a=document.createElement('canvas');a.width=a.height=128;let ctx=a.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#64290080');g.addColorStop(1,'#64290000');ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
 let s=put(p,new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:new T.CanvasTexture(a),transparent:true,depthWrite:false})),x,y,z);s.rotation.x=-Math.PI/2
}
function disc(p,c,x,y,z,r,h=.07){rod(p,c,x,y,z,r,h).rotation.x=Math.PI/2}
const world=group(scene),pi=Math.PI,g=0xf8b745,n=0x233e51,o=0xbf703b,B=box,A=ball,D=disc,G=group,C=rod,iv=0xffdea0,steel=0xaac3c7,blue=0x387ab1,rose=0xde573d,wal=0x643727,sea=0x216d70
const L=0x276d82,ink=0x192d41,copper=0xd4773b,brass=0xf4b955,cream=0xffe5ad,sky=0x74c5cc,plum=0x644572,jade=0x379c94,taupe=0x965534,lemon=0xffca27
let S,P,rooms,items,steps,f,temp,details,locks,doors,motions,reactors,roomNames,tools,held,roomIndex=0,stage=0,view='',zoom='',sel='',preview='',other='',spin=0,opened='',busy=false
const rays=new T.Raycaster()
function part(p,id,x=0,y=0,z=0){return P[id]=G(p,x,y,z,id)}
function ring(p,c,x,y,z,r,t){return mesh(p,new T.TorusGeometry(r,t,8,36),c,x,y,z)}
function hitbox(p,x,y,z,w,h,d=.026){put(p,new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({visible:false})),x,y,z)}
function solid(p,c,xy,x,y,z,d=.04,b=.008){
 let path=new T.Shape();xy.forEach(([u,v],i)=>path[i?'lineTo':'moveTo'](u,v));path.closePath()
 let geo=new T.ExtrudeGeometry(path,{depth:d,bevelThickness:b,bevelSize:b,bevelSegments:2})
 return mesh(p,geo,c,x,y,z)}
function polygon(p,c,x,y,z,r,N=5,ratio=.47){
 return solid(p,c,Array.from({length:N*2},(_,j)=>{let a=pi*j/N,k=j%2?r*ratio:r;return [Math.sin(a)*k,Math.cos(a)*k]}),x,y,z,.028,.006)}
function shape(p,c,x,y,z,r,j){
 if(j===0)D(p,c,x,y,z,r*.858,.052)
 if(j===1)solid(p,c,[[0,r],[-r,-r*.76],[r,-r*.76]],x,y,z-.02)
 if(j===2)B(p,c,x,y,z,r*1.495,r*1.495,.051,.014)
 if(j===3)polygon(p,c,x,y,z-.022,r*1.048)}
function line(p,c,points,r=.027){
 let curve=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)))
 return mesh(p,new T.TubeGeometry(curve,Math.max(10,points.length*4),r,8,false),c,0,0,0)}
function lathe(p,c,x,y,z,profile){
 return mesh(p,new T.LatheGeometry(profile.map(v=>new T.Vector2(...v)),36),c,x,y,z)}
function band(p,c,x,y,z,r,t=.025){ring(p,c,x,y,z,r,t).rotation.x=pi/2}
function spot(i,id,name,x,z,a,y,size,tilt=.27){
 let p=G(rooms[i],x,0,z,id);p.rotation.y=a
 S[id]={p,name,i,y,size,tilt};return p}
function detail(at,id,p,x,y,z,size,tilt=.085){
 let node=G(p,x,y,z);details[id]={at,node,size,tilt};return node}
function rim(p,x,y,z,w,h,t,d,c){
 for(let j of [-1,1]){B(p,c,x,y+j*(h-t)/2,z,w,t,d);B(p,c,x+j*(w-t)/2,y,z,t,h-2*t,d)}}
function foot(p,x,z,c=wal){lathe(p,c,x,0,z,[[0,.015],[.106,.015],[.119,.064],[.08,.15],[.128,.212],[.115,.3],[0,.3]]);band(p,g,x,.096,z,.093,.017)}
function finishMap(type){
 let a=document.createElement('canvas');a.width=a.height=512;let b=a.getContext('2d')
 b.fillStyle='#fff';b.fillRect(0,0,512,512)
 if(type==='weave'){
 for(let i=0;i<512;i+=4){b.fillStyle='#85462614';b.fillRect(i,0,1,512);b.fillRect(0,i,512,1)}
 }else{
 for(let i=0;i<252;i++){b.beginPath();b.strokeStyle=i%7?'#81492d0f':'#602b1722';b.lineWidth=1.4+i%3*.4
 for(let x=0;x<=512;x+=3)b.lineTo(x,i*2.08+Math.sin(x*.022+i*.049)*6.7+Math.sin(x*.008-i*.19)*4.3+Math.cos(x*.069+i*.162)*1.22);b.stroke()}
 }
 let m=new T.CanvasTexture(a);m.colorSpace=T.SRGBColorSpace;m.anisotropy=4;return m}
let grain=finishMap('wood'),weave=finishMap('weave')

const lilac=0xad85bd,pink=0xe7a4b9,linen=0xffeddc,sage=0x729884,oak=0xc58a58,sand=0xedc89e,leaf=0x437558,berry=0xb64360,clay=0xbf6046,coal=0x3e3240
const palette=[0xce4057,0xf1b532,0x449562,0x4281ca]
function texture(c,type,u=1,v=1){
 let a=document.createElement('canvas');a.width=a.height=512
 let b=a.getContext('2d');b.fillStyle='#'+c.toString(16).padStart(6,'0');b.fillRect(0,0,512,512)
 function dot(x,y,r,h,angle,col){b.fillStyle=col;b.beginPath();b.ellipse(x,y,r,h,angle,0,pi*2);b.fill()}
 if(type==='tile'||type==='brick'||type==='panel'){
  for(let i=0;i<4;i++){
   if(type!=='panel'){b.fillStyle='#fffdf286';b.fillRect(0,i*128,512,5)}
   for(let j=0;j<4;j++){let x=j*128+(type==='brick'&&i%2?64:0);b.fillStyle='#5c321622';b.fillRect(x,i*128,6,128);b.fillStyle='#fffefd70';b.fillRect(x+6,i*128,4,128)}}}
 if(type==='stripe')for(let j=0;j<512;j+=128){b.fillStyle='#fff2e3';b.fillRect(j,0,57,512);b.fillRect(j+64,0,4,512)}
 if(type==='dots')for(let y=0;y<8;y++)for(let x=0;x<8;x++)dot(16+64*x+32*(y%2),24+64*y,8,8,0,'#fff8ed')
 if(type==='flora'||type==='rose'){
 let rose=type==='rose'
 for(let [x,y] of [[124,130],[380,386]]){
 for(let j=0;j<7;j++){
 let t=j*2.4,dx=Math.cos(t),dy=Math.sin(t)
 for(let i=0;i<4;i++)dot(x+dx*(36+18*i),y+dy*(36+18*i),16,6,t+(i%2?.58:-.58),rose?'#769165':'#e3ddeb9a')
 }
 for(let [a,h,k] of [[21,-29,1],[-26,6,.98],[22,25,.75]]){
 for(let j=0;j<7;j++){let t=j*2*pi/7;dot(x+a+15*k*Math.cos(t),y+h+15*k*Math.sin(t),16*k,10*k,t,rose?(h==6?'#c886a4':'#e6a9bf'):'#eee1f3c9')}
 dot(x+a,y+h,9,9,0,rose?'#be7a49':'#a387bd')
 }}}
 for(let i=0;i<512;i+=3){b.fillStyle='#7740220a';b.fillRect(i,0,1,512);b.fillRect(0,i,512,1)}
 let m=new T.CanvasTexture(a);m.wrapS=m.wrapT=T.RepeatWrapping;m.repeat.set(u,v);m.colorSpace=T.SRGBColorSpace;m.anisotropy=8
 return new T.MeshStandardMaterial({map:m})}
function wrap(o,m){o.material=m;return o}
function timber(c){return mats[c]??=new T.MeshStandardMaterial({color:c,map:grain})}
for(let c of [sand,oak,wal,wood,0xba7548,0xad714a,0xc68957,0xb67b56,0xce956b])timber(c)
for(let c of [g,brass,steel])mats[c]=new T.MeshStandardMaterial({color:c,metalness:.33,roughness:.33})
function bloom(p,x,y,z,r,c=white,num=5){
 let a=G(p,x,y,z)
 for(let j=0;j<num;j++){let t=j*2*pi/num;A(a,c,Math.sin(t)*r*.6,Math.cos(t)*r*.6,0,r*.79*Math.sin(pi/num)*.8,r*.42,r*.19).rotation.z=-t}
 A(a,brass,0,0,r*.098,r*.255,r*.255,r*.185);return a}
function plant(p,x,y,z,r,col){
 let a=G(p,x,y,z);a.scale.setScalar(r)
 lathe(a,col,0,0,0,[[0,0],[.63,0],[.75,.15],[.94,1.12],[1,1.16],[1,1.36],[.85,1.38],[.79,1.12]])
 band(a,g,0,.26,0,.76,.04);band(a,g,0,1.15,0,.97,.037);C(a,wal,0,1.22,0,.855,.07)
 for(let i=0;i<13;i++){
 let q=G(a,0,1.21,0);q.rotation.y=i*2.4
 A(q,[leaf,0x74a567,0x517c52][i%3],0,.42+i%4*.152,.54,.32,.87,.098).rotation.x=.48+(i%4)*.189}
 for(let j=-1;j<=1;j++){
 let h=3.05-.46*j*j;line(a,leaf,[[0,1.22,0],[j*.41,2,.05],[j*.91,h,.03]],.04)
 bloom(a,j*.91,h,.03,.48,j?white:pink)}
 return a}
function rug(i,x,z,w,d,c){
 let a=G(rooms[i],x,.016,z);a.rotation.y=-.12
 for(let [r,k] of [[1,c],[.953,linen],[.92,c],[.88,linen]])A(a,k,0,.016*(1-r)*8,0,w*r,.026,d*r)
 for(let j=0;j<32;j++){let t=j*pi/16;A(a,c,w*.811*Math.sin(t),.038,d*.811*Math.cos(t),.054,.012,.054)}
}
function stand(a,r,h,c){
 shade(a,0,.015,0,3.42*r,3*r)
 for(let j of [-1,1])for(let k of [-1,1])C(a,c,j*r*.561,h/2,k*r*.561,.094,h,.066).rotation.z=-j*.101
 C(a,c,0,h-.074,0,r,.148);band(a,brass,0,h-.107,0,r,.022)}
function book(p,x,y,z,c,h,w=.18){
 B(p,c,x,y+h/2,z,w,h,.587,.028)
 B(p,white,x,y+h/2,z-.02,w-.053,h-.022,.542)
 for(let k of [.14,.207,.899])B(p,g,x,y+h*k,z+.293,w*.943,.028,.014)
}
function frame(p,x,y,z,w,h,col=white){
 B(p,linen,x,y,z,w,h,.099)
 rim(p,x,y,z+.071,w,h,.105,.133,col)
 rim(p,x,y,z+.117,w-.208,h-.208,.03,.053,g)}
function room(name,wall,floor,trim,pattern='plain'){
 let i=rooms.length,p=G(world);rooms.push(p);roomNames.push(name)
 let paper=texture(wall,pattern,pattern==='flora'?4:3,pattern==='flora'?2.6:2)
 for(let j=0;j<2;j++){
 let face=G(p,j?-4.49:0,0,j?0:-4.49);face.rotation.y=j*pi/2
 wrap(B(face,wall,0,2.9,0,9.18,5.8,.22),paper)
 for(let [y,h,d] of [[.144,.288,.263],[.295,.04,.305],[5.77,.173,.29],[5.631,.069,.267]])B(face,trim,0,y,0,9.208,h,d)
 B(face,trim,4.521,2.9,0,.145,5.76,.256)
 B(face,trim,0,-.204,9.01,9.22,.363,.159,.037)
 B(face,trim,0,-.369,9.01,9.12,.043,.106)
 }
 for(let j=0;j<15;j++){
 let c=new T.Color(floor).multiplyScalar([1.05,.96,1,.915,1.084,.98,1.032][j%7]).getHex()
 timber(c);B(p,c,0,-.195,(j-7)*.602,9.1,.39,.6,.014)
 for(let x=-4.27+(j%5)*.693;x<4.38;x+=3.577)B(p,new T.Color(floor).multiplyScalar(.57).getHex(),x,.001,(j-7)*.602,.013,.002,.57,.001)}
 return p}
function door(i,id,x,left,color){
 let p=spot(i,id,'扉|Door',left?-4.15:x,left?-x:-4.15,left?pi/2:0,2.1,4.81,.18)
 B(p,ink,0,2,0,2.22,4,.21)
 for(let j of [-1,1]){
 B(p,linen,j*1.162,2,.076,.2,4.086,.262)
 B(p,oak,j*1.24,2,.163,.033,4.11,.084)}
 for(let [y,w] of [[4,2.57],[4.15,2.75],[4.235,2.83]])B(p,linen,0,y,.09,w,.133,.324)
 B(p,oak,0,.053,.185,2.52,.106,.567)
 let hinge=G(p,-1.055,0,.217),leaf=G(hinge,1.055)
 B(leaf,color,0,2.022,0,2.102,3.844,.143)
 for(let j of [-1,1])for(let y of [1,2.911]){
 rim(leaf,0,y===1?1:2.884,.074,1.87,1.539,.055,.064,linen)
 B(leaf,color,j*.444,y,.101,.81,1.351,.093,.044)}
  // Distinct door panels, by collection.
 let crown=G(leaf,0,2.886,.18)
 if(stage===6){
  D(crown,0x1d314a,0,0,0,.671,.064);ring(crown,brass,0,0,.05,.64,.04)
  D(crown,cream,-.105,.059,.06,.408,.04);D(crown,0x1d314a,.024,.15,.105,.355,.062)
  polygon(crown,g,.267,-.105,.161,.156,4);polygon(crown,iv,.1,.257,.16,.085,4)
  for(let j=-2;j<=2;j++){let b=G(leaf,j*.263,1,.188);B(b,brass,0,0,0,.037,1.108-.164*Math.abs(j),.052);B(b,cream,0,0,.036,.098,.098,.034).rotation.z=pi/4}
 }else if(stage===3){
  D(crown,0x194457,0,0,0,.673,.064)
  ring(crown,brass,0,0,.065,.609,.079)
  D(crown,0x72c3d5,0,0,.07,.528,.05)
  for(let m=0;m<8;m++)A(crown,white,.615*Math.sin(m*pi/4),.615*Math.cos(m*pi/4),.137,.026)
  for(let j of [-1,1])B(crown,0xbce6df,j*.204,.052,.105,.068,.544,.014).rotation.z=-.515
  for(let j of [0,1,2])B(leaf,steel,0,.683+j*.133,.172,1.205,.046,.063)
 }else if(stage===5){
  B(crown,0x7ca6bf,0,0,0,1.408,1.223,.092)
  for(let j of [-1,1]){A(crown,white,j*.329,-.426,.049,.382,.183,.049)
   solid(crown,sage,[[-.2,0],[0,.699],[.2,0]],j*.37,-.473,.06)}
  rim(crown,0,0,.097,1.528,1.329,.108,.116,oak)
  B(crown,linen,0,0,.129,1.451,.058,.098);B(crown,linen,0,0,.129,.06,1.251,.099)
  for(let j of [-1,1])B(leaf,oak,0,1,.188,1.711,.119,.076).rotation.z=j*.639
 }else if(stage===4){
  ring(crown,brass,0,0,.026,.564,.047)
  for(let j of [-1,0,1]){
   A(crown,g,.233*j-.072,-.197+.067*j,.094,.119,.087,.05)
   B(crown,g,.233*j,-.001+.067*j,.085,.047,.421,.056)}
  B(crown,g,0,.212,.084,.527,.087,.061).rotation.z=.279
 }else if(stage===2){
  ring(crown,oak,0,0,.04,.573,.075);D(crown,linen,0,0,.023,.541,.057)
  bloom(crown,0,0,.113,.372,berry,7)
  for(let j=0;j<18;j++)B(crown,sage,.461*Math.sin(j*pi/9),.461*Math.cos(j*pi/9),.083,.095,.03,.028).rotation.z=-j*pi/9
 }else{
  for(let j of [-1,1]){
   let stalk=G(crown,0,-.462,.088);stalk.rotation.z=j*.324
   B(stalk,g,0,.324,0,.029,.856,.03)
   for(let k=0;k<4;k++)for(let s of [-1,1])A(stalk,brass,s*.071,.357+k*.148,.022,.057,.119,.027).rotation.z=-s*.61}
 }
 for(let y of [.6,3.287])C(leaf,g,-1.05,y,.081,.06,.379)
 let lock=part(leaf,id+'Lock',.72,1.928,.211)
 B(lock,g,0,0,0,.314,.622,.083,.039);A(lock,wal,0,.14,.094,.117)
 let hole=G(lock);{D(hole,coal,0,-.072,.056,.068,.04);B(hole,coal,0,-.146,.058,.07,.136,.034)}
 hitbox(lock,0,0,.21,.713,.881)
 doors[id]={hinge,lock,i,hole};return p}
function arrow(p,c,x,y,z,r,dir){
 let q=G(p,x,y,z);q.rotation.z=-dir*pi/2
 solid(q,c,[[-.2,-1],[.2,-1],[.2,.15],[.77,.15],[0,1],[-.77,.15],[-.2,.15]].map(v=>v.map(i=>i*r)),0,0,0,.026,.004)}
function glyph(p,kind,i,r,c=ink){
 if(kind==='note'){
 for(let j=0;j<4;j++)B(p,oak,0,(j-1.5)*r*.42,.063,r*1.661,r*.062,.021)
 D(p,c,0,(i-1.5)*r*.42,.093,r*.256,.044)}
 if(kind==='number'){
 let a=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'][i]
 for(let [s,x,y] of [['a',0,1],['b',1,.5],['c',1,-.5],['d',0,-1],['e',-1,-.5],['f',-1,.5],['g',0,0]])
 if(a.includes(s))B(p,c,x*r*.47,y*r*.811,.071,(x?.175:.888)*r,(x?.72:.165)*r,.038,.013)}
 if(kind==='dots')for(let [x,y] of [[[0,0]],[[-1,1],[1,-1]],[[-1,1],[0,0],[1,-1]],[[-1,1],[1,-1],[-1,-1],[1,1]],[[-1,1],[1,-1],[-1,-1],[1,1],[0,0]]][i])D(p,c,x*r*.54,y*r*.54,.069,r*.21,.05)
 if(kind==='arrow')arrow(p,c,0,0,.071,r*.831,i)
 if(kind==='color'){B(p,palette[i],0,0,0,r*1.94,r*1.94,.124,.053);B(p,palette[i],0,0,.049,r*1.723,r*1.733,.046,.022);return}
 if(kind==='flower')bloom(p,0,0,.077,r*.899,berry,3+i)
 if(kind==='height'){for(let j=0;j<=i;j++)B(p,c,0,(j*.431-.667)*r,.069,r*1.016,.319*r,.048,.016)}
 if(kind==='dial'){D(p,c,0,0,.065,r*.846,.032);let b=G(p,0,0,.093);b.rotation.z=-i*pi/3;B(b,red,0,r*.365,0,r*.202,r*.83,.038);D(b,g,0,0,.033,r*.165)}
 if(kind==='grid')D(p,i?lemon:sea,0,0,.064,r*.784,.059)
 if(kind==='star')polygon(p,c,0,0,.062,(.346+i*.313)*r)
 if(kind==='shape')shape(p,c,0,0,.075,r*.85,i)}
function keypad(at,id,parent,x,y,z,kind,answer,width,height,custom){
 let p=part(parent,id,x,y,z),per=kind==='grid'?3:answer.length,rows=answer.length/per,dx=(width-.186)/per,dy=(height-.197)/rows
 B(p,g,0,0,0,width,height,.117,.055);B(p,coal,0,0,.046,width-.074,height-.074,.093,.043)
 let factor=.463/width;p.scale.setScalar(factor)
 hitbox(p,0,0,.01,width+1.31,height+.561,.04)
 let list=[];p.userData.pad=id
 for(let j=0;j<answer.length;j++){
 let a=part(p,id+'#'+j,(j%per-(per-1)/2)*dx,((rows-1)/2-Math.floor(j/per))*dy,.148)
 a.userData.pad=id;a.userData.index=j;list.push(a)
 let r=Math.min(dx,dy)*.448
 for(let k=0;k<(custom.count||{grid:2,dial:6,star:3,dots:5,number:10}[kind]||4);k++){
 let v=G(a)
 if(kind!=='color')B(v,kind==='grid'?wal:iv,0,0,0,dx-.029,dy-.031,.118,.036)
 if(custom.drawKey)custom.drawKey(v,k,r);else glyph(v,kind,k,r);hitbox(v,0,0,.076,dx-.002,dy-.002)}
 }

 locks[id]={kind,list,answer,p}
 detail(at,id,p,0,0,.151,.566,0)}

function trayBox(p,w,h,d,c){
 B(p,wal,0,.057,0,w,.114,d)
 B(p,c,0,.121,0,w-.152,.026,d-.158,.009)
 for(let j of [-1,1]){
 B(p,wood,0,h/2,j*(d-.074)/2,w,h,.074)
 B(p,wood,j*(w-.079)/2,h/2,0,.079,h,d-.135)
 B(p,g,0,h,j*(d-.075)/2,w+.008,.032,.083,.014)
 B(p,g,j*(w-.08)/2,h,0,.08,.032,d,.014)}
 }

function chest(at,p,w,d,c,kind,answer){
 let h=1.83
 shade(p,0,.013,.14,w*1.55,d*1.74)
 for(let i of [-1,1])for(let j of [-1,1])foot(p,i*(w/2-.157),j*(d/2-.131),c)
 for(let y of [.322,1.09,h]){
 B(p,c,0,y,0,w+.121,.143,d+.117,.044);B(p,y===1.09?g:c,0,y-.076,0,w+.043,.048,d+.062)}
 B(p,c,0,1,-d/2+.049,w,1.515,.099)
 for(let s of [-1,1]){
 B(p,c,s*(w/2-.068),1,0,.136,1.536,d)
 let a=G(p,s*w/2,1,0);a.rotation.y=s*pi/2;rim(a,0,.074,0,d-.16,1.215,.043,.045,linen)
 }
 B(p,c,0,1.44,0,w-.183,.625,d)
 for(let s of [-1,1]){let side=(w/2-.602)
 if(side>.32){B(p,linen,s*(w/4+.151),1.45,d/2+.021,side,.035,.037);A(p,brass,s*(w/2-.292),1.45,d/2+.043,.055)}}
 let a=part(p,at+'Tray',0,.416,0)
 trayBox(a,w-.34,.458,d-.149,0xa16a70)
 B(a,c,0,.291,d/2,w-.292,.616,.128,.042)
 rim(a,0,.299,d/2+.064,w-.438,.473,.037,.046,linen)
 for(let s of [-1,1])D(a,brass,s*.238,.302,d/2+.111,.061)
 line(a,g,[[-.238,.302,d/2+.111],[-.182,.302,d/2+.289],[.182,.302,d/2+.289],[.238,.302,d/2+.111]],.043)
 hitbox(a,0,.299,d/2+.139,w-.331,.586)
  // Fittings reflect the use of each cabinet.
 if(stage===3){
  for(let j of [-1,1]){
   B(p,steel,j*(w/2-.056),1.034,d/2+.032,.097,1.386,.07)
   for(let k of [0,1])B(a,steel,j*(w*.321),.266+k*.097,d/2+.091,.344,.036,.021)}
 }else if(stage===5){
  for(let i=0;i<2;i++)for(let j of [-1,1]){
    B(a,wal,j*(w/2-.385),.139+i*.306,d/2+.091,.274,.054,.056)
    B(a,wal,j*(w/2-.267),.172+i*.236,d/2+.091,.052,.118,.056)}
 }else if(stage===2){
  for(let j of [-1,1])bloom(a,j*(w/2-.499),.29,d/2+.091,.137,linen,6)
 }else if(stage===1){
  for(let i of [-1,1])for(let j=0;j<4;j++)A(a,sand,i*(w/2-.377-j*.083),.29,d/2+.086,.041,.094,.027).rotation.z=.654*i
 }
 S[at].offset=.51;togglePart(a,'position','z',0,d*.977,kind)
 return a}
function cabinet(i,id,name,x,z,ang,w,c,kind,answer){
 let p=spot(i,id,name,x,z,ang,1.12,Math.max(4.06,w+1.35),.797)
 let a=chest(id,p,w,1.29,c,kind,answer)
 return [p,a]}
function react(fn){reactors.push(fn)}
function show(obj,fn){react(()=>obj.visible=!!fn());return obj}
function togglePart(a,prop,axis,closed,open,requires=''){
 motions[a.name]={a,requires};a.userData.flip=a.name
 react(()=>a[prop][axis]=temp[a.name]?open:closed);return a}
function clue(at,node,size,tilt=0){
 details[node.name]={at,node,size,tilt};node.userData.clue=node.name;return node}
function item(id,name,build){items[id]={id,name,build}}
function step(id,at,type,hint,opt={}){
 const r={id,at,type,hint,need:[],...opt}
 if(r.mount&&(type!=='mix'||!r.pair.includes(r.mount.base)||!['front','back'].includes(r.mount.face)))throw Error('Invalid mounting rule: '+id)
 steps.push(r)
 if(type==='pick'){
 let [parent,x,y,z,k=1,rx=0]=r.place
 let a=part(parent,id,x,y,z);a.scale.setScalar(k);a.rotation.x=rx;items[id].build(a)
 a.userData.pick=id;r.node=a
 fitToBase(a)
 hitbox(a,0,0,0,.862,.676,.327)
 show(a,()=>!f[id]&&ready(r))}
 if(type==='lock'){
 const {kind,answer,pad}=r
 keypad(at,id,...pad,kind,String(answer),kind==='grid'?1.54:2.14,kind==='grid'?1.54:.671,r)
 r.answer=String(answer);r.node=locks[id].p}
 if(type==='go'){let d=doors[at];if(d){d.step=r;d.hole.visible=!!r.tool&&r.fx==='key'
 if(r.fx==='ticket'){
  B(d.lock,brass,-.14,-.135,.093,.74,.306,.117,.041);B(d.lock,ink,-.14,-.135,.163,.615,.074,.051)
 }else if(r.tool&&r.fx!=='turn'&&r.fx!=='key'){D(d.lock,coal,0,-.133,.072,.109,.046);ring(d.lock,brass,0,-.133,.093,.116,.017)}
 if(r.fx==='turn'){
 let bolt=G(d.lock,0,-.131,.12)
 B(bolt,steel,.175,0,-.042,.654,.17,.064)
 mesh(bolt,new T.CylinderGeometry(.122,.122,.104,6),wal,0,0,.025).rotation.x=pi/2
 show(bolt,()=>!f[id])}
 S[at].name=d.i===rooms.length-1?'出口の扉|Exit door':'奥の扉|Next door'}}
 return r}
function fitToBase(a){
 a.updateWorldMatrix(true,true)
 let v=new T.Vector3(),min=Infinity
 a.traverse(m=>{if(!m.geometry||m.material.visible===false)return
 let u=m.geometry.attributes.position
 for(let i=0;i<u.count;i++)min=Math.min(min,v.fromBufferAttribute(u,i).applyMatrix4(m.matrixWorld).y)})
 let base=new T.Vector3().applyMatrix4(a.matrixWorld)
 if(isFinite(min))a.position.y+=(base.y-min+.002)/a.parent.getWorldScale(new T.Vector3()).y}
