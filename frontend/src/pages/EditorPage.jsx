import { useEffect, useState } from "react";
import { api } from "../api/client";
import { useAuth } from "../context/AuthContext";

export const EditorPage = () => {
  const { token } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/games/editor/me/reviews", token)
      .then(setReviews)
      .catch((err) => setError(err.message));
  }, [token]);

  return (
    <section>
      <h1>Panel de Editor</h1>
      <p className="muted">Aqui ves tus publicaciones editoriales recientes.</p>
      {error ? <p className="error">{error}</p> : null}
      <div className="panel">
        {reviews.length ? (
          reviews.map((review) => (
            <article key={review.id} className="review-item">
              <div className="review-top">
                <strong>{review.gameTitle}</strong>
                <span className="score medium">{review.score}</span>
              </div>
              <p>{review.title}</p>
              <small className="muted">{new Date(review.createdAt).toLocaleString()}</small>
            </article>
          ))
        ) : (
          <p className="muted">Aun no has publicado reviews.</p>
        )}
      </div>
    </section>
  );
};
