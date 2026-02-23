import { Link } from "react-router-dom";

export default function EventCard({ id, title, description, isFavorite, onToggleFavorite }) {
  return (
    <div className="event-card">
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="card-links">
        <Link to={`/register/${id}`}>Реєстрація</Link>
        <Link to={`/participants/${id}`}>Учасники</Link>
      </div>
      <button onClick={() => onToggleFavorite(id)}>
        {isFavorite ? "★ Цікаво" : "☆ Додати"}
      </button>
    </div>
  );
}