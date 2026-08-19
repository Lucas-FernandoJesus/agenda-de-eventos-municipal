import { useEffect, useRef } from "react";
import { Link } from "react-router";
import EventList from "../features/events/components/EventList";
import { events } from "../features/events/data/events";

const pageLoadedAt = Date.now();

function PastEventsPage() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const pastEvents = events.filter(
    (event) => new Date(event.endAt).getTime() < pageLoadedAt,
  );

  useEffect(() => {
    document.title = "Eventos realizados | Agenda da Cidade";
    headingRef.current?.focus();
  }, []);

  return (
    <main>
      <header>
        <h1 ref={headingRef} tabIndex={-1}>
          Eventos realizados
        </h1>
        <p>Eventos fictícios já encerrados em Chapecó.</p>
        <Link to="/eventos">Ver próximos eventos</Link>
      </header>
      <EventList
        events={pastEvents}
        ariaLabel="Eventos realizados"
        emptyMessage="Nenhum evento realizado encontrado."
      />
    </main>
  );
}

export default PastEventsPage;
