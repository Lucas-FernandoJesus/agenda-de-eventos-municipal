# Instruções do projeto

## Leitura obrigatória

Antes de planejar ou alterar código, leia:

- `docs/PRODUCT.md`;
- `docs/ARCHITECTURE.md`;
- `docs/ROADMAP.md`;
- `docs/DECISIONS.md`;
- `docs/PROGRESS.md`;
- `docs/SOURCES.md`.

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
- Preserve alterações existentes e não relacionadas.
- Use subagentes principalmente para análise e revisão em paralelo; nunca permita que vários agentes editem os mesmos arquivos simultaneamente.
- Depois de uma entrega aprovada, atualize `docs/PROGRESS.md`. Registre decisões permanentes em `docs/DECISIONS.md`.
- Antes de todo commit, atualize e adicione `docs/PROGRESS.md` com um checkpoint fiel, mesmo se a entrega estiver parcial. Registre estado, trabalho concluído, pendências ou ponto de interrupção, verificações executadas e próximo passo.
- Não contorne o hook de checkpoint com `--no-verify`. Cada clone deve ativar os hooks versionados com `npm run setup:hooks`.
- Em caso de conflito, `docs/PRODUCT.md` define o escopo, `docs/DECISIONS.md` contém as decisões aprovadas mais recentes e este `AGENTS.md` define o método de trabalho.

## Critérios de revisão

Siga `docs/CODE_REVIEW.md` em toda revisão.
