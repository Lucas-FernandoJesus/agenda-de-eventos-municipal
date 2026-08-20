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
