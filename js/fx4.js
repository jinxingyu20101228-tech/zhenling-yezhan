// 晏星、霍凛的演出。t 与 sim.js 的判定帧一一对应
const moreFX4=K=>{
const{P,glow,ring,gring,sparks,puff,dust,rock,arc,pillar,sigil,crack,boom,shock,shake,flash,impact,V,EC,S,Q,eo,ei,bk,spr,tugFx,WH}=K;
const ST=EC[17],FR=EC[18],DT=EC[19],RD={a:[1.1,.14,.13],z:[.36,.01,.04],w:[1.25,.72,.6]},SV={a:[.72,.84,.95],z:[.22,.28,.36],w:[1.2,1.24,1.28]},NB={a:[.36,.46,1.3],z:[.08,.1,.42],w:[1,1.05,1.3]},IC={a:[.62,.94,1.2],z:[.14,.38,.84],w:[1.15,1.24,1.3]};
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
// —— 镖 ——
// 旋转的燕尾镖，带一道弯月形的刀光
const fd=(x,y,z,s,rot,o={})=>{Q(o.L??1,1,x,-y+z*.9,150*s,150*s,0,0,0,(o.E||SV).a,.4*(o.a??1),(o.E||SV).a,1,.4);S('fdart',x,y,z,s,{r:rot,a:o.a??1,L:o.L??1,sy:o.sy||1,w:o.w||0});Q(o.L??1,3,x,-y+z*.9,128*s,128*s*(o.sy||1),-rot,0,1,(o.E||SV).w,.5*(o.a??1),(o.E||SV).a,1,.9,.06,.04);};
// “唰”的一道：极细极亮的刀光，前面白、尾巴带色
const zip=(x,y,X,Y,z,w=11,E=SV,l=9)=>{const dx=X-x,dy=Y-y,r=-Math.atan2(dy,dx),L=Math.hypot(dx,dy);P(2,(x+X)/2,(y+Y)/2,z,{w:L*1.15,h:w*2.4,r,c:E.w,d:E.a,l,fo:.25});P(2,(x+X)/2,(y+Y)/2,z+1,{w:L,h:w*.6,r,c:WH,d:E.w,l:l+2,fo:.25});};
// 赤旋珠：核心是着色器里绞转的血丝，外面套几圈倾斜的血环和刃片
const orb=(x,y,z,w,k,t,o={})=>{const L=o.L??1,a=o.a??1;Q(L,1,x,-y+z*.9,w*2.7,w*2.7,0,0,0,RD.a,.55*a,RD.z,1,.4);Q(L,30,x,-y+z*.9,w,w,0,0,o.s||0,WH,a,WH,0,k);for(let i=0;i<3;i++)Q(L,3,x,-y+z*.9,w*(1.34+i*.2),w*(.3+i*.1),i*1.05+t*(.16+i*.05)*(i%2?-1:1),0,i,RD.w,.95*a,RD.a,1,.92,.06,.04);for(let i=0;i<4;i++){const q=t*.42+i*1.571,n=Math.sin(q);Q(n>0?L:0,2,x+Math.cos(q)*w*.62,-(y+n*w*.2)+z*.9,w*.5,w*.07,Math.atan2(-Math.cos(q)*.32,-Math.sin(q)),0,0,WH,.9*a,RD.a,1,.3);}};
const drops=(x,y,z,n,R0,l=16)=>{for(let i=0;i<n*V.q;i++){const a=rnd(0,TAU),v=R0*rnd(.7,1.2);P(i%3?7:2,x+Math.cos(a)*v,y+Math.sin(a)*v,z+rnd(-8,8),{vx:-Math.cos(a)*v/l-Math.sin(a)*4,vy:-Math.sin(a)*v/l+Math.cos(a)*4,dr:1,w:i%3?rnd(14,34):rnd(50,110),h:i%3?undefined:7,al:i%3?0:1,l:l-1,c:i%3?RD.a:RD.w,d:i%3?RD.z:RD.a,ad:i%3?0:1});}};
const splash=(x,y,z,n,sp)=>puff(7,x,y,z,n,46,RD,sp,{ad:0,ay:-.5});
const fx={
// ——————————————————————————— 燕归
dart:{
 // 燕回：人在半空一闪一闪，镖贴着整片地面唰唰飞出去，再唰唰收回来
 s1(T,t){const m=T.me(),f=T.f,x0=T.x,Z=[-48,-14,20,54,92,130],hy=m.y+105;if(t===2){dust(m.x,m.z,5,80);ring(m.x,30,m.z,220,SV,16);for(let i=0;i<4;i++)zip(m.x+rnd(-60,60),0,m.x+rnd(-60,60),240,m.z+2,8);}
  if(t>=4&&t<44&&t%3===0){T.ghostAt(m.x+rnd(-70,70),m.y+rnd(-26,40),t%2?SV.a:RD.a,Math.random()<.5?-1:1);}
  if(t>=9&&t<46&&t%2===0){const a=rnd(-.5,.5),X=m.x+rnd(-40,40);zip(X-Math.cos(a)*150,hy-Math.sin(a)*150,X+Math.cos(a)*150,hy+Math.sin(a)*150,m.z+3,3.4,t%4?SV:RD,6);}
  // 六枚镖，每枚走自己的一条线
  Z.forEach((z,i)=>{const d=i*.7,D=430+((i*37)%60),out=cl((t-10-d)/12),bk2=cl((t-31-d)/11);if(t<10+d||bk2>=1)return;const u=out<1?1-Math.pow(1-out,2.2):1-bk2*bk2,wob=out>=1&&bk2<=0?Math.sin(t*.9+i)*16:0,X=x0+f*(20+D*u)+wob,Zz=lerp(m.z,z,Math.min(1,u*1.6)),Y=lerp(hy,46+(i%2)*22,Math.min(1,u*1.7));fd(X,Y,Zz,.86,t*.95+i,{L:Zz>m.z?1:0,sy:.62});const v=T['q'+i];if(v&&t%1===0)Q(Zz>m.z?1:0,2,(X+v[0])/2,-(Y+v[1])/2+(Zz+v[2])*.45,Math.hypot(X-v[0],Y-v[1])*1.3+40,9,-Math.atan2((Y-Zz*.9)-(v[1]-v[2]*.9),X-v[0]),0,0,SV.w,.9,SV.a,1,.3);T['q'+i]=[X,Y,Zz];});
  // 刀光交错
  if((t>=12&&t<=24)||(t>=26&&t<=30&&t%2)||(t>=33&&t<=44)){const out=t<30;for(let i=0;i<2;i++){const X=x0+f*(out?60+(t-12)*28:460-(t-33)*34),z=rnd(-48,130),a=rnd(-.32,.32),l=rnd(150,250);zip(X-f*l*.7,44-Math.sin(a)*l*.8,X+f*l*.7,60+Math.sin(a)*l*.8,z,rnd(2.6,5),i?SV:t%3?SV:RD,7);}if(t%3===0){sparks(x0+f*(out?60+(t-12)*28:460-(t-33)*34),60,rnd(-40,120),6,SV,13);shake(4);}}
  if(t===26){for(let i=0;i<7;i++){const z=Z[i%6],X=x0+f*rnd(180,460);zip(X-150,30+rnd(0,90),X+150,30+rnd(0,90),z,5,i%3?SV:RD,10);}gring(x0+f*300,40,620,SV,18);shake(9);}
  if(t===43){ring(m.x,hy,m.z,200,SV,16);for(let i=0;i<6;i++){const a=i*1.047;zip(m.x+Math.cos(a)*170,hy+Math.sin(a)*170,m.x+Math.cos(a)*30,hy+Math.sin(a)*30,m.z+4,9);}sparks(m.x,hy,m.z+4,12,SV,12);}},
 // 掷羽：三枚镖前后脚出手，唰唰唰钉进地里
 s2(T,t){const m=T.me(),f=T.f,y=112,TG=[[170,-30],[310,34],[450,0]];if(t===2)ring(m.x+f*30,y,m.z,170,SV,14,{sg:-.5});
  TG.forEach(([D,dz],i)=>{const h=8+i*3,L=11;if(t===h){zip(m.x,y,m.x+f*150,y-10,m.z+3,6,i%2?RD:SV,8);sparks(m.x+f*50,y,m.z+3,5,SV,10);}if(t>=h&&t<h+L){const u=(t-h)/L,X=T.x+f*(40+(D-40)*u),Z=lerp(m.z,T.z+dz,u),Y=lerp(y,30,u*u);fd(X,Y,Z,.8,t*1.1+i,{sy:lerp(1,.6,u),L:Z>m.z?1:0});Q(Z>m.z?1:0,2,X-f*70,-(Y+8)+Z*.9,170,8,f*.12,0,0,SV.w,.9,SV.a,1,.3);if(t%2===0)zip(X-f*150,Y+rnd(-16,30),X+f*20,Y+rnd(-14,14),Z+2,3,i%2?RD:SV,7);}});
  if(t===21)shake(6);},
 // 收羽：抬手一勾，镖拖着红线飞回来
 s5(T,t){const m=T.me();if(t===3){ring(m.x,110,m.z,230,RD,18,{sg:-.6});glow(m.x,110,m.z,260,RD.a,16,.8);}if(t>4&&t<26&&t%2===0){const a=rnd(0,TAU);zip(m.x+Math.cos(a)*120,110+Math.sin(a)*110,m.x+Math.cos(a)*24,110+Math.sin(a)*24,m.z+3,3.4,t%4?RD:SV,7);}},
 // 穿燕：人化成一道影子穿过去
 s3(T,t){const m=T.me();if(t===1){ring(m.x,100,m.z,200,SV,14,{w:110,h:240});dust(m.x,m.z,4,70);}if(t<=12){T.ghost(t%2?SV.a:RD.a);const v=T.v||m;for(let i=0;i<3;i++){const y=rnd(24,190);zip(v.x-(m.x-v.x)*rnd(.5,2.4),y,m.x,y+rnd(-8,8),m.z+2,rnd(3,6),i?SV:RD,9);}T.v={x:m.x,z:m.z};}
  if(t===6)arc(m.x,104,m.z+4,m.f,360,-.25,SV,{h:150,th:.3,l:13});if(t===13){ring(m.x,100,m.z,170,SV,14);dust(m.x,m.z,3,60);}},
 // 燕回·穿花：快到只剩两道影子，在对手身边来回穿，留下一张刀光的网
 lk(T,t){const x=T.x,y=165;if(t===2)sigil(x,4,T.z,440,RD,64,{h:108,L:0,p:[3,1.4,1]});if(t>=12&&t<64){const n=(t-12)/5|0;if((t-12)%5===0){const a=n*2.2+.4,D=270,X=x+Math.cos(a)*D,Y=y+Math.sin(a)*D*.62,X2=x-Math.cos(a)*D,Y2=y-Math.sin(a)*D*.62;for(const[E,o]of[[SV,0],[RD,.5]]){const c=Math.cos(o),s=Math.sin(o),px=(X-x)*c-(Y-y)*s,py=(X-x)*s+(Y-y)*c;zip(x+px,y+py,x-px,y-py,T.z+4,20,E,15);T.ghostAt(x-px*.9,Math.max(0,y-py*.9-105),E.a,px>0?1:-1);}sparks(x,y,T.z+5,9,SV,16);ring(x,y,T.z,170,RD,13);shake(8);V.ca=Math.max(V.ca,.8);}for(const k of[0,1]){const a=t*.55+k*Math.PI;fd(x+Math.cos(a)*190,y+Math.sin(a)*70,T.z+(Math.sin(a)>0?6:-6),.6,t*.9,{L:Math.sin(a)>0?1:0});}}
  if(t===67){impact(3);for(let i=0;i<9;i++){const a=i*.349;zip(x-Math.cos(a)*430,y-Math.sin(a)*430,x+Math.cos(a)*430,y+Math.sin(a)*430,T.z+6,i%2?16:30,i%3?SV:RD,24);}boom(x,y,T.z,360,RD);boom(x,y,T.z,220,SV);crack(x,T.z,900,RD,66);flash([1,.9,.88],.4);shake(28);}},
 // 掷羽·千镖：悬在头顶撒下一场镖雨
 rk(T,t){const x=T.x,m=T.me();if(t===2)sigil(x,4,T.z,460,SV,66,{h:112,L:0,p:[6,-1.6,1]});if(t>10&&t<60&&t%4===0)T.ghostAt(m.x+rnd(-80,80),m.y+rnd(-20,30),t%8?SV.a:RD.a,1);if(t>=14&&t<62)for(let i=0;i<2;i++){const X=x+rnd(-210,210),z=T.z+rnd(-22,22),Y=rnd(20,240),a=rnd(-.16,.16);zip(X-Math.sin(a)*420,Y+420,X,Y,z+3,13,i?SV:RD,9);P(3,X,Y,z+3,{w:60,c:SV.w,d:SV.a,l:9,p:[.84,.15,.18]});spr('fdart',X-Math.sin(a)*380,Y+400,z+4,{s:.42,vx:Math.sin(a)*42,vy:-42,dr:1,vr:.9,l:9,fo:.9});if(t%5===0)shake(5);}
  if(t>=58&&t<69){fd(x,680-(t-58)*52,T.z+6,2.6,t*1.1,{w:(t-58)/16,sy:.8});}if(t===69){impact(4);boom(x,120,T.z,420,SV);fd(x,60,T.z+6,2.8,1,{});for(let i=0;i<14;i++){const a=i*TAU/14;zip(x,110,x+Math.cos(a)*460,110+Math.sin(a)*300,T.z+6,20,i%3?SV:RD,22);spr('fdart',x,110,T.z+6,{s:rnd(.3,.6),vx:Math.cos(a)*24,vy:Math.sin(a)*20+4,ay:-.4,dr:.97,vr:.7,l:46,fo:.7});}crack(x,T.z,1100,SV,74);pillar(x,T.z,260,420,RD,34);flash([1,.95,.95],.4);shake(30);}},
 // 赤旋珠：血滴凝成珠，越转越快；他和自己的影子从两边一起按上去
 x(T,t){const x=T.x,d=T.f,m=T.me(),cy=165,BO=146,Y=q=>q.y+(t<78?250:118),X=(q,s)=>q.x+s*(t<78?6:74),W=t<78?lerp(10,230,eo((t-26)/46)):230+Math.min(1,(t-78)/40)*50,sp=cl((t-30)/90);
  if(t===2)sigil(x,4,T.z,600,RD,140,{h:146,L:0,p:[5,1,1]});if(t%2===0&&t<BO)P(1,x+rnd(-700,700),rnd(0,420),-24,{vy:rnd(1,3),w:rnd(8,22),c:RD.w,d:RD.a,l:46,L:0,p:[1]});
  const who=[[m,d,1],[{x:-m.x,y:m.y,z:m.z},-d,.86]];
  // 凝珠
  if(t>=26&&t<136)for(const[q,s,k]of who){const px=X(q,s),py=Y(q),w=W*k*(1+Math.sin(t*.7)*.02);if(t<80){drops(px,py,T.z+4,5*k,300-cl((t-26)/60)*90);if((t-26)%10===0){ring(px,py,T.z+3,w*1.9+90,RD,16,{sg:-.6});}if((t-30)%16===0){gring(q.x,q.z,320+t*3,RD,20);shake(3+t*.06);V.ca=Math.max(V.ca,.7);}}orb(px,py,T.z+5,w,sp,t,{s:s>0?0:3});}
  // 冲上去，拖出长长的血光
  if(t>=79&&t<90)for(const[q,s,k]of who){T.ghostAt(q.x,0,RD.a,s);for(let i=0;i<3;i++)zip(q.x-s*rnd(60,330),rnd(30,190),q.x,rnd(30,190),T.z+2,12*k,RD,12);splash(X(q,s),Y(q),T.z+3,2,8);}
  if(t===90){impact(3);flash([1,.6,.5],.5);shock(x,cy,T.z,1.8);boom(x,cy,T.z,330,RD);gring(x,T.z,800,RD,26);shake(26);}
  // 顶着磨：血丝绕着对手绞
  if(t>=90&&t<136){const u=(t-90)/46;for(let i=0;i<2;i++){const a=t*.8+i*Math.PI+rnd(-.3,.3);P(2,x+Math.cos(a)*190,cy+Math.sin(a)*150,T.z+6,{vx:-Math.sin(a)*22,vy:Math.cos(a)*18,dr:.94,w:rnd(130,230),h:12,al:1,l:11,c:RD.w,d:RD.a});}V.warp(x,cy,.22+u*.4,.015+u*.02);if((t-90)%5===0){splash(x,cy,T.z+5,3,15);sparks(x,cy,T.z+6,12,RD,22);ring(x,cy,T.z+2,300+u*220,RD,13);shake(9+u*8);V.ca=Math.max(V.ca,1.2+u);}}
  // 珠子脱手，两颗并成一颗，越缩越亮，然后炸开
  if(t>=136&&t<BO){const u=(t-136)/10,w=lerp(330,90,u*u);orb(x,cy,T.z+7,w,1,t*1.8);Q(1,1,x,-cy,300+u*500,300+u*500,0,0,0,RD.a,.6,RD.a,1,.5);drops(x,cy,T.z+7,10,420,9);shake(8+u*12);V.warp(x,cy,.7+u*1.5,.04+u*.1);}
  if(t===BO){impact(8,1);flash([1,.82,.74],1);shake(58);for(let i=0;i<3;i++)shock(x,cy,T.z,3-i*.6,.026+i*.014);boom(x,cy,T.z,620,RD);splash(x,cy,T.z+7,26,40);for(let i=0;i<16;i++){const a=i*TAU/16;zip(x+Math.cos(a)*90,cy+Math.sin(a)*90,x+Math.cos(a)*820,cy+Math.sin(a)*820,T.z+7,i%2?20:46,i%4?RD:SV,30);}for(let i=0;i<5;i++)P(3,x,cy,T.z+5,{w:360+i*280,c:i%2?RD.w:RD.a,d:RD.z,l:34+i*3,sg:1.2,p:[.93,.05,0]});for(const[w,h]of[[640,760],[240,940]])pillar(x,T.z,w,h,w===240?{a:RD.w,z:RD.a}:RD,56);for(let i=0;i<22*V.q;i++){const a=rnd(0,TAU),v=rnd(12,40);spr('fdart',x,cy,T.z+7,{s:rnd(.3,.8),vx:Math.cos(a)*v,vy:Math.sin(a)*v+4,ay:-.35,dr:.97,vr:rnd(-.6,.6),l:78,fo:.7});}crack(x,T.z,1600,RD,100);for(let i=0;i<4;i++)T.on(BO+i*5,()=>gring(x,T.z,900+i*200,RD,34));}
  if(t>BO&&t<BO+16){const u=(t-BO)/16;Q(1,30,x,-cy,260+u*900,260+u*900,0,0,4,WH,(1-u)*.8,WH,0,1);V.warp(x,cy,-1.6*(1-u),-.18*(1-u));}}},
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
 // 万星归弦：踩星穿行，五颗星连成阵，正上方一箭贯下，星阵炸开
 x(T,t){const x=T.x,d=T.f,m=T.me(),TC=140,BO=156,ND=[[-300,26],[0,590],[300,26],[-470,370],[470,370]].map(([a,b])=>[x+a*d,b+92]),AT=[29,47,61,75,89,103],cy=300;
  if(t===2)sigil(x,4,T.z,560,ST,120,{h:138,L:0,p:[5,.6,1]});for(let k=0;k<2;k++)if(t>8&&t<BO&&Math.random()<V.q)P(1,x+rnd(-760,760),rnd(60,820),-34,{w:rnd(8,26),c:k?ST.w:NB.w,d:ST.a,l:44,L:0,p:[1]});
  // 走位：拖出星光与残影
  if(t>21&&t<112&&(t<29||AT.some(q=>t<=q&&t>q-6))||t>109&&t<117||t>147&&t<167){T.ghost(t%2?ST.a:NB.a);const v=T.v||m;P(2,(m.x+v.x)/2,(m.y+v.y)/2+100,m.z-2,{w:Math.hypot(m.x-v.x,m.y-v.y)+70,h:40,r:-Math.atan2(m.y-v.y,m.x-v.x),c:ST.w,d:NB.a,l:14});tw(m.x,m.y+90,m.z,2,5);}T.v={x:m.x,y:m.y};
  // 踩过的星与连线
  const on=k=>cl((t-AT[k])/5),fade=t>BO?cl((BO+14-t)/14):1;if(fade>0){for(let k=0;k<5;k++){const g=on(k);if(g<=0)continue;const pu=1+Math.max(0,1-Math.abs(t-AT[k]-3)/6)*.8+(t>TC?.5*Math.sin(t*.9)*.4+.3:0);S('star5',ND[k][0],ND[k][1],-14,1.05*bk(g)*pu,{r:t*.02+k,L:0,a:fade});Q(0,1,ND[k][0],-ND[k][1],260*pu,260*pu,0,0,0,ST.a,.6*g*fade,ST.a,1,.4);}
   for(let k=1;k<=5;k++){const g=cl((t-AT[k]+5)/6);if(g<=0)continue;const A=ND[k-1],B=ND[k%5],X=lerp(A[0],B[0],g),Y=lerp(A[1],B[1],g),W=t>TC?26+6*Math.sin(t*.8):13,dx=X-A[0],dy=Y-A[1];Q(0,2,(X+A[0])/2,-(Y+A[1])/2,Math.hypot(dx,dy)*1.04,W*2.6,-Math.atan2(dy,dx),0,0,NB.a,.7*fade,NB.a,1,.2);Q(0,2,(X+A[0])/2,-(Y+A[1])/2,Math.hypot(dx,dy)*1.03,W,-Math.atan2(dy,dx),0,0,ST.w,fade,ST.a,1,.3);}}
  AT.forEach((q,k)=>{if(t===q){const A=ND[k%5];cross(A[0],A[1],T.z+4,360,16);ring(A[0],A[1],T.z,220,ST,16);tw(A[0],A[1],T.z+3,6,10);shake(6);}});
  // 每颗星上连放三箭
  for(const h of[33,37,41,50,54,64,68,78,82,92,96,107]){const k=h<44?0:h<58?1:h<72?2:h<86?3:h<100?4:0,A=ND[k],X=x,Y=310,u=(t-h+5)/5,a=Math.atan2(Y-A[1],X-A[0]),D=Math.hypot(X-A[0],Y-A[1]);if(u>0&&u<1.5)shot(A[0]+Math.cos(a)*(40+D*u),A[1]+Math.sin(a)*(40+D*u),T.z+5,1.35,a,{len:420});if(t===h){cross(X+rnd(-34,34),Y+rnd(-40,40),T.z+7,rnd(230,340),12);sparks(X,Y,T.z+6,10,ST,19);ring(X,Y,T.z+4,190,ST,13);shake(8);V.ca=Math.max(V.ca,.9);}}
  // 悬在头顶，巨弓朝下拉满
  if(t>=112&&t<TC+8){const u=cl((t-114)/26),g=eo((t-112)/10)*(t>TC?cl((TC+8-t)/8):1),Y=m.y+70;S('sbow',x,Y,-8,1.75*g,{r:Math.PI/2,L:0,a:g,sx:1-u*.15});Q(0,1,x,-Y,900*g,460*g,0,0,0,ST.a,.55*g,NB.a,1,.3);if(t<TC){shot(x,Y+40+u*90-60,T.z+6,2.3,-Math.PI/2,{len:130,a:cl((t-114)/6),w:u*.7});for(let i=0;i<4*V.q;i++){const X=x+rnd(-640,640),Y2=rnd(40,760),q=20;P(2,X,Y2,rnd(-20,20),{vx:(x-X)/q,vy:(Y-Y2)/q,dr:1,w:90,h:7,al:1,l:q-1,c:ST.w,d:ST.a,L:i%2});}if(t%6===0)ring(x,Y,-6,460,ST,18,{sg:-.6,L:0});shake(1+u*7);}}
  if(t>=TC-1&&t<TC+5)shot(x,690-(t-TC+1)*170,T.z+8,3.3,-Math.PI/2,{len:640});
  if(t===142){impact(4);flash([1,1,.86],.6);shake(30);shock(x,300,T.z,1.8);boom(x,300,T.z,300,ST);P(2,x,330,T.z+7,{w:1300,h:80,r:Math.PI/2,c:ST.w,d:ST.a,l:26,fo:.3});crack(x,T.z,1100,ST,90);gring(x,T.z,900,ST,30);}
  if(t>142&&t<BO){const u=(t-142)/14;Q(1,1,x,-cy,500+u*700,500+u*700,0,0,0,ST.a,.5*u,ST.a,1,.5);V.ca=Math.max(V.ca,u*1.5);shake(4+u*12);if(t%2)cross(x+rnd(-300,300),cy+rnd(-260,300),T.z+6,rnd(160,340),9);}
  if(t===BO){impact(7,1);flash([1,1,.86],1);shake(56);for(let i=0;i<3;i++)shock(x,cy,T.z,3-i*.6,.026+i*.014);boom(x,cy,T.z,620,ST);ND.forEach((A,k)=>{boom(A[0],A[1],T.z,230,k%2?NB:ST);const B=ND[(k+1)%5];P(2,(A[0]+B[0])/2,(A[1]+B[1])/2,T.z+6,{w:Math.hypot(A[0]-B[0],A[1]-B[1])*1.25,h:90,r:-Math.atan2(B[1]-A[1],B[0]-A[0]),c:WH,d:ST.a,l:30,fo:.3});tw(A[0],A[1],T.z+6,12,24,{l:70});});for(const[w,h]of[[640,900],[260,1000]])pillar(x,T.z,w,h,w===260?{a:WH,z:ST.a}:ST,56);cross(x,cy,T.z+8,2000,38);tw(x,cy,T.z+7,60,42,{l:84});crack(x,T.z,1600,ST,90);for(let i=0;i<5;i++)T.on(BO+i*5,()=>gring(x,T.z,900+i*190,i%2?NB:ST,36));}
  for(let i=0;i<11;i++)rain(x-620+i*124,T.z+(i%2?16:-16),t,BO+8+(i*7)%34,1.15,.12);if(t>BO+8&&t<BO+42&&t%4===0)stick(x+rnd(-600,600),T.z+rnd(-20,30),1);if(t===166){ring(m.x,20,m.z,240,ST,20);dust(m.x,m.z,5,80);}}},
// ——————————————————————————— 霍凛
frost:{
 // 寒星：冰枪脱手，钉进地里
 s1(T,t){const f=T.f,m=T.me(),y=118;if(t<8){const u=t/8;glow(m.x-f*30,150,m.z,120+u*160,IC.a,5,.5);for(let i=0;i<2;i++){const a=rnd(0,TAU);P(2,m.x+Math.cos(a)*120,150+Math.sin(a)*110,m.z+2,{vx:-Math.cos(a)*10,vy:-Math.sin(a)*10,dr:1,w:56,h:7,al:1,l:11,c:IC.w,d:IC.a});}}
  if(t===8){ring(T.X(70),y,T.z,240,IC,18,{w:90,h:260});cross(T.X(60),y,T.z+4,300,13,IC);shock(T.X(60),y,T.z,.8);chips(T.X(60),y,T.z+3,7,12);shake(9);}
  if(t>=7&&t<22&&T.foe()){const X=T.X(60+(t-7)*44),o=T.foe(),hit=(o.s==='hurt'||o.s==='air')&&(X-o.x)*f>60;if(!hit||t<24)lance(X,y-(t-7)*1.5,T.z+4,.78,f>0?-.03:Math.PI+.03);snow(X,y,T.z+3,3,40);if(t%3===1)P(3,X-f*80,y,T.z,{w:46,h:180,c:IC.w,d:IC.a,l:14,p:[.86,.12,.1]});}
  if(t===27&&m.lc>0){const X=m.lcx,Z=m.lcz;boom(X,40,Z,150,IC);chips(X,30,Z+3,10,14);crack(X,Z,360,IC,46);mist(X,Z,3,70);for(const k of[-1,1])S('ispk',X+k*34,0,Z-4,.3,{r:k*.3,L:0});shake(8);}},
 // 追枪：拖着一道霜闪到枪边，拔枪横扫
 s4(T,t){const m=T.me(),f=m.f;if(t<7){if(t%2)T.ghost(IC.a);for(let i=0;i<3;i++)P(2,lerp(T.x,m.x,rnd(.2,1)),rnd(20,190),m.z-2,{w:rnd(200,360),h:rnd(6,13),c:IC.w,d:IC.a,l:12});snow(m.x,70,m.z,4,60);}if(t===2)P(2,(T.x+m.x)/2,110,T.z,{w:Math.abs(T.x-m.x)+260,h:60,c:IC.w,d:IC.a,l:16});
  if(t===7){for(const k of[-1,1])arc(m.x+k*20,110,m.z+4,k*f,430,k*.12,IC,{h:200,th:.42,l:18});gring(m.x,m.z,480,IC,24);boom(m.x+f*50,100,m.z,190,IC);chips(m.x,60,m.z+4,16,20);mist(m.x,m.z,5,120);shake(13);}
  if(t>=8&&t<17)for(let i=0;i<7;i++){const a=i*TAU/7,n=Math.sin(a);S('ispk',m.x+Math.cos(a)*125,0,m.z+n*26,.46,{sy:bk((t-8)/5)*(t>13?(17-t)/4:1),r:-Math.cos(a)*-.3,L:n>0?1:0});}},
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
 // 霜河一枪：双枪架住 → 退远蓄力 → 掷枪钉穿冻住 → 掠过 → 背后炸开
 x(T,t){const x=T.x,d=T.f,m=T.me(),cy=200,TH=121,HT=125,BO=158;
  if(t===2)sigil(x,4,T.z,620,IC,150,{h:150,L:0,p:[6,.4,1]});if(t===14){crack(x,T.z,1700,IC,170);mist(m.x,T.z,8,200);shake(14);}
  if(t<BO)snow(x,300,T.z+rnd(-20,20),4,720,{l:74,vx:-2.6*d,L:t%2});
  // 两杆冰枪从左右地里斜刺出来，在胸前交叉
  if(t>=8&&t<BO)for(const k of[-1,1]){const u=bk((t-8)/9),a=Math.PI/2-k*.62,q=(1-u)*420;lance(x-Math.cos(a)*q+k*8,cy-20-Math.sin(a)*q,T.z+(k>0?6:-6),1.12,a,{a:cl((t-8)/4),L:k>0?1:0,w:Math.max(0,1-(t-14)/8)*.7});}
  if(t===16){impact(2);cross(x,cy,T.z+7,520,18,IC);boom(x,cy,T.z,240,IC);chips(x,cy,T.z+6,22,22);for(const k of[-1,1]){boom(x+k*150,20,T.z,150,IC);chips(x+k*150,20,T.z+4,8,15);}flash([.85,.95,1],.35);shake(20);}
  // 退到远处
  if(t>=27&&t<=41){if(t%2)T.ghost(IC.a);for(let i=0;i<3;i++)P(2,m.x+d*rnd(20,180),rnd(20,190),m.z-2,{w:rnd(200,360),h:rnd(6,12),c:IC.w,d:IC.a,l:12});mist(m.x,m.z,1,70);}
  // 长蓄力：枪在头顶越凝越大，冰面朝他开裂，风雪倒卷
  if(t>=40&&t<TH){const u=(t-40)/(TH-40),X=m.x+d*20,Y=265+u*26,s=lerp(.35,1.75,eo(u)*.55+u*.45),sh=u>.6?rnd(-3,3)*u:0;Q(0,1,X,-Y,(340+u*620),(340+u*620),0,0,0,IC.a,.35+.4*u,IC.a,1,.3);lance(X-d*30*s,Y+sh,T.z+6,s,d>0?0:Math.PI,{w:u>.85?(u-.85)*4:0});
   for(let i=0;i<4*V.q;i++){const a=rnd(0,TAU),r=rnd(260,620),q=18;P(i%3?2:10,X+Math.cos(a)*r,Y+Math.sin(a)*r*.7,T.z+rnd(-10,10),i%3?{vx:-Math.cos(a)*r/q,vy:-Math.sin(a)*r*.7/q,dr:1,w:90,h:7,al:1,l:q-1,c:IC.w,d:IC.a}:{vx:-Math.cos(a)*r/q,vy:-Math.sin(a)*r*.7/q,dr:1,w:rnd(20,44),h:rnd(10,18),r:rnd(0,6),vr:.2,l:q-1,c:[.94,1.06,1.2],d:[.2,.44,.86],ad:0});}
   if((t-40)%14===0){ring(X,Y,T.z+4,520,IC,22,{sg:-.62});gring(m.x,m.z,420+u*400,IC,26);shake(5+u*8);}if((t-40)%20===4){cross(X,Y,T.z+7,360+u*420,14,IC);V.ca=Math.max(V.ca,.8+u);}
   for(let i=0;i<7;i++){const S0=48+i*10;spike(m.x-d*(60-i*4)+d*i*-26,m.z+(i%2?14:-14),t,S0,.5+i*.07,-d*(.2+i*.06),{L:i%2?1:0});}
   if(t>=48){S('icec',x,cy-120,T.z+3,1.05,{a:cl((t-48)/60)*.55});}shake(.6+u*4);}
  // 掷出
  if(t===TH){flash([.9,.97,1],.45);ring(m.x+d*90,250,T.z,420,IC,22,{w:140,h:460});shock(m.x+d*90,240,T.z,1.5);mist(m.x,m.z,8,150);shake(24);}
  if(t>=TH&&t<HT){const u=(t-TH+1)/4;lance(lerp(m.x+d*60,x-d*60,u),lerp(270,cy,u),T.z+8,1.9,d>0?-.1:Math.PI+.1);P(2,lerp(m.x,x,u*.6),lerp(270,cy,u*.6),T.z+4,{w:760,h:110,r:d*.1,c:IC.w,d:IC.a,l:18});}
  if(t===HT){impact(5);flash([.92,.98,1],.8);shake(40);shock(x,cy,T.z,2.2);P(2,x,cy,T.z+8,{w:1800,h:110,r:d*.1,c:WH,d:IC.a,l:26,fo:.3});boom(x,cy,T.z,360,IC);chips(x+d*60,cy,T.z+7,40,34);cross(x,cy,T.z+9,900,22,IC);crack(x,T.z,1400,IC,80);for(let i=0;i<3;i++)P(3,x+d*i*130,cy,T.z+5,{w:120,h:460+i*50,c:IC.w,d:IC.a,l:26+i*3,sg:1,p:[.9,.08,.06]});}
  // 整个人冻成一座冰，巨枪插在里面
  if(t>=HT&&t<BO){const u=cl((t-HT)/8),v=cl((t-146)/12),j=t>148?rnd(-4,4)*v:0;lance(x-d*40+j,cy+6,T.z-3,1.75,d>0?-.1:Math.PI+.1,{L:0});for(let i=0;i<10;i++){const a=i*TAU/10+.3,n=Math.sin(a);spike(x+Math.cos(a)*(150+j),T.z+n*30,t,HT+(i%5),1.35+(i%3)*.3,-Math.cos(a)*.42,{L:n>0?1:0});}S('icec',x+j,40,T.z+5,1.45*bk(u),{a:.95,w:v*.8});if(t>140){Q(1,1,x,-cy,300+v*500,300+v*500,0,0,0,IC.a,.4+.5*v,IC.a,1,.4);V.ca=Math.max(V.ca,v*1.6);shake(3+v*10);if(t%3===0)link(x+rnd(-120,120),40,x+rnd(-120,120),rnd(260,400),T.z+7,1,IC);}snow(x,240,T.z+7,3,220);}
  // 掠过
  if(t>=126&&t<=147){if(t%2)T.ghost(IC.a);for(let i=0;i<4;i++)P(2,m.x-d*rnd(20,220),m.y+rnd(20,190),m.z+2,{w:rnd(240,420),h:rnd(6,14),c:IC.w,d:IC.a,l:13});mist(m.x,m.z,1,80);if(t===141){cut4(x,cy,T.z+9,1500,-d*.12,60,20);cut4(x,cy,T.z+9,1200,d*.5,34,18);shake(14);}}
  if(t===BO){impact(8,1);flash([.92,.98,1],1);shake(58);for(let i=0;i<3;i++)shock(x,cy,T.z,3-i*.6,.026+i*.014);boom(x,cy,T.z,640,IC);chips(x,cy,T.z+8,90,48,{l:88,ay:-.3});for(let i=0;i<14;i++){const a=i*TAU/14;P(10,x+Math.cos(a)*40,cy+Math.sin(a)*40,T.z+6,{w:rnd(420,640),h:rnd(90,150),r:-a,vx:Math.cos(a)*7,vy:Math.sin(a)*7,dr:.94,c:[.94,1.06,1.2],d:[.2,.44,.86],ad:0,l:56,gr:4,fo:.7});cut4(x+Math.cos(a)*300,cy+Math.sin(a)*300,T.z+7,900,-a,i%2?26:50,30);}for(const[w,h]of[[720,800],[280,980]])pillar(x,T.z,w,h,w===280?{a:WH,z:IC.a}:IC,58);crack(x,T.z,1800,IC,110);mist(x,T.z,14,320);snow(x,320,T.z+6,80,720,{l:96});for(let i=0;i<4;i++)T.on(BO+i*6,()=>gring(x,T.z,1000+i*220,IC,36));}
  if(t>BO&&t<BO+36&&t%5===0){const X=x+rnd(-420,420);boom(X,rnd(40,300),T.z,rnd(110,190),IC);chips(X,120,T.z+5,6,16);shake(7);}}}
};
// —— 普攻 ——
const arw=(T,x,y,z,f,s)=>{cross(x+f*24,y,z+4,150*s,9);P(3,x+f*30,y,z,{w:34*s,h:120*s,c:ST.w,d:NB.a,l:11,p:[.86,.12,.1]});let end=0;for(let k=0;k<7;k++)T.on(T.t+k,()=>{if(end)return;const o=T.foe(),X=x+f*(60+k*100);if((o.s==='hurt'||o.s==='air')&&(X-o.x)*f>-20&&Math.abs(o.z-z)<60&&Math.abs(o.x-x)<700){end=1;cross(o.x,o.y+112,z+5,170*s,10);return;}shot(X,y,z+4,.86*s,f>0?0:Math.PI,{len:330,a:k>5?.5:1});});};
const bfx={
dart:[(x,y,z,f)=>{zip(x-f*20,y-14,x+f*120,y+10,z+3,11,SV,9);sparks(x+f*90,y,z+3,5,SV,10);},(x,y,z,f)=>{zip(x-f*20,y+18,x+f*120,y-14,z+3,11,SV,9);sparks(x+f*90,y,z+3,5,SV,10);},(x,y,z,f,T,k)=>{arc(x+f*22,y,z+3,k?-f:f,250,k?.5:-.4,SV,{th:.3,l:12});zip(x-f*30,y+(k?-34:34),x+f*110,y+(k?34:-34),z+4,9,k?RD:SV,9);},(x,y,z,f,T)=>{const X=x+f*46;for(let i=0;i<4;i++)zip(X+(i-1.5)*40-30,250,X+(i-1.5)*52,8,z+4,13,i%2?RD:SV,13);boom(X,50,z,150,SV);crack(X,z,330,SV,42);const Z0=T.me().z,x0=T.me().x;for(let k=0;k<8;k++)T.on(T.t+k,()=>{const u=(k+1)/8,Y=lerp(130,34,u*u),XX=x0+f*(50+360*u);fd(XX,Y,Z0+3,.86,T.t*1.1,{sy:lerp(1,.6,u)});Q(1,2,XX-f*80,-(Y+10)+Z0*.9,190,8,f*.16,0,0,SV.w,.9,SV.a,1,.3);zip(XX-f*150,Y+rnd(-10,30),XX,Y+rnd(-10,10),Z0+4,3.4,k%2?RD:SV,7);});gring(X,z,280,SV,18);shake(8);}],
star:[(x,y,z,f,T,k)=>{if(!k)arw(T,x,y,z,f,1);},(x,y,z,f,T,k)=>{if(!k)arw(T,x,y+8,z,f,1.05);},(x,y,z,f,T,k)=>{if(k%6===0)arw(T,x,y+(k?14:-14),z,f,.95);},(x,y,z,f,T,k)=>{if(k)return;arw(T,x,y,z,f,1.6);ring(x+f*60,y,z+3,200,ST,17);tw(x+f*60,y,z+4,7,12);shake(8);}],
frost:[(x,y,z,f)=>{cut4(x+f*66,y,z+3,350,0,24,10);snow(x+f*120,y,z+3,4,40);},(x,y,z,f)=>{arc(x+f*34,y-26,z+3,f,350,.1,IC,{h:170,th:.36,l:14});chips(x+f*120,50,z+3,3,8);},(x,y,z,f,T,k)=>{cut4(x+f*(60+k*10),y+[14,-16,2][k],z+3+k,330+k*40,[.12,-.12,0][k]*f,18+k*6,9);if(k===2)cross(x+f*140,y,z+4,190,11,IC);},(x,y,z,f)=>{const X=x+f*50;crack(X,z,460,IC,48);gring(X,z,330,IC,20);for(let i=0;i<3;i++)P(10,X+(i-1)*46,0,z+(i%2?8:-6),{w:150+(i===1?60:0),h:66,r:-1.57+(i-1)*.4,c:[.94,1.06,1.2],d:[.2,.44,.86],ad:0,l:38,gr:5,fo:.8,sy:64});chips(X,40,z+4,9,14);mist(X,z,3,80);shake(9);}]
};
const pfx={
// 地上的星阵：五角星慢慢转，踩中就亮起来锁住
snare:{live(x,y,z,t){const g=Math.min(1,t/12),a=t>236?Math.max(.15,(266-t)/30):1;Q(0,8,x,z*.9,210*g,52*g,0,t*.02,0,ST.w,.8*a,ST.a,1,5,1,1);Q(0,3,x,z*.9,190*g,47*g,0,0,t*.02,ST.a,.9*a,ST.z,1,.9,.08,.05);for(let i=0;i<5;i++){const q=i*TAU/5+t*.03;S('star5',x+Math.cos(q)*78*g,8+Math.sin(t*.1+i)*4,z+Math.sin(q)*19,.24,{L:Math.sin(q)>0?1:0,a,r:t*.05});}if(t%8===0)P(1,x+rnd(-70,70),rnd(4,20),z+3,{vy:rnd(1,3),w:rnd(8,18),c:ST.w,d:ST.a,l:30,p:[1]});},
 hit(x,y,z){ring(x,70,z+3,260,ST,22);pillar(x,z,170,300,ST,34);for(let i=0;i<3;i++)P(3,x,40+i*50,z+4,{w:150,h:40,c:ST.w,d:ST.a,l:44+i*4,sg:-.1,p:[.9,.08,.06]});tw(x,60,z+4,10,10);shake(8);}}
};
// 被冻住时罩在身上的冰
const frozen=(f,t)=>{const a=Math.min(1,f.ic/10);S('icec',f.x,f.y-2,f.z+4,.94,{a:a*.95});if(t%6===0)snow(f.x,f.y+110,f.z+5,2,60);if(f.ic===1)chips(f.x,f.y+100,f.z+5,12,14);};
const flk=(x,y,z,w,a,r)=>{for(let i=0;i<3;i++)Q(1,2,x,-y+z*.9,w,w*.13,r+i*1.0472,0,0,IC.w,a,IC.a,1,.3);Q(1,1,x,-y+z*.9,w*1.3,w*1.3,0,0,0,IC.a,.5*a,IC.a,1,.3);};
const frost=(f,t)=>{
  if(f.lc>0){const a=f.lc<50&&f.lc%12<5?.4:1,X=f.lcx,z=f.lcz,k=f.lcx>=f.x?1:-1;S('ispr',X-k*34,92,z+2,.52,{r:k>0?1.2:Math.PI-1.2,a,L:1});Q(0,1,X,-70+z*.9,230,260,0,0,0,IC.a,.42*a,IC.a,1,.3);Q(0,3,X,z*.9,170,42,0,0,t*.02,IC.a,.9*a,IC.z,1,.88,.1,.06);if(t%7===0)snow(X,70,z+3,2,40);}
  if(f.ir>0){const a=Math.min(1,(300-f.ir)/10,f.ir/40),X=f.irx,z=f.irz;Q(0,26,X,2+z*.9,700,150,0,0,3,[.7,.92,1.12],.62*a,[.2,.44,.8],.1,2.2,-5,3);Q(0,3,X,2+z*.9,690,140,0,0,1,IC.w,.55*a,IC.a,1,.95,.04,.03);for(let i=0;i<5;i++)S('ispk',X+(i-2)*140,0,z+(i%2?26:-30),.2+.06*(i%3),{L:i%2?1:0,a,r:(i-2)*.1});if(t%5===0)snow(X+rnd(-300,300),20,z+3,2,40,{vy:rnd(.5,2)});}
  if(f.fm>0){const a=f.ft<80&&f.ft%14<6?.35:1;for(let i=0;i<3;i++){const X=f.x+(i-1)*36,Y=f.y+232;if(i<f.fm)flk(X,Y,f.z+5,34,a,t*.02+i);else Q(1,3,X,-Y+f.z*.9,20,20,0,0,1,IC.a,.35*a,IC.z,1,.8,.14,.1);}}};
const fbreak=e=>{impact(3);flash([.88,.96,1],.4);shock(e.x,e.y,e.z,1.3);boom(e.x,e.y,e.z,270,IC);chips(e.x,e.y,e.z+5,26,24);for(let i=0;i<6;i++){const a=i*TAU/6;P(10,e.x,e.y,e.z+5,{w:rnd(200,280),h:rnd(46,70),r:-a,vx:Math.cos(a)*4,vy:Math.sin(a)*4,dr:.94,c:[.94,1.06,1.2],d:[.2,.44,.86],ad:0,l:34,gr:4,fo:.7});}cross(e.x,e.y,e.z+6,480,16,IC);mist(e.x,e.z,4,100);shake(16);};
const parry=e=>{impact(2);cross(e.x+e.f*50,e.y,e.z+6,460,16,IC);ring(e.x+e.f*50,e.y,e.z+5,280,IC,18);chips(e.x+e.f*50,e.y,e.z+5,12,18);flash([.85,.95,1],.3);shake(12);};
// 地上的镖、飞回来的镖
const dartl=(f,t)=>{for(let i=0;i<5;i++){const n=f['n'+i];if(!n)continue;const x=f['nx'+i],z=f['nz'+i],L=z>f.z?1:0;
  if(n===1){fd(x,32+Math.sin(t*.12+i)*4,z,.42,t*.2+i,{sy:.55,L});Q(0,3,x,z*.9,128,32,0,0,t*.03+i,RD.a,.85,RD.z,1,.87,.11,.07);if(t%9===i)P(1,x+rnd(-34,34),rnd(4,20),z+3,{vy:rnd(1,3),w:rnd(7,15),c:RD.w,d:RD.a,l:26,p:[1]});}
  else{const d=f.x>x?1:-1;fd(x,96+Math.sin(t*.5+i*2)*14,z,.92,t*1.2+i,{L,E:RD});Q(L,2,x-d*120,-100+z*.9,280,10,0,0,0,RD.w,.95,RD.a,1,.3);zip(x-d*rnd(60,190),96+rnd(-34,34),x+d*30,96+rnd(-20,20),z+2,3.4,t%2?SV:RD,7);link(x,96,f.x,f.y+112,z,.35,RD);}}
 if(f.rs&&t%5===0){Q(0,3,f.x,f.z*.9,190,46,0,0,t*.05,SV.w,.9,SV.a,1,.88,.1,.06);P(1,f.x+rnd(-50,50),rnd(0,60),f.z+3,{vy:rnd(3,7),w:rnd(9,18),c:SV.w,d:SV.a,l:22,p:[1]});}};
const dev=(e,ghost)=>{if(e.n==='mark'){ring(e.x,18,e.z,130,RD,14);sparks(e.x,16,e.z+3,5,SV,9,{ang:1.57});dust(e.x,e.z,1,34);}
 else if(e.n==='pick'){ring(e.x,60,e.z,210,SV,18);glow(e.x,70,e.z,240,SV.a,14,.9);for(let i=0;i<6;i++){const a=i*1.047;zip(e.x+Math.cos(a)*24,64+Math.sin(a)*24,e.x+Math.cos(a)*140,64+Math.sin(a)*110,e.z+4,6,i%2?RD:SV,11);}shake(5);}};
return{fx,bfx,pfx,frozen,frost,fbreak,parry,dartl,dev};};
