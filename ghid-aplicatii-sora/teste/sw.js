const {chromium}=require('playwright');const {spawn,execSync}=require('child_process');const fs=require('fs');const {check,end}=require('./lib');
// versiunea se citeste din aplicatie; cele doua locuri trebuie sa spuna acelasi lucru
const V=fs.readFileSync(__dirname+'/../../index.html','utf8').match(/APP_VERSION = '(v\d+)'/)[1],NEXT='v'+(+V.slice(1)+1);
(async()=>{check('aceeasi versiune in index.html si sw.js',fs.readFileSync(__dirname+'/../../sw.js','utf8').includes(`CACHE_PREFIX + '${V}'`),V);const D=__dirname+'/swroot/karteikarten';execSync(`rm -rf ${__dirname}/swroot; mkdir -p ${D}; cp -r ${__dirname}/../../{index.html,sw.js,vocab-data.js,phrases-data.js,germania-data.js,manifest.json,lib,fonts,*.png} ${D}`,{shell:'/bin/bash'});
 const http=require('http');let up=true;const s=http.createServer((q,r)=>{if(!up)return q.socket.destroy();let f=__dirname+'/swroot'+decodeURIComponent(q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';if(!fs.existsSync(f)){r.writeHead(404);return r.end()}const t={html:'text/html',js:'text/javascript',json:'application/json',png:'image/png',woff2:'font/woff2'}[f.split('.').pop()];r.writeHead(200,{'content-type':t,'cache-control':'max-age=600'});r.end(fs.readFileSync(f))}).listen(8157);
 const b=await chromium.launch();const c=await b.newContext();let p=await c.newPage();const U='http://localhost:8157/karteikarten/';
 await p.goto(U+'index.html');await p.evaluate(()=>caches.open('franceza-v10'));await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForTimeout(1500);
 check('cache-ul altei aplicatii ramane',(await p.evaluate(()=>caches.keys())).includes('franceza-v10'));
 up=false;for(const u of ['','index.html','?mod=conversatie','index.html?mod=conversatie']){let ok=false;try{await p.goto(U+u);await p.waitForTimeout(300);ok=await p.evaluate(()=>{openExercise('normal');return document.querySelectorAll('.opt').length===4&&document.fonts.load('16px Figtree').then(f=>f.length>0)})}catch(e){}check('offline: /'+u,ok)}
 up=true;for(const f of ['index.html','sw.js'])fs.writeFileSync(D+'/'+f,fs.readFileSync(D+'/'+f,'utf8').replaceAll(`'${V}'`,`'${NEXT}'`));fs.appendFileSync(D+'/vocab-data.js','\nwindow.VV=148;');
 await p.goto(U);await p.waitForTimeout(2500);check('banner versiune noua',await p.evaluate(()=>updateBanner.style.display)==='flex');await p.reload();await p.waitForTimeout(800);
 const r=await p.evaluate(()=>[APP_VERSION,window.VV]);check('dupa Reincarca: totul nou, neamestecat',r.join()===NEXT+',148',r.join());
 check('cache vechi sters',!(await p.evaluate(()=>caches.keys())).includes('karteikarten-'+V));
 await b.close();s.close();end();process.exit()})()
