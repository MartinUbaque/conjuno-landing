import { Link } from "react-router-dom";

export default function Abrir() {
  return (
    <main id="contenido" className="auth-page">
      <section className="wrap auth-wrap">
        <p className="kicker">App</p>
        <h1 className="display">Abrir Conjuno</h1>
        <p className="lead">
          Si la app de Conjuno está instalada en este teléfono Android, este
          enlace la abre. Si no, puedes seguir en la web o volver al inicio.
        </p>
        <p className="auth-back">
          <Link to="/">Volver al inicio</Link>
        </p>
      </section>
    </main>
  );
}
