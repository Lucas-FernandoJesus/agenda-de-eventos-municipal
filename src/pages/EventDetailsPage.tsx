import { useEffect, useRef } from "react";
import { Link, useParams } from "react-router";
import { events } from "../features/events/data/events";
import { formatEventDate } from "../features/events/utils/formatEventDate";
import { formatEventPrice } from "../features/events/utils/formatEventPrice";

function EventDetailsPage() {
  const { eventoId } = useParams();
  const evento = events.find((eventoAtual) => eventoAtual.id === eventoId);

  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const pageTitle = evento ? evento.title : "Evento não encontrado";

    document.title = `${pageTitle} | Agenda da Cidade`;
    headingRef.current?.focus();
  }, [evento]);

  if (!evento) {
    return (
      <main>
        <h1 ref={headingRef} tabIndex={-1}>
          Evento não encontrado
        </h1>
        <Link to="/eventos">Voltar aos eventos</Link>
      </main>
    );
  }
  return (
    <main>
      <p>Categoria: {evento.category.name}</p>
      <h1 ref={headingRef} tabIndex={-1}>
        Evento: {evento.title}
      </h1>
      <p>Descrição: {evento.summary}</p>
      <p>
        <strong>Previsão de Início:</strong>{" "}
        <time dateTime={evento.startAt}>{formatEventDate(evento.startAt)}</time>
      </p>
      <p>
        <strong>Previsão de Término:</strong>{" "}
        <time dateTime={evento.endAt}>{formatEventDate(evento.endAt)}</time>
      </p>
      <p>Localização: {evento.location}</p>

      <a href={evento.locationUrl} target="_blank" rel="noreferrer">
        Abrir localização no mapa
      </a>

      {evento.registrationUrl !== null && (
        <p>
          <a href={evento.registrationUrl} target="_blank" rel="noreferrer">
            Acessar inscrição
          </a>
        </p>
      )}

      <p>Bairro: {evento.neighborhood}</p>
      <p>Público-alvo: {evento.audience}</p>
      <p>
        <strong>Valor:</strong>{" "}
        {formatEventPrice(evento.isFree, evento.startingPriceInCents)}
      </p>
      <p>
        <Link to="/eventos">Voltar aos Eventos</Link>
      </p>
      <p>{evento.source.attribution}</p>
      <a href={evento.source.url} target="_blank" rel="noreferrer">
        Ver fonte: {evento.source.name}
      </a>

      <p>
        <strong>Atualizado em:</strong>{" "}
        <time dateTime={evento.updatedAt}>
          {formatEventDate(evento.updatedAt)}
        </time>
      </p>
    </main>
  );
}

export default EventDetailsPage;
