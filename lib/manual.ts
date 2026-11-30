import type {RadarState} from './types';

export function manualRun(s:RadarState,taskId:string,runId:string,now=new Date(),fresh=false) {
  const task=s.tasks.find(t=>t.id===taskId&&t.type==='manual_run');
  if(!task?.manual||task.status!=='running'||task.manual.runId!==runId)throw new Error('Pedido manual não está em execução nesta reserva.');
  const deadline=Date.parse(task.manual.expiresAt)-(fresh?5*60000:0);
  if(!Number.isFinite(deadline)||now.getTime()>=deadline)throw new Error('Prazo do pedido manual encerrado. Faça um novo pedido.');
  const attempts=s.applications.filter(a=>a.manualTaskId===taskId);
  if(attempts.some(a=>a.status==='uncertain'))throw new Error('Resultado incerto neste lote: concilie antes de continuar.');
  if(attempts.filter(a=>a.status==='confirmed').length>=task.manual.limit)throw new Error('Limite do lote manual alcançado.');
  return task;
}
