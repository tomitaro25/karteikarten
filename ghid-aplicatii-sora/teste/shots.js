const {open}=require('./t.js');const fs=require('fs');
(async()=>{const [w,h,theme,zoom,tag]=process.argv.slice(2);
const now=Date.now(),ids=JSON.parse(fs.readFileSync(__dirname+'/ids.json'));const ws={},days={};ids.forEach((id,i)=>ws[id]={attempts:3+i%4,correct:2,streak:i%5?i%5:0,mistakeFlag:i%5===0,lastSeenAt:now-864e5});
[12,30,0,45,15,22,8].forEach((v,i)=>{const d=new Date(now-(6-i)*864e5);days[d.toISOString().slice(0,10)]=v});
const p=await open({ctx:{viewport:{width:+w,height:+h}},ls:{theme,fontZoom:zoom,wordStats:ws,mistakeIds:ids.filter((_,i)=>i%5===0),streak:{count:12,lastDate:new Date().toISOString().slice(0,10)},prefs:{levels:['A1','A2'],direction:'ro-de',mode:'smart'},days,lastBackupAt:new Date().toISOString(),engaged:'0'}});
const S=async n=>{await p.waitForTimeout(260);await p.screenshot({path:`${__dirname}/out/${tag}-${n}.png`});
 const o=await p.evaluate(()=>{const r=[],V=e=>{const b=e.getBoundingClientRect();return b.width&&b.height&&getComputedStyle(e).visibility!=='hidden'&&!e.closest('[inert],[hidden]')&&b.left<innerWidth&&b.right>0};
  document.querySelectorAll('*').forEach(e=>{if(!V(e)||e.closest('svg'))return;const b=e.getBoundingClientRect();if(b.right>innerWidth+1||b.left<-1)r.push('LAT '+e.tagName+'.'+e.className+Math.round(b.right))});
  document.querySelectorAll('button,.chip,a,select,summary,input:not([type=file])').forEach(e=>{if(!V(e))return;const b=e.getBoundingClientRect();if((b.height<43.5||b.width<39)&&!(e.tagName==='A'&&!e.className))r.push('MIC '+(e.id||e.className)+' '+Math.round(b.width)+'x'+Math.round(b.height))});return [...new Set(r)].slice(0,6)});
 if(o.length)console.log(tag,n,o.join(' | '))};
fs.mkdirSync(__dirname+'/out',{recursive:true});
await S('azi');for(const t of ['cuvinte','vorbeste','progres']){await p.click(`[data-tab=${t}]`);await S(t)}
await p.click('[data-tab=cuvinte]');await p.fill('#wordSearchInput','kranken');await S('cauta');await p.click('#openWordListBrowseBtn');await S('lista');await p.click('#closeWordListSheetBtn');
await p.click('[data-tab=vorbeste]');await p.waitForTimeout(250);await p.click('#aiHubConversationBtn');await S('cheie');await p.click('#aiHeaderBackBtn');await p.waitForTimeout(250);
await p.evaluate(()=>localStorage.setItem('karteikarten_claudeApiKey','sk-ant-x'));for(const [b,n] of [['Conversation','conv'],['Translate','trad'],['NewWords','noi'],['History','ist'],['Exercise','exai']]){await p.click('#aiHub'+b+'Btn');await S(n);await p.click('#aiHeaderBackBtn');await p.waitForTimeout(250)}
await p.click('[data-tab=azi]');await p.click('#openSheetBtn');await S('setari');await p.click('#closeSheetBtn');await p.waitForTimeout(250);
await p.click('#practiceBtn');await S('ce');await p.click('#closePracticeBtn');await p.waitForTimeout(250);
await p.click('#openPairMatchBtn');await S('perechi');await p.click('#closePairMatchSheetBtn');await p.waitForTimeout(250);
await p.click('#goBtn');await S('ex');await p.click('#exScreen .aa-open');await S('aa');await p.click('#aaCloseBtn');await p.waitForTimeout(250);
const ans=async ok=>p.evaluate(ok=>{const q=roundQuestions[currentIndex];const b=[...document.querySelectorAll('.opt')].find(b=>(decodeURIComponent(b.dataset.value)===q.correct.value)===ok);b.click()},ok);
await ans(false);await S('gresit');await p.click('#nextBtnBottom');await ans(true);await S('corect');await p.click('#nextBtnBottom');
for(let i=0;i<40&&await p.evaluate(()=>!document.body.classList.contains('ended'));i++){await ans(i!==3);await p.click('#nextBtnBottom')}await S('final');
await p.click('#exCloseBtn');await p.click('#artBtn');await S('art');await p.click('.art-btn.die');await S('art2');await p.click('#exCloseBtn');await p.click('#numBtn');await S('num');await p.click('.opt');await S('num2');
if(p.errs.length)console.log(tag,'ERORI',p.errs);await p.done()})()
