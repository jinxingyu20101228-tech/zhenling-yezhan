// Optional static preview. Online matches always use the shared room service.
const http=require('http'),fs=require('fs'),path=require('path');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.woff2':'font/woff2','.png':'image/png'};
const port=Number(process.env.PORT)||8080;
http.createServer((req,res)=>{
  let file=req.url.split('?')[0];
  if(file==='/')file='/index.html';
  if(file!=='/index.html'&&!/^\/(js|css|fonts)\/[\w.-]+$/.test(file)){res.writeHead(404);return res.end();}
  fs.readFile(path.join(__dirname,file),(error,content)=>{
    if(error){res.writeHead(404);return res.end();}
    res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-cache'});
    res.end(content);
  });
}).listen(port,'127.0.0.1',()=>console.log('http://localhost:'+port+'  ·  双人联机请使用公开网址 / 온라인 대전은 공개 주소에서 이용해 주세요.'));
