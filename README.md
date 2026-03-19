# JhonasCritic

Proyecto fullstack MVC para reviews de videojuegos, inspirado en Metacritic pero sin exceso de publicidad.

## Stack
- Backend: Node.js + Express (arquitectura MVC)
- Frontend: React + Vite
- Base de datos: JSON local (`backend/src/database/db.json`) como DB ficticia y simple para pruebas

## Funcionalidades
- Visitante (no registrado):
  - Ver listado de juegos con notas
  - Entrar al detalle y ver reviews/comentarios
- Usuario registrado:
  - Comentar en juegos
  - Votar cada juego (0-100)
- Editor:
  - Publicar reviews editoriales por juego
  - El sistema calcula promedio editorial (metascore)
- Admin:
  - Gestionar usuarios (rol, estado activo, eliminar)

## Arquitectura

### Backend (`/backend`)
- `src/controllers`: lógica de endpoints
- `src/models`: acceso y operaciones de datos
- `src/routes`: definición de rutas
- `src/middleware`: auth, roles, errores
- `src/database/db.json`: almacenamiento de prueba

### Frontend (`/frontend`)
- `src/pages`: vistas principales
- `src/components`: componentes reutilizables
- `src/context`: autenticación global
- `src/api`: cliente HTTP
- `src/styles`: estilos globales modernos

## Credenciales demo
Password para todas: `123456`
- Admin: `admin@jhonascritic.com`
- Editor: `editor@jhonascritic.com`
- Usuario: `user@jhonascritic.com`

## Ejecución local

### 1) Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
Backend en: `http://localhost:4000`

### 2) Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Frontend en: `http://localhost:5173`

## API principal
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/games`
- `GET /api/games/:gameId`
- `POST /api/games/:gameId/comments` (auth)
- `POST /api/games/:gameId/user-score` (auth)
- `POST /api/games/:gameId/editor-reviews` (editor/admin)
- `GET /api/games/editor/me/reviews` (editor/admin)
- `GET /api/admin/users` (admin)
- `PATCH /api/admin/users/:userId` (admin)
- `DELETE /api/admin/users/:userId` (admin)
