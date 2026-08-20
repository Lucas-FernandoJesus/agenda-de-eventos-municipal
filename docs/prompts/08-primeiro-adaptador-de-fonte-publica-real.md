## Prompt 08 — Primeiro adaptador de fonte pública real

~~~text
Inicie a entrega “Primeiro adaptador de fonte pública real”.

Resultado esperado:

- Escolher a fonte aprovada mais simples em docs/SOURCES.md;
- Confirmar novamente formato, termos, robots.txt quando aplicável, atribuição e frequência;
- Obter uma amostra pequena e controlada;
- Salvar a resposta bruta com metadados;
- Implementar um adaptador específico;
- Transformar os campos para o contrato normalizado;
- Validar campos obrigatórios;
- Registrar itens válidos e inválidos sem interromper o lote inteiro;
- Preservar URL, external_id quando existir, hash, fetched_at, last_seen_at e versão do parser;
- Executar manualmente;
- Reexecutar sem criar duplicatas;
- Possuir fixtures e testes sem depender da internet.

Limites:

- Trabalhar com uma única fonte;
- Não agendar;
- Não publicar automaticamente;
- Não usar navegador headless;
- Não copiar imagem ou descrição extensa sem permissão clara;
- Não tentar tornar o adaptador universal;
- Não aumentar a frequência para “ver se funciona”.

Antes de qualquer requisição, use source_ingestion_reviewer para auditar o plano da fonte. Ensine uma parte por vez. Depois da implementação, revise com source_ingestion_reviewer, database_security_reviewer e test_reviewer.
~~~
