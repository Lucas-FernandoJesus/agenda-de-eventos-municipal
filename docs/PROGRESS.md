# Progresso — Agenda da Cidade

- **Última atualização:** 2026-08-19
- **Etapa atual:** Entregas 1 a 3 do roadmap concluídas; Prompt 05 — Rotas e detalhes aprovado. Auditoria de coerência e mecanismo de checkpoint de commits concluídos.
- **Última entrega aprovada:** Rotas do catálogo e detalhes, incluindo `/eventos`, `/eventos/realizados`, detalhe por identificador estável, tratamento de evento inexistente, redirecionamento da raiz, página 404, título e foco de página.
- **Próxima atividade prática:** Depois deste checkpoint, confirmar o acesso ao Supabase e iniciar o Prompt 06 — Banco, migrações e RLS.
- **Bloqueios:** A disponibilidade de conta e projeto Supabase ainda não está registrada. Antes de coleta real, permanecem os gates de termos ou reutilização, `robots.txt` quando aplicável, orçamento HTTP, comportamento técnico e identificação do coletor. A coleta do Chapecó Convention continua bloqueada até esclarecimento da reutilização.
- **Decisões pendentes:** Confirmação do ambiente Supabase; validações específicas para ativar UFFS e Câmara; esclarecimento de reutilização do Chapecó Convention; eventual dependência para testes em DOM deverá ser justificada e aprovada antes da instalação.
- **Comandos de verificação disponíveis:** `npm run setup:hooks`, `npm run check:progress`, `npm run dev`, `npm run build`, `npm run typecheck`, `npm run lint`, `npm run test`, `npm run preview` e `git status`.

## Planejamento registrado

- React no navegador e ingestão exclusivamente em Edge Functions.
- PostgreSQL com bruto e normalização versionados, evento canônico separado e proveniência pública segura.
- RLS em todas as tabelas expostas e administração por `admin_memberships` sem autopromoção.
- Publicação transacional e revisão conservadora de correspondências incertas.
- Datas em `timestamptz`, exibição em `America/Sao_Paulo` e dinheiro em centavos com apresentação BRL.
- Autenticação antes da área administrativa.
- Entregas administrativas e de catálogo real divididas em incrementos menores.
- Acessibilidade, estados assíncronos, responsividade e testes aplicados durante cada entrega.

## Estado da implementação

Existe uma aplicação React 19 com TypeScript 6, Vite 8, React Router em modo declarativo, CSS Modules, Oxlint e Vitest. O catálogo usa três eventos fictícios de Chapecó, três categorias com imagens padrão e uma fonte fictícia explicitamente atribuída.

As rotas atuais são:

- `/` redireciona para `/eventos`;
- `/eventos` exibe o catálogo fictício;
- `/eventos/realizados` exibe os encerrados pela data final e possui estado vazio específico;
- `/eventos/:eventoId` busca o evento pelo identificador e mostra detalhes ou estado de evento não encontrado;
- `*` exibe a página não encontrada.

Os detalhes exibem categoria, resumo, público-alvo, início, término, endereço, bairro, preço em BRL, mapa, inscrição quando existente, atribuição, link da fonte e data da última atualização. Datas são apresentadas em `America/Sao_Paulo`. Links externos usam nova aba com `rel="noreferrer"`.

As verificações realizadas em 2026-08-19 passaram: typecheck, lint sem avisos, cinco testes e build de produção. A navegação para eventos realizados foi verificada no navegador com URL, título, foco no `h1`, estado vazio, retorno ao catálogo, Console sem erros e sem rolagem horizontal em 360 px.

Não há configuração do Supabase, migrações, Edge Functions, coletores, autenticação ou dados reais. As funcionalidades atuais de eventos usam somente fixtures locais.

As três fontes aprovadas para protótipo continuam registradas em `docs/SOURCES.md`. Nenhuma coleta em massa foi executada e nenhuma fonte está habilitada para coleta real nesta etapa.

## Entregas concluídas

1. **Governança e planejamento:** instruções, agentes revisores, produto, arquitetura, roadmap, decisões, progresso, critérios de revisão e fontes avaliadas.
2. **Sprint 0 — Ambiente e base React (Prompt 03):** aplicação mínima, scripts, Router, CSS Modules, lint, tipos, teste e build.
3. **Catálogo público com dados fictícios (Prompt 04):** tipos, dados fictícios, categorias, fonte, cartões, lista responsiva, estado vazio, atribuição e teste relevante.
4. **Rotas e detalhes (Prompt 05):** navegação, parâmetros, detalhes, links externos, preço, datas, evento inexistente, 404, realizados, títulos e foco.

## Auditoria de coerência — 2026-08-19

### Alinhamentos confirmados

- O problema, a cidade inicial, os papéis, o escopo do MVP e os itens pós-MVP permanecem coerentes com `kit-prompts-agenda-cidade.md` e `docs/PRODUCT.md`.
- A stack implementada é a aprovada e nenhuma dependência adicional foi introduzida.
- O frontend usa somente dados fictícios; não há coleta no navegador, Supabase antecipado, segredo, credencial ou funcionalidade fora do MVP.
- Fonte e atribuição estão visíveis nos cartões e detalhes; datas e dinheiro seguem as decisões de fuso e BRL.
- A mudança de ordem que coloca autenticação antes da administração está registrada em DEC-014 e prevalece sobre a ordem resumida original do kit.
- A aplicação avançou verticalmente e não antecipou banco, ingestão, autenticação ou administração.

### Pendências conhecidas, sem antecipação de escopo

- Confirmar e registrar a disponibilidade do projeto Supabase antes do Prompt 06.
- Ampliar a cobertura automatizada da rota dinâmica para um evento existente e para um `eventoId` inexistente em uma próxima atividade de testes.
- A separação temporal completa, incluindo fronteiras de meia-noite, eventos de vários dias e atualização enquanto a aplicação permanece aberta, pertence ao Prompt 13.
- A revisão completa de nomes acessíveis repetidos, consistência visual das páginas, contraste e navegação por teclado pertence ao Prompt 14, sem impedir o estado atual do catálogo fictício.
- Dados reais, RLS, autenticação, ingestão, idempotência e proveniência continuam não implementados porque pertencem às próximas entregas.

## Último checkpoint de commit

- **Data do checkpoint:** 2026-08-19
- **Estado do checkpoint:** Entrega aprovada e checkpoint preparado para commit.
- **Concluído neste checkpoint:** Prompt 05 com rotas e detalhes; rota de eventos realizados; auditoria de coerência; atualização de documentação; regra e hook versionado para checkpoints obrigatórios.
- **Pendente ou interrompido:** Confirmação de acesso ao Supabase; itens futuros listados na auditoria sem implementação antecipada.
- **Verificações:** Typecheck, lint sem avisos, cinco testes e build aprovados após as alterações. No navegador, raiz, catálogo, detalhe válido, evento inexistente, realizados e 404 foram validados com títulos e foco corretos; o Console ficou sem erros e não houve rolagem horizontal em 360 px. O hook foi ativado em `.githooks` e bloqueou corretamente a tentativa sem `docs/PROGRESS.md` staged.
- **Próximo passo:** Confirmar o ambiente Supabase e iniciar o Prompt 06 — Banco, migrações e RLS.

## Política de checkpoints

Todo commit deve alterar e incluir este arquivo. O último checkpoint precisa registrar o estado real mesmo quando uma atividade for interrompida. O hook versionado em `.githooks/pre-commit` valida a presença da alteração staged e dos campos mínimos, mas não escreve nem adiciona arquivos automaticamente. Os checkpoints anteriores permanecem recuperáveis pelo histórico do Git.
