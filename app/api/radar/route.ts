import {getChatGPTUser} from '../../chatgpt-auth';
import {readState,mutate} from '../../../lib/store';
import {rulesSchema} from '../../../lib/validation';
import {operation,simulationToken} from '../../../lib/operations';
import {simulate} from '../../../lib/domain';
export const dynamic='force-dynamic';
const json=(data:unknown,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
export async function GET(){const u=await getChatGPTUser();if(!u)return json({error:'Entre com ChatGPT para acessar.'},401);try{return json(await readState(u.userId));}catch(e){return json({error:String(e)},503);}}
export async function POST(request:Request){const u=await getChatGPTUser();if(!u)return json({error:'Autenticação necessária.'},401);if(request.headers.get('origin')!==new URL(request.url).origin)return json({error:'Origem inválida'},403);try{if(Number(request.headers.get('content-length')||0)>2000000)throw new Error('Arquivo muito grande.');const {op,payload={}}=await request.json() as any;if(op==='simulate'){const rules=rulesSchema.parse(payload.rules);const {state}=await readState(u.userId);return json({result:simulate(state.jobs,rules),token:await simulationToken(rules,state)});}return json(await mutate(u.userId,s=>operation(s,op,payload)));}catch(e){return json({error:e instanceof Error?e.message:String(e)},400);}}
