# Roadmap — Agenda da Cidade

**Última atualização:** 2026-08-20

O roadmap registra entregas verticais, dependências e critérios de aceitação, não prazos. Cada entrega será conduzida de forma educacional e concluída antes da próxima.

## MVP

| Ordem | Entrega | Dependências | Critérios de aceitação principais |
| --- | --- | --- | --- |
| 1 | Sprint 0 — Ambiente e base React | Planejamento aprovado | Node.js, npm e Git verificados; aplicação mínima React/TypeScript/Vite; React Router, CSS Modules e Vitest preparados; scripts aprovados de build, tipos, lint e teste funcionando; sem Supabase ou funcionalidade de eventos. |
| 2 | Catálogo público com dados fictícios | Sprint 0 | Evento, categoria e atribuição tipados; cartões e lista responsivos; estado vazio; fonte visível; pelo menos um teste relevante. |
| 3 | Rotas do catálogo e detalhes | Catálogo fictício | `/eventos`, realizados, detalhe por identificador estável e 404 navegáveis; recarga e URL direta funcionam; foco e título da página tratados. |
| 4 | Banco, migrações e RLS | Conta e projeto Supabase disponíveis | Modelo, constraints, índices e políticas criados por migração; testes negativos para visitante, usuários distintos e administrador; nenhum segredo no frontend. |
| 5 | Autenticação, sessão e guards | Banco e RLS | Cadastro, confirmação configurável, login, logout, perfil e restauração de sessão; visitante e usuário comum não acessam administração; sem flash de conteúdo protegido. |
| 6 | Pipeline server-side com fixture sintética | Banco, RLS e autenticação administrativa | Fixture percorre bruto versionado, normalização e candidato sem HTTP real; timeout, inválido, reprocessamento e idempotência testados. |
| 7 | Revisão administrativa somente leitura | Pipeline sintético e guards | Administrador lista e consulta candidato, proveniência e razões de revisão; demais papéis são negados; estados vazio, carregamento e erro cobertos. |
| 8 | Decisões administrativas | Revisão somente leitura | Publicar, rejeitar, ocultar e marcar duplicidade por operação transacional; motivo e responsável preservados; evento sem proveniência não publica. |
| 9 | Primeiro adaptador real — UFFS RSS manual | Gates de reutilização, formato, campus, limites e identificação liberados | Uma sincronização manual limitada gera bruto e candidato; `guid` ou identidade validada não duplica; outro campus não publica; HTML não é fallback implícito. |
| 10 | Atualização, idempotência e deduplicação | Primeiro adaptador manual | Mesmo hash não cria versão; hash novo preserva histórico; correção administrativa não é sobrescrita; correspondência incerta permanece revisável. |
| 11 | Operação de fontes e execuções | Pipeline estável | Administrador consulta fonte, histórico e erros; executa sincronização manual; bloqueios, limites e sobreposição são visíveis e autorizados. |
| 12 | Cron da primeira fonte | Execuções manuais estáveis e gate aprovado | Uma execução diária isolada por fonte; lock e chave idempotente; falha não afeta outra fonte; segredo permanece server-side. |
| 13 | Segunda fonte — Câmara | Gate próprio, orçamento de páginas e termos liberados | HTML específico testado com fixtures; número de requisições respeitado; acesso público ou duração incertos seguem para revisão. |
| 14 | Catálogo com dados reais | Eventos publicados e projeção pública sob RLS | Mocks substituídos por camada de leitura; apenas eventos publicados e atribuição segura são acessíveis; estados assíncronos cobertos. |
| 15 | Pesquisa e filtros na URL | Catálogo real | Pesquisa por nome e filtros de data, categoria e preço; query string validada; recarga e voltar/avançar preservam o estado. |
| 16 | Paginação | Pesquisa e filtros | Ordem e páginas estáveis; nenhuma duplicação ou perda ao navegar; vazio e erro tratados. |
| 17 | Marcar interesse | Autenticação e catálogo real | Usuário insere e remove apenas o próprio interesse; duplicidade e evento não publicado são recusados; visitante recebe orientação para login. |
| 18 | Futuro, realizado, estados, datas e BRL | Catálogo real | Classificação derivada de `end_at`; cancelado e adiado continuam separados da publicação; meia-noite e dias inteiros testados em `America/Sao_Paulo`; preço exibido em BRL. |
| 19 | Robustez, responsividade e acessibilidade | Fluxos do MVP concluídos | Fluxos funcionam em celular e desktop; teclado, foco, labels e contraste revisados; falhas e estados extremos tratados; console limpo. |
| 20 | Auditoria integrada e preparação para publicação | Todas as entregas anteriores | Critérios do produto validados ponta a ponta; build, tipos, lint e testes passam; RLS, segredos, proveniência, idempotência e limites auditados; nenhuma pendência bloqueadora. |

### Critério comum de conclusão

Cada entrega precisa cumprir as regras de domínio aplicáveis, apresentar estados de carregamento/erro/vazio, respeitar autorização, funcionar em celular e desktop, possuir teste relevante, passar pelos scripts existentes e não apresentar erro no console.

Dependências adicionais para testes DOM não estão aprovadas automaticamente. No Sprint 0, qualquer necessidade deve ser explicada com problema, custo, manutenção e alternativa sem a dependência antes da instalação.

## Em andamento

- Prompt 06 — Banco, migrações e RLS: ambiente Supabase disponível, plano de modelo e acesso aprovado e primeira atividade vertical de categorias preparada.
- A Supabase CLI está versionada, `supabase/config.toml` foi criado e a primeira migração possui um teste pgTAP com constraints, privilégios e comportamento da RLS.
- A migração ainda não foi executada. O Docker Desktop 4.87.0 foi instalado e os recursos WSL e Plataforma de Máquina Virtual foram habilitados, mas o Windows precisa ser reiniciado para disponibilizar o engine. O projeto remoto permanece intencionalmente desconectado.

## Próxima entrega prática

- Reiniciar o Windows e confirmar que o engine do Docker Desktop está operacional.
- Executar localmente `npm run supabase:start`, `npm run supabase:db:reset` e `npm run supabase:test:db`; corrigir qualquer falha antes de aprovar a atividade de categorias.
- Depois da validação local, preparar o checkpoint e solicitar autorização separada para o commit.

## Concluído

- Governança e documentação inicial do projeto.
- Descoberta e aprovação para protótipo das fontes UFFS — Campus Chapecó, Câmara Municipal de Chapecó e Chapecó e Região Convention & Visitors Bureau.
- Arquitetura de frontend, dados, ingestão, autenticação, RLS, rotas, datas e observabilidade aprovada.
- Roadmap vertical e critérios de aceitação aprovados.
- Entrega 1: Sprint 0 — ambiente e base React.
- Entrega 2: catálogo público responsivo com dados fictícios, tipos, categorias, atribuição, estado vazio e teste de componente.
- Entrega 3: rotas `/eventos`, `/eventos/realizados`, `/eventos/:eventoId`, redirecionamento de `/` e página 404, com detalhes, links externos, título e foco de página.

## Bloqueado ou condicionado

- A execução local das migrações e dos testes de banco depende da reinicialização pendente do Windows e da confirmação de que o engine do Docker Desktop iniciou corretamente.
- A versão principal do PostgreSQL remoto deve ser confirmada antes de qualquer futura ligação entre o repositório e o projeto Supabase.
- Toda coleta real depende dos gates técnicos e de reutilização registrados em `docs/SOURCES.md`.
- A coleta real do Chapecó Convention permanece bloqueada até esclarecer reutilização.

## Pós-MVP

- Ampliar o catálogo de fontes públicas avaliadas e aprovadas.
- Amizades, convites internos, chat e comentários.
- Fotos, vídeos e upload de arquivos.
- Notificações e recomendações personalizadas.
- Filtro por proximidade e mapa incorporado.
- Venda de ingressos.
- Eventos recorrentes.
- Painéis analíticos.
- Aplicativo mobile nativo.
- Papel de organizador e cadastro de eventos por organizadores ou usuários.
- Avaliação futura de infraestrutura própria para necessidades que excedam os limites aprovados do MVP.
