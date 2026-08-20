# Arquitetura — Agenda da Cidade

**Status:** Aprovada em 2026-08-18

Este documento registra a arquitetura aprovada para o MVP de Chapecó (SC). A implementação deve ser educacional, incremental e limitada a uma entrega vertical por vez.

## Visão geral

O sistema será formado por:

- uma aplicação React com TypeScript executada no navegador;
- Supabase Auth para cadastro, login e sessão;
- PostgreSQL do Supabase como fonte de verdade;
- RLS para autorização de todas as tabelas expostas;
- Edge Functions para comandos administrativos privilegiados e toda comunicação com fontes externas;
- Supabase Cron para invocações programadas, separadas por fonte;
- adaptadores específicos e determinísticos para transformar dados externos no modelo comum.

Fluxo principal:

```text
Fonte pública aprovada
        ↓
Edge Function de ingestão
        ↓
bruto versionado → normalizado → evento canônico
        ↓                       ↓
revisão administrativa      catálogo sob RLS
                                    ↓
                              aplicação React
```

O frontend nunca consulta diretamente uma fonte externa e nunca recebe `service role key`. O Cron apenas agenda e autentica invocações; coleta, parsing, normalização e persistência pertencem à Edge Function. O banco aplica constraints, idempotência, proveniência e autorização.

## Frontend

A estrutura será criada somente quando a entrega correspondente precisar dela:

- `src/main.tsx`: montagem da aplicação;
- `src/app/router.tsx`: rotas e layouts, sem regra de negócio;
- `src/app/providers/AuthProvider.tsx`: sessão, perfil e associação administrativa;
- `src/layouts/`: layouts público e administrativo;
- `src/pages/`: coordenação de parâmetros, dados, estados e composição;
- `src/features/events/`, `src/features/auth/`, `src/features/interests/` e `src/features/admin/`: funcionalidades do domínio;
- `src/components/`: componentes realmente compartilhados;
- `src/lib/supabase.ts`: cliente público único do Supabase;
- `src/utils/date.ts` e `src/utils/currency.ts`: formatação centralizada.

Estado e dados:

- Context do React somente para sessão e perfil administrativo;
- URL como fonte de verdade para pesquisa, filtros, catálogo futuro/realizado e página;
- estado local para formulários e feedback transitório;
- Supabase como fonte de verdade remota;
- consultas encapsuladas na camada da funcionalidade, sem SQL ou chamadas dispersas em componentes;
- nenhuma biblioteca de estado, cache, formulário ou componentes visuais no MVP sem problema comprovado e nova aprovação.

Acessibilidade será tratada desde a criação de cada tela: semântica, navegação por teclado, foco, rótulos, nomes acessíveis e comunicação de erro não ficarão concentrados apenas na auditoria final.

## Dados

Estados controlados serão armazenados como `text` com `CHECK` nomeado, evitando enums PostgreSQL nesta fase.

### Tabelas iniciais

#### `profiles`

- `id uuid` como PK e FK para `auth.users`;
- `display_name text`;
- `created_at timestamptz` e `updated_at timestamptz`;
- sem coluna administrativa editável pelo usuário.

#### `admin_memberships`

- `user_id uuid` como PK e FK;
- `granted_at timestamptz`;
- `granted_by uuid`;
- associação criada apenas por operação privilegiada, sem autopromoção.

#### `categories`

- `id uuid` como PK;
- `slug text` único, não vazio e normalizado;
- `name text`;
- `is_active boolean`;
- datas de criação e atualização.

#### `sources`

- identidade, nome, URL-base, host permitido e formato;
- chave e versão do adaptador;
- atribuição pública;
- evidências e observações de termos e `robots.txt`;
- aprovação, ativação da coleta e condição operacional separadas;
- intervalo mínimo, timeout, limite de requisições, bytes, itens e tentativas;
- datas e responsável pela alteração;
- nenhuma credencial.

Último sucesso, tentativa e erro serão derivados de `collection_runs`, sem duplicar essas informações como outra fonte de verdade.

#### `collection_runs`

- `id uuid` e `source_id uuid`;
- gatilho `manual`, `scheduled` ou `reprocess`;
- chave idempotente da execução;
- solicitante opcional;
- status, início, fim e versões do coletor/parser;
- contadores de requisições, bytes e itens;
- código e resumo de erro sanitizado.

#### `source_records`

- identidade lógica durável do item dentro da fonte;
- identificador externo, quando existir, ou URL canônica como fallback;
- chave de identidade imutável e única dentro da fonte, derivada por regra versionada do adaptador;
- primeira e última observação;
- quantidade de execuções completas em que esteve ausente.

#### `source_record_observations`

- vínculo entre execução, registro lógico e snapshot bruto observado;
- uma única observação de cada registro por execução;
- preservação de cada reaparição sem duplicar o snapshot bruto;
- base para atualizar `last_seen_at` e contabilizar ausências somente depois de execuções completas.

#### `raw_source_items`

- vínculo com o registro lógico; fonte e execuções são derivadas pela cadeia de relacionamentos;
- URL original, tipo de conteúdo e representação bruta suficiente para auditoria;
- hash do conteúdo;
- `fetched_at`, `last_seen_at` e versão do coletor;
- snapshots imutáveis por identidade e hash;
- estado e erro de processamento sanitizado.

#### `normalized_items`

- vínculo com uma versão bruta;
- versão do parser e data da normalização;
- campos tipados do evento;
- campos ausentes, avisos e razão de revisão;
- estado `ready`, `needs_review` ou `invalid`, independente do status de publicação.

#### `events`

- categoria, nome, resumo permitido e público-alvo;
- início, término e indicação de dia inteiro;
- gratuidade e preço inicial em centavos;
- modalidade on-line, endereço, bairro e URL de localização;
- URL de inscrição ou ingresso;
- `publication_status`: `candidate`, `published`, `rejected`, `duplicate` ou `hidden`;
- `operational_status`: `confirmed`, `postponed` ou `cancelled`;
- motivo e dados da decisão administrativa;
- referência ao evento original quando duplicado;
- datas de criação e atualização.

#### `event_provenance`

- vínculo entre evento, registro da fonte e item normalizado que sustenta a versão atual;
- indicador de proveniência principal;
- snapshot público seguro com nome da fonte, texto de atribuição e URL original;
- integridade entre registro, bruto e normalização garantida pelo banco;
- nenhuma configuração administrativa da fonte exposta ao catálogo.

#### `interests`

- PK composta por `user_id` e `event_id`;
- `created_at timestamptz`;
- inserir marca interesse e excluir remove interesse.

### Constraints e índices

- término nunca anterior ao início;
- gratuito implica preço `NULL`; pago implica preço em centavos maior que zero;
- duplicado exige outro `event_id`;
- estados que exigem decisão possuem motivo;
- fonte habilitada precisa estar aprovada e operacionalmente liberada;
- uma única execução `queued` ou `running` por fonte;
- uma observação por execução e registro lógico;
- uma versão bruta por registro lógico e hash;
- uma normalização por item bruto e versão do parser;
- uma relação de proveniência por evento e registro da fonte;
- no máximo uma proveniência principal por evento;
- toda proveniência referencia uma normalização pertencente ao mesmo registro lógico;
- um interesse por usuário e evento;
- relações de auditoria e proveniência usam `RESTRICT` ou `NO ACTION`; `CASCADE` fica limitado aos vínculos pessoais adequados;
- todos os FKs usados em joins terão índice;
- índices iniciais cobrem execuções por fonte/data, itens por identidade/hash, normalizados por estado e eventos publicados por início, término e categoria;
- tabelas mutáveis mantêm `updated_at` por trigger, sem depender de cada cliente lembrar de atualizar o campo;
- não haverá unicidade por título/data/local, índice GIN no bruto ou extensão de busca sem evidência de necessidade.

A transição para `published` será uma operação transacional controlada pelo servidor. Ela validará campos obrigatórios, categoria ativa e ao menos uma proveniência válida.

Candidatos e normalizações podem preservar campos desconhecidos como `NULL`. Restrições estruturais sempre válidas permanecem no banco, enquanto a completude exigida para o catálogo é validada na transição transacional para `published`, sem inventar duração, preço, local ou acesso público.

O catálogo usará projeções públicas com listas explícitas de campos seguros para eventos e atribuições. As tabelas-base `events` e `event_provenance` permanecem administrativas porque RLS restringe linhas, não colunas.

## Ingestão

Cada invocação processa exatamente uma fonte:

1. validar o chamador;
2. verificar aprovação, ativação, intervalo e orçamento;
3. adquirir lock por fonte; sobreposição vira `skipped_overlap`;
4. criar execução com chave idempotente e versões;
5. gerar um plano fechado de URLs;
6. recusar esquema, host e redirecionamento fora da allowlist;
7. fazer HTTP com identificação, timeout e limites;
8. preservar o bruto antes do parsing;
9. resolver a identidade lógica e o hash;
10. normalizar e validar deterministicamente;
11. persistir cada item em transação curta;
12. criar ou atualizar candidato sem sobrescrever correção administrativa incerta;
13. finalizar a execução como `success`, `partial`, `failed`, `blocked` ou `skipped_overlap`.

Falha em um item não desfaz os anteriores. Falha de uma fonte não impede as demais. Ausência só é contabilizada depois de execução completa; três execuções diárias completas ausentes sinalizam revisão, sem remoção ou ocultação automática.

### Limites operacionais iniciais

- prazo total interno de 60 segundos;
- timeout de 10 segundos por requisição;
- resposta máxima de 2 MB;
- uma requisição simultânea;
- no máximo 100 itens;
- orçamento HTTP configurado por fonte, começando com uma requisição por execução;
- nenhuma retentativa até o orçamento da fonte ser aprovado;
- depois da aprovação, no máximo uma retentativa para rede, `408`, `429` ou `5xx`, respeitando `Retry-After`;
- erro de parsing não repete HTTP.

Os limites oficiais vigentes do Supabase devem ser conferidos novamente antes da implementação e da implantação.

## Catálogo de fontes

As fontes aprovadas para o protótipo permanecem sem coleta real até seus gates técnicos e de reutilização serem concluídos:

- UFFS — Campus Chapecó: aprovação registrada, ativação pendente e condição operacional ainda não testada;
- Câmara Municipal de Chapecó: aprovação registrada, ativação pendente e condição operacional ainda não testada;
- Chapecó Convention: aprovação registrada para protótipo e coleta bloqueada até esclarecer reutilização.

Cada fonte mantém separados:

- aprovação documental;
- ativação da coleta;
- condição operacional;
- orçamento e intervalo;
- atribuição;
- versão do adaptador.

## Adaptadores

O orquestrador de ingestão será compartilhado, mas cada fonte ou formato terá adaptador específico. Adaptadores são funções determinísticas, não acessam o banco e não decidem publicação.

- UFFS: RSS é a primeira opção; filtro de Chapecó, campos e estabilidade do identificador devem ser comprovados. HTML exige capacidade, orçamento e aprovação separados, sem fallback silencioso.
- Câmara: adaptador HTML de listagem e, se autorizado, detalhes limitados. Abertura ao público ou horários incertos exigem revisão.
- Chapecó Convention: nenhum Cron ou fetch real enquanto o bloqueio de reutilização permanecer.

Não haverá crawler genérico, navegador headless, login automatizado ou contorno técnico.

## Normalização

O normalizador comum transforma a saída dos adaptadores em campos tipados, sem inventar ano, horário, duração, gratuidade ou acesso público. Informação ausente permanece desconhecida e gera razão explícita de revisão quando necessária.

Reprocessar o mesmo bruto com nova versão do parser cria outra normalização sem nova consulta e sem apagar a versão anterior.

## Deduplicação e atualização

- `external_id` é a identidade preferencial; URL canônica é fallback;
- título/data/local nunca formam identidade de ingestão;
- mesmo item e mesmo hash apenas atualizam `last_seen_at`;
- hash novo cria nova versão bruta e normalizada;
- semelhança de título, data, local e fontes somente sugere possível duplicidade;
- mesclagem entre fontes é manual enquanto não houver regra determinística estreita, aprovada e testada;
- mudanças externas não sobrescrevem silenciosamente correções administrativas;
- cancelamento em uma fonte não cancela automaticamente evento sustentado por outra;
- execução parcial ou falha não incrementa ausência;
- publicação e atualizações relevantes passam inicialmente por revisão administrativa.

## Agendamento

O Cron invoca a mesma Edge Function com um `source_id` e segredo interno. Haverá invocações separadas e horários escalonados por fonte. O Cron não substitui o lock nem a idempotência.

Cron só será ativado depois de sincronizações manuais estáveis e aprovação dos gates da fonte.

## Autenticação

Fluxo do MVP:

1. cadastro com e-mail e senha;
2. confirmação de e-mail no ambiente de produção;
3. criação do perfil associado a `auth.users`;
4. restauração de sessão;
5. login e logout;
6. associação administrativa separada do perfil;
7. primeiro administrador provisionado por operação privilegiada.

Recuperação de senha não integra o MVP sem aprovação específica.

No frontend, a autenticação distingue `initializing`, `anonymous` e `authenticated`; para autenticado, perfil e associação administrativa ainda podem estar carregando ou falhar. Guards não redirecionam durante a inicialização e não substituem autorização no banco.

## Autorização e RLS

RLS será habilitada em todas as tabelas do schema exposto, com privilégios desnecessários revogados.

| Recurso | Visitante | Usuário | Administrador | Server-side |
| --- | --- | --- | --- | --- |
| Projeção pública de eventos | Lê publicados e campos seguros | Igual | Igual | Completo |
| `events` base | Nenhum | Nenhum | Leitura de todos | Escrita e transições controladas |
| Projeção pública de atribuição | De evento publicado | Igual | Igual | Completo |
| `event_provenance` base | Nenhum | Nenhum | Leitura administrativa | Completo |
| Categorias | Lê ativas | Lê ativas | Leitura de todas | Gerência controlada |
| Perfil | Nenhum | Próprio | Apenas o próprio | Completo |
| Interesses | Nenhum | `SELECT`, `INSERT` e `DELETE` dos próprios | Apenas os próprios | Completo |
| Fontes | Nenhum | Nenhum | Leitura | Escrita e comandos controlados |
| Execuções | Nenhum | Nenhum | Leitura | Completo |
| Registros lógicos | Nenhum | Nenhum | Leitura | Completo |
| Observações por execução | Nenhum | Nenhum | Leitura | Completo |
| Brutos | Nenhum | Nenhum | Leitura | Completo |
| Normalizados | Nenhum | Nenhum | Leitura | Escrita e decisões controladas |
| Associação admin | Nenhum | Sem acesso direto | Sem escrita ou autopromoção | Provisionamento privilegiado |

Regras complementares:

- `SELECT` usa `USING`;
- `INSERT` usa `WITH CHECK`;
- `UPDATE` usa `USING` e `WITH CHECK`;
- interesse exige `user_id = auth.uid()` e evento publicado;
- interesse não possui operação `UPDATE` para papéis do frontend;
- usuário altera somente `display_name` do próprio perfil; identidade e timestamps não são editáveis;
- `is_admin()` será sem parâmetros, `SECURITY DEFINER`, com `search_path` fixo e execução restrita;
- projeções públicas usam comportamento do invocador, lista explícita de colunas e não expõem tabelas-base administrativas;
- administradores no frontend possuem leitura administrativa, mas não DML direto sobre ingestão, publicação, fontes ou associações;
- publicação, rejeição, ocultação, duplicidade, ativação de fonte e escrita de ingestão ocorrem somente por comandos transacionais server-side;
- sincronização manual valida JWT e associação administrativa antes de criar cliente privilegiado;
- `service role key` permanece somente em segredo server-side.

## Rotas

### Públicas

- `/` redireciona para `/eventos`;
- `/eventos` exibe futuros e em andamento;
- `/eventos/realizados` exibe encerrados;
- `/eventos/:eventoId` exibe detalhes por identificador estável;
- `/entrar`;
- `/cadastro`;
- `*` exibe página não encontrada.

### Administrativas

- `/admin` redireciona para `/admin/revisoes`;
- `/admin/revisoes`;
- `/admin/revisoes/:candidatoId`;
- `/admin/fontes`;
- `/admin/execucoes`.

Não haverá inicialmente rotas `/conta` ou `/meus-interesses` sem novo caso de uso aprovado. Pesquisa, filtros e paginação usarão query string estável e validada.

## Gerenciamento de datas e valores

- instantes persistidos como `timestamptz`;
- datas locais interpretadas como `America/Sao_Paulo` somente quando a fonte for inequívoca;
- apresentação em `America/Sao_Paulo` com `Intl.DateTimeFormat`;
- evento realizado quando `end_at` for anterior ao instante atual;
- evento em andamento permanece no catálogo principal;
- dia inteiro usa início na meia-noite local e fim exclusivo na meia-noite seguinte;
- datas incompletas permanecem em revisão;
- preço armazenado em centavos inteiros e exibido em BRL com `Intl.NumberFormat`;
- evento gratuito usa preço `NULL`, não zero.

## Observabilidade

Cada execução registra fonte, gatilho, versões, início, fim, duração, chamadas, bytes, contadores de itens, status e erro sanitizado. Códigos estáveis incluem `source_blocked`, `rate_limited`, `timeout`, `response_too_large`, `parse_error`, `validation_error` e `overlap`.

Logs nunca registram segredo, cookie, cabeçalho de autorização ou payload bruto. A auditoria mínima usa histórico de execuções, snapshots brutos, versões do parser e dados da decisão administrativa; não será criada tabela genérica de auditoria nesta etapa.

## Tratamento de estados e erros

Leituras assíncronas distinguem:

- carregamento inicial;
- sucesso com dados;
- sucesso vazio;
- erro com nova tentativa;
- atualização mantendo dados existentes, quando aplicável.

Mutações têm estado separado e afetam apenas o controle ou registro correspondente. Evento inexistente, lista vazia, acesso negado e falha de rede não compartilham a mesma apresentação.

## Implantação

Implantação não faz parte da primeira entrega prática. Antes de publicar serão verificados build, tipos, lint, testes, RLS, segredos, variáveis públicas, limites vigentes da plataforma e configuração de domínio/callback.

Não haverá deploy, criação automática de serviço externo ou mudança de stack sem solicitação explícita.
