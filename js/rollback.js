// 回滚：本机输入延后 DLY 帧生效，对手输入先按“保持方向”预测，收到后若不同则回到那一帧重算
// 规则版本：双方网页版本不同会算出不同结果，进房时先核对
const VER=18;
const MAXR=22,DIR=15;
function makeRB(a,b,me,link,k,za,zb){const DLY=3;
  const S0=newMatch(a,b,za,zb),hist=[clone(S0)],mine={},theirs={},used={};let S=S0,fr=0,last=-1,ack=-1,adv=0,radv=0,rfr=0,rat=0,stall=0,hold=0;for(let i=0;i<DLY;i++)mine[i]=0;
  const rem=f=>f<=last?theirs[f]:((theirs[last]||0)&DIR),run=f=>{const m=mine[f]||0,t=rem(f);used[f]=t;me===0?step(S,m,t):step(S,t,m);};
  const R={get S(){return S;},get fr(){return fr;},get stall(){return stall;},ping:0,desync:0,
    recv(d){if(!d||d.k!==k||typeof d.i!=='string'||!Number.isInteger(d.f))return;let bad=-1;const n=d.i.length/3|0;if(n>240)return;for(let j=0;j<n;j++){const f=d.f+j;if(f!==last+1)continue;const v=parseInt(d.i.substr(j*3,3),36);if(!(v>=0&&v<32768))return;theirs[f]=v;last=f;if(f<fr&&used[f]!==v&&bad<0)bad=f;}
      if(Number.isInteger(d.a))ack=Math.max(ack,Math.min(d.a,fr+DLY));if(Number.isInteger(d.c)&&d.c>rfr){rfr=d.c;rat=performance.now();}radv=+d.v||0;
      if(bad>=0&&hist[bad%128]&&hist[bad%128].at===bad){S=clone(hist[bad%128]);delete S.at;for(let f=bad;f<fr;f++){const s=clone(S);s.at=f;hist[f%128]=s;run(f);}}
      // 每秒核对一次已确认状态；不一致时以房主为准
      if(d.h&&d.h[0]<=last&&hist[d.h[0]%128]?.at===d.h[0]&&sum(hist[d.h[0]%128])!==d.h[1]){R.desync++;if(me===1&&d.s&&d.s.fr!==undefined&&d.h[0]<fr){try{const q=d.s;if(q.F.length===2&&q.F.every(f=>CH[f.c]&&isFinite(f.x))){q.T=S.T;q.Z=S.Z;S=clone(q);for(let f=d.h[0];f<fr;f++){const s=clone(S);s.at=f;hist[f%128]=s;run(f);}}}catch{}}}},
    tick(inp){const est=rfr+(rat?Math.min(12,(performance.now()-rat)/16.7):0);adv=fr-est;
      if(fr-last>MAXR){stall++;return false;}stall=0;if(hold>0)hold--;else if((adv-radv)/2>1.2&&fr>20){hold=8;return false;}
      mine[fr+DLY]=inp;const s=clone(S);s.at=fr;hist[fr%128]=s;run(fr);fr++;delete mine[fr-260];delete theirs[fr-260];delete used[fr-260];return true;},
    pack(){const f0=Math.max(0,ack+1,fr+DLY-110);let i='';for(let f=f0;f<fr+DLY;f++)i+=(mine[f]||0).toString(36).padStart(3,'0');const o={k,f:f0,i,a:last,c:fr,v:Math.round(adv*10)/10};const q=Math.min(last,fr-1)-1,c=q-q%60;if(c>0&&hist[c%128]?.at===c){o.h=[c,sum(hist[c%128])];if(me===0&&R.desync){const s=clone(hist[c%128]);delete s.at;o.s=s;}}o.b=R.desync;return o;}};
  return R;
}
