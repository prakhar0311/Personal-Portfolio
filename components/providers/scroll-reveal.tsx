"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * All scroll choreography for the page, driven by data attributes:
 *  - [data-reveal]       fade/slide in when entering the viewport
 *  - [data-split]        masked word-by-word headline reveal
 *  - [data-parallax=n]   decorative drift at depth n
 *  - [data-hero-fade]    hero copy lifts and fades as you scroll away
 *  - [data-manifesto]    statement words light up across the pinned section
 *  - [data-draw-line]    timeline line draws itself; nodes light up when passed
 *  - [data-clip-reveal]  contact panel opens from an inset clip
 * With reduced motion everything is simply shown (see globals.css).
 */
export function ScrollReveal() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      /* Fade-ins */
      const targets = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      gsap.set(targets, { opacity: 0, y: 28 });
      const reveal = (batch: Element[]) =>
        gsap.to(batch, { opacity: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: 0.08, overwrite: true });
      ScrollTrigger.batch(targets, {
        start: "top 90%",
        once: true,
        onEnter: reveal,
        // Jumping straight past an element (e.g. a deep link) still reveals it.
        onLeave: reveal,
        onEnterBack: reveal,
      });

      /* Split headlines */
      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
        const words = el.querySelectorAll(".split-word-inner");
        // y: 0 replaces the CSS pre-hide transform so only yPercent drives the motion.
        gsap.set(words, { y: 0, yPercent: 110 });
        const play = () =>
          gsap.to(words, { yPercent: 0, duration: 1.2, ease: "expo.out", stagger: 0.06, overwrite: true });
        ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: play, onLeave: play, onEnterBack: play });
      });

      /* Parallax */
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const depth = Number(el.dataset.parallax) || 0.2;
        gsap.to(el, {
          yPercent: depth * -60,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      /* About portrait: slow zoom-out as it scrolls past */
      gsap.utils.toArray<HTMLElement>("[data-portrait-zoom]").forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 1.18 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: el.closest("section") ?? el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      /* Hero exit */
      const hero = document.querySelector<HTMLElement>("[data-hero-fade]");
      if (hero) {
        gsap.to(hero, {
          yPercent: -12,
          opacity: 0,
          ease: "none",
          scrollTrigger: { trigger: "#top", start: "top top", end: "bottom 20%", scrub: true },
        });
      }

      /* Manifesto words */
      const manifesto = document.querySelector<HTMLElement>("[data-manifesto]");
      if (manifesto) {
        gsap.to(manifesto.querySelectorAll(".manifesto-word"), {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: manifesto, start: "top 35%", end: "bottom 85%", scrub: 0.6 },
        });
      }

      /* Timeline */
      gsap.utils.toArray<HTMLElement>("[data-draw-line]").forEach((line) => {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: line.parentElement ?? line, start: "top 70%", end: "bottom 60%", scrub: 0.5 },
          },
        );
      });
      gsap.utils.toArray<HTMLElement>("[data-timeline-node]").forEach((node) => {
        ScrollTrigger.create({
          trigger: node,
          start: "top 62%",
          onEnter: () => node.setAttribute("data-active", ""),
          onLeaveBack: () => node.removeAttribute("data-active"),
        });
      });

      /* Contact panel */
      gsap.utils.toArray<HTMLElement>("[data-clip-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(12% 8% 12% 8% round 2.5rem)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 2.5rem)",
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 95%", end: "top 35%", scrub: 0.6 },
          },
        );
      });

      // Re-measure once fonts and images have settled.
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      document.fonts?.ready.then(refresh);
      return () => window.removeEventListener("load", refresh);
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set("[data-reveal]", { opacity: 1, y: 0 });
      gsap.set("[data-split] .split-word-inner", { y: 0, yPercent: 0 });
    });

    return () => mm.revert();
  }, []);

  return null;
}
