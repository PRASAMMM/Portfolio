import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { experience, type Role } from "@/content/profile";

function RoleEntry({ role }: { role: Role }) {
  return (
    <article className="group relative grid gap-6 border-t border-line py-9 sm:py-11 lg:grid-cols-12 lg:gap-10">
      {/* Meta rail */}
      <div className="lg:col-span-4">
        <div className="flex flex-wrap items-center gap-2.5 text-[0.8125rem] text-fg-subtle">
          <span className="tabular-nums">{role.period}</span>
          <span aria-hidden="true">·</span>
          <span>{role.employmentType}</span>
        </div>

        <h3 className="mt-2.5 text-lg font-semibold leading-snug text-fg sm:text-xl">
          {role.title}
        </h3>
        <p className="mt-1 text-[0.9375rem] font-medium text-accent">{role.company}</p>
        <p className="mt-1 text-[0.8125rem] text-fg-subtle">{role.location}</p>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {role.skills.map((skill) => (
            <li
              key={skill}
              className="rounded border border-line bg-bg-raised px-2.5 py-1 text-[0.6875rem] text-fg-subtle transition-colors duration-300 group-hover:border-line-strong"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>

      {/* Detail */}
      <div className="lg:col-span-8">
        <p className="max-w-prose text-[0.9375rem] leading-relaxed text-fg sm:text-base sm:leading-[1.7]">
          {role.summary}
        </p>

        <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
          {role.highlights.map((point) => (
            <li
              key={point}
              className="flex gap-3 text-[0.875rem] leading-relaxed text-fg-muted"
            >
              <span
                aria-hidden="true"
                className="mt-[0.6rem] h-px w-3 flex-none bg-accent-dim"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      title="Experience"
      intro="A progression from enterprise analytics and backend engineering through large-scale team operations to owning multi-vendor product delivery."
    >
      <div className="border-b border-line">
        {experience.map((role) => (
          <Reveal key={role.id}>
            <RoleEntry role={role} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
