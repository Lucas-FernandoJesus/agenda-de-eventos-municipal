import type { Event } from "../types";
import EventCard from "./EventCard";
import styles from "./EventList.module.css";

interface EventListProps {
  events: Event[];
}

function EventList({ events }: EventListProps) {
  if (events.length === 0) {
    return (
      <p className={styles.empty} role="status">
        Nenhum evento futuro encontrado.
      </p>
    );
  }
  return (
    <ul className={styles.list} aria-label="Próximos eventos">
      {events.map((event) => (
        <li key={event.id}>
          <EventCard event={event} />
        </li>
      ))}
    </ul>
  );
}

export default EventList;
