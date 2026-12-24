'use strict'
function postalItems(define=item){
 const ivory=0xfff1cf,scarlet=0xc93741,navy=0x182f4f,azure=0x287fbe,foam=0x78d6c1,petrol=0x116563,
       honey=0xf4ac49,cardboard=0xdb9559,hair=0xa96135,walnut=0x703b2d,glass=0x96dcf1,peach=0xfd9578
 function cloud(p,x,y,z,r){
  for(let j=-1;j<=1;j++)A(p,white,x+.6*r*j,y-(j?.11:0)*r,z,r*.55,j?.36*r:r*.568,.007)
 }
 function stamp(p){
  B(p,white,0,0,.001,.722,.91,.024)
  for(let j of [-1,1]){
   for(let i=-4;i<=4;i++)D(p,white,j*.363,.099*i,0,.045,.021)
   for(let i=-3;i<=3;i++)D(p,white,.099*i,j*.451,0,.045,.021)
  }
  B(p,petrol,0,0,.016,.68,.855,.014)
  B(p,foam,0,0,.026,.636,.811,.01)
  D(p,lemon,.157,.236,.037,.11,.012)
  cloud(p,-.163,.191,.043,.1);cloud(p,.204,.113,.044,.076)
  A(p,leaf,-.038,-.303,.033,.28,.105,.013)
  const q=G(p,-.044,0,.056)
  solid(q,white,[[-.125,-.239],[.125,-.239],[.082,.114],[-.082,.114]],0,0,0,.012,.002)
  B(q,scarlet,0,-.079,.018,.205,.073,.011)
  B(q,navy,0,-.183,.023,.067,.122,.015)
  B(q,navy,0,.092,.011,.26,.034,.021)
  B(q,ivory,0,.164,.018,.157,.116,.022)
  B(q,honey,0,.164,.032,.092,.096,.012)
  solid(q,scarlet,[[-.125,0],[.125,0],[.009,.104]],0,.217,.019,.021,.004)
  B(p,azure,0,-.338,.068,.632,.13,.024)
  for(let i=0;i<3;i++)B(p,glass,(i-1)*.17,-.34+.019*(i%2),.085,.117,.023,.018)
 }
 function postcard(p,state){
  B(p,ivory,0,0,0,1.06,.70,.028,.011)
  for(let j of [-1,1]){
   for(let k=-5;k<=5;k++)B(p,(k+j+6)%2?azure:scarlet,k*.09,j*.318,.016,.053,.034,.007,.001).rotation.z=.36
   for(let k=-3;k<=3;k++)B(p,(k+j+3)%2?azure:scarlet,j*.499,k*.089,.016,.034,.053,.007,.001).rotation.z=.36
  }
  rim(p,.361,.161,.018,.215,.249,.008,.006,0xbf966c)
  for(let j=0;j<3;j++)B(p,0x8f654c,.223,-.08-j*.072,.017,.405,.012,.005)
  B(p,0xd0ac78,-.049,0,.017,.009,.509,.005)
  // A hot air balloon on the address side.
  const a=G(p,-.261,.039,.021)
  A(a,scarlet,0,.065,.001,.128,.142,.007)
  A(a,cream,0,.064,.005,.077,.144,.008)
  A(a,scarlet,0,.064,.012,.033,.141,.006)
  for(let s of [-1,1])B(a,wal,s*.047,-.095,.004,.01,.133,.007).rotation.z=-s*.281
  B(a,wal,0,-.169,.01,.081,.059,.017)
  B(a,honey,0,-.152,.019,.093,.025,.008)
  if(state){
   const st=G(p,.361,.161,.024);st.scale.setScalar(.236);stamp(st)
  }
  if(state===2){
   const m=G(p,.246,.109,.052)
   m.rotation.z=-.242
   for(const r of [.1,.125])ring(m,ink,0,0,0,r,.008)
   for(const j of [-1,0,1])line(m,navy,[[-.188,.04*j,0],[-.099,.04*j-.011,0],[0,.04*j+.008,0],[.188,.04*j-.019,0]],.007)
  }
  const back=G(p);back.rotation.y=pi;back.position.z=-.011;back.scale.z=.32
  B(back,0x86d7e8,0,0,.016,.99,.634,.006)
  D(back,0xffc033,-.4,.213,.024,.064,.006)
  cloud(back,.121,.202,.026,.085);cloud(back,.348,.235,.026,.054)
  A(back,0x7daf76,-.139,-.155,.028,.351,.117,.008)
  A(back,0x6caa92,.21,-.171,.03,.275,.112,.008)
  B(back,0x689e64,0,-.267,.036,.989,.094,.01)
  // A shared baseline and one pair of windows on each storey.
  ;[2,4,1,3].forEach((count,i)=>{
   let h=G(back,(i-1.5)*.234,-.228,.047),v=count*.107,c=[peach,0xfbc055,0x38b9b2,0x8486c3][i]
   B(h,c,0,v/2,0,.198,v,.008,.003)
   for(let j=0;j<count;j++){
    B(h,ivory,0,j*.107+.004,.006,.198,.011,.006)
    for(let s of [-1,1]){
     B(h,white,s*.043,.056+j*.107,.008,.065,.076,.008)
     B(h,navy,s*.043,.056+j*.107,.014,.044,.059,.006)
    }
   }
   solid(h,i%2?0x9e3d3a:navy,[[-.11,0],[.11,0],[0,.079]],0,v,.011,.01,.002)
  })
 }
 define('card','丘の絵はがき|Hilltop postcard',p=>postcard(p,0))
 define('stamp','灯台の切手|Lighthouse stamp',stamp)
 define('stamped','切手を貼ったはがき|Stamped postcard',p=>postcard(p,1))
 define('franked','消印のあるはがき|Postmarked card',p=>postcard(p,2))
 define('inkBottle','インク瓶|Ink bottle',p=>{
  lathe(p,navy,0,0,0,[[0,-.442],[.27,-.442],[.334,-.383],[.324,.019],[.307,.106],[.185,.224],[.181,.272],[0,.272]])
  for(const y of [-.364,.036])band(p,azure,0,y,0,.325,.016)
  C(p,brass,0,.355,0,.203,.188)
  for(const y of [.303,.391,.435])band(p,wal,0,y,0,.207,.013)
  C(p,scarlet,0,.451,0,.156,.014)
  D(p,honey,0,-.149,.306,.208,.039)
  D(p,ivory,0,-.149,.329,.181,.025)
  A(p,navy,0,-.178,.36,.087,.097,.022)
  solid(p,navy,[[-.079,0],[.079,0],[0,.157]],0,-.16,.344,.019)
 })
 define('winder','ぜんまいの鍵|Wind-up key',p=>{
  for(let j of [-1,1]){
   ring(p,brass,j*.195,.229,0,.178,.051)
   ring(p,g,j*.195,.229,.008,.13,.016)
  }
  C(p,brass,0,-.15,0,.092,.655)
  for(let [y,r] of [[.133,.111],[-.301,.124],[-.42,.121]])C(p,honey,0,y,0,r,.069)
  B(p,wal,0,-.481,0,.132,.007,.132)
  D(p,petrol,0,.133,.081,.07,.061)
 })
 define('scissors','はさみ|Scissors',p=>{
  for(let s of [-1,1]){
   const arm=G(p,0,0,s*.032);arm.rotation.z=s*.341
   solid(arm,s>0?steel:0x7996a0,[[-.049,-.231],[.05,-.231],[.052,.322],[.03,.481],[0,.54],[-.038,.383]],0,0,0,.043,.004)
   B(arm,white,.034,.171,.052,.011,.324,.006)
   ring(arm,scarlet,s*.054,-.322,.009,.127,.042).scale.y=1.18
   B(arm,scarlet,.018*s,-.15,.009,.11,.116,.07)
  }
  D(p,brass,0,0,.069,.064,.086)
 })

 function battery(p){
  const a=G(p);a.rotation.z=-pi/2
  C(a,steel,0,0,0,.126,.898)
  C(a,0x1e527b,0,-.117,0,.13,.609)
  C(a,honey,0,.308,0,.132,.242)
  C(a,steel,0,.464,0,.062,.061)
  C(a,navy,0,.43,0,.127,.017)
  for(let y of [-.382,-.312,.143])C(a,ivory,0,y,0,.134,.026)
 }
 function lamp(p,lit){
  let globe=lit?0xffec7c:0xb9d6d7
  B(p,petrol,0,-.345,.087,.79,.342,.247,.042)
  for(let y of [-.495,-.19])B(p,brass,0,y,0,.799,.056,.432,.022)
  B(p,foam,0,-.34,.212,.686,.189,.038)
  D(p,navy,0,-.345,.233,.071,.025)
  D(p,scarlet,0,-.345,.259,.056,.055)
  for(let j of [-1,1]){
   for(let k=0;k<3;k++)B(p,petrol,j*(.163+.05*k),-.345,.239,.025,.079,.019)
   C(p,g,j*.282,.029,0,.033,.392)
   C(p,petrol,j*.282,.226,0,.043,.104)
   D(p,brass,j*.273,.263,0,.053,.146)
  }
  line(p,wal,[[-.308,.24,0],[-.321,.412,0],[-.18,.499,0],[.18,.499,0],[.321,.412,0],[.308,.24,0]],.03)
  B(p,cardboard,0,.502,0,.283,.071,.075,.034)
  lathe(p,globe,0,0,0,[[0,-.15],[.203,-.15],[.221,-.081],[.2,.113],[.168,.224],[0,.224]])
  for(let i=0;i<8;i++){
   const q=G(p);q.rotation.y=i*pi/4
   B(q,lit?ivory:0x86aeac,0,.041,.2,.023,.311,.022).rotation.x=-.145
  }
  for(let y of [-.131,.183])band(p,g,0,y,0,y>0?.195:.232,.024)
  C(p,petrol,0,.277,0,.132,.146,.272)
  band(p,brass,0,.223,0,.247,.017)
  C(p,g,0,.366,0,.108,.043)
  // The entire back of the base is recessed between the two rails.
  const back=G(p);back.rotation.y=pi
  B(back,ink,0,-.345,.027,.683,.209,.022)
  for(let s of [-1,1]){
   B(back,petrol,0,-.345+s*.129,.124,.779,.053,.191)
   B(back,petrol,s*.361,-.345,.105,.063,.215,.215)
  }
  for(let i=0;i<(lit?1:5);i++)ring(back,steel,-.305+i*.023,-.345,.122,.051,.009).rotation.y=pi/2
  B(back,steel,.313,-.345,.119,.018,.132,.104)
  if(lit){let q=G(back,0,-.345,.121);q.scale.setScalar(.62);battery(q)}
 }
 define('lantern','電池式ランタン|Electric lantern',p=>lamp(p,false))
 define('cell','乾電池|Battery',battery)
 define('workingLamp','灯ったランタン|Lit lantern',p=>lamp(p,true))
 define('propeller','木のプロペラ|Wooden propeller',p=>{
  const a=G(p);a.rotation.z=-.793
  for(let s of [-1,1]){
   const b=G(a);b.rotation.z=s>0?pi:0
   solid(b,hair,[[-.052,0],[-.108,.282],[-.084,.473],[-.018,.538],[.06,.527],[.118,.429],[.114,.255],[.055,0]],0,0,-.036,.07,.01)
   line(b,cardboard,[[0,.125,.044],[.022,.242,.046],[.01,.419,.045]],.012)
   B(b,ivory,.012,.414,.043,.199,.101,.025)
   B(b,scarlet,.012,.414,.056,.199,.05,.014)
  }
  D(p,navy,0,0,0,.143,.136)
  ring(p,g,0,0,.068,.114,.018)
  A(p,brass,0,0,.067,.093,.093,.089)
 })
 define('seeds','小鳥のえさ|Birdseed',p=>{
  A(p,cardboard,0,-.097,0,.349,.376,.31)
  A(p,cardboard,0,-.282,0,.342,.194,.309)
  C(p,cardboard,0,.172,0,.149,.24,.294)
  C(p,iv,0,.368,0,.24,.199,.133)
  for(let i=0;i<11;i++){
   const q=G(p);q.rotation.y=i*.571
   A(q,iv,0,.375,.174,.071,.122,.052).rotation.x=.373
  }
  for(let y of [.224,.267])band(p,petrol,0,y,0,.192,.026)
  D(p,foam,0,-.124,.312,.212,.047)
  D(p,petrol,0,-.124,.341,.19,.029)
  B(p,honey,0,-.129,.364,.02,.296,.013)
  for(let i of [-1,1])for(let k=0;k<3;k++)A(p,cream,i*.048,-.203+k*.064,.369,.029,.059,.014).rotation.z=-i*.715
  A(p,iv,0,-.009,.37,.031,.063,.014)
 })
 function carton(p){
  B(p,cardboard,0,-.212,0,.84,.056,.65,.012)
  B(p,0xad7040,0,-.184,0,.739,.01,.582)
  for(let i of [-1,1]){
   B(p,cardboard,0,.023,i*.301,.84,.433,.048,.009)
   B(p,0xc48247,i*.391,.023,0,.058,.433,.554,.008)
   B(p,iv,0,.241,i*.299,.84,.013,.051,.005)
   B(p,iv,i*.392,.241,0,.054,.013,.554,.005)
   B(p,0xb56b3d,i*.326,-.169,.327,.133,.028,.008)
   B(p,0xb56b3d,i*.377,-.13,.327,.033,.084,.008)
  }
 }
 define('emptyBox','空の小箱|Empty carton',carton)
 define('buckleTool','留め具外し|Buckle lifter',p=>{
  const b=G(p);b.rotation.z=-.503;b.scale.setScalar(.948)
  C(b,hair,0,-.268,0,.095,.447,.121)
  A(b,wal,0,-.463,0,.122,.088,.121)
  for(let [y,r] of [[-.434,.127],[-.14,.108],[-.045,.105]])C(b,brass,0,y,0,r,.051)
  line(b,brass,[[0,-.044,0],[0,.261,0],[-.034,.409,0],[-.161,.466,0],[-.23,.385,0],[-.226,.324,0]],.042)
  C(b,brass,-.226,.31,0,.041,.085,.018)
 })
 define('teddy','くまのぬいぐるみ|Teddy bear',p=>{
  let fur=0xb66534,ear=0x793a28,pad=0xffca86
  A(p,fur,0,-.172,0,.256,.292,.225)
  A(p,pad,0,-.198,.137,.198,.216,.11)
  A(p,fur,0,.219,0,.336,.264,.245)
  for(let s of [-1,1]){
   A(p,ear,.248*s,.401,0,.122,.121,.093)
   A(p,pad,.248*s,.402,.049,.086,.087,.057)
   A(p,ink,.133*s,.249,.22,.036,.044,.031)
   A(p,white,.133*s-.009,.263,.248,.012)
   A(p,peach,.201*s,.175,.191,.044,.023,.011)
   A(p,fur,s*.277,-.121,.022,.11,.194,.101).rotation.z=s*.548
   A(p,fur,s*.192,-.344,.109,.141,.15,.186)
   A(p,pad,s*.192,-.36,.269,.097,.102,.045)
  }
  A(p,pad,0,.148,.214,.134,.107,.071)
  A(p,ink,0,.176,.281,.051,.03,.023)
  line(p,wal,[[-.059,.135,.276],[0,.119,.285],[.059,.135,.276]],.007)
  band(p,petrol,0,.029,0,.168,.038)
  for(let s of [-1,1])A(p,petrol,s*.078,.01,.241,.093,.061,.052).rotation.z=s*.235
  A(p,foam,0,.009,.26,.05)
 })

 define('ribbon','赤いリボン|Red ribbon',p=>{
  const spool=G(p);spool.rotation.x=.384;spool.rotation.z=-.314
  C(spool,scarlet,0,0,0,.32,.459)
  for(let s of [-1,1]){
   C(spool,brass,0,s*.207,0,.324,.019)
   C(spool,ivory,0,s*.278,0,.366,.052)
   C(spool,hair,0,s*.306,0,.113,.015)
   C(spool,wal,0,s*.32,0,.087,.007)
  }
  B(spool,scarlet,.185,0,.306,.392,.46,.037)
  for(let s of [-1,1])B(spool,brass,.185,s*.207,.324,.391,.019,.016)
 })
 function tagModel(p){
  solid(p,ivory,[[-.302,-.431],[.302,-.431],[.302,.274],[.096,.45],[-.096,.45],[-.302,.274]],0,0,-.027,.049,.008)
  D(p,wal,0,.329,.032,.051,.01)
  ring(p,g,0,.329,.036,.048,.016)
  D(p,azure,0,.064,.034,.161,.023)
  cloud(p,-.016,.067,.051,.092)
  for(let j=0;j<2;j++)B(p,cardboard,0,-.181-j*.105,.028,.387,.022,.009)
 }
 define('tag','雲の荷札|Cloud tag',tagModel)
 define('shipment','発送用の小包|Parcel for delivery',p=>{
  const a=G(p,0,-.094,0)
  carton(a)
  B(a,0xeab377,0,.234,0,.873,.105,.683)
  for(let j of [-1,1]){
   B(a,scarlet,0,.019,j*.352,.136,.529,.024)
   B(a,scarlet,j*.444,.019,0,.024,.529,.136)
  }
  for(let y of [-.247,.298]){
   B(a,scarlet,0,y,0,.143,.024,.716)
   B(a,scarlet,0,y,0,.907,.024,.139)
  }
  for(let j of [-1,1]){
   const bow=ring(a,scarlet,j*.098,.362,0,.092,.031)
   bow.scale.set(1.143,.632,1.62);bow.rotation.z=j*.389
  }
  A(a,scarlet,0,.334,0,.069,.057,.047)
  line(a,wal,[[0,.365,.03],[.157,.327,.29],[.233,.173,.392]],.011)
  const t=G(a,.231,.081,.393);t.scale.setScalar(.326);t.rotation.z=-.147;tagModel(t)
 })
 define('skyKey','雲の鍵|Cloud key',p=>{
  const q=G(p);q.rotation.z=-.695
  C(q,brass,0,-.168,0,.053,.707)
  for(let y of [-.267,-.433])B(q,g,.09,y,0,.184,.092,.091)
  B(q,g,.161,-.35,0,.06,.083,.08)
  for(let y of [.05,.108])C(q,brass,0,y,0,.105,.039)
  for(let j of [-1,0,1]){
   const h=j?.281:.37,r=j?.142:.183
   D(q,g,.174*j,h,0,r,.088)
  }
  D(q,azure,0,.319,.052,.163,.027)
  cloud(q,0,.331,.079,.104)
 })
}
