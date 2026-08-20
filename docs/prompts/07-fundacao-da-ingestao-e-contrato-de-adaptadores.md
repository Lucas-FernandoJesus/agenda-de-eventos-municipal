## Prompt 07 — Fundação da ingestão e contrato de adaptadores

~~~text
Inicie a entrega “Fundação da ingestão e contrato de adaptadores”.

Objetivos:

- Preparar Supabase Edge Functions localmente;
- Definir o contrato de entrada e saída de um adaptador;
- Separar fetch, parsing, normalização, validação e persistência;
- Definir um modelo normalizado alinhado a Schema.org/Event quando útil;
- Criar uma função de ingestão acionável manualmente em ambiente de desenvolvimento;
- Registrar execução, sucesso, erro, duração e quantidade de itens;
- Implementar timeout e limite de itens por execução;
- Criar fixtures locais sem acessar uma fonte real;
- Testar payload válido, inválido, vazio, timeout simulado e reprocessamento.

Regras:

- Não consultar fonte real nesta entrega;
- Não fazer coleta no frontend;
- Não criar crawler genérico;
- Não misturar regras específicas da fonte com persistência genérica;
- Não usar service role fora da função server-side autorizada;
- Não registrar segredos ou payloads sensíveis em logs;
- Não instalar navegador headless;
- Não agendar a função ainda.

Antes de implementar, peça a source_ingestion_reviewer e database_security_reviewer uma revisão somente leitura do contrato e das fronteiras de segurança. Depois proponha uma atividade pequena por vez.
~~~
