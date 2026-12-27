"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

/** Scroll suave, títulos que suben por línea e imágenes que se descubren. Respeta reduced motion. */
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

      // Las capturas se descubren de abajo hacia arriba.
      gsap.utils.toArray<HTMLElement>("[data-revelar]").forEach((el) => {
        gsap.from(el, { clipPath: "inset(100% 0% 0% 0%)", y: 60, duration: 1.4, ease: "expo.out", clearProps: "clipPath,transform", scrollTrigger: { trigger: el, start: "top 82%", once: true } });
      });
      // Al pasar por cada pieza, la luz la recorre de un lado al otro.
      gsap.utils.toArray<HTMLElement>(".pieza").forEach((el) => {
        gsap.fromTo(el, { "--luz": 0, y: 50 }, { "--luz": 1, y: -50, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 } });
      });
      // La luz recorre los pasos.
      gsap.fromTo(".pasos", { "--luz": 0 }, { "--luz": 1, ease: "none", scrollTrigger: { trigger: ".pasos", start: "top 80%", end: "bottom 45%", scrub: 0.6 } });

      return () => {
        vivo = false;
        cortes.forEach((c) => c.revert());
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });

    return () => mm.revert();
  }, []);

  return null;
}
