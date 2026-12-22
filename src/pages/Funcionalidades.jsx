import { motion, useReducedMotion } from "motion/react";
import DemoClose from "../components/DemoClose.jsx";
import Reveal from "../components/Reveal.jsx";
import { modules } from "../content.js";

export default function Funcionalidades() {
  const reduce = useReducedMotion();

  return (
    <main id="contenido">
      <section className="page-hero" id="hero">
        <Reveal className="wrap">
          <p className="kicker">Funcionalidades</p>
          <h1 className="display">Todos los módulos de Conjuno</h1>
          <p className="lead">
            Estas son las capacidades que ya existen. El equipo Conjuno habilita
            cada módulo para el conjunto. Residentes y administración comparten
            el producto, con información y acciones distintas.
          </p>
          <nav className="module-index" aria-label="Módulos">
            {modules.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.kicker}
              </a>
            ))}
          </nav>
        </Reveal>
      </section>

      {modules.map((item, index) => {
        const reverse = index % 2 === 1;
        return (
          <section
            className={`feature${reverse ? " alt reverse" : ""}`}
            id={item.id}
            key={item.id}
          >
            <div className="wrap feature-grid">
              <Reveal>
                <p className="kicker">{item.kicker}</p>
                <h2>{item.title}</h2>
                <p>{item.body}</p>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </Reveal>
              <Reveal className="ui-card">
                <motion.div
                  className="phone"
                  animate={reduce ? undefined : { y: [0, -10, 0] }}
                  transition={
                    reduce
                      ? undefined
                      : { duration: 5.4, repeat: Infinity, ease: "easeInOut" }
                  }
                >
                  <img src={item.image} alt={item.imageAlt} />
                </motion.div>
              </Reveal>
            </div>
          </section>
        );
      })}

      <DemoClose />
    </main>
  );
}
