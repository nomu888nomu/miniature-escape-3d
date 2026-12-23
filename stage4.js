// 夕暮れの音楽教室 / The twilight conservatory
stages[4]=()=>{
  const mahog=0x703736, ebony=0x312433, blush=0xe18678, ivory=0xffefd0, velvet=0x993852, teal=0x386869, coppery=0xb76b4d
  room('夕焼けのピアノ室|Sunset piano room',0xeca191,0xad704c,ivory,'stripe')
  room('星灯りの演奏室|Starlit recital hall',0x547488,0x92564b,sand,'panel')
  rug(0,.08,1.52,2.76,2.19,teal)
  rug(1,.15,.6,2.67,2.45,velvet)
  door(0,'through',2.914,false,teal)
  door(1,'exit',2.914,false,mahog)
  function deck(p,y,w,d,c=mahog){
    B(p,c,0,y,0,w,.119,d,.049)
    B(p,brass,0,y-.066,0,w-.051,.031,d-.051)}
  function spinKey(p){
    D(p,brass,0,0,-.084,.059,.235)
    for(let j of [-1,1])ring(p,brass,j*.144,0,.032,.142,.042)}
  function socket(p,id,x,y,z,flag){
    const a=part(p,id,x,y,z)
    D(a,brass,0,0,0,.137,.071);D(a,ebony,0,0,.034,.069,.022)
    hitbox(a,0,0,.046,.451,.409)
    const v=G(a,0,0,.153);v.scale.setScalar(.614);spinKey(v);show(v,()=>f[flag])
    return a}
  function panel(p,id,x,y,z,w,h,color=ivory){
    const a=part(p,id,x,y,z);B(a,color,0,0,0,w,h,.078);rim(a,0,0,.038,w,h,.041,.037,brass);return a}
  function musicStrip(p,seq,kind,gap,r,col=ebony){
    seq.forEach((v,j)=>glyph(G(p,(j-(seq.length-1)/2)*gap,0,.053),kind,v,r,col))}
  function spareKey(p){
    ring(p,g,-.281,0,0,.148,.048);polygon(p,brass,-.281,0,.012,.098)
    B(p,g,.137,0,0,.671,.08,.087)
    for(let j of [0,1])B(p,g,.31+j*.125,-.073,0,.07,.16,.079)}
  function musicNote(p,x,y,z,c,s){
    let q=G(p,x,y,z);q.scale.setScalar(s)
    A(q,c,-.122,-.171,0,.145,.101,.034).rotation.z=.29
    B(q,c,0,.027,0,.04,.438,.052)
    line(q,c,[[0,.23,0],[.131,.151,0],[.13,.066,0]],.034)}
  function ornament(p,x,y,z,s=.13){
    polygon(p,g,x,y,z,s,4,.372)
    for(let j of [-1,1])A(p,g,x+j*s*1.29,y,z+.018,s*.161)}
  function bellows(p){
    for(let j=-3;j<=3;j++)B(p,j%2?velvet:wal,0,.059*j,0,j%2?.664:.713,.061,.379,.028)
    for(let j of [-1,1])B(p,brass,0,.23*j,0,.793,.061,.439)}
  function staff(p,full){
    C(p,wal,-.049,0,0,.043,.839).rotation.z=pi/2
    for(let j of [-1,1])D(p,g,.299*j,0,0,.062,.098)
    if(full)A(p,berry,.358,0,0,.117,.132,.13)}
  function roll(p,complete){
    C(p,ivory,0,0,0,.165,.76).rotation.z=pi/2
    for(let j=-2;j<=2;j++)D(p,ink,.113*j,.054*Math.sin(j*2),.16,.023,.02)
    if(complete)for(let j of [-1,1])C(p,g,j*.409,0,0,.191,.072).rotation.z=pi/2}
  function record(p,clean){
    D(p,ebony,0,0,0,.427,.054)
    for(let i=0;i<5;i++)ring(p,0x594655,0,0,.03,.185+.046*i,.005)
    D(p,blush,0,0,.03,.162,.022);D(p,ink,0,0,.048,.034,.018)
    if(!clean)for(let j=0;j<8;j++)A(p,0x9e8572,.237*Math.sin(j),.245*Math.cos(j*3),.052,.076,.056,.018)}
  function pipe(p,h=1,bands=true){
    C(p,g,0,0,0,.133,h*.74)
    C(p,coppery,0,-h*.417,0,.133,h*.138,.057)
    if(bands)for(let j of [-1,1])band(p,ivory,0,.317*h*j,0,.135,.015)
    B(p,ebony,0,-.231*h,.128,.144,.074,.021)}
  function lantern(p,color){
    A(p,color,0,.041,0,.246,.293,.246)
    C(p,brass,0,.318,0,.054,.148,.244);ring(p,g,0,.432,0,.058,.021)
    C(p,g,0,-.251,0,.141,.117,.217)
    for(let j=0;j<5;j++){let q=G(p);q.rotation.y=j*2*pi/5
      line(q,g,[[0,-.222,.12],[0,.039,.248],[0,.246,.19]],.015)}}
  function dancer(p){
    let q=G(p);q.scale.setScalar(.935)
    A(q,coppery,0,.37,-.097,.088)
    A(q,ivory,0,.284,0,.135)
    A(q,mahog,0,.342,-.028,.138,.099,.133)
    A(q,pink,0,.071,0,.086,.162,.083)
    for(let j of [-1,1]){
      A(q,ink,j*.059,.284,.127,.013)
      line(q,linen,[[j*.063,.147,0],[j*.193,.094,0],[j*.35,.213,0]],.023)
      A(q,linen,j*.35,.213,0,.037)}
    C(q,blush,0,-.087,0,.063,.149,.273)
    for(let j=0;j<10;j++)A(q,pink,.206*Math.sin(j*pi/5),-.143,.206*Math.cos(j*pi/5),.073,.059,.073)
    B(q,linen,0,-.283,0,.059,.259,.059)
    line(q,linen,[[.012,-.155,0],[.128,-.232,0],[.021,-.299,0]],.025)
    C(q,g,0,-.425,0,.129,.05)}
  const supply=[
    ['rag','青いクロス|Blue cleaning cloth',p=>{for(let j=-1;j<=1;j++)B(p,j===0?ivory:sky,0,j*.091,0,.691,.111,.46,.054)}],
    ['stick','窓用の棒|Window pole',p=>staff(p,false)],
    ['weight','メトロノームの重り|Pendulum weight',p=>{C(p,g,0,0,0,.198,.332,.251);band(p,ivory,0,-.09,0,.23);C(p,wal,0,.17,0,.078,.021)}],
    ['winder','ぜんまい巻き|Winding key',spinKey],
    ['pedal','ピアノのペダル|Piano pedal',p=>{B(p,brass,0,0,0,.235,.121,.717,.059);A(p,g,0,.03,.247,.144,.076,.2);C(p,g,0,.099,-.286,.077,.249)}],
    ['paper','穴の開いた紙巻き|Punched paper roll',p=>roll(p,false)],
    ['axle','芯棒|Spindle',p=>{C(p,steel,0,0,0,.048,.85).rotation.z=pi/2;for(let j of [-1,1])C(p,g,.401*j,0,0,.166,.052).rotation.z=pi/2}],
    ['scroll','自動ピアノのロール|Player piano roll',p=>roll(p,true)],
    ['dusty','汚れたレコード|Dusty record',p=>record(p,false)],
    ['disc','レコード|Clean record',p=>record(p,true)],
    ['head','ばちの先|Mallet head',p=>{A(p,berry,0,0,0,.254);C(p,g,0,-.236,0,.109,.14);band(p,ivory,0,0,0,.252)}],
    ['mallet','ばち|Mallet',p=>staff(p,true)],
    ['stylus','蓄音機の針|Gramophone needle',p=>{C(p,steel,0,-.116,0,.071,.563,.016);C(p,g,0,.196,0,.128,.199);A(p,brass,0,.296,0,.124,.061,.124)}],
    ['air','ふいご|Bellows',bellows],
    ['reed','オルガンの管|Organ pipe',p=>{const q=G(p);pipe(q);q.rotation.z=pi/2}],
    ['lamp','小さなランタン|Tiny lantern',p=>lantern(p,white)],
    ['doll','踊り子の人形|Ballerina',dancer],
    ['goldKey','星の鍵|Star key',spareKey]
  ]
  supply.forEach(([id,name,build])=>item(id,name,build))
  // Room 1. The window and the piano share a wall but have separate close-ups.
  const piano=spot(0,'piano','自動ピアノ|Player piano',-3.512,2.531,pi/2,1.47,5.215,.53)
  S.piano.offset=.357
  shade(piano,0,.014,.192,4.685,2.59)
  B(piano,ebony,0,1.365,-.468,3.688,2.649,.46,.047)
  for(let j of [-1,1]){
    let x=j*1.759
    B(piano,ebony,x,1.376,0,.158,2.601,1.385,.059)
    B(piano,mahog,x,1.16,.706,.172,2.093,.127)
    for(let y of [.242,.983,1.339,2.104])B(piano,g,x,y,.701,.209,.058,.166)
    foot(piano,x,.586)}
  deck(piano,2.702,3.825,1.48,ebony)
  deck(piano,1.32,3.677,1.659,ebony)
  B(piano,mahog,0,2.056,-.097,3.535,1.248,.874)
  B(piano,ebony,0,2.201,.363,3.184,.828,.074)
  rim(piano,0,2.201,.417,3.168,.796,.034,.047,brass)
  for(let k=0;k<22;k++){
    let x=(k-10.5)*.149
    B(piano,ivory,x,1.441,.539,.142,.122,.579,.021)
    if(![2,6].includes(k%7)&&k<21)B(piano,ebony,x+.075,1.548,.479,.087,.121,.297,.015)}
  for(let j of [-1,1])musicNote(piano,j*1.282,2.185,.461,g,.756)
  const pedalSocket=part(piano,'pedalSocket',0,.171,.077)
  B(pedalSocket,mahog,0,0,0,1.068,.219,.62)
  B(pedalSocket,ink,0,.041,.316,.216,.161,.072)
  for(let j of [-1,1])B(pedalSocket,g,j*.316,.028,.416,.144,.088,.349,.04)
  let fitted=show(G(pedalSocket,0,.036,.555),()=>f.fitted);supply[4][2](fitted);fitted.scale.setScalar(.734)
  react(()=>fitted.rotation.x=f.listen?.25:0)
  hitbox(pedalSocket,0,.094,.532,1.206,.424,.421)
  const roller=part(piano,'roller',0,2.189,.432)
  for(let i of [-1,1])B(roller,g,i*.739,0,0,.152,.482,.266)
  hitbox(roller,0,0,.047,1.59,.641)
  const mounted=show(G(roller,0,0,.217),()=>f.mounted&&!f.listen);mounted.scale.setScalar(1.587);roll(mounted,true)
  let score=show(panel(piano,'score',0,2.203,.638,1.928,.62),()=>f.listen)
  musicStrip(score,[1,3,0,2],'note',.438,.222)
  clue('piano',score,2.233)
  const drawer=part(piano,'benchTray',0,.481,.028)
  trayBox(drawer,2.314,.382,.976,lilac)
  B(drawer,mahog,0,.212,.508,2.387,.482,.099)
  rim(drawer,0,.212,.574,2.22,.386,.034,.028,brass)
  A(drawer,g,0,.23,.637,.099)
  togglePart(drawer,'position','z',.028,1.347,'gridSolve')
  B(piano,ebony,0,1.067,.065,3.357,.375,1.095)
  const win=spot(0,'sunset','夕焼けの窓|Sunset window',-4.263,2.531,pi/2,4.181,4.668,.175)
  const wp=G(win,0,4.327)
  B(wp,0xf6ae6a,0,0,0,3.453,1.989,.1)
  A(wp,0xffe794,0,.131,.062,.565,.565,.022)
  for(let j=-3;j<=3;j++){
    let h=.36+Math.sin(j*3.63)*.235
    B(wp,0x915665,j*.488,-.886+h*.51,.079,.498,h,.044)
    for(let k of [-1,1])B(wp,cream,j*.488+k*.102,-.986+h,.112,.059,.092,.024)}
  rim(wp,0,0,.131,3.698,2.218,.143,.187,ivory)
  const sunRow=show(part(wp,'sunRow',0,.193,.218),()=>f.light)
  for(let j=0;j<4;j++){
    let x=(j-1.5)*.64
    B(sunRow,white,x,.535,0,.022,.575,.025)
    D(sunRow,palette[[2,1,3,0][j]],x,0,.016,.256,.063)
    ring(sunRow,g,x,0,.035,.255,.025)}
  hitbox(sunRow,0,0,.065,2.536,.585);clue('sunset',sunRow,3.053)
  C(wp,brass,0,1.097,.361,.041,3.84).rotation.z=pi/2
  for(let j of [-1,1]){
    const q=G(wp,j*.921,0,.406)
    for(let k=-4;k<=4;k++){
      B(q,k%2?teal:0x448887,k*.212,0,k%2?0:.061,.264,2.062,.142,.064)
      B(q,g,k*.212,-.944,k%2?.074:.128,.243,.046,.023)}
    react(()=>{q.position.x=j*(f.light?1.619:.921);q.scale.x=f.light?.258:1})}


  const [desk,deskTray]=cabinet(0,'desk','先生の机|Teacher’s desk',-.674,-3.63,0,3.828,0xb96951,'colorSolve')
  // A brass study lamp and stacks of music folios.
  function deskLamp(p,x,y,z){
    let a=G(p,x,y,z)
    lathe(a,g,0,0,0,[[0,0],[.261,0],[.245,.071],[.075,.12],[.035,.76],[.088,.82],[0,.846]])
    C(a,teal,0,.78,0,.153,.41,.422)
    band(a,g,0,.581,0,.412,.023);A(a,ivory,0,.61,0,.164)
    for(let j=0;j<14;j++)A(a,brass,.397*Math.sin(j*pi/7),.578,.397*Math.cos(j*pi/7),.027)}
  deskLamp(desk,-1.328,1.903,-.088)
  for(let j=0;j<3;j++){
    const q=G(desk,1.186,1.967+.131*j,0);q.rotation.y=j*.19
    B(q,[plum,sage,blush][j],0,0,0,1.031,.125,.731)
    B(q,ivory,.042,0,.022,.95,.079,.713)}
  const chalk=spot(0,'chalk','黒板|Chalkboard',-.674,-4.252,0,3.984,4.494,.185)
  let board=G(chalk,0,3.984,0)
  B(board,0x25504a,0,0,0,3.765,1.801,.104)
  rim(board,0,0,.075,3.927,1.995,.121,.174,oak)
  B(board,oak,0,-.958,.22,3.913,.092,.278)
  for(let j=-1;j<=1;j++)C(board,j===1?pink:ivory,-1.197+.062*j,-.874,.229+j*.051,.034,.29).rotation.z=pi/2
  for(let j of [-1,1])musicNote(board,j*1.59,0,.131,ivory,.884)
  let mess=part(board,'smudges',0,0,.096)
  for(let j=-3;j<=3;j++)for(let n=0;n<3;n++){
    const t=G(mess,j*.356,.156*Math.sin(j*3)+n*.199-.177,n*.055)
    line(t,[0x627776,0x547071,0x6b807a][n],[[-.263,-.241,0],[-.123,.183,0],[.139,-.105,.022],[.216,.184,0]],.049)}
  show(mess,()=>!f.erase);hitbox(mess,0,0,.1,2.72,1.245)
  const shapes=show(part(board,'chalkShapes',0,0,.133),()=>f.erase)
  musicStrip(shapes,[3,2,0,1],'shape',.652,.264,ivory)
  hitbox(shapes,0,0,.102,2.78,.825);clue('chalk',shapes,3.011)
  const [tempo,tempoTray]=cabinet(0,'tempo','振り子の棚|Metronome cabinet',-3.636,-2.015,pi/2,2.24,teal,'shapeSolve')
  Object.assign(S.tempo,{tilt:.494,size:4.356,y:1.736,offset:.45})
  let met=G(tempo,0,1.902,-.092)
  B(met,mahog,0,.092,0,1.316,.174,.835,.061)
  solid(met,mahog,[[-.626,.151],[-.204,1.573],[.204,1.573],[.626,.151]],0,0,-.326,.616,.021)
  solid(met,ebony,[[-.546,.187],[-.148,1.502],[.148,1.502],[.546,.187]],0,0,.317)
  for(let j=0;j<9;j++)B(met,ivory,0,.526+.1*j,.357,j%2?.293:.405,.022,.028)
  let swing=part(met,'pendulum',0,.353,.452)
  B(swing,brass,0,.491,0,.062,1.09,.062)
  D(swing,g,0,0,0,.137,.096)
  B(swing,wal,0,.724,0,.135,.092,.097)
  let mass=show(G(swing,0,.725,.082),()=>f.weightOn);supply[2][2](mass);mass.scale.setScalar(.73)
  hitbox(swing,0,.63,.047,.533,.917)
  react(()=>swing.rotation.z=f.tick?.44:0)
  socket(met,'tempoPin',.437,.351,.413,'tempoReady')
  let clocks=show(panel(tempo,'timeFaces',0,1.447,.749,1.899,.581),()=>f.tick&&f.shapeSolve)
  musicStrip(clocks,[5,2,4],'dial',.548,.276)
  clue('tempo',clocks,2.175)
  const chimes=spot(0,'chimes','壁のチャイム|Wall chimes',-4.267,-2.015,pi/2,4.535,2.964,.177)
  let ch=G(chimes,0,4.62,.068)
  B(ch,teal,0,.61,0,2.293,.168,.29)
  for(let j=0;j<4;j++){
    let q=G(ch,(j-1.5)*.51,0,.141),h=.872-.112*j
    C(q,brass,0,.363,0,.022,.445)
    C(q,g,0,.282-h*.5,0,.146,h)
    for(let k of [.03,h-.072])band(q,ivory,0,.281-k,0,.151,.021)
    A(q,mahog,0,.145-h,0,.093)
    react(()=>q.rotation.z=f.chime?.087*Math.sin(j*9):0)}
  B(ch,teal,0,-.914,.064,1.567,.446,.281)
  for(let j of [-1,1])ornament(ch,.54*j,-.916,.213)
  const seat=spot(0,'seat','丸いスツール|Round stool',.641,3.178,.476,.795,2.859,.647)
  stand(seat,.96,1.04,wal)
  let pad=part(seat,'cushion',0,1.223,0)
  A(pad,velvet,0,0,0,.963,.216,.963);band(pad,g,0,.046,0,.941,.016)
  A(pad,pink,0,.212,0,.065,.017,.065)
  togglePart(pad,'position','y',1.223,1.973)
  const lectern=spot(0,'lectern','指揮台|Conductor’s stand',3.074,1.356,.757,1.257,3.685,.591)
  shade(lectern,0,.022,0,2.875,2.712)
  C(lectern,teal,0,.169,0,.831,.255,.93)
  C(lectern,mahog,0,.525,0,.692,.527,.762)
  band(lectern,g,0,.275,0,.84);band(lectern,brass,0,.758,0,.736)
  C(lectern,g,0,1.365,0,.087,1.344)
  C(lectern,teal,0,1.749,0,.119,.344)
  C(lectern,teal,0,.821,0,.807,.11)
  let podium=G(lectern,0,1.934,0)
  trayBox(podium,1.738,.284,.982,teal)
  const cover=part(podium,'cover',0,.299,-.486)
  B(cover,wal,0,0,.486,1.787,.078,1.047)
  B(cover,ivory,0,.055,.482,1.59,.043,.817)
  for(let j of [-1,1])for(let l=-2;l<=2;l++)
    B(cover,0x926e52,j*.397,.082,.482+l*.091,.532,.012,.009)
  togglePart(cover,'rotation','x',0,-1.783,'dialSolve')
  B(lectern,teal,0,1.826,.348,1.188,.437,.224)
  // Room 2. A ceremonial gong, a pump organ and a ballerina in a brass cage.
  const [phon,phonTray]=cabinet(1,'phon','蓄音機|Gramophone',-3.628,-2.091,pi/2,2.263,mahog,'starSolve')
  Object.assign(S.phon,{tilt:.562,size:5.174,y:2.005,offset:.464})
  let gram=G(phon,0,1.904,0)
  B(gram,wal,0,.345,0,1.969,.634,1.162,.073)
  deck(gram,.648,2.031,1.261,oak)
  let turntable=part(gram,'turntable',-.221,.747,.091)
  C(turntable,steel,0,0,0,.517,.067);C(turntable,ebony,0,.049,0,.043,.311)
  hitbox(turntable,0,.049,0,.922,.211,.757)
  let vinyl=show(G(turntable,0,.073,0),()=>f.discOn)
  vinyl.rotation.x=-pi/2;vinyl.scale.setScalar(1.131);record(vinyl,true)
  line(gram,g,[[.706,.703,-.403],[.747,1.357,-.419],[.588,1.517,-.412],[.327,1.717,-.31]],.09)
  let horn=G(gram,.401,1.562,-.376)
  horn.rotation.z=.599;horn.rotation.x=.831
  lathe(horn,brass,0,0,0,[[.051,0],[.117,0],[.166,.344],[.366,.671],[.642,.829],[.812,.863],[.813,.937],[.654,.918],[.341,.739],[.143,.405],[.061,.056]])
  band(horn,ivory,0,.912,0,.798,.036)
  for(let j=0;j<14;j++){
    let q=G(horn);q.rotation.y=j*pi/7
    line(q,coppery,[[.147,.171,0],[.212,.432,0],[.492,.753,0],[.798,.856,0]],.011)}
  const arm=part(gram,'arm',.626,.99,.098)
  C(arm,g,0,-.08,0,.089,.383)
  B(arm,steel,0,.134,.203,.129,.115,.491)
  C(arm,ink,0,.069,.417,.091,.13)
  hitbox(arm,0,.061,.276,.478,.478,.499)
  let tip=show(G(arm,0,-.072,.415),()=>f.tipOn)
  supply[12][2](tip);tip.scale.setScalar(.37)
  react(()=>arm.rotation.y=f.spinning?-1.25:0)
  socket(gram,'gramPin',.656,.354,.618,'gramReady')
  let grid=show(panel(phon,'littleLights',0,1.46,.722,.686,.66,ebony),()=>f.spinning)
  for(let j=0;j<9;j++)D(grid,'011100110'[j]==='1'?lemon:sea,(j%3-1)*.196,(1-Math.floor(j/3))*.196,.067,.081,.037)
  clue('phon',grid,.881)
  let [caseB,caseTray]=cabinet(1,'caseB','楽器の飾り棚|Display cabinet',-.674,-3.631,0,3.987,teal,'heightSolve')
  let topShelf=G(caseB,0,1.903,0)
  deskLamp(topShelf,1.443,0,-.151)
  for(let j=0;j<4;j++)book(topShelf,-1.65+j*.207,0,.089,[oak,mahog,velvet,ebony][j],.659,.184)
  const audience=spot(1,'audience','舞台の幕|Stage curtain',-.674,-4.25,0,4.43,4.572,.178)
  let theatre=G(audience,0,4.489,.047)
  B(theatre,ebony,0,0,0,3.783,1.94,.134)
  rim(theatre,0,0,.188,3.927,2.118,.105,.17,brass)
  const stars=show(part(theatre,'stars',0,-.03,.153),()=>f.strike)
  musicStrip(stars,[1,2,0,2,1],'star',.595,.298,brass)
  hitbox(stars,0,0,.147,3.188,.887);clue('audience',stars,3.211)
  for(let j of [-1,1]){
    let drape=G(theatre,j*.923,0,.39)
    for(let i=-4;i<=4;i++){
      let x=i*.208
      B(drape,i%2?velvet:berry,x,0,i%2?0:.087,.267,2.084,.174,.083)
      A(drape,g,x,-.977,.095,.137,.085,.098)}
    react(()=>{drape.position.x=j*(f.strike?1.731:.926);drape.scale.x=f.strike?.262:1})}
  for(let j=-3;j<=3;j++)A(theatre,velvet,j*.51,1.052,.547,.467,.256,.143)



  const organ=spot(1,'organ','パイプオルガン|Pipe organ',-3.507,2.581,pi/2,2.269,5.665,.411)
  S.organ.offset=.46
  shade(organ,0,.022,.147,4.861,2.641)
  for(let i of [-1,1]){
    B(organ,mahog,i*1.686,1.324,0,.161,2.628,1.406)
    for(let j of [-1,1])foot(organ,i*1.68,.503*j)
    for(let y of [.204,1.039,2.372])B(organ,g,i*1.68,y,.71,.212,.072,.076)
    C(organ,wal,i*1.592,3.719,-.519,.121,2.207)
    A(organ,brass,i*1.592,4.854,-.519,.167)}
  B(organ,teal,0,1.385,-.538,3.225,2.458,.239)
  for(let y of [.23,1.061,1.902,2.572])deck(organ,y,3.621,1.399)
  let organTray=part(organ,'organTray',0,.342,0)
  trayBox(organTray,2.946,.477,1.167,velvet)
  B(organTray,oak,0,.265,.596,3.127,.591,.125)
  rim(organTray,0,.253,.666,2.933,.469,.044,.03,brass)
  A(organTray,brass,0,.31,.742,.111)
  togglePart(organTray,'position','z',0,1.483,'dotsSolve')
  B(organ,teal,-.745,1.461,.047,1.393,.705,1.155)
  B(organ,mahog,.03,1.425,0,.167,.741,1.241)
  let folds=part(organ,'folds',.837,1.474,.21)
  hitbox(folds,0,0,.118,1.228,.647,.509)
  B(folds,ebony,0,0,0,1.351,.659,.246)
  for(let j of [-1,1])B(folds,g,0,j*.273,.196,1.083,.055,.329)
  let air=show(G(folds,0,0,.267),()=>f.airOn);bellows(air)
  react(()=>air.scale.set(1.339,f.voiced?.52:.861,.859))
  B(organ,teal,0,2.206,-.204,3.276,.523,.67)
  let manual=part(organ,'manual',0,2.002,.354)
  for(let k=0;k<18;k++){
    let x=(k-8.5)*.169
    B(manual,ivory,x,0,.063,.159,.082,.599)
    if(![2,6].includes(k%7)&&k!==17)B(manual,ink,x+.083,.072,-.053,.088,.067,.368)}
  hitbox(manual,0,.066,.093,3.111,.424,.437)
  const ranks=part(organ,'ranks',0,3.724,-.379)
  B(ranks,ebony,0,.009,-.197,3.024,2.265,.116)
  const heights=[2,0,3,1]
  let rankHint=show(part(ranks,'rankHint',0,-.029,0),()=>f.voiced)
  for(let j=0;j<4;j++){
    let q=G(rankHint,(j-1.5)*.673,-.977,0)
    let h=.501+.424*heights[j]
    pipe(G(q,0,.498*h,0),h,false)
    for(let a=0;a<=heights[j];a++)band(q,ivory,0,.363+a*.369,0,.137,.029)}
  hitbox(rankHint,0,.017,.194,2.755,2.131);clue('organ',rankHint,3.082)
  let lower=G(ranks)
  for(let j=0;j<4;j++){
    let x=(j-1.5)*.673
    C(lower,wal,x,-.956,0,.238,.274)
    C(lower,ink,x,-.863,0,.142,.032)
    let v=G(lower,x,-.487,0);pipe(v,.891)
    show(v,()=>!f.voiced&&(j!==2||f.pipeOn))}
  let gap=show(part(ranks,'gap',.337,-.621,0),()=>!f.voiced)
  hitbox(gap,0,-.058,.021,.508,1.015,.386)
  let cutout=part(topShelf,'dollHouse',.498,0,-.178)
  B(cutout,mahog,0,.443,-.161,.806,.856,.074)
  for(let j of [-1,1])B(cutout,mahog,j*.382,.433,0,.052,.863,.381)
  B(cutout,mahog,0,.851,0,.808,.061,.383)
  let hatch=part(cutout,'dollDoor',-.368,.407,.228)
  B(hatch,teal,.368,0,0,.74,.812,.067);ornament(hatch,.368,0,.044,.18)
  A(hatch,g,.61,0,.087,.056)
  togglePart(hatch,'rotation','y',0,-1.929,'voiced')
  // A cast bronze gong with turned feet and a rack for the mallet head.
  const gong=spot(1,'gong','銅鑼|Bronze gong',3.241,1.207,.687,1.342,3.822,.344)
  shade(gong,0,.025,0,3.19,2.15)
  B(gong,mahog,0,.42,.081,2.257,.218,.754)
  for(let j of [-1,1]){
    B(gong,wal,j*1.043,.149,0,.293,.254,1.123,.071)
    C(gong,mahog,j*1.043,1.541,0,.084,2.798)
    for(let y of [.59,2.577,2.836])band(gong,g,j*1.043,y,0,.088,.025)
    A(gong,brass,j*1.043,3.006,0,.109)
    line(gong,velvet,[[j*.695,2.813,0],[j*.537,2.463,0],[j*.476,2.31,.044]],.036)}
  B(gong,wal,0,2.798,0,2.609,.147,.152)
  let bronze=part(gong,'bronze',0,1.692,0)
  D(bronze,coppery,0,0,0,.879,.175)
  for(let r of [.809,.717,.275])ring(bronze,g,0,0,.104,r,.039)
  A(bronze,g,0,0,.101,.241,.241,.142)
  for(let j=0;j<20;j++)A(bronze,g,.768*Math.cos(j*pi/10),.768*Math.sin(j*pi/10),.123,.026)
  react(()=>bronze.rotation.x=f.strike?.213:0)
  const box=spot(1,'ballet','踊り子のオルゴール|Ballet music box',.964,3.038,.827,1.672,4.262,.413)
  stand(box,1.136,.696,teal)
  C(box,mahog,0,1.089,0,.862,.789)
  for(let y of [.729,.886,1.473])band(box,brass,0,y,0,.862,.039)
  socket(box,'boxPin',0,1.172,.892,'balletReady')
  for(let i of [-1,1]){
    C(box,g,i*.804,2.201,0,.044,1.454)
    A(box,brass,i*.804,2.913,0,.088)}
  let stageTop=part(box,'stageTop',0,1.545,0)
  C(stageTop,ivory,0,0,0,.661,.103)
  C(stageTop,wal,0,.061,0,.165,.038)
  hitbox(stageTop,0,.272,0,.786,.549,.718)
  let prima=show(G(stageTop,0,.53,0),()=>f.dollOn);dancer(prima)
  react(()=>prima.rotation.y=f.dance?-.721:.352)
  let bow=part(box,'bow',0,2.945,0)
  line(bow,g,[[-.812,0,0],[0,.449,0],[.812,0,0]],.051)
  ring(bow,g,0,.389,0,.095,.026)
  hitbox(bow,0,.246,0,1.344,.622,.471)
  let pendant=show(G(bow,0,.052,.056),()=>f.lampOn)
  pendant.scale.setScalar(.742);lantern(pendant,lemon)
  let glow=new T.PointLight(0xffbe64,0,3)
  pendant.add(glow)
  react(()=>{glow.intensity=f.lighting?2.813:0})
  let dots=show(panel(box,'dots',0,1.162,1.069,1.588,.493),()=>f.dance)
  musicStrip(dots,[3,1,4],'dots',.505,.216)
  clue('ballet',dots,1.831)


  // Brass scrollwork and trim keep the two stages of the recital distinct.
  for(let side of [-1,1]){
    const cord=G(wp,side*1.764,0,.633)
    C(cord,g,0,.379,0,.023,1.461)
    ring(cord,brass,0,-.44,0,.093,.024)
    C(cord,brass,0,-.614,0,.034,.158,.08)
    const trim=G(ranks,side*1.414,.887,-.079)
    trim.scale.x=side
    line(trim,g,[[0,-.474,0],[-.082,-.176,0],[-.341,.046,0],[-.592,.014,0]],.022)
    line(trim,g,[[.016,-.173,0],[-.125,.041,0],[-.292,.076,0]],.015)
    for(let i=0;i<3;i++)band(organ,g,side*1.592,3.043+.727*i,-.519,.124,.022)
    for(let i=0;i<2;i++){
      let x=side*(1.669-i*.033)
      B(organ,brass,x,1.478,.756,.021,.644,.022)
      B(piano,brass,side*(1.739-i*.033),.593,.778,.018,.492,.018)}
    B(phon,brass,side*.789,2.231,.588,.033,.368,.046)
    B(dots,oak,.259*side,0,.051,.013,.375,.011)
    for(let j=0;j<3;j++)A(chalk,brass,side*1.69,4.771-.088*j,.17,.019)
  }
  B(organ,mahog,0,4.799,-.519,3.32,.156,.25,.054)
  B(organ,brass,0,4.875,-.519,3.337,.047,.262)
  A(organ,mahog,0,4.862,-.519,.723,.256,.136)
  musicNote(organ,0,4.887,-.363,g,.69)
  for(let j=-4;j<=4;j++)A(theatre,g,j*.407,.884,.671,.044)
  for(let j=-5;j<=5;j++)A(wp,brass,j*.29,1.076,.457,.033)
  for(let j=0;j<7;j++){
    const t=G(box)
    t.rotation.y=(j+1)*pi/4
    for(let q of [-1,1])B(t,g,q*.093,1.162,.854,.023,.382,.031).rotation.z=q*.45
  }
  // Keep the two banks of instruments distinct in the diagonal wide view.
  for (let a of [desk,chalk,caseB,audience])a.scale.x=.774
  for (let a of [win,piano,organ])a.scale.x=.861
  for (let a of [tempo,chimes,phon])a.scale.x=.825
  tempo.scale.y=.886
  gong.scale.setScalar(.86);box.scale.setScalar(.911);theatre.scale.y=.81
  lectern.scale.setScalar(.921)
  for(let a of [shapes,sunRow,stars])a.scale.y=.811
  grid.scale.y=.821;score.scale.y=.861
  S.chalk.size=3.794
  S.sunset.size=3.932
  S.audience.size=3.67
  // Separate action IDs, so operations with reused tools can be done in either order.
  function pickup(id,at,hint,place,open='',...need){step(id,at,'pick',hint,{place,open,need})}
  function locked(id,at,kind,answer,hint,parent,position,drawer,...need){
    step(id,at,'lock',hint,{kind,answer,need,pad:[parent,...position],drawer})}
  function apply(id,at,hint,tool,target,fx,...need){step(id,at,'use',hint,{tool,target,fx,need})}
  function action(id,at,hint,target,hz,...need){step(id,at,'act',hint,{target,hz,need})}
  function join(id,at,hint,a,b){step(id,at,'mix',hint,{pair:[a,b]})}
  pickup('rag','seat','座面を持ち上げて青いクロスを取る。|Lift the cushion. Take the blue cloth.',[seat,0,1.041,.286,.831],'cushion')
  pickup('stick','desk','机の上の細い棒を拾う。|Pick up the slender pole on the desk.',[desk,-.108,1.904,.327,1.281])
  apply('light','sunset','ピアノの上の窓に棒を使って、カーテンを開く。|Use the pole to draw the curtains over the piano.','stick','','hit')
  apply('erase','chalk','青いクロスで黒板の落書きを消す。|Use the blue cloth to wipe away the chalk scribbles.','rag','smudges','wipe')
  locked('colorSolve','desk','color','2130','窓飾りと同じ左から緑、黄、青、赤。|Follow the window glass from left to right. Green, yellow, blue, red.',desk,[0,1.455,.672],'deskTray','light')
  pickup('winder','desk','引き出しのぜんまい巻きを取る。|Take the winding key from the drawer.',[deskTray,0,.134,.027,1.232,-pi/2],'deskTray','colorSolve')
  locked('shapeSolve','tempo','shape','3201','黒板の左から星、四角、丸、三角。|Read the board from the left. Star, square, circle, triangle.',tempo,[0,1.455,.672],'tempoTray','erase')
  pickup('pedal','tempo','引き出しの金色のペダルを取る。|Take the golden pedal from the drawer.',[tempoTray,0,.134,0,.989],'tempoTray','shapeSolve')
  pickup('weight','lectern','指揮台の足元の重りを拾う。|Pick up the weight at the foot of the stand.',[lectern,-.174,.878,.501,.831])
  apply('weightOn','tempo','振り子の棒に重りを取り付ける。|Attach the brass weight to the pendulum.','weight','pendulum','')
  apply('tempoReady','tempo','メトロノームの右下の穴でぜんまいを巻く。|Wind the metronome at its lower right socket.','winder','tempoPin','turn')
  action('tick','tempo','振り子をタップして動かす。|Tap the pendulum to set it ticking.','pendulum',[392,294,392,294],'weightOn','tempoReady')
  locked('dialSolve','lectern','dial','524','振り子の下に現れた針と同じ、10時、4時、8時。|Match the three hands beneath the pendulum. Ten, four, eight o’clock.',lectern,[0,1.826,.472],'cover','tick','shapeSolve')
  pickup('paper','lectern','ふたの奥の紙巻きを取る。|Take the paper roll inside the stand.',[podium,0,.134,0,1.192],'cover','dialSolve')
  pickup('axle','piano','ピアノの天板の芯棒を拾う。|Take the spindle from the top of the piano.',[piano,.682,2.764,.139,1.18])
  join('scroll','piano','紙巻きと芯棒を拡大画面で合わせる。|Combine the paper roll and spindle in item view.','paper','axle')
  apply('fitted','piano','足元の中央にペダルをはめる。|Fit the pedal in the middle slot near the floor.','pedal','pedalSocket','')
  apply('mounted','piano','鍵盤の上の金具にロールを取り付ける。|Place the roll between the two brackets above the keyboard.','scroll','roller','')
  action('listen','piano','ペダルを踏んで演奏し、楽譜を見る。|Press the pedal, then read the score above the keys.','pedalSocket',[349,523,294,440],'mounted','fitted')
  locked('chime','chimes','note','1302','楽譜の音符は左から下から数えて2、4、1、3段目。|Copy the score from left to right. Count lines from the bottom. Set 2, 4, 1, 3.',ch,[0,-.914,.218],'','listen')
  step('hall','through','go','チャイムが鳴ったら奥の扉を押す。|Tap the door after playing the chimes.',{need:['chime']})
  pickup('dusty','caseB','棚の上のレコードを取る。|Take the dusty record from the display cabinet.',[topShelf,-.453,.002,.104,1.075,-pi/2])
  join('disc','phon','レコードと青いクロスを合わせて汚れを落とす。|Combine the record and the blue cloth to clean it.','dusty','rag')
  apply('discOn','phon','蓄音機の銀色の台にレコードを載せる。|Put the clean record on the silver turntable.','disc','turntable','')
  pickup('head','gong','銅鑼の下にある赤いばちの先を取る。|Take the red mallet head below the gong.',[gong,-.381,.531,.141,.694])
  join('mallet','gong','窓に使った棒と、ばちの先を合わせる。|Combine the window pole with the mallet head.','head','stick')
  step('strike','gong','use','ばちで銅鑼を鳴らして舞台の幕を開く。|Strike the gong with the mallet to open the stage curtains.',{tool:'mallet',target:'bronze',fx:'hit',hz:196})
  locked('starSolve','phon','star','12021','幕の奥の星を左から中、大、小、大、中。|Match the stars on stage. Medium, large, small, large, medium.',phon,[0,1.455,.672],'phonTray','strike')
  pickup('stylus','phon','針を引き出しから取る。|Take the gramophone needle from the drawer.',[phonTray,0,.134,.019,1.027,-pi/2],'phonTray','starSolve')
  apply('tipOn','phon','蓄音機の右のアームに針を付ける。|Fit the needle to the arm on the right.','stylus','arm','')
  apply('gramReady','phon','蓄音機の正面でぜんまいを巻く。|Wind the socket on the front of the gramophone.','winder','gramPin','turn')
  action('spinning','phon','針の付いたアームをレコードに下ろす。|Tap the arm to lower the needle onto the record.','arm',[392,494,523,494,392],'tipOn','gramReady','discOn')
  locked('gridSolve','piano','grid','011100110','蓄音機の明かりを前の部屋のピアノに写す。黄は上段の中と右、中段の左、下段の左と中。|Return to the piano. Copy the lights from the gramophone. Yellow cells are top middle and right, middle left, bottom left and middle.',piano,[0,1.067,.628],'benchTray','spinning')
  pickup('air','piano','ピアノ下の引き出しからふいごを取る。|Take the bellows from the piano drawer.',[drawer,0,.134,0,.745],'benchTray','gridSolve')
  apply('airOn','organ','鍵盤の右下、水平な金具の間にふいごを付ける。|Insert the bellows between the horizontal brackets below the right side of the keyboard.','air','folds','')
  pickup('reed','ballet','オルゴールの台、手前の金色の管を取る。|Take the brass pipe at the front of the music box stand.',[box,0,.697,.983,.775,0])
  apply('pipeOn','organ','抜けている左から3本目の管をはめる。|Replace the missing third pipe from the left.','reed','gap','')
  action('voiced','organ','鍵盤に触れてオルガンを鳴らす。管の高さが変わる。|Play the keys and compare the heights of the pipes.','manual',[262,330,392,523],'airOn','pipeOn')
  locked('heightSolve','caseB','height','2031','管を低い順に1〜4とすると、左から3、1、4、2段。|Rank the organ pipes from shortest to tallest. Left to right, set 3, 1, 4, 2 bars.',caseB,[0,1.455,.672],'caseBTray','voiced')
  pickup('lamp','caseB','引き出しからランタンを取る。|Take the tiny lantern from the drawer.',[caseTray,0,.134,0,.891,-pi/2],'caseBTray','heightSolve')
  pickup('doll','caseB','オルガンの音で開くようになった棚上の小扉を開け、人形を取る。|The organ released the little cabinet on top. Open it and take the ballerina.',[cutout,0,0,.04,.804],'dollDoor','voiced')
  apply('lampOn','ballet','オルゴール上部の輪にランタンを掛ける。|Hang the lantern from the loop above the music box.','lamp','bow','')
  action('lighting','ballet','ランタンをタップして灯す。|Tap the hanging lantern to light it.','bow',784,'lampOn')
  apply('dollOn','ballet','白い舞台の中央に踊り子を置く。|Place the ballerina in the middle of the white stage.','doll','stageTop','')
  apply('balletReady','ballet','オルゴール正面のぜんまいを巻く。|Wind the music box at its front socket.','winder','boxPin','turn')
  action('dance','ballet','踊り子に触れ、正面に現れる点を数える。|Tap the ballerina and count the dots revealed on the front.','stageTop',[523,659,784,659,523,392],'lighting','dollOn','balletReady')
  locked('dotsSolve','organ','dots','314','オルゴール正面の点を左から4、2、5個に。|Copy the groups of dots on the music box. Four, two, five.',organ,[-.745,1.461,.638],'organTray','dance')
  pickup('goldKey','organ','オルガンの引き出しから星の鍵を取る。|Take the star key from the organ drawer.',[organTray,0,.134,.113,1.349,-pi/2],'organTray','dotsSolve')
  show(locks.shapeSolve.p,()=>!(f.tick&&f.shapeSolve))
  show(locks.starSolve.p,()=>!f.spinning)
  for(let {p} of Object.values(locks)){
    let s=p.parent.getWorldScale(new T.Vector3())
    p.scale.x/=s.x;p.scale.y/=s.y
  }
  step('escape','exit','go','星の鍵を出口の鍵穴に使う。|Use the star key in the exit lock.',{tool:'goldKey',fx:'key'})
}
