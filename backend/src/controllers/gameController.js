import { randomUUID } from "crypto";
import {
  createComment,
  createEditorReview,
  gameExists,
  getAllGames,
  getEditorReviewsByEditor,
  getGameById,
  upsertUserScore
} from "../models/gameModel.js";

export const listGames = (_req, res) => {
  const games = getAllGames();
  res.json(games);
};

export const getGameDetail = (req, res) => {
  const game = getGameById(req.params.gameId);
  if (!game) return res.status(404).json({ message: "Juego no encontrado." });
  return res.json(game);
};

export const addComment = (req, res) => {
  const { gameId } = req.params;
  const { content } = req.body;

  if (!gameExists(gameId)) return res.status(404).json({ message: "Juego no encontrado." });
  if (!content || content.trim().length < 3) {
    return res.status(400).json({ message: "El comentario debe tener al menos 3 caracteres." });
  }

  const comment = createComment({
    id: randomUUID(),
    gameId,
    userId: req.user.id,
    content: content.trim(),
    createdAt: new Date().toISOString()
  });

  return res.status(201).json({ message: "Comentario publicado.", comment });
};

export const voteGame = (req, res) => {
  const { gameId } = req.params;
  const numericScore = Number(req.body.score);

  if (!gameExists(gameId)) return res.status(404).json({ message: "Juego no encontrado." });
  if (Number.isNaN(numericScore) || numericScore < 0 || numericScore > 100) {
    return res.status(400).json({ message: "La puntuación debe estar entre 0 y 100." });
  }

  const score = upsertUserScore({
    id: randomUUID(),
    gameId,
    userId: req.user.id,
    score: Math.round(numericScore),
    createdAt: new Date().toISOString()
  });

  return res.status(201).json({ message: "Voto guardado correctamente.", score });
};

export const addEditorReview = (req, res) => {
  const { gameId } = req.params;
  const { score, title, body } = req.body;

  const numericScore = Number(score);

  if (!gameExists(gameId)) return res.status(404).json({ message: "Juego no encontrado." });
  if (!title || !body) return res.status(400).json({ message: "Título y review son obligatorios." });
  if (Number.isNaN(numericScore) || numericScore < 0 || numericScore > 100) {
    return res.status(400).json({ message: "La nota debe estar entre 0 y 100." });
  }

  const review = createEditorReview({
    id: randomUUID(),
    gameId,
    editorId: req.user.id,
    score: Math.round(numericScore),
    title: title.trim(),
    body: body.trim(),
    createdAt: new Date().toISOString()
  });

  return res.status(201).json({ message: "Review de editor publicada.", review });
};

export const myEditorReviews = (req, res) => {
  const reviews = getEditorReviewsByEditor(req.user.id);
  return res.json(reviews);
};
