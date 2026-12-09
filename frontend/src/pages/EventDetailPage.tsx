import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getErrorMessage } from "../api/client";
import { getEventById } from "../api/event-service";
import EventDetail from "../components/events/EventDetail";
import type { CampusEvent } from "../types/campus-event";
import NotFoundPage from "./NotFoundPage";

export default function EventDetailPage() {
  const { id } = useParams();
  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [error, setError] = useState<string>("");
  const [loadedId, setLoadedId] = useState<string>("");
  const loading = Boolean(id) && loadedId !== id;

  useEffect(() => {
    if (!id) return;

    let cancelled = false;

    getEventById(id)
      .then((data) => {
        if (!cancelled) {
          setEvent(data);
          setError("");
          setLoadedId(id);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setEvent(null);
          setError(getErrorMessage(err));
          setLoadedId(id);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return <p className="sonuc">Yükleniyor...</p>;
  }

  if (error) {
    return (
      <>
        <p className="mesaj mesaj-hata" role="alert">
          {error}
        </p>
        <p>
          <Link className="buton" to="/events">
            ← Listeye dön
          </Link>
        </p>
      </>
    );
  }

  if (!event) {
    return <NotFoundPage />;
  }

  return <EventDetail event={event} />;
}
