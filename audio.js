// Six original short scores. Digits are scale degrees, lower case is
// the octave below, upper case the octave above. One cell is an eighth.
const AudioBox = (() => {
  const scores = [
    { // The miniature carousel
      bpm:88, meter:6, tonic:62, lead:'box', rhythm:'waltz',
      bass:'15364125 16452351 43662555 16454251',
      tune:`
        3.5.A. 7.65.. 3.25.. 6..... 4.3.21 3.56.. 2.4.6. 5...23
        5.83.. 6.5.3. 4..6.8 7..65. 4.2.4. 5.3.5. 2.73.2 1...35
        6.83.4 5..3.. 3.56.. A..6.. 4.6.B. A.765. 2.4.7. 5..2..
        3.5.A. 6..35. 4.32.1 2.575. 6.4.A. 6.42.. 7..2.. 1.....` },
    { // Morning buns
      bpm:102, meter:8, tonic:60, lead:'pizz', rhythm:'skip', swing:.17,
      bass:'11662451 44162651 36162555 11442551',
      tune:`
        .35.3.2. 1..3..5. 6.3...56 A..6.... .24.2.1. 4..6..4. 57..2.4. 3...1...
        6.4..16. 4..36.4. 5.3...35 6..56... .42.4.6. .31.3.6. 7.57..2. 1.....12
        3.5.7.5. 6..6..5. 3.21..3. 6..35... 4..2.46. 7..5.72. 5..2.57. 2.....12
        .35.3.2. 1..35... 6.46..3. 4..3..1. .24.6.4. 5.72.57. 2...7... 1.......` },
    { // Rain threads
      bpm:72, meter:6, tonic:65, lead:'felt', rhythm:'rain',
      bass:'61344125 61342656 43662351 46142556',
      tune:`
        6.3.21 3..5.. 7.5.32 4..... 6.4.31 3..5.. 4.21.. 2.....
        .63.26 5..3.. 2.353. 1..... 2.6.42 3..6.. 2.5.7. 6.....
        4.6.A. 7.5.32 1..3.. 6..3.. 4.6.B. 7..5.3 2.5.7. A.....
        .64.36 3..6.. 5.321. 4..... 2.41.. 2..5.. 7.5.32 6.....` },
    { // Glass currents
      bpm:74, meter:8, tonic:57, lead:'glass', rhythm:'tide',
      bass:'44553661 22554461 33554466 21664451',
      tune:`
        ...46.A. ....6... 7..5.... ..2..5.. 3.5...7. 6....... ....A.6. 5....3..
        2..4...6 ....B... 7..5.... ....2... 4.6...A. 6...4... 3..6..3. 1.......
        ..3..5.. ..7...5. ..2..5.. ..B...7. 6.4...6. A...4... 3..6.5.. 3.......
        4...2... 3..1..5. 6....3.. ....5... 6.4.1... .4..6... 7..5..2. 1.......` },
    { // Evening at the conservatory
      bpm:84, meter:6, tonic:60, lead:'felt', rhythm:'duet',
      bass:'14362551 14364251 43661455 14362551',
      tune:`
        5.31.3 4..6.. 7.53.5 6..... 4.62.4 5..7.. A.72.7 A.....
        5.3.21 4..36. 7.53.. 6.53.. 4.6.A. 6.4.2. 5.72.7 A.....
        6..4.6 5..3.5 3.1.35 6..... A..5.3 4..6.4 5.42.7 5...23
        5.31.3 4..6.. 7.53.5 6..... 4.6.B. A.75.4 3.2..7 A.....` },
    { // Candle snow
      bpm:78, meter:8, tonic:58, lead:'box', rhythm:'snow',
      bass:'14651621 43261551 66554451 14651451',
      tune:`
        3...5.3. 4..1.... 6...3.1. 2....... 5.3.12.. 3..6.... 4.2...4. 3.......
        6..4..1. 5..3..7. 6.4.2... 3....... 5.A.5... 7..5.... 4.2.5... 1.......
        3..6..A. 6..3.... 2..5..7. 5..2.... 1.4...6. 4..31... 2...5..7 A.......
        3...5.3. 4..1.... 6...3.1. 2....... 3..5..A. 6..4..1. 2...7... A.......` }
  ]
  for (const song of scores) {
    song.bass = song.bass.replace(/\s/g,'')
    song.tune = song.tune.trim().replaceAll('8','A').split(/\s+/)
  }
  const voices = {
    // attack, decay, harmonic mix
    felt:  [.018, 1.24, 1,.32,.14,.045,.048],
    pizz:  [.012, .58, 1,.43,.19,.11,.052],
    box:   [.014, 1.49, 1,.086,.045,.1,.015,.035],
    glass: [.056, 2.12, 1,.23,.02,.042],
    reed:  [.062, 1.51, 1,.062,.115,.016,.035],
    bass:  [.034, 1.43, 1,.39,.094,.032],
    ping:  [.006, .19, 1,.11,.062]
  }
  const gainSteps = [0,.07,.15,.27,.43,.63]
  let ctx, music, effects, tuneBus, echo, send, feedback, waves, next, measure
  let bgm=3, sfx=3, index=0, paused=false, timer=null
  function setup() {
    const AC=window.AudioContext || window.webkitAudioContext
    if (!AC) return
    ctx=new AC()
    const master=ctx.createGain()
    master.gain.value=.87
    master.connect(ctx.destination)
    music=ctx.createGain(); effects=ctx.createGain()
    music.connect(master); effects.connect(master)
    waves={}
    for (const [id,[a,d,...partials]] of Object.entries(voices)){
      waves[id]=ctx.createPeriodicWave(new Float32Array(partials.length+1),new Float32Array([0,...partials]))
    }
    music.gain.value=gainSteps[bgm]
    effects.gain.value=gainSteps[sfx]
  }
  function voice(bus, hz, time, kind, power, duration) {
    const [attack,decay]=voices[kind]
    const source=ctx.createOscillator(), env=ctx.createGain(), end=time+(duration||decay)
    source.setPeriodicWave(waves[kind])
    source.frequency.value=hz
    env.gain.setValueAtTime(0,time)
    env.gain.linearRampToValueAtTime(power,time+attack)
    env.gain.exponentialRampToValueAtTime(.00008,end)
    source.connect(env); env.connect(bus)
    source.onended=()=>{ source.disconnect(); env.disconnect() }
    source.start(time); source.stop(end+.02)
  }
  function hz(root,degree) {
    const n=degree-1, midi=root+12*Math.floor(n/7)+[0,2,4,5,7,9,11][(n%7+7)%7]
    return 440*2**((midi-69)/12)
  }
  function playBar(song,i,at) {
    let {bpm, meter, tonic, lead, rhythm}=song
    const step=30/bpm, top=song.tune[i], base=Number(song.bass[i])
    function play(n,k,v,power,duration){
      let t=at+step*(k+(k%2===1?(song.swing||0):0))
      voice(tuneBus,hz(tonic,n),t,v,power,duration)
    }
    // Arpeggios keep a small compass around middle C.
    const low=base-(base>=5?14:7)
    const triad=[low+7,low+9,low+11].map(n=>n>=5?n-7:n).sort((a,b)=>a-b)
    function chord(k,power,voiceName='felt'){
      triad.forEach((n,j)=>play(n,k+j*.035,voiceName,power))
    }
    const quiet=i%8===7
    play(low,0,'bass',.20,2.12)
    if(!quiet) {
      if(rhythm==='skip'){
        chord(1,.058,'pizz');play(low+4,4,'bass',.115);chord(5,.06,'pizz')
      }else if(rhythm==='snow'){
        chord(.28,.055,'reed')
        play(triad[0],3,'felt',.079);play(triad[1],4,'felt',.082)
        if(i%2===0)play(triad[2],6,'felt',.073)
      }else if(rhythm==='tide'||rhythm==='rain'){
        let seq=rhythm==='tide'?[0,2,1,2]:[0,1,2,1]
        let positions=rhythm==='tide'?[1,3,4,6]:[1,2,4,5]
        seq.forEach((j,k)=>play(triad[j],positions[k],'glass',k===1?.074:.063))
      }else if(rhythm==='duet'){
        play(low+4,1,'felt',.098)
        chord(2,.041,'felt')
        play(triad[2],4,'reed',.094)
      }else{
        chord(2,.06);chord(4,.045)
      }
    } else chord(1,.065,'reed')
    for(let k=0;k<meter;k++){
      let note='1234567ABCDEFG'.indexOf(top[k])+1
      if(!note)continue
      let accent=k===0?1.12:k%2===0?1:.93
      let strength=(lead==='glass'?.155:.197)*accent
      play(note,k,lead,strength)
      if(rhythm==='duet'&&k===0&&i>=8&&i<24)play(note-7,k+.024,'reed',.085)
      if(rhythm==='skip'&&k===0&&i%4===0)play(note+7,k,'box',.048)
    }
  }
  function schedule(){
    if(!ctx||!tuneBus)return
    let song=scores[index]
    if(next<ctx.currentTime-.1)next=ctx.currentTime+.04
    while(next<ctx.currentTime+2.25){
      playBar(song,measure,next)
      measure=(measure+1)%song.tune.length
      next+=song.meter*30/song.bpm
    }
  }
  function stop(){
    if(timer!==null)clearInterval(timer)
    timer=null
    if(!tuneBus)return
    let old=[tuneBus,echo,send,feedback]
    tuneBus.gain.setTargetAtTime(0,ctx.currentTime,.022)
    send.gain.setTargetAtTime(0,ctx.currentTime,.022)
    setTimeout(()=>old.forEach(node=>node.disconnect()),150)
    tuneBus=null
  }
  function update(){
    if(!ctx)return
    if(paused||!bgm)return stop()
    if(timer!==null)return
    tuneBus=ctx.createGain();tuneBus.connect(music)
    echo=ctx.createDelay(1);send=ctx.createGain();feedback=ctx.createGain()
    echo.delayTime.value=45/scores[index].bpm
    send.gain.value=index===3?.218:.092
    feedback.gain.value=.22
    tuneBus.connect(echo);echo.connect(send);send.connect(music);echo.connect(feedback);feedback.connect(echo)
    next=ctx.currentTime+.048;measure=0
    schedule();timer=setInterval(schedule,271)
  }
  function volume(n){return Math.max(0,Math.min(5,Math.round(Number(n)||0)))}
  return {
    unlock(){
      try{
        if(!ctx)setup()
        if(!ctx)return
        if(ctx.state!=='running'&&!paused)ctx.resume().catch(()=>{})
        update()
      }catch{}
    },
    play(n){
      if(!scores[n])return
      if(index!==n){stop();index=n}
      update()
    },
    set(a,b){
      bgm=volume(a);sfx=volume(b)
      if(!ctx)return
      music.gain.setTargetAtTime(gainSteps[bgm],ctx.currentTime,.022)
      effects.gain.setTargetAtTime(gainSteps[sfx],ctx.currentTime,.016)
      update()
    },
    note(hz,seconds=.12){
      if(!sfx||paused)return
      if(!ctx)this.unlock()
      if(ctx)voice(effects,hz,ctx.currentTime+.003,'ping',.34,Math.max(.04,seconds))
    },
    pause(yes){
      paused=!!yes
      if(!ctx)return
      if(paused)ctx.suspend().catch(()=>{})
      else ctx.resume().catch(()=>{})
    }
  }
})()
window.AudioBox=AudioBox
