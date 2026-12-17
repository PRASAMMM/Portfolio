import { useState } from "react";
import { recommendations } from "@/content/profile";

export function Endorsements() {
  const [active, setActive] = useState(0);
  const r = recommendations[active];

  const onKey = (e: React.KeyboardEvent) => {
    const n = recommendations.length;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % n);
    }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a - 1 + n) % n);
    }
  };

  return (
    <section id="recommendations" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2 className="h2">What people I've worked with say.</h2>
        </div>
        <div className="endorse">
          <div className="people" role="tablist" aria-label="Choose an endorsement" onKeyDown={onKey}>
            {recommendations.map((p, i) => (
              <button
                key={p.id}
                role="tab"
                className="person-btn"
                aria-selected={i === active}
                aria-controls="quote-panel"
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
              >
                <strong>{p.name}</strong>
                <small>{p.role.split(" · ")[0]}</small>
              </button>
            ))}
          </div>
          <blockquote key={r.id} id="quote-panel" role="tabpanel" className="quote">
            <p>{r.quote}</p>
            <footer>
              <strong>{r.name}</strong>, {r.role}
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
