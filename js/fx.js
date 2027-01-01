// 视图层：骨骼小人、布料、粒子、技能演出。只读战斗状态，不影响结果
const hx=(s,k=1)=>[parseInt(s.slice(1,3),16)/255*k,parseInt(s.slice(3,5),16)/255*k,parseInt(s.slice(5,7),16)/255*k];
const EC=CH.map(c=>({a:hx(c.c1,1.06),z:hx(c.c2,.92),w:hx(c.c3,1.12)}));
const WHT=[1.12,1.12,1.12],BLK=[.03,.03,.035],rnd=(a,b)=>a+Math.random()*(b-a),lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),TAU=6.2832;
function makeView(G,A,ST){
  const parts=[],tls=[],V={cam:[0,-205,1],sh:0,ca:0,zb:0,bw:0,bwi:0,vt:[0,0,0,0],vk:0,fl:[1,1,1,0],sw:[],dom:null,slow:0,calm:false,q:1,punch:0,ghosts:[],dark:0,me:-1};V.gone=f=>f.iv>0&&V.me>=0&&f.i!==V.me; // 变色龙：对手隐身时完全不画，自己隐身时半透明
 
  const mkP=(x)=>({p:null,cl:null,x,fl:0,px:x,run:0,f:1,sp:[],rot:0});let R=[mkP(-230),mkP(230),mkP(0),mkP(0)];
  // 赤旋珠的影子：同一套动作，站在场地中线的对面，染成赤影
  const isK=f=>f.s==='mv'&&f.m==='x'&&CH[f.c].id==='dart'&&f.t>14&&f.t<186,kage=f=>({...f,x:-f.x,f:-f.f,kage:1});
  // ty 类型 L 层(0 身后 1 身前) gr 入场生长 ab 底边锚定 ho 保持比例(形状类) sg 随寿命放大
  const P=(ty,x,y,z,o)=>{if(parts.length>(V.q<.7?700:1300)){const v=parts[Math.random()*300|0];if(v)v.t=v.l;}const p={ty,x,y,z,vx:0,vy:0,ay:0,dr:1,r:0,vr:0,w:40,h:0,l:30,t:0,c:WHT,d:BLK,a:1,ad:1,p:[0,0,0,0],L:1,gr:0,sg:0,ab:0,ho:0,s:Math.random()*7,fo:.6,...o};if(!p.h)p.h=p.w;parts.push(p);return p;};
  const SELF={3:1,4:1,5:1,6:1,7:1,8:1,9:1,11:1,13:1,15:1,16:1,17:1,20:1,21:1,22:1,24:1,25:1,26:1,27:1,29:0};
  const shake=v=>{V.sh=Math.max(V.sh,V.calm?v*.25:v);},flash=(c,a)=>{if(!V.calm)V.fl=[c[0],c[1],c[2],Math.max(V.fl[3],a)];},
   shock=(x,y,z,s=1,v=.035)=>{V.sw.push({x,y:-y+z*.9,r:0,s,v});if(V.sw.length>4)V.sw.shift();},impact=(n,i)=>{if(!V.calm){V.bw=n;V.bwi=i?1:0;}};
  // —— 复用的特效积木 ——
  const glow=(x,y,z,w,c,l=14,a=.8,o)=>P(1,x,y,z,{w,c,l,a,fo:0,p:[1],...o});
  const ring=(x,y,z,w,E,l=22,o)=>P(3,x,y,z,{w,c:E.a,d:E.z,l,sg:1.3,gr:3,p:[.86,.13,.12],...o});
  const gring=(x,z,w,E,l=26,o)=>ring(x,4,z,w,E,l,{h:w*.24,L:0,...o});
  const sparks=(x,y,z,n,E,sp=12,o={})=>{n=n*V.q|0;for(let i=0;i<n;i++){const a=o.ang===undefined?rnd(0,TAU):o.ang+rnd(-.5,.5),v=rnd(.35,1)*sp;P(2,x,y,z,{vx:Math.cos(a)*v,vy:Math.sin(a)*v,ay:-.12,dr:.93,w:rnd(26,64),h:rnd(5,10),al:1,l:rnd(14,30)|0,c:E.w,d:E.a,fo:.3,...o});}};
  const puff=(ty,x,y,z,n,w,E,sp=4,o={})=>{n=Math.max(1,n*V.q|0);for(let i=0;i<n;i++){const a=rnd(0,TAU),v=rnd(.2,1)*sp;P(ty,x+rnd(-w*.2,w*.2),y+rnd(-w*.15,w*.15),z,{vx:Math.cos(a)*v,vy:Math.sin(a)*v+(o.up||0),dr:.92,w:w*rnd(.6,1.15),r:rnd(0,TAU),vr:rnd(-.03,.03),l:rnd(20,38)|0,c:E.a,d:E.z,sg:.35,gr:3,...o});}};
  const DUST={a:[.62,.62,.54],z:[.2,.23,.21],w:WHT},dust=(x,z,n=5,w=70)=>puff(9,x,14,z,n,w,DUST,5,{ad:0,up:1.2,h:0,L:0});
  const rock=(x,y,z,n,w,E,sp=9)=>{for(let i=0;i<n*V.q;i++)P(18,x+rnd(-20,20),y,z,{vx:rnd(-1,1)*sp,vy:rnd(.4,1.2)*sp,ay:-.5,w:w*rnd(.35,1.1),r:rnd(0,6),vr:rnd(-.15,.15),l:rnd(34,58)|0,c:[.72,.5,.32],d:[.3,.18,.11],ad:0,fo:.75,bo:1});};
  const petals=(x,y,z,n,sp=6,o={})=>{for(let i=0;i<n*V.q;i++){const a=rnd(0,TAU),v=rnd(.3,1)*sp,k=Math.random();P(13,x+rnd(-20,20),y+rnd(-20,20),z,{vx:Math.cos(a)*v,vy:Math.sin(a)*v+1.4,ay:-.05,dr:.97,w:rnd(17,34),h:rnd(9,17),r:rnd(0,6),vr:rnd(-.2,.2),l:rnd(40,80)|0,c:k<.68?[1.25,.72,.9]:[.5,1.1,.42],d:k<.68?[.86,.3,.52]:[.1,.45,.2],ad:0,...o});}};
  const arc=(x,y,z,f,w,r,E,o={})=>P(4,x,y,z,{w:w*f,h:o.h||w,r:r*f,c:E.a,d:E.z,l:15,p:[o.sp||3.6,o.th||.42],ad:.35,...o});
  const pillar=(x,z,w,h,E,l=34,o)=>P(17,x,-6,z,{w,h,ab:1,c:E.a,d:E.z,l,gr:5,p:[1],ad:.25,ho:.45,...o});
  const bolt=(x,y,X,Y,z,E,w=5,l=9,o)=>{const dx=X-x,dy=Y-y;P(6,(x+X)/2,(y+Y)/2,z,{w:Math.hypot(dx,dy)+10,h:130,r:-Math.atan2(dy,dx),c:E.a,d:E.z,l,p:[w],...o});};
  const sigil=(x,y,z,w,E,l,o)=>P(8,x,y,z,{w,h:w,c:E.w,d:E.z,l,p:[6,.8,1],ho:.8,gr:10,...o});
  const crack=(x,z,w,E,l=60)=>P(21,x,2,z,{w,h:w*.3,c:E.a,d:E.z,l,L:0});
  const ICE={a:[.62,.98,1.16],z:[.16,.44,.82],w:[1.12,1.22,1.26]},SAND={a:[1.02,.78,.42],z:[.52,.32,.15],w:[1.2,1.05,.74]},CY={a:[.3,1.1,1.0],z:[.08,.4,.62],w:[.95,1.3,1.26]};
  const boom=(x,y,z,w,E,ty=5)=>{glow(x,y,z,w*2,E.a,14,.7,{L:0});ring(x,y,z,w*1.1,E,20);puff(ty,x,y,z,9,w*.5,E,w*.045,{ad:ty===5?.2:0});sparks(x,y,z,18,E,w*.055);gring(x,z,w*1.5,E);shock(x,y,z,1);};
  const sword=(x,y,z,w,r,o)=>P(12,x,y,z,{w,h:w*.17,r,c:EC[2].w,d:EC[2].z,ad:0,l:40,fo:1,...o});
  const vine=(x,z,h,ph,g,w,side)=>{for(const ps of[0,1]){ // 藤蔓：按生长度逐段画
    const n=13;let X=x,Y=0;for(let i=0;i<n;i++){const u=(i+1)/n;if(u>g+.02)break;const nx=x+side*Math.sin(u*5+ph)*46*(1-u*.45)-side*u*8,ny=u*h,k=w*(1.15-u*.85);const dx=nx-X,dy=ny-Y,L=Math.hypot(dx,dy),yy=-(Y+ny)/2+z*.9,xx=(X+nx)/2,r=-Math.atan2(dy,dx);
      if(!ps)G.q(14,xx,yy,L+k+7,k+7,r,0,0,[.03,.08,.03],1,[.03,.08,.03],0,9);else G.q(14,xx,yy,L+k,k,r,0,0,[.36,.66,.24],1,[.14,.36,.14],0,.05);
      if(ps&&i%3===1)G.q(13,nx+side*9,-ny+z*.9,30,17,side>0?-.5:2.6,0,0,[.5,1.05,.35],1,[.1,.42,.16],0);X=nx;Y=ny;}}};
  // —— 六人技能演出，t 与判定帧一致；X(d) 为施法点前方 d ——
  const FXS={
  fire:{
   s1(T,t){const E=EC[0],f=T.f,m=T.me();if(t===2)sigil(T.x,6,T.z,180,E,26,{h:46,L:0});if(t>=6&&t<=19){puff(5,m.x-f*20,rnd(40,130),m.z,2,92,E,2,{ad:.3,L:t%2});P(17,m.x-f*24,-4,m.z,{w:60,h:120,ab:1,c:E.a,d:E.z,l:26,p:[1],ad:.3,L:0});if(t%3===0)T.ghost(E.a);}
    if(t===10){arc(m.x+f*70,105,m.z+1,f,260,-.1,E,{th:.6,l:20});glow(m.x+f*70,100,m.z,300,E.a);}
    if(t===30)for(let i=0;i<5;i++){const x=T.X(20+i*72);T.on(30+i*2,()=>{pillar(x,T.z,110,230,E,28);puff(5,x,70,T.z+1,3,95,E,5,{ad:.3});if(i===2){boom(x,90,T.z,170,E);shake(12);}});}},
   s2(T,t){const E=EC[0];if(t===2)glow(T.x,190,T.z,260,E.a,18,.7);if(t<16&&t%2===0){const a=rnd(0,TAU);P(5,T.x+Math.cos(a)*120,150+Math.sin(a)*120,T.z,{vx:-Math.cos(a)*7,vy:-Math.sin(a)*7+1,w:44,c:E.a,d:E.z,l:16,ad:.4});}
    if(t===17){crack(T.X(200),T.z,520,E);gring(T.X(40),T.z,240,E);shake(6);}
    [[20,105,150,300],[28,195,170,370],[36,295,220,470]].forEach(([k,d,w,h],i)=>{if(t===k){const x=T.X(d);pillar(x,T.z,w,h,E,42);pillar(x,T.z+1,w*.55,h*.72,{a:E.w,z:E.a},30);glow(x,90,T.z,w*2.4,E.a,20);gring(x,T.z,w*1.7,E);sparks(x,40,T.z,14,E,17,{ang:Math.PI/2});puff(5,x,60,T.z+1,4,90,E,6,{up:3,ad:.3});shock(x,80,T.z,.7);shake(8+i*4);}});},
   lk(T,t){const E=EC[0],x=T.x;if(t===4){sigil(x,6,T.z,420,E,64,{h:100,L:0});crack(x,T.z,420,E,70);}
    if(t===8){P(16,x,-8,T.z-1,{w:330,h:430,ab:1,c:E.a,d:E.z,l:54,gr:12,p:[.32],ho:.8,ad:.15});P(16,x,-8,T.z+2,{w:210,h:360,ab:1,c:E.w,d:E.a,l:54,gr:12,p:[.25],ho:.8,ad:.6});}
    if(t>8&&t<60){const a=t*.42;for(const k of[0,2.1,4.2])P(5,x+Math.cos(a+k)*(80+t*1.3),30+((t*7+k*60)%300),T.z+(Math.sin(a+k)>0?2:-2),{w:66,c:E.a,d:E.z,l:15,ad:.35,L:Math.sin(a+k)>0?1:0});if(t%5===0)gring(x,T.z,260,E,18);if(t%3===0)sparks(x,rnd(40,300),T.z,3,E,12);shake(3.5);}
    if(t===60){impact(3);boom(x,130,T.z,330,E);pillar(x,T.z,330,560,E,40);puff(5,x,130,T.z+2,14,170,E,13,{ad:.3});sparks(x,120,T.z,34,E,26);puff(9,x,200,T.z-1,6,190,{a:[.32,.27,.27],z:[.08,.06,.07]},6,{ad:0,up:2,l:60,L:0});flash([1,.7,.35],.4);shake(22);}},
   rk(T,t){const E=EC[0],x=T.x,y=140;if(t===2)sigil(T.me().x,6,T.z,220,E,24,{h:60,L:0});
    if(t>=3&&t<66){const g=1-Math.pow(1-cl((t-3)/10),3),X=t<12?lerp(T.me().x,x,cl((t-3)/9)):x,k=300*g*(1+.03*Math.sin(t*.9));G.q(26,X,-y+T.z*.9,k,k,0,0,1,E.a,1,E.z,.15,1.6,-16,3);G.q(3,X,-y+T.z*.9,k*1.16,k*1.16,0,0,t*.1,E.w,1,E.a,.5,.88,.09,.16);
      for(let i=0;i<3;i++){const a=-t*.5+i*2.094;P(5,X+Math.cos(a)*k*.5,y+Math.sin(a)*k*.5,T.z+1,{vx:Math.sin(a)*9,vy:-Math.cos(a)*9,w:66,c:E.a,d:E.z,l:15,ad:.3});}if(t%4===0){sparks(X,8,T.z,5,E,15,{ang:T.f>0?2.4:.7});gring(X,T.z,220,E,14);}if(t%6===0)arc(X,y,T.z+2,t%12?1:-1,360,rnd(-3,3),E,{l:13,th:.28});if(t>=12)shake(3.5);}
    if(t===13)crack(x,T.z,420,E,66);if(t===66){impact(3);boom(x,150,T.z,330,E);for(let i=0;i<6;i++)arc(x,150,T.z+3,1,520,i*1.047,E,{l:22,th:.5});for(let i=0;i<10;i++){const a=i*.628;P(5,x,150,T.z+2,{vx:Math.cos(a)*17,vy:Math.sin(a)*17,dr:.94,w:120,c:E.a,d:E.z,l:32,ad:.3,sg:.4});}flash([1,.7,.35],.4);shake(24);}},
   x(T,t){const E=EC[0],x=T.x;if(t<96){if(t%2===0){const a=rnd(-520,520);P(5,x+a,rnd(-10,60),T.z,{w:rnd(24,54),vy:rnd(3,7),vx:rnd(-1,1),dr:1,c:E.a,d:E.z,l:46,ad:.6});}const y=lerp(760,330,1-Math.pow(1-cl(t/70),2)),k=lerp(260,720,cl(t/80));G.q(19,x,-y,k,k,t*.01,0,0,E.a,1,E.z,.6);if(t===16||(t>=28&&(t-28)%10===0&&t<90)){pillar(x+rnd(-170,170),T.z,150,rnd(260,440),E,30);boom(x+rnd(-90,90),110,T.z,130,E);shake(8);}}
    else if(t<100){const u=(t-96)/4,y=lerp(330,110,u);G.q(19,x,-y,720,720,t*.01,0,0,E.a,1,E.z,.6);}
    if(t===100){impact(7,1);flash([1,.85,.6],.9);shake(40);shock(x,120,T.z,2.4,.03);shock(x,120,T.z,1.6,.05);for(const[w,h]of[[720,900],[430,820],[230,760]])pillar(x,T.z,w,h,w===230?{a:E.w,z:E.a}:E,62);boom(x,150,T.z,560,E);puff(5,x,160,T.z+2,20,280,E,24,{ad:.3,l:52});sparks(x,140,T.z,60,E,38);crack(x,T.z,1100,E,90);puff(9,x,240,T.z-1,10,330,{a:[.3,.24,.24],z:[.06,.04,.05]},12,{ad:0,up:3,l:80,L:0});}
    if(t>100&&t<140&&t%3===0)puff(5,x+rnd(-300,300),30,T.z,2,120,E,3,{up:5,ad:.4});}},
  water:{
   s1(T,t){const E=EC[1],f=T.f,m=T.me();if(t>=6&&t<34)T.spr('umb',m.x+f*64,118,m.z+1,Math.min(1,(t-6)/6)*1.5,t*.34*f,t>28?(34-t)/6:1);if(t===8){sigil(m.x+f*70,118,m.z,250,E,24,{w:120,h:250});glow(m.x+f*60,118,m.z,300,E.a,18,.7);}
    if(t===11){P(25,T.X(60),-10,T.z,{w:330,h:260,ab:1,vx:f*17.3,dr:1,c:E.a,d:E.z,l:42,gr:9,p:[.86],ho:.55,ad:0});P(25,T.X(20),-10,T.z+2,{w:240,h:170,ab:1,vx:f*17.3,dr:1,c:E.w,d:E.a,l:40,gr:9,p:[.8],ho:.5,ad:0});}
    if(t>=12&&t<50){const x=T.X(80+(t-12)*17.3);puff(7,x+f*70,rnd(60,190),T.z+1,2,46,E,7,{ad:0,ay:-.4,up:4});if(t%4===0){gring(x,T.z,190,E,20);arc(x+f*20,120,T.z,f,270,rnd(-.3,.3),E,{l:12});}shake(2.5);}},
   s2(T,t){const E=EC[1],x=T.x;if(t===4){sigil(x,430,T.z,380,E,56,{h:92});sigil(x,4,T.z,320,E,56,{h:78,L:0});P(9,x,440,T.z-1,{w:430,h:170,c:[.5,.66,.85],d:[.07,.14,.3],ad:0,l:62,gr:10,L:0});}
    if(t>=16&&t<58){for(let i=0;i<4*V.q;i++){const a=rnd(-135,135);P(2,x+a+30,410,T.z+rnd(-20,30),{vx:-3,vy:-30,dr:1,w:120,h:rnd(5,11),al:1,l:13,c:E.w,d:E.a,fo:.9});}if(t%2===0){const a=x+rnd(-120,120);gring(a,T.z+rnd(-20,30),60,E,14);puff(7,a,8,T.z,1,24,E,4,{up:4,ay:-.35,ad:0});}shake(2);}
    if(t===58){pillar(x,T.z,260,430,E,34);boom(x,110,T.z,210,E,7);puff(7,x,60,T.z+1,14,72,E,13,{up:7,ay:-.45,ad:0});shake(14);}},
   lk(T,t){const E=EC[1],x=T.x,o=T.foe();if(t===4){sigil(x,4,T.z,420,E,60,{h:100,L:0});P(25,x-170,-10,T.z,{w:360,h:220,ab:1,vx:10,dr:.94,c:E.a,d:E.z,l:26,p:[.8],ad:0});P(25,x+170,-10,T.z,{w:-360,h:220,ab:1,vx:-10,dr:.94,c:E.a,d:E.z,l:26,p:[.8],ad:0});}
    if(t>=12&&t<68){const g=1-Math.pow(1-cl((t-12)/12),3),y=165+Math.sin(t*.12)*8;G.q(20,x,-y+T.z*.9,330*g,330*g*(1+Math.sin(t*.3)*.02),0,0,1,E.a,.92,E.z,.1);const a=t*.24;for(const k of[0,2.1,4.2]){const X=x+Math.cos(a+k)*185*g,Y=y+Math.sin(a+k)*62;P(7,X,Y,T.z+2,{w:52,c:E.a,d:E.z,l:13,ad:0});}if(t%7===1){arc(x,y,T.z+3,rnd(0,1)>.5?1:-1,300,rnd(-3,3),E,{l:14,th:.25});P(3,x,y,T.z,{w:330,c:E.w,d:E.a,l:14,p:[.88,.07,.1]});shake(4);}}
    if(t===68){impact(3);boom(x,160,T.z,320,E,7);P(20,x,165,T.z,{w:340,sg:1.3,c:E.w,d:E.a,l:12,ad:.4});puff(7,x,165,T.z+2,34,86,E,24,{ay:-.5,ad:0,up:4});pillar(x,T.z,300,520,E,34);for(let i=0;i<5;i++)arc(x,160,T.z+3,1,430,i*1.26,E,{l:20});flash([.7,.95,1],.35);shake(22);}},
   rk(T,t){const E=ICE,x=T.x,y=120;if(t===2)sigil(x,4,T.z,440,E,62,{h:112,L:0,p:[6,.3,1]});if(t<66&&t%2===0)P(13,x+rnd(-330,330),rnd(300,480),T.z+rnd(-20,30),{vx:rnd(-2,2),vy:-4.5,dr:1,w:rnd(8,17),h:rnd(8,14),vr:.2,l:60,c:E.w,d:E.a,ad:.4});
    if(t===9){puff(9,x,30,T.z,9,130,{a:[.9,1.06,1.14],z:[.45,.66,.84]},5,{ad:0,l:46,L:0});gring(x,T.z,460,E,30);}
    if(t===11||t===17||t===23||t===30){const n=t===11?7:4,R=t===11?96:120+t*2.4;for(let i=0;i<n;i++){const u=(i-(n-1)/2)/((n-1)/2),h=rnd(170,250)*(1-Math.abs(u)*.3);P(10,x+u*R,0,T.z+(i%2?12:-12),{w:h,h:h*.34,r:-1.57+u*.6,c:E.w,d:E.z,ad:0,l:69-t,gr:5,fo:.96,sy:h*.38,L:i%2?1:0});}sparks(x,60,T.z,10,E,12);glow(x,y,T.z,300,E.a,12,.6);shake(6);}
    if(t>=12&&t<68){const g=cl((t-12)/8),X=T.foe().x,Y=T.foe().y+100;G.q(18,X,-Y+T.z*.9,190*g,250*g,.12,0,5,[.72,1.02,1.18],.62,[.2,.5,.84],0,0);G.q(20,X,-Y+T.z*.9,240*g,290*g,0,0,2,E.a,.5,E.z,.1);if(t%8===6){sparks(X,Y,T.z,7,E,11);P(3,X,Y,T.z,{w:250,c:E.w,d:E.a,l:12,p:[.86,.08,.1]});shake(4);}}
    if(t===68){impact(3);boom(x,150,T.z,310,E,9);for(let i=0;i<48;i++){const a=rnd(0,TAU),v=rnd(7,30);P(10,x+rnd(-70,70),rnd(20,260),T.z+2,{vx:Math.cos(a)*v,vy:Math.sin(a)*v,ay:-.45,dr:.97,w:rnd(26,96),h:rnd(12,32),r:-a,vr:rnd(-.12,.12),l:54,c:E.w,d:E.z,ad:0,fo:.65});}for(let i=0;i<3;i++)T.on(68+i*4,()=>gring(x,T.z,620,E,30));flash([.8,.97,1],.4);shake(24);}},
   x(T,t){const E=EC[1],x=T.x;if(t<96&&t%2===0)puff(7,x+rnd(-500,500),4,T.z+rnd(-20,30),1,30,E,3,{up:4,ay:-.2,ad:0});if(t===6)for(const s of[-1,1])P(25,x+s*420,-20,T.z-2,{w:620*-s,h:260,ab:1,vx:-s*4,dr:.98,c:E.a,d:E.z,l:92,gr:30,p:[.75],ho:.75,ad:0,L:0});
    if(t===16||(t>=30&&(t-30)%11===0&&t<80)){const a=x+rnd(-110,110);pillar(a,T.z,150,400,E,30);boom(a,120,T.z,140,E,7);puff(7,a,60,T.z,6,54,E,9,{up:7,ay:-.4,ad:0});shake(8);}
    if(t>=44&&t<100){const u=(t-44)/54,X=x-620+u*640,Y=-170+Math.sin(u*2.8)*560,an=Math.atan2(Math.cos(u*2.8)*560*2.8,640);T.spr('whale',X,Y,T.z-1,2.7,-an,1,1);if(t%2===0)puff(7,X-90,Y-30,T.z,3,70,E,6,{ay:-.35,ad:0});if(t===50){pillar(x-500,T.z,320,420,E,34);puff(7,x-500,30,T.z,14,90,E,13,{up:9,ay:-.4,ad:0});shake(14);}}
    if(t===98){impact(6);flash([.8,.97,1],.8);shake(40);shock(x,60,T.z,2.4,.03);shock(x,60,T.z,1.6,.05);for(const[w,h]of[[760,640],[440,820],[220,900]])pillar(x,T.z,w,h,w===220?{a:E.w,z:E.a}:E,62);boom(x,120,T.z,540,E,7);puff(7,x,90,T.z+2,46,130,E,30,{up:12,ay:-.6,ad:0,l:58});for(const s of[-1,1])P(25,x+s*130,-10,T.z+2,{w:520*s,h:380,ab:1,vx:s*13,dr:.97,c:E.a,d:E.z,l:58,gr:7,p:[.9],ho:.4,ad:0});for(let i=0;i<4;i++)T.on(98+i*7,()=>gring(x,T.z,900,E,36));}}},
  metal:{
   s1(T,t){const E=EC[2],f=T.f;if(t===2)glow(T.x+f*40,115,T.z,220,E.w,14,.8);if(t===11){sword(T.X(120),115,T.z+1,230,f>0?0:Math.PI,{vx:f*58,dr:1,l:11,ad:.3});for(let i=0;i<3;i++)sword(T.X(60),90+i*26,T.z,110,f>0?0:Math.PI,{vx:f*(46+i*7),dr:1,l:12});}
    if(t===12){P(2,T.X(330),115,T.z,{w:760*f,h:30,c:E.w,d:E.a,l:16,fo:.2});shock(T.X(200),115,T.z,.7);shake(5);}if(t>12&&t<27)P(2,T.X(330),115,T.z,{w:680*f,h:4,c:E.w,d:E.a,l:2,a:.8});
    if(t===26){for(let i=0;i<9;i++)T.on(26+(i>>1),()=>{const x=T.X(60+i*68),y=115+rnd(-34,34);arc(x,y,T.z+1,rnd(0,1)>.5?1:-1,rnd(170,290),rnd(-1.4,1.4),E,{l:16,th:.3});P(2,x,y,T.z,{w:260,h:13,r:rnd(-1.2,1.2),c:E.w,d:E.a,l:12});sparks(x,y,T.z,5,E,13);});glow(T.X(330),115,T.z,760,E.a,16,.6,{h:260});shake(12);}},
   s2(T,t){const E=EC[2],m=T.me(),f=T.f;if(t===2)sigil(m.x,6,m.z,330,E,44,{h:80,L:0});if(t>=3&&t<44){const g=cl(t/12);for(let i=0;i<8;i++){const a=t*.24+i*TAU/8,s=Math.sin(a);const X=m.x+Math.cos(a)*150*g,Y=108+s*20;T.lay(s>0?1:0,()=>G.q(12,X,-Y+m.z*.9,130,24,Math.PI/2*(Math.cos(a)>0?1:-1)*.2+(Math.cos(a)*.4),0,i,E.w,1,E.z,0));if(t%3===0&&i%2)P(2,X,Y,m.z,{w:70,h:9,vx:-s*3,c:E.w,d:E.a,l:10,L:s>0?1:0});}if(t%6===4){arc(m.x,108,m.z+1,f,340,0,E,{h:110,sp:5.6,l:14,th:.3});sparks(m.x+rnd(-140,140),110,m.z,3,E,9);}}
    if(t>=44&&t<54){const i=t-44;for(const k of[0,1])sword(m.x+f*60,70+((i*5+k*3)%9)*13,m.z+k,150,f>0?0:Math.PI,{vx:f*48,dr:1,l:14});if(i%3===0){P(2,m.x+f*330,112,m.z,{w:680*f,h:24,c:E.w,d:E.a,l:9});shake(7);shock(m.x+f*180,110,m.z,.5);}}},
   lk(T,t){const E=EC[2],x=T.x;if(t===4){sigil(x,440,T.z,460,E,66,{h:110});sigil(x,5,T.z,360,E,66,{h:86,L:0});}
    if(t>=10&&t<56&&t%2===0){const i=(t-10)/2,a=(i*2.4)%TAU,X=x+Math.cos(a)*rnd(40,150),k=rnd(.6,1.5);sword(X+60,480,T.z+Math.sin(a)*30,165,1.72,{vx:-6,vy:-48,dr:1,l:8,L:Math.sin(a)>0?1:0});T.on(t+8,()=>{sword(X,74,T.z+Math.sin(a)*30,165,1.72,{l:76-t+4,fo:.9,L:Math.sin(a)>0?1:0});sparks(X,20,T.z,4,E,10,{ang:1.57});gring(X,T.z,90,E,14);shake(3.5);});}
    if(t===62){P(1,x,120,T.z,{w:900,h:900,c:[.02,.01,0],l:7,ad:0,a:.55,fo:.7});}
    if(t===66){impact(4);for(const r of[.62,-.62]){P(2,x,125,T.z+3,{w:1100,h:52,r,c:E.w,d:E.a,l:22,fo:.3});arc(x,125,T.z+2,r>0?1:-1,520,r,E,{l:22,th:.5});}boom(x,125,T.z,300,E);for(let i=0;i<22;i++){const a=rnd(0,TAU);P(10,x,120,T.z+2,{vx:Math.cos(a)*rnd(6,22),vy:Math.sin(a)*rnd(6,22),dr:.93,w:rnd(24,70),h:rnd(10,24),r:-a,l:34,c:E.w,d:E.z,ad:0,fo:.6});}flash([1,.95,.7],.4);shake(24);}},
   rk(T,t){const E=EC[2],x=T.x;if(t===2){sigil(x,520,T.z,420,E,20,{h:104});sigil(x,4,T.z,440,E,70,{h:112,L:0});}
    if(t>=5&&t<70){const u=cl((t-5)/11),hitT=[28,38,48,58],rk=hitT.reduce((m,h)=>t>=h&&t<h+9?1-(t-h)/9:m,0),Y=lerp(780,205,u*u),r=Math.sin(t*1.5)*.07*rk;T.spr('bell',x+Math.sin(t*2.1)*7*rk,Y,T.z+3,2.75*(1+rk*.035),r,1);if(u<1)G.q(1,x,-Y-150,220,520,0,0,0,E.a,.5,E.a,1,.3);}
    if(t===16){boom(x,30,T.z,250,E,9);crack(x,T.z,640,E,70);dust(x,T.z,9,130);shake(20);impact(2);}
    for(const h of[28,38,48,58])if(t===h){for(const k of[0,1])P(3,x,190,T.z+4,{w:420+k*170,c:E.w,d:E.a,l:20+k*5,sg:.9,gr:2,p:[.88,.07,.05]});gring(x,T.z,640,E,26);shock(x,190,T.z,.8,.045);sparks(x,190,T.z,12,E,17);glow(x,190,T.z,460,E.a,12,.6);shake(9);}
    if(t===70){impact(4);boom(x,170,T.z,340,E);for(let i=0;i<5;i++)T.on(70+i*3,()=>P(3,x,190,T.z+4,{w:760+i*90,c:E.w,d:E.a,l:26,sg:.8,gr:3,p:[.9,.05,.04]}));for(let i=0;i<34;i++){const a=rnd(0,TAU),v=rnd(8,30);P(10,x+rnd(-80,80),rnd(60,330),T.z+3,{vx:Math.cos(a)*v,vy:Math.sin(a)*v+4,ay:-.6,dr:.98,w:rnd(40,120),h:rnd(22,56),r:rnd(0,6),vr:rnd(-.2,.2),l:58,c:E.a,d:E.z,ad:0,fo:.75});}flash([1,.95,.7],.45);shake(28);}},
   x(T,t){const E=EC[2],x=T.x;if(t<92&&t%2===0){const s=rnd(0,1)>.5?1:-1,X=x+s*rnd(150,640),Y=rnd(260,620);sword(X,Y,T.z-2,rnd(80,150),1.57,{vy:-2,l:30,gr:8,L:0,fo:.7});}
    if(t===16||(t>=26&&(t-26)%8===0&&t<84)){for(let i=0;i<5;i++){const X=x+rnd(-210,210);sword(X+40,520,T.z+rnd(-20,30),190,1.66,{vx:-4,vy:-56,dr:1,l:8});T.on(t+7,()=>{sword(X,84,T.z+rnd(-20,30),190,1.66,{l:98-t+6,fo:.92});sparks(X,20,T.z,3,E,11,{ang:1.57});});}T.on(t+7,()=>{shake(8);gring(x,T.z,420,E,20);});}
    if(t>=50&&t<98){const g=cl((t-50)/22),y=t<90?760:lerp(760,430,Math.pow((t-90)/8,2));G.q(1,x,-y,560,1500,0,0,0,E.a,.45*g,E.a,1,.3);G.q(12,x,-y,1150,205,Math.PI/2,1.1-g*1.2,2,E.w,g,E.z,0);if(t===52)sigil(x,640,T.z,760,E,50,{h:180,L:0});}
    if(t>=98&&t<136){const a=t>120?(136-t)/16:1;G.q(12,x,-430,1150,205,Math.PI/2,t>118?(t-118)/18:0,2,E.w,a,E.z,0);}
    if(t===98){impact(7,1);flash([1,.97,.8],.9);shake(42);shock(x,30,T.z,2.6,.03);shock(x,30,T.z,1.6,.05);P(11,x,430,T.z,{w:1100,h:300,r:Math.PI/2,c:E.a,d:E.z,l:36,p:[.7],ad:.6});crack(x,T.z,1300,E,95);boom(x,60,T.z,480,E);for(let i=0;i<44;i++){const a=rnd(.1,3.04);P(10,x,30,T.z+2,{vx:Math.cos(a)*rnd(9,34),vy:Math.sin(a)*rnd(9,34),ay:-.5,dr:.96,w:rnd(30,110),h:rnd(12,34),r:-a,l:58,c:E.w,d:E.z,ad:0,fo:.7});}for(const s of[-1,1])P(2,x+s*420,16,T.z,{w:900*s,h:70,c:E.w,d:E.a,l:28,fo:.2});dust(x,T.z,14,230);}}},
  wood:{
   s1(T,t){const E=EC[3],x=T.x;if(t===4){sigil(x,4,T.z,250,E,40,{h:66,L:0,p:[5,.8,1]});}if(t===12){crack(x,T.z,260,E,44);dust(x,T.z,3,60);}
    if(t>=13&&t<78){const g=cl((t-13)/9)*(t>66?cl((78-t)/12):1);for(let i=0;i<5;i++){const s=i%2?1:-1;T.lay(i<2?0:1,()=>vine(x+(i-2)*27,T.z+(i<2?-6:8),230-Math.abs(i-2)*22,i*1.7+t*.02,g,19,s));}}
    if(t===17){glow(x,110,T.z,300,E.a,14,.7);petals(x,120,T.z,16,9);ring(x,110,T.z,190,E,18);puff(9,x,10,T.z,4,70,{a:[.42,.36,.22],z:[.16,.13,.08]},5,{ad:0});shake(9);}},
   s2(T,t){const E=EC[3],f=T.f,PK={a:[1.25,.62,.85],z:[.72,.2,.45],w:[1.5,1.2,1.35]};const x=T.X(90+(t-14)*12);if(t===12){P(16,T.X(80),-8,T.z,{w:250,h:300,ab:1,vx:f*12,dr:1,c:PK.a,d:PK.z,l:42,gr:9,p:[.35],ho:.7,ad:.1});P(16,T.X(80),-8,T.z+2,{w:170,h:240,ab:1,vx:f*12,dr:1,c:E.a,d:E.z,l:42,gr:9,p:[.3],ho:.7,ad:.2});}
    if(t>=12&&t<52){for(let i=0;i<4*V.q;i++){const a=t*.5+i*1.57,r=60+i*18;P(13,x+Math.cos(a)*r,30+((t*9+i*70)%250),T.z+(Math.sin(a)>0?2:-2),{vx:f*12-Math.sin(a)*7,vy:2,dr:.97,w:32,h:16,r:a,vr:.2,l:24,c:i%3?PK.a:E.a,d:i%3?PK.z:E.z,ad:0,L:Math.sin(a)>0?1:0});}if(t%5===0){arc(x,110,T.z+2,rnd(0,1)>.5?1:-1,230,rnd(-.5,.5),PK,{h:100,l:12,sp:5});gring(x,T.z,190,E,16);}shake(1.8);}
    if(t===46){petals(x,110,T.z,34,15);P(24,x,120,T.z,{w:300,c:PK.a,d:PK.z,l:26,p:[6],ad:.1});ring(x,110,T.z,230,PK,20);shake(10);}},
   lk(T,t){const E=EC[3],x=T.x,PK={a:[1.3,.62,.88],z:[.76,.18,.45],w:[1.5,1.25,1.35]};if(t===3)sigil(x,4,T.z,420,E,66,{h:104,L:0,p:[5,.6,1]});
    if(t>=8&&t<70){const g=cl((t-8)/14);for(let i=0;i<8;i++){const s=i%2?1:-1;T.lay(i<4?0:1,()=>vine(x+(i-3.5)*34,T.z+(i<4?-10:10),290-Math.abs(i-3.5)*22,i*1.3+t*.03,g,22,s));}
     const c=cl((t-20)/40);T.lay(1,()=>{for(const i of[0,8,1,7,2,6,3,5,4]){const u=(i-4)/4,sp=u*(1.45-c*.75);G.q(13,x+Math.sin(sp)*66,-(130+Math.cos(sp)*66)+T.z*.9,235*cl((t-18)/14),104,-Math.PI/2+sp,0,i,PK.a,.96,PK.z,0);}});if(t%8===0){glow(x,130,T.z,300,PK.a,12,.45);petals(x,130,T.z,5,5);shake(4);}}
    if(t===68){impact(3);P(24,x,150,T.z+2,{w:680,c:PK.a,d:PK.z,l:44,p:[8],ad:0});P(24,x,150,T.z+3,{w:380,c:PK.w,d:PK.a,l:40,p:[6],ad:.1});boom(x,140,T.z,280,PK,9);petals(x,150,T.z+4,80,24,{l:80});ring(x,150,T.z,460,E,26);pillar(x,T.z,260,480,E,30);flash([1,.85,.92],.4);shake(22);}},
   rk(T,t){const E=EC[3],x=T.x;if(t===2)sigil(x,4,T.z,460,E,64,{h:116,L:0,p:[8,.5,1]});
    const B=T.B||(T.B=[]);for(let k=0;k<6;k++)if(t===10+k*8){const n=k?3:4;for(let i=0;i<n;i++){const X=x+(k?rnd(-190,190):(i-1.5)*58);B.push([X,T.z+(i%2?14:-14),t,rnd(1.35,2.1),rnd(-.16,.16)]);rock(X,16,T.z,1,24,EC[5],7);}dust(x,T.z,3,80);petals(x,130,T.z,4,8,{c:[.55,1.1,.42],d:[.12,.45,.2]});sparks(x,60,T.z,6,E,14,{ang:1.57});gring(x,T.z,300,E,18);shake(7);}
    if(t<70)for(const[X,z,t0,s,a]of B){const u=cl((t-t0)/5),g=1-Math.pow(1-u,3),h=196*s*g;const c=A.bamboo;T.lay(z>T.z?1:0,()=>G.q(0,X-Math.sin(-a)*h*.5,-h*.47+z*.9,c.w*s,h,a,0,0,[1.04,1.04,1.04],1,WHT,0,...c.u));}
    if(t===68){impact(3);for(const s of[-1,1])arc(x,140,T.z+3,s,620,s*.3,E,{l:22,th:.55});P(2,x,130,T.z+3,{w:980,h:46,c:E.w,d:E.a,l:18,fo:.3});boom(x,140,T.z,300,E,9);
      for(const[X,z,,s]of B)for(let i=0;i<4;i++)P(14,X,30+i*46*s,z+2,{vx:rnd(-14,14),vy:rnd(3,17),ay:-.7,w:46*s,h:17*s,r:rnd(0,6),vr:rnd(-.25,.25),l:56,c:[.42,.76,.34],d:[.16,.44,.2],ad:0,fo:.75,bo:1,p:[.1]});petals(x,150,T.z+4,60,24,{c:[.56,1.1,.42],d:[.12,.46,.2],l:76});flash([.85,1,.75],.35);shake(24);}},
   x(T,t){const E=EC[3],x=T.x,PK={a:[1.3,.66,.9],z:[.78,.2,.48],w:[1.5,1.25,1.35]};
    if(t<150){const g=cl(t/46),k=t>136?(150-t)/14:1;T.lay(0,()=>{for(let i=0;i<7;i++)vine(x+(i-3)*46,-46,(620-Math.abs(i-3)*70)*k,i*1.1+3,g,64-Math.abs(i-3)*9,i%2?1:-1);});for(let i=0;i<10;i++)T.lay(i%2,()=>vine(x+(i-4.5)*104,T.z+(i%2?14:-16),(i%3*60+190)*k,i*2.1+t*.03,cl((t-8-i*2)/18),30,i%2?1:-1));}
    if(t===16||(t>=30&&(t-30)%10===0&&t<92)){const X=x+rnd(-230,230),Y=rnd(120,430);P(24,X,Y,T.z+2,{w:rnd(190,300),c:PK.a,d:PK.z,l:112-t+20,p:[5+(t%3)],ho:.35,ad:0,r:rnd(0,3)});boom(x+rnd(-80,80),110,T.z,120,E,9);petals(X,Y,T.z,14,10);shake(7);}
    if(t%3===0&&t<140)P(13,x+rnd(-600,600),620,T.z+rnd(-20,30),{vx:rnd(-3,1),vy:-3.4,dr:1,w:30,h:15,r:rnd(0,6),vr:.1,l:110,c:PK.a,d:PK.z,ad:0});
    if(t===104){impact(6);flash([1,.93,.96],.85);shake(38);shock(x,150,T.z,2.4,.03);shock(x,150,T.z,1.5,.05);P(24,x,210,T.z+2,{w:1250,c:PK.a,d:PK.z,l:62,p:[9],ad:0});P(24,x,210,T.z+3,{w:760,c:PK.w,d:PK.a,l:58,p:[7],ad:0,r:.3});P(11,x,430,T.z,{w:1100,h:380,r:Math.PI/2,c:E.a,d:E.z,l:40,p:[.55],ad:.7});boom(x,160,T.z,470,E,9);petals(x,190,T.z+4,150,36,{l:100});}}},
  volt:{
   s1(T,t){const E=EC[4];if(t===3){glow(T.x,110,T.z,230,E.a,12,.8);sparks(T.x,110,T.z,9,E,9);}if(t<10&&t%2===0)bolt(T.x+rnd(-50,50),0,T.x+rnd(-50,50),210,T.z,E,2.6,6);const m=T.me();if(t===13||t===25){const n=t===13?3:6;for(let i=0;i<n;i++){const y=110+rnd(-60,60),r=rnd(-1,1);P(2,m.x-T.f*70+rnd(-50,50),y,m.z+1,{w:360,h:17,r,c:E.w,d:E.a,l:13});}arc(m.x-T.f*70,110,m.z+1,-T.f,310,rnd(-.4,.4),E,{l:15});bolt(m.x-T.f*190,rnd(40,200),m.x+T.f*60,rnd(40,200),m.z,E,5,9);if(t===25){boom(m.x-T.f*70,110,m.z,160,E);shake(11);}}},
   s2(T,t){const E=EC[4],f=T.f,m=T.me(),hx0=m.x+f*62;if(t<24){const a=rnd(0,TAU);P(2,hx0+Math.cos(a)*130,122+Math.sin(a)*130,m.z,{vx:-Math.cos(a)*9,vy:-Math.sin(a)*9,dr:1,w:46,h:7,al:1,l:13,c:E.w,d:E.a});T.lay(1,()=>G.q(1,hx0,-122+m.z*.9,40+t*6+rnd(0,20),40+t*6,0,0,0,E.a,.9,E.a,1,1));if(t===4)for(let i=0;i<3;i++)P(8,hx0+f*(30+i*44),122,m.z,{w:52+i*16,h:150+i*46,c:E.w,d:E.z,l:40-i*2,p:[6,2,1],ho:.8,gr:7+i*4});if(t%4===0)bolt(hx0,122,hx0+rnd(-90,90),122+rnd(-90,90),m.z,E,2.4,5);}
    if(t===25){P(11,T.X(70)+f*560,122,T.z+1,{w:1160*f,h:190,c:E.a,d:E.z,l:26,p:[.62],ho:.5,ad:.2,gr:2});P(11,T.X(70)+f*560,122,T.z+1,{w:1160*f,h:72,c:E.w,d:E.a,l:22,p:[.6],ho:.5,ad:.15,gr:2});P(15,hx0,122,T.z,{w:260,c:E.a,d:E.z,l:26,p:[30]});boom(hx0,122,T.z,170,E);flash([.85,.8,1],.3);shake(18);}
    if(t>25&&t<46){if(t%2===0){const d=rnd(0,900);bolt(T.X(d),122+rnd(-20,20),T.X(d+260),122+rnd(-80,80),T.z,E,4,7);}if(t%3===0){sparks(T.X(rnd(80,980)),122,T.z,4,E,11);P(3,T.X(130+(t-25)*42),122,T.z,{w:60,h:220,c:E.w,d:E.a,l:13,p:[.86,.1,.1]});}shake(6);}},
   lk(T,t){const E=EC[4],x=T.x,y=120;if(t===3){P(15,x,y,T.z-1,{w:460,c:E.a,d:E.z,l:58,p:[38],L:0});sigil(x,4,T.z,400,E,56,{h:96,L:0,p:[5,2,1]});}
    if(t>=10&&t<=46&&(t-10)%6===0){const i=(t-10)/6,a=i*2.513+.4,X=Math.cos(a)*250,Y=Math.sin(a)*130;bolt(x-X,y-Y,x+X,y+Y,T.z+1,E,9,16);P(2,x,y,T.z+1,{w:620,h:26,r:-Math.atan2(Y,X),c:E.w,d:E.a,l:15});T.ghostAt(x+X,Math.max(0,y+Y-105),E.a,X>0?-1:1);glow(x,y,T.z,300,E.a,10,.7);ring(x,y,T.z,130,E,14);shake(7);}
    if(t>50&&t<60&&t%2===0)bolt(x+rnd(-190,190),640,x+rnd(-60,60),260,T.z,E,5,6);
    if(t===60){impact(4);for(let i=0;i<4;i++)bolt(x+rnd(-90,90),720,x+rnd(-20,20),0,T.z+1,E,13-i*2,20+i*2);P(11,x,370,T.z,{w:760,h:240,r:Math.PI/2,c:E.a,d:E.z,l:22,p:[.6],ad:.7});boom(x,90,T.z,300,E);crack(x,T.z,520,E,60);sparks(x,60,T.z,34,E,25);for(let i=0;i<8;i++)bolt(x,20,x+rnd(-360,360),rnd(0,60),T.z,E,4,12+i);flash([.88,.84,1],.45);shake(24);}},
   rk(T,t){const E=EC[4],x=T.x,N=6,pos=i=>{const a=i*TAU/N+t*.035,g=1-Math.pow(1-cl((t-2)/9),3),k=t>56?1+cl((t-56)/8)*.35:1;return[lerp(T.me().x,x+Math.cos(a)*270*k,g),lerp(130,150+Math.sin(a)*135*k,g)];};
    if(t===2)P(15,x,150,T.z-1,{w:640,c:CY.a,d:E.z,l:62,p:[44],L:0});if(t<66)for(let i=0;i<N;i++){const[X,Y]=pos(i);T.spr('drone',X,Y,T.z+2,1.35,Math.sin(t*.3+i)*.12,1);if(t%3===i%3)glow(X,Y,T.z,70,CY.a,5,.7);}
    if(t>=10&&t<62){const ln=(a,b,w,c,d)=>{const[p,q]=pos(a),[u,v]=pos(b),dx=u-p,dy=v-q;G.q(11,(p+u)/2,-(q+v)/2+T.z*.9,Math.hypot(dx,dy)*1.05,w,-Math.atan2(dy,dx),0,0,c,1,d,.4,.5);};const s=((t-10)/5|0)%3;for(let i=0;i<N;i++){if(s===0||t>40)ln(i,(i+2)%N,26,CY.a,CY.z);if(s===1||t>40)ln(i,(i+1)%N,20,E.a,E.z);if(s===2&&i<3)ln(i,i+3,36,CY.w,E.a);}
      if((t-18)%5===0){sparks(x,140,T.z,8,CY,15);glow(x,140,T.z,260,CY.a,8,.6);P(2,x,140,T.z+1,{w:420,h:16,r:rnd(0,3),c:CY.w,d:E.a,l:9});shake(4.5);}}
    if(t>=54&&t<64)for(let i=0;i<N;i+=1){const[X,Y]=pos(i);bolt(X,Y,x,140,T.z,E,3,4);}
    if(t===64){impact(3);for(let i=0;i<N;i++){const[X,Y]=pos(i),dx=x-X,dy=140-Y;P(11,(X+x)/2,(Y+140)/2,T.z+2,{w:Math.hypot(dx,dy)*1.2,h:90,r:-Math.atan2(dy,dx),c:CY.a,d:E.z,l:20,p:[.55],ad:.2});boom(X,Y,T.z,70,E);}boom(x,140,T.z,330,E);P(15,x,140,T.z+2,{w:780,c:CY.a,d:E.z,l:32,p:[50]});sparks(x,140,T.z,36,CY,28);flash([.8,1,1],.4);shake(24);}},
   x(T,t){const E=EC[4],x=T.x;if(t===2)P(15,x,470,T.z-2,{w:1300,h:330,c:E.a,d:E.z,l:100,p:[46],L:0});if(t===8){for(let i=0;i<3;i++)sigil(x,620-i*110,T.z,680-i*170,E,94,{h:(680-i*170)*.24,p:[6,1.5+i,1],L:0});}
    if(t===16||(t>=26&&(t-26)%8===0&&t<92)){for(let i=0;i<2;i++){const X=x+rnd(-300,300);bolt(X+rnd(-120,120),740,X,0,T.z+rnd(-20,30),E,9,14);gring(X,T.z,190,E,18);glow(X,30,T.z,260,E.a,12,.8);sparks(X,20,T.z,8,E,15,{ang:1.57});}bolt(x+rnd(-90,90),700,x,90,T.z,E,11,14);shake(10);if(!V.calm&&t%16<8)flash([.75,.7,1],.16);}
    if(t>64&&t<98){const a=rnd(0,TAU);P(2,x+Math.cos(a)*330,600+Math.sin(a)*130,T.z,{vx:-Math.cos(a)*20,vy:-Math.sin(a)*8,dr:1,w:90,h:10,al:1,l:14,c:E.w,d:E.a});G.q(1,x,-600,(t-64)*22,(t-64)*14,0,0,0,E.a,.9,E.a,1,1);}
    if(t===98){impact(7);flash([.92,.9,1],.9);shake(42);shock(x,60,T.z,2.5,.03);shock(x,60,T.z,1.6,.05);P(11,x,420,T.z,{w:1180,h:760,r:Math.PI/2,c:E.a,d:E.z,l:52,p:[.6],ho:.45,ad:.15});P(11,x,420,T.z+1,{w:1180,h:300,r:Math.PI/2,c:E.w,d:E.a,l:46,p:[.6],ho:.45,ad:.15});boom(x,70,T.z,520,E);crack(x,T.z,1200,E,90);sparks(x,50,T.z,60,E,40);P(15,x,120,T.z,{w:1000,c:E.a,d:E.z,l:40,p:[52]});}
    if(t>98&&t<140&&t%2===0){bolt(x,20,x+rnd(-560,560),rnd(0,260),T.z,E,6,9);shake(8);}}},
  earth:{
   s1(T,t){const E=EC[5],f=T.f,m=T.me();if(t<12&&t%2===0)puff(5,m.x-f*50,110,m.z,1,56,EC[0],3,{ad:.4,vx:-f*7});if(t>=12&&t<22){puff(5,m.x-f*46,112,m.z,2,74,EC[0],3,{ad:.4});P(2,m.x,112,m.z,{w:260*f,h:40,c:E.w,d:E.a,l:9});dust(m.x-f*30,m.z,1,50);}
    if(t===16){ring(m.x+f*96,112,m.z,170,E,18,{w:90,h:210});rock(m.x+f*90,90,m.z,7,40,E,10);glow(m.x+f*90,112,m.z,260,E.a);shock(m.x+f*90,112,m.z,.8);shake(10);}
    if(t===29){crack(T.X(250),T.z,620,E,60);shake(13);for(let i=0;i<5;i++)T.on(29+i,()=>{const x=T.X(110+i*72);P(10,x,-14,T.z+rnd(-8,8),{w:rnd(150,220),h:rnd(62,92),r:-1.57+f*.35+rnd(-.2,.2),up:1,c:[.86,.58,.34],d:[.36,.2,.12],ad:0,l:38,gr:5,fo:.8,sy:62});rock(x,30,T.z,3,34,E,9);dust(x,T.z,2,76);});}},
   s2(T,t){const E=EC[5],f=T.f;if(t===16){crack(T.X(290),T.z,760,E,62);gring(T.X(20),T.z,300,E);dust(T.X(20),T.z,6,90);shake(10);}for(let i=0;i<5;i++)if(t===20+i*6){const x=T.X(105+i*92),k=1+i*.24;for(const[a,s,o]of[[0,1,0],[-.42,.66,-36],[.42,.66,36]])P(10,x+o,0,T.z+(s<1?4:0),{w:250*k*s,h:94*k*s,r:-1.57+a+f*.12,c:[.92,.62,.36],d:[.38,.21,.12],ad:0,l:44,gr:5,fo:.8,sy:90*k*s});rock(x,40,T.z,5,36*k,E,11);dust(x,T.z,3,90);glow(x,30,T.z,220*k,E.a,14,.6);P(5,x,20,T.z+1,{w:90*k,c:E.a,d:E.z,l:18,ad:.5});shake(7+i*2);}},
   lk(T,t){const E=EC[5],x=T.x;if(t===4){crack(x,T.z,560,E,80);sigil(x,4,T.z,440,E,40,{h:104,L:0,p:[4,.4,1]});}
    if(t>=8&&t<66){const g=1-Math.pow(1-cl((t-8)/12),3),c=t<26?0:cl((t-26)/4),off=lerp(260,88,c*c)+(c===1?rnd(-3,3):0);for(const s of[-1,1])T.lay(1,()=>{const X=x+s*off;G.q(18,X,-150*g+110*(1-g)+T.z*.9,230,360,s*.09,0,s+3,[.84,.56,.34],1,[.34,.19,.11],0,c===1?.9:.35);});if(t===30){boom(x,140,T.z,230,E,9);rock(x,170,T.z,12,44,E,13);dust(x,T.z,7,120);shake(20);}if(t>30&&t%6===4){sparks(x,140,T.z,8,E,13);rock(x,220,T.z,2,30,E,8);shake(7);}}
    if(t>=52&&t<66){const m=T.me();puff(5,m.x-T.f*50,112,m.z,1,70,EC[0],4,{ad:.4});}
    if(t===66){impact(4);const f=T.f;boom(x,140,T.z,320,E,9);for(let i=0;i<34;i++)P(18,x+rnd(-120,120),rnd(30,290),T.z+2,{vx:f*rnd(3,30),vy:rnd(-4,18),ay:-.6,w:rnd(26,120),r:rnd(0,6),vr:rnd(-.2,.2),l:62,c:[.86,.58,.35],d:[.34,.19,.11],ad:0,fo:.8,bo:1,p:[.6]});P(2,x+f*200,130,T.z,{w:900*f,h:90,c:E.w,d:E.a,l:18,fo:.2});dust(x,T.z,10,190);flash([1,.88,.65],.35);shake(28);}},
   rk(T,t){const E=EC[5],x=T.x,S1=SAND;if(t===2)dust(x,T.z,5,100);
    if(t<72){const g=1-Math.pow(1-cl((t-2)/12),3),k=t>64?1-(t-64)/10:1;T.lay(0,()=>{G.q(26,x,T.z*.9+4,700*g*k,200*g*k,0,0,2,S1.a,1,S1.z,0,3.2,-7,4);});for(let i=0;i<3;i++){const a=rnd(0,TAU),R=330*g;P(9,x+Math.cos(a)*R,8,T.z+Math.sin(a)*70,{vx:-Math.cos(a)*9-Math.sin(a)*6,vy:rnd(1,3),w:rnd(40,76),c:S1.a,d:S1.z,l:24,ad:0,L:Math.sin(a)>0?1:0});}
      if(t%4===0){const a=rnd(0,TAU);P(18,x+Math.cos(a)*300,10,T.z+Math.sin(a)*60,{vx:-Math.cos(a)*11,vy:rnd(1,4),w:rnd(18,44),vr:.2,l:24,c:[.86,.58,.34],d:[.34,.19,.11],ad:0,fo:.7,L:Math.sin(a)>0?1:0});}if(t>12)shake(3);}
    if(t===14){P(16,x,-10,T.z+2,{w:360,h:340,ab:1,c:S1.a,d:S1.z,l:54,gr:14,p:[.3],ho:.8,ad:0,a:.8});}if(t>14&&t%7===6){gring(x,T.z,420,S1,18);sparks(x,90,T.z,6,S1,11);}
    if(t===68){impact(4);for(const[d,w,h]of[[0,300,640],[-150,190,420],[150,190,420],[-280,140,280],[280,140,280]])pillar(x+d,T.z+(d?4:0),w,h,S1,46,{ad:0});boom(x,130,T.z,320,S1,9);rock(x,60,T.z,26,70,E,22);puff(9,x,170,T.z-1,9,230,{a:[.82,.68,.46],z:[.38,.27,.16]},9,{ad:0,up:4,l:64,L:0});crack(x,T.z,900,E,70);dust(x,T.z,12,200);flash([1,.88,.62],.38);shake(30);}},
   x(T,t){const E=EC[5],x=T.x;if(t===4){crack(x,T.z,1100,E,100);dust(x,T.z,10,150);shake(16);}if(t<98&&t%3===0)P(18,x+rnd(-560,560),-10,T.z+rnd(-30,30),{vy:rnd(2.5,6),dr:1,w:rnd(20,84),r:rnd(0,6),vr:rnd(-.04,.04),l:96,c:[.82,.54,.32],d:[.32,.18,.1],ad:0,fo:.8,L:rnd(0,1)>.5?1:0,p:[.4]});
    if(t===16||(t>=30&&(t-30)%11===0&&t<90)){const X=x+rnd(-90,90);for(const a of[-.4,0,.4])P(10,X+a*110,0,T.z,{w:330,h:120,r:-1.57+a,c:[.92,.62,.36],d:[.38,.21,.12],ad:0,l:36,gr:5,fo:.8,sy:120});boom(X,110,T.z,150,E,9);rock(X,80,T.z,7,44,E,12);shake(10);}
    if(t>=40&&t<102){const u=Math.pow((t-40)/62,2.3),y=lerp(1150,140,u),X=x-(1-u)*330,k=lerp(240,640,u);G.q(1,X,-y,k*2.6,k*2.6,0,0,0,[1.2,.5,.15],.55,E.a,1,.2);G.q(18,X,-y,k,k,t*.03,0,4,[1,.62,.36],1,[.32,.13,.07],0,1);for(let i=0;i<2;i++)P(5,X-rnd(0,k*.3),y+rnd(0,k*.45),T.z,{w:k*rnd(.3,.55),vx:-5,vy:9,dr:.97,c:EC[0].a,d:EC[0].z,l:26,ad:.35});shake(3+u*10);}
    if(t===102){impact(7,1);flash([1,.88,.65],.9);shake(46);shock(x,60,T.z,2.7,.03);shock(x,60,T.z,1.7,.05);boom(x,120,T.z,580,EC[0]);for(const[w,h]of[[760,620],[420,760]])pillar(x,T.z,w,h,EC[0],56);for(let i=0;i<56;i++){const a=rnd(.1,3.04),v=rnd(8,40);P(18,x,60,T.z+2,{vx:Math.cos(a)*v,vy:Math.sin(a)*v,ay:-.7,dr:.98,w:rnd(26,150),r:rnd(0,6),vr:rnd(-.2,.2),l:78,c:[.86,.58,.35],d:[.32,.17,.1],ad:0,fo:.8,bo:1,p:[.9]});}dust(x,T.z,18,290);puff(9,x,200,T.z-1,12,360,{a:[.5,.4,.32],z:[.14,.09,.06]},14,{ad:0,up:4,l:84,L:0});crack(x,T.z,1500,EC[0],100);}}}
  };
  // 地图扭曲：每帧由演出续命，停止后自动回弹
  V.warp=(x,y,s,p)=>{V.vt=[x,-y,V.calm?s*.4:s,p];V.vk=1;};
  // 演出时间线
  let cur=null;const lays=[[],[],[]];
  const H2=moreFX({P,glow,ring,gring,sparks,puff,dust,rock,petals,arc,pillar,bolt,sigil,crack,boom,shock,shake,flash,impact,G,A,V,EC,lays});
  for(const k in H2)if(k[0]!=='_')FXS[k]={...FXS[k],...H2[k]};
  const add=(e,S)=>{if(e.n==='pas'){tls.push(H2._pas(e,()=>cur));return;}if(e.n==='dot'){const E=e.psn?H2._psn[e.psn]:EC[S.F[e.p].c];puff(5,e.x,e.y,e.z,2,44,E,4,{ad:.3});sparks(e.x,e.y,e.z+3,4,E,9);return;}const c=S.F[e.p].c,id=CH[c].id,fn=/^a\d$/.test(e.n)?H2._atk(id,+e.n[1]):FXS[id][e.n];if(!fn)return;const M=CH[c].mv[e.n];
    const T={fn,c,p:e.p,f:e.f,x:e.x,z:e.z,t:0,dur:M.dur+16,n:e.n,ev:[],X:d=>e.x+e.f*d,me:()=>T.fz||cur.F[e.p],foe:()=>cur.F[1-e.p],on(k,g){T.ev.push([k,g]);},lay:(L,g)=>lays[L].push(g),
      ghost:c2=>addGhost(e.p,0,0,c2,0),ghostAt:(x,y,c2,f)=>addGhost(e.p,x,y,c2,f),
      spr:(k,x,y,z,s,r,a=1,fl=1)=>lays[1].push(()=>{const q=A[k];G.q(0,x,-y+z*.9,q.w*s,q.h*s,r,0,0,[1.06,1.06,1.06],a,WHT,0,...q.u);})};
    const lag=S.fr-e.fr;for(let i=0;i<Math.min(lag,20);i++){T.t++;}tls.push(T);T.t=0;T.skip=Math.max(0,Math.min(20,lag));
    if(e.n==='x'){V.dk=0;V.dom={e:c,x:e.x,t:0,dur:M.dur-14};}else if(e.n==='xl'){if(V.dom)V.dom.dur=M.dur-14;else V.dom={e:c,x:0,t:0,dur:M.dur-14};}};
  const addGhost=(p,x,y,c,f)=>{const r=R[p],s=r.sp;if(!s.length||cur&&V.gone(cur.F[p]))return;V.ghosts.push({s:s.map(q=>q.slice()),t:0,c,dx:x?x-r.gx:0,dy:x?-(y-r.gy):0,x0:r.gx,f:f&&f!==r.gf?-1:1});if(V.ghosts.length>14)V.ghosts.shift();};
  // —— 骨骼与布料 ——
  const S0=[0,0,0];
  function pose(f,i,S){let n='idle';if(f.s==='mv'){for(const[t,k]of C0(f).ps)if(f.t>=t)n=k;}else if(f.s==='hurt')n=f.cmb%2?'hurt':'hurt2';else if(f.s==='air')n='air';else if(f.s==='down')n='down';else if(f.s==='clash')n='wind';else if(f.s==='sky')n='hop';else if(f.s==='held')n='hurt2';else if(f.s==='dash')n='dash';if(S.ph==='ko'&&S.win===i&&f.s==='idle')n='win';if(S.ph==='over'&&f.w>=2)n='win';const z=ART[CH[f.c].id].pz;return z&&z[n]||n;}
  function fighter(f,i,S,paused){
    const r=R[i],id=CH[f.c].id,b=ART[id].b,K=CH[f.c].sc||1;const pn=pose(f,i,S),W=ART[id].mount;let tg=PZ[pn].slice();
    if(f.s==='run'){r.run+=paused?0:.29;const a=r.run,s=Math.sin(a),c=Math.cos(a);tg=[.42,-.25,-s*1.05,1.15,s*1.05,1.15,s*1.0+.15,-.5-Math.max(0,-c)*1.0,-s*1.0+.15,-.5-Math.max(0,c)*1.0,-10+Math.abs(c)*7,0,-1.6];if(W){tg[0]=.3;tg[1]=-.16;tg[2]=-.42+s*.08;tg[3]=1.52;tg[4]=.82;tg[5]=.66;tg[12]=0;}}
    if(f.s==='idle'&&S.ph!=='ko'){const w=Math.sin(G.T*2.6+i);tg[10]+=w*1.6;tg[2]+=w*.05;tg[4]-=w*.05;tg[0]+=w*.012;}
    if(f.s==='air')tg[11]=-1.1-f.vy*.03;
    if(!r.p||r.c!==f.c){r.p=tg.slice();r.c=f.c;r.cl=null;}
    const k=f.hs>0||paused?0:f.s==='mv'?.42:f.s==='run'?.5:f.s==='down'||f.s==='air'?.3:.24;for(let j=0;j<13;j++)r.p[j]+=(tg[j]-r.p[j])*k;
    const p=r.p,F=f.f,shk=f.hs>0?rnd(-5,5):0,ox=f.x+shk,oy=-f.y+f.z*.9;r.sp=[];r.gx=f.x;r.gy=f.y;r.gf=F;
    const add=(k2,n)=>{const q=A[id+k2],s=Math.sin(n[2]),c=Math.cos(n[2]);const x=n[0]+c*q.cx-s*q.cy,y=n[1]+s*q.cx+c*q.cy;return[ox+F*x*K,oy+y*K,F*q.w*K,q.h*K,F*n[2],q.u];};
    const go=(n,x,y,a)=>{const s=Math.sin(n[2]),c=Math.cos(n[2]);return[n[0]+c*x-s*y,n[1]+s*x+c*y,n[2]+a];};
    const hip=[0,-(SK.hip+p[10]),p[11]],to=go(hip,0,0,p[0]),neck=go(to,0,SK.neck,0),hd=go(to,2,SK.neck-19,p[1]),arm=(sx,u,l)=>{const a=go(to,sx*b,SK.sho,-u),e=go(a,0,SK.arm,-l);return[a,e];},leg=(sx,u,l)=>{const a=go(hip,sx*b,-2,-u),e=go(a,0,SK.leg,-l);return[a,e];};
    const ab=arm(-9,p[4],p[5]),af=arm(8,p[2],p[3]),lb=leg(-6,p[8],p[9]),lf=leg(5,p[6],p[7]);
    // 布料
    const an={head:go(hd,0,22,0),neck,hip};const cls=CLOTH[id];if(!r.cl)r.cl=cls.map(s=>{const q=go(an[s.a],s.x,s.y,0);return Array.from({length:s.n+1},(_,j)=>({x:ox+F*q[0]*K-F*j*5,y:oy+q[1]*K+j*s.l*K*.8,px:ox+F*q[0]*K-F*j*5,py:oy+q[1]*K+j*s.l*K*.8}));});
    const wind=Math.sin(G.T*2.1+i*2)*.25+.12;
    cls.forEach((s,ci)=>{const q=go(an[s.a],s.x,s.y,0),n=r.cl[ci];const ax=ox+F*q[0]*K,ay=oy+q[1]*K;if(Math.hypot(n[0].x-ax,n[0].y-ay)>170)n.forEach((m,j)=>{m.x=m.px=ax-F*j*4;m.y=m.py=ay+j*s.l*.8;});n[0].x=ax;n[0].y=ay;
      if(!paused)for(let j=1;j<n.length;j++){const m=n[j],vx=(m.x-m.px)*.9,vy=(m.y-m.py)*.9;m.px=m.x;m.py=m.y;m.x+=vx-F*(s.a==='hip'?.1:.34)+wind*(.4+j*.08);m.y+=vy+(s.a==='hip'?.85:.5);}
      for(let it=0;it<3;it++)for(let j=1;j<n.length;j++){const a=n[j-1],m=n[j];let dx=m.x-a.x,dy=m.y-a.y;const d=Math.hypot(dx,dy)||1,e=(d-s.l*K)/d;if(j===1){m.x-=dx*e;m.y-=dy*e;}else{m.x-=dx*e*.6;m.y-=dy*e*.6;a.x+=dx*e*.4;a.y+=dy*e*.4;}if(m.y>f.z*.9+2)m.y=f.z*.9+2;}});
    const cloth=(hipOnly,back)=>cls.forEach((s,ci)=>{if(!!s.b!==back||(s.a==='hip')!==hipOnly)return;const n=r.cl[ci];for(let pass=0;pass<2;pass++)for(let j=1;j<n.length;j++){const u=(j-.5)/(n.length-1),w=lerp(s.w[0],s.w[1],u)*K,a=n[j-1],m=n[j],dx=m.x-a.x,dy=m.y-a.y;r.sp.push([14,(a.x+m.x)/2,(a.y+m.y)/2,Math.hypot(dx,dy)+w*(pass?.86:.86)+(pass?0:4.4),w+(pass?0:4.4),Math.atan2(dy,dx),pass?hx(s.c):BLK,pass?hx(s.s):BLK,pass?(F>0?.1:-.1):9]);}});
    cloth(false,true);cloth(true,true);r.sp.push(add('ua',ab[0]),add('fa',ab[1]));r.sp.push(add('th',lb[0]),add('sh',lb[1]),add('th',lf[0]),add('sh',lf[1]),add('torso',to));cloth(true,false);r.sp.push(add('head',hd));
    if(W){const H=ART[id].held[pn]?1:0;if(r.gk===undefined)r.gk=0;r.gk+=(H-r.gk)*k;const q=go(to,W[0],W[1],W[2]),h=go(af[1],0,30,0),a=p[12]+p[11],g=ART[id].grip*K,u=r.gk;r.sp.push(add('wp',[lerp(q[0],h[0]+Math.cos(a)*g,u),lerp(q[1],h[1]+Math.sin(a)*g,u),lerp(q[2],a+Math.PI,u)]));}else if(A[id+'wp']){const h=go(af[1],0,32,p[2]+p[3]+p[12]-p[0]+p[0]);r.sp.push(add('wp',[h[0],h[1],p[12]+p[11]]));}r.sp.push(add('ua',af[0]),add('fa',af[1]));
    r.fl=Math.max(0,r.fl-(paused?0:.17));
  }
  // —— 分清敌我：脚下光圈、身体描边、头顶箭头。V.me 是自己那一侧，-1（标题画面）不画 ——
  const MEC=[.12,.66,1.42],FOEC=[1.42,.17,.13],OUT8=[[1,0],[-1,0],[0,1],[0,-1],[.72,.72],[-.72,.72],[.72,-.72],[-.72,-.72]],OUT4=OUT8.slice(4),unseen=f=>{const h=f.s==='mv'&&CH[f.c].mv[f.m].hide;return f.hv||V.gone(f)||h&&f.t>=h[0]&&f.t<=h[1];};
  const footR=(f,i)=>{if(V.me<0||unseen(f))return;const c=i===V.me?MEC:FOEC,k=CH[f.c].sc||1;G.q(1,f.x,f.z*.9+4,230*k,58*k,0,0,0,c,.55,c,1,0);G.q(3,f.x,f.z*.9+4,196*k,50*k,0,.5,i,c,1,c,.5,.87,.19,.03);};
  const headA=(f,i,c,vw,vh)=>{if(V.me<0||unseen(f))return;const me=i===V.me,q=A[(me?'mkMe':'mkFoe')+(LANG==='ko'?'K':'')],s=(me?1.12:1)/c[2],o=cur.F[1-i],up=232*(CH[f.c].sc||1)+(f.fm>0||o.qhl>0?52:0),hx2=vw/2/c[2]-34*s;
    const x=cl(f.x,c[0]-hx2,c[0]+hx2),y=Math.max(-f.y+f.z*.9-up-26*s+Math.sin(G.T*4+i*2)*3,c[1]-vh/2/c[2]+118/c[2]);G.q(0,x,y,q.w*s,q.h*s,0,0,0,WHT,1,WHT,0,...q.u);};
  const drawF=(f,i)=>{if(f.hv||V.gone(f))return;const hd=f.s==='mv'&&CH[f.c].mv[f.m].hide;if(hd&&f.t>=hd[0]&&f.t<=hd[1])return;const r=R[i],blink=f.iv>0?(f.iv<60&&f.iv%12<6?.7:.36):f.inv>0&&f.s!=='mv'&&f.s!=='dash'&&(G.T*20|0)%2?.55:1,armv=f.s==='mv'&&CH[f.c].mv[f.m].arm,ar=armv&&f.t>=armv[0]&&f.t<=armv[1],E=EC[f.c],dk=V.dom?lerp(1,.93,cl(V.dom.t/20)):1,tn=f.kage?[1.02,.5,.52]:[dk,dk,dk];
    if(V.me>=0&&!f.kage){const c=i===V.me?MEC:FOEC,D=V.q<.7?OUT4:OUT8,w=3.8;for(const q of r.sp){if(q.length===6)for(const[dx,dy]of D)G.q(0,q[0]+dx*w,q[1]+dy*w,q[2],q[3],q[4],1,0,c,blink,c,0,...q[5]);else if(q[8]===9)G.q(14,q[1],q[2],q[3]+w*1.7,q[4]+w*1.7,q[5],0,0,c,blink,c,0,9);}}
    if(ar)for(const q of r.sp)if(q.length===6)G.q(0,q[0],q[1],q[2]*1.1,q[3]*1.1,q[4],1,0,WHT,.32,E.a,0,...q[5]);
    for(const q of r.sp){if(q.length===6)G.q(0,q[0],q[1],q[2],q[3],q[4],r.fl,0,tn,blink,r.fc||WHT,0,...q[5]);else G.q(q[0],q[1],q[2],q[3],q[4],q[5],0,0,r.fl>.3?WHT:q[6],blink,r.fl>.3?WHT:q[7],0,q[8]);}};
  const drawP=p=>{const u=p.t/p.l;let k=1;if(p.gr&&p.t<p.gr)k=1-Math.pow(1-(p.t+1)/(p.gr+1),2);k*=1+p.sg*u;let w=p.w*k,h=p.h*(p.ab?k:k);const y=p.ab?p.y+h/2:p.sy?p.y+p.sy*k:p.y;let t=0,a=p.a;if(SELF[p.ty])t=p.ho?Math.max(0,(u-p.ho)/(1-p.ho)):u;else a*=u>p.fo?1-(u-p.fo)/(1-p.fo):1;
    if(p.ty===10&&p.sy){w=p.w*k;}G.q(p.ty,p.x,-y+p.z*.9,w,h,p.al?-Math.atan2(p.vy,p.vx):p.r,t,p.s,p.c,a,p.d,p.ad,p.p[0],p.p[1],p.p[2],p.p[3]);};
  V.reset=()=>{V.cut=1;held.length=0;later=[];V.vt=[0,0,0,0];parts.length=tls.length=0;V.dom=null;V.ghosts.length=0;R=[mkP(-230),mkP(230),mkP(0),mkP(0)];};
  V.event=(e,S)=>{cur=S;const E=EC[S.F[e.p]?.c??0];
    if(e.n==='hit'){const v=S.F[1-e.p],r=R[1-e.p],x=e.x+rnd(-14,14),y=e.y+rnd(-16,16),z=e.z+3,b=e.big;r.fl=e.arm?.4:e.d<20?.45:.9;r.fc=e.arm?EC[v.c].a:WHT;
      if(!e.arm)for(const T of tls)if(T.p===1-e.p&&T.n!=='x'&&T.n!=='pas'){if(e.off&&T.n[0]!=='a'){if(!T.fz)T.fz={...v};}else if(!T.fz)T.dur=Math.min(T.dur,T.t+4);}
      const k=b?1.6:e.d<20?.62:1;P(2,x,y,z,{w:210*k,h:22*k,r:rnd(-.7,.7),c:E.w,d:E.a,l:9});P(2,x,y,z,{w:130*k,h:15*k,r:rnd(.9,2.1),c:E.w,d:E.a,l:9});if(e.d>=20)glow(x,y,z,130*k,E.a,8,.6);P(3,x,y,z,{w:90*k,sg:1.2,c:E.w,d:E.a,l:12,p:[.8,.16,.2]});sparks(x,y,z,b?14:7,E,b?17:11);if(b){shock(x,y,z,.55*k,.05);V.zb=Math.max(V.zb,b>1?.9:.3);}shake(b?9:e.d<20?2:4);V.ca=Math.max(V.ca,b?1.6:.6);}
    else if(e.n==='clash'){const G2=EC[S.F[1].c],x=e.x,y=e.y,z=e.z+4;for(const r of[.7,-.7,0])P(2,x,y,z,{w:r?300:420,h:r?20:12,r,c:WHT,d:r>0?E.a:G2.a,l:12});P(3,x,y,z,{w:170,sg:1.4,c:WHT,d:E.a,l:16,p:[.84,.13,.15]});sparks(x,y,z,16,E,17);sparks(x,y,z,16,G2,17);glow(x,y,z,240,E.a,10,.7);gring(x,e.z,220,G2,16);shock(x,y,z,.9,.05);shake(9);V.ca=Math.max(V.ca,1.4);dust(x-60,e.z,2,46);dust(x+60,e.z,2,46);}
    else if(e.n==='clashwin'){boom(e.x,e.y,e.z+3,190,E);P(2,e.x,e.y,e.z+4,{w:620,h:34,c:E.w,d:E.a,l:16});impact(2);shake(13);}
    else if(e.n==='dash'){gring(e.x,e.z,130,E,16);dust(e.x,e.z,3,46);for(let i=0;i<3;i++)P(2,e.x-e.f*20,50+i*48,e.z,{w:190*e.f,h:9,vx:e.f*9,c:WHT,d:E.a,l:12});for(const k of[1,4,7,10])later.push([k,()=>addGhost(e.p,0,0,E.a,0)]);}
    else if(e.n==='chase'){if(e.d>120){dust(e.x,e.z,3,50);for(let i=0;i<3;i++)P(2,e.x+e.f*40,60+i*44,e.z-2,{w:170*e.f,h:8,vx:e.f*16,c:WHT,d:E.a,l:10,L:0});for(const k of[1,3,5])later.push([k,()=>addGhost(e.p,0,0,E.a,0)]);}}
    else if(e.n==='burst'){glow(e.x,110,e.z,360,E.a,16,1);puff(9,e.x,100,e.z,10,120,{a:E.a,z:E.z},8,{ad:0});ring(e.x,110,e.z,280,E,22);sparks(e.x,110,e.z,22,E,19);shock(e.x,110,e.z,1);shake(7);held.push({x:e.x,z:e.z,f:e.f,t:0,E});}
    else if(e.n==='burst2'){for(let i=0;i<4;i++)later.push([1+i*3,()=>addGhost(e.p,0,0,E.a,0)]);sigil(e.x,4,e.z,240,E,30,{h:62,L:0});glow(e.x,110,e.z,260,E.a,12,.9);gring(e.x,e.z,260,E);sparks(e.x,110,e.z,12,E,12);}
    else if(e.n==='tp'){const X=e.x2;bolt(e.x,110,X,110,e.z,E,11,17);bolt(e.x,70,X,150,e.z,E,6,13);P(2,(e.x+X)/2,110,e.z,{w:Math.abs(X-e.x)+140,h:46,c:E.w,d:E.a,l:14});const n=5;for(let i=0;i<n;i++)addGhost(e.p,lerp(e.x,X,i/n),0.001,E.a,0);glow(X,110,e.z,260,E.a,12);shake(6);}
    else if(e.n==='block'){const E={a:[.62,.36,1.1],z:[.24,.1,.5],w:[1.05,1,1.2]};ring(e.x,e.y,e.z+4,300,E,20);boom(e.x,e.y,e.z+3,e.x?210:210,E);for(let i=0;i<16*V.q;i++){const a=rnd(0,TAU),v=rnd(8,20);P(10,e.x,e.y,e.z+5,{vx:Math.cos(a)*v,vy:Math.sin(a)*v+3,ay:-.5,dr:.97,w:rnd(26,70),h:rnd(10,20),r:rnd(0,6),vr:rnd(-.2,.2),l:42,c:[.86,.76,1.1],d:[.3,.18,.6],ad:0});}shake(12);flash([.8,.7,1],.25);}
    else if(e.n==='suck'){const E=EC[S.F[e.p].c];ring(e.x,e.y,e.z,320,E,20,{sg:-.6});glow(e.x,e.y,e.z,320,E.a,14,.9);for(let i=0;i<8;i++)P(2,e.x+rnd(-160,160),e.y+rnd(-90,90),e.z+3,{w:rnd(120,240),h:9,r:rnd(0,3),c:E.w,d:E.a,l:14});shake(12);}
    else if(e.n==='sum'){H2._sum(e,(x,c)=>addGhost(e.p,x,0.001,c,0));}
    else if(e.n==='beast')H2._beast(e);
    else if(e.n==='parry')H2._parry(e);
    else if(/^(mark|pick|ncat|nboom|nwave|yhit|yboom|yrefl|ypose)$/.test(e.n))H2._dev(e,(x,c)=>addGhost(e.p,x,0.001,c,0));
    else if(e.n==='fbreak')H2._fbreak(e);
    else if(e.n==='home'){const E2=EC[S.F[e.p].c],X=e.x2;for(let i=0;i<5;i++)addGhost(e.p,lerp(e.x,X,i/5),0.001,E2.a,0);P(2,(e.x+X)/2,100,e.z,{w:Math.abs(X-e.x)+140,h:46,c:E2.w,d:E2.a,l:15});glow(X,100,e.z2,300,E2.a,16,.9);ring(X,100,e.z2,240,E2,20);sparks(X,90,e.z2,14,E2,13);}
    else if(e.n==='bean'){for(let k=0;k<2;k++){const m=S.F[e.p],q=P(1,e.x,e.y,e.z+4,{w:k?34:78,c:k?WHT:E.a,l:26,fo:.8,p:[1]});q.to=e.p;q.x0=e.x;q.y0=e.y;}later.push([25,()=>{const m=cur.F[e.p];ring(m.x,m.y+110,m.z,m.en>=beanOf(m.c)?300:120,E,18);if(m.en>=beanOf(m.c)){glow(m.x,m.y+110,m.z,340,E.a,20,.8);sparks(m.x,m.y+100,m.z,16,E,14);gring(m.x,m.z,300,E);}}]);}
    else if(e.n==='land'){dust(e.x,e.z,5,76);gring(e.x,e.z,170,DUST,16,{ad:.3,a:.6});shake(6);}
    else if(e.n==='tf'){const D=EC[S.F[e.p].c];boom(e.x,150,e.z,380,D);for(let i=0;i<8;i++)pillar(e.x+(i-3.5)*90,e.z,120,rnd(260,460),i%2?EC[8]:D,34);crack(e.x,e.z,1000,D,80);shake(26);impact(3);}
    else if(e.n==='ko'){V.slow=48;shake(18);impact(5);}
    else if(e.n==='cine'){V.punch=1;}else if(e.n==='ctr'){for(const i of[0,1]){R[i].x=S.F[i].x;R[i].px=S.F[i].x;}}
    else add(e,S);};
  let later=[];const held=[];
  // 每 1/60 秒推进一次视图；frozen 表示绝技定格
  V.tick=(S,frozen)=>{cur=S;const sp=frozen?.12:1;G.T+=(1/60)*(frozen?.35:1);
    if(!frozen)for(const L of lays)L.length=0;
    S.F.forEach((f,i)=>{fighter(f,i,S,frozen);if(isK(f))fighter(kage(f),i+2,S,frozen);});if(!frozen)for(const f of S.F){if((f.sh>0||f.bn>0)&&!V.gone(f))H2._aura(f,S.fr);H2._zlive(f,S.fr,S.F[1-f.i]);if(f.s==='mv'&&f.m==='x'&&!f.ct&&f.t>16&&S.fr%10===0){const E=EC[f.c];gring(f.ox,25,UZ*2.1,E,20,{sg:-.25});}}
    if(!frozen){later=later.filter(q=>{if(--q[0]<=0){q[1]();return false;}return true;});for(let i=tls.length-1;i>=0;i--){const T=tls[i];let n=1+(T.skip>0?1:0);while(n--){T.t++;if(n&&T.skip)T.skip--;const q0=G.q;G.q=(...a)=>{lays[1].push(()=>G.q(...a));};try{T.fn(T,T.t);}finally{G.q=q0;}if(T.ev.length)T.ev=T.ev.filter(q=>{if(q[0]<=T.t){q[1]();return false;}return true;});}if(T.t>T.dur)tls.splice(i,1);}
      if(V.dom&&++V.dom.t>V.dom.dur+20)V.dom=null;}
    let wr=0;const N0=parts.length;for(let i=0;i<N0;i++){const p=parts[i];p.t+=sp;if(p.t>=p.l)continue;parts[wr++]=p;if(p.to!==undefined){const m=S.F[p.to],u=p.t/p.l,k=u*u;p.x=lerp(p.x0,m.x,k);p.y=lerp(p.y0,m.y+110,k)+Math.sin(u*3.1416)*120;continue;}p.x+=p.vx*sp;p.y+=p.vy*sp;p.vy+=p.ay*sp;if(p.dr!==1){const d=Math.pow(p.dr,sp);p.vx*=d;p.vy*=d;}p.r+=p.vr*sp;if(p.bo&&p.y<8&&p.vy<0){p.y=8;p.vy*=-.35;p.vx*=.6;p.vr*=.5;}}parts.length=wr;
    if(!frozen)for(let i=held.length-1;i>=0;i--){const h=held[i];h.t++;if(h.t===26){puff(5,h.x,110,h.z,5,70,h.E,4,{ad:.3});for(let k=0;k<16*V.q;k++){const a=rnd(0,TAU),v=rnd(3,13);P(0,h.x+rnd(-20,20),rnd(40,180),h.z+1,{vx:Math.cos(a)*v,vy:Math.sin(a)*v+3,ay:-.22,dr:.96,w:A.charm.w*1.3,h:A.charm.h*1.3,r:rnd(0,6),vr:rnd(-.25,.25),l:rnd(36,60)|0,c:[1,1,1],ad:0,p:A.charm.u,fo:.6});}held.splice(i,1);}}
    for(const s of V.sw)s.r+=s.v;V.sw=V.sw.filter(s=>s.r<1.6);for(const g of V.ghosts)g.t+=frozen?0:1;V.ghosts=V.ghosts.filter(g=>g.t<16);
    V.sh*=.87;if(!frozen){if(V.vk)V.vk=0;else{V.vt[2]*=.8;V.vt[3]*=.8;if(Math.abs(V.vt[2])<.02)V.vt[2]=0;}}V.ca*=.88;V.zb*=.85;V.fl[3]*=.84;if(V.bw>0&&!frozen)V.bw--;
    const[a,b]=S.F.map((f,i)=>{if(!V.gone(f)){R[i].seen=f.x;return f;}return{...f,x:R[i].seen??f.x,y:0,z:25};}),cineF=frozen&&S.cn>=0?S.F[S.cn]:null,d=Math.abs(a.x-b.x),dom=V.dom&&V.dom.t<V.dom.dur;let mx=(a.x+b.x)/2,z=cl(G.VW/(d+660),.74,1.2);if(dom){mx=lerp(mx,V.dom.x,1);z=Math.min(z,V.dom.e===9||V.dom.e>10?.86:V.dom.e===10?.84:.94);}if(cineF){mx=cineF.x;z=1.75;}
    const lim=EDGE+230-G.VW/2/z;mx=lim>0?cl(mx,-lim,lim):0;const top=Math.max(a.y,b.y),dz=Math.max(0,(a.z+b.z)/2-25)*.62,cy=(cineF?-120+cineF.z*.9:dz)+(cineF?0:1)*(-205/z-Math.max(0,top-170)*.45-(z-1)*20);
    if(V.me>=0){ // 对战时镜头锁在自己身上，人一直在画面正中间；远近固定，放大招、走到场地尽头也不变
      const X=S.F[V.me].x,q=cl(G.VW/VIEW,.6,1.05);if(V.cut||V.cam[2]!==q){V.cam=[X,0,q];V.cut=0;}V.cam[0]+=(X-V.cam[0])*.3;V.cam[1]=-215/q+10;
    }else{V.cam[0]+=(mx-V.cam[0])*.1;V.cam[1]+=(cy-V.cam[1])*.1;V.cam[2]+=(z-V.cam[2])*.075;} // 标题画面：跟着两个人的中间
  };
  const VIEW=1600; // 画面左右能看到多宽的场地
  const plane=(t,x,y,w,h)=>{G.q(0,x,y,w,h,0,0,0,[1,1,1],1,WHT,0,0,0,1,1);G.flush(t);};
  V.draw=S=>{cur=S;G.begin();const sx=rnd(-V.sh,V.sh),sy=rnd(-V.sh,V.sh)*.7,c=[V.cam[0]+sx,V.cam[1]+sy,V.cam[2]],vw=G.VW,vh=G.VH;const dm=V.dom,full=dm&&dm.t>26&&dm.t<dm.dur;
    if(!full){const z=c[2],pz=k=>1+(z-1)*k;G.cam=[0,0,1];
      G.flush(ST.sky.t,[0,0,1]);G.q(0,-c[0]*.05,-40+(-205-c[1])*.06,vw*1.16,vw*1.16*.5625,0,0,0,[1,1,1],1,WHT,0,0,0,1,1);G.flush(ST.sky.t,[0,0,1]);
      const gy=(0-c[1])*z;const hz=(-62-c[1])*z;
      G.q(0,-c[0]*.22,hz-250*pz(.3)+6,2200*pz(.3),575*pz(.3),0,0,0,[1,1,1],1,WHT,0,0,0,1,1);G.flush(ST.far.t,[0,0,1]);
      G.q(0,-c[0]*.55*z,hz-215*pz(.6)+16,2900*pz(.6),629*pz(.6)*.82,0,0,0,[1,1,1],1,WHT,0,0,0,1,1);G.flush(ST.near.t,[0,0,1]);
      {const fh=Math.max(464,c[1]+vh/2/z+62+30);G.q(0,0,-62+fh/2,3600,fh,0,0,0,[1,1,1],1,WHT,0,0,0,1,1);}G.flush(ST.floor.t,c);
      // 场地外面渐渐变暗，看得出走到头了
      if(Math.abs(c[0])+vw/2/c[2]>EDGE+60){G.cam=c;for(const k of[-1,1])for(const w of[820,640])G.q(1,k*(EDGE+60+w),c[1],w*2,vh*9/c[2],0,0,0,[.01,.025,.03],1,BLK,0,0);G.flush(A.tex,c);}}
    if(dm){const u=cl(dm.t/26),r=dm.t<26?u*u*3.4:9,al=dm.t>dm.dur?1-(dm.t-dm.dur)/20:1;const X=(dm.x-c[0])*c[2]/vh*2,Y=-(-110-c[1])*c[2]/vh*2;if(al>0)G.domain(dm.e,X,Y,r,al,c[0]/vh,dm.e===9||dm.e===13||dm.e===16?V.dk||0:1);}
    G.cam=c;const hid=dm&&dm.e===9&&dm.t>24&&!V.dk; // 巨眼睁开时全黑，只留眼睛
    if(!hid){for(const f of S.F){if(f.hv||V.gone(f))continue;const k=(CH[f.c].sc||1)*cl(1-f.y/420,.3,1);G.q(1,f.x,f.z*.9+3,150*k,30*k,0,0,0,[0,0,0],f.iv>0?.3:.75,BLK,0,0);}
    for(const p of parts)if(p.L===0)drawP(p);for(const g of lays[0])g();
    for(const g of V.ghosts){const a=(1-g.t/16)*.6;for(const q of g.s)if(q.length===6)G.q(0,g.f<0?2*g.x0-q[0]+g.dx:q[0]+g.dx,q[1]+g.dy,q[2]*g.f,q[3],q[4]*g.f,1,0,WHT,a,g.c,0,...q[5]);}
    for(const h of held){const q=A.paper,k=h.t<4?.7+h.t*.1:1.08,sh=h.t>4?Math.sin(h.t*1.7)*4:0;G.q(0,h.x+sh,-100*k+h.z*.9,q.w*k*h.f,q.h*k,sh*.012,h.t<4?.7:h.t>18?(h.t-18)/14:0,0,[1,1,1],1,h.t>18?h.E.a:WHT,0,...q.u);}
    const o=S.F[0].z<=S.F[1].z?[0,1]:[1,0];if(S.F[o[0]].s==='mv'&&S.F[o[1]].s!=='mv'&&Math.abs(S.F[0].z-S.F[1].z)<8)o.reverse();for(const i of o)if(isK(S.F[i])){const k=kage(S.F[i]);G.q(1,k.x,k.z*.9+3,150,30,0,0,0,[0,0,0],.6,BLK,0,0);drawF(k,i+2);}for(const i of o)footR(S.F[i],i);for(const i of o)drawF(S.F[i],i);
    for(const p of parts)if(p.L===1)drawP(p);for(const g of lays[1])g();
    }if(V.zb>.4&&!hid){G.flush(A.tex);G.cam=[0,0,1];G.q(22,0,0,vw,vh,0,0,1,WHT,Math.min(.5,V.zb*.3),WHT,1,.45);G.flush(A.tex,[0,0,1]);G.cam=c;}
    G.flush(A.tex);
    const sw=new Float32Array(16);V.sw.forEach((s,i)=>{sw[i*4]=(s.x-c[0])*c[2]/vh*2;sw[i*4+1]=-(s.y-c[1])*c[2]/vh*2;sw[i*4+2]=s.r;sw[i*4+3]=s.s*Math.max(0,1-s.r/1.6);});
    G.end({vt:[(V.vt[0]-c[0])*c[2]/vh*2,-(V.vt[1]-c[1])*c[2]/vh*2,V.vt[2],V.vt[3]],sw,ca:V.calm?0:V.ca,zb:V.calm?0:V.zb,bw:V.bw>0?1:0,inv:V.bwi,fl:V.fl});
    if((lays[2].length||V.me>=0&&!(S.fz>0))&&!V.bw){G.gl.enable(G.gl.BLEND);for(const g of lays[2])g();if(!(S.fz>0))for(const i of[1-V.me,V.me])if(S.F[i])headA(S.F[i],i,c,vw,vh);G.flush(A.tex,c);}};
  V.parts=parts;return V;
}
