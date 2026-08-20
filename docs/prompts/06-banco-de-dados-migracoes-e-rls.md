## Prompt 06 — Banco de dados, migrações e RLS

~~~text
Inicie a entrega “Banco de dados, migrações e RLS”.

Leia a arquitetura e as fontes aprovadas. Antes de qualquer SQL, use database_security_reviewer e source_ingestion_reviewer para revisar o plano. Os agentes devem trabalhar somente em leitura.

Objetivos:

- Preparar a integração do projeto com Supabase;
- Criar migrações versionadas;
- Modelar perfis, categorias, fontes, execuções de coleta, itens brutos, eventos canônicos, relações de proveniência e interesses;
- Criar enums ou constraints somente quando justificados;
- Criar chaves, constraints e índices;
- Criar dados iniciais de categorias;
- Registrar as fontes aprovadas sem credenciais;
- Garantir idempotência por identificadores externos e chaves adequadas;
- Habilitar RLS;
- Definir políticas mínimas coerentes com os papéis;
- Documentar como promover um usuário de teste a administrador sem expor chave administrativa.

Regras:

- Nunca colocar service role key no frontend;
- Nunca versionar arquivos .env reais;
- Criar e explicar um .env.example sem valores secretos;
- Eventos públicos devem ser somente os publicados;
- Fontes, execuções, payloads brutos, candidatos e erros são administrativos;
- Usuário comum só manipula o próprio perfil e os próprios interesses;
- Usuário comum não gerencia fontes nem publicação;
- Políticas precisam considerar USING e WITH CHECK;
- Preço e datas precisam de constraints;
- Payload bruto e evento canônico não devem ser confundidos;
- Toda relação publicada deve permitir rastrear a fonte;
- O SQL deve ser reaplicável no fluxo de migrações;
- Não conectar ainda as telas aos dados reais.

Método:

1. Apresente o modelo e a matriz de acesso;
2. Espere minha aprovação;
3. Só então proponha a primeira atividade SQL;
4. Explique cada bloco;
5. Oriente como validar no ambiente local ou remoto disponível;
6. Revise os resultados com database_security_reviewer e source_ingestion_reviewer;
7. Teste reprocessamento sem duplicidade;
8. Não avance enquanto houver falha de autorização, constraint, proveniência ou idempotência.
~~~
