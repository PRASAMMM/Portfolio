import { useEffect, useMemo, useRef, useState } from "react";
import { navItems, person } from "@/content/profile";

type Action = { id: string; label: string; hint: string; run: () => void };

type Props = {
  open: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
  onCopied: () => void;
};

export function CommandPalette({ open, onClose, onToggleTheme, onCopied }: Props) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const actions = useMemo<Action[]>(() => {
    const go = (id: string) => () => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };
    return [
      ...navItems.map((n) => ({ id: n.id, label: n.label, hint: "Go to section", run: go(n.id) })),
      {
        id: "copy",
        label: "Copy email address",
        hint: person.email,
        run: () => {
          navigator.clipboard?.writeText(person.email).then(onCopied, () => undefined);
        },
      },
      {
        id: "cv",
        label: "Download CV",
        hint: "PDF",
        run: () => {
          const a = document.createElement("a");
          a.href = person.cv;
          a.download = person.cvFileName;
          a.click();
        },
      },
      { id: "linkedin", label: "Open LinkedIn", hint: "New tab", run: () => window.open(person.linkedin, "_blank", "noopener") },
      { id: "github", label: "Open GitHub", hint: "New tab", run: () => window.open(person.github, "_blank", "noopener") },
      { id: "theme", label: "Switch theme", hint: "Light or dark", run: onToggleTheme },
    ];
  }, [onCopied, onToggleTheme]);

  const filtered = actions.filter((a) => (a.label + " " + a.hint).toLowerCase().includes(query.trim().toLowerCase()));

  useEffect(() => {
    if (open) {
      returnFocus.current = document.activeElement as HTMLElement;
      setQuery("");
      setIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      returnFocus.current?.focus?.();
    }
  }, [open]);

  if (!open) return null;

  const run = (a: Action | undefined) => {
    if (!a) return;
    onClose();
    a.run();
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(filtered[index]);
    } else if (e.key === "Escape") {
      onClose();
    } else if (e.key === "Tab") {
      e.preventDefault();
    }
  };

  return (
    <div className="palette-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="palette" role="dialog" aria-modal="true" aria-label="Quick actions" onKeyDown={onKey}>
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIndex(0);
          }}
          placeholder="Where to? Try “projects” or “email”"
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-list"
          aria-activedescendant={filtered[index] ? `pa-${filtered[index].id}` : undefined}
        />
        {filtered.length ? (
          <ul id="palette-list" role="listbox">
            {filtered.map((a, i) => (
              <li
                key={a.id}
                id={`pa-${a.id}`}
                role="option"
                aria-selected={i === index}
                onMouseEnter={() => setIndex(i)}
                onClick={() => run(a)}
              >
                <span>{a.label}</span>
                <small>{a.hint}</small>
              </li>
            ))}
          </ul>
        ) : (
          <p className="palette-empty">Nothing matches “{query}”. Try a section name.</p>
        )}
        <div className="palette-foot">
          <span>↑↓ to move</span>
          <span>Enter to open</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
