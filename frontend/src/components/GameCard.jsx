import { Link } from "react-router-dom";

const getScoreClass = (score) => {
  if (score === null) return "neutral";
  if (score >= 75) return "good";
  if (score >= 50) return "medium";
  return "bad";
};

export const GameCard = ({ game }) => {
  return (
    <article className="game-card">
      <div className="game-image" style={{ backgroundImage: `url(${game.coverImage})` }} />
      <div className="game-content" style={{ borderTopColor: game.bannerColor }}>
        <h3>{game.title}</h3>
        <p className="muted">{game.platform}</p>

        <div className="score-row">
          <div>
            <small>Metascore</small>
            <p>{game.metascoreLabel}</p>
            <small>{game.editorReviewsCount} reviews de editores</small>
          </div>
          <span className={`score ${getScoreClass(game.metascore)}`}>{game.metascore ?? "--"}</span>
        </div>

        <Link className="btn secondary full" to={`/games/${game.id}`}>
          Ver detalle
        </Link>
      </div>
    </article>
  );
};
