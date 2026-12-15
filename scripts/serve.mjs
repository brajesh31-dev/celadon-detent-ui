import {createServer} from 'node:http';
import {createReadStream} from 'node:fs';
import {stat} from 'node:fs/promises';
import {dirname,extname,resolve,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const m={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.webp':'image/webp','.mp4':'video/mp4','.vtt':'text/vtt','.md':'text/plain; charset=utf-8'};
const port=Number(process.env.PORT)||4173;
createServer(async(req,res)=>{
 try{
  const target=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  const path=resolve(root,'.'+(target==='/'?'/index.html':target));
  const relative=path.slice(root.length+1);
  if(!path.startsWith(root+sep)||relative.split(sep).some(part=>part.startsWith('.'))){res.writeHead(404).end();return;}
  const st=await stat(path);if(!st.isFile()){res.writeHead(404).end();return;}
  res.writeHead(200,{'Content-Type':m[extname(path)]??'application/octet-stream','Content-Length':st.size,'X-Content-Type-Options':'nosniff'});
  if(req.method==='HEAD'){res.end();return;}createReadStream(path).pipe(res);
 }catch{res.writeHead(404).end('Not found');}
}).listen(port,'127.0.0.1',()=>console.log('Celadon: http://127.0.0.1:'+port));
