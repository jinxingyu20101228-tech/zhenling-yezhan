{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],g=$('#g'),store={get(k,d){try{return localStorage.getItem('zl.'+k)??d;}catch{return d;}},set(k,v){try{localStorage.setItem('zl.'+k,v);}catch{}}};
let G,V,A,mode='load',S=null,rb=null,link=null,peer={},round=0,md=+store.get('md',3)===1?1:3,team=[(()=>{try{return JSON.parse(store.get('team','[0,3,9]')).filter(c=>SEL.includes(c)).slice(0,3);}catch{return[0,3,9];}})(),[]],look=0,who=0,lv=+store.get('lv',1),rdy=false,ai=null,demo=null,paused=false,keys=0,touch=0,scale=1,overAt=0,W=0,Hh=0,rot=false;
const seen=new Map(),PT=[],TH=[];
// 符咒：一对一选一张，车轮战选三张（按选的顺序用），两种模式分开记住
const okZ=(a,n)=>Array.isArray(a)&&a.length===n&&a.every(k=>SP[k])&&new Set(a).size===n,rdZ=(k,d)=>{try{const a=JSON.parse(store.get(k,''));return okZ(a,d.length)?a:d;}catch{return d;}};
const ZS={1:rdZ('zs1',[2]),3:rdZ('zs3',[2,4,8])},zg=k=>LANG==='ko'?T('符'+SP[k].g):SP[k].g,rndZ=()=>[...SP.keys()].sort(()=>Math.random()-.5).slice(0,md);
const zChip=k=>{const e=document.createElement('i');e.className='zc z'+k;e.textContent=zg(k);if(e.textContent.length>2)e.className+=' l3';return e;};
const drawZ=()=>{const a=ZS[md];$('#s-z span').replaceChildren(...a.map(zChip));$('#zs-t').textContent=T(md===3?'选三张，按 1、2、3 的顺序用，整场共用':'选一张，每局能用一次');$('#zs-ok').disabled=a.length!==md;
  $('#zs-l').replaceChildren(...SP.map((p,k)=>{const b=document.createElement('button'),t=document.createElement('div'),n=document.createElement('b'),d=document.createElement('p'),i=a.indexOf(k);n.textContent=T(p.n);d.textContent=T(p.d);t.append(n,d);b.append(zChip(k),t);b.classList.toggle('on',i>=0);b.dataset.n=i>=0&&md===3?i+1:'';b.onclick=()=>{Snd.init();Snd.ui();if(md===1)a[0]=k;else if(i>=0)a.splice(i,1);else if(a.length<3)a.push(k);else a[2]=k;if(a.length===md)store.set('zs'+md,JSON.stringify(a));drawZ();};return b;}));};
const zClose=()=>{const a=ZS[md];while(a.length<md)a.push([...SP.keys()].find(k=>!a.includes(k)));store.set('zs'+md,JSON.stringify(a));$('#zs').hidden=true;drawZ();if(link){pubSel();peerUI();}};
// —— 画面尺寸：保持横屏；手机竖拿时整体转 90 度 ——
const fit=()=>{let w=innerWidth,h=innerHeight;rot=h>w*1.05&&matchMedia('(pointer:coarse)').matches;if(rot)[w,h]=[h,w];const r=w/h;if(r>2.3)w=h*2.3;if(r<1.5)h=w/1.5;W=Math.round(w);Hh=Math.round(h);g.style.width=W+'px';g.style.height=Hh+'px';g.style.setProperty('--cw',W/100+'px');g.style.setProperty('--ch',Hh/100+'px');g.classList.toggle('rot',rot);if(G){G.VH=720;G.VW=720*W/Hh;const d=Math.min(devicePixelRatio||1,2),k=Math.min(d,(matchMedia('(pointer:coarse)').matches?760:1000)/Hh)*scale;G.size(Math.max(320,W*k|0),Math.max(200,Hh*k|0));}};
addEventListener('resize',fit);
const show=(...ids)=>{for(const s of['title','lobby','wait','select','hud','over','menu','help'])$('#'+s).hidden=!ids.includes(s);};
let tt;const toast=m=>{const t=$('#toast');t.textContent=T(m);t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,3200);};
const art=i=>{if(!PT[i]){const lo=matchMedia('(pointer:coarse)').matches;PT[i]=lo?portrait(i,720,820):portrait(i,900,1026);}return PT[i];};
const pic=(i,h=420)=>{if(h<=300&&TH[i]){const s=TH[i],c=document.createElement('canvas');c.height=h;c.width=s.width*h/s.height|0;const q=c.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(s,0,0,c.width,h);return c;}const s=art(i),c=document.createElement('canvas');c.height=h;c.width=s.width*h/s.height|0;const q=c.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(s,0,0,c.width,h);return c;};
const put=(el,c)=>el.replaceChildren(c);
// 豆：每个元素一种宝石。[外形, 右侧暗面, 切面线]，画布 36×36
const GEM=[
 ['M18 2C20 9 30 13.5 30 23.5A12 11 0 0 1 6 23.5C6 17.5 9.5 15 10.5 10.5C13 12.5 14 14 14.2 16C16.6 12 18.4 8 18 2Z','M18 2C20 9 30 13.5 30 23.5A12 11 0 0 1 18 34.5C24 28 23 20 19.5 15Z','M18 32.5C13.5 31 12.5 26.5 15 23.5C16 25 17 25.3 17.6 25C17.4 22.5 18.5 20.5 20 19C20.5 22.5 24 24.5 22.8 28.5C22 31 20 32.3 18 32.5Z'],
 ['M18 1.5C22 10 30.5 16 30.5 23.8A12.5 11.2 0 0 1 5.5 23.8C5.5 16 14 10 18 1.5Z','M18 1.5C22 10 30.5 16 30.5 23.8A12.5 11.2 0 0 1 18 35C25 29 25 17 18 1.5Z','M9.5 24.5C11.5 21.5 14.5 21.5 17 24C19.5 26.5 23 26.5 26.5 23.5C26.5 29 23 32 18 32C13 32 9.5 29 9.5 24.5Z'],
 ['M18 1.5L31 13L25.5 31L10.5 31L5 13Z','M18 1.5L31 13L25.5 31L18 31L22.5 14.5Z','M18 7L25.5 14.5L22 25.5L14 25.5L10.5 14.5Z'],
 ['M18 1.5C31 8 32.5 23 18 34.5C3.5 23 5 8 18 1.5Z','M18 1.5C31 8 32.5 23 18 34.5Z','M18 6L18 31M18 14L24 10.5M18 14L12 10.5M18 21L25.5 16.5M18 21L10.5 16.5M18 27L23.5 23M18 27L12.5 23'],
 ['M22.5 1.5L6 20L15.5 20.5L11.5 34.5L30.5 14.5L20.5 14Z','M22.5 1.5L20.5 14L30.5 14.5L11.5 34.5L18 18.5Z','M19.5 8L12 17.3L19 17.700L16.5 26L24.5 16.8L17.6 16.5Z'],
 ['M11 3.5L25 2.5L33.5 15.5L28 31L11.5 33L2.5 19.5Z','M25 2.5L33.5 15.5L28 31L18 32.2L21 17Z','M11 3.5L21 17L2.5 19.5M25 2.5L21 17L33.5 15.5M21 17L18 32.2'],
 ['M4 20C6 8 16 2 32 3C33 18 27 29 15 31C9 31.5 5 27 4 20Z','M32 3C33 18 27 29 15 31C11 31 8 29 6 26Z','M4.5 33C10 24 18 14 28 7M12 22L10 14M12 22L21 22M18 15L17 8M18 15L26 15'],
 ['M18 1.5C24 6 21 11 27 14C35 18 33 30 22 32C20 36 15 36 13 32C3 31 1 20 8 15C13 11 12 6 18 1.5Z','M18 1.5C24 6 21 11 27 14C35 18 33 30 22 32C21 34 19.5 35 18 35Z','M11 17L25 17L25 28L11 28Z'],
 ['M18 2C28 2 32 9 31.5 17C31 22 29 23 28.5 27L23 34L20.5 29L18 34.500L15.5 29L13 34L7.5 27C7 23 5 22 4.5 17C4 9 8 2 18 2Z','M18 2C28 2 32 9 31.5 17C31 22 29 23 28.5 27L23 34L20.5 29L18 34.500Z','M9 15C12 11.5 15 13.5 15 18C13 21.5 10 21 9 15ZM27 15C24 11.5 21 13.5 21 18C23 21.5 26 21 27 15ZM16.2 25L18 21.500L19.8 25Z'],
 ['M1.5 18C8 6 28 6 34.5 18C28 30 8 30 1.5 18Z','M18 27C27 27 31 23 34.5 18C31 13 27 9 18 9Z','M18 9.500L22 18L18 26.500L14 18Z'],
 ['M15.5 35L15.5 19C7 19 4 12 5 2L10.5 9C10.5 12 12 13.5 15 13.500L15 7L18 1L21 7L21 13.500C24 13.5 25.5 12 25.5 9L31 2C32 12 29 19 20.5 19L20.5 35Z','M18 1L21 7L21 13.500C24 13.5 25.5 12 25.5 9L31 2C32 12 29 19 20.5 19L20.5 35L18 35Z','M17 21L19 21L19 32L17 32Z'],
 ['M18 5A13 13 0 1 1 17.9 5Z','M18 5A13 13 0 0 1 18 31A17 17 0 0 0 18 5Z','M1 23C6 14 28 9 35 13C31 22 9 28 1 23ZM18 11A7 7 0 1 0 18.1 11Z'],
 ['M34 2C24 4 14 9 9 16A11 11 0 1 0 24 29C30 23 33 12 34 2Z','M34 2C33 12 30 23 24 29A11 11 0 0 1 12 34C22 26 28 14 34 2Z','M11 19A5 5 0 1 0 17 26A5 5 0 0 0 11 19Z'],
 ['M18 1L31 18L18 35L5 18Z','M18 1L31 18L18 35L21 18Z','M18 9L24 18L18 27L12 18Z'],
 ['M18 1L21.5 14.5L35 18L21.5 21.5L18 35L14.5 21.5L1 18L14.5 14.5Z','M18 1L21.5 14.5L35 18L21.5 21.5L18 35L18 18Z','M18 11L20 16L25 18L20 20L18 25L16 20L11 18L16 16Z'],
 ['M18 1.5C24 11 30.5 17 30.5 24A12.5 11.5 0 0 1 5.5 24C5.5 17 12 11 18 1.5Z','M18 1.5C24 11 30.5 17 30.5 24A12.5 11.5 0 0 1 18 35.5Z','M16 18L20 18L20 22L24 22L24 26L20 26L20 30L16 30L16 26L12 26L12 22L16 22Z'],
 ['M7 2L29 2L29 6C29 13 22 15 21 18C22 21 29 23 29 30L29 34L7 34L7 30C7 23 14 21 15 18C14 15 7 13 7 6Z','M18 2L29 2L29 6C29 13 22 15 21 18C22 21 29 23 29 30L29 34L18 34Z','M11 32C12 27 18 25 18 22C18 25 24 27 25 32ZM12 8L24 8C22 12 18 13 18 15C18 13 14 12 12 8Z'],
 ['M18 1L23 12.5L35.5 13.8L26 22L29 34.5L18 28L7 34.5L10 22L.5 13.8L13 12.5Z','M18 1L23 12.5L35.5 13.8L26 22L29 34.5L18 28L18 18Z','M18 9L20.5 15.5L27 16L22 20.5L23.5 27L18 23.5L12.5 27L14 20.5L9 16L15.5 15.5Z'],
 ['M18 1L23 9.500L32.7 9.500L28 18L32.7 26.500L23 26.500L18 35L13 26.500L3.3 26.500L8 18L3.3 9.500L13 9.500Z','M18 1L23 9.500L32.7 9.500L28 18L32.7 26.500L23 26.500L18 35Z','M17 8L19 8L19 16.300L26 12.300L27 14L20 18L27 22L26 23.700L19 19.700L19 28L17 28L17 19.700L10 23.700L9 22L16 18L9 14L10 12.300L17 16.300Z'],
 ['M17 10C19 4 26 1 34 2C28 5 26 9 26 14C24 12 22 12 20.5 14.500A6 6 0 0 1 24 20C30 23 32 29 30 35C27 30 23 28 18.5 28C20 26 20.5 24 19.5 22.500A6 6 0 0 1 13 20C8 23 3 22 1 16C6 18 10 17 13.5 14A6 6 0 0 1 17 10Z','M34 2C28 5 26 9 26 14C24 12 22 12 20.5 14.500A6 6 0 0 1 24 20C30 23 32 29 30 35C27 30 23 28 18.5 28L18 18Z','M18 14.500A3.5 3.5 0 1 0 18.1 14.500Z'],
 ['M4 6C12 2 24 2 32 6C36 9 34 15 31 20C27 27 22 34 18 35C14 34 9 27 5 20C2 15 0 9 4 6Z','M18 3C23 3 28 4 32 6C36 9 34 15 31 20C27 27 22 34 18 35Z','M17 8L19 8C20 12 25 12 25 17C24 15 21 14.5 19 14.500L19 22A4 3.2 0 1 1 17 19.400Z'],
 ['M6 2C10 6 13 9 15 11L21 11C23 9 26 6 30 2C32 10 32 17 29 22C27 27 23 32 18 35C13 32 9 27 7 22C4 17 4 10 6 2Z','M21 11C23 9 26 6 30 2C32 10 32 17 29 22C27 27 23 32 18 35L18 11Z','M9 17C12 15.5 15 17 16 20C13 21 10.500 20 9 17ZM27 17C24 15.5 21 17 20 20C23 21 25.500 20 27 17ZM16 27L20 27L18 30Z']];
const gem=(el,c,id)=>{const C=CH[c],[a,b,l]=GEM[c],ln=c===3||c===5||c===6;el.className='bn'+(beanOf(c)>4?' m':'');el.innerHTML=[...Array(beanOf(c)).keys()].map(k=>`<svg viewBox="-3 -3 42 42" aria-hidden="true"><defs><linearGradient id="${id}a${k}" x1=".2" y1="0" x2=".75" y2="1"><stop offset="0" stop-color="${C.c3}"/><stop offset=".42" stop-color="${C.c1}"/><stop offset="1" stop-color="${C.c2}"/></linearGradient><linearGradient id="${id}b${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffbe8"/><stop offset=".5" stop-color="#e3bd62"/><stop offset="1" stop-color="#8a5a1c"/></linearGradient><clipPath id="${id}c${k}"><path d="${a}"/></clipPath></defs>
<path class="o" d="${a}"/><path class="e" d="${a}"/><g class="g"><path d="${a}" fill="url(#${id}a${k})"/><path d="${b}" fill="${C.c2}" opacity=".55"/>${ln?`<path d="${l}" fill="none" stroke="${C.c3}" stroke-width="1.5" stroke-linecap="round" opacity=".85"/>`:`<path d="${l}" fill="${C.c3}" opacity=".5"/>`}<g clip-path="url(#${id}c${k})"><path class="h" d="M-14 -4L-5 -4L-17 42L-26 42Z" fill="#fff" opacity=".8"/><ellipse cx="12.5" cy="12" rx="3.4" ry="5.6" transform="rotate(28 12.5 12)" fill="#fff" opacity=".85"/></g></g><path class="r" d="${a}" stroke="url(#${id}b${k})"/></svg>`).join('');};
// —— 流程 ——
const title=()=>{$('#fin').hidden=true;if(mode==='lobby'){pendingRoom?.leave();pendingRoom=null;Rooms.clearCode();}mode='title';if(link){link.leave();link=null;}rb=null;ai=null;paused=false;Snd.music(false);show('title');put($('#hero'),pic(team[0][0]??0,1000));{const a=Math.random()*NSEL|0;demo=newMatch(SEL[a],SEL[(a+1+Math.random()*(NSEL-1)|0)%NSEL]);}demo.ph='fight';demo.F.forEach(f=>f.en=2);demo.ai=[makeAI(2),makeAI(2)];V.reset();V.me=-1;};
// 房间只在用户建房、输入房号或打开有效邀请时连接。
let pendingRoom=null;
const publicURL='https://zlyz.onrender.com/';
const statusRoom=message=>{$('#room-status').textContent=T(message);};
const busyRoom=value=>{
  $('#room-create').disabled=$('#room-join button').disabled=$('#room-code').disabled=value;
};
const lobby=()=>{
  mode='lobby';show('lobby');busyRoom(false);statusRoom('');
};
const enterRoom=code=>{
  if(mode!=='lobby'||pendingRoom||link)return;
  if(code!==null&&!/^\d{6}$/.test(code))return statusRoom('请输入六位房间号');
  if(location.origin!==new URL(publicURL).origin && location.origin!=='https://jinxingyu20101228-tech.github.io'){
    location.assign(publicURL+(code?'?room='+code:'?online=1'));
    return;
  }
  busyRoom(true);statusRoom('正在启动联机服务器，首次连接可能需要约一分钟。');
  const room=Rooms.connect(code,{
    seat(L){
      pendingRoom=null;link=L;peer={};round=0;rb=null;
      Rooms.clearCode();
      if(!L.host)return;
      mode='wait';show('wait');
      $('#w-code').textContent=L.code;
      const url=publicURL+'?room='+L.code;
      const qr=qrCanvas(url);
      $('#w-qr').replaceChildren(...(qr?[qr]:[]));
      $('#w-copy').onclick=async()=>{
        try{await navigator.clipboard.writeText(url);toast('邀请链接已复制');}
        catch{window.prompt(T('复制邀请链接'),url);}
      };
    },
    pair(){Snd.ok();select();},
    status(message){
      if(mode==='lobby')statusRoom(message);
      else if(mode==='wait')$('#w-tip').textContent=T(message||'请保持此页面打开，等待朋友加入。');
      else if(message)toast(message);
    },
    state(d){
      if(link!==room||!Array.isArray(d.t)||d.t.length>3||!Array.isArray(d.z)||d.z.length>3)return;
      peer=d;
      if(d.m&&rb&&d.sk===round)rb.recv(d.m);
      if(mode==='select')peerUI();
    },
    end(message){
      if(pendingRoom===room)pendingRoom=null;
      if(link===room){link=null;rb=null;ai=null;paused=false;Snd.music(false);}
      lobby();statusRoom(message);
    }
  });
  pendingRoom=room;
};
const invited=()=>{
  if(pendingRoom||link)return;
  const code=Rooms.roomCode();
  if(code){lobby();$('#room-code').value=code;enterRoom(code);}
  else if(/^#r-\d+$/.test(location.hash)){lobby();statusRoom('旧房间已停用，请让朋友重新建房。');}
  else if(new URLSearchParams(location.search).get('online')==='1')lobby();
};
// 选人分页：每页 6 人，左右按钮、滑动或方向键翻页
const PER=6;let page=0;const turn=d=>{const n=Math.ceil(NSEL/PER),p=Math.max(0,Math.min(n-1,page+d));if(p===page)return;page=p;draw();const l=$('#s-list');l.classList.remove('l','r');void l.offsetWidth;l.classList.add(d>0?'r':'l');};
const names=a=>a.map(c=>T(CH[c].n)).join('、'),okT=a=>Array.isArray(a)&&a.length===md&&a.every(c=>SEL.includes(c))&&new Set(a).size===md;
const setMd=v=>{md=v;store.set('md',v);if(v===1)team=team.map(a=>a.slice(0,1));draw();};
const select=()=>{if(link)rb=null;mode='select';rdy=false;who=0;paused=false;if(md===1)team[0]=team[0].slice(0,1);show('select');$('#zs').hidden=true;Snd.music(false);$('#s-tab').hidden=$('#s-lv').hidden=!!link;$('#s-peer').hidden=!link;look=team[0][0]??0;page=SEL.indexOf(look)/PER|0;draw(1);};
const pubSel=()=>link?.pub({t:team[0],md,rdy,sk:round,z:ZS[md],v:VER});
const peerUI=()=>{if(!link)return;if(!link.host&&(peer.md===1||peer.md===3)&&peer.sk===round&&peer.md!==md){rdy=false;md=peer.md;team[0]=team[0].slice(0,md);draw();return;}
  if(peer.t&&peer.v!==VER){$('#s-peer').textContent=T('两边的网页版本不同，请都刷新');return;}
  const ok=peer.sk===round,t=okT(peer.t)?peer.t:null,some=Array.isArray(peer.t)?peer.t.filter(c=>SEL.includes(c)):[];$('#s-peer').textContent=!ok?T('对手正在过来'):T(peer.rdy?'对手已选好：':'对手在看：')+names(some);$('#s-go').textContent=T(rdy?'等待对手':'就选这位');if(rdy&&ok&&peer.rdy&&t&&peer.md===md&&okT(team[0])&&okZ(peer.z,md)&&okZ(ZS[md],md))startNet();};
const pick=i=>{if(link&&rdy)return;const w=link?0:who,t=team[w];look=i;if(md===1)team[w]=[i];else{const k=t.indexOf(i);if(k>=0)t.splice(k,1);else if(t.length<3)t.push(i);else t[2]=i;}if(!w)store.set('team',JSON.stringify(t));draw(1);};
const draw=art=>{const c=CH[look],w=link?0:who,t=team[w],nA=Object.keys(c.mv).filter(k=>/^a\d/.test(k)).length;$('#select').style.setProperty('--c',c.c2);if(art)put($('#s-art'),pic(look,1000));
  $('#s-world').textContent=(LANG==='ko'?[c.el]:[c.world,c.el,c.tag]).map(T).join('　')+'　'+T('普攻 ')+nA+T(' 段')+'　'+T(c.reach<115?'手短':c.reach<160?'手中':'手长')+'　'+T('绝技')+' '+beanOf(look)+T(' 豆');$('#s-name').textContent=T(c.n);$('#s-line').textContent=T(c.line);
  $('#s-sk').replaceChildren(...(c.list?c.list.map(([n,v,k])=>[n,v,k===undefined?0:CDS[c.id][k]]).concat([['普攻特点',c.pa]]):[['技能一',c.sk[0],CDS[c.id][0]],['技能二',c.sk[1],CDS[c.id][1]],['绝技',c.sk[3]],['一接二 连携',c.sk[2]],['二接一 连携',c.sk[4]],...(c.mv.s3?[['技能三',c.sk[5],CDS[c.id][2]]]:[]),['普攻特点',c.pa]]).map(([n,v,s])=>{const l=document.createElement('li'),m=document.createElement('small');m.textContent=T(n)+(s?'　'+s+T(' 秒'):'');l.append(m,T(v));return l;}));
  $('#s-sk').className=c.list?'t4':c.mv.s3?'t3':'';$$('#s-list button').forEach((b,i)=>{const k=SEL[i],n=t.indexOf(k);b.hidden=(i/PER|0)!==page;b.classList.toggle('on',n>=0);b.classList.toggle('lk',k===look);b.dataset.n=n>=0&&md===3?n+1:'';});
  const np=Math.ceil(NSEL/PER);$('#s-prev').disabled=page<=0;$('#s-next').disabled=page>=np-1;$('#s-dots').replaceChildren(...[...Array(np).keys()].map(i=>{const d=document.createElement('i');if(i===page)d.className='on';if(t.some(c=>(SEL.indexOf(c)/PER|0)===i))d.classList.add('has');return d;}));
  $$('#s-tab button').forEach((b,k)=>{b.classList.toggle('on',k===who);b.textContent=T(k?'对手':'我方')+' '+(md===3?(team[k].length||(k?T('随机'):0))+(team[k].length||!k?'/3':''):team[k].length?T(CH[team[k][0]].n):T('随机'));});
  $$('#s-lv button').forEach((b,k)=>b.classList.toggle('on',k===lv));$$('#s-md button').forEach(b=>{b.classList.toggle('on',+b.dataset.m===md);b.disabled=!!link&&!link.host;});
  drawZ();if(link){pubSel();peerUI();}else $('#s-go').textContent=T('开战');$('#s-go').disabled=team[0].length!==md;};
// 开战前把这局要用的特写图备好，避免放绝技时临时绘制造成卡顿
let CUT={};const bar=(i,c)=>{const e=$('.p'+i);cur.c[i]=c;e.classList.toggle('me',i===cur.me);e.style.setProperty('--k',CH[c].c1);put(e.querySelector('.pic'),pic(c,260));gem(e.querySelector('.bn'),c,'g'+i);e._g=[...e.querySelectorAll('.bn svg')];e._en=-1;e.querySelector('b').textContent=T(CH[c].n)+(i===cur.me?T('（你）'):'');
  const left=S.T[i].length>1?S.T[i].slice(S.F[1-i].w+1):[],rs=e.querySelector('.rs');rs.replaceChildren(...left.map(q=>{const d=document.createElement('i');d.style.setProperty('--k',CH[q].c1);d.append(pic(q,150));return d;}));
  if(i===cur.me){const m=CH[c];$('#btns').style.setProperty('--k',m.c1);$('.k-x b').textContent=T(m.gl[3]);$('.k-3').hidden=!m.mv.s3;cur.n3=cur.g3=null;cur.g1=cur.g2='';cur.n1=cur.n2=null;}};
// —— 奥义图：用大招击败对手才有。赢的角色专属；对手来自另一种世界时是彩蛋。开局时在后台先画好，免得当场卡顿 ——
let FINS={},finQ=0;const finK=(w,l)=>Splash.eggKey(w,l)?w+'|'+l:''+w;
const finMake=(w,l)=>{const k=finK(w,l);if(!FINS[k])FINS[k]=Splash.back(w,l,matchMedia('(pointer:coarse)').matches?.85:1);if(!Splash.eggKey(w,l))Splash.hero(w,!matchMedia('(pointer:coarse)').matches);return FINS[k];};
const finPrep=()=>{const q=++finQ,[a,b]=S.F.map(f=>CH[f.c].mv.x.tf?[f.c,CH[f.c].mv.x.tf]:[f.c]),J=[];for(const x of a)for(const y of b)J.push([x,y],[y,x]);const need=new Set(J.map(([w,l])=>finK(w,l)));for(const k in FINS)if(!need.has(k))delete FINS[k];const go=()=>{if(q!==finQ||mode!=='fight'||!J.length)return;const[w,l]=J.shift();try{finMake(w,l);}catch(e){console.warn(e);}setTimeout(go,90);};setTimeout(go,260);};
const finShow=()=>{const e=$('#fin'),w=S.F[S.win].c,l=S.F[1-S.win].c,C=CH[w];let n=S.rd*3+S.F[S.win].hp;if(cur.fq===w+':'+((n%4)))n++;cur.fq=w+':'+(n%4);let d,c;try{d=Splash.text(w,l,n);c=finMake(w,l);}catch(x){console.warn(x);return;}
  e.className=(d.egg?'egg':'')+(V.calm?' soft':'');e.style.setProperty('--k',C.c1);e.style.setProperty('--k2',C.c2);put(e.querySelector('.bg'),c);e.querySelector('.ch').replaceChildren(...(d.egg?[]:[Splash.hero(w)]));const t=T(d.t),len=[...t].length;e.style.setProperty('--fs',Math.min(18,73/len).toFixed(2));e.style.setProperty('--fk',(d.egg?Math.min(10,118/len*(LANG==='ko'?1.1:.95)):Math.min(13,92/len)).toFixed(2));
  e.querySelector('.tt b').textContent=t;const g=e.querySelector('em');g.textContent=T('彩蛋');g.hidden=!d.egg;e.querySelector('p b').textContent=T(C.n);e.querySelector('p span').textContent=T(d.q);e.hidden=true;void e.offsetWidth;e.hidden=false;Snd.clash();Snd.el(w,1.5);cur.fs=1;};
const finHide=()=>{cur.fs=0;const e=$('#fin');e.classList.add('bye');setTimeout(()=>{if(!cur.fs)e.hidden=true;},320);};
const begin=me=>{seen.clear();EV=[];V.reset();V.me=me;mode='fight';overAt=0;Object.assign(cur,{me,ph:'',qs:0,g1:'',g2:'',gs:null,rk:false,c:[-1,-1],tm:-1,pw:'',zw:null,zq:-1});paused=false;show('hud');CUT={};for(const c of new Set(S.T.flat())){CUT[c]=pic(c,1100);const tf=CH[c].mv.x.tf;if(tf)CUT[tf]=pic(tf,1100);}const n=need(S);$('#time p').innerHTML='<i></i>'.repeat(n)+'<em></em>'+'<i></i>'.repeat(n);cur.pi=$$('#time i');S.F.forEach((f,i)=>bar(i,f.c));Snd.music(true);cur.fin=0;cur.fs=0;$('#fin').hidden=true;finPrep();};
const fillT=()=>{const t=team[1].slice(0,md),pool=SEL.filter(c=>!t.includes(c));while(t.length<md)t.push(pool.splice(Math.random()*pool.length|0,1)[0]);return t;};
const startSolo=()=>{rb=null;S=newMatch(team[0].slice(),fillT(),ZS[md].slice(),rndZ());ai=makeAI(lv);begin(0);};
const startNet=()=>{const h=link.host,a=(h?team[0]:peer.t).slice(),b=(h?peer.t:team[0]).slice();rb=makeRB(a,b,h?0:1,link,round,(h?ZS[md]:peer.z).slice(),(h?peer.z:ZS[md]).slice());S=rb.S;ai=null;if(peer.m)rb.recv(peer.m);begin(h?0:1);};
const cur={me:0,ph:'',g2:'',c:[-1,-1]};
// —— 输入 ——
const KM={KeyA:B.L,ArrowLeft:B.L,KeyD:B.R,ArrowRight:B.R,KeyW:B.U,ArrowUp:B.U,KeyS:B.D,ArrowDown:B.D,KeyJ:B.A,KeyU:B.S1,KeyY:B.S3,KeyH:B.Z,KeyP:B.Z,KeyI:B.S2,KeyO:B.X,KeyK:B.P,KeyL:B.P,Space:B.P};
let latch=0;addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;const b=KM[e.code];if(b&&mode==='fight'){e.preventDefault();if(!e.repeat){keys|=b;latch|=b;g.classList.add('kb');}}if(e.code==='Escape'&&mode==='fight')$('#pause').click();});addEventListener('keyup',e=>{const b=KM[e.code];if(b)keys&=~b;});addEventListener('blur',()=>{keys=0;touch=0;});addEventListener('contextmenu',e=>e.preventDefault());
const pad=$('#pad');let pid=null,ox=0,oy=0;const loc=e=>{const r=g.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;return rot?[y,r.width-x]:[x,y];};
const padSet=(dx,dy)=>{const R=Math.max(52,Hh*.145),l=Math.hypot(dx,dy),k=l>R?R/l:1;pad.style.setProperty('--dx',dx*k+'px');pad.style.setProperty('--dy',dy*k+'px');touch&=~15;if(l>R*.28){const a=Math.atan2(dy,dx),c=Math.cos(a),s=Math.sin(a);if(c>.38)touch|=B.R;if(c<-.38)touch|=B.L;if(s>.42)touch|=B.D;if(s<-.42)touch|=B.U;}};
pad.addEventListener('pointerdown',e=>{if(pid!==null)return;pid=e.pointerId;try{pad.setPointerCapture(pid);}catch{}if(e.pointerType==='touch')g.classList.remove('kb');const w=$('#pad i');padSet(0,0);ox=pad.offsetLeft+w.offsetLeft;oy=pad.offsetTop+w.offsetTop;const[x,y]=loc(e);padSet(x-ox,y-oy);});
pad.addEventListener('pointermove',e=>{if(e.pointerId!==pid)return;const[x,y]=loc(e);padSet(x-ox,y-oy);});const up=e=>{if(e.pointerId!==pid)return;pid=null;padSet(0,0);};pad.addEventListener('pointerup',up);pad.addEventListener('pointercancel',up);
$$('#btns button').forEach(b=>{const k=B[b.dataset.b],off=()=>{touch&=~k;b.classList.remove('dn');};b.addEventListener('pointerdown',e=>{e.preventDefault();touch|=k;latch|=k;b.classList.add('dn');try{b.setPointerCapture(e.pointerId);}catch{}});if(b.dataset.b==='S2'){const a=$('#btns .k-a');b.addEventListener('pointermove',e=>{if(!b.classList.contains('dn')||b._sw)return;const q=a.getBoundingClientRect();if(e.clientX>q.left&&e.clientX<q.right&&e.clientY>q.top&&e.clientY<q.bottom){b._sw=1;if(S&&CH[S.F[cur.me].c].mv.sw)latch|=B.A;}});b.addEventListener('pointerdown',()=>{b._sw=0;});}b.addEventListener('pointerup',off);b.addEventListener('pointercancel',off);b.addEventListener('lostpointercapture',off);});
const input=()=>{const v=keys|touch|latch;if(v&B.P&&!cur.pp)cur.ask=1;cur.pp=v&B.P;if(v&B.Z&&!cur.pz&&S&&S.ph==='fight'){const q=canZ(S,S.F[cur.me],S.F[1-cur.me]);if(q)tip(T(['','符咒用完了','现在用不了符咒','离对手太远了'][q]));}cur.pz=v&B.Z;latch=0;if(emoN>0){emoN--;return(paused?0:v)|emoK<<EMO;}return paused?0:v;};
// —— 表情包：点笑脸打开，挑一张就发。跟着按键一起传给对手，所以两边一定一样 ——
let emoN=0,emoK=0,emoT=0;const emoB=$('#emob'),emoP=$('#emop'),emoShut=()=>{emoP.hidden=true;emoB.classList.remove('on');clearTimeout(emoT);};
const emoSend=k=>{emoShut();if(mode!=='fight'||!S||S.ph==='over')return;emoK=k;emoN=3;};
const emoOpen=()=>{const me=S.F[cur.me].c,foe=S.F[1-cur.me].c,k=me+'|'+foe+LANG;if(emoP._k!==k){emoP._k=k;emoP.replaceChildren(...Emote.LIST.map(([,n],i)=>{const b=document.createElement('button'),p=document.createElement('p');b.append(p);p.textContent=T(n);b.setAttribute('aria-label',T(n));b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();emoSend(i+1);});setTimeout(()=>{if(emoP._k===k)b.prepend(Emote.make(i+1,me,foe));},i*24);return b;}));}emoP.hidden=false;emoB.classList.add('on');clearTimeout(emoT);emoT=setTimeout(emoShut,7000);};
emoB.addEventListener('pointerdown',e=>{e.preventDefault();Snd.init();if(emoP.hidden){if(S&&mode==='fight')emoOpen();}else emoShut();});
addEventListener('keydown',e=>{const k=/^(Digit|Numpad)([1-8])$/.exec(e.code);if(k&&mode==='fight'&&!e.repeat&&e.target.tagName!=='INPUT')emoSend(+k[2]);});
// 空闲时先画好场上两个人的，发出来才不卡
let emoQ=0;const emoPrep=()=>{const q=++emoQ,[a,b]=S.F.map(f=>f.c),J=[];for(const[,x,y]of[[0,a,b],[0,b,a]])Emote.LIST.forEach(([k],i)=>J.push([i+1,x,y]));Emote.clear(new Set([a,b]));const go=()=>{if(q!==emoQ||mode!=='fight'||!J.length)return;const[n,x,y]=J.shift(),k=Emote.LIST[n-1][0];Emote.face(k==='pat'?y:x,k);Emote.deco(x,k);setTimeout(go,140);};setTimeout(go,1900);};
const emoDraw=()=>{const box=$('#emos'),E=box._e||(box._e=[{},{}]);S.F.forEach((f,i)=>{const o=E[i],on=f.et>0&&S.ph!=='over'&&!V.gone(f),k=on?f.em+'|'+f.es+'|'+f.c+LANG:'';
  if(o.k!==k){if(o.e){const x=o.e;o.e=null;if(on)x.remove();else{x.classList.add('bye');setTimeout(()=>x.remove(),220);}}o.k=k;if(on){const e=document.createElement('div'),p=document.createElement('p');e.className='emw';p.textContent=T(Emote.LIST[f.em-1][2]);e.append(Emote.make(f.em,f.c,S.F[1-i].c),p);box.append(e);o.e=e;if(EMT-f.et<20)Snd.emo(f.em);}}
  if(o.e){const c=V.cam,x=50+(f.x-c[0])*c[2]/G.VW*100,y=50+(-f.y+f.z*.9-206*(CH[f.c].sc||1)-c[1])*c[2]/G.VH*100;o.e.style.left=Math.max(9,Math.min(91,x)).toFixed(2)+'%';o.e.style.top=Math.max(44,Math.min(96,y)).toFixed(2)+'%';}});};
// —— 事件：音效、文字、特效 ——
const tip=x=>{const t=$('#tip');t.textContent=x;t.classList.remove('go','dmg');void t.offsetWidth;t.classList.add('go');};
let mt;const msg=t=>{const m=$('#msg');m.textContent=T(t);m.classList.remove('go');void m.offsetWidth;m.classList.add('go');};
const cut=e=>{const c=S.F[e.p].c,x=$('#cut');x.className=e.p?'r':'';x.style.setProperty('--k',CH[c].c1);put(x.querySelector('.art'),CUT[c]||pic(c,1100));x.querySelector('p').textContent=T(CH[c].sk[3]);x.hidden=true;void x.offsetWidth;x.hidden=false;clearTimeout(cut.t);cut.t=setTimeout(()=>x.hidden=true,1300);};
const pump=(St,quiet)=>{const q=EV;EV=[];for(const e of q){const k=e.k+e.n,o=seen.get(k);if(o!==undefined&&Math.abs(o-e.fr)<=24)continue;seen.set(k,e.fr);V.event(e,St);if(quiet)continue;const c=St.F[e.p]?.c;
    // 阮鸣的每一招都有自己的琴声
    if(c!==undefined&&CH[c].id==='song'){const q={s1:1,s2:2,lk:3,rk:4,s3:5,s6:6,ncat:e.k===1?7:0,nboom:8,nwave:9,x:10,a1:11,a2:12,a3:13,a4:14}[e.n];if(q!==undefined){if(q)Snd.song(q);if(e.n==='ncat'&&e.k===1)tip(T(e.p===cur.me?'定住对手了':'被高音定住了'));else if(e.n==='ncat')tip(T(e.p===cur.me?'低音推着对手走':'被低音推着走，只能逃脱'));continue;}}
    if(e.n==='hit'){if(e.m==='x'){cur.xd=(cur.xd||0)+e.d;if(e.big===3){tip(T('绝技伤害 ')+cur.xd);$('#tip').classList.add('dmg');}}Snd.hit(e.big);if(e.big)Snd.el(c,.7);if(e.cmb>1){const b=$('#combo');b.className=e.p?'r':'l';b.firstElementChild.textContent=e.cmb;b.style.opacity=1;b.animate([{transform:'scale(1.5)'},{transform:'scale(1)'}],{duration:130});clearTimeout(mt);mt=setTimeout(()=>b.style.opacity=0,900);}}
    else if(e.n==='cine'){cur.xd=0;Snd.ult(c);cut(e);}else if(e.n==='dash'||e.n==='tp')Snd.dash();else if(e.n==='burst')Snd.burst();else if(e.n==='block'){Snd.clash();tip(T(e.x?'护盾被绝技打碎':'护盾挡下了这次技能'));}else if(e.n==='sum'){const z=e.zk;if(z===0)Snd.dash();else if(z<4)Snd.el([0,2,3,15][z],z===1?1.6:1);else if(z===5)Snd.beast(5);else Snd.burst();tip((e.p===cur.me?'':T('对手用了')+' ')+T(SP[z].n));}else if(e.n==='fbreak'){Snd.el(18,1.8);Snd.hit(1);tip(T('冰封'));}else if(e.n==='pick')Snd.el(19,.5);else if(e.n==='parry'){Snd.clash();Snd.el(18,1.4);tip(T('架住了'));}else if(e.n==='beast')Snd.beast(e.zk,e.bt);else if(e.n==='home')Snd.dash();else if(e.n==='suck'){Snd.burst();tip(T('走进绝技范围，被卷进去了'));}else if(e.n==='tf'){Snd.ult(c);msg(CH[c].n);}else if(e.n==='clash'){Snd.clash();$('#combo').style.opacity=0;tip(T('拼 A！快连按攻击'));}else if(e.n==='clashwin'){Snd.clash();tip(T('拼 A 获胜')+'  '+T(CH[St.F[e.p].c].n)+'  '+e.a+' : '+e.b);}else if(e.n==='bean')Snd.bean(St.F[e.p].en);else if(e.n==='ko'){Snd.ko();msg(e.to?'时间到':'击破');}else if(/^(s1|s2|s3|s4|s5|sx|as|s6|s1b|s2b|f1|f2|f3|sw|bb|lk|rk)$/.test(e.n))Snd.el(c,1);else if(e.n==='yboom'){if(e.k){Snd.el(0,e.k>2?1.6:.9);Snd.hit(e.k>2?2:1);}}else if(e.n==='yrefl'){Snd.clash();tip(T(e.p===cur.me?'弹回去了':'飞行道具被弹回来了'));}else if(e.n==='yhit')Snd.hit(1);else if(e.n==='xl'){Snd.el(c,2);msg('四珠连轰');if(e.p===cur.me)tip(T('用摇杆瞄准，最后一发会自己找人'));}else if(e.n==='x'){Snd.el(c,2);if(c===9)Snd.vort();}else if(e.n[0]==='a')Snd.swing();}
  if(seen.size>900)for(const[k,f]of seen)if(St.fr-f>600)seen.delete(k);};
const setS=(el,k,v)=>{if(el['_'+k]!==v){el['_'+k]=v;el.style[k]=v;}},setT=(el,v)=>{if(el._t!==v){el._t=v;el.textContent=v;}};
const hud=()=>{S.F.forEach((f,i)=>{if(cur.c[i]!==f.c){const tf=CH[cur.c[i]]&&CH[cur.c[i]].mv.x.tf===f.c;bar(i,f.c);if(!tf)finPrep();emoPrep();emoShut();}const e=$('.p'+i),B0=e._q||(e._q={hp:e.querySelector('.hp'),bs:e.querySelector('.bs:not(.wd)'),wd:e.querySelector('.wd')}),r='scaleX('+(f.hp/CH[f.c].hp).toFixed(3)+')';setS(B0.hp.lastElementChild,'transform',r);setS(B0.hp.firstElementChild,'transform',r);
    if(e._en!==f.en){e._en=f.en;e._g.forEach((d,k)=>d.classList.toggle('on',k<f.en));e.classList.toggle('full',f.en>=beanOf(f.c));}
    if(i===cur.me){const s=Math.ceil(f.wk/60),el=B0.wd;if(el._k!==s+LANG){el._k=s+LANG;el.classList.toggle('no',s>0);el.firstElementChild.style.setProperty('--b',(1-f.wk/WAKE).toFixed(2));el.lastElementChild.textContent=s>0?T('无敌帧')+' '+s:T('无敌帧可用');}
      const p=Math.ceil(f.ec/60),e2=B0.bs,k2=p+(f.en>0?'':'x')+LANG;if(e2._k!==k2){if(p<=0&&e2._p>0&&S.ph==='fight')Snd.bean(4);e2._p=p;e2._k=k2;e2.classList.toggle('max',p<=0&&f.en>0);e2.firstElementChild.style.setProperty('--b',(1-f.ec/ESC).toFixed(2));e2.lastElementChild.textContent=p>0?T('逃脱')+' '+p:f.en>0?T('可以逃脱'):T('逃脱缺豆');}}});
  const pw=S.F[0].w+':'+S.F[1].w;if(cur.pw!==pw){cur.pw=pw;const n=need(S);cur.pi.forEach((d,k)=>d.className=(k<n?S.F[0].w>=n-k:S.F[1].w>k-n)?'on':'');}
  const sc=Math.ceil(S.tm/60);if(cur.tm!==sc){cur.tm=sc;$('#time b').textContent=sc;}
  const f=S.F[cur.me],C=CH[f.c],M=f.s==='mv'?C.mv[f.m]:null,lk=((f.m==='s1'&&M&&f.t>=M.lk)||f.lk>0)&&f.c2<=0,b=cur.bt||(cur.bt=$$('#btns button')),cd=(e,v,m)=>{const x=v>0?(v/m).toFixed(2)+'turn':'0turn';if(e._cd!==x){e._cd=x;e.style.setProperty('--cd',x);}};const kl=((f.m==='s2'&&M&&f.t>=M.lk)||f.l2>0)&&f.c1<=0;const fx3=f.kw>0&&!!C.mv.f1&&(f.m==='s2'||f.m==='s2b'||f.s==='idle'||f.s==='run'),fb=f.kb>0&&!!C.mv.bb&&!fx3,qb=f.qb>0,lc=(f.lc>0||qb||fx3||fb)&&!kl;cd(b[1],lc?0:f.c1,f.m1);const y=kl?C.gl[4]:lc?fx3?C.gl[2]:fb?C.gl[8]:qb?C.gl[6]:C.gl[7]:C.gl[0];if(cur.g1!==y){cur.g1=y;b[1].firstElementChild.textContent=T(y);b[1].lastElementChild.textContent=T(kl?'连携':'一');b[1].classList.toggle('rdy',kl||lc);b[1].classList.toggle('lk',kl||lc);}const rc=(!!C.mv.s5&&f.c2>0&&darts(f)>0||fx3)&&!lk;cd(b[2],rc?0:f.c2,f.m2);const qs=qb&&!kl?Math.ceil(f.qb/60):0;if(cur.qs!==qs){cur.qs=qs;if(qs)b[1].lastElementChild.textContent=qs+T(' 秒');else b[1].lastElementChild.textContent=T(kl?'连携':'一');}const n1=f.c1>0&&!kl&&!lc?Math.ceil(f.c1/60):'',n2=f.c2>0&&!lk&&!rc?Math.ceil(f.c2/60):'';if(cur.n1!==n1){cur.n1=n1;b[1].dataset.n=n1;}if(cur.n2!==n2){cur.n2=n2;b[2].dataset.n=n2;}const x=lk?C.gl[2]:rc?C.gl[6]:C.gl[1];if(cur.g2!==x){cur.g2=x;b[2].firstElementChild.textContent=T(x);b[2].lastElementChild.textContent=T(lk?'连携':'二');b[2].classList.toggle('rdy',lk||rc);b[2].classList.toggle('lk',lk||rc);}
  if(C.mv.s3){const up=f.sh>0||f.lp>0||f.rs>0||fx3,n3=!up&&f.c3>0?Math.ceil(f.c3/60):'',g3=C.gl[fx3?7:up&&!f.rs?6:5];cd(b[5],up?0:f.c3,f.m3);if(cur.n3!==n3){cur.n3=n3;b[5].dataset.n=n3;}if(cur.g3!==g3){cur.g3=g3;b[5].firstElementChild.textContent=T(g3);b[5].classList.toggle('rdy',up);b[5].classList.toggle('lk',up);}}
  {const k=zNow(S,f),n=S.Z[cur.me].length,w=(k??'x')+'|'+f.sn+LANG,q=canZ(S,f,S.F[1-cur.me]);if(cur.zw!==w){cur.zw=w;b[6].hidden=!n;b[6].firstElementChild.textContent=k===undefined?T('尽'):zg(k);b[6].lastElementChild.textContent=k===undefined?T('用完'):n>1?T('符')+' '+(f.sn+1)+'/'+n:T('符咒');b[6].className='k-z'+(k===undefined?' out':' z'+k);cur.zq=-1;}if(cur.zq!==q){cur.zq=q;b[6].classList.toggle('dim',q>0);b[6].classList.toggle('rdy',k===3&&!q);}}
  b[3].classList.toggle('rdy',f.en>=beanOf(f.c));cd(b[3],beanOf(f.c)-f.en,beanOf(f.c));
  const o=S.F[1-cur.me],full=escOk(f),go=full&&canPo(f,o),pc=f.ec>0?Math.ceil(f.ec/60)+'':full?T('逃脱'):T('缺豆');cd(b[4],f.ec,ESC);b[4].classList.toggle('rdy',go);b[4].classList.toggle('lk',go);b[4].classList.toggle('dim',!full);b[4].classList.toggle('full',full);if(cur.gs!==pc+LANG){cur.gs=pc+LANG;b[4].firstElementChild.textContent=T('逃');b[4].lastElementChild.textContent=pc;}
  if(cur.ask){cur.ask=0;if(!go&&S.ph==='fight'&&f.ec<ESC-30)tip(f.ec>0?T('逃脱冷却中')+' '+Math.ceil(f.ec/60):f.en<1?T('没有豆，用不了逃脱'):T(o.s==='mv'&&o.ct?'被绝技打中了，逃不掉':'对手出招或者自己挨打时才能逃脱'));}
  const ph=S.ph+S.rd+(S.pt>55?1:0);if(cur.ph!==ph){cur.ph=ph;if(S.ph==='intro'&&S.pt<=55)msg(S.T[0].length>1&&S.rd>1?CH[S.F[S.win===2?cur.me:1-S.win].c].n:S.T[0].length>1?'车轮战':['第一局','第二局','决胜局'][Math.min(2,S.rd-1)]),S.T[0].length<2&&tip(S.rd>1?T('三局两胜')+'  '+S.F[cur.me].w+T(' 比 ')+S.F[1-cur.me].w:T('三局两胜，先赢两局'));else if(S.ph==='intro')setTimeout(()=>mode==='fight'&&msg('开战'),350);}
  if(link&&rb){$('#netm').textContent=!link.online?T('连接中断，正在重连……'):link.away?T('对手掉线，正在等待重连……'):rb.stall>20?T('等待对手的网络……'):'';}
  if(S.ph==='ko'&&S.pt>=46&&S.xk&&cur.fin!==S.rd){cur.fin=S.rd;finShow();}else if(cur.fs&&(S.ph==='intro'||S.ph==='fight'||S.ph==='over'&&S.pt>14))finHide();
  if(S.ph==='over'&&S.pt>20&&!overAt){overAt=1;const a=S.F[0].w,d=S.F[1].w,m=cur.me?d:a,o=cur.me?a:d;$('#over h2').textContent=T(m===o?'平手':m>o?'胜':'败');$('#over .mid p').textContent=T(cur.me?'对手':'我方')+' '+a+T(' 比 ')+d+' '+T(cur.me?'我方':'对手');$('#o-sel').hidden=!!link;show('over');Snd.music(false);}};
// —— 主循环 ——
let last=0,acc=0,slowAcc=0,ft=16,fc=0;const frame=t=>{requestAnimationFrame(frame);const dt=Math.min(100,t-last);last=t;if(mode==='load')return;
  if(mode==='select'||mode==='wait'||mode==='lobby')return;ft+=(dt-ft)*.05;if(++fc>50&&document.visibilityState==='visible'){if(ft>21&&scale>.45){scale*=ft>32?.7:.84;V.q=Math.max(.4,V.q*(ft>32?.65:.84));fit();fc=0;}else fc=30;}
  acc+=dt;let n=0;const live=mode==='fight';while(acc>=16.6&&n<4){acc-=16.667;n++;
    if(live){if(paused&&!link){continue;}if(!link&&V.slow>0){V.slow--;if(slowAcc++%3)continue;}
      if(rb){if(link.online&&!link.away){rb.tick(input());link.pub({m:rb.pack()});}S=rb.S;}else{step(S,input(),ai(S,1));}
      pump(S);V.tick(S,S.fz>0);}
    else if(demo){step(demo,demo.ai[0](demo,0),demo.ai[1](demo,1));if(demo.ph==='over')title();else{for(const e of EV)if(e.n==='cine')e.n='_';pump(demo,true);V.tick(demo,false);if(demo.fz>0)demo.fz=0;}}}
  if(acc>50)acc=0;if(n){V.draw(live?S:demo);if(live){hud();emoDraw();}}};
// —— 按钮 ——
const on=(s,f)=>$(s).addEventListener('click',()=>{Snd.init();Snd.ui();f();});
const lang=l=>{setLang(l);store.set('lang',LANG);$('#b-lang').textContent=LANG==='ko'?'중국어':'한국어';if(V)calm(V.calm);};on('#b-lang',()=>lang(LANG==='ko'?'zh':'ko'));on('#b-solo',()=>{link=null;select();});on('#b-net',lobby);on('#b-help',()=>{show('help');});$$('.back[data-to]').forEach(b=>b.onclick=title);on('#s-back',()=>title());on('#w-x',()=>title());
on('#room-create',()=>enterRoom(null));
$('#room-join').onsubmit=e=>{e.preventDefault();const field=$('#room-code');field.blur();enterRoom(field.value.trim());};
$$('#s-tab button').forEach((b,k)=>b.onclick=()=>{who=k;look=team[k][0]??look;page=SEL.indexOf(look)/PER|0;draw(1);});$$('#s-lv button').forEach((b,k)=>b.onclick=()=>{lv=k;store.set('lv',k);draw();});
$$('#s-md button').forEach(b=>b.onclick=()=>{if(link&&(!link.host||rdy))return;Snd.init();Snd.ui();setMd(+b.dataset.m);});
on('#s-z',()=>{if(link&&rdy)return;drawZ();$('#zs').hidden=false;});on('#zs-ok',zClose);
on('#s-prev',()=>turn(-1));on('#s-next',()=>turn(1));
{let sx=null,sy=0;const l=$('#s-foot');
l.addEventListener('pointerdown',e=>{[sx,sy]=[e.clientX,e.clientY];});
l.addEventListener('pointerup',e=>{if(sx===null)return;const d=rot?e.clientY-sy:e.clientX-sx;sx=null;if(Math.abs(d)>50){turn(d<0?1:-1);l._sw=performance.now();}});
l.addEventListener('click',e=>{if(performance.now()-(l._sw||-999)<300){e.stopPropagation();e.preventDefault();}},true);
addEventListener('keydown',e=>{if(mode!=='select')return;if(e.key==='ArrowLeft')turn(-1);if(e.key==='ArrowRight')turn(1);});}
on('#s-go',()=>{if(link){if(rdy||!link.online||link.away)return;rdy=true;pubSel();peerUI();}else startSolo();});
on('#pause',()=>{paused=true;$('#menu').hidden=false;$('#menu h2').textContent=T(link?'对战仍在进行':'暂停');});on('#m-on',()=>{paused=false;$('#menu').hidden=true;});on('#m-quit',()=>title());on('#m-snd',()=>{$('#m-snd').textContent=T('声音：'+(Snd.toggle()?'开':'关'));});
const calm=v=>{V.calm=v;store.set('calm',v?1:0);$('#m-calm').textContent=T('闪光与震动：'+(v?'柔和':'完整'));};on('#m-calm',()=>calm(!V.calm));
on('#m-full',()=>{if(document.fullscreenElement)document.exitFullscreen();else(document.documentElement.requestFullscreen?.()||Promise.reject()).then(()=>screen.orientation?.lock?.('landscape').catch(()=>{})).catch(()=>toast('这个浏览器不支持全屏'));});
on('#o-again',()=>{round++;if(link)select();else startSolo();});on('#o-sel',()=>select());on('#o-quit',()=>title());
// —— 启动 ——
const BT=[];
// 头像在后台一张张补，打架时先停下，不抢性能
const thumbs=async()=>{const L=[...team[0],...SEL,...CH.keys()].filter((c,i,a)=>a.indexOf(c)===i);for(const i of L){while(mode==='fight')await new Promise(r=>setTimeout(r,600));await new Promise(r=>setTimeout(r,mode==='select'?10:60));if(!TH[i]){TH[i]=pic(i,301);if(BT[i])BT[i].prepend(pic(i,300));}}};
(async()=>{lang(store.get('lang',/^ko/i.test(navigator.language)?'ko':'zh'));fit();$('#cv').addEventListener('webglcontextlost',e=>{e.preventDefault();window.__fail&&window.__fail('gpu');});const rest=()=>new Promise(r=>setTimeout(r,0));G=makeGfx($('#cv'));if(!G){window.__fail?window.__fail('webgl'):0;return;}
  for(let i=0;i<CH.length;i++){if(CH[i].hid)continue;const b=document.createElement('button'),n=document.createElement('span');n._z=CH[i].n;n.append(T(CH[i].n));b.style.setProperty('--k',CH[i].c1);b.append(n);b.setAttribute('aria-label',CH[i].n);b.onclick=()=>{Snd.init();Snd.ui();pick(i);};$('#s-list').append(b);BT[i]=b;}
  $('#loadt').textContent=T('正在绘制 ')+T(CH[team[0][0]??0].n);await rest();art(team[0][0]??0);
  $('#loadt').textContent=T('正在搭建旧城');await rest();A=buildAtlas(G);await rest();Splash.load(A);V=makeView(G,A,buildStage(G));fit();calm(store.get('calm',matchMedia('(prefers-reduced-motion:reduce)').matches?1:0)==1);$('#load').remove();window.__ok=1;title();requestAnimationFrame(t=>{last=t;frame(t);});thumbs();
  invited();addEventListener('hashchange',()=>{if(mode==='title'||mode==='lobby')invited();});})().catch(e=>{console.error(e);window.__fail&&window.__fail(e.message);});
window.__zl={get S(){return S;},set S(v){S=v;},get rb(){return rb;},get V(){return V;},get G(){return G;},get mode(){return mode;},startSolo,team,set md(v){md=v;},set lv(v){lv=v;},pump,hud,stop(){mode='load';},draw(){V.draw(S);}};
}
