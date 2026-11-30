import {spawn} from 'node:child_process';
import {createInterface} from 'node:readline';
const executable=process.env.RADAR_CODEX_EXE||'codex';
const environment={...process.env};delete environment.OPENAI_API_KEY;
const child=spawn(executable,['app-server','--listen','stdio://','-c','forced_login_method="chatgpt"'],{cwd:process.cwd(),env:environment,windowsHide:true,stdio:['pipe','pipe','pipe']});
const pending=new Map();let sequence=0;
const lines=createInterface({input:child.stdout});
lines.on('line',line=>{let value;try{value=JSON.parse(line);}catch{return;}if(value.id!=null&&pending.has(value.id)){const {resolve,reject,timer}=pending.get(value.id);clearTimeout(timer);pending.delete(value.id);if(value.error)reject(new Error(value.error.message));else resolve(value.result);}else if(value.id!=null){child.stdin.write(JSON.stringify({id:value.id,error:{code:-32601,message:'Read-only probe does not approve actions'}})+'\n');}});
child.stderr.on('data',()=>{});
function request(method,params={}){return new Promise((resolve,reject)=>{const id=++sequence;const timer=setTimeout(()=>{pending.delete(id);reject(new Error(method+' timed out'));},45000);pending.set(id,{resolve,reject,timer});child.stdin.write(JSON.stringify({id,method,params})+'\n');});}
try{
 const init=await request('initialize',{clientInfo:{name:'radar_profissional_probe',title:'Radar Profissional readiness',version:'1.0.0'},capabilities:{experimentalApi:true}});child.stdin.write(JSON.stringify({method:'initialized'})+'\n');
 const account=await request('account/read',{refreshToken:false});
 console.log(JSON.stringify({stage:'account',type:account.account?.type,plan:account.account?.planType,requiresOpenaiAuth:account.requiresOpenaiAuth}));
 const configuration=await request('config/read',{includeLayers:false});console.log(JSON.stringify({stage:'config',model:configuration.config?.model,provider:configuration.config?.model_provider,mcpServers:Object.keys(configuration.config?.mcp_servers||{})}));
 const servers=await request('mcpServerStatus/list',{limit:100,detail:'toolsAndAuthOnly'});
 console.log(JSON.stringify({stage:'tools',servers:(servers.data||[]).map(s=>({name:s.name,authStatus:s.authStatus,toolCount:Object.keys(s.tools||{}).length,relatedTools:Object.keys(s.tools||{}).filter(n=>/radar|browser|cua|computer/i.test(n))})),nextCursor:servers.nextCursor}));
 const thread=await request('thread/start',{cwd:process.cwd(),ephemeral:true,approvalPolicy:'on-request',sandbox:'read-only'});const threadId=thread.thread.id;
 const radar=await request('mcpServer/tool/call',{threadId,server:'codex_apps',tool:(process.env.RADAR_TOOL_PREFIX||'radar_profissional')+'.radar_context',arguments:{}});
 let context=radar.structuredContent;for(const c of radar.content||[]){if(!context&&c.type==='text'){try{context=JSON.parse(c.text);}catch{}}}console.log(JSON.stringify({stage:'radar',ok:!!context?.state,ruleVersion:context?.state?.ruleVersion,hasActiveLease:!!context?.state?.agent?.lease}));
 const cua=servers.data.find(s=>s.name==='cua_repl');console.log(JSON.stringify({stage:'cuaSchema',tools:Object.entries(cua?.tools||{}).map(([k,v])=>({name:k,input:v.inputSchema}))}));
 const jsName=Object.keys(cua?.tools||{}).find(n=>n==='js'||n.endsWith('.js'));
 if(jsName){const inventory=await request('mcpServer/tool/call',{threadId,server:'cua_repl',tool:jsName,arguments:{code:'await cua.getState();',title:'Validar disponibilidade do navegador sem operar abas'}});console.log(JSON.stringify({stage:'cuaRead',isError:inventory.isError,blocks:inventory.content?.map(c=>({type:c.type,hasBrowserInventory:c.type==='text'&&c.text.includes('"browsers"'),tail:c.type==='text'?c.text.slice(-220):undefined}))}));}
}catch(error){console.log(JSON.stringify({error:error.message}));process.exitCode=1;}finally{child.stdin.end();child.kill();lines.close();for(const p of pending.values())clearTimeout(p.timer);}
