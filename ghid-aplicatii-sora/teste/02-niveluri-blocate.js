// utilizator care alege doar B1 (sau A2): cate cuvinte DIFERITE vede in 10 runde de 15 (raspunde corect)?
const {open,check,end}=require('./lib');(async()=>{
 for(const lv of [['A1'],['A2'],['B1'],['B2'],['B1','B2'],['EXT']]){
  const p=await open({ls:{prefs:{levels:lv,direction:'de-ro',mode:'smart',normalLevels:lv}}});
  const r=await p.evaluate(()=>{const seen=new Set();const per=[];for(let k=0;k<10;k++){ if(k)buildRound(); let nw=0; for(const q of roundQuestions){ if(!seen.has(q.id))nw++; seen.add(q.id); recordAnswer(q.id,true);} per.push(nw);} return {distincte:seen.size,noiPeRunda:per.join(','),benzi:unlockedBandCount}});
  check(lv.join('+')+': cuvinte noi apar in rundele 2-4', r.noiPeRunda.split(',').slice(1,4).reduce((a,b)=>a+ +b,0)>=15, JSON.stringify(r)); await p.done(); }
 end()})();
