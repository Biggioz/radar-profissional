type Tool = {
  name: string;
  description: string;
  inputSchema: object;
};
type Registry = {
  registerTool(tool: Tool & {
    annotations?: {readOnlyHint?: boolean; untrustedContentHint?: boolean};
    execute(input: unknown): Promise<unknown>;
  }, options?: {signal?: AbortSignal}): void | Promise<void>;
};

async function rpc(method: string, params: object, signal?: AbortSignal) {
  const response = await fetch('/api/agent', {
    method: 'POST',
    credentials: 'same-origin',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({jsonrpc:'2.0', id:crypto.randomUUID(), method, params}),
    signal,
  });
  if (!response.ok) throw new Error('Conexão autenticada indisponível: '+response.status);
  const value = await response.json() as {error?:{message:string};result?:unknown};
  if (value.error) throw new Error(value.error.message);
  return value.result;
}

// The page exposes the same authenticated server operations. No browser secrets,
// account credentials, arbitrary URLs or second authorization system are added.
export function registerAgentBridge(onChange:()=>void) {
  const registry=(document as Document & {readonly modelContext?: Registry}).modelContext;
  if (typeof registry?.registerTool!=='function') return ()=>{};
  const lifecycle=new AbortController();
  void (async()=>{
    const catalog=await rpc('tools/list',{},lifecycle.signal) as {tools:Tool[]};
    if(!Array.isArray(catalog?.tools))throw new Error('Catálogo de ações inválido.');
    for(const tool of catalog.tools) {
      if(lifecycle.signal.aborted)return;
      await registry.registerTool({
        name:tool.name,
        description:tool.description+' Ação do painel privado aberto, usando a sessão autenticada e as validações do servidor.',
        inputSchema:tool.inputSchema,
        annotations:{readOnlyHint:tool.name==='radar_context',untrustedContentHint:true},
        async execute(input:unknown){
          if(input===null||typeof input!=='object'||Array.isArray(input))throw new Error('Envie um objeto com os parâmetros da ação.');
          const result=await rpc('tools/call',{name:tool.name,arguments:input},lifecycle.signal);
          onChange();
          return result;
        },
      },{signal:lifecycle.signal});
    }
  })().catch(error=>{if(!lifecycle.signal.aborted)console.warn('A conexão do agente pela página não foi registrada.',String(error));});
  return ()=>lifecycle.abort();
}
