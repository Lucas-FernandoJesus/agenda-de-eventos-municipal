# Kit de prompts — Agenda da Cidade

Este documento é um roteiro executável para criar e desenvolver, com o Codex, o MVP de um agregador de eventos locais coletados de agendas públicas da internet.

O projeto foi organizado para você aprender React enquanto implementa. O agente principal atua como mentor e coordenador. Os agentes especializados apenas analisam e revisam; eles não devem tomar a implementação das suas mãos.

## Como usar

1. Crie ou abra uma pasta vazia que será o repositório do projeto.
2. Abra essa pasta como projeto local no Codex.
3. Execute o Prompt 00 uma única vez.
4. Depois que os arquivos forem criados, encerre a conversa e abra uma nova conversa no mesmo projeto. Isso é necessário para que as novas instruções e configurações sejam carregadas.
5. Execute o Prompt 01 e responda às perguntas.
6. Execute os prompts seguintes na ordem indicada.
7. Durante uma atividade prática, continue na mesma conversa até ela ser aprovada. Não pule para outra etapa porque o código “parece funcionar”.
8. Use os prompts reutilizáveis quando precisar revisar código, diagnosticar um erro, retomar o projeto ou preparar um commit.

Não execute todos os prompts de uma vez.

---

## Índice por número

### Parte 1 — INSTALAÇÃO DO SISTEMA DE TRABALHO

- [Prompt 00 — Preparar o repositório, instruções e agentes](00-preparar-o-repositorio-instrucoes-e-agentes.md)
  - [Instruções de AGENTS.md](00a-instrucoes-agents.md)
  - [Modelo de produto](00b-produto.md)
  - [Demais documentos de governança](00c-demais-documentos.md)
  - [Configuração dos subagentes](00d-subagentes.md)
  - [Validação final](00e-validacao.md)

### Parte 2 — DESCOBERTA E PLANEJAMENTO

- [Prompt 01 — Iniciar o projeto e eliminar bloqueios](01-iniciar-o-projeto-e-eliminar-bloqueios.md)
- [Prompt 01B — Registrar minhas respostas](01b-registrar-minhas-respostas.md)
- [Prompt 01C — Mapear fontes públicas reais](01c-mapear-fontes-publicas-reais.md)
- [Prompt 01D — Registrar fontes aprovadas](01d-registrar-fontes-aprovadas.md)
- [Prompt 02 — Propor arquitetura de agregação, banco, RLS e roadmap](02-propor-arquitetura-de-agregacao-banco-rls-e-roadmap.md)
- [Prompt 02B — Aprovar e registrar o planejamento](02b-aprovar-e-registrar-o-planejamento.md)

### Parte 3 — IMPLEMENTAÇÃO GUIADA DO MVP

- [Regra para os prompts de implementação](implementacao-regras.md)
- [Prompt 03 — Sprint 0: ambiente e base React](03-sprint-0-ambiente-e-base-react.md)
- [Prompt 04 — Catálogo público com dados fictícios](04-catalogo-publico-com-dados-ficticios.md)
- [Prompt 05 — Rotas e detalhes do evento](05-rotas-e-detalhes-do-evento.md)
- [Prompt 06 — Banco de dados, migrações e RLS](06-banco-de-dados-migracoes-e-rls.md)
- [Prompt 07 — Fundação da ingestão e contrato de adaptadores](07-fundacao-da-ingestao-e-contrato-de-adaptadores.md)
- [Prompt 08 — Primeiro adaptador de fonte pública real](08-primeiro-adaptador-de-fonte-publica-real.md)
- [Prompt 09 — Normalização, deduplicação e atualização](09-normalizacao-deduplicacao-e-atualizacao.md)
- [Prompt 10 — Revisão administrativa e operação das fontes](10-revisao-administrativa-e-operacao-das-fontes.md)
- [Prompt 10B — Sincronização agendada e segunda fonte](10b-sincronizacao-agendada-e-segunda-fonte.md)
- [Prompt 11 — Catálogo real, pesquisa, filtros e paginação](11-catalogo-real-pesquisa-filtros-e-paginacao.md)
- [Prompt 12 — Autenticação e perfis](12-autenticacao-e-perfis.md)
- [Prompt 12B — Marcar interesse](12b-marcar-interesse.md)
- [Prompt 13 — Eventos realizados, estados e formatação](13-eventos-realizados-estados-e-formatacao.md)
- [Prompt 14 — Experiência, acessibilidade e robustez](14-experiencia-acessibilidade-e-robustez.md)
- [Prompt 15 — Auditoria integrada do MVP](15-auditoria-integrada-do-mvp.md)
- [Prompt 15B — Corrigir a auditoria sem perder o aprendizado](15b-corrigir-a-auditoria-sem-perder-o-aprendizado.md)
- [Prompt 16 — Preparar publicação e encerrar o MVP](16-preparar-publicacao-e-encerrar-o-mvp.md)

### Parte 4 — PROMPTS REUTILIZÁVEIS

- [Prompt R01 — Retomar o projeto](r01-retomar-o-projeto.md)
- [Prompt R02 — Revisar minha atividade](r02-revisar-minha-atividade.md)
- [Prompt R03 — Validar novamente após correção](r03-validar-novamente-apos-correcao.md)
- [Prompt R04 — Diagnosticar um erro](r04-diagnosticar-um-erro.md)
- [Prompt R05 — Avaliar uma nova dependência](r05-avaliar-uma-nova-dependencia.md)
- [Prompt R06 — FAZER COMMIT](r06-fazer-commit.md)
- [Prompt R07 — Avaliar mudança de escopo](r07-avaliar-mudanca-de-escopo.md)
- [Prompt R08 — Atualizar documentação após uma decisão](r08-atualizar-documentacao-apos-uma-decisao.md)
- [Prompt R09 — Auditoria rápida de segurança](r09-auditoria-rapida-de-seguranca.md)
- [Prompt R10 — Descobrir o próximo passo sem desviar do MVP](r10-descobrir-o-proximo-passo-sem-desviar-do-mvp.md)
- [Prompt R11 — Avaliar uma nova fonte pública](r11-avaliar-uma-nova-fonte-publica.md)
- [Prompt R11B — Implementar uma fonte aprovada](r11b-implementar-uma-fonte-aprovada.md)
- [Prompt R12 — Desativar uma fonte problemática](r12-desativar-uma-fonte-problematica.md)

### Parte 5 — Prompts curtos para continuar uma aula

- [Prompts curtos para continuar uma aula](continuacao-aula.md)

# Ordem resumida

1. Prompt 00 — estrutura e agentes;
2. Nova conversa;
3. Prompt 01 e Prompt 01B — contexto;
4. Prompt 01C e Prompt 01D — descoberta e aprovação de fontes;
5. Prompt 02 e Prompt 02B — arquitetura de agregação;
6. Prompt 03 — base React;
7. Prompt 04 — catálogo com mocks e atribuição;
8. Prompt 05 — rotas e detalhes;
9. Prompt 06 — banco, proveniência e RLS;
10. Prompt 07 — fundação da ingestão;
11. Prompt 08 — primeiro adaptador real;
12. Prompt 09 — normalização, deduplicação e atualização;
13. Prompt 10 — revisão administrativa;
14. Prompt 10B — agendamento e segunda fonte;
15. Prompt 11 — catálogo real, pesquisa, filtros e paginação;
16. Prompt 12 — autenticação e perfis;
17. Prompt 12B — interesse;
18. Prompt 13 — eventos realizados, estados e datas;
19. Prompt 14 — experiência e acessibilidade;
20. Prompt 15 e 15B — auditoria e correções;
21. Prompt 16 — publicação;
22. Use R01 a R12 conforme a situação.

## Observações importantes

- Não use agentes paralelos para escrever simultaneamente nos mesmos arquivos.
- Não confunda “um agente encontrou o problema” com “o problema está corrigido”.
- Não aceite uma entrega sem executar suas verificações.
- Não leve itens sociais avançados para o MVP.
- Não transforme o MVP em um crawler da internet inteira.
- Cada nova fonte é uma integração que precisa de evidência, limites, adaptador, testes e operação.
- Fonte publicamente acessível não significa automaticamente conteúdo livre para copiar ou republicar.
- Se o roadmap aprovado mudar a ordem técnica de duas entregas, registre a decisão antes de mudar a sequência.
- Quando uma instrução repetida começar a ocupar muitos prompts, transforme-a em uma regra curta no AGENTS.md.
- Todo commit deve preservar em docs/PROGRESS.md um checkpoint fiel, inclusive quando o trabalho estiver parcial ou interrompido.

## Referências oficiais

- AGENTS.md: https://learn.chatgpt.com/docs/agent-configuration/agents-md
- Subagentes e agentes personalizados: https://learn.chatgpt.com/docs/agent-configuration/subagents
- Boas práticas do Codex: https://learn.chatgpt.com/guides/best-practices
- Agendamento de Edge Functions: https://supabase.com/docs/guides/functions/schedule-functions
- Limites de Edge Functions: https://supabase.com/docs/guides/functions/limits
- Modelo Schema.org/Event: https://schema.org/Event
- Robots Exclusion Protocol: https://www.rfc-editor.org/info/rfc9309/
