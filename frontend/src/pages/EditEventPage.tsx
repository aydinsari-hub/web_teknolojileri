import { Link, useNavigate, useParams } from "react-router-dom";
import EventForm from "../components/forms/EventForm";
import { useAuth } from "../context/AuthContext";
import { useEvents } from "../context/EventsContext";
import { findEventById } from "../utils/filter-events";
import { toInputDate } from "../utils/format-date";
import NotFoundPage from "./NotFoundPage";

export default function EditEventPage() {
  const { id } = useParams();
  const { events, loading, error, updateEvent } = useEvents();
  const { user } = useAuth();
  const navigate = useNavigate();

  if (loading) {
    return <p className="sonuc">Yükleniyor...</p>;
  }

  if (error) {
    return (
      <p className="mesaj mesaj-hata" role="alert">
        {error}
      </p>
    );
  }

  const event = findEventById(events, id ?? "");

  if (!event) {
    return <NotFoundPage />;
  }

  if (!user || event.owner !== user._id) {
    return (
      <>
        <p className="mesaj mesaj-hata" role="alert">
          Bu etkinliği düzenleme yetkiniz yok (bu etkinlik size ait değil).
        </p>
        <p>
          <Link className="buton" to="/admin">
            ← Yönetime dön
          </Link>
        </p>
      </>
    );
  }

  return (
    <>
      <h2 className="bolum-baslik">Etkinlik Güncelle</h2>
      <EventForm
        initialData={{
          title: event.title,
          category: event.category,
          date: toInputDate(event.date),
          time: event.time,
          location: event.location,
          capacity: String(event.capacity),
          description: event.description,
        }}
        submitText="Güncelle"
        onSubmit={async (data) => {
          await updateEvent(event._id, data);
          navigate("/admin");
        }}
      />
    </>
  );
}
