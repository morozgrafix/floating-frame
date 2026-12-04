import http from 'node:http';
import {readFile} from 'node:fs/promises';
const files={'/LICENSE':'LICENSE','/':'index.html','/index.html':'index.html','/js/app.js':'js/app.js','/js/configuration.js':'js/configuration.js','/js/geometry.js':'js/geometry.js','/js/isometric.js':'js/isometric.js','/css/style.css':'css/style.css'};
const publicRoot=new URL('../public/',import.meta.url);
const server=http.createServer(async(req,res)=>{const file=files[new URL(req.url,'http://localhost').pathname];if(!file){res.writeHead(404);res.end();return;}try{const body=await readFile(new URL(file,publicRoot));res.setHeader('Cache-Control','no-store');res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':file.endsWith('.html')?'text/html':'text/plain');res.end(body);}catch{res.writeHead(500);res.end('Unable to read application file');}});
const port=Number(process.env.PORT||5173);
server.listen(port,'127.0.0.1',()=>console.log(`Local: http://127.0.0.1:${port}`));
