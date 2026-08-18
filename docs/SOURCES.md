# Fontes públicas — Agenda da Cidade

Somente fontes explicitamente avaliadas e aprovadas poderão ser consultadas. Uma página publicamente acessível não implica permissão de reprodução: termos, `robots.txt` quando aplicável, atribuição, frequência e limitações técnicas devem ser registrados antes da ativação.

## Fontes aprovadas

| Nome | Domínio | URL | Formato | Acesso público | Termos | robots.txt (quando aplicável) | Atribuição | Frequência | Adaptador | Estado | Observações |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Universidade Federal da Fronteira Sul — Campus Chapecó | `uffs.edu.br` | `https://www.uffs.edu.br/uffs/acesso-rapido/eventos?categoria=Chapec%C3%B3` | RSS geral de eventos e HTML renderizado no servidor | Sim, sem login na pesquisa de 2026-08-18 | Não foi localizada licença específica de reutilização; política de privacidade não equivale a licença. Usar somente metadados factuais, resumo próprio curto e link até validação humana. | `https://www.uffs.edu.br/robots.txt` retornou 404 na pesquisa; nenhuma diretiva foi obtida e a ausência não é licença. | “Universidade Federal da Fronteira Sul — Campus Chapecó” e URL original do evento | No máximo 1 consulta a cada 24 horas, inicialmente manual e somente após validação das pendências | RSS com filtro por campus, se o feed fornecer os campos necessários; fallback para HTML específico de listagem e detalhe | Aprovada para protótipo; ativação condicionada às pendências | Primeira fonte preferencial por anunciar RSS. O feed é geral da UFFS e ainda precisa ser validado para Chapecó. |
| Câmara Municipal de Chapecó | `cmc.sc.gov.br` | `https://cmc.sc.gov.br/agendas` | HTML renderizado no servidor, com listagem e páginas individuais | Sim, sem login na pesquisa de 2026-08-18 | Não foi localizada licença específica de reutilização; havia somente link para política de privacidade e cookies do fornecedor do portal. Usar fatos, atribuição e link até validação humana. | A URL `https://cmc.sc.gov.br/robots.txt` redirecionou para a página inicial; nenhuma diretiva foi obtida. | “Câmara Municipal de Chapecó” e URL original do evento | No máximo 1 consulta a cada 24 horas, inicialmente manual e somente após validação das pendências | HTML específico para listagem e detalhe | Aprovada para protótipo; ativação condicionada às pendências | Fonte complementar de compromissos legislativos. A abertura ao público deve ser confirmada antes de publicar cada candidato. |
| Chapecó e Região Convention & Visitors Bureau | `chapecoconvention.com.br` | `https://www.chapecoconvention.com.br/agenda` | HTML renderizado no servidor, com listagem e páginas individuais | Sim, sem login na pesquisa de 2026-08-18 | Não foram localizados termos de reutilização; o rodapé declara “Todos os direitos reservados”. É necessário esclarecer a permissão antes de ativar coleta automatizada. | Não foi possível verificar o arquivo de forma conclusiva na pesquisa de 2026-08-18. | “Chapecó e Região Convention & Visitors Bureau” e URL original do evento | No máximo 1 consulta a cada 24 horas, somente depois de esclarecer a reutilização e validar as demais pendências | HTML específico para listagem e detalhe | Aprovada para protótipo; coleta real bloqueada até esclarecer a reutilização | Cobertura ampla, mas datas podem omitir ano e horário. Não copiar imagens nem descrições extensas; usar apenas fatos, resumo próprio, atribuição e link quando autorizado. |

### Evidências e pendências por fonte

#### Universidade Federal da Fronteira Sul — Campus Chapecó

- A listagem filtrada por Chapecó apresentou dezenas de registros e páginas individuais durante a pesquisa.
- A página do campus anunciou o feed `http://uffs.edu.br/uffs/rss/?tipo=eventos` como RSS de eventos.
- A listagem expôs título, data, campus ou categoria e público-alvo. Páginas individuais também apresentaram realização, programação, local, responsável, modalidade e datas inicial e final; gratuidade ou inscrição apareceram apenas em alguns conteúdos.
- Os dados principais estavam no HTML e não exigiram JavaScript para leitura.
- Não foram detectados iCalendar, JSON-LD `Schema.org/Event` ou API pública específica para eventos.
- Antes da ativação, ainda é necessário validar o conteúdo e os campos do RSS, o identificador externo, a filtragem de Chapecó, os limites de requisição e a permissão de reutilização.

#### Câmara Municipal de Chapecó

- A agenda apresentou eventos de agosto e setembro de 2026, com URLs individuais identificáveis.
- A listagem expôs mês, ano, dia, horário, título e resumo. Páginas individuais também apresentaram descrição, local, requerimento relacionado e pessoas vinculadas.
- Os dados principais estavam no HTML e não exigiram JavaScript para leitura.
- Não foram detectados API pública, RSS/Atom, iCalendar ou JSON-LD `Schema.org/Event`.
- Horário final, gratuidade e confirmação de acesso público não apareceram de forma uniforme.
- Antes da ativação, ainda é necessário validar limites de requisição, permissão de reutilização e uma regra para manter como candidato qualquer compromisso cuja abertura ao público seja incerta.

#### Chapecó e Região Convention & Visitors Bureau

- A agenda apresentou eventos entre julho e dezembro de 2026, com páginas individuais e identificadores numéricos nas URLs.
- A listagem expôs dia, mês e título. Na amostra individual foram encontrados título, intervalo de datas e local.
- Os dados principais estavam no HTML e não exigiram JavaScript para leitura.
- Não foram detectados API pública, RSS/Atom, iCalendar ou JSON-LD `Schema.org/Event`.
- Ano, horário, preço e organizador não apareceram de forma uniforme. A agenda também permite o envio de eventos por terceiros.
- Antes da ativação, ainda é necessário esclarecer por escrito a reutilização, verificar `robots.txt`, validar limites de requisição e definir como completar ou revisar datas sem ano e outras informações incertas.

## Fontes candidatas ainda não aprovadas

Nenhuma fonte candidata foi registrada ainda.

## Fontes recusadas

| Fonte | URL | Motivo da recusa |
| --- | --- | --- |

Nenhuma fonte foi recusada explicitamente nesta etapa.
