const {open,SPEECH,check,end}=require('./lib');(async()=>{
 let p=await open({init:SPEECH,ls:{prefs:{levels:['A1'],direction:'ro-de',mode:'smart',normalLevels:['A1']}}});
 await p.evaluate(()=>openExercise('normal'));await p.locator('.opt').first().dblclick();check('dublu-tap pe varianta: un singur raspuns',await p.evaluate(()=>Object.values(wordStats).reduce((a,s)=>a+s.attempts,0))===1);
 const n=await p.locator('.opt .speak-btn').count();await p.waitForTimeout(400);await p.locator('.opt button.speak-btn').nth(1).click({timeout:1500}).catch(()=>{});
 const bb=await p.locator('.opt button.speak-btn').nth(1).boundingBox();await p.mouse.click(bb.x+bb.width/2,bb.y+bb.height/2);const u=await p.evaluate(()=>__utt.length);check('🔊 de pe variante merge dupa raspuns (buton in buton dezactivat)',u>0,`iconite ${n}, rostiri ${u}`);
 const i0=await p.evaluate(()=>currentIndex);await p.locator('#nextBtnBottom').dblclick();check('dublu-tap pe Urmatoarea nu sare o intrebare',await p.evaluate(()=>currentIndex)===i0+1,'index '+i0+' -> '+await p.evaluate(()=>currentIndex));
 await p.locator('#skipBtn').click();await p.done();
 // tastatura
 p=await open({init:SPEECH,ls:{prefs:{levels:['A1'],normalLevels:['A1']}}});await p.evaluate(()=>{pmSource='random';openPairMatchBtn.click()});await p.waitForTimeout(400);await p.locator('.pm-left-box').first().focus();await p.keyboard.press('Enter');check('Cuvinte in pereche: merge cu tastatura (Enter)',await p.evaluate(()=>!!pmSelectedLeftId));await p.done();
 p=await open();await p.evaluate(()=>{openSheet();wordListReturnTo='main';});await p.evaluate(()=>{["schön","Tür"].forEach(d=>{const w=BUILTIN.find(x=>x.de===d);recordAnswer(w.id,true)});openWordListSheet('browse')});await p.fill('#wordListSearchInput','schon');const k=await p.locator('.word-list-row').count();check('lista cuvintelor: „schon" gaseste „schön" (ca la cautarea principala)',k>0,k);await p.done();
 p=await open();await p.fill('#wordSearchInput','xqz <img src=x>').catch(()=>{});await p.evaluate(()=>{openSheet();renderAddWordPrompt('a <b id=inj>x</b>','ro')});check('textul cautat e afisat ca text, nu ca HTML',await p.locator('#inj').count()===0);await p.done();
 end()})();
