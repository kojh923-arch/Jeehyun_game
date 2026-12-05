/* ===================== 야영 장면 (밤하늘 + 모닥불) ===================== */
(function(){
  const Pix = ART.Pix, hash = ART.hash, fbm = ART.fbm;
  ART.makeCampScene = function(W, H){
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d');
    const FY = Math.round(H*.70);
    const sky = ['#070b22','#0d1236','#171a4a','#26225a','#3b2a6a','#5a3a78'];
    const bay = [[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
    for(let y=0;y<FY;y++) for(let x=0;x<W;x++){
      const t = y/FY*(sky.length-1), i = Math.floor(t), f = t-i, th = (bay[y&3][x&3]+.5)/16;
      g.fillStyle = sky[Math.min(sky.length-1, i+(f>th?1:0))]; g.fillRect(x,y,1,1);
    }
    for(let i=0;i<70;i++){
      const x = Math.floor(hash(i,1,7)*W), y = Math.floor(hash(i,2,7)*FY*.75), b = hash(i,3,7);
      g.fillStyle = b>.8 ? '#fff6c8' : '#aab8ff'; g.fillRect(x,y,1,1);
      if(b>.94){ g.fillStyle = '#ccd6ff'; g.fillRect(x-1,y,3,1); g.fillRect(x,y-1,1,3); }
    }
    // 달
    for(let y=-9;y<=9;y++) for(let x=-9;x<=9;x++){ const d = x*x+y*y; if(d<=64){ const cres = (x+4)*(x+4)+(y-1)*(y-1) <= 56; g.fillStyle = d>50 ? '#e8dca8' : '#fff4c8'; if(!cres || d<=20) g.fillRect(96+x,32+y,1,1); } }
    g.fillStyle = '#d8cc98'; g.fillRect(100,30,2,2); g.fillRect(98,36,2,1);
    // 먼 산
    for(let x=0;x<W;x++){ const h1 = Math.floor(FY-24-fbm(x*.9,3,5)*26); g.fillStyle = '#1e1a48'; g.fillRect(x,h1,1,FY-h1);
      const h2 = Math.floor(FY-12-fbm(x*1.3,8,9)*18); g.fillStyle = '#14102e'; g.fillRect(x,h2,1,FY-h2); }
    // 소나무 실루엣
    const pine = (cx, base, h) => { for(let k=0;k<4;k++){ const w = Math.round(h*.16*(k+1)), y0 = base - h + Math.round(k*h*.24); g.fillStyle = '#080818'; for(let y=0;y<Math.round(h*.3);y++){ const ww = Math.round(w*(y/(h*.3))); g.fillRect(cx-ww,y0+y,ww*2+1,1); } }
      g.fillStyle = '#080818'; g.fillRect(cx,base-3,2,5); };
    [[8,FY+2,40],[22,FY+4,30],[W-10,FY+2,44],[W-26,FY+4,32],[W-40,FY+3,26]].forEach(p => pine(...p));
    // 땅
    const gr = ['#12281d','#1c3a2a','#26503a'];
    for(let y=FY;y<H;y++) for(let x=0;x<W;x++){
      const n = fbm(x*.6,y*.6,11) + (y-FY)/H*-.1, th = (bay[y&3][x&3]+.5)/16;
      g.fillStyle = y===FY ? '#3a6c4c' : y===FY+1 ? '#2f5e44' : gr[n<.36 ? 0 : n<.58 ? (th<.5?1:0) : (th<.55?1:2)]; g.fillRect(x,y,1,1);
    }
    for(let i=0;i<40;i++){ const x = Math.floor(hash(i,5,3)*W), y = FY+4+Math.floor(hash(i,6,3)*(H-FY-6)); g.fillStyle = '#3a6c4c'; g.fillRect(x,y,1,1); g.fillRect(x+1,y-1,1,1); }
    // 천막
    const t = new Pix(34,24);
    t.mat('tent'); t.poly([[17,1],[1,21],[33,21]]); t.mat('tent2'); t.poly([[17,1],[17,21],[33,21]]);
    t.mat('door'); t.poly([[17,10],[11,21],[23,21]]); t.mat('pole'); t.rect(16,0,2,2);
    const tc = t.render({tent:'#cdb88a',tent2:'#a8946a',door:'#241a12',pole:'#6a4a2a'}, {outline:'#14100c'});
    g.drawImage(tc, 4, FY-14);
    return {canvas:cv, groundY:FY, W, H};
  };
  ART.makeFire = function(){
    const FW = 14, FH = 18, cv = document.createElement('canvas'); cv.width = FW*4; cv.height = FH; const g = cv.getContext('2d');
    for(let f=0;f<4;f++){
      const d = new Pix(FW,FH);
      d.mat('log'); d.rect(1,15,12,2); d.mat('log2'); d.line(1,16,12,13);
      d.mat('_f1'); d.ell(7,10,4.2,5.6+(f%2)); if(f===1||f===3){ d.px(7,3); d.px(7,4); d.px(7,5); } if(f===2){ d.px(8,3); d.px(8,4); d.px(6,5); }
      d.mat('_f2'); d.ell(7,11,3,4.2+(f%2)); d.mat('_f3'); d.ell(7,12.4,1.6,2.6);
      g.drawImage(d.render({log:'#5a3a20',log2:'#7a4e2a',_f1:'#ff4a1a',_f2:'#ff9a22',_f3:'#ffe27a'}, {outline:'#2a0c04'}), f*FW, 0);
    }
    return {canvas:cv, FW, FH};
  };
})();
