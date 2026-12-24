const {open,SPEECH,KEY,reply,check,end}=require('./lib');(async()=>{
 const ws=Object.fromEntries(Array.from({length:20},(_,i)=>['A1-'+String(i+1).padStart(4,'0'),{attempts:3,correct:3,streak:3,lastSeenAt:1}]));
 const go=async(handler,extra={})=>{const p=await open({ls:{...KEY,wordStats:ws,...extra},init:SPEECH});p.n=0;p.bodies=[];await p.context().unroute('**api.anthropic.com/**');await p.route('**api.anthropic.com/**',async r=>{if(r.request().method()==='OPTIONS')return r.fulfill({status:204,headers:{'access-control-allow-origin':'*','access-control-allow-headers':'*'}});p.n++;const b=r.request().postDataJSON();p.bodies.push(b);await handler(r,b,p.n)});await p.evaluate(()=>openAiSheet());return p};
 const err=(s,m)=>r=>r.fulfill({status:s,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({type:'error',error:{type:'x',message:m}})});
 const tr=async p=>{await p.locator('#aiHubTranslateBtn').click();await p.fill('#aiInputText','Merg acasa');await p.locator('#aiTranslateBtn').click();await p.waitForTimeout(3400);return p.evaluate(()=>({st:aiStatus.textContent,res:aiResultBox.textContent,vis:aiResultSection.style.display}))};
 for(const [n,h] of [['401',err(401,'invalid x-api-key')],['429',err(429,'This request would exceed your organization’s rate limit')],['529',err(529,'Overloaded')],['retea',r=>r.abort()],['JSON stricat',r=>r.fulfill({status:200,headers:{'access-control-allow-origin':'*'},body:'<html>'})]]){
  const p=await go(h);const r=await tr(p);check(n+': mesaj pe intelesul utilizatorului, in romana',/cheie|cheia|încearcă|conexiun|aglomerat|limit[ăa] /i.test(r.st),`"${r.st}" (cereri: ${p.n})`);await p.done();}
 let p=await go(r=>r.fulfill(reply('',{content:[]})));let r=await tr(p);check('raspuns gol: semnalat',!!r.st,JSON.stringify(r));await p.done();
 p=await go(r=>r.fulfill(reply('[DE] Ich gehe nach Hause und dann',{stop_reason:'max_tokens'})));r=await tr(p);check('raspuns trunchiat (max_tokens): semnalat',/incomplet|trunchiat|tăiat/i.test(r.st+r.res),JSON.stringify(r));await p.done();
 // dublu-tap
 p=await go(async r=>{await new Promise(z=>setTimeout(z,300));r.fulfill(reply('Ich helfe nur.'))});await p.locator('#aiHubTranslateBtn').click();await p.fill('#aiInputText','Merg');await p.locator('#aiTranslateBtn').dblclick();await p.waitForTimeout(1000);
 r=await p.evaluate(()=>loadAiHistory().length);check('dublu-tap pe Tradu = o singura cerere platita',p.n===1,`cereri ${p.n}, intrari istoric ${r}`);await p.done();
 // fara timeout
 p=await go(async()=>{});await p.clock.install();await p.locator('#aiHubTranslateBtn').click();await p.fill('#aiInputText','Merg');await p.locator('#aiTranslateBtn').click();await p.clock.fastForward('10:00');check('server care nu raspunde: renunta dupa un timp',await p.evaluate(()=>aiStatus.textContent!=='Se traduce...'),'dupa 10 min: '+await p.evaluate(()=>aiStatus.textContent));await p.done();
 // Sonnet 5: primul bloc e thinking -> callClaude citeste doar content[0]
 const D='[DE] Er macht mich verächtlich.\n[RO] El ma face usor.';
 p=await go((r,b)=>{ if(b.model==='claude-sonnet-5')return r.fulfill(reply('',{content:[{type:'thinking',thinking:'',signature:'x'},{type:'text',text:'[FIX] mă denigrează'}]}));
   if(/al doilea specialist/.test(b.system))return r.fulfill(reply('#1\n[DE] Er macht mich verächtlich.\n[RO] El [UNCERTAIN]ma face usor[/UNCERTAIN].'));return r.fulfill(reply(D))});
 r=await tr(p);check('escaladarea Sonnet se aplica si cand raspunsul incepe cu bloc thinking',/denigrează/.test(r.res),r.res+' | modele: '+p.bodies.map(b=>b.model).join());await p.done();
 // Arata traducerea de 3 ori
 p=await go((r,b)=>r.fulfill(reply(/traducător expert/.test(b.system)?'1. Merg.':'[TEXT1]\n[DE] Ich gehe.\n[/TEXT1]')));await p.locator('#aiHubExerciseBtn').click();await p.fill('#aiExerciseTheme','casa');await p.locator('#aiExerciseGenerateBtn').click();await p.waitForTimeout(400);for(let i=0;i<3;i++)await p.locator('#aiExerciseRevealBtn').click();
 r=await p.evaluate(()=>loadAiHistory().length);check('„Arata traducerea" apasat de 3 ori = o intrare in istoric',r===1,r);await p.done();
 // marimea imaginii
 p=await go(r=>r.fulfill(reply('x')));await p.locator('#aiHubTranslateBtn').click();const big=await p.evaluate(async()=>{const c=document.createElement('canvas');c.width=4000;c.height=3000;const x=c.getContext('2d'),d=x.createImageData(4000,3000);for(let i=0;i<d.data.length;i++)d.data[i]=i%4===3?255:Math.random()*255;x.putImageData(d,0,0);return c.toDataURL('image/jpeg',.8).split(',')[1]});
 await p.setInputFiles('#aiImageInput',{name:'f.jpg',mimeType:'image/jpeg',buffer:Buffer.from(big,'base64')});await p.waitForTimeout(800);await p.locator('#aiTranslateBtn').click();await p.waitForTimeout(1500);const sz=(p.bodies[0]?.messages[0].content[0].source.data||'').length;check('poza de telefon e micsorata inainte de trimitere',sz<5e6,`trimis ${(sz/1e6).toFixed(1)} MB base64`);await p.done();
 end()})();
