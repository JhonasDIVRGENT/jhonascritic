import { useEffect, useState } from "react";
import { api } from "../api/client";
import { useAuth } from "../context/AuthContext";

export const AdminPage = () => {
  const { token, user } = useAuth();
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  const loadUsers = async () => {
    try {
      const data = await api.get("/admin/users", token);
      setUsers(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const changeRole = async (targetUserId, role) => {
    await api.patch(`/admin/users/${targetUserId}`, { role }, token);
    await loadUsers();
  };

  const toggleActive = async (targetUser) => {
    await api.patch(`/admin/users/${targetUser.id}`, { active: !targetUser.active }, token);
    await loadUsers();
  };

  const deleteUser = async (targetUserId) => {
    await api.delete(`/admin/users/${targetUserId}`, token);
    await loadUsers();
  };

  return (
    <section>
      <h1>Panel Admin</h1>
      <p className="muted">Gestiona roles y estado de usuarios, editores y administradores.</p>
      {error ? <p className="error">{error}</p> : null}

      <div className="panel">
        {users.map((item) => (
          <article className="admin-row" key={item.id}>
            <div>
              <strong>{item.name}</strong>
              <p className="muted">{item.email}</p>
            </div>

            <select value={item.role} onChange={(e) => changeRole(item.id, e.target.value)}>
              <option value="user">user</option>
              <option value="editor">editor</option>
              <option value="admin">admin</option>
            </select>

            <button className="btn secondary" onClick={() => toggleActive(item)}>
              {item.active ? "Desactivar" : "Activar"}
            </button>

            <button className="btn ghost" disabled={item.id === user.id} onClick={() => deleteUser(item.id)}>
              Eliminar
            </button>
          </article>
        ))}
      </div>
    </section>
  );
};
