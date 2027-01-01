// 阮鸣的演出。t 与 sim.js 的弹出帧、判定帧一一对应；飞在场上的音符按战斗状态逐帧画（song）
const moreFX5=K=>{
const{P,glow,ring,gring,sparks,puff,dust,arc,pillar,sigil,crack,boom,shock,shake,flash,impact,V,S,Q,eo,ei,bk,spr,WH}=K;
const HI={a:[.24,1.12,1.04],z:[.03,.34,.5],w:[.66,1.26,1.18]},LO={a:[1.16,.16,.66],z:[.34,.02,.32],w:[1.26,.5,.92]},GO={a:[1.2,.84,.28],z:[.5,.26,.05],w:[1.34,1.24,.9]},WT={a:[1.1,1,1.2],z:[.4,.3,.6],w:[1.3,1.28,1.34]};
const MX=[HI,LO,GO];
// 一条波动的弦：pts 为若干点，逐段连成发光的细线
const wire=(L,pts,z,w,E,a=1)=>{for(let i=1;i<pts.length;i++){const[x,y]=pts[i-1],[X,Y]=pts[i],dx=X-x,dy=Y-y,l=Math.hypot(dx,dy);if(l>.5)Q(L,14,(x+X)/2,-(y+Y)/2+z*.9,l+w,w,-Math.atan2(dy,dx),0,0,E.w,a,E.a,.75,9);}};
// 五线谱：沿 x 展开的五条弦。amp 振幅，gap 线距
const staff=(L,x0,x1,y,z,t,o={})=>{const n=o.n||9,g=o.gap||13,A=o.amp||8,E=o.E||WT;for(let k=0;k<5;k++){const p=[];for(let i=0;i<=n;i++){const u=i/n,e=o.pin?Math.sin(u*Math.PI):1;p.push([lerp(x0,x1,u),y+(k-2)*g*(o.sq||1)+Math.sin(u*(o.fq||7)+t*.34+k*.25)*A*e+(o.lift?o.lift(u):0)]);}wire(L,p,z,o.w||2.6,E,(o.a??1)*(k===2?1:.8));}};
// 绕圈的五线谱环，前半圈画在身前、后半圈画在身后
const loop=(x,y,z,R,t,o={})=>{const E=o.E||WT,n=16,sq=o.sq||.26,N=o.n||3;for(let k=0;k<N;k++){const r=R,dy=(k-(N-1)/2)*(o.gap||9);for(let i=0;i<n;i++){const a=i*TAU/n+t*(o.v||.03),b=a+TAU/n,f=q=>[x+Math.cos(q)*r,y+dy+Math.sin(q)*r*sq*-1+Math.sin(q*3+t*.2)*(o.amp||4)];wire(Math.sin((a+b)/2)>0?1:0,[f(a),f(b)],z,o.w||2.2,E,(o.a??1)*(Math.sin((a+b)/2)>0?.95:.45));}}};
const bar=(x,z,w,h,E,l=34,o={})=>{const H=V.q<.7?40:30,n=Math.max(1,h/H|0);for(let i=0;i<n;i++){const k=i/n;P(14,x,14+i*H,z,{w,h:H*.62,c:k>.66?E.w:E.a,d:E.z,p:[.35],ad:.3,l:Math.max(8,l-(n-i)*.9|0),fo:.5,gr:2+i*.5,...o});}};
const notes=(x,y,z,n,sp,o={})=>{for(let i=0;i<n*V.q;i++){const a=rnd(0,TAU),v=rnd(.35,1)*sp,E=MX[i%3];spr(i%4?'nsm':i%8?'nhi':'nlo',x,y,z,{s:(i%4?rnd(.7,1.3):rnd(.34,.6)),vx:Math.cos(a)*v,vy:Math.sin(a)*v+2.5,ay:-.16,dr:.955,r:rnd(-.4,.4),vr:rnd(-.05,.05),l:rnd(30,56)|0,fo:.6,c:i%4?E.w:[1.04,1.04,1.04],...o});}};
// 一道向前推的声浪：三层竖着的椭圆环
const wave=(x,y,z,f,s,E,sp=9,n=3)=>{for(let i=0;i<n;i++)P(3,x+f*i*16*s,y,z+1,{vx:f*sp,dr:.93,w:(40+i*14)*s,h:(132+i*40)*s,c:i%2?E.w:E.a,d:E.z,l:15+i*3,sg:.7,gr:2,p:[.9,.065,.02]});};
// 拨一下弦：手边的火花与六根颤动的细线
const strum=(T,E,up,k=1)=>{const m=T.me(),f=m.f,x=m.x+f*20,y=m.y+96;glow(x,y,m.z+3,120*k,E.a,9,.55);P(2,x+f*8,y,m.z+4,{w:130*k,h:8,r:f*(up?-1.1:1.1),c:E.w,d:E.a,l:8});sparks(x,y,m.z+4,5*k,E,12*k,{ang:f>0?.3:2.84});for(let i=0;i<5;i++)P(2,x+f*(70+i*6)*k,y-26+i*13,m.z+2,{w:190*k,h:4,vx:f*7,c:E.w,d:E.a,l:9+i%3});for(let i=0;i<2;i++)spr('nsm',x+f*30,y+rnd(-10,30),m.z+4,{s:rnd(.6,.9),vx:f*rnd(3,7),vy:rnd(2,5),dr:.95,r:rnd(-.3,.3),l:30,c:E.w});};
const eq=(x,z,n,gap,H,l=40)=>{for(let i=0;i<n;i++){const u=Math.abs(i-(n-1)/2)/((n-1)/2||1),h=H*(1-u*.62)*rnd(.72,1.08);bar(x+(i-(n-1)/2)*gap,z+(i%2?7:-7),gap*.72,h,MX[(i+1)%3],l-u*8|0);}};
const fx={song:{
 // 高音
 s1(T,t){const m=T.me(),f=T.f;if(t===3){glow(m.x+f*24,m.y+96,m.z+3,150,HI.a,12,.8);}if(t<11&&t>2){const a=rnd(0,TAU);P(1,m.x+f*20+Math.cos(a)*90,m.y+96+Math.sin(a)*80,m.z+4,{vx:-Math.cos(a)*9,vy:-Math.sin(a)*8,w:rnd(12,24),c:HI.w,d:HI.a,l:10,p:[1]});}
  if(t===11){strum(T,HI,0,1.25);shock(m.x+f*60,m.y+100,m.z,.7);wave(m.x+f*50,m.y+104,m.z,f,1,HI,13);shake(7);}},
 // 低音
 s2(T,t){const m=T.me(),f=T.f;if(t===3)strum(T,LO,1,.7);if(t===8)strum(T,LO,0,.8);if(t>3&&t<13&&t%2===0)ring(m.x+f*20,m.y+90,m.z+2,240-t*12,LO,10,{sg:-.5});
  if(t===13){strum(T,LO,0,1.5);wave(m.x+f*44,82,m.z,f,1.15,LO,12);gring(m.x+f*40,m.z,300,LO,20);dust(m.x+f*40,m.z,5,80);shock(m.x+f*60,70,m.z,1);shake(12);}},
 // 放出低音
 s6(T,t){const m=T.me(),f=m.f;if(t===5){strum(T,LO,0,1.9);wave(m.x+f*44,90,m.z,f,1.5,LO,15,4);gring(m.x,m.z,460,LO,22);dust(m.x+f*40,m.z,7,100);shock(m.x+f*60,80,m.z,1.4);flash([1,.6,.85],.25);shake(17);}},
 // 滑弦
 s3(T,t){const m=T.me();if(t===1){ring(m.x,80,m.z,180,HI,14,{w:90,h:210});dust(m.x,m.z,4,70);}if(t<=13){if(t%2)T.ghost(t%4===1?HI.a:LO.a);const v=T.v||m;for(let i=0;i<5;i++)P(2,(v.x+m.x)/2,14+i*13,m.z-2+i*.3,{w:Math.abs(m.x-v.x)*2.2+50,h:5,c:WH,d:MX[i%3].a,l:12,L:0});sparks(m.x-m.f*20,12,m.z+3,3,GO,9);T.v={x:m.x,z:m.z};}if(t===14)strum(T,HI,0,1);},
 // 高音·护身曲
 lk(T,t){const m=T.me(),f=m.f,y=m.y+105;if(t===2)sigil(m.x,4,m.z,520,HI,40,{h:126,L:0,p:[8,1,1]});if(t===9){strum(T,HI,0,1.5);for(let i=0;i<3;i++)P(3,m.x,y,m.z+2,{w:300+i*170,h:190+i*80,c:i%2?HI.w:HI.a,d:HI.z,l:18+i*4,sg:1.1,gr:3,p:[.92,.06,.02]});gring(m.x,m.z,680,HI,24);shake(10);}
  if(t>10&&t<23){for(let i=0;i<3*V.q;i++){const a=rnd(0,TAU);P(i%2?1:2,m.x+Math.cos(a)*270,y+Math.sin(a)*190,m.z+4,{vx:-Math.cos(a)*19-Math.sin(a)*6,vy:-Math.sin(a)*14+Math.cos(a)*6,dr:1,w:i%2?24:90,h:i%2?24:7,al:i%2?0:1,l:13,c:HI.w,d:HI.a,p:[1]});}}
  if(t===23){impact(3);strum(T,HI,0,2);flash([.7,1,.96],.22);shock(m.x,y,m.z,1.5);ring(m.x,y,m.z,420,HI,20);gring(m.x,m.z,700,HI,26);sparks(m.x,y,m.z+4,18,HI,20);for(let i=0;i<3;i++)P(3,m.x,y,m.z+3,{w:380+i*210,h:230+i*120,c:i%2?HI.w:HI.a,d:HI.z,l:24+i*4,sg:1.1,gr:3,p:[.95,.035,.01]});for(const k of[-1,1])for(let i=0;i<5;i++)bar(m.x+k*(110+i*72),m.z+(i%2?8:-8),46,300-i*44,i%2?HI:WT,34-i*2);notes(m.x,y,m.z+5,20,22);crack(m.x,m.z,900,HI,60);S('clef',m.x,y+70,m.z-4,1.6,{L:0});shake(26);}
  if(t>23&&t<44){const u=(t-23)/21;S('clef',m.x,y+70+u*40,m.z-4,1.6+u*.7,{L:0,a:1-u});}},
 // 低音·回旋曲
 rk(T,t){const m=T.me(),y=m.y+90;if(t===2)sigil(m.x,4,m.z,460,LO,36,{h:112,L:0,p:[4,-1,1]});if(t===9){impact(2);strum(T,LO,0,1.9);boom(m.x,70,m.z,240,LO);gring(m.x,m.z,720,LO,28);for(let i=0;i<3;i++)P(3,m.x,60,m.z+2,{w:360+i*190,h:120+i*54,c:i%2?LO.w:WH,d:LO.a,l:20+i*4,sg:1.1,gr:3,p:[.92,.07,.02]});crack(m.x,m.z,800,LO,60);dust(m.x,m.z,8,130);shake(20);}
  if(t===14){for(let i=0;i<4;i++){const a=i*TAU/4;glow(m.x+Math.cos(a)*120,y+Math.sin(a)*28,m.z+3,170,LO.a,14,.9);}flash([1,.6,.85],.22);}},
 // 终曲
 x(T,t){const x=T.x,d=T.f,m=T.me(),cy=212,BT=[34,42,50,58,66,74,80,86,92,97,101],SM=136,BO=162,n=BT.filter(q=>t>=q).length,beat=BT.reduce((a,q)=>t>=q&&t<q+8?Math.max(a,1-(t-q)/8):a,0);
  if(t===2)sigil(x,4,T.z,660,GO,150,{h:158,L:0,p:[12,.5,1]});
  // 追光
  if(t>4&&t<BO+30)for(let i=0;i<4;i++){const E=MX[i%3],a=(i-1.5)*.34+Math.sin(t*.05+i*2)*.16,g=cl((t-4-i*3)/10)*(t>SM+2&&t<BO?.12:1)*(t>BO?cl((BO+30-t)/20):1);Q(0,1,x+(i-1.5)*150,-420,1500,230+beat*70,Math.PI/2+a,0,i,E.a,.5*g,E.a,1,.15);}
  // 两侧音箱墙
  const sg=t<BO+26?bk((t-12)/14):cl((BO+40-t)/14);if(t>12&&sg>0)for(const k of[-1,1])for(let i=0;i<3;i++){const X=x+k*(560+(i%2)*26),q=1+beat*.05*(i===n%3?2:1);S('spk',X,96+i*190,-44,1*q,{L:0,sy:sg,f:k});if(beat>.2)Q(0,1,X,-(96+i*190)-14,210*beat+60,210*beat+60,0,0,0,(k>0?LO:HI).a,.7*beat,WH,1,.4);}
  // 绕着对手的谱环，每弹一拍就点亮一个音符
  if(t>=24&&t<SM+4){const g=eo((t-24)/14),R=230*g;for(let k=0;k<3;k++){const r=R+(k-1)*17,N=22;for(let i=0;i<N;i++){const a=i*TAU/N+t*.012,b=a+TAU/N;wire(0,[[x+Math.cos(a)*r,cy+Math.sin(a)*r],[x+Math.cos(b)*r,cy+Math.sin(b)*r]],T.z-3,2.4,WT,.75*g);}}
   for(let i=0;i<n;i++){const a=Math.PI/2-i*TAU/11,E=MX[i%3],p=Math.max(0,1-(t-BT[i])/9),q=t>118?ei((t-118)/18):0,r=230*(1-q*.72),X=x+Math.cos(a)*r,Y=cy+Math.sin(a)*r;Q(1,1,X,-Y+T.z*.9,130+p*160,130+p*160,0,0,0,E.a,.7+.3*p,E.a,1,.5);S(i%3===1?'nlo':'nhi',X,Y,T.z+4,.62+p*.6,{r:Math.sin(t*.1+i)*.15,w:p*.7});}}
  // 每一拍：音箱轮流轰一道声浪，打在对手身上炸开一片音符
  BT.forEach((q,i)=>{const E=MX[i%3],k=i%2?1:-1;if(t===q-1){const M=m,f=M.f,X=M.x+f*20;glow(X,96,M.z+3,150,E.a,9,.7);P(2,X,96,M.z+4,{w:180,h:9,r:i%2?1:-1,c:E.w,d:E.a,l:8});for(let j=0;j<2;j++)spr('nsm',X,100,M.z+4,{s:rnd(.8,1.1),vx:f*rnd(2,7),vy:rnd(3,7),r:rnd(-.3,.3),l:30,c:E.w});for(let j=0;j<3;j++)P(3,x+k*(430-j*46),cy,T.z+2,{vx:-k*30,dr:.96,w:70+j*20,h:230+j*70,c:E.w,d:E.a,l:13,sg:.3,p:[.9,.09,.02]});for(let j=0;j<5;j++)P(2,x+k*270,cy-44+j*22,T.z+1,{w:520,h:6,vx:-k*14,c:E.w,d:E.a,l:10+j%3});}
   if(t===q){const s=1+i*.06;P(2,x,cy+rnd(-30,30),T.z+6,{w:330+i*14,h:16,r:i%2?.5:-.5,c:E.w,d:E.a,l:9,fo:.3});ring(x,cy,T.z+4,230*s,E,14,{p:[.9,.05,.05]});sparks(x,cy,T.z+6,6+i*.6,E,18+i);notes(x,cy,T.z+5,4,15+i*.5);for(const q of[-1,1])for(let j=0;j<4;j++)bar(x+q*(190+j*92),-40,62,(110+i*17)*(1-j*.16)*rnd(.8,1.1),MX[(i+j)%3],22,{L:0});gring(x,T.z,420+i*30,E,20);shake(7+i*.9);V.ca=Math.max(V.ca,.7+i*.08);if(i>6)flash(E.a,.14);}});
  if(t>24&&t<SM&&t%3===0)spr('nsm',x+rnd(-620,620),rnd(0,60),rnd(-30,-10),{s:rnd(.6,1.2),vy:rnd(4,8),vx:rnd(-1,1),dr:1,r:rnd(-.4,.4),l:52,c:MX[t%9/3|0].w,L:0});
  // 跃起：琴化成一把巨大的吉他，跟着抡下来
  if(t>=105&&t<118&&t%2)T.ghost(LO.a);if(t===106){gring(m.x,m.z,360,GO,22);dust(m.x,m.z,6,90);}
  if(t>=112&&t<SM+3){const u=ei((t-127)/9),g=eo((t-112)/12),a=lerp(2.05,-.34,u)+(t<127?Math.sin(t*.9)*.03:0),D=224*g,px=m.x+d*10,py=m.y+lerp(150,96,u),X=px+d*Math.cos(a)*D,Y=py+Math.sin(a)*D;
   for(let i=0;i<(t>127?4:1);i++){const b=a+i*.17;S('bgtr',px+d*Math.cos(b)*D,py+Math.sin(b)*D,T.z+7-i,3.8*g,{f:-d,r:b,a:i?.34-.08*i:1,w:t<127?.25+Math.sin(t*.8)*.15:.3,L:i?0:1});}
   if(t<127)for(let i=0;i<3*V.q;i++){const q=rnd(0,TAU);P(2,X+Math.cos(q)*330,Y+Math.sin(q)*260,T.z+4,{vx:-Math.cos(q)*19,vy:-Math.sin(q)*15,dr:1,w:110,h:8,al:1,l:15,c:GO.w,d:LO.a});}else for(let i=0;i<3;i++)P(2,x-d*rnd(0,200),rnd(200,520),T.z+5,{w:rnd(300,520),h:rnd(10,22),r:d*rnd(.6,1.1),c:WH,d:LO.a,l:10});}
  if(t===SM){impact(6);flash([1,.8,.92],.8);shake(44);shock(x,120,T.z,2.3);shock(x,120,T.z,1.4,.05);boom(x,120,T.z,420,LO);crack(x,T.z,1400,LO,90);eq(x,T.z,13,96,420,36);notes(x,150,T.z+6,30,28);gring(x,T.z,1000,GO,30);for(let i=0;i<9;i++)P(2,x,130,T.z+6,{w:900,h:i%2?16:36,r:i*.349,c:WH,d:MX[i%3].a,l:22,fo:.3});dust(x,T.z,12,200);}
  // 全场静音：只剩一个休止符，声音被吸回去
  if(t>SM+7&&t<BO){const u=(t-SM-7)/(BO-SM-7),g=bk((t-SM-7)/8);Q(0,1,x,-260,2600,1500,0,0,0,[.01,0,.02],.62*cl(u*3),[0,0,0],0,0);S('rest',x,cy+40,T.z+8,2*g,{w:u*.8,a:.96});ring(x,cy+30,T.z+4,760*(1-u)+120,WT,3,{sg:0,fo:1,a:.5+.5*u});if(u>.5)V.warp(x,cy,(u-.5)*.9,(u-.5)*.1);for(let i=0;i<4*V.q;i++){const a=rnd(0,TAU),r=rnd(360,720);P(i%2?2:1,x+Math.cos(a)*r,cy+Math.sin(a)*r*.7,T.z+5,{vx:-Math.cos(a)*r/15,vy:-Math.sin(a)*r*.7/15,dr:1,w:i%2?100:22,h:i%2?6:22,al:i%2?1:0,l:14,c:MX[i%3].w,d:MX[i%3].a,p:[1]});}shake(u*7);}
  // 最后一个和弦
  if(t===BO){impact(8,1);flash([1,.92,1],1);shake(60);for(let i=0;i<3;i++)shock(x,cy,T.z,3-i*.6,.026+i*.014);boom(x,cy,T.z,620,LO);boom(x,cy,T.z,420,HI);eq(x,T.z,11,132,680,58);eq(x,-46,8,214,900,64);crack(x,T.z,1600,GO,100);notes(x,cy,T.z+7,46,40,{l:74});for(let i=0;i<7;i++)P(3,x,cy,T.z+5,{w:420+i*250,h:360+i*190,c:i%2?MX[i%3].w:MX[i%3].a,d:MX[i%3].z,l:34+i*4,sg:1.2,gr:3,p:[.95,.045,.01]});for(let i=0;i<14;i++){const a=i*TAU/14;P(2,x+Math.cos(a)*330,cy+Math.sin(a)*330,T.z+6,{vx:Math.cos(a)*16,vy:Math.sin(a)*16,dr:.94,w:620,h:i%2?18:42,r:-a,c:WH,d:MX[i%3].a,l:30,fo:.3});}pillar(x,T.z,420,820,LO,48);pillar(x,T.z+1,220,900,HI,40);for(let i=0;i<5;i++)T.on(BO+6+i*6,()=>{eq(x,T.z,9,150,480-i*80,24);gring(x,T.z,900,MX[i%3],28);shake(18-i*3);});}
  if(t>BO&&t<BO+30){const u=(t-BO)/30;V.warp(x,cy,-.7*(1-u),-.14*(1-u));for(const k of[-1,1])staff(1,x+k*40,x+k*(120+u*820),cy,T.z+5,t,{amp:46*(1-u),fq:9,gap:26,w:4.4*(1-u)+1,a:1-u,E:k>0?LO:HI});}}}};
const cross5=(x,y,z,w,E)=>{for(const r of[.2,1.77])P(2,x,y,z,{w,h:w*.09,r,c:E.w,d:E.a,l:12,fo:.3});glow(x,y,z,w*.7,E.a,11,.8);};
const bfx={song:[(x,y,z,f,T)=>{strum(T,HI,0,.8);wave(x+f*64,y-4,z,f,.72,HI,8);},(x,y,z,f,T)=>{strum(T,LO,1,.8);wave(x+f*64,y-4,z,f,.76,LO,8);},(x,y,z,f,T,k)=>{const E=MX[k%3];strum(T,E,k%2,.66);wave(x+f*(66+k*26),y-6+k*6,z,f,.66+k*.08,E,10,2);},(x,y,z,f)=>{const X=x+f*64;crack(X,z,480,LO,46);glow(X,50,z,180,LO.a,10,.4);gring(X,z,380,GO,22);for(let i=0;i<3;i++)bar(X+(i-1)*62,z+(i%2?6:-6),40,i===1?250:160,MX[i],26);for(let i=0;i<4;i++)P(2,X,70,z+5,{w:250,h:i%2?6:12,r:i*.785,c:LO.w,d:MX[i%3].a,l:13});dust(X,z,6,80);shake(11);}]};
// —— 场上的音符：高音、低音、绕身、谱线 ——
const cage=(o,t,n,E)=>{const y=o.y+112,g=Math.min(1,(HS-n)/6),a=n<14?n/14:1;loop(o.x,y-30,o.z,86*g,t,{E,v:.05,a,n:3});loop(o.x,y+44,o.z,70*g,-t,{E:WT,v:.05,a,n:2});for(let i=0;i<4;i++){const q=i*TAU/4+t*.07,s=Math.sin(q);S('nsm',o.x+Math.cos(q)*88,y+6+s*-20,o.z+(s>0?6:-6),.8,{L:s>0?1:0,c:E.w,a});}for(const k of[-1,1])Q(1,14,o.x+k*52,-y+o.z*.9,5,190*g,0,0,0,E.w,.8*a,E.a,.8,9);S('clef',o.x,y+132,o.z+5,.44+Math.sin(t*.3)*.03,{a});Q(1,1,o.x,-y+o.z*.9,250,300,0,0,0,E.a,.4*a,E.a,1,.3);if(n%9===0)ring(o.x,y,o.z+4,170,E,12,{w:130,h:230});};
const song=(f,t,o)=>{
 if(f.qh>0){const n=HN-f.qh,x=f.qhx,z=f.qhz,y=118+Math.sin(t*.16)*9,hov=cl((n-14)/8),a=f.qh<16?f.qh/16:1,g=Math.min(1,n/5);
  Q(1,1,x,-y+z*.9,330,330,0,0,0,HI.a,.62*a,HI.a,1,.5);S('nhi',x,y,z+5,(1.02+Math.sin(t*.4)*.05)*g,{r:Math.sin(t*.13)*.16*f.qhd,a});
  if(hov>0){V.warp(x,y,.2*a,.014);Q(0,3,x,z*.9,560,136,0,0,t*.02,HI.w,.6*hov*a,HI.a,1,.96,.03,.02);Q(0,26,x,2+z*.9,430,104,0,0,2,HI.a,.5*hov*a,HI.z,.5,3.4,-9,3);
   // 五线谱被卷成旋涡，往音符里收
   for(let k=0;k<5;k++){const p=[];for(let i=0;i<=7;i++){const u=i/7,r=lerp(40,210,u),q=k*TAU/5+t*.11+u*1.7;p.push([x+Math.cos(q)*r,y+Math.sin(q)*r*.6]);}wire(k%2,p,z+(k%2?3:-3),2.4,k%2?WT:HI,.85*hov*a);}
   if(t%12===0){ring(x,y,z+2,440,HI,20,{sg:-.72});gring(x,z,540,HI,22,{sg:-.6});}for(let i=0;i<2*V.q;i++){const q=rnd(0,TAU),r=rnd(150,270);P(i?2:1,x+Math.cos(q)*r,y+Math.sin(q)*r*.7,z+3,{vx:-Math.cos(q)*r/16-Math.sin(q)*4,vy:-Math.sin(q)*r*.7/16+Math.cos(q)*4,dr:1,w:i?70:18,h:i?5:18,al:i?1:0,l:15,c:HI.w,d:HI.a,p:[1]});}}
  else{P(2,x-f.qhd*60,y,z+2,{w:260,h:26,c:HI.w,d:HI.a,l:9});for(let k=0;k<3;k++)P(2,x-f.qhd*90,y-18+k*18,z+1,{w:300,h:4,c:WH,d:HI.a,l:11});if(n%3===0)P(3,x-f.qhd*30,y,z,{w:50,h:150,c:HI.w,d:HI.a,l:13,p:[.88,.1,.03]});spr('nsm',x,y,z+3,{s:rnd(.4,.7),vx:-f.qhd*rnd(0,3),vy:rnd(-3,3),r:rnd(-.4,.4),l:26,c:HI.w});}}
 if(f.qhl>0)cage(o,t,f.qhl,HI);
 if(f.ql>0){const n=LN-f.ql,x=f.qlx,z=f.qlz,d=f.qld,q=f.qlm,K=q?1.35:1,N=q?4:3,carry=f.qlc;
  for(let i=N-1;i>=0;i--){const X=x-d*i*92*K;if((X-x)*d<-n*LV-20)continue;const hop=Math.abs(Math.sin(n*.24-i*.8)),s=(1-i*.12)*K*.92;Q(0,1,X,z*.9,170*s,44*s,0,0,0,[0,0,0],.5,[0,0,0],0,0);S('nlo',X,42*s+hop*34,z+(i%2?-5:5),s,{r:d*(.16+Math.cos(n*.24-i*.8)*.2),sy:1-(.5-Math.min(.5,hop))*.3,sx:1+(.5-Math.min(.5,hop))*.16});Q(1,1,X,-50*s+z*.9,200*s,180*s,0,0,0,LO.a,.34,LO.a,1,.2);if(hop<.16){gring(X,z,210*s,LO,16);dust(X,z,1,50);}}
  // 压在最前面的声浪墙
  for(let k=0;k<2;k++){const u=(n*.08+k/2)%1;Q(1,3,x+d*(56+u*54*K),-92*K+z*.9,(44+u*30)*K,(170+u*60)*K,0,u*.6,k,LO.a,(1-u)*.9,LO.z,.9,.9,.07,.02);}
  staff(0,x-d*30,x-d*Math.min(330,n*LV+30),54,z-4,t,{amp:12,fq:8,gap:17,w:3,E:LO,a:.85});if(n%4===0){gring(x+d*40,z,240*K,LO,16);shake(carry?5:2.5);}if(carry){for(let i=0;i<2;i++)P(2,o.x+d*rnd(-30,40),o.y+rnd(20,200),z+5,{vx:-d*13,w:rnd(90,200),h:rnd(4,9),c:WH,d:LO.a,l:9});if(n%6===0)ring(o.x,o.y+105,z+4,190,LO,12,{w:90,h:220});V.ca=Math.max(V.ca,.5);}}
 if(f.qa>0){const a=f.qa<60&&f.qa%14<6?.35:1,g=cl((QA-f.qa)/12),x=f.x,y=f.y+104,z=f.z;loop(x,y-26,z,112*g,t,{E:HI,v:.06,a:.85*a,n:3,gap:8,sq:.3});
  for(let i=0;i<5;i++){const q=i*TAU/5+t*.085,s=Math.sin(q);S('nhi',x+Math.cos(q)*116*g,y+6-s*34+Math.sin(t*.2+i*2)*7,z+(s>0?8:-8),.44,{L:s>0?1:0,a,r:Math.cos(q)*.2});if(t%5===i)P(1,x+Math.cos(q)*116,y+6-s*34,z+(s>0?8:-8),{vy:1,w:rnd(12,24),c:HI.w,d:HI.a,l:20,L:s>0?1:0,p:[1]});}
  Q(1,3,x,-y+z*.9,230,262,0,0,1,HI.w,.5*a,HI.a,1,.94,.035,.02);Q(0,3,x,z*.9,250,62,0,0,t*.03,HI.a,.9*a,HI.z,1,.9,.08,.04);}
 if(f.qb>0){const n=QB-f.qb,u=n/QB,x=f.x,y=f.y+96,z=f.z,g=eo(n/14),fast=u>.66,bl=fast&&f.qb%10<5,R=(132-(fast?(u-.66)*120:0))*g;loop(x,y-10,z,R,t*(1+u),{E:LO,v:.05,n:3,gap:10,sq:.28,w:2.8});
  for(let i=0;i<4;i++){const q=i*TAU/4+n*(.055+u*.05),s=Math.sin(q);S('nlo',x+Math.cos(q)*R,y-s*34,z+(s>0?9:-9),.64*(1+(bl?.16:0)),{L:s>0?1:0,w:bl?.6:0,r:Math.cos(q)*.16});Q(s>0?1:0,1,x+Math.cos(q)*R,-(y-s*34)+z*.9,150,150,0,0,0,LO.a,.6,LO.a,1,.4);}
  Q(0,3,x,z*.9,600,148,0,0,0,LO.a,.3+.6*u*(bl?1:.55),LO.z,1,.955,.03,.02);Q(0,1,x,z*.9,600*u,148*u,0,0,0,LO.a,.42,LO.a,1,.2);if(f.qb%60===0||fast&&f.qb%20===0){gring(x,z,600,LO,20,{sg:-.5});ring(x,y,z+3,260,LO,14,{sg:-.4});shake(4+u*5);}if(f.qb<12)V.warp(x,y,.5,.03);}
 if(f.qw>0){const u=1-f.qw/QW,a=Math.min(f.qwa,f.qwb),b=Math.max(f.qwa,f.qwb),z=f.qwz,w=b-a;staff(1,a,b,38,z-2,t*(1+u*2),{amp:3+u*12,fq:w/46,gap:13,w:2.8,pin:1,E:u>.6&&f.qw%6<3?GO:WT});const N=Math.max(2,w/90|0);for(let i=0;i<N;i++)S(i%3===1?'nlo':'nhi',a+w*(i+.5)/N,62+Math.sin(t*.3+i*1.7)*(6+u*10),z+3,i%3===1?.38:.44,{r:Math.sin(t*.2+i)*.14,w:u>.6&&f.qw%6<3?.5:0});Q(0,1,(a+b)/2,z*.9,w+120,90,0,0,0,GO.a,.3+.4*u,GO.a,1,.3);}};
const dev=e=>{const x=e.x,z=e.z;
 if(e.n==='ncat'){const E=e.k===1?HI:LO;if(e.k===1){impact(2);flash([.7,1,.96],.25);S('nhi',x,e.y,z+6,1.5,{w:.6});for(let i=0;i<2;i++)ring(x,e.y,z+4,360-i*110,E,18+i*4,{sg:-.6});cross5(x,e.y,z+6,420,E);sparks(x,e.y,z+5,14,E,16);notes(x,e.y,z+5,7,11);V.ca=Math.max(V.ca,1.2);shake(10);}else{wave(x,e.y-10,z,e.f,1.2,E,8);cross5(x,e.y,z+6,320,E);notes(x,e.y,z+5,4,10);shake(9);}}
 else if(e.n==='nboom'){const k=e.k,s=k===1?1:1.5,y=100;impact(k===1?2:4);flash([1,.66,.88],k===1?.25:.45);shock(x,y,z,k===1?1.2:2);boom(x,y,z,190*s,LO);crack(x,z,640*s,LO,66);eq(x,z,k===1?7:11,58*s*.9,330*s,40);for(let i=0;i<(k===1?3:5);i++)P(3,x,y,z+4,{w:(200+i*130)*s,h:(180+i*100)*s,c:i%2?LO.w:LO.a,d:LO.z,l:22+i*4,sg:1.1,gr:3,p:[.93,.06,.02]});for(let i=0;i<8;i++){const a=i*TAU/8+.2;P(2,x+Math.cos(a)*120*s,y+Math.sin(a)*110*s,z+5,{vx:Math.cos(a)*9,vy:Math.sin(a)*9,dr:.92,w:270*s,h:i%2?7:15,r:-a,c:MX[i%3].w,d:MX[i%3].a,l:17,fo:.3});}notes(x,y,z+6,k===1?14:26,20*s);dust(x,z,8,120*s);shake(k===1?16:28);}
 else if(e.n==='nwave'){const a=Math.min(x,e.x2),b=Math.max(x,e.x2),w=b-a,N=Math.max(3,w/58|0);for(let i=0;i<N;i++){const X=a+w*(i+.5)/N;bar(X,z+(i%2?6:-6),40,150+60*Math.sin(i*1.9),MX[i%3],26);}for(let k=0;k<5;k++)P(2,(a+b)/2,30+k*16,z+4,{w:w*1.25+160,h:k===2?24:10,vy:3+k*.7,c:WH,d:MX[k%3].a,l:20,fo:.3});notes((a+b)/2,70,z+5,10,15);for(let i=0;i<4;i++)gring(a+w*i/3,z,190,GO,20);shock((a+b)/2,50,z,.9);crack((a+b)/2,z,w+200,GO,46);shake(12);}};
return{fx,bfx,song,dev};};
