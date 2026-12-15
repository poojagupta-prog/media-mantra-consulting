"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function CityMotion({ children, arabic }: { children: ReactNode; arabic: boolean }) {
  const citySlug = usePathname();
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(root);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const intro = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
      intro
        .from("[data-intro-copy]", { opacity: 0, y: 14, stagger: 0.09, duration: 0.7 }, 0)
        .from("[data-arabic-city]", { opacity: 0, y: -14, duration: 0.8 }, 0.12)
        .from("[data-title-line]", { yPercent: 110, duration: 1.15, ease: "power4.out" }, 0.18)
        .from("[data-hero-rule]", { scaleX: 0, duration: 1 }, 0.35);
      const playIntro = () => { intro.play(); };
      if (document.querySelector(".entry-loader")) {
        window.addEventListener("media-mantra:intro-complete", playIntro, { once: true });
      } else {
        playIntro();
      }

      gsap.fromTo("[data-skyline]", { scale: 1, yPercent: 0 }, {
        scale: 1.1, yPercent: 4, ease: "none",
        scrollTrigger: { trigger: "[data-city-hero]", start: "top top", end: "bottom top", scrub: true },
      });
      const serviceRows = gsap.utils.toArray<HTMLElement>("[data-city-service]", root.current);
      for (const row of serviceRows) {
        gsap.from(row, {
          y: 18, duration: 0.55, ease: "power2.out",
          scrollTrigger: { trigger: row, start: "top 94%", toggleActions: "play none none none" },
        });
      }
      gsap.fromTo("[data-map]", { scale: 1.05 }, {
        scale: 1.22, xPercent: 2, ease: "none",
        scrollTrigger: { trigger: "#districts", start: "top bottom", end: "bottom top", scrub: true },
      });

      const rows = gsap.utils.toArray<HTMLElement>("[data-district]", root.current);
      for (const row of rows) {
        const reveal = gsap.timeline({ paused: true })
          .from(row.querySelector("[data-divider]"), { scaleX: 0, duration: 0.8, ease: "power3.out" }, 0)
          .from(Array.from(row.children).slice(1), {
            y: 22, opacity: 0, duration: 0.65, stagger: 0.07, ease: "power2.out",
          }, 0);
        ScrollTrigger.create({ trigger: row, animation: reveal, start: "top 93%", toggleActions: "play none none none" });
      }

      gsap.from("[data-case-image]", {
        clipPath: "inset(0 0 14% 9%)", ease: "none",
        scrollTrigger: { trigger: "[data-case-image]", start: "top 95%", end: "center 65%", scrub: true },
      });
      return () => window.removeEventListener("media-mantra:intro-complete", playIntro);
    });
    return () => media.revert();
  }, [citySlug, arabic]);

  return (
    <div
      ref={root}
      lang={arabic ? "ar" : "en"}
      dir={arabic ? "rtl" : "ltr"}
      className="bg-background text-foreground rtl:font-[Tahoma,Arial,sans-serif] rtl:[&_*]:tracking-normal rtl:[&_em]:font-sans rtl:[&_em]:not-italic rtl:[_:is(h1,h2,h3)]:leading-snug rtl:[&_svg.lucide-arrow-up-right]:-scale-x-100 rtl:[&_svg.lucide-arrow-right]:-scale-x-100"
    >
      {children}
    </div>
  );
}
