// 七只灵兽的演出：live 每帧按战斗状态画（f.zt4~zt10 是各自的计时），ev 是关键帧的一次性爆发，buff 是霸体、减速、中毒、隐身的提示
const moreFX7=K=>{
const{P,glow,ring,gring,sparks,puff,dust,rock,arc,pillar,crack,boom,shock,shake,flash,impact,V,S,Q,eo,bk,spr,WH}=K;
const JD={a:[.42,1.16,.86],z:[.08,.42,.34],w:[1.06,1.26,1.16]},VN={a:[.74,.3,1.2],z:[.24,.04,.48],w:[1.12,.84,1.34]},AQ={a:[.4,1,1.24],z:[.1,.36,.7],w:[1.1,1.26,1.32]},SD={a:[1.02,.96,.8],z:[.46,.44,.44],w:[1.24,1.2,1.1]},TX={a:[.66,1.04,.22],z:[.16,.36,.1],w:[1.12,1.3,.62]},GD={a:[1.16,.86,.26],z:[.52,.3,.06],w:[1.32,1.2,.8]};
const RB=[[1.2,.42,.82],[.56,.5,1.24],[.26,.86,1.24],[.3,1.16,.76],[.72,1.2,.36],[1.24,1.1,.36]];
const hs=(i,k=0)=>{const v=Math.sin(i*127.1+k*311.7+7.3)*43758.5453;return v-Math.floor(v);};
const shade=(x,z,w,a=.6)=>Q(0,1,x,z*.9+3,w,w*.22,0,0,0,[0,0,0],a,[0,0,0],0,0);
// 一串渐变粗细的圆柱，画舌头和象鼻；先描边再上色
const rope=(L,pts,ws,z,o={})=>{for(const ps of[0,1,2])for(let i=1;i<pts.length;i++){const[a,b]=pts[i-1],[c,d]=pts[i],w=(ws(i/(pts.length-1))+ws((i-1)/(pts.length-1)))/2,l=Math.hypot(c-a,d-b),r=-Math.atan2(d-b,c-a),x=(a+c)/2,y=-(b+d)/2+z*.9,al=o.a??1;
  if(ps===0)Q(L,14,x,y,l+w+10,w+10,r,0,0,[.06,.07,.11],al,[.06,.07,.11],0,9);else if(ps===1)Q(L,14,x,y,l+w,w,r,0,0,o.c,al,o.d,0,.12);else Q(L,14,x,y-w*.24,l+w*.3,w*.2,r,0,0,o.h||WH,.55*al,o.h||WH,.2,9);}};

// —— 熊猫 ——
const panda=(f,t)=>{const x=f.zx4,z=f.zz4-16,d=f.zd4;
  if(t<PDT){const u=t/PDT,y=lerp(820,0,u*u);shade(x,z,160+u*260,.3+u*.5);S('bPd',x,y,z,1.12,{f:d,sx:.9,sy:1.16,L:1});for(let i=0;i<3*V.q;i++)P(2,x+rnd(-170,170),y+rnd(200,620),z,{w:rnd(180,420),h:rnd(6,14),r:1.57,c:JD.w,d:JD.a,l:9});return;}
  const n=t-PDT,q=Math.exp(-n*.16)*Math.cos(n*.55),a=cl((BEND[4]-t)/14),w=t>42?cl((t-42)/14):0;shade(x,z,420,.7*a);S('bPd',x,Math.max(0,n>34?(n-34)*1.2:0),z,1.12,{f:d,sx:1+q*.24,sy:1-q*.3+Math.sin(n*.9)*(n<30?.012:0),a,w,wc:JD.w,L:0});
  if(t===44){for(let i=0;i<16;i++){const p=P(1,0,0,z+4,{w:rnd(26,64),c:i%3?JD.a:WH,l:22+i*.8|0,fo:.85,p:[1]});p.to=f.i;p.x0=x+rnd(-150,150);p.y0=rnd(20,330);}}
  if(t===BEND[4]-1&&!V.gone(f)){ring(f.x,f.y+110,f.z+3,300,JD,20);glow(f.x,f.y+110,f.z,360,JD.a,16,.8);}};
const armor=(f,t)=>{const z=f.z,x=f.x,y=f.y,a=f.ar<70&&f.ar%14<6?.3:1,g=cl((480-f.ar)/14);
  S('bPd',x-f.f*16,y*.6,z-8,.86*g,{f:f.f,a:.2*a,c:[.5,1.2,.95],w:.55,wc:JD.a,L:0});Q(1,20,x,-y-106+z*.9,214*g,262*g,0,0,2,JD.w,.3*a,JD.a,.35);Q(0,3,x,z*.9,256*g,62*g,0,0,t*.02,JD.a,.95*a,JD.z,.9,.88,.09,.06);
  for(let i=0;i<7;i++){const q=t*.055+i*.898,s=Math.sin(q);Q(s>0?1:0,13,x+Math.cos(q)*112*g,-y-60-i*17-Math.sin(t*.05+i)*8+z*.9+s*14,46,19,q*1.3+i,0,0,[.5,1.16,.44],a,[.1,.46,.22],0);}};

// —— 万蛇 ——
const snake=(f,t,o)=>{const x=f.zx5,z=f.zz5,d=f.zd5,hd=SNV*t,N=24,L=z>Math.max(f.z,o.z)+12?1:0,at=i=>hd-70-i*44,fade=cl((SNE-t)/50);
  // 毒：蛇爬过以后慢慢铺开
  for(let i=0;i<19;i++){const u=i*104+30+hs(i)*30,g=cl((hd-60-u)/240),X=x+d*u;if(g<=0||Math.abs(X)>EDGE+150)continue;const k=eo(g),w=(190+hs(i,1)*50)*k,h=(92+hs(i,2)*16)*k;Q(0,9,X,z*.9+6,w*1.3,h*1.2,0,0,i*3.1,[.24,.07,.42],.9*fade,[.09,.02,.18],0);Q(0,9,X,z*.9+4,w*1.05,h*.86,0,0,i*1.7+t*.0012,[.62,.2,1.06],.8*fade,[.34,.08,.66],.1);const r=(t*.012+hs(i,4))%1;Q(0,3,X+hs(i,5)*40-20,z*.9+hs(i,6)*30-12,w*.55*(.2+r),h*.4*(.2+r),0,0,i,VN.w,.8*fade*(1-r),VN.a,.6,.86,.07,.05);Q(0,1,X-20,z*.9-10,w*.5,h*.24,0,0,0,VN.w,.35*fade,VN.a,.8,.5);}
  if(t%3===0&&fade>.5)for(let i=0;i<2*V.q+.5;i++){const X=x+d*rnd(0,Math.min(hd,EDGE*2+200));if(Math.abs(X)<EDGE+60)P(20,X,rnd(6,14),z+rnd(-40,40),{w:rnd(12,34),vy:rnd(.6,1.8),c:VN.w,d:VN.a,l:rnd(24,44)|0,ad:.3,L:0});}
  if(at(N)>EDGE*2+460)return;
  const wy=u=>70+Math.sin(u*.0125)*13,wz=u=>Math.sin(u*.0105)*13;
  const sc=i=>1.04*(1-Math.pow(cl(i/N),2.6)*.9),hy=i=>{const u=at(i);return wy(u)*sc(i)/1.04+4-wz(u)*.9;};
  for(let i=N;i>=1;i--){const u=at(i);if(u<-40)continue;const X=x+d*u,s=sc(i),zz=z+wz(u);if(i%2)shade(X,zz,180*s,.6);S('bSnB',X,hy(i)+wz(u)*.9,zz,s,{f:d,sx:Math.max(1.04,54/(72*s)),r:Math.atan((hy(i+.5)-hy(i-.5))/44),L});}
  const Y=112+Math.sin(t*.3)*10,X=x+d*hd,zz=z+wz(hd),op=.34+Math.sin(t*.42)*.12;shade(X,zz,360,.6);Q(L,1,X,-Y+zz*.9,620,430,0,0,0,VN.a,.5,VN.a,1,.2);
  S('bSnL',X-d*18,Y-26,zz,1.14,{f:d,r:op*.62,L});S('bSnT',X+d*58,Y-30,zz+1,1.1+Math.sin(t*1.3)*.2,{f:d,r:Math.sin(t*.9)*.22,L});S('bSnU',X,Y+8,zz+2,1.14,{f:d,r:-op*.34,L});
  for(let i=0;i<2*V.q;i++){P(7,X+d*rnd(60,190),Y-rnd(10,60),zz+4,{w:rnd(12,26),vx:d*rnd(2,9),vy:rnd(-2,2),ay:-.5,c:VN.a,d:VN.z,l:20,ad:0});P(2,X-d*rnd(60,700),rnd(20,210),zz+3,{w:rnd(160,340),h:rnd(6,12),vx:d*14,c:VN.w,d:VN.a,l:9});}
  if(t%5===0){dust(X,zz,2,90);gring(X,zz,280,VN,18);}shake(4);};

// —— 螃蟹 ——
const crab=(f,t)=>{const d=f.zd6,z=f.zz6-18,x=f.zx6-d*34+Math.sin(t*.42)*12,E=BEND[6],g=bk(cl(t/11)),a=cl((E-t)/12),s=1.12,shoot=CRW.some(w=>t>=w-5&&t<w+6),sq=shoot?Math.sin(t*2.2)*.04:Math.sin(t*.42)*.02;
  shade(x,z,460,.7*a);if(t<4)for(let i=0;i<7*V.q;i++)spr('bBub',x+rnd(-190,190),10,z+3,{s:rnd(.25,.8),vx:rnd(-7,7),vy:rnd(5,15),dr:.95,l:rnd(26,44)|0});
  for(const k of[-1,1])S('bCrC',x+k*150*s,64*g,z-1,s*.95,{f:k,sx:1,r:Math.sin(t*.3+k)*.2+(shoot?-.25:.05),a,L:0});
  S('bCr',x,0,z,s,{f:d,sx:1+sq,sy:g*(1-sq*1.4),a,L:0});
  for(let w=0;w<3;w++){const u=t-CRW[w];if(u<0||u>62)continue;
    for(let i=0;i<20;i++){const h1=hs(i,w),h2=hs(i,w+9),dl=h2*7,v=u-dl,mx=(.14+.86*Math.pow(h1,.8))*EDGE,go=mx/CRV;if(v<0)continue;const fl=v-go,pp=fl>9+h2*10;if(pp&&fl>14+h2*10)continue;const q=Math.min(mx,v*CRV),zz=lerp(f.zz6,lerp(ZMIN,ZMAX,hs(i,w+4)),cl(v/12)),y=lerp(96,44+hs(i,w+6)*190,cl(v/12))+Math.sin(t*.13+i)*9+Math.max(0,fl)*1.3,k=(.5+hs(i,w+2)*1.15)*cl(.3+v/7)*(pp?1.34:1);S('bBub',f.zx6+d*(q+60),y,zz,k*(1+Math.sin(t*.4+i*2)*.05),{r:Math.sin(i+t*.05)*.5,a:pp?.45:1,L:zz>f.z?1:0});}
    if(u<30)for(let i=0;i<3*V.q;i++){const q=u*CRV+rnd(-90,50);if(q<EDGE)P(2,f.zx6+d*q,rnd(30,220),rnd(ZMIN,ZMAX),{w:rnd(90,220),h:rnd(5,10),vx:d*17,c:AQ.w,d:AQ.a,l:9});}}};
const slowed=(f,t)=>{const a=f.hl<50&&f.hl%12<5?.4:1;Q(0,7,f.x,f.z*.9+4,176,46,0,.05,t*.004,AQ.a,.72*a,AQ.z,.1);for(let i=0;i<6;i++){const q=t*.05+i*1.047,s=Math.sin(q);S('bBub',f.x+Math.cos(q)*58,f.y+20+Math.abs(Math.sin(t*.07+i*1.7))*34,f.z+s*8,.44+hs(i)*.3,{a,L:s>0?1:0});}};

// —— 变色龙 ——
const cham=(f,t)=>{const d=f.zd7,z=f.zz7-12,E=BEND[7],s=1.16,a=Math.min(cl(t/8),cl((E-t)/14)),w0=t>=CHT[1]-6?1:0,n=t-CHT[w0],kick=n>=-5&&n<7?Math.cos((n+1)*.5)*.1:0,x=f.zx7-d*96-d*(n>=-5&&n<0?14:0),tw=t<9?1-t/9:t>E-14?1-a:0;
  shade(x,z,420,.65*a);S('bCh',x,0,z,s,{f:d,r:-kick*.5,sy:1+kick*.3,a,w:tw*.8,wc:RB[(t>>1)%6],L:0});S('bChE',x+d*96*s,186*s,z+1,s,{f:d,r:Math.sin(t*.35)*.9,a,L:0});
  if(n>=-1&&n<12){const u=n<3?cl((n+2)/4):1-eo((n-3)/9),mx=x+d*182*s,my=149*s,len=440*u,an=w0?lerp(.5,-.26,cl((n+1)/5)):-.1,pts=[];for(let i=0;i<=9;i++){const q=i/9;pts.push([mx+d*len*q*Math.cos(an),my+len*q*Math.sin(an)+Math.sin(q*6.3+t*1.1)*12*(1-u*.5)*q]);}rope(1,pts,q=>q>.86?44:20+q*6,f.zz7+2,{c:[1.24,.42,.62],d:[.74,.1,.34],h:[1.3,1,1.1]});}
  if(t<12||t>E-16)for(let i=0;i<3*V.q;i++)P(1,x+rnd(-210,210),rnd(10,270),z+4,{w:rnd(14,40),vy:rnd(.5,3),c:RB[rnd(0,6)|0],l:24,p:[1]});
  if(t===1)for(let i=0;i<2;i++)ring(x,130,z-2,300+i*130,{a:RB[i*2+1],z:RB[i*2],w:WH},16+i*4,{L:0,a:.7});};

// —— 大象 ——
const eleph=(f,t)=>{const d=f.zd8,z=f.zz8-20,E=BEND[8],s=1.1,x=f.zx8-d*190,g=bk(cl(t/10)),a=cl((E-t)/14),on=t>=ELW[0]&&t<ELW[1],p=on?cl((t-ELW[0])/5)*cl((ELW[1]-t)/6):0,br=on?Math.sin(t*.9)*.014:Math.sin(t*.2)*.01;
  shade(x,z,520,.7*a);S('bEl',x,0,z,s,{f:d,sx:1+br,sy:g*(1-br),a,L:0});
  const bx=x+d*168*s,by=226*s*g,pts=[],L2=lerp(150,232,p);let X=bx,Y=by,an=lerp(-1.5,-.5,p);for(let i=0;i<=11;i++){pts.push([X,Y]);const u=i/11;an+=lerp(.06,.062,p)+Math.sin(t*.5-i*.7)*.05*(p+.3)+(u>.7?lerp(.12,.05,p):0);X+=d*Math.cos(an)*L2/11;Y+=Math.sin(an)*L2/11;}
  rope(0,pts,u=>lerp(66,34,u)*(1+p*.2*Math.sin(t*1.1+u*9))+(u>.93?8*p:0),z+1,{c:[.72,.79,.94],d:[.34,.4,.62],a});const[tx,ty]=pts[11];Q(0,1,tx,-ty+z*.9,26+p*14,34+p*16,0,0,0,[.1,.05,.1],.9*a,[.1,.05,.1],0,0);
  S('bElE',x+d*62*s,252*s*g,z+2,s,{f:d,r:Math.sin(t*(on?.55:.16))*.17-.05,sx:1-Math.abs(Math.sin(t*(on?.55:.16)))*.14,a,L:0});
  if(p>0){for(let i=0;i<7;i++){const u=1-((t*.045+i/7)%1),q=u*EDGE*.96,k=Math.pow(u,.7);Q(i%2,3,tx+d*q,lerp(-ty+z*.9,-120+40*.9,k),26+k*80,40+k*330,0,0,i*1.3+t*.05,SD.w,.5*p*cl((1-u)*5)*cl(u*6),SD.a,.5,.88,.08,.16);}
    Q(0,26,tx+d*16,-ty+z*.9,150*p,170*p,0,0,1,SD.w,.85,SD.z,.15,1.8,14,3);
    for(let i=0;i<5*V.q;i++){const q=rnd(120,EDGE),yy=rnd(10,300),zz=rnd(ZMIN,ZMAX),T=q/30;P(2,f.zx8+d*q,yy,zz,{w:rnd(140,330),h:rnd(4,10),vx:-d*30,vy:(ty-yy)/T*.6,dr:1,al:1,c:SD.w,d:SD.a,l:Math.min(22,T)|0,fo:.7});}
    if(t%2===0){const q=rnd(200,EDGE),T=q/22;P(13,f.zx8+d*q,rnd(10,200),rnd(ZMIN,ZMAX),{w:26,h:13,vx:-d*22,vy:rnd(1,5),dr:1,r:rnd(0,6),vr:.4,c:[.8,.72,.42],d:[.4,.34,.16],ad:0,l:T|0});P(9,f.zx8+d*q,rnd(4,40),rnd(ZMIN,ZMAX),{w:rnd(50,110),vx:-d*20,vy:1,dr:1,c:[.74,.7,.6],d:[.34,.32,.28],a:.5,ad:0,l:Math.min(26,T)|0,L:0});}shake(3.5);}};

// —— 山椒鱼 ——
const sala=(f,t)=>{const d=f.zd9,z=f.zz9-10,x=f.zx9,s=1.18,up=14,dn=120,g=t<up?0:t<dn?bk(cl((t-up)/10)):1-eo((t-dn)/16),on=t>=SAW[0]&&t<dn-8,op=t<SAW[0]?cl((t-up-4)/8)*.5:on?.42+Math.sin(t*.7)*.06:cl((dn-t)/8)*.3;
  if(t<up){shake(3+t*.3);if(t%2===0){rock(x+rnd(-90,90),6,z,2,34,TX,8);dust(x+rnd(-100,100),z,2,70);}}
  if(g>.02){shade(x,z,460,.8);const tr=on?rnd(-2,2):0;S('bSaL',x+d*26*s+tr,112*s*g,z,s,{f:d,r:op*.9,sy:Math.max(.2,g),L:0});S('bSaU',x+tr,0,z+1,s,{f:d,sx:2-Math.max(.7,g),sy:g,r:-(on?.035:0),L:0});for(let i=0;i<7;i++)Q(0,18,x+(i-3)*58+hs(i)*20,z*.9+10-Math.abs(i-3)*3,70+hs(i,1)*34,(44+hs(i,2)*18)*cl(g*2),i*1.7,0,i*2.3,[.6,.44,.34],1,[.24,.15,.12],0,1);}
  if(on){const mx=x+d*150*s,my=112*s;for(let i=0;i<3*V.q+.5;i++)P(9,mx,my+rnd(-14,14),z+rnd(-10,20),{vx:d*rnd(11,26),vy:rnd(-3,4),dr:.965,w:rnd(60,150),sg:1,gr:3,r:rnd(0,6),c:i%4?TX.a:[.7,.5,.95],d:TX.z,a:.8,ad:.12,l:rnd(26,44)|0});if(t%3===0)sparks(mx,my,z+4,3,TX,20,{ang:d>0?0:3.14});}
  // 毒雾：从近到远铺开，缓缓翻滚
  const e=t-SAW[0];if(e>0){const fade=cl((SAW[1]-t)/40),n=V.q<.7?12:20,X0=f.zx9+d*10;
    for(let i=0;i<6;i++){const u=(i+.5)/6*EDGE,k=cl((e*SAV-u)/160);if(k>0)Q(0,1,X0+d*u,(ZMIN+ZMAX)/2*.9,420*k,220*k,0,0,0,TX.a,.34*fade*k,TX.z,0,.1);}
    for(let i=0;i<n;i++){const u=(i+hs(i,3))/n*EDGE,k=cl((e*SAV-u)/150);if(k<=0)continue;const zz=lerp(ZMIN,ZMAX,hs(i,5)),X=X0+d*u+Math.sin(t*.017+i*2.1)*46,y=26+hs(i,6)*120+Math.sin(t*.023+i)*14,w=(210+hs(i,7)*160)*(.5+.5*k),back=zz<30;if(Math.abs(X)>EDGE+120)continue;Q(back?0:1,9,X,-y+zz*.9,w,w*.56,Math.sin(t*.01+i)*.3,0,i*4.7+t*.0022,i%5===2?[.58,.4,.84]:TX.a,(back?.5:.22)*fade*k,i%5===2?[.24,.12,.42]:TX.z,.06);}
    if(t%4===0)for(let i=0;i<2*V.q;i++){const u=rnd(0,Math.min(EDGE,e*SAV));P(20,X0+d*u,rnd(4,60),rnd(ZMIN,ZMAX),{w:rnd(10,26),vy:rnd(.8,2.4),c:TX.w,d:TX.a,l:34,ad:.3});}}};
const sick=(f,t)=>{const E=f.vk===1?VN:TX;Q(0,3,f.x,f.z*.9,168,42,0,0,t*.03,E.a,.85,E.z,.6,.86,.1,.1);if(t%4===0){P(20,f.x+rnd(-46,46),f.y+rnd(20,150),f.z+4,{w:rnd(12,26),vy:rnd(1.2,2.8),c:E.w,d:E.a,l:30,ad:.3});P(9,f.x+rnd(-40,40),f.y+rnd(10,120),f.z+3,{w:rnd(30,60),vy:1.6,c:E.a,d:E.z,a:.5,ad:.1,l:30});}};

// —— 蛤蟆 ——
const toad=(f,t)=>{const d=f.zd10,z=f.zz10-18,x=f.zx10-d*30,s=1.12,E=BEND[10],a=cl((E-t)/12),y=t<8?lerp(520,0,(t/8)*(t/8)):0;let w=0;while(w<2&&t>=TOT[w]+5)w++;const n=t-TOT[w],q=t<8?0:Math.exp(-(t-8)*.25)*Math.cos((t-8)*.7)*.22,puffU=n<0?eo(cl((t-(w?TOT[w-1]+4:9))/(w?10:13))):cl(1-n/5),big=w===2?1.3:1.06,cr=n>=0&&n<6?Math.sin(n*2.6)*.07*(1-n/6):0;
  shade(x,z,440,.7*a);S('bTo',x,y,z,s,{f:d,sx:1+q+cr+puffU*.03,sy:1-q*1.1-cr-puffU*.03,a,L:0});S('bToS',x+d*4,y+lerp(70,84,puffU)*s,z+1,s*lerp(.34,big,puffU),{f:d,a:a*cl(puffU*5),sx:1+Math.sin(t*1.6)*.02,L:0});
  if(n<0&&n>-9&&t>9)for(let i=0;i<2*V.q;i++){const q2=rnd(0,TAU);P(1,x+Math.cos(q2)*260,100+Math.sin(q2)*170,z+3,{vx:-Math.cos(q2)*20,vy:-Math.sin(q2)*13,w:rnd(16,40),c:GD.w,d:GD.a,l:12,p:[1]});}};

const LIVE=[0,0,0,0,panda,snake,crab,cham,eleph,sala,toad];
const live=(f,t,o)=>{for(let k=4;k<11;k++){const n=f['zt'+k];if(n>0)LIVE[k](f,n,o);}if(V.gone(f))return;if(f.ar>0)armor(f,t);if(f.hl>0)slowed(f,t);if(f.vn>0)sick(f,t);if((f.iv===478||f.iv===1))ring(f.x,f.y+110,f.z+3,210,{a:RB[2],z:RB[1],w:WH},16,{a:.8});if(f.iv>0&&t%5===0)P(1,f.x+rnd(-60,60),f.y+rnd(10,200),f.z+3,{w:rnd(8,20),vy:1.4,c:RB[rnd(0,6)|0],l:26,p:[1]});};
const ev=e=>{const k=e.zk,x=e.x,z=e.z,d=e.f,t=e.bt;
  if(k===4){impact(4);flash([.8,1,.92],.5);shake(36);V.zb=Math.max(V.zb,.9);shock(x,40,z,2.2);shock(x,40,z,1.3,.055);crack(x,z,980,JD,80);crack(x,z,620,SD,80);glow(x,40,z,620,JD.a,14,.7,{L:0});ring(x,60,z,520,JD,20);sparks(x,40,z,22,JD,24);puff(9,x,20,z,8,170,{a:[.66,.72,.68],z:[.22,.27,.26]},13,{ad:0,up:1,L:0});for(let i=0;i<3;i++)gring(x,z,520+i*300,i?SD:JD,26+i*7);for(const s of[-1,1])rock(x+s*190,16,z,9,62,SD,17);dust(x,z,14,190);for(const s of[-1,1]){pillar(x+s*190,z,120,320,JD,30);for(let i=0;i<4;i++)P(2,x+s*(150+i*70),26+i*8,z+3,{w:260,h:16,vx:s*15,dr:.94,c:JD.w,d:JD.a,l:18});}}
  else if(k===6){const X=x+d*120;glow(X,96,z,300,AQ.a,12,.8);ring(X,96,z+3,240,AQ,16,{w:90,h:240});for(let i=0;i<12*V.q;i++)spr('bBub',X,90+rnd(-30,30),z+3,{s:rnd(.2,.6),vx:d*rnd(4,22),vy:rnd(-6,9),dr:.94,l:rnd(18,34)|0});gring(x+d*60,z,300,AQ,18);shake(5);}
  else if(k===7){const y=t===CHT[0]?132:150,X=x+d*480;P(2,x+d*330,y,z+4,{w:640,h:t===CHT[0]?26:38,c:[1.3,.9,1.1],d:RB[0],l:10});glow(X,y-20,z+4,260,RB[0],12,.8);ring(X,y-20,z+4,200,{a:RB[0],z:RB[1],w:WH},16);for(let i=0;i<12*V.q;i++){const a=rnd(0,TAU);P(2,X,y-20,z+5,{vx:Math.cos(a)*15,vy:Math.sin(a)*15,dr:.92,al:1,w:rnd(30,80),h:8,c:WH,d:RB[i%6],l:18});}if(t!==CHT[0]){arc(x+d*300,150,z+4,d,520,-.4,{a:RB[0],z:RB[1],w:WH},{th:.3,l:16});shock(X,110,z,.9);}shake(t===CHT[0]?7:13);}
  else if(k===8){dust(x-d*190,z,10,170);gring(x-d*190,z,560,SD,26);shock(x+d*60,210,z,1.1);flash([1,1,.94],.18);shake(13);}
  else if(k===9){if(t===14){impact(2);glow(x,40,z,460,TX.a,14,.6,{L:0});crack(x,z,720,TX,90);for(const s of[-1.2,0,1.2])rock(x+s*130,10,z,6,60,SD,15);dust(x,z,12,170);gring(x,z,560,TX,28);shock(x,40,z,1.3);shake(22);}else{glow(x+d*190,130,z,420,TX.a,16,.8);ring(x+d*190,130,z+3,300,TX,18,{w:120,h:300});shake(9);}}
  else if(k===10){const big=t===TOT[2],E=GD;if(big)impact(3);flash([1,.95,.7],big?.4:.18);for(let i=0;i<3;i++){P(3,x,120,z+2,{w:(480+i*300)*(big?1.12:.95),h:(330+i*170)*(big?1.12:.95),c:i%2?TX.a:E.a,d:i%2?TX.z:E.z,l:17+i*4,sg:1,gr:5,a:.8-i*.12,ad:.35,p:[.92,.034,.07]});if(i<2)gring(x,z,900+i*420,i?TX:E,22+i*5,{a:.7,p:[.9,.06,.08]});}shock(x,110,z,big?2.2:1.3,.045);if(big)shock(x,110,z,1.5,.07);
    for(let i=0;i<(big?12:6)*V.q;i++){const a=rnd(.3,2.84);spr('bCoin',x+rnd(-190,190),rnd(20,190),z+4,{vx:Math.cos(a)*rnd(6,19),vy:Math.sin(a)*rnd(9,19),ay:-.7,dr:.99,s:rnd(.5,.95),l:rnd(44,64)|0,r:rnd(0,6),vr:rnd(-.3,.3),bo:1,fo:.75});}for(const s of[-1,1])for(let i=0;i<3;i++)arc(x+s*(200+i*130),110,z+3,s,280+i*60,0,i%2?TX:E,{h:320+i*70,sp:1.5,th:.13,l:13+i*4,a:.8});if(big){crack(x,z,1100,E,70);dust(x,z,10,220);}shake(big?26:12);}};
// 用出来的那一下
const call=(e,E)=>{const X=e.zk===5?e.x2:e.x2;if(e.zk===5){for(let i=0;i<3;i++)gring(X,e.z2,300+i*160,VN,24+i*5);puff(9,X,60,e.z2,6,120,VN,6,{ad:.1,up:2});}if(e.zk===8||e.zk===10)dust(X,e.z2,7,120);shake(e.zk===4?4:7);};
return{live,ev,call,E:[JD,VN,AQ,{a:RB[3],z:RB[1],w:WH},SD,TX,GD],VN,TX};};
