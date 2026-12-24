const {open,check,end}=require('./lib');(async()=>{
 async function seq(tz,times){let s=null,c=[];for(const t of times){const p=await open({ctx:{timezoneId:tz},clock:t,ls:s?{streak:s}:{}});s=await p.evaluate(()=>{recordAnswer('A1-0001',true);return JSON.parse(localStorage.karteikarten_streak)});c.push(s.count);await p.done()}return c}
 let r=await seq('Europe/Berlin',['2026-07-06T00:30:00+02:00','2026-07-07T12:00:00+02:00']);check('Berlin: luni 00:30, marti 12:00 = 2 zile',r[1]===2,r);
 r=await seq('Europe/Berlin',['2026-07-06T12:00:00+02:00','2026-07-07T23:00:00+02:00','2026-07-09T00:30:00+02:00']);check('Berlin: luni, marti, (miercuri lipsa), joi 00:30 = reset la 1',r[2]===1,r);
 r=await seq('Europe/Berlin',['2026-03-28T23:30:00+01:00','2026-03-29T23:30:00+02:00','2026-03-30T12:00:00+02:00']);check('trecerea la ora de vara, amiaza/seara',r[2]===3,r);
 const p=await open({clock:'2026-07-06T20:00:00Z'});await p.clock.fastForward('26:00:00');const x=await p.evaluate(()=>{for(let i=0;i<3;i++)recordAnswer('A1-0001',true);return JSON.parse(localStorage.karteikarten_streak)});check('aplicatie lasata deschisa peste noapte: ziua noua se numara cand exersezi',x.lastDate==='2026-07-07',JSON.stringify(x));
 const y=await (async()=>{const q=await open();const s=await q.evaluate(()=>JSON.parse(localStorage.karteikarten_streak||'{"count":0}').count);await q.done();return s})();check('simpla deschidere, fara exersare, NU creste seria',y===0,y);
 await p.done();end()})();
