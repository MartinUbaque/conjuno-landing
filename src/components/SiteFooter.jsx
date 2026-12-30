import { Link } from "react-router-dom";
import { DEMO_MAILTO, modules, SALES_EMAIL } from "../content.js";
import { legalPages } from "../legal/pages.js";

export default function SiteFooter() {
  return (
    <footer className="site">
      <div className="wrap foot-grid">
        <div>
          <img src="/assets/logos/lockup-horizontal-color.png" alt="Conjuno" />
          <p>
            Conjuno reúne la administración y el día a día de tu conjunto. El
            alta la hace el equipo Conjuno.
          </p>
        </div>
        <div>
          <h2>Módulos</h2>
          {modules.slice(0, 6).map((item) => (
            <Link key={item.id} to={`/funcionalidades#${item.id}`}>
              {item.kicker}
            </Link>
          ))}
        </div>
        <div>
          <h2>Más módulos</h2>
          {modules.slice(6).map((item) => (
            <Link key={item.id} to={`/funcionalidades#${item.id}`}>
              {item.kicker}
            </Link>
          ))}
          <Link to="/funcionalidades">Todas las funcionalidades</Link>
        </div>
        <div>
          <h2>Empezar</h2>
          <a href="/#como">Cómo funciona</a>
          <a href="/#preguntas">Preguntas</a>
          <a href={DEMO_MAILTO}>Agenda una demo</a>
          <p>{SALES_EMAIL}</p>
        </div>
      </div>
      <nav className="wrap foot-legal" aria-label="Legal">
        {legalPages.map((page) => (
          <Link key={page.path} to={page.path}>
            {page.label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
