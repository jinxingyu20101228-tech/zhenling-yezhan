// One ordered socket per player. The short code is public. The seat token stays in memory.
const Rooms = (() => {
  const endpoint = 'wss://zhenling-rooms.onrender.com/play';
  const failures = {
    full:'房间已满', missing:'没有找到这个房间', busy:'服务器繁忙，请稍后重试',
    version:'两边的网页版本不同，请都刷新', expired:'房间已过期，请重新建房'
  };
  const roomCode = () => {
    const val = new URLSearchParams(location.search).get('room');
    return /^\d{6}$/.test(val) ? val : (/^#r-(\d{6})$/.exec(location.hash)||[])[1];
  };
  const clearCode = () => {
    const u = new URL(location.href);
    u.searchParams.delete('room');u.searchParams.delete('online');
    if (/^#r-\d+$/.test(u.hash)) u.hash='';
    try {history.replaceState(null,'',u.pathname+u.search+u.hash);} catch {}
  };
  function connect(requested, events) {
    let socket, retry, watchdog, token, dead=false, ready=false, paired=false;
    let since=Date.now(), last=0, seq=0, remote=0, retries=0;
    const latest={};
    const link={
      code:requested,host:!requested,online:false,away:false,
      pub(p){
        if (dead) return;
        if (p.t) delete latest.m;
        Object.assign(latest,p);
        if(ready && paired) publish();
      },
      leave(){stop();}
    };
    function send(msg){
      if(!socket || socket.readyState!==1)return;
      try {socket.send(JSON.stringify(msg));} catch {offline(socket);}
    }
    function publish(){
      if(!latest.t || !socket || socket.bufferedAmount>32000)return;
      send({op:'state', d:{...latest,seq:++seq}});
    }
    function stop(message){
      if(dead)return;
      dead=true;
      clearTimeout(retry); clearInterval(watchdog);
      const old=socket;
      socket=null;
      if(old){
        try{if(old.readyState===1)old.send('{"op":"leave"}');}catch{}
        try{old.close();}catch{}
      }
      if(message)events.end(message);
    }
    function offline(ws){
      if(dead||ws!==socket)return;
      socket=null;
      try {ws.close();}catch{}
      if(ready)since=Date.now();
      ready=link.online=false;
      events.status(token?'连接中断，正在重连……':'正在启动联机服务器，首次连接可能需要约一分钟。');
      retry=setTimeout(dial,Math.min(4000,500*Math.pow(2,Math.min(3,retries++))));
    }
    function dial(){
      if(dead)return;
      let ws;
      try {ws=new WebSocket(endpoint);} catch {stop('无法连接服务器，请用 Chrome 或 Safari 打开');return;}
      socket=ws;
      last=Date.now();
      ws.onopen=()=>{
        if(socket!==ws)return;
        last=Date.now();
        send({op:token?'resume':requested?'join':'create',protocol:1,code:link.code||'',token});
      };
      ws.onerror=ws.onclose=()=>offline(ws);
      ws.onmessage=e=>{
        if(dead||socket!==ws)return;
        last=Date.now();
        let msg;
        try {msg=JSON.parse(e.data);}catch{return;}
        if(msg.op==='error')return stop(failures[msg.reason]||'连接失败，请再试一次');
        if(msg.op==='end')return stop('对手离开了房间');
        if(msg.op==='seat'){
          const first=!token;
          token=msg.token;link.code=msg.code;
          ready=link.online=true;retries=0;
          if(first)events.seat(link);
          events.status('');
          return;
        }
        if(!ready)return;
        if(msg.op==='paired'){
          link.away=!!msg.away;
          if(!paired){paired=true;events.pair();}
          else publish();
          events.status(link.away?'对手掉线，正在等待重连……':'');
        }else if(msg.op==='away'){
          link.away=true;
          events.status('对手掉线，正在等待重连……');
        }else if(msg.op==='state'&&msg.d&&Number.isSafeInteger(msg.d.seq)&&msg.d.seq>remote){
          remote=msg.d.seq;
          events.state(msg.d);
        }
      };
    }
    watchdog=setInterval(()=>{
      const now=Date.now();
      if(!ready&&now-since>(token?33000:100000))return stop(token?'房间已过期，请重新建房':'连接超时，请检查网络后重试');
      if(!socket)return;
      if(now-last>(ready?15000:25000))offline(socket);
      else if(ready)send({op:'ping'});
    },3000);
    retry=setTimeout(dial,0);
    return link;
  }
  return {connect,roomCode,clearCode};
})();
