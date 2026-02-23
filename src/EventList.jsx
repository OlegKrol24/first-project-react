import EventCard from "./components/EventCard.jsx";

export default function EventList({ events, favorites, onToggleFavorite }) {
    if (events.length === 0) return <p className="empty">Подій не знайдено</p>;

    return (
        <div className="event-list">
            {events.map((event) => (
                <EventCard
                    key={event.id}
                    {...event}
                    isFavorite={favorites.includes(event.id)}
                    onToggleFavorite={onToggleFavorite}
                />
            ))}
        </div>
    )
}