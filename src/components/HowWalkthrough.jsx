import Reveal from "./Reveal.jsx";

export default function HowWalkthrough({ steps }) {
  return (
    <div className="wrap how">
      <Reveal>
        <p className="kicker">Cómo funciona</p>
        <h2 className="display">
          Agenda una demo. Conjuno incorpora tu conjunto y deja lista la
          administración.
        </h2>
        <p className="lead">
          No hay un registro abierto. Habilitamos los módulos acordados para que
          la administración y los residentes usen Conjuno.
        </p>
        <ol className="steps">
          {steps.map((step) => (
            <li className="step" key={step.n}>
              <div className="n">{step.n}</div>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
      <Reveal className="how-ui">
        <div className="phone">
          <img
            src="/assets/screens/inicio-admin.png"
            alt="Inicio de administración"
          />
        </div>
      </Reveal>
    </div>
  );
}
