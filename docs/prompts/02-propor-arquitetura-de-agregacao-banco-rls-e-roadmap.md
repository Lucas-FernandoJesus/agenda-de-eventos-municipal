## Prompt 02 — Propor arquitetura de agregação, banco, RLS e roadmap

~~~text
Entre em modo de planejamento.

Leia AGENTS.md, docs/PRODUCT.md, docs/SOURCES.md, docs/DECISIONS.md e docs/PROGRESS.md.

Não escreva código de aplicação e ainda não altere os documentos.

Prepare uma proposta implementável contendo:

1. Arquitetura de alto nível;
2. Responsabilidades das camadas do frontend;
3. Rotas públicas, autenticadas e administrativas;
4. Fluxo completo de ingestão, da consulta à publicação;
5. Limites entre frontend, Edge Functions, Cron e banco;
6. Estratégia de adaptadores por fonte ou formato;
7. Modelo relacional mínimo;
8. Campos, tipos, relacionamentos, constraints e índices realmente necessários;
9. Estratégia para separar:
   - item bruto;
   - item normalizado;
   - evento canônico;
   - status de importação/publicação;
   - situação operacional;
   - evento futuro ou realizado;
10. Estratégia de idempotência, atualização e deduplicação;
11. Estratégia de datas e fuso America/Sao_Paulo;
12. Timeouts, limites de requisição, retentativas e isolamento de falhas;
13. Observabilidade de execuções e erros;
14. Matriz de permissões por papel e operação;
15. Estratégia inicial de políticas RLS;
16. Fluxos de autenticação;
17. Estratégia de estados de carregamento, erro e vazio;
18. Roadmap em entregas verticais;
19. Riscos técnicos, operacionais e de fonte;
20. Critérios de aceitação de cada entrega.

Delegue três revisões independentes e somente leitura:

- peça ao frontend_reviewer para avaliar a estrutura React, as rotas e o tamanho das entregas;
- peça ao source_ingestion_reviewer para avaliar fontes, adaptadores, coleta, normalização, deduplicação, atualização e agendamento;
- peça ao database_security_reviewer para avaliar o modelo, as constraints, a autorização e a proposta RLS.

Espere os três agentes terminarem. Consolide os achados sem copiar respostas repetidas.

Regras:

- Não adicione recursos fora do MVP;
- Não escolha bibliotecas adicionais sem necessidade demonstrada;
- Prefira um modelo de dados mínimo;
- Não confunda ocultação de interface com autorização;
- Não proponha crawler geral da internet;
- Não faça coleta no navegador;
- Considere os limites reais do runtime escolhido;
- Não publique automaticamente fontes ou correspondências incertas sem regra aprovada;
- Não crie tabelas apenas para possibilidades futuras;
- Não altere arquivos;
- Termine pedindo minha aprovação ou correções.
~~~
