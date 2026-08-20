## Prompt 10 — Revisão administrativa e operação das fontes

~~~text
Inicie a entrega “Revisão administrativa e operação das fontes”.

Resultado esperado:

- Área acessível somente a administrador;
- Lista de candidatos que exigem revisão;
- Comparação entre item bruto, versão normalizada, fonte e possível duplicata;
- Publicação, rejeição, ocultação e mesclagem;
- Registro do motivo da decisão;
- Lista de fontes e estado da última sincronização;
- Acionamento manual de uma fonte com proteção contra execuções concorrentes;
- Visualização de sucesso, erro, duração e quantidade processada;
- Ativação e desativação de fonte;
- Usuário comum impedido no frontend e no banco;
- Evento publicado aparece publicamente;
- Candidatos, itens brutos e erros permanecem administrativos;
- Registro das alterações necessárias para auditoria mínima;
- Testes de autorização.

Antes da implementação:

1. Peça ao database_security_reviewer uma análise das operações e políticas;
2. Peça ao source_ingestion_reviewer uma análise dos estados e ações operacionais;
3. Apresente a matriz de casos permitidos e negados;
4. Espere minha aprovação.

Depois, ensine uma atividade pequena por vez. Não implemente analytics, notificações, edição livre de payload bruto ou painel complexo.
~~~
