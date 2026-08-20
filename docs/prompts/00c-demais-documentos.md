## Conteúdo dos demais documentos

README.md:

- Nome e resumo do projeto;
- Aviso de que o projeto ainda está em preparação;
- Links para PRODUCT, ARCHITECTURE, ROADMAP e PROGRESS;
- Não invente comandos ainda.

docs/ARCHITECTURE.md:

- Status inicial: “Aguardando aprovação”;
- Seções para visão geral, frontend, dados, ingestão, catálogo de fontes, adaptadores, normalização, deduplicação, agendamento, autenticação, autorização/RLS, rotas, gerenciamento de datas, observabilidade, tratamento de erros e implantação;
- Não preencha decisões que ainda não foram discutidas.

docs/ROADMAP.md:

- Seções “MVP”, “Em andamento”, “Concluído”, “Bloqueado” e “Pós-MVP”;
- Registre as grandes entregas do MVP, mas não invente prazos.

docs/DECISIONS.md:

- Modelo de registro contendo data, decisão, contexto, alternativas, consequência e status;
- Registre como já aprovadas:
  - a stack;
  - a ausência de cadastro de eventos por usuários;
  - a ingestão a partir de fontes públicas configuradas;
  - o início com poucas fontes reais, sem crawler geral da internet;
  - a decisão de manter recursos sociais avançados fora do MVP.

docs/PROGRESS.md:

- Data da última atualização;
- Etapa atual;
- Última entrega aprovada;
- Próxima atividade;
- Bloqueios;
- Decisões pendentes;
- Comandos de verificação disponíveis;
- Inicialmente informe que nenhuma implementação começou.

docs/SOURCES.md:

- Explique que somente fontes explicitamente aprovadas poderão ser consultadas;
- Crie uma tabela vazia com nome, domínio, URL, formato, acesso público, termos, robots.txt quando aplicável, atribuição, frequência, adaptador, estado e observações;
- Crie uma seção para fontes candidatas ainda não aprovadas;
- Crie uma seção para fontes recusadas e o motivo;
- Não invente fontes.

docs/CODE_REVIEW.md:

- Priorize, nesta ordem: comportamento incorreto, segurança/autorização, uso indevido de fontes, perda de rastreabilidade, duplicação, regressões, regras de domínio, testes ausentes, acessibilidade, desempenho relevante, manutenibilidade e estilo;
- Cada achado deve possuir gravidade, evidência, impacto e menor correção possível;
- Não crie comentários apenas cosméticos;
- Não altere arquivos durante revisão;
- Primeiro informe o que está correto.
