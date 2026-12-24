const {open,check,end}=require('./t.js');const f=require('ts-fsrs');const fs=require('fs');
const D=864e5;
(async()=>{let p=await open();
 // 1. acelasi rezultat ca biblioteca de referinta, 400 de istorii aleatoare
 const alg=new f.FSRSAlgorithm({enable_short_term:true,request_retention:0.9});
 const seqs=Array.from({length:400},()=>Array.from({length:12},()=>[Math.random()<.2?0:1+Math.floor(Math.random()*40),Math.random()<.8]));
 const mine=await p.evaluate(seqs=>seqs.map(q=>{let m=null;return q.map(([t,ok])=>{const g=ok?3:1;m=m?nextMemory({...m,elapsed:t},ok):{stab:FSRS_W[g-1],diff:startDifficulty(g)};return [m.stab,m.diff,intervalDays(m.stab)]})}),seqs);
 let worst=0;seqs.forEach((q,i)=>{let m=null;q.forEach(([t,ok],j)=>{m=alg.next_state(m,m?t:0,ok?3:1);worst=Math.max(worst,Math.abs(m.stability-mine[i][j][0])/m.stability,Math.abs(m.difficulty-mine[i][j][1]))})});
 check('identic cu ts-fsrs (4800 pasi)',worst<1e-4,worst);
 // 2. utilizator nou
 await p.click('[data-first="A1"]');check('prima runda: 10 noi',await p.evaluate(()=>round.base)===10);
 const play=async(prob=1)=>p.evaluate(prob=>{let n=0;while(!document.body.classList.contains('ended')&&n++<99){const q=roundQuestions[currentIndex],ok=Math.random()<prob;[...document.querySelectorAll('.opt')].find(b=>(decodeURIComponent(b.dataset.value)===q.correct.value)===ok).click();nextQuestion()}},prob);
 await play();check('gata pe azi',/Gata pe azi/.test(await p.innerText('#planNote'))&&(await p.innerText('#restartBtn'))==='Încă o rundă',await p.innerText('#planNote'));
 await p.click('#restartBtn');check('inca o runda: 15',await p.evaluate(()=>round.base)===15);await play();
 await p.click('#exCloseBtn');console.log('buton:',(await p.innerText('#goBtn')).replace('\n',' | '));check('fara erori',!p.errs.length,p.errs.join());await p.done();
 // 3. profil vechi, 900 de cuvinte, fara campuri noi
 const b=await open();const ids=await b.evaluate(()=>BUILTIN.slice(0,900).map(w=>w.id));await b.done();
 const ws={};ids.forEach((id,i)=>ws[id]={attempts:1+i%9,correct:Math.floor((1+i%9)*.7),streak:i%7,mistakeFlag:i%7===0,...(i%5?{lastSeenAt:Date.now()-(i%90)*D}:{})});
 const y=new Date(Date.now()-D),yd=`${y.getFullYear()}-${String(y.getMonth()+1).padStart(2,'0')}-${String(y.getDate()).padStart(2,'0')}`;
 p=await open({ls:{wordStats:ws,prefs:{levels:['A1','A2'],direction:'mixed',mode:'smart'},streak:{count:7,lastDate:yd}}});
 check('profil vechi neschimbat la pornire',await p.evaluate(o=>JSON.stringify(wordStats)===JSON.stringify(o)&&localStorage.karteikarten_wordStats===JSON.stringify(o),ws));
 check('seria 7, neatinsa la deschidere, cu indiciu',(await p.innerText('#streakCount'))==='7'&&await p.isVisible('#streakHint'));
 const pl=await p.evaluate(()=>{const p=planToday();return [p.due.length,p.late.length,p.newLeft]});check('restantele plafonate la 60',pl[0]===60&&pl[1]>0,pl);console.log('buton:',(await p.innerText('#goBtn')).replace('\n',' | '));
 await p.click('#goBtn');check('10 repetari + 5 noi',await p.evaluate(()=>round.questions.filter(q=>wordStats[q.id]).length)===10);await play(.8);
 check('seria 8',await p.evaluate(()=>streakNow())===8);check('continua planul',(await p.innerText('#restartBtn'))==='Continuă planul',await p.innerText('#planNote'));
 let n=1;while((await p.innerText('#restartBtn').catch(()=>''))==='Continuă planul'&&n<12){await p.click('#restartBtn');await play(.8);n++}
 const st=await p.evaluate(()=>{const s=Object.values(wordStats),t=dayNum(Date.now());return [s.filter(x=>x.f0).length,s.filter(x=>x.lastSeenAt&&dayNum(x.lastSeenAt)===t&&!x.f0).length]});check('planul se termina: 10 noi, 60 repetari (plus cele vazute azi inainte)',st[0]===10&&st[1]>=60,st+' in '+n+' runde');
 // 4. setari
 await p.click('#exCloseBtn');await p.click('#practiceBtn');await p.click('[data-new="0"]');await p.reload();await p.waitForSelector('body[data-ready]');check('0 noi pe zi, pastrat',await p.evaluate(()=>newPerDay===0&&document.querySelector('.new-chip.active').dataset.new==='0'));
 await p.click('#practiceBtn');await p.click('[data-mode=random]');check('la intamplare ascunde planul',await p.evaluate(()=>newPerDayBox.hidden)&&/15 cuvinte/.test(await p.evaluate(()=>goBtn.textContent)));await p.click('[data-mode=smart]');
 // 5. lista proprie
 await p.setInputFiles('#fileInput',{name:'lista.csv',mimeType:'text/csv',buffer:Buffer.from('german,romana,artikel\nHaus,casă,das\nBaum,copac,der\nLampe,lampă,die\nrot,roșu,\nblau,albastru,')});await p.waitForFunction(()=>customWords.length===5);
 for(const c of await p.$$('.level-chip.active'))await c.evaluate(e=>e.click());
 await p.reload();await p.waitForSelector('body[data-ready]');check('lista ramane, activa, fara niveluri',await p.evaluate(()=>customWords.length===5&&customActive&&!selectedLevels.size&&activeWords().length===5),await p.evaluate(()=>uploadStatus.textContent));
 await p.evaluate(()=>{document.getElementById('customChip').click()});check('nu ramane fara sursa',await p.evaluate(()=>customActive));
 const [dl]=await Promise.all([p.waitForEvent('download'),p.evaluate(()=>backupExportBtn.click())]);await dl.saveAs(__dirname+'/out/bk4.json');
 const n0=await p.evaluate(()=>Object.keys(wordStats).length);await p.evaluate(()=>removeListBtn.click());check('lista scoasa, progres pastrat, A1 activ',await p.evaluate(()=>!customWords.length&&selectedLevels.has('A1')&&!localStorage.karteikarten_customList)&&n0===await p.evaluate(()=>Object.keys(wordStats).length));
 const ref=await p.evaluate(()=>JSON.stringify(wordStats));check('fara erori',!p.errs.length,p.errs.join());await p.done();
 p=await open();await p.setInputFiles('#backupFileInput',__dirname+'/out/bk4.json');await p.waitForTimeout(1500);await p.waitForSelector('body[data-ready]');
 check('backup: planul si lista trec pe alt telefon',ref===await p.evaluate(()=>JSON.stringify(wordStats))&&await p.evaluate(()=>customWords.length===5));await p.done();end()})()
