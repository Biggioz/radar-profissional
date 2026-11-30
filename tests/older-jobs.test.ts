import {test} from 'node:test';
import assert from 'node:assert/strict';
import {seedState} from '../lib/seed';
import {evaluate} from '../lib/domain';
import {operation} from '../lib/operations';
import {rulesSchema} from '../lib/validation';

const now=new Date('2026-10-22T17:00:00Z');
function sample(){
 const s=seedState(),j=structuredClone(s.jobs.find(j=>j.id==='attus')!);
 s.rules.recency='7d';s.rules.unknownSalary='allow';s.rules.olderJobs={enabled:true,minMatch:90};
 j.archived=false;j.group='now';j.requirementsReviewed=true;j.publishedAt='2026-07-01T12:00:00Z';j.model='remote';j.contract='CLT';j.salary=null;
 const req=j.requirements[0];j.requirements=Array.from({length:10},(_,i)=>({...req,skill:'Requisito '+i,mandatory:true,status:i===9?'absent' as const:'met' as const,knockout:false}));
 return {s,j};
}
test('vaga antiga exige limite inferior de90%; desconhecidos não completam a nota',()=>{
 const {s,j}=sample();assert.equal(evaluate(j,s.rules,'send',now).eligible,true);
 j.requirements[8].status='partial';assert.equal(evaluate(j,s.rules,'send',now).eligible,false);
 j.requirements[8].status='met';j.requirements[0].status='unknown';assert.equal(evaluate(j,s.rules,'send',now).eligible,false);
});
test('exceção antiga não libera datas desconhecidas, futuras, encerramento ou outros filtros',()=>{
 const {s,j}=sample();j.publishedAt=null;assert.equal(evaluate(j,s.rules,'send',now).eligible,false);
 j.publishedAt='2026-10-23T17:00:00Z';assert.equal(evaluate(j,s.rules,'send',now).eligible,false);
 j.publishedAt='2026-07-01T12:00:00Z';j.availability={status:'closed',checkedAt:now.toISOString(),source:j.url,method:'platform'};assert.equal(evaluate(j,s.rules,'send',now).eligible,false);
 delete j.availability;j.salary={min:2900,max:2900,currency:'BRL',period:'month',kind:'disclosed',source:j.url};assert.equal(evaluate(j,s.rules,'send',now).eligible,false);
});
test('recentes mantêm80%; desativar exceção volta a bloquear antigas',()=>{
 const {s,j}=sample();j.requirements[8].status='absent';j.publishedAt='2026-10-20T12:00:00Z';assert.equal(evaluate(j,s.rules,'send',now).eligible,true);
 j.publishedAt='2026-07-01T12:00:00Z';s.rules.olderJobs!.enabled=false;assert.equal(evaluate(j,s.rules,'send',now).eligible,false);
 const legacy=structuredClone(s.rules);delete legacy.olderJobs;assert.deepEqual(rulesSchema.parse(legacy).olderJobs,{enabled:false,minMatch:90});
});
test('competência confirmada atualiza perfil sem duplicar',async()=>{
 const {s}=sample(),run=await operation(s,'claim_run',{},true),skill={name:'Zendesk',category:'hard',level:'Conhecimento confirmado',evidence:'Informação fictícia confirmada em teste; nível avançado não presumido.'};
 await operation(s,'profile_skill',{runId:run.runId,skill},true);await operation(s,'profile_skill',{runId:run.runId,skill},true);
 assert.equal(s.profile.skills.filter(x=>x.name==='Zendesk').length,1);
});
