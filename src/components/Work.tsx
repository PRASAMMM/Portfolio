import { useState } from "react";
import { work, type CaseStudy } from "@/content/profile";

const STEPS = ["Problem", "Approach", "Outcome"] as const;

function Case({ study }: { study: CaseStudy }) {
  const [step, setStep] = useState(0);
  const id = study.id;

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") setStep((s) => (s + 1) % 3);
    if (e.key === "ArrowLeft") setStep((s) => (s + 2) % 3);
  };

  return (
    <article className="case" aria-labelledby={`${id}-title`}>
      <div className="case-top">
        <span className="meta">
          {study.org} · <span className="num">{study.year}</span>
        </span>
        <h3 id={`${id}-title`}>{study.title}</h3>
        <span className="meta">{study.kind}</span>
      </div>

      <div className="steps" role="tablist" aria-label={`${study.title} story`} onKeyDown={onKey}>
        {STEPS.map((s, i) => (
          <button
            key={s}
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={step === i}
            aria-controls={`${id}-panel`}
            tabIndex={step === i ? 0 : -1}
            onClick={() => setStep(i)}
          >
            {i + 1}. {s}
          </button>
        ))}
      </div>

      <div key={step} id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${step}`} className="step-panel">
        {step === 0 && <p>{study.problem}</p>}
        {step === 1 && (
          <ol>
            {study.approach.map((a) => (
              <li key={a}>
                <span>{a}</span>
              </li>
            ))}
          </ol>
        )}
        {step === 2 && (
          <div className="outcome">
            {study.outcomeMetric && (
              <div className="outcome-metric num">
                {study.outcomeMetric.value}
                <small>{study.outcomeMetric.label}</small>
              </div>
            )}
            <p>{study.outcome}</p>
          </div>
        )}
      </div>

      <ul className="chips" aria-label="Topics">
        {study.tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </article>
  );
}

export function Work() {
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2 className="h2">Two projects, start to finish.</h2>
          <p className="sub">Step through each one: what was broken, what I did, and what changed.</p>
        </div>
        <div className="cases">
          {work.map((s) => (
            <Case key={s.id} study={s} />
          ))}
        </div>
      </div>
    </section>
  );
}
