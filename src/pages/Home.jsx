import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import DemoClose from "../components/DemoClose.jsx";
import Reveal from "../components/Reveal.jsx";
import { homeModules, WHATSAPP } from "../content.js";

const steps = [
  {
    n: "01",
    title: "Solicitar demo",
    body: "El conjunto escribe por WhatsApp al +57 318 237 8772.",
  },
  {
    n: "02",
    title: "Conjuno incorpora el conjunto",
    body: "Se registra la comunidad y se habilitan los servicios de ese conjunto.",
  },
  {
    n: "03",
    title: "La administración opera",
    body: "Vincula unidades y residentes, y atiende lo pendiente del conjunto.",
  },
  {
    n: "04",
    title: "Residentes usan los servicios",
    body: "Cada persona ve su conjunto, su unidad y los módulos habilitados.",
  },
];

const audience = [
  {
    n: "01",
    title: "Administración",
    body: "Atiende PQRS, reservas, visitas, correspondencia, cartera, documentos, anuncios y mudanzas del conjunto.",
  },
  {
    n: "02",
    title: "Residentes",
    body: "Crean solicitudes, reservan espacios, autorizan visitas, consultan avisos y pagan la cuota de su unidad.",
  },
  {
    n: "03",
    title: "Un conjunto, un contexto",
    body: "Los datos viven en el conjunto. Una persona puede tener más de un vínculo, sin mezclar comunidades.",
  },
];

export default function Home() {
  const reduce = useReducedMotion();
  const enter = reduce
    ? {}
    : { initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 } };

  return (
    <main id="contenido">
      <section className="hero" id="hero">
        <div className="hero-rings" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <i />
        </div>
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <motion.p
              className="eyebrow"
              {...enter}
              transition={{ duration: 0.5, delay: 0.04 }}
            >
              Para conjuntos residenciales
            </motion.p>
            <motion.h1
              {...enter}
              transition={{ duration: 0.55, delay: 0.12 }}
            >
              Tu conjunto,
              <br />
              <em>en un solo lugar.</em>
            </motion.h1>
            <motion.p
              className="lede"
              {...enter}
              transition={{ duration: 0.55, delay: 0.2 }}
            >
              Conjuno reúne la administración y el día a día de la comunidad:
              trámites, reservas, visitas, avisos y los módulos que el equipo
              habilita para cada conjunto.
            </motion.p>
            <motion.div
              className="hero-actions"
              {...enter}
              transition={{ duration: 0.5, delay: 0.28 }}
            >
              <a
                className="btn btn-light"
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
              >
                Solicitar demo
              </a>
              <a className="btn btn-ghost" href="#como">
                Ver cómo funciona
              </a>
            </motion.div>
            <motion.p
              className="hero-note"
              {...enter}
              transition={{ duration: 0.5, delay: 0.36 }}
            >
              El alta del conjunto la hace Conjuno. WhatsApp +57 318 237 8772.
            </motion.p>
          </div>
          <div className="hero-stage" aria-hidden="true">
            <motion.div
              className="phone back"
              initial={reduce ? false : { opacity: 0, y: 32, rotate: 4 }}
              animate={
                reduce
                  ? { opacity: 0.96, rotate: 4 }
                  : {
                      opacity: 0.96,
                      rotate: 4,
                      y: [18, -14, 18],
                    }
              }
              transition={
                reduce
                  ? { duration: 0 }
                  : {
                      opacity: { duration: 0.6, delay: 0.22 },
                      rotate: { duration: 0.6, delay: 0.22 },
                      y: {
                        duration: 5.2,
                        delay: 0.7,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                    }
              }
            >
              <img src="/assets/screens/inicio-admin.png" alt="" />
            </motion.div>
            <motion.div
              className="phone front"
              initial={reduce ? false : { opacity: 0, y: 36 }}
              animate={
                reduce
                  ? { opacity: 1, y: 0 }
                  : { opacity: 1, y: [0, -18, 0] }
              }
              transition={
                reduce
                  ? { duration: 0 }
                  : {
                      opacity: { duration: 0.6, delay: 0.16 },
                      y: {
                        duration: 4.4,
                        delay: 0.55,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                    }
              }
            >
              <img src="/assets/screens/inicio-residente.png" alt="" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="block" id="como">
        <div className="wrap how">
          <div>
            <Reveal>
              <p className="kicker">Cómo funciona</p>
              <h2 className="display">
                El conjunto pide una demo. Conjuno hace el alta.
              </h2>
              <p className="lead">
                No hay un registro abierto. El equipo Conjuno incorpora la
                comunidad, habilita los módulos acordados y deja lista la
                administración.
              </p>
            </Reveal>
            <div className="steps">
              {steps.map((step, index) => (
                <Reveal
                  as="article"
                  className="step"
                  key={step.n}
                  delay={index * 0.08}
                  hover
                >
                  <div className="n">{step.n}</div>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal className="how-ui">
            <motion.div
              className="phone"
              animate={reduce ? undefined : { y: [0, -12, 0] }}
              transition={
                reduce
                  ? undefined
                  : { duration: 5, repeat: Infinity, ease: "easeInOut" }
              }
            >
              <img
                src="/assets/screens/inicio-admin.png"
                alt="Inicio de administración"
              />
            </motion.div>
          </Reveal>
        </div>
      </section>

      <section className="block alt" id="modulos">
        <div className="wrap">
          <Reveal>
            <p className="kicker">Producto</p>
            <h2 className="display">Lo que el conjunto puede usar</h2>
            <p className="lead">
              Residentes y administración comparten Conjuno, con información y
              acciones distintas. Cada módulo lo habilita el equipo Conjuno.
            </p>
          </Reveal>
          <div className="trio">
            {audience.map((item, index) => (
              <Reveal
                as="article"
                className="audience-card"
                key={item.n}
                delay={index * 0.08}
                hover
              >
                <div className="n">{item.n}</div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </Reveal>
            ))}
          </div>

          <div className="module-preview">
            {homeModules.map((item, index) => (
              <Reveal
                as="article"
                className="module-card"
                key={item.id}
                delay={index * 0.07}
                hover
              >
                <p className="kicker">{item.kicker}</p>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="all-link">
            <Link className="btn btn-primary" to="/funcionalidades">
              Ver todas las funcionalidades
            </Link>
          </Reveal>
        </div>
      </section>

      <DemoClose />
    </main>
  );
}
