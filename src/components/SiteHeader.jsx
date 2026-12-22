import { Link, useLocation } from "react-router-dom";
import { WHATSAPP } from "../content.js";

export default function SiteHeader() {
  const location = useLocation();
  const onHome = location.pathname === "/";
  const onFunc = location.pathname.startsWith("/funcionalidades");

  return (
    <header className="site">
      <div className="wrap nav">
        <Link to={onHome ? "/#hero" : "/"} aria-label="Conjuno, inicio">
          <img
            className="lockup"
            src="/assets/logos/lockup-horizontal-color.png"
            alt="Conjuno"
          />
        </Link>
        <nav className="nav-links" aria-label="Secciones">
          {onHome ? (
            <>
              <a href="#como">Cómo funciona</a>
              <a href="#modulos">Módulos</a>
            </>
          ) : (
            <Link to="/#como">Cómo funciona</Link>
          )}
          <Link to="/funcionalidades" aria-current={onFunc ? "page" : undefined}>
            Funcionalidades
          </Link>
          <a
            className="btn btn-primary"
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
          >
            Agenda una demo
          </a>
        </nav>
      </div>
    </header>
  );
}
