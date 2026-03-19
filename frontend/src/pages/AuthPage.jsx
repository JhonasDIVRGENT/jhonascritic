import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export const AuthPage = () => {
  const navigate = useNavigate();
  const { login, register } = useAuth();

  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (mode === "login") {
        await login(email, password);
      } else {
        await register(name, email, password);
      }
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="auth-card">
      <h1>{mode === "login" ? "Iniciar sesion" : "Crear cuenta"}</h1>
      <p className="muted">Demo: admin@jhonascritic.com / editor@jhonascritic.com / user@jhonascritic.com</p>
      {error ? <p className="error">{error}</p> : null}

      <form onSubmit={submit}>
        {mode === "register" ? (
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nombre" required />
        ) : null}
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Correo" required />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Contraseña" required />
        <button className="btn full" type="submit">
          {mode === "login" ? "Ingresar" : "Registrarme"}
        </button>
      </form>

      <button className="btn ghost full" onClick={() => setMode(mode === "login" ? "register" : "login")}>
        {mode === "login" ? "No tengo cuenta" : "Ya tengo cuenta"}
      </button>

      <p className="muted">Password demo para cuentas semilla: <strong>123456</strong></p>
    </section>
  );
};
