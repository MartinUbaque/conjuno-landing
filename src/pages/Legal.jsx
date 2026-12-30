import privacy from "../legal/politica-de-privacidad.md";
import refunds from "../legal/politica-de-devoluciones.md";
import terms from "../legal/terminos-y-condiciones.md";

const html = { "/terms": terms, "/privacy": privacy, "/refunds": refunds };

export default function Legal({ path }) {
  return (
    <main id="contenido" className="legal-page">
      <article
        className="wrap legal"
        dangerouslySetInnerHTML={{ __html: html[path] }}
      />
    </main>
  );
}
