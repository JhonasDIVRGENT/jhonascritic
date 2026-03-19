import { deleteUser, listUsers, updateUser } from "../models/userModel.js";

export const getUsers = (_req, res) => {
  const users = listUsers().map((user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    active: user.active,
    createdAt: user.createdAt
  }));

  res.json(users);
};

export const patchUser = (req, res) => {
  const { userId } = req.params;
  const { role, active } = req.body;

  const patch = {};
  if (role) {
    const allowed = ["user", "editor", "admin"];
    if (!allowed.includes(role)) {
      return res.status(400).json({ message: "Rol inválido." });
    }
    patch.role = role;
  }

  if (typeof active === "boolean") patch.active = active;

  const updated = updateUser(userId, patch);
  if (!updated) return res.status(404).json({ message: "Usuario no encontrado." });

  return res.json({
    message: "Usuario actualizado.",
    user: {
      id: updated.id,
      name: updated.name,
      email: updated.email,
      role: updated.role,
      active: updated.active
    }
  });
};

export const removeUser = (req, res) => {
  const { userId } = req.params;

  if (req.user.id === userId) {
    return res.status(400).json({ message: "No puedes eliminar tu propio usuario." });
  }

  const deleted = deleteUser(userId);
  if (!deleted) return res.status(404).json({ message: "Usuario no encontrado." });

  return res.json({ message: "Usuario eliminado." });
};
