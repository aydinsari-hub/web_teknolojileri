import { useEffect, useState } from "react";
import { getErrorMessage } from "../api/client";
import { getEvents } from "../api/event-service";
import EventFilter from "../components/events/EventFilter";
import EventList from "../components/events/EventList";
import type { CampusEvent, Category } from "../types/campus-event";

const allCategories: Category[] = ["Seminer", "Atölye", "Söyleşi", "Yarışma"];

export default function EventsPage() {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [error, setError] = useState<string>("");
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState<Category | "">("");

  const requestKey = `${searchText}\0${category}`;
  const [settledKey, setSettledKey] = useState<string>("");
  const loading = settledKey !== requestKey;

  useEffect(() => {
    let cancelled = false;

    getEvents({ search: searchText, category })
      .then((list) => {
        if (!cancelled) {
          setEvents(list);
          setError("");
          setSettledKey(requestKey);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(getErrorMessage(err));
          setSettledKey(requestKey);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [searchText, category, requestKey]);

  const hasFilter = searchText.trim() !== "" || category !== "";

  return (
    <>
      <EventFilter
        searchText={searchText}
        onSearchChange={setSearchText}
        category={category}
        categories={allCategories}
        onCategoryChange={setCategory}
      />
      {loading ? (
        <p className="sonuc">Yükleniyor...</p>
      ) : error ? (
        <p className="mesaj mesaj-hata" role="alert">
          {error}
        </p>
      ) : (
        <>
          {events.length > 0 && (
            <p className="sonuc">{events.length} etkinlik listeleniyor.</p>
          )}
          <EventList
            events={events}
            emptyText={
              hasFilter
                ? "Aramanıza uygun etkinlik bulunamadı."
                : "Henüz etkinlik yok."
            }
          />
        </>
      )}
    </>
  );
}
