stages[1]=()=>{
const cream=0xfff1d4,caramel=0xc06a2e,crust=0xe89948,pale=0xffca76,choc=0x602f25,red=0xc7383d,navy=0x244c58,turq=0x6ea69a,green=0x678443,steel=0xb5c4c0,gold=0xe8aa45,wood=0x975635,tea=0x974342,white=0xfff9ee,pi=Math.PI
function wheatsheaf(p,x,y,z,k=1){
 let a=G(p,x,y,z);a.scale.setScalar(k)
 for(let j=-1;j<=1;j++){
 let s=G(a);s.rotation.z=j*.38
 B(s,gold,0,.21,0,.023,.84,.024)
 for(let l=0;l<4;l++)for(let v of [-1,1])A(s,pale,.072*v,.29+.13*l,0,.052,.107,.043).rotation.z=-.508*v
 A(s,pale,0,.853,0,.054,.133,.044)}
 for(let j of [-1,1])A(a,red,j*.108,0,.052,.124,.054,.056).rotation.z=.35*j
 A(a,tea,0,0,.069,.066)}
function baguette(p,x,y,z,k=1){
 let a=G(p,x,y,z);a.scale.setScalar(k)
 A(a,caramel,0,0,0,.19,.652,.156)
 A(a,crust,0,.045,.031,.179,.589,.157)
 for(let j=-2;j<=2;j++)A(a,cream,0,.17*j,.188-.011*j*j,.124,.044,.017).rotation.z=.348}
function loaf(p,x,y,z,k=1){
 let a=G(p,x,y,z);a.scale.setScalar(k)
 B(a,caramel,0,0,0,.883,.432,.524,.144)
 for(let j=-1;j<=1;j++)A(a,crust,j*.259,.157,0,.187,.213,.26)
 for(let j=-1;j<=1;j++)A(a,pale,j*.268,.291,.175,.102,.054,.03).rotation.x=-.516}
function bun(p,x,y,z,c=crust,k=1,filled=true){
 let a=G(p,x,y,z);a.scale.setScalar(k)
 for(let j=0;j<6;j++){let s=G(a);s.rotation.y=j*pi/3
 A(s,c,.217,0,0,.212,.144,.155)
 if(filled)for(let t of [-1,1])A(s,cream,.281,.126,.041*t,.037,.009,.017).rotation.y=-.39*t}
 A(a,c,0,0,0,.206,.108,.206)
 if(filled)A(a,red,0,.111,0,.149,.057,.149);return a}
function churn(p,x,y,z,c,r){
 let a=G(p,x,y,z);a.scale.setScalar(r)
 C(a,c,0,.385,0,.472,.752,.396)
 for(let j of [0,.182,.549,.77])C(a,wood,0,j,0,.405+j*.101,.054)
 for(let i=0;i<18;i++){let s=G(a);s.rotation.y=i*pi/9;B(s,caramel,0,.385,.434,.028,.753,.024).rotation.x=.098}
}

room('パンの売場|Bread shop',0xf8ce99,0xb4774d,0x8b4337,'stripe')
room('こね場|Mixing room',0xb3d9cd,0xc39771,0x38756b,'tile')
room('石窯の部屋|Oven room',0xe2a078,0x9d653d,0xffd49d,'brick')
rug(0,1.183,1.619,2.195,1.735,tea)
function cakeStand(p,x,y,z,r,c=white){
 C(p,c,x,y+.052,z,r*.692,.092,r*.754)
 C(p,gold,x,y+.156,z,r*.155,.228)
 C(p,c,x,y+.288,z,r,.089,r*.8)
 band(p,gold,x,y+.32,z,r,.019)}
function bell(p,x,y,z){
 C(p,choc,x,y+.04,z,.286,.077);C(p,gold,x,y+.098,z,.24,.05)
 A(p,gold,x,y+.099,z,.236,.191,.236);C(p,wood,x,y+.293,z,.029,.091)
 C(p,red,x,y+.356,z,.104,.055)}
function note(at,p,id,x,y,z,k,ans,w){
 let a=part(p,id,x,y,z),d=k==='grid'?3:ans.length
 for(let j=0;j<ans.length;j++)glyph(G(a,(j%d-(d-1)/2)*w,k==='grid'?(1-Math.floor(j/d))*w:0,0),k,+ans[j],w*.48)
 hitbox(a,0,0,.028,w*d,w*(k==='grid'?d:1));clue(at,a,w*d*1.26);return a}
function dust(a){for(let j=-3;j<=3;j++)A(a,j%2===0?0xb88658:0xc49b6a,j*.14,.023*Math.sin(j),.176,.196,.549-.025*j*j,.027)}
function vessel(p,liquid){
 lathe(p,white,0,-.381,0,[[0,0],[.245,0],[.294,.031],[.318,.355],[.223,.546],[.26,.741],[.218,.741],[.202,.54],[.226,.454],[0,.454]])
 band(p,navy,0,.342,0,.258,.027)
 ring(p,white,.296,.036,0,.166,.046)
 if(liquid)C(p,liquid,0,.312,0,.209,.039)
 bloom(p,0,-.047,.317,.114,tea)}
function whisk(p){
 C(p,tea,0,.294,0,.084,.405);C(p,gold,0,.113,0,.091,.079)
 for(let i=0;i<5;i++){let q=G(p);q.rotation.y=i*pi/5;line(q,steel,[[0,.11,0],[.123,-.083,0],[.169,-.312,0],[0,-.486,0],[-.169,-.312,0],[-.123,-.083,0],[0,.11,0]],.019)}}
function pin(p){C(p,caramel,0,0,0,.123,.637).rotation.z=pi/2
 for(let j of [-1,1]){
 C(p,wood,.38*j,0,0,.058,.206).rotation.z=pi/2;A(p,wood,.468*j,0,0,.047,.073,.073)}}
function jamSpoon(p,c=false){A(p,steel,-.251,0,0,.202,.068,.151);B(p,steel,.161,0,0,.626,.056,.085);A(p,navy,.34,0,0,.179,.069,.069)
 if(c)A(p,red,-.251,.058,0,.179,.072,.134);p.rotation.x=.426}
function lid(p){A(p,turq,0,.04,0,.416,.426,.416);C(p,gold,0,.035,0,.427,.049);A(p,wood,0,.493,0,.066)}
function sack(p,x,y,z,k=1){
 let a=G(p,x,y,z);a.scale.setScalar(k);B(a,0xeac38e,0,.326,0,.663,.674,.498,.121)
 C(a,sand,0,.736,0,.284,.226,.139);band(a,red,0,.662,0,.173,.034)
 wheatsheaf(a,0,.155,.262,.437)}
function firewood(p){for(let j=0;j<3;j++){let k=j===2?0:(j-.5)*.297,h=j===2?.127:-.115
 C(p,wood,0,h,k,.142,.731).rotation.z=pi*.5;for(let s of [-1,1])C(p,pale,s*.367,h,k,.108,.015).rotation.z=pi*.5}
 for(let s of [-1,1])B(p,choc,s*.196,0,0,.043,.434,.546,.019)}
function gear(p){
 B(p,gold,0,0,0,.721,.082,.115);C(p,wood,.318,.103,0,.081,.24);C(p,steel,-.313,-.079,0,.082,.143)}
function cutter(p){C(p,steel,0,0,0,.142,.22);for(let j=0;j<6;j++){let a=G(p);a.rotation.y=j*pi/3
 C(a,steel,.223,0,0,.167,.217);C(a,navy,.223,.106,0,.145,.016)}C(p,navy,0,.116,0,.245,.011)}
function fire(p){B(p,red,0,-.061,0,.369,.573,.214,.066);B(p,steel,0,.216,0,.394,.18,.222)
 C(p,choc,.094,.334,0,.069,.079);D(p,navy,-.103,.314,0,.085,.211)}
function logCard(p){
 B(p,cream,0,0,0,1.013,.583,.066)
 wheatsheaf(p,0,-.218,.041,.417)
 let back=G(p,0,0,-.047);back.rotation.y=pi
 for(let j=0;j<5;j++)glyph(G(back,(j-2)*.185,0,0),'star',+[1,2,0,2,0][j],.102)}
function proof(p){A(p,pale,0,0,0,.413,.244,.327)}
item('jug','空のピッチャー|Empty pitcher',p=>vessel(p))
item('wet','水の入ったピッチャー|Pitcher of water',p=>vessel(p,0x4faee3))
item('culture','イースト液|Yeast mixture',p=>vessel(p,0xe4af72))
item('cloth','ふきん|Dishcloth',p=>{for(let i=0;i<3;i++)B(p,i===1?turq:white,0,.105*(i-1),0,.77,.117,.493,.057)})
item('scoop','スプーン|Spoon',p=>jamSpoon(G(p)))
item('jam','いちごジャムのスプーン|Spoonful of jam',p=>jamSpoon(G(p),true))
item('shopKey','真鍮の鍵|Brass key',p=>{ring(p,gold,-.295,0,0,.141,.048);B(p,gold,.157,0,0,.617,.086,.086);for(let j of [.264,.412])B(p,gold,j,-.069,0,.088,.175,.083)})
item('blueKey','青い花の鍵|Blue flower key',p=>{bloom(p,-.29,0,0,.202,navy);B(p,gold,.157,0,0,.617,.086,.086);for(let j of [.264,.412])B(p,gold,j,-.069,0,.088,.175,.083)})
item('wrench','スパナ|Spanner',p=>{let a=G(p);a.rotation.z=-.617
 ring(a,steel,0,-.312,0,.107,.039);B(a,steel,0,.01,0,.117,.542,.078);B(a,steel,0,.247,0,.272,.103,.081)
 for(let s of [-1,1])B(a,steel,s*.109,.333,0,.069,.201,.085)})
item('butterPat','バター|Butter',p=>{B(p,white,0,-.118,0,.844,.04,.473);B(p,0xffda6c,0,.039,0,.652,.271,.429,.041)})
item('grain','小麦の袋|Wheat sack',p=>sack(p,0,-.423,0))
item('paddle','泡立て器|Whisk',whisk)
item('yeast','ドライイースト|Dry yeast',p=>{C(p,tea,0,0,0,.294,.605);band(p,white,0,-.265,0,.29);C(p,gold,0,.338,0,.317,.073);wheatsheaf(p,0,-.111,.298,.363)})
item('crank','ミルのハンドル|Mill crank',gear)
item('flour','小麦粉|Flour',p=>{C(p,turq,0,-.079,0,.376,.227,.232);A(p,white,0,.061,0,.341,.17,.341)})
item('dough','パン生地|Bread dough',proof)
item('pin','めん棒|Rolling pin',pin)
item('stamp','花の抜き型|Flower cutter',p=>{let a=G(p);a.rotation.x=.61;cutter(a)})
item('raw','焼く前の花パン|Unbaked flower bun',p=>{let a=G(p);a.rotation.x=.548;bun(a,0,0,0,pale)})
item('woodBundle','薪の束|Firewood',firewood)
item('spark','ライター|Lighter',fire)
item('peel','パン用のへら|Oven peel',p=>{B(p,wood,0,.144,0,.103,.693,.097);B(p,caramel,0,-.233,0,.535,.513,.081,.041)})
item('baked','焼きたての花パン|Fresh flower bun',p=>{let a=G(p);a.rotation.x=.548;bun(a,0,0,0)})
item('slip','紙の引換券|Bakery ticket',logCard)

// Shop
const [caseA,caseBin]=cabinet(0,'showcase','パン棚|Bread cabinet',-3.68,-1.25,pi/2,3.117,tea,'shapeLock')
caseA.scale.x=.883
for(let j of [-1,1]){
 B(caseA,wood,j*1.467,3.055,-.031,.132,2.299,1.136)
 B(caseA,cream,j*1.441,3.124,.557,.189,2.435,.079)
 C(caseA,gold,j*1.437,3.109,.602,.045,2.301)}
B(caseA,choc,0,3.045,-.542,2.861,2.304,.09)
for(let y of [2.799,4.341]){B(caseA,wood,0,y,0,3.184,.144,1.223)
 B(caseA,caramel,0,y-.041,.61,3.171,.066,.076)}
for(let i=-1;i<=1;i++)loaf(caseA,.881*i,2.146,.068,.921)
let lengths=part(caseA,'sticks',0,3.517,.119)
for(let j=0;j<4;j++){
 let a=G(lengths,(j-1.5)*.653,-.637,0)
 let h=[.86,1.327,.607,1.089][j]
 let roll=G(a,0,h/2,0);roll.scale.set(1.288,h/1.304,1.126);baguette(roll,0,0,0)
 C(a,tea,0,.133,0,.279,.263,.22);band(a,gold,0,.262,0,.273,.017)}
hitbox(lengths,0,0,.034,2.649,1.331);clue('showcase',lengths,3.144)
for(let i=-5;i<=5;i++)A(caseA,i%2?cream:tea,.278*i,4.308,.656,.149,.163,.057)
let window=spot(0,'glass','ひさしの窓|Shop window',-4.21,2.763,pi/2,2.86,3.966,.268)
window.scale.x=.849
let frameA=G(window,0,2.892,0)
B(frameA,0x9cd9eb,0,0,0,2.788,2.458,.143)
for(let j of [-1,1]){A(frameA,white,.759*j,.067,.079,.414,.149,.02);A(frameA,white,.482*j,.126,.08,.247,.202,.026)}
rim(frameA,0,0,.101,3.056,2.824,.162,.236,cream)
for(let i=-1;i<=1;i++)B(frameA,cream,i*.696,0,.11,.062,2.503,.078)
B(frameA,cream,0,.309,.111,2.799,.082,.133)
B(frameA,wood,0,-1.419,.257,3.242,.12,.898,.048)
let panes=part(frameA,'panes',0,.789,.115)
for(let j=0;j<4;j++)B(panes,palette[[2,0,1,3][j]],(j-1.5)*.684,0,.021,.59,.79,.065,.034)
clue('glass',panes,3.239);hitbox(panes,0,0,.09,2.77,.803)
for(let j=-4;j<=4;j++){let u=j*.349,c=j%2?tea:white
 B(frameA,c,u,1.683,.479,.351,.099,1.094).rotation.x=.399
 B(frameA,c,u,1.337,.975,.35,.254,.117)
 A(frameA,c,u,1.213,.975,.177,.174,.058)}
plant(frameA,-.979,-1.356,.334,.247,turq)
let [counter,tillBin]=cabinet(0,'cash','レジカウンター|Shop counter',-1.147,-3.667,0,3.054,turq,'colorLock')
counter.scale.x=.909
let register=G(counter,-.648,1.906,0)
B(register,tea,0,.299,-.082,1.337,.581,.89,.084)
B(register,navy,0,.997,-.086,1.226,1.161,.609,.077)
rim(register,0,.996,.24,1.122,1.106,.045,.089,gold)
B(register,tea,0,.217,.042,1.494,.404,1.051,.076)
B(register,wood,0,.428,.644,1.197,.055,.431)
let tiles=note('cash',register,'tileHint',0,1.003,.256,'grid','010101110',.291)
let fog=part(register,'fog',0,.998,.262);dust(fog)
show(tiles,()=>f.wipeTill);show(fog,()=>!f.wipeTill)
let gong=part(counter,'gong',.333,1.905,.366);bell(gong,0,0,0)
let platter=part(counter,'platter',.913,1.904,-.102)
cakeStand(platter,0,0,0,.488)
show(bun(platter,0,.48,0),()=>f.offer)
let recipe=spot(0,'garland','花の額|Floral relief',-1.143,-4.241,0,4.546,3.258,.11)
frame(recipe,0,4.54,0,2.866,1.143,wood)
let petals=part(recipe,'petals',0,4.55,.13)
for(let j=0;j<4;j++)bloom(petals,(j-1.5)*.611,0,.019,.297,red,[5,3,4,6][j])
clue('garland',petals,2.838);hitbox(petals,0,0,.04,2.43,.761)
let teaTable=spot(0,'bistro','丸いテーブル|Café table',.81,1.66,.299,1.36,3.99,.655)
stand(teaTable,1.357,1.313,wood)
C(teaTable,cream,0,1.333,0,1.294,.039)
for(let i=0;i<28;i++){let q=G(teaTable);q.rotation.y=i*pi/14
 B(q,tea,1.19,1.359,0,.134,.015,.121)}
let cloche=part(teaTable,'cloche',-.532,1.365,0);lid(cloche)
togglePart(cloche,'position','z',0,-.611)
door(0,'toKitchen',2.531,false,0x347770)
// Mixing room
let [cold,fridgeBin]=cabinet(1,'ice','冷蔵庫|Icebox',-3.69,-1.50,pi/2,2.834,0x92bbb8,'heightLock')
cold.scale.x=.908
B(cold,0x87bcb5,0,3.04,-.033,2.831,2.283,1.149,.148)
B(cold,0xdaf2dc,0,3.026,.511,2.678,2.064,.149,.069)
B(cold,navy,0,3.177,.591,2.635,.051,.028)
for(let y of [2.972,3.416])B(cold,gold,-.864,y,.663,.396,.088,.167)
B(cold,wood,0,2.583,.621,2.164,.554,.062)
let forms=note('ice',cold,'formHint',0,2.577,.668,'shape','1302',.477)
let flourDust=part(cold,'flourDust',0,2.568,.644);dust(flourDust);flourDust.scale.set(1.82,.509,.572)
show(forms,()=>f.scrub);show(flourDust,()=>!f.scrub)
let [sink,faucetBin]=cabinet(1,'sink','流し台|Sink',-3.667,2.675,pi/2,2.883,cream,'starLock')
sink.scale.x=.903
B(sink,steel,0,1.95,0,2.797,.086,1.291)
B(sink,navy,-.37,1.996,.027,1.532,.031,.961)
let grate=part(sink,'grate',-.37,2.014,.024)
for(let i=-4;i<=4;i++)B(grate,steel,i*.169,0,0,.069,.043,.849)
hitbox(grate,0,.051,0,1.354,.136,.974)
let tap=part(sink,'tap',-.371,3.037,.009)
line(tap,steel,[[0,-1.053,-.477],[0,-.065,-.458],[0,.094,-.282],[0,.065,-.039],[0,-.127,.024]],.081)
C(tap,navy,0,-.147,.024,.102,.069)
B(tap,red,0,.176,-.298,.464,.091,.097);hitbox(tap,0,0,0,.871,.531,.334)
let waterJet=C(tap,0x60a9d2,0,-.293,.024,.027,.358);waterJet.visible=false
let fillJug=G(sink,-.37,2.368,.037);vessel(fillJug);fillJug.scale.setScalar(.87)
show(fillJug,()=>f.setPitcher&&!f.fill)
let hooks=spot(1,'rail','木の道具棚|Utensil shelf',-4.008,2.671,pi/2,4.302,3.486,.307)
B(hooks,wood,0,4.002,0,2.778,.119,.708)
for(let j of [-1,1])B(hooks,navy,j*1.016,3.853,-.139,.123,.349,.412)
for(let i=-1;i<=1;i++){let x=i*.407-.41
 C(hooks,[pale,caramel,cream][i+1],x,4.285,.012,.17,.437)
 C(hooks,wood,x,4.516,.012,.187,.088)}
let [mixer,mixerBin]=cabinet(1,'mixer','ミキサー|Stand mixer',-1.129,-3.68,0,2.906,wood,'gridLock')
let drum=G(mixer,0,1.904,0)
B(drum,tea,0,.128,0,2.215,.247,1.165,.113)
B(drum,red,.712,.976,-.069,.632,1.892,.863,.191)
B(drum,red,0,1.853,-.077,2.25,.551,.904,.225)
B(drum,steel,0,1.838,.364,1.99,.081,.047)
let start=part(drum,'motor',.708,1.219,.405);D(start,gold,0,0,0,.184,.088);D(start,navy,0,0,.061,.135,.067)
let drive=part(drum,'drive',-.391,1.479,.32)
C(drive,steel,0,0,0,.176,.171);C(drive,navy,0,-.099,0,.121,.061)
hitbox(drive,0,-.071,.041,.51,.482,.531)
let mounted=part(drive,'mounted',0,-.393,0);whisk(mounted);mounted.scale.setScalar(.749);show(mounted,()=>f.whiskIn);react(()=>mounted.position.y=f.knead?-.191:-.389)
let bowl=part(drum,'bowl',-.391,.243,.12)
lathe(bowl,steel,0,0,0,[[0,0],[.388,0],[.519,.13],[.597,.45],[.597,.553],[.538,.553],[.503,.337],[.294,.09],[0,.091]])
band(bowl,white,0,.517,0,.578,.043);hitbox(bowl,0,.381,0,1,.477,1)
for(let [id,y,c] of [['addFlour',.398,white],['addLiquid',.451,0xedc38c],['addButter',.507,0xffcf53]])show(C(bowl,c,0,y,0,id==='addButter'?.196:.528,.044),()=>f[id]&&!f.knead)
let timers=spot(1,'timers','三つの時計|Three clocks',-1.124,-4.207,0,4.764,3.43,.167)
let clocks=part(timers,'clocks',0,4.766,.032)
for(let j=-1;j<=1;j++){
 D(clocks,wood,j*.924,0,.014,.446,.131)
 let q=G(clocks,j*.924,0,.101);glyph(q,'dial',[1,4,2][j+1],.419)}
clue('timers',clocks,3.165);hitbox(clocks,0,0,0,2.728,.887,.057)
door(1,'toOven',2.596,false,0x9e493b)
let sacks=spot(1,'sacks','粉袋の山|Baker’s sacks',1.353,1.715,.464,1.025,3.624,.526)
shade(sacks,0,.022,0,3.21,2.923)
sack(sacks,-.429,0,-.535,1.318)
B(sacks,wood,0,.099,.337,2.04,.208,.963)
let aside=part(sacks,'aside',-.508,.203,.347);sack(aside,0,0,0,1.126)
togglePart(aside,'position','x',-.508,.434)

// Hearth
item('pot','いちごジャム|Strawberry jam',p=>{C(p,red,0,-.041,0,.281,.564);C(p,cream,0,.247,0,.323,.098)
for(let i=0;i<16;i++){let s=G(p);s.rotation.y=i*pi/8;A(s,i%2===0?white:tea,0,.204,.286,.064,.106,.055)}
bloom(p,0,-.052,.282,.133,cream)})
let [mill,millBin]=cabinet(2,'mill','石臼|Flour mill',-3.712,-1.74,pi/2,2.747,choc,'flowerLock')
mill.scale.x=.873
let millbody=G(mill,0,1.899,.009)
B(millbody,wood,0,.314,0,1.912,.612,1.017,.07)
for(let h of [.073,.537])B(millbody,gold,0,h,0,1.99,.056,1.075,.028)
C(millbody,0x655655,0,.79,0,.754,.339);C(millbody,0x988780,0,1.145,0,.754,.357)
for(let y of [.869,1.291])band(millbody,navy,0,y,0,.751,.033)
let hopper=part(millbody,'hopper',0,1.33,0)
lathe(hopper,gold,0,0,0,[[0,0],[.257,0],[.663,.488],[.663,.563],[.605,.563],[.241,.117],[0,.09]])
hitbox(hopper,0,.417,0,1,.393,1)
show(C(hopper,pale,0,.483,0,.536,.058),()=>f.loadGrain&&!f.grind)
let axle=part(hopper,'axle',0,.783,0)
C(axle,navy,0,-.364,0,.077,.812);hitbox(axle,0,0,0,.479,.421,.433)
let wheel=part(axle,'wheel',.311,0,0);gear(wheel)
show(wheel,()=>f.geared);react(()=>axle.rotation.y=f.grind?pi*.821:0)
let millLedge=G(millbody,0,.047,.804)
B(millLedge,sand,0,0,0,1.159,.11,.726)
B(millbody,navy,0,.377,.512,.372,.224,.083)
B(millbody,steel,0,.369,.625,.482,.051,.285)
let [bench,stampBin]=cabinet(2,'bench','成形台|Shaping bench',-.833,-3.67,0,3.251,0x5a8174,'dialLock')
bench.scale.x=.878
let board=part(bench,'board',-.318,1.939,0)
B(board,sand,0,0,0,1.986,.076,1.131,.038);hitbox(board,0,.116,0,1.864,.327,.999)
for(let j of [-1,1])B(board,caramel,.891*j,.041,0,.057,.011,1.011)
let soft=G(board,0,.267,0);proof(soft)
show(soft,()=>f.onBoard&&!f.rolled)
show(A(board,pale,0,.12,0,.731,.106,.478),()=>f.rolled&&!f.cutFlower)
show(bun(board,0,.182,0,pale,1,false),()=>f.cutFlower&&!f.spread)
let sugar=spot(2,'biscuits','焼き菓子の棚|Biscuit rack',-.836,-4.019,0,3.971,3.654,.254)
for(let x of [-1.324,1.324])B(sugar,wood,x,3.908,-.079,.13,1.756,.431)
for(let y of [3.107,4.117])B(sugar,caramel,0,y,.063,2.977,.114,.793)
let chips=part(sugar,'chips',0,3.573,.137)
for(let i=0;i<3;i++){
 let q=G(chips,(i-1)*.831,0,0)
 D(q,crust,0,0,-.032,.391,.131);D(q,pale,0,0,.027,.337,.061)
 glyph(q,'dots',[3,0,4][i],.314,choc)}
hitbox(chips,0,0,.031,2.45,.76)
clue('biscuits',chips,2.936)
churn(sugar,-.969,4.178,0,cream,.718)
for(let j of [-.198,0,.176]){let b=G(sugar,-.961+j,4.943,.011);b.rotation.z=-.94*j;baguette(b,0,0,0,.653)}
let oven=spot(2,'oven','石窯|Stone oven',-3.616,2.687,pi/2,2.27,5.477,.334)
oven.scale.set(.842,1,.875)
shade(oven,0,.011,0,4,2.91)
B(oven,0x744333,0,1.791,-.609,3.024,3.559,.332)
B(oven,0x463334,0,1.465,-.379,2.242,2.641,.113)
for(let j of [-1,1]){
 B(oven,0xaf5c3f,j*1.239,1.6,.022,.552,3.226,1.384,.057)
 for(let i=0;i<8;i++)B(oven,i%2===0?0xb95c43:0xd57954,1.241*j,.201+i*.389,.678,.567,.363,.171,.024)}
for(let y of [.124,1.457,3.19]){
 B(oven,0x77615a,0,y,.023,3.227,.232,1.612,.061)
 B(oven,0x463334,0,y-.036,.828,3.177,.065,.033)}
A(oven,0xcb7150,0,3.167,-.124,1.448,.922,.728)
C(oven,wood,0,4.333,-.249,.424,1.041,.561)
for(let h of [4.213,4.846])C(oven,0x58453e,0,h,-.249,.547,.143)
for(let i=-4;i<=4;i++){let t=i*pi/12
 B(oven,i%2?0xfcda99:0xf9bf81,1.157*Math.sin(t),2.231+.89*Math.cos(t),.811,.32,.276,.206).rotation.z=-t}
let hearth=part(oven,'hearth',0,.729,.259)
hitbox(hearth,0,0,.222,1.864,.904,.934)
let logs=G(hearth,0,-.195,.114);logs.scale.setScalar(1.512);firewood(logs);show(logs,()=>f.woodIn)
let flames=G(hearth,0,0,.398);show(flames,()=>f.lit)
for(let i=-3;i<=3;i++){let h=.656+.291*Math.sin(i*4)
 C(flames,0xf86823,.203*i,.05,0,.018,h,.16);A(flames,0xffb832,.203*i,.022,.082,.097,h*.314,.055)}
let chamber=part(oven,'chamber',0,1.611,.316)
B(chamber,navy,0,0,0,1.718,.073,.861)
hitbox(chamber,0,.418,.021,1.81,.818,.912)
show(bun(chamber,0,.238,0,pale,1.233),()=>f.trayIn&&!f.toast)
show(bun(chamber,0,.238,0,crust,1.233),()=>f.toast&&!f.lift)
let hatch=part(oven,'hatch',-.959,.797,.773)
B(hatch,navy,.956,0,0,1.894,.976,.119,.051)
for(let i=-2;i<=2;i++)B(hatch,choc,.956+i*.266,0,.063,.148,.481,.024)
A(hatch,gold,1.734,0,.131,.104)
togglePart(hatch,'rotation','y',0,-1.932,'dotsLock')
let blow=part(oven,'bakeButton',1.262,1.986,.762)
D(blow,navy,0,0,0,.19,.088);D(blow,red,0,0,.071,.151,.091);hitbox(blow,0,0,.031,.568,.531)
door(2,'exitDoor',2.826,false,0x365d65)
let stool=spot(2,'stool','薪かご|Wood basket',1.927,1.763,.212,.977,3.273,.682)
shade(stool,0,.02,0,2.768,2.657)
C(stool,wood,0,.214,0,.754,.426,.686)
for(let i=0;i<5;i++)band(stool,i%2===0?sand:caramel,0,.463+i*.099,0,.764,.063)
for(let j=0;j<18;j++){
 let q=G(stool);q.rotation.y=j*pi/9;B(q,wood,0,.676,.776,.049,.458,.038)}
let linen=part(stool,'linen',0,.952,0)
B(linen,cream,0,0,0,1.317,.081,1.263,.038)
for(let j=-2;j<=2;j++)B(linen,tea,j*.274,.042,0,.032,.011,1.223)
togglePart(linen,'position','z',0,-1.211)
for(let [id,y,size,tilt] of [['showcase',2.016,5.139,.627],['cash',1.671,4.456,.712],['ice',1.892,5.152,.674],['mixer',1.874,4.83,.561],['mill',2.063,5.184,.692],['sink',1.463,4.468,.68]]){
 Object.assign(S[id],{y,size,tilt})}

function pick(id,at,place,hint,need=[],open){step(id,at,'pick',hint,{place,need,open})}
function use(id,at,tool,target,hint,fx,need=[],open){step(id,at,'use',hint,{tool,target,fx,need,open})}
function solve(id,at,p,kind,answer,hint,need=[]){step(id,at,'lock',hint,{pad:[p,0,1.455,.672],kind,answer,drawer:at+'Tray',need})}
function prize(id,at,p,lock,hint,k=.814){pick(id,at,[p,0,.134,.127,k,-pi/2],hint,[lock],at+'Tray')}
pick('jug','glass',[frameA,.579,-1.354,.392,.736],'窓台のピッチャーを取る。上の色ガラスも見よう。|Take the pitcher from the sill. Check the stained glass above it.')
pick('cloth','bistro',[teaTable,.547,1.355,.025,.934],'テーブルのふきんを取る。|Take the folded dishcloth.')
pick('scoop','bistro',[teaTable,-.53,1.355,.064,.704],'テーブルの緑の覆いをずらし、スプーンを取る。|Slide the green cover aside and take the spoon.',[],'cloche')
use('wipeTill','cash','cloth','fog','レジの茶色い汚れをふきんでぬぐう。|Wipe the register with the dishcloth.','wipe')
solve('colorLock','cash',counter,'color','2013','窓の上のガラスは左から緑・赤・黄・青。|Match the window panes from the left. Green, red, yellow, blue.')
prize('shopKey','cash',tillBin,'colorLock','レジの引き出しから鍵を取る。|Take the brass key from the till.')
step('kitchenOpen','toKitchen','go','真鍮の鍵を奥の扉に使う。|Use the brass key on the rear door.',{tool:'shopKey',fx:'key'})
use('setPitcher','sink','jug','grate','ピッチャーを蛇口の真下のすのこに置く。|Set the pitcher on the grate under the tap.')
step('fill','sink','act','蛇口をひねって水をくむ。|Turn the tap to fill the pitcher.',{target:'tap',need:['setPitcher'],sceneFx:async()=>{waterJet.visible=true;update();await wait(609);waterJet.visible=false}})
pick('wet','sink',[sink,-.371,2.035,.037,.87],'流し台から水の入ったピッチャーを取る。|Take the full pitcher from the sink.',['fill'])
use('scrub','ice','cloth','flourDust','冷蔵庫の下の汚れもふきんでぬぐう。|Use the cloth again to clean the icebox.','wipe')
pick('grain','sacks',[sacks,.418,0,-.527,1.27],'後ろにある右側の小麦の袋を取る。|Take the wheat sack at the back right.')
pick('peel','sacks',[sacks,-.522,.207,.361,.81,-pi/2],'手前の袋をずらして、板の上のへらを取る。|Move the front sack and pick up the peel on the plank.',[],'aside')
pick('paddle','rail',[hooks,.827,4.061,.028,.782,-pi/2],'流し台の上の木の棚から泡立て器を取る。|Take the whisk from the wall shelf above the sink.')
solve('heightLock','ice',cold,'height','1302','売場のパン棚の上段。バゲットを短い順に1〜4とすると、左から2・4・1・3段。|Rank the four baguettes in the shop by height. Set 2, 4, 1, 3 bars from the left.')
prize('butterPat','ice',fridgeBin,'heightLock','冷蔵庫の引き出しのバターを取る。|Take the butter from the icebox drawer.')
solve('gridLock','mixer',mixer,'grid','010101110','レジの表示と同じ配置にする。上は中央、中は左右、下は左と中央が黄色。|Match the register. Yellow at top center, middle left and right, bottom left and center.')
prize('wrench','mixer',mixerBin,'gridLock','ミキサーの下の引き出しにスパナがある。|Take the spanner from under the mixer.')
solve('shapeLock','showcase',caseA,'shape','1302','売場に戻り、冷蔵庫で見た三角・星・丸・四角を入力。|Return to the bakery. Match the icebox symbols. Triangle, star, circle, square.')
prize('yeast','showcase',caseBin,'shapeLock','パン棚の引き出しの赤いイースト缶を取る。|Take the red yeast tin from the bread drawer.',.708)
step('culture','showcase','mix','イーストと水のどちらかを拡大し、もう一方を選んで拡大した模型を押す。|Inspect the yeast or pitcher of water, select the other, then tap the big model.',{pair:['wet','yeast']})
step('bakeRoom','toOven','go','こね場の奥の扉のボルトをスパナで外す。|Remove the bolt from the mixing room door with the spanner.',{tool:'wrench',fx:'turn'})
solve('flowerLock','mill',mill,'flower','2013','売場のレジの上の額で花びらを数える。左から5・3・4・6枚。|Count petals in the frame above the till. Set 5, 3, 4, 6 petals.')
prize('crank','mill',millBin,'flowerLock','石臼の下の引き出しからハンドルを取る。|Take the crank from the mill drawer.')
use('geared','mill','crank','axle','金色のホッパーの中心の軸にハンドルを付ける。|Fit the crank onto the spindle in the golden funnel.')
use('loadGrain','mill','grain','hopper','金色のホッパーに小麦を入れる。|Pour wheat into the golden funnel.','pour')
step('grind','mill','act','ハンドルを押し、小麦を挽く。|Tap the crank to grind the wheat.',{target:'wheel',need:['loadGrain','geared'],sceneFx:async()=>{for(let a of [-1.5,-3,-4.5,0]){axle.rotation.y=a;update();await wait(146)}}})
pick('flour','mill',[millLedge,0,.056,.119,.766],'石臼の手前の小麦粉を取る。|Pick up the flour below the spout.',['grind'])
use('whiskIn','mixer','paddle','drive','こね場に戻り、ミキサーの頭の下に泡立て器を差す。|Back in the mixing room, fit the whisk below the mixer head.')
use('addFlour','mixer','flour','bowl','ボウルに小麦粉を入れる。|Tip the flour into the bowl.','pour')
use('addLiquid','mixer','culture','bowl','ボウルにイースト液を注ぐ。|Add the yeast mixture.','pour',['addFlour'])
use('addButter','mixer','butterPat','bowl','ミキサーのボウルにバターを入れる。|Put the butter in the bowl.',undefined,['addLiquid'])
step('knead','mixer','act','ミキサー右の青いボタンで生地をこねる。|Press the dark button on the right to knead.',{target:'motor',need:['whiskIn','addFlour','addLiquid','addButter'],sceneFx:async()=>{for(let x of [-.11,.093,-.086,0]){mounted.position.x=x;update();await wait(129)}}})
pick('dough','mixer',[bowl,0,.139,.052,1.106],'ボウルから生地を取る。|Take the dough from the bowl.',['knead'])
pick('pin','bench',[bench,1.128,1.912,.027,.769],'成形台からめん棒を取る。|Pick up the rolling pin on the shaping bench.')
use('onBoard','bench','dough','board','石窯の部屋の成形台に生地を置く。|Place the dough on the board in the oven room.')
use('rolled','bench','pin','board','めん棒で生地をのばす。|Roll out the dough with the rolling pin.','wipe',['onBoard'])
solve('dialLock','bench',bench,'dial','142','ミキサーの上の時計に合わせ、左から2時、8時、4時。|Match the clocks above the mixer. Left to right, 2, 8, 4 o’clock.')
prize('stamp','bench',stampBin,'dialLock','成形台から花の抜き型を取る。|Take the flower cutter from the drawer.',.592)
use('cutFlower','bench','stamp','board','のばした生地を花の形に抜く。|Stamp a flower out of the flat dough.','cut',['rolled'])
pick('pot','biscuits',[sugar,.573,4.179,.031,.821],'成形台の上にある棚から赤いジャムを取る。|Take the red jam jar from the shelf above the bench.')
step('jam','biscuits','mix','スプーンとジャムの瓶を拡大画面で組み合わせる。|Combine the spoon and the jam jar in the inspection view.',{pair:['scoop','pot']})
use('spread','bench','jam','board','花の中央にジャムをのせる。|Spoon jam into the center of the flower.',undefined,['cutFlower'])
pick('raw','bench',[board,0,.049,0,1.051,-.548],'成形台から花パンを取る。|Take the unbaked flower bun.',['spread'])
pick('woodBundle','stool',[stool,0,.43,0,1.202],'かごのクロスをずらして薪を取る。|Slide the cloth off the basket to find firewood.',[],'linen')
pick('spark','oven',[oven,-1.182,3.308,.633,.611,-pi/2],'石窯の上の左の棚からライターを取る。|Take the lighter on the upper left lip of the oven.')
step('dotsLock','oven','lock','成形台の上のクッキーの粒を数える。左から4・1・5個。|Count the chips on the biscuits above the bench. From the left, 4, 1, 5.',{kind:'dots',answer:'304',pad:[oven,0,1.466,.866],drawer:'hatch'})
use('woodIn','oven','woodBundle','hearth','石窯の下の扉を開けて薪を入れる。|Open the lower hatch and load the firewood.',undefined,['dotsLock'],'hatch')
use('lit','oven','spark','hearth','下の扉を開け、ライターで薪に火をつける。|Light the wood with the lighter behind the hatch.','hit',['woodIn'],'hatch')
use('trayIn','oven','raw','chamber','石窯の上段の黒い鉄板に花パンを置く。|Put the flower bun on the dark upper tray.',undefined,['lit'])
step('toast','oven','act','窯の右の赤いボタンでパンを焼く。|Tap the red button on the right to bake.',{target:'bakeButton',need:['trayIn','lit'],sceneFx:async()=>{const glow=part(oven,'tempGlow',0,2.5,.827);const l=new T.PointLight(0xff9227,2.84,2.77);glow.add(l);update();await wait(471);glow.remove(l)}})
use('lift','oven','peel','chamber','焼けた花パンをへらで取り出す。|Use the peel on the baked bread.','hit',['toast'])
pick('baked','oven',[chamber,0,.038,.112,1.22,-.548],'石窯の手前から焼きたてのパンを取る。|Pick up the bun at the mouth of the oven.',['lift'])
use('offer','cash','baked','platter','売場のレジ横の白い台にパンを置く。|Put the fresh bun on the white stand by the register.')
step('ringBell','cash','act','レジ横にある金色のベルを鳴らす。|Ring the little golden bell at the till.',{target:'gong',need:['offer'],hz:[784,988,1175]})
pick('slip','cash',[register,0,.456,.638,.613,-pi/2],'レジから券を取り、裏の星を確認する。|Take the ticket from the register and look at the stars on its back.',['ringBell'])
solve('starLock','sink',sink,'star','12020','券の裏の星に合わせ、左から中・大・小・大・小。|Use the stars on the back of the ticket. Medium, large, small, large, small.')
prize('blueKey','sink',faucetBin,'starLock','流し台の下から青い花の鍵を取る。|Take the blue flower key from the sink drawer.')
step('out','exitDoor','go','石窯の部屋の扉に青い花の鍵を使う。|Unlock the door in the oven room with the blue flower key.',{tool:'blueKey',fx:'key'})
}
