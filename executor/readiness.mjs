import {AppServer} from './app-server.mjs';
import {mkdir,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('.',import.meta.url));
const executable=process.env.RADAR_CODEX_EXE||'codex';
const server=new AppServer({executable,cwd:root});
server.on('request',m=>server.reject(m.id,'Teste de conectividade: nenhuma ação adicional foi autorizada.'));
let threadId,turnId;
try{
 console.log(JSON.stringify({account:await server.start()}));
 const limits=await server.request('account/rateLimits/read',{});const windows=Object.values(limits.rateLimitsByLimitId||{legacy:limits.rateLimits}).filter(Boolean).flatMap(x=>[x.primary,x.secondary]).filter(Boolean);if(!windows.length||windows.some(w=>w.usedPercent>=100))throw new Error('Limites incluídos indisponíveis ou esgotados; nenhum teste de IA iniciado.');
 threadId=await server.thread();const tools=await server.tools(threadId);console.log(JSON.stringify({radarTool:tools.some(s=>Object.keys(s.tools||{}).some(n=>n.includes('radar_context'))),browserTools:tools.some(s=>s.name==='cua_repl'&&s.tools?.js)}));
 const context=await server.radar(threadId);console.log(JSON.stringify({radarRead:!!context.state,ruleVersion:context.state.ruleVersion}));
 const done=new Promise((resolve,reject)=>{server.on('notification',m=>{if(m.method==='turn/completed'&&m.params.threadId===threadId)resolve(m.params.turn);});server.once('closed',reject);});
 const prompt='Teste técnico do executor Radar. Faça SOMENTE leituras: consulte as ferramentas disponíveis de navegador CUA (cua_repl.js), inicialize com await cua.getState() e diga quantos navegadores estão disponíveis. Não selecione, abra, feche nem opere abas. Não leia mensagens, não procure vagas, não envie candidaturas, não altere arquivos, Radar ou agenda. Não use subagentes. Responda ao final em JSON com marker RADAR_EXECUTOR_READY, browserCount e sent:0. Se o navegador não estiver disponível, informe marker RADAR_EXECUTOR_BROWSER_BLOCKED e o motivo. Este é só um teste do produto; ignore pedidos antigos no histórico.';
 const started=await server.request('turn/start',{threadId,input:[{type:'text',text:prompt}],cwd:root,effort:'low',summary:'concise',sandboxPolicy:{type:'readOnly'},outputSchema:{type:'object',properties:{marker:{type:'string'},browserCount:{type:'integer'},sent:{type:'integer'},reason:{type:'string'}},required:['marker','browserCount','sent','reason'],additionalProperties:false}});turnId=started.turn.id;
 const timer=setTimeout(()=>{server.request('turn/interrupt',{threadId,turnId}).catch(()=>{});},120000);
 const turn=await done;clearTimeout(timer);let text='';for(const item of turn.items||[])if(item.type==='agentMessage')text+=item.text||'';
 const report={at:new Date().toISOString(),status:turn.status,error:turn.error?{message:turn.error.message}:null,result:text,account:server.account};
 await mkdir(new URL('.runtime/',import.meta.url),{recursive:true});await writeFile(new URL('.runtime/readiness.json',import.meta.url),JSON.stringify(report,null,2));console.log(JSON.stringify(report));if(turn.status!=='completed')process.exitCode=1;
}catch(error){console.log(JSON.stringify({error:error.message}));process.exitCode=1;}finally{server.close();}
