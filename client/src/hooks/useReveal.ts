import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Reveals children marked with [data-reveal] via masked upward slide + fade.
 * Honors prefers-reduced-motion.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = el.querySelectorAll<HTMLElement>("[data-reveal]");
    if (reduce) {
      targets.forEach((t) => gsap.set(t, { opacity: 1, y: 0 }));
      return;
    }

    const ctx = gsap.context(() => {
      targets.forEach((t) => {
        gsap.fromTo(
          t,
          { y: 48, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: t,
              start: "top 88%",
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return ref;
}

export { gsap, ScrollTrigger };
