import type { Event } from "../types";
import EventCard from "./EventCard";
import styles from "./EventList.module.css";

interface EventListProps {
  events: Event[];
  ariaLabel?: string;
  emptyMessage?: string;
}

function EventList({
  events,
  ariaLabel = "Próximos eventos",
  emptyMessage = "Nenhum evento futuro encontrado.",
}: EventListProps) {
  if (events.length === 0) {
    return (
      <p className={styles.empty} role="status">
        {emptyMessage}
      </p>
    );
  }
  return (
    <ul className={styles.list} aria-label={ariaLabel}>
      {events.map((event) => (
        <li key={event.id}>
          <EventCard event={event} />
        </li>
      ))}
    </ul>
  );
}

export default EventList;
