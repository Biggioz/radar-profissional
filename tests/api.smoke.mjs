import assert from 'node:assert/strict';
const origin='http://127.0.0.1:5173';
const signin=await fetch(origin+'/signin-with-chatgpt?return_to=/',{redirect:'manual'});
const cookie=signin.headers.get('set-cookie')?.split(';')[0];
assert.ok(cookie,'Mock sign-in local deve emitir cookie de teste.');
const identity={Cookie:cookie};
async function mcp(name,args={}){const r=await fetch(origin+'/mcp',{method:'POST',headers:{...identity,'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/call',params:{name,arguments:args}})});assert.equal(r.status,200);const json=await r.json();return json.result;}
const unauth=await fetch(origin+'/api/radar');assert.equal(unauth.status,401);
const badOrigin=await fetch(origin+'/api/radar',{method:'POST',headers:{...identity,'Content-Type':'application/json',Origin:'https://evil.example'},body:'{}'});assert.equal(badOrigin.status,403);
const first=JSON.parse((await mcp('radar_context')).content[0].text);assert.equal(first.state.applications.length,10);
const claims=await Promise.all([mcp('radar_agent_update',{operation:'claim_run',payload:{}}),mcp('radar_agent_update',{operation:'claim_run',payload:{}})]);assert.equal(claims.filter(x=>!x.isError).length,1);const winner=claims.find(x=>!x.isError);const runId=JSON.parse(winner.content[0].text).result.runId;
await mcp('radar_agent_update',{operation:'finish_run',payload:{runId,result:'Teste de comunicação e lock concluído, sem ações externas.'}});
const queued=await mcp('radar_request',{operation:'enqueue',payload:{type:'diagnosis',jobIds:[],note:'Teste de persistência local '+Date.now()}});assert.ok(!queued.isError||queued.content[0].text.includes('já está na fila'));
const second=JSON.parse((await mcp('radar_context')).content[0].text);assert.equal(second.state.tasks.at(-1).status,'queued');assert.ok(second.revision>first.revision);
const upload=await mcp('radar_document_upload',{name:'teste-local-integridade.txt',mime:'text/plain',base64:Buffer.from('Documento privado de teste local.').toString('base64')});assert.ok(!upload.isError);const doc=JSON.parse(upload.content[0].text);const file=await fetch(origin+'/api/documents?id='+doc.id,{headers:identity});assert.equal(await file.text(),'Documento privado de teste local.');
const noCookie=await fetch(origin+'/api/documents?id='+doc.id);assert.equal(noCookie.status,401);
const signinAgain=await fetch(origin+'/signin-with-chatgpt?return_to=/',{redirect:'manual'});const saved=await fetch(origin+'/api/radar',{headers:{Cookie:signinAgain.headers.get('set-cookie').split(';')[0]}});const loaded=await saved.json();assert.ok(loaded.state.documents.some(d=>d.id===doc.id));
console.log('OK: autenticação, origem, MCP leitura/gravação, concorrência, D1/R2 privado e persistência após novo login.');
