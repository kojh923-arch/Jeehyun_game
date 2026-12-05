/* ===================== 8비트 사운드 (WebAudio 합성) ===================== */
const SND = (function(){
  let ctx = null, master, bgmG, sfxG, nbuf, want = null, cur = null, timer = null, step = 0, nextT = 0, muted = false;
  try{ muted = localStorage.getItem('jhj_mute') === '1'; }catch(e){}
  const NM = {C:0,'C#':1,D:2,'D#':3,E:4,F:5,'F#':6,G:7,'G#':8,A:9,'A#':10,B:11};
  const midi = n => { if(!n) return 0; if(typeof n === 'number') return n; const m = /^([A-G]#?)(\d)$/.exec(n); return m ? NM[m[1]] + 12*(+m[2]+1) : 0; };
  const fq = m => 440*Math.pow(2,(m-69)/12);
  function ensure(){
    if(!ctx){
      try{
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        master = ctx.createGain(); master.gain.value = muted ? 0 : .8; master.connect(ctx.destination);
        bgmG = ctx.createGain(); bgmG.gain.value = .17; bgmG.connect(master);
        sfxG = ctx.createGain(); sfxG.gain.value = .5; sfxG.connect(master);
        const len = ctx.sampleRate; nbuf = ctx.createBuffer(1, len, ctx.sampleRate); const d = nbuf.getChannelData(0); for(let i=0;i<len;i++) d[i] = Math.random()*2-1;
      }catch(e){ ctx = null; }
    }
    if(ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(type, f0, t, dur, vol, dest, f1){
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t);
    if(f1) o.frequency.exponentialRampToValueAtTime(Math.max(20,f1), t+dur);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t+.008); g.gain.exponentialRampToValueAtTime(.0001, t+dur);
    o.connect(g); g.connect(dest || sfxG); o.start(t); o.stop(t+dur+.03);
  }
  function noise(t, dur, vol, freq, q, dest){
    const s = ctx.createBufferSource(); s.buffer = nbuf; const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q || 1;
    const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t+dur);
    s.connect(f); f.connect(g); g.connect(dest || sfxG); s.start(t); s.stop(t+dur+.03);
  }
  const arp = (type, fs, t, gap, dur, vol) => fs.forEach((f,i) => tone(type, f, t+i*gap, dur, vol));
  const SFX = {
    tap: t => tone('square', 990, t, .05, .22),
    sel: t => { tone('square', 660, t, .05, .22); tone('square', 990, t+.05, .07, .22); },
    back: t => tone('square', 440, t, .08, .2, 0, 300),
    move: t => { tone('triangle', 200, t, .06, .35); tone('triangle', 250, t+.09, .06, .35); },
    hit: t => { noise(t, .14, .7, 1800, .8); tone('square', 230, t, .13, .35, 0, 60); },
    crit: t => { noise(t, .22, .9, 2200, .7); tone('square', 320, t, .22, .4, 0, 50); arp('square', [880,1175,1568,2093], t+.05, .05, .09, .2); },
    miss: t => { tone('sine', 900, t, .15, .22, 0, 300); noise(t, .12, .2, 4000, 2); },
    shoot: t => tone('sawtooth', 1300, t, .13, .14, 0, 400),
    heal: t => arp('triangle', [523,659,784,1047,1319], t, .07, .16, .4),
    skill: t => { tone('sawtooth', 300, t, .3, .25, 0, 1600); noise(t+.12, .25, .6, 1200, .6); tone('square', 200, t+.12, .2, .3, 0, 50); },
    fire: t => { noise(t, .55, .8, 700, .5); tone('sawtooth', 420, t, .45, .2, 0, 90); },
    magic: t => { arp('sine', [660,880,1320,1760], t, .05, .14, .35); noise(t+.1, .2, .4, 3000, 1.5); },
    lucky: t => { arp('square', [1047,1319,1568,2093,2637], t, .05, .1, .2); noise(t+.2, .12, .3, 5000, 2); },
    die: t => { tone('square', 520, t, .5, .3, 0, 40); noise(t, .35, .5, 500, .5); },
    banP: t => arp('square', [392,523,659], t, .09, .13, .24),
    banE: t => arp('sawtooth', [220,185,147], t, .12, .18, .24),
    blip: t => tone('square', 600+Math.random()*90, t, .035, .1),
    poison: t => { tone('sine', 220, t, .3, .35, 0, 90); noise(t, .2, .2, 600, 1); },
    ok: t => tone('square', 784, t, .09, .2)
  };
  const JING = {
    victory: {bpm:170, lead:[['C5',0,1],['E5',1,1],['G5',2,1],['C6',3,3],['G5',7,1],['C6',8,7]], bass:[['C3',0,3],['G3',3,3],['E3',6,2],['C3',8,7]], type:'square'},
    defeat:  {bpm:84,  lead:[['A4',0,2],['F4',2,2],['D4',4,2],['A3',6,8]], bass:[['D3',0,4],['A2',4,10]], type:'sawtooth'},
    join:    {bpm:180, lead:[['E5',0,1],['G5',1,1],['B5',2,1],['E6',3,4]], bass:[['E3',0,6]], type:'square'}
  };
  const bars = str => str.split(/\s+/).map(x => x === '.' ? 0 : x);
  const SONGS = {
    title: {bpm:80, lt:'square', lv:.5,
      lead: bars('A4 . . . E5 . . . D5 . C5 . B4 . A4 . C5 . . . A5 . . . G5 . E5 . D5 . E5 .'),
      bass: bars('A2 . E3 . A2 . E3 . F2 . C3 . F2 . C3 . C3 . G3 . C3 . G3 . G2 . D3 . G2 . D3 .'), drums:''},
    battle: {bpm:150, lt:'square', lv:.45,
      lead: bars('A4 . C5 . E5 . C5 A4 G4 . B4 . D5 . B4 G4 F4 . A4 . C5 . A4 F4 E4 G#4 B4 E5 D5 B4 G#4 B4 A4 C5 E5 A5 E5 C5 E5 C5 G4 B4 D5 G5 D5 B4 D5 B4 F4 A4 C5 F5 C5 A4 C5 A4 E5 . D5 . C5 . B4 G#4'),
      bass: (function(){ const r = ['A2','G2','F2','E2','A2','G2','F2','E2'], o = [0,0,12,0,0,0,12,0]; const out = []; r.forEach(n => o.forEach(k => out.push(midi(n)+k))); return out; })(),
      drums:'k.h.s.h.'},
    boss: {bpm:168, lt:'sawtooth', lv:.32,
      lead: bars('D5 D5 F5 D5 A5 . G5 F5 E5 E5 G5 E5 B5 . A5 G5 F5 F5 A5 F5 C6 . A5 F5 E5 . D5 . C#5 . A4 A4'),
      bass: (function(){ const r = ['D2','E2','F2','A2'], o = [0,0,12,0,0,12,0,12]; const out = []; r.forEach(n => o.forEach(k => out.push(midi(n)+k))); return out; })(),
      drums:'khkhshkh'},
    camp: {bpm:72, lt:'triangle', lv:.9,
      lead: bars('E5 . G5 . E5 . D5 . C5 . E5 . D5 . . . F5 . A5 . G5 . E5 . D5 . E5 . C5 . . .'),
      bass: bars('C3 . G3 . E3 . G3 . A2 . E3 . C3 . E3 . F2 . C3 . A2 . C3 . G2 . D3 . B2 . D3 .'), drums:''}
  };
  function playStep(S_, i, t){
    const ln = S_.lead[i % S_.lead.length], bn = S_.bass[i % S_.bass.length], sd = 60/S_.bpm/2;
    if(ln) tone(S_.lt, fq(midi(ln)), t, sd*.9, S_.lv, bgmG);
    if(bn) tone('triangle', fq(midi(bn)), t, sd*.95, .9, bgmG);
    const d = S_.drums && S_.drums[i % S_.drums.length];
    if(d === 'k'){ tone('sine', 150, t, .1, .9, bgmG, 45); }
    else if(d === 'h'){ noise(t, .04, .22, 7000, 2, bgmG); }
    else if(d === 's'){ noise(t, .11, .45, 1800, .7, bgmG); }
  }
  function sched(){
    if(!ctx || !cur) return; const S_ = SONGS[cur], sd = 60/S_.bpm/2;
    while(nextT < ctx.currentTime + .25){ playStep(S_, step, nextT); nextT += sd; step++; }
  }
  function startSong(){
    clearInterval(timer); timer = null;
    if(!ctx || muted || !want || !SONGS[want]){ cur = null; return; }
    cur = want; step = 0; nextT = ctx.currentTime + .06; timer = setInterval(sched, 50); sched();
  }
  function play(j){
    if(!ensure() || muted) return;
    const J = JING[j]; if(!J) return; const sd = 60/J.bpm/2, t0 = ctx.currentTime + .05;
    J.lead.forEach(([n,s,l]) => tone(J.type, fq(midi(n)), t0+s*sd, l*sd*.95, .3));
    J.bass.forEach(([n,s,l]) => tone('triangle', fq(midi(n)), t0+s*sd, l*sd*.95, .5));
  }
  const api = {
    sfx(n){ if(muted || !ensure() || !SFX[n]) return; SFX[n](ctx.currentTime + .005); },
    bgm(n){ want = n; clearInterval(timer); timer = null; cur = null; if(ensure() && !muted) startSong(); },
    jingle(n){ clearInterval(timer); timer = null; cur = null; play(n); },
    unlock(){ if(ensure() && !muted && want && !cur) startSong(); },
    isMuted(){ return muted; },
    toggle(){
      muted = !muted; try{ localStorage.setItem('jhj_mute', muted ? '1' : '0'); }catch(e){}
      if(ensure()){ master.gain.value = muted ? 0 : .8; if(muted){ clearInterval(timer); timer = null; cur = null; } else startSong(); }
      return muted;
    },
    suspend(){ if(ctx && ctx.state === 'running') ctx.suspend(); },
    resume(){ if(ctx && ctx.state === 'suspended' && !muted) ctx.resume(); }
  };
  document.addEventListener('pointerdown', () => api.unlock(), {passive:true});
  document.addEventListener('visibilitychange', () => document.hidden ? api.suspend() : api.resume());
  return api;
})();
