"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { cn } from "@/lib/utils";
import { RiseIn } from "@/components/rise-in";
import { WorkCarousel } from "@/components/sections/work-carousel";
import { projects, type Project } from "@/lib/site";

const domain = (href: string) => new URL(href).hostname.replace(/^www\./, "");

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

export function Work() {
  const [active, setActive] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  // The preview card trails the cursor and swings with its speed, like the hero tilts.
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 170, damping: 22, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 170, damping: 22, mass: 0.5 });
  const swing = useSpring(useTransform(useVelocity(sx), [-2400, 2400], [-14, 14], { clamp: true }), {
    stiffness: 200,
    damping: 24,
  });

  return (
    <section id="work" className="relative px-5 pt-16 pb-28 md:px-10 md:py-40">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 md:mb-20">
        <h2 className="font-display text-[14vw] leading-[0.9] font-extrabold tracking-[-0.01em] md:text-[7vw]">
          <RiseIn>Selected work</RiseIn>
        </h2>
        <p className="text-muted-foreground md:text-lg">
          {projects.length} live projects
        </p>
      </div>

      {/* Phones: swipeable cards. Larger screens: the list with a hover preview. */}
      <div className="md:hidden">
        <WorkCarousel />
      </div>

      <ul
        onPointerMove={(e) => {
          x.set(e.clientX);
          y.set(e.clientY);
        }}
        onPointerLeave={() => setActive(null)}
        className="hidden border-t border-foreground/15 md:block"
      >
        {projects.map((project, i) => {
          const external = project.href.startsWith("http");
          return (
            <li
              key={project.title}
              className={cn(
                "border-b border-foreground/15 transition-opacity duration-300",
                active !== null && active !== i && "opacity-35",
              )}
            >
              <a
                href={project.href}
                {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                onPointerEnter={(e) => {
                  if (e.pointerType !== "mouse") return;
                  // First hover: place the card at the cursor instead of springing in from a corner.
                  if (active === null) {
                    x.jump(e.clientX);
                    sx.jump(e.clientX);
                    y.jump(e.clientY);
                    sy.jump(e.clientY);
                  }
                  setActive(i);
                }}
                onFocus={(e) => e.currentTarget.matches(":focus-visible") && setActive(i)}
                onBlur={() => setActive(null)}
                className={`group grid gap-3 py-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_11rem] md:items-baseline md:gap-10 md:py-11 ${focusRing}`}
              >
                {/* No hover on touch screens, so the screenshot sits in the row instead */}
                {project.image && (
                  <span className="mb-3 block aspect-[16/10] overflow-hidden rounded-md bg-foreground/5 [@media(hover:hover)]:hidden">
                    <motion.img
                      src={project.image}
                      alt=""
                      loading="lazy"
                      initial={reduceMotion ? false : { scale: 1.12 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                      className="size-full object-cover object-top"
                    />
                  </span>
                )}
                <span className="font-display text-4xl leading-none font-bold tracking-[-0.01em] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 md:text-6xl">
                  {project.title}
                </span>
                <span className="max-w-[46ch] text-muted-foreground">
                  {project.summary}
                  <span className="mt-2 block text-sm text-foreground/80">
                    {project.stack.join(", ")}
                  </span>
                </span>
                <span className="flex gap-3 text-sm text-muted-foreground md:flex-col md:items-end md:gap-1">
                  <span>{project.kind}</span>
                  <span>{domain(project.href)}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>

      {/* Hover preview, only where there's a mouse to follow */}
      <motion.div
        aria-hidden
        style={reduceMotion ? { x: sx, y: sy } : { x: sx, y: sy, rotate: swing }}
        className="pointer-events-none fixed top-0 left-0 z-40 hidden [@media(hover:hover)]:block"
      >
        <AnimatePresence>
          {active !== null && (
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className="-translate-x-1/2 -translate-y-[115%]"
            >
              <div className="relative aspect-[16/10] w-[22rem] overflow-hidden rounded-md bg-foreground text-background shadow-2xl">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={active}
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.45, ease: [0.65, 0, 0.35, 1] }}
                    className="absolute inset-0"
                  >
                    <Preview project={projects[active]} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

function Preview({ project }: { project: Project }) {
  if (project.image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={project.image} alt="" className="size-full object-cover" />;
  }
  // Until there's a screenshot, the card is a typographic stand-in.
  return (
    <div className="flex size-full flex-col justify-between p-6">
      <span className="text-sm opacity-60">{project.kind}</span>
      <span className="font-display text-4xl leading-none font-extrabold tracking-[-0.01em]">
        {project.title}
      </span>
      <span className="flex justify-between text-sm opacity-60">
        <span>{project.stack.join(" / ")}</span>
        <span>{domain(project.href)}</span>
      </span>
    </div>
  );
}
