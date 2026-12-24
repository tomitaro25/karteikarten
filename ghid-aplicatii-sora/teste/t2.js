const {open,check,end}=require('./t.js');const fs=require('fs');
(async()=>{let p=await open({ls:{prefs:{levels:['A1','B1'],direction:'mixed',mode:'smart'}}});
 fs.writeFileSync(__dirname+'/out/nums.json',JSON.stringify(await p.evaluate(()=>Array.from({length:1000},(_,i)=>deNumber(i)))));
 fs.writeFileSync(__dirname+'/out/ord.json',JSON.stringify(await p.evaluate(()=>Array.from({length:31},(_,i)=>deOrdinal(i+1)))));
 const T=await p.evaluate(()=>[1,7,11,12].map(h=>[0,5,10,15,20,25,30,35,40,45,50,55].map(m=>h+':'+m+' '+deTime(h,m)).join('; ')));console.log(T[1]);console.log(T[3]);console.log(T[0].slice(0,60),'|',T[2].split('; ')[6]);
 const bad=await p.evaluate(()=>{const b=[];for(let i=0;i<1500;i++)for(const q of buildNumQuestions()){if(q.options.length!==4||new Set(q.options).size!==4||!q.options.includes(q.correct.value)||/undefined|NaN/.test(q.say+q.options.join()))b.push(q)}return b.slice(0,3)});check('22.500 intrebari cu 4 variante distincte',!bad.length,JSON.stringify(bad));
 // acelasi text rostit => acelasi raspuns
 const amb=await p.evaluate(()=>{const m={},b=[];for(let i=0;i<3000;i++)for(const q of buildNumQuestions()){if(m[q.say]&&m[q.say]!==q.correct.value)b.push(q.say);m[q.say]=q.correct.value}return b.slice(0,5)});check('fara raspuns ambiguu',!amb.length,amb.join());
 const R=await p.evaluate(()=>getArtNouns().map(w=>[w.level,w.artikel+' '+w.de,artRule(w)]).filter(x=>x[2]));
 const all=await p.evaluate(()=>getArtNouns().length);console.log('substantive',all,'cu regula',R.length);fs.writeFileSync(__dirname+'/out/rules.txt',R.map(x=>x.join('\t')).join('\n'));
 // art: istoric separat
 await p.click('#artBtn');const b0=await p.evaluate(()=>JSON.stringify(wordStats));for(let i=0;i<4;i++){await p.click('.art-btn.der');await p.click('#nextBtnBottom')}
 check('istoric separat',b0===await p.evaluate(()=>JSON.stringify(wordStats))&&Object.keys(JSON.parse(await p.evaluate(()=>localStorage.karteikarten_artStats))).length===4);
 check('niveluri respectate',await p.evaluate(()=>round.questions.every(q=>['A1','B1'].includes(q.word.level))));
 await p.click('#exCloseBtn');await p.click('#numBtn');await p.waitForTimeout(400);check('rosteste singur',await p.evaluate(()=>__utt.at(-1).text===roundQuestions[0].say));await p.click('#slowBtn');check('mai rar',await p.evaluate(()=>__utt.at(-1).rate<0.7&&speechRate===1));
 await p.click('#showTextBtn');check('text',await p.evaluate(()=>numText.textContent===roundQuestions[0].say));await p.click('.opt');await p.click('#nextBtnBottom');check('fara statistici num',await p.evaluate(()=>!wordStats.num));
 check('erori',!p.errs.length,p.errs.join());await p.done();
 p=await open({voice:false});await p.click('#numBtn');check('fara voce: text vizibil',(await p.innerText('#numText')).length>2&&!await p.$('#listenBtn'));await p.done();end()})()
