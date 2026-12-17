import { describe, it, expect } from "vitest";
import {
  about,
  capabilities,
  education,
  experience,
  leadership,
  metrics,
  navItems,
  person,
  recommendations,
  work,
} from "@/content/profile";

describe("contact details", () => {
  it("keeps verified email, phone, and CV link", () => {
    expect(person.email).toBe("mailprasam7@gmail.com");
    expect(person.phone).toBe("+977 9845766662");
    expect(person.phoneHref).toBe("+9779845766662");
    expect(person.cv).toBe("/Prasam-Pradhan-CV.pdf");
  });

  it("uses real profile URLs", () => {
    for (const url of [person.linkedin, person.github]) {
      expect(url).toMatch(/^https:\/\//);
      expect(url).not.toMatch(/^https:\/\/(github|linkedin)\.com\/?$/);
      expect(url.split("/").filter(Boolean).length).toBeGreaterThan(2);
    }
  });
});

describe("about and metrics", () => {
  it("has three focus pillars", () => {
    expect(about.pillars).toHaveLength(3);
  });

  it("gives every metric context", () => {
    expect(metrics.map((m) => m.value)).toEqual(["NPR 5L+", "100", "30", "Zero"]);
    for (const metric of metrics) {
      expect(metric.context.length).toBeGreaterThan(30);
    }
  });
});

describe("experience", () => {
  it("lists all five LinkedIn roles in reverse-chronological order", () => {
    expect(experience.map((role) => role.company)).toEqual([
      "revvlow",
      "Professional Computer System P.Ltd (PCS)",
      "Riviera, VIT University",
      "graVITas VIT Vellore",
      "Ncell",
    ]);

    const starts = experience.map((role) => role.from);
    expect([...starts].sort().reverse()).toEqual(starts);
  });

  it("gives every role highlights and skills", () => {
    for (const role of experience) {
      expect(role.highlights.length).toBeGreaterThan(0);
      expect(role.skills.length).toBeGreaterThan(0);
    }
  });
});

describe("selected projects", () => {
  it("features only Revvlow Marketplace and Ncell GDN Digitalization", () => {
    expect(work.map((study) => study.id)).toEqual([
      "revvlow-marketplace",
      "ncell-gdn-digitalization",
    ]);
  });

  it("states a problem, approach, and outcome for each project", () => {
    for (const study of work) {
      expect(study.problem.length).toBeGreaterThan(40);
      expect(study.approach.length).toBeGreaterThanOrEqual(3);
      expect(study.outcome.length).toBeGreaterThan(40);
    }
  });
});

describe("education and leadership", () => {
  it("leads with Ravensbourne University London MSc as primary", () => {
    expect(education[0].institution).toBe("Ravensbourne University London");
    expect(education[0].period).toBe("Sep 2026 – Sep 2027");
    expect(education.filter((item) => item.primary)).toHaveLength(1);
    expect(education).toHaveLength(4);
  });

  it("includes Students' Parliament and VIT festival leadership", () => {
    expect(leadership.map((l) => l.id)).toEqual([
      "ravensbourne-parliament",
      "gravitas-ir",
      "riviera-guest-care",
    ]);
  });
});

describe("recommendations", () => {
  it("includes all three endorsements", () => {
    expect(recommendations.map((r) => r.name)).toEqual([
      "Irfan Ahmed",
      "Jay Prakash Das",
      "Abhishek Krishna Shrestha",
    ]);
  });
});

describe("capabilities", () => {
  it("never attaches numeric proficiency percentages", () => {
    const allItems = capabilities.flatMap((group) => group.items);
    for (const item of allItems) {
      expect(item).not.toMatch(/\d+\s*%/);
      expect(item).not.toMatch(/\b(beginner|intermediate|advanced|expert)\b/i);
    }
  });
});

describe("navigation", () => {
  it("has unique anchors", () => {
    const ids = navItems.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
