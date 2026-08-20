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
