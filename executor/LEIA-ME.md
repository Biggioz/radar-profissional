# Executor local

Código original do controlador local, com caminhos pessoais substituídos por configuração. O executor não roda dentro do Worker e depende de uma sessão autorizada do Codex e do plugin da sua própria instância.

- Node.js 24 e Codex disponíveis no PATH.
- RADAR_CODEX_EXE: caminho opcional para o executável do Codex.
- RADAR_TOOL_PREFIX: namespace do plugin privado da sua instância.
- Ajuste o endereço do manual em worker.mjs para sua instância.
- install.ps1 cria configuração em .runtime e um atalho de inicialização do Windows; execute somente se quiser habilitar essa inicialização.

Teste: npm test. A publicação do código não inicia o executor nem autoriza candidaturas. .runtime e outputs são privados e ficam fora do Git.
