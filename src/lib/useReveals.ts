import { useEffect } from "react";
import { gsap, ScrollTrigger } from "./smooth";

/**
 * Global scroll reveals:
 *  - [data-reveal]       fades + rises when it enters the viewport
 *  - .line-mask > span   (inside [data-lines]) slides up line by line
 */
export function useReveals(enabled: boolean, key = "") {
  useEffect(() => {
    if (!enabled) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 98%",
        once: true,
        onEnter: (els) =>
          gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.08 }),
      });
      gsap.utils.toArray<HTMLElement>("[data-lines]").forEach((el) => {
        gsap.to(el.querySelectorAll(".line-mask > span"), {
          y: 0,
          yPercent: 0,
          duration: 1.1,
          ease: "power4.out",
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });
    });
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [enabled, key]);
}
