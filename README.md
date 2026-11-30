# Radar Profissional

Painel de oportunidades e candidaturas que organiza regras de busca, aderência a vagas, evolução profissional, retornos e pedidos de execução para um agente. Código original de um projeto existente, distribuído com dados fictícios.

## O que o projeto demonstra

- Motor determinístico de aderência com pesos, requisitos eliminatórios e tratamento explícito de informações desconhecidas.
- Filtros por localização, contrato, remuneração, recência e modelo de trabalho.
- Deduplicação de oportunidades e estatísticas condicionadas a amostras comparáveis.
- Fila durável, exclusão mútua de execuções, cotas, pausas e lotes manuais com prazo.
- Separação entre pedido, preparação, envio confirmado e resultado incerto, com evidências.
- Integração MCP para coordenação de agentes e armazenamento privado de documentos.

## Tecnologias e arquitetura

TypeScript, React 19, Next.js/Vinext, Tailwind CSS, Drizzle, Cloudflare Workers, D1 e R2. O motor de análise não requer API paga de IA. Ações externas dependem de um agente autorizado, das conexões do proprietário e das regras da instância.

| Pasta | Responsabilidade |
| --- | --- |
| app/ | Painel, autenticação, APIs e endpoint MCP |
| lib/ | Regras, validação, fila, persistência e análise de mercado |
| components/ | Componentes da interface |
| drizzle/ | Migrações do banco |
| build/ e scripts/ | Integração da plataforma e execução do framework |
| tests/ | Testes de regras, execução, deduplicação e mercado |
| executor/ | Controlador local opcional para uma sessão autorizada |

## Preparar o ambiente

Use Node.js 24. A aplicação depende de Workers/D1/R2 e da autenticação da plataforma; iniciar o frontend sozinho não substitui esses serviços.

~~~sh
npm ci
# Copie .openai/hosting.example.json para .openai/hosting.json
npm run dev
~~~

Para uma nova implantação, copie .openai/hosting.example.json para .openai/hosting.json, configure sua própria identidade e os bindings DB e BUCKET, aplique as migrações e mantenha o acesso privado. A configuração e os segredos da instância original não são distribuídos.

## Verificar

~~~sh
npm test
npm run check
npm run build
cd executor
npm test
~~~

Os testes de API em tests/api.smoke.mjs exigem um servidor local configurado e não fazem parte de npm test. O executor é opcional; sua configuração está em executor/LEIA-ME.md. Publicar o código não inicia automações nem autoriza candidaturas.

## Privacidade e limites

lib/seed.ts contém apenas fixtures sintéticas e URLs example.com. Nenhum histórico pessoal, currículo, mensagem privada, documento ou credencial acompanha esta distribuição. As confirmações históricas existentes no seed são cenários de teste fictícios.

O painel registra solicitações; execução de navegador e IA ocorre fora do Worker. Acesso a plataformas, formulários, CAPTCHA e autenticação exigem validação em cada ambiente. Não há garantia de envio, entrevista, contratação ou acesso contínuo.

Consulte [operação](public/operacao.md), [segurança](SECURITY.md) e [origem da publicação](PUBLICATION.md).
