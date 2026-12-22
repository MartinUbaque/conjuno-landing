import { useState } from "react";
import { Link } from "react-router-dom";
import { modules } from "../content.js";

export default function ModuleExplorer() {
  const [activeId, setActiveId] = useState(modules[0].id);
  const active = modules.find((item) => item.id === activeId) || modules[0];

  return (
    <div className="explorer">
      <div className="explorer-nav" role="tablist" aria-label="Módulos de Conjuno">
        {modules.map((item, index) => {
          const selected = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`modulo-${item.id}`}
              aria-selected={selected}
              aria-controls="modulo-detalle"
              className={selected ? "is-active" : undefined}
              onClick={() => setActiveId(item.id)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              {item.kicker}
            </button>
          );
        })}
      </div>
      <div
        className="explorer-panel"
        id="modulo-detalle"
        role="tabpanel"
        aria-labelledby={`modulo-${active.id}`}
      >
        <div className="explorer-phone">
          <div className="phone">
            <img src={active.image} alt={active.imageAlt} />
          </div>
        </div>
        <div className="explorer-copy">
          <p className="kicker">{active.kicker}</p>
          <h3>{active.title}</h3>
          <p>{active.body}</p>
          <Link to={`/funcionalidades#${active.id}`}>Ver este módulo</Link>
        </div>
      </div>
    </div>
  );
}
