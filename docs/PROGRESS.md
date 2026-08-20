# Progresso — Agenda da Cidade

- **Última atualização:** 2026-08-20
- **Etapa atual:** Entregas 1 a 3 concluídas; Prompt 06 — Banco, migrações e RLS em andamento, com categorias aprovadas e a estrutura inicial de `profiles` implementada parcialmente.
- **Última entrega aprovada:** Atividade vertical de categorias, com migração reaplicada localmente e 19/19 testes pgTAP aprovados.
- **Próxima atividade prática:** Adicionar ao teste de `profiles` as asserções de chave estrangeira e ordem dos timestamps para completar o plano de 8 testes; depois implementar criação automática, privilégios e RLS.
- **Bloqueio atual:** `profiles.test.sql` planeja 8 testes, mas executa apenas 6; o pgTAP termina com `Bad plan` até as duas asserções faltantes serem adicionadas.
- **Decisões pendentes:** Confirmar a versão principal do PostgreSQL remoto antes de futura ligação; concluir gates da UFFS e Câmara; esclarecer a reutilização do Chapecó Convention; justificar eventual dependência para testes em DOM.

## Estado implementado

- React 19, TypeScript 6, Vite 8, React Router, CSS Modules, Oxlint e Vitest.
- Três eventos fictícios de Chapecó com categoria, atribuição, datas em `America/Sao_Paulo` e valores em BRL.
- Rotas `/eventos`, `/eventos/realizados`, `/eventos/:eventoId`, redirecionamento de `/` e página 404.
- Supabase CLI `2.115.0`, configuração somente local, migração inicial de categorias e teste pgTAP com 19 asserções.
- Migração parcial de `profiles` com vínculo a `auth.users`, `display_name`, timestamps e constraints de nome e ordem temporal.
- Teste parcial de `profiles` comprova tabela, chave primária, nome opcional, nome válido e rejeição de nome vazio ou com espaços externos.
- Nenhuma ligação com o Supabase remoto; sem autenticação, Edge Functions, coletores ou dados reais.

## Prompt 06 em andamento

- `supabase/migrations/20260820000100_create_categories.sql` cria categorias, constraints, trigger de `updated_at`, RLS e leitura pública somente de registros ativos.
- `anon` e `authenticated` não possuem escrita; leitura administrativa de inativos aguarda `admin_memberships` e `is_admin()`.
- `supabase/tests/database/categories.test.sql` verifica estrutura, seed, privilégios, visibilidade, negação de escrita, constraints e trigger.
- `npm run supabase:start`, `npm run supabase:db:reset` e `npm run supabase:test:db` concluíram com sucesso, incluindo 19/19 asserções pgTAP.
- As revisões pós-execução de segurança do banco e ingestão aprovaram a atividade de categorias sem bloqueios.
- `supabase/migrations/20260820000200_create_profiles.sql` inicia a vertical de perfis, ainda sem trigger de criação automática, privilégios ou RLS.
- `supabase/tests/database/profiles.test.sql` contém 6 asserções válidas, mas declara plano de 8; faltam os testes de FK e ordem dos timestamps.

## Verificações e achados atuais

- Em 2026-08-20 passaram `npm run check:context`, typecheck, lint, cinco testes, build e `git diff --check`.
- Em 2026-08-20 também passaram o reset local completo e 19/19 testes pgTAP de categorias.
- A migração parcial de `profiles` foi aplicada por reset local e os 19 testes de categorias continuam passando.
- O teste de banco mais recente falhou somente por plano incompleto: 8 planejados, 6 executados e nenhuma das 6 asserções executadas falhou.
- No navegador, as rotas atuais, foco no `h1`, estado vazio, Console limpo e ausência de rolagem horizontal em 360 px foram confirmados.
- Nenhum padrão de credencial real foi encontrado; `.env.example` contém apenas variáveis públicas vazias.
- Pendências futuras: classificação temporal compartilhada no Prompt 13; nomes acessíveis, imagem decorativa e contraste de foco no Prompt 14; testes da rota dinâmica em atividade de testes apropriada.
- O hook exige `docs/PROGRESS.md` staged, mas a revisão manual do último checkpoint continua obrigatória antes de todo commit.

## Eficiência de contexto

- `AGENTS.md` exige somente este arquivo por completo e roteia os demais documentos autoritativos por assunto e seção.
- `npm run check:context` aplica orçamento ao contexto obrigatório; o pre-commit mede as versões staged.
- Os prompts foram preservados em 45 arquivos sob `docs/prompts/`, com índice, links, identificadores e limite individual verificados. `FAZER COMMIT` agora reúne checkpoint, commit e push seguro para `origin/main`; o antigo R06B foi removido. O monólito de origem tinha SHA-256 `0fdbd3833b15f2342d7585e309f1e63eae907d20addd1a01ab1414ade9635fb3`.
- Limites e procedimento de melhoria estão em `docs/context-budget.json` e `docs/CONTEXT_EFFICIENCY.md`. O histórico detalhado dos checkpoints anteriores permanece no Git, não neste contexto obrigatório.

## Último checkpoint de commit

- **Data do checkpoint:** 2026-08-20
- **Estado do checkpoint:** Prompt 06 parcial; categorias aprovadas e estrutura inicial de `profiles` criada, com teste pgTAP interrompido por plano incompleto.
- **Concluído neste checkpoint:** Reset local e 19/19 testes de categorias; tabela `profiles` com FK, dados básicos e constraints; seis asserções de perfil executadas sem falha.
- **Pendente ou interrompido:** Acrescentar duas asserções para corresponder a `plan(8)`; depois criar perfil automaticamente, configurar grants por coluna, habilitar RLS e testar autorização.
- **Verificações:** Migração parcial aplicada por reset; categorias aprovadas; pgTAP de perfil executou 6 asserções válidas, mas a suíte terminou com `Bad plan` porque 8 foram planejadas.
- **Próximo passo:** Retomar em `supabase/tests/database/profiles.test.sql`, adicionando os testes de FK (`23503`) e `updated_at >= created_at` (`23514`).

## Política de checkpoints

Todo commit deve alterar e incluir este arquivo com estado, concluído, pendência, verificações e próximo passo fiéis. O hook valida a versão staged, não escreve arquivos e não deve ser contornado com `--no-verify`. Checkpoints antigos permanecem no histórico do Git.
