// 晏星（弓）、霍凛（长枪）：小人部件、武器与大型特效造型
{
const glow4=(g,d,c,w=2.4,b=12)=>{g.save();g.shadowColor=c;g.shadowBlur=b;ln(g,d,c,w);ln(g,d,'#fff',w*.35);g.restore();};
const star5=(g,x,y,r,c,k=.42)=>{const p=new Path2D();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*k:r;p[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q);}p.closePath();g.fillStyle=c;g.fill(p);return p;};
// —— 晏星：深蓝短袍、月白箭袖、金星扣，背一筒星箭 ——
ART.star={b:.92,
 torso(g){
  // 箭筒
  g.save();g.translate(-13,-30);g.rotate(-.42);pt(g,'M-7,-34 L7,-34 L6,30 L-6,30Z','#4a3a2a','M-9,-36 L-1,-36 L-1,32 L-9,32Z','#2a1e16',1.8);ln(g,'M-7,-26 L7,-26 M-6,18 L6,18','#ffd76a',2.4);for(const x of[-4,0,4]){ln(g,`M${x},-34 L${x*1.2},-50`,'#e8e4ff',1.6);pt(g,`M${x*1.2-3},-44 L${x*1.2},-56 L${x*1.2+3},-44Z`,'#ffec70',null,null,1);}g.restore();
  pt(g,'M-14,4 L-15,-24 Q-21,-44 -13,-55 L10,-57 Q20,-48 15,-26 L14,4Z','#3346b4','M-24,-60 L-5,-60 L-5,6 L-24,6Z','#1c2670');
  pt(g,'M-3,-56 L9,-57 L4,-36 L12,-14 L2,-14 L-4,-34Z','#f4f2ff',null,null,1.4);ln(g,'M-11,-54 L3,-36 L13,-50','#ffd76a',2.6);
  pt(g,'M-15,-14 L14,-16 L14,-6 L-15,-4Z','#f0c24a','M-18,-18 L-2,-18 L-2,-2 L-18,-2Z','#a8781e',1.4);star5(g,2,-10,6,'#fffbe0');
  ln(g,'M-17,-48 L14,-8','#4a3a2a',3.4);ln(g,'M-17,-48 L14,-8','#c8a468',1.2);},
 ua(g){limb(g,15,14,30,'#f4f2ff','#b4b0dc',{fold:1});pt(g,'M-10,-8 Q0,-15 11,-8 L12,6 L0,11 L-11,6Z','#3346b4','M-14,-14 L-1,-14 L-1,14 L-14,14Z','#1c2670',1.5);ln(g,'M-10,5 L0,9.5 L11,5','#ffd76a',1.8);},
 fa(g){limb(g,14,10,23,'#f4f2ff','#b4b0dc');pt(g,'M-7,8 L7,7 L6,22 L-5,23Z','#2a3890','M-10,4 L-1,4 L-1,25 L-10,25Z','#161e58',1.4);ln(g,'M-6,11 L6,10 M-5,18 L6,17','#ffd76a',1.6);fist(g,24,'#ffe9dc','#dba494',.9);},
 th(g){limb(g,17,13,44,'#232c6e','#121844',{fold:1});},
 sh(g){limb(g,13,10,35,'#f4f2ff','#a8a4d4');ln(g,'M-7,4 L7,3','#ffd76a',2.6);ln(g,'M0,4 L0,32','#8a86c0',1.4);shoe(g,38,'#f4f2ff','#a8a4d4','#ffd76a',.92);},
 // 星弓：弓臂竖直，握把在手里，弓腹朝前
 wb:[-34,-78,30,78],
 wp(g){const limbD=k=>`M2,${k*6} C14,${k*20} 22,${k*40} 8,${k*58} C4,${k*64} -4,${k*68} -14,${k*72}`;ln(g,'M-13,-71 L-13,71','#fffbe0',1.3);for(const k of[-1,1]){ln(g,limbD(k),INK,9);ln(g,limbD(k),'#2f42b0',5.6);ln(g,limbD(k),'#8fa2ff',1.6);g.save();g.shadowColor='#ffec70';g.shadowBlur=10;star5(g,11,k*46,6.5,'#ffec70');star5(g,-14,k*71,5,'#fffbe0');g.restore();}
  pt(g,'M-4,-9 L7,-9 L8,9 L-4,9Z','#f0c24a','M-6,0 L10,0 L10,11 L-6,11Z','#a8781e',1.8);}
};
// —— 霍凛：苍蓝札甲、白裘领、霜纹长枪 ——
ART.frost={b:1.03,
 torso(g){pt(g,'M-16,4 L-17,-26 Q-22,-46 -14,-56 L11,-58 Q21,-49 17,-27 L15,4Z','#2f5fa8','M-26,-62 L-5,-62 L-5,6 L-26,6Z','#183468');
  for(let i=0;i<4;i++){const y=-38+i*9;ln(g,`M-17,${y} Q0,${y+5} 16,${y-1}`,INK,2.2);ln(g,`M-16,${y+1.5} Q0,${y+6.5} 15,${y+.5}`,'#a8d2ff',1);for(let x=-12;x<14;x+=6)ln(g,`M${x},${y+3} L${x},${y+9}`,'#183468',1.1);}
  pt(g,'M-10,-46 Q0,-40 10,-47 L8,-30 L0,-24 L-8,-30Z','#e4eefc','M-12,-48 L-1,-48 L-1,-22 L-12,-22Z','#9ab4d8',1.5);glow4(g,'M0,-42 L0,-29 M-5,-38 L5,-33 M5,-38 L-5,-33','#8fd0ff',1.8,8);
  pt(g,'M-22,-48 L-19,-60 L-13,-55 L-9,-65 L-3,-58 L3,-66 L8,-58 L15,-63 L17,-54 L23,-52 L17,-45 L9,-50 L1,-45 L-7,-50 L-14,-43Z','#ffffff','M-24,-52 L-6,-54 L-8,-42 L-22,-42Z','#b8cce4',1.8);
  pt(g,'M-17,-6 L15,-8 L15,2 L-17,3Z','#4a5670','M-19,-10 L-3,-10 L-3,5 L-19,5Z','#252e44',1.5);pt(g,'M-4,-8 L5,-8 L6,2 L-4,2Z','#e4eefc',null,null,1.3);},
 ua(g){limb(g,16,14,30,'#28406e','#142444',{fold:1});pt(g,'M-13,-9 Q0,-18 13,-9 L15,4 L0,9 L-14,4Z','#3f74c4','M-16,-18 L-1,-18 L-1,12 L-16,12Z','#1c3c78',1.8);pt(g,'M-12,3 L0,8 L13,3 L13,13 L0,18 L-11,13Z','#e4eefc','M-14,2 L-1,2 L-1,20 L-14,20Z','#9ab4d8',1.5);},
 fa(g){limb(g,14,12,24,'#28406e','#142444');pt(g,'M-9,3 L9,2 L8,21 L-7,22Z','#3f74c4','M-12,-1 L-1,-1 L-1,24 L-12,24Z','#1c3c78',1.6);ln(g,'M-7,8 L8,7 M-7,15 L7,14','#cfe6ff',1.6);fist(g,25,'#3a4a68','#1e2840',1.02);},
 th(g){limb(g,19,15,44,'#28406e','#142444',{fold:1});pt(g,'M-9,2 L10,1 L10,24 L0,29 L-8,24Z','#3f74c4','M-12,-2 L-1,-2 L-1,32 L-12,32Z','#1c3c78',1.6);},
 sh(g){limb(g,14,12,35,'#3a4a68','#1e2840');pt(g,'M-9,-3 L9,-4 L8,26 L0,31 L-7,27Z','#e4eefc','M-12,-6 L-1,-6 L-1,33 L-12,33Z','#9ab4d8',1.6);shoe(g,38,'#3a4a68','#1e2840','#cfe6ff',1.02);},
 // 霜纹长枪
 wb:[-92,-26,146,30],
 wp(g){ln(g,'M-84,0 L98,0',INK,8);ln(g,'M-84,0 L98,0','#34405c',4.8);ln(g,'M-80,-1.5 L94,-1.5','#9ab4d8',1.3);for(const x of[-60,-22,16,54])ln(g,`M${x},-3.5 L${x},3.5`,'#cfe6ff',2.4);
  for(const[x,y]of[[78,20],[84,24],[90,22],[72,15]])ln(g,`M92,2 Q${x+4},${y*.5} ${x},${y}`,'#eaf6ff',2.6);
  g.save();g.shadowColor='#8fd0ff';g.shadowBlur=12;pt(g,'M96,-6 L104,-15 L118,-9 L143,0 L118,9 L104,15 L96,6Z','#f4fbff','M94,0 L145,0 L118,11 L104,17 L94,8Z','#86b8ec',2);g.restore();ln(g,'M102,0 L138,0','#4a86d0',1.5);pt(g,'M90,-7 L99,-7 L99,7 L90,7Z','#4a86d0',null,null,1.5);pt(g,'M-84,-5 L-91,0 L-84,5Z','#cfe6ff',null,null,1.5);}
};
// —— 燕归：炭灰短外套、朱红长围巾、腰间一圈燕尾镖 ——
// 燕尾镖：三片弯刃围着一个环，像三只首尾相接的燕子
const swal=(g,r,c=['#f4f8fb','#8c9aa8'],w=3)=>{for(let i=0;i<3;i++){g.save();g.rotate(i*2.0944);const p=new Path2D(`M${-r*.12},${-r*.2} C${r*.1},${-r*.62} ${r*.42},${-r*.92} ${r*.96},${-r*.98} C${r*.66},${-r*.78} ${r*.52},${-r*.56} ${r*.5},${-r*.34} C${r*.42},${-r*.44} ${r*.3},${-r*.4} ${r*.2},${-r*.1}Z`),G=g.createLinearGradient(0,-r,r*.5,0);G.addColorStop(0,'#ffffff');G.addColorStop(.45,c[0]);G.addColorStop(1,c[1]);g.lineJoin='round';g.strokeStyle='#15101a';g.lineWidth=w;g.stroke(p);g.fillStyle=G;g.fill(p);g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=w*.4;g.stroke(new Path2D(`M${r*.02},${-r*.36} C${r*.2},${-r*.68} ${r*.46},${-r*.86} ${r*.82},${-r*.94}`));g.restore();}g.fillStyle='#15101a';g.beginPath();g.arc(0,0,r*.3,0,7);g.fill();g.fillStyle='#c8202e';g.beginPath();g.arc(0,0,r*.23,0,7);g.fill();g.fillStyle='#15101a';g.beginPath();g.arc(0,0,r*.11,0,7);g.fill();};
ART.dart={b:.92,
 torso(g){pt(g,'M-14,4 L-15,-24 Q-20,-44 -13,-55 L10,-57 Q19,-48 15,-26 L14,4Z','#343844','M-24,-60 L-5,-60 L-5,6 L-24,6Z','#1b1d26');
  pt(g,'M-4,-57 L8,-58 L6,-30 L10,2 L0,2 L-3,-30Z','#e9e4dc','M-6,-60 L1,-60 L0,4 L-6,4Z','#b4aca4',1.4);ln(g,'M-4,-54 L-3,-30 L0,2 M8,-55 L6,-30 L10,2','#c8202e',1.8);
  ln(g,'M-15,-14 L14,-20','#6a4a34',5);ln(g,'M-15,-14 L14,-20','#a87a54',1.6);for(const[x,y]of[[-9,-15],[0,-17],[9,-19]]){g.save();g.translate(x,y);g.rotate(x);swal(g,6.5,['#e4ecf2','#8c9aa8'],1.2);g.restore();}
  // 围巾
  pt(g,'M-17,-46 Q-14,-64 0,-64 Q14,-65 17,-52 Q10,-42 0,-42 Q-10,-40 -17,-46Z','#d8283a','M-20,-66 L-5,-66 L-6,-38 L-20,-40Z','#8a1222',1.8);ln(g,'M-12,-53 Q0,-47 14,-55 M-10,-47 Q0,-43 10,-48','#8a1222',1.3);},
 ua(g){limb(g,15,14,30,'#343844','#1b1d26',{fold:1});ln(g,'M-7,20 L7,18','#c8202e',3);},
 fa(g){limb(g,13,11,23,'#343844','#1b1d26');pt(g,'M-7,10 L7,9 L6,22 L-6,23Z','#e9e4dc','M-10,6 L-1,6 L-1,25 L-10,25Z','#b4aca4',1.3);ln(g,'M-6,13 L6,12 M-6,18 L6,17','#8a8078',1.2);fist(g,24,'#ffe2cc','#d89c84',.92);ln(g,'M-5,27 L5,26','#15101a',3);},
 th(g){limb(g,18,14,44,'#4a4650','#2a2832',{fold:1});pt(g,'M-8,14 L4,13 L4,28 L-7,29Z','#343844',null,null,1.4);},
 sh(g){limb(g,13,10,35,'#4a4650','#2a2832');for(const y of[6,13,20,27])ln(g,`M-7,${y} L7,${y-2}`,'#e9e4dc',2.6);shoe(g,38,'#c8202e','#7a1020','#f4f0ea',.94);},
 wb:[-26,-26,30,26],
 wp(g){g.save();g.translate(4,0);swal(g,23,['#f4f8fb','#8c9aa8'],2.6);g.restore();}
};
Object.assign(CLOTH,{
 dart:[{a:'neck',x:-11,y:4,n:10,l:12,w:[15,9],c:'#d8283a',s:'#8a1222',b:1},{a:'neck',x:-9,y:8,n:8,l:12,w:[12,7],c:'#e8485a',s:'#9a1a2c',b:1},{a:'hip',x:-11,y:-7,n:5,l:12,w:[15,5],c:'#343844',s:'#1b1d26',b:1},{a:'hip',x:-3,y:-7,n:5,l:12,w:[15,5],c:'#2a2d38',s:'#15171e',b:1}],
 star:[{a:'head',x:-13,y:-6,n:10,l:12,w:[17,5],c:'#34429a',s:'#161c4c',b:1},{a:'hip',x:-9,y:-7,n:6,l:13,w:[22,38],c:'#3346b4',s:'#1c2670',b:1},{a:'hip',x:6,y:-7,n:5,l:12,w:[17,24],c:'#f4f2ff',s:'#a8a4d4'},{a:'neck',x:-10,y:5,n:8,l:12,w:[8,3],c:'#ffd76a',s:'#a8781e',b:1}],
 frost:[{a:'neck',x:-11,y:3,n:9,l:13,w:[26,46],c:'#21427c',s:'#10234a',b:1},{a:'head',x:-12,y:10,n:7,l:11,w:[14,5],c:'#3a4766',s:'#161d33',b:1},{a:'hip',x:-9,y:-6,n:5,l:13,w:[22,30],c:'#2f5fa8',s:'#183468',b:1},{a:'hip',x:6,y:-6,n:4,l:13,w:[16,21],c:'#e4eefc',s:'#9ab4d8'}]
});
const old4=globalThis.extraSprites;
globalThis.extraSprites=add=>{old4(add);
 add('fdart',-60,-60,60,60,g=>{g.save();g.shadowColor='#ffffff';g.shadowBlur=8;swal(g,56,['#eef4f8','#8494a4'],4.4);g.restore();},1.1);
 // 星箭：朝右飞
 add('sarw',-84,-20,92,20,g=>{g.save();g.shadowColor='#ffec70';g.shadowBlur=14;ln(g,'M-70,0 L58,0','#2b3aa8',5.5);ln(g,'M-70,0 L58,0','#fff7c0',2.8);pt(g,'M50,-11 L88,0 L50,11 L60,0Z','#fffbe0','M50,0 L90,0 L50,13Z','#ffd23f',1.8);g.restore();for(const k of[-1,1])pt(g,`M-46,0 L-58,${k*14} L-80,${k*16} L-68,0Z`,k<0?'#8fa2ff':'#4a5cd0',null,null,1.6);},1.6);
 // 大星弓
 add('sbow',-70,-215,92,215,g=>{ln(g,'M-52,-196 L-52,196','#fffbe0',2.6);for(const k of[-1,1]){const d=`M10,${k*16} C54,${k*56} 84,${k*112} 34,${k*158} C16,${k*176} -20,${k*186} -54,${k*198}`;ln(g,d,INK,26);ln(g,d,'#2f42b0',18);ln(g,d,'#1c2670',7);g.save();g.translate(-3,-3);ln(g,d,'#9fb0ff',3.4);g.restore();g.save();g.shadowColor='#ffec70';g.shadowBlur=20;for(const[x,y,r]of[[30,48,10],[58,96,14],[44,146,11],[-6,182,9]])star5(g,x,k*y,r,'#ffec70');g.restore();}
  g.save();g.shadowColor='#ffec70';g.shadowBlur=18;pt(g,'M0,-24 L22,-24 L26,0 L22,24 L0,24 L-6,0Z','#f0c24a','M-8,0 L30,0 L30,28 L-8,28Z','#a8781e',3);star5(g,10,0,13,'#fffbe0');g.restore();},1.3);
 add('star5',-50,-50,50,50,g=>{g.save();g.shadowColor='#ffec70';g.shadowBlur=14;star5(g,0,0,40,'#ffd23f');star5(g,0,0,28,'#fffbe0');g.restore();},1);
 // 冰棘：一簇晶柱，从地里长出
 const ice=(g,d,sh,hi,w=3)=>{const p=P2(d);const G=g.createLinearGradient(-20,-200,30,0);G.addColorStop(0,'#ffffff');G.addColorStop(.35,'#c4e6ff');G.addColorStop(1,'#4a8ad8');g.fillStyle=G;g.fill(p);g.save();g.clip(p);fl(g,sh,'rgba(30,84,170,.6)');if(hi)fl(g,hi,'rgba(255,255,255,.9)');g.restore();g.lineJoin='miter';g.strokeStyle='#143468';g.lineWidth=w;g.stroke(p);};
 add('ispk',-66,-216,66,10,g=>{ice(g,'M-26,6 L-56,-84 L-44,-120 L-8,-20 L-6,6Z','M-30,6 L-44,-122 L0,-20 L0,8Z','M-52,-84 L-44,-112 L-40,-80 L-34,-30Z');ice(g,'M6,6 L18,-40 L50,-132 L60,-92 L32,6Z','M30,6 L50,-134 L66,-92 L40,10Z','M22,-40 L46,-112 L36,-50Z');ice(g,'M-24,6 L-30,-110 L-2,-210 L22,-116 L20,6Z','M0,8 L-2,-212 L30,-116 L26,10Z','M-24,-106 L-6,-180 L-12,-60 L-16,-10Z',3.6);ice(g,'M-40,6 L-34,-34 L-22,-52 L-12,6Z','M-24,8 L-22,-54 L-8,8Z');ice(g,'M14,6 L22,-46 L36,-30 L40,6Z','M28,8 L24,-48 L44,8Z');},1.3);
 // 冰封：罩住整个人
 add('icec',-84,-222,84,12,g=>{const T=(d,a,c)=>{g.globalAlpha=a;fl(g,d,c);g.globalAlpha=1;};const O='M-58,8 L-74,-60 L-50,-150 L-18,-206 L26,-214 L56,-150 L74,-70 L62,8Z';T(O,.4,'#a8dcff');T('M26,-214 L56,-150 L74,-70 L62,8 L20,8 L10,-120Z',.36,'#2a62b8');T('M-50,-150 L-18,-206 L-26,-90 L-44,-20 L-66,-62Z',.55,'#ffffff');T('M-18,-206 L26,-214 L10,-120 L-26,-90Z',.3,'#ffffff');ln(g,O,'#143468',3.6);ln(g,'M-18,-206 L-26,-90 L-44,8 M26,-214 L10,-120 L20,8 M-26,-90 L10,-120 M56,-150 L10,-120 M-74,-60 L-26,-90','rgba(255,255,255,.9)',2.2);ln(g,'M-52,-140 L-60,-80 M-10,-190 L-14,-130','#fff',5);},1.3);
 // 冰枪：朝右
 add('ispr',-230,-40,236,40,g=>{ln(g,'M-220,0 L120,0','#143468',15);ln(g,'M-220,0 L120,0','#7db8f0',9);ln(g,'M-216,-2.5 L116,-2.5','#ffffff',3);for(let x=-190;x<110;x+=50)ln(g,`M${x},-6 L${x+12},6`,'#2a62b8',3);g.save();g.shadowColor='#8fd0ff';g.shadowBlur=20;ice(g,'M108,-14 L130,-34 L160,-20 L232,0 L160,20 L130,34 L108,14Z','M104,0 L236,0 L160,24 L130,38 L104,18Z','M122,-22 L160,-12 L206,-3 L130,-6Z',4);g.restore();},1.2);
};
}
ART.wind.wb=[-58,-54,102,54];
