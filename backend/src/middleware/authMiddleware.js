import { findUserById } from "../models/userModel.js";
import { verifyToken } from "../utils/token.js";

export const authRequired = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Token requerido." });
  }

  const token = authHeader.replace("Bearer ", "");

  try {
    const payload = verifyToken(token);
    const user = findUserById(payload.userId);

    if (!user || !user.active) {
      return res.status(401).json({ message: "Usuario inválido o inactivo." });
    }

    req.user = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      active: user.active
    };

    return next();
  } catch (_error) {
    return res.status(401).json({ message: "Token inválido o expirado." });
  }
};
