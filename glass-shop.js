'use strict'
// The studio's three wall pieces are built around the moving parts at full travel.
function glassShop(){
 const wave=0x25607a,lapis=0x183c56,seafoam=0x60bbb0,pale=0xb9e6da,
  ivory=0xffefcd,blush=0xffa586,vermilion=0xc03d35,ash=0xc78554,brown=0x764531,
  navy=0x14364f,kelp=0x246964,shellWhite=0xfff6e7
 function shell(parent,x,y,z,size,col){
  const a=G(parent,x,y,z)
  a.scale.setScalar(size)
  for(let j=-3;j<=3;j++){
   const q=G(a,0,-.625,0)
   q.rotation.z=j*.311
   A(q,j%2?col:shellWhite,0,.796-.043*Math.abs(j),-.047*Math.abs(j),.24,.816-.052*Math.abs(j),.185)
  }
  B(a,col,0,-.631,0,.827,.227,.383,.112)
  A(a,shellWhite,0,-.472,.115,.211)
 }
 function waveBand(p,x,y,z,w,col,phase){
  const points=Array.from({length:25},(_,j)=>[(j/24-.5)*w,Math.sin(pi*j/4+phase)*.062,0])
  line(p,col,points,.021).position.set(x,y,z)
 }
 function glassBall(parent,c,x,y,z,r){
  A(parent,c,x,y,z,r)
  A(parent,shellWhite,x-r*.366,y+r*.445,z+r*.753,r*.245,r*.135,r*.11).rotation.z=.524
 }
 // A suspended school of lampworked fish over a scallop casket.
 {
  const a=spot(0,'display','ガラスの魚飾り|Glass fish mobile',-3.632,3.139,pi/2,2.36,5.956,.451)
  S.display.offset=.22
  shade(a,0,.028,.03,3.148,2.237)
  for(const s of [-1,1])for(const t of [-1,1]){
   foot(a,s*.807,t*.395,wave)
   C(a,wave,s*.807,.704,t*.395,.119,.927,.087)
   for(const y of [.321,1.022])band(a,brass,s*.807,y,t*.395,.116,.024)
  }
  B(a,lapis,0,.321,0,1.969,.107,1.017,.048)
  B(a,wave,0,.934,0,1.902,.31,.955)
  for(const s of [-1,1])waveBand(a,0,.934+s*.039,.493,1.64,s<0?sky:ivory,s*.91)
  B(a,brass,0,1.114,0,2.043,.067,1.139)
  B(a,ash,0,1.208,0,2.207,.127,1.283,.058)
  const box=part(a,'shellBox',0,1.798,.044)
  closeView('display','shellBox',box,2.151,.865)
  details.shellBox.node=G(box,0,.109,.007)
  B(box,kelp,0,-.467,0,1.63,.115,.969,.055)
  B(box,0x8e443f,0,-.396,0,1.494,.034,.884)
  B(box,0x974345,0,-.31,0,1.44,.16,.804,.032)
  part(box,'shellBed',0,-.23,-.021)
  box.userData.flip='shellLid'
  for(const s of [-1,1]){
   B(box,seafoam,0,-.235,s*.455,1.638,.404,.081)
   B(box,seafoam,s*.779,-.235,0,.08,.397,.827)
   B(box,brass,0,-.041,s*.456,1.651,.041,.089)
   B(box,brass,s*.78,-.041,0,.09,.041,.831)
   for(let j=1;j<=6;j++)A(box,pale,s*(.183+.089*j),-.249,.488,.024)
   D(box,ivory,s*.738,-.242,.497,.043,.039)
  }
  shell(box,0,-.238,.515,.196,blush)
  // Behind the open hinge is empty wall. The top edge stays below the hanging ornaments.
  const lid=part(box,'shellLid',0,.037,-.481)
  B(lid,kelp,0,0,.48,1.721,.109,1.041,.052)
  B(lid,seafoam,0,.057,.48,1.579,.067,.937,.032)
  B(lid,0x41686c,0,-.052,.48,1.541,.032,.823,.024)
  const inlay=G(lid,0,.091,.48);inlay.rotation.x=-pi/2
  rim(inlay,0,0,0,1.448,.822,.025,.013,ivory)
  shell(inlay,0,0,.046,.322,blush)
  for(const s of [-1,1]){
   C(lid,brass,s*.508,0,0,.058,.257).rotation.z=pi/2
   for(let j=0;j<3;j++)glassBall(inlay,pale,s*(.414+.085*j),0,.033,.044-.008*j)
  }
  B(lid,brass,0,-.044,1.006,.24,.151,.056,.021)
  hitbox(lid,0,-.024,.512,1.734,.158,1.071)
  togglePart(lid,'rotation','x',0,-1.554)
  const q=clue('display',part(a,'shoal',0,3.516,-.133),2.605,.016)
  B(q,wave,0,.209,-.439,2.36,1.601,.141,.065)
  B(q,lapis,0,.209,-.359,2.257,1.473,.053,.026)
  rim(q,0,.209,-.311,2.306,1.532,.028,.038,brass)
  for(const j of [-1,1]){
   C(q,brown,j*1.018,.967,-.184,.059,.682).rotation.x=pi/2
   glassBall(q,seafoam,j*1.122,.957,.085,.096)
  }
  C(q,ash,0,.957,.085,.066,2.202).rotation.z=pi/2
  for(const s of [-1,1])waveBand(q,0,-.429+s*.041,-.26,2.102,s>0?seafoam:wave,s*1.21)
  for(const [j,num] of [3,1,4,2].entries()){
   const x=(j-1.5)*.572,y=j%2?.116:-.071
   C(q,brass,x,(1.113+y)/2,.085,.009,.807-y)
   ring(q,brass,x,.954,.085,.074,.013).rotation.y=pi/2
   glassBall(q,seafoam,x,.643,.086,.056)
   glassBall(q,ivory,x,.509,.086,.037)
   const fish=G(q,x,y,.085),c=[0xed4650,0xfac122,0x29a75e,0x257dda][j]
   fish.scale.x=(j===0||j===3)?1:-1
   ring(fish,brass,0,.17,0,.036,.01)
   const tail=[[-.137,.014],[-.274,.134],[-.248,.016],[-.274,-.117],[-.137,-.026]]
   solid(fish,c,tail,0,0,-.024,.042,.008)
   A(fish,c,-.021,.102,0,.088,.092,.018).rotation.z=.723
   A(fish,c,-.021,-.108,0,.095,.086,.019).rotation.z=-.713
   A(fish,c,.034,0,0,.211,.153,.099)
   for(let k=0;k<num;k++){
    const x=.004+(k-(num-1)/2)*.045
    B(fish,0x88542e,x,0,.104,.035,.216,.016,.007)
    B(fish,0xffdd7f,x,0,.116,.022,.198,.009,.004)
   }
   D(fish,white,.154,.04,.077,.047,.035)
   D(fish,ink,.162,.041,.099,.027,.011)
   A(fish,white,.17,.049,.109,.008)
   A(fish,white,.062,.122,.052,.053,.009,.012).rotation.z=-.179
  }
  hitbox(q,0,.179,.246,2.32,1.597,.028)
 }
 // Two day/night trays below a model yacht on a pull-out plinth.
 {
  const a=spot(0,'locker','帆船の飾り棚|Sailboat cabinet',-3.614,-1.089,pi/2,2.339,5.867,.421)
  S.locker.offset=.359
  shade(a,0,.047,0,4.047,2.51)
  for(const s of [-1,1]){
   for(const d of [-1,1])foot(a,1.249*s,.476*d,brown)
   B(a,wave,1.377*s,1.112,0,.132,1.523,1.243,.02)
   const side=G(a,s*1.45,1.086,0);side.rotation.y=s*pi/2
   rim(side,0,0,0,1.136,1.334,.053,.021,lapis)
   for(const y of [-.45,-.225,0,.225,.45])B(side,lapis,y,0,0,.013,1.249,.016)
   C(a,lapis,s*1.383,1.072,.607,.078,1.358)
   for(const y of [.493,1.672])C(a,brass,s*1.383,y,.607,.098,.094)
  }
  B(a,brown,0,1.095,-.61,2.621,1.451,.12)
  B(a,lapis,0,.799,0,.065,.726,1.116)
  for(let y of [.354,1.193,1.833]){
   B(a,brown,0,y,0,2.981,.131,1.341,.037)
   B(a,brass,0,y+.048,0,2.987,.027,1.351,.012)
  }
  const panel=part(a,'lockerBoard',0,1.513,.651)
  B(panel,wave,0,0,-.156,2.631,.514,.315,.024)
  rim(panel,0,0,.005,2.519,.401,.023,.031,ivory)
  for(const s of [-1,1]){
   B(panel,brass,s*.751,0,0,.751,.027,.048)
   ring(panel,brass,s*.973,0,.036,.113,.018)
   D(panel,seafoam,s*.973,0,.016,.092,.036)
   for(let j=1;j<4;j++)A(panel,ivory,s*(.872-j*.087),-.072,.023,.018)
  }
  const twins=part(a,'twins',0,.769,.996)
  closeView('locker','twins',twins,3.196,.619)
  for(const [j,id] of ['dawn','dusk'].entries()){
   const shadeColor=j?0x253c64:0x238395
   const tray=part(twins,id+'Tray',j?.669:-.669,-.346,-.996)
   trayBox(tray,1.216,.532,1.052,0x7b3841)
   B(tray,shadeColor,0,.346,.569,1.241,.684,.143,.036)
   rim(tray,0,.342,.651,1.132,.576,.022,.036,brass)
   const symbol=G(tray,0,.444,.694)
   if(j){
    D(symbol,ivory,0,0,0,.147,.04)
    D(symbol,shadeColor,.058,.047,.013,.128,.035)
    polygon(symbol,ivory,.089,.083,.039,.048,4)
   }else{
    polygon(symbol,brass,0,0,-.022,.179,10,.712)
    D(symbol,lemon,0,0,.032,.104,.041)
   }
   for(const s of [-1,1]){
    D(tray,brown,s*.219,.229,.659,.072,.067)
    D(tray,brass,s*.219,.229,.704,.045,.078)
   }
   line(tray,brass,[[-.219,.229,.728],[-.174,.171,.815],[.174,.171,.815],[.219,.229,.728]],.038)
   hitbox(tray,0,.34,.697,1.222,.671,.064)
   togglePart(tray,'position','z',-.996,.283,id+'Lock')
  }

  const boat=part(a,'vessel',0,3.137,.073)
  closeView('locker','vessel',boat,3.699,.495)
  details.vessel.node=G(boat,0,0,.072)
  const plinth=G(boat,0,-.966,-.044)
  B(plinth,brown,0,0,-.52,2.619,.525,.12)
  for(const s of [-1,1]){
   B(plinth,lapis,s*.963,0,0,.691,.536,1.173)
   B(plinth,seafoam,s*.963,0,.596,.524,.37,.026)
   rim(plinth,s*.963,0,.612,.599,.437,.018,.019,brass)
  }
  B(plinth,ash,0,.326,0,2.803,.134,1.273,.044)
  B(plinth,ivory,0,.252,0,2.717,.044,1.209)
  shell(plinth,-.97,0,.653,.213,blush)
  const button=part(plinth,'boatBtn',.973,0,.647)
  D(button,brown,0,0,0,.179,.068)
  ring(button,brass,0,0,.039,.158,.021)
  D(button,vermilion,0,0,.101,.119,.156)
  A(button,vermilion,0,0,.17,.119,.119,.051)
  react(()=>button.position.z=f.voyage?.57:.654)
  hitbox(button,0,0,.136,.454,.429,.276)
  const hatch=part(plinth,'boatHatch',0,-.261,0)
  trayBox(hatch,1.159,.27,.941,kelp)
  B(hatch,kelp,0,.216,-.085,.990,.164,.584,.036)
  part(hatch,'boatShelf',0,.298,-.106)
  B(hatch,wave,0,.247,.531,1.193,.479,.156,.027)
  rim(hatch,0,.242,.607,1.078,.368,.024,.027,ivory)
  D(hatch,brass,0,.227,.671,.063,.127)
  A(hatch,brass,0,.227,.774,.103,.092,.068)
  hitbox(hatch,0,.227,.675,1.194,.472,.069)
  togglePart(hatch,'position','z',0,1.023,'voyage')
  const yacht=G(boat,0,0,-.077)
  B(yacht,lapis,0,-.532,0,1.874,.086,.808,.035)
  rim(yacht,0,-.532,.408,1.715,.068,.023,.021,brass)
  for(const s of [-1,1]){
   C(yacht,brass,s*.572,-.419,0,.05,.188)
   C(yacht,brown,s*.572,-.355,0,.109,.069)
  }
  const hull=[[-1.259,.114],[-1.082,-.149],[-.717,-.349],[.588,-.349],[1.043,-.194],[1.208,.111]]
  solid(yacht,wave,hull,0,0,-.279,.558,.016)
  solid(yacht,vermilion,[[-1.089,-.142],[-.699,-.346],[.589,-.346],[1.042,-.191]],0,0,.287,.029,.007)
  line(yacht,ivory,[[-1.163,.023,.307],[-.267,-.012,.307],[1.148,.019,.307]],.031)
  B(yacht,ash,0,.123,0,2.536,.062,.638,.025)
  for(let j=-2;j<=2;j++){
   const x=j*.365
   D(yacht,brass,x,-.114,.302,.078,.034)
   D(yacht,ink,x,-.114,.326,.054,.024)
  }
  C(yacht,brown,.158,.827,0,.037,1.473)
  C(yacht,ash,-.285,.203,.022,.034,1.032).rotation.z=pi/2
  for(let y of [.226,1.424])C(yacht,brass,.158,y,0,.057,.068)
  glassBall(yacht,brass,.158,1.612,0,.068)
  const flagPin=part(yacht,'flagPin',.401,1.462,0)
  hitbox(flagPin,-.129,.021,0,.661,.398,.198)
  solid(yacht,ivory,[[.254,.248],[.254,1.236],[1.003,.248]],0,0,0,.036,.009)
  solid(yacht,seafoam,[[.254,.374],[.254,.531],[.781,.531],[.907,.374]],0,0,.045,.024,.004)
  line(yacht,brown,[[-1.142,.173,.015],[-.536,.842,.013],[.139,1.529,.008]],.011)
  line(yacht,brown,[[.159,1.314,.007],[.543,.894,.007],[1.127,.16,.009]],.011)
  const mast=part(yacht,'mast',-.316,.762,.067)
  hitbox(mast,0,0,0,1.048,1.131,.229)
  hitbox(boat,0,.151,-.516,2.64,2.95,.049)
 }
 // A circular fanlight and a shadow box over a two-bay tool rack.
 {
  const a=spot(0,'lightbox','ステンドグラスの窓|Stained glass window',-.577,-3.639,0,2.688,6.367,.411)
  shade(a,0,.058,0,3.951,2.291)
  const rack=part(a,'rack',0,1.118,.127)
  closeView('lightbox','rack',rack,3.16,.308)
  for(const s of [-1,1])for(const k of [-1,1])foot(rack,s*1.217,-1.118,k*.479-.127,brown)
  B(rack,brown,0,-.755,-.127,2.836,.187,1.315)
  B(rack,brass,0,-.659,-.127,2.819,.034,1.283)
  B(rack,lapis,0,.077,-.693,2.744,1.501,.153)
  for(const s of [-1,0,1]){
   B(rack,kelp,s*1.283,.071,-.127,.135,1.413,1.218)
   C(rack,seafoam,s*1.283,.036,.48,.075,1.266)
   for(let j of [-1,1])C(rack,brass,s*1.283,.031+.598*j,.48,.096,.082)
  }
  for(const s of [-1,1]){
   B(rack,ash,.641*s,-.604,-.119,1.161,.085,1.161,.014)
   B(rack,kelp,.641*s,-.55,-.119,1.084,.031,1.082,.018)
   part(rack,s<0?'lampRest':'batteryRest',s*.638,-.534,.01)
   const panel=G(rack,1.351*s,.072,-.152);panel.rotation.y=s*pi/2
   rim(panel,0,0,.014,1.079,1.273,.045,.034,seafoam)
   shell(panel,0,.094,.086,.304,ivory)
  }
  B(rack,seafoam,0,.676,.447,2.737,.269,.125)
  waveBand(rack,0,.69,.52,2.521,ivory,.239)
  B(rack,brass,0,.811,-.127,2.861,.052,1.333)
  B(rack,ash,0,.91,-.127,2.948,.158,1.403,.057)
  hitbox(rack,0,.056,-.553,2.669,1.414,.044)
  const frame=part(a,'lightFrame',0,3.207,-.436)
  closeView('lightbox','lightFrame',frame,2.866,.054)
  B(frame,brown,0,-.024,-.182,2.856,2.014,.193)
  B(frame,lapis,0,0,-.083,2.417,1.765,.094,.013)
  rim(frame,0,0,-.013,2.411,1.778,.048,.034,brass)
  for(const s of [-1,1]){
   B(frame,ivory,s*1.317,0,-.073,.207,1.934,.253,.041)
   C(frame,seafoam,s*1.307,0,.047,.06,1.871)
   for(let y of [-.783,0,.783])glassBall(frame,brass,s*1.307,y,.061,.073)
  }
  B(frame,ivory,0,-.986,0,2.955,.162,.438)
  B(frame,brown,0,-.904,.151,2.751,.047,.12)
  const fan=G(frame,0,.92,-.139)
  const radius=1.419
  const arc=(r,angle)=>[r*Math.cos(angle),r*Math.sin(angle)]
  const arch=Array.from({length:37},(_,j)=>arc(radius,j*pi/36))
  solid(fan,lapis,arch,0,0,-.108,.123,.021)
  for(let k=0;k<12;k++){
   let low=k*pi/12+.014,high=(k+1)*pi/12-.014,mid=(low+high)/2
   const glass=[0x40afb6,0x83d1be,0x2189ae,0x93e3db][k%4]
   solid(fan,glass,[arc(.413,low),arc(1.117,low),arc(1.117,mid),arc(1.117,high),arc(.413,high)],0,0,.029,.035,.008)
   solid(fan,k%2?blush:ivory,[arc(1.161,low),arc(1.302,low),arc(1.302,mid),arc(1.302,high),arc(1.161,high)],0,0,.029,.035,.003)
  }
  solid(fan,lemon,arch.map(([x,y])=>[x*.265,y*.265]),0,0,.026,.053,.006)
  for(const [r,col,t] of [[1.376,ivory,.067],[1.31,brass,.019],[1.127,brass,.022],[.398,brass,.027]]){
   line(fan,col,Array.from({length:39},(_,j)=>[...arc(r,pi*j/38),.078]),t)
  }
  B(fan,ivory,0,.03,.091,2.895,.115,.246,.027)
  hitbox(frame,0,.009,-.09,2.872,1.977,.108)
 }
 door(0,'pass',2.938,false,0x225a74)
}
