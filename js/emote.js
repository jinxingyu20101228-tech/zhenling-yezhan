// 表情包：用角色自己的头像换上表情，做成一张张贴纸。LIST 的顺序就是发送的编号（1 起）
// 一张贴纸分两层：face 是头像，deco 是手、眼泪、怒气这类会单独动的东西
const Emote=(()=>{
const LIST=[['pat','摸头','摸摸头'],['mad','愤怒','气死我了'],['smug','得意','就这？'],['bleh','吐舌头','略略略'],['lol','大笑','哈哈哈哈'],['cry','大哭','呜呜呜'],['huh','疑惑','啊？？'],['good','点赞','厉害']];
Object.assign(KO,{'表情':'이모티콘','摸头':'쓰담쓰담','愤怒':'분노','得意':'우쭐','吐舌头':'메롱','大笑':'폭소','大哭':'엉엉','疑惑':'어리둥절','点赞':'최고','摸摸头':'쓰담쓰담','气死我了':'열받아!','就这？':'겨우 이거?','略略略':'메롱~','哈哈哈哈':'ㅋㅋㅋㅋ','呜呜呜':'ㅠㅠㅠㅠ','啊？？':'엥??','厉害':'최고야!','左边的笑脸，或数字键 1 到 8。点开挑一个，会从自己头顶冒出来，对手也看得到。摸头摸的是对手':'왼쪽의 웃는 얼굴 버튼 또는 숫자 키 1~8. 하나를 고르면 내 머리 위에 나타나고 상대에게도 보여요. 쓰담쓰담은 상대의 머리를 쓰다듬어요'});
const Z=360,OL='#15121c',P=d=>new Path2D(d);
const stro=(g,p,w,c)=>{g.lineJoin=g.lineCap='round';g.strokeStyle=c;g.lineWidth=w;g.stroke(p);},shp=(g,d,f,w=5,c=OL)=>{const p=typeof d==='string'?P(d):d;stro(g,p,w*2,c);g.fillStyle=f;g.fill(p);return p;};
const el=(x,y,a,b=a,r=0)=>{const p=new Path2D();p.ellipse(x,y,a,b,r,0,7);return p;};
// —— 脸上的零件。眼睛在各自的局部坐标里画：+x 朝外眼角 ——
const lid=(g,x,y,s,e,f)=>{g.save();g.translate(x,y);g.scale(s,1);f(e.lash||'#1a1018');g.restore();};
const arcUp=(g,x,y,w,h,s,e)=>lid(g,x,y,s,e,c=>{const H=Math.max(h,20);br(g,[-w*1.05,H*.45,0,-H*1.15,w*1.1,H*.35],8,c,.5);br(g,[w*.8,-H*.1,w*1.2,-H*.3,w*1.4,-H*.2],4,c,.3);});
const arcDn=(g,x,y,w,h,s,e)=>lid(g,x,y,s,e,c=>{const H=Math.max(h,20);br(g,[-w*1.05,-H*.1,0,H*.95,w*1.1,-H*.2],8,c,.5);for(const k of[.3,.75])br(g,[w*k,H*.35,w*(k+.2),H*.7,w*(k+.3),H*.75],3.4,c,.3);});
const squeeze=(g,x,y,w,h,s,e)=>lid(g,x,y,s,e,c=>{const H=Math.max(h,20);br(g,[w*1.05,-H*.75,0,-H*.3,-w*.75,H*.1],8,c,.6);br(g,[w*1.05,H*.85,0,H*.45,-w*.75,H*.1],8,c,.6);});
const round=(g,x,y,w,h,s,e)=>lid(g,x,y,s,e,c=>{const H=Math.max(h,23);shp(g,el(0,0,w*.98,H*1.18),'#fffdfd',3,c);g.fillStyle=e.d;g.fill(el(-w*.06,0,w*.36,H*.42));g.fillStyle='#0d0814';g.fill(el(-w*.06,0,w*.2,H*.25));g.fillStyle='#fff';g.fill(el(-w*.2,-H*.16,w*.13,H*.14));});
const tongue=(g,x,y,k=1)=>{g.save();g.translate(x,y);g.scale(k,k);shp(g,'M-13,-4 C-16,18 -12,34 1,35 C14,34 17,16 13,-5Z','#ff7d92',2.6,'#5a1428');stro(g,P('M0,2 Q2,14 1,22'),2.6,'#d84a66');g.restore();};
const my=M=>M?102:93;
const mouthOpen=(g,y,w,h,o={})=>{const d=`M${19-w},${y-4} Q19,${y+5} ${19+w},${y-6} Q${19+w*.86},${y+h} 19,${y+h} Q${19-w*.9},${y+h} ${19-w},${y-4}Z`,p=shp(g,d,'#7a1226',2.8,'#3a0a16');g.save();g.clip(p);if(o.teeth!==0){g.fillStyle='#fffdf8';g.fill(P(`M${19-w},${y-8} h${w*2} v${h*.28+6} q${-w},6 ${-w*2},0Z`));}g.fillStyle='#ff7d92';g.fill(el(19,y+h*1.02,w*.66,h*.44));g.restore();};
const tilt=(a,d,i)=>a.map((v,k)=>k%2?v+d[(k-1)/2]:v);
const FX={
 pat:{blush:1,eye:arcDn,mouth(g,M){const y=my(M);br(g,[2,y-3,11,y+9,19,y-1],3.6,'#5a2430',.5);br(g,[19,y-1,28,y+8,37,y-5],3.6,'#5a2430',.5);},brow:(a,b)=>[tilt(a,[2,-6,-10]),tilt(b,[-10,-6,2])]},
 mad:{red:1,eye:(g,x,y,w,h,s,e)=>({...e,tilt:-h*.62,top:.7,look:.02,h:h*1.02}),mouth(g,M){const y=my(M)-2,p=shp(g,`M-12,${y+9} Q18,${y-15} 47,${y+3} L44,${y+21} Q18,${y+8} -7,${y+25}Z`,'#fffdf8',2.8,'#3a0a16');g.save();g.clip(p);for(let x=-2;x<48;x+=10)stro(g,P(`M${x},${y-14} L${x+1},${y+26}`),2,'#8a6a70');stro(g,P(`M-14,${y+17} Q18,${y-2} 48,${y+12}`),2.2,'#8a6a70');g.restore();},brow:(a,b)=>[[a[0],a[1]-16,a[2],a[3]+2,a[4]+6,a[5]+17],[b[0]-5,b[1]+16,b[2],b[3]+2,b[4],b[5]-18]]},
 smug:{eye:(g,x,y,w,h,s,e)=>({...e,top:.34,tilt:-2,look:.3}),mouth(g,M){const y=my(M);br(g,[-6,y-2,18,y+15,48,y-13],4,'#4a1c28',.6);br(g,[44,y-16,50,y-14,52,y-8],3,'#4a1c28',.4);shp(g,`M30,${y+4} L42,${y-4} L38,${y+9}Z`,'#fffdf8',1.4,'#4a1c28');},brow:(a,b)=>[tilt(a,[-12,-20,-10]),tilt(b,[8,8,-2])]},
 bleh:{blush:1,eye:(g,x,y,w,h,s,e)=>s<0?(squeeze(g,x,y,w,h,s,e),0):{...e,top:1.06,look:-.1},mouth(g,M){const y=my(M);tongue(g,24,y+4,1.25);br(g,[-6,y-4,18,y+12,46,y-8],4.6,'#4a1c28',.5);},brow:(a,b)=>[tilt(a,[6,4,2]),tilt(b,[-8,-14,-10])]},
 lol:{blush:1,eye:squeeze,mouth(g,M){mouthOpen(g,my(M)-7,33,M?34:31);},brow:(a,b)=>[tilt(a,[-4,-10,-12]),tilt(b,[-12,-10,-4])]},
 cry:{eye:arcDn,mouth(g,M){const y=my(M)-3;const d=`M-10,${y+22} Q2,${y-16} 19,${y-12} Q38,${y-16} 46,${y+18} Q36,${y+10} 27,${y+19} Q19,${y+10} 9,${y+20} Q0,${y+12} -10,${y+22}Z`;const p=shp(g,d,'#7a1226',2.8,'#3a0a16');g.save();g.clip(p);g.fillStyle='#ff7d92';g.fill(el(19,y+20,16,10));g.restore();},brow:(a,b)=>[[a[0],a[1]+12,a[2],a[3]-4,a[4],a[5]-16],[b[0],b[1]-16,b[2],b[3]-4,b[4],b[5]+12]]},
 huh:{eye:round,mouth(g,M){const y=my(M);shp(g,el(19,y+5,9,12),'#7a1226',2.8,'#3a0a16');},brow:(a,b)=>[tilt(a,[-16,-24,-18]),tilt(b,[-4,-8,-6])]},
 good:{blush:1,eye:arcUp,mouth(g,M){mouthOpen(g,my(M)-5,27,M?24:22);},brow:(a,b)=>[tilt(a,[-4,-8,-8]),tilt(b,[-8,-8,-4])]}};
for(const k in FX){const f=FX[k];f.over=(g,M,s)=>{const E=M?26:30;if(f.blush)for(const[x,y,r]of[[-48,E+36,25],[54,E+33,19]]){const G=g.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,'rgba(255,90,120,.62)');G.addColorStop(1,'rgba(255,90,120,0)');g.fillStyle=G;g.fillRect(x-r,y-r,r*2,r*2);}if(f.red){const G=g.createLinearGradient(0,-60,0,70);G.addColorStop(0,'rgba(235,40,30,.62)');G.addColorStop(1,'rgba(235,40,30,0)');g.fillStyle=G;g.save();g.beginPath();g.rect(-80,-70,154,150);g.clip();g.globalCompositeOperation='source-atop';g.fillRect(-90,-80,180,170);g.restore();}};}
// —— 手 ——
const SKIN='#ffdcc4',SK2='#eab096';
const handDown=(g,x,y,k,c,c2)=>{g.save();g.translate(x,y);g.scale(k,k);shp(g,'M22,-34 L64,-82 L116,-38 L66,0Z',c,6);g.fillStyle=c2;g.fill(P('M66,0 L116,-38 L100,-52 L48,-14Z'));shp(g,'M16,-38 L34,-54 L78,-8 L60,10Z','#fff',5);
  const p=shp(g,'M58,-4 C48,22 22,34 -6,36 C-34,40 -70,40 -78,26 C-84,14 -64,8 -50,8 C-62,2 -62,-12 -44,-12 C-36,-30 -6,-46 22,-44Z',SKIN,6);g.save();g.clip(p);g.fillStyle=SK2;g.fill(P('M-90,44 C-60,26 10,34 70,-8 L70,60 L-90,60Z'));g.restore();stro(g,P('M-50,8 C-36,6 -24,10 -14,14 M-44,-12 C-30,-14 -18,-8 -8,-2 M-36,30 C-28,26 -20,26 -12,27'),4,OL);g.restore();};
const thumb=(g,x,y,k,c,c2)=>{g.save();g.translate(x,y);g.scale(k,k);shp(g,'M-34,44 L38,44 L46,104 L-44,104Z',c,6);g.fillStyle=c2;g.fill(P('M8,44 L38,44 L46,104 L14,104Z'));shp(g,'M-38,30 h80 v22 h-80Z','#fff',5);
  const p=shp(g,'M-38,34 C-46,10 -42,-10 -30,-18 C-16,-28 -12,-44 -14,-62 C-14,-80 12,-82 16,-62 C20,-44 16,-30 12,-20 L34,-20 C50,-18 50,0 40,4 C48,12 44,26 34,28 C34,36 28,38 20,38 L-34,38Z',SKIN,6);g.save();g.clip(p);g.fillStyle=SK2;g.fill(P('M-50,24 C-10,34 20,20 30,-20 L60,-20 L60,50 L-50,50Z'));g.restore();stro(g,P('M12,-20 C0,-16 -2,-6 0,0 M38,4 L8,4 M34,28 L10,22'),4,OL);g.restore();};
const spark=(g,x,y,r,c)=>shp(g,`M${x},${y-r} Q${x+r*.16},${y-r*.16} ${x+r},${y} Q${x+r*.16},${y+r*.16} ${x},${y+r} Q${x-r*.16},${y+r*.16} ${x-r},${y} Q${x-r*.16},${y-r*.16} ${x},${y-r}Z`,c,3.4);
const heart=(g,x,y,k,c,r=0)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(k,k);shp(g,'M0,16 C-26,-2 -20,-22 -8,-20 C-3,-19 0,-14 0,-11 C0,-14 3,-19 8,-20 C20,-22 26,-2 0,16Z',c,3.4);g.fillStyle='rgba(255,255,255,.9)';g.fill(el(-8,-11,3.4,2.4,-.6));g.restore();};
const drop=(g,x,y,k,r=0)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(k,k);shp(g,'M0,-20 C8,-4 13,2 13,9 A13,13 0 0 1 -13,9 C-13,2 -8,-4 0,-20Z','#7fdcff',3.4);g.fillStyle='#fff';g.fill(el(-5,8,3,5,.3));g.restore();};
const tx=(g,t,x,y,s,r,c)=>{g.save();g.translate(x,y);g.rotate(r);g.font=`900 ${s}px Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=14;g.strokeStyle=OL;g.strokeText(t,0,0);g.fillStyle=c;g.fillText(t,0,0);g.restore();};
const DECO={
 pat(g,c){handDown(g,196,94,1.06,c.c1,c.c2);stro(g,P('M58,112 Q42,94 50,72 M88,78 Q74,62 84,44'),7,'#fff');heart(g,52,150,1.15,'#ff6a8e',-.3);heart(g,312,196,.9,'#ff8fab',.3);},
 mad(g){g.save();g.translate(282,82);g.scale(1.25,1.25);for(let i=0;i<4;i++){g.save();g.rotate(i*Math.PI/2+.2);stro(g,P('M8,34 Q8,10 32,8'),17,OL);stro(g,P('M8,34 Q8,10 32,8'),9,'#ff3a2c');g.restore();}g.restore();for(const[x,y,k]of[[44,104,1],[318,196,-1]]){g.save();g.translate(x,y);g.scale(k,1);shp(g,'M26,20 C-2,26 -20,16 -18,2 C-32,-2 -30,-24 -12,-22 C-8,-36 14,-34 16,-20 C30,-20 34,-4 24,2Z','#fff',4.5);g.restore();}},
 smug(g){spark(g,300,96,36,'#ffe27a');spark(g,330,152,18,'#fff6c8');spark(g,52,120,22,'#fff6c8');},
 bleh(g){stro(g,P('M46,110 L72,128 M36,152 L68,156 M52,196 L74,184'),8,'#fff');spark(g,306,100,24,'#ffe27a');},
 lol(g){drop(g,74,168,1.15,.9);drop(g,290,160,1.05,-.9);stro(g,P('M52,92 L74,116 M100,56 L112,84 M304,84 L282,110 M258,50 L246,80'),8,'#fff');},
 cry(g){for(const[x,w]of[[137,19],[229,15]]){const p=shp(g,`M${x-w*.5},234 Q${x},228 ${x+w*.5},234 C${x+w*.7},262 ${x+w},290 ${x+w*1.15},326 Q${x},342 ${x-w*1.15},326 C${x-w},290 ${x-w*.7},262 ${x-w*.5},234Z`,'#6fd4ff',4);g.save();g.clip(p);g.fillStyle='rgba(255,255,255,.8)';g.fill(P(`M${x-w*.2},234 C${x-w*.3},270 ${x-w*.5},300 ${x-w*.5},340 L${x-w*.05},340 C${x-w*.1},300 ${x},270 ${x},234Z`));g.restore();}drop(g,48,226,.9,.5);drop(g,312,232,.9,-.5);},
 huh(g){tx(g,'?',294,84,96,.22,'#ffe27a');tx(g,'?',52,112,66,-.3,'#fff');drop(g,318,170,1.1,.1);},
 good(g,c){thumb(g,286,226,1.06,c.c1,c.c2);spark(g,300,106,26,'#ffe27a');spark(g,54,134,18,'#fff6c8');}};
// 鬼相是面具，眉眼不会动：把眼洞盖住重画，吐舌头时伸出一条长舌
const mask=(g,k)=>{const E=[[146,202,1],[208,202,-1]],L='#d8ff4a',ey=f=>{for(const[x,y,s]of E){g.save();g.translate(x,y);g.scale(s,1);g.fillStyle='#4a0c18';g.fill(el(0,0,24,15));g.shadowColor=L;g.shadowBlur=12;f();g.restore();}};
  if(k==='pat'||k==='cry')ey(()=>stro(g,P('M-17,-4 Q0,14 17,-4'),6,L));else if(k==='good')ey(()=>stro(g,P('M-17,6 Q0,-16 17,6'),6,L));else if(k==='lol')ey(()=>stro(g,P('M-14,-10 L12,0 L-14,10'),6,L));else if(k==='huh')ey(()=>{g.fillStyle=L;g.fill(el(0,0,15));g.fillStyle='#1a0408';g.fill(el(0,0,5));});else if(k==='smug')ey(()=>{g.fillStyle=L;g.fill(P('M-18,-1 L18,-1 Q0,14 -18,-1Z'));});
  if(k==='bleh')tongue(g,178,272,2);};
// —— 合成 ——
const mk=()=>{const c=document.createElement('canvas');c.width=c.height=Z;return c;},memo=new Map();
const SZ={ghost:[1.5,.6],demon:[1.3,.56],metal:[1.6,.6],fox:[1.66,.59],earth:[1.72,.57]};
const face=(c,k)=>{const id=k+'|'+c;if(memo.has(id))return memo.get(id);const C=CH[c],[s,y]=SZ[C.id]||[1.78,.57],kw=KW;let p;EX=C.id==='water'?{...FX[k],waterMood:k}:FX[k];try{p=portrait(c,Z,Z,{cut:1,s,x:.49,y});}finally{EX=null;KW=kw;}
  const cut=mk(),q=cut.getContext('2d'),X=Z/2,Y=Z*.57,R=Z*.36,disc=new Path2D();disc.arc(X,Y,R,0,7);const reg=new Path2D();{const a=Z*.475,t=.95,x=Math.cos(t)*R,y=Math.sin(t)*R;reg.ellipse(X,Y,a,Y-2,0,Math.PI,0);reg.bezierCurveTo(X+a,Y+y*.5,X+x+34,Y+y*.72,X+x,Y+y);reg.arc(X,Y,R,t,Math.PI-t);reg.bezierCurveTo(X-x-34,Y+y*.72,X-a,Y+y*.5,X-a,Y);}q.save();q.clip(reg);q.drawImage(p,0,0);q.restore();
  const sil=mk(),w=sil.getContext('2d');w.fillStyle='#fff';w.fill(disc);w.drawImage(cut,0,0);w.globalCompositeOperation='source-in';w.fillRect(0,0,Z,Z);
  const out=mk(),g=out.getContext('2d');g.save();g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=10;g.shadowOffsetY=4;g.drawImage(sil,0,0);g.restore();for(let i=0;i<20;i++)g.drawImage(sil,Math.cos(i*.314)*7,Math.sin(i*.314)*7);
  const G=g.createRadialGradient(X,Y-R*.3,R*.1,X,Y,R);G.addColorStop(0,C.c3);G.addColorStop(.5,C.c1);G.addColorStop(1,C.c2);g.fillStyle=G;g.fill(disc);g.drawImage(cut,0,0);if(C.id==='demon')mask(g,k);memo.set(id,out);return out;};
const deco=(c,k)=>{const id='d'+k+'|'+c;if(memo.has(id))return memo.get(id);const a=mk();DECO[k](a.getContext('2d'),CH[c]);memo.set(id,a);return a;};
const copy=s=>{const c=mk();c.getContext('2d').drawImage(s,0,0);return c;};
// n 号表情，me 发的人、foe 对手：摸头画的是对手的脸，手是自己的
const make=(n,me,foe)=>{const k=LIST[n-1][0],e=document.createElement('div');e.className='emo e-'+k;if(CH[k==='pat'?foe:me].id==='water')e.classList.add('wc');const a=copy(face(k==='pat'?foe:me,k)),b=copy(deco(me,k));a.className='f';b.className='d';e.append(a,b);return e;};
const clear=keep=>{for(const k of memo.keys())if(!keep.has(+k.split('|')[1]))memo.delete(k);};
return{LIST,make,face,deco,clear};
})();
