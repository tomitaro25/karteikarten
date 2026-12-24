const {open,check,end}=require('./lib');(async()=>{const p=await open();await p.evaluate(()=>openSheet());
 const up=async(name,body)=>{await p.setInputFiles('#fileInput',{name,mimeType:'text/csv',buffer:Buffer.isBuffer(body)?body:Buffer.from(body)});await p.waitForTimeout(150);return p.evaluate(()=>({s:uploadStatus.textContent,n:customWords.length,w:customWords[0]}))};
 const rows=['id,german,romana,artikel,nivel','M1,Tisch,masă,der,A1','M2,gehen,a merge,,A1','M3,Milch,lapte,die,A1','M4,Büro,birou,das,A1'];
 let r=await up('a.csv',rows.join('\r\n'));check('CSV cu virgula, CRLF',r.n===4,r.s);
 r=await up('b.csv','\ufeff'+rows.join('\n'));check('CSV cu BOM',/✓/.test(r.s),r.s);
 r=await up('c.csv',rows.join('\r\n').replace(/,/g,';'));check('CSV cu ; (Excel in setari RO/DE)',/✓/.test(r.s),r.s);
 r=await up('d.csv',Buffer.from(rows.join('\n').replace('masă','masa'),'latin1'));check('CSV ANSI/latin1: umlaut pastrat',!(await p.evaluate(()=>JSON.stringify(customWords))).includes('\ufffd'),await p.evaluate(()=>customWords[3]&&customWords[3].de));
 // doua liste diferite, fara coloana id -> aceleasi ID-uri C-001..
 const l=(a)=>'german,romana\n'+a.map(x=>x+','+x+'-ro').join('\n');
 await up('l1.csv',l(['Apfel','Birne','Kirsche','Pflaume']));await p.evaluate(()=>{for(let i=0;i<5;i++)recordAnswer('C-001',true)});
 r=await up('l2.csv',l(['Hund','Katze','Maus','Pferd']));const s=await p.evaluate(()=>wordStats['C-001']);check('a doua lista nu mosteneste progresul primei',!s||customWords0(r)!=='C-001',`„${r.w.de}" are deja streak ${s&&s.streak}`);
 function customWords0(r){return r.w.id}
 await p.evaluate(()=>recordAnswer('C-002',false));await p.reload();await p.waitForTimeout(400);
 const z=await p.evaluate(()=>({custom:customWords.length,chip:mistakesCount.textContent,mapate:mistakeIds.filter(i=>allWordsById()[i]).length}));check('lista custom supravietuieste repornirii',z.custom>0,JSON.stringify(z));
 // acelasi fisier corectat si reales: input-ul nu e golit
 check('campul de fisier se goleste dupa import (reimport acelasi nume)',await p.evaluate(()=>/value\s*=\s*''/.test(handleFile.toString())));
 // xlsx generat cu biblioteca proprie
 await p.evaluate(()=>loadXlsxLib());const b=await p.evaluate(()=>{const w=XLSX.utils.book_new();XLSX.utils.book_append_sheet(w,XLSX.utils.aoa_to_sheet([['german','romana','artikel'],['Tisch','masă','der'],['Bett','pat','das'],['Tür','ușă','die'],[],['rot','roșu']]),'x');return XLSX.write(w,{type:'base64'})});
 await p.evaluate(()=>openSheet());r=await up('x.xlsx',Buffer.from(b,'base64'));await p.waitForTimeout(400);check('XLSX cu rand gol si articol lipsa',(await p.evaluate(()=>customWords.length))===4,await p.evaluate(()=>uploadStatus.textContent));
 console.log('erori:',p.errs);await p.done();end()})();
