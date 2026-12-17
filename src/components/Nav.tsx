import { useEffect, useState } from "react";
import { Moon, Sun, Search, Download } from "lucide-react";
import { navItems, person } from "@/content/profile";
import { useActiveSection } from "@/hooks/useActiveSection";
import type { Theme } from "@/hooks/useTheme";

const ids = navItems.map((n) => n.id);

type Props = { theme: Theme; onToggleTheme: () => void; onOpenPalette: () => void };

export function Nav({ theme, onToggleTheme, onOpenPalette }: Props) {
  const active = useActiveSection(ids);
  const [scrolled, setScrolled] = useState(false);
  const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="nav" data-scrolled={scrolled}>
      <nav className="wrap nav-inner" aria-label="Main">
        <a href="#top" className="brand">
          <span className="brand-mark" aria-hidden="true" />
          {person.name}
        </a>
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} aria-current={active === item.id ? "true" : undefined}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <button className="btn" onClick={onOpenPalette} aria-label="Open menu and quick actions">
            <Search size={16} aria-hidden="true" />
            <span className="jump-label">Jump to</span>
            <kbd className="jump-label">{isMac ? "⌘K" : "Ctrl K"}</kbd>
            <span className="sr-only">Menu</span>
          </button>
          <button
            className="btn icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a className="btn icon-btn" href={person.cv} download={person.cvFileName} aria-label="Download CV">
            <Download size={17} />
          </a>
        </div>
      </nav>
    </header>
  );
}
