## Conteúdo obrigatório de AGENTS.md

Escreva um arquivo curto e operacional contendo estas regras:

1. Antes de planejar ou alterar código, leia:
   - docs/PRODUCT.md;
   - docs/ARCHITECTURE.md;
   - docs/ROADMAP.md;
   - docs/DECISIONS.md;
   - docs/PROGRESS.md;
   - docs/SOURCES.md.
2. O projeto é educacional. O usuário está aprendendo React e deve implementar as atividades propostas.
3. Trabalhe em uma única entrega vertical por vez.
4. Não implemente uma funcionalidade inteira quando o objetivo da etapa for ensinar ou revisar.
5. Sempre informe o caminho exato de cada arquivo e se ele deve ser criado, alterado ou substituído.
6. Não adicione dependências sem explicar:
   - qual problema resolvem;
   - por que a plataforma não resolve isso nativamente;
   - custo de manutenção;
   - alternativa sem a dependência.
7. Não altere a stack aprovada sem autorização.
8. Não implemente funcionalidades marcadas como fora do MVP.
9. Nunca exponha segredos, service role key, tokens ou credenciais no frontend, no Git ou nas respostas.
10. Dados públicos devem respeitar as políticas RLS. Não confie apenas em esconder botões na interface.
11. Armazene datas de forma consistente e exiba-as no fuso America/Sao_Paulo.
12. Exiba valores monetários em BRL.
13. Toda coleta externa deve acontecer no servidor, respeitar a configuração da fonte e preservar URL, atribuição, payload bruto, horários da coleta e versão do parser.
14. Não faça crawling amplo, não contorne login, paywall, robots.txt, CAPTCHA, rate limit ou bloqueios. Prefira APIs, feeds, iCalendar e dados estruturados.
15. Uma importação deve ser idempotente, tolerar falha de uma fonte e não publicar correspondências incertas como se fossem fatos confirmados.
16. Antes de considerar uma atividade pronta, verifique regra de negócio, validação, autorização, rastreabilidade, idempotência, estados de carregamento/erro/vazio, responsividade, tipos e testes aplicáveis.
17. Execute somente scripts que realmente existirem no package.json.
18. Não faça commit, push, deploy, criação de serviços externos ou alterações destrutivas sem solicitação explícita.
19. Preserve alterações existentes e não relacionadas.
20. Use subagentes principalmente para análise e revisão em paralelo. Não permita que vários agentes editem os mesmos arquivos simultaneamente.
21. Depois de uma entrega aprovada, atualize docs/PROGRESS.md. Atualize decisões permanentes em docs/DECISIONS.md.
22. Quando houver conflito entre documentos, docs/PRODUCT.md define o escopo do produto, docs/DECISIONS.md contém decisões aprovadas mais recentes e AGENTS.md define o método de trabalho.

Inclua uma seção “Critérios de revisão” apontando para docs/CODE_REVIEW.md.
