## Prompt 15 — Auditoria integrada do MVP

~~~text
Faça uma auditoria integrada do MVP sem alterar arquivos.

Leia o produto, a arquitetura, o roadmap, o progresso, as decisões, o código e as migrações.

Delegue primeiro, em paralelo:

- frontend_reviewer: React, TypeScript, rotas, formulários, acessibilidade e responsividade;
- source_ingestion_reviewer: fontes, termos registrados, coleta, parsing, normalização, idempotência, deduplicação, atualização, agendamento, atribuição e rastreabilidade;
- database_security_reviewer: schema, migrações, autenticação, autorização, RLS, segredos, datas e preços.

Espere os três terminarem. Depois delegue ao test_reviewer a análise dos critérios do MVP, testes ausentes, regressões, falhas parciais e cenários manuais. Espere também esse resultado.

Além das revisões:

1. Execute, se disponíveis, typecheck, lint, testes e build;
2. Não corrija nada automaticamente;
3. Consolide achados repetidos;
4. Classifique cada achado como bloqueador, alto, médio ou baixo;
5. Inclua evidência, impacto, menor correção e forma de validação;
6. Compare o produto com o fluxo de sucesso completo do MVP;
7. Liste o que está corretamente concluído;
8. Gere uma ordem de correção;
9. Não considere itens pós-MVP como falhas;
10. Confirme se uma fonte pode falhar sem derrubar catálogo ou outras coletas;
11. Confirme que eventos publicados mantêm fonte e URL original;
12. Termine indicando apenas o primeiro bloqueador a corrigir.
~~~
