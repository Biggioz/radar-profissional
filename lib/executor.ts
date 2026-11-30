import {z} from 'zod';
import type {RadarState} from './types';

const question=z.object({id:z.string().min(1).max(100),question:z.string().max(2000),options:z.array(z.string().max(300)).max(12).optional()});
const request=z.object({id:z.string().min(1).max(180),kind:z.enum(['approval','questions']),title:z.string().max(300),detail:z.string().max(12000),questions:z.array(question).max(5).optional()});
export type ExecutorState={workerId:string;status:'ready'|'busy'|'attention'|'blocked'|'offline';note:string;lastSeen:string;acceptAfter:string;enabled:boolean;accountPlan?:string;activeTaskId?:string|null;request?:z.infer<typeof request>|null;answer?:{requestId:string;decision:'approve'|'deny'|'answer';answers?:Record<string,string>}|null;probe?:{id:string;requestedAt:string;finishedAt?:string;result?:string};};

// These owner-authenticated control/presence operations intentionally do not
// expire or take over a career run owned by another connected executor.
export function executorOperation(s:RadarState,op:string,p:unknown){
 if(op==='executor_status'){
  const input=z.object({workerId:z.string().min(1).max(100),status:z.enum(['ready','busy','attention','blocked','offline']),note:z.string().max(2000),acceptAfter:z.string().datetime({offset:true}),accountPlan:z.string().max(60).optional(),activeTaskId:z.string().max(100).nullable().optional(),request:request.nullable().optional(),probeResult:z.object({id:z.string().max(100),result:z.string().max(2000)}).optional()}).strict().parse(p);
  const previous=s.agent.executor;
  if(previous&&previous.workerId!==input.workerId&&Date.now()-Date.parse(previous.lastSeen)<60000&&previous.status!=='offline')throw new Error('Outro executor ainda está conectado.');
  const next:ExecutorState={...previous,workerId:input.workerId,status:input.status,note:input.note,acceptAfter:input.acceptAfter,accountPlan:input.accountPlan,lastSeen:new Date().toISOString(),enabled:previous?.enabled??false};
  if(previous?.workerId!==input.workerId){next.request=null;next.answer=null;next.activeTaskId=null;}
  if(input.activeTaskId!==undefined)next.activeTaskId=input.activeTaskId;
  if(input.request!==undefined){if(input.request?.id!==previous?.request?.id)next.answer=null;next.request=input.request;}
  if(input.probeResult&&next.probe?.id===input.probeResult.id)next.probe={...next.probe,finishedAt:new Date().toISOString(),result:input.probeResult.result};
  s.agent.executor=next;return {saved:true};
 }
 if(op==='executor_control'){
  const input=z.object({enabled:z.boolean()}).strict().parse(p);if(!s.agent.executor)throw new Error('O executor ainda não se conectou neste computador.');s.agent.executor.enabled=input.enabled;s.audit.push({id:crypto.randomUUID(),at:new Date().toISOString(),action:'executor_control',note:input.enabled?'Novos pedidos manuais podem iniciar pelo executor local.':'Executor local desativado pelo usuário.'});return {enabled:input.enabled};
 }
 if(op==='executor_test'){
  if(!s.agent.executor||Date.now()-Date.parse(s.agent.executor.lastSeen)>60000)throw new Error('Abra o executor neste computador antes de testar.');if(s.agent.executor.activeTaskId)throw new Error('Aguarde o lote atual para testar.');s.agent.executor.probe={id:crypto.randomUUID(),requestedAt:new Date().toISOString()};return {requested:true};
 }
 if(op==='executor_answer'){
  const input=z.object({requestId:z.string().min(1).max(180),decision:z.enum(['approve','deny','answer']),answers:z.record(z.string().max(4000)).optional()}).strict().parse(p);const current=s.agent.executor;
  if(!current?.request||current.request.id!==input.requestId||Date.now()-Date.parse(current.lastSeen)>60000)throw new Error('Solicitação encerrada ou executor desconectado.');
  if(current.answer)throw new Error('Resposta já recebida. Aguarde o agente.');
  if(current.request.kind==='questions'&&input.decision==='approve'||current.request.kind==='approval'&&input.decision==='answer')throw new Error('Resposta incompatível com a solicitação.');
  if(input.decision==='answer'){const ids=(current.request.questions||[]).map(q=>q.id);if(!ids.length||ids.some(id=>!input.answers?.[id]?.trim())||Object.keys(input.answers||{}).some(id=>!ids.includes(id)))throw new Error('Responda às perguntas apresentadas.');}
  current.answer=input;return {answered:true};
 }
 throw new Error('Controle de executor desconhecido.');
}
