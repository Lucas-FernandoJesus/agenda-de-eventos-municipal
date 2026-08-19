# Agenda da Cidade

Projeto educacional para construir, passo a passo, um agregador de eventos locais obtidos de fontes públicas previamente configuradas. O objetivo é chegar a um MVP funcional e publicável enquanto o usuário aprende React com TypeScript.

## Estado atual

A base React com TypeScript e Vite, o catálogo público com dados fictícios e as rotas de catálogo, realizados, detalhes e página não encontrada já foram implementados. O projeto ainda não possui Supabase, banco, autenticação, Edge Functions, coletores ou dados reais.

O estado detalhado, inclusive trabalho parcial, bloqueios e próximo passo, fica em [docs/PROGRESS.md](docs/PROGRESS.md).

## Desenvolvimento local

```bash
npm install
npm run setup:hooks
npm run dev
```

Scripts de verificação disponíveis:

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```

## Checkpoints de commit

Os hooks versionados são ativados uma vez por clone com `npm run setup:hooks`. Todo commit normal deve incluir uma atualização staged de `docs/PROGRESS.md`, mesmo quando a entrega estiver parcial. O hook apenas valida o checkpoint; ele não altera nem adiciona arquivos automaticamente.

## Documentação

- [Produto](docs/PRODUCT.md)
- [Arquitetura](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Decisões](docs/DECISIONS.md)
- [Progresso](docs/PROGRESS.md)
- [Fontes](docs/SOURCES.md)
- [Kit de prompts](kit-prompts-agenda-cidade.md)
