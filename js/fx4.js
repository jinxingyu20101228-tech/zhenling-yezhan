// 晏星、霍凛的演出。t 与 sim.js 的判定帧一一对应
const moreFX4=K=>{
const{P,glow,ring,gring,sparks,puff,dust,rock,arc,pillar,sigil,crack,boom,shock,shake,flash,impact,V,EC,S,Q,eo,ei,bk,spr,tugFx,WH}=K;
const ST=EC[17],FR=EC[18],NB={a:[.36,.46,1.3],z:[.08,.1,.42],w:[1,1.05,1.3]},IC={a:[.62,.94,1.2],z:[.14,.38,.84],w:[1.15,1.24,1.3]};
// —— 星 ——
const cross=(x,y,z,w,l=16,E=ST)=>{for(const r of[0,Math.PI/2])P(2,x,y,z,{w,h:w*.09,r,c:E.w,d:E.a,l,fo:.3});glow(x,y,z,w*.7,E.a,l,.7);};
const tw=(x,y,z,n,sp,o={})=>{for(let i=0;i<n*V.q;i++){const a=rnd(0,TAU),v=rnd(.3,1)*sp;spr('star5',x,y,z,{s:rnd(.12,.42),vx:Math.cos(a)*v,vy:Math.sin(a)*v+2,ay:-.22,dr:.96,r:rnd(0,6),vr:rnd(-.2,.2),l:rnd(28,54)|0,fo:.6,...o});}};
// 一支星箭：朝向 r（弧度，逆时针为正），尾迹拖在身后
const shot=(x,y,z,s,r,o={})=>{const C=Math.cos(r),N=Math.sin(r),l=(o.len||320)*s;Q(1,2,x-C*l*.55,-(y-N*l*.55)+z*.9,l,30*s,-r,0,0,NB.a,.75*(o.a??1),NB.a,1,.2);Q(1,2,x-C*l*.5,-(y-N*l*.5)+z*.9,l*.92,12*s,-r,0,0,ST.w,.95*(o.a??1),ST.a,1,.2);S('sarw',x,y,z,s,{r:-r,a:o.a??1,w:o.w||0,L:o.L??1});};
const rain=(x,z,t,h,s=1,lean=.16,D=760)=>{const u=(h-t)/11;if(u<0||u>1)return;const d=u*D,a=-Math.PI/2+lean;shot(x-Math.cos(a)*d,46-Math.sin(a)*d,z,s,a,{len:300});};
const stick=(x,z,s)=>{cross(x,46,z,150*s,12);ring(x,30,z,110*s,ST,14);sparks(x,30,z,6,ST,12,{ang:1.57});gring(x,z,170*s,ST,16);};
const link=(x,y,X,Y,z,a=1,E=ST)=>{const dx=X-x,dy=Y-y;Q(1,2,(x+X)/2,-(y+Y)/2+z*.9,Math.hypot(dx,dy)*1.04,11,-Math.atan2(dy,dx),0,0,E.w,a,E.a,1,.3);};
const DIP=[[-330,250],[-236,300],[-140,268],[-60,196],[60,150],[210,170],[226,290]];
// —— 霜 ——
const chips=(x,y,z,n,sp,o={})=>{for(let i=0;i<n*V.q;i++){const a=rnd(0,TAU),v=rnd(.3,1)*sp;P(10,x,y,z,{vx:Math.cos(a)*v,vy:Math.sin(a)*v+2.5,ay:-.42,dr:.97,w:rnd(24,86),h:rnd(12,32),r:rnd(0,6),vr:rnd(-.25,.25),l:rnd(34,62)|0,c:[.94,1.06,1.2],d:[.2,.44,.86],ad:0,fo:.7,bo:1,...o});}};
const snow=(x,y,z,n,w,o={})=>{for(let i=0;i<n*V.q;i++)P(1,x+rnd(-w,w),y+rnd(-w*.5,w*.5),z+rnd(-4,6),{vx:rnd(-1.5,1.5),vy:rnd(-1.6,1.2),w:rnd(7,20),c:IC.w,d:IC.a,l:rnd(26,52)|0,p:[1],...o});};
const mist=(x,z,n,w)=>puff(9,x,22,z,n,w,{a:[.82,.94,1.08],z:[.36,.54,.8]},4,{ad:0,up:1});
const spike=(x,z,t,t0,s,r=0,o={})=>{const g=bk((t-t0)/7);if(t<t0||g<=0)return;S('ispk',x,0,z,s,{sy:g,r,L:o.L??1,a:o.a??1,w:Math.max(0,1-(t-t0)/8)*.7});};
const lance=(x,y,z,s,r,o={})=>{const C=Math.cos(r),N=Math.sin(r);Q(1,2,x-C*260*s,-(y-N*260*s)+z*.9,620*s,56*s,-r,0,0,IC.a,.7*(o.a??1),IC.a,1,.2);S('ispr',x,y,z,s,{r:-r,a:o.a??1,w:o.w||0,L:o.L??1});};
const cut4=(x,y,z,w,r,h=26,l=12,E=IC)=>{P(2,x,y,z,{w,h,r,c:E.w,d:E.a,l,fo:.3});P(2,x,y,z+1,{w:w*.8,h:h*.3,r,c:WH,d:E.w,l:l+2,fo:.3});};
const fx={
// ——————————————————————————— 晏星
star:{
 // 贯星：拉满弓，一箭贯穿，箭路上的星一颗颗亮起
 s1(T,t){const f=T.f,y=118;if(t<13){const X=T.X(64),u=t/13;Q(1,1,X,-y+T.z*.9,60+u*130,60+u*130,0,0,0,ST.a,.9*u,ST.a,1,.5);for(let i=0;i<2;i++){const a=rnd(0,TAU);P(2,X+Math.cos(a)*120,y+Math.sin(a)*120,T.z+2,{vx:-Math.cos(a)*9,vy:-Math.sin(a)*9,dr:1,w:52,h:7,al:1,l:12,c:ST.w,d:ST.a});}shot(T.X(20+u*-14),y,T.z+3,1,f>0?0:Math.PI,{len:60,a:u});}
  if(t===2)sigil(T.X(90),y,T.z-3,170,ST,20,{p:[5,2,1],L:0,a:.7});
  if(t===13){cross(T.X(80),y,T.z+4,340,16);ring(T.X(80),y,T.z,230,ST,18,{w:90,h:250});shock(T.X(80),y,T.z,.8);flash([1,1,.8],.22);shake(9);}
  if(t>=13&&t<34){const X=T.X(70+(t-13)*34);shot(X,y,T.z+4,1.55,f>0?0:Math.PI,{len:460});sparks(X,y,T.z+3,3,ST,9);if(t%3===1)P(3,X-f*60,y,T.z,{w:50,h:170,c:ST.w,d:NB.a,l:15,p:[.86,.12,.1]});shake(3);}
  if(t===36){for(let i=0;i<6;i++){const X=T.X(70+i*106),Y=y+[0,34,-22,40,-14,20][i];cross(X,Y,T.z+4,190+i*14,20);if(i)P(2,X-f*53,(Y+y+[0,34,-22,40,-14,20][i-1])/2,T.z+3,{w:124,h:9,r:-f*Math.atan2(Y-y-[0,34,-22,40,-14,20][i-1],106),c:ST.w,d:ST.a,l:22});}boom(T.X(330),y,T.z,230,ST);tw(T.X(330),y,T.z+4,12,15);flash([1,1,.8],.2);shake(13);}},
 // 星雨
 s2(T,t){const x=T.x,m=T.me();if(t===2||t===26)sigil(m.x+m.f*30,215,m.z,150,ST,20,{h:60,p:[5,2,1]});if((t>=9&&t<20)||(t>=31&&t<40)){const u=t<21?t-9:t-31,a=Math.PI/2-m.f*.62;shot(m.x+Math.cos(a)*(70+u*62),165+Math.sin(a)*(70+u*62),m.z+3,1.1,a);}
  if(t===4)gring(x,T.z,330,ST,50,{sg:.05});for(let i=0;i<9;i++){const h=18+i*4.4|0,X=x+(i*97)%230-115,z=T.z+(i%2?12:-12);rain(X,z,t,h,.95,-T.f*.2);if(t===h){stick(X,z,.85);shake(5);}}
  for(const k of[-1,0,1])rain(x+k*52,T.z+k*8,t,54,1.5,-T.f*.1,980);if(t===54){boom(x,90,T.z,300,ST);pillar(x,T.z,230,440,ST,34);cross(x,120,T.z+5,520,20);tw(x,100,T.z+4,22,18);crack(x,T.z,560,ST,54);flash([1,1,.8],.25);shake(17);}},
 // 踏星
 s3(T,t){const m=T.me();if(t===2){ring(m.x,90,m.z,220,ST,18);dust(m.x,m.z,4,60);tw(m.x,60,m.z+3,8,9);}if(t<15){if(t%4===1)T.ghost(NB.a);P(2,m.x+m.f*50,rnd(30,170),m.z-2,{w:220,h:8,c:ST.w,d:NB.a,l:11});}},
 // 贯星·北斗：七星连线，逐颗向中间放箭
 lk(T,t){const x=T.x,y=60;if(t===2)sigil(x,4,T.z,460,ST,64,{h:112,L:0,p:[7,1,1]});const N=DIP.length;if(t<68){for(let i=0;i<N;i++){const g=cl((t-6-i*2)/6);if(g<=0)continue;const X=x+DIP[i][0]*T.f,Y=y+DIP[i][1],pu=1+Math.max(0,1-Math.abs(t-22-i*6)/5)*.9;S('star5',X,Y,T.z-6,.62*g*pu,{r:t*.03+i,L:0});Q(0,1,X,-Y+T.z*.9,150*pu,150*pu,0,0,0,ST.a,.6*g,ST.a,1,.4);if(i&&g>=1)link(x+DIP[i-1][0]*T.f,y+DIP[i-1][1],X,Y,T.z-7,.75);}}
  for(let i=0;i<N;i++){const h=22+i*6,X=x+DIP[i][0]*T.f,Y=y+DIP[i][1],a=Math.atan2(150-Y,x-X),u=(t-h+7)/7,D=Math.hypot(x-X,150-Y);if(u>0&&u<1.6)shot(X+Math.cos(a)*D*u,Y+Math.sin(a)*D*u,T.z+4,1.15,a);if(t===h){cross(x,150,T.z+5,240,12);sparks(x,150,T.z+5,9,ST,14);shake(6);}}
  if(t===68){impact(3);boom(x,150,T.z,400,ST);for(let i=0;i<7;i++){const a=i*TAU/7+.4;cut4(x+Math.cos(a)*150,150+Math.sin(a)*150,T.z+5,560,-a,30,22,ST);}cross(x,150,T.z+6,900,26);tw(x,150,T.z+5,34,24);pillar(x,T.z,320,560,ST,40);crack(x,T.z,1000,ST,70);flash([1,1,.8],.4);shake(28);}},
 // 星雨·穿月：身后一张大弓拉满，把月亮和人一起射穿
 rk(T,t){const f=T.f,x=T.x,y=190,bx=x-f*430;if(t===2)sigil(x,4,T.z,440,ST,64,{h:108,L:0,p:[5,-1,1]});if(t>=6&&t<72){const g=eo((t-6)/14)*(t>66?(72-t)/6:1);Q(0,1,x+f*60,-y-30,560*g,560*g,0,0,0,[1.05,.98,.66],.5*g,ST.a,1,.4);Q(0,14,x+f*60,-y-30,330*g,330*g,0,0,0,[1.06,1,.78],.96*g,[.9,.8,.5],0,9);
   const u=cl((t-22)/42),pull=t<67?u*92:-30,sh=t>50&&t<67?rnd(-2,2):0;S('sbow',bx,y+sh,T.z-4,1.1,{f,a:g,sx:1-u*(t<67?.16:0)});const sx=bx-f*57;if(t>18&&t<67){for(const k of[-1,1])link(sx,y+k*200,sx-f*pull,y,T.z-3,1);shot(sx-f*pull+f*150,y,T.z+3,1.9,f>0?0:Math.PI,{len:90,a:cl((t-18)/8),w:u*.4});for(let i=0;i<2;i++){const a=rnd(0,TAU),R=rnd(180,300);P(2,bx+Math.cos(a)*R,y+Math.sin(a)*R,T.z+2,{vx:-Math.cos(a)*R/14,vy:-Math.sin(a)*R/14,dr:1,w:70,h:8,al:1,l:14,c:ST.w,d:ST.a});}}}
  if(t>=30&&t<60&&(t-30)%6===0){ring(x,y,T.z,220,ST,16,{sg:-.5});shake(4);}
  if(t>=67&&t<76){shot(bx+f*(t-66)*230,y,T.z+6,2.8,f>0?0:Math.PI,{len:560});}
  if(t===68){impact(4);P(2,x,y,T.z+6,{w:1700,h:80,c:ST.w,d:ST.a,l:24,fo:.3});boom(x,y,T.z,440,ST);for(let i=0;i<3;i++)P(3,x+f*i*120,y,T.z+5,{w:120+i*30,h:420+i*60,c:ST.w,d:NB.a,l:26+i*3,sg:1,p:[.9,.08,.06]});tw(x+f*80,y,T.z+5,34,26);puff(18,x+f*60,y+30,T.z-3,14,90,{a:[1,.94,.7],z:[.66,.56,.34]},17,{ad:0,ay:-.3});crack(x,T.z,1100,ST,72);flash([1,1,.8],.5);shake(32);}},
 // 万星归弦：满天的星连成弓，每一颗都是一支箭
 x(T,t){const x=T.x,cy=210,BO=132;if(t<BO){for(let k=0;k<2;k++)if(t>8&&Math.random()<V.q)P(1,x+rnd(-700,700),rnd(120,700),-30,{w:rnd(8,26),c:k?ST.w:NB.w,d:ST.a,l:40,L:0,p:[1]});
   // 四面八方的箭
   for(let i=0;i<30;i++){const h=34+i*2.7|0,a=i*2.4+.5,D=880,u=(t-h+12)/12;if(u>0&&u<1.12){const k=1-u;shot(x-Math.cos(a)*D*k,cy-Math.sin(a)*D*k*.8,T.z+(i%2?5:-5),1.15,Math.atan2(Math.sin(a)*.8,Math.cos(a)),{L:i%2});}if(t===h){cross(x+rnd(-40,40),cy+rnd(-50,50),T.z+6,rnd(170,280),11);if(i%3===0){sparks(x,cy,T.z+5,8,ST,17);shake(7);V.ca=Math.max(V.ca,.8);}}}
   // 天上的巨弓
   if(t>=74){const u=cl((t-74)/52),g=eo((t-74)/16),Y=640-u*20;S('sbow',x,Y,-20,2.7*g,{r:Math.PI/2,L:0,a:g,sx:1-u*.14});Q(0,1,x,-Y,1500*g,520*g,0,0,0,ST.a,.45*g,NB.a,1,.3);if(t>84)shot(x,Y+u*170-60,-10,2.6,-Math.PI/2,{len:150,a:cl((t-84)/10),w:u*.6,L:1});for(let i=0;i<3*V.q;i++){const X=x+rnd(-620,620),Y2=rnd(60,620),dx=x-X,dy=Y+60-Y2;P(2,X,Y2,rnd(-20,20),{vx:dx/20,vy:dy/20,dr:1,w:80,h:7,al:1,l:19,c:ST.w,d:ST.a,L:i%2});}shake(1+u*7);if(t%9===0)ring(x,Y,-10,420,ST,18,{sg:-.6,L:0});}}
  if(t>=126&&t<BO)Q(2,1,x,-cy,(t-126)*300,(t-126)*300,0,0,0,WH,(t-126)/6*.8,ST.a,1,1);if(t>=127&&t<138)shot(x,900-(t-127)*150,T.z+8,3.6,-Math.PI/2,{len:620});
  if(t===BO){impact(7,1);flash([1,1,.86],1);shake(54);for(let i=0;i<3;i++)shock(x,100,T.z,3-i*.6,.026+i*.014);boom(x,130,T.z,620,ST);for(const[w,h]of[[760,740],[380,940],[160,1000]])pillar(x,T.z,w,h,w===160?{a:WH,z:ST.a}:w===380?ST:NB,62);cross(x,190,T.z+8,1900,38);for(let i=0;i<10;i++){const a=i*TAU/10;cut4(x+Math.cos(a)*330,190+Math.sin(a)*330,T.z+6,820,-a,44,34,i%2?NB:ST);}tw(x,190,T.z+7,70,40,{l:80});crack(x,T.z,1600,ST,100);for(let i=0;i<5;i++)T.on(BO+i*5,()=>gring(x,T.z,900+i*180,i%2?NB:ST,36));}
  if(t>BO+6&&t<BO+44&&t%4===0){const X=x+rnd(-560,560);stick(X,T.z+rnd(-20,30),1.1);}for(let i=0;i<9;i++)rain(x-520+i*130,T.z+(i%2?16:-16),t,BO+10+(i*7)%30,1.2,.12);}},
// ——————————————————————————— 霍凛
frost:{
 // 寒星
 s1(T,t){const m=T.me(),f=m.f,X=m.x+f*96,y=114;if(t===3)glow(m.x,110,m.z,240,IC.a,14,.7);if(t>=8&&t<24){if(t%3===0)T.ghost(IC.a);for(let i=0;i<3;i++)P(2,m.x-f*rnd(0,120),rnd(30,190),m.z-2,{w:rnd(180,340),h:rnd(6,13),c:IC.w,d:IC.a,l:11});Q(1,2,X,-y+m.z*.9,330,56,0,0,0,IC.a,.9,IC.a,1,.25);Q(1,2,X+f*60,-y+m.z*.9,190,18,0,0,0,WH,1,IC.a,1,.3);snow(m.x,60,m.z,3,60);if(t%4===0){ring(X,y,m.z,150,IC,14,{w:60,h:170});mist(m.x,m.z,2,60);}shake(4);}
  if(t>=26&&t<46)for(let i=0;i<5;i++){const a=(i-2)*.42;S('ispk',m.x+f*(150+i*26),20,m.z+(i%2?8:-6),.5+.3*(1-Math.abs(i-2)/2.4),{r:f*(.5+a*.6),sy:bk((t-26)/6)*(t>38?(46-t)/8:1),w:Math.max(0,1-(t-26)/6)});}
  if(t===27){impact(2);boom(X+f*50,y,m.z,240,IC);chips(X+f*50,y,m.z+4,16,19);cut4(X+f*80,y,m.z+5,620,0,34,15);cross(X+f*60,y,m.z+5,330,14,IC);flash([.85,.95,1],.22);shake(15);}},
 // 冰棘：一排冰柱向前长出去，再一起炸碎
 s2(T,t){const E=IC;if(t===15){crack(T.X(300),T.z,760,E,60);dust(T.X(30),T.z,5,80);mist(T.X(60),T.z,4,90);cut4(T.X(60),120,T.z+4,360,1.3,26,12);shake(10);}
  if(t<47)for(let i=0;i<6;i++)for(const k of[0,1])spike(T.X(100+i*92+k*34),T.z+(k?16:-14),t,17+i*5,(k?.62:.98)+i*.07,T.f*(.1+k*.14),{L:k});for(let i=0;i<6;i++)if(t===17+i*5){const x=T.X(110+i*92);glow(x,60,T.z,240,E.a,14,.6);chips(x,30,T.z+4,4,10);snow(x,80,T.z,5,60);mist(x,T.z,2,70);shake(7);}
  if(t===46){for(let i=0;i<6;i++){const x=T.X(100+i*92);chips(x,80+i*8,T.z+4,8,19);ring(x,90,T.z,190,E,18);}boom(T.X(320),110,T.z,280,E);snow(T.X(320),130,T.z+4,26,300);flash([.85,.95,1],.28);shake(18);}},
 // 架枪：身前竖起一面霜镜
 s3(T,t){const m=T.me(),f=m.f,a=cl(t/4)*(t>38?cl((44-t)/6):1);if(t<44&&T.foe()){const X=m.x+f*66;Q(1,8,X,-112+m.z*.9,120,236,0,t*.02,0,IC.w,.8*a,IC.a,1,6,1,1);Q(1,1,X,-112+m.z*.9,130,270,0,0,0,IC.a,.42*a,IC.a,1,.2);if(t%4===0)snow(X,110,m.z+3,2,50);}if(t===3){gring(m.x,m.z,260,IC,22);ring(m.x+f*60,112,m.z,220,IC,18,{w:100,h:240});mist(m.x,m.z,3,80);}},
 // 回枪
 sx(T,t){const m=T.me(),f=m.f;if(t===1){cut4(m.x-f*60,112,m.z,520,0,30,13);ring(m.x,110,m.z,260,IC,18);for(let i=0;i<3;i++)T.ghost(IC.a);}if(t===8){const X=m.x+f*110;impact(3);lance(X,114,m.z+4,.72,f>0?0:Math.PI,{w:.5});cut4(X+f*60,114,m.z+5,760,0,44,17);boom(X,114,m.z,250,IC);chips(X,114,m.z+5,18,20);cross(X,114,m.z+6,420,16,IC);flash([.85,.95,1],.35);shake(18);}},
 // 寒星·冰狱：冰柱围成牢笼，合拢、碎开
 lk(T,t){const x=T.x;if(t===2){sigil(x,4,T.z,460,IC,66,{h:114,L:0,p:[6,.6,1]});crack(x,T.z,700,IC,80);}if(t<68){const c=cl((t-24)/40);for(let i=0;i<10;i++){const a=i*TAU/10+.2,s=Math.sin(a),R=lerp(230,120,ei(c));spike(x+Math.cos(a)*R,T.z+s*34,t,8+i*1.4|0,1.12+(i%3)*.14,-Math.cos(a)*(.12+c*.34),{L:s>0?1:0});}if(t>=22)S('icec',x,30,T.z+3,1.02,{a:cl((t-22)/8)*.95});if(t%3===0){snow(x,150,T.z+5,5,150);mist(x+rnd(-140,140),T.z,1,90);}if(t>=28&&t<60&&(t-28)%6===0){ring(x,130,T.z,330,IC,16,{sg:-.6});chips(x,150,T.z+5,4,11);shake(6);}}
  if(t===68){impact(4,1);boom(x,140,T.z,430,IC);chips(x,140,T.z+5,54,32);for(let i=0;i<10;i++){const a=i*TAU/10;chips(x+Math.cos(a)*120,90,T.z+Math.sin(a)*20,5,20);}for(let i=0;i<4;i++)cut4(x,140,T.z+6,1000,i*.785+.3,40,20);snow(x,170,T.z+5,50,380,{l:70});mist(x,T.z,10,190);crack(x,T.z,1200,IC,76);flash([.88,.96,1],.5);shake(32);}},
 // 冰棘·千枪：枪影连成一片
 rk(T,t){const x=T.x,f=T.f,y=160;if(t===2)sigil(x,4,T.z,440,IC,66,{h:108,L:0,p:[6,-1,1]});if(t===12)boom(x,130,T.z,220,IC);const B=T.B||(T.B=[]);if(t>=18&&t<64){for(let i=0;i<2;i++)B.push([t,rnd(-150,170),rnd(-.16,.16),rnd(.5,.82),B.length%2]);if(t%5===0){chips(x,y,T.z+5,6,16);cross(x+rnd(-40,40),y+rnd(-60,60),T.z+6,rnd(200,300),10,IC);shake(7);}snow(x,y,T.z+4,3,200);}
  for(const q of B){const u=(t-q[0])/7;if(u<0||u>1)continue;const X=x-f*(1-eo(u*1.3))*430+f*40;lance(X,y+q[1]*(1-u*.4),T.z+(q[4]?6:-6),q[3],f>0?q[2]:Math.PI-q[2],{a:u>.7?(1-u)/.3:1,L:q[4]});}
  if(t>=60&&t<70){const m=T.me();lance(m.x-f*60,150,T.z+7,1.3,f>0?0:Math.PI,{w:(t-60)/12});for(let i=0;i<3;i++)P(2,m.x+rnd(-160,160),150+rnd(-90,90),T.z+4,{vx:-f*6,w:90,h:8,c:IC.w,d:IC.a,l:10});}
  if(t>=70&&t<78)lance(x+f*(t-69)*150-f*60,150,T.z+7,1.7,f>0?0:Math.PI);if(t===70){impact(4);P(2,x,150,T.z+7,{w:1700,h:90,c:IC.w,d:IC.a,l:24,fo:.3});boom(x,150,T.z,430,IC);chips(x,150,T.z+5,44,31,{ay:-.3});for(let i=0;i<3;i++)P(3,x+f*i*130,150,T.z+5,{w:120,h:430+i*50,c:IC.w,d:IC.a,l:26+i*3,sg:1,p:[.9,.08,.06]});for(let i=0;i<5;i++)P(10,x+f*(80+i*70),0,T.z+(i%2?9:-9),{w:rnd(220,340),h:rnd(80,120),r:-1.57+f*.7,c:[.94,1.06,1.2],d:[.2,.44,.86],ad:0,l:46,gr:5,fo:.8,sy:120});crack(x,T.z,1100,IC,74);flash([.88,.96,1],.45);shake(32);}},
 // 霜河一枪
 x(T,t){const x=T.x,cy=150,BO=132;if(t===3)sigil(x,4,T.z,620,IC,110,{h:150,L:0,p:[6,.4,1]});if(t===20){crack(x,T.z,1500,IC,150);mist(x,T.z,12,260);shake(16);flash([.85,.95,1],.3);}
  if(t<BO){snow(x,260,T.z+rnd(-20,20),4,620,{l:70,vx:-2.4,L:t%2});if(t>=22){S('icec',x,14,T.z+4,1.28,{a:cl((t-22)/9)});for(let i=0;i<8;i++){const a=i*TAU/8+.35,s=Math.sin(a);spike(x+Math.cos(a)*170,T.z+s*30,t,22+i,1.15+(i%2)*.3,-Math.cos(a)*.24,{L:s>0?1:0});}}
   // 一道道枪影从冰面两头穿过，留下裂痕
   const N=T.N||(T.N=[]);if(t>=36&&t<=108&&(t-36)%8===0){const i=(t-36)/8,s=i%2?1:-1,a=[.12,-.2,.34,-.08,.5,-.42,.02,-.3,.24,-.5][i];N.push([a,s,t]);cut4(x,cy+a*60,T.z+7,1500,a,40,16);chips(x,cy,T.z+6,9,19);cross(x,cy,T.z+7,420,13,IC);V.ca=Math.max(V.ca,1.3);shake(12);}
   for(const[a,s,t0]of N){const u=(t-t0+4)/9;if(u<1)lance(x-Math.cos(a)*s*(1-u*2)*760,cy-Math.sin(a)*s*(1-u*2)*760,T.z+8,1.15,s>0?a:Math.PI+a,{a:1});link(x-Math.cos(a)*560,cy-Math.sin(a)*560,x+Math.cos(a)*560,cy+Math.sin(a)*560,T.z+5,.5+.3*Math.sin(t*.3+a*9),IC);}
   if(t>112){const u=(t-112)/20;V.ca=Math.max(V.ca,u*1.4);lance(x,860-u*120,T.z+8,2.3,-Math.PI/2,{a:cl(u*3),w:u*.5});Q(1,1,x,-820,500*u,500*u,0,0,0,IC.a,.8*u,IC.a,1,.5);shake(1+u*8);}}
  if(t>=127&&t<137)lance(x,820-(t-127)*140,T.z+9,2.8,-Math.PI/2);
  if(t===BO){impact(8,1);flash([.92,.98,1],1);shake(56);for(let i=0;i<3;i++)shock(x,90,T.z,3-i*.6,.026+i*.014);boom(x,130,T.z,620,IC);chips(x,150,T.z+8,96,46,{l:84,ay:-.3});for(let i=0;i<9;i++){const a=i*.349;cut4(x,140,T.z+7,1900,a,i%3?22:54,30);}for(const[w,h]of[[720,700],[300,900]])pillar(x,T.z,w,h,w===300?{a:WH,z:IC.a}:IC,58);for(let i=0;i<11;i++){const s=(i-5)/5;P(10,x+s*330,-6,T.z+(i%2?18:-16),{w:rnd(330,560),h:rnd(110,170),r:-1.57+s*.62,c:[.94,1.06,1.2],d:[.2,.44,.86],ad:0,l:76,gr:6,fo:.85,sy:180});}crack(x,T.z,1800,IC,110);mist(x,T.z,14,300);snow(x,320,T.z+6,70,640,{l:90});}}}
};
// —— 普攻 ——
const arw=(T,x,y,z,f,s,n=6,dy=0)=>{cross(x+f*24,y,z+4,150*s,9);for(let k=0;k<n;k++)T.on(T.t+k,()=>shot(x+f*(50+k*44),y+dy*k,z+4,.82*s,f>0?0:Math.PI,{len:220,a:k>n-3?(n-k)/3:1}));P(3,x+f*30,y,z,{w:34*s,h:120*s,c:ST.w,d:NB.a,l:11,p:[.86,.12,.1]});};
const bfx={
star:[(x,y,z,f,T)=>arw(T,x,y,z,f,1),(x,y,z,f,T)=>arw(T,x,y+10,z,f,1.05,6,-3),(x,y,z,f,T,k)=>arw(T,x,y+(k?16:-16),z,f,.95,6,k?-3:3),(x,y,z,f,T)=>{arw(T,x,y,z,f,1.6,7);ring(x+f*120,y,z+3,220,ST,17);tw(x+f*130,y,z+4,7,12);shake(8);}],
frost:[(x,y,z,f)=>{cut4(x+f*66,y,z+3,350,0,24,10);snow(x+f*120,y,z+3,4,40);},(x,y,z,f)=>{arc(x+f*34,y-26,z+3,f,350,.1,IC,{h:170,th:.36,l:14});chips(x+f*120,50,z+3,3,8);},(x,y,z,f,T,k)=>{cut4(x+f*(60+k*10),y+[14,-16,2][k],z+3+k,330+k*40,[.12,-.12,0][k]*f,18+k*6,9);if(k===2)cross(x+f*140,y,z+4,190,11,IC);},(x,y,z,f)=>{const X=x+f*50;crack(X,z,460,IC,48);gring(X,z,330,IC,20);for(let i=0;i<3;i++)P(10,X+(i-1)*46,0,z+(i%2?8:-6),{w:150+(i===1?60:0),h:66,r:-1.57+(i-1)*.4,c:[.94,1.06,1.2],d:[.2,.44,.86],ad:0,l:38,gr:5,fo:.8,sy:64});chips(X,40,z+4,9,14);mist(X,z,3,80);shake(9);}]
};
const pfx={
// 地上的星阵：五角星慢慢转，踩中就亮起来锁住
snare:{live(x,y,z,t){const g=Math.min(1,t/12),a=t>236?Math.max(.15,(266-t)/30):1;Q(0,8,x,z*.9,210*g,52*g,0,t*.02,0,ST.w,.8*a,ST.a,1,5,1,1);Q(0,3,x,z*.9,190*g,47*g,0,0,t*.02,ST.a,.9*a,ST.z,1,.9,.08,.05);for(let i=0;i<5;i++){const q=i*TAU/5+t*.03;S('star5',x+Math.cos(q)*78*g,8+Math.sin(t*.1+i)*4,z+Math.sin(q)*19,.24,{L:Math.sin(q)>0?1:0,a,r:t*.05});}if(t%8===0)P(1,x+rnd(-70,70),rnd(4,20),z+3,{vy:rnd(1,3),w:rnd(8,18),c:ST.w,d:ST.a,l:30,p:[1]});},
 hit(x,y,z){ring(x,70,z+3,260,ST,22);pillar(x,z,170,300,ST,34);for(let i=0;i<3;i++)P(3,x,40+i*50,z+4,{w:150,h:40,c:ST.w,d:ST.a,l:44+i*4,sg:-.1,p:[.9,.08,.06]});tw(x,60,z+4,10,10);shake(8);}}
};
// 被冻住时罩在身上的冰
const frozen=(f,t)=>{const a=Math.min(1,f.ic/10);S('icec',f.x,f.y-2,f.z+4,.94,{a:a*.95});if(t%6===0)snow(f.x,f.y+110,f.z+5,2,60);if(f.ic===1)chips(f.x,f.y+100,f.z+5,12,14);};
const parry=e=>{impact(2);cross(e.x+e.f*50,e.y,e.z+6,460,16,IC);ring(e.x+e.f*50,e.y,e.z+5,280,IC,18);chips(e.x+e.f*50,e.y,e.z+5,12,18);flash([.85,.95,1],.3);shake(12);};
return{fx,bfx,pfx,frozen,parry};};
