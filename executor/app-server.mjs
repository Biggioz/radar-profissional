import {spawn} from 'node:child_process';
import {createInterface} from 'node:readline';
import {EventEmitter} from 'node:events';

export function decode(value){for(let i=0;i<8;i++){if(typeof value==='string'){try{value=JSON.parse(value);continue;}catch{}}if(value?.structuredContent){value=value.structuredContent;continue;}const item=value?.content?.find(x=>x.type==='text'&&/^[\[{]/.test(x.text.trim()));if(item){try{value=JSON.parse(item.text);continue;}catch{}}return value;}return value;}
export class AppServer extends EventEmitter {
 constructor({executable,cwd,requestTimeout=60000}){super();this.executable=executable;this.cwd=cwd;this.requestTimeout=requestTimeout;this.pending=new Map();this.sequence=0;}
 async start(){const environment={...process.env};for(const key of ['OPENAI_API_KEY','OPENAI_ORG_ID','OPENAI_PROJECT_ID'])delete environment[key];
  this.child=spawn(this.executable,['app-server','--listen','stdio://','-c','forced_login_method="chatgpt"','-c','model_provider="openai"'],{cwd:this.cwd,env:environment,windowsHide:true,stdio:['pipe','pipe','pipe']});
  this.child.stderr.on('data',()=>{});this.child.on('error',error=>this.fail(error));this.child.on('exit',()=>this.fail(new Error('O processo do Codex foi encerrado.')));
  this.lines=createInterface({input:this.child.stdout});this.lines.on('line',line=>{let m;try{m=JSON.parse(line);}catch{return;}if(m.id!=null&&m.method){this.emit('request',m);return;}if(m.id!=null&&this.pending.has(m.id)){const p=this.pending.get(m.id);clearTimeout(p.timer);this.pending.delete(m.id);m.error?p.reject(new Error(m.error.message)):p.resolve(m.result);return;}if(m.method)this.emit('notification',m);});
  await this.request('initialize',{clientInfo:{name:'radar_profissional_executor',title:'Radar Profissional',version:'1.0.0'},capabilities:{experimentalApi:true}});this.notify('initialized');
  const account=await this.request('account/read',{refreshToken:false});if(account.account?.type!=='chatgpt')throw new Error('Entre no Codex com ChatGPT. O executor não usa chaves de API.');this.account={type:'chatgpt',plan:account.account.planType};return this.account;
 }
 request(method,params={},timeout=this.requestTimeout){return new Promise((resolve,reject)=>{const id=++this.sequence;const timer=setTimeout(()=>{this.pending.delete(id);reject(new Error('Tempo esgotado em '+method));},timeout);this.pending.set(id,{resolve,reject,timer});this.child.stdin.write(JSON.stringify({id,method,params})+'\n');});}
 notify(method,params){this.child.stdin.write(JSON.stringify({method,...(params?{params}:{})})+'\n');}
 respond(id,result){this.child.stdin.write(JSON.stringify({id,result})+'\n');}
 reject(id,message){this.child.stdin.write(JSON.stringify({id,error:{code:-32601,message}})+'\n');}
 fail(error){this.disconnected=true;for(const p of this.pending.values()){clearTimeout(p.timer);p.reject(error);}this.pending.clear();this.emit('closed',error);}
 async thread(cwd=this.cwd){const result=await this.request('thread/start',{cwd,ephemeral:true,approvalPolicy:'on-request',approvalsReviewer:'auto_review',sandbox:'workspace-write'});return result.thread.id;}
 async tools(threadId){const data=[];let cursor;do{const result=await this.request('mcpServerStatus/list',{threadId,limit:100,detail:'toolsAndAuthOnly',...(cursor?{cursor}:{})});data.push(...result.data);cursor=result.nextCursor;}while(cursor);return data;}
 async radar(threadId,operation,payload){const name=operation?'radar_agent_update':'radar_context';const raw=await this.request('mcpServer/tool/call',{threadId,server:'codex_apps',tool:(process.env.RADAR_TOOL_PREFIX||'radar_profissional')+'.'+name,arguments:operation?{operation,payload}:{}},90000);if(raw.isError)throw new Error(raw.content?.filter(c=>c.type==='text').map(c=>c.text).join(' ')||'Radar rejeitou a operação.');const result=decode(raw);if(result?.error_code)throw new Error(result.error_code);return result;}
 close(){this.lines?.close();this.child?.stdin.end();this.child?.kill();}
}
