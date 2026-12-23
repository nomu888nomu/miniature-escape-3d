stages[3]=()=>{
// Cabinet of marine curiosities. All decorative parts are moulded geometry.
const deep=0x20385c,petrol=0x236778,sea=0x259fa5,ice=0x91e5d8,coral=0xed7461,foam=0xfff5db,brass=0xf7ba4b,sand=0xe8ae71,pearl=0xffead7,koi=0xfea248,violet=0x755ba9,kelp=0x429871,night=0x162754
function fish(p,x,y,z,r,c,dir=1){
 const a=G(p,x,y,z);a.scale.set(r*dir,r,r)
 A(a,c,0,0,0,.43,.225,.123)
 for(let j of [-1,1]){A(a,c,-.415,.093*j,0,.114,.189,.043).rotation.z=.65*j;A(a,c,-.084,.16*j,0,.146,.124,.059).rotation.z=.668*j}
 A(a,foam,.214,.04,.109,.073,.073,.022);A(a,night,.23,.04,.128,.041,.041,.018);A(a,foam,.246,.058,.14,.012)
 A(a,c,-.05,-.093,.096,.108,.069,.044).rotation.z=.27
 for(let j=0;j<3;j++)A(a,foam,-.185+j*.072,.079,.111,.018,.019,.01)
 return a
}
function shell(p,x,y,z,r,c){
 let a=G(p,x,y,z);a.scale.setScalar(r)
 for(let i=-3;i<=3;i++){
 let s=G(a,0,-.36,0);s.rotation.z=i*.327
 A(s,i%2?c:pearl,0,.383,.022,.128,.424,.061)}
 A(a,brass,0,-.338,.058,.123,.052,.073);return a
}
function anemone(p,x,y,z,r,c=coral){
 let a=G(p,x,y,z);a.scale.setScalar(r)
 for(let i=-1;i<=1;i++){
 let h=i===0?.978:i<0?.667:.781
 line(a,c,[[0,0,0],[i*.12,.27,.015],[i*.282,h-.23,0],[i*.28,h,.066]],.05)
 A(a,c,.28*i,h,.066,.052)
 line(a,c,[[i*.28,h-.26,0],[i*.28+.11,h-.19,.031],[i*.28+.132,h-.111,0]],.031)}
 A(a,foam,0,.045,.028,.206,.093,.143)
}
function jelly(p,x,y,z,r,c){
 let a=G(p,x,y,z);a.scale.setScalar(r)
 A(a,c,0,.104,0,.446,.331,.301)
 for(let k=-2;k<=2;k++){
 A(a,pearl,k*.154,-.018,.112,.105,.112,.12)
 line(a,k%2?ice:c,[[k*.13,-.07,0],[k*.12+.061,-.275,.017],[k*.137-.06,-.521+.026*k*k,0],[k*.133,-.766+.041*k*k,0]],.027)}

}
function seaBed(p,w,h,nightMode=false){
 let water=nightMode?night:0x50bad0
 B(p,deep,0,0,0,w,h,.142,.068)
 B(p,water,0,0,.089,w-.18,h-.182,.076,.032)
 for(let j of [-1,1]){
 B(p,nightMode?violet:petrol,j*(w/2-.086),0,.128,.16,h,.249,.058)
 B(p,ice,0,j*(h/2-.063),.147,w,.107,.229,.049)
 B(p,brass,0,j*(h/2-.12),.264,w-.19,.031,.038)}
 B(p,nightMode?violet:sand,0,-h/2+.194,.176,w-.329,.162,.136,.033)
 for(let j=0;j<9;j++)A(p,j%2?pearl:nightMode?0x7596dd:0xe8c689,(j-4)*(w-.55)/9,-h/2+.259,.243,.107,.056+.017*(j%3),.056)
 for(let j of [-1,1]){
 anemone(p,j*(w/2-.442),-h/2+.266,.243,.59,j===1?coral:kelp)
 for(let k=0;k<5;k++)ring(p,ice,j*(w/2-.276-.047*Math.sin(k)),(k-2)*.21+.132,.158,.023+.012*(k%3),.009)}
}
function wheel(p,c=coral){
 ring(p,c,0,0,0,.392,.061)
 for(let k=0;k<3;k++)B(p,c,0,0,0,.735,.083,.064,.031).rotation.z=k*pi/3
 D(p,brass,0,0,.016,.112,.136);D(p,deep,0,0,.09,.041,.029)
}
function tube(p,x,y,z,h,c){
 C(p,c,x,y,z,.126,h)
 for(let j of [-1,1]){C(p,deep,x,y+j*(h*.5-.069),z,.167,.131);C(p,brass,x,y+j*(h*.5-.069),z,.171,.035)}
}

room('貝がらの受付|Seashell Lobby',0xffe1bb,0xb07c5b,0x2c868a,'stripe')
room('海水ポンプ室|Pump Gallery',0xbbddd8,0x6c8698,0xf5deb3,'tile')
room('月光の水槽|Moonlight Gallery',0x394a86,0x354363,0xb59fd7,'dots')
const L=pi/2
function drawer(i,id,title,left,x,w,c,lock){
 let [a,b]=cabinet(i,id,title,left?-3.699:x,left?x:-3.699,left?L:0,w,c,lock)
 for(let k of [-1,1]){
 B(a,brass,k*(w/2-.153),1.465,.678,.075,.535,.088)
 D(a,pearl,k*(w/2-.36),1.431,.697,.081,.045)}
 return [a,b]
}
function wall(i,id,title,left,x,y,span){
 let p=spot(i,id,title,left?-4.266:x,left?x:-4.266,left?L:0,y,span,.158)
 return G(p,0,y,0)}
function bracket(a,w,c){
 for(let j of [-1,1]){
 B(a,c,j*(w/2-.113),.527,0,.119,1.054,.112)
 C(a,brass,j*(w/2-.113),1.114,0,.087,.108)}
 B(a,c,0,1.158,0,w,.178,.726,.051)
 for(let j=-4;j<=4;j++)A(a,j%2?pearl:coral,j*(w-.31)/8,1.031,.36,w/17,.171,.047)}
function cushion(p,c){
 let a=G(p)
 A(a,c,0,.31,0,.553,.305,.404)
 A(a,c,.447,.496,.054,.278,.278,.274)
 A(a,c,-.514,.196,.035,.179,.089,.286)
 A(a,c,.141,.133,.312,.154,.075,.201)
 A(a,foam,.489,.407,.259,.125,.096,.069)
 A(a,night,.49,.438,.331,.045,.033,.028)
 for(let j of [-1,1])A(a,night,.47+.127*j,.539,.285,.031)
}
function latch(name,p,x,y,z){
 let a=part(p,name,x,y,z)
 B(a,deep,0,0,0,.328,.651,.129,.058)
 for(let k of [-1,1])D(a,ice,0,k*.226,.093,.047)
 let lever=G(a);B(lever,coral,0,0,.174,.119,.422,.109,.038);C(lever,koi,0,-.127,.249,.073,.296).rotation.z=L
 hitbox(a,0,0,.219,.47,.814,.409)
 return lever
}
function stick(p){C(p,sand,0,0,0,.052,.921);C(p,petrol,0,-.351,0,.078,.281);C(p,brass,0,.384,0,.063,.125)}
function net(p){
 ring(p,brass,0,0,0,.361,.041)
 for(let j=-2;j<=2;j++){
 let d=Math.sqrt(.347*.347-j*j*.0144)
 line(p,ice,[[j*.12,-d,0],[j*.105,.01,-.179],[j*.12,d,0]],.012)
 line(p,foam,[[-d,j*.12,0],[0,j*.105,-.187],[d,j*.12,0]],.012)}
 C(p,coral,0,-.39,0,.071,.145)
}
function battery(p,c,r=.161,h=.605){
 C(p,c,0,0,0,r,h)
 for(let j of [-1,1]){C(p,deep,0,j*h*.455,0,r+.016,.078);C(p,brass,0,j*h*.343,0,r+.013,.036)}
 C(p,brass,0,h*.54,0,r*.427,.064)
 B(p,foam,0,0,r,.133,.046,.025);B(p,foam,0,0,r,.047,.134,.026)
}
function wire(p){
 line(p,coral,[[-.314,.209,0],[-.344,-.242,0],[0,-.378,.126],[.344,-.242,0],[.314,.209,0]],.043)
 for(let j of [-1,1]){C(p,deep,.314*j,.203,0,.101,.152);C(p,brass,.314*j,.346,0,.062,.138)}
}
function keyModel(c,dec){return p=>{
 let a=G(p);a.rotation.z=.321
 ring(a,c,-.3,0,0,.143,.044)
 B(a,c,.151,0,0,.636,.072,.096)
 B(a,c,.054,0,0,.068,.156,.103)
 for(let j of [.286,.432])B(a,c,j,-.084,0,.061,.139,.086)
 if(dec)shell(a,-.3,0,.018,.19,coral)
}}
function torch(p,cell){
 let a=G(p);a.rotation.z=.594
 C(a,violet,0,-.099,0,.149,.659)
 for(let j=0;j<3;j++)C(a,night,0,-.322+.079*j,0,.158,.033)
 C(a,deep,0,.248,0,.246,.222,.148)
 C(a,brass,0,.369,0,.249,.05)
 C(a,cell?ice:foam,0,.417,0,.22,.052)
 D(a,cell?ice:night,0,.01,.155,.089)
}
function jar(p,full){
 C(p,ice,0,-.056,0,.257,.599);C(p,coral,0,.283,0,.284,.136);C(p,foam,0,-.082,0,.264,.336)
 fish(p,0,-.085,.284,.386,petrol)
 if(full){let s=G(p,-.216,.249,.05);s.rotation.z=.51;spoon(s);s.scale.setScalar(.584)}
}
function spoon(p){
 A(p,brass,0,.223,0,.181,.213,.046)
 B(p,brass,0,-.202,0,.067,.542,.051,.025)
 A(p,petrol,0,-.393,0,.058,.083,.042)
}
function lamp(p){A(p,pearl,0,.098,0,.291,.306,.283);C(p,brass,0,-.231,0,.136,.24);for(let j=0;j<3;j++)band(p,deep,0,-.159-j*.069,0,.136,.019)}
function lens(p){D(p,0x8fe7e3,0,0,0,.351,.115);ring(p,brass,0,0,0,.385,.046);A(p,foam,-.129,.146,.061,.089,.039,.014).rotation.z=.558}
function film(p){B(p,night,0,0,0,.947,.556,.079);for(let j=-1;j<=1;j++){D(p,ice,j*.283,0,.036,.122,.026);polygon(p,petrol,j*.283,0,.058,.097)}for(let j=-4;j<=4;j++)for(let k of [-1,1])B(p,brass,j*.104,k*.213,.042,.049,.046,.026)}
for(let [id,name,draw] of [
 ['cloth','海色の布|Blue cloth',p=>{for(let i=-1;i<=1;i++)B(p,i?ice:foam,0,i*.109,0,.756,.109,.472,.051)}],
 ['handle','網の柄|Net handle',stick],
 ['belt','駆動ベルト|Drive belt',p=>{for(let j of [-1,0,1])ring(p,deep,0,0,j*.046,.353,.046)}],
 ['firstKey','貝の鍵|Shell key',keyModel(brass,true)],
 ['meshNet','すくい網|Net head',net],
 ['dipNet','柄つきの網|Dip net',p=>{let a=G(p,0,.241,0);net(a);a.scale.setScalar(.572);let b=G(p,0,-.239,0);stick(b);b.scale.setScalar(.572)}],
 ['valve','ハンドル|Valve wheel',wheel],
 ['powerCell','大型電池|Power cell',p=>battery(p,coral)],
 ['lead','接続コード|Jumper cable',wire],
 ['tokenCoin','真珠のメダル|Pearl token',p=>{D(p,brass,0,0,0,.369,.113);ring(p,sand,0,0,.051,.331,.027);shell(p,0,0,.067,.632,coral)}],
 ['cell','小さな電池|Small battery',p=>battery(p,violet,.114,.492)],
 ['torchBody','電池のないライト|Empty torch',p=>torch(p,false)],
 ['uv','紫のライト|Violet torch',p=>torch(p,true)],
 ['bulb','水槽の電球|Tank bulb',lamp],
 ['glass','丸レンズ|Round lens',lens],
 ['food','魚のえさ|Fish food',p=>jar(p,false)],
 ['scoop','計量さじ|Measuring spoon',spoon],
 ['meal','えさとさじ|Food and spoon',p=>jar(p,true)],
 ['slide','映写フィルム|Projector slide',film],
 ['lastKey','月の鍵|Moon key',keyModel(0xd8dfed,false)]
])item(id,name,draw)

// Shore lobby: red canvas stalls and pale sea glass.
door(0,'pierDoor',-2.727,true,petrol)
let [pier,ht]=drawer(0,'pier','海藻の棚|Kelp shelf',true,-1.25,2.979,sea,'heights')
for(let j of [-1,1])anemone(pier,j*1.119,1.903,0,.849,j===1?kelp:coral)
let shoal=wall(0,'shoal','珊瑚の水槽|Coral tank',true,-1.25,4,4.22)
seaBed(shoal,3.737,2.167)
let school=part(shoal,'school',0,0,.363)
for(let j=0;j<4;j++)fish(school,(j-1.5)*.753,.052,0,.668,palette[[2,0,3,1][j]])
hitbox(school,0,0,0,3.176,.838,.159);show(school,()=>f.clean);clue('shoal',school,3.486)
let dirt=part(shoal,'dirt',0,0,.382)
for(let j=-4;j<=4;j++)A(dirt,j%2?0x788765:0x84936d,j*.315,.073*Math.sin(j),0,.421,.449+.066*Math.cos(j),.063)
show(dirt,()=>!f.clean)
let [ticket,ct]=drawer(0,'ticket','アザラシの窓口|Seal booth',false,-1.187,2.86,coral,'colors')
let canopy=G(ticket,0,1.903,-.371);bracket(canopy,2.789,petrol)
let seal=part(ticket,'seal',-.544,1.903,.183);cushion(seal,0x96b2bf)
togglePart(seal,'position','x',-.544,.594)
Object.assign(S.ticket,{size:4.698,y:1.483,tilt:.653})
let plaque=wall(0,'sign','貝の看板|Shell sign',false,-1.187,4.946,3.854)
B(plaque,petrol,0,0,.051,3.112,1.087,.134,.062);rim(plaque,0,0,.158,3.076,1.056,.06,.097,brass)
for(let j of [-1,1])shell(plaque,j*1.332,0,.227,.348,pearl)
let inkpad=part(plaque,'inkpad',0,0,.219)
B(inkpad,deep,0,0,0,2.229,.831,.068)
for(let j=-2;j<=2;j++)ring(inkpad,violet,j*.419,0,.058,.177,.016)
let stars=part(plaque,'stars',0,0,.336)
for(let j=0;j<5;j++)polygon(stars,foam,(j-2)*.418,0,0,[.084,.132,.187][[1,2,0,2,1][j]])
hitbox(stars,0,0,0,2.322,.813,.171);clue('sign',stars,2.653);show(stars,()=>f.litSign)
let [kiosk,st]=drawer(0,'kiosk','メダル交換棚|Token counter',false,2.974,2.21,petrol,'shapes')
let fluke=G(kiosk,.635,1.903,0);C(fluke,brass,0,.042,0,.304,.084)
C(fluke,brass,0,.317,0,.036,.566);shell(fluke,0,.763,0,.883,pearl)
for(let j of [-1,1]){const a=G(st,.61*j,.303,.751);shell(a,0,0,0,.261,pearl)}
let basin=spot(0,'basin','タイドプール|Tide pool',.393,1.826,.715,1.086,3.806,.881)
shade(basin,0,.013,0,3.1,3.132)
for(let y of [.129,.606,.977])C(basin,y===.606?petrol:sand,0,y,0,y===.606?.852:1.035,y===.606?.836:.223)
C(basin,sea,0,1.153,0,1.191,.179)
C(basin,0x68cadd,0,1.25,0,1.137,.058)
band(basin,pearl,0,1.274,0,1.168,.082)
for(let j=0;j<10;j++)A(basin,j%2?brass:foam,.876*Math.sin(.628*j),1.291,.876*Math.cos(.628*j),.097,.035,.081)
let sunken=part(basin,'sunken',0,1.276,0);sunken.rotation.x=-L;wheel(sunken);show(sunken,()=>!f.caught)
for(let j of [-1,1]){anemone(basin,.646*j,1.236,-.484,.516,j===1?kelp:coral);shell(basin,.778*j,1.319,.198,.343,pearl).rotation.x=-L}
// Filter hall
door(1,'reefDoor',2.737,false,0x288179)
D(doors.reefDoor.lock,night,0,-.128,.081,.124);ring(doors.reefDoor.lock,pearl,0,-.128,.115,.123,.016)
let [pump,at]=drawer(1,'pump','循環ポンプ|Circulation pump',true,-1.297,2.863,0x4c88a5,'directions')
Object.assign(S.pump,{size:5.21,y:1.925,tilt:.572})
let motor=G(pump,0,1.903,0)
B(motor,deep,0,.843,0,2.724,1.656,.952,.216);B(motor,petrol,0,.873,.459,2.536,1.39,.107,.061)
for(let j of [-1,1])tube(motor,j*.922,1.66,-.044,.666,sea)
line(motor,sand,[[-.926,1.933,-.044],[-.866,2.246,-.044],[.866,2.246,-.044],[.926,1.933,-.044]],.098)
let spindle=part(motor,'spindle',-.723,.858,.596)
D(spindle,brass,0,0,0,.214,.171);D(spindle,night,0,0,.101,.081,.082);hitbox(spindle,0,0,.12,.587,.631)
let fittedWheel=G(spindle,0,0,.166);wheel(fittedWheel);show(fittedWheel,()=>f.wheelIn)
let wheels=part(motor,'wheels',.518,.908,.574)
for(let j of [-1,1]){D(wheels,brass,0,j*.335,0,.192,.201);D(wheels,deep,0,j*.335,.113,.064,.039)}
hitbox(wheels,0,0,.123,.69,1.233)
let fittedBelt=G(wheels)
for(let j of [-1,1]){ring(fittedBelt,night,0,j*.335,.051,.225,.043);B(fittedBelt,night,j*.229,0,.051,.081,.692,.083)}
show(fittedBelt,()=>f.beltIn);react(()=>fittedWheel.rotation.z=f.pumping?.536:0)
let [pwr,gt]=drawer(1,'relay','電源盤|Power station',true,3.071,2.328,deep,'gridLock')
Object.assign(S.relay,{size:4.799,y:1.756,tilt:.56})
let relay=G(pwr,0,1.903,-.204)
B(relay,sea,0,.753,0,2.437,1.493,.583,.086)
let sockets=part(relay,'sockets',-.216,.816,.339)
for(let j of [-1,1]){D(sockets,brass,j*.231,0,0,.136);D(sockets,deep,j*.231,0,.051,.073)}
hitbox(sockets,0,0,.069,.795,.799)
let cable=G(sockets,0,-.071,.141);wire(cable);cable.scale.setScalar(.736);show(cable,()=>f.wired)
let batterySlot=part(relay,'batterySlot',-.874,.776,.326)
B(batterySlot,night,0,0,0,.466,.924,.081)
for(let j of [-1,1])B(batterySlot,brass,0,j*.419,.072,.393,.069,.131)
let powerInside=G(batterySlot,0,0,.129);battery(powerInside,coral);show(powerInside,()=>f.installed)
let arm=latch('breaker',relay,.757,.774,.296);react(()=>arm.rotation.x=f.power?.706:-.706)
let panel=wall(1,'diagram','発光パネル|Light panel',true,3.071,4.491,3.067)
B(panel,deep,0,0,.05,2.576,1.116,.177);rim(panel,0,0,.161,2.56,1.104,.082,.137,ice)
let electric=G(panel,0,0,.201)
for(let i=0;i<4;i++)ring(electric,petrol,(i-1.5)*.536,0,0,.168,.027)
show(electric,()=>!f.power)
let symbols=part(panel,'symbols',0,0,.238)
for(let j=0;j<4;j++)shape(symbols,foam,(j-1.5)*.497,0,0,.19,[3,1,2,0][j])
hitbox(symbols,0,0,.048,2.275,.823);clue('diagram',symbols,2.715);show(symbols,()=>f.power)
let [store,bt]=drawer(1,'tools','予備品の棚|Spare parts',false,-1.017,2.934,petrol,'sizes')
for(let j of [-1,1]){B(store,sand,1.216*j,2.101,0,.211,.407,1.148);B(store,brass,1.216*j,2.326,0,.245,.059,1.177)}
let levels=wall(1,'levels','水位計|Water gauges',false,-1.643,4.035,4.58)
B(levels,sand,.224,0,-.021,4.289,2.087,.129,.062);let gauges=part(levels,'gauges',-.838,0,.231)
B(gauges,deep,0,0,-.136,2.029,2.015,.239)
let lamps=part(levels,'lamps',1.298,0,.288)
B(lamps,petrol,0,0,-.184,1.846,1.862,.265)
for(let j=0;j<4;j++){
 let x=(j-1.5)*.451
 tube(gauges,x,0,0,1.793,0x557386)
 let h=[3,1,2,4][j]*.371
 show(C(gauges,ice,x,-.742+h*.5,.036,.131,h),()=>f.pumping)
 for(let k=0;k<3;k++)B(gauges,foam,x,(k-1)*.372,.171,.288,.027,.03)}
for(let j=0;j<9;j++){
 let x=(j%3-1)*.586,y=(1-Math.floor(j/3))*.586
 D(lamps,deep,x,y,0,.252);D(lamps,sea,x,y,.058,.194)
 if('011101110'[j]==='1'){let a=G(lamps);D(a,palette[1],x,y,.11,.204);show(a,()=>f.pumping)}}
clue('levels',gauges,2.371);clue('levels',lamps,2.225)
let bench=spot(1,'bench','整備用スツール|Mechanic’s stool',.64,1.852,.526,1.069,3.146,.592)
stand(bench,1.042,1.109,sand)
let towel=part(bench,'towel',-.271,1.283,-.069)
for(let i=-1;i<=1;i++)B(towel,i?sea:foam,0,i*.093,0,.876,.108,.976,.049)
togglePart(towel,'position','x',-.271,.357)

// Moonlit hall; projection hardware and animal displays have separate focus.
door(2,'homeDoor',2.709,false,0x66609e)
let [crad,dt]=drawer(2,'cradle','星雲の棚|Nebula chest',true,-1.329,2.746,violet,'dialLock')
for(let i of [-1,1])anemone(crad,1.146*i,1.903,0,.806,i===1?ice:coral)
let dome=wall(2,'drift','くらげの水槽|Jellyfish tank',true,-1.329,4.069,4.53)
seaBed(dome,3.938,2.368,true)
let sleepy=G(dome,0,0,.353)
for(let j=0;j<4;j++)jelly(sleepy,(j-1.5)*.722,.097+.163*Math.sin(3*j+1),0,.487,0x53649a)
sleepy.traverse(m=>{if(m.material)m.material=mats[deep]})
show(sleepy,()=>!f.glow)
let schoolJ=part(dome,'schoolJ',0,.112,.316)
for(let j=0;j<4;j++){
 let x=(j-1.5)*.766
 jelly(schoolJ,x,.161,0,.662,[0xfba9c8,ice,0xd6acf5,0x78c1f6][j])
 for(let i=0;i<[4,1,5,2][j];i++)A(schoolJ,brass,x-.123+.121*(i%3),.203+.091*Math.floor(i/3),.222,.046)
}
hitbox(schoolJ,0,0,.121,3.159,1.158,.38);show(schoolJ,()=>f.glow);clue('drift',schoolJ,3.361)
let bulbSocket=part(dome,'bulbSocket',0,.946,.372)
C(bulbSocket,brass,0,.028,0,.166,.211);C(bulbSocket,night,0,-.084,0,.122,.062)
hitbox(bulbSocket,0,0,.042,.691,.486,.241)
let inBulb=G(bulbSocket,0,-.247,0);inBulb.rotation.z=pi;lamp(inBulb);inBulb.scale.setScalar(.524);show(inBulb,()=>f.bulbIn)
let cord=part(dome,'lightCord',1.767,.449,.297)
C(cord,pearl,0,0,0,.025,1.161);A(cord,brass,0,-.626,0,.092,.146,.092)
hitbox(cord,0,-.457,0,.377,1.032,.318);react(()=>cord.position.y=f.glow?.316:.449)
let [rays,rt]=drawer(2,'rays','エイの棚|Ray chest',false,-1.189,2.828,0x537ac0,'spots')
for(let j of [-1,1])shell(rays,j*1.046,2.213,0,.671,violet)
let screen=wall(2,'projection','丸窓のスクリーン|Porthole screen',false,-1.189,4.016,3.723)
D(screen,deep,0,0,0,1.356,.166);ring(screen,brass,0,0,.113,1.334,.092)
for(let j=0;j<12;j++)A(screen,foam,1.338*Math.sin(j*pi/6),1.338*Math.cos(j*pi/6),.193,.029)
let dialView=part(screen,'dialView',0,0,.197)
D(dialView,ice,0,0,0,1.221,.081)
for(let j=0;j<3;j++)glyph(G(dialView,(j-1)*.693,0,.086),'dial',[5,3,2][j],.349)
clue('projection',dialView,2.691);show(dialView,()=>f.shining)
for(let j=0;j<13;j++){let t=2*pi*j/13;polygon(screen,ice,Math.sin(t)*1.061,Math.cos(t)*1.061,.117,.041+.026*(j%3))}
let moon=G(screen,0,0,.151);D(moon,pearl,-.08,0,.01,.461);D(moon,deep,.068,.114,.075,.421);show(moon,()=>!f.shining)
let beam=spot(2,'beam','小型映写機|Slide projector',-3.162,3.167,L,1.664,4.105,.443)
stand(beam,1.082,1.237,0x916b6d)
let body=G(beam,0,1.262,0)
B(body,night,0,.197,0,1.687,.346,1.085,.057)
B(body,violet,0,.838,0,1.815,1.145,1.156,.183)
for(let k=0;k<4;k++)B(body,deep,.686,.463+.123*k,.582,.264,.047,.066)
let barrel=part(body,'barrel',-.269,.883,.642)
D(barrel,deep,0,0,0,.484,.347);ring(barrel,brass,0,0,.187,.433,.039)
let inGlass=G(barrel,0,0,.222);lens(inGlass);show(inGlass,()=>f.lensIn)
let slot=part(body,'slideSlot',0,1.403,.037)
B(slot,night,0,0,0,1.04,.086,.196)
for(let j of [-1,1])B(slot,brass,0,.043,j*.086,1.052,.087,.034)
hitbox(slot,0,.097,0,1.114,.341,.441)
let inSlide=G(slot,0,.124,0);film(inSlide);show(inSlide,()=>f.slideIn)
let play=part(body,'play',.526,1.144,.592)
D(play,brass,0,0,0,.146,.077);D(play,coral,0,0,.061,.096,.078);hitbox(play,0,0,.059,.44,.401,.234)
let feed=spot(2,'feed','さかなの食卓|Feeding pool',.586,1.737,.515,1.201,3.857,.725)
C(feed,violet,0,.436,0,1.278,.827,1.143);C(feed,deep,0,.839,0,1.358,.141)
band(feed,brass,0,.136,0,1.162,.037)
C(feed,sea,0,.911,0,1.212,.068)
for(let j=0;j<5;j++)A(feed,ice,(j-2)*.376,.952,.478+.038*Math.sin(j),.031,.019,.031)
let plate=part(feed,'plate',0,1.064,-.876)
C(plate,foam,0,0,0,.366,.106);band(plate,brass,0,.044,0,.311,.026)
let full=G(plate);for(let i=0;i<7;i++)A(full,sand,.06*Math.sqrt(i)*Math.sin(i*2.4),.093,.06*Math.sqrt(i)*Math.cos(i*2.4),.057)
show(full,()=>f.fed)
let school2=part(feed,'school2',0,1.018,.018)
let guide=G(school2);guide.rotation.x=-L
for(let j=0;j<4;j++){
 let a=fish(guide,(j-1.5)*.518,0,0,.443,j%2?koi:coral)
 a.rotation.z=(1-[3,0,2,1][j])*L
}
hitbox(school2,0,0,0,2.091,.173,.743)
show(school2,()=>f.fed);clue('feed',school2,2.686,1.56)
for(let j of [-1,1]){anemone(feed,j*.797,.954,-.411,.394,j===1?violet:coral);shell(feed,j*.737,.952,.521,.398,pearl).rotation.x=-L}
let decals=G(feed,0,.414,1.214);fish(decals,0,0,0,.762,foam)

item('bowl','貝の小皿|Shell bowl',p=>{C(p,pearl,0,-.04,0,.41,.222,.263);C(p,ice,0,.076,0,.369,.017);band(p,brass,0,.082,0,.397,.023)})
B(plaque,sand,0,-.879,.223,1.241,.112,.941)
for(let j of [-1,1])B(plaque,brass,j*.451,-.984,.153,.059,.191,.432)
show(plate,()=>f.bowlIn)
let mat=part(feed,'placemat',0,.941,-.876);C(mat,brass,0,0,0,.387,.057);C(mat,deep,0,.036,0,.322,.028)
hitbox(plate,0,.053,0,.752,.338,.726)
function get(id,at,msg,place,open='',need=[]){step(id,at,'pick',msg,{place,open,need})}
function use(id,at,tool,target,msg,fx='',need=[]){step(id,at,'use',msg,{tool,target,fx,need})}
function press(id,at,target,msg,need){step(id,at,'act',msg,{target,need})}
function locker(at,id,kind,answer,msg,need,reward,text,drawer,size=1){
 let tray=at+'Tray';step(id,at,'lock',msg,{pad:[S[at].p,0,1.455,.672],kind,answer,need,drawer:tray})
 get(reward,at,text,[drawer,0,.134,0,size,-L],tray,[id])
}
get('cloth','ticket','アザラシのぬいぐるみをずらし、布を取る。|Move the plush seal and take the cloth.',[ticket,-.522,1.903,.211,.818],'seal')
use('clean','shoal','cloth','dirt','ガラスに付いた藻を布で拭き、魚の色を見る。|Wipe the algae off the glass. Look at the fish colours.','wipe')
get('belt','pier','サンゴの間から紺色のベルトを取る。|Take the dark belt between the corals.',[pier,0,1.903,.102,1,-L])
get('handle','kiosk','金色の飾りの左にある細い柄を取る。|Pick up the slim handle left of the gold ornament.',[kiosk,-.38,1.903,0,1,-L])
locker('ticket','colors','color','2031','水槽の魚を左から、緑・赤・青・黄。|Match the fish from left to right. Green, red, blue, yellow.',['clean'],'firstKey','引き出しから貝の鍵を取る。|Take the shell key from the drawer.',ct,1.076)
step('next','pierDoor','go','貝の鍵を鍵穴に使う。|Use the shell key in the door.',{tool:'firstKey',fx:'key'})
get('meshNet','tools','棚の天板から網を取る。|Pick up the net on the cabinet.',[store,0,1.903,0,1,-L])
step('dipNet','tools','mix','網と柄を拡大画面で取り付ける。|Combine the net and handle in the item view.',{pair:['meshNet','handle']})
use('caught','basin','dipNet','sunken','受付に戻り、網で赤いハンドルをすくう。|Back in the lobby, scoop out the red wheel with the net.','hit')
get('valve','basin','縁に引き上げたハンドルを取る。|Take the wheel on the rim.',[basin,0,1.355,.926,.708,-L],'',['caught'])
use('wheelIn','pump','valve','spindle','赤いハンドルをポンプ左の軸に付ける。|Fit the wheel to the left shaft on the pump.')
use('beltIn','pump','belt','wheels','ポンプ右の上下の滑車にベルトを掛ける。|Loop the belt over the pair of pulleys.')
press('pumping','pump','spindle','ハンドルを回して水を送る。水位計を調べよう。|Turn the wheel to pump water. Inspect the gauges.',['wheelIn','beltIn'])
locker('pier','heights','height','2013','水位計の4本の管を見比べ、左から3・1・2・4段。|Match the four water levels from left to right. Set 3, 1, 2, 4 bars.',['pumping'],'powerCell','引き出しの大きな電池を取る。|Take the large cell in the drawer.',ht)
locker('relay','gridLock','grid','011101110','水位計の右と同じく、左上・中央・右下だけ青緑に残す。|Match the panel beside the gauges. Leave only the top left, centre and bottom right teal.',['pumping'],'lead','電源盤の引き出しから赤いコードを取る。|Take the red jumper cable from the drawer.',gt,.794)
use('wired','relay','lead','sockets','中央の差し込み口をコードでつなぐ。|Connect the middle sockets with the cable.')
use('installed','relay','powerCell','batterySlot','大きな電池を左のくぼみにはめる。|Put the large cell in the recess on the left.')
press('power','relay','breaker','電源盤の右の赤いレバーを倒す。壁の図形を確認する。|Flip the red switch on the right. Check the wall panel.',['installed','wired'])
locker('kiosk','shapes','shape','3120','ポンプ室で光った図形は星・三角・四角・丸。|The lit panel in the pump room shows a star, triangle, square, circle.',['power'],'tokenCoin','引き出しから真珠のメダルを取る。|Take the pearl token from the drawer.',st)
get('cell','bench','スツールのタオルをずらし、小さな電池を取る。|Slide the towel on the stool and pick up the small battery.',[bench,-.366,1.109,.074,.929,-L],'towel')
step('deeper','reefDoor','go','真珠のメダルを扉の取っ手の下に入れる。|Place the pearl token below the door knob.',{tool:'tokenCoin'})
get('torchBody','rays','棚の上の紫のライトを取る。|Take the violet torch on top of the chest.',[rays,0,1.903,.03,.967,-L])
step('uv','rays','mix','ライトと小さな電池を拡大画面で合わせる。|Combine the small battery and the torch.',{pair:['torchBody','cell']})
use('litSign','sign','uv','inkpad','受付の看板の五つの輪に紫のライトを当てる。|Shine the violet torch on the five rings in the lobby.','wipe')
locker('tools','sizes','star','12021','看板の星は中・大・小・大・中。|The stars on the sign are medium, large, small, large, medium.',['litSign'],'bulb','棚から電球を取り出す。|Take the bulb from the drawer.',bt,.824)
use('bulbIn','drift','bulb','bulbSocket','くらげの水槽の上部に電球を取り付ける。|Fit the bulb at the top of the jellyfish tank.')
press('glow','drift','lightCord','水槽の右のひもを引く。くらげを拡大する。|Pull the cord on the right. Inspect the jellyfish.',['bulbIn'])
locker('rays','spots','dots','3041','くらげの金色の点は左から4・1・5・2個。|Count the gold spots on the jellyfish. Set 4, 1, 5, 2.',['glow'],'glass','引き出しからレンズを取る。|Take the lens from the drawer.',rt)
use('lensIn','beam','glass','barrel','映写機の正面にはめる。|Fit the lens on the front of the projector.')
get('food','cradle','棚から魚のえさの瓶を取る。|Take the jar of fish food.',[crad,0,1.903,0,.967])
get('scoop','beam','映写機の手前のさじを取る。|Take the spoon in front of the projector.',[beam,0,1.237,.842,.717,-L])
step('meal','feed','mix','魚のえさと計量さじを合わせる。|Combine the food and measuring spoon.',{pair:['food','scoop']})
get('bowl','sign','受付の看板の下の白い小皿を取る。|Take the white bowl beneath the lobby sign.',[plaque,0,-.823,.264,.972])
use('bowlIn','feed','bowl','placemat','丸い水槽の奥の丸い印に小皿を置く。|Place the bowl on the circle at the back of the round pool.')
use('fed','feed','meal','plate','小皿にえさを入れ、魚の向きを確かめる。|Spoon food onto the plate. Check which way each fish points.','pour',['bowlIn'])
locker('pump','directions','arrow','3021','えさを食べに来た魚の向きは左・上・下・右。|The feeding fish face left, up, down, right.',['fed'],'slide','引き出しのフィルムを取る。|Take the slide from the pump drawer.',at)
use('slideIn','beam','slide','slideSlot','映写機の上にフィルムを差し込む。|Fit the slide into the slot on top of the projector.')
press('shining','beam','play','映写機の赤いボタンを押し、右の丸窓を見る。|Press the red button and inspect the porthole.',['lensIn','slideIn'])
locker('cradle','dialLock','dial','532','丸窓と同じく10時・6時・4時に合わせる。|Point the hands to ten, six and four o’clock as seen on the screen.',['shining'],'lastKey','引き出しの銀色の鍵を取る。|Take the silver key from the drawer.',dt)
step('escape','homeDoor','go','銀色の鍵で最後の扉を開く。|Unlock the last door with the silver key.',{tool:'lastKey',fx:'key'})
}
