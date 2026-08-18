# Progresso — Agenda da Cidade

- **Última atualização:** 2026-08-18
- **Etapa atual:** Sprint 0 — Ambiente e base React concluído e aprovado (Prompt 03).
- **Última entrega aprovada:** Base React com TypeScript e Vite, rota inicial, CSS Modules, lint, verificação de tipos, teste básico e build de produção.
- **Próxima atividade prática:** Catálogo público com dados fictícios, iniciado somente quando o usuário solicitar o Prompt 04.
- **Bloqueios:** Nenhum bloqueio para o catálogo fictício. A etapa de banco depende da criação da conta/projeto Supabase. Antes de qualquer coleta real, devem ser concluídos os gates de termos ou reutilização, `robots.txt` quando aplicável, orçamento HTTP, comportamento técnico e identificação do coletor. A coleta do Chapecó Convention permanece bloqueada até esclarecimento da reutilização.
- **Decisões pendentes:** Validações específicas para ativar UFFS e Câmara; esclarecimento de reutilização do Chapecó Convention; eventual dependência para testes em DOM deverá ser justificada e aprovada antes da instalação.
- **Comandos de verificação disponíveis:** `npm run dev`, `npm run build`, `npm run typecheck`, `npm run lint`, `npm run test`, `npm run preview` e `git status`.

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

Existe uma aplicação mínima React 19 com TypeScript 6 e Vite 8. O projeto possui React Router em modo declarativo, CSS Modules, Oxlint e Vitest. A rota `/` exibe somente a tela “Agenda da Cidade — Projeto em preparação”.

As verificações finais do Sprint 0 passaram em 2026-08-18: typecheck, lint sem erros ou avisos, um teste básico e build de produção. A interface foi conferida em largura reduzida e o Console do navegador ficou sem erros.

Não há configuração do Supabase, migrações, Edge Functions, coletores ou funcionalidades de eventos.

As três fontes aprovadas para protótipo continuam registradas em `docs/SOURCES.md`. Nenhuma coleta em massa foi executada e nenhuma fonte está habilitada para coleta real nesta etapa.
