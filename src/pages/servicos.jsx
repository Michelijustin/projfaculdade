/*import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Servicos({ usuario, setUsuario }) {
  const [servicos, setServicos] = useState([]);
  const [novoServico, setNovoServico] = useState({ nome: "", descricao: "", contato: "" });
  const [erro, setErro] = useState("");
  const navigate = useNavigate();
  const userRole = usuario.username === "admin" ? "ADMIN" : "USER";

  useEffect(() => {
    fetch("http://localhost:8080/api/servicos")
      .then(res => res.json())
      .then(data => setServicos(data))
      .catch(err => setErro(err.message));
  }, []);

  const handleLogout = () => {
    setUsuario(null);
    navigate("/");
  };

  const cadastrarServico = (e) => {
    e.preventDefault();
    setErro("");
    fetch("http://localhost:8080/api/servicos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Basic " + btoa(usuario.username + ":" + prompt("Digite sua senha para cadastrar"))
      },
      body: JSON.stringify(novoServico),
    })
      .then(res => res.json())
      .then(data => {
        setServicos([...servicos, data]);
        setNovoServico({ nome: "", descricao: "", contato: "" });
      })
      .catch(err => setErro(err.message));
  };

  const excluirServico = (s) => {
    fetch(`http://localhost:8080/api/servicos/${s.id}`, {
      method: "DELETE",
      headers: { "Authorization": "Basic " + btoa(usuario.username + ":" + prompt("Digite sua senha para excluir")) },
    })
      .then(res => setServicos(servicos.filter(srv => srv.id !== s.id)))
      .catch(err => setErro(err.message));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Serviços</h1>
      <button onClick={handleLogout}>Logout</button>
      {erro && <p style={{ color: "red" }}>{erro}</p>}

      <form onSubmit={cadastrarServico} style={{ marginTop: "20px" }}>
        <input type="text" placeholder="Nome" value={novoServico.nome} onChange={e => setNovoServico({ ...novoServico, nome: e.target.value })} required />
        <input type="text" placeholder="Descrição" value={novoServico.descricao} onChange={e => setNovoServico({ ...novoServico, descricao: e.target.value })} required />
        <input type="text" placeholder="Contato" value={novoServico.contato} onChange={e => setNovoServico({ ...novoServico, contato: e.target.value })} required />
        <button type="submit">Cadastrar</button>
      </form>

      <ul style={{ marginTop: "20px" }}>
        {servicos.map(s => (
          <li key={s.id}>
            <strong>{s.nome}</strong> - {s.descricao} - {s.contato}
            {(userRole === "ADMIN" || s.criador === usuario.username) && (
              <button onClick={() => excluirServico(s)} style={{ marginLeft: "10px" }}>Excluir</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Servicos;
*/

/*import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Servicos({ usuario, setUsuario }) {
  const [servicos, setServicos] = useState([]);
  const [novoServico, setNovoServico] = useState({ nome: "", descricao: "", contato: "" });
  const [erro, setErro] = useState("");
  const navigate = useNavigate();
  const userRole = usuario?.role || "USER";

  // helper para pegar header auth
  const getAuthHeader = () => {
    return { Authorization: sessionStorage.getItem("auth_basic") || "" };
  };

  useEffect(() => {
    fetch("http://localhost:8080/api/servicos")
      .then(res => res.json())
      .then(data => setServicos(data))
      .catch(err => setErro(err.message));
  }, []);

  const handleLogout = () => {
    setUsuario(null);
    sessionStorage.removeItem("auth_basic");
    navigate("/");
  };

  const cadastrarServico = (e) => {
    e.preventDefault();
    setErro("");
    fetch("http://localhost:8080/api/servicos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeader()
      },
      body: JSON.stringify(novoServico),
    })
      .then(res => {
        if (!res.ok) throw new Error("Erro ao cadastrar (verifique se está logado)");
        return res.json();
      })
      .then(data => {
        setServicos([...servicos, data]);
        setNovoServico({ nome: "", descricao: "", contato: "" });
      })
      .catch(err => setErro(err.message));
  };

  const excluirServico = (s) => {
    fetch(`http://localhost:8080/api/servicos/${s.id}`, {
      method: "DELETE",
      headers: {
        ...getAuthHeader()
      },
    })
      .then(res => {
        if (res.status === 403) throw new Error("Você não tem permissão para excluir este serviço");
        if (!res.ok) throw new Error("Erro ao excluir");
        setServicos(servicos.filter(srv => srv.id !== s.id));
      })
      .catch(err => setErro(err.message));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Serviços</h1>
      <div>
        <strong>Olá, {usuario?.username}</strong> ({userRole})
        <button onClick={handleLogout} style={{ marginLeft: 10 }}>Logout</button>
      </div>

      {erro && <p style={{ color: "red" }}>{erro}</p>}

      <form onSubmit={cadastrarServico} style={{ marginTop: "20px" }}>
        <input type="text" placeholder="Nome" value={novoServico.nome} onChange={e => setNovoServico({ ...novoServico, nome: e.target.value })} required />
        <input type="text" placeholder="Descrição" value={novoServico.descricao} onChange={e => setNovoServico({ ...novoServico, descricao: e.target.value })} required />
        <input type="text" placeholder="Contato" value={novoServico.contato} onChange={e => setNovoServico({ ...novoServico, contato: e.target.value })} required />
        <button type="submit">Cadastrar</button>
      </form>

      <ul style={{ marginTop: "20px" }}>
        {servicos.map(s => (
          <li key={s.id}>
            <strong>{s.nome}</strong> - {s.descricao} - {s.contato}
            {(userRole === "ADMIN" || s.criador === usuario.username) && (
              <button onClick={() => excluirServico(s)} style={{ marginLeft: "10px" }}>Excluir</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Servicos;
*/


import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./servicos.css";

function Servicos({ usuario, setUsuario }) {
  const [servicos, setServicos] = useState([]);
  const [novoServico, setNovoServico] = useState({ nome: "", descricao: "", contato: "" });
  const [erro, setErro] = useState("");
  const navigate = useNavigate();
  const userRole = usuario.username === "admin" ? "ADMIN" : "USER";

  useEffect(() => {
    fetch("http://localhost:8080/api/servicos")
      .then(res => res.json())
      .then(data => setServicos(data))
      .catch(err => setErro(err.message));
  }, []);

  const handleLogout = () => {
    setUsuario(null);
    navigate("/");
  };

  const cadastrarServico = (e) => {
    e.preventDefault();
    setErro("");
    fetch("http://localhost:8080/api/servicos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Basic " + btoa(usuario.username + ":" + prompt("Digite sua senha para cadastrar"))
      },
      body: JSON.stringify(novoServico),
    })
      .then(res => res.json())
      .then(data => {
        setServicos([...servicos, data]);
        setNovoServico({ nome: "", descricao: "", contato: "" });
      })
      .catch(err => setErro(err.message));
  };

  const excluirServico = (s) => {
    fetch(`http://localhost:8080/api/servicos/${s.id}`, {
      method: "DELETE",
      headers: { "Authorization": "Basic " + btoa(usuario.username + ":" + prompt("Digite sua senha para excluir")) },
    })
      .then(res => setServicos(servicos.filter(srv => srv.id !== s.id)))
      .catch(err => setErro(err.message));
  };

  return (
    <div className="servicos-container">
      <header className="cadastre-header">
        <h1>Cadastre seu serviço</h1>
        <button className="logout-btn" onClick={handleLogout}>Login</button>
      </header>

      {erro && <p className="erro-msg">{erro}</p>}

      <form className="servico-form" onSubmit={cadastrarServico}>
        <input type="text" placeholder="Seu nome completo" value={novoServico.nome} onChange={e => setNovoServico({ ...novoServico, nome: e.target.value })} required />
        <input type="text" placeholder="Descrição" value={novoServico.descricao} onChange={e => setNovoServico({ ...novoServico, descricao: e.target.value })} required />
        <input type="text" placeholder="Contato" value={novoServico.contato} onChange={e => setNovoServico({ ...novoServico, contato: e.target.value })} required />
        <button type="submit">Cadastrar Serviço</button>
      </form>

      <div className="servicos-header">
        <h1>Serviços da Comunidade</h1>
      </div>

      <div className="servicos-list">
        {servicos.map(s => (
          <div key={s.id} className="servico-card">
            <h3>{s.nome}</h3>
            <p>{s.descricao}</p>
            <p className="contato">Contato: {s.contato}</p>
            {(userRole === "ADMIN" || s.criador === usuario.username) && (
              <button className="delete-btn" onClick={() => excluirServico(s)}>Excluir</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Servicos;



