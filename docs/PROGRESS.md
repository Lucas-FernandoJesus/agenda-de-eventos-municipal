# Progresso — Agenda da Cidade

- **Última atualização:** 2026-08-21
- **Etapa atual:** Entregas 1 a 3 concluídas; Prompt 06 — Banco, migrações e RLS em andamento, com as verticais de categorias e perfis aprovadas localmente.
- **Última entrega aprovada:** Perfis vinculados ao Supabase Auth, criados automaticamente, protegidos por privilégios por coluna e RLS, com 18/18 testes pgTAP aprovados.
- **Próxima atividade prática:** Modelar `admin_memberships` e a função `is_admin()` com provisionamento privilegiado e testes negativos; depois integrar a leitura administrativa de categorias inativas.
- **Bloqueio atual:** Nenhum bloqueio técnico local; o projeto Supabase remoto permanece intencionalmente desconectado.
- **Decisões pendentes:** Confirmar a versão principal do PostgreSQL remoto antes de futura ligação; concluir gates da UFFS e Câmara; esclarecer a reutilização do Chapecó Convention; justificar eventual dependência para testes em DOM.

## Estado implementado

- React 19, TypeScript 6, Vite 8, React Router, CSS Modules, Oxlint e Vitest.
- Três eventos fictícios de Chapecó com categoria, atribuição, datas em `America/Sao_Paulo` e valores em BRL.
- Rotas `/eventos`, `/eventos/realizados`, `/eventos/:eventoId`, redirecionamento de `/` e página 404.
- Supabase CLI `2.115.0`, configuração somente local, migração de categorias e teste pgTAP com 19 asserções.
- `profiles` possui vínculo a `auth.users`, criação automática, timestamps automáticos, constraints, privilégios mínimos e RLS para leitura e atualização do próprio perfil.
- `authenticated` lê somente o próprio perfil e atualiza somente `display_name`; `anon` não acessa perfis e identidade ou timestamps não são editáveis pelo frontend.
- Nenhuma ligação com o Supabase remoto; sem autenticação, Edge Functions, coletores ou dados reais.

## Prompt 06 em andamento

- `supabase/migrations/20260820000100_create_categories.sql` cria categorias, constraints, trigger de `updated_at`, RLS e leitura pública somente de registros ativos.
- `anon` e `authenticated` não possuem escrita; leitura administrativa de inativos aguarda `admin_memberships` e `is_admin()`.
- `supabase/tests/database/categories.test.sql` verifica estrutura, seed, privilégios, visibilidade, negação de escrita, constraints e trigger.
- `npm run supabase:start`, `npm run supabase:db:reset` e `npm run supabase:test:db` concluíram com sucesso, incluindo 19/19 asserções pgTAP.
- As revisões pós-execução de segurança do banco e ingestão aprovaram a atividade de categorias sem bloqueios.
- `supabase/migrations/20260820000200_create_profiles.sql` cria perfis automaticamente após inserção em `auth.users`, mantém `updated_at`, revoga privilégios amplos e libera somente leitura e atualização de `display_name` do próprio perfil.
- A função de criação automática usa `SECURITY DEFINER`, `search_path` vazio, nomes qualificados e não pode ser chamada diretamente por `public`.
- `supabase/tests/database/profiles.test.sql` executa 18 asserções de estrutura, constraints, triggers, privilégios e isolamento entre usuários; a suíte completa possui 37 testes pgTAP.

## Verificações e achados atuais

- Em 2026-08-21 passaram `npm run check:context`, typecheck, lint, cinco testes Vitest, build e `git diff --check`.
- Em 2026-08-21 também passaram o reset local completo e 37/37 testes pgTAP: 19 de categorias e 18 de perfis.
- A revisão de segurança confirmou RLS ativa, ausência de acesso anônimo, isolamento por `auth.uid()` e atualização restrita a `display_name`; nenhuma regra de ingestão é aplicável a esta vertical.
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

- **Data do checkpoint:** 2026-08-21
- **Estado do checkpoint:** Prompt 06 parcial; categorias e perfis aprovados localmente, sem ligação com o Supabase remoto.
- **Concluído neste checkpoint:** Criação automática de perfil, trigger de `updated_at`, grants por coluna, políticas RLS de leitura e atualização do próprio perfil e 18 testes de autorização e integridade.
- **Pendente ou interrompido:** Criar `admin_memberships`, `is_admin()` e as demais tabelas do modelo; a leitura administrativa de categorias inativas continua aguardando essa dependência.
- **Verificações:** Contexto, typecheck, lint, cinco testes Vitest, build, reset local, 37 testes pgTAP, revisão de segredos e `git diff --check` aprovados.
- **Próximo passo:** Iniciar a vertical de `admin_memberships` e `is_admin()` com testes de provisionamento privilegiado, negação de autopromoção e `search_path` fixo.

## Política de checkpoints

Todo commit deve alterar e incluir este arquivo com estado, concluído, pendência, verificações e próximo passo fiéis. O hook valida a versão staged, não escreve arquivos e não deve ser contornado com `--no-verify`. Checkpoints antigos permanecem no histórico do Git.
