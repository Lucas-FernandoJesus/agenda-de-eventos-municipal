# Eficiência de contexto no desenvolvimento

Este processo reduz o contexto carregado em cada atividade sem substituir documentos autoritativos, testes ou verificações de segurança. A contagem é uma aproximação operacional, não a cobrança exata de tokens de um modelo.

## Objetivos

- carregar sempre apenas o estado atual e as instruções do projeto;
- consultar produto, arquitetura, decisões, roadmap e fontes somente quando forem relevantes à atividade;
- impedir que os arquivos de leitura obrigatória cresçam sem limite;
- revelar documentos monolíticos que devem ser divididos;
- preservar precisão, segurança, rastreabilidade e histórico no Git.

## Verificação automática

Execute:

```powershell
npm run check:context
```

O script usa `docs/context-budget.json` e apresenta:

- caracteres, convertidos em tokens estimados pela razão configurada de quatro caracteres por token;
- custo do contexto sempre lido;
- comparação com o modelo anterior, que exigia todos os documentos de governança em cada atividade;
- erro quando o contexto obrigatório ou um arquivo obrigatório ultrapassa o limite;
- aviso, sem bloqueio, quando um documento sob demanda deve ser resumido ou dividido.

O hook de pre-commit executa `npm run check:context:staged`, que mede exatamente as versões preparadas para o commit, antes de validar o checkpoint de progresso.

## Roteiro de leitura

1. Leia `AGENTS.md`, fornecido como instrução do projeto, e `docs/PROGRESS.md` para descobrir a entrega e o ponto de interrupção.
2. Localize títulos ou termos com `rg` antes de abrir documentos grandes.
3. Leia somente as seções relacionadas segundo a tabela de roteamento em `AGENTS.md`.
4. Leia o documento inteiro quando a atividade for uma auditoria ampla, houver conflito, o recorte não for seguro ou a mudança afetar várias áreas.
5. Não releia um arquivo que não mudou durante a mesma atividade lógica.
6. Para implementação guiada, carregue somente o prompt numerado atual e suas dependências diretas.

## Como responder a um aviso

Na ordem:

1. remover repetição que já esteja registrada em um documento autoritativo;
2. manter `docs/PROGRESS.md` como fotografia atual, usando o histórico do Git para checkpoints antigos;
3. substituir listas históricas por links para decisões ou commits;
4. dividir arquivos monolíticos por unidade estável, como prompt numerado ou decisão;
5. atualizar referências e confirmar que existe uma única fonte de verdade;
6. reduzir o limite no manifesto depois de uma melhoria comprovada.

Não aumente um limite apenas para silenciar o verificador. Um aumento exige justificativa no diff e deve preservar a economia já alcançada.

## O que não deve ser reduzido

- regras de segurança, RLS e tratamento de segredos;
- critérios de aceitação da entrega atual;
- decisões permanentes ainda vigentes;
- evidências de fonte, atribuição e permissão de reutilização;
- comandos de verificação e seus resultados atuais;
- bloqueios, pendências e próximo passo necessários para retomar o trabalho.

## Prompts divididos

Os prompts ficam em `docs/prompts/`, com um índice em `docs/prompts/README.md`. O verificador exige a quantidade esperada de prompts e arquivos, confirma que nenhum arquivo está fora do índice, valida links Markdown internos, aplica limite individual e rejeita o retorno do antigo arquivo monolítico.

Ao executar uma atividade, abra o índice e depois somente o prompt numerado correspondente. Os materiais extensos do Prompt 00 foram separados como dependências diretas para evitar que uma atividade futura carregue modelos não relacionados.
