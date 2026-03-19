import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <header className="header">
      <div className="container nav-inner">
        <Link to="/" className="brand">
          <span className="brand-badge">JC</span>
          <span>JhonasCritic</span>
        </Link>

        <nav className="nav-links">
          <NavLink to="/">Reviews</NavLink>
          {user?.role === "editor" || user?.role === "admin" ? <NavLink to="/editor">Editor</NavLink> : null}
          {user?.role === "admin" ? <NavLink to="/admin">Admin</NavLink> : null}
        </nav>

        <div className="nav-actions">
          {isAuthenticated ? (
            <>
              <span className="chip">{user.name}</span>
              <button className="btn ghost" onClick={logout}>
                Salir
              </button>
            </>
          ) : (
            <Link className="btn" to="/auth">
              Ingresar
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};
