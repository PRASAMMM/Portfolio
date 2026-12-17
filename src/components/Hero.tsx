import { useEffect, useRef, useState } from "react";
import { ArrowDown, Download } from "lucide-react";
import { hero, person } from "@/content/profile";
import { prefersReducedMotion } from "@/lib/motion";

const COLUMNS = ["Backlog", "In progress", "Review", "Shipped"] as const;

type Ticket = {
  // wander position (normalised 0..1 of canvas) and velocity
  wx: number;
  wy: number;
  vx: number;
  vy: number;
  // rendered position + size
  x: number;
  y: number;
  w: number;
  h: number;
  rank: number;
};

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Which column a ticket sits in at board progress b (0 = all backlog, 1 = all shipped). */
function columnFor(rank: number, b: number) {
  if (b <= 0) return 0;
  return Math.max(0, Math.min(3, Math.floor((b * 1.5 - rank * 0.5) * 4)));
}

function readColors() {
  const s = getComputedStyle(document.documentElement);
  return {
    ink: s.getPropertyValue("--ink").trim() || "#121a33",
    cobalt: s.getPropertyValue("--cobalt").trim() || "#2747e0",
    sticky: s.getPropertyValue("--sticky").trim() || "#f4c430",
  };
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const board = boardRef.current;
    const section = sectionRef.current;
    if (!canvas || !board || !section) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    let colors = readColors();
    let width = 0;
    let height = 0;
    let dpr = 1;
    let tickets: Ticket[] = [];
    let perRow = 3;
    let cardW = 20;
    let cardH = 10;
    const gap = 5;
    let colRects: { x: number; y: number; w: number; h: number }[] = [];
    const mouse = { x: -9999, y: -9999 };
    let raf = 0;
    let lastCounts = "";
    let lastP = -1;

    const build = (n: number) => {
      tickets = Array.from({ length: n }, (_, i) => {
        const wx = Math.random();
        const wy = Math.random();
        return {
          wx,
          wy,
          vx: (Math.random() - 0.5) * 0.0016,
          vy: (Math.random() - 0.5) * 0.0016,
          x: wx * width,
          y: wy * height,
          w: 5,
          h: 5,
          rank: (i * 0.6180339887) % 1, // golden-ratio spread so columns mix naturally
        };
      });
    };

    const layout = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const n = width < 900 ? 54 : 96;
      if (tickets.length !== n) build(n);

      const b = board.getBoundingClientRect();
      const cols = Array.from(board.querySelectorAll<HTMLElement>(".board-col"));
      colRects = cols.map((c) => {
        const r = c.getBoundingClientRect();
        const head = c.querySelector<HTMLElement>(".board-head");
        const headH = (head ? head.offsetHeight : 20) + 14;
        return {
          x: r.left - rect.left + 6,
          y: r.top - rect.top + headH,
          w: r.width - 12,
          h: r.height - headH - 6,
        };
      });
      if (colRects.length !== 4 || b.width === 0) return;

      // Fit every ticket into a single column (worst case: all in Backlog).
      const cw = colRects[0].w;
      const ch = colRects[0].h;
      for (perRow = 2; perRow <= 10; perRow++) {
        cardW = (cw - gap * (perRow - 1)) / perRow;
        cardH = Math.min(cardW * 0.62, 26);
        const rows = Math.ceil(n / perRow);
        if (rows * (cardH + gap) <= ch) break;
      }
    };

    const scrollProgress = () => {
      if (reduced) return 0.62;
      const r = section.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      if (total <= 0) return 0.62;
      return clamp(-r.top / total);
    };

    const frame = () => {
      const p = scrollProgress();
      const settle = ease(clamp(p / 0.28)); // chaos -> board
      const b = clamp((p - 0.3) / 0.62); // backlog -> shipped

      // Assign columns and slots.
      const slotCount = [0, 0, 0, 0];
      const assigned = tickets.map((t) => {
        const col = settle < 1 ? 0 : columnFor(t.rank, b);
        return { col, slot: slotCount[col]++ };
      });

      ctx.clearRect(0, 0, width, height);

      tickets.forEach((t, i) => {
        // Wander
        if (!reduced) {
          t.wx += t.vx;
          t.wy += t.vy;
          if (t.wx < 0 || t.wx > 1) t.vx *= -1;
          if (t.wy < 0 || t.wy > 1) t.vy *= -1;
        }
        let wxp = t.wx * width;
        let wyp = t.wy * height;
        // Cursor pushes loose ideas around
        const dx = wxp - mouse.x;
        const dy = wyp - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 140 * 140 && settle < 1) {
          const f = (1 - Math.sqrt(d2) / 140) * 60 * (1 - settle);
          const d = Math.sqrt(d2) || 1;
          wxp += (dx / d) * f;
          wyp += (dy / d) * f;
        }

        const { col, slot } = assigned[i];
        const c = colRects[col];
        let tx = wxp;
        let ty = wyp;
        if (c) {
          const sx = c.x + (slot % perRow) * (cardW + gap);
          const sy = c.y + Math.floor(slot / perRow) * (cardH + gap);
          tx = wxp + (sx - wxp) * settle;
          ty = wyp + (sy - wyp) * settle;
        }
        const tw = 7 + (cardW - 7) * settle;
        const th = 7 + (cardH - 7) * settle;

        const k = reduced ? 1 : 0.14;
        t.x += (tx - t.x) * k;
        t.y += (ty - t.y) * k;
        t.w += (tw - t.w) * k;
        t.h += (th - t.h) * k;

        let fill = colors.ink;
        let alpha = 0.42 + 0.08 * settle;
        if (settle >= 1) {
          if (col === 3) {
            fill = colors.cobalt;
            alpha = 1;
          } else if (col === 1) {
            fill = colors.sticky;
            alpha = 1;
          } else if (col === 2) {
            alpha = 0.7;
          }
        }
        ctx.globalAlpha = alpha;
        ctx.fillStyle = fill;
        const r = Math.min(t.w, t.h) / 2 - (Math.min(t.w, t.h) / 2 - 3) * settle;
        ctx.beginPath();
        ctx.roundRect(t.x, t.y, t.w, t.h, Math.max(1.5, r));
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      const key = slotCount.join(",");
      if (settle >= 1 && key !== lastCounts) {
        lastCounts = key;
        setCounts([...slotCount]);
      } else if (settle < 1 && lastCounts !== "chaos") {
        lastCounts = "chaos";
        setCounts([0, 0, 0, 0]);
      }
      const rp = Math.round(p * 100) / 100;
      if (rp !== lastP) {
        lastP = rp;
        setProgress(rp);
      }

      if (!reduced) raf = requestAnimationFrame(frame);
    };

    layout();
    frame();
    if (reduced) {
      // Run a few frames so tickets land in place.
      for (let i = 0; i < 2; i++) frame();
    }

    const onResize = () => {
      layout();
      if (reduced) frame();
    };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };
    const themeObserver = new MutationObserver(() => {
      colors = readColors();
      if (reduced) frame();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const ro = new ResizeObserver(onResize);
    ro.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const total = counts.reduce((a, b) => a + b, 0);
  const activeCol = total === 0 ? -1 : counts.findIndex((c, i) => c > 0 && counts.slice(i + 1).every((x) => x === 0));

  return (
    <section ref={sectionRef} className="hero" aria-labelledby="hero-title">
      <div className="hero-sticky">
        <canvas ref={canvasRef} aria-hidden="true" />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="hero-name">
              {person.name}, product manager in {person.location.split(" / ")[0]}
            </p>
            <h1 id="hero-title" className="hero-title">
              {hero.headline} {hero.headlineAccent}
            </h1>
            <p className="hero-lede">{hero.lede}</p>
            <div className="hero-cta">
              <a className="btn btn-primary" href="#projects">
                See the work
              </a>
              <a className="btn" href={person.cv} download={person.cvFileName}>
                <Download size={17} aria-hidden="true" />
                Download CV
              </a>
            </div>
          </div>

          <div
            ref={boardRef}
            className="board"
            role="img"
            aria-label="A board of tickets moving from backlog to shipped as you scroll"
          >
            {COLUMNS.map((name, i) => (
              <div key={name} className="board-col" data-active={i === activeCol}>
                <div className="board-head">
                  <span>{name}</span>
                  <b className="num">{total === 0 ? "–" : counts[i]}</b>
                </div>
              </div>
            ))}
          </div>
        </div>
        <p className="hero-hint" style={{ opacity: progress > 0.9 ? 0 : 1 }} aria-hidden="true">
          {progress < 0.28 ? (
            <>
              <ArrowDown size={14} /> Scroll to sort the backlog
            </>
          ) : (
            "Keep going to ship it"
          )}
        </p>
      </div>
    </section>
  );
}
