## Prompt 11 — Catálogo real, pesquisa, filtros e paginação

~~~text
Inicie a entrega “Catálogo real, pesquisa, filtros e paginação”.

Resultado esperado:

- Configurar o cliente público do Supabase;
- Organizar variáveis de ambiente sem segredos administrativos;
- Criar uma camada de leitura de dados;
- Exibir somente eventos publicados;
- Substituir os mocks gradualmente;
- Exibir fonte, atribuição, link original e última atualização;
- Pesquisa pelo nome;
- Filtro por data;
- Filtro por categoria;
- Filtro gratuito/pago;
- Paginação;
- Combinação previsível dos filtros;
- Sincronização com a URL se isso estiver aprovado na arquitetura;
- Limpeza dos filtros;
- Estados vazio, erro e carregamento;
- Consulta eficiente e índices coerentes;
- Testes das combinações críticas.

Regras:

- Não implementar proximidade;
- Não ordenar por popularidade;
- Não carregar todos os registros para filtrar no navegador;
- Não consultar tabelas administrativas ou payloads brutos pelo cliente público;
- Não espalhar consultas pelos componentes;
- Não remover fixtures antes dos testes terem substituto;
- Não otimizar prematuramente sem evidência;
- Preservar acessibilidade do formulário de filtros.

Divida em atividades pequenas. Use frontend_reviewer e database_security_reviewer depois que a primeira consulta pública funcional existir.
~~~
