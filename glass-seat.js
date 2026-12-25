'use strict'
function glassSeat(){
 const hull=0x24617b,keel=0x1a3f53,cotton=0xfff2d5,coral=0xd65340,rope=0xc08950
 const a=spot(0,'seat','舟のベンチ|Dinghy bench',.139,3.092,.361,.901,3.691,.58)
 const mat=G(a,0,.019,0)
 for(const [r,c] of [[1,keel],[.967,cotton],[.915,hull],[.864,0x94cebc]]){
  A(mat,c,0,(1-r)*.074,0,1.578*r,.014,1.055*r)
 }
 for(let i=0;i<2;i++){
  const spots=Array.from({length:59},(_,j)=>{
   const u=pi*j/29,r=.812+.023*Math.sin(12*u+pi*i)
   return [1.578*r*Math.cos(u),.028,1.055*r*Math.sin(u)]
  })
  line(mat,cotton,spots,.012)
 }
 shade(a,0,.053,0,3.103,1.793)
 for(const j of [-1,1]){
  const foot=G(a,j*.682,.042,0)
  B(foot,wal,0,.051,0,.236,.103,.91,.041)
  B(foot,rope,0,.137,0,.174,.088,.621,.029)
 }
 // The flared ends are clear of the lid's swept volume in both directions.
 const bow=[[-1.348,.899],[-1.308,.612],[-1.075,.354],[-.789,.181],[.789,.181],[1.075,.354],[1.308,.612],[1.348,.899],[1.231,1.056],[1.09,.778],[-1.09,.778],[-1.231,1.056]]
 const rail=[[-1.274,.995],[-1.153,.795],[-.828,.729],[0,.722],[.828,.729],[1.153,.795],[1.274,.995]]
 for(const s of [-1,1]){
  solid(a,hull,bow,0,0,s*.485-.05,.1,.014)
  line(a,cotton,rail.map(([x,y])=>[x,y,s*.537]),.032)
  line(a,coral,[[-1.219,.512,s*.539],[-.869,.271,s*.539],[.869,.271,s*.539],[1.219,.512,s*.539]],.028)
  B(a,hull,s*1.175,.696,0,.266,.478,.925,.097)
  C(a,rope,s*1.219,.997,0,.081,.979).rotation.x=pi/2
  for(let j=-2;j<=2;j++)ring(a,cotton,s*1.218,.997,j*.062,.081,.017)
  for(const k of [-1,1]){
   C(a,rope,s*1.214,.888,k*.468,.072,.328)
   A(a,brass,s*1.214,1.063,k*.468,.096,.055,.096)
  }
  D(a,brass,s*1.123,.623,.55,.078,.051)
  D(a,keel,s*1.123,.623,.585,.054,.036)
 }
 B(a,keel,0,.191,0,1.623,.084,1.01,.034)
 const top=part(a,'seatTop',0,.958,0)
 closeView('seat','seatTop',top,3.016,.83)
 // Flag rests on the linen-covered bottom, not on the moving seat.
 const cavity=G(top,0,-.68,0)
 B(cavity,wal,0,.056,0,1.988,.112,.912,.031)
 B(cavity,0x347d82,0,.121,0,1.846,.022,.827,.013)
 for(const j of [-1,1]){
  B(cavity,keel,j*.944,.258,0,.083,.52,.897)
  B(cavity,rope,0,.299,j*.429,1.889,.433,.064,.013)
  B(cavity,brass,j*.943,.509,0,.063,.021,.919)
 }
 B(cavity,0x347d82,0,.205,0,1.756,.149,.747,.056)
 part(cavity,'flagRest',0,.281,-.081)
 const lid=part(top,'seatLid',0,-.101,-.471)
 for(let i=-1;i<=1;i++){
  B(lid,rope,0,-.002,.472+i*.302,2.011,.084,.297,.013)
 }
 B(lid,keel,0,.043,.464,2.017,.043,.936)
 const pillow=G(lid,0,.157,.468)
 B(pillow,0x952c34,0,-.041,0,2.034,.076,.948,.036)
 B(pillow,coral,0,.012,0,2.017,.192,.944,.094)
 for(let j=-3;j<=3;j++)A(pillow,0xe46b50,j*.279,.069,0,.162,.077,.446)
 for(const j of [-1,1]){
  B(pillow,cotton,.706*j,.152,0,.082,.017,.73,.008)
  for(const k of [-1,1])line(pillow,cotton,[[.706*j,.152,k*.36],[.706*j,.13,k*.411],[.706*j,.086,k*.452],[.706*j,.017,k*.474]],.041)
  C(lid,brass,j*.69,0,0,.04,.228).rotation.z=pi/2
 }
 hitbox(lid,0,.141,.468,2.023,.302,.933)
 togglePart(lid,'rotation','x',0,-1.549)
 // The pennants sit on a fixed painted rail and remain legible with the lid open.
 const trim=clue('seat',part(a,'stitches',0,.514,.581),2.032,.041)
 line(trim,cotton,[[-.951,.189,0],[0,.176,0],[.951,.189,0]],.014)
 for(const [i,k] of [3,0,2,1].entries()){
  const pennant=G(trim,(i-1.5)*.458,0,0)
  const points=[[-.216,.184],[.216,.184],[.216,-.105],[0,-.209],[-.216,-.105]]
  solid(pennant,coral,points,0,0,0,.013,.006)
  solid(pennant,cotton,points.map(([x,y])=>[x*.911,y*.91]),0,0,.019,.012,.003)
  marineMark(pennant,k,0,.023,.042,.141,keel)
  for(const j of [-1,1])A(pennant,brass,j*.166,.143,.043,.016)
 }
 hitbox(trim,0,0,.068,1.927,.473,.117)
}
