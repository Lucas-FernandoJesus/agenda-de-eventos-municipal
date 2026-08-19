import styles from "./App.module.css";
import EventList from "./features/events/components/EventList";
import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { events } from "./features/events/data/events";

function App() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    document.title = "Eventos | Agenda da Cidade";
    headingRef.current?.focus();
  }, []);
  return (
    <main className={styles.page}>
      <header>
        <h1 ref={headingRef} tabIndex={-1}>
          Agenda da Cidade
        </h1>
        <p>Próximos eventos fictícios de Chapecó.</p>
        <Link to="/eventos/realizados">Ver eventos realizados</Link>
      </header>
      <EventList events={events} />
    </main>
  );
}

export default App;
