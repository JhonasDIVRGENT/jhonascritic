import { useEffect, useState } from "react";
import { api } from "../api/client";
import { GameCard } from "../components/GameCard";

export const HomePage = () => {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const data = await api.get("/games");
        setGames(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  if (loading) return <p>Cargando juegos...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <section>
      <div className="hero">
        <h1>Reviews de videojuegos sin publicidad molesta</h1>
        <p>Explora notas de editores, vota como usuario y participa con comentarios.</p>
      </div>

      <h2 className="section-title">Nuevos y destacados</h2>
      <div className="grid">
        {games.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </section>
  );
};
