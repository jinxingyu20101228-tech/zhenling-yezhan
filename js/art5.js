// 阮鸣（吉他）：小人部件、吉他、音符与舞台造型
{
const glow5=(g,c,b,f)=>{g.save();g.shadowColor=c;g.shadowBlur=b;f();g.restore();};
const GB='M-31,4 C-35,-9 -30,-19 -18,-20 C-8,-21 -4,-15 4,-14 C10,-13 13,-21 24,-25 C29,-26 29,-21 25,-17 C19,-12 18,-8 20,-4 L20,5 C18,9 20,12 26,16 C29,19 26,22 21,20 C12,17 8,13 2,15 C-6,18 -10,23 -19,21 C-27,19 -30,12 -31,4Z';
// 一把自制的电吉他：不对称双角琴身、奶油护板、拨片形琴头
globalThis.gtrArt=(g,w=2)=>{
  const p=(d,c,sh,sc)=>pt(g,d,c,sh,sc,w);
  p('M16,-3.6 L74,-3 L74,3 L16,3.6Z','#5a3426','M10,0 L80,0 L80,6 L10,6Z','#341a12');for(let i=0;i<9;i++)ln(g,`M${24+i*5.6-i*i*.06},-2.6 L${24+i*5.6-i*i*.06},2.6`,'#e8dcc0',w*.35);for(const x of[32,43,54,65]){g.fillStyle='#fff3c4';g.beginPath();g.arc(x,0,1.1,0,7);g.fill();}
  p('M72,-4 L84,-11 Q94,-10 93,-3 Q92,5 80,8 L72,4Z','#ff4f9a','M70,1 L96,-1 L90,10 L70,8Z','#b01c62');for(const[x,y]of[[78,-10],[85,-13],[79,9],[86,6]]){g.fillStyle='#e8eef6';g.beginPath();g.arc(x,y,1.9,0,7);g.fill();g.strokeStyle=INK;g.lineWidth=w*.5;g.stroke();}
  p(GB,'#ff4f9a','M-40,8 Q-10,2 30,6 L30,26 L-40,26Z','#b01c62');g.save();g.clip(P2(GB));ln(g,'M-29,-4 C-29,-15 -20,-18 -12,-17 M8,-14 C12,-17 16,-21 23,-23','#ffd0e4',w*1.1);g.restore();
  p('M-11,3 C-10,-8 3,-11 13,-9 L19,-4 L19,5 L9,8 C2,13 -10,12 -11,3Z','#fff6e0','M-14,5 L22,3 L22,14 L-14,14Z','#dccba4');
  for(const x of[1,10])p(`M${x},-6 L${x+4},-6 L${x+4},6 L${x},6Z`,'#1c1420');p('M-20,-6 L-15,-6 L-15,6 L-20,6Z','#c8d2e0','M-22,0 L-12,0 L-12,8 L-22,8Z','#7c889c');
  g.fillStyle='#35e0d0';for(const[x,y]of[[-3,10],[-22,13]]){g.beginPath();g.arc(x,y,1.8,0,7);g.fill();g.strokeStyle=INK;g.lineWidth=w*.4;g.stroke();}
  for(const y of[-2,0,2])ln(g,`M-17,${y} L78,${y*.9}`,'#ffffff',w*.28);
};
ART.song={b:.9,mount:[13,-3,-.52],grip:60,held:{gover:1,gsmash:1},pz:{idle:'gidle',win:'gproud',proud:'gproud',wind:'gup'},
 torso(g){
  pt(g,'M-12,4 L-13,-24 Q-17,-42 -11,-54 L9,-56 Q16,-46 13,-26 L12,4Z','#fff4e4','M-20,-58 L-4,-58 L-4,6 L-20,6Z','#d8c0c4');ln(g,'M-1,-38 l3,5 l6,1 l-5,4 l1,6 l-5,-3 l-6,3 l2,-6 l-4,-4 l6,-1Z','#ff4f9a',2);
  // 短款机车外套，粉色里子
  pt(g,'M-15,-8 L-17,-28 Q-20,-46 -12,-56 L-4,-58 L-6,-34 L-3,-10Z','#2b2434','M-24,-60 L-11,-60 L-11,-4 L-24,-4Z','#15101c');pt(g,'M15,-10 L17,-28 Q18,-46 10,-57 L5,-58 L9,-34 L8,-11Z','#3a3146','M12,-60 L22,-60 L22,-6 L14,-6Z','#1c1626');
  ln(g,'M-4,-57 L-6,-34 L-3,-11 M5,-57 L9,-34 L8,-12','#ff4f9a',2.4);ln(g,'M-15,-13 L-4,-14 M9,-15 L15,-15','#c8d2e0',1.6);
  pt(g,'M-14,-5 L13,-6 L13,3 L-14,4Z','#1a1420',null,null,1.5);for(const x of[-10,-4,2,8]){g.fillStyle='#ffd25a';g.beginPath();g.arc(x,-1,1.5,0,7);g.fill();}
  // 琴带
  ln(g,'M-13,-50 L12,-2',INK,6.4);ln(g,'M-13,-50 L12,-2','#35c8c0',4);ln(g,'M-12,-48 L12,-3','#fff6e0',1);},
 ua(g){limb(g,15,13,30,'#2b2434','#15101c',{fold:1});ln(g,'M-7,8 L7,7','#ff4f9a',2.2);g.fillStyle='#c8d2e0';for(const x of[-5,0,5]){g.beginPath();g.arc(x,-4,1.4,0,7);g.fill();}},
 fa(g){limb(g,13,10,23,'#2b2434','#15101c');pt(g,'M-8,8 L8,7 L7,14 L-7,15Z','#ff4f9a','M-10,4 L-1,4 L-1,17 L-10,17Z','#a01e62',1.3);fist(g,24,'#ffe6da','#dd9e98',.88);ln(g,'M-5,20 L5,19','#35e0d0',2);},
 th(g){limb(g,17,13,44,'#ffe2d4','#dd9e98');pt(g,'M-10,-6 L10,-7 L10,13 L-9,15Z','#3a3146','M-13,-9 L-1,-9 L-1,18 L-13,18Z','#1c1626',1.6);ln(g,'M-9,10 L10,8','#8a7ea0',1.2);pt(g,'M-7,26 L7,25 L6,46 L-6,46Z','#1f1826','M-10,22 L-1,22 L-1,48 L-10,48Z','#0e0a14',1.3);ln(g,'M-4,32 L3,31 M-3,38 L4,37','#ffe2d4',1.6);},
 sh(g){limb(g,13,11,35,'#1f1826','#0e0a14');pt(g,'M-9,10 L9,9 L9,36 L-9,37Z','#2b2434','M-12,6 L-1,6 L-1,40 L-12,40Z','#15101c',1.6);for(const y of[16,23,30])ln(g,`M-7,${y} L8,${y-1}`,'#c8d2e0',1.8);shoe(g,38,'#2b2434','#15101c','#ff4f9a',1);},
 wb:[-38,-30,98,28],
 wp(g){gtrArt(g,2);}
};
Object.assign(CLOTH,{
 song:[{a:'head',x:-12,y:0,n:6,l:10,w:[22,7],c:'#2e2636',s:'#120c1c',b:1},{a:'head',x:-8,y:7,n:6,l:9,w:[15,5],c:'#ff4f9a',s:'#a01e62',b:1},{a:'hip',x:-9,y:-6,n:5,l:11,w:[20,24],c:'#c83258',s:'#6e1434',b:1},{a:'hip',x:-3,y:-6,n:4,l:10,w:[14,15],c:'#35c8c0',s:'#146a70',b:1}]
});
Object.assign(PZ,{
 gidle:[.05,-.04, -.42,1.52, .82,.66, .36,-.4, -.42,-.28, -5,0,0],
 gup:[-.08,-.1, -.62,2.1, .86,.74, .46,-.45, -.52,-.3, -8,-.03,0],
 gdown:[.2,.1, -.16,.72, .8,.62, .56,-.66, -.52,-.36, -13,.03,0],
 glow:[.36,.2, -.05,.42, .92,.6, 1.0,-1.0, -.86,-.2, -22,.02,0],
 gslide:[-.5,.34, -.6,1.8, .95,.8, 1.5,-.35, -.1,-1.7, -38,-.06,0],
 ghop:[-.18,-.12, -.6,1.95, .9,.85, 1.5,-1.6, .1,-1.3, 12,.08,0],
 gover:[-.34,-.12, 2.95,.35, 2.75,.4, .6,-.6, -.6,-.3, -5,0,-1.75],
 gsmash:[.9,-.45, 1.1,.1, .9,.2, 1.25,-1.5, -.9,-.65, -32,0,.72],
 gproud:[-.14,-.1, 2.6,.35, .84,.7, .3,-.14, -.34,-.12, 0,0,0]
});
const note=(g,o,c,w=7)=>{ // 连音：两个符头、两根符干、一道斜梁
  const d='M-40,34 a17,12.5 -22 1,0 1,0 M30,22 a17,12.5 -22 1,0 1,0';const heads=()=>{for(const[x,y]of[[-32,34],[36,22]]){g.save();g.translate(x,y);g.rotate(-.4);g.beginPath();g.ellipse(0,0,17,12,0,0,7);g.restore();g.fill();if(o)g.stroke();}};
  const beam='M-19,-34 L51,-48 L51,-30 L-19,-16Z';g.lineJoin='round';g.lineCap='round';
  if(o){g.strokeStyle=o;g.fillStyle=o;g.lineWidth=w*1.5;heads();ln(g,'M-17,30 L-17,-26 M50,18 L50,-40',o,w*2.1);g.lineWidth=w*1.5;g.stroke(P2(beam));}
  g.fillStyle=c;const k=o;o=null;heads();ln(g,'M-17,30 L-17,-26 M50,18 L50,-40',c,w);g.fill(P2(beam));};
const grad5=(g,a,b,c)=>{const G=g.createLinearGradient(0,-50,0,50);G.addColorStop(0,a);G.addColorStop(.5,b);G.addColorStop(1,c);return G;};
const old5=globalThis.extraSprites;
globalThis.extraSprites=add=>{old5(add);
 // 高音：青白连音
 add('nhi',-66,-64,72,58,g=>{glow5(g,'#35f0e0',16,()=>note(g,'#073a44',grad5(g,'#ffffff','#c8fff6','#3fe0d4')));},1.1);
 // 小音符：单个八分音符
 add('nsm',-26,-36,30,32,g=>{glow5(g,'#ffffff',8,()=>{const D='M6,18 L6,-26 Q10,-14 22,-10 Q24,0 16,8 Q20,-4 6,-8';ln(g,'M6,16 L6,-26','#1a0a24',9);g.fillStyle='#1a0a24';g.save();g.translate(-4,18);g.rotate(-.4);g.beginPath();g.ellipse(0,0,14,10.5,0,0,7);g.fill();g.restore();ln(g,'M6,-25 Q10,-13 20,-9 Q22,-2 17,5','#1a0a24',9);ln(g,'M6,16 L6,-26 M6,-25 Q10,-13 20,-9 Q22,-2 17,5','#ffffff',4.4);g.fillStyle='#fff';g.save();g.translate(-4,18);g.rotate(-.4);g.beginPath();g.ellipse(0,0,11,7.6,0,0,7);g.fill();g.restore();});},1.1);
 // 低音：沉甸甸的四分音符，符头里有裂光
 add('nlo',-52,-84,56,48,g=>{glow5(g,'#ff2f8c',18,()=>{ln(g,'M30,10 L30,-70','#2a0420',19);g.fillStyle='#2a0420';g.save();g.translate(-4,14);g.rotate(-.34);g.beginPath();g.ellipse(0,0,45,32,0,0,7);g.fill();g.restore();});
  ln(g,'M30,8 L30,-70','#ff5aa8',9.5);ln(g,'M28,6 L28,-68','#ffd6ea',2.6);g.save();g.translate(-4,14);g.rotate(-.34);const G=g.createRadialGradient(-12,-12,2,0,0,40);G.addColorStop(0,'#ffe0f0');G.addColorStop(.3,'#ff5aa8');G.addColorStop(1,'#7a0c5a');g.fillStyle=G;g.beginPath();g.ellipse(0,0,38,25.5,0,0,7);g.fill();g.restore();ln(g,'M-30,18 L-14,8 L-6,20 L8,4 L22,12','#fff0f8',2.6);},1.2);
 // 高音谱号（自己画的花体线条）
 add('clef',-46,-104,46,92,g=>{const D='M4,18 C-14,22 -20,2 -4,-6 C18,-14 34,8 22,28 C10,46 -28,42 -34,14 C-38,-16 -6,-36 8,-58 C20,-78 10,-98 2,-92 C-12,-82 -8,-50 -2,-18 L10,52 C14,74 -4,84 -14,74 C-20,66 -10,58 -6,66';glow5(g,'#ffd25a',16,()=>ln(g,D,'#2a1208',14));ln(g,D,'#ffd25a',7.4);ln(g,D,'#fffbe8',2.8);},1.2);
 // 四分休止符
 add('rest',-34,-84,34,84,g=>{const D='M-12,-72 L16,-36 Q-10,-14 14,12 L22,26 Q-14,14 -12,38 Q-10,52 4,66 Q-34,52 -30,26 Q-26,8 0,16 L-16,-8 Q12,-30 -12,-62Z';glow5(g,'#ffffff',22,()=>{g.lineJoin='round';g.strokeStyle='#14081c';g.lineWidth=9;g.stroke(P2(D));});fl(g,D,'#ffffff');},1.2);
 // 音箱墙的一格
 add('spk',-70,-104,70,104,g=>{LW=4;pt(g,'M-64,-98 L64,-98 L64,98 L-64,98Z','#2b2436','M10,-100 L70,-100 L70,100 L10,100Z','#17111f',4);pt(g,'M-56,-90 L56,-90 L56,-66 L-56,-66Z','#ffdca0','M-60,-78 L60,-78 L60,-60 L-60,-60Z','#b08850',2.4);for(const x of[-42,-26,-10,6]){g.fillStyle='#1c1420';g.beginPath();g.arc(x,-78,5,0,7);g.fill();}fl(g,'M34,-84 L48,-84 L48,-72 L34,-72Z','#ff4f9a');
  for(const[y,r]of[[-16,40],[62,30]]){g.fillStyle='#0c0812';g.beginPath();g.arc(0,y,r+5,0,7);g.fill();for(const[k,c]of[[1,'#4a4058'],[.84,'#2a2236'],[.66,'#3c3250'],[.34,'#ff4f9a'],[.2,'#ffd6ea']]){g.fillStyle=c;g.beginPath();g.arc(0,y,r*k,0,7);g.fill();}g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2.4;g.beginPath();g.arc(0,y,r*.92,3.5,4.9);g.stroke();}
  for(const[x,y]of[[-57,-58],[57,-58],[-57,91],[57,91]]){g.fillStyle='#c8d2e0';g.beginPath();g.arc(x,y,3,0,7);g.fill();}ln(g,'M-62,-96 L62,-96','#6a5c80',2.4);LW=2.2;},.95);
 // 头顶箭头：自己蓝、对手红，中韩各一套
 for(const[k,t,a,b]of[['mkMe','你','#4cc4ff','#0f6fd0'],['mkFoe','对手','#ff6a58','#c8201a'],['mkMeK','나','#4cc4ff','#0f6fd0'],['mkFoeK','상대','#ff6a58','#c8201a']])add(k,-34,-40,34,26,g=>{const G=g.createLinearGradient(0,-36,0,22);G.addColorStop(0,a);G.addColorStop(1,b);g.lineJoin='round';const p=P2('M-15,3 L15,3 L0,21Z');g.strokeStyle='#06121a';g.lineWidth=7;g.stroke(p);g.fillStyle=G;g.fill(p);g.strokeStyle='#ffffff';g.lineWidth=1.6;g.stroke(p);g.font='900 '+(t.length>1?27:32)+'px "PingFang SC","Apple SD Gothic Neo","Noto Sans CJK KR","Noto Sans CJK SC","Microsoft YaHei",sans-serif';g.textAlign='center';g.textBaseline='alphabetic';g.strokeStyle='#06121a';g.lineWidth=7;g.strokeText(t,0,-5);g.fillStyle='#ffffff';g.fillText(t,0,-5);g.globalCompositeOperation='source-atop';g.globalAlpha=.34;g.fillStyle=a;g.fillText(t,0,-5);},1.5);
 // 巨型吉他
 add('bgtr',-42,-34,104,34,g=>{glow5(g,'#ff4f9a',7,()=>gtrArt(g,1.5));},3.4);
};
}
