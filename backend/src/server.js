import express from "express";
import cors from "cors";
import morgan from "morgan";
import { env } from "./config/env.js";
import { router } from "./routes/index.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(cors({ origin: "*" }));
app.use(express.json());
app.use(morgan("dev"));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, app: "JhonasCritic API", timestamp: new Date().toISOString() });
});

app.use("/api", router);
app.use(notFound);
app.use(errorHandler);

app.listen(env.port, () => {
  console.log(`JhonasCritic API corriendo en http://localhost:${env.port}`);
});
