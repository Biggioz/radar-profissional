'use client';
import {useEffect,useState} from 'react';
import {Send,Clock,Copy,CheckCircle2,Square,CalendarDays} from 'lucide-react';
import type {RadarState,Task} from '../lib/types';
import {confirmedToday,nextExecution} from '../lib/domain';
import './manual-run.css';
import {executorOnline} from './executor-panel';

type Host={sendFollowUpMessage?:(input:{prompt:string;scrollToBottom?:boolean})=>Promise<unknown>};
const host=()=> (window as Window&{openai?:Host}).openai;
const time=(at:string)=>new Date(at).toLocaleTimeString('pt-BR',{timeZone:'America/Sao_Paulo',hour:'2-digit',minute:'2-digit'});
const command=(t:Task)=>`Execute agora meu lote manual ${t.id} no Radar Profissional https://example.com/, inclusive fora do horário, conforme a autorização salva. Leia o pedido e siga /operacao.md. Busque, prepare e envie até ${t.manual!.limit} candidaturas elegíveis, mantendo meus filtros, pausa, cota diária e agendamento. Conte apenas recebimentos confirmados e confira resultados incertos antes de repetir.`;

export default function ManualRunPanel({state,selected,busy,act}:{state:RadarState;selected:string[];busy:boolean;act:(op:string,payload:unknown,success?:string)=>Promise<any>}) {
 const [limit,setLimit]=useState(3),[minutes,setMinutes]=useState(60),[scope,setScope]=useState('search'),[canWake,setCanWake]=useState(false),[feedback,setFeedback]=useState(''),[copied,setCopied]=useState(false);
 useEffect(()=>{setCanWake(typeof host()?.sendFollowUpMessage==='function');},[]);
 useEffect(()=>{if(!selected.length)setScope('search');},[selected.length]);
 const connected=executorOnline(state)&&state.agent.executor?.enabled;
 const remaining=Math.max(0,state.rules.dailyLimit-confirmedToday(state));
 const active=[...state.tasks].reverse().find(t=>t.type==='manual_run'&&['queued','running'].includes(t.status)&&Date.parse(t.manual?.expiresAt||'')>Date.now());
 const latest=active||[...state.tasks].reverse().find(t=>t.type==='manual_run');
 const waiting=active?.status==='queued';
 const value=Math.min(limit,Math.max(1,remaining));
 async function notify(t:Task){if(connected){setFeedback('Pedido salvo. O executor deste computador vai iniciar automaticamente, sem enviar comando ao chat.');return;}const send=host()?.sendFollowUpMessage;if(!send){setFeedback('Pedido salvo. Copie o comando abaixo e envie neste chat para iniciar o agente.');return;}try{await send({prompt:command(t),scrollToBottom:true});setFeedback('Pedido enviado ao chat. Aguarde o estado “Executando”.');}catch{setFeedback('O chat não recebeu o pedido. Copie o comando abaixo e envie neste chat.');}}
 async function start(){setCopied(false);setFeedback('');const response=await act('manual_start',{jobIds:scope==='selected'?selected:[],limit:value,minutes},'Lote manual autorizado. O agendamento foi preservado.');if(response?.result?.manual)await notify(response.result);}
 async function copy(t:Task){try{await navigator.clipboard.writeText(command(t));setCopied(true);}catch{setFeedback('Selecione e copie o comando abaixo para enviar no chat.');}}
 return <section className="manual-panel" aria-label="Envio manual e agendamento"><div className="manual-heading"><div><span className="eyebrow">VOCÊ DECIDE QUANDO</span><h2><Send size={20}/>Envio manual agora</h2><p>Autorize um lote fora do horário, mantendo seus filtros e a cota diária.</p></div><div className="manual-schedule"><CalendarDays size={18}/><div><b>Agendamento mantido</b><small>{nextExecution(state.rules,state.paused)||'Rotina pausada'}</small><small>{state.rules.start}–{state.rules.end} · São Paulo</small></div></div></div>
 <div className="manual-inputs"><label>O que enviar<select aria-label="Escopo do envio manual" value={scope} disabled={!!active||busy} onChange={e=>setScope(e.target.value)}><option value="search">Buscar novas vagas e enviar as elegíveis</option>{selected.length>0&&<option value="selected">Somente {selected.length} selecionada(s)</option>}</select></label><label>Até quantas candidaturas<input aria-label="Limite deste lote manual" type="number" min={1} max={Math.max(1,remaining)} value={value} disabled={!!active||busy} onChange={e=>setLimit(Number(e.target.value))}/></label><label>Prazo deste pedido<select aria-label="Prazo do lote manual" value={minutes} disabled={!!active||busy} onChange={e=>setMinutes(Number(e.target.value))}><option value={30}>30 minutos</option><option value={60}>1 hora</option><option value={120}>2 horas</option></select></label><button className="primary" disabled={busy||state.paused||remaining===0||!!active||value<1} onClick={start}><Send size={16}/>Buscar e enviar agora</button></div>
 <p className="manual-hint">{remaining} envio(s) disponível(is) hoje · mínimo de {state.rules.minMatch.send}% · sem duplicações. {connected?'O executor inicia automaticamente. Você acompanha tudo aqui.':canWake?'O pedido será enviado ao chat.':'Conecte e ative o executor acima para iniciar pelo botão, ou use o comando no chat.'}</p>
 {state.paused&&<p className="manual-feedback">Retome a operação para autorizar um lote.</p>}{remaining===0&&<p className="manual-feedback">Cota diária alcançada. O manual utiliza a mesma cota do agendamento.</p>}
 {latest&&<div className="manual-progress" role="status"><div className="manual-status"><Clock size={17}/><b>{active?(waiting?'Aguardando agente':'Executando'):latest.status==='complete'?'Lote concluído':latest.status==='uncertain'?'Resultado incerto — conferir':latest.result?.startsWith('Cancelado')?'Lote cancelado':'Pedido encerrado ou expirado'}</b><span>{state.applications.filter(a=>a.manualTaskId===latest.id&&a.status==='confirmed').length}/{latest.manual?.limit} confirmadas</span>{active&&<button className="text-btn" disabled={busy} onClick={()=>act('manual_cancel',{id:active.id},'Lote cancelado. O agendamento permanece igual.')}><Square size={13}/>Cancelar lote</button>}</div><p>{latest.result||latest.note}</p>{active&&<small>Válido até {time(active.manual!.expiresAt)}. Nenhum novo formulário nos últimos 5 minutos.</small>}{waiting&&feedback&&<p className="manual-feedback">{feedback}</p>}{waiting&&active&&!connected&&<div className="manual-command"><textarea aria-label="Comando para iniciar lote no chat" readOnly value={command(active)}/><button className="secondary" onClick={()=>copy(active)}>{copied?<CheckCircle2 size={15}/>:<Copy size={15}/>} {copied?'Copiado — cole e envie neste chat':'Copiar comando para o chat'}</button>{canWake&&<button className="text-btn" onClick={()=>notify(active)}>Enviar pedido ao chat</button>}</div>}</div>}
 </section>;
}
