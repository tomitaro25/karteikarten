const {open,check,end}=require('./t.js');
const ans=(p,ok)=>p.evaluate(ok=>{const q=roundQuestions[currentIndex];const b=[...document.querySelectorAll('.opt,.art-btn')].find(b=>((b.dataset.art||decodeURIComponent(b.dataset.value))===q.correct.value)===ok);b.click();return q.key},ok);
(async()=>{
 let p=await open();
 check('utilizator nou: alegere simpla',await p.isVisible('#firstPick')&&!await p.isVisible('#goBtn'));
 await p.evaluate(()=>{newPerDay=999});await p.click('[data-first="A1,A2"]');check('porneste A1+A2',await p.evaluate(()=>[...selectedLevels].join())==='A1,A2'&&await p.isVisible('#exScreen'));
 const id=await p.evaluate(()=>roundQuestions[0].id);
 await ans(p,false);let pos=await p.evaluate(()=>roundQuestions.findIndex((q,i)=>i&&q.key===0));check('greseala revine dupa 3-5',pos>=4&&pos<=6,pos);
 await p.click('#nextBtnBottom');for(let i=1;i<pos;i++){await ans(p,true);await p.click('#nextBtnBottom')}
 check('eticheta Reluare',await p.isVisible('.retry-tag'));await ans(p,true);
 let st=await p.evaluate(id=>[wordStats[id].attempts,wordStats[id].streak,mistakeIds.includes(id)],id);check('reluarea nu schimba statistica',st.join()==='1,0,true',st);
 await p.click('#nextBtnBottom');
 // inchidere si continuare
 const cur=await p.evaluate(()=>roundQuestions[currentIndex].id);await p.click('#exCloseBtn');check('continua runda',/Continuă/.test(await p.innerText('#goBtn')),await p.innerText('#goBtn'));
 await p.click('#artBtn');await ans(p,true);await p.click('#exCloseBtn');await p.click('#goBtn');check('aceeasi intrebare dupa alt exercitiu',cur===await p.evaluate(()=>roundQuestions[currentIndex].id));
 let n=0;while(await p.evaluate(()=>!document.body.classList.contains('ended'))&&n++<40){if(n===2){await p.click('#skipBtn');continue}await ans(p,true);await p.click('#nextBtnBottom')}
 check('scor runda 13 din 15 (1 gresit, 1 sarit)',(await p.innerText('.score-big'))==='13 din 15',await p.innerText('.score-big'));
 check('total raspunsuri in statistica 14',await p.evaluate(()=>Object.values(wordStats).reduce((a,s)=>a+s.attempts,0))===14);
 await p.click('.end-screen [data-say]');check('audio greseala',await p.evaluate(()=>__utt.length>0));
 await p.click('#repeatBtn');check('repeta 1',await p.evaluate(()=>roundQuestions.length)===1);await ans(p,true);await p.click('#nextBtnBottom');
 check('repetarea nu umfla',await p.evaluate(()=>Object.values(wordStats).reduce((a,s)=>a+s.attempts,0))===14);
 await p.click('#restartBtn');check('runda noua normala 15',await p.evaluate(()=>round.kind+round.base)==='normal15');
 // 3 greseli la rand pe acelasi cuvant nu blocheaza runda
 n=0;while(await p.evaluate(()=>!document.body.classList.contains('ended'))&&n++<80){await ans(p,false);await p.click('#nextBtnBottom')}check('toate gresite: se termina',n===45,n);check('0 din 15',(await p.innerText('.score-big'))==='0 din 15');
 // inapoi
 await p.waitForTimeout(450);await p.goBack();await p.waitForTimeout(450);check('Inapoi din exercitiu -> Azi',await p.isVisible('#home')&&!await p.isVisible('#exScreen'));
 check('numar greseli pe Azi',+await p.innerText('#mistakesCount')>=15);
 await p.click('[data-tab=vorbeste]');await p.waitForTimeout(400);await p.click('#aiHubTranslateBtn');await p.waitForTimeout(450);check('fara cheie -> pasi',await p.isVisible('#claudeApiKeyInput'));
 await p.goBack();await p.waitForTimeout(450);check('Inapoi -> fila Vorbeste',!await p.isVisible('#claudeApiKeyInput')&&await p.isVisible('#aiHubView'));await p.goBack();await p.waitForTimeout(450);check('Inapoi -> Azi',await p.isVisible('#tab-azi'));
 await p.click('#goBtn');await p.click('#exScreen .aa-open');await p.waitForTimeout(450);await p.goBack();await p.waitForTimeout(450);check('Inapoi inchide doar Aa',await p.isVisible('#exScreen')&&!await p.evaluate(()=>isShown('aaSheet')));
 // tastatura
 await p.keyboard.press('2');check('tasta 2 raspunde',await p.evaluate(()=>round.answered));const ci=await p.evaluate(()=>currentIndex);await p.keyboard.press('Enter');check('Enter trece',await p.evaluate(()=>currentIndex)===ci+1);await p.keyboard.press('Escape');check('Esc inchide',await p.isVisible('#home'));
 // verbe, antonime, greseli, cuvintele mele
 for(const [b,k] of [['verb','VERBS'],['antsyn','ANTSYN']]){await p.click(`#${b}Btn`);check(k,await p.evaluate(k=>round.questions.every(q=>q.word.level===k),k));await ans(p,false);await p.click('#exCloseBtn')}
 check('nivelurile raman',await p.evaluate(()=>[...selectedLevels].join())==='A1,A2');
 await p.click('#mistakesBtn');check('runda greseli',await p.evaluate(()=>round.kind)==='mistakes');await p.click('#exCloseBtn');
 await p.click('[data-tab=cuvinte]');await p.fill('#wordSearchInput','xqzq');await p.waitForSelector('#addWordDe');await p.fill('#addWordDe','Xqzq');await p.click('#submitAddWordBtn');check('cuvant adaugat',(await p.innerText('#myWordsCount'))==='1');await p.click('#myWordsBtn');check('exersez cuvantul meu',await p.evaluate(()=>round.kind==='mywords'&&round.base===1&&document.querySelectorAll('.opt').length===4));
 check('fara erori',!p.errs.length,p.errs.join());await p.done();end()})()
