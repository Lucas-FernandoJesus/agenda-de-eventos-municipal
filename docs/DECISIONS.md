# Decisões — Agenda da Cidade

Este documento registra decisões permanentes. Hipóteses e sugestões ainda não aprovadas não devem ser incluídas como decisões.

## DEC-001 — Stack inicial

- **Data:** 2026-08-18
- **Decisão:** Usar React com TypeScript, Vite, React Router em abordagem inicialmente simples, CSS Modules, Supabase (PostgreSQL, autenticação e controle de acesso), Supabase Edge Functions, Supabase Cron ou mecanismo aprovado equivalente, npm, Vitest e Git.
- **Contexto:** O projeto deve ensinar React e chegar a um MVP publicável com dados, autenticação, controle de acesso e ingestão no servidor.
- **Alternativas:** Outras bibliotecas de frontend, backend próprio em Node.js e infraestrutura própria de crawling foram consideradas possibilidades futuras, mas não são necessárias para o MVP.
- **Consequência:** Mudanças de stack exigem problema técnico concreto, consulta à documentação oficial e autorização. A coleta não poderá ocorrer no navegador.
- **Status:** Aprovada.

## DEC-002 — Sem cadastro de eventos por usuários

- **Data:** 2026-08-18
- **Decisão:** Visitantes, usuários cadastrados e organizadores não cadastrarão eventos no MVP; não haverá papel de organizador.
- **Contexto:** O fluxo principal do MVP é agregar eventos de fontes públicas configuradas.
- **Alternativas:** Cadastro aberto, cadastro autenticado e painel de organizador.
- **Consequência:** O produto concentra validação, segurança e interface no catálogo, nos interesses e na operação administrativa da ingestão.
- **Status:** Aprovada.

## DEC-003 — Ingestão por fontes públicas configuradas

- **Data:** 2026-08-18
- **Decisão:** A ingestão consultará somente fontes públicas explicitamente configuradas e aprovadas e será executada no servidor.
- **Contexto:** Eventos locais estão dispersos, mas a coleta precisa ser legal, técnica e operacionalmente controlável.
- **Alternativas:** Coleta no navegador, entrada manual e busca indiscriminada na web.
- **Consequência:** Cada fonte exigirá evidência, limites, atribuição, rastreabilidade e adaptador; credenciais administrativas não ficarão no frontend.
- **Status:** Aprovada.

## DEC-004 — Poucas fontes reais no início

- **Data:** 2026-08-18
- **Decisão:** O MVP começará com poucas fontes reais, conhecidas, autorizadas e tecnicamente suportadas, sem crawler geral da internet.
- **Contexto:** Cada nova fonte aumenta o custo de avaliação, parsing, testes, manutenção e operação.
- **Alternativas:** Rastrear amplamente a web, usar navegador headless para páginas arbitrárias ou aceitar automaticamente novas fontes.
- **Consequência:** A expansão será incremental; páginas protegidas ou que exijam contorno técnico não serão coletadas.
- **Status:** Aprovada.

## DEC-005 — Recursos sociais avançados fora do MVP

- **Data:** 2026-08-18
- **Decisão:** Amizades, convites, chat, comentários, notificações e recomendações personalizadas ficam fora do MVP.
- **Contexto:** Esses recursos não são necessários para validar o fluxo de descoberta, ingestão, publicação e interesse em eventos.
- **Alternativas:** Incluir parte ou todos os recursos sociais na primeira versão.
- **Consequência:** Esses itens podem permanecer no backlog pós-MVP, mas não devem interferir nas entregas do MVP.
- **Status:** Aprovada.

## DEC-006 — Cidade inicial do MVP

- **Data:** 2026-08-18
- **Decisão:** Atender inicialmente Chapecó, Santa Catarina (SC).
- **Contexto:** O MVP deve começar com uma única cidade para manter controláveis a descoberta de fontes, a normalização e a operação das integrações.
- **Alternativas:** Outras cidades ou uma abrangência regional não foram selecionadas para a primeira versão.
- **Consequência:** A pesquisa e a aprovação das primeiras fontes públicas serão direcionadas a eventos de Chapecó. Qualquer ampliação geográfica exigirá avaliação posterior de escopo e fontes.
- **Status:** Aprovada.

## DEC-007 — Limites entre frontend, ingestão e banco

- **Data:** 2026-08-18
- **Decisão:** O frontend acessará somente o Supabase sob RLS e comandos administrativos autorizados. Toda consulta a fontes externas ocorrerá em Edge Functions. O Cron apenas agendará invocações por fonte, e o banco garantirá constraints, idempotência, proveniência e autorização.
- **Contexto:** Coleta no navegador exporia regras, permitiria abuso das fontes e poderia vazar credenciais administrativas.
- **Alternativas:** Coleta no frontend, backend próprio em Node.js ou lógica de parsing dentro do Cron.
- **Consequência:** Nenhuma fonte externa ou `service role key` ficará no bundle. Falhas e limites serão isolados por fonte.
- **Status:** Aprovada.

## DEC-008 — Bruto e normalização versionados separados do evento canônico

- **Data:** 2026-08-18
- **Decisão:** Preservar identidade lógica da fonte, snapshots brutos por hash e normalizações por versão do parser, mantendo o evento canônico separado e ligado por proveniência.
- **Contexto:** Reprocessamento, alteração da fonte e correção administrativa precisam ser rastreáveis sem perda do conteúdo anterior.
- **Alternativas:** Manter somente o último payload ou gravar diretamente no evento público.
- **Consequência:** O mesmo hash será idempotente; uma mudança cria nova versão; outro parser poderá reprocessar o bruto sem nova consulta; correções canônicas não serão sobrescritas silenciosamente.
- **Status:** Aprovada.

## DEC-009 — Associação administrativa separada do perfil

- **Data:** 2026-08-18
- **Decisão:** Administradores serão identificados pela tabela `admin_memberships`, não por um campo editável em `profiles`.
- **Contexto:** Permitir atualização do próprio perfil com coluna de papel aumentaria o risco de autopromoção.
- **Alternativas:** Campo `role` no perfil ou papel controlado apenas pela interface.
- **Consequência:** Usuários poderão manter dados do próprio perfil sem poder criar ou alterar associação administrativa. A autorização efetiva continuará em RLS e operações server-side.
- **Status:** Aprovada.

## DEC-010 — Proveniência pública segura e publicação transacional

- **Data:** 2026-08-18
- **Decisão:** `event_provenance` armazenará somente o snapshot público necessário de nome, atribuição e URL da fonte. A configuração de `sources` continuará privada. A transição para publicado será uma operação transacional que valide campos obrigatórios, categoria e proveniência.
- **Contexto:** O catálogo precisa atribuir a origem sem expor termos, erros e configuração do adaptador. A exigência de proveniência envolve mais de uma tabela e não pode ser garantida por um `CHECK` isolado.
- **Alternativas:** Liberar leitura pública de `sources` ou permitir atualização direta do status do evento.
- **Consequência:** Visitantes obtêm atribuição segura, mas não dados operacionais. Eventos incompletos ou sem fonte válida não podem ser publicados.
- **Status:** Aprovada.

## DEC-011 — Revisão inicial e deduplicação conservadora

- **Data:** 2026-08-18
- **Decisão:** Publicações e mudanças relevantes importadas passarão inicialmente por revisão. Igualdade aproximada de título, data e local somente indicará possível duplicidade; mesclagem entre fontes será manual até existir regra determinística aprovada e testada.
- **Contexto:** As fontes iniciais possuem campos incertos, e falsos positivos não podem ser publicados como fatos.
- **Alternativas:** Publicação e mesclagem automáticas desde a primeira integração.
- **Consequência:** O MVP prioriza exatidão e rastreabilidade. Automação futura será aprovada por fonte e campo.
- **Status:** Aprovada.

## DEC-012 — Datas, condição temporal e valores monetários

- **Data:** 2026-08-18
- **Decisão:** Persistir instantes em `timestamptz`, apresentar em `America/Sao_Paulo`, calcular realizado por `end_at`, armazenar preço em centavos inteiros e exibir em BRL. Gratuito usa preço `NULL`.
- **Contexto:** Datas de fontes externas e valores precisam de uma representação consistente e testável.
- **Alternativas:** Armazenar texto local, persistir `is_past` ou usar ponto flutuante para preço.
- **Consequência:** Não haverá atualização manual da condição temporal, nem erro de precisão monetária. Datas sem informação suficiente permanecem em revisão.
- **Status:** Aprovada.

## DEC-013 — Ativação conservadora e limites por fonte

- **Data:** 2026-08-18
- **Decisão:** Aprovação documental, ativação da coleta e condição operacional serão estados separados. UFFS e Câmara permanecem pendentes de ativação; Chapecó Convention permanece bloqueada para coleta real. Cada fonte terá orçamento, timeout, limite de itens e política de tentativa próprios.
- **Contexto:** Aprovação para protótipo não equivale a autorização para iniciar coleta automatizada, e uma sincronização pode realizar mais de uma requisição.
- **Alternativas:** Um único estado ativo/inativo e limites globais implícitos.
- **Consequência:** Fonte não liberada realiza zero chamadas HTTP. Cron só será ativado após execução manual estável e gates concluídos.
- **Status:** Aprovada.

## DEC-014 — Rotas, estado do frontend e ordem educacional

- **Data:** 2026-08-18
- **Decisão:** `/eventos` será a rota canônica; realizados terão rota separada; filtros e paginação ficarão na URL; Context será reservado à autenticação. Autenticação e guards serão ensinados antes da área administrativa, e entregas grandes de administração e catálogo real serão divididas.
- **Contexto:** O usuário está aprendendo React, e a primeira proposta de ordem colocava administração antes da restauração de sessão e concentrava responsabilidades demais em algumas etapas.
- **Alternativas:** Estado global adicional, filtros apenas em estado local e administração antes da autenticação.
- **Consequência:** O histórico do navegador preserva filtros, não haverá guard administrativo provisório e cada entrega permanece pequena e demonstrável. Não haverá inicialmente rotas `/conta` ou `/meus-interesses` sem novo caso de uso.
- **Status:** Aprovada.

## DEC-015 — Checkpoint de progresso obrigatório em todo commit

- **Data:** 2026-08-19
- **Decisão:** Todo commit normal deve incluir uma atualização staged de `docs/PROGRESS.md`, mesmo quando a entrega estiver parcial. O checkpoint registra estado, trabalho concluído, pendências ou ponto de interrupção, verificações e próximo passo. Um hook versionado bloqueia o commit quando essa atualização estiver ausente ou sem a estrutura mínima.
- **Contexto:** O catálogo e as rotas evoluíram enquanto `README.md`, `docs/ROADMAP.md` e `docs/PROGRESS.md` permaneceram descrevendo etapas anteriores. Interrupções no meio de uma entrega também precisam ser recuperáveis a partir do repositório, sem depender da memória da conversa.
- **Alternativas:** Depender apenas de atualização manual sem validação; gerar e adicionar automaticamente um texto genérico durante o commit; manter um arquivo de log crescente fora do progresso.
- **Consequência:** Cada clone ativa o hook com `npm run setup:hooks`; commits ficam bloqueados até existir um checkpoint fiel e staged. O hook não escreve nem adiciona arquivos automaticamente, evitando incluir mudanças não revisadas. O histórico do Git preserva os checkpoints anteriores. `--no-verify` não deve ser usado para contornar a regra.
- **Status:** Aprovada.

## Modelo para novas decisões

### DEC-XXX — Título

- **Data:** AAAA-MM-DD
- **Decisão:** O que foi decidido.
- **Contexto:** Problema e circunstâncias.
- **Alternativas:** Opções consideradas.
- **Consequência:** Efeitos e trade-offs.
- **Status:** Proposta, aprovada, substituída ou rejeitada.
