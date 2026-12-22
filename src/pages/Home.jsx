import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import DemoClose from "../components/DemoClose.jsx";
import Faq from "../components/Faq.jsx";
import ModuleExplorer from "../components/ModuleExplorer.jsx";
import Reveal from "../components/Reveal.jsx";
import { modules, WHATSAPP } from "../content.js";

const steps = [
  {
    n: "01",
    title: "Agenda una demo",
    body: "Escríbenos por WhatsApp al +57 318 237 8772.",
  },
  {
    n: "02",
    title: "Conjuno incorpora tu conjunto",
    body: "Registramos la comunidad y habilitamos los servicios acordados.",
  },
  {
    n: "03",
    title: "La administración opera",
    body: "Vincula unidades y residentes, y atiende lo pendiente del conjunto.",
  },
  {
    n: "04",
    title: "Los residentes usan los servicios",
    body: "Cada persona ve su conjunto, su unidad y los módulos habilitados.",
  },
];

const audiences = [
  {
    kicker: "Administración",
    title: "La operación del conjunto, en un solo lugar",
    body: "Atiende PQRS, reservas, visitas, correspondencia, cartera, documentos, anuncios y mudanzas. Cada módulo lo habilita el equipo Conjuno.",
    image: "/assets/screens/inicio-admin.png",
    alt: "Inicio de administración",
  },
  {
    kicker: "Residentes",
    title: "Tu unidad y los servicios habilitados",
    body: "Crean solicitudes, reservan espacios, autorizan visitas, consultan avisos y pagan la cuota de su unidad.",
    image: "/assets/screens/inicio-residente.png",
    alt: "Inicio de residente",
  },
];

const rise = {
  hidden: { opacity: 0, y: 36 },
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
              show: { transition: { staggerChildren: 0.1, delayChildren: 0.06 } },
            }}
          >
            <motion.p
              className="eyebrow"
              variants={reduce ? undefined : rise}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              Para conjuntos residenciales
            </motion.p>
            <motion.h1
              variants={reduce ? undefined : rise}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              Tu conjunto,
              <br />
              <em>en un solo lugar.</em>
            </motion.h1>
            <motion.p
              className="lede"
              variants={reduce ? undefined : rise}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              Conjuno reúne la administración y el día a día de tu comunidad:
              trámites, reservas, visitas, avisos y los módulos que el equipo
              habilita para tu conjunto.
            </motion.p>
            <motion.p
              className="lede lede-follow"
              variants={reduce ? undefined : rise}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              Conjuno facilita el trabajo de los administradores, porteros y
              personas de servicio.
            </motion.p>
            <motion.div
              className="hero-actions"
              variants={reduce ? undefined : rise}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <a
                className="btn btn-light"
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
              >
                Agenda una demo
              </a>
              <a className="btn btn-ghost" href="#modulos">
                Ver los módulos
              </a>
            </motion.div>
            <motion.p
              className="hero-note"
              variants={reduce ? undefined : rise}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              El alta del conjunto la hace Conjuno. WhatsApp +57 318 237 8772.
            </motion.p>
          </motion.div>
          <div className="hero-stage" aria-hidden="true">
            <div className="phone back">
              <img src="/assets/screens/inicio-admin.png" alt="" />
            </div>
            <div className="phone front">
              <img src="/assets/screens/inicio-residente.png" alt="" />
            </div>
          </div>
        </div>
      </section>

      <section className="block" id="partida">
        <div className="wrap split">
          <Reveal>
            <p className="kicker">El punto de partida</p>
            <h2 className="display">
              Tu conjunto necesita ver lo pendiente, no buscarlo en varios lados.
            </h2>
          </Reveal>
          <Reveal>
            <p className="lead">
              Inicio muestra lo urgente del día. PQRS, reservas, visitas,
              correspondencia, pagos y avisos quedan en el mismo conjunto, con
              información distinta para la administración y para cada residente.
            </p>
            <p className="lead">
              Conjuno facilita el trabajo de los administradores, porteros y
              personas de servicio.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="block alt" id="modulos">
        <div className="wrap">
          <Reveal>
            <p className="kicker">Recorre tu conjunto</p>
            <h2 className="display">Elige un módulo y mira la pantalla real</h2>
            <p className="lead">
              Estos son los módulos que Conjuno ya tiene. El equipo habilita
              cada uno para tu conjunto.
            </p>
          </Reveal>
          <ModuleExplorer />
        </div>
      </section>

      <section className="block" id="roles">
        <div className="wrap">
          <Reveal>
            <p className="kicker">Quién lo usa</p>
            <h2 className="display">Administración y residentes, un solo conjunto</h2>
            <p className="lead">
              Cada persona ve su conjunto, su unidad y los módulos habilitados.
              Una persona puede tener más de un vínculo, sin mezclar comunidades.
            </p>
          </Reveal>
          <div className="role-grid">
            {audiences.map((item) => (
              <Reveal as="article" className="role-card" key={item.kicker}>
                <div className="role-phone">
                  <div className="phone">
                    <img src={item.image} alt={item.alt} />
                  </div>
                </div>
                <p className="kicker">{item.kicker}</p>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="block alt" id="catalogo">
        <div className="wrap">
          <Reveal>
            <p className="kicker">Funcionalidades</p>
            <h2 className="display">Los módulos de tu conjunto, en Conjuno</h2>
            <p className="lead">
              El catálogo completo, con el detalle de cada módulo, está en la
              página de funcionalidades.
            </p>
          </Reveal>
          <div className="catalog">
            {modules.map((item, index) => (
              <Reveal
                as="article"
                className="catalog-card"
                key={item.id}
                delay={index * 0.04}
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

      <section className="block" id="como">
        <div className="wrap">
          <Reveal>
            <p className="kicker">Cómo funciona</p>
            <h2 className="display">
              Agenda una demo. Conjuno incorpora tu conjunto y deja lista la
              administración.
            </h2>
            <p className="lead">
              No hay un registro abierto. Habilitamos los módulos acordados para
              que la administración y los residentes usen Conjuno.
            </p>
          </Reveal>
          <ol className="how-steps">
            {steps.map((step) => (
              <Reveal as="li" className="how-step" key={step.n}>
                <span>{step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="block alt" id="confianza">
        <div className="wrap">
          <Reveal>
            <p className="kicker">Cómo queda organizado</p>
            <h2 className="display">Cada dato vive en tu conjunto</h2>
            <p className="lead">
              Estas son reglas del producto, no cifras ni promesas de resultado.
            </p>
          </Reveal>
          <div className="trust-grid">
            <Reveal as="article" className="trust-card">
              <h3>Un conjunto, un contexto</h3>
              <p>
                Los datos viven en el conjunto. Una persona puede tener más de
                un vínculo, sin mezclar comunidades.
              </p>
            </Reveal>
            <Reveal as="article" className="trust-card">
              <h3>El alta la hace Conjuno</h3>
              <p>
                No hay un registro abierto. El equipo incorpora la comunidad y
                habilita los módulos acordados.
              </p>
            </Reveal>
            <Reveal as="article" className="trust-card">
              <h3>La visita queda registrada</h3>
              <p>
                El residente autoriza. La administración verifica ingreso y
                salida. Eso no es control físico ni garantiza seguridad.
              </p>
            </Reveal>
            <Reveal as="article" className="trust-card">
              <h3>La cuota es de la unidad</h3>
              <p>
                El conjunto emite la cuota. Conjuno no retiene el dinero. Un
                pago puede hacerse con Wompi o marcarse si se hizo por fuera.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="block" id="preguntas">
        <div className="wrap faq-wrap">
          <Reveal>
            <p className="kicker">Preguntas</p>
            <h2 className="display">Lo que suele preguntar la administración</h2>
            <p className="lead">
              Respuestas con lo que Conjuno ya hace. Si tu conjunto necesita
              verlo en operación, agenda una demo.
            </p>
          </Reveal>
          <Faq />
        </div>
      </section>

      <DemoClose />
    </main>
  );
}
