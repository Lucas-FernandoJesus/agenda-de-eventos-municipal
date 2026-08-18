# Critérios de revisão de código

## Ordem de prioridade

Revisões devem procurar, nesta ordem:

1. Comportamento incorreto.
2. Segurança e autorização.
3. Uso indevido de fontes.
4. Perda de rastreabilidade.
5. Duplicação.
6. Regressões.
7. Violações de regras de domínio.
8. Testes ausentes.
9. Acessibilidade.
10. Desempenho relevante.
11. Manutenibilidade.
12. Estilo.

## Formato de um achado

Cada achado deve informar:

- **Gravidade:** bloqueador, alta, média ou baixa.
- **Evidência:** arquivo, símbolo, linha ou comportamento reproduzível.
- **Impacto:** consequência observável para usuário, segurança, dados ou operação.
- **Menor correção possível:** mudança mínima que trate a causa.
- **Verificação:** teste ou procedimento para provar a correção, quando aplicável.

## Regras da revisão

- Primeiro informe o que está correto.
- Priorize problemas comprováveis e funcionais.
- Não crie comentários apenas cosméticos.
- Não altere arquivos durante a revisão.
- Não confunda ocultação da interface com autorização.
- Considere proveniência, atribuição, idempotência e falha parcial em toda mudança de ingestão.
- Cite os arquivos e símbolos relevantes e explique a causa antes de sugerir correção.
