"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

/** Scroll suave, títulos que suben por línea e imágenes que se arman píxel a píxel. Respeta reduced motion. */
export default function Motion() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ anchors: { offset: -64 } });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const cortes: SplitText[] = [];
      let vivo = true;
      document.fonts.ready.then(() => {
        if (!vivo) return;
        gsap.utils.toArray<HTMLElement>(".h2").forEach((el) => {
          if (el.getBoundingClientRect().top < innerHeight) return;
          cortes.push(SplitText.create(el, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (s) => gsap.from(s.lines, { yPercent: 105, duration: 0.9, ease: "expo.out", stagger: 0.09, scrollTrigger: { trigger: el, start: "top 88%", once: true } }),
          }));
        });
      });

      // Cortina de píxeles sobre las capturas de los casos.
      const cortinas = gsap.utils.toArray<HTMLElement>("[data-pixelar]").map((el) => {
        const cortina = document.createElement("span");
        cortina.className = "cortina";
        cortina.setAttribute("aria-hidden", "true");
        cortina.append(...Array.from({ length: 96 }, () => document.createElement("i")));
        el.append(cortina);
        gsap.to(cortina.children, { scale: 0, duration: 0.35, ease: "power2.in", stagger: { amount: 0.9, from: "random" }, scrollTrigger: { trigger: el, start: "top 70%", once: true }, onComplete: () => cortina.remove() });
        return cortina;
      });

      return () => {
        vivo = false;
        cortes.forEach((c) => c.revert());
        cortinas.forEach((c) => c.remove());
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });

    return () => mm.revert();
  }, []);

  return null;
}
