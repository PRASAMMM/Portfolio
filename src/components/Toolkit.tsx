import { capabilities, languages, leadership } from "@/content/profile";

export function Toolkit() {
  return (
    <section id="toolkit" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2 className="h2">What I work with.</h2>
        </div>
        <div className="toolkit">
          {capabilities.map((g) => (
            <div key={g.id} className="tool-group">
              <h3>{g.title}</h3>
              <ul>
                {g.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
          <div className="tool-group">
            <h3>Languages</h3>
            <ul>
              {languages.map((l) => (
                <li key={l.name}>
                  {l.name} <span className="meta">({l.level.toLowerCase()})</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="leads">
          {leadership.map((l) => (
            <div key={l.id} className="lead">
              {l.metric && (
                <div className="team num">
                  {l.metric.value}
                  <small>people led</small>
                </div>
              )}
              <h3>{l.title.replace(" — ", ", ")}</h3>
              <span className="meta">
                {l.organisation} · <span className="num">{l.period}</span>
              </span>
              <p>{l.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
