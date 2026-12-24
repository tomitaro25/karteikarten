// 120 de zile simulate: cate raspunsuri pe zi cere planul
const {open,check}=require('./t.js');(async()=>{const p=await open();
for(const [prob,miss] of [[.9,0],[.75,.25]]){const r=await p.evaluate(([prob,miss])=>{const N=Date.now,RD=Date;let off=0;const base=N();window.Date=class extends RD{constructor(...a){a.length?super(...a):super(base+off)}static now(){return base+off}};
 wordStats={};mistakeIds=[];saveStats=()=>{};saveMistakes=()=>{};selectedLevels=new Set(['A1','A2']);const days=[];let maxNew=0;
 for(let d=0;d<120;d++){off=d*864e5;if(Math.random()<miss){days.push(0);continue}let n=0,nw=0;for(let k=0;k<20;k++){const pl=planToday();if(!pl.due.length&&!pl.newLeft)break;refreshUnlockedBands();for(const w of planRound(activeWords(),15)){if(!wordStats[w.id])nw++;recordAnswer(w.id,Math.random()<prob);n++}}days.push(n);maxNew=Math.max(maxNew,nw)}
 window.Date=RD;const av=(a,b)=>Math.round(days.slice(a,b).reduce((x,y)=>x+y)/(b-a));return {prob,z1_7:av(0,7),z8_30:av(7,30),z31_60:av(30,60),z91_120:av(90,120),max:Math.max(...days),maxNew,cuvinte:Object.keys(wordStats).length,dayLogSum:0}},[prob,miss]);console.log(JSON.stringify(r));check('cel mult 10 noi si 70 pe zi',r.maxNew<=10&&r.max<=70)}
await p.done()})()
