const {open,check,end}=require('./lib');(async()=>{
 const st=ids=>Object.fromEntries(ids.map(i=>[i,{attempts:1,correct:0,streak:0,mistakeFlag:true,lastSeenAt:1}]));
 for(const [n,ids] of [['5 greseli la verbe/antonime',['VERB-PR-0-0','VERB-PR-1-0','VERB-PF-2-1','ANTSYN-ANT-0-A','ANTSYN-ANT-1-A']],['3 greseli vocab',['A1-0001','A1-0002','A1-0003']],['0 greseli',[]],['4 greseli vocab',['A1-0010','A1-0011','A1-0012','A1-0013']]]){
  const p=await open({ls:{mistakeIds:ids,wordStats:st(ids),prefs:{levels:['A1'],direction:'mixed',mode:'mistakes',normalLevels:['A1']}}});
  await p.evaluate(()=>{if(mistakeIds.length)openExercise('mistakes');else openExercise('mistakes')});const r=await p.evaluate(()=>({chip:mistakesCount.textContent,pool:wordsFor('mistakes').length,card:card.innerText.slice(0,70).replace(/\n/g,' '),opts:document.querySelectorAll('.opt').length}));
  check(n+' pot fi exersate', ids.length===0||r.opts===4, JSON.stringify(r)); await p.done();
 }
 // custom + greseli: variante insuficiente cand grupul e mic si amestecat
 end()})();
