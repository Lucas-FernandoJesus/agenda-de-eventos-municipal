import styles from "./App.module.css";
import EventList from "./features/events/components/EventList";
import { events } from "./features/events/data/events";

function App() {
  return (
    <main className={styles.page}>
      <header>
        <h1>Agenda da Cidade</h1>
        <p>Próximos eventos fictícios de Chapecó.</p>
      </header>
      <EventList events={events} />
    </main>
  );
}

export default App;
