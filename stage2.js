stages[2]=()=>{
const snow=0xfff7ed,shell=0xf8dfcf,iris=0x735986,pastel=0xbaa6cc,rose=0xd97d91,wine=0x9a4867,mint=0x99cabc,fir=0x336567,peacock=0x305269,ink=0x272332,sea=0x399fc8,lemon=0xffbe47,honey=0xb97c49,chestnut=0x754632,latte=0xe9bd8b,gold=0xe2a750,silver=0xb4c1cc,pi=Math.PI
room('雨音の店先|Rainy shopfront',0xb3a3c6,0x9b6757,0xffe9d1,'flora')
room('奥の仕立て室|Sewing studio',0xffdbb6,0xb18364,0x5d867c,'panel')
rug(0,1.077,1.316,2.677,1.929,rose)
rug(1,.598,1.844,2.611,1.826,fir)
function at(p,x=0,y=0,z=0,k=1){let a=G(p,x,y,z);a.scale.setScalar(k);return a}
function stitches(a,w,y,z,c=snow,n=14){
 for(let i=0;i<n;i++)B(a,c,((i+.5)/n-.5)*w,y,z,w/n*.596,.021,.014,.006)}
function drop(a,x,y,z,r,c){
 let b=G(a,x,y,z)
 A(b,c,0,-r*.25,0,r*.621,r*.687,r*.286)
 C(b,c,0,.29*r,0,.011,r*1.42,.586*r).scale.z=.48
 A(b,snow,-r*.212,-r*.324,.263*r,r*.099,r*.146,r*.061)}
function drops(a,n,r){
 for(let j=0;j<=n;j++)drop(a,(j-n*.5)*r*(n===3?.462:.611),0,.123,r*(n===3?.291:.406),sea)}
function patch(a,i,r){
 let p=G(a,0,0,.091);p.rotation.z=i*pi/2
 r*=.806;B(p,fir,0,0,0,2*r,2*r,.039)
 solid(p,rose,[[-r,-r],[-r,r],[r,r]],0,0,.04,.016,.002)
 for(let j=-2;j<3;j++)B(p,snow,r*.323*j,r*.323*j,.077,r*.239,.015,.016).rotation.z=pi/4}
function button(a,n,r){
 D(a,iris,0,0,.121,r*.853,.075)
 ring(a,rose,0,0,.159,r*.783,r*.077)
 for(let [s,t] of [[[-1,0],[1,0]],[[0,1],[0,-1]],[[-1,-1],[1,1]],[[-1,1],[1,-1],[-1,-1],[1,1]]][n])D(a,snow,s*r*.289,t*r*.289,.171,r*.143,.035)}
function brolly(a,i,r){
 let p=G(a,0,0,.089);p.rotation.z=-i*pi/2
 solid(p,wine,[[-.874,-.014],[-.757,.418],[-.378,.743],[0,.805],[.38,.743],[.759,.418],[.874,-.014],[.488,.134],[.244,.112],[0,-.014],[-.269,.112],[-.49,.134]].map(q=>q.map(k=>k*r)),0,0,.057,.039,.006)
 line(p,ink,[[0,.131*r,.046],[0,-.641*r,.046],[.151*r,-.852*r,.046],[.373*r,-.673*r,.046]],r*.076)
 B(p,honey,0,.799*r,.069,.103*r,.209*r,.029)}
function weather(a,i,r){
 if(i===0){D(a,lemon,0,0,.118,.49*r);for(let j=0;j<8;j++){let p=G(a);p.rotation.z=j*pi/4;B(p,honey,0,.743*r,.104,.097*r,.32*r,.044)}}
 if(i===1){for(let j=-1;j<=1;j++)A(a,peacock,j*.433*r,(j===0?.218:-.063)*r,.113,.453*r,.436*r,.047)}
 if(i===2)drop(a,0,0,.118,r*.813,sea)
 if(i===3)solid(a,0xf29b27,[[-.217,.933],[.51,.933],[.094,.128],[.683,.128],[-.377,-.963],[-.176,-.183],[-.644,-.183]].map(q=>q.map(k=>k*r)),0,0,.117,.031,.005)}
function clueRow(atId,id,p,x,y,z,values,draw,w){
 const a=part(p,id,x,y,z)
 for(let j=0;j<values.length;j++)draw(G(a,(j-(values.length-1)*.5)*w,0,0),+values[j],w*.503)
 hitbox(a,0,0,.133,values.length*w,w)
 clue(atId,a,values.length*w*1.155)
 return a}
function spool(p,x,y,z,c,k=1,h=.52){
 let a=at(p,x,y,z,k)
 C(a,honey,0,0,0,.135,h+.12);C(a,c,0,0,0,.198,h)
 for(let j of [-1,1]){C(a,latte,0,j*(h+.063)*.5,0,.23,.061);C(a,chestnut,0,j*(h+.127)*.5,0,.071,.015)}
 for(let j=-3;j<=3;j++)band(a,c,0,j*h/7.6,0,.196,.012)
 return a}
function knot(a,x=0,y=0,z=0,k=1){
 let s=at(a,x,y,z,k)
 for(let j of [-1,1]){
 A(s,wine,j*.199,0,0,.181,.146,.059).rotation.z=.236*j
 A(s,rose,j*.18,.009,.05,.137,.097,.037)
 B(s,wine,j*.099,-.157,-.037,.112,.28,.023).rotation.z=.471*j}
 A(s,lemon,0,0,.086,.094)}
function yarn(p,c,x,y,z,r=.26){
 A(p,c,x,y,z,r)
 for(let i=-2;i<=2;i++){
 let a=G(p,x,y,z);a.rotation.z=.824
 band(a,c,0,r*i*.293,0,r*Math.sqrt(1-i*i*.083),r*.04)}
}
function needle(p,thread=false){
 C(p,silver,0,-.084,0,.027,.818,.004);ring(p,silver,0,.333,0,.071,.02).scale.y=1.482
 if(thread)line(p,wine,[[-.21,-.372,.113],[-.252,.213,.111],[-.034,.332,.049],[0,.335,-.083],[.242,.121,-.037],[.207,-.423,.087]],.021)}
function arm(p,c){
 let a=G(p,0,0,0)
 ring(a,c,-.302,0,0,.116,.042)
 B(a,c,-.12,0,0,.219,.052,.027)
 solid(a,silver,[[-.035,-.037],[.478,-.035],[.404,.034],[0,.067]],0,0,-.021,.031)
 return a}
function scissors(p){let a=arm(p,rose);a.rotation.z=-.453
 let b=arm(p,fir);b.rotation.z=.453;b.position.z=.043
 D(p,gold,0,0,.063,.053)}
function wheel(p){
 ring(p,fir,0,0,0,.354,.06);ring(p,gold,0,0,.035,.302,.021)
 for(let j=0;j<4;j++){let a=G(p);a.rotation.z=j*pi/4;B(a,fir,0,0,0,.039,.649,.062)}
 D(p,gold,0,0,.021,.116,.111);D(p,ink,0,0,.097,.058,.044)}
function cotton(p){for(let j=-1;j<=1;j++)A(p,snow,j*.212,.064*Math.cos(j*2),0,.213,.223,.229)}
function face(p,stitch){
 A(p,snow,0,.176,0,.228,.226,.224)
 if(stitch){for(let k of [-1,1]){A(p,ink,k*.084,.186,.205,.021,.034,.019);A(p,rose,k*.125,.134,.18,.031,.023,.021)}
 line(p,ink,[[-.031,.15,.224],[0,.137,.227],[.031,.15,.224]],.009)}}
function doll(p,state){
 if(state<2){C(p,snow,0,-.233,0,.108,.396,.295).scale.z=.151;A(p,snow,0,.144,0,.204,.211,.047)}
 else{
 face(p,state>3)
 C(p,snow,0,-.23,0,.097,.427,.321)
 for(let i=0;i<12;i++){let a=G(p);a.rotation.y=i*pi/6;A(a,snow,0,-.41,.287,.079,.073,.077)}
 if(state>=3){band(p,wine,0,-.061,0,.122,.032);knot(p,0,-.083,.125,.438)}
 if(state===5)ring(p,gold,0,.435,0,.079,.019)}
}
function iron(p){
 B(p,silver,0,-.153,0,.785,.073,.387,.034)
 solid(p,fir,[[-.39,-.118],[.368,-.118],[.244,.148],[-.039,.148]],0,0,-.181,.361,.019)
 line(p,chestnut,[[-.058,.133,0],[-.029,.278,0],[.256,.279,0],[.287,.13,0]],.042)
 D(p,lemon,.19,.018,.194,.069,.044)}
function wand(p){
 C(p,rose,0,.193,0,.135,.431);C(p,silver,0,-.119,0,.027,.213)
 C(p,fir,0,-.318,0,.071,.257);ring(p,silver,0,-.44,0,.057,.011)}
function hanger(p){
 line(p,gold,[[.116,.255,0],[0,.357,0],[-.116,.236,0],[-.034,.109,0],[0,.026,0]],.026)
 line(p,honey,[[0,.021,0],[-.413,-.173,0],[0,-.201,0],[.413,-.173,0],[0,.021,0]],.047)}
function littleKey(p,cl){ring(p,cl,-.291,0,0,.139,.043);B(p,gold,.143,0,0,.664,.086,.087);for(let k of [.269,.417])B(p,gold,k,-.068,0,.081,.166,.082);bloom(p,-.291,0,.041,.107,cl)}
item('rag','リネンの布|Linen cloth',p=>{for(let i=0;i<3;i++)B(p,i===1?iris:pastel,0,(i-1)*.079,0,.666,.089,.486,.041);stitches(p,.606,.064,.246)})
item('linen','白い生地|White fabric',p=>{for(let i=-1;i<=1;i++)B(p,snow,0,i*.061,0,.787,.07,.489,.033);B(p,lemon,0,0,0,.129,.21,.52)})
item('reel','赤い糸巻き|Red spool',p=>spool(p,0,0,0,wine,1.357))
item('pinkHalf','桃色のはさみの片刃|Rose scissor blade',p=>arm(p,rose))
item('greenHalf','緑のはさみの片刃|Green scissor blade',p=>arm(p,fir))
item('shears','裁ちばさみ|Dressmaking scissors',scissors)
item('brassKey','藤色の鍵|Lilac key',p=>littleKey(p,iris))
item('pin','針|Needle',p=>needle(p))
item('stitchedPin','糸を通した針|Threaded needle',p=>needle(p,true))
item('pattern','型紙|Paper pattern',p=>{B(p,latte,0,0,0,.67,.863,.038);doll(at(p,0,0,.078,.802),1)})
item('iron','アイロン|Iron',iron)
item('hem','裁断した布|Cut fabric',p=>doll(p,0))
item('brush','粘着ローラー|Lint roller',wand)
item('filling','綿|Cotton stuffing',cotton)
item('ribbon','リボン|Ribbon',p=>knot(p))
item('rod','木のつむ|Wooden spindle',p=>{C(p,honey,0,0,0,.077,.894);for(let j of [-1,1])C(p,gold,0,j*.322,0,.111,.081)})
item('handle','ミシンのはずみ車|Sewing machine wheel',wheel)
item('bobbin','赤いボビン|Red bobbin',p=>{C(p,wine,0,0,0,.194,.416);for(let j of [-1,1]){C(p,silver,0,.203*j,0,.263,.051);C(p,ink,0,.238*j,0,.095,.041)}})
item('thread','黒い糸|Black thread',p=>{for(let i=0;i<4;i++)ring(p,ink,0,0,.047*i-.075,.23+i*.014,.027)
 line(p,ink,[[.224,.104,0],[.378,-.13,0],[.297,-.38,0]],.024)})
item('sewn','縫った袋|Sewn pouch',p=>{doll(p,1);stitches(p,.451,-.338,.059,wine,7)})
item('cloud','綿を入れた人形|Stuffed charm',p=>doll(p,2))
item('bowDoll','リボンの人形|Ribbon charm',p=>doll(p,3))
item('loop','金色の吊り輪|Hanging ring',p=>ring(p,gold,0,0,0,.283,.054))
item('sunCharm','てるてる坊主|Sunshine charm',p=>doll(p,5))
item('finalKey','晴れの鍵|Sun key',p=>littleKey(p,gold))

// Fitted drawers with three-petal pulls and spindle legs.
function unit(i,id,title,onLeft,pos,w,h,c,lock,size,tilt=.674){
 let s=spot(i,id,title,onLeft?-3.648:pos,onLeft?pos:-3.648,onLeft?pi/2:0,(size-1.147)*.5,size,tilt)
 S[id].offset=.432
 let r=w/2
 shade(s,0,.011,0,w*1.374,2.643)
 for(let j of [-1,1])for(let k of [-1,1]){let x=(r-.214)*j,z=.452*k
 C(s,chestnut,x,.165,z,.131,.31,.079);A(s,gold,x,.106,z,.118,.071,.116)}
 for(let y of [.314,h-.092]){
 B(s,c,0,y,0,w+.078,.184,1.383,.066)
 B(s,y<1?chestnut:latte,0,y+.026,0,w+.108,.049,1.409)}
 B(s,c,0,h*.548,-.561,w-.046,h-.417,.111)
 for(let j of [-1,1]){
 B(s,c,j*(r-.094),h*.546,0,.181,h-.424,1.262)
 B(s,gold,j*(r-.094),h*.566,.642,.069,h-.583,.051)}
 B(s,c,0,(h+.848)/2,.037,w-.211,h-1.038,1.195)
 let a=part(s,id+'Tray',0,.411,0)
 trayBox(a,w-.419,.421,1.121,iris)
 B(a,c,0,.276,.606,w-.39,.534,.111,.033)
 rim(a,0,.269,.676,w-.526,.391,.036,.024,latte)
 for(let j of [-1,1])bloom(a,j*(r-.49),.263,.726,.108,gold)
 B(a,chestnut,0,.291,.739,.458,.083,.105)
 for(let j of [-1,1])A(a,gold,.202*j,.291,.754,.069)
 hitbox(a,0,.273,.714,w-.37,.526)
 togglePart(a,'position','z',0,1.211,lock)
 return [s,a]}
let [bolt,boltTray]=unit(0,'bolts','反物の棚|Fabric bolts',true,-1.662,2.796,1.746,iris,'patchLock',5.596,.608)
for(let j of [-1,1]){
 B(bolt,chestnut,1.289*j,3.063,-.047,.133,2.654,1.148)
 B(bolt,latte,1.289*j,3.063,.527,.181,2.675,.103)}
B(bolt,peacock,0,3.069,-.549,2.571,2.622,.102)
for(let y of [2.777,4.422]){B(bolt,latte,0,y,-.011,2.887,.157,1.256,.029);B(bolt,gold,0,y-.062,.614,2.799,.049,.029)}
for(let j of [-1,0]){
 for(let h=0;h<3;h++){
 B(bolt,[mint,rose,shell,pastel][(h+j+1)%4],.785*j,1.934+.236*h,.056,.734,.201,.74,.092)
 B(bolt,snow,.785*j,1.934+.236*h,.422,.151,.204,.039)}
}
let rolls=part(bolt,'rolls',0,3.614,.092)
for(let j=0;j<4;j++)spool(rolls,(j-1.5)*.573,[-.098,-.421,-.263,.049][j],0,palette[j],1.068,[1,.396,.691,1.269][j])
clue('bolts',rolls,2.79)
hitbox(rolls,0,0,0,2.331,1.449)
for(let j=-4;j<=4;j++)A(bolt,iris,j*.301,4.393,.656,.156,.122,.057)
knot(bolt,0,4.448,.742,.711)
let [seat,seatTray]=unit(0,'seat','窓際の長椅子|Window seat',true,2.799,2.699,1.402,mint,'buttonLock',4.112,.699)
bolt.scale.x=.893;seat.scale.x=.852
B(seat,rose,0,1.602,0,2.743,.383,1.346,.169)
B(seat,shell,0,1.963,-.473,2.683,.96,.341,.139)
stitches(seat,2.614,1.655,.677,snow,28)
for(let j of [-1,1])B(seat,iris,j*1.248,1.806,-.022,.226,.768,1.236,.111)
let pillow=part(seat,'pillow',.57,2.059,.128)
B(pillow,iris,0,0,0,.986,.519,.827,.209)
for(let k=-1;k<=1;k++)bloom(pillow,.227*k,.034,.426,.076,pastel)
togglePart(pillow,'position','x',.57,-.479)
const pane=spot(0,'pane','雨の窓|Rainy window',-4.194,2.712,pi/2,4.256,4.173,.144)
pane.scale.x=.858;pane.scale.y=.975;pane.position.y=.434
let glazing=G(pane,0,3.953,0)
let glass=B(glazing,0xbad7de,0,0,0,2.984,2.372,.131)
let sunPane=B(glazing,0xffdd99,0,0,.073,2.983,2.369,.031)
show(sunPane,()=>f.sunny)
rim(glazing,0,0,.102,3.17,2.566,.145,.246,snow)
B(glazing,snow,0,0,.135,2.974,.107,.149)
for(let i=-1;i<=1;i++)B(glazing,snow,i*.751,0,.112,.081,2.364,.116)
let drizzle=clueRow('pane','drizzle',glazing,0,-.588,.145,'2031',drops,.718)
show(drizzle,()=>f.wash)
let mist=part(glazing,'mist',0,-.587,.181)
for(let j=-5;j<=5;j++)A(mist,j%2?0x8498b8:0x93abc7,j*.239,.057*Math.cos(j),.071,.296,.449+.047*Math.sin(j),.071)
show(mist,()=>!f.wash)
let rain=G(glazing,0,.542,.164)
for(let j=0;j<15;j++)B(rain,sea,j*.177-1.244,.271*Math.cos(17*j),0,.024,.264,.025).rotation.z=-.372
show(rain,()=>!f.sunny)
let icons=clueRow('pane','forecast',glazing,0,.568,.127,'3201',weather,.73)
show(icons,()=>f.sunny)
for(let j of [-1,1]){
 for(let s of [-1,1])C(glazing,s===1?wine:rose,j*1.674+s*.064,0,.353,.142,2.591,.163).scale.z=.719
 A(glazing,gold,j*1.68,-.278,.353,.247,.147,.169)}
B(glazing,chestnut,0,-1.326,.146,3.743,.14,.568)
B(glazing,chestnut,0,1.333,.189,3.818,.091,.332)
let mount=part(glazing,'bar',0,1.316,.386)
C(mount,gold,0,0,0,.082,1.013).rotation.z=pi/2
for(let j of [-1,1])D(mount,ink,j*.344,0,.068,.048,.051)
hitbox(mount,0,0,.132,1.164,.388,.11)
let hook=part(mount,'hook',0,-.102,.228)
line(hook,gold,[[0,.126,-.159],[0,-.043,.026],[0,-.148,.126],[0,-.012,.249]],.044)
show(hook,()=>f.fixedHook)
hitbox(hook,0,-.131,.164,.537,.476,.211)
let charm=part(hook,'charm',0,-.693,.157)
doll(at(charm,0,0,0,1.152),5)
show(charm,()=>f.hangCharm)
react(()=>mount.position.x=f.sunny?1.642:0)
let [dress,dressTray]=unit(0,'dress','トルソー|Dress form',false,-1.269,2.696,1.643,pastel,'dropLock',5.421,.596)
let gown=G(dress,0,1.655,-.039)
C(gown,chestnut,0,.049,0,.526,.094,.584);C(gown,chestnut,0,.563,0,.067,1.048)
lathe(gown,shell,0,.591,0,[[0,0],[.369,.03],[.306,.686],[.443,1.141],[.617,1.348],[.586,1.429],[.184,1.593],[.153,1.819],[0,1.819]])
C(gown,honey,0,2.431,0,.186,.147);A(gown,gold,0,2.57,0,.122)
C(gown,wine,0,1.113,0,.313,1.118,.746)
C(gown,rose,0,1.864,0,.302,.669,.597)
for(let j=0;j<15;j++){
 let s=G(gown);s.rotation.y=j*pi/7.5
 A(s,shell,.701,.564,0,.093,.082,.156);A(s,mint,.563,1.555,0,.081,.057,.118)}
C(gown,cream,0,1.508,0,.411,.125,.461)
knot(gown,0,1.623,.623,.842)
let pocket=part(dress,'pocket',0,2.584,.647)
B(pocket,rose,0,0,0,.641,.519,.054,.027);stitches(pocket,.584,-.219,.033)
let ties=part(pocket,'ties',0,.211,.043)
for(let j of [-1,1])B(ties,cream,0,0,.029*j,.407,.044,.029).rotation.z=.428*j
hitbox(ties,0,-.137,.04,.73,.466)
show(ties,()=>!f.snip)
show(pocket,()=>!f.snip)
let niche=part(dress,'niche',0,2.572,.674)
B(niche,chestnut,0,0,0,.628,.573,.042)
B(niche,shell,0,-.267,.079,.629,.065,.171);show(niche,()=>f.snip)
let weatherArt=spot(0,'weatherArt','傘の飾り板|Umbrella frieze',-1.281,-4.206,0,4.994,3.286,.157)
frame(weatherArt,0,4.989,0,2.896,.886,chestnut)
clueRow('weatherArt','umbrellas',weatherArt,0,4.989,.145,'3102',brolly,.61)
door(0,'toStudio',2.667,false,0x457773)
let basket=spot(0,'basket','毛糸のかご|Knitting basket',1.251,1.362,.421,1.11,3.26,.777)
shade(basket,0,.036,0,3.031,2.688)
C(basket,honey,0,.183,0,1.026,.344,.935)
for(let i=0;i<10;i++)band(basket,i%2?latte:honey,0,.403+i*.071,0,1.007+i*.008,.057)
for(let i=0;i<32;i++){let a=G(basket);a.rotation.y=i*pi/16;B(a,honey,1.05,.721,0,.073,.722,.058,.024).rotation.z=-.105}
C(basket,shell,0,.427,0,1.025,.155)
for(let j=0;j<3;j++)yarn(basket,[iris,lemon,mint][j],-.574+j*.57,.823,-.448,.318)
let ball=part(basket,'ball',-.381,.833,.326)
yarn(ball,rose,0,0,0,.334);togglePart(ball,'position','y',.833,1.644)
for(let j of [-1,1]){let a=G(basket,-.503,.845,-.441);a.rotation.z=.426*j
 C(a,chestnut,0,.349,0,.032,1.227);A(a,gold,0,.976,0,.077)}

// Workshop and its hand-built tools.
function cord(p){
 for(let j of [-1,1])ring(p,peacock,-.137,0,.053*j,.209,.038)
 B(p,ink,.218,0,0,.252,.206,.206,.033)
 for(let j of [-1,1])B(p,silver,.389,j*.063,0,.157,.029,.049)
 line(p,peacock,[[-.021,-.18,0],[.049,-.026,0],[.138,0,0]],.033)}
function peg(p){line(p,gold,[[.021,.42,0],[.021,-.183,0],[.14,-.297,0],[.281,-.182,0]],.059)
 C(p,peacock,.016,.344,0,.149,.127)}
item('wire','電源コード|Power cord',cord)
item('peg','窓用のフック|Window hook',peg)
item('painted','顔を刺した人形|Embroidered charm',p=>doll(p,4))
let [sew,sewTray]=unit(1,'sew','足踏みミシン|Sewing machine',true,-1.526,2.816,1.816,0x975a43,'umbrellaLock',4.657,.615)
sew.scale.x=.885
let ironwork=G(sew,0,1.815,0)
B(ironwork,ink,0,.11,0,2.536,.217,1.064,.084)
B(ironwork,gold,0,.149,.527,2.319,.029,.025)
B(ironwork,ink,.542,.821,-.117,.563,1.354,.651,.172)
B(ironwork,ink,-.133,1.366,-.117,1.917,.514,.676,.188)
B(ironwork,ink,-.826,1.071,-.072,.481,.716,.642,.119)
B(ironwork,gold,-.133,1.371,.221,1.761,.071,.044)
for(let j of [-1,1])bloom(ironwork,.526+j*.139,.713,.212,.122,honey)
bloom(ironwork,.527,.841,.227,.113,rose)
let motor=part(ironwork,'motor',.581,.391,.275)
B(motor,gold,0,0,0,.398,.194,.136,.028)
B(motor,fir,0,0,.081,.32,.133,.053,.024)
hitbox(motor,0,0,.096,.437,.281)
let socket=part(ironwork,'socket',.794,1.35,-.093)
C(socket,gold,.129,0,0,.136,.345).rotation.z=pi/2
C(socket,ink,.297,0,0,.092,.093).rotation.z=pi/2;hitbox(socket,.218,0,0,.496,.638,.52)
let handle=part(socket,'fullWheel',.258,0,.017);handle.rotation.y=pi/2
wheel(handle);show(handle,()=>f.fixedWheel)
let eye=part(ironwork,'eye',-.819,.692,.132)
C(eye,silver,0,-.057,0,.084,.195);hitbox(eye,0,-.116,.045,.343,.39,.387)
let fitted=at(eye,0,-.248,0,.431);needle(fitted,true);show(fitted,()=>f.installed&&!f.detached)
let axle=part(ironwork,'axle',.149,1.699,-.089)
C(axle,gold,0,.046,0,.044,.337);hitbox(axle,0,.095,.047,.387,.484,.384)
let installed=spool(axle,0,.063,0,wine,.647,.349);show(installed,()=>f.reelIn)
let plate=part(ironwork,'plate',-.759,.224,.159)
B(plate,silver,0,0,0,.826,.031,.588)
hitbox(plate,0,.038,0,.943,.173,.691)
let fabric=G(plate,0,.051,0)
B(fabric,snow,0,0,0,.892,.043,.669)
show(fabric,()=>f.laid&&!f.sewnUp)
let pinBox=spot(1,'notions','小物の戸棚|Notions cupboard',-4.008,-1.526,pi/2,4.872,3.747,.328)
pinBox.position.y=.259;pinBox.scale.x=.956
B(pinBox,chestnut,0,4.573,-.26,2.598,1.084,.091)
for(let j of [-1,1]){
 B(pinBox,latte,0,4.578+.526*j,0,2.694,.102,.716)
 B(pinBox,chestnut,1.251*j,4.578,0,.104,1.109,.677)}
let flap=part(pinBox,'flap',1.183,4.567,.391)
B(flap,fir,-.624,0,0,1.234,.937,.077,.038)
rim(flap,-.623,0,.047,1.089,.777,.044,.021,gold)
D(flap,lemon,-1.03,0,.092,.072)
togglePart(flap,'rotation','y',0,1.689,'weatherLock')
B(pinBox,fir,-1.26,4.571,.353,.102,.866,.077)
B(pinBox,fir,-.654,4.311,.34,.945,.361,.086)
for(let j=0;j<3;j++)yarn(pinBox,[mint,iris,wine][j],-.993+j*.358,4.316,.036,.182)
let [cut,cutTray]=unit(1,'cut','裁断台|Cutting bench',true,2.789,2.831,1.916,peacock,'colorLock',4.472,.777)
cut.scale.x=.873
let mat=part(cut,'mat',-.363,1.949,0)
B(mat,mint,0,0,0,1.835,.071,1.221,.058)
for(let i=-6;i<=6;i++)B(mat,snow,.131*i,.043,-.542,.023,.012,i%3?.051:.109)
hitbox(mat,0,.067,0,1.714,.149,1.132)
let wrinkles=G(mat,0,.062,.036)
for(let j=-3;j<=3;j++)B(wrinkles,snow,.203*j,.024+.017*Math.cos(j*4),0,.247,.124,.924,.057)
show(wrinkles,()=>f.matIn&&!f.ironed)
show(B(mat,snow,0,.064,.036,1.473,.066,.966,.026),()=>f.ironed&&!f.trim)
let template=G(mat,0,.108,0);template.rotation.x=-pi/2
B(template,latte,0,0,0,.761,.884,.026)
doll(at(template,0,0,.038,.904),1)
show(template,()=>f.trace&&!f.trim)
let patchWall=spot(1,'swatches','布見本の額|Swatch frame',-4.207,2.78,pi/2,4.097,3.383,.176)
patchWall.position.y=.13
frame(patchWall,0,4.019,.012,2.649,2.726,chestnut)
clueRow('swatches','swatchClue',patchWall,0,4.878,.127,'1320',patch,.561)

let squares=part(patchWall,'quilt',0,3.628,.161)
for(let k=0;k<9;k++)glyph(G(squares,(k%3-1)*.492,(1-Math.floor(k/3))*.492,0),'grid',+'101001110'[k],.234)
clue('swatches',squares,1.924);hitbox(squares,0,0,.088,1.494,1.494)
let cover=part(patchWall,'paper',0,3.636,.333)
B(cover,pastel,0,0,0,1.878,1.634,.054)
for(let j of [-1,1])B(cover,rose,j*.416,0,.029,.148,1.617,.041)
B(cover,rose,0,0,.057,1.88,.141,.027);knot(cover,0,0,.093,1.216)
show(cover,()=>!f.unwrapped);show(squares,()=>f.unwrapped)
B(patchWall,chestnut,0,2.713,.303,2.721,.093,.774)
let [closet,closetTray]=unit(1,'closet','アイロン台|Pressing station',false,-1.183,2.871,1.765,0xb06a47,'quiltLock',4.392,.687)
let charger=part(closet,'charger',.079,2.047,0)
B(charger,fir,0,-.094,0,1.178,.222,.793,.079)
B(charger,ink,.078,-.086,.414,.416,.102,.037)
for(let j of [-1,1])B(charger,silver,.074+.085*j,-.086,.438,.044,.069,.027)
hitbox(charger,0,-.088,.43,.816,.26)
let lead=G(closet,.157,1.946,.499)
B(lead,ink,0,0,0,.24,.153,.161,.027)
line(lead,ink,[[0,0,0],[.334,-.163,.217],[.866,-.174,.234],[.9,.113,-.063],[.9,.339,-1.181]],.039)
show(lead,()=>f.power)
let standby=part(closet,'standby',.073,2.241,.023)
iron(standby);show(standby,()=>!f.hot)
let steam=G(standby)
for(let j=-1;j<=1;j++)line(steam,snow,[[j*.171,.354,0],[j*.176+.05,.549,0],[j*.192-.023,.717,0]],.019)
steam.visible=false
let shadeBox=part(closet,'shadeBox',-.965,1.766,.039)
C(shadeBox,honey,0,.253,0,.291,.497,.244);band(shadeBox,latte,0,.487,0,.293,.039)
C(shadeBox,chestnut,0,.481,0,.261,.057)
let lid=part(shadeBox,'lid',0,.583,0)
C(lid,latte,0,0,0,.321,.126);A(lid,wine,0,.116,0,.077)
togglePart(lid,'position','y',.583,1.11)
let apron=spot(1,'apron','エプロン|Shop apron',-1.194,-4.191,0,4.049,3.287,.25)
B(apron,chestnut,0,5.139,.083,2.441,.113,.129)
for(let j of [-1,1]){
 B(apron,fir,j*.443,4.674,.173,.139,.991,.069)
 D(apron,gold,j*.443,5.139,.212,.077)}
solid(apron,rose,[[-.618,4.516],[.618,4.516],[.704,4.051],[.974,3.815],[1.118,2.831],[-1.118,2.831],[-.974,3.815],[-.704,4.051]],0,0,.07,.137)
B(apron,shell,0,3.811,.238,2.021,.621,.037)
stitches(apron,2.05,2.979,.216,wine)
let holes=clueRow('apron','holes',apron,0,3.815,.23,'1203',button,.479)
let lint=part(apron,'lint',0,3.812,.379)
for(let j=-4;j<=4;j++)A(lint,j%2?0x706c81:0x918891,j*.201,.021*Math.cos(j),.086,.197,.278,.058)
show(holes,()=>f.dusted);show(lint,()=>!f.dusted)
B(apron,chestnut,0,2.819,.238,2.476,.096,.507)
door(1,'exitDoor',2.614,false,0x984869)
// The winding wheel, spool posts and hand sewing cushion share one round tabletop.
let turner=spot(1,'turner','糸巻き台|Winding table',1.888,1.677,.411,1.677,4.465,.525)
stand(turner,1.498,1.275,chestnut)
C(turner,latte,0,1.284,0,1.444,.069)
let spinner=G(turner,0,1.319,-.445)
for(let j of [-1,1])B(spinner,chestnut,j*.286,.477,-.119,.143,1.129,.281).rotation.z=.318*j
let fly=part(spinner,'winder',0,1.065,.105)
ring(fly,honey,0,0,0,.911,.089);ring(fly,chestnut,0,0,.036,.844,.044)
for(let i=0;i<6;i++){let a=G(fly);a.rotation.z=i*pi/6;B(a,latte,0,0,0,.053,1.702,.046)}
D(fly,chestnut,0,0,.029,.127,.173)
let handle2=G(fly,.769,0,.209)
D(handle2,rose,0,0,0,.089,.401)
hitbox(fly,0,0,.035,1.42,1.259)
let rest=part(turner,'rest',-.779,1.389,.363)
C(rest,chestnut,0,0,0,.292,.143);C(rest,gold,0,.269,0,.063,.482)
hitbox(rest,0,.24,0,.498,.528,.393)
let sp=spool(rest,0,.341,0,wine,.872)
show(sp,()=>f.spoolOn&&!f.spun)
let reelRest=part(turner,'spindleBase',.782,1.394,.319)
C(reelRest,fir,0,0,0,.28,.151);C(reelRest,ink,0,.093,0,.103,.057)
hitbox(reelRest,0,.076,0,.581,.366,.455)
let spinningRod=G(reelRest,0,.377,0)
C(spinningRod,honey,0,0,0,.077,.602)
for(let j of [-1,1])C(spinningRod,gold,0,j*.246,0,.119,.063)
show(spinningRod,()=>f.rodIn&&!f.spun)
let cordRun=line(turner,wine,[[-.791,1.716,.369],[-.569,2.614,-.221],[0,3.289,-.267],[.64,2.929,-.199],[.776,1.851,.314]],.021)
show(cordRun,()=>f.spoolOn&&f.rodIn&&!f.spun)
let velvet=part(turner,'velvet',0,1.408,.857)
B(velvet,wine,0,0,0,.993,.176,.682,.089)
stitches(velvet,.907,.015,.34,shell)
let without=G(velvet,0,.571,0);doll(without,3);show(without,()=>f.setCharm&&!f.embroidered)

// Graduated spindles on the fixed rail identify the reading order.
for(let j=0;j<4;j++){
 let a=G(cut,(j-1.5)*.102,1.426,.688)
 let h=.04+j*.036
 C(a,latte,0,h/2,0,.031,h)
 for(let y of [0,h])C(a,honey,0,y,0,.037,.023)}
item('embroideryNeedle','刺繍用の針|Embroidery needle',p=>needle(p,true))

function pick(id,at,place,hint,need=[],open){step(id,at,'pick',hint,{place,need,open})}
function use(id,at,tool,target,hint,fx,need=[]){step(id,at,'use',hint,{tool,target,fx,need})}
function mix(id,at,a,b,hint){step(id,at,'mix',hint,{pair:[a,b]})}
function solve(id,at,p,y,kind,answer,hint,drawKey){
 step(id,at,'lock',hint,{pad:[p,0,y,.666],kind,answer,drawer:at+'Tray',drawKey})}
function prize(id,at,p,lock,hint,k=.74){
 pick(id,at,[p,0,.134,-.064,k,-pi/2],hint,[lock],at+'Tray')}

pick('rag','dress',[dress,-.936,1.649,.075,.657],'トルソーの左にある薄紫の布を取る。|Take the lilac cloth beside the dress form.')
pick('linen','seat',[seat,.528,1.8,.104,.873],'長椅子のクッションをずらし、白い布を取る。|Slide the window seat cushion and take the white fabric.',[],'pillow')
use('wash','pane','rag','mist','窓の下半分の曇りを布で拭く。|Use the linen cloth on the foggy lower panes.','wipe')
pick('reel','basket',[basket,.401,.508,.372,.76],'毛糸のかごから赤い糸巻きを取る。|Take the red spool from the basket.')
pick('pinkHalf','basket',[basket,-.362,.509,.347,.674,-pi/2],'ピンクの毛糸玉を持ち上げ、その下の片刃を取る。|Lift the pink ball of yarn to find a scissor blade.',[],'ball')
pick('wire','bolts',[bolt,.789,1.75,.051,.809,-pi/2],'反物の棚の右下に電源コードがある。|Take the power cord from the fabric shelf.')
solve('dropLock','dress',dress,1.242,'droplets','2031','窓の下段のしずくを数え、トルソー台に左から3・1・4・2滴。|Count drops on each lower pane. Set the dress stand to 3, 1, 4, 2.',drops)
prize('brassKey','dress',dressTray,'dropLock','トルソーの引き出しから藤色の鍵を取る。|Collect the lilac key under the dress form.')
step('studioOpen','toStudio','go','藤色の鍵で奥の仕立て室へ。|Unlock the studio with the lilac key.',{tool:'brassKey',fx:'key'})

pick('pin','sew',[ironwork,-.581,1.625,-.11,.697,-pi/2],'ミシンの上にある針を取る。|Pick up the needle on top of the machine.')
solve('umbrellaLock','sew',sew,1.283,'umbrella','3102','店先の傘の額に注目。ミシン下で傘の先を左・右・上・下にする。|Match the umbrella tips in the shop frieze. Point left, right, up, down.',brolly)
prize('greenHalf','sew',sewTray,'umbrellaLock','ミシンの引き出しから緑の片刃を取る。|Retrieve the green blade under the machine.')
mix('shears','sew','pinkHalf','greenHalf','片刃を拡大し、もう片方と組み合わせる。|Inspect one blade and fit the other blade to it.')
use('unwrapped','swatches','shears','paper','布見本の額を覆うリボンをはさみで切る。|Cut the ribbon covering the swatch frame.','cut')
pick('peg','swatches',[patchWall,.977,2.764,.428,.689,-.21],'布見本の額の下辺にフックがある。|Take the hook from the swatch frame ledge.',['unwrapped'])
pick('brush','cut',[cut,.963,1.92,0,.804,-pi/2],'裁断台の粘着ローラーを取る。|Take the lint roller off the cutting bench.')
use('dusted','apron','brush','lint','エプロンに粘着ローラーをかける。|Run the lint roller over the apron.','wipe')
pick('thread','apron',[apron,.271,2.872,.399,.647,-.285],'エプロンの下の棚から黒い糸を取る。|Pick up black thread just below the apron.')
solve('quiltLock','closet',closet,1.279,'grid','101001110','布見本の黄色い丸。上段の左右、中段の右、下段の左と中央を押す。|Copy the yellow spots. Tap both top corners, middle right, bottom left and bottom center.')
prize('ribbon','closet',closetTray,'quiltLock','アイロン台の引き出しにリボンがある。|Take the ribbon under the pressing station.')
use('power','closet','wire','charger','アイロンの台座の差し込み口にコードを挿す。|Plug the cord into the socket below the iron.')
step('hot','closet','act','コードをつないだらアイロンを押して温める。|With power connected, tap the iron to heat it.',{target:'standby',need:['power'],sceneFx:async()=>{
 steam.visible=true;update();await wait(370);steam.visible=false}})
pick('iron','closet',[closet,.073,2.067,.023,1],'温めたアイロンを取る。|Take the hot iron.',['hot'])
pick('loop','closet',[shadeBox,0,.515,0,.627,-pi/2],'アイロン横の木箱のふたを上げて金の輪を取る。|Lift the wooden lid beside the iron for the gold ring.',[],'lid')
solve('colorLock','cut',cut,1.30,'color','1203','店先の棚の糸巻きを低い順に並べると、黄・緑・赤・青。|Sort the shop spools shortest to tallest. Choose yellow, green, red, blue.')
prize('pattern','cut',cutTray,'colorLock','裁断台の引き出しから型紙を取る。|Take the paper pattern under the cutting bench.')
use('matIn','cut','linen','mat','白い布を裁断台の緑のマットに広げる。|Spread the white fabric on the cutting mat.')
use('ironed','cut','iron','mat','白い布にアイロンをかける。|Press the wrinkles out of the fabric.','wipe',['matIn'])
use('trace','cut','pattern','mat','しわを取った布に型紙を置く。|Lay the paper pattern on the pressed fabric.',undefined,['ironed'])
use('trim','cut','shears','mat','型紙に沿って布を裁ちばさみで切る。|Cut around the paper pattern with the scissors.','cut',['trace'])
pick('hem','cut',[mat,0,.049,0,1,-pi/2],'切り取った人形形の布を取る。|Pick up the newly cut fabric.',['trim'])
solve('patchLock','bolts',bolt,1.26,'swatch','1320','仕立て室の布見本の上段に合わせ、桃色の角を左下・右上・右下・左上に。|Match the top swatches. Pink corners go bottom left, top right, bottom right, top left.',patch)
prize('rod','bolts',boltTray,'patchLock','反物の引き出しから木のつむを取る。|Take the spindle under the fabric bolts.')
solve('buttonLock','seat',seat,1.118,'buttons','1203','エプロンのボタンの穴を再現する。縦、右上がり、横、4つ穴。|Match the apron buttonholes. Vertical, rising diagonal, horizontal, four holes.',button)
prize('filling','seat',seatTray,'buttonLock','長椅子の引き出しから綿を取る。|Get the stuffing from the window seat.',.549)
use('snip','dress','shears','ties','ドレスのポケットの交差した糸をはさみで切る。|Snip the crossed threads on the dress pocket.','cut')
pick('handle','dress',[niche,0,-.231,.1,.64],'ポケットの中からミシンのはずみ車を取る。|Retrieve the machine wheel in the pocket.',['snip'])

use('rodIn','turner','rod','spindleBase','糸巻き台の右の穴に木のつむを立てる。|Place the spindle in the right socket of the winding table.')
use('spoolOn','turner','reel','rest','糸巻き台の左の棒に赤い糸巻きを挿す。|Put the red spool on the left post.')
step('spun','turner','act','糸を渡した大きな車輪を回す。|Turn the large winding wheel.',{need:['rodIn','spoolOn'],target:'winder',sceneFx:async()=>{
 for(let a of [-1.64,-3.18,-4.94,0]){fly.rotation.z=a;update();await wait(142)}}})
pick('bobbin','turner',[reelRest,0,.117,0,.827],'右の台座からボビンを取る。|Collect the bobbin from the right base.',['spun'])
mix('stitchedPin','sew','pin','thread','針に黒い糸を通す。|Combine the needle with the black thread.')
use('installed','sew','stitchedPin','eye','ミシン左下の小さな銀の軸に針を付ける。|Fix the needle to the silver clamp on the left.')
use('reelIn','sew','bobbin','axle','ミシンの上の金の棒にボビンを挿す。|Fit the bobbin on top of the sewing machine.')
use('fixedWheel','sew','handle','socket','ミシン右側の軸にはずみ車を付ける。|Attach the wheel to the right side of the machine.')
use('laid','sew','hem','plate','針の下の銀の台に裁断した布を置く。|Place the cut fabric on the metal plate.')
step('sewnUp','sew','act','ミシンの緑のスイッチを押して縫う。|Tap the green switch to sew the fabric.',{need:['installed','reelIn','fixedWheel','laid'],target:'motor',sceneFx:async()=>{
 for(let j=0;j<6;j++){handle.rotation.z=j*1.249;fitted.position.y=j%2?-.248:-.335;fabric.position.z=.153-.054*j;update();await wait(113)}}})
pick('sewn','sew',[plate,0,.026,.062,.821,-pi/2],'縫い終えた袋を取る。|Take the sewn pouch.',['sewnUp'])
step('detached','sew','act','ミシンの針の留め具を押して針を外す。|Tap the needle clamp to release the needle.',{target:'eye',need:['sewn']})
pick('embroideryNeedle','sew',[plate,0,.026,.024,.655,-pi/2],'ミシンの銀の台から針を回収する。|Pick the needle back up from the silver plate.',['detached'])
mix('cloud','sew','sewn','filling','袋に綿を詰める。|Fill the pouch with cotton.')
mix('bowDoll','sew','cloud','ribbon','綿の入った人形にリボンを結ぶ。|Tie the ribbon to the stuffed charm.')
use('setCharm','turner','bowDoll','velvet','糸巻き台の手前の赤い針山に人形を置く。|Stand the ribbon charm on the red cushion at the winding table.')
use('embroidered','turner','embroideryNeedle','velvet','黒い糸の針で顔を刺繍する。|Use the needle to embroider the face.','hit',['setCharm'])
pick('painted','turner',[velvet,0,.096,0,.977],'顔ができた人形を取る。|Pick up the embroidered charm.',['embroidered'])
mix('sunCharm','turner','painted','loop','刺繍した人形に金の輪を付けて、てるてる坊主にする。|Fit the hanging ring to finish the sunshine charm.')
use('fixedHook','pane','peg','bar','窓枠の上の金具にフックを付ける。|Fix the hook to the fitting above the window.')
use('hangCharm','pane','sunCharm','hook','フックにてるてる坊主を吊るす。|Hang the sunshine charm on the hook.')
step('sunny','pane','act','てるてる坊主を押して端に寄せ、上段の空を眺める。|Tap the charm to slide it aside and inspect the sky.',{target:'charm',need:['hangCharm']})
step('weatherLock','notions','lock','窓の上段と同じ順に、雷・雨・晴れ・曇り。|Match the upper panes. Lightning, rain, sun, cloud.',{kind:'weather',answer:'3201',drawKey:weather,pad:[pinBox,-.647,4.311,.39],drawer:'flap'})
pick('finalKey','notions',[pinBox,.557,4.104,.069,.881,-.391],'ミシンの上の小物戸棚から晴れの鍵を取る。|Collect the sun key above the sewing machine.',['weatherLock'],'flap')
step('out','exitDoor','go','晴れの鍵を使って赤い扉を開く。|Unlock the red exit with the sun key.',{tool:'finalKey',fx:'key'})
}
