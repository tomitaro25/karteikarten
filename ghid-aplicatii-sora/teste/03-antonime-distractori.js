const {open,check,end}=require('./lib');(async()=>{const p=await open();
 const r=await p.evaluate(()=>{const ok={};ANTSYN_ENTRIES.forEach(e=>{const k=e.qtype+'|'+e.word;(ok[k]=ok[k]||new Set()).add(e.answer)});let n=0,bad=0;const ex=new Set();
  for(let k=0;k<20;k++)for(const e of ANTSYN_ENTRIES){const s=ok[e.qtype+'|'+e.word];if(s.size<2)continue;const q=buildAntSynQuestion(e);n++;const w=q.options.filter(o=>o.value!==e.answer&&s.has(o.value));if(w.length){bad++;ex.add(e.qtype+' '+e.word+': corect='+e.answer+', respins='+w[0].value)}}
  return{intrariCuMaiMulteRaspunsuri:ANTSYN_ENTRIES.filter(e=>ok[e.qtype+'|'+e.word].size>1).length,total:ANTSYN_ENTRIES.length,intrebari:n,bad,ex:[...ex].slice(0,4)}});
 check('nicio varianta corecta (din listele proprii) nu e respinsa',r.bad===0,JSON.stringify(r));
 const v=await p.evaluate(()=>{let few=0;for(const e of VERB_ENTRIES){const q=buildVerbQuestion(e);if(new Set(q.options.map(o=>o.value)).size!==4)few++}return few});check('verbe: mereu 4 variante distincte',v===0,v);
 const one=await p.evaluate(()=>{const m=allWordsById();mistakeIds=['x'];practiceMode='smart';selectedLevels=new Set();customActive=true;customWords=[1,2,3,4,5].map(i=>({id:'C-'+i,de:'Wort'+i,ro:i<4?'casa':'masa'+i,artikel:'',level:'Custom'}));selectedDirection='de-ro';buildRound();return roundQuestions.map(q=>q.options.length)});
 check('lista custom mica: mereu 4 variante',one.every(x=>x===4),one.join());
 await p.done();end()})();
