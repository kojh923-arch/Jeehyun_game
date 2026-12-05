/* ===================== 도트 아트 엔진 ===================== */
const ART = {};
(function(){
  /* --- 색 유틸 --- */
  function hex2rgb(h){ const n = parseInt(h.slice(1),16); return [n>>16, (n>>8)&255, n&255]; }
  function rgb2hex(r,g,b){ return '#'+[r,g,b].map(v => Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join(''); }
  function rgb2hsl(r,g,b){ r/=255; g/=255; b/=255; const mx=Math.max(r,g,b), mn=Math.min(r,g,b); let h=0, s=0; const l=(mx+mn)/2;
    if(mx!==mn){ const d=mx-mn; s = l>.5 ? d/(2-mx-mn) : d/(mx+mn);
      h = mx===r ? (g-b)/d + (g<b?6:0) : mx===g ? (b-r)/d + 2 : (r-g)/d + 4; h*=60; }
    return [h,s,l]; }
  function hsl2rgb(h,s,l){ h=((h%360)+360)%360; const c=(1-Math.abs(2*l-1))*s, x=c*(1-Math.abs((h/60)%2-1)), m=l-c/2; let r,g,b;
    if(h<60)[r,g,b]=[c,x,0]; else if(h<120)[r,g,b]=[x,c,0]; else if(h<180)[r,g,b]=[0,c,x]; else if(h<240)[r,g,b]=[0,x,c]; else if(h<300)[r,g,b]=[x,0,c]; else [r,g,b]=[c,0,x];
    return [(r+m)*255,(g+m)*255,(b+m)*255]; }
  function shiftHue(h, target, amt){ let d = ((target - h + 540) % 360) - 180; return h + Math.sign(d)*Math.min(Math.abs(d), amt); }
  const rampCache = {};
  function ramp(hex, k){
    k = k || 1; const ck = hex + '|' + k;
    if(rampCache[ck]) return rampCache[ck];
    const [h,s,l] = rgb2hsl(...hex2rgb(hex));
    const mk = (dl, ds, tgt, amt) => rgb2hex(...hsl2rgb(shiftHue(h,tgt,amt*k), Math.max(0,Math.min(1,s+ds*k)), Math.max(.03,Math.min(.97,l+dl*k))));
    return rampCache[ck] = [ mk(-.27,.06,262,18), mk(-.14,.04,262,10), hex, mk(.10,-.02,52,9), mk(.21,-.10,52,16) ];
  }
  ART.ramp = ramp; ART.hex2rgb = hex2rgb; ART.rgb2hex = rgb2hex; ART.mix = (a,b,t) => { const A=hex2rgb(a), B=hex2rgb(b); return rgb2hex(A[0]+(B[0]-A[0])*t, A[1]+(B[1]-A[1])*t, A[2]+(B[2]-A[2])*t); };

  /* --- 시드 난수 / 노이즈 --- */
  function hash(x,y,s){ let h = (x*374761393 + y*668265263 + (s||0)*2147483647) | 0; h = (h ^ (h>>>13)) * 1274126177 | 0; return ((h ^ (h>>>16)) >>> 0) / 4294967296; }
  function vnoise(x,y,s){ const xi=Math.floor(x), yi=Math.floor(y), xf=x-xi, yf=y-yi; const u=xf*xf*(3-2*xf), v=yf*yf*(3-2*yf);
    const a=hash(xi,yi,s), b=hash(xi+1,yi,s), c=hash(xi,yi+1,s), d=hash(xi+1,yi+1,s); return a+(b-a)*u + (c-a)*v + (a-b-c+d)*u*v; }
  function fbm(x,y,s){ return vnoise(x/6,y/6,s)*.55 + vnoise(x/3,y/3,s+7)*.3 + vnoise(x/1.5,y/1.5,s+13)*.15; }
  ART.hash = hash; ART.fbm = fbm; ART.vnoise = vnoise;
  function rng(seed){ let a = seed|0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a>>>15), 1|a); t = (t + Math.imul(t ^ (t>>>7), 61|t)) ^ t; return ((t ^ (t>>>14)) >>> 0) / 4294967296; }; }
  ART.rng = rng;

  /* --- 재질 레이어 캔버스 (자동 음영) --- */
  class Pix {
    constructor(w,h){ this.w=w; this.h=h; this.m=new Array(w*h).fill(null); this.p=new Int32Array(w*h); this.parts=[null]; this.cur=0; this.curM=null; }
    mat(name){ this.parts.push({m:name,x0:1e9,y0:1e9,x1:-1,y1:-1}); this.cur=this.parts.length-1; this.curM=name; return this; }
    px(x,y){ x=Math.round(x); y=Math.round(y); if(x<0||y<0||x>=this.w||y>=this.h) return this; const i=y*this.w+x; this.m[i]=this.curM; this.p[i]=this.cur;
      const pt=this.parts[this.cur]; if(x<pt.x0)pt.x0=x; if(x>pt.x1)pt.x1=x; if(y<pt.y0)pt.y0=y; if(y>pt.y1)pt.y1=y; return this; }
    erase(x,y){ if(x<0||y<0||x>=this.w||y>=this.h) return this; const i=y*this.w+x; this.m[i]=null; this.p[i]=0; return this; }
    rect(x,y,w,h){ for(let j=0;j<h;j++) for(let i=0;i<w;i++) this.px(x+i,y+j); return this; }
    rrect(x,y,w,h,r){ for(let j=0;j<h;j++) for(let i=0;i<w;i++){
        const dx = i<r ? r-1-i : (i>=w-r ? i-(w-r) : -1), dy = j<r ? r-1-j : (j>=h-r ? j-(h-r) : -1);
        if(dx>=0 && dy>=0 && (dx+.5)*(dx+.5)+(dy+.5)*(dy+.5) > r*r) continue; this.px(x+i,y+j); } return this; }
    ell(cx,cy,rx,ry){ for(let y=Math.floor(cy-ry); y<=Math.ceil(cy+ry); y++) for(let x=Math.floor(cx-rx); x<=Math.ceil(cx+rx); x++){
        const dx=(x-cx)/(rx+.35), dy=(y-cy)/(ry+.35); if(dx*dx+dy*dy<=1) this.px(x,y); } return this; }
    line(x0,y0,x1,y1,t){ const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))||1; for(let i=0;i<=n;i++){ const x=x0+(x1-x0)*i/n, y=y0+(y1-y0)*i/n; this.px(x,y); if(t>1){ this.px(x+1,y); if(t>2) this.px(x,y+1); } } return this; }
    rows(y0, spans){ spans.forEach((s,j) => { if(!s) return; for(let k=0;k<s.length;k+=2) for(let x=s[k]; x<=s[k+1]; x++) this.px(x,y0+j); }); return this; }
    poly(pts){ let ymin=1e9,ymax=-1e9; pts.forEach(p => { ymin=Math.min(ymin,p[1]); ymax=Math.max(ymax,p[1]); });
      for(let y=Math.ceil(ymin); y<=Math.floor(ymax); y++){ const xs=[]; for(let i=0;i<pts.length;i++){ const a=pts[i], b=pts[(i+1)%pts.length];
          if((a[1]<=y && b[1]>y) || (b[1]<=y && a[1]>y)) xs.push(a[0]+(y-a[1])/(b[1]-a[1])*(b[0]-a[0])); }
        xs.sort((u,v)=>u-v); for(let k=0;k+1<xs.length;k+=2) for(let x=Math.round(xs[k]); x<=Math.round(xs[k+1])-0; x++) this.px(x,y); } return this; }
    hd(){ this.up = 2; return this; }
    /* 2배 업스케일(Scale2x/EPX): 계단 모양 윤곽을 매끈하게 */
    _upscale(){
      const w=this.w, h=this.h, W=w*2, H=h*2, M2=new Array(W*H).fill(null), P2=new Int32Array(W*H);
      const gp = (x,y) => (x<0||y<0||x>=w||y>=h) ? 0 : this.p[y*w+x];
      for(let y=0;y<h;y++) for(let x=0;x<w;x++){
        const E=gp(x,y), A=gp(x,y-1), B=gp(x+1,y), C=gp(x-1,y), D=gp(x,y+1);
        const o = [ (C===A&&C!==D&&A!==B)?A:E, (A===B&&A!==C&&B!==D)?B:E, (D===C&&D!==B&&C!==A)?C:E, (B===D&&B!==A&&D!==C)?D:E ];
        o.forEach((id,k) => { const X=x*2+(k&1), Y=y*2+(k>>1), i=Y*W+X; P2[i]=id; M2[i]=id ? this.parts[id].m : null; });
      }
      const parts = this.parts.map(pt => pt && {m:pt.m, x0:pt.x0*2, y0:pt.y0*2, x1:pt.x1*2+1, y1:pt.y1*2+1});
      return {w:W, h:H, m:M2, p:P2, parts};
    }
    /* pal: {material:hex}, 재질명이 '_'로 시작하면 음영 없이 그대로 */
    render(pal, opt){
      opt = opt || {};
      const src = (opt.up || this.up) === 2 ? this._upscale() : {w:this.w, h:this.h, m:this.m, p:this.p, parts:this.parts};
      const w=src.w, h=src.h, out = new Array(w*h).fill(null);
      const get = (x,y) => (x<0||y<0||x>=w||y>=h) ? 0 : src.p[y*w+x];
      for(let y=0;y<h;y++) for(let x=0;x<w;x++){
        const i=y*w+x, m=src.m[i]; if(!m) continue;
        const pv = pal[m] || '#ff00ff', hexc = Array.isArray(pv) ? pv[0] : pv, kk = Array.isArray(pv) ? pv[1] : 1;
        if(m[0]==='_'){ out[i]=hexc; continue; }
        const r = ramp(hexc, kk), pt=src.parts[src.p[i]], pid=src.p[i];
        let idx = 2;
        const bw = pt.x1-pt.x0, bh = pt.y1-pt.y0;
        if(bw+bh >= 3){ const u = ((x-pt.x0)+(y-pt.y0))/(bw+bh); if(u<.3) idx++; else if(u>.7) idx--; if(u>.9 && bw+bh>8) idx--; }
        const up=get(x,y-1)!==pid, lf=get(x-1,y)!==pid, dn=get(x,y+1)!==pid, rt=get(x+1,y)!==pid;
        const e = (up?1:0)+(lf?1:0)-(dn?1:0)-(rt?1:0);
        if(e>=1) idx++; else if(e<=-1) idx--;
        out[i] = r[Math.max(0,Math.min(4,idx))];
      }
      /* 외곽선: 인접한 재질의 가장 어두운 톤을 더 어둡게 */
      const ol = opt.outline;
      for(let y=0;y<h;y++) for(let x=0;x<w;x++){
        const i=y*w+x; if(out[i]) continue;
        let srcm=null;
        for(const [dx,dy] of [[0,1],[1,0],[-1,0],[0,-1]]){ const nx=x+dx, ny=y+dy; if(nx<0||ny<0||nx>=w||ny>=h) continue; const j=ny*w+nx; if(out[j] && src.m[j]){ srcm=src.m[j]; break; } }
        if(srcm){ { const pv2 = pal[srcm] || '#888888'; out[i] = ol || ART.mix(ramp(Array.isArray(pv2)?pv2[0]:pv2)[0], '#0c0710', .55); } out[i] = {o:out[i]}; }
      }
      const cv = document.createElement('canvas'); cv.width=w; cv.height=h; const ctx = cv.getContext('2d');
      for(let y=0;y<h;y++) for(let x=0;x<w;x++){ let c = out[y*w+x]; if(!c) continue; if(typeof c==='object') c=c.o; ctx.fillStyle=c; ctx.fillRect(x,y,1,1); }
      return cv;
    }
  }
  ART.Pix = Pix;
})();
