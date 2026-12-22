import Reveal from "./Reveal.jsx";
import { WHATSAPP } from "../content.js";

export default function DemoClose() {
  return (
    <section className="close" id="demo">
      <Reveal className="wrap close-panel">
        <div>
          <h2>Solicita una demo para tu conjunto</h2>
          <p>
            Conversemos por WhatsApp. El equipo Conjuno atiende la incorporación;
            no hay un registro abierto.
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
            Solicitar demo
          </a>
        </div>
      </Reveal>
    </section>
  );
}
