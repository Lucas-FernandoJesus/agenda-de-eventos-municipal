# Progresso — Agenda da Cidade

- **Última atualização:** 2026-08-20
- **Etapa atual:** Entregas 1 a 3 concluídas; Prompt 06 — Banco, migrações e RLS em andamento, com a atividade vertical de categorias preparada e revisada estaticamente.
- **Última entrega aprovada:** Rotas do catálogo e detalhes, incluindo catálogo, realizados, detalhe válido ou inexistente, redirecionamento da raiz, 404, título e foco de página.
- **Próxima atividade prática:** Reiniciar o Windows, iniciar o Docker Desktop e executar `npm run supabase:start`, `npm run supabase:db:reset` e `npm run supabase:test:db`.
- **Bloqueio atual:** Docker Desktop 4.87.0 está instalado e WSL/Plataforma de Máquina Virtual foram habilitados, mas o Windows precisa ser reiniciado. O reset e os 19 testes pgTAP ainda não foram executados.
- **Decisões pendentes:** Confirmar a versão principal do PostgreSQL remoto antes de futura ligação; concluir gates da UFFS e Câmara; esclarecer a reutilização do Chapecó Convention; justificar eventual dependência para testes em DOM.

## Estado implementado

- React 19, TypeScript 6, Vite 8, React Router, CSS Modules, Oxlint e Vitest.
- Três eventos fictícios de Chapecó com categoria, atribuição, datas em `America/Sao_Paulo` e valores em BRL.
- Rotas `/eventos`, `/eventos/realizados`, `/eventos/:eventoId`, redirecionamento de `/` e página 404.
- Supabase CLI `2.115.0`, configuração somente local, migração inicial de categorias e teste pgTAP com 19 asserções.
- Nenhuma ligação com o Supabase remoto; sem autenticação, Edge Functions, coletores ou dados reais.

## Prompt 06 em andamento

- `supabase/migrations/20260820000100_create_categories.sql` cria categorias, constraints, trigger de `updated_at`, RLS e leitura pública somente de registros ativos.
- `anon` e `authenticated` não possuem escrita; leitura administrativa de inativos aguarda `admin_memberships` e `is_admin()`.
- `supabase/tests/database/categories.test.sql` verifica estrutura, seed, privilégios, visibilidade, negação de escrita, constraints e trigger.
- A revisão estática de SQL, RLS, configuração, variáveis e segredos foi aprovada. A execução PostgreSQL permanece pendente após reinicialização.

## Verificações e achados atuais

- Em 2026-08-20 passaram `npm run check:context`, typecheck, lint, cinco testes, build e `git diff --check`.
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
- **Estado do checkpoint:** Prompt 06 parcial e verificável; ambiente local e atividade de categorias preparados, com execução PostgreSQL bloqueada até a reinicialização.
- **Concluído neste checkpoint:** Supabase CLI local versionada; migração e 19 testes de categorias; instalação documentada de Docker/WSL; auditoria de integridade; orçamento seletivo de contexto; prompts divididos; rotina `FAZER COMMIT` unificada com push para `origin/main`.
- **Pendente ou interrompido:** Reiniciar o Windows, iniciar o engine Docker e obter reset limpo com 19/19 pgTAP; depois continuar as atividades verticais do Prompt 06.
- **Verificações:** Contexto, typecheck, lint, cinco testes, build, diff e navegação manual aprovados; SQL/RLS revisados estaticamente. Reset e pgTAP ainda não executados pelo bloqueio ambiental registrado.
- **Próximo passo:** Reiniciar o Windows e validar localmente a migração e os testes do banco.

## Política de checkpoints

Todo commit deve alterar e incluir este arquivo com estado, concluído, pendência, verificações e próximo passo fiéis. O hook valida a versão staged, não escreve arquivos e não deve ser contornado com `--no-verify`. Checkpoints antigos permanecem no histórico do Git.
