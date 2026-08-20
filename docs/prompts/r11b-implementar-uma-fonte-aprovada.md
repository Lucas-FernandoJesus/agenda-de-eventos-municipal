## Prompt R11B — Implementar uma fonte aprovada

~~~text
Implemente de forma guiada a próxima fonte já aprovada em docs/SOURCES.md.

Pré-condições:

- Fonte registrada como aprovada;
- Termos, atribuição e robots.txt quando aplicável documentados;
- Frequência inicial definida;
- Contrato de adaptadores e modelo normalizado existentes.

Processo:

1. Comece com uma fixture pequena versionável;
2. Escreva testes do parser antes da requisição real;
3. Implemente fetch, parser e normalização separados;
4. Preserve payload bruto, URL, external_id, hash, fetched_at, last_seen_at e parser_version;
5. Valide idempotência;
6. Valide payload inválido e falha parcial;
7. Faça uma única execução manual controlada;
8. Compare resultado real com a fixture;
9. Use source_ingestion_reviewer e database_security_reviewer;
10. Não agende até a execução manual ser aprovada;
11. Apresente somente uma atividade por vez.
~~~
