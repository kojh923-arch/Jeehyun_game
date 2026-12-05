/* ===================== 지형 타일 / 전장 배경 (타일 24x24, 도트) ===================== */
(function(){
  const Pix = ART.Pix, ramp = ART.ramp, fbm = ART.fbm, hash = ART.hash;
  const TW = 24;

  const THEMES = {
    burn:   {seed:11, ground:'#6a7a38', ash:true, tree:'burnt', rock:'mountain', flowers:[], water:'#2e6fae', poison:'#5a3a78', tuft:'#8a9a48'},
    field:  {seed:23, ground:'#5e9441', tree:'pine', rock:'mountain', flowers:['#ffffff','#ffe35a','#ff9ab8'], water:'#2e6fae', poison:'#5a3a78', tuft:'#86bd58',
             path:[[3.5,10.6],[3.6,8],[2.8,5.6],[3.6,3],[3.4,-1]]},
    meadow: {seed:37, ground:'#7bb046', tree:'round', rock:'mountain', flowers:['#ffffff','#ffd84a','#ff9ac0','#b8a0ff'], water:'#2e6fae', poison:'#5a3a78', tuft:'#a4d466',
             path:[[-1,6.4],[2.2,6.6],[4.2,5.4],[6.4,5.8],[9,5.2]]},
    castle: {seed:51, ground:'#7d8596', floor:'flag', tree:'topiary', rock:'wall', flowers:[], water:'#2e6fae', poison:'#5a3a78', tuft:'#9aa2b2'},
    abyss:  {seed:83, ground:'#4b4360', floor:'flag', tree:'dead', rock:'wall', flowers:[], water:'#2e6fae', poison:'#8a1a34', tuft:'#6e6488'},
    swamp:  {seed:67, ground:'#56673a', mud:true, tree:'dead', rock:'ruin', flowers:[], water:'#2e6fae', poison:'#6a3e8c', tuft:'#7a8c4a'}
  };
  ART.THEMES = THEMES;

  /* ---------- 오브젝트(나무/바위/성벽) ---------- */
  const objCache = {};
  function obj(key, w, h, draw, pal){
    if(objCache[key]) return objCache[key];
    const d = new Pix(w,h); draw(d); return objCache[key] = d.render(pal);
  }
  const OBJ = {
    pine(v){
      const s = v ? 1 : 0;
      return obj('pine'+s, 20, 28, d => {
        d.mat('trunk'); d.rect(9,22,3,5);
        d.mat('leaf'); d.poly([[10,9+s],[1+s,23],[19-s,23]]);
        d.mat('leaf'); d.poly([[10,4+s],[3+s,16],[17-s,16]]);
        d.mat('leaf'); d.poly([[10,0+s],[5,9],[15,9]]);
      }, {trunk:'#6a4426', leaf: s ? '#2c7440' : '#32803f'});
    },
    burnt(v){
      return obj('burnt'+(v?1:0), 20, 28, d => {
        d.mat('trunk'); d.rect(9,22,3,5);
        d.mat('leaf'); d.poly([[10,9],[1,23],[19,23]]); d.mat('leaf'); d.poly([[10,4],[3,16],[17,16]]); d.mat('leaf'); d.poly([[10,0],[5,9],[15,9]]);
      }, {trunk:'#2c2019', leaf: v ? '#3e3a2a' : '#34342a'});
    },
    round(v){
      return obj('round'+(v?1:0), 22, 28, d => {
        d.mat('trunk'); d.rect(10,18,3,9);
        d.mat('leaf'); d.ell(11,11,9,8);
        d.mat('leaf'); d.ell(5,13,5,5); d.mat('leaf'); d.ell(17,13,5,5);
        d.mat('leaf2'); d.ell(9,7,5,4);
      }, {trunk:'#6a4426', leaf: v ? '#3f9040' : '#4a9c3a', leaf2: v ? '#58a848' : '#62b04a'});
    },
    dead(v){
      return obj('dead'+(v?1:0), 20, 28, d => {
        d.mat('bark'); d.rect(9,12,3,15); d.rect(8,24,5,3);
        d.line(10,14,3,6,1); d.line(10,12,16,3,1); d.line(10,19,16,14,1); d.line(10,17,3,12,1);
        d.line(3,6,1,7,0); d.line(3,6,3,3,0); d.line(16,3,18,4,0); d.line(16,3,15,0,0);
        d.mat('_moss'); d.px(4,7); d.px(5,8); d.px(15,4); d.px(14,5);
      }, {bark: v ? '#4e3a2e' : '#5a4636', _moss:'#6a8a3a'});
    },
    topiary(v){
      return obj('topi'+(v?1:0), 16, 26, d => {
        d.mat('pot'); d.rect(4,20,8,5);
        d.mat('hedge'); d.ell(8,15,6,5);
        d.mat('hedge'); d.ell(8,8,4,4);
        d.mat('_flower'); d.px(6,14); d.px(10,16); d.px(8,8);
      }, {pot:'#8a8090', hedge:'#2f6b4a', _flower:'#ffe35a'});
    },
    mountain(snow){
      return obj('mtn'+(snow?1:0), 30, 28, d => {
        d.mat('rock2'); d.poly([[1,27],[9,11],[15,15],[22,7],[29,27]]);
        d.mat('rock'); d.poly([[4,27],[14,4],[26,27]]);
        if(snow){ d.mat('snow'); d.poly([[14,4],[10,12],[13,11],[15,14],[18,10],[20,13],[18,7]]); }
        d.mat('rock3'); d.ell(5,25,4,3); d.ell(25,26,4,2);
      }, {rock:'#8a8a94', rock2:'#74747e', rock3:'#9a98a0', snow:'#f2f6fb'});
    },
    ruin(){
      return obj('ruin', 26, 28, d => {
        d.mat('stone'); d.rect(4,11,6,16); d.mat('stone'); d.rect(14,7,6,20); d.mat('stone'); d.rect(9,18,4,9);
        d.mat('stone2'); d.poly([[4,11],[6,8],[8,10],[10,9],[10,11]]); d.poly([[14,7],[16,3],[18,6],[20,4],[20,7]]);
        d.mat('stone3'); d.ell(5,26,4,2); d.ell(21,26,4,2); d.ell(13,27,3,1);
        d.mat('_moss'); d.rect(5,15,2,2); d.rect(15,12,2,3); d.px(10,24);
      }, {stone:'#8a8e98', stone2:'#9ea2ac', stone3:'#767a84', _moss:'#5f8a3a'});
    }
  };

  function wallTile(topOpen){
    const key = 'wall'+(topOpen?1:0);
    if(objCache[key]) return objCache[key];
    const d = new Pix(24,24);
    d.mat('_mortar'); d.rect(0,topOpen?6:0,24,topOpen?18:24);
    let row = 0;
    for(let y = topOpen?7:0; y < 22; y += 4, row++){
      const off = (row%2) ? 4 : 0;
      for(let x = -off; x < 24; x += 8){ d.mat('brick'); d.rect(Math.max(0,x), y, Math.min(7, x+7 > 23 ? 24-Math.max(0,x) : 7) - (x<0 ? -x : 0) + (x<0?0:0), 3); }
    }
    d.mat('base'); d.rect(0,22,24,2);
    if(topOpen){
      d.mat('cap'); d.rect(0,4,24,3);
      for(let m=0;m<3;m++){ d.mat('merlon'); d.rect(1+m*8,0,6,5); }
    }
    return objCache[key] = d.render({_mortar:'#3a3744', brick:'#9a9aa6', base:'#6a6874', cap:'#b0b0bc', merlon:'#a4a4b0'});
  }

  /* ---------- 보드 생성 ---------- */
  ART.makeBoard = function(map, themeKey){
    const th = THEMES[themeKey] || THEMES.field;
    const rows = map.length, cols = map[0].length, W = cols*TW, H = rows*TW;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const g = cv.getContext('2d');
    const at = (tx,ty) => (tx<0||ty<0||tx>=cols||ty>=rows) ? null : map[ty][tx];
    const gr = ramp(th.ground), seed = th.seed;
    const isLand = c => c && c!=='~' && c!=='p';
    const put = (x,y,c) => { if(x<0||y<0||x>=W||y>=H) return; g.fillStyle = c; g.fillRect(x,y,1,1); };

    /* 1. 지면 */
    function groundColor(X,Y){
      if(th.floor === 'flag'){
        const rowIdx = Math.floor(Y/12), off = (rowIdx%2) ? 6 : 0;
        const lx = (X+off)%12, ly = Y%12;
        const slab = hash(Math.floor((X+off)/12), rowIdx, seed);
        const rs = ramp(ART.mix(th.ground, slab>.5 ? '#9098aa' : '#6c7486', .5 + (slab%.3)));
        if(ly===0 || lx===0) return ramp(th.ground)[0];
        if(ly===1 || lx===1) return rs[3];
        if(ly===11 || lx===11) return rs[1];
        const n = fbm(X,Y,seed) + (((X+Y)&1)?.03:-.03);
        return n<.38 ? rs[1] : n>.7 ? rs[3] : rs[2];
      }
      const n = fbm(X*.5,Y*.5,seed);
      let idx = n<.30 ? 1 : n<.64 ? 2 : 3;
      if(th.ash){
        const a = fbm(X*.8,Y*.8,seed+99) + (((X+Y)&1)?.03:-.03);
        if(a>.74){ const ar = ramp(a>.78 ? '#2e2724' : '#403733'); return ar[ n<.45 ? 1 : 2 ]; }
      }
      if(th.mud){
        const a = fbm(X*.7,Y*.7,seed+55);
        if(a>.76){ const mr = ramp('#3e3a2a'); return mr[ n<.5 ? 1 : 2 ]; }
      }
      return gr[idx];
    }
    for(let Y=0;Y<H;Y++) for(let X=0;X<W;X++){
      const c = at(Math.floor(X/TW), Math.floor(Y/TW));
      if(c==='~' || c==='p') continue;
      put(X,Y,groundColor(X,Y));
    }

    /* 2. 흙길 (장식) */
    if(th.path){
      const dr = ramp('#a98254'), P = th.path.map(p => [p[0]*TW, p[1]*TW]);
      for(let Y=0;Y<H;Y++) for(let X=0;X<W;X++){
        const c = at(Math.floor(X/TW), Math.floor(Y/TW)); if(!isLand(c) || c==='#' || c==='f') continue;
        let md = 1e9;
        for(let i=0;i+1<P.length;i++){
          const [x0,y0] = P[i], [x1,y1] = P[i+1], dx=x1-x0, dy=y1-y0, L = dx*dx+dy*dy;
          let t = L ? ((X-x0)*dx + (Y-y0)*dy)/L : 0; t = Math.max(0,Math.min(1,t));
          md = Math.min(md, Math.hypot(X-(x0+dx*t), Y-(y0+dy*t)));
        }
        const wob = (fbm(X*.9,Y*.9,seed+5)-.5)*5, w = 6.2 + wob;
        if(md < w-1.2){ const n = fbm(X,Y,seed+9) + (((X+Y)&1)?.04:-.04); put(X,Y, n<.4 ? dr[1] : n>.72 ? dr[3] : dr[2]); }
        else if(md < w+0.6){ put(X,Y, (((X+Y)&1)||md<w) ? dr[1] : groundColor(X,Y)); }
      }
    }

    /* 2.5 노이즈 정리: 외톨이 픽셀을 이웃 다수색으로 */
    (function(){
      const id = g.getImageData(0,0,W,H), d = id.data, o = new Uint8ClampedArray(d);
      const key = i => (d[i]<<16)|(d[i+1]<<8)|d[i+2];
      for(let pass=0;pass<3;pass++){
        for(let y=1;y<H-1;y++) for(let x=1;x<W-1;x++){
          const i=(y*W+x)*4; if(!d[i+3]) continue; const k=key(i);
          const nb=[i-4,i+4,i-W*4,i+W*4]; let same=0; const cnt={};
          nb.forEach(j=>{ if(!d[j+3]) return; const kk=key(j); if(kk===k) same++; cnt[kk]=(cnt[kk]||0)+1; });
          if(same<2){ let best=-1,bk=k; for(const kk in cnt){ if(cnt[kk]>best){best=cnt[kk];bk=+kk;} } if(best>=2 && bk!==k){ o[i]=bk>>16; o[i+1]=(bk>>8)&255; o[i+2]=bk&255; } }
        }
        d.set(o);
      }
      g.putImageData(id,0,0);
    })();

    /* 3. 잔디 장식 */
    for(let Y=2;Y<H-1;Y++) for(let X=2;X<W-2;X++){
      const c = at(Math.floor(X/TW), Math.floor(Y/TW)); if(!isLand(c) || c==='#') continue;
      const h1 = hash(X,Y,seed+1), h2 = hash(X,Y,seed+2);
      if(th.floor==='flag'){
        if(h1<.006){ put(X,Y,'#4f7a45'); put(X,Y-1,'#5f9a50'); }  // 이끼
        continue;
      }
      if(h1 < .010){ const tc = ramp(th.tuft); put(X,Y,tc[2]); put(X-1,Y-1,tc[3]); put(X+1,Y-1,tc[3]); put(X,Y-1,tc[1]); }
      else if(h1 < .0125 && th.flowers.length){
        const fc = th.flowers[Math.floor(h2*th.flowers.length)]; put(X,Y,fc); put(X+1,Y,fc); put(X,Y-1,fc); put(X-1,Y,fc); put(X,Y+1,fc); put(X,Y,'#ffcf3a');
      }
      else if(h1 < .0140){ put(X,Y,'#9b9aa2'); put(X+1,Y,'#7e7d86'); put(X,Y-1,'#b4b3ba'); }
      if(th.ash && h2 < .005){ put(X,Y,'#ff8a2a'); }
    }

    /* 4. 물 / 독 늪 */
    function liquid(kind){
      const ch = kind==='w' ? '~' : 'p', base = kind==='w' ? th.water : th.poison, lr = ramp(base);
      const foam = kind==='w' ? ['#eaf7ff','#a8d8f0'] : ['#c8ff7a','#74d84a'];
      for(let ty=0;ty<rows;ty++) for(let tx=0;tx<cols;tx++){
        if(map[ty][tx] !== ch) continue;
        for(let j=0;j<TW;j++) for(let i=0;i<TW;i++){
          const X=tx*TW+i, Y=ty*TW+j;
          const n = kind==='w' ? fbm(X*.5,Y*1.7,seed+3) : fbm(X*.8,Y*.8,seed+4);
          const m = n + (((X+Y)&1)?.03:-.03);
          let idx = m<.38 ? 1 : m<.64 ? 2 : 3;
          if(kind==='p' && fbm(X*1.1,Y*1.1,seed+8) > .74) idx = 4;
          if(kind==='w' && hash(X,Y,seed+6) < .012) idx = 4;
          let col = lr[idx];
          if(kind==='p' && idx===4) col = '#7dff6a';
          // 물가
          let d = 99;
          const nL = at(tx-1,ty)!==ch, nR = at(tx+1,ty)!==ch, nU = at(tx,ty-1)!==ch, nD = at(tx,ty+1)!==ch;
          const oob = (a) => a === undefined;
          const eL = (tx-1<0) ? false : nL, eR = (tx+1>=cols) ? false : nR, eU = (ty-1<0) ? false : nU, eD = (ty+1>=rows) ? false : nD;
          if(eL) d = Math.min(d,i); if(eR) d = Math.min(d,TW-1-i); if(eU) d = Math.min(d,j); if(eD) d = Math.min(d,TW-1-j);
          const dxs = [], c1 = [at(tx-1,ty-1)!==ch && tx-1>=0 && ty-1>=0 && !eL && !eU ? Math.max(i,j) : 99,
                         at(tx+1,ty-1)!==ch && tx+1<cols && ty-1>=0 && !eR && !eU ? Math.max(TW-1-i,j) : 99,
                         at(tx-1,ty+1)!==ch && tx-1>=0 && ty+1<rows && !eL && !eD ? Math.max(i,TW-1-j) : 99,
                         at(tx+1,ty+1)!==ch && tx+1<cols && ty+1<rows && !eR && !eD ? Math.max(TW-1-i,TW-1-j) : 99];
          d = Math.min(d, ...c1);
          if(d===0) col = foam[0]; else if(d===1) col = foam[1]; else if(d===2) col = lr[3];
          put(X,Y,col);
        }
      }
      // 육지 쪽 젖은 둑
      for(let ty=0;ty<rows;ty++) for(let tx=0;tx<cols;tx++){
        const c = map[ty][tx]; if(c===ch || c==='~' || c==='p') continue;
        const wl = at(tx-1,ty)===ch, wr = at(tx+1,ty)===ch, wu = at(tx,ty-1)===ch, wd = at(tx,ty+1)===ch;
        if(!(wl||wr||wu||wd)) continue;
        for(let j=0;j<TW;j++) for(let i=0;i<TW;i++){
          let d = 99; if(wl) d=Math.min(d,i); if(wr) d=Math.min(d,TW-1-i); if(wu) d=Math.min(d,j); if(wd) d=Math.min(d,TW-1-j);
          if(d<=1) put(tx*TW+i, ty*TW+j, d===0 ? gr[0] : gr[1]);
        }
      }
    }
    liquid('w'); liquid('p');

    /* 5. 격자선 (은은하게) */
    g.fillStyle = 'rgba(0,0,0,.10)';
    for(let ty=0;ty<rows;ty++) for(let tx=0;tx<cols;tx++){
      if(!isLand(map[ty][tx])) continue;
      g.fillRect(tx*TW+TW-1, ty*TW, 1, TW); g.fillRect(tx*TW, ty*TW+TW-1, TW, 1);
    }

    /* 6. 오브젝트 (나무 / 바위 / 성벽) */
    const list = [];
    for(let ty=0;ty<rows;ty++) for(let tx=0;tx<cols;tx++){
      const c = map[ty][tx], bx = tx*TW, by = ty*TW;
      if(c==='f'){
        const h = hash(tx,ty,seed+31);
        if(th.tree==='topiary'){ list.push({y:by+21, draw:()=>{ shadow(bx+12,by+21,6); g.drawImage(OBJ.topiary(h>.5), bx+4, by-2); }}); }
        else{
          const tA = OBJ[th.tree](h>.5), tB = OBJ[th.tree](h<=.5);
          list.push({y:by+22, draw:()=>{ shadow(bx+7,by+22,7); g.drawImage(tA, bx-3, by-5); }});
          list.push({y:by+25, draw:()=>{ shadow(bx+16,by+25,7); g.drawImage(tB, bx+6, by-2); }});
        }
      } else if(c==='#'){
        if(th.rock==='wall'){ const open = at(tx,ty-1)!=='#'; list.push({y:by+20, draw:()=>{ g.drawImage(wallTile(open), bx, by); }}); }
        else if(th.rock==='ruin'){ list.push({y:by+25, draw:()=>{ shadow(bx+12,by+25,10); g.drawImage(OBJ.ruin(), bx-1, by-3); }}); }
        else list.push({y:by+26, draw:()=>{ shadow(bx+12,by+26,11); g.drawImage(OBJ.mountain(themeKey==='castle'), bx-3, by-4); }});
      }
    }
    function shadow(cx,cy,r){ g.fillStyle='rgba(10,20,10,.28)'; for(let x=-r;x<=r;x++){ const hh = Math.round(Math.sqrt(Math.max(0,1-(x*x)/(r*r)))*2.4); for(let y=-hh;y<=hh;y++) g.fillRect(cx+x, cy+y, 1, 1); } }
    list.sort((a,b) => a.y-b.y).forEach(o => o.draw());

    /* 애니메이션 오버레이 정보 */
    const water = [], poison = [], flames = [], embers = [];
    for(let ty=0;ty<rows;ty++) for(let tx=0;tx<cols;tx++){
      const c = map[ty][tx];
      if(c==='~') water.push([tx,ty]); else if(c==='p') poison.push([tx,ty]); else if(c==='f' && th.ash) flames.push([tx,ty]);
    }
    if(th.ash){ for(let i=0;i<46;i++){ embers.push([Math.floor(hash(i,3,seed)*W), Math.floor(hash(i,9,seed)*H), hash(i,5,seed)]); } }
    const fl = [0,1,2,3].map(f => { const d = new Pix(9,13); d.mat('_f1'); d.ell(4,8,3.4,4.4+ (f%2)); d.mat('_f2'); d.ell(4,8.6,2.4,3.4+(f%2)); d.mat('_f3'); d.ell(4,9.4,1.4,2.2);
      if(f===1||f===3){ d.mat('_f1'); d.px(4,2); d.px(4,3); } if(f===2){ d.mat('_f1'); d.px(5,2); d.px(5,3); d.px(3,3); }
      return d.render({_f1:'#ff4a1a',_f2:'#ff9a22',_f3:'#ffe27a'}, {outline:'rgba(0,0,0,0)'}); });

    function animate(ctx, frame){
      ctx.clearRect(0,0,W,H);
      water.forEach(([tx,ty]) => { for(let i=0;i<3;i++){
        const bx = hash(tx,ty,i+100)*18, by = 3+hash(tx,ty,i+200)*17, ph = (frame+i*2)%6;
        if(ph>3) continue; const X = tx*TW + Math.floor((bx + frame*1.5) % 20) + 1, Y = ty*TW + Math.floor(by);
        ctx.fillStyle = ph<2 ? 'rgba(255,255,255,.85)' : 'rgba(200,235,255,.6)'; ctx.fillRect(X,Y,3,1); if(ph===1) ctx.fillRect(X+1,Y+1,1,1);
      }});
      poison.forEach(([tx,ty]) => { for(let i=0;i<3;i++){
        const ph = (frame+i*3)%9; if(ph>6) continue; const bx = 4+hash(tx,ty,i+300)*16, by = 8+hash(tx,ty,i+400)*12;
        const X = tx*TW + Math.floor(bx), Y = ty*TW + Math.floor(by - ph*.9);
        ctx.fillStyle = ph>=6 ? 'rgba(220,255,170,.9)' : 'rgba(190,255,130,.8)';
        if(ph<5){ ctx.fillRect(X,Y,2,2); ctx.fillStyle='rgba(255,255,230,.9)'; ctx.fillRect(X,Y,1,1); } else { ctx.fillRect(X-1,Y,1,1); ctx.fillRect(X+2,Y,1,1); ctx.fillRect(X,Y-1,1,1); ctx.fillRect(X+1,Y+2,1,1); }
      }});
      flames.forEach(([tx,ty]) => { const f = fl[(frame + tx*3 + ty) % 4]; ctx.drawImage(f, tx*TW+8, ty*TW+1); ctx.drawImage(fl[(frame+2+tx)%4], tx*TW+16, ty*TW+5); });
      embers.forEach(([x,y,r]) => { const ph = (frame + Math.floor(r*8)) % 6; if(ph>3) return; ctx.fillStyle = ph<2 ? 'rgba(255,150,40,.95)' : 'rgba(255,90,20,.7)'; ctx.fillRect(x, y - ph, 1, 1); });
    }
    return {canvas:cv, W, H, animate, theme:th};
  };
})();
