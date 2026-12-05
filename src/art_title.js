/* ===================== 타이틀 배경 / 깃발 / 구름 ===================== */
(function(){
  const Pix = ART.Pix, ramp = ART.ramp, hash = ART.hash, vnoise = ART.vnoise, mix = ART.mix;
  const BAYER = [[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
  const bay = (x,y) => (BAYER[y&3][x&3] + .5) / 16;

  ART.makeTitleScene = function(W, H){
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d');
    const put = (x,y,c) => { if(x<0||y<0||x>=W||y>=H) return; g.fillStyle=c; g.fillRect(x,y,1,1); };
    const HZ = Math.round(H*.70);
    const stops = ['#120a30','#221454','#3c2068','#6e3070','#b04468','#e5664e','#ff9a4a','#ffcf6a','#ffe8a6'];
    // 하늘 (디더링 그라디언트)
    for(let y=0;y<HZ+20;y++) for(let x=0;x<W;x++){
      const t = Math.min(1, y/HZ) * (stops.length-1), i = Math.floor(t), f = t-i;
      put(x,y, f > bay(x,y) ? stops[Math.min(stops.length-1,i+1)] : stops[i]);
    }
    // 별
    for(let i=0;i<70;i++){ const x = Math.floor(hash(i,1,5)*W), y = Math.floor(hash(i,2,5)*HZ*.55);
      const a = 1 - y/(HZ*.55); if(hash(i,3,5) < a*.9+.1){ put(x,y, hash(i,4,5)>.8 ? '#ffffff' : '#c9c0ff'); if(hash(i,6,5)>.93){ put(x+1,y,'#8a80d0'); put(x-1,y,'#8a80d0'); put(x,y-1,'#8a80d0'); put(x,y+1,'#8a80d0'); } } }
    // 태양
    const SX = Math.round(W*.42), SY = HZ-20, SR = Math.round(W*.17);
    for(let y=SY-SR*2;y<=SY+SR*2;y++) for(let x=SX-SR*2;x<=SX+SR*2;x++){
      const d = Math.hypot(x-SX,y-SY);
      if(d<=SR){ const f = d/SR; put(x,y, f<.45 ? '#fff4c0' : f<.8 ? '#ffd96a' : '#ffb24a'); }
      else if(d<SR*1.9){ const f = 1-(d-SR)/(SR*.9); if(f>0 && f*.55 > bay(x,y)) put(x,y, d<SR*1.35 ? '#ffc66a' : '#ff9a58'); }
    }
    // 구름 줄무늬
    for(let k=0;k<5;k++){ const cy = Math.round(HZ*(.32+k*.1)), cx = Math.floor(hash(k,1,9)*W*.6)+6, w = 20+Math.floor(hash(k,2,9)*26);
      for(let x=0;x<w;x++){ const yy = cy + Math.round(Math.sin(x*.3+k)*1.2); put(cx+x,yy,'#ff9a78'); put(cx+x,yy-1,'#ffc08a'); put(cx+x,yy+1,'#8a3a70'); } }
    // 산 레이어
    function ridge(base, amp, seed, col, hazeCol, rim, scale){
      const ys = [];
      for(let x=0;x<W;x++){ const y = base - (vnoise(x/(scale||16),seed,seed)*amp + vnoise(x/6,seed+3,seed)*amp*.35); ys.push(Math.round(y)); }
      for(let x=0;x<W;x++) for(let y=ys[x];y<H;y++){
        const f = Math.min(1,(y-ys[x])/36);
        put(x,y, (f*.9 > bay(x,y)) ? hazeCol : col);
      }
      for(let x=0;x<W;x++){ put(x,ys[x],rim); if(x>0 && ys[x]<ys[x-1]) put(x,ys[x]+1, mix(rim,col,.5)); }
      return ys;
    }
    ridge(HZ-14, 26, 3, '#6a4a8a', '#a8607a', '#ffb070', 20);
    const mid = ridge(HZ-4, 22, 8, '#463066', '#6a3e78', '#ff9a68', 14);
    // 성 (절벽 위)
    const cx = Math.round(W*.74), by = mid[cx] + 4;
    const castle = new Pix(50,58);
    castle.mat('cliff'); castle.poly([[0,57],[4,46],[10,39],[40,39],[46,46],[49,57]]);
    castle.mat('wall'); castle.rect(13,24,24,15);
    castle.mat('towerL'); castle.rect(4,15,9,24);
    castle.mat('towerR'); castle.rect(37,11,9,28);
    castle.mat('keep'); castle.rect(19,12,12,15);
    castle.mat('roofL'); castle.poly([[3,15],[8.5,6],[14,15]]);
    castle.mat('roofR'); castle.poly([[36,11],[41.5,2],[47,11]]);
    castle.mat('roofK'); castle.poly([[18,12],[25,2],[32,12]]);
    for(let m=0;m<6;m++){ castle.mat('wall'); castle.rect(13+m*4,22,2,2); }
    castle.mat('_pole'); castle.rect(25,-0,1,2); castle.rect(41,0,1,2); castle.rect(8,4,1,2);
    castle.mat('_flag'); castle.rect(26,1,3,2); castle.rect(42,0,3,2); castle.rect(9,5,3,2);
    castle.mat('_win'); [[6,20],[6,27],[40,17],[40,25],[23,16],[27,16],[17,28],[30,28],[24,29]].forEach(([x,y]) => castle.rect(x,y,2,3));
    const cc = castle.render({cliff:'#2c2244',wall:'#3a2d60',towerL:'#40336a',towerR:'#40336a',keep:'#46386e',roofL:'#6a2c58',roofR:'#6a2c58',roofK:'#7a3260',_win:'#ffd86a',_flag:'#e8503f',_pole:'#1a1030'}, {outline:'#120a24'});
    g.drawImage(cc, cx-25, by-38);
    ridge(HZ+8, 14, 21, '#2c2048', '#42305e', '#c8607a', 11);
    // 전경 언덕
    const FY = Math.round(H*.80);
    const gr = ramp('#2c5a46');
    for(let x=0;x<W;x++){
      const top = Math.round(FY + 4 - vnoise(x/18,77,3)*10 - vnoise(x/6,78,3)*3);
      for(let y=top;y<H;y++){ const d = y-top, n = vnoise(x/5,y/4,9);
        put(x,y, d<1 ? '#ffb070' : d<2 ? '#9fd88a' : d<3 ? gr[3] : d<6 ? gr[2] : (n+(((x+y)&1)?.05:-.05))<.5 ? gr[1] : gr[0]); }
      if(hash(x,1,4)<.5){ const h = 1+Math.floor(hash(x,2,4)*3); for(let k=0;k<h;k++) put(x,top-1-k, k===h-1 ? '#9fe6a0' : gr[3]); }
      if(hash(x,3,4)<.05){ put(x,top-2,'#ffe35a'); put(x+1,top-2,'#ffe35a'); }
      if(hash(x,4,4)<.04){ put(x,top-2,'#ff9ac0'); }
    }
    return {canvas:cv, groundY:FY, W, H};
  };

  /* 깃발 천 흔들림 (4프레임 시트) */
  ART.makeBanner = function(){
    const FW = 22, FH = 18, cv = document.createElement('canvas'); cv.width = FW*4; cv.height = FH; const g = cv.getContext('2d');
    for(let f=0;f<4;f++){
      const d = new Pix(FW,FH);
      d.mat('cloth');
      for(let x=0;x<FW-2;x++){ const w = Math.round(Math.sin((x*.5) + f*Math.PI/2)*1.6); for(let y=2;y<FH-6;y++){ if(y - 2 > (FH-8) - Math.max(0,x-FW+8)) continue; d.px(x+1,y+w); } }
      // 제비꼬리
      d.mat('trim'); for(let x=0;x<FW-2;x++){ const w = Math.round(Math.sin((x*.5) + f*Math.PI/2)*1.6); d.px(x+1,2+w); d.px(x+1,FH-7+w); }
      d.mat('_emblem'); const w0 = Math.round(Math.sin(5*.5+f*Math.PI/2)*1.6); d.rect(8,6+w0,3,3); d.px(9,5+w0); d.px(9,9+w0);
      d.mat('pole'); d.rect(0,0,1,FH);
      const c = d.render({cloth:'#c8372e',trim:'#f0c64a',_emblem:'#ffe38a',pole:'#8a6a3a'}, {outline:'#2a0c10'});
      g.drawImage(c, f*FW, 0);
    }
    return {canvas:cv, FW, FH};
  };

  /* 구름 스프라이트 */
  ART.makeCloud = function(w){
    const d = new Pix(w, 12); d.mat('c'); const n = Math.floor(w/9);
    for(let i=0;i<n;i++){ d.ell(6+i*8+ (i%2), 7-(i%3), 6, 4 - (i%2)); }
    d.rect(2,8,w-4,3);
    return d.render({c:'#ffb08a'}, {outline:'rgba(0,0,0,0)'});
  };
})();
