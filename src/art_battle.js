/* ===================== 전장 효과 ===================== */
(function(){
  const TILE = 40;
  const WEATHER = {
    burn:   { color: '#f69a4b', count: 30, wind: 1.8, fall: -1.25 },
    field:  { color: '#c8d79b', count: 15, wind: 0.8, fall: 0.55 },
    meadow: { color: '#ffe09b', count: 24, wind: 2.7, fall: 0.22 },
    castle: { color: '#bfcfeb', count: 17, wind: 1.05, fall: 0.62 },
    swamp:  { color: '#d8bded', count: 19, wind: 0.85, fall: -0.36 },
    abyss:  { color: '#d4a7f5', count: 23, wind: 1.26, fall: -0.65 }
  };

  ART.battleEffects = function(map, theme){
    const canvas = document.createElement('canvas');
    const width = canvas.width = map[0].length * TILE;
    const height = canvas.height = map.length * TILE;
    canvas.id = 'fxcv';
    const ctx = canvas.getContext('2d');
    const mood = WEATHER[theme];
    const quiet = window.matchMedia('(prefers-reduced-motion: reduce)');
    const wrap = (n, size) => ((n % size) + size) % size;
    const rand = (i, seed) => ART.hash(i, seed, 37);
    const motes = Array.from({length:mood.count}, (_,i) => ({
      x:rand(i,2)*width, y:rand(i,3)*height,
      speed:.48 + rand(i,4)*.78, phase:rand(i,5)*Math.PI*2,
      size:rand(i,6) > .78 ? 2 : 1
    }));
    const liquids = map.flatMap((row,y) => row.flatMap((kind,x) =>
      kind === '~' || kind === 'p' ? [{kind,x,y}] : []
    ));

    function draw(frame){
      ctx.clearRect(0,0,width,height);
      if(quiet.matches) return;
      for(const mote of motes){
        const x = wrap(mote.x + frame*mood.wind*mote.speed,width);
        const y = wrap(mote.y + frame*mood.fall*mote.speed + Math.sin(frame*.10+mote.phase)*3,height);
        ctx.globalAlpha = .16 + (.5+.5*Math.sin(frame*.29+mote.phase))*.41;
        ctx.fillStyle = mood.color;
        ctx.beginPath();
        ctx.arc(x,y,mote.size*.75,0,Math.PI*2);
        ctx.fill();
      }
      for(const {kind,x,y} of liquids){
        const phase = (frame+x*5+y*7) % 26;
        const px = x*TILE + 9 + (x*9+y*7)%21;
        const py = y*TILE + 8 + (x*7+y*13)%24;
        ctx.globalAlpha = .44*Math.sin(phase/26*Math.PI);
        ctx.fillStyle = kind === '~' ? '#b9e7df' : '#ead2ff';
        if(kind === '~'){
          ctx.beginPath();
          ctx.ellipse(px,py,3+phase*.27,1+phase*.05,0,0,Math.PI*2);
          ctx.strokeStyle = ctx.fillStyle;
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(px,py-phase*.25,phase > 13 ? .7 : 1.1,0,Math.PI*2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    }
    return {canvas, draw};
  };
})();
