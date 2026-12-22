import Reveal from "./Reveal.jsx";
import { WHATSAPP } from "../content.js";

export default function DemoClose() {
  return (
    <section className="close" id="demo">
      <Reveal className="wrap close-panel">
        <div>
          <h2>Agenda una demo para tu conjunto</h2>
          <p>
            Te mostramos Conjuno con los módulos de tu comunidad. El equipo
            Conjuno atiende la incorporación; no hay un registro abierto.
          </p>
          <p className="phone-line">+57 318 237 8772</p>
        </div>
        <div className="close-actions">
          <a
            className="btn btn-light"
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
          >
            Agenda una demo
          </a>
        </div>
      </Reveal>
    </section>
  );
}
