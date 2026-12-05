/* ===================== 캐릭터 스프라이트 (32x32) ===================== */
(function(){
  const Pix = ART.Pix;
  function human(d, o){
    o = o || {};
    // 다리 / 부츠
    d.mat('pants'); d.rect(12,24,3,4); d.rect(17,24,3,4);
    d.mat('boots'); d.rect(11,28,4,2); d.rect(17,28,4,2);
    // 몸통
    d.mat('top'); d.rect(11,16,10,8);
    d.mat('belt'); d.rect(11,22,10,1);
    // 팔
    d.mat('sleeve'); d.rect(8,17,3,5); d.rect(21,17,3,5);
    d.mat('skin'); d.rect(8,22,3,2); d.rect(21,22,3,2);
  }
  function head(d){ d.mat('skin'); d.rrect(9,5,14,11,3); }
  function eyes(d, o){
    o = o || {};
    d.mat('_eye');
    if(o.wink){ d.rect(12,10,2,3); d.rect(18,11,2,1); d.rect(19,10,1,1); }
    else { d.rect(12,10,2,3); d.rect(18,10,2,3); }
    d.mat('_hi'); d.px(12,10); if(!o.wink) d.px(18,10);
    d.mat('_blush'); d.px(10,13); d.px(11,13); d.px(20,13); d.px(21,13);
    d.mat('_mouth');
    if(o.smile){ d.px(14,13); d.px(15,14); d.px(16,14); d.px(17,13); }
    else if(o.grin){ d.rect(14,13,4,2); d.mat('_teeth'); d.rect(15,13,2,1); }
    else { d.px(15,13); d.px(16,13); }
  }

  const SPRITES = {};

  /* ---------- 지현 : 군주 ---------- */
  SPRITES.jihyeon = () => {
    const d = new Pix(32,32).hd();
    d.mat('cape'); d.rows(16,[[10,21],[9,22],[8,23],[8,23],[8,23],[8,23],[7,24],[7,24],[7,24],[7,24],[8,23],[9,22]]);
    human(d);
    d.mat('under'); d.rows(16,[[14,17],[15,16]]);
    d.mat('trim'); d.rect(11,16,2,1); d.rect(19,16,2,1); d.rect(10,23,12,1); d.rect(15,18,2,4);
    d.mat('gold'); d.px(15,22); d.px(16,22);
    // 머리
    d.mat('hair'); d.rrect(8,3,16,11,4);
    head(d);
    d.mat('hair2'); d.rows(3,[[12,19],[10,21],[9,22],[9,22],[9,13,18,22],[9,11,20,22],[9,10,21,22]]);
    d.px(16,8); d.px(17,9);
    d.mat('gold'); d.rect(9,6,14,1); d.mat('_gem'); d.px(16,6);
    eyes(d,{smile:true});
    // 검
    d.mat('steel'); d.rect(24,4,2,16); d.px(24,3); d.px(25,2);
    d.mat('gold'); d.rect(22,20,6,1); d.px(24,24);
    d.mat('leather'); d.rect(24,21,2,3);
    d.mat('skin'); d.rect(21,21,4,3);
    return d.render({skin:['#f6cfa8',.5],hair:'#3a2a24',hair2:'#3a2a24',top:'#3468c6',sleeve:'#3468c6',trim:'#e8b83e',gold:'#f0c64a',under:'#f2ecde',belt:'#6d4427',pants:'#2f3558',boots:'#6d4427',cape:'#cb382f',steel:'#d3dae6',leather:'#6d4427',
      _eye:'#2a1c1a',_hi:'#ffffff',_blush:'#f0a090',_mouth:'#b5584c',_gem:'#e8453b'});
  };

  /* ---------- 진영배 : 중장보병 ---------- */
  SPRITES.youngbae = () => {
    const d = new Pix(32,32).hd();
    // 창 (뒤)
    d.mat('wood'); d.rect(27,5,1,24);
    d.mat('steel2'); d.rows(0,[[27,27],[26,28],[26,28],[26,28],[27,27]]);
    d.mat('plume'); d.rows(5,[[28,31],[28,30],[28,29]]);
    // 방패는 나중에
    // 몸
    d.mat('pants'); d.rect(12,24,3,4); d.rect(17,24,3,4);
    d.mat('boots'); d.rect(11,28,4,2); d.rect(17,28,4,2);
    d.mat('top'); d.rect(10,16,12,8);
    d.mat('belt'); d.rect(10,22,12,1);
    d.mat('tabard'); d.rect(14,16,4,10);
    d.mat('trim'); d.rect(14,25,4,1); d.px(15,17); d.px(16,17);
    d.mat('sleeve'); d.rect(7,19,3,5); d.rect(22,19,3,5);
    d.mat('skin'); d.rect(7,24,3,2); d.rect(23,23,4,3);
    d.mat('steel2'); d.rows(15,[[5,10],[4,10],[4,10],[5,10]]); d.rows(15,[null,null,null,null]);
    d.rows(15,[[21,26],[21,27],[21,27],[21,26]]);
    // 머리
    head(d);
    d.mat('beard'); d.rows(13,[[10,21],[11,20],[13,18]]);
    d.mat('helm'); d.rows(3,[[13,18],[11,20],[9,22],[9,22],[9,22],[9,22]]);
    d.rect(9,9,2,5); d.rect(21,9,2,5); d.rect(15,8,2,5);
    d.mat('plume'); d.rows(0,[[14,18],[13,19],[13,19],[14,18]]);
    d.mat('_eye'); d.rect(12,10,2,2); d.rect(18,10,2,2); d.mat('_hi'); d.px(12,10); d.px(18,10);
    d.mat('_mouth'); d.px(15,14); d.px(16,14);
    // 방패
    d.mat('shieldb'); d.rows(14,[[2,8],[1,9],[1,9],[1,9],[1,9],[1,9],[1,9],[1,9],[2,8],[2,8],[3,7],[3,7],[4,6],[5,5]]);
    d.mat('shield'); d.rows(15,[[3,7],[2,8],[2,8],[2,8],[2,8],[2,8],[2,8],[3,7],[3,7],[4,6],[4,6],[5,5]]);
    d.mat('gold'); d.rows(18,[[5,5],[4,6],[5,5]]);
    return d.render({skin:['#e8b68c',.5],beard:'#5a3524',helm:'#98a2b4',steel2:'#aab3c4',top:'#7d879a',sleeve:'#6c768a',tabard:'#bb3a2b',trim:'#e0b13c',gold:'#f0c64a',belt:'#5a3a24',pants:'#4a3f48',boots:'#33292a',
      plume:'#d0392b',wood:'#7a5230',shieldb:'#9aa4b6',shield:'#b83a2c',_eye:'#2a1c1a',_hi:'#ffffff',_mouth:'#8a463c'});
  };

  /* ---------- 도준하 : 방랑객 (행운) ---------- */
  SPRITES.junha = () => {
    const d = new Pix(32,32).hd();
    d.mat('cloak'); d.rows(16,[[10,21],[9,22],[9,22],[9,22],[8,23],[8,23],[8,23],[9,22]]);
    human(d);
    d.mat('vest'); d.rect(11,16,3,7); d.rect(18,16,3,7);
    d.mat('scarf'); d.rows(15,[[11,20],[11,20],[12,19]]); d.rect(19,17,2,5);
    d.mat('_clover'); d.px(14,19); d.px(15,18); d.px(15,20); d.px(16,19); d.px(15,19);
    d.mat('pouch'); d.rect(20,22,3,3);
    d.mat('steel'); d.rect(7,21,1,5); d.mat('leather'); d.rect(7,26,1,2);
    // 머리
    d.mat('hair'); d.rrect(8,3,16,10,4); d.px(7,6); d.px(7,7); d.px(24,6); d.px(25,5); d.px(14,2); d.px(18,2); d.px(16,1);
    head(d);
    d.mat('hair2'); d.rows(4,[[11,20],[10,21],[9,22],[9,22],[9,12,19,22],[9,11,20,22]]);
    d.px(13,9); d.px(18,9); d.px(15,8);
    d.mat('band'); d.rect(9,6,14,2); d.px(23,7); d.px(24,8); d.px(24,9); d.px(23,10);
    eyes(d,{wink:true, grin:true});
    return d.render({skin:['#f6cfa6',.5],hair:'#b9783a',hair2:'#c98a44',cloak:'#2e7a45',top:'#4fa05c',sleeve:'#4fa05c',vest:'#8d5c2e',scarf:'#ecc34a',pouch:'#8d5c2e',belt:'#5f4020',pants:'#5b4a3c',boots:'#3b2a1b',
      steel:'#cfd6e2',leather:'#5f4020',band:'#2e8a4e',_clover:'#9bf58b',_eye:'#2a1c1a',_hi:'#ffffff',_blush:'#f0a090',_mouth:'#a84a40',_teeth:'#ffffff'});
  };

  /* ---------- 말 (기병 공통) ---------- */
  function horse(d){
    d.mat('mane'); d.poly([[5,15],[1,18],[0,24],[3,22],[5,19]]);
    d.mat('horseback'); d.rect(5,23,2,6); d.rect(8,23,2,6);
    d.mat('hoofb'); d.rect(5,28,2,2); d.rect(8,28,2,2);
    d.mat('horse'); d.ell(14,19,10,4.6);
    d.poly([[17,16],[20,10],[24,8],[27,11],[26,15],[24,19],[20,20]]);
    d.mat('horse2'); d.poly([[24,8],[28,8],[31,11],[31,14],[28,14],[26,12]]);
    d.px(25,6); d.px(26,5); d.px(27,6);
    d.mat('mane'); d.line(20,9,16,16,2); d.px(23,7);
    d.mat('muzzle'); d.rect(29,12,3,3);
    d.mat('_eye'); d.px(27,10);
    d.mat('horse'); d.rect(17,23,3,6); d.rect(21,23,3,6);
    d.mat('hoof'); d.rect(17,28,3,2); d.rect(21,28,3,2);
    d.mat('saddle'); d.rect(9,15,8,3); d.mat('_stirrup'); d.rect(12,18,1,4); d.px(11,22); d.px(12,22);
  }
  function rider(d, p){
    d.mat('cape'); d.rows(9,[[8,9],[7,10],[7,10],[7,10],[7,10],[8,10]]);
    d.mat('wood'); d.rect(5,3,1,23);
    d.mat('steel2'); d.rows(0,[[5,5],[4,6],[4,6],[5,5]]);
    d.mat('plume2'); d.rows(4,[[0,4],[0,3],[0,2],[1,2]]);
    d.mat('top'); d.rect(10,10,8,6);
    d.mat('trimr'); d.rect(10,14,8,1); d.px(13,11); d.px(14,11);
    d.mat('sleeve'); d.rect(8,10,2,5); d.rect(18,10,2,4);
    d.mat('skin'); d.rect(6,14,3,2);
    d.mat('skin'); d.rrect(9,1,10,9,3);
    d.mat('helm'); d.rows(0,[[11,17],[10,18],[9,19],[9,19],[9,11,17,19],[9,10,18,19]]);
    d.mat('plume'); d.rows(0,[[13,15],[12,16]]);
    d.mat('_eye'); d.rect(11,6,1,2); d.rect(16,6,1,2);
    d.mat('_mouth'); d.px(13,8); d.px(14,8);
  }
  SPRITES.minjun = () => {
    const d = new Pix(32,32).hd();
    horse(d); rider(d);
    return d.render({horse:'#a8662f',horseback:'#86501f',horse2:'#b4733a',mane:'#3c2415',muzzle:'#d2a577',hoof:'#2c211c',hoofb:'#2c211c',saddle:'#c0392b',_stirrup:'#cfd6e2',cape:'#eef2f8',top:'#3f7fd6',trimr:'#e8b83e',sleeve:'#3669b5',skin:['#f6cfa6',.5],helm:'#aeb8c8',plume:'#2f6fd0',wood:'#7a5230',steel2:'#d3dae6',plume2:'#3f7fd6',_eye:'#2a1c1a',_mouth:'#b5584c'});
  };

  /* ---------- 이석훈 : 책사 ---------- */
  SPRITES.seokhun = () => {
    const d = new Pix(32,32).hd();
    d.mat('hairb'); d.rows(8,[[8,23],[8,23],[8,23],[8,23],[9,22],[9,22],[10,21]]);
    // 로브
    d.mat('robe'); d.rows(16,[[10,21],[10,21],[10,21],[10,21],[10,21],[9,22],[9,22],[8,23],[8,23],[8,23],[8,23],[8,23],[9,22],[9,22]]);
    d.mat('trim'); d.rect(15,16,2,14); d.rect(8,28,16,1);
    d.mat('sash'); d.rect(10,21,12,2); d.mat('gold'); d.rect(15,21,2,2);
    d.mat('under'); d.rows(16,[[13,18],[14,17],[15,16]]);
    d.mat('sleeve'); d.rows(17,[[5,10],[5,10],[5,10],[5,10],[6,9],[6,9]]); d.rows(17,[[21,26],[21,26],[21,26],[21,26],[22,25],[22,25]]);
    d.mat('trim2'); d.rect(5,22,6,1); d.rect(21,22,6,1);
    d.mat('skin'); d.rect(7,23,2,2); d.rect(23,23,2,2);
    d.mat('boots'); d.rect(11,29,4,1); d.rect(17,29,4,1);
    // 머리
    head(d);
    d.mat('hair'); d.rows(4,[[12,19],[10,21],[9,22],[9,22],[9,12,19,22],[9,11,20,22]]); d.px(9,10); d.px(22,10);
    d.mat('hat'); d.rows(0,[[13,18],[12,19],[11,20],[11,20],[10,21]]);
    d.rows(4,[[9,22]]); d.mat('ribbon'); d.rect(9,5,14,1);
    d.mat('_eye'); d.rect(12,10,2,3); d.rect(18,10,2,3); d.mat('_hi'); d.px(12,10); d.px(18,10);
    d.mat('_brow'); d.rect(11,9,3,1); d.rect(18,9,3,1);
    d.mat('_mouth'); d.px(15,13); d.px(16,13);
    d.mat('hair'); d.rows(14,[[14,17],[15,16]]);
    // 우선 (깃털 부채)
    d.mat('stem'); d.rect(25,17,1,8);
    d.mat('fan'); d.ell(25,9,1.5,3.6); d.mat('fan2'); d.ell(23,11,1.4,3.2); d.mat('fan3'); d.ell(27,11,1.4,3.2);
    d.mat('fanred'); d.rect(24,16,3,2);
    d.mat('_spark'); d.px(21,5); d.px(29,7); d.px(28,3); d.px(22,3);
    return d.render({skin:['#f6d6b6',.5],hair:'#2e1f3a',hairb:'#2e1f3a',hat:'#241d3a',ribbon:'#e8d27a',robe:'#7c4fc4',trim:'#e8d27a',trim2:'#e8d27a',sash:'#f0e4c8',gold:'#f0c64a',under:'#f2ecde',sleeve:'#8c5fd4',boots:'#2a2236',stem:'#8a6a3a',fan:'#f6f3ea',fan2:'#e6e2d6',fan3:'#ece8dc',fanred:'#c8372e',
      _eye:'#2a1c1a',_hi:'#ffffff',_brow:'#2e1f3a',_mouth:'#b5584c',_spark:'#e6c8ff'});
  };

  /* ---------- 한성면 : 궁수·의사 ---------- */
  SPRITES.seongmyeon = () => {
    const d = new Pix(32,32).hd();
    d.mat('quiver'); d.rect(20,10,3,10); d.mat('arrow'); d.rect(21,7,1,4); d.px(20,8); d.px(22,8);
    human(d);
    d.mat('coat'); d.rect(10,16,3,9); d.rect(19,16,3,9);
    d.mat('_cross'); d.rect(15,18,2,5); d.rect(14,19,4,2);
    d.mat('bag'); d.rect(9,22,4,4); d.mat('_herb'); d.px(11,21);
    // 머리
    d.mat('hair'); d.rrect(8,3,16,12,4);
    head(d);
    d.mat('hair2'); d.rows(3,[[12,19],[10,21],[9,22],[9,22],[9,11,14,17,20,22],[9,10,21,22]]);
    d.mat('cap'); d.rows(2,[[11,20],[9,22],[9,22]]); d.mat('_cross'); d.rect(15,3,2,1); d.px(15,2); d.px(16,2);
    eyes(d,{smile:true});
    // 활
    d.mat('bow'); d.px(25,6); d.px(26,7); d.line(27,8,27,13); d.line(27,13,27,24); d.px(26,25); d.px(25,26);
    d.mat('_string'); d.line(25,7,25,25);
    d.mat('skin'); d.rect(23,21,3,3);
    return d.render({skin:['#f6cfa8',.5],hair:'#a8743f',hair2:'#b98348',cap:'#f4f6f6',top:'#2fa89e',sleeve:'#f2f4f4',coat:'#f2f4f4',belt:'#6d4427',pants:'#4f5e5e',boots:'#4a3322',bag:'#8d5c2e',quiver:'#7a4a28',arrow:'#e8e2d0',bow:'#a2672f',
      _cross:'#e0433a',_herb:'#7de08a',_string:'#ece8dc',_eye:'#2a1c1a',_hi:'#ffffff',_blush:'#f0a090',_mouth:'#b5584c'});
  };

  /* ---------- 적: 도적 ---------- */
  SPRITES.bandit = () => {
    const d = new Pix(32,32).hd();
    human(d);
    d.mat('vest'); d.rect(11,16,10,7); d.mat('_stud'); d.px(12,17); d.px(19,17); d.px(12,20); d.px(19,20);
    d.mat('patch'); d.rect(15,19,3,2);
    // 머리 + 두건
    head(d);
    d.mat('bandana'); d.rows(4,[[11,20],[9,22],[9,22],[9,22]]); d.rect(23,6,3,2); d.px(26,8); d.px(25,9);
    d.mat('mask'); d.rows(11,[[10,21],[10,21],[11,20],[12,19],[13,18]]);
    d.mat('_eye'); d.rect(12,9,2,2); d.rect(18,9,2,2); d.mat('_hi'); d.px(13,9); d.px(19,9);
    d.mat('_brow'); d.line(11,8,14,9); d.line(20,8,17,9);
    d.mat('_scar'); d.line(19,7,21,10);
    d.mat('_eyepatch'); d.rect(18,9,3,3); d.px(21,8); d.px(17,8);
    // 칼
    d.mat('steel'); d.rows(8,[[26,26],[26,27],[26,27],[26,27],[26,27],[25,26],[25,26],[25,26],[25,26],[24,25]]);
    d.mat('leather'); d.rect(23,18,3,1); d.rect(24,19,1,4);
    d.mat('skin'); d.rect(21,21,4,3);
    return d.render({skin:['#dba67c',.5],top:'#6a3a2a',sleeve:'#7a4a34',vest:'#4d3426',patch:'#8a6a4a',belt:'#2c1f18',pants:'#3a3a40',boots:'#26201c',bandana:'#c63c2f',mask:'#6a6e7a',steel:'#b8bfcb',leather:'#4a3020',
      _eye:'#fff2d0',_hi:'#2a1c1a',_brow:'#2a1c1a',_scar:'#b8584c',_stud:'#c9ced8',_eyepatch:'#1a1418'});
  };
  SPRITES.archer = () => {
    const d = new Pix(32,32).hd();
    d.mat('quiver'); d.rect(20,10,3,10); d.mat('arrow'); d.rect(21,7,1,4);
    human(d);
    d.mat('cloak'); d.rect(10,16,2,9); d.rect(20,16,2,9);
    head(d);
    d.mat('hood'); d.rows(3,[[12,19],[10,21],[9,22],[8,23],[8,23],[8,23],[8,10,21,23],[8,10,21,23],[8,10,21,23],[8,10,21,23],[8,9,22,23]]);
    d.mat('mask'); d.rows(12,[[10,21],[11,20],[12,19]]);
    d.mat('_eye'); d.rect(12,10,2,2); d.rect(18,10,2,2); d.mat('_hi'); d.px(12,10); d.px(18,10);
    d.mat('bow'); d.px(25,6); d.px(26,7); d.line(27,8,27,13); d.line(27,13,27,24); d.px(26,25); d.px(25,26);
    d.mat('_string'); d.line(25,7,25,25);
    d.mat('skin'); d.rect(23,21,3,3);
    return d.render({skin:['#dba67c',.5],top:'#5c5a36',sleeve:'#4d4a2d',cloak:'#3f5a2a',hood:'#46602f',mask:'#2f3a28',belt:'#2c1f18',pants:'#3a3a2c',boots:'#26201c',quiver:'#7a4a28',arrow:'#e8e2d0',bow:'#5a3a1c',_string:'#d8d4c6',_eye:'#fff2a0',_hi:'#2a1c1a'});
  };
  SPRITES.cav = () => {
    const d = new Pix(32,32).hd();
    horse(d); rider(d);
    return d.render({horse:'#43434f',horseback:'#2f2f3a',horse2:'#4d4d5a',mane:'#16161c',muzzle:'#6a6a78',hoof:'#16161c',hoofb:'#16161c',saddle:'#8a2f2f',_stirrup:'#9aa0ac',cape:'#8a2f2f',top:'#7a3a2a',trimr:'#2c1f18',sleeve:'#6a3024',skin:['#dba67c',.5],helm:'#c63c2f',plume:'#1a1418',wood:'#5a3a1c',steel2:'#b8bfcb',plume2:'#c63c2f',_eye:'#2a1c1a',_mouth:'#8a463c'});
  };

  /* ---------- 역병 두목 : 페스트 의사 ---------- */
  SPRITES.boss = () => {
    const d = new Pix(32,32).hd();
    // 지팡이 + 랜턴
    d.mat('wood'); d.rect(27,13,1,17);
    d.mat('chain'); d.rect(27,5,1,2);
    d.mat('lanternf'); d.rect(24,7,7,1); d.rect(24,13,7,1); d.rect(24,8,1,5); d.rect(30,8,1,5);
    d.mat('_glow'); d.rect(25,8,5,5); d.mat('_glow2'); d.rect(26,9,3,3); d.px(27,10);
    // 코트
    d.mat('coat'); d.rows(15,[[11,20],[9,22],[8,23],[8,23],[8,23],[9,22],[9,22],[9,22],[8,23],[8,23],[7,24],[7,24],[7,24],[6,25],[6,25],[6,25]]);
    d.mat('coat2'); d.rect(15,17,2,13);
    d.mat('belt'); d.rect(9,22,14,2); d.mat('gold'); d.rect(15,22,2,2);
    d.mat('cape'); d.rows(15,[[10,21],[7,24],[6,25],[7,24]]);
    d.mat('trim'); d.rect(7,17,18,1);
    d.mat('sleeve'); d.rect(4,17,4,8); d.rect(24,17,3,8);
    d.mat('glove'); d.rect(4,25,4,3); d.rect(25,25,4,3);
    d.mat('_vial'); d.rect(3,21,2,4); d.mat('_vialc'); d.px(3,22);
    d.mat('boots'); d.rect(10,30,5,1); d.rect(17,30,5,1);
    // 마스크
    d.mat('maskb'); d.rrect(10,6,12,9,3);
    d.mat('_lens'); d.rect(11,8,4,4); d.rect(17,8,4,4); d.mat('_lensg'); d.rect(12,9,2,2); d.rect(18,9,2,2); d.mat('_hi'); d.px(12,9); d.px(18,9);
    d.mat('beak'); d.rows(11,[[14,17],[14,17],[14,17],[14,17],[15,16],[15,16],[15,16],[15,16]]);
    // 모자
    d.mat('hat'); d.rows(0,[[13,18],[12,19],[11,20],[11,20],[10,21]]);
    d.rect(3,5,26,1); d.rows(4,[[5,26]]);
    d.mat('hatband'); d.rect(11,3,10,1);
    return d.render({maskb:'#c4a070',beak:'#8a6232',hat:'#2a2234',hatband:'#8a4a9a',coat:'#2e2638',coat2:'#54406a',cape:'#3c3050',trim:'#8a4a9a',sleeve:'#382e46',glove:'#1d1822',belt:'#4a2f20',gold:'#d8b03a',boots:'#1a161e',wood:'#6a4a28',chain:'#9aa0ac',lanternf:'#4a4650',
      _lens:'#18281a',_lensg:'#7dff6a',_hi:'#e8ffe0',_glow:'#3ed65a',_glow2:'#d8ffc8',_vial:'#2a6a3a',_vialc:'#a8ff98'});
  };

  /* ---------- 흑룡 근위병 ---------- */
  SPRITES.guard = () => {
    const d = new Pix(32,32).hd();
    d.mat('wood'); d.rect(27,5,1,24);
    d.mat('steel'); d.rows(1,[[27,27],[26,28],[26,28],[26,28]]);
    human(d);
    d.mat('plate'); d.rect(10,16,12,7); d.mat('trim'); d.rect(10,22,12,1); d.rect(15,17,2,5);
    d.mat('pauld'); d.rows(15,[[7,10],[6,10],[6,10]]); d.rows(15,[[21,25],[21,26],[21,26]]);
    head(d);
    d.mat('helm'); d.rows(3,[[13,18],[11,20],[9,22],[9,22],[9,22],[9,22],[9,22]]); d.rect(9,9,2,6); d.rect(21,9,2,6); d.rect(15,8,2,4);
    d.mat('plume'); d.rows(0,[[15,16],[14,17],[14,17]]);
    d.mat('_eye'); d.rect(12,10,2,2); d.rect(18,10,2,2);
    d.mat('_mouth'); d.px(15,14); d.px(16,14);
    d.mat('shieldb'); d.rows(15,[[2,8],[1,9],[1,9],[1,9],[1,9],[1,9],[1,9],[2,8],[2,8],[3,7],[3,7],[4,6],[5,5]]);
    d.mat('shield'); d.rows(16,[[3,7],[2,8],[2,8],[2,8],[2,8],[2,8],[3,7],[3,7],[4,6],[4,6]]);
    d.mat('_dragon'); d.rect(4,18,1,3); d.px(5,17); d.px(3,19); d.px(5,20);
    d.mat('skin'); d.rect(21,22,5,3);
    return d.render({skin:['#d8ac84',.5],top:'#3a3a48',sleeve:'#33333f',plate:'#44445a',trim:'#b8962e',pauld:'#55556e',belt:'#1c1c24',pants:'#24242e',boots:'#16161c',helm:'#4a4a5c',plume:'#b8222c',wood:'#5a4026',steel:'#c4ccda',shieldb:'#5a5a72',shield:'#2a2a36',
      _eye:'#ff5a4a',_mouth:'#6a3a34',_dragon:'#d8a838'});
  };

  /* ---------- 강주호 : 흑룡공 (최종 보스) ---------- */
  SPRITES.jooho = () => {
    const d = new Pix(32,32).hd();
    // 망토
    d.mat('cape'); d.rows(13,[[10,21],[8,23],[7,24],[6,25],[6,25],[5,26],[5,26],[5,26],[5,26],[6,25],[6,25],[7,24],[7,24],[8,23],[8,23],[8,23],[8,23]]);
    // 대검 (뒤)
    d.mat('blade'); d.rect(27,2,2,21); d.px(27,1); d.px(28,0);
    d.mat('_rune'); d.px(28,6); d.px(28,10); d.px(28,14); d.px(28,18);
    d.mat('gold'); d.rect(25,22,6,1); d.mat('leather'); d.rect(27,23,2,4);
    // 다리
    d.mat('pants'); d.rect(12,25,3,4); d.rect(17,25,3,4);
    d.mat('boots'); d.rect(11,29,4,2); d.rect(17,29,4,2);
    // 몸통 갑옷
    d.mat('armor'); d.rect(10,16,12,9);
    d.mat('armor2'); d.rect(15,16,2,9);
    d.mat('trim'); d.rect(10,16,12,1); d.rect(10,24,12,1); d.rect(11,20,4,1); d.rect(17,20,4,1);
    d.mat('_core'); d.rect(15,19,2,2);
    // 팔 / 견갑
    d.mat('armor'); d.rect(7,19,3,6); d.rect(22,19,3,6);
    d.mat('pauld'); d.rows(14,[[7,10],[5,10],[5,10],[5,10],[6,10]]); d.rows(14,[[21,24],[21,26],[21,26],[21,26],[21,25]]);
    d.mat('glove'); d.rect(7,25,3,3); d.rect(22,24,4,4);
    // 머리
    d.mat('skin'); d.rrect(10,6,12,10,3);
    d.mat('hair'); d.rows(6,[[11,20],[10,11,20,21],[10,10,21,21]]);
    d.mat('helm'); d.rows(2,[[13,18],[11,20],[10,21],[10,21],[10,21],[10,21]]); d.rect(10,8,2,7); d.rect(20,8,2,7);
    d.mat('horn'); d.px(10,4); d.px(9,3); d.px(8,2); d.px(8,1); d.px(7,0); d.px(21,4); d.px(22,3); d.px(23,2); d.px(23,1); d.px(24,0);
    d.mat('plume'); d.rows(0,[[15,16],[14,17]]);
    d.mat('_eye'); d.rect(12,10,3,2); d.rect(17,10,3,2);
    d.mat('_brow'); d.line(11,9,14,10); d.line(20,9,17,10);
    d.mat('_mouth'); d.rect(14,13,4,1);
    return d.render({skin:['#e0b48a',.5],hair:'#1c1620',armor:'#2c2c3a',armor2:'#44445e',trim:'#d0a838',gold:'#f0c64a',pauld:'#3a3a50',glove:'#18181f',pants:'#1c1c26',boots:'#14141a',helm:'#26262f',horn:'#e0d8c0',plume:'#d0202e',
      cape:'#8c1c2e',blade:'#aab6cc',leather:'#4a2f20',_rune:'#ff4a3a',_core:'#ff3a3a',_eye:'#ff4a3a',_brow:'#1c1620',_mouth:'#5a2a2a'});
  };

  ART.buildSprites = function(){
    const out = {};
    for(const k in SPRITES){ const cv = SPRITES[k](); out[k] = cv.toDataURL(); }
    return out;
  };
  ART.spriteCanvas = k => SPRITES[k]();
})();
