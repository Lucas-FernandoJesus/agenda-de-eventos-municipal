## Prompt 09 — Normalização, deduplicação e atualização

~~~text
Inicie a entrega “Normalização, deduplicação e atualização”.

Resultado esperado:

- Separar item bruto, item normalizado e evento canônico;
- Criar regra determinística para a mesma ocorrência da mesma fonte;
- Detectar possível duplicidade entre fontes por título normalizado, data/hora e local;
- Mesclar automaticamente apenas correspondências de alta confiança aprovadas na arquitetura;
- Encaminhar casos incertos para revisão;
- Atualizar campos quando o conteúdo da fonte mudar;
- Preservar histórico mínimo da origem e hash anterior;
- Detectar adiamento ou cancelamento quando a fonte informar;
- Marcar last_seen_at a cada confirmação;
- Tratar item ausente sem exclusão imediata;
- Manter múltiplas fontes ligadas ao mesmo evento canônico;
- Cobrir reprocessamento, atualização, duplicidade verdadeira e falso positivo com testes.

Objetivos educacionais:

- Funções puras de normalização;
- Chaves idempotentes;
- Similaridade determinística;
- Modelagem de proveniência;
- Transações;
- Tratamento de dados externos incompletos;
- Testes baseados em fixtures.

Não use IA para decidir duplicidade no MVP. Não descarte payload bruto. Não mescle automaticamente quando houver dúvida.

Proponha somente a primeira atividade e espere meu código. Revise incrementalmente com source_ingestion_reviewer e database_security_reviewer.
~~~
