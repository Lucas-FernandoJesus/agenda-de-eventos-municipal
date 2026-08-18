# Produto — Agenda da Cidade

## Contexto de aprendizado

O usuário estava estudando JavaScript, registra seu progresso no repositório [EstudandoReact](https://github.com/Lucas-FernandoJesus/EstudandoReact) e ainda não sabe programar em React. O projeto deve permitir que aprenda e pratique componentes, props, estado, hooks, formulários, rotas, APIs, autenticação, testes e organização de projetos até alcançar um MVP funcional e publicável.

A janela habitual planejada para estudar e desenvolver o projeto é das 19h até aproximadamente 22h.

O aprendizado faz parte do produto: a aplicação não deve ser entregue inteira e pronta. O trabalho será realizado uma parte por vez, com explicação das decisões, implementação pelo usuário e revisão do código enviado.

## Problema

Os eventos da cidade são divulgados de forma dispersa entre rádios, anúncios, redes sociais, sites e grupos de mensagens. A Agenda da Cidade centralizará eventos futuros e já realizados para facilitar sua descoberta.

O recorte geográfico inicial do MVP é Chapecó, Santa Catarina (SC).

## Fluxo de sucesso do MVP

O MVP estará concluído quando:

1. O sistema consultar uma fonte pública previamente configurada.
2. A coleta respeitar as regras técnicas e condições aplicáveis à fonte.
3. Os dados brutos forem registrados com origem e data da coleta.
4. Um adaptador transformar os dados da fonte no formato comum da plataforma.
5. O sistema detectar reprocessamentos e possíveis duplicidades.
6. Um evento válido for publicado automaticamente por regra segura ou encaminhado para revisão administrativa.
7. O evento aparecer no catálogo com link e atribuição da fonte.
8. Um visitante pesquisar e consultar os detalhes.
9. Um usuário autenticado marcar interesse.
10. Novas coletas atualizarem alterações, adiamentos ou cancelamentos.
11. Depois da data final, o evento aparecer automaticamente entre os realizados.

No futuro, o catálogo poderá abranger mais fontes públicas. O MVP não rastreará a internet inteira: começará com poucas fontes conhecidas, autorizadas e tecnicamente suportadas.

## Tipos de usuário e permissões

### Visitante

- Consultar eventos publicados.
- Pesquisar e aplicar filtros.
- Visualizar detalhes.
- Abrir o endereço no mapa.
- Acessar o link de ingresso ou inscrição.
- Criar conta.

### Usuário cadastrado

- Realizar todas as ações de visitante.
- Marcar ou remover interesse.

### Administrador

- Configurar, ativar e desativar fontes públicas.
- Executar uma sincronização manual.
- Consultar histórico e erros de coleta.
- Revisar eventos importados que exigem confirmação.
- Publicar, rejeitar, ocultar ou mesclar candidatos duplicados.
- Corrigir campos normalizados sem apagar o registro bruto e a origem.
- Marcar uma fonte como temporariamente indisponível.

Não haverá cadastro de eventos por visitantes, usuários ou organizadores no MVP. O processo automático de ingestão é um ator do sistema, não um tipo de usuário.

## Funcionalidades do MVP

- Cadastro, login e logout.
- Catálogo de eventos futuros e catálogo de eventos realizados.
- Pesquisa pelo nome.
- Filtros por data, categoria e gratuito/pago.
- Paginação.
- Página de detalhes.
- Catálogo de fontes públicas configuradas.
- Coleta manual e agendada de fontes.
- Pelo menos um adaptador real para um formato encontrado nas fontes da cidade.
- Priorização de formatos estruturados: API pública, iCalendar, RSS/Atom ou JSON-LD `Schema.org/Event`.
- Normalização para um modelo comum.
- Importação idempotente.
- Registro de item bruto, fonte, URL, horário da coleta e versão do parser.
- Detecção de duplicidade.
- Histórico de execuções e erros.
- Fluxo de revisão administrativa para candidatos incertos.
- Atualização de eventos quando a fonte mudar.
- Atribuição e link visível para a fonte original.
- Marcar interesse.
- Compartilhar por link.
- Endereço com link externo para Google Maps ou OpenStreetMap.
- Link externo para inscrição ou compra.
- Layout responsivo.
- Estados de carregamento, lista vazia e erro.
- Validação de formulários.
- Controle de acesso.
- Dados fictícios para testes.
- Imagem padrão baseada na categoria, sem upload.

## Fora do MVP

Os itens abaixo podem aparecer somente no backlog futuro e não podem interferir no MVP:

- Sistema de amizades, convites internos, chat ou comentários.
- Publicação de fotos ou vídeos e upload de arquivos.
- Notificações e recomendações personalizadas.
- Filtro por proximidade e mapa incorporado.
- Venda de ingressos.
- Eventos recorrentes.
- Coleta automática em redes sociais sem API e permissão adequadas.
- Integrações com rádios sem agenda digital pública.
- Fontes da internet ainda não avaliadas e aprovadas.
- Painéis analíticos.
- Aplicativo mobile nativo.
- Cadastro de evento por usuário ou organizador e papel de organizador.
- Rastreador geral da web ou mecanismo de busca próprio.
- Coleta de páginas protegidas por login, paywall ou controles de acesso.
- Automação de redes sociais fechadas ou sem acesso permitido.
- Contorno de `robots.txt`, bloqueios, CAPTCHA ou limitações técnicas.
- Navegador headless para páginas arbitrárias.
- Extração por IA de qualquer página da internet.
- Publicação automática de fontes novas sem validação.

## Regras de domínio

### Cidade e fontes

- O MVP atenderá inicialmente Chapecó, Santa Catarina (SC), e começará com um conjunto pequeno de fontes públicas reais.
- Cada fonte deve registrar URL, nome, tipo, estado, frequência máxima de consulta e política de atribuição.
- Antes da ativação, devem ser verificados termos, `robots.txt` quando aplicável, formato, estabilidade, limite de requisições e permissão de reutilização.
- `robots.txt` deve ser respeitado, mas não é licença nem autorização de reprodução.
- Páginas protegidas, privadas ou que exijam contorno técnico não serão coletadas.
- APIs, feeds, iCalendar e dados estruturados têm prioridade sobre scraping de HTML.
- Cada adaptador é específico para um tipo ou fonte e transforma dados externos no formato normalizado.
- As fontes devem ter limites de requisição, timeout, tentativas controladas e identificação apropriada do coletor.
- Erros de uma fonte não podem interromper a coleta das demais.
- Descrições extensas, imagens e outros conteúdos protegidos só serão reproduzidos com permissão clara. Em caso de dúvida, serão usados metadados factuais, resumo próprio curto, atribuição e link para a fonte.

### Importação, proveniência e atualização

- Toda importação deve ser idempotente: reexecutá-la não cria cópias do mesmo item.
- Toda informação publicada deve ser rastreável até a fonte original.
- O payload bruto, ou uma representação suficiente para auditoria, deve ser preservado separadamente do evento normalizado.
- Cada item importado registra identificador externo quando existir, URL canônica, hash do conteúdo, versão do parser, `fetched_at` e `last_seen_at`.
- A remoção de um item da fonte não causa exclusão imediata; ele deve ser marcado como não visto ou desatualizado e seguir a política aprovada.
- Um evento canônico pode ser sustentado por mais de uma fonte.
- Possíveis duplicidades consideram, no mínimo, título normalizado, data/hora, local e fontes relacionadas.
- Correspondências incertas devem ser revisadas, nunca mescladas automaticamente.

### Eventos

- Cada ocorrência importada representa um evento único, com duração de algumas horas ou vários dias. Ocorrências recorrentes serão cadastradas separadamente.
- Eventos gratuitos não têm preço; eventos pagos têm preço inicial maior que zero.
- Para publicação, um evento precisa de nome, categoria, início, término ou regra explícita de duração, local ou indicação de evento on-line e pelo menos uma fonte válida.
- A data final não pode ser anterior à inicial.
- Eventos realizados são identificados pela data final, sem atualização manual.
- O status de importação/publicação é separado da situação operacional.
- Estados de importação/publicação: candidato, publicado, rejeitado, duplicado ou oculto.
- Situações operacionais: confirmado, adiado ou cancelado.
- Futuro e realizado são condições calculadas pelas datas.
- Datas são armazenadas consistentemente e exibidas no fuso `America/Sao_Paulo`.
- Valores monetários são exibidos em reais (BRL).
- Usuário comum não gerencia fontes, importações ou eventos normalizados.
- Candidatos, rejeitados, duplicados e ocultos não aparecem publicamente.
- Chaves administrativas nunca ficam no frontend.

## Stack aprovada

- React com TypeScript.
- Vite.
- React Router em abordagem inicialmente simples.
- CSS Modules.
- Supabase para PostgreSQL, autenticação e controle de acesso.
- Supabase Edge Functions para coleta, parsing e normalização no servidor.
- Supabase Cron ou mecanismo aprovado equivalente para sincronizações programadas.
- npm.
- Vitest.
- Git.

O Supabase será responsável por dados e autenticação, mas a coleta não ocorrerá no navegador. As Edge Functions formarão a camada de ingestão do MVP. Uma API Node.js ou infraestrutura própria de crawling poderá ser estudada no futuro, mas não faz parte do MVP.

Antes de instalar dependências, a documentação oficial deve ser consultada para escolher versões estáveis e compatíveis. A stack não será alterada sem um problema técnico concreto e aprovação.

## Modelo mínimo

### Entidades iniciais

- Perfis.
- Categorias.
- Fontes.
- Execuções de coleta.
- Itens brutos da fonte.
- Eventos.
- Relações entre eventos e itens/fontes.
- Interesses em eventos.

### Dados mínimos de um evento

- Categoria, nome, descrição normalizada ou resumo permitido e público-alvo.
- Data/hora inicial e final.
- Indicação de gratuidade e preço inicial.
- Endereço, bairro e link de localização.
- Link de inscrição ou ingresso.
- Status de importação/publicação e situação operacional.
- Motivo de revisão, rejeição ou ocultação.
- Datas de criação e atualização.

### Dados mínimos de uma fonte

- Nome, URL-base, tipo ou formato e estado.
- Intervalo mínimo entre coletas.
- Último sucesso e último erro.
- Regras de atribuição.
- Observações sobre termos e `robots.txt`.
- Versão do adaptador.

### Dados mínimos de um item bruto

- Fonte e identificador externo, quando existir.
- URL original e payload ou representação bruta.
- Hash do conteúdo.
- Data da coleta e data da última observação.
- Versão do parser.
- Estado do processamento e erro de processamento, quando houver.

## Definição de pronto

Uma funcionalidade só está pronta quando:

- Cumpre a regra de negócio e possui validação.
- Exibe carregamento, erro e vazio quando aplicável.
- Respeita autenticação e autorização.
- Preserva fonte, atribuição e rastreabilidade quando envolve dados importados.
- Pode ser reexecutada sem duplicar dados quando envolve ingestão.
- Trata timeout, limite de requisições e falha parcial ao consultar fontes.
- Funciona em celular e desktop.
- Possui pelo menos um teste relevante.
- Não apresenta erros no console.
- Passa na verificação de tipos.
- Está preparada para ser registrada em um commit.
