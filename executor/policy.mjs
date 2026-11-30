export const supported = new Set(['manual_run','search','analyze','compare','prepare','send','email','agenda','diagnosis','reconcile']);
export function withinWindow(rules,now=Date.now()){
 const d=new Date(new Date(now).toLocaleString('en-US',{timeZone:'America/Sao_Paulo'}));
 const clock=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
 return rules.days.includes(d.getDay())&&clock>=rules.start&&clock<rules.end&&(rules.lastStart?clock<rules.lastStart:true);
}
export function quotaAvailable(limits){
 const buckets=Object.values(limits?.rateLimitsByLimitId||{legacy:limits?.rateLimits}).filter(Boolean);
 const windows=buckets.flatMap(b=>[b.primary,b.secondary]).filter(Boolean);
 return windows.length>0&&windows.every(w=>Number.isFinite(w.usedPercent)&&w.usedPercent<100);
}
export function nextTask(context,config,now=Date.now()){
 const s=context.state,e=s.agent.executor;
 if(!e?.enabled||e.workerId!==config.workerId||s.paused||s.agent.lease||s.agent.reservation)return null;
 const uncertain=s.applications.some(a=>a.status==='uncertain');
 return [...s.tasks].sort((a,b)=>a.createdAt.localeCompare(b.createdAt)).find(t=>
  supported.has(t.type)&&t.status==='queued'&&Date.parse(t.createdAt)>=Date.parse(config.acceptAfter)&&
  (!uncertain||t.type==='reconcile')&&
  (t.type==='manual_run'||withinWindow(s.rules,now))&&
  (t.type!=='manual_run'||Date.parse(t.manual?.expiresAt)-300000>now)&&
  (!['manual_run','send'].includes(t.type)||(context.confirmedToday||0)<s.rules.dailyLimit)
 )||null;
}
export function stopReason(context,active,now=Date.now()){
 const s=context.state,t=s.tasks.find(t=>t.id===active.task.id);
 if(!s.agent.executor?.enabled)return 'Executor desativado no painel.';
 if(s.paused)return 'Operação pausada no painel.';
 if(!t||['cancelled','expired','blocked','uncertain'].includes(t.status))return 'Pedido encerrado ou cancelado.';
 if(now>=active.deadline)return 'Prazo de execução encerrado.';
 if(s.agent.lease?.id!==active.runId)return 'A reserva da execução terminou.';
 if(active.task.type!=='reconcile'&&s.applications.some(a=>a.status==='uncertain'))return 'Resultado incerto: conferir antes de continuar.';
 return null;
}
// Approvals are single-use and are never extended to the session or a policy.
export function approvalRequest(m){
 const p=m.params||{};
 if(m.method==='item/tool/requestUserInput'){
  if(!p.questions?.length||p.questions.length>5||p.questions.some(q=>q.isSecret))return null;
  return {kind:'questions',title:'O agente precisa de uma informação',detail:'Responda apenas com informações verdadeiras. Não informe senhas ou códigos de autenticação.',questions:p.questions.map(q=>({id:q.id,question:q.question,options:q.options?.map(o=>o.label)}))};
 }
 if(m.method==='item/commandExecution/requestApproval')return {kind:'approval',title:'Autorizar esta ação do executor?',detail:[p.reason,p.command&&'Comando solicitado: '+p.command,p.cwd&&'Pasta: '+p.cwd].filter(Boolean).join('\n').slice(0,12000)};
 // This protocol only supplies a grant root, not a reviewable diff. Do not
 // turn it into a general permission grant from a one-click approval.
 if(m.method==='item/fileChange/requestApproval')return null;
 return null;
}
export function approvalResponse(request,answer){
 if(!answer||answer.requestId!==request.id)throw new Error('Resposta de outro pedido.');
 if(request.kind==='approval')return {decision:answer.decision==='approve'?'accept':'decline'};
 if(answer.decision==='deny')return {answers:Object.fromEntries(request.questions.map(q=>[q.id,{answers:['Prefiro não responder. Não invente esta informação; registre o bloqueio.']}]))};
 if(answer.decision!=='answer'||request.questions.some(q=>!answer.answers?.[q.id]?.trim()))throw new Error('Resposta incompleta.');
 return {answers:Object.fromEntries(request.questions.map(q=>[q.id,{answers:[answer.answers[q.id]]}]))};
}
