import { Router } from "express";
import { authRouter } from "./authRoutes.js";
import { gamesRouter } from "./gameRoutes.js";
import { adminRouter } from "./adminRoutes.js";

const router = Router();

router.use("/auth", authRouter);
router.use("/games", gamesRouter);
router.use("/admin", adminRouter);

export { router };
