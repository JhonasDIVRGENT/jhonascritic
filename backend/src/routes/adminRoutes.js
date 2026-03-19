import { Router } from "express";
import { getUsers, patchUser, removeUser } from "../controllers/adminController.js";
import { authRequired } from "../middleware/authMiddleware.js";
import { requireRole } from "../middleware/roleMiddleware.js";

const adminRouter = Router();

adminRouter.use(authRequired, requireRole("admin"));
adminRouter.get("/users", getUsers);
adminRouter.patch("/users/:userId", patchUser);
adminRouter.delete("/users/:userId", removeUser);

export { adminRouter };
