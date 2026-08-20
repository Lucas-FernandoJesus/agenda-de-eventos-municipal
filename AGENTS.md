# Instruções do projeto

## Leitura eficiente e obrigatória

Antes de planejar ou alterar código, leia `docs/PROGRESS.md` por completo para identificar a entrega atual, o bloqueio e o próximo passo. Os demais documentos são autoritativos, mas devem ser consultados por seção conforme a atividade:

| Assunto da atividade | Contexto que deve ser consultado |
| --- | --- |
| Escopo, usuário ou regra de domínio | Seção relevante de `docs/PRODUCT.md` |
| Estrutura, frontend, dados, ingestão, autenticação ou RLS | Seção relevante de `docs/ARCHITECTURE.md` e decisões relacionadas |
| Ordem, dependências ou critério de uma entrega | Linha ou seção relevante de `docs/ROADMAP.md` |
| Decisão permanente ou possível conflito | Entradas relevantes de `docs/DECISIONS.md` |
| Fonte externa, coleta ou atribuição | Entrada relevante de `docs/SOURCES.md` |
| Revisão de código | `docs/CODE_REVIEW.md` por completo |
| Preparação de outro computador | Seção relevante de `docs/LOCAL_SETUP.md` |
| Implementação guiada | Somente o prompt numerado atual e suas dependências diretas |

Use `rg` para localizar títulos e termos antes de abrir arquivos extensos. Leia o documento completo quando a atividade for uma auditoria ampla, houver conflito, o recorte não for seguro ou a mudança atravessar várias áreas. Não releia documentos inalterados na mesma atividade lógica.

Use `docs/prompts/README.md` como índice e carregue somente o arquivo do prompt numerado atual e suas dependências diretas. Nunca carregue todo o diretório de prompts para executar uma única atividade.

Execute `npm run check:context` depois de alterar governança, documentação ou roteamento de contexto. O processo e os limites estão em `docs/CONTEXT_EFFICIENCY.md` e `docs/context-budget.json`.

## Método de trabalho

- Este é um projeto educacional. O usuário está aprendendo React e deve implementar as atividades propostas.
- Trabalhe em uma única entrega vertical por vez. Não implemente uma funcionalidade inteira quando a etapa for de ensino ou revisão.
- Sempre informe o caminho exato de cada arquivo e se ele deve ser criado, alterado ou substituído.
- Não adicione dependências sem explicar o problema resolvido, por que a plataforma não o resolve nativamente, o custo de manutenção e a alternativa sem a dependência.
- Não altere a stack aprovada sem autorização, nem implemente funcionalidades fora do MVP.
- Nunca exponha segredos, `service role key`, tokens ou credenciais no frontend, no Git ou nas respostas.
- Dados públicos devem respeitar RLS; ocultar botões não substitui autorização.
- Armazene datas de forma consistente e exiba-as em `America/Sao_Paulo`. Exiba valores monetários em BRL.
- Toda coleta externa deve ocorrer no servidor, respeitar a fonte e preservar URL, atribuição, payload bruto, horários de coleta e versão do parser.
- Não faça crawling amplo nem contorne login, paywall, `robots.txt`, CAPTCHA, rate limit ou bloqueios. Prefira APIs, feeds, iCalendar e dados estruturados.
- Importações devem ser idempotentes, tolerar falha de uma fonte e nunca publicar correspondências incertas como fatos confirmados.
- Antes de concluir uma atividade, verifique regra de negócio, validação, autorização, rastreabilidade, idempotência, estados de carregamento/erro/vazio, responsividade, tipos e testes aplicáveis.
- Execute somente scripts que existirem no `package.json`.
- Não faça commit, push, deploy, criação de serviços externos ou alterações destrutivas sem solicitação explícita.
- A chamada `FAZER COMMIT` constitui autorização explícita para atualizar o checkpoint, criar um commit normal e fazer push somente para `origin/main`, conforme `docs/prompts/r06-fazer-commit.md`. Ela não autoriza amend, force push, deploy ou mudança de remoto.
- Preserve alterações existentes e não relacionadas.
- Use subagentes principalmente para análise e revisão em paralelo; nunca permita que vários agentes editem os mesmos arquivos simultaneamente.
- Depois de uma entrega aprovada, atualize `docs/PROGRESS.md`. Registre decisões permanentes em `docs/DECISIONS.md`.
- Antes de todo commit, atualize e adicione `docs/PROGRESS.md` com um checkpoint fiel, mesmo se a entrega estiver parcial. Registre estado, trabalho concluído, pendências ou ponto de interrupção, verificações executadas e próximo passo.
- Não contorne o hook de checkpoint com `--no-verify`. Cada clone deve ativar os hooks versionados com `npm run setup:hooks`.
- Em caso de conflito, `docs/PRODUCT.md` define o escopo, `docs/DECISIONS.md` contém as decisões aprovadas mais recentes e este `AGENTS.md` define o método de trabalho.

## Critérios de revisão

Siga `docs/CODE_REVIEW.md` em toda revisão.
