import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, "db.json");

const now = new Date().toISOString();

const seed = {
  users: [
    {
      id: "u-admin",
      name: "Admin JhonasCritic",
      email: "admin@jhonascritic.com",
      passwordHash: "123456",
      role: "admin",
      active: true,
      createdAt: "2026-03-19T10:00:00.000Z"
    },
    {
      id: "u-editor",
      name: "Editor Jhonas",
      email: "editor@jhonascritic.com",
      passwordHash: "123456",
      role: "editor",
      active: true,
      createdAt: "2026-03-19T10:10:00.000Z"
    },
    {
      id: "u-user",
      name: "Usuario Demo",
      email: "user@jhonascritic.com",
      passwordHash: "123456",
      role: "user",
      active: true,
      createdAt: "2026-03-19T10:20:00.000Z"
    }
  ],
  games: [
    {
      id: "g-1",
      title: "Crimson Desert",
      genre: "Action RPG",
      platform: "PC, PS5",
      releaseDate: "2025-12-01",
      summary: "Mundo abierto con combate dinámico y narrativa épica.",
      coverImage: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80",
      bannerColor: "#21c77a"
    },
    {
      id: "g-2",
      title: "Starfall Protocol",
      genre: "Sci-fi Shooter",
      platform: "PC, Xbox Series",
      releaseDate: "2026-02-14",
      summary: "Shooter táctico futurista con enfoque cooperativo.",
      coverImage: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80",
      bannerColor: "#f2b632"
    },
    {
      id: "g-3",
      title: "Legends of Aether",
      genre: "Adventure",
      platform: "Switch, PC",
      releaseDate: "2026-01-10",
      summary: "Aventura de fantasía con exploración y rompecabezas.",
      coverImage: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=1200&q=80",
      bannerColor: "#2cb6ff"
    }
  ],
  editorReviews: [
    {
      id: "er-1",
      gameId: "g-1",
      editorId: "u-editor",
      score: 78,
      title: "Gran apuesta técnica",
      body: "Tiene combate sólido y un mundo bien construido.",
      createdAt: "2026-03-19T10:30:00.000Z"
    },
    {
      id: "er-2",
      gameId: "g-2",
      editorId: "u-editor",
      score: 64,
      title: "Buen inicio, pero repetitivo",
      body: "Brilla en cooperativo, pero la campaña se siente lineal.",
      createdAt: "2026-03-19T10:40:00.000Z"
    }
  ],
  userScores: [
    {
      id: "us-1",
      gameId: "g-1",
      userId: "u-user",
      score: 82,
      createdAt: "2026-03-19T11:00:00.000Z"
    }
  ],
  comments: [
    {
      id: "c-1",
      gameId: "g-1",
      userId: "u-user",
      content: "La ambientacion esta excelente y el combate responde bien.",
      createdAt: "2026-03-19T11:05:00.000Z"
    }
  ],
  seededAt: now
};

fs.writeFileSync(dbPath, JSON.stringify(seed, null, 2));
console.log("Base de datos reiniciada en", dbPath);
