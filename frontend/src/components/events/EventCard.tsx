import { Link } from "react-router-dom";
import type { CampusEvent } from "../../types/campus-event";
import { formatDate, toInputDate } from "../../utils/format-date";

interface EventCardProps {
  event: CampusEvent;
}

export default function EventCard({ event }: EventCardProps) {
  return (
    <article className="kart">
      <h3>{event.title}</h3>
      <span className="kart-kategori">{event.category}</span>
      <p>
        Tarih:{" "}
        <time dateTime={`${toInputDate(event.date)}T${event.time}`}>
          {formatDate(event.date)}
          {event.time ? `, ${event.time}` : ""}
        </time>
      </p>
      <p>Yer: {event.location}</p>
      <p>Kontenjan: {event.capacity} kişi</p>
      <p>{event.description}</p>
      <p>
        <Link className="kart-link" to={`/events/${event._id}`}>
          Detayları gör
        </Link>
      </p>
    </article>
  );
}
