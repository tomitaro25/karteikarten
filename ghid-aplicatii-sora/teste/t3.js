const {open,check,end}=require('./t.js');const fs=require('fs');
(async()=>{const ids=JSON.parse(fs.readFileSync('ids.json'));const ws={};ids.forEach((id,i)=>ws[id]={attempts:3+i,correct:2,streak:i%5,mistakeFlag:i%5===0,lastSeenAt:1.7e12+i});
 const today=new Date(),td=new Date(today-today.getTimezoneOffset()*6e4).toISOString().slice(0,10);
 const ls={wordStats:ws,mistakeIds:ids.slice(0,7),streak:{count:9,lastDate:td},myWords:[{id:'MYWORDS-1',de:'Test',ro:'proba',artikel:'der',level:'MYWORDS',category:''}],prefs:{levels:['VERBS'],direction:'de-ro',mode:'mistakes',normalLevels:['B1','B2']},theme:'dark',fontZoom:'1.2'};
 let p=await open({ls});
 const after=await p.evaluate(()=>['wordStats','mistakeIds','streak','myWords'].map(k=>localStorage['karteikarten_'+k]));
 check('profil v146 identic dupa pornire',JSON.stringify(after.map(JSON.parse))===JSON.stringify([ws,ls.mistakeIds,ls.streak,ls.myWords]));
 check('Verbe vechi -> nivelurile normale',await p.evaluate(()=>[...selectedLevels].join()+practiceMode+selectedDirection)==='B1,B2smartde-ro');
 check('tema+zoom',await p.evaluate(()=>document.documentElement.dataset.theme+document.documentElement.style.fontSize)==='dark19.2px');
 await p.evaluate(()=>{artStats={'A1-0001':{a:4,c:3,s:2,t:5}};writeStored('karteikarten_artStats',artStats);dayLog={'2026-12-01':9};writeStored('karteikarten_days',dayLog)});
 const [d]=await Promise.all([p.waitForEvent('download'),p.evaluate(()=>document.getElementById('backupExportBtn').click())]);await d.saveAs(__dirname+'/out/bk.json');
 const bk=JSON.parse(fs.readFileSync(__dirname+'/out/bk.json'));check('backup are cheile noi',!!bk.data.karteikarten_artStats&&!!bk.data.karteikarten_days);await p.done();
 p=await open({ls:{artStats:{'A1-0001':{a:9,c:1,s:0,t:1}}}});await p.evaluate(()=>{window.confirm=()=>true});
 await p.setInputFiles('#backupFileInput',__dirname+'/out/bk.json');await p.waitForTimeout(1500);await p.waitForSelector('body[data-ready]');
 check('import pe telefon nou',await p.evaluate(()=>Object.keys(wordStats).length+'/'+mistakeIds.length+'/'+currentStreak.count+'/'+JSON.stringify(artStats['A1-0001'])+dayLog['2026-12-01'])===`120/2/9/{"a":9,"c":3,"s":2,"t":5}9`,await p.evaluate(()=>Object.keys(wordStats).length+'/'+mistakeIds.length+'/'+currentStreak.count+'/'+JSON.stringify(artStats)));await p.done();
 delete bk.data.karteikarten_artStats;delete bk.data.karteikarten_days;fs.writeFileSync(__dirname+'/out/bk2.json',JSON.stringify(bk));p=await open();await p.setInputFiles('#backupFileInput',__dirname+'/out/bk2.json');await p.waitForTimeout(1500);await p.waitForSelector('body[data-ready]');check('backup vechi v146',await p.evaluate(()=>Object.keys(wordStats).length)===120);
 await p.done();
 p=await open({q:'?mod=conversatie'});await p.waitForTimeout(400);check('scurtatura fara cheie -> pasi',await p.isVisible('#claudeApiKeyInput'));await p.done();
 p=await open({q:'?mod=conversatie',ls:{claudeApiKey:'sk-ant-x'}});await p.waitForTimeout(400);check('scurtatura cu cheie',await p.isVisible('#cvMainBtn'));check('erori',!p.errs.length,p.errs.join());
 // liste
 await p.evaluate(()=>showAiView('hub'));await p.waitForTimeout(300);check('microfon oprit la iesire',await p.evaluate(()=>__recs.every(r=>!r.on)));await p.done();end()})()
