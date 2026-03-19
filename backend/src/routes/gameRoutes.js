import { Router } from "express";
import {
  addComment,
  addEditorReview,
  getGameDetail,
  listGames,
  myEditorReviews,
  voteGame
} from "../controllers/gameController.js";
import { authRequired } from "../middleware/authMiddleware.js";
import { requireRole } from "../middleware/roleMiddleware.js";

const gamesRouter = Router();

gamesRouter.get("/", listGames);
gamesRouter.get("/editor/me/reviews", authRequired, requireRole("editor", "admin"), myEditorReviews);
gamesRouter.get("/:gameId", getGameDetail);
gamesRouter.post("/:gameId/comments", authRequired, requireRole("user", "editor", "admin"), addComment);
gamesRouter.post("/:gameId/user-score", authRequired, requireRole("user", "editor", "admin"), voteGame);
gamesRouter.post("/:gameId/editor-reviews", authRequired, requireRole("editor", "admin"), addEditorReview);

export { gamesRouter };
