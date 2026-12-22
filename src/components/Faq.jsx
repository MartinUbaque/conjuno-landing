import { useState } from "react";
import { faqs } from "../content.js";

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <div className="faq-list">
      {faqs.map((item, index) => {
        const expanded = open === index;
        return (
          <div className="faq-item" key={item.q}>
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? -1 : index)}
            >
              {item.q}
              <span aria-hidden="true">{expanded ? "–" : "+"}</span>
            </button>
            {expanded ? <p>{item.a}</p> : null}
          </div>
        );
      })}
    </div>
  );
}
