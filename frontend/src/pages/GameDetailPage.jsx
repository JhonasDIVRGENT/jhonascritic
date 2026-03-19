import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../api/client";
import { useAuth } from "../context/AuthContext";

export const GameDetailPage = () => {
  const { gameId } = useParams();
  const { token, isAuthenticated, user } = useAuth();

  const [game, setGame] = useState(null);
  const [message, setMessage] = useState("");
  const [comment, setComment] = useState("");
  const [userScore, setUserScore] = useState("");

  const loadGame = async () => {
    const data = await api.get(`/games/${gameId}`);
    setGame(data);
  };

  useEffect(() => {
    loadGame().catch((err) => setMessage(err.message));
  }, [gameId]);

  const submitComment = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/games/${gameId}/comments`, { content: comment }, token);
      setComment("");
      setMessage("Comentario agregado.");
      await loadGame();
    } catch (err) {
      setMessage(err.message);
    }
  };

  const submitVote = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/games/${gameId}/user-score`, { score: Number(userScore) }, token);
      setUserScore("");
      setMessage("Tu voto fue registrado.");
      await loadGame();
    } catch (err) {
      setMessage(err.message);
    }
  };

  if (!game) return <p>Cargando detalle...</p>;

  return (
    <section className="detail-page">
      <article className="detail-banner" style={{ backgroundImage: `url(${game.coverImage})` }}>
        <div className="overlay">
          <h1>{game.title}</h1>
          <p>{game.summary}</p>
          <p className="muted">{game.genre} | {game.platform} | Lanzamiento: {game.releaseDate}</p>
        </div>
      </article>

      <div className="detail-meta">
        <div className="meta-box">
          <h3>Metascore</h3>
          <p className="big-score">{game.metascore ?? "--"}</p>
          <small>{game.editorReviewsCount} reviews de editor</small>
        </div>
        <div className="meta-box">
          <h3>User Score</h3>
          <p className="big-score">{game.userScore ?? "--"}</p>
          <small>{game.userVotesCount} votos de usuarios</small>
        </div>
      </div>

      {message ? <p className="info">{message}</p> : null}

      {isAuthenticated ? (
        <div className="panel-grid">
          <form className="panel" onSubmit={submitComment}>
            <h3>Comentar</h3>
            <textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Escribe tu opinion" required />
            <button className="btn" type="submit">Publicar comentario</button>
          </form>

          <form className="panel" onSubmit={submitVote}>
            <h3>Votar juego</h3>
            <input
              type="number"
              min="0"
              max="100"
              value={userScore}
              onChange={(e) => setUserScore(e.target.value)}
              placeholder="0 - 100"
              required
            />
            <button className="btn" type="submit">Guardar voto</button>
          </form>
        </div>
      ) : (
        <p className="muted">Inicia sesión para comentar o votar.</p>
      )}

      {(user?.role === "editor" || user?.role === "admin") && <EditorReviewForm gameId={gameId} token={token} onSaved={loadGame} />}

      <section className="panel">
        <h3>Reviews de editores</h3>
        {game.editorReviews.length ? (
          game.editorReviews.map((review) => (
            <article key={review.id} className="review-item">
              <div className="review-top">
                <strong>{review.title}</strong>
                <span className="score medium">{review.score}</span>
              </div>
              <p>{review.body}</p>
              <small className="muted">Por {review.editor?.name ?? "Editor"}</small>
            </article>
          ))
        ) : (
          <p className="muted">Aun no hay reviews editoriales.</p>
        )}
      </section>

      <section className="panel">
        <h3>Comentarios</h3>
        {game.comments.length ? (
          game.comments.map((item) => (
            <article key={item.id} className="comment-item">
              <p>{item.content}</p>
              <small className="muted">{item.author?.name ?? "Usuario"} ({item.author?.role ?? "user"})</small>
            </article>
          ))
        ) : (
          <p className="muted">Aun no hay comentarios.</p>
        )}
      </section>
    </section>
  );
};

const EditorReviewForm = ({ gameId, token, onSaved }) => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [score, setScore] = useState("");
  const [status, setStatus] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post(
        `/games/${gameId}/editor-reviews`,
        { title, body, score: Number(score) },
        token
      );
      setTitle("");
      setBody("");
      setScore("");
      setStatus("Review de editor publicada.");
      await onSaved();
    } catch (err) {
      setStatus(err.message);
    }
  };

  return (
    <form className="panel" onSubmit={submit}>
      <h3>Publicar review editorial</h3>
      {status ? <p className="info">{status}</p> : null}
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Titulo" required />
      <textarea value={body} onChange={(e) => setBody(e.target.value)} placeholder="Analisis" required />
      <input type="number" min="0" max="100" value={score} onChange={(e) => setScore(e.target.value)} placeholder="Nota" required />
      <button className="btn" type="submit">Publicar</button>
    </form>
  );
};
