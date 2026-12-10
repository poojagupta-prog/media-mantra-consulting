"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function SectorMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const article = root.current;
    if (!article) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(article);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const intro = gsap.timeline({ paused: true, defaults: { ease: "power4.out" } });
      intro
        .from("[data-cover-word]", { yPercent: 115, rotation: 4, duration: 1.15, stagger: .075 }, 0)
        .from("[data-cover-label]", { y: 18, opacity: 0, duration: .7 }, .35);

      const playIntro = () => { intro.play(); };
      if (document.querySelector(".entry-loader")) {
        window.addEventListener("media-mantra:intro-complete", playIntro, { once: true });
      } else {
        playIntro();
      }

      gsap.fromTo("[data-cover-image]", { scale: 1.04 }, {
        scale: 1.17, yPercent: 8, ease: "none",
        scrollTrigger: { trigger: article.querySelector("[data-cover]"), start: "top top", end: "bottom top", scrub: true },
      });

      // One-shot reveals can enter independently of ScrollTrigger's scrub refresh cycle.
      const reveals = new Map<Element, gsap.core.Animation>();
      const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          reveals.get(entry.target)?.play();
          observer.unobserve(entry.target);
        }
      }, { rootMargin: "0px 0px -6% 0px" });

      for (const heading of article.querySelectorAll<HTMLElement>("[data-reveal]")) {
        reveals.set(heading, gsap.from(heading, {
          paused: true, y: 34, clipPath: "inset(0 0 60% 0)", duration: .9, ease: "power3.out",
        }));
        observer.observe(heading);
      }

      for (const row of article.querySelectorAll<HTMLElement>("[data-row]")) {
        const animation = gsap.timeline({ paused: true });
        const rule = row.querySelector("[data-rule]");
        if (rule) animation.from(rule, { scaleX: 0, duration: .85, ease: "power3.out" }, 0);
        animation.from(Array.from(row.children).filter((child) => child !== rule), {
          y: 16, opacity: .35, duration: .65, stagger: .1, ease: "power2.out",
        }, .08);
        reveals.set(row, animation);
        observer.observe(row);
      }

      const frame = article.querySelector("[data-photo-frame]");
      gsap.from(frame, {
        clipPath: "inset(8% 12% 8% 0)", ease: "none",
        scrollTrigger: { trigger: frame, start: "top 95%", end: "top 42%", scrub: true },
      });
      gsap.to("[data-process-image]", {
        scale: 1.09, yPercent: 5, ease: "none",
        scrollTrigger: { trigger: article.querySelector("#approach"), start: "top bottom", end: "bottom top", scrub: true },
      });

      return () => {
        observer.disconnect();
        reveals.clear();
        window.removeEventListener("media-mantra:intro-complete", playIntro);
      };
    });

    media.add("(min-width: 761px) and (prefers-reduced-motion: no-preference)", () => {
      const spread = article.querySelector("#challenges");
      gsap.from("[data-panel]:last-child", {
        clipPath: "inset(0 0 0 22%)", y: 48, ease: "none",
        scrollTrigger: { trigger: spread, start: "top bottom", end: "top 38%", scrub: true },
      });
    });

    return () => media.revert();
  }, []);

  return <article ref={root} className="bg-background text-foreground [--inset:clamp(1.25rem,4.5vw,5rem)] [--space:clamp(4.5rem,8vw,9rem)]">{children}</article>;
}
