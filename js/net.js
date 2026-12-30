// 联机：两种通道 + 同一套回滚同步
// 局域网：server.js 提供的 WebSocket。远程：发布页的实时房间（claude 的 room 能力）
const CODE=()=>String(1000+Math.random()*9000|0);
const Lan={ok:false,ws:null,rooms:[],me:0,
  probe(){return new Promise(res=>{if(!/^http:$/.test(location.protocol))return res(false);let w;try{w=new WebSocket('ws://'+location.host+'/ws');}catch{return res(false);}
    const t=setTimeout(()=>{w.close();res(false);},2500);w.onopen=()=>{clearTimeout(t);Lan.ws=w;Lan.ok=true;res(true);};w.onerror=()=>{clearTimeout(t);res(false);};
    w.onclose=()=>{Lan.ok=false;Lan.link?.onleave?.();};w.onmessage=e=>{let m;try{m=JSON.parse(e.data);}catch{return;}
      if(m.t==='rooms'){Lan.rooms=m.r;Lan.addr=m.a;Lan.onrooms?.();}else if(m.t==='st')Lan.link?.onstate?.(m.d);else if(m.t==='join')Lan.link?.onjoin?.();else if(m.t==='leave')Lan.link?.onleave?.();else if(m.t==='in'||m.t==='err')Lan.wait?.(m);};});},
  open(code,host){return new Promise((res,rej)=>{const t=setTimeout(()=>rej('连接超时'),5000);Lan.wait=m=>{clearTimeout(t);if(m.t==='err')return rej(m.m);const st={};const L=Lan.link={host,code,kind:'局域网',rate:1,pub(p){Object.assign(st,p);if(Lan.ws.readyState===1&&Lan.ws.bufferedAmount<20000)Lan.ws.send(JSON.stringify({t:'st',d:st}));},leave(){Lan.ws.send('{"t":"leave"}');Lan.link=null;}};res(L);};Lan.ws.send(JSON.stringify({t:host?'host':'join',c:code}));});}};
const Cloud={ok:false,room:null,rooms:[],
  async probe(){try{if(!window.claude?.use)return false;const r=await window.claude.use('room');if(!r)return false;Cloud.room=r;r.onConnection(c=>{Cloud.ok=c;Cloud.onrooms?.();},()=>{Cloud.ok=false;Cloud.onrooms?.();});
      r.onPeers(({peers})=>{Cloud.rooms=peers.filter(p=>!p.sameTab&&p.kind==='viewer'&&/^\d{4}$/.test(p.presence.open||'')).map(p=>p.presence.open);Cloud.onrooms?.();},()=>{});return true;}catch{return false;}},
  async open(code,host){const r=await Cloud.room.join('zl-'+code);const pl=()=>r.peers().filter(p=>!p.sameTab&&p.kind==='viewer'&&p.presence.zl);
    if(!host){for(let i=0;i<16&&!pl().length;i++)await new Promise(q=>setTimeout(q,250));const n=pl();if(!n.length){r.leave();throw'没有找到这个房间';}if(n.length>1){r.leave();throw'房间已满';}}
    let peer=host?null:pl()[0].peer,gone=0;const L={host,code,kind:'远程',rate:2,pub(p){r.presence(p).catch(()=>{});},leave(){clearTimeout(gone);Cloud.room.presence({open:null}).catch(()=>{});r.leave().catch(()=>{});}};
    r.presence({zl:1});if(host)Cloud.room.presence({open:code});
    r.onPeers(c=>{if(!peer){const p=pl()[0];if(p){peer=p.peer;Cloud.room.presence({open:null});L.onjoin?.();}}const p=c.peers.find(q=>q.peer===peer);if(p){clearTimeout(gone);gone=0;L.onstate?.(p.presence);}else if(peer&&!gone)gone=setTimeout(()=>L.onleave?.(),4500);},()=>L.onleave?.());return L;}};

// 回滚：本机输入延后 DLY 帧生效，对手输入先按“保持方向”预测，收到后若不同则回到那一帧重算
// 规则版本：双方网页版本不同会算出不同结果，进房时先核对
const VER=6;
const MAXR=22,DIR=15;
function makeRB(a,b,me,link,k,za,zb){const DLY=link?.kind==='局域网'?2:3;
  const S0=newMatch(a,b,za,zb),hist=[clone(S0)],mine={},theirs={},used={};let S=S0,fr=0,last=-1,ack=-1,adv=0,radv=0,rfr=0,rat=0,stall=0,hold=0;for(let i=0;i<DLY;i++)mine[i]=0;
  const rem=f=>f<=last?theirs[f]:((theirs[last]||0)&DIR),run=f=>{const m=mine[f]||0,t=rem(f);used[f]=t;me===0?step(S,m,t):step(S,t,m);};
  const R={get S(){return S;},get fr(){return fr;},get stall(){return stall;},ping:0,desync:0,
    recv(d){if(!d||d.k!==k||typeof d.i!=='string'||!Number.isInteger(d.f))return;let bad=-1;const n=d.i.length/3|0;if(n>240)return;for(let j=0;j<n;j++){const f=d.f+j;if(f!==last+1)continue;const v=parseInt(d.i.substr(j*3,3),36);if(!(v>=0&&v<2048))return;theirs[f]=v;last=f;if(f<fr&&used[f]!==v&&bad<0)bad=f;}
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
