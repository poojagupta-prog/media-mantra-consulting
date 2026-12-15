"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { services } from "@/components/common/data";
import { serviceImages } from "@/lib/service-images";

const control = "grid size-11 cursor-pointer place-items-center rounded-full border border-foreground/25 text-teal hover:bg-teal hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal aria-disabled:cursor-default aria-disabled:opacity-35 aria-disabled:hover:bg-transparent aria-disabled:hover:text-teal";

function scrollOneService(track: HTMLUListElement, direction: -1 | 1) {
  const [first, second] = track.children;
  if (!first || !second) return;

  const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
  track.scrollBy({ left: direction * step });
}

export function ServicesSlider() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    function updateEdges() {
      if (!track) return;
      const start = track.scrollLeft <= 1;
      const end = track.scrollWidth - track.clientWidth - track.scrollLeft <= 1;
      setEdges((current) => current.start === start && current.end === end ? current : { start, end });
    }

    const resizeObserver = new ResizeObserver(updateEdges);
    resizeObserver.observe(track);
    track.addEventListener("scroll", updateEdges, { passive: true });

    return () => {
      resizeObserver.disconnect();
      track.removeEventListener("scroll", updateEdges);
    };
  }, []);

  useEffect(() => {
    const slider = sliderRef.current;
    const track = trackRef.current;
    if (paused || !slider || !track) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canHover = window.matchMedia("(hover: hover)");
    const timer = window.setInterval(() => {
      if (document.hidden || reducedMotion.matches || slider.matches(":focus-within, :active")) return;
      if (canHover.matches && slider.matches(":hover")) return;

      const { top, bottom } = track.getBoundingClientRect();
      if (bottom <= 0 || top >= window.innerHeight) return;

      const end = track.scrollWidth - track.clientWidth;
      if (end <= 1) return;

      if (end - track.scrollLeft <= 1) {
        track.scrollTo({ left: 0, behavior: "instant" });
      } else {
        scrollOneService(track, 1);
      }
    }, 4000);

    return () => window.clearInterval(timer);
  }, [paused]);

  function move(direction: -1 | 1) {
    if (direction === -1 ? edges.start : edges.end) return;
    const track = trackRef.current;
    if (track) scrollOneService(track, direction);
  }

  return (
    <div ref={sliderRef}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 id="services-heading" className="text-[clamp(2rem,4vw,3.5rem)] leading-none font-[540] tracking-[-.07em]">
          Our <em className="font-[Georgia,serif] font-normal text-teal">services.</em>
        </h2>
        <div className="flex gap-2">
          <button
            type="button"
            className={`${control} motion-reduce:hidden`}
            aria-label={paused ? "Resume service autoplay" : "Pause service autoplay"}
            aria-controls="services-track"
            onClick={() => setPaused((current) => !current)}
          >
            {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
          </button>
          <button type="button" className={control} aria-label="Previous service" aria-controls="services-track" aria-disabled={edges.start} onClick={() => move(-1)}>
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" className={control} aria-label="Next service" aria-controls="services-track" aria-disabled={edges.end} onClick={() => move(1)}>
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
      <ul ref={trackRef} id="services-track" className="grid snap-x snap-mandatory auto-cols-[88%] grid-flow-col gap-4 overflow-x-auto scroll-smooth pb-3 motion-reduce:scroll-auto sm:auto-cols-[calc((100%-1rem)/2)] lg:auto-cols-[calc((100%-2rem)/3)]">
        {services.map((service) => (
          <li key={service.slug} className="min-w-0 snap-start">
            <Link href={`/services/${service.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[3px] bg-background focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal">
              <div className="relative aspect-[16/9] overflow-hidden bg-[#e0efea]">
                <Image
                  src={serviceImages[service.slug as keyof typeof serviceImages]}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 88vw"
                  className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xl leading-tight font-medium tracking-[-.04em] group-hover:text-teal md:text-2xl">{service.title}</h3>
                  <ArrowUpRight size={20} aria-hidden="true" className="shrink-0 text-teal" />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">{service.detail}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
