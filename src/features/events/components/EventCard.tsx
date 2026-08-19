import type { Event } from "../types";
import { formatEventDate } from "../utils/formatEventDate";
import { formatEventPrice } from "../utils/formatEventPrice";
import styles from "./EventCard.module.css";
import { Link } from "react-router";
interface EventCardProps {
  event: Event;
}

function EventCard({ event }: EventCardProps) {
  return (
    <article className={styles.card}>
      <img
        className={styles.image}
        src={event.category.defaultImage}
        alt={event.category.name}
      />
      <Link to={`/eventos/${event.id}`}> Ver detalhes</Link>
      <p>{event.category.name}</p>
      <h2>{event.title}</h2>
      <p>
        <strong>Quando:</strong>{" "}
        <time dateTime={event.startAt}>{formatEventDate(event.startAt)}</time>
      </p>
      <p>{event.summary}</p>
      <p>
        <strong>Local:</strong> {event.location}
        {" — "}
        {event.neighborhood}
      </p>
      <p>
        <strong>Público:</strong> {event.audience}
      </p>
      <p>
        <strong>Valor:</strong>{" "}
        {formatEventPrice(event.isFree, event.startingPriceInCents)}
      </p>

      <footer>
        <p>{event.source.attribution}</p>
        <a href={event.source.url} target="_blank" rel="noreferrer">
          Ver fonte: {event.source.name}
        </a>
      </footer>
    </article>
  );
}
export default EventCard;
