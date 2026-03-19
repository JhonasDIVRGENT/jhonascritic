import { readDb, withDb } from "../database/db.js";
import { calculateAverage, classifyScore } from "../utils/scoreUtils.js";

const toGameCard = (game, db) => {
  const editorScores = db.editorReviews.filter((review) => review.gameId === game.id).map((review) => review.score);
  const userScores = db.userScores.filter((vote) => vote.gameId === game.id).map((vote) => vote.score);

  const editorAverage = calculateAverage(editorScores);
  const userAverage = calculateAverage(userScores);

  return {
    ...game,
    metascore: editorAverage,
    metascoreLabel: classifyScore(editorAverage),
    userScore: userAverage,
    editorReviewsCount: editorScores.length,
    userVotesCount: userScores.length
  };
};

export const getAllGames = () => {
  const db = readDb();
  return db.games.map((game) => toGameCard(game, db));
};

export const getGameById = (gameId) => {
  const db = readDb();
  const game = db.games.find((item) => item.id === gameId);
  if (!game) return null;

  const gameComments = db.comments
    .filter((comment) => comment.gameId === gameId)
    .map((comment) => {
      const author = db.users.find((user) => user.id === comment.userId);
      return {
        ...comment,
        author: author ? { id: author.id, name: author.name, role: author.role } : null
      };
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const editorReviews = db.editorReviews
    .filter((review) => review.gameId === gameId)
    .map((review) => {
      const editor = db.users.find((user) => user.id === review.editorId);
      return {
        ...review,
        editor: editor ? { id: editor.id, name: editor.name } : null
      };
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return {
    ...toGameCard(game, db),
    comments: gameComments,
    editorReviews
  };
};

export const createComment = (commentPayload) =>
  withDb((db) => {
    db.comments.push(commentPayload);
    const author = db.users.find((user) => user.id === commentPayload.userId);
    return {
      ...commentPayload,
      author: author ? { id: author.id, name: author.name, role: author.role } : null
    };
  });

export const upsertUserScore = (payload) =>
  withDb((db) => {
    const index = db.userScores.findIndex((row) => row.userId === payload.userId && row.gameId === payload.gameId);
    if (index >= 0) {
      db.userScores[index] = { ...db.userScores[index], score: payload.score, createdAt: payload.createdAt };
      return db.userScores[index];
    }

    db.userScores.push(payload);
    return payload;
  });

export const createEditorReview = (reviewPayload) =>
  withDb((db) => {
    db.editorReviews.push(reviewPayload);
    const editor = db.users.find((user) => user.id === reviewPayload.editorId);
    return {
      ...reviewPayload,
      editor: editor ? { id: editor.id, name: editor.name } : null
    };
  });

export const gameExists = (gameId) => {
  const db = readDb();
  return db.games.some((game) => game.id === gameId);
};

export const getEditorReviewsByEditor = (editorId) => {
  const db = readDb();
  return db.editorReviews
    .filter((review) => review.editorId === editorId)
    .map((review) => {
      const game = db.games.find((item) => item.id === review.gameId);
      return {
        ...review,
        gameTitle: game?.title ?? "Juego eliminado"
      };
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};
