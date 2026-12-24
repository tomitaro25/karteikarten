// importul Excel: versiunea reparata a bibliotecii si fisiere .xlsx / .xls, inclusiv unul stricat
const {open,check,end}=require('./lib');(async()=>{const p=await open();await p.evaluate(()=>openSheet());await p.evaluate(()=>loadXlsxLib());
 const v=await p.evaluate(()=>XLSX.version);check('biblioteca Excel >= 0.20.2',(([a,b,c])=>a>0||b>20||b===20&&c>=2)(v.split('.').map(Number)),v);
 const up=async(name,buffer)=>{await p.setInputFiles('#fileInput',{name,mimeType:'application/octet-stream',buffer});await p.waitForTimeout(500);return p.evaluate(()=>({s:uploadStatus.textContent,w:customWords.map(w=>[w.de,w.ro,w.artikel].join('|')).join(';')}))};
 for(const t of ['xlsx','biff8']){const b=await p.evaluate(t=>{const w=XLSX.utils.book_new();XLSX.utils.book_append_sheet(w,XLSX.utils.aoa_to_sheet([['german','romana','artikel','nivel'],['Tür','ușă','die','A1'],['Bär','urs','der','A1'],['Straße','stradă','die','A1'],['schön '+t,'frumos','','A1']]),'x');return XLSX.write(w,{type:'base64',bookType:t})},t);
  const r=await up('lista.'+(t==='xlsx'?'xlsx':'xls'),Buffer.from(b,'base64'));check(t+': diacriticele si umlautele raman',r.w===`Tür|ușă|die;Bär|urs|der;Straße|stradă|die;schön ${t}|frumos|`,r.s)}
 const inainte=await p.evaluate(()=>customWords.length);const r=await up('stricat.xlsx',Buffer.from('PK\x03\x04 nu este un Excel'));check('fisier stricat: mesaj, lista ramane',/Eroare/.test(r.s)&&await p.evaluate(()=>customWords.length)===inainte,r.s);
 check('fara erori',!p.errs.length,p.errs.join());await p.done();end()})();
