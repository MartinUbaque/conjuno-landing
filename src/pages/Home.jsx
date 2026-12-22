import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import DemoClose from "../components/DemoClose.jsx";
import HowWalkthrough from "../components/HowWalkthrough.jsx";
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

const rise = {
  hidden: { opacity: 0, y: 48 },
  show: { opacity: 1, y: 0 },
};

export default function Home() {
  const reduce = useReducedMotion();

  return (
    <main id="contenido">
      <section className="hero" id="hero">
        <div className="hero-rings" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <b />
          <b />
          <i />
        </div>
        <div className="wrap hero-grid">
          <motion.div
            className="hero-copy"
            initial={reduce ? false : "hidden"}
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.12, delayChildren: 0.08 } },
            }}
          >
            <motion.p
              className="eyebrow"
              variants={reduce ? undefined : rise}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              Para conjuntos residenciales
            </motion.p>
            <motion.h1
              variants={reduce ? undefined : rise}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              Tu conjunto,
              <br />
              <em>en un solo lugar.</em>
            </motion.h1>
            <motion.p
              className="lede"
              variants={reduce ? undefined : rise}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              Conjuno reúne la administración y el día a día de la comunidad:
              trámites, reservas, visitas, avisos y los módulos que el equipo
              habilita para cada conjunto.
            </motion.p>
            <motion.p
              className="lede lede-follow"
              variants={reduce ? undefined : rise}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              Conjuno facilita el trabajo de los administradores, porteros y
              personas de servicio.
            </motion.p>
            <motion.div
              className="hero-actions"
              variants={reduce ? undefined : rise}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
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
              variants={reduce ? undefined : rise}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              El alta del conjunto la hace Conjuno. WhatsApp +57 318 237 8772.
            </motion.p>
          </motion.div>
          <div className="hero-stage" aria-hidden="true">
            <motion.div
              className="phone back"
              initial={reduce ? false : { opacity: 0, y: 72, rotate: 10, scale: 0.92 }}
              animate={
                reduce
                  ? { opacity: 0.96, rotate: 4, y: 0, scale: 1 }
                  : {
                      opacity: 0.96,
                      rotate: [4, 6, 4],
                      y: [0, -26, 0],
                      scale: 1,
                    }
              }
              transition={
                reduce
                  ? { duration: 0 }
                  : {
                      opacity: { duration: 0.7, delay: 0.28 },
                      scale: { duration: 0.7, delay: 0.28 },
                      rotate: {
                        duration: 6.4,
                        delay: 0.9,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                      y: {
                        duration: 5.6,
                        delay: 0.9,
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
              initial={reduce ? false : { opacity: 0, y: 84, scale: 0.9 }}
              animate={
                reduce
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 1, y: [0, -28, 0], scale: 1 }
              }
              transition={
                reduce
                  ? { duration: 0 }
                  : {
                      opacity: { duration: 0.7, delay: 0.18 },
                      scale: { duration: 0.7, delay: 0.18 },
                      y: {
                        duration: 4.2,
                        delay: 0.85,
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

      <section className="block how-block" id="como">
        <HowWalkthrough steps={steps} />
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
