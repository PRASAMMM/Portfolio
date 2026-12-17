import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { about, metrics } from "@/content/profile";

export function About() {
  return (
    <Section
      id="about"
      index="01"
      title="About & focus"
      intro={about.statement}
      bleed="sunken"
      className="border-y border-line"
    >
      {/* Focus pillars */}
      <div className="grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3">
        {about.pillars.map((pillar, i) => (
          <Reveal key={pillar.index} delay={i * 70}>
            <div className="flex h-full flex-col bg-bg-sunken p-6 sm:p-7 lg:p-8">
              <span className="eyebrow tabular-nums text-accent">{pillar.index}</span>
              <h3 className="mt-3 text-base font-semibold text-fg sm:text-lg">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-[0.875rem] leading-relaxed text-fg-muted">
                {pillar.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Measured outcomes */}
      <div className="mt-12 sm:mt-14">
        <Reveal>
          <p className="eyebrow mb-6 text-fg-subtle">Measured outcomes</p>
        </Reveal>

        <dl className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric, i) => (
            <Reveal key={metric.label} delay={i * 60}>
              <div className="flex h-full flex-col bg-bg-raised p-6 sm:p-7">
                <dt className="order-2 mt-3.5 text-sm font-medium text-fg">
                  {metric.label}
                </dt>
                <dd className="order-1">
                  <span className="display text-metric text-accent">
                    {metric.value}
                    {metric.unit && <span className="text-[0.7em]">{metric.unit}</span>}
                  </span>
                </dd>
                <dd className="order-3 mt-2 text-[0.8125rem] leading-relaxed text-fg-subtle">
                  {metric.context}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </Section>
  );
}
