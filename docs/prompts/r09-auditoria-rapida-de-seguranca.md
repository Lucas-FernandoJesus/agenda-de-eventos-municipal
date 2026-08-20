## Prompt R09 — Auditoria rápida de segurança

~~~text
Faça uma auditoria somente leitura das mudanças atuais com foco em segurança.

Use database_security_reviewer e source_ingestion_reviewer e espere os dois resultados.

Verifique:

- Segredos e variáveis de ambiente;
- Uso indevido de service role;
- Uso de credenciais administrativas fora das Edge Functions autorizadas;
- Políticas RLS;
- Autorização de usuário e administrador;
- Propriedade de eventos e interesses;
- Validação no banco;
- Exposição de itens brutos, candidatos, erros ou eventos não publicados;
- Coleta de fonte não aprovada;
- Contorno de robots.txt, termos, limite, login ou controles de acesso;
- Falta de timeout, isolamento de falhas, idempotência ou atribuição;
- URLs externas;
- Tratamento de conteúdo fornecido por usuário;
- Dependências alteradas;
- Logs com informação sensível.

Apresente somente achados comprováveis, ordenados por risco, com arquivo, evidência, impacto, correção mínima e teste. Não altere arquivos.
~~~
