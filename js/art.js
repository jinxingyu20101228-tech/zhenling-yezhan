// 角色与场景美术：每个部件是一段矢量绘制，既打进贴图集供战斗用，也能放大画成立绘
const INK='#0c0e10';
const P2=s=>new Path2D(s);
let LW=2.1;
function pt(g,path,fill,shade,sc,ln){
  const p=typeof path==='string'?P2(path):path;g.save();g.fillStyle=fill;g.fill(p);
  if(shade){g.clip(p);g.fillStyle=sc;g.fill(typeof shade==='string'?P2(shade):shade);}g.restore();
  g.strokeStyle=INK;g.lineWidth=ln||LW;g.lineJoin='round';g.lineCap='round';g.stroke(p);
}
const fl=(g,d,c)=>{g.fillStyle=c;g.fill(P2(d));};
const ln=(g,d,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke(P2(d));};
const FACE='M-13,-12 C-12,-21 15,-21 17,-8 C18,-3 17,1 16.6,4 C17,8 14.6,13 11.6,17 C9.6,20 7.6,21.6 5.6,21.2 C1,20 -5,16 -8.6,11 C-12,6 -14,-4 -13,-12Z';
function eye(g,x,y,w,hh,c,o={}){
  g.save();g.translate(x,y);
  fl(g,`M${-w},${-hh*.35} Q${-w*.2},${-hh*1.15} ${w},${-hh*.45} Q${w*.95},${hh*.55} ${w*.2},${hh*.75} Q${-w*.7},${hh*.7} ${-w},${-hh*.35}Z`,'#f6f3ea');
  g.save();g.clip(P2(`M${-w},${-hh*.35} Q${-w*.2},${-hh*1.15} ${w},${-hh*.45} Q${w*.95},${hh*.55} ${w*.2},${hh*.75} Q${-w*.7},${hh*.7} ${-w},${-hh*.35}Z`));
  const r=hh*.72,ix=w*.12;g.fillStyle=INK;g.beginPath();g.ellipse(ix,-hh*.08,r*.82,r*1.12,0,0,7);g.fill();
  const G=g.createLinearGradient(0,-r,0,r);G.addColorStop(0,o.d||'#222');G.addColorStop(.45,c);G.addColorStop(1,o.l||'#fff');g.fillStyle=G;g.beginPath();g.ellipse(ix,-hh*.05,r*.66,r*.95,0,0,7);g.fill();
  g.fillStyle=INK;g.beginPath();g.ellipse(ix,-hh*.1,r*.24,r*.4,0,0,7);g.fill();
  g.fillStyle='#fff';g.beginPath();g.ellipse(ix-r*.3,-hh*.42,r*.24,r*.28,0,0,7);g.ellipse(ix+r*.3,hh*.28,r*.12,r*.14,0,0,7);g.fill();g.restore();
  fl(g,`M${-w*1.12},${-hh*.2} Q${-w*.25},${-hh*1.42} ${w*1.08},${-hh*.62} Q${-w*.05},${-hh*.95} ${-w*.86},${-hh*.12}Z`,INK);
  if(o.lash)ln(g,`M${-w},${-hh*.4} L${-w*1.35},${-hh*.75}`,INK,.8);
  ln(g,`M${-w*.5},${hh*.82} Q${w*.1},${hh*.98} ${w*.5},${hh*.7}`,'#6b3b32',.5);
  g.restore();
}
function face(g,sk,sd,ec,o={}){
  pt(g,'M-7,8 L-8,27 Q0,32 7,27 L6,15Z',sk,'M-10,10 L10,14 L8,22 L-10,26Z',sd);
  pt(g,FACE,sk,'M-16,-24 L20,-24 L18,-6 Q9,-8 5,-3 Q-2,-8 -5,1 L-6,12 L6,24 L-18,24Z',sd);
  fl(g,'M-3,-7 L16,-9 L16.6,5 Q14,14 10,17 Q2,15 -4,9Z',sk);
  eye(g,1.6,1.6,5.2,o.eh||4.6,ec,o);eye(g,12.6,1.4,3.5,(o.eh||4.6)*.97,ec,o);
  const b=o.brow??1.6;ln(g,`M-4.4,${-5.6+b*.2} Q1,${-7.6} 6.4,${-5.4+b*.7}`,o.bc||INK,1.5);ln(g,`M10.2,${-5.2+b*.7} Q13,${-6.8} 16,${-6.2+b*.1}`,o.bc||INK,1.4);
  ln(g,'M11.4,7.6 L12.6,8.8 L11,9.4','#8a4f42',.75);
  ln(g,o.mouth||'M5.6,14 Q9,14.8 11.8,13.4','#5c2a26',.95);
}
// 立体布料体块
function limb(g,w0,w1,len,base,shd,o={}){
  const p=`M${-w0/2},-3 Q0,${-w0*.62} ${w0/2},-3 L${w1/2},${len} Q0,${len+w1*.42} ${-w1/2},${len}Z`;
  pt(g,p,base,`M${-w0},-9 L${-w0*.08},-9 L${-w1*.05},${len+8} L${-w0},${len+8}Z`,shd);
  if(o.fold)ln(g,`M${w0*.3},${len*.3} Q${0},${len*.4} ${-w0*.1},${len*.34} M${w0*.24},${len*.62} L${-w0*.05},${len*.7}`,INK,.8);
}
const fist=(g,y,c,s,k=1)=>{pt(g,`M${-6*k},${y} Q${-8*k},${y+9*k} ${-2*k},${y+13*k} Q${6*k},${y+14*k} ${7.4*k},${y+7*k} Q${7*k},${y-1} ${3*k},${y-2}Z`,c,`M${-9*k},${y-2} L${-1*k},${y-2} L${-1*k},${y+15*k} L${-9*k},${y+15*k}Z`,s);
  ln(g,`M${1*k},${y+5*k} L${6*k},${y+4.4*k} M${1*k},${y+8.4*k} L${6*k},${y+8*k}`,INK,.8);};
const shoe=(g,y,c,s,sole,k=1)=>{pt(g,`M${-7*k},${y-6} L${7*k},${y-6} Q${8*k},${y} ${18*k},${y+4} Q${21*k},${y+8} ${19*k},${y+10} L${-8*k},${y+10} Q${-10*k},${y+2} ${-7*k},${y-6}Z`,c,`M${-12*k},${y-8} L${-1*k},${y-8} L${2*k},${y+5} L${22*k},${y+7} L${22*k},${y+12} L${-12*k},${y+12}Z`,s);
  ln(g,`M${-8*k},${y+9.4} L${19*k},${y+9.4}`,sole,2.2);};

const ART={
fire:{b:1,
 head(g){
  pt(g,'M-15,-4 L-24,-8 L-18,-13 L-27,-20 L-17,-21 L-20,-31 L-8,-28 L-3,-37 L5,-29 L16,-32 L15,-24 L24,-20 L18,-12 L10,4 L-6,12 L-12,14 L-13,6 L-20,5Z','#1c1a1f','M-30,-40 L-10,-40 L-12,16 L-30,16Z','#0f0d12');
  face(g,'#f2c7a2','#b97a5e','#ff6a14',{d:'#7a0f08',l:'#ffd45a',mouth:'M5,14.4 Q9,12.6 12.2,14'});
  ln(g,'M-7,6 L-4,9 L-5.4,11 L-1.4,14','#ff6a1a',1.1);
  pt(g,'M-14,5 L-17,-10 Q-16,-27 1,-27 Q17,-27 19,-8 L16.4,-3 L15,-11 L12.4,-3.4 L9.4,-11 L6.4,.6 L2.4,-9.4 L-2.6,1 L-5,-8 L-9,6 L-10,-2Z','#26232a','M-20,-30 L-6,-30 L-10,-10 L-8,8 L-20,8Z','#121015');
  fl(g,'M6.4,.6 L4.4,-5 L8,-6Z M-2.6,1 L-3.6,-4.6 L-.6,-4Z M12.4,-3.4 L11,-7.4 L13.6,-7.6Z','#e8391a');fl(g,'M-24,-8 L-17,-9 L-18,-12Z M-20,-31 L-14,-27 L-12,-29Z M-3,-37 L-3,-30 L1,-31Z M16,-32 L11,-28 L15,-26Z','#d8301a');
  ln(g,'M-4,-22 Q4,-25 12,-20','#5b5566',1.7);
 },
 torso(g){pt(g,'M-16,2 L-18,-26 Q-22,-46 -13,-55 L10,-57 Q20,-50 17,-28 L14,2Z','#b83a22','M-24,-60 L-6,-60 L-4,4 L-24,4Z','#6a1916');
  pt(g,'M3,-55 L12,-55 L12,-26 L9,2 L2,2 L3,-26Z','#232029',null,null,1.4);ln(g,'M-17,-20 L2,-18 M11,-18 L16,-20','#f3e2a6',4);
  pt(g,'M-15,-50 Q-13,-63 -2,-62 L12,-60 Q16,-54 12,-48 L4,-54 L-5,-47Z','#38323c','M-18,-66 L-6,-66 L-8,-44 L-18,-44Z','#19161d');ln(g,'M-14,-4 L14,-4','#0c0e10',2.4);},
 ua(g){limb(g,16,14,31,'#b83a22','#6a1916',{fold:1});ln(g,'M-6,15 L6.5,13.5','#f3e2a6',4);},
 fa(g){limb(g,14,13,24,'#b83a22','#6a1916');ln(g,'M-6,17 L6,16','#f3e2a6',4);fist(g,25,'#38323c','#19161d');},
 th(g){limb(g,20,15,45,'#34303a','#1b181f',{fold:1});},
 sh(g){limb(g,15,12,37,'#34303a','#1b181f');ln(g,'M-6,14 L6,13','#f3e2a6',3.4);shoe(g,38,'#4a3a34','#2a1f1c','#d9a640');}},
water:{b:.9,
 head(g){
  pt(g,'M-14,-14 Q-22,6 -20,34 L-13,30 L-10,40 L-3,30 L4,36 L8,20 L10,-20Z','#17305c','M-26,-20 L-12,-20 L-10,44 L-26,44Z','#0b1a38');
  face(g,'#fbe0d2','#c493a0','#2fb4ff',{d:'#0a2a66',l:'#c9fbff',eh:5.2,lash:1,brow:.6,mouth:'M6.6,14.4 Q9,15 11,14.2',bc:'#17305c'});
  pt(g,'M-15,16 Q-20,-8 -13,-19 Q-4,-30 8,-27 Q20,-23 19,-6 L18,7 L15.4,-1 L15,-8 Q13,0 9.4,4 Q10,-5 8,-12 Q3,-4 -5,-3 L-7,9 L-8,20 L-11,14Z','#2a5596','M-22,-32 L-4,-32 Q-12,-14 -9,24 L-22,24Z','#17305c');
  ln(g,'M-7,-19 Q2,-25 12,-19','#9fd8ff',2);ln(g,'M-10,20 L-10,26','#cfeeff',1);fl(g,'M-10,25 Q-13,31 -10,32 Q-7,31 -10,25Z','#7fe0ff');
  pt(g,'M-17,-14 L-11,-20 L-9,-14 L-14,-9Z','#e8f7ff',null,null,1.2);},
 torso(g){pt(g,'M-14,2 L-13,-24 Q-19,-44 -10,-54 L9,-55 Q17,-46 14,-26 L13,2Z','#e9f3f7','M-22,-60 L-4,-60 L-5,4 L-22,4Z','#a9c3d3');
  pt(g,'M1,-53 L9,-54 L10,-28 L8,2 L0,2Z','#1f4a88','M-1,-56 L4,-56 L3,4 L-1,4Z','#122c56',1.3);ln(g,'M-12,-18 L12,-20','#2a5596',3);ln(g,'M-13,-44 Q-8,-36 -12,-26','#fff',1.6);
  pt(g,'M-12,-51 Q-8,-60 0,-58 L10,-58 Q12,-52 8,-50 L2,-54 L-5,-47Z','#d5ecf5','M-14,-60 L-5,-60 L-6,-46 L-14,-46Z','#8fb0c4');
  // 海蓝翻领、冰晶领扣
  pt(g,'M-13 -52L-6 -56L3 -44L9 -55L14 -50L5 -36L-4 -39Z','#e1f6ff','M-16 -55L-3 -46L8 -36L-8 -37Z','#8bb0dd',1.3);
  pt(g,'M4 -44L8 -38L4 -30L0 -38Z','#73deff','M4 -44L8 -38L4 -30Z','#3374ca',1);
  ln(g,'M-11 -7Q-6 -12 -2 -6T11 -6','#629fda',1.7);},
 ua(g){limb(g,15,16,30,'#e9f3f7','#a9c3d3',{fold:1});},
 fa(g){limb(g,15,19,21,'#e9f3f7','#a9c3d3');ln(g,'M-8,18 L8,18','#2a5596',2.2);ln(g,'M-7 14 Q0 17 7 14','#4d97c9',1.6);fl(g,'M0 9L3 14L0 18L-3 14Z','#56d5fd');fist(g,23,'#fbe0d2','#c493a0',.86);},
 th(g){limb(g,18,13,45,'#1d2c44','#111b2c');},
 sh(g){limb(g,13,10,36,'#1d2c44','#111b2c');pt(g,'M-8,14 L8,14 L8,36 L-8,36Z','#2f6fc0','M-10,12 L-1,12 L-1,38 L-10,38Z','#1b4688',1.6);shoe(g,38,'#2f6fc0','#1b4688','#dff3ff',.92);},
 // 收拢的长柄伞
 wp(g){ln(g,'M-34,0 L74,0',INK,5);ln(g,'M-34,0 L74,0','#c9d8e2',2.2);pt(g,'M-4,0 Q8,-9 52,-3 L64,0 L52,3 Q8,9 -4,0Z','#1f5fb8','M-6,0 L66,0 L66,10 L-6,10Z','#123a78');ln(g,'M2,-2 L54,-1 M2,3 L54,1','#8fd0ff',.9);ln(g,'M-34,0 Q-42,0 -41,7 Q-39,11 -35,8','#d9b25a',3);}},
metal:{b:1,
 head(g){
  pt(g,'M-4,-24 Q-10,-40 0,-43 Q11,-42 8,-25Z','#1a1b22','M-10,-46 L-1,-46 L0,-20 L-10,-20Z','#0c0d12');
  pt(g,'M-13,-16 Q-20,4 -17,24 L-11,20 L-7,26 L0,10 L8,-16Z','#1a1b22','M-22,-18 L-11,-18 L-9,28 L-22,28Z','#0c0d12');
  face(g,'#f6d9bf','#bd8f78','#d99a1c',{d:'#5a3206',l:'#fff0a8',eh:3.9,brow:2.2,mouth:'M6,14.2 L11.6,13.8'});
  fl(g,'M9.6,-13 Q12,-10 9.8,-6.4 Q7.8,-10 9.6,-13Z','#e2b030');
  pt(g,'M-14,18 Q-18,-6 -13,-17 Q-5,-28 6,-26 Q18,-24 19,-8 L19.4,12 L16.8,18 L16.4,0 Q15.4,-10 10,-15 Q2,-8 -6,-7 Q-9,4 -8.6,24 L-12,19Z','#2a2b35','M-22,-30 L-5,-30 Q-13,-12 -10,26 L-22,26Z','#121318');
  ln(g,'M-6,-19 Q2,-24 12,-19','#7d8196',1.7);
  pt(g,'M-6,-27 L-3,-34 L1,-29 L3,-37 L6,-29 L10,-33 L10,-25 Q2,-22 -6,-27Z','#e2b030','M-8,-38 L1,-38 L1,-20 L-8,-20Z','#93600f',1.3);ln(g,'M-14,-32 L16,-31','#e2b030',2);},
 torso(g){pt(g,'M-17,3 L-15,-24 Q-22,-45 -12,-55 L10,-57 Q20,-48 16,-26 L16,3Z','#f4efe2','M-24,-60 L-5,-60 L-5,6 L-24,6Z','#b9ae98');
  pt(g,'M-6,-54 L2,-55 L13,-24 L7,-20Z','#d9a62c','M-8,-56 L-2,-56 L8,-18 L4,-18Z','#8d5b10',1.3);pt(g,'M12,-56 L5,-56 L-7,-22 L-1,-18Z','#e8bc4a','M14,-58 L9,-58 L-3,-16 L2,-16Z','#a87418',1.3);
  pt(g,'M-15,-19 L15,-20 L15,-10 L-15,-9Z','#3a2a1c','M-18,-14 L18,-15 L18,-6 L-18,-6Z','#21160d',1.4);pt(g,'M0,-22 L7,-22 L8,-7 L0,-7Z','#e2b030',null,null,1.2);},
 ua(g){limb(g,17,18,30,'#f4efe2','#b9ae98',{fold:1});},
 fa(g){pt(g,'M-7,-3 Q0,-9 8,-3 L12,25 Q0,30 -14,26Z','#f4efe2','M-16,-9 L-1,-9 L-2,32 L-16,32Z','#b9ae98');ln(g,'M-13,23 Q0,27 11,22','#d9a62c',2.6);fist(g,24,'#f6d9bf','#bd8f78',.92);},
 th(g){limb(g,20,16,45,'#ece5d4','#ada28c',{fold:1});},
 sh(g){limb(g,15,11,36,'#ece5d4','#ada28c');shoe(g,38,'#2a2b35','#121318','#e2b030',.95);},
 wp(g){pt(g,'M8,-3.4 L82,-2.6 L94,0 L82,2.6 L8,3.4Z','#fff7dc','M4,0 L96,0 L96,6 L4,6Z','#c8b88a',1.6);ln(g,'M12,0 L80,0','#a8842c',.8);pt(g,'M3,-10 Q8,0 3,10 L8,9 Q13,0 8,-9Z','#e2b030',null,null,1.4);ln(g,'M-13,0 L3,0',INK,6);ln(g,'M-13,0 L3,0','#7a2018',3.4);ln(g,'M-14,0 Q-22,8 -20,20','#d0281c',2);}},
wood:{b:.9,
 head(g){
  pt(g,'M-14,-12 Q-22,2 -18,20 Q-10,26 -6,20 L4,24 L8,-14Z','#5a3426','M-26,-16 L-11,-16 L-9,28 L-26,28Z','#331b14');
  face(g,'#fde2cd','#cf9a86','#3fb35a',{d:'#0b4a2c',l:'#d8ffb0',eh:5.2,lash:1,brow:.3,mouth:'M6,13.8 Q9,16 11.8,13.6',bc:'#5a3426'});
  fl(g,'M-3,8.6 Q0,7.6 2.4,8.8 Q0,10.4 -3,8.6Z','#f0a08c');
  pt(g,'M-14,18 Q-20,-2 -14,-16 Q-6,-28 6,-26 Q19,-23 19,-5 Q19,4 16.6,11 L15.4,-2 Q12,-8 8,-14 Q4,-6 -4,-2 Q-7,6 -7,18 L-11,12Z','#8a5238','M-22,-30 L-5,-30 Q-13,-10 -10,22 L-22,22Z','#5a3426');
  ln(g,'M-7,-18 Q2,-24 12,-18','#d59a6a',1.9);
  for(const[x,y,r]of[[-12,-17,6.4],[-4,-24,4.4]]){g.save();g.translate(x,y);for(let i=0;i<5;i++){g.rotate(1.257);pt(g,`M0,0 Q${-r*.7},${-r*.6} 0,${-r*1.25} Q${r*.7},${-r*.6} 0,0Z`,'#ff9fc0',null,null,.9);}g.fillStyle='#ffe27a';g.beginPath();g.arc(0,0,r*.28,0,7);g.fill();g.restore();}
  pt(g,'M-18,-13 Q-27,-16 -29,-9 Q-22,-7 -18,-13Z','#4fb04a',null,null,1.1);},
 torso(g){pt(g,'M-14,3 L-12,-24 Q-19,-44 -10,-54 L9,-55 Q17,-46 13,-26 L14,3Z','#2f8a5c','M-22,-60 L-3,-60 L-4,6 L-22,6Z','#175038');
  pt(g,'M-7,-53 L1,-54 L10,-26 L4,-22Z','#f3ead2','M-9,-56 L-3,-56 L6,-20 L2,-20Z','#bfae8c',1.2);pt(g,'M10,-55 L4,-55 L-6,-26 L0,-22Z','#f7f0dc','M12,-58 L8,-58 L-2,-18 L2,-18Z','#cdbd9b',1.2);
  pt(g,'M-13,-21 L13,-22 L13,-12 L-13,-11Z','#e39ab4','M-16,-16 L16,-17 L16,-8 L-16,-8Z','#a95676',1.3);ln(g,'M-12,-44 Q-6,-38 -10,-28','#8fdca0',1.4);},
 ua(g){limb(g,15,17,30,'#2f8a5c','#175038',{fold:1});},
 fa(g){pt(g,'M-7,-3 Q0,-9 8,-3 L13,26 Q0,32 -15,27Z','#3da06c','M-18,-9 L-1,-9 L-2,34 L-18,34Z','#1d6243');ln(g,'M-14,24 Q0,29 12,23','#f0b8c8',2.6);fist(g,24,'#fde2cd','#cf9a86',.84);},
 th(g){limb(g,18,14,45,'#f3ead2','#bfae8c',{fold:1});},
 sh(g){limb(g,13,10,36,'#f3ead2','#bfae8c');shoe(g,38,'#7a4a30','#4a2a1c','#e8c98a',.88);},
 wp(g){ln(g,'M-52,2 Q0,-4 58,0 Q72,2 74,-10 Q72,-20 62,-16',INK,7.4);ln(g,'M-52,2 Q0,-4 58,0 Q72,2 74,-10 Q72,-20 62,-16','#8a5a34',4.4);ln(g,'M-48,0 Q0,-5 56,-1.6','#c08a54',1.2);pt(g,'M58,-10 m-6,0 a6,6 0 1,0 12,0 a6,6 0 1,0 -12,0','#ff9fc0',null,null,1.2);pt(g,'M40,-2 Q44,-14 54,-13 Q52,-3 40,-2Z','#5fc458',null,null,1.1);}},
volt:{b:.95,
 head(g){
  pt(g,'M-12,-16 L-24,-14 L-19,-8 L-27,-1 L-17,1 L-18,9 L-6,8 L6,-18Z','#dfe4f2','M-30,-18 L-15,-18 L-12,12 L-30,12Z','#9298b6');
  pt(g,'M-7,8 L-8,27 Q0,32 7,27 L6,15Z','#2a2d3a','M-10,10 L-1,10 L-1,30 L-10,30Z','#171922');
  pt(g,FACE,'#343849','M-16,-24 L-2,-24 L-6,2 L4,24 L-18,24Z','#1c1f2a');
  pt(g,'M-9,9 L3,8 L17,8 L13.4,17 L7,22 L1,20 L-7,13Z','#51577a','M-12,8 L-1,8 L4,24 L-12,24Z','#2f3450',1.5);ln(g,'M7,12 L13,11 M7,15 L12,14.4','#a88cff',1);
  g.save();g.shadowColor='#9a7bff';g.shadowBlur=14;pt(g,'M-9,-5 L18.6,-7 L18,3 L10,5.4 L-3,4.6Z','#b79bff','M-12,0 L20,-1.6 L20,8 L-12,8Z','#6a3cf0',1.6);g.restore();ln(g,'M-4,-2.6 L16,-4.4','#fff',1.7);
  pt(g,'M-13,-2 L-16,-14 Q-13,-29 3,-28 Q20,-26 19.4,-8 L12,-12 L9,-6 L4,-13 L-1,-5 L-6,-12 L-8,0Z','#f1f4fb','M-20,-32 L-4,-32 L-9,-10 L-8,4 L-20,4Z','#a7aecb');fl(g,'M12,-12 L9,-6 L8,-10Z M-1,-5 L-2,-9 L1,-9Z','#9a7bff');
  pt(g,'M-16,-6 L-8,-8 L-6,4 L-13,7 L-17,2Z','#454b66','M-19,-1 L-4,-1 L-4,9 L-19,9Z','#2a2e42',1.5);ln(g,'M-12,-3 L-11,3','#b79bff',1.6);pt(g,'M-15,-7 L-22,-28 L-11,-9Z','#454b66',null,null,1.4);},
 torso(g){pt(g,'M-13,2 L-12,-22 Q-20,-44 -12,-54 L10,-56 Q19,-47 14,-26 L13,2Z','#30344a','M-22,-60 L-4,-60 L-4,4 L-22,4Z','#1a1d2c');
  pt(g,'M-10,-52 L11,-54 L16,-42 L9,-30 L-4,-29 L-14,-40Z','#dfe4f2','M-16,-56 L-3,-56 L-4,-26 L-16,-26Z','#9298b6',1.6);g.save();g.shadowColor='#9a7bff';g.shadowBlur=12;pt(g,'M5,-46 L11,-41 L5,-35 L0,-41Z','#c9b4ff',null,null,1.2);g.restore();
  ln(g,'M-10,-20 L11,-21 M-10,-12 L11,-13','#9a7bff',1.5);},
 ua(g){limb(g,15,12,30,'#30344a','#1a1d2c');pt(g,'M-9,-7 Q0,-13 10,-6 L9,8 L-8,9Z','#dfe4f2','M-12,-12 L-1,-12 L-1,12 L-12,12Z','#9298b6',1.5);},
 fa(g){limb(g,12,11,22,'#30344a','#1a1d2c');pt(g,'M-8,4 L7,2 L9,23 L-8,24Z','#dfe4f2','M-10,0 L-1,0 L-1,26 L-10,26Z','#9298b6',1.5);ln(g,'M3,6 L4,20','#9a7bff',2);fist(g,24,'#3b4058','#20232f',.92);},
 th(g){limb(g,18,13,45,'#30344a','#1a1d2c');pt(g,'M0,8 L9,8 L7,32 L0,34Z','#dfe4f2',null,null,1.3);},
 sh(g){limb(g,13,10,36,'#30344a','#1a1d2c');pt(g,'M-7,2 L8,0 L7,32 L-6,34Z','#dfe4f2','M-9,-2 L-1,-2 L-1,36 L-9,36Z','#9298b6',1.5);ln(g,'M3,6 L3,28','#9a7bff',1.8);shoe(g,38,'#454b66','#2a2e42','#b79bff',.95);}},
earth:{b:1.3,
 head(g){
  pt(g,'M-12,10 L-14,26 Q0,34 12,26 L12,14Z','#3a332e','M-18,8 L-1,8 L-1,34 L-18,34Z','#221d1a');
  pt(g,'M-17,10 L-19,-10 Q-16,-27 2,-28 Q20,-27 21,-10 L20,8 L13,20 L-1,22 L-13,18Z','#c9752f','M-24,-32 L-4,-32 L-8,0 L0,26 L-24,26Z','#7f4119');
  pt(g,'M-3,-9 L20,-11 L19,3 L11,5 L10,18 L3,19 L2,5 L-3,3Z','#1b1512',null,null,1.6);g.save();g.shadowColor='#ffb347';g.shadowBlur=12;fl(g,'M0,-5.6 L18,-7.4 L17,-.6 L9,1.4 L1,.4Z','#ffbe55');g.restore();ln(g,'M2,-3.6 L15,-5.2','#fff6d8',1.6);ln(g,'M5,8.4 L8,8.4 M5,12 L8,12 M5,15.6 L8,15.6','#e09a4a',1.3);
  pt(g,'M-4,-29 L6,-30 L9,-12 L0,-11Z','#efe0c4','M-6,-31 L0,-31 L2,-9 L-6,-9Z','#b39a74',1.4);pt(g,'M-18,-6 L-8,-8 L-6,6 L-15,8 L-21,1Z','#8d8378','M-22,0 L-4,0 L-4,10 L-22,10Z','#554d46',1.6);
  pt(g,'M-15,-18 L-22,-34 L-15,-33 L-8,-23Z','#efe0c4',null,null,1.4);},
 torso(g){pt(g,'M-21,4 L-21,-22 Q-34,-44 -20,-58 L16,-60 Q32,-48 23,-24 L21,4Z','#8a5530','M-36,-64 L-7,-64 L-7,6 L-36,6Z','#54301a');
  pt(g,'M-18,-54 L18,-57 L25,-42 L16,-24 L-9,-22 L-23,-38Z','#c9752f','M-28,-60 L-5,-60 L-6,-18 L-28,-18Z','#7f4119',1.8);g.save();g.shadowColor='#ffb347';g.shadowBlur=14;pt(g,'M8,-41 m-8,0 a8,8 0 1,0 16,0 a8,8 0 1,0 -16,0','#ffcf70',null,null,2);g.restore();ln(g,'M4,-41 L12,-41 M8,-45 L8,-37','#8a3d10',1.6);
  pt(g,'M-20,-16 L20,-18 L20,-5 L-20,-4Z','#4a4038','M-24,-10 L24,-12 L24,0 L-24,0Z','#2c2520',1.6);pt(g,'M0,-19 L13,-20 L14,-3 L0,-2Z','#efe0c4',null,null,1.4);},
 ua(g){limb(g,20,17,30,'#4a4038','#2c2520');pt(g,'M-16,-8 Q-2,-22 17,-8 L15,14 L-13,16Z','#c9752f','M-20,-20 L-2,-20 L-2,18 L-20,18Z','#7f4119',1.9);ln(g,'M-10,9 L12,7','#efe0c4',2.6);},
 fa(g){limb(g,17,16,16,'#4a4038','#2c2520');pt(g,'M-15,3 L14,1 L18,22 L16,36 L-13,38 L-18,24Z','#c9752f','M-20,0 L-2,0 L-2,40 L-20,40Z','#7f4119',1.9);pt(g,'M-10,34 L13,33 L13,44 Q2,48 -9,45Z','#efe0c4','M-12,32 L-1,32 L-1,48 L-12,48Z','#b39a74',1.7);ln(g,'M-2,36 L-2,46 M5,35 L5,46','#0c0e10',1.4);ln(g,'M-9,12 L10,10','#ffcf70',2.4);},
 th(g){limb(g,24,20,44,'#4a4038','#2c2520');pt(g,'M-6,3 L14,2 L13,32 L-4,35Z','#c9752f','M-8,0 L1,0 L2,38 L-8,38Z','#7f4119',1.7);},
 sh(g){limb(g,19,17,34,'#4a4038','#2c2520');pt(g,'M-13,0 L13,-3 L14,32 L-12,34Z','#c9752f','M-16,-5 L-1,-5 L-1,38 L-16,38Z','#7f4119',1.8);ln(g,'M4,5 L5,26','#efe0c4',2.4);shoe(g,38,'#8a5530','#54301a','#efe0c4',1.18);}}
};
// 飘带/头发/衣摆：a 挂点(head/neck/hip)，n 节数，l 节长，w 根部与末端宽度
const CLOTH={
 fire:[{a:'hip',x:-9,y:-6,n:5,l:12,w:[21,25],c:'#b83a22',s:'#6a1916',b:1},{a:'hip',x:4,y:-6,n:4,l:12,w:[15,17],c:'#b83a22',s:'#6a1916'},{a:'head',x:-14,y:16,n:5,l:9,w:[9,3],c:'#a8341c',s:'#571a15',b:1}],
 water:[{a:'head',x:-10,y:7,n:7,l:11,w:[22,6],c:'#254689',s:'#142a5b',b:1},
 {a:'head',x:-17,y:5,n:8,l:9,w:[12,4],c:'#477cd2',s:'#244597',b:1},
 {a:'head',x:-19,y:7,n:6,l:10,w:[5,2],c:'#9de9ff',s:'#418ac8',b:1},{a:'hip',x:-8,y:-8,n:5,l:13,w:[22,34],c:'#dfeef5',s:'#9ab6c8',b:1},{a:'hip',x:5,y:-8,n:4,l:13,w:[17,22],c:'#e9f3f7',s:'#a9c3d3'}],
 metal:[{a:'head',x:-7,y:-26,n:8,l:11,w:[14,4],c:'#24252e',s:'#101116',b:1},{a:'hip',x:-10,y:-8,n:6,l:13,w:[22,34],c:'#f4efe2',s:'#b9ae98',b:1},{a:'hip',x:6,y:-8,n:5,l:13,w:[18,24],c:'#f4efe2',s:'#b9ae98'},{a:'hip',x:2,y:-12,n:5,l:11,w:[7,6],c:'#d9a62c',s:'#8d5b10'}],
 wood:[{a:'head',x:-14,y:10,n:7,l:11,w:[14,6],c:'#8a5238',s:'#5a3426',b:1},{a:'hip',x:-8,y:-8,n:6,l:13,w:[22,38],c:'#2f8a5c',s:'#175038',b:1},{a:'hip',x:6,y:-8,n:5,l:13,w:[18,27],c:'#3da06c',s:'#1d6243'},{a:'hip',x:-10,y:-14,n:7,l:10,w:[7,5],c:'#f0a0ba',s:'#a95676',b:1}],
 volt:[{a:'neck',x:-9,y:4,n:7,l:12,w:[8,3],c:'#9a7bff',s:'#5a34d8',b:1},{a:'neck',x:-11,y:9,n:6,l:12,w:[8,3],c:'#7a58f0',s:'#4a28c0',b:1}],
 earth:[{a:'hip',x:-16,y:-4,n:4,l:12,w:[22,24],c:'#5c3620',s:'#38200f',b:1},{a:'hip',x:4,y:-4,n:3,l:12,w:[20,20],c:'#c9752f',s:'#7f4119'}]
};
// 姿势：[身体前倾, 头, 前臂上,前臂下, 后臂上,后臂下, 前腿上,前腿下, 后腿上,后腿下, 身高偏移, 整体旋转, 武器角]
const PZ={
 idle:[.1,-.04, .3,1.25, -.25,1.45, .38,-.42, -.42,-.3, -5,0,-.5],
 wind:[-.12,.05, -.9,1.7, .7,1.2, .5,-.5, -.5,-.4, -7,0,-2.2],
 jab:[.36,-.2, 1.55,.08, -.8,1.6, .85,-.75, -.75,-.1, -12,0,0],
 wind2:[.05,0, .5,1.8, -1.2,1.4, .4,-.5, -.5,-.4, -7,0,-1.4],
 cross:[.5,-.3, .9,1.9, 1.6,.05, .95,-.9, -.85,-.05, -14,0,.9],
 low:[.62,-.35, .2,1.4, -.9,1.1, 1.1,-1.5, -.7,-.7, -26,0,1.2],
 kick:[-.42,.3, -.7,1.0, .8,1.1, 1.7,-.1, -.12,-.1, -2,0,2.4],
 spin:[.2,-.1, 1.9,.3, -1.7,.3, 1.0,-.9, -.6,-.5, -4,.18,.4],
 raise:[-.22,-.12, 2.75,.3, 2.5,.5, .35,-.5, -.45,-.35, -5,0,-.4],
 slam:[.72,-.3, 1.15,.15, .85,.2, 1.05,-1.35, -.8,-.55, -25,0,1.25],
 crouch:[.6,-.4, -.5,1.6, -.9,1.2, 1.15,-1.7, -.35,-1.0, -28,0,-2],
 rush:[1.0,-.75, 1.4,.2, -1.2,.4, 1.25,-1.0, -1.2,-.2, -22,0,.1],
 proud:[-.06,.02, .35,.9, -.5,.9, .3,-.15, -.3,-.12, 0,0,.9],
 thrust:[.48,-.3, 1.5,.05, -1.5,.3, 1.05,-1.0, -.95,-.05, -17,0,0],
 cast:[.12,-.05, 1.55,.12, -.6,1.5, .5,-.45, -.55,-.2, -7,0,-.9],
 spread:[-.2,.1, 1.9,-.25, -1.9,-.3, .5,-.4, -.5,-.25, -5,0,-.6],
 pray:[.06,.2, 1.0,1.75, .85,1.75, .25,-.2, -.25,-.15, -2,0,-2.6],
 hurt:[-.45,.5, -.4,.7, .9,.5, .7,-.5, -.2,-.7, -9,0,1.5],
 hurt2:[.55,.45, .7,.5, .2,.6, .6,-.8, -.4,-.5, -14,0,1.8],
 air:[-.35,.4, 2.2,.3, 1.6,.5, .9,-.6, .3,-.9, -10,-1.1,1.9],
 down:[-.05,.1, 2.4,.2, .5,.3, .25,-.3, .1,-.1, -78,-1.5,2.2],
 dash:[.9,-.6, -.9,.5, -1.3,.4, 1.0,-1.2, -1.0,-.4, -20,0,-2.4],
 hook:[.3,-.15, 1.7,1.1, -.9,1.5, .9,-.9, -.7,-.2, -14,.06,.8],
 upper:[-.25,-.2, 2.7,.35, -.7,1.4, .5,-.3, -.6,-.6, 4,-.08,-.9],
 sweep:[.75,-.45, .75,.2, -1.3,.5, 1.5,-.35, -.5,-1.3, -34,0,.5],
 stab:[.55,-.35, 1.58,0, -1.6,.2, 1.2,-1.1, -1.05,0, -20,0,.02],
 over:[-.3,-.1, 3.0,.35, 2.8,.4, .6,-.6, -.6,-.3, -6,0,-1.6],
 back:[-.1,.15, -.2,.4, 1.9,.3, .4,-.4, -.9,-.2, -8,-.12,-1.2],
 claw:[.5,-.3, 1.2,.9, -1.1,.9, 1.0,-1.0, -.8,-.2, -16,0,0],
 claw2:[.35,-.2, -.6,1.2, 1.7,.5, .8,-.8, -.9,-.1, -12,0,0],
 pound:[.95,-.5, 1.0,.1, .8,.2, 1.3,-1.6, -.9,-.7, -34,0,1.4],
 twirl:[.05,0, 1.9,-.1, -1.9,-.1, .9,-1.2, -.2,-.2, -2,.25,.2],
 hop:[.2,-.1, 1.4,.5, -.9,.9, 1.6,-1.5, .2,-1.2, 14,.1,.3],
 kickH:[-.55,.35, -.6,1.0, .9,1.1, 2.0,-.05, -.1,-.05, -2,-.05,2.2],
 draw:[-.02,-.06, 1.5,.1, -1.35,2.75, .62,-.35, -.62,-.12, -9,0,.02],
 shoot:[.04,-.04, 1.52,.04, -1.75,.55, .66,-.38, -.66,-.12, -10,0,.02],
 drawUp:[-.3,-.3, 2.35,.1, -.5,2.7, .5,-.4, -.55,-.2, -8,0,-.86],
 shootUp:[-.26,-.3, 2.38,.04, -1.1,.7, .52,-.4, -.56,-.2, -8,0,-.86],
 drawDn:[.5,.1, .72,.1, -1.7,2.6, .9,-1.2, -.3,-1.0, 0,0,.86],
 shootDn:[.44,.1, .74,.02, -2.0,.7, .8,-1.0, -.4,-.9, 0,0,.86],
 guard:[.16,-.1, .95,1.0, .5,1.5, .72,-.85, -.75,-.35, -16,0,-1.15],
 win:[-.12,-.08, 2.9,.12, -.35,1.7, .25,-.1, -.28,-.1, 0,0,-1.2]
};
const SK={hip:98,neck:-55,sho:-49,arm:31,leg:45,shin:47};

function buildAtlas(G){
  const S=2.4,W=3072,Hh=4096,cv=document.createElement('canvas');cv.width=W;cv.height=Hh;const g=cv.getContext('2d');let x=2,y=2,rh=0;const A={};
  const jobs=[],add=(k,l,t,r,b,fn,s=S)=>jobs.push([k,l,t,r,b,fn,s,LW]);
  const pack=()=>{jobs.sort((a,b)=>(b[4]-b[2])*b[6]-(a[4]-a[2])*a[6]);for(const[k,l,t,r,b,fn,s,lw]of jobs){LW=lw;const w=Math.ceil((r-l)*s),h=Math.ceil((b-t)*s);if(x+w>W-2){x=2;y+=rh+3;rh=0;}g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.translate(x-l*s,y-t*s);g.scale(s,s);fn(g);g.restore();
    A[k]={u:[x/W,y/Hh,(x+w)/W,(y+h)/Hh],w:r-l,h:b-t,cx:(l+r)/2,cy:(t+b)/2};x+=w+3;rh=Math.max(rh,h);}};
  for(const id in ART){const a=ART[id];LW=2.2;
    add(id+'head',-34,-48,28,44,a.head);add(id+'torso',-38,-68,36,10,a.torso);
    for(const p of['ua','fa'])add(id+p,-22,-22,22,50,a[p]);add(id+'th',-20,-16,20,58,a.th);add(id+'sh',-20,-14,28,52,a.sh);if(a.wp)add(id+'wp',...(a.wb||[-56,-26,98,28]),a.wp);}
  // 水鲸：绝技用
  add('whale',-170,-80,170,90,g=>{const c=g.createLinearGradient(0,-70,0,70);c.addColorStop(0,'#1f7fd6');c.addColorStop(.55,'#0e4fae');c.addColorStop(1,'#bff2ff');
    LW=3;g.fillStyle=c;const b='M158,-8 Q150,-46 92,-56 Q20,-66 -50,-34 Q-96,-14 -124,-20 Q-150,-48 -166,-44 Q-160,-22 -140,-8 Q-164,2 -164,18 Q-140,18 -118,2 Q-80,24 -20,40 Q60,60 120,40 Q156,26 158,-8Z';
    g.fill(P2(b));g.save();g.clip(P2(b));fl(g,'M160,4 Q100,16 40,14 Q-20,12 -60,8 Q0,60 130,60Z','#d9fbff');for(let i=0;i<8;i++)ln(g,`M${148-i*11},${14+i*.5} Q${100-i*12},${36+i} ${40-i*12},${26+i}`,'#4aa6e8',2);
    ln(g,'M-100,-14 Q0,-66 130,-40','#8fe4ff',5);for(let i=0;i<26;i++){g.fillStyle='#c9f8ff';g.beginPath();g.arc(-80+i*8.6,-24-Math.sin(i*1.9)*14,1.2+(i%3),0,7);g.fill();}g.restore();ln(g,b,'#eaffff',3);
    pt(g,'M36,30 Q14,70 -26,84 Q-24,56 4,28Z','#1668c4','M36,30 Q4,60 -26,84 L-30,40Z','#0c3f92',2);fl(g,'M116,-4 m-5,0 a5,5 0 1,0 10,0 a5,5 0 1,0 -10,0','#04122e');fl(g,'M118,-6 m-1.8,0 a1.8,1.8 0 1,0 3.6,0 a1.8,1.8 0 1,0 -3.6,0','#fff');},1.7);
  // 金钟、竹节、无人机
  add('bell',-66,-84,66,78,g=>{LW=2.6;pt(g,'M-10,-62 Q-16,-80 0,-80 Q16,-80 10,-62 L5,-62 Q7,-73 0,-73 Q-7,-73 -5,-62Z','#c8922a');const b='M-30,-60 Q0,-72 30,-60 Q44,-20 46,28 Q48,54 60,66 Q0,80 -60,66 Q-48,54 -46,28 Q-44,-20 -30,-60Z';
    pt(g,b,'#f0bc42','M6,-80 L70,-80 L70,90 L14,90 Q26,20 6,-80Z','#a86a18');g.save();g.clip(P2(b));fl(g,'M-34,-60 Q-22,-20 -30,70 L-44,70 L-44,-60Z','#fff0b0');for(const y of[-44,-36,18,26,50])ln(g,`M-60,${y} Q0,${y+11} 60,${y}`,'#7a4a10',2);
    for(let i=-3;i<4;i++)for(const y of[-22,-6]){g.fillStyle=i>0?'#8a5414':'#c88a24';g.beginPath();g.arc(i*13,y+7-Math.abs(i),3.6,0,7);g.fill();g.stroke();}ln(g,'M-22,34 Q-12,28 -8,38 M-2,40 Q8,32 14,40 M20,38 Q28,30 34,36','#7a4a10',2.4);g.restore();ln(g,'M-59,66 Q0,80 59,66','#fff3c0',2.4);});
  add('bamboo',-40,-190,40,6,g=>{LW=2.4;let y=0;for(let i=0;i<5;i++){const h=40-i*2,w=9.5-i*.9;pt(g,`M${-w},${y} Q${-w+1.6},${y-h/2} ${-w},${y-h+2} L${w},${y-h+2} Q${w-1.6},${y-h/2} ${w},${y}Z`,'#6cc05a',`M1,${y+2} L20,${y+2} L20,${y-h} L1,${y-h}Z`,'#2f7a3c');ln(g,`M${-w-1.4},${y-h+1} L${w+1.4},${y-h+1}`,'#d6f0a0',2.6);ln(g,`M${-w*.5},${y-6} L${-w*.5},${y-h+9}`,'#c8f0a4',1.8);y-=h;}pt(g,`M-5.6,${y+2} L-1,${y-14} L5,${y+2}Z`,'#e4f6b8');
    for(const[X,Y,a]of[[7,-70,.4],[-7,-104,2.6],[6,-138,.2],[-5,-160,2.9]]){g.save();g.translate(X,Y);g.rotate(-a);for(const q of[-.34,.16]){g.save();g.rotate(q);pt(g,'M0,0 Q12,-6 32,0 Q12,5 0,0Z','#7ed468','M0,0 L32,0 L12,6Z','#38884a',1.4);g.restore();}g.restore();}});
  add('drone',-34,-22,34,22,g=>{LW=2;for(const s of[-1,1]){pt(g,`M${s*10},-4 L${s*28},-12 L${s*32},-2 L${s*24},8 L${s*10},6Z`,'#e6e8f4',`M-40,0 L40,0 L40,20 L-40,20Z`,'#8f93c4');fl(g,`M${s*20},-8 L${s*29},-9 L${s*27},-3 L${s*20},-2Z`,'#8ffff0');}pt(g,'M-14,-9 L0,-17 L14,-9 L14,8 L0,17 L-14,8Z','#4a4e78','M-16,0 L16,0 L16,20 L-16,20Z','#282a4a');g.fillStyle='#8ffff0';g.beginPath();g.arc(0,0,6.6,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(-1.6,-1.6,2.6,0,7);g.fill();});
  // 纸符人形与碎符
  add('paper',-44,-98,44,98,g=>{LW=2.6;pt(g,'M0,-92 Q20,-90 20,-68 Q20,-54 10,-48 L40,-34 L34,-14 L15,-20 L18,24 L32,92 L8,92 L0,48 L-8,92 L-32,92 L-18,24 L-15,-20 L-34,-14 L-40,-34 L-10,-48 Q-20,-54 -20,-68 Q-20,-90 0,-92Z','#f6efda','M2,-100 L50,-100 L50,100 L2,100Z','#cfc3a2');ln(g,'M0,-40 L0,36 M-9,-28 L9,-28 M-10,-10 Q0,2 10,-10 M-8,12 L8,12 M-6,24 L6,24','#c8321e',4);g.fillStyle='#c8321e';g.beginPath();g.arc(0,-70,6,0,7);g.fill();});
  add('charm',-9,-20,9,20,g=>{LW=1.8;pt(g,'M-7,-18 L7,-18 L7,18 L-7,18Z','#f6efda','M1,-20 L10,-20 L10,20 L1,20Z','#d6caa8');ln(g,'M-3,-12 L3,-12 M0,-12 L0,10 M-4,-3 Q0,2 4,-3 M-3,12 L3,12','#c8321e',2);});
  // 撑开的伞
  add('umb',-60,-60,60,60,g=>{LW=2.4;for(let i=0;i<8;i++){const a=i*Math.PI/4,b=a+Math.PI/4,m=a+Math.PI/8,r=54;const p=new Path2D();p.moveTo(0,0);p.lineTo(Math.cos(a)*r,Math.sin(a)*r);p.quadraticCurveTo(Math.cos(m)*r*.86,Math.sin(m)*r*.86,Math.cos(b)*r,Math.sin(b)*r);p.closePath();
     g.fillStyle=i%2?'#1f5fb8':'#2f7fd8';g.fill(p);g.strokeStyle=INK;g.lineWidth=2;g.stroke(p);}g.strokeStyle='#bfefff';g.lineWidth=2;for(const r of[22,36]){g.beginPath();g.arc(0,0,r,0,7);g.stroke();}g.fillStyle='#e8f7ff';g.beginPath();g.arc(0,0,5,0,7);g.fill();});
  extraSprites((k,l,t,r,b,fn,s)=>add(k,l,t,r,b,fn,s*.9));pack();LW=2.2;
  if(y+rh>Hh)console.error('atlas overflow',y+rh);A.used=y+rh;
  A.tex=G.tex(cv);A.cv=cv;return A;
}

// 用同一套骨架画静态立绘
function drawRig(g,c,pose,scale,x,y,fl2){
  const id=CH[c].id,a=ART[id],p=PZ[pose],b=a.b;LW=1.7;g.save();g.translate(x,y);g.scale(scale*(fl2?-1:1),scale);g.translate(0,-SK.hip-p[10]*1);g.rotate(p[11]);
  const cloth=(k,back)=>{for(const s of CLOTH[id]){if(s.a!==k||!!s.b!==back)continue;g.save();if(k==='head'){}
      const n=20,L=s.n*s.l,P=[];for(let i=0;i<=n;i++){const t=i/n;P.push([s.x-Math.pow(t,1.4)*L*(k==='hip'?.34:.72)-Math.sin(t*5)*4*t,s.y+t*L*(k==='hip'?.92:.7)+Math.sin(t*4)*5*t,(s.w[0]+(s.w[1]-s.w[0])*t)/2]);}
      const pa=new Path2D();P.forEach((q,i)=>i?pa.lineTo(q[0]+q[2],q[1]):pa.moveTo(q[0]+q[2],q[1]));const e=P[n];pa.quadraticCurveTo(e[0],e[1]+e[2]*.9,e[0]-e[2],e[1]);[...P].reverse().forEach(q=>pa.lineTo(q[0]-q[2],q[1]));pa.closePath();
      const sh=new Path2D();P.forEach((q,i)=>i?sh.lineTo(q[0]-q[2]*.1,q[1]):sh.moveTo(q[0]-q[2]*.1,q[1]));sh.lineTo(e[0]-60,e[1]+20);sh.lineTo(s.x-60,s.y);sh.closePath();pt(g,pa,s.c,sh,s.s);
      g.restore();}};
  const J=(px,py,r,fn)=>{g.save();g.translate(px,py);g.rotate(r);fn();g.restore();};
  const arm=(sx,u,f,wp)=>J(sx,SK.sho,-u,()=>{a.ua(g);J(0,SK.arm,-f,()=>{if(wp&&a.wp&&!a.mount)J(0,32,u+f+p[12]-p[0],()=>a.wp(g));a.fa(g);});});
  const leg=(sx,u,f)=>J(sx,-2,-u,()=>{a.th(g);J(0,SK.leg,-f,()=>a.sh(g));});
  g.save();g.rotate(p[0]*.55);arm(-9*b,p[4],p[5]);J(0,SK.neck,0,()=>cloth('neck',true));J(0,SK.neck-20,p[1]*.6,()=>cloth('head',true));g.restore();cloth('hip',true);leg(-6*b,p[8],p[9]);leg(5*b,p[6],p[7]);
  g.save();g.rotate(p[0]);a.torso(g);g.restore();cloth('hip',false);g.save();g.rotate(p[0]);J(2,SK.neck-20,p[1],()=>a.head(g));if(a.mount){if(a.held[pose])J(8*b,SK.sho,-p[2],()=>J(0,SK.arm,-p[3],()=>J(0,30,p[2]+p[3]+p[12]-p[0]+Math.PI,()=>{g.translate(-a.grip,0);a.wp(g);})));else J(a.mount[0],a.mount[1],a.mount[2],()=>a.wp(g));}arm(8*b,p[2],p[3],1);g.restore();g.restore();LW=2.2;
}

// 对战场景：旧城天台，古楼、现代楼群与未来塔架挤在同一片月色下
function buildStage(G){
  let sd=11;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return{t:G.tex(c),w,h};};
  const sky=mk(1600,900,(g,w,h)=>{const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,'#081417');s.addColorStop(.5,'#1b3b3d');s.addColorStop(.78,'#5d7d70');s.addColorStop(1,'#b9b48c');g.fillStyle=s;g.fillRect(0,0,w,h);
    for(let i=0;i<170;i++){g.fillStyle=`rgba(230,240,220,${r()*.6})`;g.fillRect(r()*w,r()*h*.5,1.6,1.6);}
    const mx=1010,my=310,R=185;let q=g.createRadialGradient(mx,my,R*.9,mx,my,R*3);q.addColorStop(0,'rgba(226,232,196,.42)');q.addColorStop(1,'rgba(226,232,196,0)');g.fillStyle=q;g.fillRect(0,0,w,h);
    g.fillStyle='#ece9cf';g.beginPath();g.arc(mx,my,R,0,7);g.fill();g.save();g.clip();g.fillStyle='rgba(150,160,130,.42)';for(const[x,y,a]of[[-70,-60,58],[20,-95,34],[60,20,70],[-60,80,42],[-125,20,30],[95,-70,24],[30,120,36]]){g.beginPath();g.ellipse(mx+x,my+y,a,a*.8,.4,0,7);g.fill();}g.fillStyle='rgba(40,70,66,.32)';g.beginPath();g.arc(mx+75,my+45,R*1.12,0,7);g.rect(mx-300,my-300,700,700);g.fill('evenodd');g.restore();
    for(let k=0;k<9;k++){const y=200+k*62+r()*30,x=r()*w,l=260+r()*420;g.fillStyle=k%2?'rgba(9,26,28,.5)':'rgba(130,155,135,.2)';g.beginPath();g.moveTo(x-l,y);for(let i=0;i<=10;i++)g.quadraticCurveTo(x-l+(i-.5)*l/5,y-26-r()*34,x-l+i*l/5,y-8-r()*8);g.quadraticCurveTo(x+l*.5,y+16,x-l,y);g.fill();}});
  const roof=(g,x,y,w,h,c,e)=>{g.fillStyle=c;g.beginPath();g.moveTo(x-w*.62,y+4);g.quadraticCurveTo(x-w*.3,y-h*.1,x-w*.16,y-h);g.lineTo(x+w*.16,y-h);g.quadraticCurveTo(x+w*.3,y-h*.1,x+w*.62,y+4);g.lineTo(x+w*.5,y+h*.22);g.lineTo(x-w*.5,y+h*.22);g.fill();if(e){g.strokeStyle=e;g.lineWidth=2;g.beginPath();g.moveTo(x-w*.62,y+4);g.quadraticCurveTo(x-w*.3,y-h*.1,x-w*.16,y-h);g.lineTo(x+w*.16,y-h);g.quadraticCurveTo(x+w*.3,y-h*.1,x+w*.62,y+4);g.stroke();}};
  const wins=(g,x,y,w,h,cs,p)=>{for(let j=y+12;j<y+h-10;j+=17)for(let i=x+8;i<x+w-10;i+=15)if(r()<p){g.fillStyle=cs[r()*cs.length|0];g.fillRect(i,j,7,9);}};
  const far=mk(2048,620,(g,w,h)=>{for(let x=-20;x<w;){const bw=50+r()*90,bh=130+r()*250;g.fillStyle='#23474a';g.fillRect(x,h-bh,bw,bh);if(r()<.4)g.fillRect(x+bw*.45,h-bh-50,4,52);wins(g,x,h-bh,bw,bh,['#8fae92','#d8c98c'],.16);x+=bw+r()*14;}
    // 塔架与环形天线
    g.strokeStyle='#1d3f42';g.lineWidth=9;g.beginPath();g.moveTo(1560,h);g.lineTo(1610,60);g.lineTo(1660,h);g.stroke();g.lineWidth=3;for(let i=0;i<9;i++){const y=100+i*58,d=(y-60)/560*50;g.beginPath();g.moveTo(1610-d,y);g.lineTo(1610+d,y+50);g.moveTo(1610+d,y);g.lineTo(1610-d,y+50);g.stroke();}g.lineWidth=7;g.beginPath();g.ellipse(1610,92,74,17,0,0,7);g.stroke();g.fillStyle='#ff5a3c';g.fillRect(1606,48,8,8);
    const X=430;for(let i=0;i<5;i++){g.fillStyle='#1b3a3c';g.fillRect(X-66+i*9,h-120-i*82,132-i*18,90);roof(g,X,h-118-i*82,210-i*27,44,'#16302f','#5e8478');g.fillStyle='#e0b45c';for(let k=-1;k<2;k++)g.fillRect(X+k*30-5,h-100-i*82,10,22);}g.fillStyle='#16302f';g.fillRect(X-3,h-550,6,60);});
  const near=mk(2048,560,(g,w,h)=>{const C='#0c1c1f';for(let x=-30;x<w;){const bw=120+r()*150,bh=90+r()*180;const mid=Math.abs(x+bw/2-1024)<260;const H=mid?bh*.5:bh;g.fillStyle=C;g.fillRect(x,h-H,bw,H);const k=r();if(k<.4)roof(g,x+bw/2,h-H+2,bw*1.02,34,'#0a1719','#3d5e58');else if(k<.7){g.fillRect(x+20,h-H-34,34,36);g.fillRect(x+16,h-H-40,42,7);g.fillRect(x+bw-34,h-H-60,3,60);g.fillRect(x+bw-44,h-H-52,24,3);}
      wins(g,x,h-H,bw,H,['#f0b24e','#e8d48c','#6fc0b0'],.2);if(r()<.6){const sx=x+bw*.6;g.fillStyle='#b8321f';g.fillRect(sx,h-H+20,22,74);g.fillStyle='#ffd9a0';for(let i=0;i<3;i++)g.fillRect(sx+6,h-H+28+i*22,10,14);}x+=bw+r()*26;}
    g.strokeStyle='#0a1618';g.lineWidth=2.4;for(let i=0;i<4;i++){g.beginPath();g.moveTo(0,130+i*24);g.quadraticCurveTo(500,250+i*30,1024,150+i*16);g.quadraticCurveTo(1540,260+i*26,2048,120+i*26);g.stroke();}
    for(let i=0;i<17;i++){const t=i/16,x=60+t*1930,y=196+Math.sin(t*Math.PI*2)**2*70;g.strokeStyle='#0a1618';g.beginPath();g.moveTo(x,y-20);g.lineTo(x,y);g.stroke();const q=g.createRadialGradient(x,y+15,2,x,y+15,44);q.addColorStop(0,'rgba(255,110,50,.5)');q.addColorStop(1,'rgba(255,90,40,0)');g.fillStyle=q;g.fillRect(x-46,y-30,92,92);g.fillStyle='#e2492a';g.beginPath();g.ellipse(x,y+15,12,15,0,0,7);g.fill();g.fillStyle='#ffc070';g.beginPath();g.ellipse(x,y+16,5,10,0,0,7);g.fill();g.fillStyle='#1a1512';g.fillRect(x-7,y-2,14,4);g.fillRect(x-7,y+28,14,4);}});
  const floor=mk(2048,512,(g,w,h)=>{const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,'#3d534c');s.addColorStop(.12,'#33463f');s.addColorStop(1,'#101a1b');g.fillStyle=s;g.fillRect(0,0,w,h);
    const vx=w/2,vy=-330;const ys=[0,34,78,134,204,290,396,520];for(let j=0;j<7;j++)for(let i=-20;i<20;i++){const x=(q,y)=>vx+q*78*(y-vy)/330*.92;const o=j%2*.5,a=ys[j],b=ys[j+1],v=r();g.fillStyle=v<.45?`rgba(190,205,170,${v*.12})`:`rgba(0,8,10,${(v-.45)*.34})`;g.beginPath();g.moveTo(x(i+o,a),a);g.lineTo(x(i+o+1,a),a);g.lineTo(x(i+o+1,b),b);g.lineTo(x(i+o,b),b);g.closePath();g.fill();g.strokeStyle='rgba(4,12,13,.75)';g.lineWidth=1+j*.5;g.stroke();}
    const m=g.createRadialGradient(w*.55,20,10,w*.55,20,560);m.addColorStop(0,'rgba(236,233,200,.34)');m.addColorStop(1,'rgba(236,233,200,0)');g.save();g.scale(1,.55);g.fillStyle=m;g.fillRect(0,0,w,h*2);g.restore();
    for(let i=0;i<13;i++){const x=r()*w,y=40+r()*400,a=60+r()*130;g.fillStyle='rgba(170,200,180,.10)';g.beginPath();g.ellipse(x,y,a,a*.16,0,0,7);g.fill();g.fillStyle='rgba(235,120,60,.11)';g.beginPath();g.ellipse(x+20,y,a*.3,a*.06,0,0,7);g.fill();}
    g.fillStyle='#16211f';g.fillRect(0,0,w,9);g.fillStyle='#71887a';g.fillRect(0,0,w,3);});
  return{sky,far,near,floor};
}
