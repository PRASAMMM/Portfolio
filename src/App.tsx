import { useCallback, useEffect, useRef, useState } from "react";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Timeline } from "@/components/Timeline";
import { Work } from "@/components/Work";
import { Toolkit } from "@/components/Toolkit";
import { Endorsements } from "@/components/Endorsements";
import { Contact, Footer } from "@/components/Contact";
import { CommandPalette } from "@/components/CommandPalette";
import { useTheme } from "@/hooks/useTheme";
import { person } from "@/content/profile";

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>();

  const markCopied = useCallback(() => {
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2600);
  }, []);

  const copyEmail = useCallback(() => {
    navigator.clipboard?.writeText(person.email).then(markCopied, () => {
      window.location.href = `mailto:${person.email}`;
    });
  }, [markCopied]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div id="top" />
      <Nav theme={theme} onToggleTheme={toggleTheme} onOpenPalette={() => setPaletteOpen(true)} />
      <main id="main">
        <Hero />
        <About />
        <Timeline />
        <Work />
        <Toolkit />
        <Endorsements />
        <Contact copied={copied} onCopy={copyEmail} />
      </main>
      <Footer />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onToggleTheme={toggleTheme}
        onCopied={() => {
          markCopied();
          document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
        }}
      />
    </>
  );
}
