import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { capabilities, education, languages, leadership } from "@/content/profile";

export function Capabilities() {
  const [primary, ...secondary] = education;

  return (
    <Section
      id="education"
      index="04"
      title="Education & leadership"
      intro="Academic foundation in Computer Science Engineering and Business & Data Analytics, paired with student governance and large-scale festival leadership."
    >
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Education + Languages */}
        <div className="lg:col-span-5">
          <Reveal>
            <h3 className="eyebrow border-b border-line pb-2.5 text-fg-muted">
              Education
            </h3>

            <div className="mt-6 border border-line bg-bg-raised p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[0.8125rem] tabular-nums text-fg-subtle">
                  {primary.period}
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/35 px-2.5 py-0.5 text-[0.625rem] font-medium uppercase tracking-[0.12em] text-accent">
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
                  Current
                </span>
              </div>

              <h4 className="display mt-3 text-2xl leading-tight text-fg sm:text-[1.75rem]">
                {primary.institution}
              </h4>
              <p className="mt-2 text-[0.9375rem] font-medium text-accent">
                {primary.qualification}
              </p>
              <p className="mt-1 text-[0.8125rem] text-fg-subtle">{primary.location}</p>

              {primary.highlight && (
                <p className="mt-4 border-t border-line pt-3.5 text-[0.8125rem] leading-relaxed text-fg-muted">
                  {primary.highlight}
                </p>
              )}
            </div>

            <ul className="mt-6 divide-y divide-line border-y border-line">
              {secondary.map((item) => (
                <li key={item.id} className="flex justify-between gap-6 py-4">
                  <div>
                    <p className="text-[0.9375rem] font-medium text-fg">
                      {item.institution}
                    </p>
                    <p className="mt-0.5 text-[0.8125rem] text-fg-muted">
                      {item.qualification}
                    </p>
                    <p className="mt-0.5 text-[0.75rem] text-fg-subtle">
                      {item.location}
                    </p>
                  </div>
                  <span className="flex-none text-[0.8125rem] tabular-nums text-fg-subtle">
                    {item.period}
                  </span>
                </li>
              ))}
            </ul>

            <h3 className="eyebrow mt-10 border-b border-line pb-2.5 text-fg-muted">
              Languages
            </h3>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {languages.map((lang) => (
                <li key={lang.name} className="text-[0.875rem] text-fg">
                  {lang.name}
                  <span className="text-fg-subtle"> — {lang.level}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Leadership + Capabilities */}
        <div className="lg:col-span-7 lg:border-l lg:border-line lg:pl-12">
          <Reveal>
            <h3 className="eyebrow border-b border-line pb-2.5 text-fg-muted">
              Leadership &amp; representation
            </h3>
          </Reveal>

          <ul className="mt-4 divide-y divide-line border-b border-line">
            {leadership.map((item, i) => (
              <Reveal key={item.id} delay={i * 60}>
                <li className="py-5">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <p className="text-[0.75rem] tabular-nums text-fg-subtle">
                        {item.period} · {item.organisation}
                      </p>
                      <h4 className="mt-1.5 text-base font-semibold text-fg">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-[0.875rem] leading-relaxed text-fg-muted">
                        {item.summary}
                      </p>
                    </div>
                    {item.metric && (
                      <div className="flex-none text-right">
                        <span className="display block text-3xl leading-none text-accent">
                          {item.metric.value}
                        </span>
                        <span className="mt-1 block text-[0.625rem] uppercase tracking-[0.14em] text-fg-subtle">
                          {item.metric.label}
                        </span>
                      </div>
                    )}
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>

          <div className="mt-10">
            <Reveal>
              <h3 className="eyebrow border-b border-line pb-2.5 text-fg-muted">
                Core capabilities
              </h3>
            </Reveal>

            <dl className="mt-6 grid gap-8 sm:grid-cols-3">
              {capabilities.map((group, i) => (
                <Reveal key={group.id} delay={i * 60}>
                  <div>
                    <dt className="text-sm font-semibold text-fg">{group.title}</dt>
                    <dd>
                      <ul className="mt-3 space-y-2">
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className="flex gap-2.5 text-[0.8125rem] leading-relaxed text-fg-muted"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[0.52rem] h-1 w-1 flex-none rounded-full bg-accent-dim"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </Section>
  );
}
