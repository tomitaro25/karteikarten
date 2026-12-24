const {open,check,end}=require('./lib');(async()=>{
 const p=await open({ls:{prefs:{levels:['A1'],direction:'mixed',mode:'smart'}}});const w=()=>p.waitForTimeout(700);
 const back=async()=>{await p.goBack().catch(()=>{});await w()};
 const st=()=>p.evaluate(()=>({d:navDepth(),n:navPushed,url:location.href.slice(0,30)}));
 await p.click('#openSheetBtn');await w();await back();let r=await st();check('Inapoi inchide Setarile',r.d===0&&/localhost/.test(r.url),JSON.stringify(r));
 await p.click('[data-tab=cuvinte]');await w();await p.click('#openWordListBrowseBtn');await w();r=await st();check('lista = 2 niveluri',r.d===2&&r.n===2,JSON.stringify(r));
 await back();r=await st();check('Inapoi: lista -> Cuvinte',r.d===1&&r.n===1,JSON.stringify(r));await back();r=await st();check('Inapoi: Cuvinte -> card',r.d===0&&r.n===0,JSON.stringify(r));
 await p.click('#openSheetBtn');await w();await p.click('#closeSheetBtn');await w();r=await st();check('← curata istoricul',r.n===0&&r.d===0,JSON.stringify(r));
 await p.click('#openSheetBtn');await w();await p.keyboard.press('Escape');await w();r=await st();check('Esc inchide',r.n===0&&r.d===0,JSON.stringify(r));
 await p.click('[data-tab=vorbeste]');await w();await p.evaluate(()=>aiHubVoicePartnerBtn.click());await w();r=await st();check('AI modul = 2',r.n===2);await back();await back();r=await st();check('AI: 2x Inapoi -> card',r.d===0&&r.n===0,JSON.stringify(r));
 // tastatura
 const f=await p.evaluate(()=>[...document.querySelectorAll('button,a,input,select,textarea,[tabindex="0"]')].filter(e=>e.closest('.sheet')&&!e.closest('[inert]')).length);check('panouri inchise fara focus',f===0,f);
 await p.click('#practiceBtn');await w();await p.focus('.level-chip[data-level="A2"]');await p.keyboard.press('Enter');check('nivel de la tastatura',await p.evaluate(()=>selectedLevels.has('A2')&&document.querySelector('.level-chip[data-level="A2"]').getAttribute('aria-pressed')==='true'));
 await p.keyboard.press('Escape');await w();
 await p.click('#goBtn');await p.focus('.opt');await p.keyboard.press('Enter');await p.waitForTimeout(200);check('focus pe Urmatoarea',await p.evaluate(()=>document.activeElement.id)==='nextBtnBottom');await p.keyboard.press('Enter');check('avanseaza 1',await p.evaluate(()=>currentIndex)===1);
 // variantele nu sar
 await p.evaluate(()=>{selectedDirection='ro-de';buildRound()});const pos=()=>p.evaluate(()=>[...document.querySelectorAll('.opt')].map(e=>Math.round(e.getBoundingClientRect().top)).join());const a=await pos();await p.locator('.opt').first().click();check('variantele nu se muta',a===await pos(),a);
 // runda intreaga
 for(let i=0;i<60;i++){const b=p.locator('.opt:not([aria-disabled])').first();if(await b.count())await b.click({position:{x:20,y:20}});if(await p.locator('#restartBtn').count())break;await p.locator('#nextBtnBottom').click();await p.waitForTimeout(30)}
 check('runda se termina',await p.locator('#restartBtn').count()===1);check('fara erori de pagina',!p.errs.length,p.errs.join());
 // tema
 await p.click('#exCloseBtn');await p.click('#openSheetBtn');await w();r=await p.evaluate(()=>[...document.querySelectorAll('.theme-chip')].map(c=>getComputedStyle(c).backgroundColor));check('butoanele de tema difera',r[0]!==r[1],r.join());
 await p.done();end()})()
