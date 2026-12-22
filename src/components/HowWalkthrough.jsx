import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";

const screens = [
  {
    src: "/assets/screens/inicio-admin.png",
    alt: "Inicio de administración",
  },
  {
    src: "/assets/screens/inicio-admin.png",
    alt: "Inicio de administración",
  },
  {
    src: "/assets/screens/pqrs-admin.png",
    alt: "Bandeja de PQRS de administración",
  },
  {
    src: "/assets/screens/inicio-residente.png",
    alt: "Inicio de residente",
  },
];

export default function HowWalkthrough({ steps }) {
  const reduce = useReducedMotion();
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (reduce) return;
    const next = Math.min(steps.length - 1, Math.floor(value * steps.length));
    setActive(next);
  });

  useEffect(() => {
    if (reduce) return undefined;
    const mobile = window.matchMedia("(max-width: 899px)");
    if (!mobile.matches) return undefined;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % steps.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [reduce, steps.length]);

  const screen = screens[active] || screens[0];

  return (
    <div className={`how-track${reduce ? " is-static" : ""}`} ref={trackRef}>
      <div className="how-pin wrap how">
        <div>
          <p className="kicker">Cómo funciona</p>
          <h2 className="display">
            El conjunto pide una demo. Conjuno hace el alta.
          </h2>
          <p className="lead">
            No hay un registro abierto. El equipo Conjuno incorpora la
            comunidad, habilita los módulos acordados y deja lista la
            administración.
          </p>
          <div className="steps">
            {steps.map((step, index) => (
              <button
                type="button"
                className={`step${index === active ? " is-active" : ""}`}
                key={step.n}
                onClick={() => setActive(index)}
                aria-pressed={index === active}
              >
                <div className="n">{step.n}</div>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
        <div className="how-ui">
          <motion.div
            className="phone"
            animate={reduce ? undefined : { y: [0, -22, 0] }}
            transition={
              reduce
                ? undefined
                : { duration: 3.6, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={screen.src + active}
                src={screen.src}
                alt={screen.alt}
                initial={reduce ? false : { opacity: 0, y: 28, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, y: -20, scale: 1.02 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              />
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
