import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { WHATSAPP } from "../content.js";

export default function SiteHeader() {
  const location = useLocation();
  const onHome = location.pathname === "/";
  const onFunc = location.pathname.startsWith("/funcionalidades");
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <header className="site">
      <div className="wrap nav">
        <Link to={onHome ? "/#hero" : "/"} aria-label="Conjuno, inicio" onClick={close}>
          <img
            className="lockup"
            src="/assets/logos/lockup-horizontal-color.png"
            alt="Conjuno"
          />
        </Link>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="menu-principal"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Cerrar" : "Menú"}
        </button>
        <nav
          id="menu-principal"
          className={`nav-links${open ? " is-open" : ""}`}
          aria-label="Secciones"
        >
          {onHome ? (
            <>
              <a href="#modulos" onClick={close}>Módulos</a>
              <a href="#como" onClick={close}>Cómo funciona</a>
              <a href="#preguntas" onClick={close}>Preguntas</a>
            </>
          ) : (
            <>
              <Link to="/#modulos" onClick={close}>Módulos</Link>
              <Link to="/#como" onClick={close}>Cómo funciona</Link>
            </>
          )}
          <Link
            to="/funcionalidades"
            aria-current={onFunc ? "page" : undefined}
            onClick={close}
          >
            Funcionalidades
          </Link>
          <a
            className="btn btn-primary nav-cta-menu"
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
          >
            Agenda una demo
          </a>
        </nav>
        <a
          className="btn btn-primary nav-cta"
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
        >
          Agenda una demo
        </a>
      </div>
    </header>
  );
}
