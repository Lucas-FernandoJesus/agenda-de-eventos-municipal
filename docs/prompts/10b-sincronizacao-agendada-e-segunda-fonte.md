## Prompt 10B — Sincronização agendada e segunda fonte

~~~text
Inicie a entrega “Sincronização agendada e segunda fonte”.

Resultado esperado:

- Agendar a coleta da primeira fonte em frequência conservadora;
- Guardar credenciais server-side de forma segura;
- Impedir sobreposição descontrolada de execuções;
- Aplicar timeout, limite de itens e retentativas com limite;
- Registrar histórico da execução agendada;
- Permitir desativar a agenda sem remover dados;
- Adicionar uma segunda fonte aprovada usando novo adaptador quando necessário;
- Garantir que falha da segunda fonte não interrompa a primeira;
- Testar execução repetida e falha parcial;
- Documentar limites do runtime e quando uma infraestrutura diferente seria necessária.

Regras:

- Não agendar frequência maior do que a fonte e o produto necessitam;
- Não usar o navegador do usuário como agendador;
- Não colocar segredos na URL, no frontend ou em logs;
- Não adicionar todas as fontes candidatas;
- Não instalar navegador headless;
- Não considerar Cron como substituto para controle de concorrência e idempotência.

Antes de implementar, verifique a documentação oficial atual do mecanismo de agendamento. Peça a source_ingestion_reviewer e database_security_reviewer uma revisão do plano. Trabalhe em uma fonte e um cenário de falha por vez.
~~~
