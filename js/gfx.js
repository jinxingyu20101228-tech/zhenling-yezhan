// WebGL2 渲染：所有角色部件与特效都是同一批实例化四边形，后处理做辉光、空间扭曲、色散
const VS=`#version 300 es
layout(location=0) in vec2 c;layout(location=1) in vec4 a;layout(location=2) in vec4 b;layout(location=3) in vec4 d1;layout(location=4) in vec4 d2;layout(location=5) in vec4 e;
uniform vec4 cam;uniform vec2 vw;out vec2 q;flat out vec2 sz;flat out vec4 k,c1,c2,p;
void main(){q=c;sz=abs(a.zw);k=b;c1=d1;c2=d2;p=e;float s=sin(b.x),o=cos(b.x);vec2 v=c*a.zw*.5;v=vec2(v.x*o-v.y*s,v.x*s+v.y*o)+a.xy;
v=(v-cam.xy)*cam.z;gl_Position=vec4(v.x/vw.x*2.,-v.y/vw.y*2.,0.,1.);}`;
const FS=`#version 300 es
precision highp float;in vec2 q;flat in vec2 sz;flat in vec4 k,c1,c2,p;uniform sampler2D tx,nz;uniform float T;out vec4 o;
#define N(u) texture(nz,u)
float hs(float x){return fract(sin(x*127.1)*43758.5);}
mat2 R(float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c);}
float seg(vec2 a,vec2 b){vec2 d=q-a,e=b-a;return length(d-e*clamp(dot(d,e)/dot(e,e),0.,1.));}
void main(){int ty=int(k.y+.5);float t=k.z,s=k.w,a=0.,ad=c2.a;vec3 A=c1.rgb,Z=c2.rgb,col=A;float d=length(q);
if(ty==0){vec2 u=mix(p.xy,p.zw,q*.5+.5);vec4 m=texture(tx,u);if(m.a<.004)discard;col=m.rgb/max(m.a,.001)*A;col=mix(col,Z,t);a=m.a;ad=0.;}
else if(ty==1){float g=max(0.,1.-d);a=g*g;col=mix(A,vec3(1.),p.x*g*g*.6);a*=.8;}
else if(ty==2){float w=1.-abs(q.y);float l=smoothstep(-1.,.55,q.x)*smoothstep(1.,.8,q.x);a=smoothstep(0.,.6,w*l);col=mix(Z,A,smoothstep(.1,.5,w*l));col=mix(col,vec3(1.6),smoothstep(.45,.9,w*l));}
else if(ty==3){float n=N(q*.35+s).r-.5;float r=p.x>0.?p.x:.86;float w=p.y*(1.-t*.7);float e=abs(d-r+n*p.z);a=smoothstep(w,w*.55,e);float cr=smoothstep(w*.5,w*.1,e);col=mix(Z,A,smoothstep(w,w*.5,e));col=mix(col,vec3(1.8),cr*(1.-t));a*=1.-smoothstep(.35,1.,t+n*.6);}
else if(ty==4){float an=atan(q.y,q.x),sp=p.x,u=an/sp+.5;if(u<0.||u>1.)discard;float hd=clamp(t*3.2,0.,1.);float tl=clamp(t*1.7-.55,0.,1.);
 float pr=pow(clamp(u/max(hd,.01),0.,1.),.8);pr*=1.-smoothstep(hd-.06,hd,u);float th=p.y*pr;float n=N(vec2(an*.35+s,d*.5-t*.4)).r;float n2=N(vec2(an*.9+s,d*.22)).a;
 float r=.95-d;a=step(0.,r)*smoothstep(th+.01,th-.01,r+(n2-.5)*.12*smoothstep(0.,.3,r));a*=smoothstep(tl-.12,tl+.02,u+(n-.5)*.7);
 float b=r/max(th,.01);col=b<.16?vec3(1.9):b<.42?mix(A,vec3(1.4),.35):b<.72?A:Z;}
else if(ty==5){vec2 u=q*.28+vec2(s,s*1.7+t*.25);float n=N(u).r,m=N(u*2.1+.3).g;float b=1.-d-(n-.42)*1.15-(m-.5)*.4-t*t*1.05;a=smoothstep(0.,.035,b);
 col=b>.5?mix(A,vec3(1.3,1.18,.86),.8):b>.27?A:b>.1?mix(Z,A,.45):Z;}
else if(ty==6){float x=q.x*sz.x/sz.y*.12;float f=floor(T*24.+s*9.);float env=1.-pow(abs(q.x),6.);float y=(N(vec2(x*.55+f*.17,s+f*.31)).r-.48)*1.7*env+(N(vec2(x*2.3+f*.4,s)).a-.5)*.35*env;
 float e=abs(q.y-y)*sz.y*.5;float w=p.x*(1.-t);float y2=(N(vec2(x*.8-f*.13,s+.5+f*.2)).r-.48)*2.2*env;float e2=abs(q.y-y2)*sz.y*.5;
 float g=exp(-e/(w*5.+.01))*.75+exp(-e2/(w*2.+.01))*.4;float co=smoothstep(w,w*.4,e)+smoothstep(w*.45,w*.1,e2)*.7;a=clamp(co+g,0.,1.)*(1.-t);col=mix(A,vec3(1.4),clamp(co,0.,1.)*.9);}
else if(ty==7){vec2 u=q*.15+vec2(s,s+t*.12);float n=N(u).r,m=N(u*1.3-T*.04).b;float b=1.-d-(n-.45)*.62-t*t*.9;a=smoothstep(0.,.03,b);float ca=smoothstep(.22,.12,abs(m-.42));
 col=mix(Z,A,smoothstep(.12,.7,b+(n-.5)*.3));col+=A*ca*.14;if(b<.06)col=mix(A,vec3(1.2),.75);if(q.y<-.2&&abs(b-.42)<.035&&q.x<.3)col=vec3(1.4);}
else if(ty==8){float an=atan(q.y,q.x);float rv=p.z;float al=fract(an/6.2832+.5);if(al>rv)discard;float w=2.6/sz.x*2.;vec2 r=R(T*p.y+s)*q;float an2=atan(r.y,r.x);
 #define LN(x,y) smoothstep((y)*1.6,(y)*.6,abs(x))
 a=LN(d-.95,w*1.6)+LN(d-.88,w*.7)+LN(d-.6,w)+LN(d-.3,w*.8);float g=fract(an2/6.2832*36.);a+=step(.89,d)*step(d,.94)*step(.5,g)*.7;
 float g2=fract(an2/6.2832*12.);float gl=N(vec2(floor(an2/6.2832*12.)*.13,s)).b;a+=step(.66,d)*step(d,.82)*LN(sin(d*70.+gl*30.)*sin(g2*12.+gl*20.),.35)*step(.12,g2)*step(g2,.88);
 float n=p.x;float se=6.2832/n;for(int i=0;i<2;i++){float o2=an2+float(i)*se*.5;float m=mod(o2,se)-se*.5;a+=LN(d*cos(m)-.6*cos(se*.5),w)*step(d,.61);}
 a=clamp(a,0.,1.)+max(0.,.12-abs(d-.92))*1.4;col=mix(A,vec3(1.7),clamp(a-.75,0.,1.)*2.);a*=1.-t;}
else if(ty==9){float n=N(q*.22+s).r,m=N(q*.5+s*2.+t*.1).b;float b=1.-d-(n-.4)*1.1-t*t*.9;a=smoothstep(0.,.04,b);float l=n*.8+(-q.y-q.x*.3)*.45+m*.2;col=l>.5?A:l>.22?mix(Z,A,.5):Z;a*=1.-t*t;}
else if(ty==10){float w=mix(.95,.0,smoothstep(-.2,1.,q.x))*smoothstep(-1.,-.5,q.x);float e=w-abs(q.y);a=smoothstep(0.,.08,e);col=q.y<-.05+q.x*.2?mix(A,vec3(1.3),.3):q.y<.4?A:Z;if(e<.17)col=mix(col,vec3(.03),1.-ad);}
else if(ty==11){float u=(q.x+1.)*.5*sz.x/sz.y;float n=N(vec2(u*.35-T*2.2,q.y*.25+s)).r;float cap=smoothstep(0.,.35,u)*smoothstep(1.,.93,q.x+(n-.5)*.1);float w=p.x*(1.-t*t)*(1.+.12*sin(T*70.));float y=abs(q.y);
 float b=w-y+(n-.5)*.3*w;a=smoothstep(0.,.05,b)*cap;col=b>w*.56?mix(A,vec3(1.35),.85):b>w*.26?mix(A,vec3(1.2),.3):b>w*.08?A:Z;float g=exp(-y*3.4)*.4*cap*(1.-t);col=mix(A,col,a);a=max(a,g);}
else if(ty==12){float x=q.x,y=abs(q.y);float bl=.42*smoothstep(1.,.72,x)*step(-.42,x);float e=bl-y;float gd=min(.98-y,.055-abs(x+.45));float hd=min(.26-y,(x+.98)*step(x,-.45));float m=max(max(e,gd*3.),hd);a=smoothstep(0.,.1,m);
 col=x>-.42?(q.y<0.?mix(A,vec3(1.55),.75):mix(A,vec3(.95),.25)):Z;if(y<.05&&x>-.42)col=mix(Z,A,.3);if(m<.09)col=mix(Z*.35,col,.2);if(t>0.)a*=smoothstep(t-.1,t,N(q*.4+s).r+.12);}
else if(ty==13){float w=.8*(1.-q.x*q.x)*(1.-.35*q.x);float e=w-abs(q.y);a=smoothstep(0.,.12,e);col=q.y<0.?A:Z;if(abs(q.y)<.07)col=mix(A,vec3(1.4),.4);a*=1.-smoothstep(.75,1.,t);}
else if(ty==14){float r=sz.y/sz.x;vec2 u=vec2(q.x,q.y*r);u.x-=clamp(u.x,-1.+r,1.-r);float e=1.-length(u)/r;a=smoothstep(0.,.12,e);col=q.y>p.x?Z:A;}
else if(ty==15){vec2 u=q*sz/p.x;vec2 r=vec2(1.,1.732),h=r*.5;vec2 g=mod(u,r)-h,g2=mod(u-h,r)-h;vec2 c=dot(g,g)<dot(g2,g2)?g:g2;vec2 id=u-c;vec2 y=abs(c);float e=.5-max(y.x*.5+y.y*.866,y.x);float n=N(id*.031+s).a;
 float dd=length(id*p.x/sz);float w=smoothstep(.16,0.,abs(dd-t*1.5+.1));a=(smoothstep(.07,.03,e)*.75+.1*n+w*.7)*step(dd,t*1.6)*(1.-smoothstep(.6,1.,t))*(1.-smoothstep(.75,1.,d));col=mix(A,vec3(1.6),w);}
else if(ty==16){float y=(1.-q.y)*.5;float w=mix(p.x,1.,pow(y,1.4))*.86;float sw=sin(y*9.+T*7.+s)*.05;float x=(q.x+sw)/w;if(abs(x)>1.15)discard;float an=asin(clamp(x,-1.,1.));
 float n=N(vec2(an*.32+T*.95+y*.4+s,y*1.1-T*.22+an*.06)).r,m=N(vec2(an*.6+T*1.7,y*2.+s-an*.1)).a;float e=1.-abs(x)-(m-.5)*.3;float b=n*1.15+m*.25-.28+.28*(1.-abs(x))-t*t*1.1;b*=smoothstep(0.,.12,e)*smoothstep(0.,.08,y)*smoothstep(1.,.86,y+m*.1);
 a=smoothstep(.2,.26,b);col=b>.68?mix(A,vec3(1.28),.8):b>.5?mix(A,vec3(1.15),.25):b>.34?A:Z;}
else if(ty==17){float y=(1.-q.y)*.5;float n=N(vec2(q.x*.3+s,y*sz.y/sz.x*.18*1.6+T*1.5)).r,m=N(vec2(q.x*.7+s,y*.8+T*2.4)).g;float hg=p.x;float w=(.55+.35*smoothstep(.25,0.,y))*(1.-pow(y/max(hg,.01),2.2));
 float b=w-abs(q.x)-(n-.45)*.75*(.3+y)-(m-.5)*.25;b-=t*t*.9;a=smoothstep(0.,.03,b)*step(y,hg);col=b>.42?mix(A,vec3(1.32,1.24,.96),.85):b>.24?mix(A,vec3(1.5),.35):b>.1?A:Z;if(p.y>.5){col=b>.36?Z:b>.2?mix(Z,A,.4):b>.07?A:vec3(1.12,.5,.95);ad=0.;}}
else if(ty==18){float n=N(q*.13+s).r,m=N(q*.17+s*3.).b;float r=.82-(n-.5)*.7;float e=r-d;a=smoothstep(0.,.03,e);float l=dot(normalize(vec3(q+(vec2(n,m)-.5)*1.6,.7)),normalize(vec3(-.5,-.8,.5)));col=l>.45?A*1.25:l>.05?A:Z;if(e<.055)col=vec3(.04,.03,.03);
 float cr=smoothstep(.05,.0,abs(m-.33));if(p.x>0.&&e>.05)col=mix(col,c1.rgb*vec3(2.6,1.7,.8)+.3,cr*p.x);ad=0.;}
else if(ty==19){float an=atan(q.y,q.x);float n=N(vec2(an*.32+T*.05,d*.5-T*.35)).r,m=N(vec2(an*.95-T*.08,d*.9-T*.7)).g;float r=.42;float e=d-r;if(e<0.){a=1.;col=mix(vec3(.01),A*.9,smoothstep(-.05,0.,e));ad=0.;}
 else{float b=(1.-e/.5)*.72-(n*.72+m*.25)+.12;a=smoothstep(0.,.05,b);col=b>.33?vec3(2.1,1.9,1.5):b>.18?mix(A,vec3(1.5),.3):b>.07?A:Z;float g=exp(-e*6.)*.6;col=mix(A,col,a);a=max(a,g);}}
else if(ty==20){float n=N(q*.22+vec2(T*.12,s)).r,m=N(q*.4-vec2(T*.1,T*.16)+s).b;float r=.9+(n-.5)*.09;float e=r-d;if(e<0.){a=0.;}else{float f=pow(d/r,3.);a=.42+.5*f;col=mix(Z,A,f*.8+n*.3);col+=A*smoothstep(.12,.0,abs(m-.4))*.7;if(e<.045)col=vec3(1.5,1.7,1.8);vec2 g=q-vec2(-.36,-.42);if(length(g*vec2(1.,1.7))<.15)col=vec3(1.9);}a*=1.-smoothstep(.8,1.,t);}
else if(ty==21){float n=N(q*.16+s).b,m=N(q*.3+s).r;float ln=smoothstep(.085,.02,abs(n-.3+(m-.5)*.12))*smoothstep(1.,.2,d+(m-.5)*.8);ln*=step(d,t*8.);float f=1.-smoothstep(.45,1.,t);a=ln*f;col=mix(Z,A,ln);col=mix(col,vec3(1.8),ln*smoothstep(.4,0.,t));}
else if(ty==22){float an=atan(q.y*sz.y/sz.x,q.x);float f=floor(T*20.);float n=N(vec2(an*3.1,f*.37+s)).a;float r=p.x+N(vec2(an*2.,f*.11)).g*.35;a=smoothstep(.62,.7,n)*smoothstep(r,r+.35,d)*(1.-t);}
else if(ty==23){a=1.;}
else if(ty==24){float an=atan(q.y,q.x)+s;float g=1.-pow(1.-min(1.,t*2.2),3.);float n=p.x;a=0.;for(int i=0;i<3;i++){float fi=float(i);float r=g*(1.-fi*.27);float w=cos((an+fi*.4)*n*.5);float e=r*(.52+.46*sqrt(abs(w)))-d;if(e>0.){a=1.;float v=abs(w);col=mix(Z,A,smoothstep(0.,.8,d/r+.15));col=mix(col,vec3(1.5),smoothstep(.93,1.,v)*.5+fi*.17);if(e<.028)col=mix(Z*.5,vec3(1.5),.55);}}
 if(d<g*.13){col=vec3(1.7,1.4,.5);a=1.;}a*=1.-smoothstep(.72,1.,t+N(q*.3+s).r*.2);}
else if(ty==25){float u=(q.x+1.)*.5;float y=(1.-q.y)*.5;float n=N(vec2(u*.4+s,T*.25)).r;float hh=p.x*(.6+.4*sin(u*3.14159))+(n-.5)*.18;float e=hh-y;float m=N(vec2(u*.9+s+T*.1,y*.8-T*.3)).b;a=smoothstep(0.,.02,e)*smoothstep(0.,.1,u)*smoothstep(1.,.9,u);col=mix(Z,A,smoothstep(.7,0.,e));col+=A*smoothstep(.1,.0,abs(m-.4))*.5;if(e<.07)col=vec3(1.4,1.5,1.55);a*=1.-t;}
else if(ty==26){float an=atan(q.y,q.x);float n=N(q*.3+s).r;float v=fract((an+log(d+.06)*p.x+T*p.y)/6.2832*p.z+n*.28);a=smoothstep(1.,.93,d+(n-.5)*.22);col=v>.7?mix(A,vec3(1.3),.35):v>.38?A:Z;col=mix(Z*.35,col,smoothstep(.05,.3,d));a*=1.-smoothstep(.75,1.,t);}
else if(ty==29){float an=atan(q.y,q.x);vec2 e=vec2(q.x,q.y*3.6);float dd=length(e),ea=atan(e.y,e.x);float n=N(vec2(ea*.32-T*.22+s,dd*1.6)).r,m=N(vec2(ea*.95-T*.5+s,dd*3.)).a;float bd=smoothstep(.4,.5,dd)*smoothstep(1.,.62,dd+(n-.5)*.2);float dk=bd*smoothstep(.2,.62,n*.7+m*.45+.12);
 float hl=smoothstep(.295,.34,d)*exp(-max(0.,d-.34)*(q.y<0.?10.:17.));float ph=smoothstep(.022,.004,abs(d-.318));vec3 hot=mix(Z*1.6+A*.4,mix(A,vec3(1.5,1.32,1.),.55),smoothstep(.95,.45,dd));col=vec3(0.);a=smoothstep(.31,.295,d);
 float bk=(d>.3)?1.:0.;float k3=dk*(q.y>0.?1.:bk);col=mix(col,hot*(1.05+.4*q.x),clamp(k3,0.,1.));a=max(a,k3);float gl=hl*(.55+.5*N(vec2(an*.32+T*.15,d)).r);col+=mix(A,vec3(1.4,1.2,.95),.4)*gl*(1.-k3*.6);a=max(a,gl);col=mix(col,vec3(1.7,1.55,1.25),ph);a=max(a,ph);a*=1.;ad=0.;}
else if(ty==28){vec2 u=vec2(q.x*sz.x/sz.y,-q.y);float x=u.x/1.9;if(abs(x)>=1.)discard;float k2=1.-x*x;float up=.86*pow(k2,1.12)*t,lo=-.62*pow(k2,.92)*t;float e=min(up-u.y,u.y-lo);float aa=2.2/sz.y;a=smoothstep(-aa,aa,e);if(a<=0.)discard;
 vec2 u3=u-vec2(s,.05-p.z);float d2=length(u3),an3=atan(u3.y,u3.x);col=vec3(1.,.985,.975);col*=1.-.34*smoothstep(.34,.0,up-u.y)-.12*smoothstep(.2,.0,u.y-lo)-.2*smoothstep(.55,1.,abs(x));float ink=0.;
 for(int i=0;i<6;i++){float f=float(i),on=clamp(p.x-f,0.,1.);if(on<=0.)continue;float R=(.12+f*.118+f*f*.005)*p.y*(1.+p.w*.03*sin(f*1.1-T*5.))*mix(.55,1.,1.-pow(1.-on,3.));float sg=mod(f,2.)*2.-1.,w=(.021+f*.0052)*p.y*(.8+.36*sin(an3+f*2.1+T*.9*sg));ink=max(ink,smoothstep(w+aa,w-aa,abs(d2-R))*on);}
 col=mix(col,mix(vec3(.93,.02,.04),vec3(.5,.0,.02),smoothstep(.2,.85,d2)),ink);col=mix(col,vec3(.05,.0,.01),smoothstep(.012+aa,.012-aa,e)*.9);ad=0.;}
else if(ty==27){float x=q.x*.5+.5;float n=N(vec2(q.x*sz.x/sz.y*.035+s,q.y*.9+s*2.)).a,m=N(vec2(q.x*sz.x/sz.y*.06+s,q.y*.22+s)).r;float w=.86*smoothstep(0.,.09,x)*(1.-.35*x)*smoothstep(1.02,.8,x+(n-.5)*.3);float e=w-abs(q.y)-(m-.5)*.28;a=smoothstep(0.,.06,e);a*=1.-smoothstep(.45,.75,n*.9+x*.5-.32)*smoothstep(.25,1.,x);col=mix(Z,A,m*1.2);a*=1.-smoothstep(.55,1.,t+n*.25);}
// 赤旋珠：球面上几层血丝以不同速度绞着转，边缘发亮，心口一点白热
else if(ty==30){float dd=length(q);if(dd>1.){float gl=exp(-(dd-1.)*7.);col=A;a=gl*.0;}else{float zz=sqrt(1.-dd*dd);vec3 P3=vec3(q,zz);float S1=T*(2.2+p.x*3.);
 float ca=cos(.5),sa=sin(.5);P3.xy=mat2(ca,-sa,sa,ca)*P3.xy;float lon=atan(P3.x,P3.z),lat=asin(clamp(P3.y,-1.,1.));
 float n1=N(vec2(lon*.318+S1*.24+lat*.55,lat*.42+s)).r,n2=N(vec2(lon*.636-S1*.34-lat*.8,lat*.7+s*2.)).g,n3=N(vec2(lon*.318+S1*.62+lat*1.5,lat*.25+s)).a;
 float an=atan(q.y,q.x),sw=.5+.5*sin(an*3.+log(dd+.06)*5.2-T*(7.+p.x*7.));float v=n1*.62+n2*.42;
 col=mix(vec3(.10,.0,.015),vec3(.62,.012,.03),smoothstep(.35,.62,v));col=mix(col,vec3(1.25,.13,.09),smoothstep(.6,.74,v+sw*.12));col=mix(col,vec3(1.5,.86,.6),smoothstep(.62,.72,n3)*.75*smoothstep(.95,.5,dd));
 col+=vec3(1.,.1,.07)*sw*smoothstep(.9,.1,dd)*.42;col+=vec3(1.5,1.05,.85)*exp(-dd*dd*(17.-p.x*8.))*(.75+.25*sin(T*24.));float rm=smoothstep(.55,1.,dd);col=mix(col,vec3(.05,.0,.01),rm*.55);col+=vec3(1.5,.32,.2)*smoothstep(.9,.985,dd)*1.1;a=smoothstep(1.,.975,dd);}ad=0.;}
a*=c1.a;if(a<.003)discard;o=vec4(col*a,a*(1.-ad));}`;
// 六种绝技场景 + 圆形展开
const DS=`#version 300 es
precision highp float;in vec2 q;uniform sampler2D nz;uniform float T,E,asp;uniform vec4 m;uniform vec2 par;out vec4 o;
#define N(u) texture(nz,u)
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
void main(){vec2 u=vec2(q.x*asp,q.y);float n0=N(u*.25+T*.03).r;float r=length((u-m.xy)*vec2(1.,1.2))+(n0-.5)*.35;float e=m.z-r;if(e<0.)discard;vec3 c;vec2 s=u+vec2(par.x*.12,0.);float hz=-.14;float g=max(0.,hz-u.y);float px=(s.x+par.x*.35)/(g+.09);int k=int(E+.5);
if(k==0){float n=N(s*.22+vec2(T*.02,-T*.05)).r,f=N(s*.5+vec2(-T*.03,-T*.09)).g;float v=n*.8+f*.3-u.y*.42;c=v>.72?vec3(1.05,.42,.08):v>.58?vec3(.72,.12,.03):v>.42?vec3(.32,.03,.03):vec3(.09,.012,.02);
 if(g>0.){float l=N(vec2(px*.05,.5/(g+.09)*.12+T*.03)).b;float w=smoothstep(.13,.02,abs(l-.32));c=mix(vec3(.05,.015,.015),vec3(1.7,.55,.08),w*(.35+g));}c+=vec3(1.,.3,.04)*exp(-abs(u.y-hz)*7.)*.7;}
else if(k==1){vec2 b=s-vec2(.0,.42);float d=length(b);float n=N(s*.2+T*.008).r;c=mix(vec3(.01,.05,.13),vec3(.0,.2,.34),smoothstep(1.2,-.2,u.y));c=mix(c,vec3(.05,.34,.5),smoothstep(.52,.66,n)*.6);float cr=N(b*.5+.2).r;
 if(d<.46)c=mix(vec3(.72,.95,1.05),vec3(1.15,1.2,1.12),smoothstep(.4,.6,cr))*(.92+.2*smoothstep(.46,.1,d));c+=vec3(.2,.6,.8)*exp(-max(0.,d-.46)*5.)*.5;c+=step(.9965,hs(floor(s*70.)))*.8*step(.5,d);
 if(g>0.){float wv=N(vec2(px*.05,.35/(g+.05)*.2+T*.07)).r;float gl=smoothstep(.56,.64,wv)*exp(-abs(s.x)*(1.1/(g*2.2+.35)));c=mix(vec3(.0,.09,.2),vec3(.01,.28,.42),wv);c+=vec3(.75,1.,1.05)*gl*1.1;c=mix(c,vec3(.4,.8,.95),smoothstep(.02,.0,g)*.6);}}
else if(k==2){float n=N(s*vec2(.12,.3)+T*.012).r,f=N(s*vec2(.35,.8)-T*.01).g;float v=n*.75+f*.3;c=mix(vec3(.96,.78,.36),vec3(1.12,1.02,.78),smoothstep(-.3,.9,u.y));c=mix(c,vec3(.62,.32,.06),smoothstep(.55,.62,v)*.75);c=mix(c,vec3(.2,.08,.02),smoothstep(.68,.71,v)*.8);
 c=mix(c,vec3(1.35,1.2,.8),smoothstep(.34,.0,length(s-vec2(.1,.5)))*.8);
 for(int i=0;i<4;i++){float fi=float(i);float z=2.6-fi*.55;float h1=N(vec2(s.x*.085*z+fi*.31,fi*.23+.1)).r;float h2=N(vec2(s.x*.42*z+fi,fi*.5)).a;float tp=hz-.1+pow(h1,2.2)*(1.25-fi*.2)+h2*.05;float e2=tp-u.y;
  if(e2>0.){float mist=smoothstep(.0,.5-fi*.05,e2);float br=N(vec2(s.x*1.1*z,u.y*.35+fi)).r;vec3 rk=mix(vec3(.62,.4,.13),vec3(.13,.06,.03),fi/3.);rk=mix(rk,rk*1.7,step(.6,br)*.7);c=mix(rk,vec3(1.02,.84,.5),mist*.75);if(e2<.012)c=vec3(1.2,.86,.34);}}
 if(g>0.){float l=N(vec2(px*.04,.4/(g+.09)*.15)).r;c=mix(vec3(.42,.22,.05),vec3(.95,.7,.28),smoothstep(.42,.6,l));c*=.7+g*.7;}}
else if(k==3){float n=N(s*.18+T*.004).r;c=mix(vec3(.05,.2,.2),vec3(.62,.86,.66),smoothstep(-.3,1.,u.y+n*.35));c+=vec3(.95,.62,.72)*exp(-length((s-vec2(0.,.42))*vec2(.8,1.1))*1.9)*.75;
 for(int i=0;i<2;i++){float fi=float(i);float z=1.7-fi*.7;float tp=hz-.05+N(vec2(s.x*.1*z+fi*.4,.3)).r*(.5-fi*.12);if(u.y<tp)c=mix(vec3(.2,.46,.4),vec3(.06,.24,.2),fi)*(1.+.5*smoothstep(tp-.1,tp,u.y));}
 float tw=.075+.05*smoothstep(.1,-.2,u.y)+(N(vec2(u.y*.6,.2)).r-.5)*.05;float tx=s.x+sin(u.y*3.)*.03;if(abs(tx)<tw&&u.y<.62)c=mix(vec3(.13,.09,.07),vec3(.42,.28,.2),smoothstep(tw,-tw,tx)*N(vec2(tx*2.,u.y*.4)).g*1.4);
 float cn=0.;for(int i=0;i<4;i++){float fi=float(i);vec2 p=(s-vec2((fi-1.5)*.46,.66+.12*sin(fi*2.3)))*vec2(.9,1.3);cn=max(cn,.58-length(p)+(N(s*.9+fi*.3).r-.5)*.5);}if(cn>0.){float f=N(s*1.9+T*.01).g+N(s*3.6).a*.35;c=f>.86?vec3(1.12,.92,.97):f>.62?vec3(1.0,.66,.78):f>.42?vec3(.84,.42,.58):vec3(.52,.2,.36);c*=.82+smoothstep(.0,.5,cn)*.35;}
 if(g>0.){float l=N(vec2(px*.07,.45/(g+.09)*.2)).r;c=mix(vec3(.06,.26,.2),vec3(.34,.66,.4),smoothstep(.35,.65,l));float fl=N(vec2(px*.34,1.1/(g+.09))).a;c=mix(c,vec3(1.05,.66,.8),smoothstep(.62,.7,fl));c+=vec3(.9,.6,.7)*exp(-abs(s.x)*1.6)*.25;}}
else if(k==4){float n=N(s*.2+vec2(T*.05,0.)).r,f=N(s*.45-vec2(T*.04,0.)).g;float v=n*.8+f*.35+u.y*.12;float fl=step(.86,N(vec2(floor(T*9.)*.137,.2)).a);c=v>.72?vec3(.33,.22,.85):v>.56?vec3(.15,.08,.46):vec3(.035,.015,.13);c+=vec3(.5,.45,1.)*fl*smoothstep(.45,.8,n)*.9;
 float x=s.x*3.4;float id=floor(x);float h1=hs(vec2(id,2.));float tp=hz+.1+h1*.45;float fx=fract(x);if(u.y<tp&&fx>.08&&fx<.92){c=vec3(.02,.015,.07);float wy=fract(u.y*17.);c+=vec3(.45,.3,1.4)*step(.55,hs(vec2(floor(u.y*17.),floor(x*5.))))*step(.4,wy)*step(.3,fract(x*5.))*.7;}
 if(g>0.){float gy=.55/(g+.05)-T*1.3;float l=smoothstep(.1,.0,abs(fract(px*1.1)-.5)-.0)*.9+smoothstep(.1,.02,abs(fract(gy)-.5));c=mix(vec3(.03,.015,.12),vec3(.65,.45,1.7),clamp(l,0.,1.)*(.35+g));}c+=vec3(.5,.35,1.4)*exp(-abs(u.y-hz)*11.)*.75;}
else if(k==6){vec2 b=s-vec2(0.,.5);float d=length(b*vec2(.8,1.25));float an=atan(b.y,b.x);float sw=N(vec2(an*.318*2.+log(d+.05)*.55-T*.09,d*.5)).r;float s2=N(vec2(an*.318*3.+log(d+.05)*.8-T*.13,d*.9+.3)).g;c=mix(vec3(.12,.5,.56),vec3(.6,.93,.9),smoothstep(.1,1.4,d));c=mix(c,vec3(1.05,1.1,1.06),smoothstep(.46,.62,sw*.7+s2*.4)*smoothstep(.13,.4,d));c=mix(c,vec3(.14,.42,.48),smoothstep(.6,.72,s2)*.45*smoothstep(.2,.5,d));c+=vec3(1.,1.1,.95)*exp(-d*6.)*1.1;
 for(int i=0;i<3;i++){float fi=float(i);float z=1.9-fi*.5;float tp=hz+.02-fi*.07+(N(vec2(s.x*.22*z+fi*.3+T*.012*(fi+1.),fi*.3)).r-.45)*.42;if(u.y<tp){float e2=tp-u.y;c=mix(vec3(1.02,1.06,1.03),mix(vec3(.5,.82,.82),vec3(.2,.55,.6),fi*.5),smoothstep(0.,.2,e2+(N(s*.8+fi).g-.5)*.1));}}}
else if(k==7){float pn=N(s*.7).a*.05+N(s*.12).r*.06;c=vec3(.93,.9,.82)-pn;float sd=length(s-vec2(.72,.5));c=mix(c,vec3(.86,.2,.12),smoothstep(.17,.155,sd));for(int i=0;i<4;i++){float fi=float(i);float z=2.5-fi*.5;float h1=N(vec2(s.x*.09*z+fi*.27+.1,fi*.21)).r;float tp=hz-.08+pow(h1,1.9)*(1.05-fi*.16)+N(vec2(s.x*.5*z,fi)).a*.05;float e2=tp-u.y;if(e2>0.){float br=N(vec2(s.x*1.3*z,u.y*.3+fi)).r;float ms=smoothstep(0.,.5-fi*.04,e2+(br-.5)*.16);float ik=mix(.62,.1,fi/3.);c=mix(vec3(ik)+vec3(.02,.02,.05),c*.0+vec3(.93,.9,.82),ms*.86);if(e2<.014)c=vec3(ik*.4);}}
 float st=N(vec2(s.x*.5+u.y*.2,u.y*3.2+.4)).a;c=mix(c,vec3(.16),smoothstep(.72,.8,st)*smoothstep(.5,.9,u.y)*.5);if(g>0.){float l=N(vec2(px*.05,.4/(g+.09)*.15)).r;c=mix(vec3(.93,.9,.82),vec3(.42,.42,.46),smoothstep(.45,.66,l)*.8);c=mix(c,vec3(.1),smoothstep(.7,.74,N(vec2(px*.22,.8/(g+.09))).a)*.6);}}
else if(k==8||k==10){float n=N(s*.2+vec2(T*.015,-T*.03)).r,f=N(s*.45+vec2(-T*.02,-T*.06)).g;float v=n*.8+f*.35-u.y*.3;c=v>.66?vec3(.62,.06,.09):v>.5?vec3(.34,.02,.05):vec3(.07,.008,.02);vec2 b=s-vec2(0.,.52);float d=length(b);float cr=N(b*.7).r;if(d<.34)c=mix(vec3(.55,.95,.12),vec3(1.05,1.2,.6),smoothstep(.35,.7,cr))*(.85+.2*smoothstep(.34,0.,d));if(abs(b.x)<.045*(1.-abs(b.y)/.3)&&abs(b.y)<.3)c=vec3(.04,.02,.02);c+=vec3(.5,1.,.15)*exp(-max(0.,d-.34)*6.)*.55;
 for(int i=0;i<3;i++){float fi=float(i);float z=5.-fi*1.4;float x=s.x*z+fi*.37;float id=floor(x);float w=fract(x)-.5;float h1=hs(vec2(id,fi+4.));float tp=hz-.02+h1*(.5-fi*.08);float sh=(tp-u.y)*.42+.02;if(u.y<tp&&abs(w+(u.y-hz)*(h1-.5)*.8)<sh*1.1)c=mix(vec3(.2,.02,.05),vec3(.025,.0,.01),fi*.5)+vec3(.5,.9,.1)*smoothstep(.03,.0,abs(abs(w+(u.y-hz)*(h1-.5)*.8)-sh*1.1))*.12;}
 if(g>0.){float l=N(vec2(px*.05,.5/(g+.09)*.12+T*.03)).b;float w=smoothstep(.14,.02,abs(l-.32));c=mix(vec3(.12,.0,.02),vec3(1.05,.12,.1),w*(.4+g));c+=vec3(.5,1.,.15)*exp(-abs(s.x)*2.4)*.3;}c+=vec3(.55,1.,.15)*exp(-abs(u.y-hz)*12.)*.5;}
else if(k==9){vec2 b=s-vec2(0.,.3);float d=length(b*vec2(.85,1.1));float an=atan(b.y,b.x);float sp=N(vec2(an*.318*2.+log(d+.04)*1.1+T*.12,d*.4)).r,s2=N(vec2(an*.318*3.+log(d+.04)*1.5+T*.17,d*.7+.4)).g;float v=sp*.75+s2*.4;c=v>.77?vec3(1.05,.09,.08):v>.66?vec3(.5,.012,.025):v>.56?vec3(.15,.0,.012):vec3(.008,.0,.003);c*=.5+smoothstep(.0,.9,d)*.6;c=mix(c,vec3(0.),smoothstep(.3,.05,d));c+=step(.997,hs(floor(s*62.)))*vec3(.8,.5,.5);
 for(int i=0;i<7;i++){float fi=float(i);float a1=fi*.898+T*.11,R1=.62+.16*sin(fi*2.7);vec2 q1=b-vec2(cos(a1)*R1*1.35,sin(a1)*R1);float r1=a1*1.3+fi;q1=mat2(cos(r1),-sin(r1),sin(r1),cos(r1))*q1;vec2 bx=abs(q1)-vec2(.05+.03*sin(fi*4.),.1+.04*cos(fi*3.));if(max(bx.x,bx.y)<0.){vec2 w=fract(q1*34.);c=vec3(.03,.0,.005)+vec3(1.,.1,.08)*step(.5,hs(floor(q1*34.)+fi))*step(.35,w.x)*step(.4,w.y)*.8;}}
 if(g>0.){float gx=smoothstep(.09,.0,abs(fract(px*.9+sin(g*9.+T)*.12)-.5)),gy=smoothstep(.1,.02,abs(fract(.5/(g+.05)+T*.5)-.5));c=mix(vec3(.006,.0,.002),vec3(.8,.03,.05),clamp(gx+gy,0.,1.)*(.2+g));}c*=par.y;}
else if(k==11){vec2 b=s-vec2(0.,.22);float d=length(b);float an=atan(b.y,b.x)+.5/(d+.12);vec2 w=vec2(cos(an),sin(an))*(d-.09/(d+.1));float n=N(w*.24+T*.006).r,f=N(w*.6-T*.01).g;c=mix(vec3(.012,.006,.035),vec3(.26,.09,.34),smoothstep(.5,.78,n));c+=vec3(.95,.4,.12)*smoothstep(.62,.84,f)*smoothstep(1.7,.2,d)*.5;vec2 st=vec2(an*6.,log(d+.02)*9.+T*.5);c+=step(.982,hs(floor(st*vec2(3.,1.6))))*vec3(1.1,.95,.8)*smoothstep(.2,.7,d);
 if(g>0.){float dp=exp(-abs(px)*.32);float gx=smoothstep(.07,.0,abs(fract(px*.8*(1.-.35*dp))-.5)),gy=smoothstep(.09,.01,abs(fract(.6/(g+.06)-T*.7-dp*1.6)-.5));c=mix(vec3(.02,.008,.04),vec3(1.05,.45,.14),clamp(gx+gy,0.,1.)*(.25+g*.9)*(1.-dp*.35));}}
else if(k==12){float n=N(s*vec2(.16,.3)+vec2(T*.02,0.)).r,f=N(s*vec2(.4,.7)).g;float v=n*.8+f*.3-u.y*.3;c=v>.68?vec3(1.02,.45,.2):v>.52?vec3(.62,.14,.16):vec3(.16,.03,.12);
 for(int i=0;i<3;i++){float fi=float(i);vec2 p=mat2(.8,-.6,.6,.8)*s*(1.8+fi*.9);p.y+=T*(1.5+fi*.5);p.x+=fi*.37;vec2 id=floor(p*vec2(3.,.55));vec2 fr=fract(p*vec2(3.,.55))-.5;float on=step(.72,hs(id+fi*7.));float w=.055*(fr.y+.5);c+=on*smoothstep(w,.0,abs(fr.x))*vec3(1.4,.75,.3)*(fr.y+.5)*(1.-fi*.22);}
 float x=s.x*2.6;float id=floor(x);float tp=hz+.04+hs(vec2(id,3.))*.36;float fx=fract(x);if(u.y<tp&&fx>.05&&fx<.95){c=vec3(.05,.012,.03)+vec3(1.,.35,.1)*step(.72,hs(vec2(floor(u.y*22.),floor(x*7.))))*.5;c+=vec3(1.,.3,.08)*smoothstep(.1,.0,u.y-hz)*.7;}
 if(g>0.){float l=N(vec2(px*.06,.5/(g+.09)*.12)).b;float w=smoothstep(.12,.01,abs(l-.3));c=mix(vec3(.09,.025,.04),vec3(1.5,.55,.14),w*(.4+g));}}
else if(k==13){float n=N(s*.2+T*.004).r,f=N(s*.45-T*.006).g;float v=n*.75+f*.35;c=mix(vec3(.008,.006,.03),vec3(.16,.12,.46),smoothstep(.45,.8,v));c+=vec3(.4,.32,1.)*smoothstep(.7,.86,v)*.5;vec2 gd=floor(s*34.);float h1=hs(gd),off=hs(gd+3.);vec2 sp=fract(s*34.)-.5;float tw=.7+.3*sin(T*4.+h1*40.);c+=step(.93,h1)*smoothstep(.34*h1,.0,length(sp))*vec3(1.1,1.05,1.3)*tw*step(off,par.y);
 float web=smoothstep(.05,.0,abs(N(s*.13+.4).r-.5)-.004)*.25;c+=vec3(.35,.28,.9)*web;c*=.12+.88*par.y;if(g>0.){float l=N(vec2(px*.05,.5/(g+.09)*.14)).r;c=mix(vec3(.01,.008,.035),vec3(.22,.17,.6),smoothstep(.52,.72,l)*(.2+.8*par.y));c+=vec3(.5,.42,1.2)*smoothstep(.02,.0,abs(fract(.7/(g+.07)-T*.15)-.5))*.35*(.3+.7*par.y);}}
else if(k==14){vec2 b=s-vec2(0.,.12);float d=length(b);float an=atan(b.y,b.x)/6.2832;float ln=N(vec2(an*5.,.13)).a,l2=N(vec2(an*11.,.5)).a;float mv=N(vec2(an*5.+.2,log(d+.03)*.22-T*.7)).r,m2=N(vec2(an*11.+.6,log(d+.03)*.35-T*1.2)).r;c=mix(vec3(.02,.04,.2),vec3(.1,.16,.62),smoothstep(1.6,.1,d));c+=vec3(.35,.95,1.2)*smoothstep(.5,.72,ln)*smoothstep(.42,.66,mv)*smoothstep(.05,.8,d)*1.1;c+=vec3(1.2,1.2,1.3)*smoothstep(.6,.78,l2)*smoothstep(.52,.7,m2)*smoothstep(.1,.9,d);c+=vec3(.7,1.,1.2)*exp(-d*5.)*1.3;
 if(g>0.){float gx=smoothstep(.06,.0,abs(fract(px*1.1)-.5));float gy=smoothstep(.2,.0,abs(fract(.5/(g+.05)+T*4.)-.5));c=mix(c*.5+vec3(.02,.04,.16),vec3(.5,1.05,1.3),(gx*.8+gy*.5)*(.25+g));}}
else if(k==15){vec2 h=s*5.2;vec2 r2=vec2(1.,1.732),hf=r2*.5;vec2 a1=mod(h+vec2(T*.12,T*.05),r2)-hf,b1=mod(h+vec2(T*.12,T*.05)-hf,r2)-hf;vec2 cc=dot(a1,a1)<dot(b1,b1)?a1:b1;vec2 id=h+vec2(T*.12,T*.05)-cc;vec2 y=abs(cc);float e2=.5-max(y.x*.5+y.y*.866,y.x);float pl=.5+.5*sin(T*2.6+hs(floor(id*3.))*6.28);c=mix(vec3(.1,.004,.02),vec3(.36,.02,.07),pl*.7);c=mix(c,vec3(1.05,.2,.3),smoothstep(.05,.015,e2)*(.35+.5*pl));float cr=length(cc);c+=vec3(1.,.16,.26)*smoothstep(.17,.02,cr)*pl*.8;c*=.45+.75*smoothstep(1.5,-.1,length(s-vec2(0.,.25)));
 if(g>0.){float wv=N(vec2(px*.05,.35/(g+.05)*.2-T*.1)).r;c=mix(vec3(.16,.003,.02),vec3(.6,.02,.08),wv);c+=vec3(1.2,.4,.45)*smoothstep(.6,.68,wv)*.8;c=mix(c,vec3(1.1,.3,.35),smoothstep(.02,.0,g)*.7);}}
else if(k==16){vec2 b=s-vec2(0.,.26);float d=length(b),an=atan(b.y,b.x)/6.2832;float n=N(s*.18+T*.006).r;c=mix(vec3(.015,.08,.1),vec3(.05,.3,.32),smoothstep(.3,.8,n));c+=vec3(.9,.75,.35)*exp(-d*2.6)*.35;for(int i=0;i<4;i++){float fi=float(i),R=.34+fi*.27,sd=mod(fi,2.)*2.-1.,q1=fract(an*(24.+fi*12.)+T*sd*(.5+fi*.12)*par.y);c+=vec3(1.05,.82,.36)*smoothstep(.012,.002,abs(d-R))*.8;c+=mix(vec3(.3,1.05,.8),vec3(1.05,.85,.4),mod(fi,2.))*step(R-.075,d)*step(d,R-.018)*smoothstep(.16,.1,abs(q1-.5))*.75;}
 if(g>0.){float rp=smoothstep(.12,.0,abs(fract(length(vec2(px*.4,.5/(g+.09)))*1.1-T*.5*par.y)-.5));c=mix(vec3(.015,.09,.1),vec3(.35,.95,.75),rp*(.2+g));c+=vec3(.9,.7,.3)*exp(-abs(s.x)*2.6)*.22;}c=mix(vec3(dot(c,vec3(.3,.59,.11)))*1.15,c,par.y);}
else if(k==17){float n=N(s*vec2(.16,.2)+T*.003).r,f=N(s*.5-T*.004).g;c=mix(vec3(.10,.14,.46),vec3(.015,.02,.12),smoothstep(-.2,1.,u.y+n*.3));float bd=s.x*.5+u.y-.62;float mw=exp(-bd*bd*5.)*(.35+n*.95);c+=mix(vec3(.3,.34,1.),vec3(1.05,.86,.6),smoothstep(.4,.8,mw*(f+.35)))*mw*.62;
 vec2 gd=floor(s*32.);float h1=hs(gd);vec2 sp=fract(s*32.)-.5;c+=step(.9,h1)*smoothstep(.32*h1,.0,length(sp))*vec3(1.2,1.15,.95)*(.65+.35*sin(T*4.+h1*60.));vec2 g2=floor(s*4.6),q2=fract(s*4.6)-.5;float h2=hs(g2+7.);c+=step(.84,h2)*vec3(1.25,1.15,.7)*(exp(-abs(q2.x)*70.)*exp(-abs(q2.y)*10.)+exp(-abs(q2.y)*70.)*exp(-abs(q2.x)*10.))*(.6+.4*sin(T*2.+h2*30.));
 if(g>0.){vec2 w=vec2(px*.16,.3/(g+.09));float l=N(w*vec2(1.,.5)+T*.012).r,m2=N(w*vec2(3.,1.4)-T*.02).a;c=mix(vec3(.02,.03,.15),vec3(.2,.26,.8),smoothstep(.4,.8,l)*.7);c+=vec3(1.1,1.,.6)*smoothstep(.74,.86,m2)*.6;c+=vec3(1.,.92,.55)*exp(-abs(s.x)*2.4)*.24;}}
else if(k==18){float n=N(s*vec2(.14,.22)+T*.004).r;c=mix(vec3(.5,.7,.9),vec3(.05,.13,.34),smoothstep(-.16,.95,u.y+n*.25));for(int i=0;i<2;i++){float fi=float(i),w=N(vec2(s.x*.14+T*.012+fi*.4,.3+fi*.3)).r,ab=u.y-.34-w*.62-fi*.16;c+=mix(vec3(.2,1.,.8),vec3(.4,.5,1.2),fi)*exp(-max(ab,0.)*5.)*smoothstep(-.03,.03,ab)*N(vec2(s.x*1.1+fi,T*.04)).g*.75;}
 for(int i=0;i<2;i++){float fi=float(i),h=hz-.05+pow(N(vec2(s.x*(.16+fi*.12)+fi*.37,.2+fi*.3)).r,1.6)*(.78-fi*.34);if(u.y<h){float rk=N(vec2(s.x*1.4+u.y*.8,u.y*1.7+fi)).r;c=mix(vec3(.2,.38,.66),vec3(.9,.97,1.05),smoothstep(.48,.6,rk+(u.y-h)*-.25))*(1.-fi*.32);}}
 for(int i=0;i<3;i++){float z=7.+float(i)*6.;vec2 q3=s*z+vec2(T*(.5+float(i)*.2),T*1.1);vec2 id=floor(q3);float h=hs(id+float(i)*9.);vec2 p3=fract(q3)-.5-vec2(sin(h*40.),cos(h*31.))*.26;c+=step(.55,h)*smoothstep(.1,.02,length(p3))*.7;}
 if(g>0.){vec2 w=vec2(px*.2,.4/(g+.09));float l=N(w*vec2(.5,.35)).r,v=N(w*vec2(1.1,.8)).a,v2=N(w*vec2(.42,.3)+.4).g;c=mix(vec3(.18,.42,.72),vec3(.66,.86,1.02),smoothstep(.25,.75,l));c=mix(c,vec3(1.1,1.16,1.2),smoothstep(.035,.0,abs(v-.5))*.75);c=mix(c,vec3(.06,.2,.46),smoothstep(.02,.0,abs(v2-.5))*.6);c+=vec3(.6,.85,1.)*exp(-abs(s.x)*2.2)*.22;}}
else if(k==19){vec2 b=s-vec2(0.,.42);float d=length(b),an=atan(b.y,b.x);float n=N(s*vec2(.12,.26)+vec2(T*.012,0.)).r,f=N(s*vec2(.4,.8)-T*.006).g;c=mix(vec3(.34,.03,.06),vec3(.035,.006,.03),smoothstep(-.15,1.,u.y+n*.4));c=mix(c,vec3(.52,.07,.09),smoothstep(.56,.74,n*.75+f*.35)*smoothstep(1.,.1,u.y)*.7);
 float R0=.46;if(d<R0){float dd=d/R0,sp=N(vec2(an*.318*2.+log(dd+.05)*.9-T*.16,dd*.5)).r,s2=N(vec2(an*.318*3.+log(dd+.05)*1.4-T*.24,dd*.8+.3)).g,v=sp*.7+s2*.42;c=mix(vec3(.95,.2,.14),vec3(1.2,.62,.42),smoothstep(.42,.72,v));c=mix(c,vec3(.42,.015,.04),smoothstep(.55,.4,v)*.9);c*=1.-smoothstep(.6,1.,dd)*.25;}else c+=vec3(1.,.16,.1)*exp(-(d-R0)*4.2)*.62;
 for(int i=0;i<3;i++){float fi=float(i),y=.08+fi*.13+.02*sin(T*.3+fi),w=smoothstep(.05,.0,abs(u.y-y-(N(vec2(s.x*.25+T*.02+fi*.3,fi*.4)).r-.5)*.16)-.012);c=mix(c,vec3(.16,.012,.035),w*.72);}
 for(int i=0;i<2;i++){float z=5.+float(i)*4.;vec2 q3=s*z+vec2(-T*(1.1+float(i)*.5),T*.7);vec2 id=floor(q3);float h=hs(id+float(i)*5.);vec2 p3=fract(q3)-.5-vec2(sin(h*40.),cos(h*31.))*.24;float cr=cos(h*20.+T*2.),sr=sin(h*20.+T*2.);p3=mat2(cr,-sr,sr,cr)*p3;c=mix(c,vec3(1.1,.24,.16),step(.72,h)*smoothstep(.1,.07,length(p3*vec2(1.,2.6))));}
 if(g>0.){vec2 w=vec2(px*.2,.3/(g+.09));float l=N(w*vec2(1.,.45)+vec2(T*.015,0.)).r,m2=N(w*vec2(2.6,1.2)-T*.02).a;c=mix(vec3(.05,.006,.02),vec3(.42,.03,.06),smoothstep(.4,.78,l));c+=vec3(1.1,.34,.22)*exp(-abs(s.x+(l-.5)*.5)*3.4)*(.35+.65*smoothstep(.45,.7,m2));}}
else if(k==20){c=mix(vec3(.17,.025,.2),vec3(.012,.006,.04),smoothstep(-.14,.8,u.y));
 float bx=s.x*6.2,id=floor(bx),h1=hs(vec2(id,3.)),lv=.1+.46*pow(.5+.5*sin(T*(3.2+h1*3.4)+id*1.9),1.6)*(.55+.45*sin(id*.45+T*.7)),by=u.y-hz-.02;
 if(by>0.&&by<lv&&abs(fract(bx)-.5)<.38){float v=by/.5;c=mix(mix(vec3(.62,.05,.5),vec3(1.1,.2,.55),smoothstep(0.,.5,v)),vec3(.2,1.,.95),smoothstep(.45,.9,v))*step(.28,fract(by*26.))*.62;}
 for(int i=0;i<5;i++){float fi=float(i);vec2 p=s-vec2((fi-2.)*.62,1.18);float a=atan(p.x,-p.y)-sin(T*.55+fi*2.1)*.5,w=exp(-a*a*120.)*exp(-length(p)*.42);vec3 L=i==0||i==3?vec3(1.,.25,.6):i==1||i==4?vec3(.2,.95,.9):vec3(1.,.8,.35);c+=L*w*(.5+.18*sin(T*6.+fi*2.));c+=L*exp(-dot(p,p)*260.)*1.6;}
 for(int i=0;i<2;i++){float fi=float(i),y0=.66-fi*.2;float yy=u.y-y0-sin(s.x*1.5+T*.5+fi)*.05;for(int j=0;j<5;j++){c+=vec3(.9,.8,1.)*smoothstep(.0042,.0,abs(yy-float(j)*.022))*.32;}}
 for(int i=0;i<3;i++){float fi=float(i),sc=13.-fi*3.4,x=s.x*sc+fi*.37,q=floor(x),h2=hs(vec2(q,fi+7.)),yb=hz+.075-fi*.05+abs(sin(T*3.1+h2*6.))*.014;vec2 p=vec2(fract(x)-.5,(u.y-yb)*sc);float hd=length(p*vec2(1.,.9))-.33,bd=max(abs(p.x)-.44,p.y+.2);if(min(hd,bd)<0.&&g<.24){c=mix(vec3(.05,.012,.07),vec3(.012,.004,.02),fi*.5);if(hd>-.05&&p.y>.0)c+=vec3(.55,.12,.4)*.5;}
  float sw=sin(T*2.6+h2*5.)*.16;vec2 p2=vec2(p.x-sw*(p.y+.3)-.1,p.y-.62);if(h2>.42&&abs(p2.x)<.05&&abs(p2.y)<.26)c=h2>.72?vec3(.3,1.3,1.2):vec3(1.4,.35,.8);}
 if(g>.1){float l=N(vec2(px*.16,.3/(g+.09))).r,fl=step(.9,fract(px*.42))+step(.92,fract(.62/(g+.09)));float fb=mix(vec3(.045,.012,.06),vec3(.13,.03,.14),l).x;c=mix(vec3(.04,.012,.06),vec3(.16,.035,.17),l)+fb*0.;c+=vec3(.9,.16,.55)*clamp(fl,0.,1.)*.16*(1.-g);
  float rx=(s.x/(1.+g*1.3))*6.2,ri=floor(rx),rh=hs(vec2(ri,3.));c+=mix(vec3(.9,.14,.55),vec3(.15,.8,.75),rh)*smoothstep(.45,.1,abs(fract(rx)-.5))*exp(-g*3.4)*(.24+.22*sin(T*(3.2+rh*3.4)+ri*1.9));c+=vec3(1.,.5,.75)*exp(-abs(s.x)*1.5)*.14;}}
else if(k==21){float n=N(s*vec2(.12,.24)+T*.003).r;c=mix(vec3(.4,.24,.56),vec3(.03,.014,.1),smoothstep(-.12,1.,u.y+n*.3));
 vec2 b=s-vec2(0.,.44);float d=length(b),R0=.43;if(d<R0){float cr=N(b*1.1+.3).r*.7+N(b*2.6).g*.4;c=mix(vec3(1.18,1.1,1.02),vec3(.84,.72,1.02),smoothstep(.5,.78,cr)*.85);c*=1.-smoothstep(.75,1.,d/R0)*.2;}else c+=vec3(.78,.58,1.06)*exp(-(d-R0)*3.2)*.6;
 for(int i=0;i<3;i++){float fi=float(i),y=.16+fi*.17,w=smoothstep(.055,.0,abs(u.y-y-(N(vec2(s.x*.2+T*.014+fi*.3,fi*.4)).r-.5)*.2)-.01);c=mix(c,vec3(.2,.1,.36),w*.6);}
 for(int i=0;i<2;i++){float fi=float(i),h=hz+.16-fi*.07+(N(vec2(s.x*(.16+fi*.1)+fi*.4,fi*.3)).r-.45)*(.34-fi*.1);if(u.y<h){c=mix(vec3(.24,.13,.42),vec3(.11,.05,.24),fi);if(h-u.y<.01)c+=vec3(.5,.36,.8)*.7;}}
 for(int i=0;i<4;i++){float fi=float(i),sc=9.+(3.-fi)*3.6,bn=(u.y-hz)*(sin(T*1.1+s.x*1.7+fi)*.5+.25),x=(s.x-bn)*sc+fi*.37,q=floor(x),h=hs(vec2(q,fi+11.)),tp=hz-.05+h*(.15+fi*.05),v=(u.y-hz+.16)/(tp-hz+.16);if(u.y<tp&&v<1.){float wd=.2*(1.-v)+.05,px2=abs(fract(x)-.5-(h-.5)*.4);if(px2<wd)c=mix(vec3(.16,.08,.3),vec3(.05,.02,.13),fi*.33);if(v>.62&&px2<.16*sin((v-.62)*8.26))c=mix(vec3(1.05,.92,1.2),vec3(.5,.34,.8),(fi*.22)+smoothstep(.0,.16,px2)*.4);}}
 for(int i=0;i<7;i++){float fi=float(i);vec2 p=s-vec2((fi-3.)*.38+sin(T*.5+fi*2.)*.07,.02+.1*sin(fi*1.7)+.05*sin(T*.9+fi));float e2=dot(p*vec2(1.,.8),p);c+=(i==2||i==5?vec3(1.3,.5,.28):vec3(.8,.56,1.3))*(exp(-e2*700.)*1.5+exp(-e2*60.)*.28);}
 if(g>0.){float l=N(vec2(px*.1,.3/(g+.09)*.3)).r,m2=N(vec2(px*.5,.9/(g+.09))).g;c=mix(vec3(.09,.045,.2),vec3(.42,.28,.64),smoothstep(.35,.75,l));c=mix(c,vec3(.7,.58,.96),smoothstep(.6,.72,m2)*.35);c+=vec3(1.05,.9,1.1)*exp(-abs(s.x+(l-.5)*.3)*3.)*.36;}}
else{float n=N(s*vec2(.14,.3)+T*.01).r;c=mix(vec3(.95,.5,.2),vec3(.28,.13,.09),smoothstep(-.2,1.,u.y+n*.4));c=mix(c,vec3(1.25,.85,.45),smoothstep(.55,.62,n)*.4);for(int i=0;i<3;i++){float fi=float(i);float z=2.4-fi*.75;float ht=N(vec2(s.x*.11*z+fi*.3,fi*.4)).r+N(vec2(s.x*.4*z,fi)).a*.18;float tp=hz-.12+floor(ht*7.)*.07+ht*.3-fi*.07;if(u.y<tp){float st=N(vec2(s.x*.05,u.y*1.5+fi)).r;c=mix(vec3(.72,.36,.17),vec3(.2,.09,.06),fi*.5)*(st>.5?1.15:.85);if(tp-u.y<.014)c*=1.7;}}
 for(int i=0;i<5;i++){float fi=float(i);vec2 b=s-vec2(fi*.75-1.5,.36+sin(fi*2.3)*.2+sin(T*.7+fi)*.03);float w=length(b*vec2(1.,b.y<0.?1.:2.7))-.11-.05*sin(fi*5.)+(N(b*.7+fi).r-.5)*.12;if(w<0.)c=b.y>.0?vec3(.85,.52,.26):vec3(.24,.11,.07);}
 if(g>0.){float l=N(vec2(px*.05,.4/(g+.09)*.15)).b;c=mix(vec3(.3,.14,.08),vec3(.66,.38,.2),smoothstep(.2,.6,l));c=mix(c,vec3(.08,.03,.02),smoothstep(.05,.0,abs(l-.3)));}}
float ed=smoothstep(.09,.0,e);c=mix(c,vec3(2.),ed*step(m.z,3.));o=vec4(c,1.)*m.w;}`;
const QV=`#version 300 es
layout(location=0) in vec2 c;out vec2 q;void main(){q=c;gl_Position=vec4(c.x,c.y,0.,1.);}`;
const BF=`#version 300 es
precision highp float;in vec2 q;uniform sampler2D tx;uniform vec2 st;uniform float th;out vec4 o;
void main(){vec2 u=q*.5+.5;vec3 c=vec3(0.);if(th>0.){for(int i=0;i<4;i++){vec2 d=vec2(i&1,i>>1)*2.-1.;vec3 s=texture(tx,u+d*st).rgb;c+=max(vec3(0.),s-th)*.25;}c=min(c,vec3(3.));}
else{c=texture(tx,u).rgb*.227;c+=(texture(tx,u+st*1.38).rgb+texture(tx,u-st*1.38).rgb)*.316;c+=(texture(tx,u+st*3.23).rgb+texture(tx,u-st*3.23).rgb)*.0703;}o=vec4(c,1.);}`;
const CF=`#version 300 es
precision highp float;in vec2 q;uniform sampler2D tx,b1,b2;uniform vec4 sw[4];uniform vec4 fx,fl,vt;uniform float asp,T;out vec4 o;
void main(){vec2 u=q*.5+.5,p=vec2(q.x*asp,q.y);
if(abs(vt.z)>.01){vec2 d=p-vt.xy;float r=length(d);float an=vt.z*smoothstep(.0,.34,r)*exp(-r*.95);float sn=sin(an),cs=cos(an);d=mat2(cs,-sn,sn,cs)*d;d*=1.+vt.w*(smoothstep(0.,1.3,r)*1.5+sin(r*16.-T*9.)*.035*smoothstep(.12,.5,r));p=vt.xy+d;u=vec2(p.x/asp,p.y)*.5+.5;u=1.-abs(mod(u,2.)-1.);}
vec2 of=vec2(0.);for(int i=0;i<4;i++){vec2 d=p-sw[i].xy;float r=length(d)+.0001;float w=(r-sw[i].z)/.11;of-=d/r*sw[i].w*exp(-w*w)*.034*smoothstep(.04,.3,r);}u+=of;
float ca=fx.x*.006+length(of)*.25;vec2 cd=q*ca;vec3 c=vec3(texture(tx,u+cd).r,texture(tx,u).g,texture(tx,u-cd).b);if(fx.y>.01){for(int i=1;i<5;i++)c+=texture(tx,u-q*fx.y*.02*float(i)).rgb;c/=5.;}
c+=texture(b1,u).rgb*.42+texture(b2,u).rgb*.5;c=mix(c,fl.rgb,fl.a*(1.-step(.01,fx.z)));
if(fx.z>.01){float l=dot(texture(tx,u).rgb,vec3(.3,.59,.11));float hb=dot(texture(b2,u).rgb,vec3(.33))*.5;float v=smoothstep(.03,-.03,.34+hb-l);vec3 m=mix(vec3(.02),vec3(.96,.95,.9),fx.w>.5?1.-v:v);c=mix(c,m,fx.z);}
c*=1.-dot(q,q)*.17;c=c/(1.+max(vec3(0.),c-.82)*.55);o=vec4(c,1.);}`;

function makeGfx(cv){
  const gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'});
  if(!gl)return null;
  const hdr=!!(gl.getExtension('EXT_color_buffer_half_float')||gl.getExtension('EXT_color_buffer_float'));
  const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);
      if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(h));gl.attachShader(p,h);}
    gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))console.error(gl.getProgramInfoLog(p));
    const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i).name;u[a.replace('[0]','')]=gl.getUniformLocation(p,a);}return{p,u};};
  const P=prog(VS,FS),D=prog(QV,DS),Bl=prog(QV,BF),C=prog(QV,CF);
  const MAX=5000,F=20,data=new Float32Array(MAX*F);let n=0;
  const quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const va=gl.createVertexArray();gl.bindVertexArray(va);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  const ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,ib);gl.bufferData(gl.ARRAY_BUFFER,data.byteLength,gl.DYNAMIC_DRAW);
  for(let i=0;i<5;i++){gl.enableVertexAttribArray(i+1);gl.vertexAttribPointer(i+1,4,gl.FLOAT,false,80,i*16);gl.vertexAttribDivisor(i+1,1);}
  const vq=gl.createVertexArray();gl.bindVertexArray(vq);gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  const texP=(w,wr)=>{gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,wr);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,wr);};
  const tex=c=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);texP(gl.LINEAR_MIPMAP_LINEAR,gl.CLAMP_TO_EDGE);return t;};
  // 可平铺噪声：R/G 分形云，B 细胞，A 细颗粒
  const noise=(()=>{const S=256,d=new Uint8Array(S*S*4);let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
    const lat=(g)=>{const a=Array.from({length:g*g},rn);return(x,y)=>{x*=g;y*=g;const X=x|0,Y=y|0,f=x-X,h=y-Y,u=f*f*(3-2*f),v=h*h*(3-2*h),A=(i,j)=>a[((j+g)%g)*g+(i+g)%g];return(A(X,Y)*(1-u)+A(X+1,Y)*u)*(1-v)+(A(X,Y+1)*(1-u)+A(X+1,Y+1)*u)*v;};};
    const oc=g=>{const l=[lat(g),lat(g*2),lat(g*4),lat(g*8)];return(x,y)=>(l[0](x,y)*.5+l[1](x,y)*.27+l[2](x,y)*.15+l[3](x,y)*.08);};
    const a=oc(5),b=oc(9),c=oc(28),G=9,pt=Array.from({length:G*G},()=>[rn(),rn()]);
    const cell=(x,y)=>{x*=G;y*=G;const X=x|0,Y=y|0;let m=9;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const q=pt[((Y+j+G)%G)*G+(X+i+G)%G],e=X+i+q[0]-x,f=Y+j+q[1]-y;m=Math.min(m,e*e+f*f);}return Math.sqrt(m);};
    const st=v=>Math.max(0,Math.min(255,((v-.5)*1.75+.5)*255));
    for(let y=0;y<S;y++)for(let x=0;x<S;x++){const i=(y*S+x)*4,u=x/S,v=y/S;d[i]=st(a(u,v));d[i+1]=st(b(u,v));d[i+2]=Math.min(255,cell(u,v)*255);d[i+3]=st(c(u,v));}
    const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,S,S,0,gl.RGBA,gl.UNSIGNED_BYTE,d);gl.generateMipmap(gl.TEXTURE_2D);texP(gl.LINEAR_MIPMAP_LINEAR,gl.REPEAT);return t;})();
  let W=0,H=0,rt=[];
  const mkRT=(w,h)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
    if(hdr)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,w,h,0,gl.RGBA,gl.HALF_FLOAT,null);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
    texP(gl.LINEAR,gl.CLAMP_TO_EDGE);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f,w,h};};
  const bind=(u,t)=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);};
  const DB=prog(QV,`#version 300 es
precision highp float;in vec2 q;uniform sampler2D tx;out vec4 o;void main(){o=texture(tx,q*.5+.5);}`);
  const G={gl,hdr,tex,noise,VW:1280,VH:720,T:0,cam:[0,0,1],
    size(w,h){if(w===W&&h===H)return;W=w;H=h;cv.width=w;cv.height=h;for(const r of rt){gl.deleteTexture(r.t);gl.deleteFramebuffer(r.f);}
      const f=k=>[Math.max(2,w/k|0),Math.max(2,h/k|0)];rt=[mkRT(w,h),mkRT(...f(3)),mkRT(...f(3)),mkRT(...f(9)),mkRT(...f(9)),mkRT(...f(2))];},
    // 写入一个实例
    q(ty,x,y,w,h,r,t,s,c1,a,c2,add,p0,p1,p2,p3){if(n>=MAX)return;let i=n++*F;const d=data;d[i]=x;d[i+1]=y;d[i+2]=w;d[i+3]=h;d[i+4]=r;d[i+5]=ty;d[i+6]=t;d[i+7]=s;d[i+8]=c1[0];d[i+9]=c1[1];d[i+10]=c1[2];d[i+11]=a;d[i+12]=c2[0];d[i+13]=c2[1];d[i+14]=c2[2];d[i+15]=add;d[i+16]=p0||0;d[i+17]=p1||0;d[i+18]=p2||0;d[i+19]=p3||0;},
    begin(){n=0;gl.bindFramebuffer(gl.FRAMEBUFFER,rt[0].f);gl.viewport(0,0,W,H);gl.clearColor(.03,.05,.05,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);},
    flush(t,cam){if(!n)return;const c=cam||G.cam;gl.useProgram(P.p);bind(0,t);bind(1,noise);gl.uniform1i(P.u.tx,0);gl.uniform1i(P.u.nz,1);gl.uniform1f(P.u.T,G.T);gl.uniform4f(P.u.cam,c[0],c[1],c[2],0);gl.uniform2f(P.u.vw,G.VW,G.VH);
      gl.bindVertexArray(va);gl.bindBuffer(gl.ARRAY_BUFFER,ib);gl.bufferSubData(gl.ARRAY_BUFFER,0,data,0,n*F);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n);n=0;},
    domain(e,x,y,r,a,px,k=1){const R=rt[5];gl.bindFramebuffer(gl.FRAMEBUFFER,R.f);gl.viewport(0,0,R.w,R.h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.disable(gl.BLEND);gl.useProgram(D.p);bind(1,noise);gl.uniform1i(D.u.nz,1);gl.uniform1f(D.u.T,G.T);gl.uniform1f(D.u.E,e);gl.uniform1f(D.u.asp,G.VW/G.VH);gl.uniform4f(D.u.m,x,y,r,a);gl.uniform2f(D.u.par,px,k);gl.bindVertexArray(vq);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.bindFramebuffer(gl.FRAMEBUFFER,rt[0].f);gl.viewport(0,0,W,H);gl.enable(gl.BLEND);gl.useProgram(DB.p);bind(0,R.t);gl.uniform1i(DB.u.tx,0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);},
    end(o){gl.disable(gl.BLEND);gl.bindVertexArray(vq);gl.useProgram(Bl.p);gl.uniform1i(Bl.u.tx,0);
      const ps=(s,d,x,y,th)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,rt[d].f);gl.viewport(0,0,rt[d].w,rt[d].h);bind(0,rt[s].t);gl.uniform2f(Bl.u.st,x,y);gl.uniform1f(Bl.u.th,th);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);};
      ps(0,1,.8/W,.8/H,hdr?1.0:.86);ps(1,2,1/rt[1].w,0,0);ps(2,1,0,1/rt[1].h,0);ps(1,3,1/rt[1].w,1/rt[1].h,.02);ps(3,4,1.3/rt[3].w,0,0);ps(4,3,0,1.3/rt[3].h,0);
      gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.useProgram(C.p);bind(0,rt[0].t);bind(1,rt[1].t);bind(2,rt[3].t);gl.uniform1i(C.u.tx,0);gl.uniform1i(C.u.b1,1);gl.uniform1i(C.u.b2,2);
      gl.uniform4fv(C.u.sw,o.sw);gl.uniform4f(C.u.fx,o.ca,o.zb,o.bw,o.inv);gl.uniform4f(C.u.fl,...o.fl);gl.uniform4f(C.u.vt,...o.vt);gl.uniform1f(C.u.asp,G.VW/G.VH);gl.uniform1f(C.u.T,G.T);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}
  };
  return G;
}
