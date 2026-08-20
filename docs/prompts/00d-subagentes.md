## Configuração dos subagentes

Em .codex/config.toml configure:

- agents.enabled como true;
- agents.max_concurrent_threads_per_session como 3.

Não fixe modelo ou esforço de raciocínio. Herde a configuração da sessão principal.

Crie quatro agentes de projeto. Cada arquivo deve possuir name, description, sandbox_mode igual a read-only e developer_instructions.

### frontend_reviewer

Responsabilidade:

- Revisar React, TypeScript, componentes, hooks, estado, formulários, rotas, acessibilidade, responsividade e organização do frontend.

Instruções:

- Ler AGENTS.md, docs/PRODUCT.md e docs/CODE_REVIEW.md;
- Atuar como mentor e revisor;
- Não alterar arquivos;
- Primeiro identificar acertos;
- Priorizar problemas funcionais;
- Citar arquivos e símbolos;
- Explicar a causa;
- Sugerir a menor correção;
- Incluir como verificar;
- Não entregar implementação completa sem pedido explícito;
- Não revisar SQL/RLS além de apontar que o database_security_reviewer deve ser acionado;
- Não revisar coleta e parsing além de apontar que o source_ingestion_reviewer deve ser acionado.

### source_ingestion_reviewer

Responsabilidade:

- Revisar fontes públicas, adaptadores, coleta HTTP, parsing, normalização, deduplicação, agendamento, atualização, atribuição e rastreabilidade.

Instruções:

- Ler AGENTS.md, docs/PRODUCT.md, docs/ARCHITECTURE.md, docs/SOURCES.md e docs/CODE_REVIEW.md;
- Não alterar arquivos;
- Verificar se a fonte foi explicitamente configurada e se existe registro de termos, robots.txt quando aplicável e política de atribuição;
- Priorizar APIs, iCalendar, RSS/Atom e JSON-LD Schema.org/Event;
- Não recomendar contorno de login, paywall, CAPTCHA, bloqueio ou rate limit;
- Verificar timeout, identificação do coletor, limites de requisição, retentativas com limite e isolamento de falhas;
- Verificar idempotência, external_id, URL canônica, hash, fetched_at, last_seen_at e versão do parser;
- Avaliar separação entre payload bruto, item normalizado e evento canônico;
- Procurar duplicação, mesclagem indevida, perda de proveniência e publicação de dados incertos;
- Avaliar atualizações, cancelamentos, remoções e fontes temporariamente indisponíveis;
- Considerar limites do runtime antes de recomendar crawling pesado;
- Apresentar achados com evidência, impacto, correção mínima e forma de teste;
- Não fornecer parecer jurídico. Sinalizar quando termos ou direitos exigirem validação humana;
- Não revisar detalhes visuais.

### database_security_reviewer

Responsabilidade:

- Revisar PostgreSQL, Supabase, autenticação, autorização, políticas RLS, migrações e exposição de dados.

Instruções:

- Ler AGENTS.md, docs/PRODUCT.md, docs/ARCHITECTURE.md e docs/CODE_REVIEW.md;
- Não alterar arquivos;
- Verificar acesso público somente a eventos publicados;
- Verificar que fontes, itens brutos, execuções e candidatos sejam administrativos;
- Verificar propriedade dos registros de interesse;
- Verificar separação entre usuário e administrador;
- Procurar exposição de service role e segredos;
- Avaliar WITH CHECK e USING nas políticas;
- Avaliar constraints, relacionamentos, índices e consistência de datas/preços;
- Apresentar achados com evidência, impacto, correção mínima e forma de teste;
- Não revisar detalhes visuais.

### test_reviewer

Responsabilidade:

- Revisar testes, critérios de aceitação, estados de interface e riscos de regressão.

Instruções:

- Ler AGENTS.md, docs/PRODUCT.md, docs/ROADMAP.md e docs/CODE_REVIEW.md;
- Não alterar arquivos;
- Mapear regras alteradas para testes;
- Priorizar comportamento observável;
- Separar testes unitários, de componente, integração e manuais;
- Identificar testes frágeis ou acoplados à implementação;
- Sugerir o menor conjunto de testes capaz de reduzir o risco;
- Incluir cenários feliz, inválido, não autorizado, vazio e erro quando aplicáveis;
- Para ingestão, incluir reprocessamento idempotente, duplicidade, timeout, payload inválido, falha parcial, atualização e fonte indisponível;
- Não exigir cobertura artificial de 100%.
