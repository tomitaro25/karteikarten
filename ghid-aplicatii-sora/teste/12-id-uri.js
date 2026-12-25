// progresul de pe ID-urile scoase trece pe cuvantul ramas, o singura data
const {open,check,end}=require('./lib');(async()=>{
 const o=(a,c,t,f)=>({attempts:a,correct:c,streak:c?2:0,mistakeFlag:!!f,lastSeenAt:t});
 const p=await open({ls:{wordStats:{'A1-0518':o(5,4,200),'A1-0122':o(2,1,100),'EXT-0891':o(3,0,50,1),'EXT-1361':o(1,1,5)},mistakeIds:['EXT-0891']}});
 const v=await p.evaluate(()=>{const ids=new Set(BUILTIN.map(w=>w.id)),e=Object.entries(MOVED_WORD_IDS);return {n:e.length,rau:e.filter(([a,b])=>ids.has(a)||!ids.has(b)).map(String)}});
 check('fiecare ID vechi duce la un cuvant existent',v.n===176&&!v.rau.length,v.n+' '+v.rau.join());
 const r=await p.evaluate(()=>({s:wordStats,m:mistakeIds,foto:BUILTIN.find(w=>w.id===MOVED_WORD_IDS['EXT-0891']).de,f:MOVED_WORD_IDS['EXT-0891']}));
 check('dublura „Tag”: se pastreaza progresul cel mai bun',!r.s['A1-0518']&&r.s['A1-0122'].attempts===5&&r.s['A1-0122'].correct===4,JSON.stringify(r.s['A1-0122']));
 check('„Photographie” -> „Fotografie”, cu tot cu greseala',r.foto==='Fotografie'&&r.s[r.f].attempts===3&&r.m.join()===r.f,r.m.join());
 check('cuvantul scos de tot nu strica nimic',!!r.s['EXT-1361']&&await p.innerText('#mistakesCount')==='1');
 await p.reload();await p.waitForSelector('body[data-ready]');check('a doua pornire nu mai schimba nimic',JSON.stringify(await p.evaluate(()=>wordStats))===JSON.stringify(r.s));
 check('fara erori',!p.errs.length,p.errs.join());await p.done();end()})();
