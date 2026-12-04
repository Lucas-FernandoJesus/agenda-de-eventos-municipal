# Agenda da Cidade — Local Events Aggregator

🇺🇸 [English](#-english) · 🇧🇷 [Português](#-português)

## 🇺🇸 English

An educational project to build, step by step, an aggregator of local events collected from configured public sources, using React with TypeScript and Supabase. It is being developed incrementally, with documented architecture, roadmap and decisions.

### Features

- Public event catalog with routes for upcoming, past and event details (fictional data for now)
- Versioned Supabase database with migrations, Row Level Security and pgTAP tests
- Profiles linked to Supabase Auth with column-level privileges
- Commit hooks that enforce a progress checkpoint and context checks

### Tech stack

React 19 · TypeScript · Vite · React Router · Supabase (PostgreSQL, RLS, pgTAP) · Vitest · Oxlint

### How to run

```bash
npm ci
npm run setup:hooks
npm run dev
```

Full local setup (Docker/WSL 2 and local database) is documented in [`docs/LOCAL_SETUP.md`](docs/LOCAL_SETUP.md).

## 🇧🇷 Português

Projeto educacional para construir, passo a passo, um agregador de eventos locais obtidos de fontes públicas previamente configuradas. O objetivo é chegar a um MVP funcional e publicável enquanto o usuário aprende React com TypeScript.

### Estado atual

A base React com TypeScript e Vite, o catálogo público com dados fictícios e as rotas de catálogo, realizados, detalhes e página não encontrada já foram implementados. A primeira atividade de banco está em andamento: o projeto possui Supabase CLI versionada, configuração local, migração de categorias e testes pgTAP, ainda sem ligação com o projeto remoto. Autenticação, Edge Functions, coletores e dados reais ainda não foram implementados.

O estado detalhado, inclusive trabalho parcial, bloqueios e próximo passo, fica em [docs/PROGRESS.md](docs/PROGRESS.md).

### Desenvolvimento local

O roteiro completo para preparar outro Windows, instalar Docker/WSL 2 e validar o banco local está em [docs/LOCAL_SETUP.md](docs/LOCAL_SETUP.md).

Para um ambiente já preparado:

```bash
npm ci
npm run setup:hooks
npm run dev
```

Scripts de verificação disponíveis:

```bash
npm run check:context
npm run typecheck
npm run lint
npm run test
npm run build
```

### Checkpoints de commit

Os hooks versionados são ativados uma vez por clone com `npm run setup:hooks`. Todo commit normal deve incluir uma atualização staged de `docs/PROGRESS.md`, mesmo quando a entrega estiver parcial. O hook apenas valida o checkpoint; ele não altera nem adiciona arquivos automaticamente.

Quando quiser versionar e publicar o estado atual, use a chamada `FAZER COMMIT`. Ela executa revisão, checkpoint, verificações, commit e push somente para `origin/main`, sem force e sem contornar os hooks.

### Documentação

- [Produto](docs/PRODUCT.md)
- [Arquitetura](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Decisões](docs/DECISIONS.md)
- [Progresso](docs/PROGRESS.md)
- [Eficiência de contexto](docs/CONTEXT_EFFICIENCY.md)
- [Preparação do ambiente local](docs/LOCAL_SETUP.md)
- [Fontes](docs/SOURCES.md)
- [Índice de prompts](docs/prompts/README.md)

---

**Lucas Fernando de Jesus** · [LinkedIn](https://www.linkedin.com/in/lucas-fernando-jesus) · [GitHub](https://github.com/Lucas-FernandoJesus)
