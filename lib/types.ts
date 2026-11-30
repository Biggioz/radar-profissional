import type {ExecutorState} from './executor';
export type Mode = 'required' | 'preferred' | 'off';
export type Unknown = 'allow' | 'review' | 'exclude';
export type Stage = 'discover' | 'recommend' | 'send';
export type Criterion = {mode: Mode; unknown: Unknown};
export type Rules = {
  name: string; minMatch: Record<Stage, number>; weights: {mandatory: number; desirable: number};
  desiredRoles: string[]; excludedRoles: string[]; areas: string[]; seniorities: string[]; sectors: string[]; excludedSectors: string[];
  salaryFloor: number; salaryTarget: number; salaryAsk: number; unknownSalary: Unknown;
  contracts: string[]; models: string[]; maxOnsiteDays: number; city: string; regions: string[]; neighborhoods: string[];
  origin: {label: string; lat: number | null; lng: number | null}; maxKm: number; maxMinutes: number; maxCommuteCost: number;
  recency: 'today' | 'yesterday' | '24h' | '7d' | 'custom'; customDays: number; olderJobs?: {enabled:boolean;minMatch:number};
  favorites: string[]; blocked: string[]; targets: string[]; platforms: string[];
  days: number[]; start: string; end: string; lastStart: string; dailyLimit: number; studyHours: number;
  criteria: Record<string, Criterion>; order: Record<'salary'|'match'|'growth'|'worklife',number>;
  auto: Record<'search'|'analysis'|'prepare'|'send',boolean>;
  pauseOn: string[];
};
export type Requirement = {skill: string; category: 'hard'|'soft'|'formal'; mandatory: boolean; knockout?: boolean; level: string; status: 'met'|'partial'|'absent'|'unknown'; evidence: string; source: string};
export type Job = {
 id: string; company: string; title: string; url: string; platform: string; publishedAt: string|null; collectedAt: string;
 firstSeenAt?: string;
 availability?: {status:'open'|'closed'|'unknown';checkedAt:string|null;source:string;method?:'platform'|'manual'};
 group: 'now'|'next'|'reference'; area: string; seniority: string; sector: string|null; city: string|null; region?:string|null; neighborhood?:string|null;
 contract: string|null; model: string|null; onsiteDays: number|null; coordinates?: {lat:number;lng:number}|null;
 commuteMinutes?:number|null; commuteCost?:number|null; commuteEvidence?:string;
 salary: {min:number;max:number;currency:string;period:string;kind:'disclosed'|'estimate';source:string}|null;
 benefits: string; hours: string; requirements: Requirement[]; requirementsReviewed: boolean;
 historicalMatch?:number; growth:number; archived?:boolean;
 analysis?:{facts:string[]; interpretations:string[]; confirm:string[]; pitch:string; cases:string[]; questions:string[]; study:string[]; sources:string[]};
};
export type Application = {id:string;jobId:string;status:'confirmed'|'uncertain'|'prepared'|'rejected';confirmedAt?:string;attemptAt?:string;proof?:string;proofText?:string;cv?:string;answers?:string;expectation?:number;historical?:boolean;manualTaskId?:string};
export type Task = {id:string;type:string;jobIds:string[];status:'queued'|'running'|'complete'|'blocked'|'uncertain'|'cancelled'|'expired';createdAt:string;updatedAt:string;note:string;result?:string;ruleVersion:number;manual?:{expiresAt:string;limit:number;runId?:string}};
export type RadarState = {
 schemaVersion:number; rules:Rules; ruleVersion:number; versions:{version:number;at:string;rules:Rules}[]; presets:{id:string;rules:Rules}[];
 paused:boolean; jobs:Job[]; applications:Application[]; tasks:Task[];
 messages:{id:string;company:string;subject:string;kind:string;at:string;url?:string;jobId?:string;note:string;source:string}[];
 events:{id:string;uid?:string;title:string;start:string;end?:string;timezone:string;location:string;jobId?:string;status:'historical'|'received'|'proposal'|'confirmed';source:string;externalId?:string;url?:string;joinUrl?:string;approvedAt?:string}[];
 profile:{name:string;headline:string;summary:string;education:string;skills:{name:string;category:string;level:string;evidence:string}[];courses:{name:string;status:string;source:string}[];cases:string[];projects:{name:string;url:string;note:string}[];review:string[];cvPolicy:string};
 documents:{id:string;name:string;type:string;uploadedAt:string;size:number;jobId?:string}[];
 agent:{lastSeen:string|null;lastResult:string;lease:{id:string;expiresAt:string;executorId?:string}|null;reservation:{jobId:string;token:string;at:string;runId:string;ruleVersion:number;manualTaskId?:string}|null;integrations:Record<string,{status:string;note:string;checkedAt?:string}>;schedule:{status:'pending'|'synced';fingerprint:string;automationId?:string;confirmedAt?:string};executor?:ExecutorState};
 audit:{id:string;at:string;action:string;note:string}[];
};

