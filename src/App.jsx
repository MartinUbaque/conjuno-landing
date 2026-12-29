import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import SiteFooter from "./components/SiteFooter.jsx";
import SiteHeader from "./components/SiteHeader.jsx";
import Abrir from "./pages/Abrir.jsx";
import Funcionalidades from "./pages/Funcionalidades.jsx";
import Home from "./pages/Home.jsx";
import PasswordReset from "./pages/PasswordReset.jsx";

function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      const node = document.getElementById(id);
      if (node) {
        node.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return null;
}

function TitleManager() {
  const location = useLocation();

  useEffect(() => {
    document.title = location.pathname.startsWith("/funcionalidades")
      ? "Funcionalidades · Conjuno"
      : location.pathname.startsWith("/password/reset")
        ? "Restablecer contraseña · Conjuno"
        : location.pathname === "/abrir" || location.pathname === "/abrir/"
          ? "Abrir Conjuno"
          : "Conjuno · para conjuntos residenciales";
  }, [location.pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <a className="skip" href="#contenido">
        Saltar al contenido
      </a>
      <ScrollManager />
      <TitleManager />
      <SiteHeader />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/funcionalidades" element={<Funcionalidades />} />
        <Route path="/funcionalidades.html" element={<Funcionalidades />} />
        <Route path="/password/reset" element={<PasswordReset />} />
        <Route path="/password/reset/" element={<PasswordReset />} />
        <Route path="/password/reset.html" element={<PasswordReset />} />
        <Route path="/abrir" element={<Abrir />} />
        <Route path="/abrir/" element={<Abrir />} />
        <Route path="/abrir.html" element={<Abrir />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <SiteFooter />
    </>
  );
}
