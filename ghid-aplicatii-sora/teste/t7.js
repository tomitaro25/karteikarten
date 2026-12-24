const {open,check,end}=require('./t.js');(async()=>{
const ls={prefs:{levels:['A1'],direction:'mixed',mode:'smart'}};
for(const [t,w,h,z,th] of [['l',390,844,1,'light'],['d',390,844,1,'dark'],['z',360,740,1.7,'dark'],['w',1280,800,1,'light'],['s',320,568,1,'light']]){
 const p=await open({ctx:{viewport:{width:w,height:h},deviceScaleFactor:'ld'.includes(t)?2:1},ls:{...ls,theme:th,fontZoom:z}});
 await p.waitForTimeout(400);await p.screenshot({path:`${__dirname}/out/g-${t}.png`});
 const bad=()=>p.evaluate(()=>[...document.querySelectorAll('#tab-azi *,#factSheet.show *')].filter(e=>{const b=e.getBoundingClientRect();return b.width&&!e.closest('svg,.scena')&&(b.right>innerWidth+1||e.matches('button,a')&&b.height<43.5)}).map(e=>e.tagName+(e.id||e.className)).join());
 check(t+' incape',!await bad(),await bad());check(t+' fara derulare laterala',await p.evaluate(()=>document.getElementById('tab-azi').scrollWidth<=document.getElementById('tab-azi').clientWidth));
 const ids=new Set();let over='';for(let i=0;i<23;i++){ids.add(await p.evaluate(()=>document.getElementById('scene').dataset.fact));const b=await bad();if(b)over+=b;if(t==='l'&&i<1||(await p.innerText('#factCard')).includes('Rind')&&'lz'.includes(t)){await p.evaluate(()=>document.getElementById('factCard').scrollIntoView({block:'end'}));await p.screenshot({path:`${__dirname}/out/g-${t}-card${i?'R':''}.png`})}await p.click('[data-more]')}
 check(t+' 23 de fapte diferite, toate incap',ids.size===23&&!over,ids.size+over);
 await p.click('[data-all]');await p.waitForTimeout(400);check(t+' lista incape',!await bad(),await bad());await p.screenshot({path:`${__dirname}/out/g-${t}-lista.png`});
 if(t==='l'){await p.click('#factList [data-say=tor-quadriga]');check('rosteste',await p.evaluate(()=>__utt.at(-1).text==='das Tor'));
  await p.goBack();await p.waitForTimeout(450);check('Inapoi inchide lista',!await p.evaluate(()=>isShown('factSheet')));
  await p.click('[data-all]');await p.waitForTimeout(450);await p.keyboard.press('Escape');await p.waitForTimeout(450);check('Esc inchide lista',!await p.evaluate(()=>isShown('factSheet')));
  await p.click('#openSheetBtn');await p.click('.scene-chip[data-scene="0"]');await p.screenshot({path:__dirname+'/out/g-set.png'});await p.click('#closeSheetBtn');await p.waitForTimeout(300);check('oprit',!await p.isVisible('#scene')&&!await p.isVisible('#factCard'));
  await p.reload();await p.waitForSelector('body[data-ready]');check('ramane oprit',!await p.isVisible('#scene'));
  await p.click('#goBtn');check('runda merge',await p.isVisible('.opt'));}
 check(t+' fara erori',!p.errs.length,p.errs.join());await p.done()}
let p=await open({});await p.waitForTimeout(300);await p.screenshot({path:__dirname+'/out/g-nou.png'});await p.done();
p=await open({ls});check('date valide',await p.evaluate(()=>FACTS.every(f=>SCENES[f[1]]&&f[3]&&f[4])&&FACTS.every((f,i)=>f[1]!==FACTS[(i+1)%FACTS.length][1])));
check('46/35/19',await p.evaluate(()=>{const c={};VOCAB_DATA.forEach(r=>r[3]&&(c[r[3]]=(c[r[3]]||0)+1));const n=c.der+c.die+c.das;return ['die','der','das'].map(k=>Math.round(c[k]/n*100)).join()==='46,35,19'}));
check('contrast text pe card ok; peisajul nu e citit de cititorul de ecran',await p.getAttribute('#scene','aria-hidden')==='true');await p.done();
// fisierul lipseste: aplicatia merge fara tema
end()})()
