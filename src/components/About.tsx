import { about, metrics, person, hero } from "@/content/profile";

export function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <div className="about-grid">
          <div>
            <div className="section-head">
              <h2 className="h2">Strategy, data and engineering in one seat.</h2>
            </div>
            <p className="about-statement">{about.statement}</p>
            <p className="sub" style={{ marginTop: "1.25rem" }}>
              {hero.supporting}
            </p>
            <div className="pillars">
              {about.pillars.map((p) => (
                <div key={p.title} className="pillar">
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                </div>
              ))}
            </div>
          </div>
          <figure className="portrait">
            <picture>
              <source srcSet="/prasam-portrait.webp" type="image/webp" />
              <img src="/prasam-portrait.jpg" alt={`Portrait of ${person.name}`} loading="lazy" width={680} height={850} />
            </picture>
            <figcaption>Now: MSc Business &amp; Data Analytics at {person.currentStatus}.</figcaption>
          </figure>
        </div>

        <div className="metrics">
          {metrics.map((m) => (
            <div key={m.label} className="metric">
              <div className="metric-value num">
                {m.value}
                {m.unit}
              </div>
              <div className="metric-label">{m.label}</div>
              <p>{m.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
