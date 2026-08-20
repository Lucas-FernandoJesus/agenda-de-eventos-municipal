## Prompt 00 — Preparar o repositório, instruções e agentes

Execute este prompt na raiz do repositório vazio.

~~~text
Prepare este repositório para um projeto educacional chamado “Agenda da Cidade”.

Objetivo desta execução:

- Criar somente a estrutura de governança, documentação e agentes do projeto;
- Não criar ainda a aplicação React;
- Não instalar dependências;
- Não configurar o Supabase;
- Não implementar funcionalidades;
- Não fazer commit.

Antes de alterar qualquer coisa:

1. Inspecione os arquivos existentes.
2. Se algum arquivo que você precisaria criar já existir, não o sobrescreva silenciosamente. Mostre o conflito e proponha a menor forma de integração.
3. Se a pasta ainda não for um repositório Git, execute apenas “git init”.

Crie esta estrutura:

- AGENTS.md
- README.md
- docs/PRODUCT.md
- docs/ARCHITECTURE.md
- docs/ROADMAP.md
- docs/DECISIONS.md
- docs/PROGRESS.md
- docs/SOURCES.md
- docs/CODE_REVIEW.md
- .codex/config.toml
- .codex/agents/frontend-reviewer.toml
- .codex/agents/source-ingestion-reviewer.toml
- .codex/agents/database-security-reviewer.toml
- .codex/agents/test-reviewer.toml

Use as regras seguintes.

### Materiais do Prompt 00

- [Instruções de AGENTS.md](00a-instrucoes-agents.md)
- [Modelo de produto](00b-produto.md)
- [Demais documentos de governança](00c-demais-documentos.md)
- [Configuração dos subagentes](00d-subagentes.md)
- [Validação final](00e-validacao.md)
