// 镇灵夜战 局域网服务器：无需安装依赖，node server.js 即可
const http=require('http'),fs=require('fs'),path=require('path'),os=require('os'),crypto=require('crypto');
const ROOT=__dirname,PORT=+process.env.PORT||8080,MT={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.woff2':'font/woff2','.png':'image/png'};
const ips=()=>Object.entries(os.networkInterfaces()).flatMap(([n,a])=>(a||[]).filter(i=>i.family==='IPv4'&&!i.internal).map(i=>({n,ip:i.address}))).sort((a,b)=>/^192\.168\.|^10\.|^172\./.test(b.ip)-/^192\.168\.|^10\.|^172\./.test(a.ip)||/virtual|vmware|vbox|wsl|docker|vEthernet/i.test(a.n)-/virtual|vmware|vbox|wsl|docker|vEthernet/i.test(b.n)).map(i=>i.ip);
const srv=http.createServer((q,r)=>{let u;try{u=decodeURIComponent(q.url.split('?')[0]);}catch{r.writeHead(400);return r.end();}if(u==='/')u='/index.html';
  if(!(u==='/index.html'||/^\/(js|css|fonts)\/[\w.-]+$/.test(u))){r.writeHead(404);return r.end();}
  fs.readFile(path.join(ROOT,u),(e,d)=>{if(e){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':MT[path.extname(u)]||'application/octet-stream','Cache-Control':'no-cache'});r.end(d);});});
const rooms=new Map(),all=new Set();let addr=[];
const list=()=>{const m=JSON.stringify({t:'rooms',r:[...rooms].filter(([,r])=>r.length===1).map(([c])=>c),a:addr});for(const c of all)c.tx(m);};
const leave=c=>{const r=rooms.get(c.room);if(!r)return;const i=r.indexOf(c);if(i>=0)r.splice(i,1);for(const o of r){o.tx('{"t":"leave"}');o.room=null;}rooms.delete(c.room);c.room=null;list();};
srv.on('upgrade',(q,s)=>{const k=q.headers['sec-websocket-key'];if(q.url!=='/ws'||!k)return s.destroy();
  // 只接受本服务器自己页面发起的连接
  const o=q.headers.origin;if(o){try{if(new URL(o).host!==q.headers.host)return s.destroy();}catch{return s.destroy();}}
  s.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: '+crypto.createHash('sha1').update(k+'258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64')+'\r\n\r\n');s.setNoDelay(true);
  const c={room:null,tx(m,op=1){if(s.destroyed||s.writableLength>1e6)return;const d=Buffer.from(m);let h;if(d.length<126)h=Buffer.from([128|op,d.length]);else if(d.length<65536){h=Buffer.alloc(4);h[0]=128|op;h[1]=126;h.writeUInt16BE(d.length,2);}else return;s.write(Buffer.concat([h,d]));}};all.add(c);list();
  let b=Buffer.alloc(0),seen=Date.now();const end=()=>{if(!all.delete(c))return;clearInterval(pg);leave(c);s.destroy();};const pg=setInterval(()=>{if(Date.now()-seen>15000)return end();c.tx('',9);},4000);
  s.on('data',d=>{seen=Date.now();b=Buffer.concat([b,d]);if(b.length>2e5)return end();
    while(b.length>=6){const op=b[0]&15;let n=b[1]&127,p=2;if(!(b[1]&128)||!(b[0]&128)||n===127)return end();if(n===126){if(b.length<8)return;n=b.readUInt16BE(2);p=4;}if(b.length<p+4+n)return;const mk=b.subarray(p,p+4),m=Buffer.from(b.subarray(p+4,p+4+n));for(let i=0;i<n;i++)m[i]^=mk[i&3];b=b.subarray(p+4+n);
      if(op===8)return end();if(op===9)c.tx(m,10);if(op===1)on(m.toString());}});s.on('close',end);s.on('error',end);
  const on=t=>{let m;try{m=JSON.parse(t);}catch{return;}const r=rooms.get(c.room);
    if(m.t==='st'){if(r)for(const o of r)if(o!==c)o.tx(t);}
    else if(m.t==='host'&&/^\d{4}$/.test(m.c)){leave(c);if(rooms.has(m.c))return c.tx('{"t":"err","m":"房间号被占用，请重试"}');rooms.set(m.c,[c]);c.room=m.c;c.tx('{"t":"in"}');list();}
    else if(m.t==='join'&&/^\d{4}$/.test(m.c)){leave(c);const x=rooms.get(m.c);if(!x)return c.tx('{"t":"err","m":"没有找到这个房间"}');if(x.length>1)return c.tx('{"t":"err","m":"房间已满"}');x.push(c);c.room=m.c;c.tx('{"t":"in"}');x[0].tx('{"t":"join"}');list();}
    else if(m.t==='leave')leave(c);};});
srv.on('error',e=>{console.log(e.code==='EADDRINUSE'?`端口 ${PORT} 已被占用。可能已经开着一个，或换端口：PORT=8081 node server.js`:e.message);process.exit(1);});
srv.listen(PORT,'0.0.0.0',()=>{addr=ips().map(i=>`http://${i}:${PORT}`);console.log('\n  镇灵夜战 / 퇴마의 밤\n\n  两台设备连同一个 Wi-Fi，用浏览器打开：\n  두 기기를 같은 Wi-Fi에 연결하고 브라우저에서 여세요:\n');for(const a of addr)console.log('    '+a);console.log(`\n  本机也可以打开 http://localhost:${PORT}\n  关闭这个窗口就会停止。이 창을 닫으면 종료됩니다.\n`);});
