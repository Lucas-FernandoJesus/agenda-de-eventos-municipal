## Prompt R04 — Diagnosticar um erro

~~~text
Diagnostique o erro abaixo antes de propor alteração:

[COLE AQUI A MENSAGEM, COMPORTAMENTO E PASSOS PARA REPRODUZIR]

Regras:

1. Não edite arquivos;
2. Reproduza o problema quando houver ambiente seguro;
3. Colete evidência de console, rede, testes, banco ou fluxo de estado conforme aplicável;
4. Identifique o primeiro ponto em que o comportamento diverge do esperado;
5. Separe causa raiz de sintomas;
6. Acione frontend_reviewer para problemas de interface/React;
7. Acione source_ingestion_reviewer para fonte, HTTP, parsing, normalização, duplicidade, atualização, Cron ou atribuição;
8. Acione database_security_reviewer para banco, autenticação, RLS, segredos ou Supabase;
9. Acione test_reviewer quando o problema envolver teste ou ausência de cobertura;
10. Espere os agentes necessários;
11. Apresente hipóteses em ordem de probabilidade e descarte as incompatíveis com as evidências;
12. Proponha a menor correção somente depois de chegar a uma causa provável;
13. Informe como verificar a correção.
~~~
