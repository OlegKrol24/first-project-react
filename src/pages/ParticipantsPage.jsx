import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchParticipants } from "../store/participantsSlice";

export default function ParticipantsPage() {
  const { eventId } = useParams();
  const dispatch = useDispatch();
  const { items: participants, loading, error } = useSelector((state) => state.participants);

  useEffect(() => {
    dispatch(fetchParticipants(eventId));
  }, [dispatch, eventId]);

  if (loading) return <div className="spinner">Завантаження учасників...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div>
      <h2>Учасники "Медитації та йоги"</h2>
      <div className="participant-grid">
        {participants.map((p) => (
          <div key={p.id} className="participant-card">
            <strong>{p.name}</strong>
            <p>{p.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}