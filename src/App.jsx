import './App.css'
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/login";
import Servicos from "./pages/servicos";
import React from "react";

function App() {
  const [usuario, setUsuario] = React.useState(null);

  return (
    <Router>
      <Routes>
        <Route path="/" element={usuario ? <Navigate to="/servicos" /> : <Login setUsuario={setUsuario} />} />
        <Route path="/servicos" element={usuario ? <Servicos usuario={usuario} setUsuario={setUsuario} /> : <Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
