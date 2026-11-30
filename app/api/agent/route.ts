import {getChatGPTUser} from '../../chatgpt-auth';
import {POST as dispatch} from '../../mcp/route';

export const dynamic='force-dynamic';

// Browser sessions use the ordinary authenticated API gateway; /mcp itself
// requires the native connector's transport credentials in production.
export async function POST(request:Request) {
  if(!await getChatGPTUser())return Response.json({error:'Autenticação necessária'},{status:401});
  if(request.headers.get('origin')!==new URL(request.url).origin)return Response.json({error:'Origem inválida'},{status:403});
  if(!request.headers.get('content-type')?.includes('application/json'))return Response.json({error:'Use JSON'},{status:415});
  if(Number(request.headers.get('content-length')||0)>16*1024*1024)return Response.json({error:'Solicitação muito grande'},{status:413});
  return dispatch(request);
}
