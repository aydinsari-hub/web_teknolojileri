import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import type { CampusEvent } from "../../types/campus-event";
import { formatDate, toInputDate } from "../../utils/format-date";

interface EventDetailProps {
  event: CampusEvent;
}

export default function EventDetail({ event }: EventDetailProps) {
  const { user } = useAuth();
  const isOwner = user !== null && event.owner === user._id;

  return (
    <article className="detay">
      <div className="detay-ust">
        {event.image && (
          <figure>
            <img
              src={event.image}
              alt={`${event.title} afişi`}
              width="480"
              height="270"
            />
            <figcaption>{event.title} afişi</figcaption>
          </figure>
        )}
        <section className="kunye">
          <h2>Etkinlik Bilgileri</h2>
          <dl>
            <dt>Tarih</dt>
            <dd>
              <time dateTime={`${toInputDate(event.date)}T${event.time}`}>
                {formatDate(event.date)}
              </time>
            </dd>
            <dt>Saat</dt>
            <dd>{event.time || "—"}</dd>
            <dt>Yer</dt>
            <dd>{event.location || "—"}</dd>
            <dt>Kategori</dt>
            <dd>{event.category}</dd>
            <dt>Kontenjan</dt>
            <dd>{event.capacity} kişi</dd>
          </dl>
        </section>
      </div>
      <h2>Açıklama</h2>
      <p>{event.description}</p>
      <p className="form-butonlar">
        <Link className="buton" to="/events">
          ← Listeye dön
        </Link>
        {isOwner && (
          <Link className="buton" to={`/admin/${event._id}/edit`}>
            Bu etkinliği güncelle
          </Link>
        )}
      </p>
    </article>
  );
}
