// 免账号远程联机：两台设备用 WebRTC 直接连线，PeerJS 的公共服务器只负责牵线。
// 放在普通网站（https）上时启用；在 Claude 网页里用平台自带的房间，局域网版用 server.js。
const P2P = {
  ok: false, room: null, rooms: [],
  // 测试时可用 window.__P2P 指向本机的牵线服务器
  id: code => 'zhenling-yezhan-' + code,
  async probe() {
    const test = window.__P2P;
    if (window.claude || !(location.protocol === 'https:' || test) || !window.RTCPeerConnection) return false;
    P2P.room = true;
    P2P.onrooms?.();
    try {
      await new Promise((res, rej) => {
        const s = document.createElement('script');
        s.src = 'js/peerjs.min.js'; s.onload = res; s.onerror = rej;
        document.head.append(s);
      });
      P2P.ok = true;
    } catch { P2P.room = null; }
    P2P.onrooms?.();
    return P2P.ok;
  },
  open(code, host) {
    return new Promise((resolve, reject) => {
      const peer = host ? new Peer(P2P.id(code), window.__P2P) : new Peer(window.__P2P);
      let conn = null, done = false, dead = false, seen = 0, beat = 0;
      const st = {};
      const finish = () => { clearInterval(beat); clearTimeout(limit); try { peer.destroy(); } catch {} };
      const fail = why => { if (done) return; done = true; finish(); reject(why); };
      const limit = setTimeout(() => fail('连接超时'), 20000);
      const lost = () => { if (dead) return; dead = true; finish(); L.onleave?.(); };
      const send = () => { if (conn?.open && (conn.dataChannel?.bufferedAmount || 0) < 20000) conn.send({ s: st }); };
      const L = {
        host, code, kind: '远程', rate: 2,
        pub(p) { Object.assign(st, p); send(); },
        leave() { if (dead) return; dead = true; try { conn?.send({ bye: 1 }); } catch {} setTimeout(finish, 150); },
      };
      const use = c => {
        conn = c; seen = performance.now();
        c.on('data', d => {
          if (!d || typeof d !== 'object') return;
          seen = performance.now();
          if (d.full) return fail('房间已满');
          if (d.bye) return lost();
          if (d.hi && !host && !done) { done = true; clearTimeout(limit); resolve(L); }
          if (d.s && typeof d.s === 'object') L.onstate?.(d.s);
        });
        c.on('close', lost);
        // 心跳：选人时也定期补发状态；7 秒没有任何消息就算离开
        beat = setInterval(() => { send(); if (performance.now() - seen > 7000) lost(); }, 700);
      };
      peer.on('open', () => {
        if (host) { done = true; clearTimeout(limit); resolve(L); return; }
        const c = peer.connect(P2P.id(code), { reliable: false, serialization: 'json' });
        c.on('open', () => use(c));
      });
      if (host) peer.on('connection', c => {
        c.on('open', () => {
          if (conn) { c.send({ full: 1 }); setTimeout(() => c.close(), 300); return; }
          use(c);
          // 首条消息走不可靠通道，多发几次以防丢包
          for (const t of [0, 150, 400, 900]) setTimeout(() => { if (c.open) c.send({ hi: 1 }); }, t);
          L.onjoin?.();
        });
      });
      // 牵线服务器掉线不影响已连上的对局；还在等人时自动重连
      peer.on('disconnected', () => { if (!dead && !conn && !peer.destroyed) setTimeout(() => { try { peer.reconnect(); } catch {} }, 1000); });
      peer.on('error', e => {
        const why = { 'unavailable-id': '房间号被占用，请重试', 'peer-unavailable': '没有找到这个房间' }[e.type];
        if (!done) fail(why || '连接失败，请再试一次');
      });
    });
  },
};
