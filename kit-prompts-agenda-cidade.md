# Kit de prompts — Agenda da Cidade

Este documento é um roteiro executável para criar e desenvolver, com o Codex, o MVP de um agregador de eventos locais coletados de agendas públicas da internet.

O projeto foi organizado para você aprender React enquanto implementa. O agente principal atua como mentor e coordenador. Os agentes especializados apenas analisam e revisam; eles não devem tomar a implementação das suas mãos.

## Como usar

1. Crie ou abra uma pasta vazia que será o repositório do projeto.
2. Abra essa pasta como projeto local no Codex.
3. Execute o Prompt 00 uma única vez.
4. Depois que os arquivos forem criados, encerre a conversa e abra uma nova conversa no mesmo projeto. Isso é necessário para que as novas instruções e configurações sejam carregadas.
5. Execute o Prompt 01 e responda às perguntas.
6. Execute os prompts seguintes na ordem indicada.
7. Durante uma atividade prática, continue na mesma conversa até ela ser aprovada. Não pule para outra etapa porque o código “parece funcionar”.
8. Use os prompts reutilizáveis quando precisar revisar código, diagnosticar um erro, retomar o projeto ou preparar um commit.

Não execute todos os prompts de uma vez.

---

# PARTE 1 — INSTALAÇÃO DO SISTEMA DE TRABALHO

## Prompt 00 — Preparar o repositório, instruções e agentes

Execute este prompt na raiz do repositório vazio.

~~~text
Prepare este repositório para um projeto educacional chamado “Agenda da Cidade”.

Objetivo desta execução:

- Criar somente a estrutura de governança, documentação e agentes do projeto;
- Não criar ainda a aplicação React;
- Não instalar dependências;
- Não configurar o Supabase;
- Não implementar funcionalidades;
- Não fazer commit.

Antes de alterar qualquer coisa:

1. Inspecione os arquivos existentes.
2. Se algum arquivo que você precisaria criar já existir, não o sobrescreva silenciosamente. Mostre o conflito e proponha a menor forma de integração.
3. Se a pasta ainda não for um repositório Git, execute apenas “git init”.

Crie esta estrutura:

- AGENTS.md
- README.md
- docs/PRODUCT.md
- docs/ARCHITECTURE.md
- docs/ROADMAP.md
- docs/DECISIONS.md
- docs/PROGRESS.md
- docs/SOURCES.md
- docs/CODE_REVIEW.md
- .codex/config.toml
- .codex/agents/frontend-reviewer.toml
- .codex/agents/source-ingestion-reviewer.toml
- .codex/agents/database-security-reviewer.toml
- .codex/agents/test-reviewer.toml

Use as regras seguintes.

## Conteúdo obrigatório de AGENTS.md

Escreva um arquivo curto e operacional contendo estas regras:

1. Antes de planejar ou alterar código, leia:
   - docs/PRODUCT.md;
   - docs/ARCHITECTURE.md;
   - docs/ROADMAP.md;
   - docs/DECISIONS.md;
   - docs/PROGRESS.md;
   - docs/SOURCES.md.
2. O projeto é educacional. O usuário está aprendendo React e deve implementar as atividades propostas.
3. Trabalhe em uma única entrega vertical por vez.
4. Não implemente uma funcionalidade inteira quando o objetivo da etapa for ensinar ou revisar.
5. Sempre informe o caminho exato de cada arquivo e se ele deve ser criado, alterado ou substituído.
6. Não adicione dependências sem explicar:
   - qual problema resolvem;
   - por que a plataforma não resolve isso nativamente;
   - custo de manutenção;
   - alternativa sem a dependência.
7. Não altere a stack aprovada sem autorização.
8. Não implemente funcionalidades marcadas como fora do MVP.
9. Nunca exponha segredos, service role key, tokens ou credenciais no frontend, no Git ou nas respostas.
10. Dados públicos devem respeitar as políticas RLS. Não confie apenas em esconder botões na interface.
11. Armazene datas de forma consistente e exiba-as no fuso America/Sao_Paulo.
12. Exiba valores monetários em BRL.
13. Toda coleta externa deve acontecer no servidor, respeitar a configuração da fonte e preservar URL, atribuição, payload bruto, horários da coleta e versão do parser.
14. Não faça crawling amplo, não contorne login, paywall, robots.txt, CAPTCHA, rate limit ou bloqueios. Prefira APIs, feeds, iCalendar e dados estruturados.
15. Uma importação deve ser idempotente, tolerar falha de uma fonte e não publicar correspondências incertas como se fossem fatos confirmados.
16. Antes de considerar uma atividade pronta, verifique regra de negócio, validação, autorização, rastreabilidade, idempotência, estados de carregamento/erro/vazio, responsividade, tipos e testes aplicáveis.
17. Execute somente scripts que realmente existirem no package.json.
18. Não faça commit, push, deploy, criação de serviços externos ou alterações destrutivas sem solicitação explícita.
19. Preserve alterações existentes e não relacionadas.
20. Use subagentes principalmente para análise e revisão em paralelo. Não permita que vários agentes editem os mesmos arquivos simultaneamente.
21. Depois de uma entrega aprovada, atualize docs/PROGRESS.md. Atualize decisões permanentes em docs/DECISIONS.md.
22. Quando houver conflito entre documentos, docs/PRODUCT.md define o escopo do produto, docs/DECISIONS.md contém decisões aprovadas mais recentes e AGENTS.md define o método de trabalho.

Inclua uma seção “Critérios de revisão” apontando para docs/CODE_REVIEW.md.

## Conteúdo obrigatório de docs/PRODUCT.md

Converta a especificação abaixo em um documento de produto claro, preservando todas as regras e limites:

### Contexto de aprendizado

- O usuário conhece o básico de HTML, CSS e JavaScript;
- Está aprendendo React;
- Quer praticar componentes, props, estado, hooks, formulários, rotas, APIs, autenticação, testes e organização de projetos;
- Quer alcançar um MVP funcional e publicável;
- Não quer receber a aplicação inteira pronta;
- Quer desenvolver uma parte por vez, entender as decisões e enviar seu código para revisão.

### Problema

Na cidade do usuário acontecem vários eventos durante o ano, mas as informações ficam espalhadas entre rádios, anúncios, redes sociais, sites e grupos de mensagens. A aplicação deverá centralizar eventos futuros e eventos já realizados, facilitando sua descoberta.

### Fluxo de sucesso do MVP

O MVP estará concluído quando:

1. O sistema consultar uma fonte pública previamente configurada;
2. A coleta respeitar as regras técnicas e condições aplicáveis à fonte;
3. Os dados brutos forem registrados com origem e data da coleta;
4. Um adaptador transformar os dados da fonte no formato comum da plataforma;
5. O sistema detectar reprocessamentos e possíveis duplicidades;
6. Um evento válido for publicado automaticamente por regra segura ou encaminhado para revisão administrativa;
7. O evento aparecer no catálogo com link e atribuição da fonte;
8. Um visitante pesquisar e consultar os detalhes;
9. Um usuário autenticado marcar interesse;
10. Novas coletas atualizarem alterações, adiamentos ou cancelamentos;
11. Depois da data final, o evento aparecer automaticamente entre os realizados.

O objetivo futuro é ampliar continuamente o catálogo de fontes públicas. O MVP não tentará rastrear “a internet inteira”: começará com poucas fontes conhecidas, autorizadas e tecnicamente suportadas.

### Tipos de usuário

Visitante:

- Consultar eventos publicados;
- Pesquisar e aplicar filtros;
- Visualizar detalhes;
- Abrir endereço no mapa;
- Acessar link de ingresso ou inscrição;
- Criar conta.

Usuário cadastrado:

- Possui todas as ações do visitante;
- Marcar ou remover interesse.

Administrador:

- Configurar, ativar e desativar fontes públicas;
- Executar uma sincronização manual;
- Consultar histórico e erros de coleta;
- Revisar eventos importados que exigem confirmação;
- Publicar, rejeitar, ocultar ou mesclar candidatos duplicados;
- Corrigir campos normalizados sem apagar o registro bruto e a origem;
- Marcar uma fonte como temporariamente indisponível.

Não haverá cadastro de eventos por visitantes, usuários ou organizadores no MVP. O processo automático de ingestão é um ator do sistema, não um tipo de usuário.

### Funcionalidades dentro do MVP

- Cadastro, login e logout;
- Catálogo de eventos futuros;
- Catálogo de eventos realizados;
- Pesquisa pelo nome;
- Filtros por data, categoria e gratuito/pago;
- Paginação;
- Página de detalhes;
- Catálogo de fontes públicas configuradas;
- Coleta manual e agendada de fontes;
- Pelo menos um adaptador real para um formato encontrado nas fontes da cidade;
- Priorização de formatos estruturados como API pública, iCalendar, RSS/Atom ou JSON-LD Schema.org/Event;
- Normalização para um modelo comum;
- Importação idempotente;
- Registro do item bruto, fonte, URL, horário da coleta e versão do parser;
- Detecção de duplicidade;
- Histórico de execuções e erros;
- Fluxo de revisão administrativa para candidatos incertos;
- Atualização de eventos quando a fonte mudar;
- Atribuição e link visível para a fonte original;
- Marcar interesse;
- Compartilhar por link;
- Endereço com link externo para Google Maps ou OpenStreetMap;
- Link externo para inscrição ou compra;
- Layout responsivo;
- Estados de carregamento, lista vazia e erro;
- Validação de formulários;
- Controle de acesso;
- Dados fictícios para testes;
- Imagem padrão baseada na categoria, sem upload.

### Fora do MVP

- Sistema de amizades;
- Convites internos;
- Chat;
- Comentários;
- Publicação de fotos ou vídeos;
- Upload de arquivos;
- Notificações;
- Recomendações personalizadas;
- Filtro por proximidade;
- Mapa incorporado;
- Venda de ingressos;
- Eventos recorrentes;
- Coleta automática em redes sociais sem API e permissão adequadas;
- Integrações com rádios sem agenda digital pública;
- Fontes da internet que ainda não foram avaliadas e aprovadas;
- Painéis analíticos;
- Aplicativo mobile nativo.
- Cadastro de evento por usuário ou organizador;
- Papel de organizador;
- Rastreador geral da web ou mecanismo de busca próprio;
- Coleta de páginas protegidas por login, paywall ou controles de acesso;
- Automação de redes sociais fechadas ou que não forneçam acesso permitido;
- Contorno de robots.txt, bloqueios, CAPTCHA ou limitações técnicas;
- Navegador headless para páginas arbitrárias;
- Extração por IA de qualquer página da internet;
- Publicação automática de fontes novas sem validação;

Esses itens podem aparecer apenas no backlog futuro e não podem interferir no MVP.

### Regras de domínio

- O MVP atenderá inicialmente uma única cidade;
- O MVP começará com um conjunto pequeno de fontes públicas reais;
- Cada fonte precisa ter URL, nome, tipo, estado, frequência máxima de consulta e política de atribuição registrada;
- Antes de ativar uma fonte, devem ser verificados seus termos, robots.txt quando aplicável, formato, estabilidade, limite de requisições e permissão de reutilização;
- robots.txt deve ser respeitado, mas não deve ser tratado como licença ou autorização de reprodução;
- Páginas protegidas, privadas ou que exijam contorno técnico não serão coletadas;
- APIs, feeds, iCalendar e dados estruturados devem ser preferidos a scraping de HTML;
- Cada adaptador é específico para um tipo ou fonte e transforma dados externos em um formato normalizado;
- Toda importação deve ser idempotente: executar novamente não cria cópias do mesmo item;
- Toda informação publicada precisa manter rastreabilidade até a fonte original;
- O payload bruto ou representação suficiente para auditoria deve ser preservado separadamente do evento normalizado;
- Cada item importado registra identificador externo quando existir, URL canônica, hash do conteúdo, versão do parser, fetched_at e last_seen_at;
- Erros de uma fonte não podem interromper a coleta das demais;
- As fontes devem possuir limites de requisição, timeout, tentativas controladas e identificação apropriada do coletor;
- Descrições extensas, imagens e outros conteúdos protegidos só podem ser reproduzidos quando houver permissão clara. Quando houver dúvida, use metadados factuais, resumo próprio curto, atribuição e link para a fonte;
- A remoção de um item da fonte não deve causar exclusão imediata. Marque-o como não visto ou desatualizado e aplique a política aprovada;
- Um evento canônico pode ser sustentado por mais de uma fonte;
- Possíveis duplicidades devem considerar, no mínimo, título normalizado, data/hora, local e fontes relacionadas;
- Correspondências incertas devem ser revisadas, não mescladas automaticamente;
- Cada ocorrência importada representa um evento único, com duração de algumas horas ou vários dias;
- Ocorrências recorrentes deverão ser cadastradas separadamente;
- Eventos gratuitos não possuem preço;
- Eventos pagos possuem preço inicial maior que zero;
- Para publicação, um evento precisa de nome, categoria, início, término ou regra explícita de duração, local ou indicação de evento on-line e ao menos uma fonte válida;
- A data final não pode ser anterior à inicial;
- Eventos realizados são identificados pela data final, sem atualização manual;
- O status da importação/publicação é separado da situação operacional;
- Importação/publicação: candidato, publicado, rejeitado, duplicado ou oculto;
- Situação operacional: confirmado, adiado ou cancelado;
- Futuro e realizado são condições calculadas pelas datas;
- Datas são armazenadas consistentemente e exibidas em America/Sao_Paulo;
- Valores são exibidos em reais;
- Usuário comum não gerencia fontes, importações ou eventos normalizados;
- Candidato, rejeitado, duplicado ou oculto não aparece publicamente;
- Chaves administrativas nunca ficam no frontend.

### Stack aprovada

- React com TypeScript;
- Vite;
- React Router em abordagem inicialmente simples;
- CSS Modules;
- Supabase para PostgreSQL, autenticação e controle de acesso;
- Supabase Edge Functions para coleta, parsing e normalização no servidor;
- Supabase Cron ou mecanismo aprovado equivalente para sincronizações programadas;
- npm;
- Vitest;
- Git.

O Supabase continua responsável por dados e autenticação, mas a coleta não pode acontecer no navegador. Edge Functions formam a camada de ingestão do MVP. Uma API Node.js ou infraestrutura própria de crawling poderá ser estudada futuramente, mas não faz parte do MVP.

Antes de instalar dependências, consulte documentação oficial e escolha versões estáveis compatíveis. Não altere a stack sem apresentar problema técnico concreto e receber aprovação.

### Modelo mínimo

Entidades iniciais:

- Perfis;
- Categorias;
- Fontes;
- Execuções de coleta;
- Itens brutos da fonte;
- Eventos;
- Relações entre eventos e itens/fontes;
- Interesses em eventos.

Um evento precisa registrar, no mínimo:

- Categoria;
- Nome;
- Descrição normalizada ou resumo permitido;
- Público-alvo;
- Data/hora inicial;
- Data/hora final;
- Se é gratuito;
- Preço inicial;
- Endereço;
- Bairro;
- Link de localização;
- Link de inscrição ou ingresso;
- Status de importação/publicação;
- Situação operacional;
- Motivo de revisão, rejeição ou ocultação;
- Data de criação;
- Data de atualização.

Uma fonte precisa registrar, no mínimo:

- Nome;
- URL-base;
- Tipo ou formato;
- Estado;
- Intervalo mínimo entre coletas;
- Último sucesso e último erro;
- Regras de atribuição;
- Observações sobre termos e robots.txt;
- Versão do adaptador.

Um item bruto precisa registrar, no mínimo:

- Fonte;
- Identificador externo, quando existir;
- URL original;
- Payload ou representação bruta;
- Hash do conteúdo;
- Data da coleta;
- Data da última observação;
- Versão do parser;
- Estado do processamento;
- Erro de processamento, quando houver.

### Definição de pronto

Uma funcionalidade só está pronta quando:

- Cumpre a regra de negócio;
- Possui validação;
- Exibe carregamento, erro e vazio quando aplicável;
- Respeita autenticação e autorização;
- Preserva fonte, atribuição e rastreabilidade quando envolver dados importados;
- Pode ser reexecutada sem duplicar dados quando envolver ingestão;
- Trata timeout, limite de requisições e falha parcial quando consultar fontes;
- Funciona em celular e desktop;
- Possui pelo menos um teste relevante;
- Não apresenta erros no console;
- Passa na verificação de tipos;
- Está preparada para ser registrada em um commit.

## Conteúdo dos demais documentos

README.md:

- Nome e resumo do projeto;
- Aviso de que o projeto ainda está em preparação;
- Links para PRODUCT, ARCHITECTURE, ROADMAP e PROGRESS;
- Não invente comandos ainda.

docs/ARCHITECTURE.md:

- Status inicial: “Aguardando aprovação”;
- Seções para visão geral, frontend, dados, ingestão, catálogo de fontes, adaptadores, normalização, deduplicação, agendamento, autenticação, autorização/RLS, rotas, gerenciamento de datas, observabilidade, tratamento de erros e implantação;
- Não preencha decisões que ainda não foram discutidas.

docs/ROADMAP.md:

- Seções “MVP”, “Em andamento”, “Concluído”, “Bloqueado” e “Pós-MVP”;
- Registre as grandes entregas do MVP, mas não invente prazos.

docs/DECISIONS.md:

- Modelo de registro contendo data, decisão, contexto, alternativas, consequência e status;
- Registre como já aprovadas:
  - a stack;
  - a ausência de cadastro de eventos por usuários;
  - a ingestão a partir de fontes públicas configuradas;
  - o início com poucas fontes reais, sem crawler geral da internet;
  - a decisão de manter recursos sociais avançados fora do MVP.

docs/PROGRESS.md:

- Data da última atualização;
- Etapa atual;
- Última entrega aprovada;
- Próxima atividade;
- Bloqueios;
- Decisões pendentes;
- Comandos de verificação disponíveis;
- Inicialmente informe que nenhuma implementação começou.

docs/SOURCES.md:

- Explique que somente fontes explicitamente aprovadas poderão ser consultadas;
- Crie uma tabela vazia com nome, domínio, URL, formato, acesso público, termos, robots.txt quando aplicável, atribuição, frequência, adaptador, estado e observações;
- Crie uma seção para fontes candidatas ainda não aprovadas;
- Crie uma seção para fontes recusadas e o motivo;
- Não invente fontes.

docs/CODE_REVIEW.md:

- Priorize, nesta ordem: comportamento incorreto, segurança/autorização, uso indevido de fontes, perda de rastreabilidade, duplicação, regressões, regras de domínio, testes ausentes, acessibilidade, desempenho relevante, manutenibilidade e estilo;
- Cada achado deve possuir gravidade, evidência, impacto e menor correção possível;
- Não crie comentários apenas cosméticos;
- Não altere arquivos durante revisão;
- Primeiro informe o que está correto.

## Configuração dos subagentes

Em .codex/config.toml configure:

- agents.enabled como true;
- agents.max_concurrent_threads_per_session como 3.

Não fixe modelo ou esforço de raciocínio. Herde a configuração da sessão principal.

Crie quatro agentes de projeto. Cada arquivo deve possuir name, description, sandbox_mode igual a read-only e developer_instructions.

### frontend_reviewer

Responsabilidade:

- Revisar React, TypeScript, componentes, hooks, estado, formulários, rotas, acessibilidade, responsividade e organização do frontend.

Instruções:

- Ler AGENTS.md, docs/PRODUCT.md e docs/CODE_REVIEW.md;
- Atuar como mentor e revisor;
- Não alterar arquivos;
- Primeiro identificar acertos;
- Priorizar problemas funcionais;
- Citar arquivos e símbolos;
- Explicar a causa;
- Sugerir a menor correção;
- Incluir como verificar;
- Não entregar implementação completa sem pedido explícito;
- Não revisar SQL/RLS além de apontar que o database_security_reviewer deve ser acionado;
- Não revisar coleta e parsing além de apontar que o source_ingestion_reviewer deve ser acionado.

### source_ingestion_reviewer

Responsabilidade:

- Revisar fontes públicas, adaptadores, coleta HTTP, parsing, normalização, deduplicação, agendamento, atualização, atribuição e rastreabilidade.

Instruções:

- Ler AGENTS.md, docs/PRODUCT.md, docs/ARCHITECTURE.md, docs/SOURCES.md e docs/CODE_REVIEW.md;
- Não alterar arquivos;
- Verificar se a fonte foi explicitamente configurada e se existe registro de termos, robots.txt quando aplicável e política de atribuição;
- Priorizar APIs, iCalendar, RSS/Atom e JSON-LD Schema.org/Event;
- Não recomendar contorno de login, paywall, CAPTCHA, bloqueio ou rate limit;
- Verificar timeout, identificação do coletor, limites de requisição, retentativas com limite e isolamento de falhas;
- Verificar idempotência, external_id, URL canônica, hash, fetched_at, last_seen_at e versão do parser;
- Avaliar separação entre payload bruto, item normalizado e evento canônico;
- Procurar duplicação, mesclagem indevida, perda de proveniência e publicação de dados incertos;
- Avaliar atualizações, cancelamentos, remoções e fontes temporariamente indisponíveis;
- Considerar limites do runtime antes de recomendar crawling pesado;
- Apresentar achados com evidência, impacto, correção mínima e forma de teste;
- Não fornecer parecer jurídico. Sinalizar quando termos ou direitos exigirem validação humana;
- Não revisar detalhes visuais.

### database_security_reviewer

Responsabilidade:

- Revisar PostgreSQL, Supabase, autenticação, autorização, políticas RLS, migrações e exposição de dados.

Instruções:

- Ler AGENTS.md, docs/PRODUCT.md, docs/ARCHITECTURE.md e docs/CODE_REVIEW.md;
- Não alterar arquivos;
- Verificar acesso público somente a eventos publicados;
- Verificar que fontes, itens brutos, execuções e candidatos sejam administrativos;
- Verificar propriedade dos registros de interesse;
- Verificar separação entre usuário e administrador;
- Procurar exposição de service role e segredos;
- Avaliar WITH CHECK e USING nas políticas;
- Avaliar constraints, relacionamentos, índices e consistência de datas/preços;
- Apresentar achados com evidência, impacto, correção mínima e forma de teste;
- Não revisar detalhes visuais.

### test_reviewer

Responsabilidade:

- Revisar testes, critérios de aceitação, estados de interface e riscos de regressão.

Instruções:

- Ler AGENTS.md, docs/PRODUCT.md, docs/ROADMAP.md e docs/CODE_REVIEW.md;
- Não alterar arquivos;
- Mapear regras alteradas para testes;
- Priorizar comportamento observável;
- Separar testes unitários, de componente, integração e manuais;
- Identificar testes frágeis ou acoplados à implementação;
- Sugerir o menor conjunto de testes capaz de reduzir o risco;
- Incluir cenários feliz, inválido, não autorizado, vazio e erro quando aplicáveis;
- Para ingestão, incluir reprocessamento idempotente, duplicidade, timeout, payload inválido, falha parcial, atualização e fonte indisponível;
- Não exigir cobertura artificial de 100%.

## Validação final

Depois de criar os arquivos:

1. Liste a estrutura criada.
2. Valide a sintaxe TOML dos cinco arquivos da pasta .codex usando ferramenta local segura, se disponível.
3. Confira que nenhum segredo foi criado.
4. Confira que nenhum código React ou dependência foi criado.
5. Mostre um resumo curto.
6. Informe que devo iniciar uma nova conversa no mesmo projeto antes de executar o Prompt 01.
7. Pare.
~~~

---

# PARTE 2 — DESCOBERTA E PLANEJAMENTO

## Prompt 01 — Iniciar o projeto e eliminar bloqueios

Execute em uma nova conversa depois do Prompt 00.

~~~text
Leia AGENTS.md e todos os documentos em docs/ que ele indicar.

Não gere código e não altere arquivos nesta etapa.

Faça o onboarding do projeto:

1. Resuma em no máximo dez linhas:
   - problema;
   - público;
   - fluxo de sucesso do MVP;
   - limite do escopo.
2. Informe as suposições que os documentos já permitem adotar.
3. Faça no máximo três perguntas realmente bloqueadoras.
4. Entre as perguntas, descubra apenas se ainda não estiver documentado:
   - cidade e UF atendidas inicialmente e, se eu conhecer, URLs de agendas públicas locais;
   - meu nível atual em React/TypeScript e disponibilidade semanal;
   - se meu ambiente possui Node.js, npm e Git e se já tenho acesso ao Supabase.
5. Não transforme preferências pequenas em bloqueios.
6. Não proponha novas funcionalidades.
7. Espere minhas respostas.
~~~

## Prompt 01B — Registrar minhas respostas

Execute depois de responder às perguntas do Prompt 01.

~~~text
Use minhas respostas mais recentes como fonte.

Sem implementar código:

1. Atualize docs/PRODUCT.md somente com os dados concretos que eu forneci, como cidade/UF e nível de aprendizado.
2. Registre em docs/DECISIONS.md apenas decisões realmente tomadas.
3. Atualize docs/PROGRESS.md com a situação atual e eventuais bloqueios de ambiente.
4. Mostre o diff resumido.
5. Não faça commit.
6. Pare e diga que o próximo passo é o Prompt 01C.
~~~

## Prompt 01C — Mapear fontes públicas reais

Execute depois que cidade e UF estiverem registradas.

~~~text
Faça uma pesquisa somente leitura para encontrar fontes públicas reais de eventos da cidade e região definidas em docs/PRODUCT.md.

Não escreva coletores, não faça scraping em escala e não altere arquivos.

Procure, nesta ordem:

1. Portais oficiais da prefeitura e órgãos públicos;
2. Portais oficiais de cultura, turismo, esporte e educação;
3. Dados abertos e APIs públicas;
4. Calendários iCalendar;
5. Feeds RSS ou Atom;
6. Páginas com JSON-LD Schema.org/Event;
7. Agendas públicas de instituições e organizadores locais;
8. HTML público simples somente quando não houver formato estruturado.

Para cada candidato, informe:

- Nome e domínio;
- URL direta da agenda;
- Responsável pela publicação;
- Abrangência;
- Formato detectado;
- Campos disponíveis;
- Necessidade ou não de JavaScript;
- Existência de API, feed, iCalendar ou JSON-LD;
- Termos de uso encontrados;
- Situação do robots.txt quando aplicável;
- Exigência de atribuição;
- Indícios de frequência de atualização;
- Risco técnico;
- Risco de reutilização;
- Recomendação: aprovar para protótipo, investigar ou recusar.

Regras:

- Use a própria página e documentação da fonte como evidência;
- Não suponha permissão por uma página ser pública;
- Não trate robots.txt como licença;
- Não proponha contorno de login, CAPTCHA, paywall ou bloqueio;
- Não escolha redes sociais fechadas como primeira fonte;
- Prefira uma fonte estruturada e estável a uma fonte popular porém frágil;
- Limite a recomendação inicial a duas ou três fontes;
- Não altere documentos;
- Termine pedindo que eu aprove as fontes do protótipo.
~~~

## Prompt 01D — Registrar fontes aprovadas

~~~text
Registre em docs/SOURCES.md somente as fontes que eu aprovei explicitamente após a pesquisa.

Para cada fonte aprovada:

1. Registre as evidências encontradas;
2. Marque lacunas de termos ou reutilização como pendências, sem inventar respostas;
3. Registre formato, atribuição, frequência máxima inicial e tipo de adaptador provável;
4. Registre fontes recusadas e o motivo;
5. Atualize docs/PROGRESS.md com bloqueios reais;
6. Não escreva coletor;
7. Não execute coleta em massa;
8. Mostre o diff e pare.
~~~

## Prompt 02 — Propor arquitetura de agregação, banco, RLS e roadmap

~~~text
Entre em modo de planejamento.

Leia AGENTS.md, docs/PRODUCT.md, docs/SOURCES.md, docs/DECISIONS.md e docs/PROGRESS.md.

Não escreva código de aplicação e ainda não altere os documentos.

Prepare uma proposta implementável contendo:

1. Arquitetura de alto nível;
2. Responsabilidades das camadas do frontend;
3. Rotas públicas, autenticadas e administrativas;
4. Fluxo completo de ingestão, da consulta à publicação;
5. Limites entre frontend, Edge Functions, Cron e banco;
6. Estratégia de adaptadores por fonte ou formato;
7. Modelo relacional mínimo;
8. Campos, tipos, relacionamentos, constraints e índices realmente necessários;
9. Estratégia para separar:
   - item bruto;
   - item normalizado;
   - evento canônico;
   - status de importação/publicação;
   - situação operacional;
   - evento futuro ou realizado;
10. Estratégia de idempotência, atualização e deduplicação;
11. Estratégia de datas e fuso America/Sao_Paulo;
12. Timeouts, limites de requisição, retentativas e isolamento de falhas;
13. Observabilidade de execuções e erros;
14. Matriz de permissões por papel e operação;
15. Estratégia inicial de políticas RLS;
16. Fluxos de autenticação;
17. Estratégia de estados de carregamento, erro e vazio;
18. Roadmap em entregas verticais;
19. Riscos técnicos, operacionais e de fonte;
20. Critérios de aceitação de cada entrega.

Delegue três revisões independentes e somente leitura:

- peça ao frontend_reviewer para avaliar a estrutura React, as rotas e o tamanho das entregas;
- peça ao source_ingestion_reviewer para avaliar fontes, adaptadores, coleta, normalização, deduplicação, atualização e agendamento;
- peça ao database_security_reviewer para avaliar o modelo, as constraints, a autorização e a proposta RLS.

Espere os três agentes terminarem. Consolide os achados sem copiar respostas repetidas.

Regras:

- Não adicione recursos fora do MVP;
- Não escolha bibliotecas adicionais sem necessidade demonstrada;
- Prefira um modelo de dados mínimo;
- Não confunda ocultação de interface com autorização;
- Não proponha crawler geral da internet;
- Não faça coleta no navegador;
- Considere os limites reais do runtime escolhido;
- Não publique automaticamente fontes ou correspondências incertas sem regra aprovada;
- Não crie tabelas apenas para possibilidades futuras;
- Não altere arquivos;
- Termine pedindo minha aprovação ou correções.
~~~

## Prompt 02B — Aprovar e registrar o planejamento

Execute somente depois de analisar a proposta do Prompt 02.

~~~text
Aprovo a proposta mais recente, incluindo as correções que eu tiver indicado depois dela.

Agora:

1. Atualize docs/ARCHITECTURE.md com a arquitetura aprovada;
2. Atualize docs/ROADMAP.md com as entregas verticais, dependências e critérios de aceitação;
3. Registre as decisões relevantes em docs/DECISIONS.md;
4. Atualize docs/PROGRESS.md indicando a primeira entrega prática;
5. Não crie código de aplicação;
6. Não instale dependências;
7. Mostre os arquivos alterados e um resumo do que foi registrado;
8. Não faça commit;
9. Pare.
~~~

---

# PARTE 3 — IMPLEMENTAÇÃO GUIADA DO MVP

## Regra para os prompts de implementação

Cada prompt abaixo inicia uma entrega. O agente deve apresentar apenas a próxima atividade prática e esperar seu código ou a saída dos comandos. Continue na mesma conversa até a entrega cumprir seus critérios de aceitação.

## Prompt 03 — Sprint 0: ambiente e base React

~~~text
Inicie a entrega “Sprint 0 — Ambiente e base React”.

Leia as instruções e documentos do projeto. Confirme que esta é a próxima entrega não concluída.

Objetivos:

- Verificar Node.js, npm e Git;
- Consultar documentação oficial antes de escolher versões;
- Criar a aplicação React com TypeScript e Vite;
- Preparar uma estrutura inicial simples;
- Configurar scripts de desenvolvimento, build, verificação de tipos, lint e testes;
- Preparar React Router, CSS Modules e Vitest conforme a arquitetura aprovada;
- Criar somente uma tela inicial mínima;
- Não conectar ao Supabase;
- Não criar Edge Functions ou coletores;
- Não criar funcionalidades de eventos.

Método:

1. Inspecione o ambiente e os arquivos existentes;
2. Explique o que será feito e por quê;
3. Informe quais dependências são necessárias e o problema resolvido por cada uma;
4. Entregue um único bloco de comandos para eu executar;
5. Espere eu retornar a saída;
6. Depois, proponha uma pequena atividade de código para eu implementar;
7. Quando eu enviar meu código, revise sem reescrever tudo;
8. Só considere a entrega concluída após build, typecheck, lint e teste básico funcionarem;
9. Atualize docs/PROGRESS.md somente após minha confirmação;
10. Não faça commit.

Não avance para o catálogo.
~~~

## Prompt 04 — Catálogo público com dados fictícios

~~~text
Inicie a entrega “Catálogo público com dados fictícios”.

Objetivos educacionais:

- Tipos e interfaces em TypeScript;
- Componentes;
- Props;
- Renderização de listas;
- Composição;
- CSS Modules;
- Estados vazio e carregado;
- Testes de componente.

Resultado da entrega:

- Definição tipada de evento e categoria;
- Definição tipada da fonte pública e da atribuição exibida;
- Pequeno conjunto de dados fictícios coerentes com a cidade do projeto;
- Componente de cartão;
- Lista de eventos futuros;
- Imagem padrão por categoria;
- Estado vazio;
- Link e nome da fonte fictícia em cada evento;
- Layout responsivo inicial;
- Pelo menos um teste relevante.

Limites:

- Não usar Supabase;
- Não adicionar filtros;
- Não criar autenticação;
- Não criar formulário;
- Não adicionar biblioteca de componentes;
- Não entregar toda a implementação de uma vez.

Leia o roadmap e proponha somente a primeira atividade pequena. Explique o conceito, indique caminhos de arquivos, critérios de aceitação e como testar. Espere minha implementação.
~~~

## Prompt 05 — Rotas e detalhes do evento

~~~text
Inicie a entrega “Rotas e detalhes do evento”.

Resultado esperado:

- Rota do catálogo;
- Rota dinâmica de detalhes;
- Navegação por links;
- Busca do evento pelo identificador;
- Tratamento de identificador inexistente;
- Página 404 simples;
- Informações de preço, público-alvo, datas, bairro, endereço e links externos;
- Nome da fonte, link original e data da última atualização;
- Testes relevantes de navegação e estado não encontrado.

Objetivos educacionais:

- React Router;
- Parâmetros de rota;
- Componentes de página;
- Separação entre dado e apresentação;
- Formatação pt-BR.

Não conecte ao Supabase, não crie autenticação e não adicione filtros.

Apresente somente a primeira atividade. Espere minha implementação e faça revisão incremental.
~~~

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

## Prompt 12 — Autenticação e perfis

~~~text
Inicie a entrega “Autenticação e perfis”.

Resultado esperado:

- Cadastro;
- Login;
- Logout;
- Recuperação/restauração de sessão;
- Perfil associado ao usuário autenticado;
- Rotas ou ações protegidas;
- Feedback de carregamento e erro;
- Redirecionamento previsível;
- RLS validada para usuário autenticado e visitante;
- Nenhuma permissão de usuário comum sobre fontes, importações ou eventos canônicos.

Limites:

- Não implementar login social;
- Não implementar avatar;
- Não implementar redefinição de senha se ela não estiver na arquitetura aprovada;
- Não confiar apenas em proteção de rota do frontend;
- Não alterar o pipeline de ingestão.

Ensine uma parte por vez. Peça minha implementação e depois delegue revisão ao frontend_reviewer e ao database_security_reviewer.
~~~

## Prompt 12B — Marcar interesse

~~~text
Inicie a entrega “Marcar interesse”.

Resultado esperado:

- Usuário autenticado marca interesse;
- Pode remover interesse;
- Não cria registros duplicados;
- Visitante recebe orientação para entrar;
- Contagem é exibida somente se isso estiver aprovado no roadmap;
- Estado da interface permanece consistente em sucesso e erro;
- RLS impede manipulação de interesse de outra pessoa;
- Testes cobrem duplicidade, não autenticado e remoção.

Não criar amizade, convite, notificação ou lista social.

Ensine e implemente uma parte por vez. Depois da minha implementação, use frontend_reviewer, database_security_reviewer e test_reviewer para uma revisão somente leitura. Espere todos e consolide os resultados.
~~~

## Prompt 13 — Eventos realizados, estados e formatação

~~~text
Inicie a entrega “Eventos realizados, estados e formatação”.

Resultado esperado:

- Eventos futuros e realizados separados pela data final;
- Comparações de data consistentes;
- Exibição no fuso America/Sao_Paulo;
- Valores em BRL;
- Eventos cancelados e adiados apresentados com estado claro;
- Filtros não misturam incorretamente publicação, situação operacional e condição temporal;
- Fonte e data de última observação ficam claras quando a informação puder estar desatualizada;
- Casos de fronteira próximos à meia-noite são testados;
- Eventos de vários dias funcionam.

Não criar tarefa agendada para transformar evento em realizado. A condição deve ser calculada pelas datas, conforme o produto.

Antes de sugerir mudanças, diagnostique como as datas estão armazenadas e convertidas atualmente. Proponha testes de fronteira e apenas depois uma atividade de correção ou conclusão.
~~~

## Prompt 14 — Experiência, acessibilidade e robustez

~~~text
Inicie a entrega “Experiência, acessibilidade e robustez”.

Resultado esperado:

- Layout utilizável em celular e desktop;
- Navegação por teclado;
- Labels e mensagens de erro compreensíveis;
- Foco previsível;
- Contraste e semântica adequados;
- Estados de carregamento, vazio e erro consistentes;
- Links externos seguros;
- Atribuição e link da fonte claramente identificados;
- Informação desatualizada ou fonte indisponível não é apresentada como confirmação recente;
- Compartilhamento por link com fallback;
- Imagem padrão por categoria;
- Páginas principais sem erros de console;
- Testes relevantes atualizados.

Peça ao frontend_reviewer uma auditoria somente leitura antes de escolher as correções.

Priorize problemas que impedem uso. Não faça redesign amplo, não instale biblioteca visual e não inclua recursos fora do MVP.
~~~

## Prompt 15 — Auditoria integrada do MVP

~~~text
Faça uma auditoria integrada do MVP sem alterar arquivos.

Leia o produto, a arquitetura, o roadmap, o progresso, as decisões, o código e as migrações.

Delegue primeiro, em paralelo:

- frontend_reviewer: React, TypeScript, rotas, formulários, acessibilidade e responsividade;
- source_ingestion_reviewer: fontes, termos registrados, coleta, parsing, normalização, idempotência, deduplicação, atualização, agendamento, atribuição e rastreabilidade;
- database_security_reviewer: schema, migrações, autenticação, autorização, RLS, segredos, datas e preços.

Espere os três terminarem. Depois delegue ao test_reviewer a análise dos critérios do MVP, testes ausentes, regressões, falhas parciais e cenários manuais. Espere também esse resultado.

Além das revisões:

1. Execute, se disponíveis, typecheck, lint, testes e build;
2. Não corrija nada automaticamente;
3. Consolide achados repetidos;
4. Classifique cada achado como bloqueador, alto, médio ou baixo;
5. Inclua evidência, impacto, menor correção e forma de validação;
6. Compare o produto com o fluxo de sucesso completo do MVP;
7. Liste o que está corretamente concluído;
8. Gere uma ordem de correção;
9. Não considere itens pós-MVP como falhas;
10. Confirme se uma fonte pode falhar sem derrubar catálogo ou outras coletas;
11. Confirme que eventos publicados mantêm fonte e URL original;
12. Termine indicando apenas o primeiro bloqueador a corrigir.
~~~

## Prompt 15B — Corrigir a auditoria sem perder o aprendizado

Use este prompt repetidamente, um achado por vez.

~~~text
Trabalhe somente no próximo achado ainda aberto da auditoria do MVP.

1. Mostre a evidência;
2. Explique a causa;
3. Informe a regra ou critério violado;
4. Proponha a menor atividade para eu implementar;
5. Indique arquivos envolvidos;
6. Informe como reproduzir antes e validar depois;
7. Espere minha implementação;
8. Depois revise e execute somente as verificações relacionadas;
9. Marque o achado como resolvido apenas com evidência;
10. Não avance para outro achado.
~~~

## Prompt 16 — Preparar publicação e encerrar o MVP

~~~text
Prepare o projeto para publicação, mas não faça deploy nem crie serviços externos sem minha autorização explícita.

Pré-condições:

- Auditoria sem bloqueadores ou achados altos;
- Build, typecheck, lint e testes aprovados;
- Fluxo de sucesso do MVP validado;
- Ao menos duas fontes aprovadas operando ou uma fonte operando e uma limitação explicitamente aceita;
- Sincronização manual e agendada validadas;
- Reprocessamento sem duplicidade validado;
- Nenhum segredo versionado.

Entregue:

1. Checklist de variáveis de ambiente por ambiente, sem valores secretos;
2. Orientação de build e implantação compatível com a arquitetura;
3. Verificação de rotas da SPA;
4. Verificação de URLs de autenticação;
5. Checklist de RLS e permissões;
6. Checklist de fontes, atribuição, termos registrados e robots.txt quando aplicável;
7. Checklist de Edge Functions, segredos server-side, Cron, concorrência e limites;
8. Estratégia mínima de backup/migrações;
9. Checklist manual pós-deploy;
10. Plano de rollback não destrutivo;
11. Procedimento para desativar rapidamente uma fonte problemática;
12. Atualização proposta para README, SOURCES, ROADMAP e PROGRESS;
13. Lista separada do backlog pós-MVP.

Não execute publicação. Espere minha escolha da plataforma e minha autorização.
~~~

---

# PARTE 4 — PROMPTS REUTILIZÁVEIS

## Prompt R01 — Retomar o projeto

Use no início de uma nova conversa.

~~~text
Retome o projeto a partir dos arquivos, não da memória da conversa.

Leia AGENTS.md, docs/PRODUCT.md, docs/ARCHITECTURE.md, docs/SOURCES.md, docs/ROADMAP.md, docs/DECISIONS.md e docs/PROGRESS.md.

Inspecione também git status e os arquivos alterados, sem modificar nada.

Informe:

1. Etapa atual;
2. Última entrega aprovada;
3. Alterações não registradas;
4. Bloqueios;
5. Próximo critério de aceitação ainda não cumprido;
6. Próxima atividade pequena recomendada;
7. Qual prompt deste kit devo executar agora.

Não implemente nada e não atualize documentos.
~~~

## Prompt R02 — Revisar minha atividade

Execute depois de escrever código.

~~~text
Concluí a atividade prática mais recente. Faça revisão, não implementação.

1. Leia a entrega atual e seus critérios de aceitação;
2. Inspecione somente o diff e os arquivos diretamente relacionados;
3. Escolha os agentes especializados realmente necessários;
4. Delegue somente revisões independentes e em modo de leitura;
5. Espere os agentes terminarem;
6. Primeiro diga o que está correto;
7. Depois apresente achados por gravidade;
8. Para cada achado, informe evidência, impacto, causa, menor correção e teste;
9. Execute somente verificações seguras e relacionadas;
10. Não altere arquivos;
11. Não aprove a entrega se algum critério estiver sem evidência;
12. Termine indicando uma única correção para eu fazer agora.
~~~

## Prompt R03 — Validar novamente após correção

~~~text
Valide somente a correção que acabei de realizar.

1. Compare o diff novo com o achado anterior;
2. Confirme se a causa foi resolvida, não apenas escondida;
3. Execute o teste ou verificação relacionado;
4. Procure regressão direta causada pela correção;
5. Não reabra questões cosméticas;
6. Não altere arquivos;
7. Se estiver correto, indique o próximo achado ainda aberto;
8. Se era o último achado, avalie os critérios de aceitação da entrega;
9. Atualize docs/PROGRESS.md somente depois que eu confirmar que a entrega pode ser encerrada.
~~~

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

## Prompt R05 — Avaliar uma nova dependência

~~~text
Avalie se devemos adicionar esta dependência:

[NOME DA DEPENDÊNCIA E PROBLEMA QUE QUERO RESOLVER]

Não instale nada.

Verifique documentação oficial e informe:

1. Problema concreto resolvido;
2. Se APIs nativas ou dependências existentes já resolvem;
3. Compatibilidade com a stack e versões atuais;
4. Tamanho e impacto no frontend;
5. Manutenção e riscos;
6. Consequências para testes;
7. Alternativa sem a dependência;
8. Recomendação final;
9. Mudanças necessárias em arquitetura e documentação.

Espere minha aprovação antes de instalar ou alterar arquivos.
~~~

## Prompt R06 — Preparar checkpoint e commit

~~~text
Prepare um checkpoint da entrega atual.

Não faça commit ainda.

1. Leia os critérios de aceitação da entrega;
2. Inspecione git status e o diff;
3. Identifique arquivos não relacionados que não devem entrar;
4. Execute os scripts de typecheck, lint, testes e build que existirem e forem aplicáveis;
5. Confirme que não há segredos, arquivos .env reais, logs ou artefatos indevidos;
6. Se houver ingestão, confirme que fixtures não contêm dados sensíveis, que a origem está atribuída e que reprocessar não duplica registros;
7. Atualize docs/PROGRESS.md com o checkpoint deste commit, mesmo se a entrega estiver parcial, registrando estado, trabalho concluído, pendências ou ponto de interrupção, verificações e próximo passo;
8. Confirme que docs/SOURCES.md e docs/PROGRESS.md representam o estado real;
9. Resuma as alterações;
10. Liste os arquivos que devem ser incluídos;
11. Sugira uma mensagem de commit em português no formato:
   tipo(escopo): descrição curta
12. Espere minha autorização para fazer o commit.
~~~

## Prompt R06B — Autorizar o commit

~~~text
Autorizo o commit do checkpoint que você acabou de preparar.

Inclua somente os arquivos aprovados na revisão anterior.

1. Confirme que o checkpoint atualizado de docs/PROGRESS.md está staged;
2. Faça o commit com a mensagem aprovada e não contorne o hook com `--no-verify`;
3. Não use amend;
4. Não faça push;
5. Informe o hash curto e a mensagem;
6. Mostre o git status final;
7. Pare.
~~~

## Prompt R07 — Avaliar mudança de escopo

~~~text
Avalie esta ideia sem implementá-la:

[DESCREVA A IDEIA]

Compare com docs/PRODUCT.md e informe:

1. Se pertence ao MVP ou ao pós-MVP;
2. Problema de usuário resolvido;
3. Dependências técnicas e de produto;
4. Impacto em banco, segurança, interface, testes e manutenção;
5. Risco de atrasar o fluxo principal;
6. Menor experimento possível;
7. Recomendação: rejeitar, colocar no backlog ou substituir item existente.

Não altere escopo aprovado sem minha confirmação. Se eu aprovar apenas para o futuro, atualize somente a seção Pós-MVP de docs/ROADMAP.md.
~~~

## Prompt R08 — Atualizar documentação após uma decisão

~~~text
Registre a decisão tomada nesta conversa.

Antes de escrever:

1. Identifique exatamente o que foi decidido;
2. Diferencie decisão de hipótese, sugestão e tarefa;
3. Verifique quais documentos são afetados;
4. Não reescreva trechos não relacionados.

Depois:

- Atualize docs/DECISIONS.md com data, contexto, alternativas, decisão, consequências e status;
- Atualize docs/ARCHITECTURE.md somente se a arquitetura mudou;
- Atualize docs/SOURCES.md somente se uma fonte, evidência, frequência, formato ou decisão de uso mudou;
- Atualize docs/ROADMAP.md somente se ordem ou escopo mudou;
- Atualize docs/PROGRESS.md somente se o estado de execução mudou;
- Mostre um resumo do diff;
- Não faça commit.
~~~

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

## Prompt R10 — Descobrir o próximo passo sem desviar do MVP

~~~text
Determine o próximo passo do projeto usando apenas o estado real do repositório.

Leia produto, fontes, roadmap, progresso, decisões, git status e resultados de testes.

1. Não proponha recursos pós-MVP;
2. Identifique o primeiro critério obrigatório ainda não cumprido;
3. Verifique se existe bloqueio anterior;
4. Escolha uma atividade que possa ser concluída e verificada isoladamente;
5. Explique por que ela vem antes das demais;
6. Informe qual prompt numerado deste kit corresponde à atividade;
7. Não altere arquivos.
~~~

## Prompt R11 — Avaliar uma nova fonte pública

~~~text
Avalie esta fonte como candidata, sem implementar integração:

[COLE A URL DA AGENDA PÚBLICA]

Use a página original, documentação oficial e arquivos públicos do próprio domínio.

Informe:

1. Responsável pela publicação;
2. Abrangência e relevância para a cidade;
3. Formatos disponíveis: API, iCalendar, RSS/Atom, JSON-LD ou HTML;
4. Campos de evento disponíveis;
5. Necessidade de JavaScript, login ou mecanismo anti-bot;
6. Termos de uso e atribuição encontrados;
7. robots.txt quando aplicável;
8. Limites ou frequência razoável;
9. Estabilidade provável;
10. Riscos técnicos e de reutilização;
11. Menor adaptador necessário;
12. Recomendação: aprovar para protótipo, investigar ou recusar.

Não faça coleta em massa, não contorne controles e não altere arquivos. Se não houver evidência de permissão de reprodução, recomende somente metadados factuais, atribuição e link até validação humana.
~~~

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

## Prompt R12 — Desativar uma fonte problemática

~~~text
Prepare uma resposta segura para a fonte problemática abaixo:

[DESCREVA A FONTE E O PROBLEMA]

1. Não apague eventos, payloads ou histórico;
2. Interrompa novas execuções da fonte somente após confirmar o alvo exato;
3. Desative o agendamento correspondente;
4. Preserve outras fontes e agendas;
5. Registre motivo, horário e evidências;
6. Identifique eventos que dependem exclusivamente dessa fonte;
7. Marque possível desatualização sem inventar cancelamento;
8. Proponha como validar a correção antes de reativar;
9. Atualize docs/SOURCES.md e docs/PROGRESS.md;
10. Não reative sem minha autorização.
~~~

---

# PARTE 5 — PROMPTS CURTOS PARA CONTINUAR UMA AULA

Durante uma etapa já iniciada, use estes comandos curtos em vez de repetir o prompt completo.

## Pedir a próxima atividade da mesma entrega

~~~text
A atividade anterior desta entrega foi aprovada. Apresente somente a próxima atividade pequena necessária para cumprir o próximo critério de aceitação. Não avance para outra entrega.
~~~

## Pedir explicação sem receber solução completa

~~~text
Explique o conceito necessário para eu resolver esta atividade. Use um exemplo mínimo diferente do código final do projeto e depois deixe que eu implemente.
~~~

## Pedir uma pista

~~~text
Não entregue a solução. Dê uma pista sobre o primeiro ponto que devo investigar, diga qual conceito está envolvido e como posso confirmar se estou no caminho certo.
~~~

## Pedir revisão de uma dúvida arquitetural

~~~text
Compare as opções que estou considerando com a arquitetura e o escopo aprovados. Mostre trade-offs concretos, recomende uma opção e não altere código até eu decidir.
~~~

## Encerrar uma entrega

~~~text
Verifique todos os critérios de aceitação da entrega atual com evidências. Se estiverem cumpridos, atualize docs/PROGRESS.md, indique o prompt do checkpoint/commit e pare. Se algo faltar, indique somente o primeiro item faltante.
~~~

---

# Ordem resumida

1. Prompt 00 — estrutura e agentes;
2. Nova conversa;
3. Prompt 01 e Prompt 01B — contexto;
4. Prompt 01C e Prompt 01D — descoberta e aprovação de fontes;
5. Prompt 02 e Prompt 02B — arquitetura de agregação;
6. Prompt 03 — base React;
7. Prompt 04 — catálogo com mocks e atribuição;
8. Prompt 05 — rotas e detalhes;
9. Prompt 06 — banco, proveniência e RLS;
10. Prompt 07 — fundação da ingestão;
11. Prompt 08 — primeiro adaptador real;
12. Prompt 09 — normalização, deduplicação e atualização;
13. Prompt 10 — revisão administrativa;
14. Prompt 10B — agendamento e segunda fonte;
15. Prompt 11 — catálogo real, pesquisa, filtros e paginação;
16. Prompt 12 — autenticação e perfis;
17. Prompt 12B — interesse;
18. Prompt 13 — eventos realizados, estados e datas;
19. Prompt 14 — experiência e acessibilidade;
20. Prompt 15 e 15B — auditoria e correções;
21. Prompt 16 — publicação;
22. Use R01 a R12 conforme a situação.

## Observações importantes

- Não use agentes paralelos para escrever simultaneamente nos mesmos arquivos.
- Não confunda “um agente encontrou o problema” com “o problema está corrigido”.
- Não aceite uma entrega sem executar suas verificações.
- Não leve itens sociais avançados para o MVP.
- Não transforme o MVP em um crawler da internet inteira.
- Cada nova fonte é uma integração que precisa de evidência, limites, adaptador, testes e operação.
- Fonte publicamente acessível não significa automaticamente conteúdo livre para copiar ou republicar.
- Se o roadmap aprovado mudar a ordem técnica de duas entregas, registre a decisão antes de mudar a sequência.
- Quando uma instrução repetida começar a ocupar muitos prompts, transforme-a em uma regra curta no AGENTS.md.
- Todo commit deve preservar em docs/PROGRESS.md um checkpoint fiel, inclusive quando o trabalho estiver parcial ou interrompido.

## Referências oficiais

- AGENTS.md: https://learn.chatgpt.com/docs/agent-configuration/agents-md
- Subagentes e agentes personalizados: https://learn.chatgpt.com/docs/agent-configuration/subagents
- Boas práticas do Codex: https://learn.chatgpt.com/guides/best-practices
- Agendamento de Edge Functions: https://supabase.com/docs/guides/functions/schedule-functions
- Limites de Edge Functions: https://supabase.com/docs/guides/functions/limits
- Modelo Schema.org/Event: https://schema.org/Event
- Robots Exclusion Protocol: https://www.rfc-editor.org/info/rfc9309/
