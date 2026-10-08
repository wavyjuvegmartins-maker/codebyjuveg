"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/site";

const domain = (href: string) => new URL(href).hostname.replace(/^www\./, "");

// Phones can't hover, so on small screens the work list becomes a row of cards
// you swipe through. Each card shows the project as it looks on a phone.
export function WorkCarousel() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);
  const reduceMotion = useReducedMotion();
  const { scrollXProgress } = useScroll({ container: trackRef });
  const progress = useSpring(scrollXProgress, { stiffness: 200, damping: 30 });

  function handleScroll() {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;
    const step = card.offsetWidth + 16; // card width + gap-4
    setCurrent(Math.min(projects.length - 1, Math.round(track.scrollLeft / step)));
  }

  function goTo(i: number) {
    const card = trackRef.current?.children[i] as HTMLElement | undefined;
    card?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest", inline: "start" });
  }

  return (
    <div>
      <ul
        ref={trackRef}
        onScroll={handleScroll}
        data-lenis-prevent
        aria-label="Projects"
        className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto overscroll-x-contain px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((project, i) => (
          <motion.li
            key={project.title}
            animate={reduceMotion ? undefined : { scale: i === current ? 1 : 0.94, opacity: i === current ? 1 : 0.55 }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            className="w-[78vw] max-w-sm shrink-0 snap-start"
          >
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-[1.75rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-foreground/15 bg-foreground/5">
                {project.mobileImage && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={project.mobileImage}
                    alt={`${project.title} on a phone`}
                    loading="lazy"
                    draggable={false}
                    className="size-full object-cover object-top transition-transform duration-700 group-active:scale-[0.98]"
                  />
                )}
                <span className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-background/85 px-4 py-2 text-sm font-medium text-foreground backdrop-blur">
                  Visit site
                  <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </div>

              <h3 className="mt-5 font-display text-3xl leading-none font-bold tracking-[-0.01em]">
                {project.title}
              </h3>
              <p className="mt-3 line-clamp-3 text-muted-foreground">{project.summary}</p>
              <p className="mt-3 text-sm text-foreground/80">{project.stack.join(", ")}</p>
              <p className="mt-1 flex justify-between gap-3 text-sm text-muted-foreground">
                <span className="shrink-0">{project.kind}</span>
                <span className="truncate">{domain(project.href)}</span>
              </p>
            </a>
          </motion.li>
        ))}
      </ul>

      {/* Right padding keeps the counter clear of the floating back-to-top button */}
      <div className="mt-8 flex items-center gap-4 pr-16">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => goTo(Math.max(0, current - 1))}
            disabled={current === 0}
            aria-label="Previous project"
            className="grid size-10 place-items-center rounded-full border border-foreground/20 transition-opacity disabled:opacity-30"
          >
            <ArrowLeft className="size-4" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => goTo(Math.min(projects.length - 1, current + 1))}
            disabled={current === projects.length - 1}
            aria-label="Next project"
            className="grid size-10 place-items-center rounded-full border border-foreground/20 transition-opacity disabled:opacity-30"
          >
            <ArrowRight className="size-4" aria-hidden />
          </button>
        </div>
        <div className="relative h-px flex-1 bg-foreground/15">
          <motion.div
            style={{ scaleX: progress }}
            className="absolute inset-0 origin-left bg-foreground"
          />
        </div>
        <span className="text-sm text-muted-foreground tabular-nums" aria-live="polite">
          {current + 1} / {projects.length}
        </span>
      </div>
    </div>
  );
}
