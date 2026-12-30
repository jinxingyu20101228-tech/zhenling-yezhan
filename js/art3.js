// 未来组：奚沉、裴霁、纪冥、白驰、虞绯、温时的小人部件与大型特效造型
{
const glowLn=(g,d,c,w=2.4,b=12)=>{g.save();g.shadowColor=c;g.shadowBlur=b;ln(g,d,c,w);ln(g,d,'#fff',w*.35);g.restore();};
// 作战服：m 主色 d 暗面 p 甲片 e 甲片暗面 a 发光色
const suit=o=>({b:o.b||1,
 torso(g){pt(g,'M-14,4 L-14,-24 Q-21,-44 -13,-55 L10,-57 Q20,-48 15,-26 L14,4Z',o.m,'M-24,-60 L-5,-60 L-5,6 L-24,6Z',o.d);
  pt(g,'M-15,-50 L-2,-57 L13,-54 L17,-40 L8,-30 L-8,-30 L-17,-38Z',o.p,'M-20,-60 L-4,-60 L-6,-28 L-20,-28Z',o.e,1.6);pt(g,'M-12,-14 L12,-15 L13,-5 L-13,-4Z',o.p,'M-16,-18 L-1,-18 L-1,-2 L-16,-2Z',o.e,1.4);if(o.x)o.x(g);},
 ua(g){limb(g,15,13,30,o.m,o.d);pt(g,'M-10,-8 Q0,-15 11,-8 L13,8 L0,13 L-12,8Z',o.p,'M-14,-14 L-1,-14 L-1,14 L-14,14Z',o.e,1.5);if(o.ux)o.ux(g);},
 fa(g){limb(g,13,11,23,o.m,o.d);pt(g,'M-8,4 L8,3 L7,19 L-6,20Z',o.p,'M-11,0 L-1,0 L-1,22 L-11,22Z',o.e,1.4);ln(g,'M-4,8 L5,8',o.a,2);if(o.fx)o.fx(g);else fist(g,24,o.k||o.d,o.kd||o.d,.95);},
 th(g){limb(g,18,14,44,o.m,o.d,{fold:1});ln(g,'M5,8 L6,34',o.a,1.8);},sh(g){limb(g,13,11,35,o.m,o.d);pt(g,'M-8,0 L8,-1 L7,26 L-6,28Z',o.p,'M-11,-4 L-1,-4 L-1,32 L-11,32Z',o.e,1.4);shoe(g,38,o.p,o.e,o.a,.97);}});
ART.hole={...suit({m:'#2a2036',d:'#130d1e',p:'#e9ddc8',e:'#a08a70',a:'#ff9a3c',k:'#ffe0c8',kd:'#d89a80',x(g){g.fillStyle='#08040e';g.beginPath();g.arc(-1,-43,7.4,0,7);g.fill();g.strokeStyle='#ff9a3c';g.lineWidth=2.6;g.stroke();g.strokeStyle='#fff1d6';g.lineWidth=1;g.beginPath();g.ellipse(-1,-43,11,3.4,-.3,0,7);g.stroke();}})};
ART.meteor={...suit({b:.92,m:'#f3eee6',d:'#b0a4a0',p:'#ff6a3a',e:'#a82c22',a:'#ffd25a',k:'#ffe9dc',kd:'#e0a898',x(g){ln(g,'M-10,-26 L10,-27 M-9,-21 L10,-22','#a82c22',1.8);pt(g,'M-4,-50 L4,-50 L0,-38Z','#ffd25a',null,null,1.2);}}),
 wp(g){ln(g,'M-50,0 L70,0',INK,8);ln(g,'M-50,0 L70,0','#4a4250',4.8);ln(g,'M-46,-1.4 L64,-1.4','#b8a8b8',1.2);for(const x of[-30,-8,14])ln(g,`M${x},-4 L${x},4`,'#ffd25a',2.2);pt(g,'M66,-8 L84,-18 L104,0 L84,18 L66,8Z','#ff6a3a','M66,0 L106,0 L84,20 L66,10Z','#a82c22',1.8);pt(g,'M78,-7 L88,-2 L88,2 L78,7Z','#fff3c0',null,null,1.2);pt(g,'M-50,-6 L-62,0 L-50,6Z','#ffd25a',null,null,1.3);}};
ART.dark={...suit({m:'#17152e',d:'#08071a',p:'#2c2856',e:'#15122e',a:'#8f82ff',k:'#1c1938',kd:'#0c0a1e',x(g){g.save();g.beginPath();g.rect(-18,-30,36,16);g.clip();for(const[x,y,r]of[[-8,-24,1.2],[2,-20,1.6],[9,-26,1],[-3,-17,1],[7,-17,1.3]]){g.fillStyle='#dcd8ff';g.beginPath();g.arc(x,y,r,0,7);g.fill();}g.restore();glowLn(g,'M-10,-46 L0,-38 L11,-47','#8f82ff',2);}}),
 wp(g){g.save();g.shadowColor='#7a6cff';g.shadowBlur=14;pt(g,'M2,-3 Q34,-22 66,-6 Q44,-6 30,4 Q16,10 2,5Z','#0c0a22','M2,2 L70,-4 L30,14 L2,12Z','#04030e',1.6);ln(g,'M8,-4 Q36,-19 62,-7','#a89cff',2);g.restore();}};
ART.light={...suit({m:'#f6faff',d:'#aebadc',p:'#3a48e0',e:'#1c2490',a:'#5ff0ff',k:'#ffeadc',kd:'#dca898',x(g){glowLn(g,'M-13,-46 L3,-34 L14,-44 M3,-34 L3,-16','#5ff0ff',2.4);},ux(g){pt(g,'M-12,-6 L-24,-14 L-10,-12Z','#5ff0ff',null,null,1.2);}}),
 wp(g){g.save();g.shadowColor='#5ff0ff';g.shadowBlur=18;pt(g,'M8,-4 L62,-5 L74,0 L62,4 L8,4Z','#e8feff','M8,1 L76,0 L62,6 L8,6Z','#5ff0ff',1.4);g.restore();pt(g,'M-10,-5 L10,-6 L10,6 L-10,5Z','#1c2490',null,null,1.5);}};
ART.blood={...suit({b:.92,m:'#2a0c18',d:'#12040a',p:'#f2e6ea',e:'#b08c98',a:'#ff2f5e',k:'#fff0ee',kd:'#dca4b0',x(g){pt(g,'M-1,-51 Q7,-42 -1,-34 Q-9,-42 -1,-51Z','#ff2f5e',null,null,1.3);glowLn(g,'M-1,-34 L-1,-16 M-12,-26 Q-6,-20 -1,-24 Q6,-18 12,-25','#ff2f5e',1.8);},fx(g){fist(g,24,'#fff0ee','#dca4b0',.9);for(const x of[-3,2,6])ln(g,`M${x},34 L${x+2},41`,'#ff2f5e',2.4);}})};
ART.time={...suit({b:.92,m:'#12323c',d:'#071a22',p:'#f4e8c4',e:'#b09a5c',a:'#38e8b0',k:'#fff0e6',kd:'#dcaa9c',x(g){g.fillStyle='#fffbe8';g.beginPath();g.arc(0,-43,8,0,7);g.fill();g.strokeStyle='#8a6c2a';g.lineWidth=2.2;g.stroke();ln(g,'M0,-43 L0,-49 M0,-43 L4,-41','#12323c',1.6);}}),
 wp(g){ln(g,'M-10,0 L74,0',INK,7);ln(g,'M-10,0 L74,0','#d8b04a',4);ln(g,'M-6,-1.2 L70,-1.2','#fff0b8',1.2);pt(g,'M58,-9 L92,0 L58,9 L66,0Z','#38e8b0','M58,0 L94,0 L58,11Z','#0c8a70',1.6);g.strokeStyle=INK;g.lineWidth=6;g.beginPath();g.arc(-20,0,10,0,7);g.stroke();g.strokeStyle='#d8b04a';g.lineWidth=3;g.stroke();}};
Object.assign(CLOTH,{
 hole:[{a:'hip',x:-9,y:-6,n:6,l:13,w:[24,40],c:'#2a2036',s:'#130d1e',b:1},{a:'hip',x:6,y:-6,n:4,l:12,w:[16,22],c:'#ff9a3c',s:'#a84c18'}],
 meteor:[{a:'head',x:-12,y:-4,n:9,l:12,w:[16,4],c:'#ff8a4a',s:'#b83420',b:1},{a:'hip',x:-9,y:-7,n:5,l:12,w:[20,30],c:'#ff6a3a',s:'#a82c22',b:1}],
 dark:[{a:'neck',x:-10,y:2,n:9,l:13,w:[22,44],c:'#0e0c24',s:'#050414',b:1},{a:'neck',x:-12,y:6,n:7,l:12,w:[10,14],c:'#2c2670',s:'#120e34',b:1}],
 light:[{a:'neck',x:-10,y:4,n:9,l:12,w:[8,2],c:'#5ff0ff',s:'#3a48e0',b:1},{a:'neck',x:-12,y:9,n:8,l:12,w:[8,2],c:'#eafcff',s:'#8fb8ff',b:1}],
 blood:[{a:'head',x:-12,y:6,n:9,l:12,w:[18,6],c:'#f4e8ec',s:'#b894a4',b:1},{a:'hip',x:-9,y:-7,n:6,l:13,w:[22,36],c:'#5a0420',s:'#28020e',b:1},{a:'hip',x:6,y:-7,n:4,l:12,w:[16,20],c:'#ff2f5e',s:'#8a1030'}],
 time:[{a:'head',x:-12,y:4,n:6,l:11,w:[18,8],c:'#e8d8a0',s:'#a88c50',b:1},{a:'hip',x:-9,y:-7,n:6,l:13,w:[22,34],c:'#12323c',s:'#071a22',b:1},{a:'hip',x:6,y:-7,n:4,l:12,w:[15,19],c:'#38e8b0',s:'#0c7a64'}]
});
// —— 特效造型 ——
const old=globalThis.extraSprites;
globalThis.extraSprites=add=>{old(add);
  // —— 符咒：唤龙符的龙（头、身节、爪、尾）与爆炎符的炸弹 ——
  const DI='#0c2026',jade=(g,x0,y0,x1,y1)=>{const G=g.createLinearGradient(x0,y0,x1,y1);G.addColorStop(0,'#eafff4');G.addColorStop(.34,'#7fe6cf');G.addColorStop(.7,'#1f9a94');G.addColorStop(1,'#0e4a5c');return G;},gold=(g,x0,y0,x1,y1)=>{const G=g.createLinearGradient(x0,y0,x1,y1);G.addColorStop(0,'#fff6cf');G.addColorStop(.5,'#f0b840');G.addColorStop(1,'#a3521a');return G;},shp=(g,d,f,w=4)=>{const p=new Path2D(d);g.lineJoin='round';g.strokeStyle=DI;g.lineWidth=w;g.stroke(p);g.fillStyle=f;g.fill(p);return p;};
  add('dgH',-120,-112,132,84,g=>{
    // 鬃毛：向后飘的火焰形
    for(const[d,c]of[['M-6,-34 C-40,-66 -76,-62 -112,-82 C-94,-52 -84,-44 -62,-34 C-86,-36 -100,-30 -116,-34 C-96,-12 -78,-6 -56,-8 C-78,0 -88,8 -108,10 C-84,26 -62,24 -40,16 C-56,30 -64,40 -80,48 C-50,50 -26,40 -4,20Z','#c8371f'],['M0,-30 C-30,-50 -56,-50 -80,-60 C-66,-40 -56,-34 -40,-28 C-60,-26 -70,-20 -84,-20 C-66,-6 -50,-2 -34,-4 C-50,6 -56,12 -70,18 C-48,24 -26,18 -2,10Z','#ffb23e']])shp(g,d,c,c==='#c8371f'?4.5:.1);
    // 角
    shp(g,'M2,-36 C-10,-58 -34,-72 -52,-104 C-26,-92 -14,-82 -6,-70 C-10,-84 -8,-94 -12,-108 C6,-90 12,-62 18,-40Z',gold(g,0,-108,0,-36));
    // 下颌
    shp(g,'M2,14 C22,30 48,42 78,44 C92,46 100,38 98,30 C80,30 58,20 44,8 L10,2Z',jade(g,0,2,0,50));
    g.fillStyle='#7a1626';g.fill(new Path2D('M22,6 C44,14 62,24 92,30 L104,10 C76,12 50,6 30,-2Z'));
    shp(g,'M50,20 C66,14 86,20 108,30 C92,32 74,32 50,20Z','#ff5b5b',2.4);
    // 上颌与头
    const p=shp(g,'M-20,-26 C-6,-48 26,-52 42,-40 C56,-46 66,-36 70,-28 C86,-30 98,-32 110,-30 C126,-28 130,-12 120,-2 C108,8 92,6 76,8 C56,8 42,2 30,4 C18,14 4,20 -10,16 C-26,10 -30,-8 -20,-26Z',jade(g,0,-50,0,20));
    g.save();g.clip(p);g.strokeStyle='rgba(8,60,72,.55)';g.lineWidth=2;for(const[x,y]of[[-12,-14],[0,-24],[2,-6],[14,-16],[-8,4],[12,2]]){g.beginPath();g.arc(x,y,9,-1.2,1.4);g.stroke();}g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=3.4;g.stroke(new Path2D('M-14,-30 C0,-44 24,-46 40,-35 M74,-23 C88,-26 100,-27 112,-24'));g.restore();
    // 牙、鼻、眼、眉
    g.fillStyle='#fffbe8';g.strokeStyle=DI;g.lineWidth=2;for(const d of['M112,0 L108,20 L98,4Z','M92,6 L88,18 L80,7Z','M72,7 L68,16 L62,6Z','M84,42 L88,26 L94,39Z','M66,38 L70,24 L76,41Z']){const q=new Path2D(d);g.stroke(q);g.fill(q);}
    g.fillStyle='#0c2026';g.beginPath();g.ellipse(114,-19,5,3.4,-.5,0,7);g.fill();
    g.save();g.shadowColor='#ffe27a';g.shadowBlur=16;g.fillStyle='#fff3b0';g.fill(new Path2D('M30,-26 C40,-36 54,-32 58,-22 C48,-18 38,-18 30,-26Z'));g.restore();g.fillStyle='#8a1420';g.beginPath();g.ellipse(47,-25,3,6,0,0,7);g.fill();
    shp(g,'M22,-34 C36,-50 56,-44 66,-30 C52,-34 38,-32 22,-26Z',gold(g,0,-48,0,-26),3);
    // 须
    g.lineCap='round';for(const[d,w]of[['M104,2 C90,34 40,70 -20,66','#ffcf5a'],['M108,-30 C96,-66 60,-84 24,-84','#ffcf5a']]){g.strokeStyle=DI;g.lineWidth=7;g.stroke(new Path2D(d));g.strokeStyle=w;g.lineWidth=3.6;g.stroke(new Path2D(d));}
  },1.5);
  add('dgB',-46,-56,46,46,g=>{shp(g,'M-18,-32 C-14,-46 -4,-52 14,-54 C10,-44 14,-38 20,-30Z','#e0482a',3.6);const p=shp(g,'M-42,0 C-42,-26 -22,-36 0,-36 C24,-36 42,-24 42,0 C42,26 24,38 0,38 C-24,38 -42,26 -42,0Z',jade(g,0,-36,0,38));g.save();g.clip(p);g.fillStyle='#ffe9b0';g.fill(new Path2D('M-46,18 C-20,28 20,28 46,18 L46,46 L-46,46Z'));g.strokeStyle='rgba(150,84,24,.6)';g.lineWidth=2;for(const x of[-22,-4,14,32])g.stroke(new Path2D(`M${x},22 L${x-6},42`));g.strokeStyle='rgba(8,60,72,.5)';for(let y=0;y<3;y++)for(let x=0;x<5;x++){g.beginPath();g.arc(-40+x*18+(y%2)*9,-20+y*13,10,-1.1,1.5);g.stroke();}g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=3;g.stroke(new Path2D('M-28,-24 C-12,-32 12,-32 28,-22'));g.restore();},1.3);
  add('dgC',-30,-22,56,54,g=>{shp(g,'M-22,-14 C-8,-22 10,-16 16,-2 C22,8 26,14 34,18 L28,30 C12,26 4,18 -2,8 C-10,6 -20,0 -22,-14Z',jade(g,0,-20,0,30));for(const d of['M24,18 C38,14 48,18 54,28 C44,26 36,28 28,30Z','M26,24 C38,28 42,36 42,48 C34,40 26,36 20,32Z','M20,26 C22,38 18,46 10,52 C12,42 10,34 12,26Z'])shp(g,d,gold(g,0,14,0,52),3);},1.3);
  add('dgT',-96,-46,30,46,g=>{shp(g,'M26,-14 C-6,-14 -20,-10 -34,-6 C-48,-30 -70,-38 -92,-42 C-84,-22 -78,-14 -66,-6 C-78,-2 -86,2 -94,4 C-82,10 -76,12 -66,10 C-76,20 -82,28 -84,42 C-62,34 -46,24 -34,8 C-20,12 -6,14 26,14Z','#e0482a');shp(g,'M28,-12 C0,-11 -16,-7 -40,1 C-16,8 0,11 28,12Z',jade(g,0,-12,0,14),2);},1.3);
  add('zbom',-46,-72,46,44,g=>{g.lineCap='round';g.strokeStyle=DI;g.lineWidth=8;const w='M4,-34 C6,-50 18,-52 24,-64';g.stroke(new Path2D(w));g.strokeStyle='#d8b070';g.lineWidth=4;g.stroke(new Path2D(w));shp(g,'M-10,-44 L14,-44 L16,-30 L-12,-30Z','#7a5a2a',4);const G=g.createRadialGradient(-12,-12,4,0,4,42);G.addColorStop(0,'#8a93a8');G.addColorStop(.35,'#3a4256');G.addColorStop(1,'#10131e');const p=new Path2D('M0,-34 A38,38 0 1 1 -.1,-34Z');g.strokeStyle=DI;g.lineWidth=5;g.stroke(p);g.fillStyle=G;g.fill(p);
    shp(g,'M-13,-18 L15,-20 L17,28 L-11,30Z','#ffe08a',3);g.strokeStyle='#c8281a';g.lineWidth=4;g.stroke(new Path2D('M2,-12 L3,22 M-6,-4 L10,-5 M-5,6 L11,5 M-4,16 C2,10 6,12 10,20'));g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.ellipse(-20,-10,5,10,.5,0,7);g.fill();},1.4);

 // 陨石：迎风面烧红，表面有坑
 add('mrock',-120,-104,120,104,g=>{const d='M108,-6 Q104,58 44,88 Q-20,104 -70,72 Q-116,34 -104,-22 Q-88,-78 -30,-92 Q48,-104 92,-60Z';const G=g.createLinearGradient(-100,-40,110,40);G.addColorStop(0,'#1c0e16');G.addColorStop(.5,'#4a2028');G.addColorStop(.8,'#c8401c');G.addColorStop(1,'#ffc04a');g.fillStyle=G;g.fill(P2(d));g.save();g.clip(P2(d));for(const[x,y,r]of[[-50,-30,24],[-10,38,30],[-70,30,14],[30,-46,18],[46,30,12],[-20,-66,12]]){g.fillStyle='rgba(12,4,10,.6)';g.beginPath();g.ellipse(x,y,r,r*.8,.3,0,7);g.fill();g.strokeStyle='rgba(255,140,70,.55)';g.lineWidth=2.6;g.beginPath();g.ellipse(x+2,y+2,r,r*.8,.3,-.6,1.9);g.stroke();}g.restore();ln(g,'M96,-40 Q70,-20 78,8 Q58,26 70,60 M40,-86 Q34,-60 50,-40','#ffe08a',3.4);g.strokeStyle=INK;g.lineWidth=5;g.stroke(P2(d));},1.5);
 // 轨道炮台
 add('orbit',-110,-60,110,60,g=>{for(const k of[-1,1]){pt(g,`M${k*30},-20 L${k*104},-30 L${k*104},24 L${k*30},18Z`,'#2a3a8a','M-120,0 L120,0 L120,40 L-120,40Z','#141c50',2.4);for(const x of[50,70,88])ln(g,`M${k*x},-24 L${k*x},20`,'#7a9aff',1.6);}pt(g,'M-30,-30 L30,-30 L34,22 L14,44 L-14,44 L-34,22Z','#f3eee6','M0,-32 L40,-32 L40,50 L0,50Z','#b0a4a0',2.6);pt(g,'M-12,40 L12,40 L8,58 L-8,58Z','#ff6a3a',null,null,2);g.fillStyle='#ffd25a';g.beginPath();g.arc(0,-2,11,0,7);g.fill();g.strokeStyle=INK;g.lineWidth=2.6;g.stroke();},1.5);
 // 钟面与指针
 add('dial',-130,-130,130,130,g=>{const G=g.createRadialGradient(0,0,20,0,0,124);G.addColorStop(0,'rgba(255,251,232,.94)');G.addColorStop(1,'rgba(216,236,206,.86)');g.fillStyle=G;g.beginPath();g.arc(0,0,122,0,7);g.fill();for(const[r,w,c]of[[122,9,'#6a5220'],[122,4,'#f0cc68'],[104,2,'#0c6a5c'],[62,1.6,'#0c6a5c']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(0,0,r,0,7);g.stroke();}for(let i=0;i<60;i++){const a=i*.10472,q=i%5?98:88;ln(g,`M${Math.cos(a)*q},${Math.sin(a)*q} L${Math.cos(a)*103},${Math.sin(a)*103}`,'#12323c',i%5?1.6:4.6);}for(let i=0;i<12;i++){g.save();g.rotate(i*.5236);fl(g,'M0,-80 L4,-70 L0,-60 L-4,-70Z','#0c8a70');g.restore();}},1.6);
 add('hand1',-14,-14,118,14,g=>{fl(g,'M-10,-4 L70,-6 L76,-13 L116,0 L76,13 L70,6 L-10,4Z','#12323c');ln(g,'M0,0 L70,0','#38e8b0',2.4);g.fillStyle='#f0cc68';g.beginPath();g.arc(0,0,8,0,7);g.fill();},1.6);
 add('gear',-70,-70,70,70,g=>{let d='';for(let i=0;i<48;i++){const a=i*TAU/48,r=(i%4<2)?66:52;d+=(i?'L':'M')+(Math.cos(a)*r).toFixed(1)+','+(Math.sin(a)*r).toFixed(1);}d+='Z';const G=g.createLinearGradient(-60,-60,60,60);G.addColorStop(0,'#fff0b8');G.addColorStop(.5,'#d8b04a');G.addColorStop(1,'#7a5a1c');g.fillStyle=G;g.fill(P2(d));g.strokeStyle=INK;g.lineWidth=4;g.stroke(P2(d));g.globalCompositeOperation='destination-out';for(let i=0;i<5;i++){g.beginPath();g.arc(Math.cos(i*1.257)*29,Math.sin(i*1.257)*29,11,0,7);g.fill();}g.globalCompositeOperation='source-over';g.fillStyle='#0c6a5c';g.beginPath();g.arc(0,0,11,0,7);g.fill();g.strokeStyle='#fff0b8';g.lineWidth=3;g.stroke();},1.5);
 // 纳米蝠：由折片拼成
 add('nbat',-66,-36,66,34,g=>{for(const k of[-1,1]){pt(g,`M0,-6 L${k*24},-28 L${k*62},-20 L${k*48},-4 L${k*50},14 L${k*32},4 L${k*24},22 L${k*10},8 L0,14Z`,'#8a0c30',`M0,0 L${k*66},0 L${k*50},30 L0,30Z`,'#3c0416',2);ln(g,`M${k*4},-2 L${k*24},-26 L${k*46},-6 M${k*24},-26 L${k*28},4`,'#ff6a8a',1.6);}pt(g,'M-7,-16 L-4,-24 L0,-17 L4,-24 L7,-16 L6,10 L0,18 L-6,10Z','#1c040c',null,null,1.8);g.fillStyle='#ffe0e6';for(const x of[-3,3]){g.beginPath();g.arc(x,-9,1.7,0,7);g.fill();}},1.6);
 // 血茧
 add('cocoon',-90,-150,90,150,g=>{const d='M0,-146 Q70,-110 82,0 Q74,104 0,146 Q-74,104 -82,0 Q-70,-110 0,-146Z';const G=g.createLinearGradient(-80,-100,80,120);G.addColorStop(0,'rgba(255,90,120,.95)');G.addColorStop(.5,'rgba(150,10,44,.96)');G.addColorStop(1,'rgba(50,2,18,.98)');g.fillStyle=G;g.fill(P2(d));g.save();g.clip(P2(d));for(let i=0;i<9;i++){const y=-130+i*32;ln(g,`M-90,${y+20} Q-20,${y-14} 90,${y+24}`,i%2?'#ff8aa4':'#3c0416',i%2?3:5);}g.restore();ln(g,'M-52,-60 Q-64,0 -46,66','rgba(255,220,228,.8)',5);g.strokeStyle='#1c040c';g.lineWidth=5;g.stroke(P2(d));},1.3);
 // 棱镜
 add('prism',-90,-90,90,74,g=>{const G=g.createLinearGradient(-60,-60,70,70);G.addColorStop(0,'rgba(255,255,255,.96)');G.addColorStop(.5,'rgba(150,235,255,.72)');G.addColorStop(1,'rgba(90,110,255,.85)');g.fillStyle=G;g.fill(P2('M0,-84 L84,66 L-84,66Z'));fl(g,'M0,-84 L20,20 L84,66Z','rgba(58,72,224,.5)');fl(g,'M0,-84 L20,20 L-84,66Z','rgba(255,255,255,.35)');ln(g,'M0,-84 L20,20 L84,66 M20,20 L-84,66','#ffffff',2.6);g.strokeStyle='#1c2490';g.lineWidth=4.6;g.lineJoin='round';g.stroke(P2('M0,-84 L84,66 L-84,66Z'));},1.5);
 // 暗物质探针（八面体）
 add('shardk',-46,-84,46,84,g=>{pt(g,'M0,-80 L40,-6 L0,80 L-40,-6Z','#241f58','M0,-82 L44,-6 L0,82 L4,-4Z','#0b0924',3);ln(g,'M0,-80 L4,-4 L0,80 M-40,-6 L4,-4 L40,-6','#8f82ff',2.4);fl(g,'M-28,-10 L-4,-58 L-2,-10Z','rgba(200,192,255,.5)');},1.4);
};
}
