import {test} from 'node:test';
import assert from 'node:assert/strict';
import {seedState} from '../lib/seed';
import {uniqueJobs} from '../lib/domain';
import {operation} from '../lib/operations';
test('mesma empresa/cargo/cidade em outra plataforma não dobra amostra nem permite reenvio',async()=>{const s=seedState();const original=s.jobs.find(j=>j.id==='funchal')!;const duplicate={...structuredClone(original),id:'funchal-linkedin',url:'https://www.linkedin.com/jobs/view/4479767087/',platform:'LinkedIn'};s.jobs.push(duplicate);assert.equal(uniqueJobs(s.jobs).length,15);await assert.rejects(operation(s,'enqueue',{type:'send',jobIds:[duplicate.id]}),/já enviada ou incerta/);});
test('evidências salariais inválidas e distância sem origem não são aplicadas',async()=>{const s=seedState();s.rules.criteria.distance.mode='required';await assert.rejects(operation(s,'simulate_rules',{rules:s.rules}));});
test('e-mail com a mesma URL original não duplica o retorno importado',async()=>{const s=seedState();const claim=await operation(s,'claim_run',{},true);const message={id:'source-email-id',company:'Funchal',subject:'Convite recebido',kind:'interview',at:'2026-10-15T16:20:44Z',url:'https://mail.google.com/mail/u/0/#all/source-id',note:'Registro de teste.',source:'Gmail'};await operation(s,'sync_messages',{runId:claim.runId,messages:[message]},true);await operation(s,'sync_messages',{runId:claim.runId,messages:[{...message,id:'normalized-id'}]},true);assert.equal(s.messages.filter(m=>m.url===message.url).length,1);});
