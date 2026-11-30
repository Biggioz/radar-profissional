import type { Rules, Job, Requirement, RadarState, Stage } from './types';
export const norm=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
export function canonicalUrl(url:string){const u=new URL(url);return u.origin+u.pathname+(u.searchParams.has('jk')?'?jk='+u.searchParams.get('jk'):'');}
export function sameOpportunity(a:Job,b:Job){return canonicalUrl(a.url)===canonicalUrl(b.url)||(norm(a.company)===norm(b.company)&&norm(a.title)===norm(b.title)&&norm(a.city||'')===norm(b.city||''));}
export function uniqueJobs(jobs:Job[]){const rows:Job[]=[];for(const j of jobs)if(!rows.some(x=>sameOpportunity(x,j)))rows.push(j);return rows;}
export function match(reqs:Requirement[],weights={mandatory:3,desirable:1}){
 let total=0,lo=0,hi=0;const blockers:string[]=[];
 for(const r of reqs){const w=r.mandatory?weights.mandatory:weights.desirable;total+=w;const v=r.status==='met'?1:r.status==='partial'?0.5:0;lo+=v*w;hi+=(r.status==='unknown'?1:v)*w;if(r.knockout&&r.status!=='met')blockers.push(r.skill+': '+r.status);}
 return {low:total?Math.floor(lo/total*100):0,high:total?Math.ceil(hi/total*100):100,known:!!total,blockers};
}
export function localParts(now=new Date()) { const p=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23',weekday:'short'}).formatToParts(now); const v=(t:string)=>p.find(x=>x.type===t)?.value||'';return {date:`${v('year')}-${v('month')}-${v('day')}`,time:`${v('hour')}:${v('minute')}`,day:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(v('weekday'))};}
export function inWindow(r:Rules,now=new Date(),fresh=false){const p=localParts(now);return r.days.includes(p.day)&&p.time>=r.start&&p.time<(fresh?r.lastStart:r.end);}
export function nextExecution(r:Rules,paused=false,now=new Date()) {if(paused)return null;if(inWindow(r,now))return 'Na janela atual, quando o agente estiver conectado';for(let i=0;i<8;i++){const d=new Date(now.getTime()+i*86400000);const p=localParts(d);if(r.days.includes(p.day)&&(i>0||p.time<r.start))return `${p.date} às ${r.start} (São Paulo)`;}return null;}
export function haversine(a:{lat:number;lng:number},b:{lat:number;lng:number}){const rad=(d:number)=>d*Math.PI/180;const q=Math.sin(rad(b.lat-a.lat)/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(rad(b.lng-a.lng)/2)**2;return 6371*2*Math.atan2(Math.sqrt(q),Math.sqrt(1-q));}
const contains=(arr:string[],s:string)=>arr.some(x=>norm(s).includes(norm(x)));
export function evaluate(j:Job,r:Rules,stage:Stage,now=new Date()){
 const m=match(j.requirements,r.weights);const errors:string[]=[],review:string[]=[],warnings:string[]=[];
 function check(key:string,value:boolean|null,reason:string,unknown?:string){const c=r.criteria[key];if(!c||c.mode==='off')return;if(value===null){const policy=unknown||c.unknown;if(policy==='exclude')errors.push(reason+': desconhecido');else if(policy==='review')review.push(reason+': conferir');else warnings.push(reason+': não informado');}else if(!value){(c.mode==='required'?errors:warnings).push(reason);}}
 if(j.archived)errors.push('Registro histórico');
 if(j.availability?.status==='closed')errors.push('Anúncio encerrado');
 if(stage==='send'&&j.group!=='now')errors.push('Grupo de evolução: somente diagnóstico');
 if(!j.requirementsReviewed&&stage==='send')review.push('Requisitos ainda não revisados');
 if(m.low<r.minMatch[stage]){if(m.high>=r.minMatch[stage])review.push(`Aderência incerta: ${m.low}–${m.high}%`);else errors.push(`Aderência abaixo de ${r.minMatch[stage]}%`);}
 if(stage==='send'&&m.blockers.length)errors.push(...m.blockers.map(x=>'Eliminatório: '+x));
 if(contains(r.blocked,j.company))errors.push('Empresa bloqueada');
 if(contains(r.excludedRoles,j.title))errors.push('Cargo excluído');
 if(j.sector&&contains(r.excludedSectors,j.sector))errors.push('Setor excluído');
 check('role',!r.desiredRoles.length||contains(r.desiredRoles,j.title),'Cargo fora do foco');
 check('area',!r.areas.length||contains(r.areas,j.area),'Área fora do foco');
 check('seniority',!r.seniorities.length||contains(r.seniorities,j.seniority),'Senioridade fora do foco');
 check('sector',!r.sectors.length?true:j.sector?contains(r.sectors,j.sector):null,'Setor fora do foco');
 const disclosed=j.salary?.kind==='disclosed'&&j.salary.currency==='BRL'&&j.salary.period==='month'?j.salary:null;
 check('salary',disclosed?disclosed.min>=r.salaryFloor:null,'Piso salarial',r.unknownSalary);
 check('contract',j.contract?r.contracts.includes(j.contract):null,'Contrato fora das preferências');
 check('model',j.model?r.models.includes(j.model):null,'Modelo de trabalho fora da preferência');
 check('onsite',j.model==='remote'?true:j.onsiteDays===null?null:j.onsiteDays<=r.maxOnsiteDays,'Dias presenciais acima do limite');
 check('city',j.model==='remote'?true:j.city?contains([r.city],j.city):null,'Cidade fora do foco');
 check('region',!r.regions.length?true:j.region?contains(r.regions,j.region):null,'Região fora do foco');
 check('neighborhood',!r.neighborhoods.length?true:j.neighborhood?contains(r.neighborhoods,j.neighborhood):null,'Bairro fora do foco');
 const distance=j.model==='remote'?0:j.coordinates&&r.origin.lat!==null&&r.origin.lng!==null?haversine({lat:r.origin.lat,lng:r.origin.lng},j.coordinates):null;
 check('distance',distance===null?null:distance<=r.maxKm,'Raio em linha reta excedido');
 check('commute',j.model==='remote'?true:j.commuteMinutes==null?null:j.commuteMinutes<=r.maxMinutes,'Tempo de deslocamento excedido');
 check('cost',j.model==='remote'?true:j.commuteCost==null?null:j.commuteCost<=r.maxCommuteCost,'Custo de deslocamento excedido');
 const age=j.publishedAt?(now.getTime()-new Date(j.publishedAt).getTime())/86400000:null;
 const today=localParts(now).date;const yesterday=localParts(new Date(now.getTime()-86400000)).date;
 const date=j.publishedAt?localParts(new Date(j.publishedAt)).date:null;
 const recent=age===null?null:age<0?false:r.recency==='today'?date===today:r.recency==='yesterday'?(date===today||date===yesterday):age<=(r.recency==='24h'?1:r.recency==='7d'?7:r.customDays);
 const older=age!==null&&age>7&&r.olderJobs?.enabled;
 const exception=older&&m.low>=r.olderJobs!.minMatch;
 check('recency',exception?true:recent,older&&!exception?'Vaga antiga exige aderência comprovada de '+r.olderJobs!.minMatch+'%':'Publicação fora da janela');
 if(exception&&r.criteria.recency?.mode!=='off')warnings.push('Publicação antiga permitida com aderência mínima de '+r.olderJobs!.minMatch+'%');
 if(!r.platforms.includes(j.platform))errors.push('Plataforma desativada');
 return {eligible:!errors.length&&!review.length,errors,review,warnings,match:m,distance};
}
export function rank(j:Job,r:Rules){const m=match(j.requirements,r.weights);const salary=j.salary?.kind==='disclosed'?Math.min(100,j.salary.min/r.salaryTarget*100):0;const work=j.model==='remote'?100:j.model==='hybrid'?75:30;return m.low*r.order.match+salary*r.order.salary+j.growth*r.order.growth+work*r.order.worklife+(contains(r.favorites,j.company)?10:0);}
export function simulate(jobs:Job[],r:Rules,now=new Date()){return uniqueJobs(jobs).map(j=>({id:j.id,title:j.title,company:j.company,...Object.fromEntries((['discover','recommend','send'] as Stage[]).map(s=>[s,evaluate(j,r,s,now)]))}));}
export function scheduleFingerprint(r:Rules){return JSON.stringify({days:r.days,start:r.start,end:r.end,lastStart:r.lastStart});}
export function salaryStats(jobs:Job[],key:{area:string;seniority:string;city:string;contract:string}){
 const rows=uniqueJobs(jobs).filter(j=>!j.archived&&j.area===key.area&&j.seniority===key.seniority&&j.city===key.city&&j.contract===key.contract&&j.salary?.kind==='disclosed'&&j.salary.currency==='BRL'&&j.salary.period==='month');
 const mids=rows.map(j=>(j.salary!.min+j.salary!.max)/2).sort((a,b)=>a-b);const n=mids.length;return {n,rows,mean:n>=5?mids.reduce((a,b)=>a+b,0)/n:null,median:n>=5?(mids[Math.floor((n-1)/2)]+mids[Math.ceil((n-1)/2)])/2:null,min:n?Math.min(...rows.map(j=>j.salary!.min)):null,max:n?Math.max(...rows.map(j=>j.salary!.max)):null,usesMidpoints:rows.some(j=>j.salary!.min!==j.salary!.max)};
}
const aliases:Record<string,string>={'excel avancado':'Excel','excel':'Excel','google sheets':'Planilhas','powerbi':'Power BI','power bi':'Power BI','sql basico':'SQL','sql':'SQL','graduacao completa':'Graduação concluída','ensino superior completo':'Graduação concluída'};
export function competencyRanking(jobs:Job[]){const js=uniqueJobs(jobs).filter(j=>!j.archived&&j.requirementsReviewed);const map=new Map<string,{skill:string;category:string;count:number;mandatory:number;levels:Set<string>;jobs:string[];evidence:Set<string>;actions:Set<string>}>();for(const j of js){const seen=new Set<string>();for(const req of j.requirements){const skill=aliases[norm(req.skill)]||req.skill;const k=norm(skill);if(seen.has(k))continue;seen.add(k);const row=map.get(k)||{skill,category:req.category,count:0,mandatory:0,levels:new Set<string>(),jobs:[],evidence:new Set<string>(),actions:new Set<string>()};row.count++;row.mandatory+=req.mandatory?1:0;row.levels.add(req.level);row.jobs.push(j.id);if(req.evidence)row.evidence.add(req.evidence);row.actions.add(req.status==='met'?'demonstrar melhor':req.status==='unknown'?'avaliar':'desenvolver');map.set(k,row);}}
 return {n:js.length,rows:[...map.values()].map(x=>({...x,frequency:Math.round(x.count/Math.max(js.length,1)*100),levels:[...x.levels],evidence:[...x.evidence],actions:[...x.actions]})).sort((a,b)=>(b.mandatory*3+b.count)-(a.mandatory*3+a.count))};}
export function confirmedToday(s:RadarState,now=new Date()){return s.applications.filter(a=>a.status==='confirmed'&&a.confirmedAt&&localParts(new Date(a.confirmedAt)).date===localParts(now).date).length;}
export function revalidateQueue(s:RadarState){for(const t of s.tasks){if(t.type==='send'&&t.status==='queued'){const denied=t.jobIds.flatMap(id=>{const j=s.jobs.find(j=>j.id===id);if(!j)return ['Vaga removida'];const e=evaluate(j,s.rules,'send');return [...e.errors,...e.review];});t.ruleVersion=s.ruleVersion;if(denied.length){t.status='blocked';t.note=denied.join('; ');}}}}
export function csv(s:RadarState){const q=(x:unknown)=>{let v=String(x??'');if(/^[=+@\-\t\r]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"';};return '\uFEFF'+[['Empresa','Cargo','Plataforma','Link','Grupo','Publicação','Salário mínimo divulgado','Salário máximo divulgado','Estado candidatura'],...uniqueJobs(s.jobs).map(j=>[j.company,j.title,j.platform,j.url,j.group,j.publishedAt,j.salary?.kind==='disclosed'?j.salary.min:'',j.salary?.kind==='disclosed'?j.salary.max:'',s.applications.find(a=>a.jobId===j.id)?.status||''])].map(row=>row.map(q).join(';')).join('\r\n');}
