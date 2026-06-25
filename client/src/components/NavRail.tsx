/* Fixed left exhibit rail — section markers + scroll progress. Desktop only. */
import { useEffect, useState } from "react";
import { sections } from "@/data/content";

export default function NavRail({ lenisTo }: { lenisTo: (id: string) => void }) {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <nav className="fixed left-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-4">
      {sections.map((s) => {
        const on = active === s.id;
        return (
          <button
            key={s.id}
            onClick={() => lenisTo(s.id)}
            className="group flex items-center gap-3 text-left"
            aria-label={`Go to ${s.label}`}
          >
            <span
              className="font-mono-plaque text-[10px] tracking-widest transition-colors duration-300"
              style={{ color: on ? "var(--cyan)" : "rgba(255,255,255,0.35)" }}
            >
              {s.no}
            </span>
            <span
              className="h-px transition-all duration-500"
              style={{
                width: on ? 36 : 14,
                background: on ? "var(--cyan)" : "rgba(255,255,255,0.25)",
                boxShadow: on ? "0 0 10px var(--cyan)" : "none",
              }}
            />
            <span
              className="font-mono-plaque text-[10px] uppercase tracking-[0.25em] opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
              style={{ color: on ? "var(--cyan)" : "rgba(255,255,255,0.6)" }}
            >
              {s.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
