import { useState } from "react";
import { Plus } from "lucide-react";
import { education, experience, leadership } from "@/content/profile";

type Kind = "work" | "study" | "lead";
type Row = {
  id: string;
  kind: Kind;
  title: string;
  org: string;
  period: string;
  from: string;
  to: string;
  summary: string;
  highlights?: string[];
  skills?: string[];
  meta?: string;
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const START = { y: 2022, m: 8 };
const END = { y: 2027, m: 10 };
const toIndex = (s: string) => {
  const [y, m] = s.split("-").map(Number);
  return (y - START.y) * 12 + (m - START.m);
};
const SPAN = (END.y - START.y) * 12 + (END.m - START.m);

const rows: Row[] = ([
  ...experience.map<Row>((r) => ({
    id: r.id,
    kind: "work",
    title: r.title,
    org: r.company,
    period: r.period,
    from: r.from,
    to: r.to,
    summary: r.summary,
    highlights: r.highlights,
    skills: r.skills,
    meta: `${r.employmentType} · ${r.location}`,
  })),
  {
    id: "gravitas-ir",
    kind: "lead",
    title: "Special Event Manager, International Relations",
    org: "graVITas, VIT University",
    period: "Aug 2025 – Oct 2025",
    from: "2025-08",
    to: "2025-10",
    summary: leadership.find((l) => l.id === "gravitas-ir")?.summary ?? "",
  },
  {
    id: "ravensbourne",
    kind: "study",
    title: "MSc Business and Data Analytics",
    org: "Ravensbourne University London",
    period: education[0].period,
    from: "2026-09",
    to: "2027-09",
    summary: `${education[0].highlight}.`,
    meta: education[0].location,
  },
  {
    id: "vit",
    kind: "study",
    title: "B.Tech Computer Science Engineering",
    org: "Vellore Institute of Technology",
    period: education[1].period,
    from: "2022-08",
    to: "2026-07",
    summary: "Four years of computer science engineering, alongside leading teams at VIT's Riviera and graVITas festivals.",
    meta: education[1].location,
  },
] as Row[]).sort((a, b) => (a.from < b.from ? 1 : a.from > b.from ? -1 : 0));

const now = new Date();
const todayIdx = (now.getFullYear() - START.y) * 12 + (now.getMonth() + 1 - START.m) + now.getDate() / 31;
const pct = (i: number) => `${(i / SPAN) * 100}%`;

const years = [2023, 2024, 2025, 2026, 2027];

function Axis() {
  return (
    <div className="gantt-axis" aria-hidden="true">
      <span />
      <div className="gantt-track">
        {years.map((y) => (
          <span key={y} className="tick num" style={{ left: pct((y - START.y) * 12 + (1 - START.m)) }}>
            {y}
          </span>
        ))}
        {todayIdx > 0 && todayIdx < SPAN && (
          <span className="today" style={{ left: pct(todayIdx) }}>
            <span>
              Now, {MONTHS[now.getMonth()]} {now.getFullYear()}
            </span>
          </span>
        )}
      </div>
    </div>
  );
}

export function Timeline() {
  const [open, setOpen] = useState<string | null>("revvlow");

  return (
    <section id="experience" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2 className="h2">The roadmap so far.</h2>
          <p className="sub">Roles, study and leadership on one timeline. Select any row for the detail.</p>
        </div>

        <div className="gantt">
          <div className="gantt-legend">
            <span>
              <i className="swatch bar-work" /> Work
            </span>
            <span>
              <i className="swatch bar-study" /> Study
            </span>
            <span>
              <i className="swatch bar-lead" style={{ width: "0.8rem", height: "0.8rem" }} /> Leadership
            </span>
          </div>
          <Axis />
          {rows.map((r) => {
            const isOpen = open === r.id;
            const left = Math.max(0, toIndex(r.from));
            const width = Math.max(1, toIndex(r.to) - left + 1);
            return (
              <div key={r.id} className="gantt-row">
                <button
                  className="gantt-row-btn"
                  aria-expanded={isOpen}
                  aria-controls={`detail-${r.id}`}
                  onClick={() => setOpen(isOpen ? null : r.id)}
                >
                  <span className="gantt-label">
                    <span style={{ minWidth: 0 }}>
                      <strong>{r.title}</strong>
                      <small>
                        {r.org} · <span className="num">{r.period}</span>
                      </small>
                    </span>
                    <Plus size={18} className="chev" aria-hidden="true" />
                  </span>
                  <span className="gantt-bar-track" aria-hidden="true">
                    <span className={`gantt-bar bar-${r.kind}`} style={{ left: pct(left), width: pct(width) }} />
                  </span>
                </button>
                <div id={`detail-${r.id}`} className="gantt-detail" data-open={isOpen} role="region" aria-label={r.title}>
                  <div>
                    <div className="gantt-detail-inner" hidden={!isOpen}>
                      {r.meta && <span className="meta">{r.meta}</span>}
                      <p>{r.summary}</p>
                      {r.highlights && (
                        <ul>
                          {r.highlights.map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                      )}
                      {r.skills && (
                        <ul className="chips" aria-label="Skills">
                          {r.skills.map((s) => (
                            <li key={s}>{s}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
