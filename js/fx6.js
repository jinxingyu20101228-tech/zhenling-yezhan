// 胡离的演出。t 与 sim.js 的判定帧一一对应；火轮、狐珠、满月的尾巴、准星按战斗状态逐帧画（fox）
const moreFX6=K=>{
const{P,glow,ring,gring,sparks,puff,dust,arc,pillar,sigil,crack,boom,shock,shake,flash,impact,V,S,Q,eo,ei,bk,spr,WH}=K;
const LX={a:[.72,.44,1.2],z:[.2,.07,.48],w:[.98,.76,1.3]},VM={a:[1.26,.3,.14],z:[.42,.05,.05],w:[1.34,.84,.56]},MN={a:[1.04,.92,.8],z:[.5,.36,.62],w:[1.22,1.12,1.06]};
const MX=[LX,MN,VM];
// 一道极亮的爪痕
const cut=(x,y,z,w,r,h=24,l=12,E=LX)=>{P(2,x,y,z,{w,h,r,c:E.w,d:E.a,l,fo:.3});P(2,x,y,z+1,{w:w*.82,h:h*.3,r,c:WH,d:E.w,l:l+2,fo:.3});};
const claw3=(x,y,z,f,w,r,E=LX,h=20,l=12,g=30)=>{for(let i=-1;i<2;i++)cut(x-Math.sin(r)*i*g*-f,y+Math.cos(r)*i*g,z+i,w*(1-Math.abs(i)*.14),-f*r,h,l,i?E:MN);};
// 飘起来的狐火
const fires=(x,y,z,n,sp,o={})=>{for(let i=0;i<n*V.q;i++){const a=rnd(0,TAU),v=rnd(.3,1)*sp,E=MX[i%5===0?2:i%2];P(5,x,y,z,{vx:Math.cos(a)*v,vy:Math.sin(a)*v+1.5,ay:.06,dr:.94,w:rnd(26,60),c:E.w,d:E.a,l:rnd(18,34)|0,ad:.5,...o});}};
const petals=(x,y,z,n,sp)=>{for(let i=0;i<n*V.q;i++){const a=rnd(0,TAU),v=rnd(.3,1)*sp;P(13,x+rnd(-20,20),y+rnd(-20,20),z,{vx:Math.cos(a)*v,vy:Math.sin(a)*v+1.4,ay:-.05,dr:.97,w:rnd(15,30),h:rnd(8,15),r:rnd(0,6),vr:rnd(-.2,.2),l:rnd(40,76)|0,c:i%3?LX.w:VM.w,d:i%3?LX.a:VM.a,ad:0});}};
// 灵狐的头：open 张嘴幅度 0~1
const head=(x,y,z,s,f,o={})=>{const op=o.open||0,r=o.r||0,a=o.a??1;Q(o.L??1,1,x,-y+z*.9,360*s,300*s,0,0,0,LX.a,.5*a,LX.a,1,.3);S('fxL',x-f*6*s,y-16*s-op*8*s,z-.5,s,{f,r:r+op*.62,a,L:o.L??1,w:o.w||0});S('fxU',x,y+op*8*s,z,s,{f,r:r-op*.3,a,L:o.L??1,w:o.w||0});};
// 一条光尾：从腰后伸出去，a 为朝向（弧度，0 朝右、π/2 朝上）
const tail=(L,x,y,z,a,len,w,t,ph,al)=>{const n=8;let X=x,Y=y,q=a+Math.sin(t*.07+ph)*.22;for(const ps of[0,1]){X=x;Y=y;q=a+Math.sin(t*.07+ph)*.22;for(let i=0;i<n;i++){const u=(i+1)/n,l=len/n;q+=Math.sin(t*.07+ph-i*.55)*.1*(a>Math.PI/2?1:-1)+(a>Math.PI/2?-.055:.055);const nx=X+Math.cos(q)*l,ny=Y+Math.sin(q)*l,k=w*(.3+Math.sin(Math.min(1,u*.96+.04)*2.7)*1.05),c=u>.86?VM:LX;Q(L,14,(X+nx)/2,-(Y+ny)/2+z*.9,l+k,k+(ps?0:6),-Math.atan2(ny-Y,nx-X),0,0,ps?c.w:[.16,.06,.34],(ps?.94:.8)*al,ps?c.a:[.16,.06,.34],ps?.35:0,ps?.15:9);X=nx;Y=ny;}}};
const nine=(f,t,g,al,L=0,s=1)=>{for(let i=0;i<9;i++){const u=(i-4)/4,a=Math.PI/2+u*1.32;tail(L,f.x-f.f*8,f.y+92,f.z-3,a,(226-Math.abs(u)*30)*g*s,39*s*g,t,i*1.3,al);}};
const moon=(L,x,y,w,a,t,z=0)=>{Q(L,1,x,-y+z*.9,w*2.2,w*2.2,0,0,0,LX.a,.55*a,LX.a,1,.3);S('fpl',x,y,z,w/98,{L,a,r:t*.006});Q(L,20,x,-y+z*.9,w,w,0,0,1,MN.w,.28*a,LX.a,.3);Q(L,3,x,-y+z*.9,w*1.07,w*1.07,0,0,t*.01,MN.w,.8*a,LX.a,1,.93,.04,.02);};
const pearl=(x,y,z,s,t,o={})=>{Q(o.L??1,1,x,-y+z*.9,250*s,250*s,0,0,0,(o.E||LX).a,.75*(o.a??1),LX.a,1,.5);S('fpl',x,y,z,s,{r:t*.12,a:o.a??1,w:o.w||0,L:o.L??1});Q(o.L??1,3,x,-y+z*.9,150*s,150*s*(.34+.1*Math.sin(t*.2)),t*.07,0,1,MN.w,.9*(o.a??1),LX.a,1,.9,.07,.03);};
const wheel=(x,y,z,s,t,o={})=>{Q(1,1,x,-y+z*.9,330*s,330*s,0,0,0,LX.a,.7,LX.a,1,.4);S('fwl',x,y,z,s,{r:t*.55*(o.d||1),sy:o.sy||1,w:o.w||0});Q(1,3,x,-y+z*.9,226*s,226*s*(o.sy||1),0,.5,t*.1,LX.a,.55,LX.z,.8,.92,.07,.05);};
const blast=(x,y,z,s,big)=>{flash([.96,.86,1],big?.5:.25);shock(x,y,z,1.2*s);boom(x,y,z,230*s,LX);ring(x,y,z+3,380*s,LX,20,{ad:.5,p:[.92,.07,.05]});gring(x,z,520*s,LX,26);crack(x,z,520*s,LX,60);fires(x,y,z+4,14*s,15*s);petals(x,y,z+5,10*s,15*s);for(let i=0;i<8;i++){const a=i*TAU/8+.2;P(2,x+Math.cos(a)*110*s,y+Math.sin(a)*100*s,z+5,{vx:Math.cos(a)*9,vy:Math.sin(a)*9,dr:.92,w:260*s,h:i%2?8:18,r:-a,c:MX[i%3].w,d:MX[i%3].a,l:18,fo:.3});}dust(x,z,6,110*s);shake(10+10*s);};
const dashFx=(T,t)=>{const m=T.me(),f=T.f;if(t===1){ring(m.x,m.y+90,m.z,190,LX,14,{w:90,h:220});dust(m.x,m.z,4,70);}if(t>=2&&t<=17){T.ghost(t%3?LX.a:VM.a);const v=T.v||m;for(let i=0;i<3;i++){const y=m.y+rnd(24,180);P(2,(v.x+m.x)/2-f*60,y,m.z-2,{w:Math.abs(m.x-v.x)*2+190,h:rnd(5,12),c:i?LX.w:VM.w,d:i?LX.a:VM.a,l:11});}fires(m.x-f*50,m.y+90,m.z-2,1,4,{vx:-f*5});head(m.x+f*78,m.y+104,m.z+4,.72,f,{open:cl((t-3)/5)*.8,a:cl((18-t)/5)*.95});T.v={x:m.x,y:m.y};}};
const fx={fox:{
 // 狐火轮
 s1(T,t){const m=T.me(),f=m.f,g=eo(t/24);if(t<28){const x=m.x-f*14,y=m.y+214;wheel(x,y,m.z+4,.16+g*.72,t*(.4+g*1.2),{d:f});for(let i=0;i<2*V.q;i++){const a=rnd(0,TAU),r=rnd(110,190);P(5,x+Math.cos(a)*r,y+Math.sin(a)*r,m.z+4,{vx:-Math.cos(a)*r/13-Math.sin(a)*4,vy:-Math.sin(a)*r/13+Math.cos(a)*4,dr:1,w:rnd(18,34),c:i?MN.w:LX.w,d:LX.a,l:12,ad:.5});}if(t%7===0){gring(m.x,m.z,230+t*5,LX,18,{sg:-.5});shake(2);}}
  if(t===28){ring(m.x+f*60,m.y+116,m.z,260,LX,18,{w:100,h:270});cut(m.x+f*60,m.y+120,m.z+4,360,-f*.3,26,13);shock(m.x+f*60,m.y+110,m.z,1);shake(13);}},
 s1b(T,t){const m=T.me(),f=m.f;if(t<7)wheel(m.x-f*10,m.y+190,m.z+4,.3+t*.08,t*2,{d:f});if(t===7){ring(m.x+f*50,m.y+116,m.z,230,LX,15);cut(m.x+f*50,m.y+116,m.z+4,320,f*.4,24,12);shake(9);}},
 s2:dashFx,s2b:dashFx,
 // 狐首：整只灵狐的头从身后扑出来，咬住、甩、砸
 f1(T,t){const m=T.me(),f=m.f,o=T.foe();if(t===1)sigil(m.x+f*40,4,m.z,360,LX,44,{h:90,L:0,p:[9,1,1]});
  const bite=t>=9&&t<41,x=t<9?lerp(m.x-f*190,m.x+f*20,eo(t/9)):bite?o.x-f*116:m.x+f*lerp(20,70,cl((t-41)/5)),y=t<9?lerp(190,150,t/9):bite?o.y+150:lerp(240,90,cl((t-40)/4)),op=t<8?cl(t/5)*1.15:t<11?.42:bite?.42+(t%6<3?.24:0):.3,a=t<50?1:cl((58-t)/8);
  if(t<58)head(x,y,m.z+5,1.5,f,{open:op,a,r:bite?Math.sin(t*1.1)*.16:t>=41?f*-.5:0,w:t===9?.6:0});if(t<9)for(let i=0;i<2;i++)P(2,x-f*rnd(60,200),y+rnd(-70,70),m.z+3,{w:rnd(180,320),h:rnd(7,14),c:LX.w,d:LX.a,l:10});
  if(t===9){impact(3);cut(o.x,o.y+110,m.z+6,420,.8,30,14,VM);cut(o.x,o.y+110,m.z+6,420,-.8,30,14);ring(o.x,o.y+110,m.z+4,260,LX,18);shake(16);}
  if(bite&&(t===18||t===24||t===30)){sparks(o.x,o.y+110,m.z+6,12,VM,18);fires(o.x,o.y+110,m.z+5,5,10);ring(o.x,o.y+110,m.z+4,200,VM,13);shake(9);}
  if(t===41){impact(4);blast(o.x,o.y+70,m.z+2,1.25,1);for(let i=-1;i<2;i++)cut(o.x+i*40,140,m.z+6,620,f*1.1,26,18,i?LX:MN);}},
 // 裂爪：一只巨爪从头顶撕下来
 f2(T,t){const m=T.me(),f=m.f,x=m.x+f*92,y=m.y+120;if(t<11){const u=t/11;S('fcl',m.x-f*lerp(60,10,u),m.y+lerp(150,240,u),m.z+4,1+u*.35,{f,r:-.9-u*.5,a:cl(t/4),w:u*.3});for(let i=0;i<2;i++)P(2,m.x+rnd(-110,110),m.y+rnd(120,300),m.z+3,{vx:0,vy:-8,w:rnd(60,120),h:6,al:1,l:9,c:LX.w,d:LX.a});}
  if(t===11){impact(5,1);V.zb=Math.max(V.zb,.7);flash([1,.9,1],.4);claw3(x,y,m.z+6,f,640,-.82,LX,40,24,54);claw3(x+f*10,y-6,m.z+7,f,520,-.82,VM,12,26,54);ring(x,y,m.z+4,360,LX,22);crack(x,m.z,760,VM,60);fires(x,y,m.z+5,16,17);shock(x,y,m.z,1.5);shake(26);}
  if(t>=11&&t<20)S('fcl',x+f*(t-11)*10,y-(t-11)*13,m.z+5,1.5,{f,r:.5+(t-11)*.06,a:1-(t-11)/9});},
 // 小狐珠：手心一颗，按上去就爆
 f3(T,t){const m=T.me(),f=m.f,x=m.x+f*(56+t*5),y=m.y+112;if(t<6)pearl(x,y,m.z+5,.22+t*.09,t*3,{w:t/8});if(t===6){impact(2);pearl(m.x+f*92,y,m.z+5,.9,t,{w:1});blast(m.x+f*96,y,m.z+2,.85);cut(m.x+f*96,y,m.z+6,520,0,26,13,MN);}},
 // 扫尾：一条大尾巴贴地横扫
 sw(T,t){const m=T.me(),f=m.f,u=cl((t-5)/15),g=bk(cl((t-2)/6))*cl((36-t)/8);if(t>2&&t<36){for(let i=3;i>=0;i--){const v=cl((t-5-i*1.3)/15),a=lerp(2.6,-.5,eo(v));S('ftl',m.x-f*16,m.y+74,m.z+(a<1.2?6:-6)-i*.2,1.22*g,{f,r:-a*.55-.02,sx:Math.max(.25,Math.abs(Math.cos(a*.72))),a:i?.3-.06*i:1,L:a<1.5?1:0});}}
  if(t>4&&t<34){const g2=bk(cl((t-4)/6))*cl((34-t)/8),v=cl((t-6)/15),a=lerp(2.6,-.5,eo(v));for(const Z of[-46,130])S('ftl',m.x-f*10+(Z>0?f*16:-f*10),58,Z,(Z>0?1.3:1.02)*g2,{f,r:-a*.5,sx:Math.max(.25,Math.abs(Math.cos(a*.72))),a:.82,L:Z>m.z?1:0});}
  if(t===7||t===11||t===15)for(const Z of[-50,40,132]){P(2,m.x+f*150,40,Z,{w:520,h:t===11?26:13,vx:f*14,c:t===11?MN.w:LX.w,d:LX.a,l:13,L:Z>m.z?1:0});dust(m.x+f*rnd(60,260),Z,1,70);}
  if(t===8)P(3,m.x+f*50,-38,0,{w:660,h:300,c:LX.w,d:LX.a,l:24,sg:.5,gr:3,L:0,p:[.94,.05,.02]});
  if(t===8||t===12){arc(m.x+f*40,m.y+92,m.z+5,f,560,.05,t===8?LX:MN,{h:220,th:.4,l:18});gring(m.x+f*50,m.z,520,LX,22);}if(t>6&&t<20){for(let i=0;i<3;i++)P(2,m.x+f*rnd(40,300),m.y+rnd(20,170),m.z+4,{vx:f*16,w:rnd(140,280),h:rnd(5,12),c:i?LX.w:VM.w,d:LX.a,l:10});dust(m.x+f*(40+u*200),m.z,1,80);}if(t===10){shock(m.x+f*120,m.y+90,m.z,1.3);petals(m.x+f*120,m.y+90,m.z+5,12,14);shake(15);}
  if(t>=3&&t<=26){const a=cl((27-t)/6);Q(1,8,m.x+f*70,-(m.y+104)+m.z*.9,150,270,0,t*.03,0,MN.w,.55*a,LX.a,1,9,1.4,1);}},
 // 大狐珠：胸前越攒越大，推出去
 bb(T,t){const m=T.me(),f=m.f,x=m.x+f*58,y=m.y+118;if(t<24){const u=t/24;pearl(x,y,m.z+5,.2+eo(u)*.74,t*2,{w:u>.8?(u-.8)*3:0});for(let i=0;i<3*V.q;i++){const a=rnd(0,TAU),r=rnd(150,280);P(i%2?2:5,x+Math.cos(a)*r,y+Math.sin(a)*r*.8,m.z+4,{vx:-Math.cos(a)*r/14-Math.sin(a)*5,vy:-Math.sin(a)*r*.8/14+Math.cos(a)*5,dr:1,w:i%2?80:30,h:i%2?6:30,al:i%2?1:0,l:13,c:MX[i%3].w,d:LX.a,ad:.6});}if(t%8===0){ring(x,y,m.z+3,360,LX,16,{sg:-.65});gring(m.x,m.z,300+t*6,LX,18);shake(3+u*5);}V.warp(x,y,.1+u*.25,.012);}
  if(t===24){flash([.96,.88,1],.25);ring(x,y,m.z+4,330,MN,18,{w:130,h:330});shock(x,y,m.z,1.5);gring(m.x,m.z,520,LX,24);dust(m.x-f*40,m.z,7,110);shake(18);}},
 // 满月
 s3(T,t){const m=T.me(),y=m.y+100;if(t<11){for(let i=0;i<3*V.q;i++){const a=rnd(0,TAU),r=rnd(180,320);P(2,m.x+Math.cos(a)*r,y+Math.sin(a)*r*.7,m.z+3,{vx:-Math.cos(a)*r/10,vy:-Math.sin(a)*r*.07,dr:1,w:90,h:7,al:1,l:10,c:LX.w,d:LX.a});}}
  if(t>2&&t<46){const g=bk(cl((t-2)/12)),a=cl((46-t)/16);moon(0,m.x,y+96,430*g,a*.9,t,-10);}
  if(t===11){impact(4);flash([1,.95,1],.5);shock(m.x,y,m.z,2);for(let i=0;i<4;i++)P(3,m.x,y,m.z+3,{w:380+i*220,h:300+i*150,c:i%2?MN.a:LX.a,d:LX.z,ad:.6,l:24+i*4,sg:1.1,gr:3,p:[.94,.05,.02]});gring(m.x,m.z,900,LX,30);sigil(m.x,4,m.z,560,LX,60,{h:136,L:0,p:[9,.8,1]});crack(m.x,m.z,900,LX,70);fires(m.x,y,m.z+4,24,20);petals(m.x,y,m.z+5,20,18);for(let i=0;i<9;i++){const a=.35+i*.305;pillar(m.x+Math.cos(a)*190,m.z+(i%2?8:-8),60,rnd(170,280),i%3?LX:VM,28);}shake(26);}},
 // 狐珠·月落
 x(T,t){const x=T.x,d=T.f,m=T.me(),o=T.foe(),BO=148,ME=40,cy=230;if(T.long||m.kxl){T.long=1;return;}if(t===2)sigil(x,4,T.z,640,LX,140,{h:154,L:0,p:[9,.5,1]});
  if(t%2===0&&t<BO)P(5,x+rnd(-700,700),rnd(0,420),rnd(-36,-16),{vy:rnd(1,3),w:rnd(12,34),c:t%6?LX.w:VM.w,d:LX.a,l:44,L:0,ad:.6});
  // 狐首扑上来把人叼到半空
  if(t>=8&&t<46){const b=t>=16,hx0=b?o.x-d*150:lerp(m.x-d*260,x-d*150,eo((t-8)/8)),hy=b?o.y+160:180,a=cl((t-8)/4)*cl((46-t)/10);head(hx0,hy,T.z+6,2.1,d,{open:b?.45+(t%6<3?.2:0):cl((t-8)/5)*1.15,a,r:b?Math.sin(t*.9)*.1:0});if(t<16)for(let i=0;i<3;i++)P(2,hx0-d*rnd(80,300),hy+rnd(-90,90),T.z+3,{w:rnd(220,400),h:rnd(8,16),c:LX.w,d:LX.a,l:11});}
  if(t===16){impact(4);flash([1,.9,1],.45);cut(x,140,T.z+7,700,.7,38,18,VM);cut(x,140,T.z+7,700,-.7,38,18);ring(x,140,T.z+4,420,LX,22);shake(24);}
  // 九颗狐珠绕成一圈，一颗颗升上去并进月亮
  if(t>=ME&&t<BO){const my=505,w=lerp(60,330,eo((t-ME)/84)),fall=t>=136?ei((t-136)/12):0,Y=lerp(my,160,fall),W=w*(1+fall*.9);moon(0,x,Y,W*1.12,cl((t-ME)/10),t,-20);Q(0,1,x,-Y*.5,W*1.6,Y*1.4,0,0,0,LX.a,.22*cl((t-60)/40),LX.a,1,.2);if(fall>0){for(let i=0;i<3;i++)P(2,x+rnd(-W*.5,W*.5),Y+rnd(40,300),T.z-4,{vy:-26,w:rnd(200,420),h:rnd(10,22),r:1.57,c:MN.w,d:LX.a,l:10,L:0});shake(8+fall*26);V.warp(x,Y,-.3*fall,-.03);}
   for(let i=0;i<9;i++){const h=ME+i*9,a=i*TAU/9+t*.05,u=cl((t-h-6)/10);if(u>=1)continue;const X=lerp(x+Math.cos(a)*300,x,ei(u)),YY=lerp(cy+Math.sin(a)*150,my,ei(u));pearl(X,YY,T.z+(Math.sin(a)>0?-6:6),.42,t+i*9,{L:Math.sin(a)>0?0:1,w:u>0?.5:0});if(t===h+15){ring(x,my,T.z,300+i*36,MN,18);glow(x,my,T.z,460,LX.a,12,.7);}}
   for(let i=0;i<9;i++){const h=ME+i*9;if(t===h){cut(o.x,o.y+110,T.z+6,300+i*16,i*1.1,18,11,MX[i%3]);ring(o.x,o.y+110,T.z+4,210,LX,13);sparks(o.x,o.y+110,T.z+6,7,LX,17);fires(o.x,o.y+110,T.z+5,3,9);shake(7+i*.7);V.ca=Math.max(V.ca,.7);}}}
  if(t>=46&&t<138)nine(m,t,eo((t-46)/20),.9*cl((138-t)/12));
  if(t===BO+8)impact(4,0);if(t===BO+16)impact(4,1);
  if(t===BO){impact(4,1);flash([1,.96,1],1);shake(60);for(let i=0;i<3;i++)shock(x,cy,T.z,3-i*.6,.026+i*.014);boom(x,cy,T.z,640,LX);boom(x,cy,T.z,420,MN);crack(x,T.z,1700,LX,100);crack(x,T.z,1000,VM,90);fires(x,cy,T.z+6,60,40,{l:56});petals(x,cy,T.z+7,60,36);for(let i=0;i<6;i++)P(3,x,cy,T.z+5,{w:420+i*280,h:380+i*230,c:i%2?MN.a:LX.a,d:LX.z,ad:.6,l:34+i*4,sg:1.2,gr:3,p:[.95,.05,.02]});for(let i=0;i<16;i++){const a=i*TAU/16;P(2,x+Math.cos(a)*320,cy+Math.sin(a)*320,T.z+6,{vx:Math.cos(a)*16,vy:Math.sin(a)*16,dr:.94,w:640,h:i%2?16:40,r:-a,c:WH,d:MX[i%3].a,l:30,fo:.3});}for(let i=0;i<9;i++)pillar(x+(i-4)*150,T.z+(i%2?10:-10),150,rnd(420,780),i%3===1?VM:LX,44+i%3*4);}
  if(t>BO&&t<BO+24){const u=(t-BO)/24;V.warp(x,cy,-1.1*(1-u),-.16*(1-u));if(t%4===0)gring(x,T.z,1000,LX,26);}},
 // 四珠连轰
 xl(T,t){const m=T.me(),d=m.f,o=T.foe(),SH=[58,102,146,200],hx=m.x+d*64,hy=m.y+130;if(t>6&&t<216)nine(m,t,eo((t-6)/18),.92*cl((216-t)/12),0,1.1);if(t===8){gring(m.x,m.z,420,LX,24);dust(m.x,m.z,7,110);}if(t>=8&&t<=27)T.ghost(LX.a);
  if(t%2===0&&t<210)P(5,rnd(-760,760),rnd(0,420),rnd(-36,-16),{vy:rnd(1,3),w:rnd(12,34),c:t%6?LX.w:VM.w,d:LX.a,l:44,L:0,ad:.6});
  if(t===208)impact(4,0);if(t===216)impact(4,1);
  const k=SH.findIndex(q=>t<=q);if(k<0)return;const last=k===3,q0=k?SH[k-1]+4:20,q1=SH[k]-(last?16:12),u=cl((t-q0)/(q1-q0)),cx=m.kcx,cz=m.kcz,R=last?460:235,lock=t>=q1;
  // 准星
  {const a=cl((t-q0)/8),w=R*2*(lock?1:1.12-.12*u),E=lock?VM:LX,pu=lock?1+Math.sin(t*1.4)*.03:1;Q(0,3,cx,cz*.9,w*pu,w*.25*pu,0,0,t*.03,E.w,.95*a,E.a,1,.95,.04,.02);Q(0,3,cx,cz*.9,w*.56,w*.14,0,0,-t*.04,E.a,.9*a,E.z,1,.92,.06,.02);Q(0,1,cx,cz*.9,w,w*.25,0,0,0,E.a,.4*a,E.a,1,.2);for(let i=0;i<4;i++){const b=i*TAU/4+t*.03;Q(0,2,cx+Math.cos(b)*w*.5,cz*.9+Math.sin(b)*w*.125,70,9,Math.atan2(Math.sin(b)*.25,Math.cos(b)),0,0,MN.w,a,E.a,1,.3);}if(!last&&!lock)S('fpl',cx,150+Math.sin(t*.2)*8,cz+4,.26,{a:a*.9});}
  // 嘴边蓄珠
  if(t<q1){const s=(last?1.7:.95)*eo(u);head(m.x+d*34,m.y+196,m.z-4,1.3,d,{L:0,open:.5+u*.5,a:cl((t-16)/8)*.95});pearl(hx+d*(last?46:20),hy+(last?50:30),m.z+6,Math.max(.08,s),t*2,{w:u>.85?.5:0});for(let i=0;i<(last?4:2)*V.q;i++){const a=rnd(0,TAU),r=rnd(150,last?420:260);P(2,hx+Math.cos(a)*r,hy+30+Math.sin(a)*r*.8,m.z+5,{vx:-Math.cos(a)*r/14,vy:-Math.sin(a)*r*.8/14,dr:1,w:90,h:6,al:1,l:13,c:MX[i%3].w,d:LX.a});}if(last){V.warp(hx+d*46,hy+50,.1+u*.3,.016);shake(2+u*9);if(t%9===0)ring(hx+d*46,hy+50,m.z+4,560,LX,18,{sg:-.65});}}
  // 轰出去
  if(t===q1){flash([1,.92,1],last?.4:.2);ring(hx,hy+30,m.z+4,last?520:300,MN,18);shock(hx,hy+30,m.z,last?2:1.1);shake(last?26:12);}
  if(t>=q1&&t<SH[k]){const v=(t-q1+1)/(SH[k]-q1),e=v*v,X=lerp(hx,cx,e),Y=lerp(hy+30,40,e),Z=lerp(m.z,cz,e),dx=cx-hx,dy=40-hy-30;pearl(X,Y,Z+6,last?1.9:1,t*3,{w:.3});for(let i=0;i<3;i++)P(2,X-dx*.05*(i+1),Y-dy*.05*(i+1),Z+5,{w:last?520:300,h:(last?60:30)/(i+1),r:-Math.atan2(dy,dx),c:i?LX.w:WH,d:LX.a,l:9});}}
}};
const bfx={fox:[(x,y,z,f)=>{claw3(x+f*76,y,z+3,f,370,.08,LX,20,11,34);S('fcl',x+f*70,y,z+4,.95,{f,a:.8});arc(x+f*50,y,z+3,f,330,.05,LX,{h:200,th:.3,l:12});sparks(x+f*150,y,z+3,8,LX,14);},(x,y,z,f)=>{claw3(x+f*30,y+40,z+3,f,300,1.15,LX,18,12,26);arc(x+f*16,y+30,z+3,-f,280,1.1,LX,{th:.34,l:13});fires(x+f*40,y+60,z+3,4,8);},(x,y,z,f,T,k)=>{const m=T.me();if(k%2===0){claw3(m.x+f*20,m.y+92,z+3,f,260,-.5,k?VM:LX,14,9,24);T.ghost(k%4?VM.a:LX.a);}P(2,m.x-f*50,m.y+90,z,{w:280,h:22,r:f*.5,c:LX.w,d:LX.a,l:9});},(x,y,z,f)=>{ring(x+f*60,y,z+3,230,LX,16,{sg:-.55});S('fcl',x+f*40,y,z+4,.8,{f,a:.95});for(let i=0;i<6;i++){const a=i*1.047;P(2,x+f*60+Math.cos(a)*120,y+Math.sin(a)*100,z+4,{vx:-Math.cos(a)*10,vy:-Math.sin(a)*8,dr:1,w:90,h:8,al:1,l:10,c:LX.w,d:LX.a});}},(x,y,z,f,T,k)=>{const o=T.foe();claw3(o.x,o.y+108,z+4,f,320+k*30,[.6,-.7,0][k],k===2?VM:LX,18,12,28);sparks(o.x,o.y+108,z+5,8,VM,15);shake(6+k*2);},(x,y,z,f)=>{const X=x+f*50;arc(x+f*20,y,z+4,f,420,-.2,LX,{th:.44,l:17});arc(x+f*26,y,z+4,f,340,.1,MN,{th:.3,l:15});boom(X,y,z,140,LX);petals(X,y,z+5,10,15);gring(X,z,380,VM,20);shake(13);}]};
// —— 场上持续的东西 ——
const fox=(f,t,o)=>{
 if(f.kmd>0&&!(f.s==='mv'&&f.m==='x')){const a=f.kmd<100&&f.kmd%16<7?.35:1,g=eo((MOON-f.kmd)/18);nine(f,t,g*.86,.92*a);Q(0,3,f.x,f.z*.9,280,68,0,0,t*.02,MN.w,.75*a,LX.a,1,.91,.07,.04);if(t%5===0)P(5,f.x+rnd(-80,80),f.y+rnd(0,160),f.z+(t%2?4:-6),{vy:rnd(2,4),w:rnd(16,32),c:t%3?LX.w:VM.w,d:LX.a,l:24,ad:.5});}
 if(f.kw>0&&f.gh){const u=f.kw/FW;ring(o.x,o.y+110,o.z+4,120+u*190,VM,3,{a:.8,fo:1,sg:0,p:[.93,.05,.02]});}
 if(f.kb>0&&f.m!=='bb'&&f.s!=='held'){const q=t*.12;pearl(f.x+Math.cos(q)*72,f.y+118+Math.sin(q*1.3)*16,f.z+(Math.sin(q)>0?7:-7),.27,t,{L:Math.sin(q)>0?1:0});}
 if(f.kf===1){const x=f.kfx,y=f.kfy,z=f.kfz;if(f.kfh>0){const u=1-f.kfh/30,s=1.1+u*.9;wheel(x,o.y+112,z+5,s,t*2.4,{d:f.kfd,w:f.kfh<5?.6:0});Q(1,26,x,-(o.y+112)+z*.9,330*s,330*s,0,0,2,LX.w,.5,LX.z,.6,3.6,-14*f.kfd,3);for(let i=0;i<3*V.q;i++){const a=rnd(0,TAU);P(2,x+Math.cos(a)*90*s,o.y+112+Math.sin(a)*90*s,z+6,{vx:-Math.sin(a)*17*f.kfd,vy:Math.cos(a)*17*f.kfd,dr:.93,w:rnd(80,150),h:7,al:1,l:10,c:MX[i%3].w,d:LX.a});}if(f.kfh%5===0){ring(x,o.y+112,z+4,260*s,LX,12);sparks(x,o.y+112,z+6,8,VM,18);shake(6);}V.warp(x,o.y+112,.12+u*.3,.014);}
  else{wheel(x,y,z+5,1.16,t*2,{d:f.kfd});for(let i=0;i<2;i++)P(2,x-f.kfd*rnd(60,190),y+rnd(-70,70),z+2,{w:rnd(160,300),h:rnd(6,13),c:i?LX.w:VM.w,d:LX.a,l:11});fires(x-f.kfd*50,y-40,z+2,1,4,{vx:-f.kfd*6});if(t%3===0){gring(x,z,250,LX,15);dust(x,z,1,70);}shake(2.4);}}
 else if(f.kf===2){const g=Math.min(1,f.kfr/330),s=.92+g*.62,x=f.kfx,y=f.kfy,z=f.kfz;pearl(x,y,z+6,s,t*2.4,{E:g<1?LX:MN});P(2,x-f.kfd*130*s,y,z+2,{w:430*s,h:90*s,c:LX.w,d:LX.a,l:8});for(let i=0;i<2;i++)P(2,x-f.kfd*rnd(60,220),y+rnd(-70,70)*s,z+3,{w:rnd(160,320),h:rnd(5,12),c:MX[i].w,d:LX.a,l:10});if(t%3===0){P(3,x-f.kfd*40,y,z,{w:80*s,h:260*s,c:LX.w,d:LX.a,l:14,p:[.88,.1,.04]});gring(x,z,330*s,LX,16);}V.warp(x,y,.14,.012);shake(3+g*4);}
 else if(f.kf===3){const x=f.kfx,y=f.kfy,z=f.kfz;pearl(x,y,z+5,.46,t*3,{w:.3});P(2,x-f.kfd*120,y,z+2,{w:380,h:36,c:MN.w,d:VM.a,l:9});if(t%3===0)ring(x,y,z+2,130,VM,12,{w:60,h:150});}};
const dev=e=>{const x=e.x,y=e.y,z=e.z;
 if(e.n==='yhit'){impact(2);cut(x,y,z+6,460,.5,26,13,MN);ring(x,y,z+4,300,LX,18);shake(12);}
 else if(e.n==='yboom'){const k=e.k;if(k===0){ring(x,y,z+3,200,LX,16);fires(x,y,z+4,7,11);sparks(x,y,z+4,8,LX,13);glow(x,y,z,240,LX.a,12,.7);}else if(k===1)blast(x,y,z+2,1.1);else if(k===2){blast(x,y,z+2,1);}else{const s=k===5?2.3:k===3?1.7:1.35;impact(k===4?2:4,k===5?1:0);blast(x,k>3?110:y,z+2,s,1);for(let i=0;i<5;i++)P(3,x,k>3?110:y,z+4,{w:(240+i*170)*s*.8,h:(210+i*140)*s*.8,c:i%2?MN.a:LX.a,d:LX.z,ad:.6,l:22+i*4,sg:1.1,gr:3,p:[.94,.05,.02]});for(let i=-2;i<3;i++)pillar(x+i*92*s,z+(i%2?8:-8),100*s,rnd(260,420)*s,i%2?VM:LX,34);V.warp(x,120,-.5,-.07);}}
 else if(e.n==='yrefl'){impact(2);S('fcl',x,y,z+6,.9,{f:e.f});ring(x,y,z+4,320,MN,18,{w:110,h:330});cut(x,y,z+6,420,1.3,26,13,MN);sparks(x,y,z+5,16,VM,20);shock(x,y,z,1);flash([1,.95,1],.25);shake(12);}
 else if(e.n==='ypose'){const X=e.k===2?e.x2:x;ring(X,e.k===1?230:100,z,220,LX,16);fires(X,e.k===1?220:90,z+3,6,9);if(e.k===2)P(2,(x+X)/2,100,z,{w:Math.abs(X-x)+150,h:44,c:LX.w,d:LX.a,l:13});else gring(x,z,260,LX,18);}};
return{fx,bfx,fox,dev};};
