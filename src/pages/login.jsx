/*import { useState } from "react";

function Login({ setUsuario }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [erro, setErro] = useState("");
  const [view, setView] = useState("login"); // login ou registro
  const [novoUsuario, setNovoUsuario] = useState({ username: "", password: "" });

  const handleLogin = (e) => {
    e.preventDefault();
    setErro("");
    fetch("http://localhost:8080/api/servicos", {
      headers: { "Authorization": "Basic " + btoa(username + ":" + password) },
    })
      .then(res => {
        if (!res.ok) throw new Error("Usuário ou senha inválidos");
        setUsuario({ username }); // salva usuário logado
        return res.json();
      })
      .catch(err => setErro(err.message));
  };

  const handleRegistro = (e) => {
    e.preventDefault();
    setErro("");
    fetch("http://localhost:8080/api/usuarios/registro", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...novoUsuario, role: "USER" }),
    })
      .then(res => {
        if (!res.ok) throw new Error("Erro ao registrar usuário");
        alert("Usuário registrado! Faça login.");
        setNovoUsuario({ username: "", password: "" });
        setView("login");
      })
      .catch(err => setErro(err.message));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>{view === "login" ? "Login" : "Registro"}</h2>
      {erro && <p style={{ color: "red" }}>{erro}</p>}

      {view === "login" ? (
        <form onSubmit={handleLogin}>
          <input type="text" placeholder="Usuário" value={username} onChange={e => setUsername(e.target.value)} required />
          <input type="password" placeholder="Senha" value={password} onChange={e => setPassword(e.target.value)} required />
          <button type="submit">Entrar</button>
          <p>
            Não tem conta? <button type="button" onClick={() => setView("registro")}>Registrar</button>
          </p>
        </form>
      ) : (
        <form onSubmit={handleRegistro}>
          <input type="text" placeholder="Usuário" value={novoUsuario.username} onChange={e => setNovoUsuario({ ...novoUsuario, username: e.target.value })} required />
          <input type="password" placeholder="Senha" value={novoUsuario.password} onChange={e => setNovoUsuario({ ...novoUsuario, password: e.target.value })} required />
          <button type="submit">Registrar</button>
          <p>
            Já tem conta? <button type="button" onClick={() => setView("login")}>Login</button>
          </p>
        </form>
      )}
    </div>
  );
}

export default Login;
*/


/*import { useState } from "react";
import './login.css'

function Login({ setUsuario }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [erro, setErro] = useState("");
  const [view, setView] = useState("login"); // login ou registro
  const [novoUsuario, setNovoUsuario] = useState({ username: "", password: "" });

  const handleLogin = async (e) => {
    e.preventDefault();
    setErro("");
    try {
      const headers = {
        "Authorization": "Basic " + btoa(username + ":" + password)
      };
      const res = await fetch("http://localhost:8080/api/usuarios/me", { headers });
      if (!res.ok) throw new Error("Usuário ou senha inválidos");
      const data = await res.json(); // { username: "...", role: "ROLE_USER" }

      // guarda credenciais temporariamente na sessionStorage (para usar nas próximas requisições)
      sessionStorage.setItem("auth_basic", "Basic " + btoa(username + ":" + password));

      // salva usuário com role limpa "USER" ou "ADMIN"
      const role = (data.role || "").replace("ROLE_", "");
      setUsuario({ username: data.username, role });
    } catch (err) {
      setErro(err.message);
    }
  };

  const handleRegistro = (e) => {
    e.preventDefault();
    setErro("");
    fetch("http://localhost:8080/api/usuarios/registro", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...novoUsuario, role: "USER" }),
    })
      .then(res => {
        if (!res.ok) throw new Error("Erro ao registrar usuário");
        alert("Usuário registrado! Faça login.");
        setNovoUsuario({ username: "", password: "" });
        setView("login");
      })
      .catch(err => setErro(err.message));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>{view === "login" ? "Login" : "Registro"}</h2>
      {erro && <p style={{ color: "red" }}>{erro}</p>}

      {view === "login" ? (
        <form onSubmit={handleLogin}>
          <input type="text" placeholder="Usuário" value={username} onChange={e => setUsername(e.target.value)} required />
          <input type="password" placeholder="Senha" value={password} onChange={e => setPassword(e.target.value)} required />
          <button type="submit">Entrar</button>
          <p>
            Não tem conta? <button type="button" onClick={() => setView("registro")}>Registrar</button>
          </p>
        </form>
      ) : (
        <form onSubmit={handleRegistro}>
          <input type="text" placeholder="Usuário" value={novoUsuario.username} onChange={e => setNovoUsuario({ ...novoUsuario, username: e.target.value })} required />
          <input type="password" placeholder="Senha" value={novoUsuario.password} onChange={e => setNovoUsuario({ ...novoUsuario, password: e.target.value })} required />
          <button type="submit">Registrar</button>
          <p>
            Já tem conta? <button type="button" onClick={() => setView("login")}>Login</button>
          </p>
        </form>
      )}
    </div>
  );
}

export default Login;
*/
 import { useState } from "react";
import "./login.css";

function Login({ setUsuario }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [erro, setErro] = useState("");
  const [view, setView] = useState("login"); // alterna entre login e registro
  const [novoUsuario, setNovoUsuario] = useState({ username: "", password: "" });

  // Estados para mostrar/esconder senha
  const [showPasswordLogin, setShowPasswordLogin] = useState(false);
  const [showPasswordRegistro, setShowPasswordRegistro] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setErro("");
    fetch("http://localhost:8080/api/servicos", {
      headers: { "Authorization": "Basic " + btoa(username + ":" + password) },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Usuário ou senha inválidos");
        setUsuario({ username });
        return res.json();
      })
      .catch((err) => setErro(err.message));
  };

  const handleRegistro = (e) => {
    e.preventDefault();
    setErro("");
    fetch("http://localhost:8080/api/usuarios/registro", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...novoUsuario, role: "USER" }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Erro ao registrar usuário");
        alert("Usuário registrado! Agora faça login.");
        setNovoUsuario({ username: "", password: "" });
        setView("login");
      })
      .catch((err) => setErro(err.message));
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">
          {view === "login" ? "Bem-vindo(a) de volta" : "Crie sua conta"}
        </h2>
        <p className="login-subtitle">
          {view === "login"
            ? "Entre para divulgar ou procurar serviços"
            : "Registre-se e faça parte da comunidade"}
        </p>

        {erro && <p className="erro-msg">{erro}</p>}

        {view === "login" ? (
          <form className="login-form" onSubmit={handleLogin}>
            <label>Usuário:</label>
            <input
              type="text"
              placeholder="Digite seu usuário"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <label>Senha:</label>
            <div className="password-wrapper">
              <input
                type={showPasswordLogin ? "text" : "password"}
                placeholder="Digite sua senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <span
                className="material-symbols-outlined toggle-password"
                onClick={() => setShowPasswordLogin(!showPasswordLogin)}
                title={showPasswordLogin ? "Ocultar senha" : "Mostrar senha"}
              >
                {showPasswordLogin ? "visibility" : "visibility_off"}
              </span>
            </div>

            <button type="submit">Entrar</button>

            <p className="register-text">
              Não tem conta?{" "}
              <button
                type="button"
                className="link-button"
                onClick={() => setView("registro")}
              >
                Registrar
              </button>
            </p>
          </form>
        ) : (
          <form className="login-form" onSubmit={handleRegistro}>
            <label>Usuário:</label>
            <input
              type="text"
              placeholder="Crie seu usuário"
              value={novoUsuario.username}
              onChange={(e) =>
                setNovoUsuario({ ...novoUsuario, username: e.target.value })
              }
              required
            />

            <label>Senha:</label>
            <div className="password-wrapper">
              <input
                type={showPasswordRegistro ? "text" : "password"}
                placeholder="Crie sua senha"
                value={novoUsuario.password}
                onChange={(e) =>
                  setNovoUsuario({ ...novoUsuario, password: e.target.value })
                }
                required
              />
              <span
                className="material-symbols-outlined toggle-password"
                onClick={() =>
                  setShowPasswordRegistro(!showPasswordRegistro)
                }
                title={showPasswordRegistro ? "Ocultar senha" : "Mostrar senha"}
              >
                {showPasswordRegistro ? "visibility" : "visibility_off"}
              </span>
            </div>

            <button type="submit">Registrar</button>

            <p className="register-text">
              Já tem conta?{" "}
              <button
                type="button"
                className="link-button"
                onClick={() => setView("login")}
              >
                Login
              </button>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

export default Login;
