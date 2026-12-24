// ajutoare comune: URL din env APP_URL (implicit copia de proba)
const {chromium}=require('playwright');
const URL=process.env.APP_URL||'http://localhost:8146/index.html';
async function open(o={}){
  const b=await chromium.launch();
  const c=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block',...(o.ctx||{})});
  const p=await c.newPage(); p.errs=[]; p.on('pageerror',e=>p.errs.push(e.message)); p.on('dialog',d=>d.accept());
  await c.route('**api.anthropic.com/**',r=>r.abort());
  if(o.clock) await p.clock.install({time:new Date(o.clock)});
  if(o.ls) await c.addInitScript(ls=>{ if(sessionStorage.__s) return; sessionStorage.__s=1; for(const k in ls) localStorage.setItem('karteikarten_'+k, typeof ls[k]==='string'?ls[k]:JSON.stringify(ls[k])); },o.ls);
  if(o.init) await c.addInitScript(o.init);
  await p.goto(URL); if(o.noWait) await p.waitForTimeout(700); else await p.waitForSelector('body[data-ready]',{timeout:8000});
  await p.evaluate(()=>{window.openAiSheet=()=>{if(!exScreen.hidden)closeExercise();showTab('vorbeste')}}).catch(()=>{});
  p.done=()=>b.close(); return p;
}
// recunoastere + sinteza vocala false, controlabile din test (window.__recs, window.__utt)
const SPEECH=()=>{
  window.__recs=[]; window.__utt=[];
  window.SpeechRecognition=window.webkitSpeechRecognition=class{constructor(){__recs.push(this)}
    start(){this.on=1} stop(){this.on=0;setTimeout(()=>this.onend&&this.onend(),5)} abort(){this.on=0;setTimeout(()=>this.onend&&this.onend(),5)}
    say(t){const r=[{transcript:t,confidence:.9}];r.isFinal=true;this.onresult({results:[r]})}
    fail(e){this.on=0;this.onerror({error:e});this.onend()}};
  const s=window.speechSynthesis; s.speak=u=>__utt.push(u); s.cancel=()=>{};
};
const KEY={claudeApiKey:'sk-ant-test'};
const reply=(text,extra={})=>({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({content:[{type:'text',text}],stop_reason:'end_turn',...extra})});
let fails=0; const check=(n,ok,info='')=>{ if(!ok)fails++; console.log((ok?'OK   ':'BUG  ')+n+(info!==''?'  -> '+info:'')); };
process.on('unhandledRejection',e=>{console.log('ESEC SCRIPT',e.message.slice(0,300));process.exit(2)});
module.exports={open,SPEECH,KEY,reply,check,end:()=>{process.exitCode=fails?1:0}};
