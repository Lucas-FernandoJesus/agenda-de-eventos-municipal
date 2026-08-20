## Prompt 16 — Preparar publicação e encerrar o MVP

~~~text
Prepare o projeto para publicação, mas não faça deploy nem crie serviços externos sem minha autorização explícita.

Pré-condições:

- Auditoria sem bloqueadores ou achados altos;
- Build, typecheck, lint e testes aprovados;
- Fluxo de sucesso do MVP validado;
- Ao menos duas fontes aprovadas operando ou uma fonte operando e uma limitação explicitamente aceita;
- Sincronização manual e agendada validadas;
- Reprocessamento sem duplicidade validado;
- Nenhum segredo versionado.

Entregue:

1. Checklist de variáveis de ambiente por ambiente, sem valores secretos;
2. Orientação de build e implantação compatível com a arquitetura;
3. Verificação de rotas da SPA;
4. Verificação de URLs de autenticação;
5. Checklist de RLS e permissões;
6. Checklist de fontes, atribuição, termos registrados e robots.txt quando aplicável;
7. Checklist de Edge Functions, segredos server-side, Cron, concorrência e limites;
8. Estratégia mínima de backup/migrações;
9. Checklist manual pós-deploy;
10. Plano de rollback não destrutivo;
11. Procedimento para desativar rapidamente uma fonte problemática;
12. Atualização proposta para README, SOURCES, ROADMAP e PROGRESS;
13. Lista separada do backlog pós-MVP.

Não execute publicação. Espere minha escolha da plataforma e minha autorização.
~~~

---
