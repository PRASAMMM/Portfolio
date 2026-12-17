import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { recommendations } from "@/content/profile";

export function Recommendations() {
  return (
    <Section
      id="recommendations"
      index="05"
      title="Recommendations"
      intro="Endorsements from engineering leaders, researchers, and managers I have worked closely with."
      bleed="sunken"
      className="border-y border-line"
    >
      <div className="grid gap-px overflow-hidden border border-line bg-line lg:grid-cols-3">
        {recommendations.map((rec, i) => (
          <Reveal key={rec.id} delay={i * 75}>
            <figure className="flex h-full flex-col justify-between bg-bg-raised p-6 sm:p-7 lg:p-8">
              <div>
                <span
                  aria-hidden="true"
                  className="display block text-4xl leading-none text-accent/70"
                >
                  “
                </span>
                <blockquote className="mt-3 text-[0.9375rem] leading-relaxed text-fg">
                  {rec.quote}
                </blockquote>
              </div>

              <figcaption className="mt-7 border-t border-line pt-4">
                <p className="text-sm font-semibold text-fg">{rec.name}</p>
                <p className="mt-1 text-[0.75rem] leading-relaxed text-fg-subtle">
                  {rec.role}
                </p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
