import bcrypt from "bcryptjs";
import { randomUUID } from "crypto";
import { createUser, findUserByEmail } from "../models/userModel.js";
import { signToken } from "../utils/token.js";

const toPublicUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  active: user.active
});

const comparePassword = async (plainText, hashOrPlain) => {
  if (!hashOrPlain) return false;
  if (hashOrPlain.startsWith("$2")) return bcrypt.compare(plainText, hashOrPlain);
  return plainText === hashOrPlain;
};

export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Nombre, email y password son obligatorios." });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "La contraseña debe tener al menos 6 caracteres." });
    }

    const existing = findUserByEmail(email);
    if (existing) {
      return res.status(409).json({ message: "Este correo ya está registrado." });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = createUser({
      id: randomUUID(),
      name,
      email,
      passwordHash,
      role: "user",
      active: true,
      createdAt: new Date().toISOString()
    });

    const token = signToken({ userId: user.id, role: user.role });

    return res.status(201).json({
      message: "Registro exitoso.",
      token,
      user: toPublicUser(user)
    });
  } catch (error) {
    return next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email y password son obligatorios." });
    }

    const user = findUserByEmail(email);

    if (!user || !user.active) {
      return res.status(401).json({ message: "Credenciales inválidas o cuenta inactiva." });
    }

    const isValidPassword = await comparePassword(password, user.passwordHash);
    if (!isValidPassword) {
      return res.status(401).json({ message: "Credenciales inválidas." });
    }

    const token = signToken({ userId: user.id, role: user.role });

    return res.json({
      token,
      user: toPublicUser(user)
    });
  } catch (error) {
    return next(error);
  }
};

export const me = (req, res) => {
  res.json({ user: req.user });
};
