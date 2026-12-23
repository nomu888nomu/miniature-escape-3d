stages[5]=()=>{
const pine=0x27715a,fir=0x21515a,twig=0x773f2d,cedar=0xb46742,honey=0xd19351,coal=0x393240,
 spruce=0x308986, snow=0xfffaeb,ice=0xaedef0,sky=0x709bd3,cobalt=0x3b608e,night=0x233251,
 cranberry=0xc04142,redwood=0x9b4232,brass=0xedb04a,wool=0xeab17b,steel=0xbdced3,
 berry=0x874871,butter=0xffcc50,mint=0x8ae0bf,L=pi/2
room('スキー玄関|Ski foyer',0x89b7b5,0xad6950,0xffeac4,'panel')
room('暖炉の台所|Hearth kitchen',0xe3be8b,0xa96848,0x82513f,'brick')
room('小さな木工室|Woodcraft room',0xf2d8ae,0xa97458,0x51765e,'stripe')
room('オーロラの展望室|Aurora loft',0x434971,0x8d6972,0xd0b0a4,'plain')
function fret(p,x,y,z,w,c){
 for(let k=-2;k<=2;k++)B(p,c,x+k*w*.17,y,z,.098,.098,.037,.012).rotation.z=pi/4
}
function patch(p,i,r,c=cranberry){
 const q=G(p,0,0,.088);q.scale.setScalar(r)
 if(i===0)for(let j of [-1,1])B(q,c,0,j*.32,0,1.37,.211,.086,.031)
 if(i===1)for(let j of [-1,1])B(q,c,0,0,0,1.62,.224,.086,.029).rotation.z=j*pi/4
 if(i===2)for(let j of [-1,1])B(q,c,j*.346,0,0,.211,1.363,.086,.027)
 if(i===3)for(let j of [-1,1])for(let k of [-1,1])B(q,c,j*.36,k*.36,0,.227,1.221,.096,.029).rotation.z=j*k*pi/4
}
function bird(p,i,r){
 let a=G(p,0,0,.062);a.scale.setScalar(r)
 let c=i>=2?cranberry:night
 if(i%2)a.rotation.y=0;else a.scale.x*=-1
 A(a,c,-.084,-.131,0,.582,.474,.143)
 A(a,snow,.136,-.213,.079,.323,.29,.109)
 A(a,c,.325,.244,.013,.356,.337,.156)
 A(a,snow,.404,.27,.152,.121,.126,.041);A(a,coal,.443,.281,.195,.062)
 solid(a,brass,[[.582,.081],[.92,.134],[.582,.29]],0,0,.047)
 A(a,c,-.562,-.042,0,.394,.097,.069).rotation.z=-.48
 A(a,i>=2?redwood:cobalt,-.24,-.081,.149,.32,.213,.043).rotation.z=-.294
}
function phase(p,i,r){
 D(p,night,0,0,.074,r*.923,.048)
 if(i===0)D(p,brass,0,0,.108,r*.622,.028)
 if(i===1||i===2){D(p,brass,0,0,.108,r*.645,.028);D(p,night,(i===1?.342:-.342)*r,0,.138,r*.591,.021)}
 if(i===3)polygon(p,brass,0,0,.1,r*.732)
}
function pineTree(p,x,y,z,h,covered=true){
 let q=G(p,x,y,z);q.scale.setScalar(h)
 C(q,twig,0,.206,0,.046,.406)
 for(let j=0;j<3;j++){
 let y0=.386+j*.209,k=.276-j*.057
 C(q,j%2?pine:fir,0,y0,0,.006,.389,k)
 if(covered)C(q,snow,0,y0+.071,0,.004,.25,k*.667)}
}
function flake(p,x,y,z,r,c=snow){
 let a=G(p,x,y,z);a.scale.setScalar(r)
 for(let j=0;j<6;j++){
 let b=G(a);b.rotation.z=pi*j/3;B(b,c,0,.432,0,.109,.901,.096)
 for(let k of [-1,1])B(b,c,.118*k,.612,0,.096,.356,.099).rotation.z=-k*.816}
 A(a,c,0,0,0,.151,.151,.072);return a
}
function skis(p,x,y,z,i,c){
 let a=G(p,x,y,z);B(a,c,0,0,0,.335,2.072,.13,.062)
 A(a,c,0,1,.057,.165,.242,.081)
 B(a,snow,0,.39,.069,.312,.706,.047)
 patch(G(a,0,.39,.071),i,.17)
 for(let j of [-1,1])B(a,brass,0,.39+j*.33,.098,.302,.038,.037)
 B(a,coal,0,-.351,.079,.182,.473,.114)
 for(let j of [-1,1])B(a,steel,0,-.351+.177*j,.141,.188,.076,.126)
 B(a,snow,0,-.736,.076,.311,.081,.047)
}
function kettle(p,filled=false){
 let a=G(p)
 lathe(a,spruce,0,-.323,0,[[0,0],[.251,0],[.32,.047],[.349,.168],[.313,.361],[.238,.463],[0,.464]])
 band(a,brass,0,-.277,0,.312,.021)
 ring(a,coal,0,.169,-.027,.274,.026)
 C(a,brass,0,.129,0,.25,.043);A(a,coal,0,.187,0,.067,.056,.067)
 line(a,spruce,[[-.187,-.149,0],[-.337,-.059,0],[-.448,.133,0]],.071)
 C(a,brass,-.449,.143,0,.085,.034)
 if(filled){for(let k=0;k<2;k++)line(a,snow,[[-.45+k*.11,.194,0],[-.395+k*.101,.336,0],[-.431+k*.104,.455,0]],.018)}
 else{A(a,snow,-.069,.169,.073,.195,.051,.125);A(a,snow,-.401,.169,0,.089,.048,.061)}
}
function timber(p){
 for(let j=0;j<3;j++){
 let a=G(p,0,j===1?.141:-.128,(j-1)*.148)
 C(a,twig,0,0,0,.144,.775).rotation.z=L
 C(a,wool,.393,0,0,.128,.028).rotation.z=L
 ring(a,cedar,.409,0,0,.079,.014).rotation.y=L
 for(let k of [-1,1])B(a,honey,k*.205,.083,.076,.196,.057,.049)}
}
function cone(p){
 C(p,twig,0,-.036,0,.102,.611,.118)
 for(let j=0;j<5;j++)for(let k=0;k<6;k++){
 let a=G(p);a.rotation.y=k*pi/3+(j%2)*.514
 A(a,k%2?cedar:twig,0,-.247+j*.123,.172-.019*Math.abs(2-j),.096,.143,.069).rotation.x=.51}
}
function flame(p){
 A(p,0xed6532,0,.021,0,.26,.365,.191)
 A(p,butter,-.024,-.091,.117,.159,.244,.113)
 A(p,0xff9342,.084,.183,0,.107,.327,.101).rotation.z=-.337
}
function mitten(p){
 B(p,cranberry,0,.073,0,.439,.612,.22,.109)
 A(p,cranberry,.252,.061,0,.118,.193,.094).rotation.z=-.419
 B(p,snow,0,-.252,0,.475,.192,.237,.058);flake(p,-.018,.065,.151,.189)
}
function gear(p,c){
 ring(p,c,0,0,0,.277,.066)
 for(let j=0;j<8;j++){let a=G(p);a.rotation.z=j*pi/4;B(a,c,0,.367,0,.105,.129,.094)}
 for(let j=0;j<3;j++)B(p,c,0,0,0,.083,.538,.08).rotation.z=j*pi/3
 D(p,coal,0,0,.02,.089,.088)
}
function optic(p,c,r=.356){
 D(p,c,0,0,0,r,.107)
 ring(p,brass,0,0,0,r+.017,.046)
 A(p,snow,-.13,.153,.061,.066,.039,.016).rotation.z=.604
}
function key(c,tip){return p=>{
 let a=G(p);a.rotation.z=.322;ring(a,c,-.266,0,0,.152,.052)
 B(a,c,.162,0,0,.611,.076,.087)
 for(let j=0;j<2;j++)B(a,c,.316+.128*j,-.087,0,.061,.132,.076)
 if(tip)flake(a,-.268,0,.019,.121,ice)
}}
function keyWind(p){
 for(let j of [-1,1])ring(p,brass,j*.13,.208,0,.133,.038)
 C(p,brass,0,-.124,0,.057,.529)
 C(p,twig,0,-.354,0,.092,.136)
}
function engineWheel(p){
 D(p,night,0,0,0,.329,.096)
 ring(p,cranberry,0,0,.044,.278,.064)
 for(let j=0;j<4;j++)B(p,cranberry,0,0,.066,.048,.537,.037).rotation.z=j*pi/4
 D(p,brass,0,0,.089,.084,.041)
}
function modelTree(p){
 C(p,honey,0,-.357,0,.267,.144)
 pineTree(p,0,-.289,0,.683)
}
function bough(p,x,y,z,w){
 line(p,fir,[[x-w*.5,y,z],[x,y-.122,z],[x+w*.5,y,z]],.038)
 for(let j=-6;j<=6;j++){
 let t=j/6,h=y-.109*(1-t*t)
 A(p,j%2?pine:fir,x+t*w*.46,h,z,.077,.167,.057).rotation.z=-t*.738
 if(j%2===0)A(p,j%4?cranberry:butter,x+t*w*.46,h-.076,z+.041,.063)}
}
function starLens(p){D(p,night,0,0,0,.364,.122);ring(p,brass,0,0,.041,.364,.041);polygon(p,ice,0,0,.074,.302)}
for(let [id,title,model] of [
 ['glove','厚手のミトン|Woollen mitten',mitten],
 ['tinder','乾いた松ぼっくり|Dry pine cone',cone],
 ['doorKey','山小屋の鍵|Cabin key',key(brass,false)],
 ['logs','薪の束|Firewood',timber],
 ['match','マッチ|Matches',p=>{B(p,cranberry,0,0,0,.684,.411,.273);B(p,wool,.202,0,0,.453,.375,.222);for(let j=0;j<3;j++)A(p,redwood,.429,(j-1)*.111,0,.074,.043,.043);let q=G(p,-.062,0,.166);q.scale.setScalar(.386);flame(q)}],
 ['starter','火のついた松ぼっくり|Lit pine cone',p=>{let a=G(p,0,-.171,0);a.scale.setScalar(.667);cone(a);let b=G(p,0,.183,0);b.scale.setScalar(.599);flame(b)}],
 ['coldPot','雪入りのやかん|Kettle of snow',p=>kettle(p,false)],
 ['hotPot','湯の入ったやかん|Hot kettle',p=>kettle(p,true)],
 ['spanner','スパナ|Spanner',p=>{let a=G(p);a.rotation.z=-.663;ring(a,steel,0,-.342,0,.091,.039);B(a,steel,0,.008,0,.103,.579,.096);B(a,steel,0,.229,0,.297,.108,.086);for(let j of [-1,1])B(a,steel,.113*j,.324,0,.087,.221,.083)}],
 ['driverWheel','機関車の車輪|Train wheel',engineWheel],
 ['winder','ぜんまい巻き|Winding key',keyWind],
 ['clockCog','時計の歯車|Clock gear',p=>gear(p,brass)],
 ['gateKey','展望室の鍵|Loft key',key(0xc58754,false)],
 ['blueDisc','青のガラス|Blue glass',p=>optic(p,sky)],
 ['redDisc','赤のガラス|Red glass',p=>optic(p,cranberry)],
 ['violetDisc','紫のフィルター|Violet filter',p=>optic(p,berry)],
 ['tree','小さなもみの木|Miniature fir',modelTree],
 ['snowLens','星の円盤|Star disc',starLens],
 ['finalKey','結晶の鍵|Crystal key',key(steel,true)]
])item(id,title,model)

function wall(i,id,name,left,u,y,size){
 let a=spot(i,id,name,left?-4.218:u,left?u:-4.218,left?L:0,y,size,.169)
 return G(a,0,y,0)
}
let cases={}
function locker(i,id,title,left,u,c,required){
 let w=u>0?2.212:2.851
 let pair=cabinet(i,id,title,left?-3.684:u,left?u:-3.684,left?L:0,w,c,required)
 let [p,d]=pair
 for(let j of [-1,1]){
 let q=G(d,(w/2-.532)*j,.282,.782);flake(q,0,0,0,.118,snow)
 B(p,twig,j*(w/2-.135),1.063,.638,.126,1.467,.126)
 for(let k=0;k<3;k++)A(p,brass,j*(w/2-.135),.768+k*.254,.711,.032)}
 cases[id]=pair
 return p
}
// Ski hut. Side-by-side skis carry a woven four-part code.
door(0,'skiDoor',-2.752,true,cranberry)
let seat=spot(0,'seat','ブーツ用ベンチ|Boot bench',-3.624,-1.176,L,.987,4.092,.607)
for(let j of [-1,1])for(let k of [-1,1])B(seat,twig,j*1.309,.528,.504*k,.136,1.021,.131)
B(seat,cedar,0,.269,0,2.879,.114,1.296)
B(seat,honey,0,1.078,0,3.01,.19,1.324,.071)
for(let j of [-1,1]){
 let boot=G(seat,.206+j*.214,.326,.01);B(boot,cranberry,0,.122,.036,.342,.241,.747,.109);C(boot,cranberry,0,.327,-.175,.151,.424);C(boot,snow,0,.523,-.175,.165,.099);B(boot,coal,0,.041,.057,.337,.076,.755)}
let cushion=part(seat,'cushion',-.673,1.326,0)
B(cushion,cranberry,0,0,0,1.306,.33,1.092,.155);for(let j of [-1,1])B(cushion,snow,j*.454,.146,0,.071,.043,.906)
flake(cushion,0,.172,0,.302,snow).rotation.x=-L
togglePart(cushion,'position','x',-.673,.657)
let rack=wall(0,'rack','スキー板の列|Ski rack',true,-1.174,3.634,3.699)
B(rack,twig,0,.14,.013,3.228,.253,.172);B(rack,honey,0,-.966,.062,3.34,.112,.423)
let patterns=part(rack,'patterns',0,.083,.191)
for(let k=0;k<4;k++)skis(patterns,(k-1.5)*.694,0,0,[2,1,3,0][k],[cobalt,cranberry,pine,wool][k])
hitbox(patterns,0,0,.064,2.876,2.255,.242);clue('rack',patterns,3.059)
let chest=locker(0,'chest','編み模様のたんす|Knit chest',false,-1.149,pine,'weave')
for(let j of [-1,1])pineTree(chest,j*1.061,1.903,0,.614)
let birds=wall(0,'birdhouse','小鳥の掛け時計|Bird clock',false,-1.109,3.945,3.644)
B(birds,twig,0,0,.019,2.892,1.996,.361,.092)
B(birds,cedar,0,0,.206,2.642,1.861,.092)
B(birds,twig,0,-1.055,.044,3.082,.129,.463,.037)
for(let j of [-1,1])B(birds,fir,j*.742,1.128,.036,1.597,.144,.763,.061).rotation.z=-j*.246
let birdLine=part(birds,'birdLine',0,.464,.309)
B(birdLine,snow,0,0,0,2.486,.584,.098)
for(let k=0;k<4;k++)bird(G(birdLine,(k-1.5)*.576,0,.067),[3,0,1,2][k],.306)
clue('birdhouse',birdLine,2.728)
let clockFace=part(birds,'clockFace',0,-.265,.345)
for(let j=0;j<3;j++){D(clockFace,twig,(j-1)*.734,0,0,.339,.139);ring(clockFace,brass,(j-1)*.734,0,.088,.287,.041)}
let timed=part(clockFace,'timed',0,0,.082)
for(let j=0;j<3;j++)glyph(G(timed,(j-1)*.734,0,0),'dial',[3,1,5][j],.308)
hitbox(timed,0,0,.095,2.176,.623);clue('birdhouse',timed,2.467);show(timed,()=>f.strike)
let pin=part(birds,'clockPin',0,-.879,.303)
D(pin,coal,0,0,0,.206,.133);D(pin,brass,0,0,.14,.074,.113);hitbox(pin,0,0,.081,.561,.513,.256)
let cog=G(pin,0,0,.165);gear(cog,brass);cog.scale.setScalar(.514);show(cog,()=>f.clocked)
react(()=>cog.rotation.z=f.strike?.505:0)
let hill=locker(0,'hill','もみの木の棚|Fir cabinet',false,3.017,cranberry,'treeLock')
for(let j of [-1,1])pineTree(hill,j*.746,1.903,0,.833)
let globe=spot(0,'globe','冬のドーム|Winter dome',.858,2.069,.719,1.37,3.831,.331)
stand(globe,1.106,.958,twig)
C(globe,redwood,0,1.147,0,.887,.391)
band(globe,brass,0,1.033,0,.899,.037);band(globe,brass,0,1.304,0,.892,.033)
C(globe,snow,0,1.385,0,.882,.131)
let arch=G(globe,0,1.639,-.052)
for(let j=0;j<3;j++){let a=G(arch);a.rotation.y=(j-1)*.628;let pts=[]
for(let k=0;k<=20;k++)pts.push([Math.cos(k*pi/20)*.817,Math.sin(k*pi/20)*1.069-.194,0])
line(a,ice,pts,.029)}
A(arch,brass,0,.854,0,.112)
let treeSocket=part(globe,'treeSocket',0,1.457,0)
C(treeSocket,twig,0,0,0,.316,.059);C(treeSocket,night,0,.031,0,.251,.041)
hitbox(treeSocket,0,0,0,.654,.453,.657)
let model=G(treeSocket,0,.446,0);modelTree(model);show(model,()=>f.treeIn)
let discSocket=part(globe,'discSocket',0,1.126,.91)
D(discSocket,night,0,0,0,.143,.056);ring(discSocket,brass,0,0,.048,.132,.017)
hitbox(discSocket,0,0,.043,.637,.338)
let inDisc=G(discSocket,0,0,.051);starLens(inDisc);inDisc.scale.setScalar(.417);show(inDisc,()=>f.discIn)
let starLine=part(globe,'starLine',0,1.869,.713)
B(starLine,night,0,0,0,1.687,.396,.074)
for(let i=0;i<5;i++)polygon(starLine,butter,(i-2)*.322,0,.068,[.055,.101,.149][[2,0,1,2,1][i]])
show(starLine,()=>f.sparkle);clue('globe',starLine,1.907)
// Kitchen. A woollen mitten makes handling the hot kettle possible.
door(1,'shopDoor',2.817,false,0x5a9397)
let stove=spot(1,'hearth','鋳鉄のストーブ|Iron stove',-3.487,-1.104,L,1.592,4.28,.343)
B(stove,redwood,0,.138,0,2.958,.248,1.648,.09)
for(let j=-4;j<=4;j++)B(stove,twig,j*.327,.131,.833,.011,.216,.012)
for(let j of [-1,1])for(let k of [-1,1])C(stove,coal,1.005*j,.453,.494*k,.097,.431,.123)
B(stove,coal,0,.712,0,2.524,.251,1.358,.082)
B(stove,coal,0,1.411,-.546,2.388,1.262,.233)
for(let j of [-1,1])B(stove,coal,j*1.063,1.411,0,.324,1.259,1.291,.114)
B(stove,coal,0,2.023,0,2.564,.211,1.483,.079)
for(let y of [.796,1.979])B(stove,brass,0,y,.737,2.418,.041,.039)
C(stove,coal,-.803,3.124,-.205,.192,2.136)
for(let y of [2.349,3.243,4.129])C(stove,brass,-.803,y,-.205,.223,.081)
line(stove,coal,[[-.803,4.037,-.205],[-.803,4.378,-.29],[-.803,4.435,-.819]],.193)
for(let j of [-1,1]){
 B(stove,twig,j*1.069,1.401,.632,.163,.912,.058,.019)
 flake(stove,j*1.069,1.421,.688,.109,brass)
 for(let k of [-1,1])A(stove,brass,j*1.069,1.411+k*.358,.69,.053)
}
let firebox=part(stove,'firebox',0,.853,.081)
B(firebox,night,0,0,0,1.78,.081,.999);hitbox(firebox,0,.411,.339,1.77,.944,.401)
let logsIn=G(firebox,0,.377,.166);timber(logsIn);logsIn.scale.setScalar(1.26);show(logsIn,()=>f.stocked)
let blaze=G(logsIn,0,.196,.244);for(let k=-1;k<=1;k++)flame(G(blaze,k*.269,0,0));show(blaze,()=>f.fire)
let glow=new T.PointLight(0xff9831,0,3.98);stove.add(glow);glow.position.set(0,1.479,.892);react(()=>glow.intensity=f.fire?4.1:0)
let hob=part(stove,'hob',.351,2.141,0)
C(hob,twig,0,0,0,.51,.077);band(hob,brass,0,.045,0,.467,.031)
hitbox(hob,0,.137,0,1.067,.43,1.052)
let hold=G(stove,.869,2.451,.224);mitten(hold);hold.scale.setScalar(.689);show(hold,()=>f.lifted&&!f.hotPot)
let boil=G(hob,0,.441,0);kettle(boil,true);boil.scale.setScalar(1.227);show(boil,()=>f.boil&&!f.lifted)
let logshelf=locker(1,'woodpile','薪の棚|Wood rack',true,3.022,cedar,'song')
for(let j of [-1,1])B(logshelf,twig,j*.903,2.261,.044,.114,.724,.694)
let pantry=locker(1,'pantry','食器棚|Kitchen dresser',false,-1.113,spruce,'chimes')
for(let j=0;j<3;j++){C(pantry,snow,-.946,1.939+.057*j,0,.287,.052);band(pantry,brass,-.946,1.956+.057*j,0,.287,.011)}
let win=wall(1,'winter','凍った窓|Icy window',false,-1.218,4.248,4.297)
B(win,sky,0,0,0,3.549,2.246,.177)
rim(win,0,0,.153,3.736,2.409,.163,.272,snow)
B(win,honey,0,-1.216,.21,3.879,.104,.466)
let frozen=part(win,'frozen',0,0,.221)
B(frozen,ice,0,0,0,3.459,2.073,.112)
for(let k=-3;k<=3;k++)flake(frozen,k*.437,.357*Math.sin(k*2),.091,.178+.024*Math.cos(k))
show(frozen,()=>!f.defrost)
let pines=part(win,'pines',0,0,.29)
B(pines,snow,0,-.88,0,3.363,.296,.167)
for(let k=0;k<4;k++)pineTree(pines,(k-1.5)*.744,-.734,.006,[.543,1.519,1.178,.831][k])
hitbox(pines,0,0,0,3.417,1.959,.273);clue('winter',pines,3.771);show(pines,()=>f.defrost)
let cake=spot(1,'cake','朝食テーブル|Breakfast table',.504,1.835,.423,1.157,3.512,.653)
stand(cake,1.237,1.317,cedar)
C(cake,snow,-.438,1.366,.226,.501,.098);band(cake,brass,-.438,1.416,.226,.408,.019)
for(let j=0;j<3;j++)C(cake,j%2?wool:honey,-.438,1.46+.072*j,.226,.364,.079)
B(cake,butter,-.438,1.686,.226,.219,.084,.197).rotation.y=.462
let cup=G(cake,-.412,1.323,-.619)
C(cup,snow,0,.224,0,.278,.448,.221);C(cup,twig,0,.458,0,.234,.025);ring(cup,snow,.312,.248,0,.125,.031)
flake(cup,0,.231,.264,.144,cranberry)
let napkin=part(cake,'napkin',.567,1.392,.212)
B(napkin,cobalt,0,0,0,.784,.146,.873,.061)
for(let j of [-1,1])B(napkin,snow,.259*j,.062,0,.057,.034,.771)
togglePart(napkin,'position','z',.212,-.585)

// Workshop. A toy train reveals the figures on three parcels.
door(2,'loftDoor',-2.783,true,0x366b58)
let train=spot(2,'train','機関車の模型|Toy locomotive',-3.589,-.987,L,1.681,4.746,.368)
for(let j of [-1,1])for(let k of [-1,1])B(train,twig,j*1.357,.824,k*.572,.174,1.648,.164)
B(train,cedar,0,1.633,0,3.244,.184,1.469,.058)
B(train,cedar,0,.438,0,3.105,.127,1.328)
for(let k=0;k<13;k++)B(train,twig,(k-6)*.247,1.739,.059,.126,.038,.812)
for(let j of [-1,1])B(train,steel,0,1.786,.322*j+.038,3.141,.037,.06)
let loco=G(train,0,1.803,.061)
B(loco,cranberry,0,.487,0,2.778,.21,.748)
B(loco,fir,-.728,.949,0,1.077,.841,.719,.046)
B(loco,cranberry,-.748,1.451,0,1.254,.213,.941,.072)
C(loco,cobalt,.508,.837,0,.34,1.38).rotation.z=-L
C(loco,coal,.906,1.267,0,.166,.3,.123);C(loco,brass,.906,1.429,0,.228,.089)
C(loco,brass,1.198,.832,0,.269,.176).rotation.z=L
for(let j of [-1,1]){D(loco,ice,-.964+.218*j,1.085,.383,.156);ring(loco,brass,-.964+.218*j,1.085,.422,.156,.019)}
for(let j of [-1,1]){let wk=G(loco,.838*j,.279,.357);engineWheel(wk);wk.scale.setScalar(.752)}
let axle=part(loco,'axle',0,.278,.358)
D(axle,coal,0,0,0,.104,.114);D(axle,brass,0,0,.076,.062)
hitbox(axle,0,0,.094,.674,.559,.187)
let installedWheel=G(axle,0,0,.12);engineWheel(installedWheel);installedWheel.scale.setScalar(.762);show(installedWheel,()=>f.wheeled)
let wind=part(loco,'wind',.49,.868,.349)
ring(wind,brass,0,0,0,.126,.04);D(wind,night,0,0,0,.094,.086)
hitbox(wind,0,0,.123,.465,.379,.277)
let windKey=G(wind,0,.074,.223);windKey.rotation.x=.871;windKey.scale.setScalar(.561);keyWind(windKey)
show(windKey,()=>f.wound)
let lever=part(loco,'trainStart',-.393,.918,.423);B(lever,brass,0,0,0,.218,.536,.124)
let knob=G(lever);A(knob,cranberry,0,.097,.144,.124)
react(()=>{knob.position.y=f.running?-.21:0;installedWheel.rotation.z=f.running?1:0;windKey.rotation.z=f.running?1.376:0})
let parcels=part(train,'parcels',0,.913,.069)
for(let i=0;i<3;i++){
 let parcel=G(parcels,(i-1)*.751,0,0)
 B(parcel,[cobalt,redwood,pine][i],0,0,0,.653,.767,.821,.072)
 B(parcel,brass,0,.277,0,.687,.073,.842)
 glyph(G(parcel,0,-.074,.439),'number',[7,2,9][i],.262,snow)
}
clue('train',parcels,2.611)
let flap=G(train,0,1.448,.618)
B(flap,cedar,0,-.47,0,2.497,.932,.118);fret(flap,0,-.47,.088,2.087,brass)
react(()=>flap.rotation.x=f.running?-L:0);show(parcels,()=>f.running)
let boxes=locker(2,'boxes','寄せ木の棚|Inlaid cabinet',false,3.035,cedar,'parcelsLock')
let workshop=locker(2,'workbench','月形の作業台|Moon bench',false,-1.212,fir,'moonLock')
let carver=G(workshop,0,1.909,-.017)
B(carver,redwood,0,.124,0,2.308,.239,1.142,.056)
for(let j of [-1,1]){
 C(carver,steel,j*.863,1.028,-.192,.099,1.613)
 for(let y of [.281,1.75])C(carver,brass,j*.863,y,-.192,.128,.132)}
B(carver,spruce,0,1.873,-.107,2.217,.433,.854,.124)
let bit=part(carver,'bit',0,1.531,.062)
C(bit,coal,0,0,0,.136,.237);C(bit,brass,0,-.123,0,.151,.054);hitbox(bit,0,-.095,0,.554,.417,.287)
let fittedBit=G(bit,0,-.253,0)
C(fittedBit,steel,0,0,0,.099,.25,.042)
show(fittedBit,()=>f.bitIn)
let table=part(carver,'carvingBase',0,.314,.056)
C(table,coal,0,0,0,.493,.142);band(table,brass,0,.057,0,.481,.016);hitbox(table,0,.112,0,1.087,.387,.821)
let block=G(table,0,.421,0);B(block,honey,0,0,0,.572,.7,.538);show(block,()=>f.blankIn&&!f.cutTree)
let cut=part(carver,'cut',.904,1.638,.377)
B(cut,steel,0,-.288,0,.066,.685,.09);A(cut,cranberry,0,-.641,.029,.157)
hitbox(cut,0,-.387,.079,.452,.801,.381)
react(()=>cut.rotation.z=f.cutTree?0:.615)
Object.assign(S.workbench,{y:1.89,size:5.19,tilt:.562})
let cast=spot(2,'cast','木馬の台|Rocking horse',.312,2.219,.188,1.033,3.626,.497)
for(let j of [-1,1]){
 line(cast,twig,[[-1.202,.294,j*.372],[-.916,.139,j*.372],[0,.071,j*.372],[.916,.139,j*.372],[1.202,.294,j*.372]],.08)
 for(let k of [-1,1])B(cast,honey,.552*k,.557,j*.338,.152,1.037,.148).rotation.z=k*.173}
A(cast,honey,0,1.032,0,.874,.353,.467)
A(cast,twig,-.813,.918,0,.125,.381,.162).rotation.z=-.341
A(cast,honey,.592,1.318,0,.216,.538,.248).rotation.z=-.247
A(cast,honey,.811,1.749,0,.389,.218,.214)
C(cast,cedar,.718,1.982,0,.009,.256,.102)
for(let j=0;j<6;j++)A(cast,twig,.274+j*.05,1.255+j*.106,-.014,.139,.094,.155)
A(cast,coal,1.074,1.753,.132,.029)
A(cast,coal,.847,1.807,.188,.047)
C(cast,cranberry,.666,1.471,0,.056,.748).rotation.x=L
B(cast,redwood,-.136,1.297,0,.747,.182,.821,.083)
B(cast,cedar,-.136,1.393,0,.741,.056,.802)
bough(flap,0,-.103,.121,2.013)
// Observatory. A coloured filter makes the star field legible.
door(3,'summitDoor',2.779,false,cobalt)
let scope=spot(3,'scope','真鍮の望遠鏡|Brass telescope',-3.159,-1.123,L,1.73,4.242,.378)
for(let i=0;i<3;i++){let a=G(scope,0,0,0);a.rotation.y=i*pi*2/3
 B(a,cedar,0,1.061,.484,.146,2.246,.132).rotation.x=-.388
 C(a,brass,0,.096,.882,.119,.148)}
C(scope,brass,0,2.129,0,.219,.338)
let barrel=G(scope,0,2.513,0);barrel.rotation.z=.241
C(barrel,cobalt,0,0,0,.329,2.102,.224).rotation.z=L
for(let x of [-.899,-.174,.766,.994])C(barrel,brass,x,0,0,.332-.044*x,.144).rotation.z=L
C(barrel,coal,1.195,0,0,.137,.319).rotation.z=L
let filter=part(barrel,'filter',-.008,0,.29)
D(filter,night,0,0,0,.289,.139);ring(filter,brass,0,0,.082,.289,.038)
let colour=G(filter,0,0,.173);optic(colour,berry,.259);show(colour,()=>f.filtered)
let focus=part(scope,'focus',0,1.911,.31)
D(focus,brass,0,0,.036,.224,.197)
for(let j=-1;j<=1;j++)B(focus,twig,.098*j,0,.139,.036,.191,.031)
hitbox(focus,0,0,.08,.612,.555,.414)
react(()=>focus.rotation.z=f.focused?.892:0)
let skyGlass=wall(3,'skyglass','天窓|Skylight',true,-1.139,4.289,3.467)
B(skyGlass,night,0,0,0,3.065,2.228,.174,.062)
rim(skyGlass,0,0,.161,3.11,2.311,.129,.156,brass)
for(let j=0;j<6;j++){
 let pts=[];for(let k=0;k<10;k++)pts.push([-1.371+k*.302,.419-.111*j+.282*Math.sin(k*.791+.151*j),.146])
 line(skyGlass,[mint,spruce,sky,cobalt,berry,0xca85bb][j],pts,.054)}
let skyMap=part(skyGlass,'skyMap',0,0,.223)
B(skyMap,night,0,0,0,1.91,1.966,.139)
for(let k=0;k<9;k++){
 let x=(k%3-1)*.581,y=(1-Math.floor(k/3))*.581
 if('110010101'[k]==='1')polygon(skyMap,butter,x,y,.144,.23)
 else D(skyMap,spruce,x,y,.113,.187)}
clue('skyglass',skyMap,2.223);show(skyMap,()=>f.focused)
let ra=locker(3,'aurora','夜明けの棚|Dawn chest',true,3.066,cobalt,'starLock')
for(let j of [-1,1])pineTree(ra,j*.661,1.903,0,.893)
let dec=locker(3,'constellations','星図台|Starchart case',false,-1.181,berry,'starry')
for(let j of [-1,1]){
 C(dec,brass,.973*j,1.935,0,.187,.065)
 C(dec,brass,.973*j,2.086,0,.048,.281)
 A(dec,ice,.973*j,2.302,0,.2);band(dec,brass,.973*j,2.302,0,.203,.022)
}
let phases=wall(3,'phases','月の額|Moon frieze',false,-1.165,3.949,3.715)
B(phases,night,0,0,0,3.34,1.331,.144)
rim(phases,0,0,.157,3.348,1.317,.094,.179,brass)
let moonset=part(phases,'moonset',0,0,.169)
for(let j=0;j<4;j++){let a=G(moonset,(j-1.5)*.736,0,0);phase(a,[1,0,3,2][j],.369);ring(a,snow,0,0,.15,.334,.017)}
hitbox(moonset,0,0,.118,3.047,.842,.158);clue('phases',moonset,3.391)
let sampler=spot(3,'sampler','星のテーブル|Stargazer’s table',.344,1.966,.539,1.091,3.238,.676)
stand(sampler,1.111,1.183,cobalt)
C(sampler,night,0,1.217,0,.924,.069)
for(let j=0;j<8;j++)polygon(sampler,brass,.767*Math.sin(j*pi/4),1.26,.767*Math.cos(j*pi/4),.082).rotation.x=-L

item('toolBit','木彫りの刃|Carving bit',p=>{C(p,steel,0,-.121,0,.144,.515,.041);C(p,coal,0,.251,0,.116,.248);band(p,brass,0,.183,0,.127)})
item('woodBlank','木片|Wood blank',p=>{B(p,honey,0,0,0,.575,.712,.551);for(let j=-1;j<=1;j++)B(p,cedar,.146*j,0,.276,.009,.613,.017)})
function get(id,at,msg,place,open='',need=[]){step(id,at,'pick',msg,{place,open,need})}
function use(id,at,tool,target,msg,fx='',need=[]){step(id,at,'use',msg,{tool,target,fx,need})}
function press(id,at,target,msg,need){step(id,at,'act',msg,{target,need})}
function unlock(at,id,kind,answer,msg,need,reward,txt,k=.942,drawKey){
 let [p,d]=cases[at],tray=at+'Tray'
 step(id,at,'lock',msg,{pad:[p,0,1.455,.672],kind,answer,need,drawer:tray,...(drawKey?{drawKey,count:4}:{})})
 get(reward,at,txt,[d,0,.134,0,k,-L],tray,[id])
}
get('glove','seat','ベンチのクッションをずらしてミトンを取る。|Move the bench cushion and take the mitten.',[seat,-.658,1.173,0,.867,-L],'cushion')
get('tinder','chest','二本のもみの木の間から松ぼっくりを取る。|Take the pine cone between the two firs.',[chest,0,1.903,0,1])
unlock('chest','weave','knit','2130','スキー板の模様は、縦二本・ばつ・ひし形・横二本。|Match the skis. Two vertical lines, cross, diamond, two horizontal lines.',[],'doorKey','たんすから真鍮の鍵を取る。|Take the brass key in the drawer.',1.058,patch)
step('toKitchen','skiDoor','go','真鍮の鍵で扉を開く。|Unlock the door with the brass key.',{tool:'doorKey',fx:'key'})
get('logs','woodpile','棚の上の薪を取る。|Take the bundle of logs on the rack.',[logshelf,0,1.903,.143,1.063])
unlock('woodpile','song','birds','3012','玄関の時計の小鳥をまねる。赤右・紺左・紺右・赤左。|Match the birds on the foyer clock. Red right, navy left, navy right, red left.',[],'match','引き出しのマッチを取る。|Take the matches in the drawer.',.944,bird)
step('starter','woodpile','mix','松ぼっくりとマッチを拡大画面で組み合わせる。|Combine the pine cone and the matches.',{pair:['match','tinder']})
use('stocked','hearth','logs','firebox','ストーブの中に薪を置く。|Put the logs in the iron stove.')
use('fire','hearth','starter','firebox','火のついた松ぼっくりで薪に火を移す。|Use the lit pine cone to start the fire.','',['stocked'])
get('coldPot','pantry','食器棚から雪入りのやかんを取る。|Take the kettle of snow from the kitchen dresser.',[pantry,.218,1.903,.007,1.176])
use('boil','hearth','coldPot','hob','ストーブの丸い天板にやかんを置き、雪を溶かす。|Set the kettle on the round hob to melt the snow.','',['fire'])
use('lifted','hearth','glove','hob','熱いやかんにミトンをかぶせる。|Use the mitten on the hot kettle.','',['boil'])
get('hotPot','hearth','ストーブからやかんを持ち上げる。|Lift the hot kettle off the stove.',[stove,.351,2.193,0,1.227],'',['lifted'])
use('defrost','winter','hotPot','frozen','凍った窓に湯をかけ、木の高さを比べる。|Pour warm water over the frosted pane. Compare the trees.','pour')
unlock('hill','treeLock','height','0321','台所の窓の木は低い順を1として、左から1・4・3・2。|From shortest to tallest, rank the kitchen window trees. Set 1, 4, 3, 2.',['defrost'],'spanner','赤い棚のスパナを取る。|Take the spanner from the red cabinet.',1.044)
step('toShop','shopDoor','go','台所の扉のボルトをスパナで外す。|Use the spanner on the kitchen door bolt.',{tool:'spanner',fx:'turn'})
get('driverWheel','boxes','寄せ木の棚の上から車輪を取る。|Take the wheel from the inlaid cabinet.',[boxes,0,1.903,.087,1.12,-L])
use('wheeled','train','driverWheel','axle','機関車の空いている中央の軸に車輪を付ける。|Fit the wheel to the empty middle axle.')
get('winder','cake','朝食テーブルのナプキンをずらし、ぜんまい巻きを取る。|Move the napkin on the breakfast table and take the winder.',[cake,.516,1.318,.305,.73,-L],'napkin')
use('wound','train','winder','wind','車輪の上の丸い穴にぜんまい巻きを差し込む。|Insert the winder into the hole above the wheels.','key')
press('running','train','trainStart','機関車の運転席にある赤いレバーを下げ、下段の荷物を確認。|Pull the red lever in the cab. Check the parcels below.',['wound','wheeled'])
unlock('boxes','parcelsLock','number','729','機関車の下に現れた荷物の番号は、左から7・2・9。|Read the parcel numbers below the train, left to right. Set 729.',['running'],'clockCog','金色の歯車を取る。|Take the golden gear.',1)
use('clocked','birdhouse','clockCog','clockPin','玄関の小鳥の時計の一番下に歯車をはめる。|Fit the gear at the bottom of the bird clock in the foyer.')
press('strike','birdhouse','clockPin','歯車を回す。三つの文字盤に針が出る。|Turn the gear to reveal all three hands.',['clocked'])
unlock('pantry','chimes','dial','315','小鳥の時計は6時・2時・10時。|Match the bird clock. Six, two and ten o’clock.',['strike'],'gateKey','食器棚の鍵を取る。|Take the key from the kitchen dresser.',1.088)
step('toLoft','loftDoor','go','木工室の扉に展望室の鍵を使う。|Use the loft key on the workshop door.',{tool:'gateKey',fx:'key'})
get('blueDisc','sampler','星のテーブルの青いガラスを取る。|Take the blue glass from the stargazer’s table.',[sampler,0,1.247,0,1.058,-L])
unlock('workbench','moonLock','moons','1032','展望室の額の順。左が光る月、満月、星、右が光る月。|Match the loft frieze. Left-lit crescent, full moon, star, right-lit crescent.',[],'redDisc','作業台の引き出しから赤いガラスを取る。|Take the red glass from the workbench drawer.',1,phase)
step('violetDisc','scope','mix','赤と青のガラスを拡大画面で重ねる。|Combine the blue and red glass discs.',{pair:['blueDisc','redDisc']})
use('filtered','scope','violetDisc','filter','望遠鏡の横の丸い枠に紫のフィルターを付ける。|Put the violet filter in the round side port of the telescope.')
press('focused','scope','focus','鏡筒の下の金色のつまみを回し、天窓の星を見る。|Turn the gold knob below the telescope and look at the skylight.',['filtered'])
unlock('constellations','starry','grid','110010101','天窓の星が光るのは上段の左と中央、中段の中央、下段の両端。|Match the skylight. Light the left and centre on top, the middle, and both bottom corners.',['focused'],'woodBlank','星図台の引き出しから木片を取る。|Take the wood blank from the drawer.',.68)
get('toolBit','cast','木馬の鞍にある刃を拾う。|Take the carving bit from the toy saddle.',[cast,-.125,1.421,0,.781,-L])
use('bitIn','workbench','toolBit','bit','木工機の上部から下向きに出ている金具に刃を付ける。|Fit the bit into the socket above the carving platform.')
use('blankIn','workbench','woodBlank','carvingBase','木工機の黒い台に木片を載せる。|Place the wood blank on the black platform.')
press('cutTree','workbench','cut','右のレバーを下げてもみの木を削り出す。|Pull the right lever to carve a miniature tree.',['bitIn','blankIn'])
get('tree','workbench','完成したもみの木を取る。|Take the finished fir tree.',[carver,0,.387,.056,.829],'',['cutTree'])
use('treeIn','globe','tree','treeSocket','玄関のドーム中央のくぼみにもみの木を置く。|Set the fir in the round recess in the foyer dome.')
get('snowLens','aurora','展望室の夜明けの棚にある星の円盤を取る。|Take the star disc from the dawn chest in the loft.',[ra,0,1.903,.018,1,-L])
use('discIn','globe','snowLens','discSocket','ドーム手前の丸いくぼみに星の円盤をはめる。|Fit the disc into the round hole at the front of the dome.')
press('sparkle','globe','discSocket','円盤を押して星を映し、星の大きさを比べる。|Press the disc and compare the sizes of the projected stars.',['treeIn','discIn'])
unlock('aurora','starLock','star','20121','玄関のドームに映った星は、大・小・中・大・中。|The dome stars are large, small, medium, large, medium.',['sparkle'],'finalKey','結晶の鍵を取る。|Take the crystal key.',1.11)
step('escape','summitDoor','go','結晶の鍵で山頂への扉を開く。|Open the summit door with the crystal key.',{tool:'finalKey',fx:'key'})
}
