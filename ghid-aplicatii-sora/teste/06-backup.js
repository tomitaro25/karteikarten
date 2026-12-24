const {open,check,end}=require('./lib');(async()=>{
 const ws={'A1-0001':{attempts:10,correct:8,streak:5,mistakeFlag:false,lastSeenAt:200}};
 const imp=(d)=>({name:'b.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({_app:'Karteikarten',_exportedAt:'2026-01-01',data:Object.fromEntries(Object.entries(d).map(([k,v])=>['karteikarten_'+k,typeof v==='string'?v:JSON.stringify(v)]))}))});
 let p=await open({ls:{wordStats:ws,mistakeIds:[]}});
 for(let i=0;i<2;i++){await p.setInputFiles('#backupFileInput',imp({wordStats:ws}));await p.waitForTimeout(1500);await p.waitForSelector('body[data-ready]')}
 let r=await p.evaluate(()=>wordStats['A1-0001'].attempts);check('acelasi backup importat de 2 ori nu umfla statistica',r===10,'attempts 10 -> '+r);
 await p.setInputFiles('#backupFileInput',imp({wordStats:{'A1-0001':{attempts:1,correct:0,streak:0,mistakeFlag:true,lastSeenAt:100}},mistakeIds:['A1-0001']}));await p.waitForTimeout(1500);await p.waitForSelector('body[data-ready]');
 r=await p.evaluate(()=>({m:mistakeIds,flag:wordStats['A1-0001'].mistakeFlag}));check('greseala rezolvata intre timp nu reapare in „Doar greseli"',r.m.length===0,JSON.stringify(r));await p.done();
 p=await open();await p.setInputFiles('#backupFileInput',imp({prefs:{levels:['B1','B2'],direction:'ro-de',mode:'random',normalLevels:['B1','B2']},wordStats:ws}));await p.waitForTimeout(1500);await p.waitForSelector('body[data-ready]');
 r=await p.evaluate(()=>[...selectedLevels].join());check('telefon nou: nivelurile din backup se restaureaza (codul de la 3881 o promite)',r==='B1,B2',r);await p.done();
 // cota plina la import: mesaj de succes fals
 p=await open();await p.evaluate(()=>{const o=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k==='karteikarten_wordStats')throw new DOMException('q','QuotaExceededError');return o.call(this,k,v)}});
 await p.setInputFiles('#backupFileInput',imp({wordStats:ws}));await p.waitForTimeout(300);r=await p.evaluate(()=>backupStatus.textContent);check('import esuat (cota plina) e semnalat',!/combinat/i.test(r),r);
 await p.done();
 p=await open();r=await p.evaluate(()=>['aiHistory','convPrefs','theme','fontZoom','speechRate'].filter(k=>!BACKUP_KEYS.includes('karteikarten_'+k)));console.log('INFO chei neincluse in backup:',r.join());await p.done();end()})();
