import {evaluate,localParts,match,sameOpportunity} from './domain';
import type {Application,Job,RadarState} from './types';

export type MarketFilters={days:number;platform:string;model:string;area:string;threshold:number};
export type MarketView='all'|'match'|'ready'|'review'|'open'|'closed'|'unscored';
export type MarketAvailability={status:'open'|'closed'|'unknown';checkedAt:string|null;source:string;method:string;stale:boolean};
export const OPEN_FRESH_DAYS=7;
const dayMs=86400000;
const valid=(s:string|null|undefined)=>s&&Number.isFinite(Date.parse(s))?Date.parse(s):null;
const day=(s:string|null|undefined)=>valid(s)!==null?localParts(new Date(s!)).date:null;

export function marketAvailability(records:Job[],applications:Application[],now:Date):MarketAvailability{
 const explicit=records.flatMap(j=>j.availability?[j.availability]:[]).sort((a,b)=>(valid(b.checkedAt)??0)-(valid(a.checkedAt)??0))[0];
 const receipts=applications.filter(a=>a.status==='confirmed'&&!a.historical&&a.proof&&valid(a.confirmedAt)!==null).sort((a,b)=>Date.parse(b.confirmedAt!)-Date.parse(a.confirmedAt!));
 // A real receipt proves that the form accepted applications at that moment only.
 const evidence=explicit|| (receipts[0]?{status:'open' as const,checkedAt:receipts[0].confirmedAt!,source:receipts[0].proof!,method:'receipt'}:null);
 if(!evidence)return {status:'unknown',checkedAt:null,source:'',method:'unknown',stale:false};
 const stamp=valid(evidence.checkedAt),age=stamp===null?Infinity:now.getTime()-stamp;
 const stale=evidence.status==='open'&&(age<0||age>OPEN_FRESH_DAYS*dayMs);
 return {status:stale?'unknown':evidence.status,checkedAt:evidence.checkedAt,source:evidence.source,method:evidence.method||'platform',stale};
}

export function marketDashboard(state:RadarState,filters:MarketFilters,now=new Date()){
 const today=localParts(now).date;
 const endMs=Date.parse(today+'T00:00:00-03:00');
 const raw=state.jobs.filter(j=>!j.archived);
 const groups:Job[][]=[];
 for(const j of raw){const group=groups.find(g=>g.some(x=>sameOpportunity(x,j)));if(group)group.push(j);else groups.push([j]);}
 const oldestDate=raw.reduce((earliest,j)=>{const date=day(j.firstSeenAt||j.collectedAt);return date&&date<earliest?date:earliest;},today);
 const oldest=Date.parse(oldestDate+'T00:00:00-03:00');
 const span=filters.days||Math.min(365,Math.max(1,Math.floor((endMs-oldest)/dayMs)+1));
 const startDate=localParts(new Date(endMs-(span-1)*dayMs)).date;
 const metadata=groups.map(records=>{
  const chosen=[...records].sort((a,b)=>Number(b.requirementsReviewed&&match(b.requirements).known)-Number(a.requirementsReviewed&&match(a.requirements).known)||(valid(b.collectedAt)??0)-(valid(a.collectedAt)??0))[0];
  const apps=state.applications.filter(a=>records.some(j=>j.id===a.jobId));
  const lastSeen=records.reduce((last,j)=>(valid(j.collectedAt)??0)>(valid(last)??0)?j.collectedAt:last,records[0].collectedAt);
  const firstSeen=records.reduce((first,j)=>(valid(j.firstSeenAt||j.collectedAt)??Infinity)<(valid(first)??Infinity)?j.firstSeenAt||j.collectedAt:first,records[0].firstSeenAt||records[0].collectedAt);
  const available=marketAvailability(records,apps,now);
  const score=match(chosen.requirements,state.rules.weights),evaluation=evaluate(chosen,state.rules,'send',now);
  const scored=chosen.requirementsReviewed&&score.known,high=scored&&score.low>=filters.threshold;
  const applied=apps.some(a=>a.status==='confirmed'),uncertain=apps.some(a=>a.status==='uncertain');
  const ready=high&&evaluation.eligible&&available.status==='open'&&!applied&&!uncertain;
  const reasons=[...(available.status==='closed'?['Anúncio encerrado']:available.status==='unknown'?['Conferir se a vaga continua aberta']:[]),...evaluation.errors,...evaluation.review,...(applied?['Candidatura já confirmada']:[]),...(uncertain?['Conferir envio incerto antes de repetir']:[])];
  return {job:chosen,records,apps,lastSeen,firstSeen,available,score,scored,high,ready,applied,uncertain,reasons:[...new Set(reasons)]};
 });
 const dimension=(row:typeof metadata[number])=>(filters.platform==='all'||row.records.some(j=>j.platform===filters.platform))&&(filters.model==='all'||row.job.model===filters.model)&&(filters.area==='all'||row.job.area===filters.area);
 const allInScope=metadata.filter(dimension);
 const rows=allInScope.filter(row=>{const checked=day(row.lastSeen);return checked!==null&&(!filters.days||checked>=startDate)&&checked<=today;});
 const total=rows.length,high=rows.filter(row=>row.high),scored=rows.filter(row=>row.scored);
 const open=rows.filter(row=>row.available.status==='open'),ready=rows.filter(row=>row.ready);
 const observedDates=new Set<string>();
 for(const row of allInScope)for(const j of row.records){const seen=day(j.collectedAt);const first=day(j.firstSeenAt||j.collectedAt);if(seen&&seen<=today)observedDates.add(seen);if(first&&first<=today)observedDates.add(first);}
 // Audit only supplies extra collection days for the unfiltered overall sample.
 if(filters.platform==='all'&&filters.model==='all'&&filters.area==='all')for(const a of state.audit){if(a.action==='jobs'){const date=day(a.at);if(date&&date<=today)observedDates.add(date);}}
 const series=Array.from({length:span},(_,index)=>{
  const date=localParts(new Date(endMs-(span-1-index)*dayMs)).date;
  const published=allInScope.filter(row=>day(row.job.publishedAt)===date);
  return {date,observed:observedDates.has(date),published:published.length,matched:published.filter(row=>row.high).length,discovered:allInScope.filter(row=>day(row.firstSeen)===date).length};
 });
 const observed=series.filter(d=>d.observed),knownPublications=observed.reduce((sum,d)=>sum+d.published,0),newToday=series.at(-1)!;
 const breakdown=(key:'platform'|'model'|'area')=>{
  const names=[...new Set(rows.flatMap(row=>key==='platform'?row.records.map(j=>j.platform):[row.job[key]||'unknown']))];
  return names.map(name=>{const members=rows.filter(row=>key==='platform'?row.records.some(j=>j.platform===name):row.job[key]===name||(name==='unknown'&&!row.job[key]));return {name,total:members.length,matched:members.filter(row=>row.high).length,ready:members.filter(row=>row.ready).length};}).sort((a,b)=>b.total-a.total);
 };
 const blocked=new Map<string,number>();for(const row of high.filter(row=>!row.ready))for(const reason of row.reasons)blocked.set(reason,(blocked.get(reason)||0)+1);
 const lastChecked=rows.reduce<string|null>((latest,row)=>!latest||Date.parse(row.lastSeen)>Date.parse(latest)?row.lastSeen:latest,null);
 return {rows,total,scored:scored.length,unscored:total-scored.length,matched:high.length,possible:rows.filter(row=>row.scored&&row.score.low<filters.threshold&&row.score.high>=filters.threshold).length,percent:total?high.length/total*100:null,open:open.length,closed:rows.filter(row=>row.available.status==='closed').length,unknownOpen:rows.filter(row=>row.available.status==='unknown').length,openMatched:open.filter(row=>row.high).length,ready:ready.length,applied:rows.filter(row=>row.applied).length,uncertain:rows.filter(row=>row.uncertain).length,series,observedDays:observed.length,average:observed.length?knownPublications/observed.length:null,averageMatched:observed.length?observed.reduce((sum,d)=>sum+d.matched,0)/observed.length:null,newToday:newToday.published,newMatchedToday:newToday.matched,discoveredToday:newToday.discovered,unknownPublication:rows.filter(row=>day(row.job.publishedAt)===null).length,duplicates:rows.reduce((sum,row)=>sum+row.records.length-1,0),platforms:breakdown('platform'),models:breakdown('model'),areas:breakdown('area'),blockers:[...blocked].map(([reason,count])=>({reason,count})).sort((a,b)=>b.count-a.count),lastChecked,startDate,today,span};
}

export function marketViewRows(rows:ReturnType<typeof marketDashboard>['rows'],view:MarketView){
 return rows.filter(row=>view==='match'?row.high:view==='ready'?row.ready:view==='open'?row.available.status==='open':view==='closed'?row.available.status==='closed':view==='unscored'?!row.scored:view==='review'?row.high&&!row.ready:true).sort((a,b)=>Number(b.ready)-Number(a.ready)||Number(b.high)-Number(a.high)||b.job.growth-a.job.growth||b.score.low-a.score.low);
}

export function marketCsv(stats:ReturnType<typeof marketDashboard>){
 const quote=(value:unknown)=>{let s=String(value??'');if(/^[=+@\-\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};
 return '\uFEFF'+[['Empresa','Cargo','Plataformas','Link','Match mínimo','Match máximo','Requisitos revisados','Situação abertura','Abertura checada em','Publicação','Primeira coleta registrada','Última coleta','Já enviada','Elegível para preparar','Motivos'],...stats.rows.map(row=>[row.job.company,row.job.title,row.records.map(j=>j.platform).join(', '),row.job.url,row.scored?row.score.low:'',row.scored?row.score.high:'',row.scored?'Sim':'Não',row.available.status,row.available.checkedAt,row.job.publishedAt,row.firstSeen,row.lastSeen,row.applied?'Sim':'Não',row.ready?'Sim':'Não',row.reasons.join('; ')])].map(row=>row.map(quote).join(';')).join('\r\n');
}
